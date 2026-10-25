async function yme(e) {
        const {
            ctx: t,
            rawArgs: r,
            meta: n,
            subagentConfigs: s,
            parentState: o,
            parentModelInfo: i,
            options: a
          } = e,
          c = G6(s, A6) ?? s[0],
          l = void 0 !== r.subagent_type ? G6(s, r.subagent_type) ?? (!0 === e.reattachOnly ? G6(e.resumeOnlySubagentConfigs ?? [], r.subagent_type) : void 0) ?? c : c,
          u = l.resumeModeOverride ?? OV.DEFAULT,
          d = B6(l.subagent_type),
          p = qz(`subagent-request-${n.toolCallId}`);
        const m = Hme(r.resume);
        let h;
        m || (u !== OV.DEFAULT ? h = o.getSubagentIdToResume(d, u) : r.resume && (h = function (e, t) {
          return e.resolveSubagentId?.(t) ?? t;
        }(o, r.resume)));
        const f = void 0 !== h ? o.restoreSubagentState(t, h) : void 0,
          g = f?.subagentType,
          y = void 0 !== g?.type.case ? B6(g) : void 0,
          w = void 0 !== h && u === OV.DEFAULT;
        if (w && void 0 === y && void 0 !== f && (v = f, "" !== (v.cloudSubagent?.bcId?.trim() ?? "") || "" !== (v.firstClassBcId?.trim() ?? "") || "" !== (v.modelId?.trim() ?? ""))) throw new Zz("This child's subagent type was not persisted, so it cannot be resumed. Start a new subagent of the original type; this resume cannot continue.");
        var v;
        if (void 0 === y && !0 !== e.reattachOnly && void 0 !== r.subagent_type && void 0 !== G6(e.resumeOnlySubagentConfigs ?? [], r.subagent_type)) throw new Zz("A retired subagent type requires a known persisted child to resume.");
        const _ = void 0 !== y ? G6(s, y) ?? G6(e.resumeOnlySubagentConfigs ?? [], y) : void 0;
        if (void 0 !== y && void 0 === _) throw new Zz(`Cannot resume subagent of type "${y}" because that subagent type is not available.`);
        if (w && void 0 !== y && void 0 !== r.subagent_type && O6(r.subagent_type) !== O6(y)) throw new Zz(`Cannot resume a "${y}" subagent as "${r.subagent_type}".`);
        const b = _ ?? l,
          S = function (e) {
            return e.permissionMode === CR.b$.READONLY;
          }(b),
          k = function (e, t) {
            return e && !t.computeAllowedWritePaths;
          }(S, b),
          x = B6(b.subagent_type),
          E = "custom" === b.subagent_type.type.case ? "custom" : x,
          I = cme(r, f),
          T = r.machine ?? Wme(f?.machine) ?? (I === CR.dU.CLOUD ? Gme({
            environment: "cloud",
            cloud_base_branch: r.cloud_base_branch,
            cloud_requested_environment_build_id: r.cloud_requested_environment_build_id
          }) : {
            type: "same_machine"
          }),
          C = m ? a.parentRequestedModelName ?? i.modelName : f?.modelId?.trim() || void 0;
        if (void 0 !== C && a.subagentModelForcePolicy === Wpe && void 0 !== a.forceModelId && C !== a.forceModelId) throw new Zz(`Cannot resume subagent with model "${C}" because the active policy requires model "${a.forceModelId}".`);
        const P = new up(),
          A = void 0 !== C ? C : await async function (e) {
            const {
                subagentConfig: t,
                requestedModel: r,
                parentModelId: n,
                enableExploreParentModelInheritance: s = !1,
                forceModelId: o,
                subagentModelForcePolicy: i,
                parentMaxMode: a,
                subagentModels: c,
                isModelBlocked: l,
                isModelValid: u = () => !0,
                compareModelCosts: d,
                requiresMaxMode: p,
                compactSubagentModelCatalog: m = !1,
                logContext: h
              } = e,
              f = e.shims ?? new up(),
              g = e => {
                f.report(e), void 0 !== h && f.flush(h.ctx);
              },
              y = t.userRequestedModelId,
              w = !0 === t.forceDefaultModel,
              v = B6(t.subagent_type) === R6,
              _ = [...c.modelsBySlug.keys()].sort(),
              b = _.length > 0 ? _.map(e => `- ${e}`).join("\n") : "- (none)",
              S = (e, t) => `Invalid model selection "${e}". ${void 0 === t ? "Model could not be resolved to a valid subagent model." : t}\nAllowed model slugs:\n${b}\n\nThe \`model\` parameter is optional. If omitted, the subagent uses the same model as the parent agent.`,
              k = () => `No usable model is available for this subagent. The parent model "${n}" is blocked or unavailable, and no configured subagent default can be used.\nAllowed model slugs:\n${b}\n\nChoose a supported model with the \`model\` parameter or omit this subagent call.`,
              x = ({
                resolvedModelId: e,
                modelResolutionReason: t,
                reasonDetails: r
              }) => {
                if (!h) return e;
                const n = yd(h.ctx);
                return n ? (kme.info(h.ctx, "Subagent model resolved", {
                  parentRequestId: n,
                  rootParentRequestId: vd(h.ctx) ?? n,
                  subagentRequestId: h.subagentRequestId,
                  parentAgentToolCallId: h.parentAgentToolCallId,
                  modelId: e,
                  modelResolutionReason: t,
                  ...r
                }), e) : e;
              },
              E = n.toLowerCase(),
              I = E.startsWith("genericbase-"),
              T = "auto-smart" === E,
              C = T || "default" === E || "premium" === E || "auto-low" === E || "auto-medium" === E || "auto-high" === E,
              P = void 0 !== t.defaultModelIds && t.defaultModelIds.length > 0,
              A = new Set((t.defaultModelIds ?? []).map(e => kpe(e))),
              R = async e => {
                if (void 0 === p) return !0;
                const t = await p(e);
                return a || !t;
              };
            let M;
            const J = () => (M ??= (async () => !l(n) && (await R(n)))(), M);
            if (C && void 0 === y && void 0 === r && !P && (await J())) return x({
              resolvedModelId: n,
              modelResolutionReason: "parent_auto_model",
              reasonDetails: {
                parentModelId: n
              }
            });
            const O = ({
                candidateModelId: e,
                modelResolutionReason: t,
                reasonDetails: r
              }) => {
                const s = kpe(e),
                  o = I && (xpe(s) || A.has(s));
                return x(o ? {
                  resolvedModelId: n,
                  modelResolutionReason: t,
                  reasonDetails: {
                    ...(r ?? {}),
                    preserveGenericbaseParentModel: !0,
                    genericbaseParentModelId: n,
                    originalCandidateModelId: e,
                    canonicalCandidateModelId: s
                  }
                } : {
                  resolvedModelId: e,
                  modelResolutionReason: t,
                  reasonDetails: r
                });
              },
              B = await Xpe({
                subagentModelForcePolicy: i,
                forceModelId: o,
                userRequestedModelId: y,
                isModelBlocked: l,
                isModelValid: u,
                isMaxModeCompatible: R,
                logForcedModel: O
              });
            if (void 0 !== B) return B;
            if (i === Wpe && void 0 !== o) throw new Zz(k());
            let D;
            const q = "inherit" === r?.trim().toLowerCase();
            if (void 0 !== r && !q) {
              const e = r.trim();
              if (0 === e.length) throw new Zz(S(r, "Model must be a non-empty string when provided."));
              const t = await async function (e) {
                const {
                    modelArg: t,
                    subagentModels: r,
                    inheritableParentModelId: n,
                    composerHintRunsComposer: s,
                    isModelValid: o,
                    isModelBlocked: i,
                    isMaxModeCompatible: a
                  } = e,
                  c = async e => {
                    if (!("modelId" in e)) return;
                    const {
                      modelId: t
                    } = e;
                    return "parent" !== e.kind && !o(t) || i(t) || !(await a(t)) ? void 0 : t;
                  },
                  l = Epe(t, r, n);
                if ("composer_hint" === l.kind && void 0 !== l.withoutFastSuffix) {
                  const e = Epe(l.withoutFastSuffix, r, n),
                    t = "composer_hint" === e.kind ? void 0 : await c(e);
                  if (void 0 !== t) return {
                    kind: "run",
                    modelId: t,
                    route: "fast_suffix_dropped"
                  };
                  if (s) return {
                    kind: "invalid"
                  };
                }
                const u = await c(l);
                if (void 0 !== u) return {
                  kind: "run",
                  modelId: u,
                  route: "spelling" in l ? l.spelling : u === t ? "exact" : "composer_hint"
                };
                return "fast" === t.toLowerCase() ? {
                  kind: "ignore_fast",
                  unusableModelId: "modelId" in l ? l.modelId : void 0
                } : {
                  kind: "invalid"
                };
              }({
                modelArg: e,
                subagentModels: c,
                inheritableParentModelId: !C || T ? n : void 0,
                composerHintRunsComposer: !w && !I,
                isModelValid: u,
                isModelBlocked: l,
                isMaxModeCompatible: R
              });
              switch (void 0 !== h && xme.increment(h.ctx, 1, {
                outcome: "run" === t.kind ? the[t.route].outcome : "ignore_fast" === t.kind ? "ignored_fast_alias" : "invalid",
                catalog_format: m ? "compact" : "full"
              }), t.kind) {
                case "run":
                  D = {
                    ...t,
                    modelArg: e
                  };
                  break;
                case "ignore_fast":
                  if (g(ehe.applied(void 0)), h) {
                    const r = yd(h.ctx);
                    kme.info(h.ctx, "Ignoring unresolvable 'fast' model alias from task tool args", {
                      parentRequestId: r,
                      parentAgentToolCallId: h.parentAgentToolCallId,
                      subagentRequestId: h.subagentRequestId,
                      requestedModelAlias: e,
                      resolvedRequestedModelId: t.unusableModelId
                    });
                  }
                  break;
                case "invalid":
                  throw new Zz(S(e));
              }
            }
            if (void 0 !== D && !w) {
              const {
                  shim: e,
                  notifies: t
                } = the[D.route],
                n = O({
                  candidateModelId: D.modelId,
                  modelResolutionReason: "tool_arg_model_alias",
                  reasonDetails: {
                    requestedModelAlias: r,
                    resolvedAliasModelId: D.modelId
                  }
                });
              if (void 0 !== e) {
                const r = `Task model "${D.modelArg}" was read as "${n}". Pass model slugs exactly as listed.`;
                g(e.applied(n, t ? {
                  notice: r
                } : void 0));
              }
              return n;
            }
            if (!0 === t.inheritParentModel && (await J())) return x({
              resolvedModelId: n,
              modelResolutionReason: "subagent_config_inherit_parent_model",
              reasonDetails: {
                parentModelId: n
              }
            });
            if (y && !l(y) && (await R(y))) {
              if (u(y)) return O({
                candidateModelId: y,
                modelResolutionReason: "user_requested_model_from_subagent_config",
                reasonDetails: {
                  userRequestedModelId: y
                }
              });
              if (await J()) return x({
                resolvedModelId: n,
                modelResolutionReason: "user_requested_model_invalid_fallback_parent",
                reasonDetails: {
                  userRequestedModelId: y,
                  parentModelId: n
                }
              });
            }
            if (s && v && !xpe(n) && c.modelsBySlug.has(n) && !l(n) && u(n) && (await R(n))) return x({
              resolvedModelId: n,
              modelResolutionReason: "explore_parent_model",
              reasonDetails: {
                parentModelId: n
              }
            });
            if (t.defaultModelIds && t.defaultModelIds.length > 0) {
              const e = v && t.defaultModelIds.length > 1 ? function (e, t, r) {
                const [n, s, ...o] = e;
                return void 0 !== n && void 0 !== s && r(n, t) > 0 ? [s, n, ...o] : e;
              }(t.defaultModelIds, n, d) : t.defaultModelIds;
              for (const t of e) if (!(v && d(t, n) > 0) && u(t) && !l(t) && (await R(t))) return O({
                candidateModelId: t,
                modelResolutionReason: "subagent_default_model",
                reasonDetails: {
                  selectedDefaultModelId: t
                }
              });
            }
            if (await J()) return x({
              resolvedModelId: n,
              modelResolutionReason: "fallback_parent_model",
              reasonDetails: {
                parentModelId: n,
                requestedModelAlias: r,
                userRequestedModelId: y,
                forceModelId: o
              }
            });
            throw new Zz(k());
          }({
            subagentConfig: b,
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
            shims: P,
            logContext: {
              ctx: t,
              parentAgentToolCallId: n.toolCallId,
              subagentRequestId: p
            }
          });
        if (void 0 !== C && !(await async function (e, t) {
          if (t.isModelBlocked(e)) return !1;
          if (void 0 === t.requiresMaxMode) return !0;
          const r = await t.requiresMaxMode(e);
          return t.parentMaxMode || !r;
        }(C, a))) throw new Zz(`Cannot resume subagent with model "${C}" because it is blocked or unavailable.`);
        const R = h ?? qz(`subagent-${x}-${n.toolCallId}`),
          M = void 0 !== h,
          J = yd(t),
          O = vd(t) ?? J,
          B = f?.cloudSubagent?.bcId?.trim() || f?.firstClassBcId?.trim() || void 0,
          D = "new_cloud_vm" === T.type && (T.environment_build_id?.trim() || r.cloud_requested_environment_build_id?.trim() || f?.cloudRequestedEnvironmentBuildId?.trim()) || void 0,
          q = "new_cloud_vm" === T.type && D !== T.environment_build_id ? {
            ...T,
            ...(void 0 !== D ? {
              environment_build_id: D
            } : {})
          } : T;
        return {
          subagentConfig: b,
          effectiveReadonly: S,
          useAskModeForSubagent: k,
          typeName: x,
          analyticsSubagentType: E,
          resolvedModelId: A,
          resolvedModelParameters: A === (a.parentRequestedModelName ?? i.modelName) && (a.parentModelParameters?.length ?? 0) > 0 ? a.parentModelParameters : void 0,
          subagentIdToResume: h,
          subagentId: R,
          isResume: M,
          parentRequestId: J,
          rootParentRequestId: O,
          subagentRequestId: p,
          isSelfForkRequested: m,
          effectiveEnvironment: I,
          effectiveTargetMachine: q,
          cloudSubagentBcId: B,
          cloudRequestedEnvironmentBuildId: D,
          shimNotices: P.notices()
        };
      }
      async function wme(e) {
        const {
            resolved: t,
            ctx: r,
            rawArgs: n,
            meta: s,
            parentState: o,
            resourceAccessor: i,
            parentModelInfo: a,
            subagentCredentials: c,
            enableExecuteHookExec: l,
            configuredSteps: u,
            readonlyShellEnabled: d,
            toolName: p,
            parentCursorCommands: m,
            privacyMode: h,
            attachedMediaUrlProvider: f,
            geminiVideoAttachedMediaUrlProvider: g,
            inlineVideoMaxBytes: y,
            signedUrlVideoMaxBytes: w,
            selfForkTurns: v = "all"
          } = e,
          {
            subagentConfig: _,
            typeName: b,
            resolvedModelId: S,
            subagentIdToResume: k,
            subagentId: x,
            isResume: E,
            isSelfForkRequested: I,
            useAskModeForSubagent: T,
            effectiveReadonly: C,
            analyticsSubagentType: P,
            parentRequestId: A,
            rootParentRequestId: R,
            subagentRequestId: M,
            cloudSubagentBcId: J,
            cloudRequestedEnvironmentBuildId: O
          } = t;
        let B;
        if (ome.info(r, "Task subagent preparation starting", {
          toolCallId: s.toolCallId,
          subagentType: b,
          promptLength: n.prompt.length,
          parentModel: a.modelName,
          resolvedModel: S,
          subagentId: x
        }), function (e) {
          if (hme(e) && !((e.fileAttachments?.length ?? 0) > 0)) throw new Zz("A videoReview or watchVideo launch requires at least one path in file_attachments. A path written in the prompt is not an attachment; call again with the file in file_attachments.");
        }({
          isResume: E,
          isSelfForkRequested: I,
          subagentType: _.subagent_type,
          fileAttachments: n.file_attachments
        }), n.file_attachments && n.file_attachments.length > 0) {
          const e = D6(_.subagent_type) && void 0 !== g;
          B = await fme(r, n.file_attachments, i, s.toolCallId, {
            resolvedModelId: S,
            privacyMode: h,
            attachedMediaUrlProvider: D6(_.subagent_type) ? g ?? f : f,
            conversationId: bd(r),
            inlineVideoMaxBytes: y,
            signedUrlVideoMaxBytes: w,
            subagentType: _.subagent_type,
            useGeminiDeveloperVideoUpload: e,
            skipTrustedPathValidation: !0
          });
        }
        !function (e) {
          if (hme(e) && !((e.selectedVideos?.length ?? 0) > 0)) throw new Zz("A videoReview or watchVideo launch requires a video/* attachment. Image-only or undetected attachments are not enough.");
        }({
          isResume: E,
          isSelfForkRequested: I,
          subagentType: _.subagent_type,
          selectedVideos: B?.selectedVideos
        }), void 0 !== m && m.length > 0 && (B = B ?? new WM.xv(), B.cursorCommands = m);
        const D = function (e, t, r, n, s, o) {
            const i = e.systemReminder,
              a = void 0 !== i && 0 === i.length ? i() : void 0,
              c = new L.RGk({
                text: t,
                messageId: r,
                mode: n ? L.xyI.ASK : L.xyI.AGENT,
                selectedContext: s,
                ...(void 0 !== a && "" !== a && {
                  subagentSystemReminder: a
                }),
                ...(void 0 !== o && "" !== o && {
                  sentByAgentId: o
                })
              });
            return new L.QFf({
              action: {
                case: "userMessageAction",
                value: new L.Vtf({
                  userMessage: c
                })
              }
            });
          }(_, n.prompt, qz(s.toolCallId), T, B, bd(r)),
          q = await gme(r, _, o, k, I, s.toolCallId, b, v),
          N = t.effectiveEnvironment !== CR.dU.CLOUD;
        return new L.iBx({
          subagentId: x,
          subagentTypeName: b,
          subagentType: _.subagent_type,
          analyticsSubagentType: P,
          resolvedModelId: S,
          resolvedModelParameters: t.resolvedModelParameters?.map(({
            id: e,
            value: t
          }) => ({
            id: e,
            value: t
          })),
          effectiveReadonly: C,
          useAskModeForSubagent: T,
          conversationState: q,
          initialAction: D,
          initialTurnsCount: q.turns.length,
          subagentRequestId: M,
          cloudSubagentBcId: J,
          toolCallId: s.toolCallId,
          isResume: E,
          parentRequestId: A,
          rootParentRequestId: R,
          taskPrompt: n.prompt,
          taskDescription: n.description,
          selectedContext: B,
          plugin: _.plugin,
          marketplace: _.marketplace,
          pluginId: _.pluginId,
          marketplaceId: _.marketplaceId,
          subagentSource: _.subagentSource,
          rawArgs: new L.TK5({
            description: n.description,
            prompt: n.prompt,
            model: n.model,
            subagentType: n.subagent_type,
            resume: n.resume,
            runInBackground: n.run_in_background,
            attachments: n.file_attachments ?? [],
            environment: t.effectiveEnvironment,
            cloudBaseBranch: n.cloud_base_branch ?? ("new_cloud_vm" === t.effectiveTargetMachine.type ? t.effectiveTargetMachine.base_branch : void 0),
            cloudRequestedEnvironmentBuildId: O,
            machine: zme(t.effectiveTargetMachine),
            interrupt: n.interrupt
          }),
          parentModelName: a.modelName,
          subagentCredentials: c && N ? new L.i0p({
            credentials: c
          }) : void 0,
          resultSuffix: ime(_.resultSuffix, t.shimNotices),
          enableExecuteHookExec: l ?? !1,
          configuredSteps: u ?? [],
          readonlyShellEnabled: d ?? !1,
          toolName: p ?? "Task",
          preparedTimestampUnixMs: BigInt(Date.now())
        });
      }
      function vme(e, t, r) {
        _me(e, {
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
      function _me(e, t, {
        isParallel: r,
        parallelBatchSize: n
      }) {
        Ep(e).trackSubagentCreated(e, {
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
      var bme = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        Sme = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const kme = (0, pe.h)("task-tool"),
        xme = (0, te.Pu)("agent.task.requested_subagent_model", {
          description: "Explicit Task `model` args by resolution outcome and the model catalog format the parent saw",
          labelNames: ["outcome", "catalog_format"]
        }),
        Eme = "self";
      class Ime extends Error {
        constructor(e) {
          super(e), this.toolCallAuditOutcome = "denied", this.name = "SubagentBlockedByHookError";
        }
      }
      async function Tme(e) {
        const t = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const {
              resourceAccessor: r,
              toolCallId: n,
              subagentId: s,
              subagentType: o,
              overriddenModelId: i,
              task: a,
              parentCtx: c,
              enableExecuteHookExec: l,
              configuredSteps: u
            } = e,
            d = bme(t, (0, Ju.VI)(c.withName("agent.lifecycleHook.subagentStart")), !1).ctx,
            p = await async function (e) {
              const {
                  ctx: t,
                  subagentId: r,
                  subagentType: n,
                  task: s,
                  parentConversationId: o,
                  subagentModel: i,
                  isParallelWorker: a,
                  gitBranch: c,
                  requestContext: l,
                  options: u
                } = e,
                d = tz(u, "subagentStart");
              if (!d) return {};
              const {
                  conversationId: p,
                  generationId: m
                } = rz(t, l),
                h = o ?? p;
              zG.info(t, "subagentStart hook firing", {
                subagentId: r,
                subagentType: n,
                toolCallId: l.toolCallId
              });
              const f = performance.now();
              try {
                const e = new FG.Mq({
                    request: new FG.Kw({
                      request: {
                        case: "subagentStart",
                        value: new UG.b3({
                          subagentId: r,
                          subagentType: n,
                          task: s,
                          parentConversationId: h,
                          toolCallId: l.toolCallId,
                          subagentModel: i,
                          isParallelWorker: a,
                          gitBranch: c,
                          conversationId: p,
                          generationId: m,
                          model: l.model ?? u.model,
                          ...QG(l, u)
                        })
                      }
                    })
                  }),
                  o = await d.execute(t, e),
                  g = Math.round(performance.now() - f);
                if ("subagentStart" !== o.response?.response.case) return zG.warn(t, "subagentStart hook returned unexpected response", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: l.toolCallId,
                  responseCase: o.response?.response.case,
                  durationMs: g
                }), VG(t, g, "subagentStart", "failure"), Ep(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: "failed",
                  latencyMs: g,
                  failClosed: !1
                }), {};
                const y = o.response.response.value,
                  w = "deny" === y.permission || "ask" === y.permission;
                return VG(t, g, "subagentStart", "success"), Ep(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: w ? "blocked" : "success",
                  latencyMs: g,
                  failClosed: !1
                }), zG.info(t, "subagentStart hook completed", {
                  subagentId: r,
                  subagentType: n,
                  toolCallId: l.toolCallId,
                  permission: y.permission ?? "none",
                  durationMs: g
                }), {
                  permission: y.permission,
                  userMessage: y.userMessage
                };
              } catch (e) {
                const r = Math.round(performance.now() - f);
                throw VG(t, r, "subagentStart", "failure"), Ep(t).trackHookExecuted(t, {
                  hookStep: "subagentStart",
                  hookSource: "remote",
                  hookType: "subagentStart",
                  status: YG(e) ? "timeout" : "failed",
                  latencyMs: r,
                  failClosed: !1,
                  timedOut: YG(e)
                }), e;
              }
            }({
              ctx: d,
              subagentId: s,
              subagentType: o,
              task: a,
              subagentModel: i,
              isParallelWorker: !1,
              requestContext: {
                toolCallId: n,
                model: i
              },
              options: {
                resourceAccessor: r,
                enableExecuteHookExec: l,
                configuredSteps: u
              }
            });
          if ("deny" === p.permission) {
            const e = p.userMessage ? `Subagent creation blocked by hook: ${p.userMessage}` : "Subagent creation blocked by hook";
            throw kme.warn(d, "Subagent blocked by subagentStart hook", {
              toolCallId: n,
              subagentType: o,
              denyMessage: e
            }), new Ime(e);
          }
          if ("ask" === p.permission) {
            const e = "The 'ask' permission for subagentStart hooks is not yet implemented. Use 'allow' or 'deny' instead.";
            throw kme.warn(d, "Subagent blocked - 'ask' permission not implemented", {
              toolCallId: n,
              subagentType: o
            }), new Ime(e);
          }
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          Sme(t);
        }
      }