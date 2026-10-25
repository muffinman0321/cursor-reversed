ZS = new WeakSet(), QS = function (e) {
        return this.isRootProjectConversation && e === ts.xyI.MULTITASK;
      }, XS = async function (e, t, r, n, s, o, i) {
        const l = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const h = ek(l, (0, d.VI)(e.withName("createAgentTurn")), !1).ctx;
          Kk(t), !0 !== t.isSimulatedMsg && this.resetSelfSummaryCount();
          const f = t.projectDetails?.subagent,
            y = t.projectDetails?.sideChat,
            w = void 0 !== t.projectDetails && void 0 === f && void 0 === y;
          w && (this.isRootProjectConversation = !0);
          "" !== (t.sentByAgentId ?? "") || void 0 !== t.sender || this.recordMentionedAgentIds(t.selectedContext?.pastChats ?? []), this.getOrInitializeConversationStartedDate(r.env?.timeZone, r.env?.devMockPromptTime?.toDate());
          const v = Zn(this);
          void 0 !== o?.sendMessageToolName && (this.projectSendMessageToolName = o.sendMessageToolName);
          const _ = v ? this.projectSendMessageToolName : void 0,
            b = o?.prCodeTourToolName?.trim(),
            S = w,
            k = S && (o?.isProjectKickoff ?? 0 === this.turns.length),
            I = k ? $b(vk(t.projectDetails?.name)) : void 0,
            x = k ? vk(t.projectDetails?.initDescription) : void 0,
            E = void 0 !== f || void 0 !== y ? $b(vk(t.projectDetails?.name)) : void 0,
            C = !0 === n.featureFlags?.skipPreTurnStateSnapshot,
            T = !C && !0 === n.featureFlags?.overlapPreTurnStateSnapshot,
            P = performance.now();
          let A = P;
          const J = C ? Promise.resolve(void 0) : (async () => {
              const e = await this.computeNewStructure(h),
                t = CS.serialize((0, Ze.eqd)(e, g.P$.UNSAFE_ALWAYS_ALLOWED)),
                r = await (0, a.Bk)(t);
              return A = performance.now(), dk.histogram(h, A - P, {
                overlap: T ? "true" : "false"
              }), (0, a.Yy)(this.blobStore)?.({
                blobId: r,
                blobType: {
                  kind: "proto",
                  typeName: "agent.v1.RedactedConversationStateStructure"
                }
              }), this.blobStore.setBlob(h, r, t), r;
            })(),
            R = performance.now();
          let B;
          T && J.catch(() => {}), T || (B = await J), t = new ts.RGk({
            ...t
          }), rk(this, ZS, "m", QS).call(this, t.mode) && (t.mode = ts.xyI.AGENT), void 0 !== B && (t.conversationStateBlobId = new Uint8Array(B)), T || void 0 === t.projectDetails || _k(t.projectDetails, {
            name: I ?? E,
            initDescription: x
          }), await this.hydrateUserMessageBlobText(h, t);
          const M = this.resolveTurnMode(t),
            {
              userContent: q,
              selectedImages: D,
              selectedVideos: N,
              selectedDocuments: U,
              imageFilePaths: F
            } = await bw(h, t.selectedContext ?? new rs.xv(), this.blobStore, n, r, s, M, this.modelId, t.text, t.simulatedMsgReason, this.privacyMode, {
              prCodeTourToolName: b
            });
          if (T) {
            const e = performance.now();
            B = await J, pk.histogram(h, performance.now() - e), mk.histogram(h, Math.max(0, Math.min(A, e) - R)), void 0 !== B && (t.conversationStateBlobId = new Uint8Array(B)), void 0 !== t.projectDetails && _k(t.projectDetails, {
              name: I ?? E,
              initDescription: x
            });
          }
          S && !0 === n.featureFlags?.cloudCoordinatorToolsEnabled && (this.communicateUpdateHistory = [], this.communicateUpdateFinalSummary = void 0, this.communicateUpdateCompletedSubtitle = void 0);
          const $ = t.customModeIntent?.intent;
          if ("exit" === $?.case) this.durableSkillBlocks = [], this.durableCustomModeId = void 0;else if ("enter" === $?.case) {
            const {
                selectedSkills: e
              } = mw(t.selectedContext ?? new rs.xv()),
              r = ww(e, $.value);
            void 0 !== r && r.length > 0 ? (this.durableSkillBlocks = [r], this.durableCustomModeId = $.value.id) : void 0 !== this.durableCustomModeId && this.durableCustomModeId !== $.value.id && (this.durableSkillBlocks = [], this.durableCustomModeId = void 0);
          }
          if (F && F.length > 0 && n.enableImageFiles) {
            const e = `<image_files>\nThe following images were provided by the user and saved to disk for future use:\n${F.map((e, t) => `${t + 1}. ${e}`).join("\n")}\n\nThese files can be read with tools, copied to other locations, or attached to subagents using the file_attachments parameter.\n</image_files>`;
            q.push({
              type: "text",
              text: e
            });
          }
          let L;
          this.turns.length > 0 && (L = rk(this, ZS, "m", QS).call(this, this.mode) ? ts.xyI.AGENT : this.mode);
          const j = !0 === this.hasAgentTypeChangedFromPersistedState() ? jk(this.conversationStateStructure.agentType) : this.agentType,
            G = function (e, t) {
              const r = t.env?.workspacePaths ?? [],
                n = [];
              for (const e of r) {
                if ("string" != typeof e) continue;
                const t = e.trim();
                if (0 !== t.length) if (t.includes("://")) n.push(t);else try {
                  n.push((0, os.pathToFileURL)(t).toString());
                } catch {}
              }
              return n.slice().sort((e, t) => e.localeCompare(t)).map(e => (0, g.cZ)(e, g.po.PATH, "workspaceUri", Ye.Y.UNSPECIFIED));
            }(0, r),
            z = kb(0, G.map(e => e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)), this.previousWorkspaceUris?.map(e => e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)), this.agentType, j);
          if (z) {
            const e = q.length > 0;
            q.push({
              type: "text",
              text: e ? `\n\n${z}` : z
            });
          }
          this.previousWorkspaceUris = G.length > 0 ? [...G] : void 0;
          const H = Gk(r.gitRepos);
          if (!0 === n.featureFlags?.enableTrackedGitRepoState) {
            const e = zk(this.trackedGitRepoBranches, r.gitRepos, !0 === n.featureFlags.enhancedBranchChangeReminder);
            if (e) {
              const t = q.length > 0;
              q.push({
                type: "text",
                text: t ? `\n\n${e}` : e
              });
            }
          }
          this.trackedGitRepoBranches = H;
          const W = this.resolveTurnMode(t),
            K = vb(W, n, r, L),
            V = 0 === this.turns.length && !0 !== n.userInfoDisplayOptions?.disable && W === ts.xyI.MULTITASK,
            Y = vk(f?.storeDir),
            Z = (0, O.Hv)(h),
            Q = o?.isProjectKickoff ?? 0 === this.turns.length,
            X = void 0 !== f && void 0 !== Z && Q ? function (e) {
              if (!tS(e.subagentId)) return;
              const t = `You are a focused thread from ${sS(jb(e.projectName))}.`;
              if (!e.storeDir) {
                const r = Wb(e.promptText?.subagentPrompt, "");
                return r.length > 0 ? `${t}\n\n${rS}\n\n${r}` : `${t}\n\n${rS}`;
              }
              const r = oS({
                storeDir: e.storeDir,
                subagentId: e.subagentId,
                includeCloudStoreMapping: !1
              });
              if (void 0 === r) return;
              const n = e.mountedAgentStores?.find(e => e.kind === ri.$q.SELF),
                s = void 0 !== n && n.inheritedFromPath === e.storeDir && eS(n.path),
                o = Wb(e.promptText?.subagentPrompt, `You are a worker for a Cursor Project coordinator, not the coordinator itself, even if you can read its context: do only the assigned work — the parent coordinator owns shared status and memory.\n\n- Read only needed context: assignment-referenced paths (read before asking for content; assigned paths under \`/cursor/stores/<id>\` name the store described above; translate them as that description says, do not probe or search for them), \`notes.md\` for status, \`docs/\` for Project context and documents, \`preferences.md\` (when present) for reusable guidance.\n- Do not edit parent-coordinator-owned files (status, coordination, user memory) unless assigned; never infer or save preferences.\n- Preserve existing checkout work; no scope expansion, PR creation, pushes, or writes to external systems unless authorized.\n- If assigned as a coordinator: own descendant fan-out, follow-ups, reconciliation, and verification; descendant progress and partial completions are internal — never forwarded to the root. Return one consolidated result when complete (conclusion, key evidence, unresolved blocker or decision, links); contact the root early only for a user-input blocker.\n- The Agent Store is also called \`Context\` in the app; same storage.\n\n## Files and handoff\n\nWrite longer outputs to files and keep the final message succinct; short answers go directly, without a file; prefer short, info-dense reports over thorough ones, even internally. Exact assigned paths and required frontmatter win.\n\n- Across the store — user-visible folders (\`docs/\`, \`plans/\`, \`media/\`) and \`internal/\` alike — maintain a clean folder taxonomy: file new docs into the fitting existing subfolder rather than the root, group related docs into descriptive subfolders as they accumulate (several docs, not one), evolve the structure as topics grow — but move files only when the taxonomy genuinely needs it, never for cosmetic tidiness (prefer right-first-time filing); short kebab-case names.\n- User-facing deliverables: the exact assigned path, usually \`docs/\`; media at the exact assigned \`media/\` path. Verify and link each.\n- Everything else (evidence, audits, working notes, cross-agent context) goes in top-level \`internal/\` (sibling of \`docs/\`), even when report-shaped, organized per the taxonomy rule; no destination named means default there, never \`docs/\`.\n- Final response: short outcome, user-facing links, blockers; list every PR you worked on with a succinct shorthand Markdown link, repository, and branch (rich PR links show state — do not repeat it nearby); one compact \`Internal:\` path line if internal files changed; do not paste a report; report every file created, every move or rename (old → new paths), and every directory change${!0 === e.workerFileLinksEnabled ? "; name every file you report, whether you read, found, cited, created, moved, or renamed it, by its absolute path on this machine, never a repository-relative one, so the coordinator can link it" : ""}.`),
                i = s ? `Your Agent Store \`${n.path}\` is a symlink to the Project's shared store \`${e.storeDir}\`, shared with the coordinator and sibling workers.` : `You share the parent Project's session Agent Store: \`${e.storeDir}\`.`,
                a = nS(e.storeDir);
              return `${t}\n\n${void 0 === a ? i : `${i}\n\n${a}`}\n\n${o}\n\n${r}`;
            }({
              projectName: E,
              storeDir: Y,
              subagentId: Z,
              promptText: n.projectPromptTextGenerator?.(),
              mountedAgentStores: r.env?.mountedAgentStores,
              workerFileLinksEnabled: !0 === n.featureFlags?.projectCoordinatorWorkerFileLinks
            }) : void 0 !== Y && void 0 !== Z ? function (e) {
              return oS(e);
            }({
              storeDir: Y,
              subagentId: Z
            }) : void 0,
            ee = vk(y?.storeDir),
            te = void 0 !== ee ? function (e) {
              if (!eS(e.storeDir)) return;
              const t = Wb(e.promptText?.sideChatPrompt, "The store contains:\n- `notes.md` — recent and ongoing work\n- `docs/` — lasting Project context\n- `plans/` — user-asked plans\n- `canvases/` — canvases\n- `media/` — screenshots, walkthroughs, PDFs, and similar\n- `internal/` — agent-only reports and scratch\n- `preferences.md` — lasting preferences; never put these in `notes.md`\n\nDo not update store files unless this side chat explicitly asks.");
              return `You are in a side chat from ${sS(jb(e.projectName))}, branched from the Project's main thread.\n\nYou share the parent Project's session Agent Store: \`${e.storeDir}\`.\n\n${t}`;
            }({
              projectName: E,
              storeDir: ee,
              promptText: n.projectPromptTextGenerator?.()
            }) : void 0,
            re = X ?? te,
            ne = S ? Xb(k ? "initial" : Nb({
              priorTurnCount: this.turns.length,
              interval: n.projectReminderCadenceIntervalGenerator?.() ?? n.projectReminderCadenceInterval
            }), {
              projectName: I,
              initDescription: x,
              promptText: n.projectPromptTextGenerator?.(),
              guidanceText: n.projectPromptGuidanceGenerator?.(),
              sendMessageToolName: _,
              coordinatorToolsEnabled: !0 === n.featureFlags?.cloudCoordinatorToolsEnabled,
              coordinatorProgressEnabled: !0 === n.featureFlags?.cloudCoordinatorProgressEnabled,
              coordinatorSteerFollowupsEnabled: !0 === n.featureFlags?.cloudCoordinatorSteerFollowupsEnabled,
              coordinatorPlacementConsentEnabled: !0 === n.featureFlags?.cloudCoordinatorPlacementConsentEnabled,
              coordinatorCrossEnvironmentPlacementEnabled: !0 === n.featureFlags?.cloudCoordinatorCrossEnvironmentPlacementEnabled,
              coordinatorRepoPlacementEnabled: !0 === n.featureFlags?.cloudCoordinatorRepoPlacementEnabled,
              coordinatorAskQuestionEnabled: !1 !== n.featureFlags?.cloudCoordinatorAskQuestionEnabled,
              agentChatLinksEnabled: !1 !== n.featureFlags?.enableAgentChatLinks,
              workerFileLinksEnabled: !0 === n.featureFlags?.projectCoordinatorWorkerFileLinks,
              firstProjectOnboarding: (p = n.firstProjectOnboarding, m = this.turns.length, void 0 === p?.guidanceBlock ? p : m > p.guidanceMaxPriorTurns ? {
                ...p,
                guidanceBlock: void 0
              } : p)
            }) : void 0,
            se = S ? ne : re,
            oe = void 0 !== se ? `<system_reminder>\n${se}\n</system_reminder>` : "",
            ie = !0 === n.featureFlags?.cloudWorkerParentMessagingEnabled ? "<system_reminder>\n## Messaging your coordinator\n\nYou are a worker agent managed by a parent coordinator. The `SendToAgent` tool is your channel to it — use `agent_id: \"parent\"`, which auto-resolves to your coordinator (the only agent you can message).\n\nUse `SendToAgent` for:\n- blockers or questions that need the coordinator's input;\n- significant milestones or scope changes the coordinator should know about mid-turn;\n- your final result at the end of your work.\n\n`SendToAgent` is your ONLY channel to the coordinator: there is no automatic notification when your turn ends successfully. Whenever your work produced a result, decision, or status the coordinator needs, your LAST message of the turn must carry it — an unsent result is invisible to the coordinator. If the turn produced nothing semantically meaningful for the coordinator, send nothing; silence is the signal for that. One exception: a turn the coordinator started by messaging you always answers it — if you send nothing during that turn, the coordinator receives your turn's final output instead, so end it with a clear final answer. Failed turns still notify the coordinator automatically. Do not send low-value progress chatter; each message starts a coordinator turn.\n</system_reminder>" : "",
            ae = !0 === n.featureFlags?.cloudMidLevelParentMessagingEnabled ? "<system_reminder>\n## Messaging your parent manager\n\nYou are managed by a parent agent. Your `SendToAgent` tool's `agent_id: \"parent\"` auto-resolves to your parent manager. If you use workers of your own, worker agent ids message those workers as usual. Parent messages take the same required `title` parameter as worker messages (it is not delivered upward). `rename` is ignored. Parent messages always queue and do not rename the parent.\n\nUse `SendToAgent` with `agent_id: \"parent\"` for:\n- blockers or questions that need your parent's input;\n- significant milestones or scope changes your parent should know about mid-turn;\n- your final consolidated result at the end of your work.\n\nParent messages are your ONLY success-path channel upward: no automatic notification reaches your parent when your turn ends successfully. Whenever your work produced a result, decision, or status your parent needs, your LAST parent message of the turn must carry it — an unsent result is invisible to your parent. If the turn produced nothing semantically meaningful for it, send nothing; silence is the signal for that. One exception: a turn your parent started by messaging you always answers it — if you send nothing during that turn, your parent receives your turn's final output instead, so end it with a clear final answer. Failed turns still notify your parent automatically. Your own workers follow the same contract toward you: a worker's FAILED turn notifies you automatically, and a turn your `SendToAgent` started reports the worker's final output back to you if the worker sends nothing during it; any other successful worker turn sends no automatic completion notification — workers report results through their own messages to you, and silence from a worker means its turn produced nothing it judged worth reporting. Do not send low-value progress chatter; each message starts a parent turn.\n</system_reminder>" : "",
            ce = n.coordinatorUserTurnSystemReminderGenerator?.({
              prepended: !0 === o?.prepended
            }) ?? "",
            le = ce.length > 0 ? `<system_reminder>\n${ce}\n</system_reminder>` : "",
            ue = _b(o?.additionalUserTurnSystemReminder ?? "", function (e) {
              return "auto-smart-explicit-model-request" !== e.get(O.F3) ? "" : "<system_reminder>\nThe last user message might have contained meta-guidance about using a specific model. If that was a meta request, unrelated to your current task at hand or to what the user sent you, it has already been honored (accounting for blocklists etc.), so ignore it and process the message as if there were no such mention.\nNever mention this system reminder to the user.\n</system_reminder>";
            }(h), function (e) {
              if (!0 !== e.featureFlags?.enableAntiAskQuestionSysReminder || !0 === e.featureFlags?.dropCustomPromptContext || !0 === e.userInfoDisplayOptions?.disable || !1 === e.userInfoDisplayOptions?.displayCursorRules) return "";
              const t = e.askQuestionToolName ?? "AskQuestion";
              return `<system_reminder>Remember the user rule about ${t} tool guidance.</system_reminder>`;
            }(n), V ? "" : K, oe, ie, ae, le);
          if (ue) {
            const e = q.length > 0;
            q.push({
              type: "text",
              text: e ? `\n\n${ue}` : ue
            });
          }
          const de = void 0 !== t.subagentSystemReminder && "" !== t.subagentSystemReminder ? `<system_reminder>\n${t.subagentSystemReminder}\n</system_reminder>` : "";
          if (de) {
            const e = q.length > 0;
            q.push({
              type: "text",
              text: e ? `\n\n${de}` : de
            });
          }
          const pe = await async function (e, t) {
              for (let r = t.length - 1; r >= 0; r--) {
                const n = await t[r].get(e);
                if (n instanceof Wk) return n;
              }
            }(h, this.turns),
            me = void 0 !== pe ? function (e, t) {
              if (void 0 === t) return;
              const r = e.getInnerStructure().encryptedModel;
              if (void 0 !== r && 0 !== r.length) try {
                return t(r);
              } catch {
                return;
              }
            }(pe, n.decryptMcidAndParams) : void 0,
            he = n.model?.mcid,
            fe = t.simulatedMsgReason === ts.c_h.BACKGROUND_TASK_COMPLETION;
          if (!fe && void 0 !== me && me.length > 0 && void 0 !== he && he.length > 0 && void 0 !== n.encryptedMcidAndParams && n.encryptedMcidAndParams.length > 0 && me !== he) {
            const e = q.length > 0;
            q.push({
              type: "text",
              text: e ? `\n\n${ik}` : ik
            });
          }
          const ge = fe ? i ? "caller" : "hidden" : "user_content",
            ye = "hidden" === ge ? void 0 : o?.dynamicToolCount,
            we = o?.dynamicToolNames ?? [],
            ve = o?.dynamicToolMetaNames;
          let _e;
          if (void 0 !== ye && ye > 0 && void 0 !== ve) {
            const e = await async function (e, t, r = 16) {
              let n = 0;
              for (let s = t.length - 1; s >= 0; s--) {
                if (n >= r) return void gk.histogram(e, n, {
                  outcome: "capped"
                });
                n++;
                const o = await t[s].get(e);
                if (!(o instanceof Wk)) continue;
                const i = o.getInnerStructure();
                if (void 0 !== i.dynamicToolCount) return gk.histogram(e, n, {
                  outcome: "found"
                }), {
                  count: i.dynamicToolCount,
                  names: i.dynamicToolNames
                };
              }
              gk.histogram(e, n, {
                outcome: "none"
              });
            }(h, this.turns, n.previousRecordedDynamicToolCountScanLimit ?? 16);
            if (function (e, t) {
              return void 0 !== e && t - e >= 2;
            }(e?.count, ye)) {
              const t = function ({
                  current: e,
                  previous: t
                }) {
                  const r = new Set(t);
                  return [...new Set(e)].filter(e => !r.has(e)).sort();
                }({
                  current: we,
                  previous: e?.names ?? []
                }),
                r = function (e, t) {
                  const {
                    discoveryToolName: r,
                    invocationToolName: n
                  } = e;
                  return `<system_reminder>\nThe set of dynamic tools in this conversation has expanded. ${t.length > 0 ? `${t.map(e => `\`${e}\``).join(", ")} are no longer direct tools; they` : "Some tools that appeared as direct tool calls in earlier turns are no longer direct tools; they"} now live in the \`${gt.jnL}\` namespace. Read their schemas with ${r} and invoke them with ${n} (namespace "${gt.jnL}"). Do not call them by their bare names.\n</system_reminder>`;
                }(ve, t);
              if (hk.increment(h, 1, {
                named: t.length > 0 ? "true" : "false",
                "user.is_dev": (0, O.bx)(h) ? "true" : "false"
              }), "caller" === ge) _e = r;else {
                const e = q.length > 0;
                q.push({
                  type: "text",
                  text: e ? `\n\n${r}` : r
                });
              }
            }
          }
          const be = function (e) {
            if (!e || !e.displayName) return "";
            const t = [];
            e.skills.length && t.push(`Skills:\n${e.skills.map(e => `  - ${e.name}${e.description ? `: ${e.description}` : ""}`).join("\n")}`);
            e.subagents.length && t.push(`Subagents:\n${e.subagents.map(e => `  - ${e.name}${e.description ? `: ${e.description}` : ""}`).join("\n")}`);
            e.hooks.length && t.push(`Hooks:\n${e.hooks.map(e => `  - ${e.name}${e.description ? `: ${e.description}` : ""}`).join("\n")}`);
            e.rules.length && t.push(`Rules:\n${e.rules.map(e => `  - ${e.name}${e.description ? `: ${e.description}` : ""}`).join("\n")}`);
            e.commands.length && t.push(`Commands:\n${e.commands.map(e => `  - ${e.name}${e.description ? `: ${e.description}` : ""}`).join("\n")}`);
            e.mcpServers.length && t.push(`MCP Servers:\n${e.mcpServers.map(e => `  - ${e}`).join("\n")}`);
            let r = `The user just installed the "${e.displayName}" plugin`;
            e.description && (r += ` (${e.description})`);
            t.length && (r += ` with the following capabilities:\n\n${t.join("\n\n")}`);
            r += "\n\nProvide them with an overview of what is contained in the plugin. Keep in mind that:\n- Commands can be invoked with `/`\n- Skills and subagents can be invoked directly with `/` or will be used by the agent automatically\n- Rules and hooks will be applied automatically", e.mcpServers.length && (r += "\n- MCP servers likely require authentication. After providing an overview of the plugin, check the STATUS.md file in the server's folder to see if it needs authentication, and follow the instructions in the file to authenticate.");
            return r += "\n\nDo NOT do any other searches over file system contents, search the web, etc. and do not think for too long. Just give the user an overview of the plugin they installed.", `<system_reminder>\n${r}\n</system_reminder>`;
          }(r.recentlyAddedPlugin);
          if (be) {
            const e = q.length > 0;
            q.push({
              type: "text",
              text: e ? `\n\n${be}` : be
            });
          }
          const Se = !0 === n.featureFlags?.enableHookAdditionalContext,
            ke = !0 === n.featureFlags?.enableAgentStoreConflictNotices;
          if (Se || ke) {
            const e = Se ? t.hookAdditionalContexts : t.hookAdditionalContexts.filter(e => "agentStoreConflict" === e.hookEventName);
            for (const t of e) {
              const e = (0, wt.vV)(t.content);
              if (e) {
                const t = q.length > 0;
                q.push({
                  type: "text",
                  text: t ? `\n\n${e}` : e
                });
              }
            }
          }
          const Ie = !0 === n.isEagerEditingModel ? "<system_reminder>\nIMPORTANT: It is bad to be over-eager with making edits vs just answering the question when that is not what the user wants. Think carefully before deciding to edit.\n</system_reminder>\n" : "",
            xe = !0 === n.featureFlags?.userMessageTimestamps ? qk(r.env?.timeZone, r.env?.devMockPromptTime?.toDate()) : "",
            Ee = xk(!0 === n.featureFlags?.glassMetaParentAgent, t.promptReferenceId, t.messageId, q);
          if (Ee.shouldIncludePromptReferenceIdTag && void 0 !== Ee.promptReferenceId) {
            const e = (u = Ee.promptReferenceId, `${qS}${u}${OS}`);
            q.unshift({
              type: "text",
              text: e
            });
          }
          const Ce = v && function (e) {
              return !0 !== e.isSimulatedMsg || e.simulatedMsgReason === ts.c_h.USER_QUICK_ACTION || e.simulatedMsgReason === ts.c_h.SUBSCRIPTION && ms({
                role: "user",
                content: e.text
              });
            }(t),
            Te = Ce && !0 === n.featureFlags?.projectSendMessageReplyTo ? uk("reply_to_message_id", t.replyTo) : void 0;
          void 0 !== Te && q.unshift({
            type: "text",
            text: Te
          });
          const Pe = Ce ? ak(t.messageId) : void 0;
          void 0 !== Pe && q.unshift({
            type: "text",
            text: Pe
          }), q.push({
            type: "text",
            text: `${xe}${HS({
              text: t.text,
              sender: t.sender,
              frameMessageSender: n.frameMessageSender,
              forkedContext: t.forkedContext,
              eagerEditingNote: Ie
            })}`
          });
          const Ae = Ee.hasStructuredPromptReferenceId || void 0 === Ee.promptReferenceId ? t.promptReferenceId : Ee.promptReferenceId,
            Je = kk({
              ...t,
              promptReferenceId: Ae,
              messageId: t.messageId
            }),
            Re = this.privacyMode === Ye.Y.NO_STORAGE ? [] : U,
            Be = this.privacyMode === Ye.Y.NO_STORAGE ? [] : N;
          t = new ts.RGk({
            ...t,
            ...(void 0 !== Ae ? {
              promptReferenceId: Ae
            } : {}),
            selectedContext: new rs.xv({
              ...t.selectedContext,
              selectedDocuments: Re,
              selectedImages: D,
              selectedVideos: Be
            })
          }), void 0 !== Je && (t.threadId = Je);
          const Me = (0, O.RE)(h),
            qe = v && !0 !== t.isSimulatedMsg,
            Oe = !0 === t.isSimulatedMsg && !0 === n.featureFlags?.compactionSkipsSimulatedUserTurns,
            De = zS(t.sender, n.frameMessageSender),
            Ne = {
              role: "user",
              content: q,
              ...((void 0 !== Me || qe || Oe || De) && {
                providerOptions: {
                  cursor: {
                    ...(void 0 !== Me ? {
                      requestId: Me
                    } : {}),
                    ...(qe ? {
                      [Ib]: !0
                    } : {}),
                    ...(Oe ? {
                      [c.aw]: !0
                    } : {}),
                    ...(De ? {
                      [c.Mv]: !0
                    } : {})
                  }
                }
              })
            },
            Ue = (0, g.uT)(Ne, this.privacyMode);
          Uk.set(Ne, Ue), t.simulatedMsgReason !== ts.c_h.BACKGROUND_TASK_COMPLETION && this.rootPromptBuilder.appendMessages(Ue);
          const Fe = (0, Ze.S$T)(t, this.privacyMode),
            $e = performance.now(),
            Le = this.serdes.userMessage.serialize(Fe),
            je = await (0, a.Bk)(Le);
          (0, a.Yy)(this.blobStore)?.({
            blobId: je,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.UserMessage"
            }
          }), await this.blobStore.setBlob(h, je, Le), fk.histogram(h, performance.now() - $e);
          const Ge = !0 === o?.recordRoutedModelDisplayName ? n.routedModelDisplayName?.trim() : void 0,
            ze = new ts.rq$({
              userMessage: new Uint8Array(je),
              steps: [],
              requestId: Me,
              encryptedModel: n.encryptedMcidAndParams,
              ...(void 0 !== ye ? {
                dynamicToolCount: ye,
                dynamicToolNames: [...we]
              } : {}),
              ...(void 0 !== Ge && "" !== Ge ? {
                routedModelDisplayName: Ge
              } : {}),
              ...(t.messageId.trim().length > 0 ? {
                userMessageId: t.messageId.trim()
              } : {})
            }),
            He = new Wk(this.blobStore, this.serdes, this.privacyMode, ze, this.rootPromptBuilder),
            We = new a.aq({
              deserialize: e => {
                const t = TS.deserialize(e);
                if ("agentConversationTurn" !== t.turn.case) throw new Error("Expected agent turn");
                return new Wk(this.blobStore, this.serdes, this.privacyMode, t.turn.value, this.rootPromptBuilder);
              },
              serialize: e => e.serialize()
            }, this.blobStore, He);
          return this.turns.push(We), this.createdTurnSimulatedFields.set(We, lk(t)), this.olderAgentTurnCount += function (e, t, r = 64) {
            const n = t?.trim() ?? "";
            if (0 === n.length) return 0;
            e.push(n);
            const s = e.length - r;
            return s > 0 ? (e.splice(0, s), s) : 0;
          }(this.recentUserMessageIds, t.messageId, n.recentUserMessageIdIndexLimit ?? 64), {
            turn: He,
            systemReminder: _e
          };
        } catch (e) {
          l.error = e, l.hasError = !0;
        } finally {
          tk(l);
        }
        var u, p, m;
      };
      class Yk {
        constructor() {
          this.lockedFiles = new Set(), this.exclusiveLockActive = !1, this.waitQueue = [], this.nextAcquisitionOrder = BigInt(0);
        }
        get activeFileOperationCount() {
          return this.lockedFiles.size;
        }
        async waitForLock(e, t, r) {
          if (e.signal.aborted) throw new Dr();
          if (this.exclusiveLockActive || this.lockedFiles.has(t) || this.hasExclusiveWaiterAhead()) {
            let r = !1;
            if (await new Promise(n => {
              const s = () => {
                  r = !0, e.signal.removeEventListener("abort", o), n();
                },
                o = () => {
                  const e = this.waitQueue.findIndex(e => "file" === e.type && e.path === t && e.resolve === s);
                  e >= 0 && this.waitQueue.splice(e, 1), n();
                };
              e.signal.addEventListener("abort", o, {
                once: !0
              }), this.waitQueue.push({
                type: "file",
                path: t,
                resolve: s
              });
            }), e.signal.aborted) throw r && this.releaseFileLock(t), new Dr();
          } else this.lockedFiles.add(t);
          let n = !1;
          return {
            acquisitionOrder: !0 === r?.trackAcquisitionOrder ? ++this.nextAcquisitionOrder : void 0,
            [Symbol.dispose]: () => {
              n || (n = !0, this.releaseFileLock(t));
            }
          };
        }
        async waitForExclusiveLock(e) {
          if (e.signal.aborted) throw new Dr();
          if (this.exclusiveLockActive || this.activeFileOperationCount > 0) {
            let t = !1;
            if (await new Promise(r => {
              const n = () => {
                  t = !0, e.signal.removeEventListener("abort", s), r();
                },
                s = () => {
                  const e = this.waitQueue.findIndex(e => "exclusive" === e.type && e.resolve === n);
                  e >= 0 && this.waitQueue.splice(e, 1), r();
                };
              e.signal.addEventListener("abort", s, {
                once: !0
              }), this.waitQueue.push({
                type: "exclusive",
                resolve: n
              });
            }), e.signal.aborted) throw t && this.releaseExclusiveLock(), new Dr();
          } else this.exclusiveLockActive = !0;
          let t = !1;
          return {
            [Symbol.dispose]: () => {
              t || (t = !0, this.releaseExclusiveLock());
            }
          };
        }
        hasExclusiveWaiterAhead() {
          return this.waitQueue.some(e => "exclusive" === e.type);
        }
        releaseFileLock(e) {
          this.lockedFiles.delete(e), this.processQueue();
        }
        releaseExclusiveLock() {
          this.exclusiveLockActive = !1, this.processQueue();
        }
        processQueue() {
          if (this.exclusiveLockActive) return;
          let e = 0;
          for (; e < this.waitQueue.length;) {
            const t = this.waitQueue[e];
            if ("exclusive" === t.type) return void (0 === e && 0 === this.activeFileOperationCount && (this.exclusiveLockActive = !0, this.waitQueue.shift(), t.resolve()));
            this.lockedFiles.has(t.path) ? e++ : (this.lockedFiles.add(t.path), this.waitQueue.splice(e, 1), t.resolve());
          }
        }
      }
      const Zk = (0, u.h)("tools/shell/background-shell-lifecycle"),
        Qk = new Map();
      function Xk(e, t) {
        const r = (0, O.Hv)(e) ?? (0, O.gI)(e);
        if (void 0 !== r) return `${r}:${t}`;
      }
      function eI() {
        for (; Qk.size > 4096;) {
          const e = Qk.keys().next().value;
          if (void 0 === e) return;
          Qk.delete(e);
        }
      }
      function tI(e, t) {
        const r = Xk(e, String(t.shellId));
        void 0 !== r && (Qk.set(r, {
          ...t,
          exitReported: !1
        }), eI()), Zk.info(e, "agent.background_shell_started", {
          event: "agent.background_shell_started",
          shell_id: t.shellId,
          pid: t.pid,
          conversation_id: t.conversationId,
          tool_call_id: t.toolCallId,
          has_output_notification: t.hasOutputNotification,
          source: t.source
        });
      }