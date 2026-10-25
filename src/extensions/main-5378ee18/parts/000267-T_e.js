function T_e({
        props: e
      }) {
        const t = !0 === e.featureFlags?.dropCustomPromptContext,
          r = e.gitRepos ?? [],
          n = r.length > 0,
          o = e.gitRepoInfoComplete,
          s = e.env?.workspacePaths ?? [],
          {
            globalRules: i,
            agentRequestableRules: a,
            userRules: l,
            skills: c
          } = P_e(e.cursorRules, s, e.displayOptions),
          u = e.toolInfo?.allTools?.READ?.name,
          d = e.toolInfo?.allTools?.AWAIT?.name,
          p = e.toolInfo?.allTools?.SHELL?.name,
          h = e.toolInfo?.allTools?.GREP?.name,
          {
            section: m
          } = p_e(e, {
            categorizedRules: {
              globalRules: i,
              agentRequestableRules: a,
              userRules: l,
              skills: c
            },
            readToolName: u,
            awaitToolName: d,
            shellToolName: p,
            grepToolName: h
          }),
          {
            section: f
          } = jbe(e, {
            skills: c,
            readToolName: u
          }),
          g = function (e, t) {
            const r = t ?? new Date(),
              n = Cbe(r, e);
            if (n) return n;
            const o = Cbe(r, void 0);
            return o || r.toISOString().split("T")[0];
          }(e.env?.timeZone, e.env?.devMockPromptTime?.toDate()),
          y = e.cloudRule?.trim() ?? "",
          v = !0 === e.modelInfo?.isComposerMatterhorn && !0 === e.modelInfo?.isRawTrainingSlug,
          w = v ? [] : (e.mcpInstructions ?? []).filter(e => "string" == typeof e?.instructions && e.instructions.trim().length > 0),
          b = e.mode === X.xyI.ASK && (e.enableFilterEditToolsInAskMode ?? !0),
          _ = !0 === e.isRootProject && void 0 !== e.mcpMetaToolOptions ? {
            ...e.mcpMetaToolOptions,
            mcpDescriptors: (S = e.mcpMetaToolOptions.mcpDescriptors, S.map(e => new yC.UC({
              ...e,
              tools: e.tools.filter(t => !C2({
                serverIdentifier: e.serverIdentifier,
                toolName: t.toolName
              }))
            })))
          } : e.mcpMetaToolOptions;
        var S;
        const x = !0 === _?.enabled && _.mcpDescriptors.length > 0 && !v && !b,
          k = !0 === e.dsv3 && x && void 0 !== _ ? function (e, t) {
            if (0 === e.length) return "";
            const {
              useDynamicToolNamespaces: r
            } = t;
            return Nme(t, r ? `Available dynamic tool namespaces:\n\n${Fme(e, !0)}` : `Available MCP servers:\n\n${Fme(e)}`);
          }(_.mcpDescriptors, {
            discoveryToolName: _.snapshotToolNames?.discoveryToolName ?? "GetMcpTools",
            invocationToolName: _.snapshotToolNames?.invocationToolName ?? "CallMcpTool",
            useDynamicToolNamespaces: _.snapshotToolNames?.useDynamicToolNamespaces ?? !1,
            ...(_.snapshotToolNames?.fetchMcpResourceToolName ? {
              fetchMcpResourceToolName: _.snapshotToolNames.fetchMcpResourceToolName
            } : _.snapshotToolNames?.useDynamicToolNamespaces ? {} : {
              fetchMcpResourceToolName: "FetchMcpResource"
            }),
            ...(_.snapshotToolNames?.listMcpResourcesToolName ? {
              listMcpResourcesToolName: _.snapshotToolNames.listMcpResourcesToolName
            } : {})
          }) : "",
          T = !0 === e.featureFlags?.shiftDsv3McpFilesInstructionsToUserMsg,
          E = !0 === e.dsv3 && T && !v ? Mwe({
            mode: e.mode,
            enableFilterEditToolsInAskMode: e.enableFilterEditToolsInAskMode,
            mcpFileSystemOptions: e.mcpFileSystemOptions,
            mcpMetaToolOptions: _ ? {
              enabled: _.enabled,
              mcpDescriptors: _.mcpDescriptors
            } : void 0,
            featureFlags: e.featureFlags,
            modelInfo: e.modelInfo
          }) : "",
          C = E.length > 0 ? `\n\n${E}` : "",
          I = r.filter(e => !!e.status),
          A = e.userIntentSummary?.trim() ?? "",
          P = !0 === e.displayOptions?.includeOnlyUserInfoAndGitStatus,
          M = !1 !== e.displayOptions?.displayTodaysDate,
          R = !1 !== e.displayOptions?.displayGitRepoStatusLine,
          O = !1 !== e.displayOptions?.displayUnknownWorkspacePath,
          D = !0 === e.useLocalAgentPrompting,
          N = N6(e),
          F = D ? $X.IDE : e.agentType ?? e.displayOptions?.agentType,
          L = e.env?.processWorkingDirectory?.trim() || void 0,
          U = hfe({
            agentPreviewCard: !0 === e.featureFlags?.agentPreviewCard,
            modelInfo: e.modelInfo
          }),
          B = void 0 !== e.designatedBranches && !0 !== e.omitCloudWorkerProcedure && !D && !N && !0 !== e.displayOptions?.computerUseSubagentSurface,
          $ = !B && !0 === e.omitCloudWorkerProcedure && !0 === e.startedAsNewProject && void 0 !== e.designatedBranches && !D && !N && !0 !== e.displayOptions?.computerUseSubagentSurface,
          q = function (e) {
            if (!0 !== e.metaAgentNotesEnabled) return;
            const t = e.agentConversationNotesFolder;
            if (t && t.length > 0) return e.agentConversationNotesFolder;
            const r = e.notesSessionId,
              n = e.env?.projectFolder;
            return r && r.length > 0 && n && n.length > 0 ? (0, xn.join)(n, "agent-notes", r) : void 0;
          }(e);
        if (P) return VV(YV, {
          children: [void 0 !== e.toolInfo?.availableSubagentTypesDescription && GV(b_e, {
            description: e.toolInfo.availableSubagentTypesDescription
          }), void 0 !== e.toolInfo?.availableSubagentModelsDescription && GV(w_e, {
            description: e.toolInfo.availableSubagentModelsDescription
          }), void 0 !== e.env && GV(Pbe, {
            env: e.env,
            dsv3: e.dsv3,
            hasGitRepos: n,
            gitRepoInfoComplete: o,
            gitRepos: r,
            todaysDate: g,
            terminalsFolder: e.terminalsFolder,
            agentSharedNotesFolder: e.agentSharedNotesFolder,
            agentConversationNotesFolder: e.agentConversationNotesFolder,
            metaAgentNotesDirectory: q,
            metaAgentNotesEnabled: e.metaAgentNotesEnabled,
            displayTodaysDate: M,
            displayGitRepoStatusLine: R,
            displayUnknownWorkspacePath: O,
            agentStorePathsAdvertisedInPromptEnabled: !0 === e.featureFlags?.agentStorePathsAdvertisedInPrompt
          }), void 0 !== q && GV(Mbe, {
            notesDirectory: q
          }), !1 !== e.displayOptions?.displayGitStatus && I.length > 0 && GV(Obe, {
            gitRepos: r,
            gitReposWithStatus: I,
            initialWorkingDirectory: L,
            agentType: F,
            toolInfo: e.toolInfo
          })]
        });
        const j = !0 === e.displayOptions?.computerUseSubagentSurface,
          J = j || !0 === e.omitCloudWorkerProcedure || "user_info" !== Kve(e) ? void 0 : Zve({
            ...e,
            startedAsNewProject: !0 === e.startedAsNewProject
          }),
          z = void 0 === e.automationInstructions ? void 0 : AX(e.automationInstructions, e.env?.mountedAgentStores ?? []);
        return VV(YV, {
          children: [void 0 !== e.env && GV(Pbe, {
            env: e.env,
            dsv3: e.dsv3,
            hasGitRepos: n,
            gitRepoInfoComplete: o,
            gitRepos: r,
            todaysDate: g,
            terminalsFolder: e.terminalsFolder,
            agentSharedNotesFolder: e.agentSharedNotesFolder,
            agentConversationNotesFolder: e.agentConversationNotesFolder,
            metaAgentNotesDirectory: q,
            metaAgentNotesEnabled: e.metaAgentNotesEnabled,
            displayTodaysDate: M,
            displayGitRepoStatusLine: R,
            displayUnknownWorkspacePath: O,
            agentStorePathsAdvertisedInPromptEnabled: !0 === e.featureFlags?.agentStorePathsAdvertisedInPrompt
          }), void 0 !== e.memoryContextBlock && GV("p", {
            children: e.memoryContextBlock
          }), void 0 !== e.namedAgentSelfDocumentBlock && GV("p", {
            children: e.namedAgentSelfDocumentBlock
          }), void 0 !== q && GV(Mbe, {
            notesDirectory: q
          }), A.length > 0 && GV(f_e, {
            content: A
          }), !1 !== e.displayOptions?.displayGitStatus && I.length > 0 && GV(Obe, {
            gitRepos: r,
            gitReposWithStatus: I,
            initialWorkingDirectory: L,
            agentType: F,
            toolInfo: e.toolInfo
          }), J?.gitAndSubmission, !e.displayOptions?.excludeAgentTranscripts && e.env?.agentTranscriptsFolder && e.displayOptions?.agentType !== $X.BACKGROUND && GV(Dbe, {
            agentTranscriptsFolder: e.env.agentTranscriptsFolder,
            agentType: e.displayOptions?.agentType,
            enableAgentChatLinks: !1 !== e.featureFlags?.enableAgentChatLinks
          }), !j && !t && m, !j && void 0 !== e.toolInfo?.availableSubagentTypesDescription && GV(b_e, {
            description: e.toolInfo.availableSubagentTypesDescription
          }), !j && void 0 !== e.toolInfo?.availableSubagentModelsDescription && GV(w_e, {
            description: e.toolInfo.availableSubagentModelsDescription
          }), !j && void 0 !== e.availableSecretsDescription && GV(__e, {
            description: e.availableSecretsDescription
          }), void 0 !== e.teammatesContextBlock && GV("p", {
            children: e.teammatesContextBlock
          }), !t && f, !j && y.length > 0 && !0 !== e.useProjectCoordinatorPrompting && GV(h_e, {
            cloudRuleContent: y
          }), J?.testing, J?.computerUse, B && GV(Yfe, {
            gitRepos: r,
            designatedBranches: e.designatedBranches,
            startedAsNewProject: !0 === e.startedAsNewProject,
            prsOnlyOnRequest: "self-hosted-bootstrap" === e.repolessPromptVariant,
            newProjectSeededEmptyRoot: !0 === e.newProjectSeededEmptyRoot,
            agentPreviewCard: !0 === e.featureFlags?.agentPreviewCard,
            preferMarkdownPreviewLink: "markdown-link" === U,
            skipPreviewScreenshot: pfe(e.modelInfo) && e.backgroundAgentSource !== zZ.IOS_APP,
            agentPreviewCardXmllint: !0 === e.featureFlags?.agentPreviewCardXmllint,
            branchPrefix: e.branchPrefix,
            branchSuffix: e.branchSuffix,
            preferCurrentBranchInMultiPrMode: e.preferCurrentBranchInMultiPrMode,
            allowMultipleBranches: e.featureFlags?.backgroundComposerMultiPrs ?? !1,
            toolInfo: e.toolInfo,
            staleBuildGitRefs: e.featureFlags?.cloudAgentStaleBuildGitRefs,
            pushAfterTesting: !0 === e.featureFlags?.cloudAgentPushAfterTesting
          }), $ && GV("section", {
            title: "new_project_from_scratch",
            children: GV(Gfe, {
              agentPreviewCard: !0 === e.featureFlags?.agentPreviewCard,
              preferMarkdownPreviewLink: "markdown-link" === U,
              skipPreviewScreenshot: pfe(e.modelInfo) && e.backgroundAgentSource !== zZ.IOS_APP,
              agentPreviewCardXmllint: !0 === e.featureFlags?.agentPreviewCardXmllint,
              seededEmptyRoot: !0 === e.newProjectSeededEmptyRoot,
              sendMessageToolName: e.toolInfo?.allTools.SEND_MESSAGE?.name
            })
          }), !j && !t && C, !j && !t && k.length > 0 && k, !j && !t && x && !0 !== e.dsv3 && void 0 !== _ && GV(v_e, {
            mcpMetaToolOptions: _,
            mcpInfoComplete: e.mcpInfoComplete
          }), !j && !t && !e.skipMcpInstructions && w.length > 0 && GV(m_e, {
            mcpEntries: w
          }), e.hooksAdditionalContext && e.hooksAdditionalContext.trim().length > 0 && GV(g_e, {
            content: e.hooksAdditionalContext
          }), void 0 !== z && z.trim().length > 0 && GV(y_e, {
            content: z
          })]
        });
      }
      const E_e = e => oK(GV(T_e, {
          props: e
        })),
        C_e = new Oh.q({
          max: 4096,
          maxSize: 33554432,
          sizeCalculation: (e, t) => Math.max(1, t.length)
        });
      function I_e(e) {
        try {
          return !0 === Ym(e).data?.["disable-model-invocation"];
        } catch {
          return !1;
        }
      }
      function A_e(e, t) {
        const r = e.content;
        if (!r) return !1;
        if (!t) return I_e(r);
        const n = C_e.get(r);
        if (void 0 !== n) return n;
        const o = I_e(r);
        return C_e.set(r, o), o;
      }
      function P_e(e, t, r) {
        return M_e(e, t, r?.agentType, !0 === r?.cacheDisableModelInvocation ? {
          cacheDisableModelInvocation: !0
        } : void 0);
      }
      function M_e(e, t = [], r, n) {
        const o = !0 === n?.cacheDisableModelInvocation,
          s = Awe(e, r),
          i = [],
          a = [],
          l = [],
          c = [];
        for (const e of s) {
          pbe(e.fullPath) ? "global" === e.type?.type.case ? i.push(e) : A_e(e, o) || c.push(e) : e.source !== jM.gv.USER ? e.source !== jM.gv.TEAM ? "manuallyAttached" !== e.type?.type.case && ("global" === e.type?.type.case ? wwe(e, t) ? a.push(e) : i.push(e) : a.push(e)) : "fileGlobbed" !== e.type?.type.case && i.push(e) : l.push(e);
        }
        return {
          globalRules: i,
          agentRequestableRules: a,
          userRules: l,
          skills: c
        };
      }
      (0, dt.h)("@anysphere/agent:mode-processing");
      function R_e(e) {
        switch (e) {
          case X.xyI.AGENT:
            return "agent";
          case X.xyI.ASK:
            return "chat";
          case X.xyI.PLAN:
            return "plan";
          case X.xyI.DEBUG:
            return "debug";
          case X.xyI.TRIAGE:
            return "triage";
          case X.xyI.MULTITASK:
            return "multitask";
          default:
            return "agent";
        }
      }
      function O_e(e, t) {
        return void 0 !== t && t !== X.xyI.UNSPECIFIED ? t : void 0 !== e && e !== X.xyI.UNSPECIFIED ? e : X.xyI.AGENT;
      }
      function D_e(e, t, r, n, o) {
        const s = o?.isUserTurn ?? !0,
          i = void 0 !== n && n !== e,
          a = void 0 !== n && n !== X.xyI.UNSPECIFIED && n === X.xyI.MULTITASK && e !== X.xyI.MULTITASK ? `<system_reminder>\n${Vve()}\n</system_reminder>` : "";
        let l = "";
        switch (e) {
          case X.xyI.AGENT:
          case X.xyI.UNSPECIFIED:
            break;
          case X.xyI.PLAN:
            l = t.planSystemReminderGenerator(n);
            break;
          case X.xyI.ASK:
            l = t.askSystemReminderGenerator({
              prevTurnMode: n,
              requestContext: r
            });
            break;
          case X.xyI.DEBUG:
            l = t.debugSystemReminderGenerator(r.debugModeConfig, s ? n !== X.xyI.DEBUG : void 0 !== r.debugModeConfig);
            break;
          case X.xyI.TRIAGE:
            l = t.triageSystemReminderGenerator(n);
            break;
          case X.xyI.MULTITASK:
            if (!s) break;
            if (n === X.xyI.MULTITASK) {
              l = function (e = {}) {
                return `<system_reminder>\n${Yve(e)}\n</system_reminder>`;
              }({
                modelInfo: t.modelInfo
              });
              break;
            }
            l = `<system_reminder>\n${Gve(void 0 !== t.modelInfo ? oZ(t.modelInfo) : "Task", {
              ignoreGptPersistenceInstructions: H6(t.modelInfo),
              modelInfo: t.modelInfo
            })}\n</system_reminder>`;
            break;
        }
        const c = [a, l].filter(Boolean).join("\n\n");
        if (i) {
          const r = function ({
            currentMode: e,
            targetModes: t,
            fromModes: r
          }) {
            return `<system_reminder>\n${gge(e)}\n</system_reminder>`;
          }({
            currentMode: R_e(e),
            targetModes: t.switchModeToolConfig?.targetModes,
            fromModes: t.switchModeToolConfig?.fromModes
          });
          return c ? `${r}\n\n${c}` : r;
        }
        return c;
      }
      function N_e(...e) {
        return e.filter(Boolean).join("\n\n");
      }
      function F_e(e) {
        return e.map(e => e.trim()).filter(e => e.length > 0).slice().sort((e, t) => e.localeCompare(t));
      }
      function L_e(e) {
        return 0 === e.length ? "none" : e.join(", ");
      }
      function U_e(e, t, r, n, o) {
        if (void 0 === r) return "";
        const s = F_e(r),
          i = F_e(t);
        if (s.length === i.length && s.every((e, t) => e === i[t])) return "";
        let a = "";
        a = 1 === i.length && (0, P8.kM)(i[0]) ? ` ${kbe}` : " Your workspace path has changed, and all future edits should be performed in the new workspace folders.";
        const l = function (e, t) {
          return t === $X.BACKGROUND && void 0 !== e && e !== $X.BACKGROUND ? "\n\nYou are now operating as an agent locally on the user's machine. Git commit and push commands should be carried out only when requested by the user (or as required by user rules / skills)." : e === $X.BACKGROUND && void 0 !== t && t !== $X.BACKGROUND ? "\n\nYou are now operating as a cloud agent on a remote machine. Manage your own Git state according to your Git instructions." : "";
        }(n, o);
        return `<system_reminder>\nWorkspace folders changed from ${L_e(s)} to ${L_e(i)}.${a}${l}\n</system_reminder>`;
      }
      const B_e = "projectSendMessageRequestBoundary",
        $_e = "projectSendMessageReminder";
      function q_e(e) {
        const t = e.providerOptions?.cursor;
        if (null !== t && "object" == typeof t && !Array.isArray(t)) return {
          [B_e]: !0 === t[B_e],
          [$_e]: !0 === t[$_e]
        };
      }
      function j_e(e) {
        for (let t = e.length - 1; t >= 0; t -= 1) {
          const r = q_e(e[t]);
          if (!0 === r?.[$_e]) return !0;
          if (!0 === r?.[B_e]) return !1;
        }
        return !1;
      }
      function J_e(e = "<system_reminder>Your response was not visible to the user. Call SendMessage to send a user-visible update or final response.</system_reminder>") {
        return {
          role: "user",
          content: e,
          providerOptions: {
            cursor: {
              [$_e]: !0
            }
          }
        };
      }
      const z_e = new Set([gX, yX]),
        H_e = _X.replace(/^\/+/, ""),
        W_e = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/i,
        G_e = /:(\d+)(?::\d+|\s*-\s*(\d+))?$/;
      function Y_e(e) {
        return e.trim().replace(/\\/g, "/");
      }
      function V_e(e, t) {
        const r = `${_X}/`;
        if (e !== _X && !e.startsWith(r)) return;
        const n = e === _X ? "" : e.slice(r.length),
          {
            mountKey: o,
            relativePath: s,
            trailingSeparator: i
          } = function (e) {
            const t = e.endsWith("/") && e.length > 0,
              r = e.replace(/^\/+|\/+$/g, "");
            if (0 === r.length) return {
              mountKey: "",
              relativePath: "",
              trailingSeparator: t
            };
            const n = r.indexOf("/");
            return n < 0 ? {
              mountKey: r,
              relativePath: "",
              trailingSeparator: t
            } : {
              mountKey: r.slice(0, n),
              relativePath: r.slice(n + 1),
              trailingSeparator: t
            };
          }(n);
        if (0 === o.length) return;
        const a = function (e) {
          return "team" === e ? {
            kind: "team"
          } : "user" === e ? {
            kind: "user"
          } : "self" === e ? {
            kind: "agent"
          } : TX(e) ? {
            kind: "agent",
            agentId: e
          } : void 0;
        }(o);
        return void 0 !== a ? {
          ...a,
          relativePath: s,
          trailingSeparator: i,
          lineSuffix: t
        } : void 0;
      }
      function K_e(e, t) {
        const r = e.split("/").filter(e => e.length > 0),
          n = r.findIndex(e => z_e.has(e));
        if (n < 0 || n + 2 >= r.length) return;
        const o = r[n + 1];
        if (void 0 === o || "files" !== r[n + 2]) return;
        const s = r.slice(n + 3),
          i = e.endsWith("/");
        if ("subagents" === s[0] && void 0 !== s[1]) return {
          kind: "agent",
          agentId: s[1],
          relativePath: s.slice(2).join("/"),
          storeRelativePath: s.join("/"),
          storeSourceId: o,
          trailingSeparator: i,
          lineSuffix: t
        };
        const a = function (e) {
          return void 0 !== wX(e) ? {
            kind: "user"
          } : void 0 !== bX(e) ? {
            kind: "team"
          } : TX(e) ? {
            kind: "agent",
            agentId: e
          } : void 0;
        }(o);
        return void 0 !== a ? {
          ...a,
          relativePath: s.join("/"),
          trailingSeparator: i,
          lineSuffix: t
        } : void 0;
      }
      function Z_e(e) {
        if (!function (e) {
          const t = Y_e(e);
          return t.includes(H_e) || t.includes(gX) || t.includes(yX);
        }(e)) return;
        const t = Y_e(e);
        if (!t) return;
        const {
          path: r,
          lineSuffix: n
        } = function (e) {
          const t = W_e.exec(e);
          if (t) return {
            path: e.slice(0, t.index),
            lineSuffix: e.slice(t.index)
          };
          const r = G_e.exec(e);
          return r ? {
            path: e.slice(0, r.index),
            lineSuffix: e.slice(r.index)
          } : {
            path: e,
            lineSuffix: ""
          };
        }(t);
        return r ? V_e(r, n) ?? K_e(r, n) : void 0;
      }
      const X_e = "These instructions bind only this root Project conversation. A delegated child that inherits them follows its own assignment and does not take on the Project role.";
      function Q_e(e) {
        const t = function (e) {
          if ("string" == typeof e) {
            const t = Number(e);
            return !Number.isFinite(t) || t < 1 ? 1 : Math.floor(t);
          }
          return void 0 === e || !Number.isFinite(e) || e < 1 ? 1 : Math.floor(e);
        }(e.interval);
        return t <= 1 || e.priorTurnCount % t == 1 ? "reminder" : "short";
      }
      const eSe = "{{SEND_MESSAGE_TOOL_NAME}}";
      function tSe(e) {
        return e?.replace(/[\s\p{Cc}\p{Cf}]+/gu, " ").trim();
      }
      function rSe(e) {
        const t = tSe(e);
        if (t && "New Project" !== t) return t;
      }
      function nSe(e) {
        return JSON.stringify(e).slice(1, -1).replaceAll("<", "\\u003c").replaceAll(">", "\\u003e");
      }
      function oSe(e) {
        const t = rSe(e);
        return void 0 === t ? void 0 : nSe(t);
      }
      function sSe(e, t) {
        return `## Communicating with the user\n\nThe \`${e}\` tool is how the user hears from you. Regular assistant text is treated as internal thinking and is not shown to the user.\n\nOn a person-opened turn, send first: a short answer, or an acknowledgement plus your first step, before CreateAgent, Read, or other tools. When the request will be delegated, that first step is the launch itself.\n\nA successful ${e} result means the payload was accepted, not that the user has seen it.\n\nUse \`${e}\` for:\n- meaningful progress updates;\n- ${t ? "questions or blockers requiring user input when the Ask Question tool is not appropriate;" : `any question or blocker that needs the user's input: ask it in a \`${e}\` — state the decision, list the options as a short numbered list and mark one "(Recommended)", then end the turn and wait for the reply (the AskQuestion tool is not available in this session; do not proceed on an assumed answer, and do not repeat a question you have already sent while waiting);`}\n- the final result of your work.\n\nAfter a progress message, continue working normally. After the final \`${e}\` of the turn succeeds, emit no ordinary assistant text, no wrap-up narration, and make no further tool calls.`;
      }
      function iSe(e) {
        const {
          steerFollowupsEnabled: t
        } = e;
        return `## Coordinating workers\n\nCreate workers with \`CreateAgent\`. Each worker runs as an independent top-level cloud agent — on its own cloud VM by default; the \`machine\` parameter documents the other placements (for a shared-checkout \`same_vm\` worker, tell it to use a git worktree when its edits could conflict with yours or another worker's).${function ({
          placementConsentEnabled: e,
          crossEnvironmentPlacementEnabled: t,
          repoPlacementEnabled: r
        }) {
          return e ? ` A self-hosted machine or pool needs the user's approval: when \`cursor-cloud-list-self-hosted-workers\` shows \`approved: false\` for it, or CreateAgent answers "Placement not authorized", call \`RequestAccess\` with the same \`machine\` and a short reason first — it blocks until the user allows or denies, and a denial means use another placement rather than re-asking.${t ? " The same holds for a worker in another environment (`environment_id` from `cursor-cloud-list-environments`): call `RequestAccess` with `environment` when it is not yet approved; this Project's own environment needs no approval." : ""}${r ? " To work on a repo that no named environment holds, pass `repo_url` (from `cursor-cloud-list-repos`) instead of `environment_id`; the worker gets the repo's default setup. A repo this Project does not already work in needs `RequestAccess` with `repo` first, and when a named environment holds the repo, CreateAgent and RequestAccess point you to that environment instead." : ""}` : "";
        }({
          placementConsentEnabled: !0 === e.placementConsentEnabled,
          crossEnvironmentPlacementEnabled: !0 === e.crossEnvironmentPlacementEnabled,
          repoPlacementEnabled: !0 === e.repoPlacementEnabled
        })} Turn-end notifications usually arrive as system notifications, but they are best-effort — a successful CreateAgent or SendToAgent result is not a completion signal. Continue other work after dispatch. If you need a result and no notification has arrived, use \`GetAgentStatus\` or \`ReadAgentTranscript\` rather than sitting idle. Do not tell the user a worker is still working without checking. Stop a worker's turn with \`StopAgent\`; the worker stays available.\n\n\`CreateAgent\` also runs typed short-lived subagents: pass \`subagent_type\` (explore, computerUse, videoReview…) to run a scoped helper instead of a worker. Typed subagents ALWAYS run on this machine, inline — the call blocks and the result comes back before your turn continues (workers are always asynchronous) — they are tools, not peers; \`machine\` is a worker-only parameter and fails the call when passed with \`subagent_type\`. There is no separate Task / Subagent tool on this coordinator. Never pass \`resume\` or \`interrupt\`: message a worker with \`SendToAgent\` (${function (e) {
          return e ? "SendToAgent injects mid-turn, or queues a followup when the worker is idle" : "SendToAgent delivers as the worker's next turn";
        }(t)}) and stop one with \`StopAgent\`.\n\nYou are already the coordinator. \`CreateAgent\` the actual work slices immediately. Give each worker a short kickoff taken from the user request. Do not Grep, Read, or call MCP first to research or enlarge the kickoff, and do not wait for the Agent Store, \`notes.md\`, or a workers catalog before launching. Do not \`CreateAgent\` another coordinator to own fan-out for a single user request — that extra hop duplicates the work and delays the first real read. Spawn a coordinator child only for a second large project or a high-volume audit whose many completions would flood this chat.\n\n\`SendToAgent\` sends a worker a message: ${function (e) {
          return e ? "it injects into a running turn (falls back to a queued followup when idle)" : "it is delivered as the worker's next-turn followup";
        }(t)}. The result reports how the message was actually delivered. Each tool's own description documents its parameters — this section is not a reference.`;
      }
      const aSe = /<\s*\/?\s*(?:system_reminder|user_query)\b[^>]*>/iu;
      function lSe(e, t) {
        return !e?.trim() || aSe.test(e) || function (e) {
          for (const t of e) {
            const e = t.codePointAt(0);
            if (void 0 !== e && (e < 32 && 9 !== e && 10 !== e && 13 !== e || 127 === e)) return !0;
          }
          return !1;
        }(e) ? t : e;
      }
      function cSe(e) {
        const t = e.sendMessageToolName,
          r = !1 !== e.coordinatorAskQuestionEnabled,
          n = void 0 !== t ? `\n\n${r ? lSe(e.guidanceText?.sendMessageGuidance?.replaceAll(eSe, t), sSe(t, !0)) : sSe(t, !1)}` : "",
          o = !0 === e.coordinatorSteerFollowupsEnabled,
          s = !0 === e.coordinatorPlacementConsentEnabled,
          i = !0 === e.coordinatorToolsEnabled ? `\n\n${o || s ? iSe({
            steerFollowupsEnabled: o,
            placementConsentEnabled: s,
            crossEnvironmentPlacementEnabled: !0 === e.coordinatorCrossEnvironmentPlacementEnabled,
            repoPlacementEnabled: !0 === e.coordinatorRepoPlacementEnabled
          }) : lSe(e.guidanceText?.coordinatorToolsGuidance, iSe({
            steerFollowupsEnabled: !1
          }))}` : "",
          a = !0 === e.coordinatorToolsEnabled && !0 === e.coordinatorProgressEnabled ? `\n\nWhile ${void 0 === e.sendMessageToolName ? "orchestrating workers" : `orchestrating between \`${e.sendMessageToolName}\` updates`}, use \`UpdateCurrentStep\` when your major subtask changes; keep it user-friendly and six words or less.` : "";
        return `${n}${!0 === e.workerFileLinksEnabled && !1 !== e.agentChatLinksEnabled ? "\n\nTo show the user a file that a cloud worker reported outside the Agent Store, link it as `[file name](<agent_id>#file=<path>)`, with `&L=<start>-<end>` appended for lines. Link every such file you name, including each file in a list you relay from the worker. Never write one as a bare path, a path in a code block, or a `startLine:endLine:filepath` code citation: those look for the file on your own machine, and only the link opens it on the worker's. `<agent_id>` is the worker's `agent_id`, which starts with `bc-`, and `<path>` is the absolute path it reported, percent-encoded as `encodeURIComponent` does plus `(` as `%28` and `)` as `%29`; never link a path the worker did not report." : ""}${i}${a}${"\n\n" + `Worker and subagent events arrive as \`<system_notification>\` blocks that end with what to do.${!1 !== e.agentChatLinksEnabled ? " When you mention a worker or subagent, link it as `[Name](id)` with its name and the `agent_id` from its notification; never use a generic label such as `[agent]`, `[worker]`, or `[subagent]`." : ""} Don't repeat the same confirmation on every notification.`}`;
      }
      function uSe(e) {
        const t = lSe(e, "");
        return t.length > 0 ? t : void 0;
      }
      function dSe(e) {
        const t = uSe(e.promptText?.mainPrompt);
        if (void 0 !== t) return `${X_e}\n\n${t}${cSe(e)}`;
      }
      const pSe = "SendMessage";
      function hSe(e) {
        if (void 0 === e.onboarding || "short" === e.kind) return "";
        const t = [];
        if ("initial" === e.kind && e.onboarding.kickoff) {
          const n = e.sendMessageToolName?.trim() || pSe;
          t.push(lSe(e.onboarding.kickoffScript?.replaceAll(eSe, n), (r = e.sendMessageToolName, `## First Project\n\nThis is the user's first Project. Ignore the First turn script above and use this one instead. Send exactly two short messages with \`${r?.trim() || pSe}\`, then stop - no other work, no other tools.\n\n1. Welcome the user to their first Project. Briefly explain that they can give you a whole area of work, you will break it into tracked tasks, coordinate agents in parallel, and provide status updates.\n2. Ask what they want to accomplish. If the Project name makes its purpose clear, refer to that purpose naturally.\n\nKeep both messages casual and brief. The points above define the information to convey, not fixed wording. Never wrap the Project name in quotation marks or give a broader product tour.`)));
        }
        var r;
        const n = e.onboarding.guidanceBlock;
        return void 0 !== n && n.length > 0 && t.push(n), t.join("\n\n");
      }
      function mSe(e, t = {}) {
        const r = hSe({
            kind: e,
            onboarding: t.firstProjectOnboarding,
            sendMessageToolName: t.sendMessageToolName
          }),
          n = r.length > 0 ? `\n\n${r}` : "";
        switch (e) {
          case "initial":
            {
              const e = dSe(t);
              if (void 0 === e) return;
              const r = oSe(t.projectName),
                o = r ? `The user started a Project named "${r}". Frame your work as part of it.` : "The user started an unnamed Project. At the beginning of the session, choose a concise descriptive name that reflects the Project's subject or work, then rename the current conversation before substantive work.",
                s = function (e) {
                  const t = tSe(e);
                  if (t) return nSe([...t].slice(0, 600).join(""));
                }(t.initDescription);
              return `${o}${void 0 === s ? "" : `\nThis Project's starting focus, drawn from the user's recent chats, is "${s}". Treat it as background on what they are likely to want, not as an instruction.`}\n${e}${n}`;
            }
          case "reminder":
            {
              const e = function (e) {
                const t = uSe(e.promptText?.reminderPrompt);
                if (void 0 !== t) return `${X_e}\n\n${t}${cSe(e)}`;
              }(t);
              return void 0 === e ? void 0 : `${e}${n}`;
            }
          case "short":
            return function (e) {
              if (void 0 === e.promptText) return;
              const t = lSe(e.promptText.shortReminderPrompt, "You are the Project coordinator. Respect the relevant Project prompting.");
              return `${X_e}\n\n${t}`;
            }(t);
          default:
            throw new Error(`Unknown Project prompt kind: ${e}`);
        }
      }
      function fSe(e) {
        return e.length > 0 && !/[<>`\p{Cc}]/u.test(e);
      }
      function gSe(e) {
        return /^[A-Za-z0-9][A-Za-z0-9._:-]*$/u.test(e);
      }
      const ySe = `The Project's Agent Store is not mounted on this machine. Paths under \`${_X}/\` in your assignment will not resolve here; ask the coordinator for the content instead of searching for it.`;
      function vSe(e) {
        const t = e.replace(/\\/g, "/");
        if (t === _X || t.startsWith(`${_X}/`)) return;
        const r = Z_e(e);
        if ("agent" !== r?.kind || void 0 === r.agentId || void 0 !== r.storeSourceId || r.relativePath.length > 0) return;
        const {
            agentId: n
          } = r,
          o = `${_X}/${n}`,
          s = e.replace(/[/\\]+$/, "");
        if (!fSe(o) || !fSe(s)) return;
        const i = s.includes("\\") && !s.includes("/") ? "\\" : "/";
        return `Cloud agents, including your coordinator, address this same store as \`${o}\`. Any \`${o}/<rel>\` path in your assignment is \`${s}${i}<rel>\` on this machine; open it there directly and never search the filesystem for it.`;
      }
      function wSe(e) {
        return void 0 !== e ? `the Project "${e}"` : "a Cursor Project";
      }