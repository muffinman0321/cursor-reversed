function lb({
        props: e
      }) {
        const t = !0 === e.featureFlags?.dropCustomPromptContext,
          r = e.gitRepos ?? [],
          n = r.length > 0,
          s = e.gitRepoInfoComplete,
          o = e.env?.workspacePaths ?? [],
          {
            globalRules: i,
            agentRequestableRules: a,
            userRules: c,
            skills: l
          } = hb(e.cursorRules, o, e.displayOptions),
          u = e.toolInfo?.allTools?.READ?.name,
          d = e.toolInfo?.allTools?.AWAIT?.name,
          p = e.toolInfo?.allTools?.SHELL?.name,
          m = e.toolInfo?.allTools?.GREP?.name,
          {
            section: h
          } = Y_(e, {
            categorizedRules: {
              globalRules: i,
              agentRequestableRules: a,
              userRules: c,
              skills: l
            },
            readToolName: u,
            awaitToolName: d,
            shellToolName: p,
            grepToolName: m
          }),
          {
            section: f
          } = E_(e, {
            skills: l,
            readToolName: u
          }),
          g = function (e, t) {
            const r = t ?? new Date(),
              n = d_(r, e);
            if (n) return n;
            return d_(r, void 0) || r.toISOString().split("T")[0];
          }(e.env?.timeZone, e.env?.devMockPromptTime?.toDate()),
          y = e.cloudRule?.trim() ?? "",
          w = !0 === e.modelInfo?.isComposerMatterhorn && !0 === e.modelInfo?.isRawTrainingSlug,
          v = w ? [] : (e.mcpInstructions ?? []).filter(e => "string" == typeof e?.instructions && e.instructions.trim().length > 0),
          _ = e.mode === ts.xyI.ASK && (e.enableFilterEditToolsInAskMode ?? !0),
          b = !0 === e.isRootProject && void 0 !== e.mcpMetaToolOptions ? {
            ...e.mcpMetaToolOptions,
            mcpDescriptors: (S = e.mcpMetaToolOptions.mcpDescriptors, S.map(e => new Uc.UC({
              ...e,
              tools: e.tools.filter(t => !al({
                serverIdentifier: e.serverIdentifier,
                toolName: t.toolName
              }))
            })))
          } : e.mcpMetaToolOptions;
        var S;
        const k = !0 === b?.enabled && b.mcpDescriptors.length > 0 && !w && !_,
          I = !0 === e.dsv3 && k && void 0 !== b ? function (e, t) {
            if (0 === e.length) return "";
            const {
              useDynamicToolNamespaces: r
            } = t;
            return uh(t, r ? `Available dynamic tool namespaces:\n\n${dh(e, !0)}` : `Available MCP servers:\n\n${dh(e)}`);
          }(b.mcpDescriptors, {
            discoveryToolName: b.snapshotToolNames?.discoveryToolName ?? "GetMcpTools",
            invocationToolName: b.snapshotToolNames?.invocationToolName ?? "CallMcpTool",
            useDynamicToolNamespaces: b.snapshotToolNames?.useDynamicToolNamespaces ?? !1,
            ...(b.snapshotToolNames?.fetchMcpResourceToolName ? {
              fetchMcpResourceToolName: b.snapshotToolNames.fetchMcpResourceToolName
            } : b.snapshotToolNames?.useDynamicToolNamespaces ? {} : {
              fetchMcpResourceToolName: "FetchMcpResource"
            }),
            ...(b.snapshotToolNames?.listMcpResourcesToolName ? {
              listMcpResourcesToolName: b.snapshotToolNames.listMcpResourcesToolName
            } : {})
          }) : "",
          x = !0 === e.featureFlags?.shiftDsv3McpFilesInstructionsToUserMsg,
          E = !0 === e.dsv3 && x && !w ? fv({
            mode: e.mode,
            enableFilterEditToolsInAskMode: e.enableFilterEditToolsInAskMode,
            mcpFileSystemOptions: e.mcpFileSystemOptions,
            mcpMetaToolOptions: b ? {
              enabled: b.enabled,
              mcpDescriptors: b.mcpDescriptors
            } : void 0,
            featureFlags: e.featureFlags,
            modelInfo: e.modelInfo
          }) : "",
          C = E.length > 0 ? `\n\n${E}` : "",
          T = r.filter(e => !!e.status),
          P = e.userIntentSummary?.trim() ?? "",
          A = !0 === e.displayOptions?.includeOnlyUserInfoAndGitStatus,
          J = !1 !== e.displayOptions?.displayTodaysDate,
          R = !1 !== e.displayOptions?.displayGitRepoStatusLine,
          B = !1 !== e.displayOptions?.displayUnknownWorkspacePath,
          M = !0 === e.useLocalAgentPrompting,
          q = dm(e),
          O = M ? yi.IDE : e.agentType ?? e.displayOptions?.agentType,
          D = e.env?.processWorkingDirectory?.trim() || void 0,
          N = Lh({
            agentPreviewCard: !0 === e.featureFlags?.agentPreviewCard,
            modelInfo: e.modelInfo
          }),
          U = void 0 !== e.designatedBranches && !0 !== e.omitCloudWorkerProcedure && !M && !q && !0 !== e.displayOptions?.computerUseSubagentSurface,
          F = !U && !0 === e.omitCloudWorkerProcedure && !0 === e.startedAsNewProject && void 0 !== e.designatedBranches && !M && !q && !0 !== e.displayOptions?.computerUseSubagentSurface,
          $ = function (e) {
            if (!0 !== e.metaAgentNotesEnabled) return;
            const t = e.agentConversationNotesFolder;
            if (t && t.length > 0) return e.agentConversationNotesFolder;
            const r = e.notesSessionId,
              n = e.env?.projectFolder;
            return r && r.length > 0 && n && n.length > 0 ? (0, Ss.join)(n, "agent-notes", r) : void 0;
          }(e);
        if (A) return Kn(Wn, {
          children: [void 0 !== e.toolInfo?.availableSubagentTypesDescription && Hn(sb, {
            description: e.toolInfo.availableSubagentTypesDescription
          }), void 0 !== e.toolInfo?.availableSubagentModelsDescription && Hn(nb, {
            description: e.toolInfo.availableSubagentModelsDescription
          }), void 0 !== e.env && Hn(h_, {
            env: e.env,
            dsv3: e.dsv3,
            hasGitRepos: n,
            gitRepoInfoComplete: s,
            gitRepos: r,
            todaysDate: g,
            terminalsFolder: e.terminalsFolder,
            agentSharedNotesFolder: e.agentSharedNotesFolder,
            agentConversationNotesFolder: e.agentConversationNotesFolder,
            metaAgentNotesDirectory: $,
            metaAgentNotesEnabled: e.metaAgentNotesEnabled,
            displayTodaysDate: J,
            displayGitRepoStatusLine: R,
            displayUnknownWorkspacePath: B,
            agentStorePathsAdvertisedInPromptEnabled: !0 === e.featureFlags?.agentStorePathsAdvertisedInPrompt
          }), void 0 !== $ && Hn(f_, {
            notesDirectory: $
          }), !1 !== e.displayOptions?.displayGitStatus && T.length > 0 && Hn(y_, {
            gitRepos: r,
            gitReposWithStatus: T,
            initialWorkingDirectory: D,
            agentType: O,
            toolInfo: e.toolInfo
          })]
        });
        const L = !0 === e.displayOptions?.computerUseSubagentSurface,
          j = L || !0 === e.omitCloudWorkerProcedure || "user_info" !== Bw(e) ? void 0 : Mw({
            ...e,
            startedAsNewProject: !0 === e.startedAsNewProject
          }),
          G = void 0 === e.automationInstructions ? void 0 : ii(e.automationInstructions, e.env?.mountedAgentStores ?? []);
        return Kn(Wn, {
          children: [void 0 !== e.env && Hn(h_, {
            env: e.env,
            dsv3: e.dsv3,
            hasGitRepos: n,
            gitRepoInfoComplete: s,
            gitRepos: r,
            todaysDate: g,
            terminalsFolder: e.terminalsFolder,
            agentSharedNotesFolder: e.agentSharedNotesFolder,
            agentConversationNotesFolder: e.agentConversationNotesFolder,
            metaAgentNotesDirectory: $,
            metaAgentNotesEnabled: e.metaAgentNotesEnabled,
            displayTodaysDate: J,
            displayGitRepoStatusLine: R,
            displayUnknownWorkspacePath: B,
            agentStorePathsAdvertisedInPromptEnabled: !0 === e.featureFlags?.agentStorePathsAdvertisedInPrompt
          }), void 0 !== e.memoryContextBlock && Hn("p", {
            children: e.memoryContextBlock
          }), void 0 !== e.namedAgentSelfDocumentBlock && Hn("p", {
            children: e.namedAgentSelfDocumentBlock
          }), void 0 !== $ && Hn(f_, {
            notesDirectory: $
          }), P.length > 0 && Hn(X_, {
            content: P
          }), !1 !== e.displayOptions?.displayGitStatus && T.length > 0 && Hn(y_, {
            gitRepos: r,
            gitReposWithStatus: T,
            initialWorkingDirectory: D,
            agentType: O,
            toolInfo: e.toolInfo
          }), j?.gitAndSubmission, !e.displayOptions?.excludeAgentTranscripts && e.env?.agentTranscriptsFolder && e.displayOptions?.agentType !== yi.BACKGROUND && Hn(w_, {
            agentTranscriptsFolder: e.env.agentTranscriptsFolder,
            agentType: e.displayOptions?.agentType,
            enableAgentChatLinks: !1 !== e.featureFlags?.enableAgentChatLinks
          }), !L && !t && h, !L && void 0 !== e.toolInfo?.availableSubagentTypesDescription && Hn(sb, {
            description: e.toolInfo.availableSubagentTypesDescription
          }), !L && void 0 !== e.toolInfo?.availableSubagentModelsDescription && Hn(nb, {
            description: e.toolInfo.availableSubagentModelsDescription
          }), !L && void 0 !== e.availableSecretsDescription && Hn(ob, {
            description: e.availableSecretsDescription
          }), void 0 !== e.teammatesContextBlock && Hn("p", {
            children: e.teammatesContextBlock
          }), !t && f, !L && y.length > 0 && !0 !== e.useProjectCoordinatorPrompting && Hn(Z_, {
            cloudRuleContent: y
          }), j?.testing, j?.computerUse, U && Hn(If, {
            gitRepos: r,
            designatedBranches: e.designatedBranches,
            startedAsNewProject: !0 === e.startedAsNewProject,
            prsOnlyOnRequest: "self-hosted-bootstrap" === e.repolessPromptVariant,
            newProjectSeededEmptyRoot: !0 === e.newProjectSeededEmptyRoot,
            agentPreviewCard: !0 === e.featureFlags?.agentPreviewCard,
            preferMarkdownPreviewLink: "markdown-link" === N,
            skipPreviewScreenshot: $h(e.modelInfo) && e.backgroundAgentSource !== qo._bo.IOS_APP,
            agentPreviewCardXmllint: !0 === e.featureFlags?.agentPreviewCardXmllint,
            branchPrefix: e.branchPrefix,
            branchSuffix: e.branchSuffix,
            preferCurrentBranchInMultiPrMode: e.preferCurrentBranchInMultiPrMode,
            allowMultipleBranches: e.featureFlags?.backgroundComposerMultiPrs ?? !1,
            toolInfo: e.toolInfo,
            staleBuildGitRefs: e.featureFlags?.cloudAgentStaleBuildGitRefs,
            pushAfterTesting: !0 === e.featureFlags?.cloudAgentPushAfterTesting
          }), F && Hn("section", {
            title: "new_project_from_scratch",
            children: Hn(kf, {
              agentPreviewCard: !0 === e.featureFlags?.agentPreviewCard,
              preferMarkdownPreviewLink: "markdown-link" === N,
              skipPreviewScreenshot: $h(e.modelInfo) && e.backgroundAgentSource !== qo._bo.IOS_APP,
              agentPreviewCardXmllint: !0 === e.featureFlags?.agentPreviewCardXmllint,
              seededEmptyRoot: !0 === e.newProjectSeededEmptyRoot,
              sendMessageToolName: e.toolInfo?.allTools.SEND_MESSAGE?.name
            })
          }), !L && !t && C, !L && !t && I.length > 0 && I, !L && !t && k && !0 !== e.dsv3 && void 0 !== b && Hn(rb, {
            mcpMetaToolOptions: b,
            mcpInfoComplete: e.mcpInfoComplete
          }), !L && !t && !e.skipMcpInstructions && v.length > 0 && Hn(Q_, {
            mcpEntries: v
          }), e.hooksAdditionalContext && e.hooksAdditionalContext.trim().length > 0 && Hn(eb, {
            content: e.hooksAdditionalContext
          }), void 0 !== G && G.trim().length > 0 && Hn(tb, {
            content: G
          })]
        });
      }
      const ub = e => es(Hn(lb, {
          props: e
        })),
        db = new Jw.q({
          max: 4096,
          maxSize: 33554432,
          sizeCalculation: (e, t) => Math.max(1, t.length)
        });
      function pb(e) {
        try {
          return !0 === (0, H.be)(e).data?.["disable-model-invocation"];
        } catch {
          return !1;
        }
      }
      function mb(e, t) {
        const r = e.content;
        if (!r) return !1;
        if (!t) return pb(r);
        const n = db.get(r);
        if (void 0 !== n) return n;
        const s = pb(r);
        return db.set(r, s), s;
      }
      function hb(e, t, r) {
        return fb(e, t, r?.agentType, !0 === r?.cacheDisableModelInvocation ? {
          cacheDisableModelInvocation: !0
        } : void 0);
      }
      function fb(e, t = [], r, n) {
        const s = !0 === n?.cacheDisableModelInvocation,
          o = mv(e, r),
          i = [],
          a = [],
          c = [],
          l = [];
        for (const e of o) {
          Yv(e.fullPath) ? "global" === e.type?.type.case ? i.push(e) : mb(e, s) || l.push(e) : e.source !== Aw.gv.USER ? e.source !== Aw.gv.TEAM ? "manuallyAttached" !== e.type?.type.case && ("global" === e.type?.type.case ? rv(e, t) ? a.push(e) : i.push(e) : a.push(e)) : "fileGlobbed" !== e.type?.type.case && i.push(e) : c.push(e);
        }
        return {
          globalRules: i,
          agentRequestableRules: a,
          userRules: c,
          skills: l
        };
      }
      (0, u.h)("@anysphere/agent:mode-processing");
      function gb(e) {
        switch (e) {
          case "agent":
            return ts.xyI.AGENT;
          case "chat":
            return ts.xyI.ASK;
          case "plan":
            return ts.xyI.PLAN;
          case "debug":
            return ts.xyI.DEBUG;
          case "triage":
            return ts.xyI.TRIAGE;
          case "multitask":
            return ts.xyI.MULTITASK;
          default:
            return;
        }
      }
      function yb(e) {
        switch (e) {
          case ts.xyI.AGENT:
            return "agent";
          case ts.xyI.ASK:
            return "chat";
          case ts.xyI.PLAN:
            return "plan";
          case ts.xyI.DEBUG:
            return "debug";
          case ts.xyI.TRIAGE:
            return "triage";
          case ts.xyI.MULTITASK:
            return "multitask";
          default:
            return "agent";
        }
      }
      function wb(e, t) {
        return void 0 !== t && t !== ts.xyI.UNSPECIFIED ? t : void 0 !== e && e !== ts.xyI.UNSPECIFIED ? e : ts.xyI.AGENT;
      }
      function vb(e, t, r, n, s) {
        const o = s?.isUserTurn ?? !0,
          i = void 0 !== n && n !== e,
          a = void 0 !== n && n !== ts.xyI.UNSPECIFIED && n === ts.xyI.MULTITASK && e !== ts.xyI.MULTITASK ? `<system_reminder>\n${Pw()}\n</system_reminder>` : "";
        let c = "";
        switch (e) {
          case ts.xyI.AGENT:
          case ts.xyI.UNSPECIFIED:
            break;
          case ts.xyI.PLAN:
            c = t.planSystemReminderGenerator(n);
            break;
          case ts.xyI.ASK:
            c = t.askSystemReminderGenerator({
              prevTurnMode: n,
              requestContext: r
            });
            break;
          case ts.xyI.DEBUG:
            c = t.debugSystemReminderGenerator(r.debugModeConfig, o ? n !== ts.xyI.DEBUG : void 0 !== r.debugModeConfig);
            break;
          case ts.xyI.TRIAGE:
            c = t.triageSystemReminderGenerator(n);
            break;
          case ts.xyI.MULTITASK:
            if (!o) break;
            if (n === ts.xyI.MULTITASK) {
              c = function (e = {}) {
                return `<system_reminder>\n${Tw(e)}\n</system_reminder>`;
              }({
                modelInfo: t.modelInfo
              });
              break;
            }
            c = `<system_reminder>\n${Cw(void 0 !== t.modelInfo ? ao(t.modelInfo) : "Task", {
              ignoreGptPersistenceInstructions: bm(t.modelInfo),
              modelInfo: t.modelInfo
            })}\n</system_reminder>`;
            break;
        }
        const l = [a, c].filter(Boolean).join("\n\n");
        if (i) {
          const r = function ({
            currentMode: e,
            targetModes: t,
            fromModes: r
          }) {
            return `<system_reminder>\n${Hf(e)}\n</system_reminder>`;
          }({
            currentMode: yb(e),
            targetModes: t.switchModeToolConfig?.targetModes,
            fromModes: t.switchModeToolConfig?.fromModes
          });
          return l ? `${r}\n\n${l}` : r;
        }
        return l;
      }
      function _b(...e) {
        return e.filter(Boolean).join("\n\n");
      }
      function bb(e) {
        return e.map(e => e.trim()).filter(e => e.length > 0).slice().sort((e, t) => e.localeCompare(t));
      }
      function Sb(e) {
        return 0 === e.length ? "none" : e.join(", ");
      }
      function kb(e, t, r, n, s) {
        if (void 0 === r) return "";
        const o = bb(r),
          i = bb(t);
        if (o.length === i.length && o.every((e, t) => e === i[t])) return "";
        let a = "";
        a = 1 === i.length && (0, Iw.kM)(i[0]) ? ` ${c_}` : " Your workspace path has changed, and all future edits should be performed in the new workspace folders.";
        const c = function (e, t) {
          return t === yi.BACKGROUND && void 0 !== e && e !== yi.BACKGROUND ? "\n\nYou are now operating as an agent locally on the user's machine. Git commit and push commands should be carried out only when requested by the user (or as required by user rules / skills)." : e === yi.BACKGROUND && void 0 !== t && t !== yi.BACKGROUND ? "\n\nYou are now operating as a cloud agent on a remote machine. Manage your own Git state according to your Git instructions." : "";
        }(n, s);
        return `<system_reminder>\nWorkspace folders changed from ${Sb(o)} to ${Sb(i)}.${a}${c}\n</system_reminder>`;
      }
      const Ib = "projectSendMessageRequestBoundary",
        xb = "projectSendMessageReminder";
      function Eb(e) {
        const t = e.providerOptions?.cursor;
        if (null !== t && "object" == typeof t && !Array.isArray(t)) return {
          [Ib]: !0 === t[Ib],
          [xb]: !0 === t[xb]
        };
      }
      function Cb(e) {
        for (let t = e.length - 1; t >= 0; t -= 1) {
          const r = Eb(e[t]);
          if (!0 === r?.[xb]) return !0;
          if (!0 === r?.[Ib]) return !1;
        }
        return !1;
      }
      function Tb(e = "<system_reminder>Your response was not visible to the user. Call SendMessage to send a user-visible update or final response.</system_reminder>") {
        return {
          role: "user",
          content: e,
          providerOptions: {
            cursor: {
              [xb]: !0
            }
          }
        };
      }
      const Pb = new Set([ti.EJ, ti.OE]),
        Ab = ti.f.replace(/^\/+/, ""),
        Jb = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/i,
        Rb = /:(\d+)(?::\d+|\s*-\s*(\d+))?$/;
      function Bb(e) {
        return e.trim().replace(/\\/g, "/");
      }
      function Mb(e, t) {
        const r = `${ti.f}/`;
        if (e !== ti.f && !e.startsWith(r)) return;
        const n = e === ti.f ? "" : e.slice(r.length),
          {
            mountKey: s,
            relativePath: o,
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
        if (0 === s.length) return;
        const a = function (e) {
          return "team" === e ? {
            kind: "team"
          } : "user" === e ? {
            kind: "user"
          } : "self" === e ? {
            kind: "agent"
          } : (0, ti.v8)(e) ? {
            kind: "agent",
            agentId: e
          } : void 0;
        }(s);
        return void 0 !== a ? {
          ...a,
          relativePath: o,
          trailingSeparator: i,
          lineSuffix: t
        } : void 0;
      }
      function qb(e, t) {
        const r = e.split("/").filter(e => e.length > 0),
          n = r.findIndex(e => Pb.has(e));
        if (n < 0 || n + 2 >= r.length) return;
        const s = r[n + 1];
        if (void 0 === s || "files" !== r[n + 2]) return;
        const o = r.slice(n + 3),
          i = e.endsWith("/");
        if ("subagents" === o[0] && void 0 !== o[1]) return {
          kind: "agent",
          agentId: o[1],
          relativePath: o.slice(2).join("/"),
          storeRelativePath: o.join("/"),
          storeSourceId: s,
          trailingSeparator: i,
          lineSuffix: t
        };
        const a = function (e) {
          return void 0 !== (0, ti.Z6)(e) ? {
            kind: "user"
          } : void 0 !== (0, ti.ZJ)(e) ? {
            kind: "team"
          } : (0, ti.v8)(e) ? {
            kind: "agent",
            agentId: e
          } : void 0;
        }(s);
        return void 0 !== a ? {
          ...a,
          relativePath: o.join("/"),
          trailingSeparator: i,
          lineSuffix: t
        } : void 0;
      }
      function Ob(e) {
        if (!function (e) {
          const t = Bb(e);
          return t.includes(Ab) || t.includes(ti.EJ) || t.includes(ti.OE);
        }(e)) return;
        const t = Bb(e);
        if (!t) return;
        const {
          path: r,
          lineSuffix: n
        } = function (e) {
          const t = Jb.exec(e);
          if (t) return {
            path: e.slice(0, t.index),
            lineSuffix: e.slice(t.index)
          };
          const r = Rb.exec(e);
          return r ? {
            path: e.slice(0, r.index),
            lineSuffix: e.slice(r.index)
          } : {
            path: e,
            lineSuffix: ""
          };
        }(t);
        return r ? Mb(r, n) ?? qb(r, n) : void 0;
      }
      const Db = "These instructions bind only this root Project conversation. A delegated child that inherits them follows its own assignment and does not take on the Project role.";
      function Nb(e) {
        const t = function (e) {
          if ("string" == typeof e) {
            const t = Number(e);
            return !Number.isFinite(t) || t < 1 ? 1 : Math.floor(t);
          }
          return void 0 === e || !Number.isFinite(e) || e < 1 ? 1 : Math.floor(e);
        }(e.interval);
        return t <= 1 || e.priorTurnCount % t == 1 ? "reminder" : "short";
      }
      const Ub = "{{SEND_MESSAGE_TOOL_NAME}}";
      function Fb(e) {
        return e?.replace(/[\s\p{Cc}\p{Cf}]+/gu, " ").trim();
      }
      function $b(e) {
        const t = Fb(e);
        if (t && "New Project" !== t) return t;
      }
      function Lb(e) {
        return JSON.stringify(e).slice(1, -1).replaceAll("<", "\\u003c").replaceAll(">", "\\u003e");
      }
      function jb(e) {
        const t = $b(e);
        return void 0 === t ? void 0 : Lb(t);
      }
      function Gb(e, t) {
        return `## Communicating with the user\n\nThe \`${e}\` tool is how the user hears from you. Regular assistant text is treated as internal thinking and is not shown to the user.\n\nOn a person-opened turn, send first: a short answer, or an acknowledgement plus your first step, before CreateAgent, Read, or other tools. When the request will be delegated, that first step is the launch itself.\n\nA successful ${e} result means the payload was accepted, not that the user has seen it.\n\nUse \`${e}\` for:\n- meaningful progress updates;\n- ${t ? "questions or blockers requiring user input when the Ask Question tool is not appropriate;" : `any question or blocker that needs the user's input: ask it in a \`${e}\` — state the decision, list the options as a short numbered list and mark one "(Recommended)", then end the turn and wait for the reply (the AskQuestion tool is not available in this session; do not proceed on an assumed answer, and do not repeat a question you have already sent while waiting);`}\n- the final result of your work.\n\nAfter a progress message, continue working normally. After the final \`${e}\` of the turn succeeds, emit no ordinary assistant text, no wrap-up narration, and make no further tool calls.`;
      }
      function zb(e) {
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
      const Hb = /<\s*\/?\s*(?:system_reminder|user_query)\b[^>]*>/iu;
      function Wb(e, t) {
        return !e?.trim() || Hb.test(e) || function (e) {
          for (const t of e) {
            const e = t.codePointAt(0);
            if (void 0 !== e && (e < 32 && 9 !== e && 10 !== e && 13 !== e || 127 === e)) return !0;
          }
          return !1;
        }(e) ? t : e;
      }
      function Kb(e) {
        const t = e.sendMessageToolName,
          r = !1 !== e.coordinatorAskQuestionEnabled,
          n = void 0 !== t ? `\n\n${r ? Wb(e.guidanceText?.sendMessageGuidance?.replaceAll(Ub, t), Gb(t, !0)) : Gb(t, !1)}` : "",
          s = !0 === e.coordinatorSteerFollowupsEnabled,
          o = !0 === e.coordinatorPlacementConsentEnabled,
          i = !0 === e.coordinatorToolsEnabled ? `\n\n${s || o ? zb({
            steerFollowupsEnabled: s,
            placementConsentEnabled: o,
            crossEnvironmentPlacementEnabled: !0 === e.coordinatorCrossEnvironmentPlacementEnabled,
            repoPlacementEnabled: !0 === e.coordinatorRepoPlacementEnabled
          }) : Wb(e.guidanceText?.coordinatorToolsGuidance, zb({
            steerFollowupsEnabled: !1
          }))}` : "",
          a = !0 === e.coordinatorToolsEnabled && !0 === e.coordinatorProgressEnabled ? `\n\nWhile ${void 0 === e.sendMessageToolName ? "orchestrating workers" : `orchestrating between \`${e.sendMessageToolName}\` updates`}, use \`UpdateCurrentStep\` when your major subtask changes; keep it user-friendly and six words or less.` : "";
        return `${n}${!0 === e.workerFileLinksEnabled && !1 !== e.agentChatLinksEnabled ? "\n\nTo show the user a file that a cloud worker reported outside the Agent Store, link it as `[file name](<agent_id>#file=<path>)`, with `&L=<start>-<end>` appended for lines. Link every such file you name, including each file in a list you relay from the worker. Never write one as a bare path, a path in a code block, or a `startLine:endLine:filepath` code citation: those look for the file on your own machine, and only the link opens it on the worker's. `<agent_id>` is the worker's `agent_id`, which starts with `bc-`, and `<path>` is the absolute path it reported, percent-encoded as `encodeURIComponent` does plus `(` as `%28` and `)` as `%29`; never link a path the worker did not report." : ""}${i}${a}${"\n\n" + `Worker and subagent events arrive as \`<system_notification>\` blocks that end with what to do.${!1 !== e.agentChatLinksEnabled ? " When you mention a worker or subagent, link it as `[Name](id)` with its name and the `agent_id` from its notification; never use a generic label such as `[agent]`, `[worker]`, or `[subagent]`." : ""} Don't repeat the same confirmation on every notification.`}`;
      }
      function Vb(e) {
        const t = Wb(e, "");
        return t.length > 0 ? t : void 0;
      }
      function Yb(e) {
        const t = Vb(e.promptText?.mainPrompt);
        if (void 0 !== t) return `${Db}\n\n${t}${Kb(e)}`;
      }
      const Zb = "SendMessage";
      function Qb(e) {
        if (void 0 === e.onboarding || "short" === e.kind) return "";
        const t = [];
        if ("initial" === e.kind && e.onboarding.kickoff) {
          const n = e.sendMessageToolName?.trim() || Zb;
          t.push(Wb(e.onboarding.kickoffScript?.replaceAll(Ub, n), (r = e.sendMessageToolName, `## First Project\n\nThis is the user's first Project. Ignore the First turn script above and use this one instead. Send exactly two short messages with \`${r?.trim() || Zb}\`, then stop - no other work, no other tools.\n\n1. Welcome the user to their first Project. Briefly explain that they can give you a whole area of work, you will break it into tracked tasks, coordinate agents in parallel, and provide status updates.\n2. Ask what they want to accomplish. If the Project name makes its purpose clear, refer to that purpose naturally.\n\nKeep both messages casual and brief. The points above define the information to convey, not fixed wording. Never wrap the Project name in quotation marks or give a broader product tour.`)));
        }
        var r;
        const n = e.onboarding.guidanceBlock;
        return void 0 !== n && n.length > 0 && t.push(n), t.join("\n\n");
      }
      function Xb(e, t = {}) {
        const r = Qb({
            kind: e,
            onboarding: t.firstProjectOnboarding,
            sendMessageToolName: t.sendMessageToolName
          }),
          n = r.length > 0 ? `\n\n${r}` : "";
        switch (e) {
          case "initial":
            {
              const e = Yb(t);
              if (void 0 === e) return;
              const r = jb(t.projectName),
                s = r ? `The user started a Project named "${r}". Frame your work as part of it.` : "The user started an unnamed Project. At the beginning of the session, choose a concise descriptive name that reflects the Project's subject or work, then rename the current conversation before substantive work.",
                o = function (e) {
                  const t = Fb(e);
                  if (t) return Lb([...t].slice(0, 600).join(""));
                }(t.initDescription);
              return `${s}${void 0 === o ? "" : `\nThis Project's starting focus, drawn from the user's recent chats, is "${o}". Treat it as background on what they are likely to want, not as an instruction.`}\n${e}${n}`;
            }
          case "reminder":
            {
              const e = function (e) {
                const t = Vb(e.promptText?.reminderPrompt);
                if (void 0 !== t) return `${Db}\n\n${t}${Kb(e)}`;
              }(t);
              return void 0 === e ? void 0 : `${e}${n}`;
            }
          case "short":
            return function (e) {
              if (void 0 === e.promptText) return;
              const t = Wb(e.promptText.shortReminderPrompt, "You are the Project coordinator. Respect the relevant Project prompting.");
              return `${Db}\n\n${t}`;
            }(t);
          default:
            throw new Error(`Unknown Project prompt kind: ${e}`);
        }
      }
      function eS(e) {
        return e.length > 0 && !/[<>`\p{Cc}]/u.test(e);
      }
      function tS(e) {
        return /^[A-Za-z0-9][A-Za-z0-9._:-]*$/u.test(e);
      }
      const rS = `The Project's Agent Store is not mounted on this machine. Paths under \`${ti.f}/\` in your assignment will not resolve here; ask the coordinator for the content instead of searching for it.`;
      function nS(e) {
        const t = e.replace(/\\/g, "/");
        if (t === ti.f || t.startsWith(`${ti.f}/`)) return;
        const r = Ob(e);
        if ("agent" !== r?.kind || void 0 === r.agentId || void 0 !== r.storeSourceId || r.relativePath.length > 0) return;
        const {
            agentId: n
          } = r,
          s = `${ti.f}/${n}`,
          o = e.replace(/[/\\]+$/, "");
        if (!eS(s) || !eS(o)) return;
        const i = o.includes("\\") && !o.includes("/") ? "\\" : "/";
        return `Cloud agents, including your coordinator, address this same store as \`${s}\`. Any \`${s}/<rel>\` path in your assignment is \`${o}${i}<rel>\` on this machine; open it there directly and never search the filesystem for it.`;
      }
      function sS(e) {
        return void 0 !== e ? `the Project "${e}"` : "a Cursor Project";
      }