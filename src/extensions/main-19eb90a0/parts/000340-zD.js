function zD(e, t, r) {
        const n = e.description?.trim();
        return {
          serverIdentifier: e.target.serverIdentifier,
          serverName: e.target.serverName,
          serverDisplayName: e.target.serverDisplayName,
          toolName: e.target.toolName,
          mcpMode: e.target.mcpMode,
          mcpArguments: e.target.mcpArguments,
          symbolicPathArguments: e.target.symbolicPathArgumentBindings,
          toolDefinitionIdentity: e.toolDefinitionBinding?.identity,
          toolDefinitionHash: e.toolDefinitionBinding?.hash,
          blockReason: t,
          ...(void 0 !== n && n.length > 0 ? {
            description: n
          } : {}),
          ...(void 0 !== r?.proposedAllowRule && r.proposedAllowRule.length > 0 ? {
            proposedAllowRule: r.proposedAllowRule
          } : {}),
          ...(void 0 !== r?.proposedAllowRule && void 0 !== r.proposedAllowRuleReplaces ? {
            proposedAllowRuleReplaces: r.proposedAllowRuleReplaces
          } : {}),
          ...(void 0 !== r?.appliedRules ? {
            appliedRules: r.appliedRules
          } : {})
        };
      }
      async function HD(e, t, r) {
        const n = t.resourceAccessor.get(BD),
          s = await async function (e, t, r) {
            const n = (0, O.Hv)(e);
            if (void 0 === n) throw new Error("Auto-review MCP approvals require a conversation id");
            const s = AD(r),
              o = {
                id: (0, J.randomUUID)(),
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
          }(e, n, zD(t, r));
        return new kR.UC({
          requestId: s.requestId,
          reason: s.blockReason
        });
      }
      async function WD(e, t, r, n) {
        const s = await hr(e, () => r.requestApproval({
          kind: "mcp",
          target: n,
          fingerprint: AD(n),
          toolCallId: t.toolCallId,
          conversationId: (0, O.Hv)(e),
          signal: t.signal
        }));
        if (t.signal.aborted) throw new Dr();
        if (s.approved) return;
        const o = new qr(s.reason ?? n.blockReason);
        throw await t.onRejectWithoutNativeApproval?.(o), o;
      }
      async function KD(e, t) {
        if (t.enabled && !0 === t.requestSmartModeApproval && void 0 === t.approvalProvider) {
          const r = void 0 !== t.smartModeBlockReason && t.smartModeBlockReason.trim().length > 0 ? t.smartModeBlockReason.trim() : FD;
          if (t.agentType === yi.BACKGROUND) {
            const e = new qr(r);
            throw await t.onRejectWithoutNativeApproval?.(e), e;
          }
          return HD(e, t, r);
        }
        const r = await GD(e, {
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
          if (void 0 !== t.approvalProvider) return WD(e, t, t.approvalProvider, zD(t, r.reason));
          const n = new qr(r.reason, ir.OTHER_ERROR);
          throw await t.onRejectWithoutNativeApproval?.(n), n;
        }
        if (void 0 !== t.approvalProvider && !0 === t.requestSmartModeApproval) return WD(e, t, t.approvalProvider, zD(t, r.reason, {
          proposedAllowRule: r.proposedAllowRule,
          proposedAllowRuleReplaces: r.proposedAllowRuleReplaces,
          appliedRules: r.appliedRules
        }));
        const n = new qr((s = r.reason, o = !0 === t.useNestedMcpDetails, `${s}${o ? ND : DD}` + (t.approvalProvider?.blockedReminder?.(t.target) ?? "")));
        var s, o;
        throw await t.onRejectWithoutNativeApproval?.(n), n;
      }
      const VD = nt.Ik({
        requestSmartModeApproval: nt.zM().optional().describe("Set to true when immediately retrying the exact same MCP call after Auto-review blocks it and you decide the user should approve it through the native approval card."),
        smartModeBlockReason: nt.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
      });
      function YD(e) {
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
            approvalRetryParametersSchema: VD,
            offersApprovalRetryParameters: i,
            review: async (e, t) => {
              const {
                  meta: r,
                  args: d,
                  descriptor: _,
                  toolDescriptor: b,
                  toolDefinitionPath: S,
                  serverDisplayName: k,
                  mcpMode: I,
                  symbolicPathArgumentsForClassifier: x,
                  symbolicPathArgumentBindings: E,
                  abortSignal: C,
                  onRejectWithoutNativeApproval: T
                } = t,
                P = bD({
                  agentType: s,
                  requestContext: o,
                  smartModeClassifierMode: i,
                  smartModeClassifierShadowMode: a,
                  devBlockState: l,
                  devDelayState: u
                }),
                A = P.enabled,
                R = P.shadowEnabled,
                B = P.devBlockState,
                M = P.devDelayState;
              let q = !1;
              if ((A || R) && !0 !== d.requestSmartModeApproval && !w) {
                const t = n.get(gt.ODj);
                if (void 0 !== t) try {
                  q = (await t.execute(e, new gt.cME({
                    providerIdentifier: k,
                    toolName: d.toolName,
                    toolCallId: r.toolCallId,
                    annotationsJson: b?.annotationsJson
                  }))).allowlisted;
                } catch (t) {
                  if (t instanceof Error && "AbortError" === t.name) throw t;
                  if (ut(t)) throw t;
                  qD.warn(e, "MCP allowlist precheck failed", {
                    error: t instanceof Error ? t.message : String(t)
                  });
                }
              }
              const O = b?.description ?? "",
                D = JSON.stringify(b?.inputSchema?.toJson() ?? null),
                N = (0, ma.yC)(b?.annotationsJson),
                U = JSON.stringify({
                  description: O,
                  inputSchema: b?.inputSchema?.toJson() ?? null,
                  annotations: N ?? null
                }),
                F = void 0 === c ? void 0 : {
                  identity: S ?? `${d.server}:${d.toolName}`,
                  hash: void 0 === b ? void 0 : (0, J.createHash)("sha256").update(U).digest("hex")
                },
                $ = void 0 === c ? void 0 : {
                  description: O.slice(0, 4e3),
                  input_schema_json: D.slice(0, 12e3),
                  ...(void 0 === N ? {} : {
                    annotations: N
                  }),
                  definition_hash: F?.hash ?? "",
                  truncated: O.length > 4e3 || D.length > 12e3
                },
                L = y,
                j = q ? void 0 : await KD(e, {
                  resourceAccessor: n,
                  enabled: A,
                  shadowEnabled: R,
                  toolCallId: r.toolCallId,
                  stateHandler: r.stateHandler,
                  devSmartModeClassifierBlockState: B,
                  devSmartModeClassifierDelayState: M,
                  workspacePaths: L ? r.workspacePaths : void 0,
                  userAutoRunInstructions: L ? r.userAutoRunInstructions ?? m : m,
                  projectAutoRunInstructions: L ? r.projectAutoRunInstructions ?? h : h,
                  requestSmartModeApproval: d.requestSmartModeApproval,
                  smartModeBlockReason: d.smartModeBlockReason,
                  description: d.description,
                  approvalProvider: c,
                  signal: C,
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
                    mcpMode: I,
                    mcpArguments: d.arguments,
                    symbolicPathArguments: x,
                    symbolicPathArgumentBindings: E,
                    toolDefinitionMetadata: $
                  },
                  onRejectWithoutNativeApproval: T
                });
              return {
                approval: j,
                skipApproval: void 0 === j && A && !q && !(0, ma.cB)(N)
              };
            },
            cancelApproval: async (e, t) => {
              await async function (e, t, r) {
                await t.deletePendingRequest(e, r);
              }(e, n.get(BD), t.requestId);
            }
          };
        };
      }
      function ZD(e, t) {
        const r = (0, O.RE)(e);
        return wr(void 0 === r ? t : `${r}:${t}`);
      }
      class QD extends Br {
        constructor(e, t, r, n = ir.USER_REJECTED) {
          super(n, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: `Rejected: ${r}`
          }), this.command = e, this.workingDirectory = t, this.reason = r;
        }
      }
      QD.telemetryName = "ShellRejectedError";
      class XD extends Br {
        constructor(e) {
          const t = Wt(e.cause),
            r = void 0 === t ? "Aborted" : Vt({
              toolName: "shell",
              executionTimeoutMs: t
            });
          super(void 0 === t ? ir.ABORTED : ir.TIMEOUT, {
            error: r,
            clientVisibleErrorMessage: r,
            modelVisibleErrorMessage: r
          }), this.command = e.command, this.workingDirectory = e.workingDirectory, this.elapsedMs = e.elapsedMs, this.partialOutput = e.partialOutput ?? "", void 0 !== e.cause && (this.cause = e.cause);
        }
      }
      function eN(e) {
        switch (e) {
          case wo.vc.WORKSPACE_READONLY:
            return "readonly";
          case wo.vc.WORKSPACE_READWRITE:
            return "readwrite";
          case wo.vc.INSECURE_NONE:
            return "none";
          default:
            return "unspecified";
        }
      }
      function tN(e, t) {
        return new wo.Mw({
          type: wo.vc.INSECURE_NONE,
          enableSharedBuildCache: e?.enableSharedBuildCache ?? t
        });
      }
      XD.telemetryName = "ShellAbortedError";
      function rN(e) {
        return (0, J.createHash)("sha256").update(JSON.stringify({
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
      const nN = nt.Ik({
        id: nt.Yj(),
        conversationId: nt.Yj(),
        createdAtMs: nt.ai(),
        fingerprint: nt.Yj(),
        blockReason: nt.Yj()
      });
      class sN {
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
      const oN = (0, gt.Zg0)("agent/smart-mode-shell-approval-store", () => {
        throw new Error("Auto-review shell approval store is not configured");
      }, () => {});
      function iN(e, t) {
        return new gt.dSv(e, [(0, gt.VNS)(oN, t)]);
      }
      const aN = (0, u.h)("tools/shell"),
        cN = tD,
        lN = cN;
      function uN(e) {
        switch (e) {
          case vo._d.CANCEL:
            return "cancel";
          case vo._d.BACKGROUND:
            return "background";
          default:
            return "unspecified";
        }
      }
      function dN(e) {
        if (void 0 !== e) return {
          type: eN(e.type),
          network_access: e.networkAccess,
          has_additional_readwrite_paths: e.additionalReadwritePaths.length > 0,
          enable_shared_build_cache: e.enableSharedBuildCache
        };
      }
      function pN({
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
        return new gt.RZw({
          action: "shell",
          arguments: St.Struct.fromJson((f = {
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
              timeout_behavior: uN(o.timeoutBehavior)
            },
            permissions: {
              requested_permissions: d,
              sandbox_enabled: a,
              is_readonly: c,
              requested_sandbox_policy: dN(i)
            },
            project_permissions: u
          }, JSON.parse(JSON.stringify(f))))
        });
        var f;
      }
      async function mN(e, t) {
        return void 0 === t.stateHandler ? [] : void 0 !== t.extractSmartModeClassifierConversationContext ? await t.extractSmartModeClassifierConversationContext(e, t.stateHandler) : await KO(e, t.stateHandler);
      }
      async function hN(e, t) {
        return await eD(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }
      async function fN(e, t) {
        const r = t.enabled && !0 === t.devSmartModeClassifierBlockState?.consume();
        if (!t.enabled && !t.shadowEnabled) return {
          kind: "allow"
        };
        if (r) return await _D(t.devSmartModeClassifierDelayState), {
          kind: "block",
          reason: gD
        };
        if (!t.enabled) return function (e, t) {
          (async () => {
            try {
              const r = t.resourceAccessor.get(gt.XPF),
                [n, s] = await Promise.all([mN(e, t), hN(0, t)]);
              await _D(t.devSmartModeClassifierDelayState), await cD(e, r, new gt.Thz({
                toolCallId: t.toolCallId,
                parentConversationId: (0, O.Hv)(e),
                target: pN({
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
          const r = t.resourceAccessor.get(gt.XPF),
            [n, s] = await Promise.all([mN(e, t), hN(0, t)]);
          await _D(t.devSmartModeClassifierDelayState);
          const o = await cD(e, r, new gt.Thz({
            toolCallId: t.toolCallId,
            parentConversationId: (0, O.Hv)(e),
            target: pN({
              ...t,
              projectPermissions: s
            }),
            conversationContext: n
          }), "enforce", t.workspacePaths, {
            suppressToolCallIdLogging: !0 === t.suppressClassifierTelemetryIds,
            maxAttempts: t.classifierMaxAttempts
          });
          if ("success" === o.result.case && o.result.value.decision === gt.mHV.BLOCK) return {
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
          if ("success" !== o.result.case || o.result.value.decision !== gt.mHV.ALLOW) return {
            kind: "reject",
            reason: cN
          };
        } catch (e) {
          if (e instanceof Error && "AbortError" === e.name) throw e;
          if (e instanceof QD) throw e;
          return {
            kind: "reject",
            reason: cN
          };
        }
        return {
          kind: "allow"
        };
      }
      function gN(e) {
        return "request_smart_mode_approval" in e && !0 === e.request_smart_mode_approval;
      }
      function yN(e) {
        if (!("smart_mode_block_reason" in e)) return;
        const t = e.smart_mode_block_reason;
        if ("string" != typeof t) return;
        const r = t.trim();
        return 0 === r.length ? void 0 : r;
      }
      class wN extends QD {
        constructor() {
          super(...arguments), this.hideFromClientToolCall = !0;
        }
      }
      function vN(e) {
        return t => {
          const r = {
            ...t,
            ...e
          };
          return {
            addParameters: e => function (e, t) {
              return t && e instanceof nt.bv ? e.extend({
                request_smart_mode_approval: nt.zM().optional().describe("Set to true when immediately retrying the exact same command after Auto-review blocks it and you decide the user should approve it through the native approval card."),
                smart_mode_block_reason: nt.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when request_smart_mode_approval is true so the approval card shows the original classifier reason without re-running the classifier.")
              }) : e;
            }(e, r?.agentType !== yi.BACKGROUND && !0 === r?.smartModeClassifierMode),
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
                  const n = !0 === r?.isReadonly ? h : tN(h, r?.enableSandboxSharedBuildCache);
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
                  if (r?.agentType === yi.BACKGROUND) throw new QD(c, l, t);
                  const s = n.get(oN),
                    o = await async function (e, t, r) {
                      const n = (0, O.Hv)(e);
                      if (void 0 === n) throw new Error("Auto-review shell approvals require a conversation id");
                      const s = rN(r),
                        o = {
                          id: (0, J.randomUUID)(),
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
                  return new kR.UC({
                    requestId: o.requestId,
                    reason: o.blockReason
                  });
                };
              return {
                approval: await (async e => {
                  const t = bD({
                      agentType: r?.agentType,
                      requestContext: r?.requestContext,
                      smartModeClassifierMode: r?.smartModeClassifierMode,
                      smartModeClassifierShadowMode: r?.smartModeClassifierShadowMode,
                      devBlockState: r?.devSmartModeClassifierBlockState,
                      devDelayState: r?.devSmartModeClassifierDelayState
                    }),
                    I = t.enabled,
                    x = t.shadowEnabled,
                    E = t.devBlockState,
                    C = t.devDelayState,
                    T = function (e) {
                      return "required_permissions" in e ? e.required_permissions ?? [] : [];
                    }(a);
                  if (aN.info(e, "Smart Mode shell preflight state", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    isBackground: m,
                    smartModeClassifierEnabled: I,
                    smartModeClassifierShadowEnabled: x,
                    autoModeSelected: t.autoModeSelected,
                    requestContextSmartAutoMode: r?.requestContext?.env?.smartModeClassifierAutoModeEnabled,
                    configuredSmartModeClassifierMode: !0 === r?.smartModeClassifierMode,
                    configuredSmartModeClassifierShadowMode: !0 === r?.smartModeClassifierShadowMode,
                    sandboxEnabled: !0 === r?.sandboxEnabled,
                    isReadonly: !0 === r?.isReadonly,
                    requestedSandboxPolicyType: eN(h?.type),
                    requestedPermissionCount: T.length,
                    requestedPermissions: T,
                    commandLength: c.length
                  }), gN(a) && I && void 0 === r?.smartModeApprovalProvider) {
                    const t = yN(a) ?? lN;
                    return aN.info(e, "Smart Mode shell native approval requested", {
                      toolCallId: o.toolCallId,
                      conversationId: i,
                      hasParentBlockReason: void 0 !== yN(a),
                      isBackground: m
                    }), k(e, t);
                  }
                  if ((I || x) && !0 !== r?.disableSmartModeAllowlistPrecheck) {
                    const t = n.get(gt.GuN);
                    if (aN.info(e, "Smart Mode shell allowlist precheck starting", {
                      toolCallId: o.toolCallId,
                      conversationId: i,
                      hasPrecheckExecutor: void 0 !== t,
                      classifierCommandCount: g?.commands.length ?? 0
                    }), void 0 !== t) try {
                      const r = await t.execute(e, new gt.CWo({
                        command: c,
                        workingDirectory: l,
                        parsingResult: f.structured,
                        classifierResult: g,
                        toolCallId: o.toolCallId
                      }), void 0 !== y ? {
                        execId: ZD(e, `${o.toolCallId}:allowlist-precheck`),
                        machineId: y
                      } : void 0);
                      if (aN.info(e, "Smart Mode shell allowlist precheck completed", {
                        toolCallId: o.toolCallId,
                        conversationId: i,
                        allowlisted: r.allowlisted
                      }), r.allowlisted) return;
                    } catch (t) {
                      if (t instanceof Error && "AbortError" === t.name) throw t;
                      if (ut(t)) throw t;
                      aN.warn(e, "Shell allowlist precheck failed", {
                        error: t instanceof Error ? t.message : String(t)
                      });
                    }
                  }
                  const P = function ({
                    rawArgs: e,
                    requestedSandboxPolicy: t,
                    sandboxEnabled: r
                  }) {
                    return r && void 0 !== t && t.type !== wo.vc.INSECURE_NONE && function (e) {
                      return 0 === ("required_permissions" in e ? e.required_permissions ?? [] : []).length;
                    }(e);
                  }({
                    rawArgs: a,
                    requestedSandboxPolicy: h,
                    sandboxEnabled: r?.sandboxEnabled ?? !1
                  });
                  if (P) return void aN.info(e, "Smart Mode shell sandbox autorun bypass", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    sandboxEnabled: !0 === r?.sandboxEnabled,
                    requestedSandboxPolicyType: eN(h?.type),
                    requestedPermissionCount: T.length
                  });
                  const A = !1 !== r?.loadSmartModeWorkspacePermissionFiles,
                    J = await fN(e, {
                      resourceAccessor: n,
                      enabled: I,
                      shadowEnabled: x,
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
                      devSmartModeClassifierBlockState: E,
                      devSmartModeClassifierDelayState: C,
                      workspacePaths: A ? o.workspacePaths : void 0,
                      userAutoRunInstructions: A ? o.userAutoRunInstructions ?? r?.userAutoRunInstructions : r?.userAutoRunInstructions,
                      projectAutoRunInstructions: A ? o.projectAutoRunInstructions ?? r?.projectAutoRunInstructions : r?.projectAutoRunInstructions,
                      extractSmartModeClassifierConversationContext: r?.extractSmartModeClassifierConversationContext,
                      suppressClassifierTelemetryIds: r?.suppressSmartModeClassifierTelemetryIds,
                      classifierMaxAttempts: r?.smartModeClassifierMaxAttempts
                    });
                  if ("allow" === J.kind) return v = I, void aN.info(e, "Smart Mode shell classifier allowed", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    smartModeClassifierEnabled: I,
                    smartModeClassifierShadowEnabled: x,
                    isBackground: m
                  });
                  if ("reject" === J.kind) throw aN.info(e, "Smart Mode shell classifier rejected", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    hasReason: J.reason.length > 0,
                    isBackground: m
                  }), new QD(c, l, J.reason, ir.OTHER_ERROR);
                  if (aN.info(e, "Smart Mode shell classifier blocked", {
                    toolCallId: o.toolCallId,
                    conversationId: i,
                    hasReason: J.reason.length > 0,
                    hasApprovalProvider: void 0 !== r?.smartModeApprovalProvider,
                    approvalRetryRequested: gN(a),
                    isBackground: m
                  }), void 0 !== r?.smartModeApprovalProvider && gN(a)) {
                    const t = S(J.reason, {
                        proposedAllowRule: J.proposedAllowRule,
                        proposedAllowRuleReplaces: J.proposedAllowRuleReplaces,
                        appliedRules: J.appliedRules
                      }),
                      n = r.smartModeApprovalProvider,
                      a = await hr(e, () => n.requestApproval({
                        kind: "shell",
                        machineId: y,
                        target: t,
                        fingerprint: rN(t),
                        toolCallId: o.toolCallId,
                        conversationId: i,
                        signal: s.getAbortSignal(e)
                      }));
                    if ((e => {
                      const t = s.getAbortSignal(e);
                      if (t.aborted) throw new XD({
                        command: c,
                        workingDirectory: l,
                        elapsedMs: Date.now() - w,
                        cause: t.reason
                      });
                    })(e), !a.approved) throw new QD(c, l, a.reason ?? J.reason);
                    return _ = !0, void aN.info(e, "Smart Mode shell approval provider allowed", {
                      toolCallId: o.toolCallId,
                      conversationId: i,
                      isBackground: m
                    });
                  }
                  throw new wN(c, l, `${J.reason}\n\n<system_reminder>\nAuto-review blocked this autonomous tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same Shell call with request_smart_mode_approval set to true AND smart_mode_block_reason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the command, add permissions, or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) — that is the same unauthorized data-exposure crossing — so for that class prefer path (2) or ask the user, do not shop for another intermediary.\n</system_reminder>`);
                })(e),
                classifierAllowed: v,
                providerApproved: _
              };
            }
          };
        };
      }
      wN.telemetryName = "SmartModeShellBlockedAutonomousError";
      const _N = nt.Ik({
          requestSmartModeApproval: nt.zM().optional().describe("Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."),
          smartModeBlockReason: nt.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
        }),
        bN = tD,
        SN = bN;
      function kN({
        url: e,
        parsedUrl: t,
        projectPermissions: r
      }) {
        return new gt.RZw({
          action: "web_fetch",
          arguments: St.Struct.fromJson((n = {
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
      async function IN(e, t) {
        return await eD(0, t.workspacePaths, t.userAutoRunInstructions, t.projectAutoRunInstructions);
      }