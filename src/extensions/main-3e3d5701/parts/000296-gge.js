async function gge(e, t, r) {
        const n = t.resourceAccessor.get(sge),
          s = await async function (e, t, r) {
            const n = bd(e);
            if (void 0 === n) throw new Error("Auto-review MCP approvals require a conversation id");
            const s = rge(r),
              o = {
                id: (0, Vu.randomUUID)(),
                conversationId: n,
                createdAtMs: Date.now(),
                fingerprint: s,
                blockReason: r.blockReason
              };
            return await t.createPendingRequest(e, o), {
              requestId: o.id,
              fingerprint: s,
              conversationId: n,
              blockReason: r.blockReason
            };
          }(e, n, fge(t, r));
        return new tm.UC({
          requestId: s.requestId,
          reason: s.blockReason
        });
      }
      async function yge(e, t, r, n) {
        const s = await Jz(e, () => r.requestApproval({
          kind: "mcp",
          target: n,
          fingerprint: rge(n),
          toolCallId: t.toolCallId,
          conversationId: bd(e),
          signal: t.signal
        }));
        if (t.signal.aborted) throw new rW();
        if (s.approved) return;
        const o = new eW(s.reason ?? n.blockReason);
        throw await t.onRejectWithoutNativeApproval?.(o), o;
      }
      async function wge(e, t) {
        if (t.enabled && !0 === t.requestSmartModeApproval && void 0 === t.approvalProvider) {
          const r = void 0 !== t.smartModeBlockReason && t.smartModeBlockReason.trim().length > 0 ? t.smartModeBlockReason.trim() : uge;
          if (t.agentType === TV.BACKGROUND) {
            const e = new eW(r);
            throw await t.onRejectWithoutNativeApproval?.(e), e;
          }
          return gge(e, t, r);
        }
        const r = await hge(e, {
          resourceAccessor: t.resourceAccessor,
          enabled: t.enabled,
          shadowEnabled: t.shadowEnabled,
          toolCallId: t.toolCallId,
          stateHandler: t.stateHandler,
          devSmartModeClassifierBlockState: t.devSmartModeClassifierBlockState,
          devSmartModeClassifierDelayState: t.devSmartModeClassifierDelayState,
          workspacePaths: t.workspacePaths,
          userAutoRunInstructions: t.userAutoRunInstructions,
          projectAutoRunInstructions: t.projectAutoRunInstructions,
          extractSmartModeClassifierConversationContext: t.extractSmartModeClassifierConversationContext,
          suppressClassifierTelemetryIds: t.suppressClassifierTelemetryIds,
          classifierMaxAttempts: t.classifierMaxAttempts,
          ...t.target
        });
        if ("allow" === r.kind) return;
        if ("reject" === r.kind) {
          if (void 0 !== t.approvalProvider) return yge(e, t, t.approvalProvider, fge(t, r.reason));
          const n = new eW(r.reason, Ez.OTHER_ERROR);
          throw await t.onRejectWithoutNativeApproval?.(n), n;
        }
        if (void 0 !== t.approvalProvider && !0 === t.requestSmartModeApproval) return yge(e, t, t.approvalProvider, fge(t, r.reason, {
          proposedAllowRule: r.proposedAllowRule,
          proposedAllowRuleReplaces: r.proposedAllowRuleReplaces,
          appliedRules: r.appliedRules
        }));
        const n = new eW((s = r.reason, o = !0 === t.useNestedMcpDetails, `${s}${o ? cge : age}` + (t.approvalProvider?.blockedReminder?.(t.target) ?? "")));
        var s, o;
        throw await t.onRejectWithoutNativeApproval?.(n), n;
      }
      const vge = ys.Ik({
        requestSmartModeApproval: ys.zM().optional().describe("Set to true when immediately retrying the exact same MCP call after Auto-review blocks it and you decide the user should approve it through the native approval card."),
        smartModeBlockReason: ys.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
      });
      function _ge(e) {
        return t => {
          const r = {
              ...t,
              ...e
            },
            {
              resourceAccessor: n,
              agentType: s,
              requestContext: o,
              smartModeClassifierMode: i = !1,
              smartModeClassifierShadowMode: a = !1,
              smartModeApprovalProvider: c,
              devSmartModeClassifierBlockState: l,
              devSmartModeClassifierDelayState: u,
              dynamicToolRegistry: d,
              extractSmartModeClassifierConversationContext: p,
              userAutoRunInstructions: m,
              projectAutoRunInstructions: h,
              suppressSmartModeClassifierTelemetryIds: f,
              smartModeClassifierMaxAttempts: g,
              loadSmartModeWorkspacePermissionFiles: y = !0,
              disableSmartModeAllowlistPrecheck: w = !1
            } = r,
            v = void 0 !== d;
          return {
            approvalRetryParametersSchema: vge,
            offersApprovalRetryParameters: i,
            review: async (e, t) => {
              const {
                  meta: r,
                  args: d,
                  descriptor: _,
                  toolDescriptor: b,
                  toolDefinitionPath: S,
                  serverDisplayName: k,
                  mcpMode: x,
                  symbolicPathArgumentsForClassifier: E,
                  symbolicPathArgumentBindings: I,
                  abortSignal: T,
                  onRejectWithoutNativeApproval: C
                } = t,
                P = Hfe({
                  agentType: s,
                  requestContext: o,
                  smartModeClassifierMode: i,
                  smartModeClassifierShadowMode: a,
                  devBlockState: l,
                  devDelayState: u
                }),
                A = P.enabled,
                R = P.shadowEnabled,
                M = P.devBlockState,
                J = P.devDelayState;
              let O = !1;
              if ((A || R) && !0 !== d.requestSmartModeApproval && !w) {
                const t = n.get(DG.ODj);
                if (void 0 !== t) try {
                  O = (await t.execute(e, new DG.cME({
                    providerIdentifier: k,
                    toolName: d.toolName,
                    toolCallId: r.toolCallId,
                    annotationsJson: b?.annotationsJson
                  }))).allowlisted;
                } catch (t) {
                  if (t instanceof Error && "AbortError" === t.name) throw t;
                  if (AG(t)) throw t;
                  oge.warn(e, "MCP allowlist precheck failed", {
                    error: t instanceof Error ? t.message : String(t)
                  });
                }
              }
              const B = b?.description ?? "",
                D = JSON.stringify(b?.inputSchema?.toJson() ?? null),
                q = (0, bY.yC)(b?.annotationsJson),
                N = JSON.stringify({
                  description: B,
                  inputSchema: b?.inputSchema?.toJson() ?? null,
                  annotations: q ?? null
                }),
                F = void 0 === c ? void 0 : {
                  identity: S ?? `${d.server}:${d.toolName}`,
                  hash: void 0 === b ? void 0 : (0, Vu.createHash)("sha256").update(N).digest("hex")
                },
                U = void 0 === c ? void 0 : {
                  description: B.slice(0, 4e3),
                  input_schema_json: D.slice(0, 12e3),
                  ...(void 0 === q ? {} : {
                    annotations: q
                  }),
                  definition_hash: F?.hash ?? "",
                  truncated: B.length > 4e3 || D.length > 12e3
                },
                L = y,
                $ = O ? void 0 : await wge(e, {
                  resourceAccessor: n,
                  enabled: A,
                  shadowEnabled: R,
                  toolCallId: r.toolCallId,
                  stateHandler: r.stateHandler,
                  devSmartModeClassifierBlockState: M,
                  devSmartModeClassifierDelayState: J,
                  workspacePaths: L ? r.workspacePaths : void 0,
                  userAutoRunInstructions: L ? r.userAutoRunInstructions ?? m : m,
                  projectAutoRunInstructions: L ? r.projectAutoRunInstructions ?? h : h,
                  requestSmartModeApproval: d.requestSmartModeApproval,
                  smartModeBlockReason: d.smartModeBlockReason,
                  description: d.description,
                  approvalProvider: c,
                  signal: T,
                  useNestedMcpDetails: v,
                  agentType: s,
                  toolDefinitionBinding: F,
                  extractSmartModeClassifierConversationContext: p,
                  suppressClassifierTelemetryIds: f,
                  classifierMaxAttempts: g,
                  target: {
                    serverIdentifier: d.server,
                    serverName: _?.serverName,
                    serverDisplayName: k,
                    toolName: d.toolName,
                    mcpMode: x,
                    mcpArguments: d.arguments,
                    symbolicPathArguments: E,
                    symbolicPathArgumentBindings: I,
                    toolDefinitionMetadata: U
                  },
                  onRejectWithoutNativeApproval: C
                });
              return {
                approval: $,
                skipApproval: void 0 === $ && A && !O && !(0, bY.cB)(q)
              };
            },
            cancelApproval: async (e, t) => {
              await async function (e, t, r) {
                await t.deletePendingRequest(e, r);
              }(e, n.get(sge), t.requestId);
            }
          };
        };
      }
      function bge(e, t) {
        const r = yd(e);
        return qz(void 0 === r ? t : `${r}:${t}`);
      }
      class Sge extends Xz {
        constructor(e, t, r, n = Ez.USER_REJECTED) {
          super(n, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: `Rejected: ${r}`
          }), this.command = e, this.workingDirectory = t, this.reason = r;
        }
      }
      Sge.telemetryName = "ShellRejectedError";
      class kge extends Xz {
        constructor(e) {
          const t = pz(e.cause),
            r = void 0 === t ? "Aborted" : hz({
              toolName: "shell",
              executionTimeoutMs: t
            });
          super(void 0 === t ? Ez.ABORTED : Ez.TIMEOUT, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: r
          }), this.command = e.command, this.workingDirectory = e.workingDirectory, this.elapsedMs = e.elapsedMs, this.partialOutput = e.partialOutput ?? "", void 0 !== e.cause && (this.cause = e.cause);
        }
      }
      function xge(e) {
        switch (e) {
          case Dk.vc.WORKSPACE_READONLY:
            return "readonly";
          case Dk.vc.WORKSPACE_READWRITE:
            return "readwrite";
          case Dk.vc.INSECURE_NONE:
            return "none";
          default:
            return "unspecified";
        }
      }
      function Ege(e, t) {
        return new Dk.Mw({
          type: Dk.vc.INSECURE_NONE,
          enableSharedBuildCache: e?.enableSharedBuildCache ?? t
        });
      }
      kge.telemetryName = "ShellAbortedError";
      function Ige(e) {
        return (0, Vu.createHash)("sha256").update(JSON.stringify({
          surface: e.surface,
          command: e.command,
          workingDirectory: e.workingDirectory ?? null,
          requestedSandboxPolicy: (t = e.requestedSandboxPolicy, void 0 === t ? null : t.toJson({
            emitDefaultValues: !0
          })),
          isBackground: e.isBackground,
          isReadonly: e.isReadonly,
          executionPlan: e.executionPlan
        })).digest("hex");
        var t;
      }
      ys.Ik({
        id: ys.Yj(),
        conversationId: ys.Yj(),
        createdAtMs: ys.ai(),
        fingerprint: ys.Yj(),
        blockReason: ys.Yj()
      });
      class Tge {
        constructor(e = 864e5) {
          this.ttlMs = e, this.pendingRequests = new Map();
        }
        async createPendingRequest(e, t) {
          this.cleanupExpiredApprovals(), this.pendingRequests.set(t.id, t);
        }
        async getPendingRequest(e, t) {
          return this.cleanupExpiredApprovals(), this.pendingRequests.get(t);
        }
        async consumePendingRequest(e, t) {
          this.cleanupExpiredApprovals();
          const r = this.pendingRequests.get(t);
          return this.pendingRequests.delete(t), r;
        }
        async deletePendingRequest(e, t) {
          this.pendingRequests.delete(t);
        }
        cleanupExpiredApprovals(e = Date.now()) {
          for (const [t, r] of this.pendingRequests) e - r.createdAtMs > this.ttlMs && this.pendingRequests.delete(t);
        }
      }
      const Cge = (0, DG.Zg0)("agent/smart-mode-shell-approval-store", () => {
        throw new Error("Auto-review shell approval store is not configured");
      }, () => {});
      const Pge = (0, pe.h)("tools/shell"),
        Age = Ife,
        Rge = Age;
      function Mge(e) {
        switch (e) {
          case BB._d.CANCEL:
            return "cancel";
          case BB._d.BACKGROUND:
            return "background";
          default:
            return "unspecified";
        }
      }
      function Jge(e) {
        if (void 0 !== e) return {
          type: xge(e.type),
          network_access: e.networkAccess,
          has_additional_readwrite_paths: e.additionalReadwritePaths.length > 0,
          enable_shared_build_cache: e.enableSharedBuildCache
        };
      }
      function Oge({
        command: e,
        workingDirectory: t,
        shell: r,
        description: n,
        rawArgs: s,
        executionPlan: o,
        requestedSandboxPolicy: i,
        sandboxEnabled: a,
        isReadonly: c,
        surfaceLabel: l,
        projectPermissions: u
      }) {
        const d = "required_permissions" in s ? s.required_permissions ?? [] : [],
          p = "timeout" in s ? s.timeout : void 0,
          m = "block_until_ms" in s ? s.block_until_ms : void 0,
          h = "is_background" in s && !0 === s.is_background;
        return new DG.RZw({
          action: "shell",
          arguments: Ux.Struct.fromJson((f = {
            command: e,
            working_directory: t,
            shell: r,
            execution_surface: l,
            description: n,
            background: {
              requested: h,
              start_in_background: o.shouldStartInBackground
            },
            timeout: {
              requested_timeout_ms: p,
              requested_block_until_ms: m,
              background_after_ms: o.backgroundAfterMs,
              hard_timeout_ms: o.hardTimeoutMs,
              timeout_behavior: Mge(o.timeoutBehavior)
            },
            permissions: {
              requested_permissions: d,
              sandbox_enabled: a,
              is_readonly: c,
              requested_sandbox_policy: Jge(i)
            },
            project_permissions: u
          }, JSON.parse(JSON.stringify(f))))
        });
        var f;
      }
      async function Bge(e, t) {
        return void 0 === t.stateHandler ? [] : void 0 !== t.extractSmartModeClassifierConversationContext ? await t.extractSmartModeClassifierConversationContext(e, t.stateHandler) : await vfe(e, t.stateHandler);
      }
      async function Dge(e, t) {
        return await Efe(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }
      async function qge(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await Wfe(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: $fe
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(DG.XPF),
                [n, s] = await Promise.all([Bge(e, t), Dge(0, t)]);
              await Wfe(t.devSmartModeClassifierDelayState), await Ofe(e, r, new DG.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: bd(e),
                target: Oge({
                  ...t,
                  projectPermissions: s
                }),
                conversationContext: n
              }), "shadow", t.workspacePaths, {
                suppressToolCallIdLogging: !0 === t.suppressClassifierTelemetryIds,
                maxAttempts: t.classifierMaxAttempts
              });
            } catch {}
          })();
        }(e, t), {
          kind: "allow"
        };
        try {
          const r = t.resourceAccessor.get(DG.XPF),
            [n, s] = await Promise.all([Bge(e, t), Dge(0, t)]);
          await Wfe(t.devSmartModeClassifierDelayState);
          const o = await Ofe(e, r, new DG.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: bd(e),
            target: Oge({
              ...t,
              projectPermissions: s
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths, {
            suppressToolCallIdLogging: !0 === t.suppressClassifierTelemetryIds,
            maxAttempts: t.classifierMaxAttempts
          });
          if ("success" === o.result.case && o.result.value.decision === DG.mHV.BLOCK) return {
            kind: "block",
            reason: o.result.value.blockReason ?? "Command blocked by Auto-review preflight",
            ...(void 0 !== o.result.value.proposedAllowRule ? {
              proposedAllowRule: o.result.value.proposedAllowRule
            } : {}),
            ...(void 0 !== o.result.value.proposedAllowRuleReplaces ? {
              proposedAllowRuleReplaces: o.result.value.proposedAllowRuleReplaces
            } : {}),
            ...(o.result.value.appliedRules.length > 0 ? {
              appliedRules: o.result.value.appliedRules
            } : {})
          };
          if ("success" !== o.result.case || o.result.value.decision !== DG.mHV.ALLOW) return {
            kind: "reject",
            reason: Age
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          if (e instanceof Sge) throw e;
          return {
            kind: "reject",
            reason: Age
          };
        }
        return {
          kind: "allow"
        };
      }
      function Nge(e) {
        return "request_smart_mode_approval" in e && !0 === e.request_smart_mode_approval;
      }
      function Fge(e) {
        if (!("smart_mode_block_reason" in e)) return;
        const t = e.smart_mode_block_reason;
        if ("string" != typeof t) return;
        const r = t.trim();
        return 0 === r.length ? void 0 : r;
      }
      class Uge extends Sge {
        constructor() {
          super(...arguments), this.hideFromClientToolCall = !0;
        }
      }
      function Lge(e) {
        return t => {
          const r = {
            ...t,
            ...e
          };
          return {
            addParameters: e => function (e, t) {
              return t && e instanceof ys.bv ? e.extend({
                request_smart_mode_approval: ys.zM().optional().describe("Set to true when immediately retrying the exact same command after Auto-review blocks it and you decide the user should approve it through the native approval card."),
                smart_mode_block_reason: ys.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when request_smart_mode_approval is true so the approval card shows the original classifier reason without re-running the classifier.")
              }) : e;
            }(e, r?.agentType !== TV.BACKGROUND && !0 === r?.smartModeClassifierMode),
            review: async (e, t) => {
              const {
                resourceAccessor: n,
                interactionHandler: s,
                meta: o,
                conversationId: i,
                rawArgs: a,
                command: c,
                workingDirectory: l,
                shellType: u,
                description: d,
                executionPlan: p,
                isBackground: m,
                requestedSandboxPolicy: h,
                analysis: f,
                protoClassifierResult: g,
                machineId: y,
                shellExecuteStartMs: w
              } = t;
              let v = !1,
                _ = !1;
              const b = r?.smartModeApprovalSurface ?? "host_machine",
                S = (e, t) => {
                  const n = !0 === r?.isReadonly ? h : Ege(h, r?.enableSandboxSharedBuildCache);
                  return {
                    surface: b,
                    command: c,
                    workingDirectory: l,
                    requestedSandboxPolicy: n,
                    isBackground: m,
                    isReadonly: r?.isReadonly ?? !1,
                    executionPlan: p,
                    blockReason: e,
                    ...(void 0 !== d && d.trim().length > 0 ? {
                      description: d.trim()
                    } : {}),
                    ...(void 0 !== t?.proposedAllowRule && t.proposedAllowRule.length > 0 ? {
                      proposedAllowRule: t.proposedAllowRule
                    } : {}),
                    ...(void 0 !== t?.proposedAllowRule && void 0 !== t.proposedAllowRuleReplaces ? {
                      proposedAllowRuleReplaces: t.proposedAllowRuleReplaces
                    } : {}),
                    ...(void 0 !== t?.appliedRules ? {
                      appliedRules: t.appliedRules
                    } : {})
                  };
                },
                k = async (e, t) => {
                  if (r?.agentType === TV.BACKGROUND) throw new Sge(c, l, t);
                  const s = n.get(Cge),
                    o = await async function (e, t, r) {
                      const n = bd(e);
                      if (void 0 === n) throw new Error("Auto-review shell approvals require a conversation id");
                      const s = Ige(r),
                        o = {
                          id: (0, Vu.randomUUID)(),
                          conversationId: n,
                          createdAtMs: Date.now(),
                          fingerprint: s,
                          blockReason: r.blockReason
                        };
                      return await t.createPendingRequest(e, o), {
                        requestId: o.id,
                        fingerprint: s,
                        conversationId: n,
                        blockReason: r.blockReason
                      };
                    }(e, s, S(t));
                  return new tm.UC({
                    requestId: o.requestId,
                    reason: o.blockReason
                  });
                };
              return {
                approval: await (async e => {
                  const t = Hfe({
                      agentType: r?.agentType,
                      requestContext: r?.requestContext,
                      smartModeClassifierMode: r?.smartModeClassifierMode,
                      smartModeClassifierShadowMode: r?.smartModeClassifierShadowMode,
                      devBlockState: r?.devSmartModeClassifierBlockState,
                      devDelayState: r?.devSmartModeClassifierDelayState
                    }),
                    x = t.enabled,
                    E = t.shadowEnabled,
                    I = t.devBlockState,
                    T = t.devDelayState,
                    C = function (e) {
                      return "required_permissions" in e ? e.required_permissions ?? [] : [];
                    }(a);
                  if (Pge.info(e, "Smart Mode shell preflight state", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    isBackground: m,
                    smartModeClassifierEnabled: x,
                    smartModeClassifierShadowEnabled: E,
                    autoModeSelected: t.autoModeSelected,
                    requestContextSmartAutoMode: r?.requestContext?.env?.smartModeClassifierAutoModeEnabled,
                    configuredSmartModeClassifierMode: !0 === r?.smartModeClassifierMode,
                    configuredSmartModeClassifierShadowMode: !0 === r?.smartModeClassifierShadowMode,
                    sandboxEnabled: !0 === r?.sandboxEnabled,
                    isReadonly: !0 === r?.isReadonly,
                    requestedSandboxPolicyType: xge(h?.type),
                    requestedPermissionCount: C.length,
                    requestedPermissions: C,
                    commandLength: c.length
                  }), Nge(a) && x && void 0 === r?.smartModeApprovalProvider) {
                    const t = Fge(a) ?? Rge;
                    return Pge.info(e, "Smart Mode shell native approval requested", {
                      toolCallId: o.toolCallId,
                      conversationId: i,
                      hasParentBlockReason: void 0 !== Fge(a),
                      isBackground: m
                    }), k(e, t);
                  }
                  if ((x || E) && !0 !== r?.disableSmartModeAllowlistPrecheck) {
                    const t = n.get(DG.GuN);
                    if (Pge.info(e, "Smart Mode shell allowlist precheck starting", {
                      toolCallId: o.toolCallId,
                      conversationId: i,
                      hasPrecheckExecutor: void 0 !== t,
                      classifierCommandCount: g?.commands.length ?? 0
                    }), void 0 !== t) try {
                      const r = await t.execute(e, new DG.CWo({
                        command: c,
                        workingDirectory: l,
                        parsingResult: f.structured,
                        classifierResult: g,
                        toolCallId: o.toolCallId
                      }), void 0 !== y ? {
                        execId: bge(e, `${o.toolCallId}:allowlist-precheck`),
                        machineId: y
                      } : void 0);
                      if (Pge.info(e, "Smart Mode shell allowlist precheck completed", {
                        toolCallId: o.toolCallId,
                        conversationId: i,
                        allowlisted: r.allowlisted
                      }), r.allowlisted) return;
                    } catch (t) {
                      if (t instanceof Error && "AbortError" === t.name) throw t;
                      if (AG(t)) throw t;
                      Pge.warn(e, "Shell allowlist precheck failed", {
                        error: t instanceof Error ? t.message : String(t)
                      });
                    }
                  }
                  const P = function ({
                    rawArgs: e,
                    requestedSandboxPolicy: t,
                    sandboxEnabled: r
                  }) {
                    return r && void 0 !== t && t.type !== Dk.vc.INSECURE_NONE && function (e) {
                      return 0 === ("required_permissions" in e ? e.required_permissions ?? [] : []).length;
                    }(e);
                  }({
                    rawArgs: a,
                    requestedSandboxPolicy: h,
                    sandboxEnabled: r?.sandboxEnabled ?? !1
                  });
                  if (P) return void Pge.info(e, "Smart Mode shell sandbox autorun bypass", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    sandboxEnabled: !0 === r?.sandboxEnabled,
                    requestedSandboxPolicyType: xge(h?.type),
                    requestedPermissionCount: C.length
                  });
                  const A = !1 !== r?.loadSmartModeWorkspacePermissionFiles,
                    R = await qge(e, {
                      resourceAccessor: n,
                      enabled: x,
                      shadowEnabled: E,
                      command: c,
                      workingDirectory: l,
                      shell: u,
                      description: d,
                      rawArgs: a,
                      executionPlan: p,
                      isBackground: m,
                      requestedSandboxPolicy: h,
                      sandboxEnabled: r?.sandboxEnabled ?? !1,
                      isReadonly: r?.isReadonly ?? !1,
                      surfaceLabel: b,
                      toolCallId: o.toolCallId,
                      stateHandler: o.stateHandler,
                      devSmartModeClassifierBlockState: I,
                      devSmartModeClassifierDelayState: T,
                      workspacePaths: A ? o.workspacePaths : void 0,
                      userAutoRunInstructions: A ? o.userAutoRunInstructions ?? r?.userAutoRunInstructions : r?.userAutoRunInstructions,
                      projectAutoRunInstructions: A ? o.projectAutoRunInstructions ?? r?.projectAutoRunInstructions : r?.projectAutoRunInstructions,
                      extractSmartModeClassifierConversationContext: r?.extractSmartModeClassifierConversationContext,
                      suppressClassifierTelemetryIds: r?.suppressSmartModeClassifierTelemetryIds,
                      classifierMaxAttempts: r?.smartModeClassifierMaxAttempts
                    });
                  if ("allow" === R.kind) return v = x, void Pge.info(e, "Smart Mode shell classifier allowed", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    smartModeClassifierEnabled: x,
                    smartModeClassifierShadowEnabled: E,
                    isBackground: m
                  });
                  if ("reject" === R.kind) throw Pge.info(e, "Smart Mode shell classifier rejected", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    hasReason: R.reason.length > 0,
                    isBackground: m
                  }), new Sge(c, l, R.reason, Ez.OTHER_ERROR);
                  if (Pge.info(e, "Smart Mode shell classifier blocked", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    hasReason: R.reason.length > 0,
                    hasApprovalProvider: void 0 !== r?.smartModeApprovalProvider,
                    approvalRetryRequested: Nge(a),
                    isBackground: m
                  }), void 0 !== r?.smartModeApprovalProvider && Nge(a)) {
                    const t = S(R.reason, {
                        proposedAllowRule: R.proposedAllowRule,
                        proposedAllowRuleReplaces: R.proposedAllowRuleReplaces,
                        appliedRules: R.appliedRules
                      }),
                      n = r.smartModeApprovalProvider,
                      a = await Jz(e, () => n.requestApproval({
                        kind: "shell",
                        machineId: y,
                        target: t,
                        fingerprint: Ige(t),
                        toolCallId: o.toolCallId,
                        conversationId: i,
                        signal: s.getAbortSignal(e)
                      }));
                    if ((e => {
                      const t = s.getAbortSignal(e);
                      if (t.aborted) throw new kge({
                        command: c,
                        workingDirectory: l,
                        elapsedMs: Date.now() - w,
                        cause: t.reason
                      });
                    })(e), !a.approved) throw new Sge(c, l, a.reason ?? R.reason);
                    return _ = !0, void Pge.info(e, "Smart Mode shell approval provider allowed", {
                      toolCallId: o.toolCallId,
                      conversationId: i,
                      isBackground: m
                    });
                  }
                  throw new Uge(c, l, `${R.reason}\n\n<system_reminder>\nAuto-review blocked this autonomous tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same Shell call with request_smart_mode_approval set to true AND smart_mode_block_reason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the command, add permissions, or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.\n</system_reminder>`);
                })(e),
                classifierAllowed: v,
                providerApproved: _
              };
            }
          };
        };
      }
      Uge.telemetryName = "SmartModeShellBlockedAutonomousError";
      const $ge = ys.Ik({
          requestSmartModeApproval: ys.zM().optional().describe("Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."),
          smartModeBlockReason: ys.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
        }),
        jge = Ife,
        Gge = jge;
      function zge({
        url: e,
        parsedUrl: t,
        projectPermissions: r
      }) {
        return new DG.RZw({
          action: "web_fetch",
          arguments: Ux.Struct.fromJson((n = {
            url: e,
            normalized_url: t.href,
            protocol: t.protocol,
            hostname: t.hostname,
            pathname: t.pathname,
            search: t.search.length > 0 ? t.search : void 0,
            hash: t.hash.length > 0 ? t.hash : void 0,
            origin: t.origin,
            project_permissions: r
          }, JSON.parse(JSON.stringify(n))))
        });
        var n;
      }
      async function Wge(e, t) {
        return await Efe(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }