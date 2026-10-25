var dEi,
  Kzt,
  Yzt,
  ars,
  hEi,
  ynl,
  Snl,
  knl,
  lrs,
  crs,
  pEi,
  brf,
  yrf,
  Srf,
  krf,
  urs,
  drs,
  gat,
  hrs,
  wnl,
  S3k,
  prs,
  Mxn,
  Dxn = L({
    "reactiveStorageService.js"() {
      "use strict";

      E(), _i(), D1(), ut(), cM(), qu(), Ve(), er(), Fae(), b3k(), wu(), dEi = "https://cursor.com", Kzt = "https://api2.cursor.sh", Yzt = "https://api3.cursor.sh", ars = "https://api4.cursor.sh", hEi = "https://api4.cursor.sh", ynl = "https://api3.cursor.sh", Snl = "https://repo42.cursor.sh", knl = "https://api.origin.cursor.com", lrs = "https://api.origin-staging.cursor.com", crs = "https://agent.api5.cursor.sh", pEi = "https://agentn.api5.cursor.sh", brf = "https://agent-gcpp-uswest.api5.cursor.sh", yrf = "https://agentn-gcpp-uswest.api5.cursor.sh", Srf = "https://agentn-gcpp-eucentral.api5.cursor.sh", krf = "https://agentn-gcpp-apsoutheast.api5.cursor.sh", urs = "KbZUR41cY7W6zRSdpSUJ7I7mLYBKOCmB", drs = "prod.authentication.cursor.sh", gat = {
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
      }, hrs = {
        composerState: {
          ...LB
        },
        mcpServers: [],
        mcpDisabledTools: [],
        availableDefaultModels2: a$a(),
        featureModelConfigs: gat,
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
        cppModelsState: Inm,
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
          websiteUrl: dEi,
          backendUrl: Kzt,
          authClientId: urs,
          authDomain: drs,
          repoBackendUrl: Snl,
          telemBackendUrl: Yzt,
          cmdkBackendUrl: ynl,
          geoCppBackendUrl: ars,
          cppConfigBackendUrl: hEi,
          originBackendUrl: knl,
          bcProxyUrl: Kzt,
          agentBackendUrlPrivacy: {
            default: crs
          },
          agentBackendUrlNonPrivacy: {
            default: pEi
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
        fastApplyModelType: Yqo.DEFAULT,
        explicitlyEnableSemanticSearch: !1,
        backgroundComposerEnv: "prod",
        preferredEmbeddingModel: M6.UNSPECIFIED,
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
      }, wnl = [(t, e) => e.isBashMode2 === !0 ? (delete e.isBashMode2, {
        ...e,
        isInterpreterMode: !0
      }) : e, (t, e) => e.cursorCreds?.cppBackendUrl === void 0 ? {
        ...e,
        cursorCreds: {
          ...(e.cursorCreds ?? {}),
          cppBackendUrl: Yzt
        }
      } : e, (t, e) => (e.cppEnabled === void 0 && (e.cppEnabled = !0), e), (t, e) => {
        if (!e.personalDocs || e.personalDocs.length === 0) return e;
        if (e.personalDocs.some(i => i.numPages === void 0)) {
          const i = e.personalDocs.map(r => {
            const s = r.pages?.length ?? 0;
            return {
              ...r,
              pages: [...(r.pages ?? []).slice(0, 10)],
              numPages: s
            };
          });
          return {
            ...e,
            personalDocs: i
          };
        }
        return e;
      }, Anm.bind(null, -1), (t, e) => {
        const n = t.get(yi),
          i = n.get("cursor/initialModelState", -1) !== void 0;
        if (e.aiSettings === void 0) return i || gg(n, "initialModelState", "pending"), e;
        const r = e.aiSettings.initialModelState;
        return i || gg(n, "initialModelState", r === "pending" || r === "applied" ? r : "applied"), delete e.aiSettings.initialModelState, e;
      }, (t, e) => {
        const n = e.composerState ?? {};
        return n.maxOpenTabsMode === void 0 ? {
          ...e,
          composerState: {
            ...n,
            maxOpenTabsMode: "custom",
            maxOpenTabsCustomValue: void 0
          }
        } : e;
      }, (t, e) => (e.systemNotificationsEnabled === void 0 && (e.systemNotificationsEnabled = !0), e), (t, e) => {
        const n = e.composerState ?? {};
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
            ...e,
            composerState: {
              ...n,
              modes4: i
            }
          };
        }
        return e;
      }, (t, e) => {
        const n = e.composerState ?? {};
        if (n.modes4 && Array.isArray(n.modes4) && !n.modes4.some(r => typeof r == "object" && r && "id" in r && r.id === "debug")) {
          const r = LB.modes4?.find(s => s.id === "debug");
          if (r) return {
            ...e,
            composerState: {
              ...n,
              modes4: [...n.modes4, r]
            }
          };
        }
        return e;
      }, (t, e) => {
        const n = e.composerState ?? {};
        if (n.modes4 && Array.isArray(n.modes4) && !n.modes4.some(r => typeof r == "object" && r && "id" in r && r.id === "multitask")) {
          const r = LB.modes4?.find(s => s.id === "multitask");
          if (r) return {
            ...e,
            composerState: {
              ...n,
              modes4: [...n.modes4, r]
            }
          };
        }
        return e;
      }, (t, e) => {
        const n = e.cursorCreds;
        if (!n) return e;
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
          ...e,
          cursorCreds: r
        } : e;
      }, (t, e) => {
        const n = e.cursorCreds;
        return n && n.credentialsDisplayName === "Prod (us-west-1 agent)" ? {
          ...e,
          cursorCreds: {
            ...n,
            credentialsDisplayName: "Prod",
            agentBackendUrlPrivacy: {
              default: crs
            },
            agentBackendUrlNonPrivacy: {
              default: pEi
            }
          }
        } : e;
      }, (t, e) => {
        const n = e.cursorCreds;
        if (!n) return e;
        let i = !1;
        const r = {
          ...n
        };
        (n.credentialsDisplayName === "Prod (eu-central-1 agent)" || n.credentialsDisplayName === "Prod (ap-southeast-1 agent)") && (r.credentialsDisplayName = "Prod", i = !0);
        const s = (u, d, h) => {
            if (!u || typeof u != "object") return {
              changed: !1,
              normalized: u
            };
            const p = Object.keys(u).some(y => y !== "default"),
              f = u.default ?? Object.values(u)[0] ?? d,
              g = h.has(f) ? d : f,
              _ = {
                default: g
              };
            return {
              changed: p || u.default !== g || Object.keys(u).length !== 1,
              normalized: _
            };
          },
          o = new Set([brf]),
          a = new Set([yrf, Srf, krf]),
          l = s(n.agentBackendUrlPrivacy, crs, o);
        l.changed && (r.agentBackendUrlPrivacy = l.normalized, i = !0);
        const c = s(n.agentBackendUrlNonPrivacy, pEi, a);
        return c.changed && c.normalized && (r.agentBackendUrlNonPrivacy = c.normalized, i = !0), i ? {
          ...e,
          cursorCreds: r
        } : e;
      }, (t, e) => e.openAIBaseUrl === void 0 || e.openAIBaseUrl === "" ? {
        ...e,
        openAIBaseUrl: null
      } : e, (t, e) => e.rpcFileLoggerFolder === void 0 ? {
        ...e,
        rpcFileLoggerFolder: ""
      } : e, (t, e) => (e.privateInferenceCatalog !== void 0 && (e.availableDefaultModels2 = a$a()), delete e.privateInferenceCatalog, e)], S3k = [(t, e) => !e.tasksData || !e.tasksData.tasksDataSchemaVersion ? {
        ...e,
        tasksData: INIT_WORKSPACE_USER_PERSISTENT_STORAGE.tasksData
      } : e, (t, e) => {
        if (e.tasksData && e.tasksData.tasks && Array.isArray(e.tasksData.tasks)) {
          const n = e.tasksData.tasks.map(i => typeof i == "object" && i && "type" in i && i.type === "started" ? {
            ...i,
            SPECIAL_KEY_doNotPersist: !1
          } : i);
          return {
            ...e,
            tasksData: {
              ...e.tasksData,
              tasks: n
            }
          };
        }
        return e;
      }, (t, e) => !e.onboardingMetadata || !e.onboardingMetadata.shouldAskToIndex ? {
        ...e,
        onboardingMetadata: {
          shouldAskToIndex: !0
        }
      } : e, (t, e) => (Pxn({
        origObject: e,
        pathToKey: ["persistentChatMetadata", SPe.array, "injectedContext", "usedCodebase", "fileResults", SPe.array, "file"],
        keyToRemove: "contents"
      }), Pxn({
        origObject: e,
        pathToKey: ["persistentChatMetadata", SPe.array, "injectedContext", "usedCodebase", "codeResults", SPe.array, "codeBlock"],
        keyToRemove: "fileContents"
      }), ors({
        origObject: e,
        pathToKey: ["persistentChatMetadata", SPe.array, "injectedContext", "usedCurrentFile"],
        keyToKeep: "relativeFilePath"
      }), Pxn({
        origObject: e,
        pathToKey: ["persistentChatMetadata", SPe.array, "predictedContext", "usedCodebase", "fileResults", SPe.array, "file"],
        keyToRemove: "contents"
      }), Pxn({
        origObject: e,
        pathToKey: ["persistentChatMetadata", SPe.array, "predictedContext", "usedCodebase", "codeResults", SPe.array, "codeBlock"],
        keyToRemove: "fileContents"
      }), ors({
        origObject: e,
        pathToKey: ["persistentChatMetadata", SPe.array, "predictedContext", "usedCurrentFile"],
        keyToKeep: "relativeFilePath"
      }), e), Anm.bind(null, 1)], prs = class extends at {
        constructor(t) {
          super(), this.owner = {
            context: null,
            owner: null,
            owned: null,
            cleanups: null
          };
        }
        dispose() {
          super.dispose(), ftt(this.owner);
        }
        runWithOwner(t) {
          return S$e(this.owner, t);
        }
        createImplicitEffect(t, e) {
          S$e(this.owner, () => {
            jn(t, e);
          });
        }
        createImplicitResource({
          depFn: t,
          produceFn: e,
          initialValue: n
        }) {
          const i = S$e(this.owner, () => mtt(t, e, {
            initialValue: n
          }));
          if (i === void 0) throw new Error("createResource returned undefined");
          return i;
        }
        onChangeEffect({
          onChange: t,
          deps: e,
          runNowToo: n
        }) {
          let i = !0;
          n !== void 0 && (i = !n), S$e(this.owner, () => {
            const r = q_(e, (s, o, a) => {
              try {
                return t({
                  deps: s,
                  prevDeps: o,
                  prevReturnValue: a
                });
              } catch (l) {
                console.error(l);
              }
            }, {
              defer: i
            });
            jn(r);
          });
        }
        render(t, e) {
          const n = S$e(this.owner, () => rrs(t, e));
          if (n === void 0) throw new Error("render returned undefined");
          return {
            dispose: () => n()
          };
        }
        createSignal(t, e) {
          const n = S$e(this.owner, () => Yt(t, e));
          if (n === void 0) throw new Error("signal returned undefined");
          return n;
        }
        createStore(...[t, e]) {
          const n = S$e(this.owner, () => t ? m0e(t, e) : m0e(e));
          if (n === void 0) throw new Error("createStore returned undefined");
          return n;
        }
      }, Mxn = class {
        constructor(t) {
          this.current = t;
        }
      };
    }
  }),
  dG,
  Nxn = L({
    "aiCodeTypes.js"() {
      "use strict";

      E(), dG = (t => (t.TAB = "tab", t.COMPOSER = "composer", t.HUMAN = "human", t))(dG || {});
    }
  });
function Cnl(t, e) {
  let n;
  return (...r) => {
    clearTimeout(n), n = setTimeout(() => t(...r), e);
  };
}
function k3k(t, e, n) {
  const i = {};
  return (...s) => {
    const o = e(...s);
    clearTimeout(i[o]), i[o] = setTimeout(() => t(...s), n);
  };
}
async function Tnl(t, e) {
  let n = 0,
    i = e.initialRetryTimeMs;
  for (; n < e.maxNumberOfRetries;) try {
    if (e.signal?.aborted) throw new Error("Aborted");
    const r = await t();
    if (e.shouldRetry?.(r)) {
      if (n++, n >= e.maxNumberOfRetries) return r;
      await new Promise(s => setTimeout(s, i)), i = Math.min(i * 2, e.maxDelayMs ?? 1 / 0);
      continue;
    }
    return r;
  } catch (r) {
    if (r instanceof Error && r.message === "Aborted" || (n++, n >= e.maxNumberOfRetries)) throw r;
    await new Promise(s => setTimeout(s, i)), i = Math.min(i * 2, e.maxDelayMs ?? 1 / 0);
  }
  throw new Error("Max retries reached");
}
var wrf,
  Xzt = L({
    "cppDebouncingService.js"() {
      "use strict";

      E(), ta(), wrf = class {
        constructor(t, e, n) {
          this.clientDebounceDuration = t, this.totalDebounceDuration = e, this.evictionDuration = n, this.debounceHistory = [];
        }
        setDebouncingDurations({
          clientDebounceDuration: t,
          totalDebounceDuration: e
        }) {
          this.clientDebounceDuration = t, this.totalDebounceDuration = e;
        }
        pruneOldRequests() {
          const t = performance.now() + performance.timeOrigin,
            e = [...this.debounceHistory.entries()].reverse();
          for (const [n, i] of e) t - i.startTime > this.evictionDuration && this.debounceHistory.splice(n, 1);
        }
        runRequest() {
          this.pruneOldRequests();
          const t = performance.now() + performance.timeOrigin,
            e = xi(),
            n = this.debounceHistory.filter(r => r.startTime + this.totalDebounceDuration > t).map(r => r.requestId);
          this.debounceHistory.push({
            requestId: e,
            startTime: t
          });
          const i = new AbortController();
          return {
            generationUUID: e,
            startTime: t,
            abortController: i,
            requestIdsToCancel: n
          };
        }
        async shouldDebounce(t, e = !1) {
          const n = [...this.debounceHistory];
          let i = -1;
          for (const [l, c] of n.entries()) c.requestId === t && (i = l);
          if (i === -1) return !1;
          const r = performance.now() + performance.timeOrigin,
            s = n[i],
            o = r - s.startTime;
          return o < this.clientDebounceDuration && !e ? (await new Promise(l => setTimeout(l, this.clientDebounceDuration - o)), await this.shouldDebounce(t, !0)) : i === n.length - 1 ? !1 : n[i + 1].startTime - s.startTime < this.clientDebounceDuration;
        }
      };
    }
  });
function LTt(t, e) {
  return t.getDecorationRange(e.decorationId);
}