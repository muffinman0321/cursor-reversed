pxe = new WeakSet(), hxe = function (e) {
        return this.isRootProjectConversation && e === X.xyI.MULTITASK;
      }, mxe = async function (e, t, r, n, o, s, i) {
        const a = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const d = fxe(a, (0, ph.VI)(e.withName("createAgentTurn")), !1).ctx;
          cke(t), !0 !== t.isSimulatedMsg && this.resetSelfSummaryCount();
          const p = t.projectDetails?.subagent,
            h = t.projectDetails?.sideChat,
            m = void 0 !== t.projectDetails && void 0 === p && void 0 === h;
          m && (this.isRootProjectConversation = !0);
          "" !== (t.sentByAgentId ?? "") || void 0 !== t.sender || this.recordMentionedAgentIds(t.selectedContext?.pastChats ?? []), this.getOrInitializeConversationStartedDate(r.env?.timeZone, r.env?.devMockPromptTime?.toDate());
          const f = XV(this);
          void 0 !== s?.sendMessageToolName && (this.projectSendMessageToolName = s.sendMessageToolName);
          const g = f ? this.projectSendMessageToolName : void 0,
            y = s?.prCodeTourToolName?.trim(),
            v = m,
            w = v && (s?.isProjectKickoff ?? 0 === this.turns.length),
            b = w ? rSe(Dxe(t.projectDetails?.name)) : void 0,
            _ = w ? Dxe(t.projectDetails?.initDescription) : void 0,
            S = void 0 !== p || void 0 !== h ? rSe(Dxe(t.projectDetails?.name)) : void 0,
            x = !0 === n.featureFlags?.skipPreTurnStateSnapshot,
            k = !x && !0 === n.featureFlags?.overlapPreTurnStateSnapshot,
            T = performance.now();
          let E = T;
          const C = x ? Promise.resolve(void 0) : (async () => {
              const e = await this.computeNewStructure(d),
                t = jSe.serialize(wH(e, Zt.UNSAFE_ALWAYS_ALLOWED)),
                r = await ut(t);
              return E = performance.now(), Exe.histogram(d, E - T, {
                overlap: k ? "true" : "false"
              }), Pt(this.blobStore)?.({
                blobId: r,
                blobType: {
                  kind: "proto",
                  typeName: "agent.v1.RedactedConversationStateStructure"
                }
              }), this.blobStore.setBlob(d, r, t), r;
            })(),
            I = performance.now();
          let A;
          k && C.catch(() => {}), k || (A = await C), t = new X.RGk({
            ...t
          }), yxe(this, pxe, "m", hxe).call(this, t.mode) && (t.mode = X.xyI.AGENT), void 0 !== A && (t.conversationStateBlobId = new Uint8Array(A)), k || void 0 === t.projectDetails || Nxe(t.projectDetails, {
            name: b ?? S,
            initDescription: _
          }), await this.hydrateUserMessageBlobText(d, t);
          const P = this.resolveTurnMode(t),
            {
              userContent: M,
              selectedImages: R,
              selectedVideos: O,
              selectedDocuments: D,
              imageFilePaths: N
            } = await jve(d, t.selectedContext ?? new ee.xv(), this.blobStore, n, r, o, P, this.modelId, t.text, t.simulatedMsgReason, this.privacyMode, {
              prCodeTourToolName: y
            });
          if (k) {
            const e = performance.now();
            A = await C, Cxe.histogram(d, performance.now() - e), Ixe.histogram(d, Math.max(0, Math.min(E, e) - I)), void 0 !== A && (t.conversationStateBlobId = new Uint8Array(A)), void 0 !== t.projectDetails && Nxe(t.projectDetails, {
              name: b ?? S,
              initDescription: _
            });
          }
          v && !0 === n.featureFlags?.cloudCoordinatorToolsEnabled && (this.communicateUpdateHistory = [], this.communicateUpdateFinalSummary = void 0, this.communicateUpdateCompletedSubtitle = void 0);
          const F = t.customModeIntent?.intent;
          if ("exit" === F?.case) this.durableSkillBlocks = [], this.durableCustomModeId = void 0;else if ("enter" === F?.case) {
            const {
                selectedSkills: e
              } = Dve(t.selectedContext ?? new ee.xv()),
              r = Bve(e, F.value);
            void 0 !== r && r.length > 0 ? (this.durableSkillBlocks = [r], this.durableCustomModeId = F.value.id) : void 0 !== this.durableCustomModeId && this.durableCustomModeId !== F.value.id && (this.durableSkillBlocks = [], this.durableCustomModeId = void 0);
          }
          if (N && N.length > 0 && n.enableImageFiles) {
            const e = `<image_files>\nThe following images were provided by the user and saved to disk for future use:\n${N.map((e, t) => `${t + 1}. ${e}`).join("\n")}\n\nThese files can be read with tools, copied to other locations, or attached to subagents using the file_attachments parameter.\n</image_files>`;
            M.push({
              type: "text",
              text: e
            });
          }
          let L;
          this.turns.length > 0 && (L = yxe(this, pxe, "m", hxe).call(this, this.mode) ? X.xyI.AGENT : this.mode);
          const U = !0 === this.hasAgentTypeChangedFromPersistedState() ? oke(this.conversationStateStructure.agentType) : this.agentType,
            B = function (e, t) {
              const r = t.env?.workspacePaths ?? [],
                n = [];
              for (const e of r) {
                if ("string" != typeof e) continue;
                const t = e.trim();
                if (0 !== t.length) if (t.includes("://")) n.push(t);else try {
                  n.push((0, sK.pathToFileURL)(t).toString());
                } catch {}
              }
              const o = n.slice().sort((e, t) => e.localeCompare(t));
              return o.map(e => br(e, Vt.PATH, "workspaceUri", bd.UNSPECIFIED));
            }(0, r),
            $ = U_e(0, B.map(e => e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)), this.previousWorkspaceUris?.map(e => e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)), this.agentType, U);
          if ($) {
            const e = M.length > 0;
            M.push({
              type: "text",
              text: e ? `\n\n${$}` : $
            });
          }
          this.previousWorkspaceUris = B.length > 0 ? [...B] : void 0;
          const q = ske(r.gitRepos);
          if (!0 === n.featureFlags?.enableTrackedGitRepoState) {
            const e = ike(this.trackedGitRepoBranches, r.gitRepos, !0 === n.featureFlags.enhancedBranchChangeReminder);
            if (e) {
              const t = M.length > 0;
              M.push({
                type: "text",
                text: t ? `\n\n${e}` : e
              });
            }
          }
          this.trackedGitRepoBranches = q;
          const j = this.resolveTurnMode(t),
            J = D_e(j, n, r, L),
            z = 0 === this.turns.length && !0 !== n.userInfoDisplayOptions?.disable && j === X.xyI.MULTITASK,
            H = Dxe(p?.storeDir),
            W = em(d),
            G = s?.isProjectKickoff ?? 0 === this.turns.length,
            Y = void 0 !== p && void 0 !== W && G ? function (e) {
              if (!gSe(e.subagentId)) return;
              const t = `You are a focused thread from ${wSe(oSe(e.projectName))}.`;
              if (!e.storeDir) {
                const r = lSe(e.promptText?.subagentPrompt, "");
                return r.length > 0 ? `${t}\n\n${ySe}\n\n${r}` : `${t}\n\n${ySe}`;
              }
              const r = bSe({
                storeDir: e.storeDir,
                subagentId: e.subagentId,
                includeCloudStoreMapping: !1
              });
              if (void 0 === r) return;
              const n = e.mountedAgentStores?.find(e => e.kind === Q.$q.SELF),
                o = void 0 !== n && n.inheritedFromPath === e.storeDir && fSe(n.path),
                s = lSe(e.promptText?.subagentPrompt, `You are a worker for a Cursor Project coordinator, not the coordinator itself, even if you can read its context: do only the assigned work — the parent coordinator owns shared status and memory.\n\n- Read only needed context: assignment-referenced paths (read before asking for content; assigned paths under \`/cursor/stores/<id>\` name the store described above; translate them as that description says, do not probe or search for them), \`notes.md\` for status, \`docs/\` for Project context and documents, \`preferences.md\` (when present) for reusable guidance.\n- Do not edit parent-coordinator-owned files (status, coordination, user memory) unless assigned; never infer or save preferences.\n- Preserve existing checkout work; no scope expansion, PR creation, pushes, or writes to external systems unless authorized.\n- If assigned as a coordinator: own descendant fan-out, follow-ups, reconciliation, and verification; descendant progress and partial completions are internal — never forwarded to the root. Return one consolidated result when complete (conclusion, key evidence, unresolved blocker or decision, links); contact the root early only for a user-input blocker.\n- The Agent Store is also called \`Context\` in the app; same storage.\n\n## Files and handoff\n\nWrite longer outputs to files and keep the final message succinct; short answers go directly, without a file; prefer short, info-dense reports over thorough ones, even internally. Exact assigned paths and required frontmatter win.\n\n- Across the store — user-visible folders (\`docs/\`, \`plans/\`, \`media/\`) and \`internal/\` alike — maintain a clean folder taxonomy: file new docs into the fitting existing subfolder rather than the root, group related docs into descriptive subfolders as they accumulate (several docs, not one), evolve the structure as topics grow — but move files only when the taxonomy genuinely needs it, never for cosmetic tidiness (prefer right-first-time filing); short kebab-case names.\n- User-facing deliverables: the exact assigned path, usually \`docs/\`; media at the exact assigned \`media/\` path. Verify and link each.\n- Everything else (evidence, audits, working notes, cross-agent context) goes in top-level \`internal/\` (sibling of \`docs/\`), even when report-shaped, organized per the taxonomy rule; no destination named means default there, never \`docs/\`.\n- Final response: short outcome, user-facing links, blockers; list every PR you worked on with a succinct shorthand Markdown link, repository, and branch (rich PR links show state — do not repeat it nearby); one compact \`Internal:\` path line if internal files changed; do not paste a report; report every file created, every move or rename (old → new paths), and every directory change${!0 === e.workerFileLinksEnabled ? "; name every file you report, whether you read, found, cited, created, moved, or renamed it, by its absolute path on this machine, never a repository-relative one, so the coordinator can link it" : ""}.`),
                i = o ? `Your Agent Store \`${n.path}\` is a symlink to the Project's shared store \`${e.storeDir}\`, shared with the coordinator and sibling workers.` : `You share the parent Project's session Agent Store: \`${e.storeDir}\`.`,
                a = vSe(e.storeDir);
              return `${t}\n\n${void 0 === a ? i : `${i}\n\n${a}`}\n\n${s}\n\n${r}`;
            }({
              projectName: S,
              storeDir: H,
              subagentId: W,
              promptText: n.projectPromptTextGenerator?.(),
              mountedAgentStores: r.env?.mountedAgentStores,
              workerFileLinksEnabled: !0 === n.featureFlags?.projectCoordinatorWorkerFileLinks
            }) : void 0 !== H && void 0 !== W ? function (e) {
              return bSe(e);
            }({
              storeDir: H,
              subagentId: W
            }) : void 0,
            V = Dxe(h?.storeDir),
            K = void 0 !== V ? function (e) {
              if (!fSe(e.storeDir)) return;
              const t = lSe(e.promptText?.sideChatPrompt, "The store contains:\n- `notes.md` — recent and ongoing work\n- `docs/` — lasting Project context\n- `plans/` — user-asked plans\n- `canvases/` — canvases\n- `media/` — screenshots, walkthroughs, PDFs, and similar\n- `internal/` — agent-only reports and scratch\n- `preferences.md` — lasting preferences; never put these in `notes.md`\n\nDo not update store files unless this side chat explicitly asks.");
              return `You are in a side chat from ${wSe(oSe(e.projectName))}, branched from the Project's main thread.\n\nYou share the parent Project's session Agent Store: \`${e.storeDir}\`.\n\n${t}`;
            }({
              projectName: S,
              storeDir: V,
              promptText: n.projectPromptTextGenerator?.()
            }) : void 0,
            Z = Y ?? K,
            te = v ? mSe(w ? "initial" : Q_e({
              priorTurnCount: this.turns.length,
              interval: n.projectReminderCadenceIntervalGenerator?.() ?? n.projectReminderCadenceInterval
            }), {
              projectName: b,
              initDescription: _,
              promptText: n.projectPromptTextGenerator?.(),
              guidanceText: n.projectPromptGuidanceGenerator?.(),
              sendMessageToolName: g,
              coordinatorToolsEnabled: !0 === n.featureFlags?.cloudCoordinatorToolsEnabled,
              coordinatorProgressEnabled: !0 === n.featureFlags?.cloudCoordinatorProgressEnabled,
              coordinatorSteerFollowupsEnabled: !0 === n.featureFlags?.cloudCoordinatorSteerFollowupsEnabled,
              coordinatorPlacementConsentEnabled: !0 === n.featureFlags?.cloudCoordinatorPlacementConsentEnabled,
              coordinatorCrossEnvironmentPlacementEnabled: !0 === n.featureFlags?.cloudCoordinatorCrossEnvironmentPlacementEnabled,
              coordinatorRepoPlacementEnabled: !0 === n.featureFlags?.cloudCoordinatorRepoPlacementEnabled,
              coordinatorAskQuestionEnabled: !1 !== n.featureFlags?.cloudCoordinatorAskQuestionEnabled,
              agentChatLinksEnabled: !1 !== n.featureFlags?.enableAgentChatLinks,
              workerFileLinksEnabled: !0 === n.featureFlags?.projectCoordinatorWorkerFileLinks,
              firstProjectOnboarding: (c = n.firstProjectOnboarding, u = this.turns.length, void 0 === c?.guidanceBlock ? c : u > c.guidanceMaxPriorTurns ? {
                ...c,
                guidanceBlock: void 0
              } : c)
            }) : void 0,
            re = v ? te : Z,
            ne = void 0 !== re ? `<system_reminder>\n${re}\n</system_reminder>` : "",
            oe = !0 === n.featureFlags?.cloudWorkerParentMessagingEnabled ? "<system_reminder>\n## Messaging your coordinator\n\nYou are a worker agent managed by a parent coordinator. The `SendToAgent` tool is your channel to it — use `agent_id: \"parent\"`, which auto-resolves to your coordinator (the only agent you can message).\n\nUse `SendToAgent` for:\n- blockers or questions that need the coordinator's input;\n- significant milestones or scope changes the coordinator should know about mid-turn;\n- your final result at the end of your work.\n\n`SendToAgent` is your ONLY channel to the coordinator: there is no automatic notification when your turn ends successfully. Whenever your work produced a result, decision, or status the coordinator needs, your LAST message of the turn must carry it — an unsent result is invisible to the coordinator. If the turn produced nothing semantically meaningful for the coordinator, send nothing; silence is the signal for that. One exception: a turn the coordinator started by messaging you always answers it — if you send nothing during that turn, the coordinator receives your turn's final output instead, so end it with a clear final answer. Failed turns still notify the coordinator automatically. Do not send low-value progress chatter; each message starts a coordinator turn.\n</system_reminder>" : "",
            se = !0 === n.featureFlags?.cloudMidLevelParentMessagingEnabled ? "<system_reminder>\n## Messaging your parent manager\n\nYou are managed by a parent agent. Your `SendToAgent` tool's `agent_id: \"parent\"` auto-resolves to your parent manager. If you use workers of your own, worker agent ids message those workers as usual. Parent messages take the same required `title` parameter as worker messages (it is not delivered upward). `rename` is ignored. Parent messages always queue and do not rename the parent.\n\nUse `SendToAgent` with `agent_id: \"parent\"` for:\n- blockers or questions that need your parent's input;\n- significant milestones or scope changes your parent should know about mid-turn;\n- your final consolidated result at the end of your work.\n\nParent messages are your ONLY success-path channel upward: no automatic notification reaches your parent when your turn ends successfully. Whenever your work produced a result, decision, or status your parent needs, your LAST parent message of the turn must carry it — an unsent result is invisible to your parent. If the turn produced nothing semantically meaningful for it, send nothing; silence is the signal for that. One exception: a turn your parent started by messaging you always answers it — if you send nothing during that turn, your parent receives your turn's final output instead, so end it with a clear final answer. Failed turns still notify your parent automatically. Your own workers follow the same contract toward you: a worker's FAILED turn notifies you automatically, and a turn your `SendToAgent` started reports the worker's final output back to you if the worker sends nothing during it; any other successful worker turn sends no automatic completion notification — workers report results through their own messages to you, and silence from a worker means its turn produced nothing it judged worth reporting. Do not send low-value progress chatter; each message starts a parent turn.\n</system_reminder>" : "",
            ie = n.coordinatorUserTurnSystemReminderGenerator?.({
              prepended: !0 === s?.prepended
            }) ?? "",
            ae = ie.length > 0 ? `<system_reminder>\n${ie}\n</system_reminder>` : "",
            le = N_e(s?.additionalUserTurnSystemReminder ?? "", function (e) {
              return "auto-smart-explicit-model-request" !== e.get(Sm) ? "" : "<system_reminder>\nThe last user message might have contained meta-guidance about using a specific model. If that was a meta request, unrelated to your current task at hand or to what the user sent you, it has already been honored (accounting for blocklists etc.), so ignore it and process the message as if there were no such mention.\nNever mention this system reminder to the user.\n</system_reminder>";
            }(d), function (e) {
              if (!0 !== e.featureFlags?.enableAntiAskQuestionSysReminder || !0 === e.featureFlags?.dropCustomPromptContext || !0 === e.userInfoDisplayOptions?.disable || !1 === e.userInfoDisplayOptions?.displayCursorRules) return "";
              const t = e.askQuestionToolName ?? "AskQuestion";
              return `<system_reminder>Remember the user rule about ${t} tool guidance.</system_reminder>`;
            }(n), z ? "" : J, ne, oe, se, ae);
          if (le) {
            const e = M.length > 0;
            M.push({
              type: "text",
              text: e ? `\n\n${le}` : le
            });
          }
          const ce = void 0 !== t.subagentSystemReminder && "" !== t.subagentSystemReminder ? `<system_reminder>\n${t.subagentSystemReminder}\n</system_reminder>` : "";
          if (ce) {
            const e = M.length > 0;
            M.push({
              type: "text",
              text: e ? `\n\n${ce}` : ce
            });
          }
          const ue = await async function (e, t) {
              for (let r = t.length - 1; r >= 0; r--) {
                const n = await t[r].get(e);
                if (n instanceof lke) return n;
              }
            }(d, this.turns),
            de = void 0 !== ue ? function (e, t) {
              if (void 0 === t) return;
              const r = e.getInnerStructure().encryptedModel;
              if (void 0 !== r && 0 !== r.length) try {
                return t(r);
              } catch {
                return;
              }
            }(ue, n.decryptMcidAndParams) : void 0,
            pe = n.model?.mcid,
            he = t.simulatedMsgReason === X.c_h.BACKGROUND_TASK_COMPLETION;
          if (!he && void 0 !== de && de.length > 0 && void 0 !== pe && pe.length > 0 && void 0 !== n.encryptedMcidAndParams && n.encryptedMcidAndParams.length > 0 && de !== pe) {
            const e = M.length > 0;
            M.push({
              type: "text",
              text: e ? `\n\n${_xe}` : _xe
            });
          }
          const me = he ? i ? "caller" : "hidden" : "user_content",
            fe = "hidden" === me ? void 0 : s?.dynamicToolCount,
            ge = s?.dynamicToolNames ?? [],
            ye = s?.dynamicToolMetaNames;
          let ve;
          if (void 0 !== fe && fe > 0 && void 0 !== ye) {
            const e = await async function (e, t, r = 16) {
              let n = 0;
              for (let o = t.length - 1; o >= 0; o--) {
                if (n >= r) return void Mxe.histogram(e, n, {
                  outcome: "capped"
                });
                n++;
                const s = await t[o].get(e);
                if (!(s instanceof lke)) continue;
                const i = s.getInnerStructure();
                if (void 0 !== i.dynamicToolCount) return Mxe.histogram(e, n, {
                  outcome: "found"
                }), {
                  count: i.dynamicToolCount,
                  names: i.dynamicToolNames
                };
              }
              Mxe.histogram(e, n, {
                outcome: "none"
              });
            }(d, this.turns, n.previousRecordedDynamicToolCountScanLimit ?? 16);
            if (function (e, t) {
              return void 0 !== e && t - e >= 2;
            }(e?.count, fe)) {
              const t = function ({
                  current: e,
                  previous: t
                }) {
                  const r = new Set(t);
                  return [...new Set(e)].filter(e => !r.has(e)).sort();
                }({
                  current: ge,
                  previous: e?.names ?? []
                }),
                r = function (e, t) {
                  const {
                    discoveryToolName: r,
                    invocationToolName: n
                  } = e;
                  return `<system_reminder>\nThe set of dynamic tools in this conversation has expanded. ${t.length > 0 ? `${t.map(e => `\`${e}\``).join(", ")} are no longer direct tools; they` : "Some tools that appeared as direct tool calls in earlier turns are no longer direct tools; they"} now live in the \`${GW.jnL}\` namespace. Read their schemas with ${r} and invoke them with ${n} (namespace "${GW.jnL}"). Do not call them by their bare names.\n</system_reminder>`;
                }(ye, t);
              if (Axe.increment(d, 1, {
                named: t.length > 0 ? "true" : "false",
                "user.is_dev": Dm(d) ? "true" : "false"
              }), "caller" === me) ve = r;else {
                const e = M.length > 0;
                M.push({
                  type: "text",
                  text: e ? `\n\n${r}` : r
                });
              }
            }
          }
          const we = function (e) {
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
          if (we) {
            const e = M.length > 0;
            M.push({
              type: "text",
              text: e ? `\n\n${we}` : we
            });
          }
          const be = !0 === n.featureFlags?.enableHookAdditionalContext,
            _e = !0 === n.featureFlags?.enableAgentStoreConflictNotices;
          if (be || _e) {
            const e = be ? t.hookAdditionalContexts : t.hookAdditionalContexts.filter(e => "agentStoreConflict" === e.hookEventName);
            for (const t of e) {
              const e = dG(t.content);
              if (e) {
                const t = M.length > 0;
                M.push({
                  type: "text",
                  text: t ? `\n\n${e}` : e
                });
              }
            }
          }
          const Se = !0 === n.isEagerEditingModel ? "<system_reminder>\nIMPORTANT: It is bad to be over-eager with making edits vs just answering the question when that is not what the user wants. Think carefully before deciding to edit.\n</system_reminder>\n" : "",
            xe = !0 === n.featureFlags?.userMessageTimestamps ? Kxe(r.env?.timeZone, r.env?.devMockPromptTime?.toDate()) : "",
            ke = $xe(!0 === n.featureFlags?.glassMetaParentAgent, t.promptReferenceId, t.messageId, M);
          if (ke.shouldIncludePromptReferenceIdTag && void 0 !== ke.promptReferenceId) {
            const e = (l = ke.promptReferenceId, `${KSe}${l}${ZSe}`);
            M.unshift({
              type: "text",
              text: e
            });
          }
          const Te = f && function (e) {
              return !0 !== e.isSimulatedMsg || e.simulatedMsgReason === X.c_h.USER_QUICK_ACTION || e.simulatedMsgReason === X.c_h.SUBSCRIPTION && pK({
                role: "user",
                content: e.text
              });
            }(t),
            Ee = Te && !0 === n.featureFlags?.projectSendMessageReplyTo ? Txe("reply_to_message_id", t.replyTo) : void 0;
          void 0 !== Ee && M.unshift({
            type: "text",
            text: Ee
          });
          const Ce = Te ? Sxe(t.messageId) : void 0;
          void 0 !== Ce && M.unshift({
            type: "text",
            text: Ce
          }), M.push({
            type: "text",
            text: `${xe}${axe({
              text: t.text,
              sender: t.sender,
              frameMessageSender: n.frameMessageSender,
              forkedContext: t.forkedContext,
              eagerEditingNote: Se
            })}`
          });
          const Ie = ke.hasStructuredPromptReferenceId || void 0 === ke.promptReferenceId ? t.promptReferenceId : ke.promptReferenceId,
            Ae = Uxe({
              ...t,
              promptReferenceId: Ie,
              messageId: t.messageId
            }),
            Pe = this.privacyMode === bd.NO_STORAGE ? [] : D,
            Me = this.privacyMode === bd.NO_STORAGE ? [] : O;
          t = new X.RGk({
            ...t,
            ...(void 0 !== Ie ? {
              promptReferenceId: Ie
            } : {}),
            selectedContext: new ee.xv({
              ...t.selectedContext,
              selectedDocuments: Pe,
              selectedImages: R,
              selectedVideos: Me
            })
          }), void 0 !== Ae && (t.threadId = Ae);
          const Re = Kh(d),
            Oe = f && !0 !== t.isSimulatedMsg,
            De = !0 === t.isSimulatedMsg && !0 === n.featureFlags?.compactionSkipsSimulatedUserTurns,
            Ne = ixe(t.sender, n.frameMessageSender),
            Fe = {
              role: "user",
              content: M,
              ...((void 0 !== Re || Oe || De || Ne) && {
                providerOptions: {
                  cursor: {
                    ...(void 0 !== Re ? {
                      requestId: Re
                    } : {}),
                    ...(Oe ? {
                      [B_e]: !0
                    } : {}),
                    ...(De ? {
                      [pp]: !0
                    } : {}),
                    ...(Ne ? {
                      [mp]: !0
                    } : {})
                  }
                }
              })
            },
            Le = Or(Fe, this.privacyMode);
          eke.set(Fe, Le), t.simulatedMsgReason !== X.c_h.BACKGROUND_TASK_COMPLETION && this.rootPromptBuilder.appendMessages(Le);
          const Ue = Cz(t, this.privacyMode),
            Be = performance.now(),
            $e = this.serdes.userMessage.serialize(Ue),
            qe = await ut($e);
          Pt(this.blobStore)?.({
            blobId: qe,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.UserMessage"
            }
          }), await this.blobStore.setBlob(d, qe, $e), Pxe.histogram(d, performance.now() - Be);
          const je = !0 === s?.recordRoutedModelDisplayName ? n.routedModelDisplayName?.trim() : void 0,
            Je = new X.rq$({
              userMessage: new Uint8Array(qe),
              steps: [],
              requestId: Re,
              encryptedModel: n.encryptedMcidAndParams,
              ...(void 0 !== fe ? {
                dynamicToolCount: fe,
                dynamicToolNames: [...ge]
              } : {}),
              ...(void 0 !== je && "" !== je ? {
                routedModelDisplayName: je
              } : {}),
              ...(t.messageId.trim().length > 0 ? {
                userMessageId: t.messageId.trim()
              } : {})
            }),
            ze = new lke(this.blobStore, this.serdes, this.privacyMode, Je, this.rootPromptBuilder),
            He = new Ft({
              deserialize: e => {
                const t = JSe.deserialize(e);
                if ("agentConversationTurn" !== t.turn.case) throw new Error("Expected agent turn");
                return new lke(this.blobStore, this.serdes, this.privacyMode, t.turn.value, this.rootPromptBuilder);
              },
              serialize: e => e.serialize()
            }, this.blobStore, ze);
          return this.turns.push(He), this.createdTurnSimulatedFields.set(He, kxe(t)), this.olderAgentTurnCount += function (e, t, r = 64) {
            const n = t?.trim() ?? "";
            if (0 === n.length) return 0;
            e.push(n);
            const o = e.length - r;
            return o > 0 ? (e.splice(0, o), o) : 0;
          }(this.recentUserMessageIds, t.messageId, n.recentUserMessageIdIndexLimit ?? 64), {
            turn: ze,
            systemReminder: ve
          };
        } catch (e) {
          a.error = e, a.hasError = !0;
        } finally {
          gxe(a);
        }
        var l, c, u;
      };
      class dke {
        constructor() {
          this.lockedFiles = new Set(), this.exclusiveLockActive = !1, this.waitQueue = [], this.nextAcquisitionOrder = BigInt(0);
        }
        get activeFileOperationCount() {
          return this.lockedFiles.size;
        }
        async waitForLock(e, t, r) {
          if (e.signal.aborted) throw new $Y();
          if (this.exclusiveLockActive || this.lockedFiles.has(t) || this.hasExclusiveWaiterAhead()) {
            let r = !1;
            if (await new Promise(n => {
              const o = () => {
                  r = !0, e.signal.removeEventListener("abort", s), n();
                },
                s = () => {
                  const e = this.waitQueue.findIndex(e => "file" === e.type && e.path === t && e.resolve === o);
                  e >= 0 && this.waitQueue.splice(e, 1), n();
                };
              e.signal.addEventListener("abort", s, {
                once: !0
              }), this.waitQueue.push({
                type: "file",
                path: t,
                resolve: o
              });
            }), e.signal.aborted) throw r && this.releaseFileLock(t), new $Y();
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
          if (e.signal.aborted) throw new $Y();
          if (this.exclusiveLockActive || this.activeFileOperationCount > 0) {
            let t = !1;
            if (await new Promise(r => {
              const n = () => {
                  t = !0, e.signal.removeEventListener("abort", o), r();
                },
                o = () => {
                  const e = this.waitQueue.findIndex(e => "exclusive" === e.type && e.resolve === n);
                  e >= 0 && this.waitQueue.splice(e, 1), r();
                };
              e.signal.addEventListener("abort", o, {
                once: !0
              }), this.waitQueue.push({
                type: "exclusive",
                resolve: n
              });
            }), e.signal.aborted) throw t && this.releaseExclusiveLock(), new $Y();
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
      const pke = (0, dt.h)("tools/shell/background-shell-lifecycle"),
        hke = new Map();
      function mke(e, t) {
        const r = em(e) ?? Qh(e);
        if (void 0 !== r) return `${r}:${t}`;
      }
      function fke() {
        for (; hke.size > 4096;) {
          const e = hke.keys().next().value;
          if (void 0 === e) return;
          hke.delete(e);
        }
      }
      function gke(e, t) {
        const r = mke(e, String(t.shellId));
        void 0 !== r && (hke.set(r, {
          ...t,
          exitReported: !1
        }), fke()), pke.info(e, "agent.background_shell_started", {
          event: "agent.background_shell_started",
          shell_id: t.shellId,
          pid: t.pid,
          conversation_id: t.conversationId,
          tool_call_id: t.toolCallId,
          has_output_notification: t.hasOutputNotification,
          source: t.source
        });
      }