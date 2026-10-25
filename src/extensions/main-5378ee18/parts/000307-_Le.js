async function _Le(e, t, r) {
        const n = t.resourceAccessor.get(cLe),
          o = await async function (e, t, r) {
            const n = em(e);
            if (void 0 === n) throw new Error("Auto-review MCP approvals require a conversation id");
            const o = aLe(r),
              s = {
                id: (0, Ah.randomUUID)(),
                conversationId: n,
                createdAtMs: Date.now(),
                fingerprint: o,
                blockReason: r.blockReason
              };
            return await t.createPendingRequest(e, s), {
              requestId: s.id,
              fingerprint: o,
              conversationId: n,
              blockReason: r.blockReason
            };
          }(e, n, bLe(t, r));
        return new Uf.UC({
          requestId: o.requestId,
          reason: o.blockReason
        });
      }
      async function SLe(e, t, r, n) {
        const o = await yY(e, () => r.requestApproval({
          kind: "mcp",
          target: n,
          fingerprint: aLe(n),
          toolCallId: t.toolCallId,
          conversationId: em(e),
          signal: t.signal
        }));
        if (t.signal.aborted) throw new $Y();
        if (o.approved) return;
        const s = new UY(o.reason ?? n.blockReason);
        throw await t.onRejectWithoutNativeApproval?.(s), s;
      }
      async function xLe(e, t) {
        if (t.enabled && !0 === t.requestSmartModeApproval && void 0 === t.approvalProvider) {
          const r = void 0 !== t.smartModeBlockReason && t.smartModeBlockReason.trim().length > 0 ? t.smartModeBlockReason.trim() : fLe;
          if (t.agentType === $X.BACKGROUND) {
            const e = new UY(r);
            throw await t.onRejectWithoutNativeApproval?.(e), e;
          }
          return _Le(e, t, r);
        }
        const r = await wLe(e, {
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
          if (void 0 !== t.approvalProvider) return SLe(e, t, t.approvalProvider, bLe(t, r.reason));
          const n = new UY(r.reason, cY.OTHER_ERROR);
          throw await t.onRejectWithoutNativeApproval?.(n), n;
        }
        if (void 0 !== t.approvalProvider && !0 === t.requestSmartModeApproval) return SLe(e, t, t.approvalProvider, bLe(t, r.reason, {
          proposedAllowRule: r.proposedAllowRule,
          proposedAllowRuleReplaces: r.proposedAllowRuleReplaces,
          appliedRules: r.appliedRules
        }));
        const n = new UY((o = r.reason, s = !0 === t.useNestedMcpDetails, `${o}${s ? hLe : pLe}` + (t.approvalProvider?.blockedReminder?.(t.target) ?? "")));
        var o, s;
        throw await t.onRejectWithoutNativeApproval?.(n), n;
      }
      const kLe = ys.Ik({
        requestSmartModeApproval: ys.zM().optional().describe("Set to true when immediately retrying the exact same MCP call after Auto-review blocks it and you decide the user should approve it through the native approval card."),
        smartModeBlockReason: ys.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
      });
      function TLe(e) {
        return t => {
          const r = {
              ...t,
              ...e
            },
            {
              resourceAccessor: n,
              agentType: o,
              requestContext: s,
              smartModeClassifierMode: i = !1,
              smartModeClassifierShadowMode: a = !1,
              smartModeApprovalProvider: l,
              devSmartModeClassifierBlockState: c,
              devSmartModeClassifierDelayState: u,
              dynamicToolRegistry: d,
              extractSmartModeClassifierConversationContext: p,
              userAutoRunInstructions: h,
              projectAutoRunInstructions: m,
              suppressSmartModeClassifierTelemetryIds: f,
              smartModeClassifierMaxAttempts: g,
              loadSmartModeWorkspacePermissionFiles: y = !0,
              disableSmartModeAllowlistPrecheck: v = !1
            } = r,
            w = void 0 !== d;
          return {
            approvalRetryParametersSchema: kLe,
            offersApprovalRetryParameters: i,
            review: async (e, t) => {
              const {
                  meta: r,
                  args: d,
                  descriptor: b,
                  toolDescriptor: _,
                  toolDefinitionPath: S,
                  serverDisplayName: x,
                  mcpMode: k,
                  symbolicPathArgumentsForClassifier: T,
                  symbolicPathArgumentBindings: E,
                  abortSignal: C,
                  onRejectWithoutNativeApproval: I
                } = t,
                A = XFe({
                  agentType: o,
                  requestContext: s,
                  smartModeClassifierMode: i,
                  smartModeClassifierShadowMode: a,
                  devBlockState: c,
                  devDelayState: u
                }),
                P = A.enabled,
                M = A.shadowEnabled,
                R = A.devBlockState,
                O = A.devDelayState;
              let D = !1;
              if ((P || M) && !0 !== d.requestSmartModeApproval && !v) {
                const t = n.get(GW.ODj);
                if (void 0 !== t) try {
                  D = (await t.execute(e, new GW.cME({
                    providerIdentifier: x,
                    toolName: d.toolName,
                    toolCallId: r.toolCallId,
                    annotationsJson: _?.annotationsJson
                  }))).allowlisted;
                } catch (t) {
                  if (t instanceof Error && "AbortError" === t.name) throw t;
                  if (wG(t)) throw t;
                  uLe.warn(e, "MCP allowlist precheck failed", {
                    error: t instanceof Error ? t.message : String(t)
                  });
                }
              }
              const N = _?.description ?? "",
                F = JSON.stringify(_?.inputSchema?.toJson() ?? null),
                L = NQ(_?.annotationsJson),
                U = JSON.stringify({
                  description: N,
                  inputSchema: _?.inputSchema?.toJson() ?? null,
                  annotations: L ?? null
                }),
                B = void 0 === l ? void 0 : {
                  identity: S ?? `${d.server}:${d.toolName}`,
                  hash: void 0 === _ ? void 0 : (0, Ah.createHash)("sha256").update(U).digest("hex")
                },
                $ = void 0 === l ? void 0 : {
                  description: N.slice(0, 4e3),
                  input_schema_json: F.slice(0, 12e3),
                  ...(void 0 === L ? {} : {
                    annotations: L
                  }),
                  definition_hash: B?.hash ?? "",
                  truncated: N.length > 4e3 || F.length > 12e3
                },
                q = y,
                j = D ? void 0 : await xLe(e, {
                  resourceAccessor: n,
                  enabled: P,
                  shadowEnabled: M,
                  toolCallId: r.toolCallId,
                  stateHandler: r.stateHandler,
                  devSmartModeClassifierBlockState: R,
                  devSmartModeClassifierDelayState: O,
                  workspacePaths: q ? r.workspacePaths : void 0,
                  userAutoRunInstructions: q ? r.userAutoRunInstructions ?? h : h,
                  projectAutoRunInstructions: q ? r.projectAutoRunInstructions ?? m : m,
                  requestSmartModeApproval: d.requestSmartModeApproval,
                  smartModeBlockReason: d.smartModeBlockReason,
                  description: d.description,
                  approvalProvider: l,
                  signal: C,
                  useNestedMcpDetails: w,
                  agentType: o,
                  toolDefinitionBinding: B,
                  extractSmartModeClassifierConversationContext: p,
                  suppressClassifierTelemetryIds: f,
                  classifierMaxAttempts: g,
                  target: {
                    serverIdentifier: d.server,
                    serverName: b?.serverName,
                    serverDisplayName: x,
                    toolName: d.toolName,
                    mcpMode: k,
                    mcpArguments: d.arguments,
                    symbolicPathArguments: T,
                    symbolicPathArgumentBindings: E,
                    toolDefinitionMetadata: $
                  },
                  onRejectWithoutNativeApproval: I
                });
              return {
                approval: j,
                skipApproval: void 0 === j && P && !D && !DQ(L)
              };
            },
            cancelApproval: async (e, t) => {
              await async function (e, t, r) {
                await t.deletePendingRequest(e, r);
              }(e, n.get(cLe), t.requestId);
            }
          };
        };
      }
      function ELe(e, t) {
        const r = Kh(e);
        return _Y(void 0 === r ? t : `${r}:${t}`);
      }
      class CLe extends FY {
        constructor(e, t, r, n = cY.USER_REJECTED) {
          super(n, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: `Rejected: ${r}`
          }), this.command = e, this.workingDirectory = t, this.reason = r;
        }
      }
      CLe.telemetryName = "ShellRejectedError";
      class ILe extends FY {
        constructor(e) {
          const t = KG(e.cause),
            r = void 0 === t ? "Aborted" : XG({
              toolName: "shell",
              executionTimeoutMs: t
            });
          super(void 0 === t ? cY.ABORTED : cY.TIMEOUT, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: r
          }), this.command = e.command, this.workingDirectory = e.workingDirectory, this.elapsedMs = e.elapsedMs, this.partialOutput = e.partialOutput ?? "", void 0 !== e.cause && (this.cause = e.cause);
        }
      }
      function ALe(e) {
        switch (e) {
          case B.vc.WORKSPACE_READONLY:
            return "readonly";
          case B.vc.WORKSPACE_READWRITE:
            return "readwrite";
          case B.vc.INSECURE_NONE:
            return "none";
          default:
            return "unspecified";
        }
      }
      function PLe(e, t) {
        return new B.Mw({
          type: B.vc.INSECURE_NONE,
          enableSharedBuildCache: e?.enableSharedBuildCache ?? t
        });
      }
      ILe.telemetryName = "ShellAbortedError";
      function MLe(e) {
        return (0, Ah.createHash)("sha256").update(JSON.stringify({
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
      class RLe {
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
      const OLe = (0, GW.Zg0)("agent/smart-mode-shell-approval-store", () => {
        throw new Error("Auto-review shell approval store is not configured");
      }, () => {});
      const DLe = (0, dt.h)("tools/shell"),
        NLe = MFe,
        FLe = NLe;
      function LLe(e) {
        switch (e) {
          case $._d.CANCEL:
            return "cancel";
          case $._d.BACKGROUND:
            return "background";
          default:
            return "unspecified";
        }
      }
      function ULe(e) {
        if (void 0 !== e) return {
          type: ALe(e.type),
          network_access: e.networkAccess,
          has_additional_readwrite_paths: e.additionalReadwritePaths.length > 0,
          enable_shared_build_cache: e.enableSharedBuildCache
        };
      }
      function BLe({
        command: e,
        workingDirectory: t,
        shell: r,
        description: n,
        rawArgs: o,
        executionPlan: s,
        requestedSandboxPolicy: i,
        sandboxEnabled: a,
        isReadonly: l,
        surfaceLabel: c,
        projectPermissions: u
      }) {
        const d = "required_permissions" in o ? o.required_permissions ?? [] : [],
          p = "timeout" in o ? o.timeout : void 0,
          h = "block_until_ms" in o ? o.block_until_ms : void 0,
          m = "is_background" in o && !0 === o.is_background;
        return new GW.RZw({
          action: "shell",
          arguments: M.Struct.fromJson((f = {
            command: e,
            working_directory: t,
            shell: r,
            execution_surface: c,
            description: n,
            background: {
              requested: m,
              start_in_background: s.shouldStartInBackground
            },
            timeout: {
              requested_timeout_ms: p,
              requested_block_until_ms: h,
              background_after_ms: s.backgroundAfterMs,
              hard_timeout_ms: s.hardTimeoutMs,
              timeout_behavior: LLe(s.timeoutBehavior)
            },
            permissions: {
              requested_permissions: d,
              sandbox_enabled: a,
              is_readonly: l,
              requested_sandbox_policy: ULe(i)
            },
            project_permissions: u
          }, JSON.parse(JSON.stringify(f))))
        });
        var f;
      }
      async function $Le(e, t) {
        return void 0 === t.stateHandler ? [] : void 0 !== t.extractSmartModeClassifierConversationContext ? await t.extractSmartModeClassifierConversationContext(e, t.stateHandler) : await kFe(e, t.stateHandler);
      }
      async function qLe(e, t) {
        return await PFe(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }
      async function jLe(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await ZFe(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: GFe
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(GW.XPF),
                [n, o] = await Promise.all([$Le(e, t), qLe(0, t)]);
              await ZFe(t.devSmartModeClassifierDelayState), await BFe(e, r, new GW.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: em(e),
                target: BLe({
                  ...t,
                  projectPermissions: o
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
          const r = t.resourceAccessor.get(GW.XPF),
            [n, o] = await Promise.all([$Le(e, t), qLe(0, t)]);
          await ZFe(t.devSmartModeClassifierDelayState);
          const s = await BFe(e, r, new GW.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: em(e),
            target: BLe({
              ...t,
              projectPermissions: o
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths, {
            suppressToolCallIdLogging: !0 === t.suppressClassifierTelemetryIds,
            maxAttempts: t.classifierMaxAttempts
          });
          if ("success" === s.result.case && s.result.value.decision === GW.mHV.BLOCK) return {
            kind: "block",
            reason: s.result.value.blockReason ?? "Command blocked by Auto-review preflight",
            ...(void 0 !== s.result.value.proposedAllowRule ? {
              proposedAllowRule: s.result.value.proposedAllowRule
            } : {}),
            ...(void 0 !== s.result.value.proposedAllowRuleReplaces ? {
              proposedAllowRuleReplaces: s.result.value.proposedAllowRuleReplaces
            } : {}),
            ...(s.result.value.appliedRules.length > 0 ? {
              appliedRules: s.result.value.appliedRules
            } : {})
          };
          if ("success" !== s.result.case || s.result.value.decision !== GW.mHV.ALLOW) return {
            kind: "reject",
            reason: NLe
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          if (e instanceof CLe) throw e;
          return {
            kind: "reject",
            reason: NLe
          };
        }
        return {
          kind: "allow"
        };
      }
      function JLe(e) {
        return "request_smart_mode_approval" in e && !0 === e.request_smart_mode_approval;
      }
      function zLe(e) {
        if (!("smart_mode_block_reason" in e)) return;
        const t = e.smart_mode_block_reason;
        if ("string" != typeof t) return;
        const r = t.trim();
        return 0 === r.length ? void 0 : r;
      }
      class HLe extends CLe {
        constructor() {
          super(...arguments), this.hideFromClientToolCall = !0;
        }
      }
      function WLe(e) {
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
            }(e, r?.agentType !== $X.BACKGROUND && !0 === r?.smartModeClassifierMode),
            review: async (e, t) => {
              const {
                resourceAccessor: n,
                interactionHandler: o,
                meta: s,
                conversationId: i,
                rawArgs: a,
                command: l,
                workingDirectory: c,
                shellType: u,
                description: d,
                executionPlan: p,
                isBackground: h,
                requestedSandboxPolicy: m,
                analysis: f,
                protoClassifierResult: g,
                machineId: y,
                shellExecuteStartMs: v
              } = t;
              let w = !1,
                b = !1;
              const _ = r?.smartModeApprovalSurface ?? "host_machine",
                S = (e, t) => {
                  const n = !0 === r?.isReadonly ? m : PLe(m, r?.enableSandboxSharedBuildCache);
                  return {
                    surface: _,
                    command: l,
                    workingDirectory: c,
                    requestedSandboxPolicy: n,
                    isBackground: h,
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
                x = async (e, t) => {
                  if (r?.agentType === $X.BACKGROUND) throw new CLe(l, c, t);
                  const o = n.get(OLe),
                    s = await async function (e, t, r) {
                      const n = em(e);
                      if (void 0 === n) throw new Error("Auto-review shell approvals require a conversation id");
                      const o = MLe(r),
                        s = {
                          id: (0, Ah.randomUUID)(),
                          conversationId: n,
                          createdAtMs: Date.now(),
                          fingerprint: o,
                          blockReason: r.blockReason
                        };
                      return await t.createPendingRequest(e, s), {
                        requestId: s.id,
                        fingerprint: o,
                        conversationId: n,
                        blockReason: r.blockReason
                      };
                    }(e, o, S(t));
                  return new Uf.UC({
                    requestId: s.requestId,
                    reason: s.blockReason
                  });
                };
              return {
                approval: await (async e => {
                  const t = XFe({
                      agentType: r?.agentType,
                      requestContext: r?.requestContext,
                      smartModeClassifierMode: r?.smartModeClassifierMode,
                      smartModeClassifierShadowMode: r?.smartModeClassifierShadowMode,
                      devBlockState: r?.devSmartModeClassifierBlockState,
                      devDelayState: r?.devSmartModeClassifierDelayState
                    }),
                    k = t.enabled,
                    T = t.shadowEnabled,
                    E = t.devBlockState,
                    C = t.devDelayState,
                    I = function (e) {
                      return "required_permissions" in e ? e.required_permissions ?? [] : [];
                    }(a);
                  if (DLe.info(e, "Smart Mode shell preflight state", {
                    toolCallId: s.toolCallId,
                    conversationId: i,
                    isBackground: h,
                    smartModeClassifierEnabled: k,
                    smartModeClassifierShadowEnabled: T,
                    autoModeSelected: t.autoModeSelected,
                    requestContextSmartAutoMode: r?.requestContext?.env?.smartModeClassifierAutoModeEnabled,
                    configuredSmartModeClassifierMode: !0 === r?.smartModeClassifierMode,
                    configuredSmartModeClassifierShadowMode: !0 === r?.smartModeClassifierShadowMode,
                    sandboxEnabled: !0 === r?.sandboxEnabled,
                    isReadonly: !0 === r?.isReadonly,
                    requestedSandboxPolicyType: ALe(m?.type),
                    requestedPermissionCount: I.length,
                    requestedPermissions: I,
                    commandLength: l.length
                  }), JLe(a) && k && void 0 === r?.smartModeApprovalProvider) {
                    const t = zLe(a) ?? FLe;
                    return DLe.info(e, "Smart Mode shell native approval requested", {
                      toolCallId: s.toolCallId,
                      conversationId: i,
                      hasParentBlockReason: void 0 !== zLe(a),
                      isBackground: h
                    }), x(e, t);
                  }
                  if ((k || T) && !0 !== r?.disableSmartModeAllowlistPrecheck) {
                    const t = n.get(GW.GuN);
                    if (DLe.info(e, "Smart Mode shell allowlist precheck starting", {
                      toolCallId: s.toolCallId,
                      conversationId: i,
                      hasPrecheckExecutor: void 0 !== t,
                      classifierCommandCount: g?.commands.length ?? 0
                    }), void 0 !== t) try {
                      const r = await t.execute(e, new GW.CWo({
                        command: l,
                        workingDirectory: c,
                        parsingResult: f.structured,
                        classifierResult: g,
                        toolCallId: s.toolCallId
                      }), void 0 !== y ? {
                        execId: ELe(e, `${s.toolCallId}:allowlist-precheck`),
                        machineId: y
                      } : void 0);
                      if (DLe.info(e, "Smart Mode shell allowlist precheck completed", {
                        toolCallId: s.toolCallId,
                        conversationId: i,
                        allowlisted: r.allowlisted
                      }), r.allowlisted) return;
                    } catch (t) {
                      if (t instanceof Error && "AbortError" === t.name) throw t;
                      if (wG(t)) throw t;
                      DLe.warn(e, "Shell allowlist precheck failed", {
                        error: t instanceof Error ? t.message : String(t)
                      });
                    }
                  }
                  const A = function ({
                    rawArgs: e,
                    requestedSandboxPolicy: t,
                    sandboxEnabled: r
                  }) {
                    return r && void 0 !== t && t.type !== B.vc.INSECURE_NONE && function (e) {
                      return 0 === ("required_permissions" in e ? e.required_permissions ?? [] : []).length;
                    }(e);
                  }({
                    rawArgs: a,
                    requestedSandboxPolicy: m,
                    sandboxEnabled: r?.sandboxEnabled ?? !1
                  });
                  if (A) return void DLe.info(e, "Smart Mode shell sandbox autorun bypass", {
                    toolCallId: s.toolCallId,
                    conversationId: i,
                    sandboxEnabled: !0 === r?.sandboxEnabled,
                    requestedSandboxPolicyType: ALe(m?.type),
                    requestedPermissionCount: I.length
                  });
                  const P = !1 !== r?.loadSmartModeWorkspacePermissionFiles,
                    M = await jLe(e, {
                      resourceAccessor: n,
                      enabled: k,
                      shadowEnabled: T,
                      command: l,
                      workingDirectory: c,
                      shell: u,
                      description: d,
                      rawArgs: a,
                      executionPlan: p,
                      isBackground: h,
                      requestedSandboxPolicy: m,
                      sandboxEnabled: r?.sandboxEnabled ?? !1,
                      isReadonly: r?.isReadonly ?? !1,
                      surfaceLabel: _,
                      toolCallId: s.toolCallId,
                      stateHandler: s.stateHandler,
                      devSmartModeClassifierBlockState: E,
                      devSmartModeClassifierDelayState: C,
                      workspacePaths: P ? s.workspacePaths : void 0,
                      userAutoRunInstructions: P ? s.userAutoRunInstructions ?? r?.userAutoRunInstructions : r?.userAutoRunInstructions,
                      projectAutoRunInstructions: P ? s.projectAutoRunInstructions ?? r?.projectAutoRunInstructions : r?.projectAutoRunInstructions,
                      extractSmartModeClassifierConversationContext: r?.extractSmartModeClassifierConversationContext,
                      suppressClassifierTelemetryIds: r?.suppressSmartModeClassifierTelemetryIds,
                      classifierMaxAttempts: r?.smartModeClassifierMaxAttempts
                    });
                  if ("allow" === M.kind) return w = k, void DLe.info(e, "Smart Mode shell classifier allowed", {
                    toolCallId: s.toolCallId,
                    conversationId: i,
                    smartModeClassifierEnabled: k,
                    smartModeClassifierShadowEnabled: T,
                    isBackground: h
                  });
                  if ("reject" === M.kind) throw DLe.info(e, "Smart Mode shell classifier rejected", {
                    toolCallId: s.toolCallId,
                    conversationId: i,
                    hasReason: M.reason.length > 0,
                    isBackground: h
                  }), new CLe(l, c, M.reason, cY.OTHER_ERROR);
                  if (DLe.info(e, "Smart Mode shell classifier blocked", {
                    toolCallId: s.toolCallId,
                    conversationId: i,
                    hasReason: M.reason.length > 0,
                    hasApprovalProvider: void 0 !== r?.smartModeApprovalProvider,
                    approvalRetryRequested: JLe(a),
                    isBackground: h
                  }), void 0 !== r?.smartModeApprovalProvider && JLe(a)) {
                    const t = S(M.reason, {
                        proposedAllowRule: M.proposedAllowRule,
                        proposedAllowRuleReplaces: M.proposedAllowRuleReplaces,
                        appliedRules: M.appliedRules
                      }),
                      n = r.smartModeApprovalProvider,
                      a = await yY(e, () => n.requestApproval({
                        kind: "shell",
                        machineId: y,
                        target: t,
                        fingerprint: MLe(t),
                        toolCallId: s.toolCallId,
                        conversationId: i,
                        signal: o.getAbortSignal(e)
                      }));
                    if ((e => {
                      const t = o.getAbortSignal(e);
                      if (t.aborted) throw new ILe({
                        command: l,
                        workingDirectory: c,
                        elapsedMs: Date.now() - v,
                        cause: t.reason
                      });
                    })(e), !a.approved) throw new CLe(l, c, a.reason ?? M.reason);
                    return b = !0, void DLe.info(e, "Smart Mode shell approval provider allowed", {
                      toolCallId: s.toolCallId,
                      conversationId: i,
                      isBackground: h
                    });
                  }
                  throw new HLe(l, c, `${M.reason}\n\n<system_reminder>\nAuto-review blocked this autonomous tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same Shell call with request_smart_mode_approval set to true AND smart_mode_block_reason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the command, add permissions, or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.\n</system_reminder>`);
                })(e),
                classifierAllowed: w,
                providerApproved: b
              };
            }
          };
        };
      }
      HLe.telemetryName = "SmartModeShellBlockedAutonomousError";
      const GLe = ys.Ik({
          requestSmartModeApproval: ys.zM().optional().describe("Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."),
          smartModeBlockReason: ys.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
        }),
        YLe = MFe,
        VLe = YLe;
      function KLe({
        url: e,
        parsedUrl: t,
        projectPermissions: r
      }) {
        return new GW.RZw({
          action: "web_fetch",
          arguments: M.Struct.fromJson((n = {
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
      async function ZLe(e, t) {
        return await PFe(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }