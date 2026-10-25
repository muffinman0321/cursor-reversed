async function sM(e, t, r, n, s, o, i) {
        const {
            ctx: a,
            registry: c
          } = s,
          {
            subagentId: l,
            subagentRequestId: u,
            toolCallId: d,
            typeName: p,
            analyticsSubagentType: m,
            overriddenModelId: h,
            effectiveReadonly: f,
            isParallel: g,
            executionStartTime: y,
            parentModelName: w,
            plugin: v,
            marketplace: _,
            pluginId: b,
            marketplaceId: S
          } = n,
          k = Date.now() - y,
          I = o && !0 === i?.intentional,
          x = {
            toolCallId: d,
            subagentType: p,
            durationMs: k,
            subagentId: l,
            subagentRequestId: u,
            intentionalAbort: I,
            abortReason: i?.reason,
            errorName: e instanceof Error ? e.name : "unknown",
            errorMessage: e instanceof Error ? e.message : String(e),
            errorStack: e instanceof Error ? e.stack : void 0,
            taskErrorShape: MM(e)
          };
        if (I ? tM.info(a, "Task tool execution aborted (intentional cancellation)", x) : tM.error(a, "Task tool execution failed with exception", e, x), r.runStreamCompleted && !r.subagentStopCalled && void 0 !== l && void 0 !== h) try {
          await TM({
            ...s.hookContext,
            status: "error",
            durationMs: k,
            messageCount: t?.turns.length ?? 0,
            toolCallCount: 0,
            errorMessage: e instanceof Error ? e.message : String(e),
            loopCount: r.loopCount,
            task: n.rawArgsPrompt,
            description: n.rawArgsDescription
          });
        } catch (e) {
          tM.error(a, "Error executing subagentStop hook (post-execution error case)", e, {
            toolCallId: d,
            subagentType: p,
            subagentId: l,
            subagentRequestId: u
          });
        }
        if (se(a).trackSubagentCompleted(a, {
          subagentType: m,
          subagentModel: h,
          parentModel: w,
          status: "error",
          durationMs: k,
          messageCount: t?.turns.length ?? 0,
          toolCallCount: 0,
          isReadonly: f,
          isParallel: g,
          toolCallId: d,
          plugin: v,
          marketplace: _,
          pluginId: b,
          marketplaceId: S
        }), c.cleanup(l), s.enableTaskToolHooksExec) try {
          await $t({
            ctx: a,
            toolName: s.toolName,
            toolInput: s.postToolUseHookInput,
            errorMessage: e instanceof Error ? e.message : String(e),
            failureType: "error",
            durationMs: k,
            isInterrupt: !1,
            requestContext: {
              toolCallId: d,
              model: h
            },
            options: {
              resourceAccessor: s.resourceAccessor,
              enableExecuteHookExec: s.enableTaskToolHooksExec,
              configuredSteps: s.configuredSteps
            }
          });
        } catch (e) {
          tM.error(a, "Error executing postToolUseFailure hook", e, {
            toolCallId: d,
            subagentType: p,
            subagentId: l
          });
        }
        if (function (e, t, r) {
          if (!(0, O.rP)(e) || r) return !1;
          const n = UM(t);
          if (void 0 !== n && n.classification === ir.PROVIDER_ERROR) return !0;
          const s = ft(t);
          return s === M.C.Unavailable || s === M.C.DeadlineExceeded || s === M.C.ResourceExhausted;
        }(a, e, r.runStreamCompleted)) {
          const t = e instanceof Error ? e : new Error(String(e));
          throw new Nr(t.message, {
            cause: t
          });
        }
        const E = UM(e);
        if (void 0 !== E) throw E;
        throw e;
      }
      const oM = (0, u.h)("task-subagent-preparation");
      function iM(e, t) {
        const r = [e, ...NI(t)].filter(e => void 0 !== e && e.length > 0);
        return r.length > 0 ? r.join("\n\n") : void 0;
      }
      function aM(e) {
        switch (e) {
          case ns.dU.CLOUD:
            return "cloud";
          case ns.dU.LOCAL:
            return "local";
          default:
            return;
        }
      }
      function cM(e, t) {
        if (void 0 !== e.machine) return LM(e.machine);
        const r = function (e) {
          switch (e) {
            case "cloud":
              return ns.dU.CLOUD;
            case "local":
              return ns.dU.LOCAL;
            default:
              return ns.dU.UNSPECIFIED;
          }
        }(e.environment);
        if (r !== ns.dU.UNSPECIFIED) return r;
        const n = zM(t?.machine);
        return void 0 !== n ? LM(n) : t?.environment === ns.dU.CLOUD ? ns.dU.CLOUD : t?.environment === ns.dU.LOCAL ? ns.dU.LOCAL : void 0 !== t?.cloudSubagent ? ns.dU.CLOUD : ns.dU.UNSPECIFIED;
      }
      const lM = {
        mp4: "video/mp4",
        webm: "video/webm",
        mov: "video/quicktime",
        avi: "video/x-msvideo",
        mkv: "video/x-matroska",
        wmv: "video/x-ms-wmv",
        flv: "video/x-flv",
        m4v: "video/x-m4v"
      };
      function uM(e) {
        const t = function (e) {
          const t = e.split(".").pop()?.toLowerCase();
          return t ? lM[t] : void 0;
        }(e);
        if (void 0 !== t) return t;
        const r = (0, fo.lookup)(e);
        return "string" == typeof r && r.startsWith("video/") ? r : void 0;
      }
      function dM(e) {
        return new Error(`Attachment path is not trusted: ${e}. Only videos the user attached to this conversation, or files under this agent's own uploads/artifacts roots, can be passed in file_attachments — copying the file somewhere else, onto the user's computer especially, cannot make it trusted.`);
      }
      function pM(e) {
        const t = Ss.posix.normalize(e.attachmentPath);
        if ((e.trustedVideoAttachmentRoots ?? []).some(e => e.startsWith("/") && e.length > 1 && t.startsWith(`${e}/`))) return t;
        const r = Ss.resolve(e.attachmentPath),
          n = e.requestContext.env;
        if ([...(n?.projectFolder ? [Ss.join(n.projectFolder, "uploads"), Ss.join(n.projectFolder, "attachments")] : []), ...(n?.workspacePaths.flatMap(e => [Ss.join(e, "uploads"), Ss.join(e, "attachments")]) ?? []), n?.artifactsFolder].filter(e => void 0 !== e).some(e => function (e) {
          const t = Ss.resolve(e.targetPath),
            r = Ss.resolve(e.prefix);
          return t === r || t.startsWith(r + Ss.sep);
        }({
          targetPath: r,
          prefix: e
        }))) return r;
        return (e.userAttachedVideoPaths ?? []).map(e => Ss.resolve(e)).includes(r) ? r : void 0;
      }
      async function mM(e) {
        const t = e.resourceAccessor.get(gt.MZM),
          r = await t.execute(e.ctx, new ri._K());
        if ("success" !== r.result.case || void 0 === r.result.value.requestContext) throw new Error("Failed to validate attachment paths");
        return r.result.value.requestContext;
      }
      function hM(e) {
        return !e.isResume && !e.isSelfForkRequested && Ry(e.subagentType);
      }
      async function fM(e, t, r, n, s) {
        if (0 === t.length) return;
        const o = t.some(e => void 0 !== uM(e)),
          i = !0 !== s?.skipTrustedPathValidation && o ? await mM({
            ctx: e,
            resourceAccessor: r
          }) : void 0,
          a = r.get(gt._As),
          c = [],
          l = [];
        for (const r of t) {
          const t = void 0 !== i && void 0 !== uM(r) ? pM({
            attachmentPath: r,
            requestContext: i
          }) : r;
          if (void 0 === t) throw dM(r);
          const o = new oE.a2({
              path: t,
              toolCallId: n
            }),
            u = await a.execute(e, o, {
              execId: wr(`${n}:${t}`)
            });
          if ("success" !== u.result.case) throw new Error(`Failed to read attachment: ${t}`);
          const d = u.result.value.output;
          if ("data" !== d.case) throw new Error(`Attachment is not binary data: ${t}`);
          const p = d.value,
            m = go(p, t),
            h = uM(t),
            f = (0, fo.lookup)(t),
            g = m ?? h ?? ("string" == typeof f ? f : void 0);
          if (!g) throw new Error(`Could not detect mime type for attachment: ${t}`);
          const y = u.result.value.outputBlobId,
            w = y && y.length > 0 ? {
              case: "blobIdWithData",
              value: {
                blobId: new Uint8Array(y),
                data: new Uint8Array(p)
              }
            } : {
              case: "data",
              value: new Uint8Array(p)
            };
          if (g.startsWith("video/")) {
            const r = s?.resolvedModelId?.trim();
            if (void 0 !== r && r.length > 0 && !Ts(r)) throw new Error("Video attachments are only supported for Gemini models");
            const n = Cs(s?.privacyMode) && void 0 !== s?.attachedMediaUrlProvider,
              o = n ? !0 === s?.useGeminiDeveloperVideoUpload && Ry(s.subagentType) ? 1073741824 : s?.signedUrlVideoMaxBytes ?? Es({}) : s?.inlineVideoMaxBytes ?? xs({});
            if (p.length > o) throw new Error(`Video exceeds maximum size of ${o} bytes (${Math.round(o / 1024 / 1024)}MB)`);
            if (n) {
              const r = s.conversationId ?? "",
                n = await s.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(e, {
                  conversationId: r,
                  mimeType: g,
                  contentLengthBytes: p.length
                });
              await Ps({
                putUrl: n.putUrl,
                data: new Uint8Array(p),
                mimeType: g,
                signal: e.signal
              }), l.push(new rs.zE({
                dataOrBlobId: {
                  case: "signedUrl",
                  value: new rs.tS({
                    url: n.getUrl,
                    key: n.key,
                    expiresAtUnixMs: n.expiresAtUnixMs,
                    refreshAfterUnixMs: n.refreshAfterUnixMs,
                    conversationId: r
                  })
                },
                uuid: wr(`video-${t}`),
                path: t,
                mimeType: g,
                fps: 4
              }));
              continue;
            }
            l.push(new rs.zE({
              dataOrBlobId: w,
              uuid: wr(`video-${t}`),
              path: t,
              mimeType: g,
              fps: 4
            }));
          } else {
            if (!g.startsWith("image/")) throw new Error(`Attachment must be image/* or video/*; got ${g} for ${t}`);
            c.push(new rs.d({
              dataOrBlobId: w,
              uuid: wr(`image-${t}`),
              path: t,
              mimeType: g
            }));
          }
        }
        return 0 !== c.length || 0 !== l.length ? new rs.xv({
          selectedImages: c,
          selectedVideos: l
        }) : void 0;
      }
      async function gM(e, t, r, n, s, o, i, a) {
        if (s) {
          const t = await r.getConversationState(e);
          if ("all" === a) return t;
          const n = jB(t, r.getRootPromptMessages?.() ?? [], a);
          return void 0 === n ? (oM.warn(e, "Self-fork root prompt misaligned; forking the whole conversation", {
            toolCallId: o,
            selfForkTurns: a
          }), t) : n;
        }
        if (n) {
          const t = r.restoreSubagentState(e, n);
          if (t?.conversationState) return oM.info(e, "Restored subagent conversation state", {
            toolCallId: o,
            subagentType: i,
            subagentIdToResume: n,
            turnsCount: t.conversationState.turns.length
          }), t.conversationState;
          if (void 0 !== t?.cloudSubagent) return new ts.Y9z();
          oM.info(e, "Created new conversation state (restore failed)", {
            toolCallId: o,
            subagentType: i
          });
        }
        return c = t, l = await r.getConversationState(e), c.conversationStateMapper ? c.conversationStateMapper(l) : new ts.Y9z();
        var c, l;
      }
      async function yM(e) {
        const {
            ctx: t,
            rawArgs: r,
            meta: n,
            subagentConfigs: s,
            parentState: o,
            parentModelInfo: i,
            options: a
          } = e,
          c = Fy(s, Iy) ?? s[0],
          l = void 0 !== r.subagent_type ? Fy(s, r.subagent_type) ?? (!0 === e.reattachOnly ? Fy(e.resumeOnlySubagentConfigs ?? [], r.subagent_type) : void 0) ?? c : c,
          u = l.resumeModeOverride ?? Ii.DEFAULT,
          d = Jy(l.subagent_type),
          p = wr(`subagent-request-${n.toolCallId}`);
        const m = HM(r.resume);
        let h;
        m || (u !== Ii.DEFAULT ? h = o.getSubagentIdToResume(d, u) : r.resume && (h = function (e, t) {
          return e.resolveSubagentId?.(t) ?? t;
        }(o, r.resume)));
        const f = void 0 !== h ? o.restoreSubagentState(t, h) : void 0,
          g = f?.subagentType,
          y = void 0 !== g?.type.case ? Jy(g) : void 0,
          w = void 0 !== h && u === Ii.DEFAULT;
        if (w && void 0 === y && void 0 !== f && (v = f, "" !== (v.cloudSubagent?.bcId?.trim() ?? "") || "" !== (v.firstClassBcId?.trim() ?? "") || "" !== (v.modelId?.trim() ?? ""))) throw new Mr("This child's subagent type was not persisted, so it cannot be resumed. Start a new subagent of the original type; this resume cannot continue.");
        var v;
        if (void 0 === y && !0 !== e.reattachOnly && void 0 !== r.subagent_type && void 0 !== Fy(e.resumeOnlySubagentConfigs ?? [], r.subagent_type)) throw new Mr("A retired subagent type requires a known persisted child to resume.");
        const _ = void 0 !== y ? Fy(s, y) ?? Fy(e.resumeOnlySubagentConfigs ?? [], y) : void 0;
        if (void 0 !== y && void 0 === _) throw new Mr(`Cannot resume subagent of type "${y}" because that subagent type is not available.`);
        if (w && void 0 !== y && void 0 !== r.subagent_type && Ty(r.subagent_type) !== Ty(y)) throw new Mr(`Cannot resume a "${y}" subagent as "${r.subagent_type}".`);
        const b = _ ?? l,
          S = function (e) {
            return e.permissionMode === ns.b$.READONLY;
          }(b),
          k = function (e, t) {
            return e && !t.computeAllowedWritePaths;
          }(S, b),
          I = Jy(b.subagent_type),
          x = "custom" === b.subagent_type.type.case ? "custom" : I,
          E = cM(r, f),
          C = r.machine ?? zM(f?.machine) ?? (E === ns.dU.CLOUD ? jM({
            environment: "cloud",
            cloud_base_branch: r.cloud_base_branch,
            cloud_requested_environment_build_id: r.cloud_requested_environment_build_id
          }) : {
            type: "same_machine"
          }),
          T = m ? a.parentRequestedModelName ?? i.modelName : f?.modelId?.trim() || void 0;
        if (void 0 !== T && a.subagentModelForcePolicy === WB.ParentPin && void 0 !== a.forceModelId && T !== a.forceModelId) throw new Mr(`Cannot resume subagent with model "${T}" because the active policy requires model "${a.forceModelId}".`);
        const P = new L(),
          A = void 0 !== T ? T : await async function (e) {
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
              f = e.shims ?? new L(),
              g = e => {
                f.report(e), void 0 !== h && f.flush(h.ctx);
              },
              y = t.userRequestedModelId,
              w = !0 === t.forceDefaultModel,
              v = Jy(t.subagent_type) === xy,
              _ = [...c.modelsBySlug.keys()].sort(),
              b = _.length > 0 ? _.map(e => `- ${e}`).join("\n") : "- (none)",
              S = (e, t) => `Invalid model selection "${e}". ${void 0 === t ? "Model could not be resolved to a valid subagent model." : t}\nAllowed model slugs:\n${b}\n\nThe \`model\` parameter is optional. If omitted, the subagent uses the same model as the parent agent.`,
              k = () => `No usable model is available for this subagent. The parent model "${n}" is blocked or unavailable, and no configured subagent default can be used.\nAllowed model slugs:\n${b}\n\nChoose a supported model with the \`model\` parameter or omit this subagent call.`,
              I = ({
                resolvedModelId: e,
                modelResolutionReason: t,
                reasonDetails: r
              }) => {
                if (!h) return e;
                const n = (0, O.RE)(h.ctx);
                return n ? (kM.info(h.ctx, "Subagent model resolved", {
                  parentRequestId: n,
                  rootParentRequestId: (0, O.nH)(h.ctx) ?? n,
                  subagentRequestId: h.subagentRequestId,
                  parentAgentToolCallId: h.parentAgentToolCallId,
                  modelId: e,
                  modelResolutionReason: t,
                  ...r
                }), e) : e;
              },
              x = n.toLowerCase(),
              E = x.startsWith("genericbase-"),
              C = "auto-smart" === x,
              T = C || "default" === x || "premium" === x || "auto-low" === x || "auto-medium" === x || "auto-high" === x,
              P = void 0 !== t.defaultModelIds && t.defaultModelIds.length > 0,
              A = new Set((t.defaultModelIds ?? []).map(e => EB(e))),
              J = async e => {
                if (void 0 === p) return !0;
                const t = await p(e);
                return a || !t;
              };
            let R;
            const B = () => (R ??= (async () => !l(n) && (await J(n)))(), R);
            if (T && void 0 === y && void 0 === r && !P && (await B())) return I({
              resolvedModelId: n,
              modelResolutionReason: "parent_auto_model",
              reasonDetails: {
                parentModelId: n
              }
            });
            const M = ({
                candidateModelId: e,
                modelResolutionReason: t,
                reasonDetails: r
              }) => {
                const s = EB(e),
                  o = E && (CB(s) || A.has(s));
                return I(o ? {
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
              q = await QB({
                subagentModelForcePolicy: i,
                forceModelId: o,
                userRequestedModelId: y,
                isModelBlocked: l,
                isModelValid: u,
                isMaxModeCompatible: J,
                logForcedModel: M
              });
            if (void 0 !== q) return q;
            if (i === WB.ParentPin && void 0 !== o) throw new Mr(k());
            let D;
            const N = "inherit" === r?.trim().toLowerCase();
            if (void 0 !== r && !N) {
              const e = r.trim();
              if (0 === e.length) throw new Mr(S(r, "Model must be a non-empty string when provided."));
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
                  l = TB(t, r, n);
                if ("composer_hint" === l.kind && void 0 !== l.withoutFastSuffix) {
                  const e = TB(l.withoutFastSuffix, r, n),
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
                inheritableParentModelId: !T || C ? n : void 0,
                composerHintRunsComposer: !w && !E,
                isModelValid: u,
                isModelBlocked: l,
                isMaxModeCompatible: J
              });
              switch (void 0 !== h && IM.increment(h.ctx, 1, {
                outcome: "run" === t.kind ? eq[t.route].outcome : "ignore_fast" === t.kind ? "ignored_fast_alias" : "invalid",
                catalog_format: m ? "compact" : "full"
              }), t.kind) {
                case "run":
                  D = {
                    ...t,
                    modelArg: e
                  };
                  break;
                case "ignore_fast":
                  if (g(XM.applied(void 0)), h) {
                    const r = (0, O.RE)(h.ctx);
                    kM.info(h.ctx, "Ignoring unresolvable 'fast' model alias from task tool args", {
                      parentRequestId: r,
                      parentAgentToolCallId: h.parentAgentToolCallId,
                      subagentRequestId: h.subagentRequestId,
                      requestedModelAlias: e,
                      resolvedRequestedModelId: t.unusableModelId
                    });
                  }
                  break;
                case "invalid":
                  throw new Mr(S(e));
              }
            }
            if (void 0 !== D && !w) {
              const {
                  shim: e,
                  notifies: t
                } = eq[D.route],
                n = M({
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
            if (!0 === t.inheritParentModel && (await B())) return I({
              resolvedModelId: n,
              modelResolutionReason: "subagent_config_inherit_parent_model",
              reasonDetails: {
                parentModelId: n
              }
            });
            if (y && !l(y) && (await J(y))) {
              if (u(y)) return M({
                candidateModelId: y,
                modelResolutionReason: "user_requested_model_from_subagent_config",
                reasonDetails: {
                  userRequestedModelId: y
                }
              });
              if (await B()) return I({
                resolvedModelId: n,
                modelResolutionReason: "user_requested_model_invalid_fallback_parent",
                reasonDetails: {
                  userRequestedModelId: y,
                  parentModelId: n
                }
              });
            }
            if (s && v && !CB(n) && c.modelsBySlug.has(n) && !l(n) && u(n) && (await J(n))) return I({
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
              for (const t of e) if (!(v && d(t, n) > 0) && u(t) && !l(t) && (await J(t))) return M({
                candidateModelId: t,
                modelResolutionReason: "subagent_default_model",
                reasonDetails: {
                  selectedDefaultModelId: t
                }
              });
            }
            if (await B()) return I({
              resolvedModelId: n,
              modelResolutionReason: "fallback_parent_model",
              reasonDetails: {
                parentModelId: n,
                requestedModelAlias: r,
                userRequestedModelId: y,
                forceModelId: o
              }
            });
            throw new Mr(k());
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
        if (void 0 !== T && !(await async function (e, t) {
          if (t.isModelBlocked(e)) return !1;
          if (void 0 === t.requiresMaxMode) return !0;
          const r = await t.requiresMaxMode(e);
          return t.parentMaxMode || !r;
        }(T, a))) throw new Mr(`Cannot resume subagent with model "${T}" because it is blocked or unavailable.`);
        const J = h ?? wr(`subagent-${I}-${n.toolCallId}`),
          R = void 0 !== h,
          B = (0, O.RE)(t),
          M = (0, O.nH)(t) ?? B,
          q = f?.cloudSubagent?.bcId?.trim() || f?.firstClassBcId?.trim() || void 0,
          D = "new_cloud_vm" === C.type && (C.environment_build_id?.trim() || r.cloud_requested_environment_build_id?.trim() || f?.cloudRequestedEnvironmentBuildId?.trim()) || void 0,
          N = "new_cloud_vm" === C.type && D !== C.environment_build_id ? {
            ...C,
            ...(void 0 !== D ? {
              environment_build_id: D
            } : {})
          } : C;
        return {
          subagentConfig: b,
          effectiveReadonly: S,
          useAskModeForSubagent: k,
          typeName: I,
          analyticsSubagentType: x,
          resolvedModelId: A,
          resolvedModelParameters: A === (a.parentRequestedModelName ?? i.modelName) && (a.parentModelParameters?.length ?? 0) > 0 ? a.parentModelParameters : void 0,
          subagentIdToResume: h,
          subagentId: J,
          isResume: R,
          parentRequestId: B,
          rootParentRequestId: M,
          subagentRequestId: p,
          isSelfForkRequested: m,
          effectiveEnvironment: E,
          effectiveTargetMachine: N,
          cloudSubagentBcId: q,
          cloudRequestedEnvironmentBuildId: D,
          shimNotices: P.notices()
        };
      }
      async function wM(e) {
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
            subagentId: I,
            isResume: x,
            isSelfForkRequested: E,
            useAskModeForSubagent: C,
            effectiveReadonly: T,
            analyticsSubagentType: P,
            parentRequestId: A,
            rootParentRequestId: J,
            subagentRequestId: R,
            cloudSubagentBcId: B,
            cloudRequestedEnvironmentBuildId: M
          } = t;
        let q;
        if (oM.info(r, "Task subagent preparation starting", {
          toolCallId: s.toolCallId,
          subagentType: b,
          promptLength: n.prompt.length,
          parentModel: a.modelName,
          resolvedModel: S,
          subagentId: I
        }), function (e) {
          if (hM(e) && !((e.fileAttachments?.length ?? 0) > 0)) throw new Mr("A videoReview or watchVideo launch requires at least one path in file_attachments. A path written in the prompt is not an attachment; call again with the file in file_attachments.");
        }({
          isResume: x,
          isSelfForkRequested: E,
          subagentType: _.subagent_type,
          fileAttachments: n.file_attachments
        }), n.file_attachments && n.file_attachments.length > 0) {
          const e = Ry(_.subagent_type) && void 0 !== g;
          q = await fM(r, n.file_attachments, i, s.toolCallId, {
            resolvedModelId: S,
            privacyMode: h,
            attachedMediaUrlProvider: Ry(_.subagent_type) ? g ?? f : f,
            conversationId: (0, O.Hv)(r),
            inlineVideoMaxBytes: y,
            signedUrlVideoMaxBytes: w,
            subagentType: _.subagent_type,
            useGeminiDeveloperVideoUpload: e,
            skipTrustedPathValidation: !0
          });
        }
        !function (e) {
          if (hM(e) && !((e.selectedVideos?.length ?? 0) > 0)) throw new Mr("A videoReview or watchVideo launch requires a video/* attachment. Image-only or undetected attachments are not enough.");
        }({
          isResume: x,
          isSelfForkRequested: E,
          subagentType: _.subagent_type,
          selectedVideos: q?.selectedVideos
        }), void 0 !== m && m.length > 0 && (q = q ?? new rs.xv(), q.cursorCommands = m);
        const D = function (e, t, r, n, s, o) {
            const i = e.systemReminder,
              a = void 0 !== i && 0 === i.length ? i() : void 0,
              c = new ts.RGk({
                text: t,
                messageId: r,
                mode: n ? ts.xyI.ASK : ts.xyI.AGENT,
                selectedContext: s,
                ...(void 0 !== a && "" !== a && {
                  subagentSystemReminder: a
                }),
                ...(void 0 !== o && "" !== o && {
                  sentByAgentId: o
                })
              });
            return new ts.QFf({
              action: {
                case: "userMessageAction",
                value: new ts.Vtf({
                  userMessage: c
                })
              }
            });
          }(_, n.prompt, wr(s.toolCallId), C, q, (0, O.Hv)(r)),
          N = await gM(r, _, o, k, E, s.toolCallId, b, v),
          U = t.effectiveEnvironment !== ns.dU.CLOUD;
        return new ts.iBx({
          subagentId: I,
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
          effectiveReadonly: T,
          useAskModeForSubagent: C,
          conversationState: N,
          initialAction: D,
          initialTurnsCount: N.turns.length,
          subagentRequestId: R,
          cloudSubagentBcId: B,
          toolCallId: s.toolCallId,
          isResume: x,
          parentRequestId: A,
          rootParentRequestId: J,
          taskPrompt: n.prompt,
          taskDescription: n.description,
          selectedContext: q,
          plugin: _.plugin,
          marketplace: _.marketplace,
          pluginId: _.pluginId,
          marketplaceId: _.marketplaceId,
          subagentSource: _.subagentSource,
          rawArgs: new ts.TK5({
            description: n.description,
            prompt: n.prompt,
            model: n.model,
            subagentType: n.subagent_type,
            resume: n.resume,
            runInBackground: n.run_in_background,
            attachments: n.file_attachments ?? [],
            environment: t.effectiveEnvironment,
            cloudBaseBranch: n.cloud_base_branch ?? ("new_cloud_vm" === t.effectiveTargetMachine.type ? t.effectiveTargetMachine.base_branch : void 0),
            cloudRequestedEnvironmentBuildId: M,
            machine: GM(t.effectiveTargetMachine),
            interrupt: n.interrupt
          }),
          parentModelName: a.modelName,
          subagentCredentials: c && U ? new ts.i0p({
            credentials: c
          }) : void 0,
          resultSuffix: iM(_.resultSuffix, t.shimNotices),
          enableExecuteHookExec: l ?? !1,
          configuredSteps: u ?? [],
          readonlyShellEnabled: d ?? !1,
          toolName: p ?? "Task",
          preparedTimestampUnixMs: BigInt(Date.now())
        });
      }
      function vM(e, t, r) {
        _M(e, {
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
      function _M(e, t, {
        isParallel: r,
        parallelBatchSize: n
      }) {
        se(e).trackSubagentCreated(e, {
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