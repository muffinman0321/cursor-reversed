Qte = new WeakSet(), Xte = function (e) {
        return this.isRootProjectConversation && e === L.xyI.MULTITASK;
      }, Zte = async function (e, t, r, n, s, o, i) {
        const a = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const d = ere(a, (0, Ju.VI)(e.withName("createAgentTurn")), !1).ctx;
          Kre(t), !0 !== t.isSimulatedMsg && this.resetSelfSummaryCount();
          const p = t.projectDetails?.subagent,
            m = t.projectDetails?.sideChat,
            h = void 0 !== t.projectDetails && void 0 === p && void 0 === m;
          h && (this.isRootProjectConversation = !0);
          "" !== (t.sentByAgentId ?? "") || void 0 !== t.sender || this.recordMentionedAgentIds(t.selectedContext?.pastChats ?? []), this.getOrInitializeConversationStartedDate(r.env?.timeZone, r.env?.devMockPromptTime?.toDate());
          const f = hH(this);
          void 0 !== o?.sendMessageToolName && (this.projectSendMessageToolName = o.sendMessageToolName);
          const g = f ? this.projectSendMessageToolName : void 0,
            y = o?.prCodeTourToolName?.trim(),
            w = h,
            v = w && (o?.isProjectKickoff ?? 0 === this.turns.length),
            _ = v ? Lee(vre(t.projectDetails?.name)) : void 0,
            b = v ? vre(t.projectDetails?.initDescription) : void 0,
            S = void 0 !== p || void 0 !== m ? Lee(vre(t.projectDetails?.name)) : void 0,
            k = !0 === n.featureFlags?.skipPreTurnStateSnapshot,
            x = !k && !0 === n.featureFlags?.overlapPreTurnStateSnapshot,
            E = performance.now();
          let I = E;
          const T = k ? Promise.resolve(void 0) : (async () => {
              const e = await this.computeNewStructure(d),
                t = Tte.serialize(Q$(e, Xe.UNSAFE_ALWAYS_ALLOWED)),
                r = await de(t);
              return I = performance.now(), dre.histogram(d, I - E, {
                overlap: x ? "true" : "false"
              }), Re(this.blobStore)?.({
                blobId: r,
                blobType: {
                  kind: "proto",
                  typeName: "agent.v1.RedactedConversationStateStructure"
                }
              }), this.blobStore.setBlob(d, r, t), r;
            })(),
            C = performance.now();
          let P;
          x && T.catch(() => {}), x || (P = await T), t = new L.RGk({
            ...t
          }), rre(this, Qte, "m", Xte).call(this, t.mode) && (t.mode = L.xyI.AGENT), void 0 !== P && (t.conversationStateBlobId = new Uint8Array(P)), x || void 0 === t.projectDetails || _re(t.projectDetails, {
            name: _ ?? S,
            initDescription: b
          }), await this.hydrateUserMessageBlobText(d, t);
          const A = this.resolveTurnMode(t),
            {
              userContent: R,
              selectedImages: M,
              selectedVideos: J,
              selectedDocuments: O,
              imageFilePaths: B
            } = await x9(d, t.selectedContext ?? new WM.xv(), this.blobStore, n, r, s, A, this.modelId, t.text, t.simulatedMsgReason, this.privacyMode, {
              prCodeTourToolName: y
            });
          if (x) {
            const e = performance.now();
            P = await T, pre.histogram(d, performance.now() - e), mre.histogram(d, Math.max(0, Math.min(I, e) - C)), void 0 !== P && (t.conversationStateBlobId = new Uint8Array(P)), void 0 !== t.projectDetails && _re(t.projectDetails, {
              name: _ ?? S,
              initDescription: b
            });
          }
          w && !0 === n.featureFlags?.cloudCoordinatorToolsEnabled && (this.communicateUpdateHistory = [], this.communicateUpdateFinalSummary = void 0, this.communicateUpdateCompletedSubtitle = void 0);
          const D = t.customModeIntent?.intent;
          if ("exit" === D?.case) this.durableSkillBlocks = [], this.durableCustomModeId = void 0;else if ("enter" === D?.case) {
            const {
                selectedSkills: e
              } = g9(t.selectedContext ?? new WM.xv()),
              r = b9(e, D.value);
            void 0 !== r && r.length > 0 ? (this.durableSkillBlocks = [r], this.durableCustomModeId = D.value.id) : void 0 !== this.durableCustomModeId && this.durableCustomModeId !== D.value.id && (this.durableSkillBlocks = [], this.durableCustomModeId = void 0);
          }
          if (B && B.length > 0 && n.enableImageFiles) {
            const e = `<image_files>\nThe following images were provided by the user and saved to disk for future use:\n${B.map((e, t) => `${t + 1}. ${e}`).join("\n")}\n\nThese files can be read with tools, copied to other locations, or attached to subagents using the file_attachments parameter.\n</image_files>`;
            R.push({
              type: "text",
              text: e
            });
          }
          let q;
          this.turns.length > 0 && (q = rre(this, Qte, "m", Xte).call(this, this.mode) ? L.xyI.AGENT : this.mode);
          const N = !0 === this.hasAgentTypeChangedFromPersistedState() ? jre(this.conversationStateStructure.agentType) : this.agentType,
            F = function (e, t) {
              const r = t.env?.workspacePaths ?? [],
                n = [];
              for (const e of r) {
                if ("string" != typeof e) continue;
                const t = e.trim();
                if (0 !== t.length) if (t.includes("://")) n.push(t);else try {
                  n.push((0, bH.pathToFileURL)(t).toString());
                } catch {}
              }
              return n.slice().sort((e, t) => e.localeCompare(t)).map(e => bt(e, Ye.PATH, "workspaceUri", Vc.Y.UNSPECIFIED));
            }(0, r),
            U = kee(0, F.map(e => e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)), this.previousWorkspaceUris?.map(e => e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)), this.agentType, N);
          if (U) {
            const e = R.length > 0;
            R.push({
              type: "text",
              text: e ? `\n\n${U}` : U
            });
          }
          this.previousWorkspaceUris = F.length > 0 ? [...F] : void 0;
          const $ = Gre(r.gitRepos);
          if (!0 === n.featureFlags?.enableTrackedGitRepoState) {
            const e = zre(this.trackedGitRepoBranches, r.gitRepos, !0 === n.featureFlags.enhancedBranchChangeReminder);
            if (e) {
              const t = R.length > 0;
              R.push({
                type: "text",
                text: t ? `\n\n${e}` : e
              });
            }
          }
          this.trackedGitRepoBranches = $;
          const j = this.resolveTurnMode(t),
            G = vee(j, n, r, q),
            z = 0 === this.turns.length && !0 !== n.userInfoDisplayOptions?.disable && j === L.xyI.MULTITASK,
            W = vre(p?.storeDir),
            H = bd(d),
            K = o?.isProjectKickoff ?? 0 === this.turns.length,
            V = void 0 !== p && void 0 !== H && K ? function (e) {
              if (!tte(e.subagentId)) return;
              const t = `You are a focused thread from ${ste(jee(e.projectName))}.`;
              if (!e.storeDir) {
                const r = Hee(e.promptText?.subagentPrompt, "");
                return r.length > 0 ? `${t}\n\n${rte}\n\n${r}` : `${t}\n\n${rte}`;
              }
              const r = ote({
                storeDir: e.storeDir,
                subagentId: e.subagentId,
                includeCloudStoreMapping: !1
              });
              if (void 0 === r) return;
              const n = e.mountedAgentStores?.find(e => e.kind === cM.$q.SELF),
                s = void 0 !== n && n.inheritedFromPath === e.storeDir && ete(n.path),
                o = Hee(e.promptText?.subagentPrompt, `You are a worker for a Cursor Project coordinator, not the coordinator itself, even if you can read its context: do only the assigned work — the parent coordinator owns shared status and memory.\n\n- Read only needed context: assignment-referenced paths (read before asking for content; assigned paths under \`/cursor/stores/<id>\` name the store described above; translate them as that description says, do not probe or search for them), \`notes.md\` for status, \`docs/\` for Project context and documents, \`preferences.md\` (when present) for reusable guidance.\n- Do not edit parent-coordinator-owned files (status, coordination, user memory) unless assigned; never infer or save preferences.\n- Preserve existing checkout work; no scope expansion, PR creation, pushes, or writes to external systems unless authorized.\n- If assigned as a coordinator: own descendant fan-out, follow-ups, reconciliation, and verification; descendant progress and partial completions are internal — never forwarded to the root. Return one consolidated result when complete (conclusion, key evidence, unresolved blocker or decision, links); contact the root early only for a user-input blocker.\n- The Agent Store is also called \`Context\` in the app; same storage.\n\n## Files and handoff\n\nWrite longer outputs to files and keep the final message succinct; short answers go directly, without a file; prefer short, info-dense reports over thorough ones, even internally. Exact assigned paths and required frontmatter win.\n\n- Across the store — user-visible folders (\`docs/\`, \`plans/\`, \`media/\`) and \`internal/\` alike — maintain a clean folder taxonomy: file new docs into the fitting existing subfolder rather than the root, group related docs into descriptive subfolders as they accumulate (several docs, not one), evolve the structure as topics grow — but move files only when the taxonomy genuinely needs it, never for cosmetic tidiness (prefer right-first-time filing); short kebab-case names.\n- User-facing deliverables: the exact assigned path, usually \`docs/\`; media at the exact assigned \`media/\` path. Verify and link each.\n- Everything else (evidence, audits, working notes, cross-agent context) goes in top-level \`internal/\` (sibling of \`docs/\`), even when report-shaped, organized per the taxonomy rule; no destination named means default there, never \`docs/\`.\n- Final response: short outcome, user-facing links, blockers; list every PR you worked on with a succinct shorthand Markdown link, repository, and branch (rich PR links show state — do not repeat it nearby); one compact \`Internal:\` path line if internal files changed; do not paste a report; report every file created, every move or rename (old → new paths), and every directory change${!0 === e.workerFileLinksEnabled ? "; name every file you report, whether you read, found, cited, created, moved, or renamed it, by its absolute path on this machine, never a repository-relative one, so the coordinator can link it" : ""}.`),
                i = s ? `Your Agent Store \`${n.path}\` is a symlink to the Project's shared store \`${e.storeDir}\`, shared with the coordinator and sibling workers.` : `You share the parent Project's session Agent Store: \`${e.storeDir}\`.`,
                a = nte(e.storeDir);
              return `${t}\n\n${void 0 === a ? i : `${i}\n\n${a}`}\n\n${o}\n\n${r}`;
            }({
              projectName: S,
              storeDir: W,
              subagentId: H,
              promptText: n.projectPromptTextGenerator?.(),
              mountedAgentStores: r.env?.mountedAgentStores,
              workerFileLinksEnabled: !0 === n.featureFlags?.projectCoordinatorWorkerFileLinks
            }) : void 0 !== W && void 0 !== H ? function (e) {
              return ote(e);
            }({
              storeDir: W,
              subagentId: H
            }) : void 0,
            Y = vre(m?.storeDir),
            Q = void 0 !== Y ? function (e) {
              if (!ete(e.storeDir)) return;
              const t = Hee(e.promptText?.sideChatPrompt, "The store contains:\n- `notes.md` — recent and ongoing work\n- `docs/` — lasting Project context\n- `plans/` — user-asked plans\n- `canvases/` — canvases\n- `media/` — screenshots, walkthroughs, PDFs, and similar\n- `internal/` — agent-only reports and scratch\n- `preferences.md` — lasting preferences; never put these in `notes.md`\n\nDo not update store files unless this side chat explicitly asks.");
              return `You are in a side chat from ${ste(jee(e.projectName))}, branched from the Project's main thread.\n\nYou share the parent Project's session Agent Store: \`${e.storeDir}\`.\n\n${t}`;
            }({
              projectName: S,
              storeDir: Y,
              promptText: n.projectPromptTextGenerator?.()
            }) : void 0,
            X = V ?? Q,
            Z = w ? Zee(v ? "initial" : Nee({
              priorTurnCount: this.turns.length,
              interval: n.projectReminderCadenceIntervalGenerator?.() ?? n.projectReminderCadenceInterval
            }), {
              projectName: _,
              initDescription: b,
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
              firstProjectOnboarding: (l = n.firstProjectOnboarding, u = this.turns.length, void 0 === l?.guidanceBlock ? l : u > l.guidanceMaxPriorTurns ? {
                ...l,
                guidanceBlock: void 0
              } : l)
            }) : void 0,
            ee = w ? Z : X,
            te = void 0 !== ee ? `<system_reminder>\n${ee}\n</system_reminder>` : "",
            re = !0 === n.featureFlags?.cloudWorkerParentMessagingEnabled ? "<system_reminder>\n## Messaging your coordinator\n\nYou are a worker agent managed by a parent coordinator. The `SendToAgent` tool is your channel to it — use `agent_id: \"parent\"`, which auto-resolves to your coordinator (the only agent you can message).\n\nUse `SendToAgent` for:\n- blockers or questions that need the coordinator's input;\n- significant milestones or scope changes the coordinator should know about mid-turn;\n- your final result at the end of your work.\n\n`SendToAgent` is your ONLY channel to the coordinator: there is no automatic notification when your turn ends successfully. Whenever your work produced a result, decision, or status the coordinator needs, your LAST message of the turn must carry it — an unsent result is invisible to the coordinator. If the turn produced nothing semantically meaningful for the coordinator, send nothing; silence is the signal for that. One exception: a turn the coordinator started by messaging you always answers it — if you send nothing during that turn, the coordinator receives your turn's final output instead, so end it with a clear final answer. Failed turns still notify the coordinator automatically. Do not send low-value progress chatter; each message starts a coordinator turn.\n</system_reminder>" : "",
            ne = !0 === n.featureFlags?.cloudMidLevelParentMessagingEnabled ? "<system_reminder>\n## Messaging your parent manager\n\nYou are managed by a parent agent. Your `SendToAgent` tool's `agent_id: \"parent\"` auto-resolves to your parent manager. If you use workers of your own, worker agent ids message those workers as usual. Parent messages take the same required `title` parameter as worker messages (it is not delivered upward). `rename` is ignored. Parent messages always queue and do not rename the parent.\n\nUse `SendToAgent` with `agent_id: \"parent\"` for:\n- blockers or questions that need your parent's input;\n- significant milestones or scope changes your parent should know about mid-turn;\n- your final consolidated result at the end of your work.\n\nParent messages are your ONLY success-path channel upward: no automatic notification reaches your parent when your turn ends successfully. Whenever your work produced a result, decision, or status your parent needs, your LAST parent message of the turn must carry it — an unsent result is invisible to your parent. If the turn produced nothing semantically meaningful for it, send nothing; silence is the signal for that. One exception: a turn your parent started by messaging you always answers it — if you send nothing during that turn, your parent receives your turn's final output instead, so end it with a clear final answer. Failed turns still notify your parent automatically. Your own workers follow the same contract toward you: a worker's FAILED turn notifies you automatically, and a turn your `SendToAgent` started reports the worker's final output back to you if the worker sends nothing during it; any other successful worker turn sends no automatic completion notification — workers report results through their own messages to you, and silence from a worker means its turn produced nothing it judged worth reporting. Do not send low-value progress chatter; each message starts a parent turn.\n</system_reminder>" : "",
            se = n.coordinatorUserTurnSystemReminderGenerator?.({
              prepended: !0 === o?.prepended
            }) ?? "",
            oe = se.length > 0 ? `<system_reminder>\n${se}\n</system_reminder>` : "",
            ie = _ee(o?.additionalUserTurnSystemReminder ?? "", function (e) {
              return "auto-smart-explicit-model-request" !== e.get(jd) ? "" : "<system_reminder>\nThe last user message might have contained meta-guidance about using a specific model. If that was a meta request, unrelated to your current task at hand or to what the user sent you, it has already been honored (accounting for blocklists etc.), so ignore it and process the message as if there were no such mention.\nNever mention this system reminder to the user.\n</system_reminder>";
            }(d), function (e) {
              if (!0 !== e.featureFlags?.enableAntiAskQuestionSysReminder || !0 === e.featureFlags?.dropCustomPromptContext || !0 === e.userInfoDisplayOptions?.disable || !1 === e.userInfoDisplayOptions?.displayCursorRules) return "";
              const t = e.askQuestionToolName ?? "AskQuestion";
              return `<system_reminder>Remember the user rule about ${t} tool guidance.</system_reminder>`;
            }(n), z ? "" : G, te, re, ne, oe);
          if (ie) {
            const e = R.length > 0;
            R.push({
              type: "text",
              text: e ? `\n\n${ie}` : ie
            });
          }
          const ae = void 0 !== t.subagentSystemReminder && "" !== t.subagentSystemReminder ? `<system_reminder>\n${t.subagentSystemReminder}\n</system_reminder>` : "";
          if (ae) {
            const e = R.length > 0;
            R.push({
              type: "text",
              text: e ? `\n\n${ae}` : ae
            });
          }
          const ce = await async function (e, t) {
              for (let r = t.length - 1; r >= 0; r--) {
                const n = await t[r].get(e);
                if (n instanceof Hre) return n;
              }
            }(d, this.turns),
            le = void 0 !== ce ? function (e, t) {
              if (void 0 === t) return;
              const r = e.getInnerStructure().encryptedModel;
              if (void 0 !== r && 0 !== r.length) try {
                return t(r);
              } catch {
                return;
              }
            }(ce, n.decryptMcidAndParams) : void 0,
            ue = n.model?.mcid,
            pe = t.simulatedMsgReason === L.c_h.BACKGROUND_TASK_COMPLETION;
          if (!pe && void 0 !== le && le.length > 0 && void 0 !== ue && ue.length > 0 && void 0 !== n.encryptedMcidAndParams && n.encryptedMcidAndParams.length > 0 && le !== ue) {
            const e = R.length > 0;
            R.push({
              type: "text",
              text: e ? `\n\n${ire}` : ire
            });
          }
          const me = pe ? i ? "caller" : "hidden" : "user_content",
            he = "hidden" === me ? void 0 : o?.dynamicToolCount,
            fe = o?.dynamicToolNames ?? [],
            ge = o?.dynamicToolMetaNames;
          let ye;
          if (void 0 !== he && he > 0 && void 0 !== ge) {
            const e = await async function (e, t, r = 16) {
              let n = 0;
              for (let s = t.length - 1; s >= 0; s--) {
                if (n >= r) return void gre.histogram(e, n, {
                  outcome: "capped"
                });
                n++;
                const o = await t[s].get(e);
                if (!(o instanceof Hre)) continue;
                const i = o.getInnerStructure();
                if (void 0 !== i.dynamicToolCount) return gre.histogram(e, n, {
                  outcome: "found"
                }), {
                  count: i.dynamicToolCount,
                  names: i.dynamicToolNames
                };
              }
              gre.histogram(e, n, {
                outcome: "none"
              });
            }(d, this.turns, n.previousRecordedDynamicToolCountScanLimit ?? 16);
            if (function (e, t) {
              return void 0 !== e && t - e >= 2;
            }(e?.count, he)) {
              const t = function ({
                  current: e,
                  previous: t
                }) {
                  const r = new Set(t);
                  return [...new Set(e)].filter(e => !r.has(e)).sort();
                }({
                  current: fe,
                  previous: e?.names ?? []
                }),
                r = function (e, t) {
                  const {
                    discoveryToolName: r,
                    invocationToolName: n
                  } = e;
                  return `<system_reminder>\nThe set of dynamic tools in this conversation has expanded. ${t.length > 0 ? `${t.map(e => `\`${e}\``).join(", ")} are no longer direct tools; they` : "Some tools that appeared as direct tool calls in earlier turns are no longer direct tools; they"} now live in the \`${DG.jnL}\` namespace. Read their schemas with ${r} and invoke them with ${n} (namespace "${DG.jnL}"). Do not call them by their bare names.\n</system_reminder>`;
                }(ge, t);
              if (hre.increment(d, 1, {
                named: t.length > 0 ? "true" : "false",
                "user.is_dev": tp(d) ? "true" : "false"
              }), "caller" === me) ye = r;else {
                const e = R.length > 0;
                R.push({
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
            const e = R.length > 0;
            R.push({
              type: "text",
              text: e ? `\n\n${we}` : we
            });
          }
          const ve = !0 === n.featureFlags?.enableHookAdditionalContext,
            _e = !0 === n.featureFlags?.enableAgentStoreConflictNotices;
          if (ve || _e) {
            const e = ve ? t.hookAdditionalContexts : t.hookAdditionalContexts.filter(e => "agentStoreConflict" === e.hookEventName);
            for (const t of e) {
              const e = (0, NG.vV)(t.content);
              if (e) {
                const t = R.length > 0;
                R.push({
                  type: "text",
                  text: t ? `\n\n${e}` : e
                });
              }
            }
          }
          const be = !0 === n.isEagerEditingModel ? "<system_reminder>\nIMPORTANT: It is bad to be over-eager with making edits vs just answering the question when that is not what the user wants. Think carefully before deciding to edit.\n</system_reminder>\n" : "",
            Se = !0 === n.featureFlags?.userMessageTimestamps ? Bre(r.env?.timeZone, r.env?.devMockPromptTime?.toDate()) : "",
            ke = Ere(!0 === n.featureFlags?.glassMetaParentAgent, t.promptReferenceId, t.messageId, R);
          if (ke.shouldIncludePromptReferenceIdTag && void 0 !== ke.promptReferenceId) {
            const e = (c = ke.promptReferenceId, `${Bte}${c}${Dte}`);
            R.unshift({
              type: "text",
              text: e
            });
          }
          const xe = f && function (e) {
              return !0 !== e.isSimulatedMsg || e.simulatedMsgReason === L.c_h.USER_QUICK_ACTION || e.simulatedMsgReason === L.c_h.SUBSCRIPTION && CH({
                role: "user",
                content: e.text
              });
            }(t),
            Ee = xe && !0 === n.featureFlags?.projectSendMessageReplyTo ? ure("reply_to_message_id", t.replyTo) : void 0;
          void 0 !== Ee && R.unshift({
            type: "text",
            text: Ee
          });
          const Ie = xe ? are(t.messageId) : void 0;
          void 0 !== Ie && R.unshift({
            type: "text",
            text: Ie
          }), R.push({
            type: "text",
            text: `${Se}${Wte({
              text: t.text,
              sender: t.sender,
              frameMessageSender: n.frameMessageSender,
              forkedContext: t.forkedContext,
              eagerEditingNote: be
            })}`
          });
          const Te = ke.hasStructuredPromptReferenceId || void 0 === ke.promptReferenceId ? t.promptReferenceId : ke.promptReferenceId,
            Ce = kre({
              ...t,
              promptReferenceId: Te,
              messageId: t.messageId
            }),
            Pe = this.privacyMode === Vc.Y.NO_STORAGE ? [] : O,
            Ae = this.privacyMode === Vc.Y.NO_STORAGE ? [] : J;
          t = new L.RGk({
            ...t,
            ...(void 0 !== Te ? {
              promptReferenceId: Te
            } : {}),
            selectedContext: new WM.xv({
              ...t.selectedContext,
              selectedDocuments: Pe,
              selectedImages: M,
              selectedVideos: Ae
            })
          }), void 0 !== Ce && (t.threadId = Ce);
          const Me = yd(d),
            Je = f && !0 !== t.isSimulatedMsg,
            Oe = !0 === t.isSimulatedMsg && !0 === n.featureFlags?.compactionSkipsSimulatedUserTurns,
            Be = zte(t.sender, n.frameMessageSender),
            De = {
              role: "user",
              content: R,
              ...((void 0 !== Me || Je || Oe || Be) && {
                providerOptions: {
                  cursor: {
                    ...(void 0 !== Me ? {
                      requestId: Me
                    } : {}),
                    ...(Je ? {
                      [xee]: !0
                    } : {}),
                    ...(Oe ? {
                      [Jl]: !0
                    } : {}),
                    ...(Be ? {
                      [Bl]: !0
                    } : {})
                  }
                }
              })
            },
            Ne = Ot(De, this.privacyMode);
          Fre.set(De, Ne), t.simulatedMsgReason !== L.c_h.BACKGROUND_TASK_COMPLETION && this.rootPromptBuilder.appendMessages(Ne);
          const Fe = o$(t, this.privacyMode),
            Ue = performance.now(),
            Le = this.serdes.userMessage.serialize(Fe),
            $e = await de(Le);
          Re(this.blobStore)?.({
            blobId: $e,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.UserMessage"
            }
          }), await this.blobStore.setBlob(d, $e, Le), fre.histogram(d, performance.now() - Ue);
          const je = !0 === o?.recordRoutedModelDisplayName ? n.routedModelDisplayName?.trim() : void 0,
            Ge = new L.rq$({
              userMessage: new Uint8Array($e),
              steps: [],
              requestId: Me,
              encryptedModel: n.encryptedMcidAndParams,
              ...(void 0 !== he ? {
                dynamicToolCount: he,
                dynamicToolNames: [...fe]
              } : {}),
              ...(void 0 !== je && "" !== je ? {
                routedModelDisplayName: je
              } : {}),
              ...(t.messageId.trim().length > 0 ? {
                userMessageId: t.messageId.trim()
              } : {})
            }),
            ze = new Hre(this.blobStore, this.serdes, this.privacyMode, Ge, this.rootPromptBuilder),
            We = new qe({
              deserialize: e => {
                const t = Cte.deserialize(e);
                if ("agentConversationTurn" !== t.turn.case) throw new Error("Expected agent turn");
                return new Hre(this.blobStore, this.serdes, this.privacyMode, t.turn.value, this.rootPromptBuilder);
              },
              serialize: e => e.serialize()
            }, this.blobStore, ze);
          return this.turns.push(We), this.createdTurnSimulatedFields.set(We, lre(t)), this.olderAgentTurnCount += function (e, t, r = 64) {
            const n = t?.trim() ?? "";
            if (0 === n.length) return 0;
            e.push(n);
            const s = e.length - r;
            return s > 0 ? (e.splice(0, s), s) : 0;
          }(this.recentUserMessageIds, t.messageId, n.recentUserMessageIdIndexLimit ?? 64), {
            turn: ze,
            systemReminder: ye
          };
        } catch (e) {
          a.error = e, a.hasError = !0;
        } finally {
          tre(a);
        }
        var c, l, u;
      };
      class Yre {
        constructor() {
          this.lockedFiles = new Set(), this.exclusiveLockActive = !1, this.waitQueue = [], this.nextAcquisitionOrder = BigInt(0);
        }
        get activeFileOperationCount() {
          return this.lockedFiles.size;
        }
        async waitForLock(e, t, r) {
          if (e.signal.aborted) throw new rW();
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
            }), e.signal.aborted) throw r && this.releaseFileLock(t), new rW();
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
          if (e.signal.aborted) throw new rW();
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
            }), e.signal.aborted) throw t && this.releaseExclusiveLock(), new rW();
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
      const Qre = (0, pe.h)("tools/shell/background-shell-lifecycle"),
        Xre = new Map();
      function Zre(e, t) {
        const r = bd(e) ?? _d(e);
        if (void 0 !== r) return `${r}:${t}`;
      }
      function ene() {
        for (; Xre.size > 4096;) {
          const e = Xre.keys().next().value;
          if (void 0 === e) return;
          Xre.delete(e);
        }
      }
      function tne(e, t) {
        const r = Zre(e, String(t.shellId));
        void 0 !== r && (Xre.set(r, {
          ...t,
          exitReported: !1
        }), ene()), Qre.info(e, "agent.background_shell_started", {
          event: "agent.background_shell_started",
          shell_id: t.shellId,
          pid: t.pid,
          conversation_id: t.conversationId,
          tool_call_id: t.toolCallId,
          has_output_notification: t.hasOutputNotification,
          source: t.source
        });
      }