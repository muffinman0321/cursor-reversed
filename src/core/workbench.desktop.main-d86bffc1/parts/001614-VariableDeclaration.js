var G3n,
  S0t,
  k0t,
  YXi,
  j3n,
  Myo,
  Dyo,
  Pyo,
  XXi,
  ZXi,
  V3n,
  Edh,
  Idh,
  xdh,
  Adh,
  QXi,
  JXi,
  y7e,
  eZi,
  Lyo,
  Os_,
  tZi,
  UVt,
  $Vt = W({
    "reactiveStorageService.js"() {
      "use strict";

      I(), ti(), zy(), Ve(), RA(), Su(), we(), Vn(), aZ(), Ls_(), sd(), G3n = "https://cursor.com", S0t = "https://api2.cursor.sh", k0t = "https://api3.cursor.sh", YXi = "https://api4.cursor.sh", j3n = "https://api4.cursor.sh", Myo = "https://api3.cursor.sh", Dyo = "https://repo42.cursor.sh", Pyo = "https://api.origin.cursor.com", XXi = "https://api.origin-staging.cursor.com", ZXi = "https://agent.api5.cursor.sh", V3n = "https://agentn.api5.cursor.sh", Edh = "https://agent-gcpp-uswest.api5.cursor.sh", Idh = "https://agentn-gcpp-uswest.api5.cursor.sh", xdh = "https://agentn-gcpp-eucentral.api5.cursor.sh", Adh = "https://agentn-gcpp-apsoutheast.api5.cursor.sh", QXi = "KbZUR41cY7W6zRSdpSUJ7I7mLYBKOCmB", JXi = "prod.authentication.cursor.sh", y7e = {
        composer: {
          defaultModel: "default",
          fallbackModels: [],
          bestOfNDefaultModels: ["composer-1", "claude-4.5-opus-high", "gpt-5.3-codex-high"]
        },
        cmdK: {
          defaultModel: "default",
          fallbackModels: [],
          bestOfNDefaultModels: []
        },
        backgroundComposer: {
          defaultModel: "default",
          fallbackModels: [],
          bestOfNDefaultModels: []
        },
        planExecution: {
          defaultModel: "default",
          fallbackModels: [],
          bestOfNDefaultModels: []
        },
        spec: {
          defaultModel: "default",
          fallbackModels: [],
          bestOfNDefaultModels: []
        },
        deepSearch: {
          defaultModel: "default",
          fallbackModels: [],
          bestOfNDefaultModels: []
        },
        quickAgent: {
          defaultModel: "default",
          fallbackModels: [],
          bestOfNDefaultModels: []
        }
      }, eZi = {
        composerState: {
          ...bF
        },
        mcpServers: [],
        mcpDisabledTools: [],
        availableDefaultModels2: rQs(),
        featureModelConfigs: y7e,
        backgroundComposerState: {},
        dialogDontAskAgainPreferences: {},
        cursorIgnore: {
          hierarchicalEnabled: !1,
          ignoreSymlinks: !1
        },
        teamAdminSettings: {
          cursorIgnore: {
            hierarchicalEnabled: !1,
            ignoreSymlinks: !1
          },
          extensionSigningSettings: {
            verificationEnabled: !1
          },
          extensionInstallCooldownSettings: {
            cooldownHours: 0
          }
        },
        shouldShowViewZoneWhenPreviewBoxIsClipped6: !1,
        cppModelsState: pUu,
        aiSettings: {
          modelConfig: {
            "cmd-k": {
              modelName: "default",
              maxMode: !1,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            },
            composer: {
              modelName: "default",
              maxMode: !1,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            },
            "background-composer": {
              modelName: "default",
              maxMode: !0,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            },
            "composer-ensemble": {
              modelName: "default",
              maxMode: !1,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            },
            "plan-execution": {
              modelName: "default",
              maxMode: !1,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            },
            spec: {
              modelName: "default",
              maxMode: !1,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            },
            "deep-search": {
              modelName: "default",
              maxMode: !1,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            },
            "quick-agent": {
              modelName: "default",
              maxMode: !1,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            }
          },
          modelsWithNoDefaultSwitch: [],
          modelDefaultSwitchOnNewChat: !1,
          completedModelMigrations: [],
          modelOverrideEnabled: [],
          modelOverrideDisabled: []
        },
        authenticationSettings: {
          githubLoggedIn: !1
        },
        cursorCreds: {
          websiteUrl: G3n,
          backendUrl: S0t,
          authClientId: QXi,
          authDomain: JXi,
          repoBackendUrl: Dyo,
          telemBackendUrl: k0t,
          cmdkBackendUrl: Myo,
          geoCppBackendUrl: YXi,
          cppConfigBackendUrl: j3n,
          originBackendUrl: Pyo,
          bcProxyUrl: S0t,
          agentBackendUrlPrivacy: {
            default: ZXi
          },
          agentBackendUrlNonPrivacy: {
            default: V3n
          },
          credentialsDisplayName: "Prod"
        },
        cmdLineHookState: {
          ignored: !1,
          timesShown: 0
        },
        shouldOnlyImportOnAccept: !0,
        cppAutoImportDecorationStyle: "squiggle",
        newUserData: {
          toolUsageCount: {
            plainChat: "legacy",
            contextChat: "legacy",
            intentChat: "legacy"
          }
        },
        azureState: {
          useAzure: !1
        },
        personalDocs: [],
        cppInCmdF: !0,
        cppTriggerInComments: !0,
        cppShowWhitespaceOnlyChanges: !1,
        cppEnabled: !0,
        cppConfig: void 0,
        haveNotImportedFromVSC: !1,
        shouldAutoParseCmdKLinks: !1,
        isFileSyncClientEnabled: !0,
        membershipType: void 0,
        fastApplyModelType: Oro.DEFAULT,
        explicitlyEnableSemanticSearch: !1,
        backgroundComposerEnv: "prod",
        preferredEmbeddingModel: eL.UNSPECIFIED,
        oneTimeSettings: {
          shouldDisableGithubCopilot: !0,
          hasAcceptedMaxModeConfirmation: !1
        },
        eligibleForSnippetLearning: !1,
        goneThroughCodeSnippetOnboarding: !1,
        goneThroughCodeSnippetChangeManagement: !1,
        hasResetModelOnce: !1,
        systemNotificationsEnabled: !0,
        rpcFileLoggerEnabled: !1,
        rpcFileLoggerFolder: ""
      }, Lyo = [(e, t) => t.isBashMode2 === !0 ? (delete t.isBashMode2, {
        ...t,
        isInterpreterMode: !0
      }) : t, (e, t) => t.cursorCreds?.cppBackendUrl === void 0 ? {
        ...t,
        cursorCreds: {
          ...(t.cursorCreds ?? {}),
          cppBackendUrl: k0t
        }
      } : t, (e, t) => (t.cppEnabled === void 0 && (t.cppEnabled = !0), t), (e, t) => {
        if (!t.personalDocs || t.personalDocs.length === 0) return t;
        if (t.personalDocs.some(i => i.numPages === void 0)) {
          const i = t.personalDocs.map(r => {
            const s = r.pages?.length ?? 0;
            return {
              ...r,
              pages: [...(r.pages ?? []).slice(0, 10)],
              numPages: s
            };
          });
          return {
            ...t,
            personalDocs: i
          };
        }
        return t;
      }, gUu.bind(null, -1), (e, t) => {
        const n = e.get(_n),
          i = n.get("cursor/initialModelState", -1) !== void 0;
        if (t.aiSettings === void 0) return i || Lv(n, "initialModelState", "pending"), t;
        const r = t.aiSettings.initialModelState;
        return i || Lv(n, "initialModelState", r === "pending" || r === "applied" ? r : "applied"), delete t.aiSettings.initialModelState, t;
      }, (e, t) => {
        const n = t.composerState ?? {};
        return n.maxOpenTabsMode === void 0 ? {
          ...t,
          composerState: {
            ...n,
            maxOpenTabsMode: "custom",
            maxOpenTabsCustomValue: void 0
          }
        } : t;
      }, (e, t) => (t.systemNotificationsEnabled === void 0 && (t.systemNotificationsEnabled = !0), t), (e, t) => {
        const n = t.composerState ?? {};
        if (n.modes4 && Array.isArray(n.modes4)) {
          const i = n.modes4.map(r => {
            if (typeof r == "object" && r && "id" in r && "icon" in r) {
              const s = r,
                o = {
                  agent: "infinity",
                  "review-edits": "targetTwo",
                  chat: "chat",
                  background: "cloudUpload",
                  plan: "todos"
                };
              if (o[s.id] && s.icon !== o[s.id]) return {
                ...s,
                icon: o[s.id]
              };
            }
            return r;
          });
          return {
            ...t,
            composerState: {
              ...n,
              modes4: i
            }
          };
        }
        return t;
      }, (e, t) => {
        const n = t.composerState ?? {};
        if (n.modes4 && Array.isArray(n.modes4) && !n.modes4.some(r => typeof r == "object" && r && "id" in r && r.id === "debug")) {
          const r = bF.modes4?.find(s => s.id === "debug");
          if (r) return {
            ...t,
            composerState: {
              ...n,
              modes4: [...n.modes4, r]
            }
          };
        }
        return t;
      }, (e, t) => {
        const n = t.composerState ?? {};
        if (n.modes4 && Array.isArray(n.modes4) && !n.modes4.some(r => typeof r == "object" && r && "id" in r && r.id === "multitask")) {
          const r = bF.modes4?.find(s => s.id === "multitask");
          if (r) return {
            ...t,
            composerState: {
              ...n,
              modes4: [...n.modes4, r]
            }
          };
        }
        return t;
      }, (e, t) => {
        const n = t.cursorCreds;
        if (!n) return t;
        let i = !1;
        const r = {
          ...n
        };
        if (typeof n.agentBackendUrlPrivacy == "string") {
          const s = n.agentBackendUrlPrivacy;
          r.agentBackendUrlPrivacy = {
            default: s
          }, i = !0;
        }
        if (typeof n.agentBackendUrlNonPrivacy == "string") {
          const s = n.agentBackendUrlNonPrivacy;
          r.agentBackendUrlNonPrivacy = {
            default: s
          }, i = !0;
        }
        return i ? {
          ...t,
          cursorCreds: r
        } : t;
      }, (e, t) => {
        const n = t.cursorCreds;
        return n && n.credentialsDisplayName === "Prod (us-west-1 agent)" ? {
          ...t,
          cursorCreds: {
            ...n,
            credentialsDisplayName: "Prod",
            agentBackendUrlPrivacy: {
              default: ZXi
            },
            agentBackendUrlNonPrivacy: {
              default: V3n
            }
          }
        } : t;
      }, (e, t) => {
        const n = t.cursorCreds;
        if (!n) return t;
        let i = !1;
        const r = {
          ...n
        };
        (n.credentialsDisplayName === "Prod (eu-central-1 agent)" || n.credentialsDisplayName === "Prod (ap-southeast-1 agent)") && (r.credentialsDisplayName = "Prod", i = !0);
        const s = (u, h, p) => {
            if (!u || typeof u != "object") return {
              changed: !1,
              normalized: u
            };
            const g = Object.keys(u).some(w => w !== "default"),
              f = u.default ?? Object.values(u)[0] ?? h,
              v = p.has(f) ? h : f,
              b = {
                default: v
              };
            return {
              changed: g || u.default !== v || Object.keys(u).length !== 1,
              normalized: b
            };
          },
          o = new Set([Edh]),
          a = new Set([Idh, xdh, Adh]),
          c = s(n.agentBackendUrlPrivacy, ZXi, o);
        c.changed && (r.agentBackendUrlPrivacy = c.normalized, i = !0);
        const l = s(n.agentBackendUrlNonPrivacy, V3n, a);
        return l.changed && l.normalized && (r.agentBackendUrlNonPrivacy = l.normalized, i = !0), i ? {
          ...t,
          cursorCreds: r
        } : t;
      }, (e, t) => t.openAIBaseUrl === void 0 || t.openAIBaseUrl === "" ? {
        ...t,
        openAIBaseUrl: null
      } : t, (e, t) => t.rpcFileLoggerFolder === void 0 ? {
        ...t,
        rpcFileLoggerFolder: ""
      } : t, (e, t) => (t.privateInferenceCatalog !== void 0 && (t.availableDefaultModels2 = rQs()), delete t.privateInferenceCatalog, t)], Os_ = [(e, t) => !t.tasksData || !t.tasksData.tasksDataSchemaVersion ? {
        ...t,
        tasksData: INIT_WORKSPACE_USER_PERSISTENT_STORAGE.tasksData
      } : t, (e, t) => {
        if (t.tasksData && t.tasksData.tasks && Array.isArray(t.tasksData.tasks)) {
          const n = t.tasksData.tasks.map(i => typeof i == "object" && i && "type" in i && i.type === "started" ? {
            ...i,
            SPECIAL_KEY_doNotPersist: !1
          } : i);
          return {
            ...t,
            tasksData: {
              ...t.tasksData,
              tasks: n
            }
          };
        }
        return t;
      }, (e, t) => !t.onboardingMetadata || !t.onboardingMetadata.shouldAskToIndex ? {
        ...t,
        onboardingMetadata: {
          shouldAskToIndex: !0
        }
      } : t, (e, t) => (BVt({
        origObject: t,
        pathToKey: ["persistentChatMetadata", Dbe.array, "injectedContext", "usedCodebase", "fileResults", Dbe.array, "file"],
        keyToRemove: "contents"
      }), BVt({
        origObject: t,
        pathToKey: ["persistentChatMetadata", Dbe.array, "injectedContext", "usedCodebase", "codeResults", Dbe.array, "codeBlock"],
        keyToRemove: "fileContents"
      }), KXi({
        origObject: t,
        pathToKey: ["persistentChatMetadata", Dbe.array, "injectedContext", "usedCurrentFile"],
        keyToKeep: "relativeFilePath"
      }), BVt({
        origObject: t,
        pathToKey: ["persistentChatMetadata", Dbe.array, "predictedContext", "usedCodebase", "fileResults", Dbe.array, "file"],
        keyToRemove: "contents"
      }), BVt({
        origObject: t,
        pathToKey: ["persistentChatMetadata", Dbe.array, "predictedContext", "usedCodebase", "codeResults", Dbe.array, "codeBlock"],
        keyToRemove: "fileContents"
      }), KXi({
        origObject: t,
        pathToKey: ["persistentChatMetadata", Dbe.array, "predictedContext", "usedCurrentFile"],
        keyToKeep: "relativeFilePath"
      }), t), gUu.bind(null, 1)], tZi = class extends Ee {
        constructor(e) {
          super(), this.owner = {
            context: null,
            owner: null,
            owned: null,
            cleanups: null
          };
        }
        dispose() {
          super.dispose(), t6e(this.owner);
        }
        runWithOwner(e) {
          return PMe(this.owner, e);
        }
        createImplicitEffect(e, t) {
          PMe(this.owner, () => {
            sn(e, t);
          });
        }
        createImplicitResource({
          depFn: e,
          produceFn: t,
          initialValue: n
        }) {
          const i = PMe(this.owner, () => KYe(e, t, {
            initialValue: n
          }));
          if (i === void 0) throw new Error("createResource returned undefined");
          return i;
        }
        onChangeEffect({
          onChange: e,
          deps: t,
          runNowToo: n
        }) {
          let i = !0;
          n !== void 0 && (i = !n), PMe(this.owner, () => {
            const r = xv(t, (s, o, a) => {
              try {
                return e({
                  deps: s,
                  prevDeps: o,
                  prevReturnValue: a
                });
              } catch (c) {
                console.error(c);
              }
            }, {
              defer: i
            });
            sn(r);
          });
        }
        render(e, t) {
          const n = PMe(this.owner, () => qXi(e, t));
          if (n === void 0) throw new Error("render returned undefined");
          return {
            dispose: () => n()
          };
        }
        createSignal(e, t) {
          const n = PMe(this.owner, () => $t(e, t));
          if (n === void 0) throw new Error("signal returned undefined");
          return n;
        }
        createStore(...[e, t]) {
          const n = PMe(this.owner, () => e ? DV(e, t) : DV(t));
          if (n === void 0) throw new Error("createStore returned undefined");
          return n;
        }
      }, UVt = class {
        constructor(e) {
          this.current = e;
        }
      };
    }
  }),
  a4,
  HVt = W({
    "aiCodeTypes.js"() {
      "use strict";

      I(), a4 = (e => (e.TAB = "tab", e.COMPOSER = "composer", e.HUMAN = "human", e))(a4 || {});
    }
  });
function Nyo(e, t) {
  let n;
  return (...r) => {
    clearTimeout(n), n = setTimeout(() => e(...r), t);
  };
}
function Fs_(e, t, n) {
  const i = {};
  return (...s) => {
    const o = t(...s);
    clearTimeout(i[o]), i[o] = setTimeout(() => e(...s), n);
  };
}
async function Oyo(e, t) {
  let n = 0,
    i = t.initialRetryTimeMs;
  for (; n < t.maxNumberOfRetries;) try {
    if (t.signal?.aborted) throw new Error("Aborted");
    const r = await e();
    if (t.shouldRetry?.(r)) {
      if (n++, n >= t.maxNumberOfRetries) return r;
      await new Promise(s => setTimeout(s, i)), i = Math.min(i * 2, t.maxDelayMs ?? 1 / 0);
      continue;
    }
    return r;
  } catch (r) {
    if (r instanceof Error && r.message === "Aborted" || (n++, n >= t.maxNumberOfRetries)) throw r;
    await new Promise(s => setTimeout(s, i)), i = Math.min(i * 2, t.maxDelayMs ?? 1 / 0);
  }
  throw new Error("Max retries reached");
}
var Rdh,
  w0t = W({
    "cppDebouncingService.js"() {
      "use strict";

      I(), eo(), Rdh = class {
        constructor(e, t, n) {
          this.clientDebounceDuration = e, this.totalDebounceDuration = t, this.evictionDuration = n, this.debounceHistory = [];
        }
        setDebouncingDurations({
          clientDebounceDuration: e,
          totalDebounceDuration: t
        }) {
          this.clientDebounceDuration = e, this.totalDebounceDuration = t;
        }
        pruneOldRequests() {
          const e = performance.now() + performance.timeOrigin,
            t = [...this.debounceHistory.entries()].reverse();
          for (const [n, i] of t) e - i.startTime > this.evictionDuration && this.debounceHistory.splice(n, 1);
        }
        runRequest() {
          this.pruneOldRequests();
          const e = performance.now() + performance.timeOrigin,
            t = zn(),
            n = this.debounceHistory.filter(r => r.startTime + this.totalDebounceDuration > e).map(r => r.requestId);
          this.debounceHistory.push({
            requestId: t,
            startTime: e
          });
          const i = new AbortController();
          return {
            generationUUID: t,
            startTime: e,
            abortController: i,
            requestIdsToCancel: n
          };
        }
        async shouldDebounce(e, t = !1) {
          const n = [...this.debounceHistory];
          let i = -1;
          for (const [c, l] of n.entries()) l.requestId === e && (i = c);
          if (i === -1) return !1;
          const r = performance.now() + performance.timeOrigin,
            s = n[i],
            o = r - s.startTime;
          return o < this.clientDebounceDuration && !t ? (await new Promise(c => setTimeout(c, this.clientDebounceDuration - o)), await this.shouldDebounce(e, !0)) : i === n.length - 1 ? !1 : n[i + 1].startTime - s.startTime < this.clientDebounceDuration;
        }
      };
    }
  });
function Cnt(e, t) {
  return e.getDecorationRange(t.decorationId);
}