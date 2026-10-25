async function xDe(e) {
        const {
            ctx: t,
            rawArgs: r,
            meta: n,
            subagentConfigs: o,
            parentState: s,
            parentModelInfo: i,
            options: a
          } = e,
          l = lve(o, Yye) ?? o[0],
          c = void 0 !== r.subagent_type ? lve(o, r.subagent_type) ?? (!0 === e.reattachOnly ? lve(e.resumeOnlySubagentConfigs ?? [], r.subagent_type) : void 0) ?? l : l,
          u = c.resumeModeOverride ?? GX.DEFAULT,
          d = Qye(c.subagent_type),
          p = _Y(`subagent-request-${n.toolCallId}`);
        const h = QDe(r.resume);
        let m;
        h || (u !== GX.DEFAULT ? m = s.getSubagentIdToResume(d, u) : r.resume && (m = function (e, t) {
          return e.resolveSubagentId?.(t) ?? t;
        }(s, r.resume)));
        const f = void 0 !== m ? s.restoreSubagentState(t, m) : void 0,
          g = f?.subagentType,
          y = void 0 !== g?.type.case ? Qye(g) : void 0,
          v = void 0 !== m && u === GX.DEFAULT;
        if (v && void 0 === y && void 0 !== f && (w = f, "" !== (w.cloudSubagent?.bcId?.trim() ?? "") || "" !== (w.firstClassBcId?.trim() ?? "") || "" !== (w.modelId?.trim() ?? ""))) throw new LY("This child's subagent type was not persisted, so it cannot be resumed. Start a new subagent of the original type; this resume cannot continue.");
        var w;
        if (void 0 === y && !0 !== e.reattachOnly && void 0 !== r.subagent_type && void 0 !== lve(e.resumeOnlySubagentConfigs ?? [], r.subagent_type)) throw new LY("A retired subagent type requires a known persisted child to resume.");
        const b = void 0 !== y ? lve(o, y) ?? lve(e.resumeOnlySubagentConfigs ?? [], y) : void 0;
        if (void 0 !== y && void 0 === b) throw new LY(`Cannot resume subagent of type "${y}" because that subagent type is not available.`);
        if (v && void 0 !== y && void 0 !== r.subagent_type && Xye(r.subagent_type) !== Xye(y)) throw new LY(`Cannot resume a "${y}" subagent as "${r.subagent_type}".`);
        const _ = b ?? c,
          S = function (e) {
            return e.permissionMode === q.b$.READONLY;
          }(_),
          x = function (e, t) {
            return e && !t.computeAllowedWritePaths;
          }(S, _),
          k = Qye(_.subagent_type),
          T = "custom" === _.subagent_type.type.case ? "custom" : k,
          E = mDe(r, f),
          C = r.machine ?? XDe(f?.machine) ?? (E === q.dU.CLOUD ? KDe({
            environment: "cloud",
            cloud_base_branch: r.cloud_base_branch,
            cloud_requested_environment_build_id: r.cloud_requested_environment_build_id
          }) : {
            type: "same_machine"
          }),
          I = h ? a.parentRequestedModelName ?? i.modelName : f?.modelId?.trim() || void 0;
        if (void 0 !== I && a.subagentModelForcePolicy === XOe && void 0 !== a.forceModelId && I !== a.forceModelId) throw new LY(`Cannot resume subagent with model "${I}" because the active policy requires model "${a.forceModelId}".`);
        const A = new Jm(),
          P = void 0 !== I ? I : await async function (e) {
            const {
                subagentConfig: t,
                requestedModel: r,
                parentModelId: n,
                enableExploreParentModelInheritance: o = !1,
                forceModelId: s,
                subagentModelForcePolicy: i,
                parentMaxMode: a,
                subagentModels: l,
                isModelBlocked: c,
                isModelValid: u = () => !0,
                compareModelCosts: d,
                requiresMaxMode: p,
                compactSubagentModelCatalog: h = !1,
                logContext: m
              } = e,
              f = e.shims ?? new Jm(),
              g = e => {
                f.report(e), void 0 !== m && f.flush(m.ctx);
              },
              y = t.userRequestedModelId,
              v = !0 === t.forceDefaultModel,
              w = Qye(t.subagent_type) === Vye,
              b = [...l.modelsBySlug.keys()].sort(),
              _ = b.length > 0 ? b.map(e => `- ${e}`).join("\n") : "- (none)",
              S = (e, t) => `Invalid model selection "${e}". ${void 0 === t ? "Model could not be resolved to a valid subagent model." : t}\nAllowed model slugs:\n${_}\n\nThe \`model\` parameter is optional. If omitted, the subagent uses the same model as the parent agent.`,
              x = () => `No usable model is available for this subagent. The parent model "${n}" is blocked or unavailable, and no configured subagent default can be used.\nAllowed model slugs:\n${_}\n\nChoose a supported model with the \`model\` parameter or omit this subagent call.`,
              k = ({
                resolvedModelId: e,
                modelResolutionReason: t,
                reasonDetails: r
              }) => {
                if (!m) return e;
                const n = Kh(m.ctx);
                return n ? (ADe.info(m.ctx, "Subagent model resolved", {
                  parentRequestId: n,
                  rootParentRequestId: Xh(m.ctx) ?? n,
                  subagentRequestId: m.subagentRequestId,
                  parentAgentToolCallId: m.parentAgentToolCallId,
                  modelId: e,
                  modelResolutionReason: t,
                  ...r
                }), e) : e;
              },
              T = n.toLowerCase(),
              E = T.startsWith("genericbase-"),
              C = "auto-smart" === T,
              I = C || "default" === T || "premium" === T || "auto-low" === T || "auto-medium" === T || "auto-high" === T,
              A = void 0 !== t.defaultModelIds && t.defaultModelIds.length > 0,
              P = new Set((t.defaultModelIds ?? []).map(e => AOe(e))),
              M = async e => {
                if (void 0 === p) return !0;
                const t = await p(e);
                return a || !t;
              };
            let R;
            const O = () => (R ??= (async () => !c(n) && (await M(n)))(), R);
            if (I && void 0 === y && void 0 === r && !A && (await O())) return k({
              resolvedModelId: n,
              modelResolutionReason: "parent_auto_model",
              reasonDetails: {
                parentModelId: n
              }
            });
            const D = ({
                candidateModelId: e,
                modelResolutionReason: t,
                reasonDetails: r
              }) => {
                const o = AOe(e),
                  s = E && (POe(o) || P.has(o));
                return k(s ? {
                  resolvedModelId: n,
                  modelResolutionReason: t,
                  reasonDetails: {
                    ...(r ?? {}),
                    preserveGenericbaseParentModel: !0,
                    genericbaseParentModelId: n,
                    originalCandidateModelId: e,
                    canonicalCandidateModelId: o
                  }
                } : {
                  resolvedModelId: e,
                  modelResolutionReason: t,
                  reasonDetails: r
                });
              },
              N = await oDe({
                subagentModelForcePolicy: i,
                forceModelId: s,
                userRequestedModelId: y,
                isModelBlocked: c,
                isModelValid: u,
                isMaxModeCompatible: M,
                logForcedModel: D
              });
            if (void 0 !== N) return N;
            if (i === XOe && void 0 !== s) throw new LY(x());
            let F;
            const L = "inherit" === r?.trim().toLowerCase();
            if (void 0 !== r && !L) {
              const e = r.trim();
              if (0 === e.length) throw new LY(S(r, "Model must be a non-empty string when provided."));
              const t = await async function (e) {
                const {
                    modelArg: t,
                    subagentModels: r,
                    inheritableParentModelId: n,
                    composerHintRunsComposer: o,
                    isModelValid: s,
                    isModelBlocked: i,
                    isMaxModeCompatible: a
                  } = e,
                  l = async e => {
                    if (!("modelId" in e)) return;
                    const {
                      modelId: t
                    } = e;
                    return "parent" !== e.kind && !s(t) || i(t) || !(await a(t)) ? void 0 : t;
                  },
                  c = MOe(t, r, n);
                if ("composer_hint" === c.kind && void 0 !== c.withoutFastSuffix) {
                  const e = MOe(c.withoutFastSuffix, r, n),
                    t = "composer_hint" === e.kind ? void 0 : await l(e);
                  if (void 0 !== t) return {
                    kind: "run",
                    modelId: t,
                    route: "fast_suffix_dropped"
                  };
                  if (o) return {
                    kind: "invalid"
                  };
                }
                const u = await l(c);
                if (void 0 !== u) return {
                  kind: "run",
                  modelId: u,
                  route: "spelling" in c ? c.spelling : u === t ? "exact" : "composer_hint"
                };
                return "fast" === t.toLowerCase() ? {
                  kind: "ignore_fast",
                  unusableModelId: "modelId" in c ? c.modelId : void 0
                } : {
                  kind: "invalid"
                };
              }({
                modelArg: e,
                subagentModels: l,
                inheritableParentModelId: !I || C ? n : void 0,
                composerHintRunsComposer: !v && !E,
                isModelValid: u,
                isModelBlocked: c,
                isMaxModeCompatible: M
              });
              switch (void 0 !== m && PDe.increment(m.ctx, 1, {
                outcome: "run" === t.kind ? aNe[t.route].outcome : "ignore_fast" === t.kind ? "ignored_fast_alias" : "invalid",
                catalog_format: h ? "compact" : "full"
              }), t.kind) {
                case "run":
                  F = {
                    ...t,
                    modelArg: e
                  };
                  break;
                case "ignore_fast":
                  if (g(iNe.applied(void 0)), m) {
                    const r = Kh(m.ctx);
                    ADe.info(m.ctx, "Ignoring unresolvable 'fast' model alias from task tool args", {
                      parentRequestId: r,
                      parentAgentToolCallId: m.parentAgentToolCallId,
                      subagentRequestId: m.subagentRequestId,
                      requestedModelAlias: e,
                      resolvedRequestedModelId: t.unusableModelId
                    });
                  }
                  break;
                case "invalid":
                  throw new LY(S(e));
              }
            }
            if (void 0 !== F && !v) {
              const {
                  shim: e,
                  notifies: t
                } = aNe[F.route],
                n = D({
                  candidateModelId: F.modelId,
                  modelResolutionReason: "tool_arg_model_alias",
                  reasonDetails: {
                    requestedModelAlias: r,
                    resolvedAliasModelId: F.modelId
                  }
                });
              if (void 0 !== e) {
                const r = `Task model "${F.modelArg}" was read as "${n}". Pass model slugs exactly as listed.`;
                g(e.applied(n, t ? {
                  notice: r
                } : void 0));
              }
              return n;
            }
            if (!0 === t.inheritParentModel && (await O())) return k({
              resolvedModelId: n,
              modelResolutionReason: "subagent_config_inherit_parent_model",
              reasonDetails: {
                parentModelId: n
              }
            });
            if (y && !c(y) && (await M(y))) {
              if (u(y)) return D({
                candidateModelId: y,
                modelResolutionReason: "user_requested_model_from_subagent_config",
                reasonDetails: {
                  userRequestedModelId: y
                }
              });
              if (await O()) return k({
                resolvedModelId: n,
                modelResolutionReason: "user_requested_model_invalid_fallback_parent",
                reasonDetails: {
                  userRequestedModelId: y,
                  parentModelId: n
                }
              });
            }
            if (o && w && !POe(n) && l.modelsBySlug.has(n) && !c(n) && u(n) && (await M(n))) return k({
              resolvedModelId: n,
              modelResolutionReason: "explore_parent_model",
              reasonDetails: {
                parentModelId: n
              }
            });
            if (t.defaultModelIds && t.defaultModelIds.length > 0) {
              const e = w && t.defaultModelIds.length > 1 ? function (e, t, r) {
                const [n, o, ...s] = e;
                return void 0 !== n && void 0 !== o && r(n, t) > 0 ? [o, n, ...s] : e;
              }(t.defaultModelIds, n, d) : t.defaultModelIds;
              for (const t of e) if (!(w && d(t, n) > 0) && u(t) && !c(t) && (await M(t))) return D({
                candidateModelId: t,
                modelResolutionReason: "subagent_default_model",
                reasonDetails: {
                  selectedDefaultModelId: t
                }
              });
            }
            if (await O()) return k({
              resolvedModelId: n,
              modelResolutionReason: "fallback_parent_model",
              reasonDetails: {
                parentModelId: n,
                requestedModelAlias: r,
                userRequestedModelId: y,
                forceModelId: s
              }
            });
            throw new LY(x());
          }({
            subagentConfig: _,
            forceModelId: a.forceModelId,
            subagentModelForcePolicy: a.subagentModelForcePolicy,
            requestedModel: r.model,
            parentModelId: a.parentRequestedModelName ?? i.modelName,
            enableExploreParentModelInheritance: a.enableExploreParentModelInheritance,
            parentMaxMode: a.parentMaxMode,
            subagentModels: a.subagentModels,
            isModelBlocked: a.isModelBlocked,
            isModelValid: a.isModelValid,
            requiresMaxMode: a.requiresMaxMode,
            compareModelCosts: a.compareModelCosts,
            compactSubagentModelCatalog: a.compactSubagentModelCatalog,
            shims: A,
            logContext: {
              ctx: t,
              parentAgentToolCallId: n.toolCallId,
              subagentRequestId: p
            }
          });
        if (void 0 !== I && !(await async function (e, t) {
          if (t.isModelBlocked(e)) return !1;
          if (void 0 === t.requiresMaxMode) return !0;
          const r = await t.requiresMaxMode(e);
          return t.parentMaxMode || !r;
        }(I, a))) throw new LY(`Cannot resume subagent with model "${I}" because it is blocked or unavailable.`);
        const M = m ?? _Y(`subagent-${k}-${n.toolCallId}`),
          R = void 0 !== m,
          O = Kh(t),
          D = Xh(t) ?? O,
          N = f?.cloudSubagent?.bcId?.trim() || f?.firstClassBcId?.trim() || void 0,
          F = "new_cloud_vm" === C.type && (C.environment_build_id?.trim() || r.cloud_requested_environment_build_id?.trim() || f?.cloudRequestedEnvironmentBuildId?.trim()) || void 0,
          L = "new_cloud_vm" === C.type && F !== C.environment_build_id ? {
            ...C,
            ...(void 0 !== F ? {
              environment_build_id: F
            } : {})
          } : C;
        return {
          subagentConfig: _,
          effectiveReadonly: S,
          useAskModeForSubagent: x,
          typeName: k,
          analyticsSubagentType: T,
          resolvedModelId: P,
          resolvedModelParameters: P === (a.parentRequestedModelName ?? i.modelName) && (a.parentModelParameters?.length ?? 0) > 0 ? a.parentModelParameters : void 0,
          subagentIdToResume: m,
          subagentId: M,
          isResume: R,
          parentRequestId: O,
          rootParentRequestId: D,
          subagentRequestId: p,
          isSelfForkRequested: h,
          effectiveEnvironment: E,
          effectiveTargetMachine: L,
          cloudSubagentBcId: N,
          cloudRequestedEnvironmentBuildId: F,
          shimNotices: A.notices()
        };
      }
      async function kDe(e) {
        const {
            resolved: t,
            ctx: r,
            rawArgs: n,
            meta: o,
            parentState: s,
            resourceAccessor: i,
            parentModelInfo: a,
            subagentCredentials: l,
            enableExecuteHookExec: c,
            configuredSteps: u,
            readonlyShellEnabled: d,
            toolName: p,
            parentCursorCommands: h,
            privacyMode: m,
            attachedMediaUrlProvider: f,
            geminiVideoAttachedMediaUrlProvider: g,
            inlineVideoMaxBytes: y,
            signedUrlVideoMaxBytes: v,
            selfForkTurns: w = "all"
          } = e,
          {
            subagentConfig: b,
            typeName: _,
            resolvedModelId: S,
            subagentIdToResume: x,
            subagentId: k,
            isResume: T,
            isSelfForkRequested: E,
            useAskModeForSubagent: C,
            effectiveReadonly: I,
            analyticsSubagentType: A,
            parentRequestId: P,
            rootParentRequestId: M,
            subagentRequestId: R,
            cloudSubagentBcId: O,
            cloudRequestedEnvironmentBuildId: D
          } = t;
        let N;
        if (dDe.info(r, "Task subagent preparation starting", {
          toolCallId: o.toolCallId,
          subagentType: _,
          promptLength: n.prompt.length,
          parentModel: a.modelName,
          resolvedModel: S,
          subagentId: k
        }), function (e) {
          if (bDe(e) && !((e.fileAttachments?.length ?? 0) > 0)) throw new LY("A videoReview or watchVideo launch requires at least one path in file_attachments. A path written in the prompt is not an attachment; call again with the file in file_attachments.");
        }({
          isResume: T,
          isSelfForkRequested: E,
          subagentType: b.subagent_type,
          fileAttachments: n.file_attachments
        }), n.file_attachments && n.file_attachments.length > 0) {
          const e = eve(b.subagent_type) && void 0 !== g;
          N = await _De(r, n.file_attachments, i, o.toolCallId, {
            resolvedModelId: S,
            privacyMode: m,
            attachedMediaUrlProvider: eve(b.subagent_type) ? g ?? f : f,
            conversationId: em(r),
            inlineVideoMaxBytes: y,
            signedUrlVideoMaxBytes: v,
            subagentType: b.subagent_type,
            useGeminiDeveloperVideoUpload: e,
            skipTrustedPathValidation: !0
          });
        }
        !function (e) {
          if (bDe(e) && !((e.selectedVideos?.length ?? 0) > 0)) throw new LY("A videoReview or watchVideo launch requires a video/* attachment. Image-only or undetected attachments are not enough.");
        }({
          isResume: T,
          isSelfForkRequested: E,
          subagentType: b.subagent_type,
          selectedVideos: N?.selectedVideos
        }), void 0 !== h && h.length > 0 && (N = N ?? new ee.xv(), N.cursorCommands = h);
        const F = function (e, t, r, n, o, s) {
            const i = e.systemReminder,
              a = void 0 !== i && 0 === i.length ? i() : void 0,
              l = new X.RGk({
                text: t,
                messageId: r,
                mode: n ? X.xyI.ASK : X.xyI.AGENT,
                selectedContext: o,
                ...(void 0 !== a && "" !== a && {
                  subagentSystemReminder: a
                }),
                ...(void 0 !== s && "" !== s && {
                  sentByAgentId: s
                })
              });
            return new X.QFf({
              action: {
                case: "userMessageAction",
                value: new X.Vtf({
                  userMessage: l
                })
              }
            });
          }(b, n.prompt, _Y(o.toolCallId), C, N, em(r)),
          L = await SDe(r, b, s, x, E, o.toolCallId, _, w),
          U = t.effectiveEnvironment !== q.dU.CLOUD;
        return new X.iBx({
          subagentId: k,
          subagentTypeName: _,
          subagentType: b.subagent_type,
          analyticsSubagentType: A,
          resolvedModelId: S,
          resolvedModelParameters: t.resolvedModelParameters?.map(({
            id: e,
            value: t
          }) => ({
            id: e,
            value: t
          })),
          effectiveReadonly: I,
          useAskModeForSubagent: C,
          conversationState: L,
          initialAction: F,
          initialTurnsCount: L.turns.length,
          subagentRequestId: R,
          cloudSubagentBcId: O,
          toolCallId: o.toolCallId,
          isResume: T,
          parentRequestId: P,
          rootParentRequestId: M,
          taskPrompt: n.prompt,
          taskDescription: n.description,
          selectedContext: N,
          plugin: b.plugin,
          marketplace: b.marketplace,
          pluginId: b.pluginId,
          marketplaceId: b.marketplaceId,
          subagentSource: b.subagentSource,
          rawArgs: new X.TK5({
            description: n.description,
            prompt: n.prompt,
            model: n.model,
            subagentType: n.subagent_type,
            resume: n.resume,
            runInBackground: n.run_in_background,
            attachments: n.file_attachments ?? [],
            environment: t.effectiveEnvironment,
            cloudBaseBranch: n.cloud_base_branch ?? ("new_cloud_vm" === t.effectiveTargetMachine.type ? t.effectiveTargetMachine.base_branch : void 0),
            cloudRequestedEnvironmentBuildId: D,
            machine: ZDe(t.effectiveTargetMachine),
            interrupt: n.interrupt
          }),
          parentModelName: a.modelName,
          subagentCredentials: l && U ? new X.i0p({
            credentials: l
          }) : void 0,
          resultSuffix: pDe(b.resultSuffix, t.shimNotices),
          enableExecuteHookExec: c ?? !1,
          configuredSteps: u ?? [],
          readonlyShellEnabled: d ?? !1,
          toolName: p ?? "Task",
          preparedTimestampUnixMs: BigInt(Date.now())
        });
      }
      function TDe(e, t, r) {
        EDe(e, {
          analyticsSubagentType: t.analyticsSubagentType,
          subagentTypeName: t.subagentTypeName,
          resolvedModelId: t.resolvedModelId,
          effectiveReadonly: t.effectiveReadonly,
          isResume: t.isResume,
          rawArgs: t.rawArgs,
          toolCallId: t.toolCallId,
          plugin: t.plugin,
          marketplace: t.marketplace,
          pluginId: t.pluginId,
          marketplaceId: t.marketplaceId,
          subagentSource: t.subagentSource,
          parentModelName: t.parentModelName
        }, r);
      }
      function EDe(e, t, {
        isParallel: r,
        parallelBatchSize: n
      }) {
        lf(e).trackSubagentCreated(e, {
          subagentType: t.analyticsSubagentType,
          subagentName: t.subagentTypeName,
          subagentModel: t.resolvedModelId,
          parentModel: t.parentModelName,
          isReadonly: t.effectiveReadonly,
          isResumed: t.isResume,
          isParallel: r,
          parallelBatchSize: n,
          hasAttachments: void 0 !== t.rawArgs && t.rawArgs.attachments.length > 0,
          toolCallId: t.toolCallId,
          plugin: t.plugin,
          marketplace: t.marketplace,
          pluginId: t.pluginId,
          marketplaceId: t.marketplaceId,
          subagentSource: t.subagentSource
        });
      }
      var CDe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        IDe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const ADe = (0, dt.h)("task-tool"),
        PDe = (0, et.Pu)("agent.task.requested_subagent_model", {
          description: "Explicit Task `model` args by resolution outcome and the model catalog format the parent saw",
          labelNames: ["outcome", "catalog_format"]
        }),
        MDe = "self";
      class RDe extends Error {
        constructor(e) {
          super(e), this.toolCallAuditOutcome = "denied", this.name = "SubagentBlockedByHookError";
        }
      }
      async function ODe(e) {
        const t = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const {
              resourceAccessor: r,
              toolCallId: n,
              subagentId: o,
              subagentType: s,
              overriddenModelId: i,
              task: a,
              parentCtx: l,
              enableExecuteHookExec: c,
              configuredSteps: u
            } = e,
            d = CDe(t, (0, ph.VI)(l.withName("agent.lifecycleHook.subagentStart")), !1).ctx,
            p = await async function (e) {
              const {
                  ctx: t,
                  subagentId: r,
                  subagentType: n,
                  task: o,
                  parentConversationId: s,
                  subagentModel: i,
                  isParallelWorker: a,
                  gitBranch: l,
                  requestContext: c,
                  options: u
                } = e,
                d = BG(u, "subagentStart");
              if (!d) return {};
              const {
                  conversationId: p,
                  generationId: h
                } = $G(t, c),
                m = s ?? p;
              AG.info(t, "subagentStart hook firing", {
                subagentId: r,
                subagentType: n,
                toolCallId: c.toolCallId
              });
              const f = performance.now();
              try {
                const e = new oe.Mq({
                    request: new oe.Kw({
                      request: {
                        case: "subagentStart",
                        value: new TG.b3({
                          subagentId: r,
                          subagentType: n,
                          task: o,
                          parentConversationId: m,
                          toolCallId: c.toolCallId,
                          subagentModel: i,
                          isParallelWorker: a,
                          gitBranch: l,
                          conversationId: p,
                          generationId: h,
                          model: c.model ?? u.model,
                          ...NG(c, u)
                        })
                      }
                    })
                  }),
                  s = await d.execute(t, e),
                  g = Math.round(performance.now() - f);
                if ("subagentStart" !== s.response?.response.case) return AG.warn(t, "subagentStart hook returned unexpected response", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: c.toolCallId,
                  responseCase: s.response?.response.case,
                  durationMs: g
                }), OG(t, g, "subagentStart", "failure"), lf(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: "failed",
                  latencyMs: g,
                  failClosed: !1
                }), {};
                const y = s.response.response.value,
                  v = "deny" === y.permission || "ask" === y.permission;
                return OG(t, g, "subagentStart", "success"), lf(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: v ? "blocked" : "success",
                  latencyMs: g,
                  failClosed: !1
                }), AG.info(t, "subagentStart hook completed", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: c.toolCallId,
                  permission: y.permission ?? "none",
                  durationMs: g
                }), {
                  permission: y.permission,
                  userMessage: y.userMessage
                };
              } catch (e) {
                const r = Math.round(performance.now() - f);
                throw OG(t, r, "subagentStart", "failure"), lf(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: DG(e) ? "timeout" : "failed",
                  latencyMs: r,
                  failClosed: !1,
                  timedOut: DG(e)
                }), e;
              }
            }({
              ctx: d,
              subagentId: o,
              subagentType: s,
              task: a,
              subagentModel: i,
              isParallelWorker: !1,
              requestContext: {
                toolCallId: n,
                model: i
              },
              options: {
                resourceAccessor: r,
                enableExecuteHookExec: c,
                configuredSteps: u
              }
            });
          if ("deny" === p.permission) {
            const e = p.userMessage ? `Subagent creation blocked by hook: ${p.userMessage}` : "Subagent creation blocked by hook";
            throw ADe.warn(d, "Subagent blocked by subagentStart hook", {
              toolCallId: n,
              subagentType: s,
              denyMessage: e
            }), new RDe(e);
          }
          if ("ask" === p.permission) {
            const e = "The 'ask' permission for subagentStart hooks is not yet implemented. Use 'allow' or 'deny' instead.";
            throw ADe.warn(d, "Subagent blocked - 'ask' permission not implemented", {
              toolCallId: n,
              subagentType: s
            }), new RDe(e);
          }
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          IDe(t);
        }
      }