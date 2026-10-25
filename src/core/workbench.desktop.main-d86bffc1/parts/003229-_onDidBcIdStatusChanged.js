_onDidBcIdStatusChanged(e, t) {
      if (!this.bcIdForThisWindow() && t === yo.FINISHED) {
        const n = this.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === e);
        if (n && !n.isArchived) {
          const i = n.branchName ? 500 : 0;
          n.branchName && this.proactiveFetchBranch(n.branchName).catch(r => {
            console.warn(`Failed to proactively fetch branch ${n.branchName} after status changed to FINISHED:`, r);
          }), setTimeout(() => {
            this.fetchOptimizedDiffDetailsAndUpdate(e, {
              forceRefresh: !0
            }).catch(r => {
              console.warn(`[ian] Failed to fetch optimized diff details for ${e} after FINISHED:`, r);
            });
          }, i), this.refreshSpecificBackgroundComposerAfterFinished(e).catch(r => {
            console.warn(`Failed to refresh background composer ${e} after FINISHED:`, r);
          });
        }
      }
    }
    setupCloudAgentStateListener(e, t) {
      if (this._cloudAgentStateListeners.has(e)) return;
      const i = this.cloudAgentStorageService.getCloudAgentStateProperty({
        bcId: e,
        composerId: t
      }).event(r => {
        if (r === "not_loaded") return;
        const s = this.backgroundComposerDataService.data.backgroundComposers,
          o = s.findIndex(u => u.bcId === e);
        if (o === -1) return;
        const a = r.agentName;
        if (a === void 0) return;
        const c = s[o].name;
        c !== a && (this.structuredLogService.debug("background_composer", "Updating agent name from cloud agent state", {
          bcId: e,
          oldName: c,
          newName: a
        }), this.backgroundComposerDataService.setData("backgroundComposers", o, "name", a));
        const l = this.composerDataService.scanAllComposersForBackgroundAgentId(e);
        if (l && this.composerDataService.allComposersData.allComposers.find(h => h.composerId === l)?.name !== a) {
          const h = this.composerDataService.getHandleIfLoaded(l);
          (h ? this.composerDataService.getComposerData(h) : void 0) && h ? this.composerDataService.updateComposerDataSetStore(h, g => g("name", a)) : this.composerDataService.getComposerHandleById(l).then(g => {
            g && this.composerDataService.updateComposerDataSetStore(g, f => f("name", a));
          }).catch(g => {
            this.structuredLogService.error("background_composer", "Failed to update composer name from cloud agent state", g, {
              bcId: e,
              relatedComposerId: l
            });
          });
        }
      });
      this._cloudAgentStateListeners.set(e, i);
    }
    async proactiveFetchBranch(e) {
      if (this.bcIdForThisWindow()) return;
      const t = this._recentBranchFetches.get(e);
      if (t && Date.now() - t < this.BRANCH_FETCH_COOLDOWN_MS) {
        console.log(`[backgroundComposer] Skipping proactive fetch for ${e} - cooldown active`);
        return;
      }
      try {
        const i = this.getAvailableRemotes().preferred;
        if (!i) {
          console.warn("[backgroundComposer] No preferred remote found for proactive fetch");
          return;
        }
        if (console.log(`[backgroundComposer] Proactively fetching branch ${e} from remote ${i.name}`), this._recentBranchFetches.set(e, Date.now()), this._recentBranchFetches.size > 100) {
          const s = Date.now() - this.BRANCH_FETCH_COOLDOWN_MS;
          for (const [o, a] of this._recentBranchFetches.entries()) a < s && this._recentBranchFetches.delete(o);
        }
        const r = Ho && i.rootUri.scheme === "file" ? i.rootUri.fsPath : i.rootUri.path;
        await this.gitContextService.gitFetch({
          cwd: r,
          branch: e,
          remote: i.name
        }), console.log(`[backgroundComposer] Successfully pre-fetched branch ${e}`);
      } catch (n) {
        console.warn(`[backgroundComposer] Failed to proactively fetch branch ${e}:`, n), this._recentBranchFetches.delete(e);
      }
    }
    async _createPatchForFileWithoutComposer(e) {
      if (e.isDeleted) return {
        hasConflicts: !1,
        patchedContent: void 0,
        originalContent: void 0,
        finalContent: void 0
      };
      {
        let t = "";
        e.isNew || (await this.fileService.exists(e.path)) && (t = (await this.fileService.readFile(e.path)).value.toString());
        const n = await this.generateAndApplyPatch(e.originalContent ?? "", e.finalContent ?? "", t),
          i = /^<<<<<<<\s/m.test(n) && /^=======$/m.test(n) && /^>>>>>>>\s/m.test(n),
          r = e.originalContent ?? "",
          s = e.finalContent;
        return i ? {
          hasConflicts: !0,
          content: n,
          patchedContent: n,
          originalContent: r,
          finalContent: s
        } : {
          hasConflicts: !1,
          patchedContent: n,
          originalContent: r,
          finalContent: s
        };
      }
    }
    async generateAndApplyPatch(e, t, n) {
      return await this.gitContextService.waitForGitContextProvider(), this.gitContextService.generateAndApplyPatch(e, t, n);
    }
    async startNewBackgroundComposer(e) {
      const t = e.multipleModelDetails.length > 1 ? zn() : void 0,
        n = this.backgroundComposerDataService.workspacePersistentData.cachedBranchSelectionMode ?? "current-with-changes";
      let i;
      const r = e.gitState.autoBranch ? e.gitState.ref : e.gitState.baseRef,
        s = r ? zAt(r) : void 0,
        o = await this.gitContextService.getCurrentBranch();
      if (s && n === "current-with-changes" && s !== void 0 && s === o) {
        const p = this.getCanonicalBaseBranch(s);
        i = await tDS(this.gitContextService, this.workspaceContextService, p);
      }
      const c = [];
      if (e.multipleModelDetails.length === 0) {
        this.structuredLogService.warn("background_composer", "No model details provided, cannot start background composer");
        return;
      }
      const l = e.preGeneratedBcIds && e.preGeneratedBcIds.length === e.multipleModelDetails.length ? e.preGeneratedBcIds : e.multipleModelDetails.map(() => `bc-${zn()}`),
        u = l[0];
      for (let p = 0; p < e.multipleModelDetails.length; p++) {
        const g = e.multipleModelDetails[p],
          f = l[p],
          v = e.selectedModels?.[p],
          b = this.startSingleBackgroundComposer({
            ...e,
            bcId: f,
            modelDetails: g,
            selectedModel: v,
            promptGroupId: t,
            worktreeBranch: i
          });
        c.push(b);
      }
      e.composerDataHandle.setData("createdFromBackgroundAgent", {
        ...e.composerDataHandle.data.createdFromBackgroundAgent,
        bcId: u
      });
      let h = [];
      try {
        h = (await Promise.all(c)).filter(g => g !== void 0);
      } catch (p) {
        throw this.structuredLogService.error("background_composer", "Failed to start background composers", p, {
          numCreations: c.length,
          bcId: u
        }), p;
      } finally {
        await this.refreshBackgroundComposers();
      }
      if (h.length !== 0) return {
        bcId: h[0],
        allBcIds: h.length > 1 ? h : void 0
      };
    }
    async buildConversationActionFromComposer(e, t, n) {
      const i = this.composerDataService.getLastHumanBubble(e);
      if (!i) throw new Error("No last human message found");
      const r = i.text,
        s = await this.composerAgentService.buildComposerSelectedContext(Vh(), e, {
          trackSubmittedSlashSubjects: n !== !0
        }),
        o = this.filterBlobIdOnlyValues(s),
        a = new o0({
          text: r,
          messageId: t,
          selectedContext: o,
          isSimulatedMsg: n
        });
      return new T1({
        action: {
          case: "userMessageAction",
          value: new CLe({
            userMessage: a,
            sendToInteractionListener: !0
          })
        }
      });
    }
    async startSingleBackgroundComposer(e) {
      const {
        composerDataHandle: t,
        gitState: n,
        remote: i,
        useAnyrunInFullLocal: r,
        useLegacyFirecracker: s,
        forcedCluster: o,
        bcId: a,
        modelDetails: c,
        promptGroupId: l,
        worktreeBranch: u,
        conversationState: h,
        preFetchedBlobs: p,
        agentSessionId: g,
        name: f,
        conversationActionOverride: v,
        usePrivateWorker: b
      } = e;
      let y = !1,
        w = !1,
        E = eva,
        x = eva;
      const A = new Promise((L, O) => {
        E = L, x = O;
      });
      let M = !1;
      this._bcCreationPromises.set(a, A);
      let D;
      try {
        const L = {
          bcId: a,
          createdAt: Date.now(),
          workspaceRootPath: "",
          warmedCommit: void 0,
          isOwnedByDifferentTeamMember: !1,
          name: f || sNe,
          branchName: void 0,
          hasStartedVm: !1,
          isArchived: !1,
          isLoaded: !1,
          status: yo.CREATING,
          promptGroupId: l,
          modelDetails: c,
          selectedModel: e.selectedModel
        };
        this.backgroundComposerDataService.setData("backgroundComposers", je => [...je, L]);
        const O = t.data.text;
        if (O.trim() === "" && t.data.fullConversationHeadersOnly.length === 0) {
          this.notificationService.warn("Please provide a prompt before starting Cloud Agent."), t.setData("status", "none");
          return;
        }
        const [F, H] = this.aiService.registerNewGeneration({
          metadata: {
            type: "composer",
            textDescription: O,
            isNAL: !0
          }
        });
        D = F, this.structuredLogService.debug("background_composer", "startSingleBackgroundComposer", {
          bcId: a,
          requestId: D
        });
        const B = await this.repositoryService.getNewRepoInfo(),
          G = B && this.repositoryService.isIndexedRepository() ? new S1(B) : void 0,
          j = this.cursorCredsService.getRepoBackendUrl().includes("dev-staging.cursor.sh"),
          q = await this.repositoryService.getPathEncryptionKey(),
          z = this.cursorCredsService.getRepoBackendUrl().includes("repo42.cursor.sh") && !this.cursorCredsService.getBackendUrl().includes("cursor.sh") && this.backgroundComposerDataService.getBackgroundComposerEnv() !== "prod",
          Y = await this.aiService.backgroundComposerClient(),
          Z = o,
          X = this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.forceMachineTemplate;
        let K,
          Q = [];
        if (t.data.fullConversationHeadersOnly.length > 0) {
          Q = this.composerDataService.getLoadedConversation(e.composerDataHandle).slice(0, -2);
          const it = this.composerDataService.getLastHumanBubble(t);
          if (!it) throw new Error("No last human message found");
          const Ge = it.context ?? zS();
          K = {
            ...Ef(),
            text: it.text,
            richText: it.richText ?? "",
            context: PI(Ge),
            isSimulatedMsg: it.isSimulatedMsg,
            conversationState: TTe(t.data.conversationState),
            externalLinks: Ge.externalLinks ?? [],
            documentationSelections: Ge.selectedDocs ?? []
          };
        } else {
          const je = t.data,
            it = je.context;
          K = {
            ...Ef(),
            text: je.text,
            richText: je.richText,
            context: PI(it),
            conversationState: TTe(je.conversationState),
            externalLinks: it.externalLinks ?? [],
            documentationSelections: it.selectedDocs ?? []
          };
        }
        Q.push(K);
        const te = Q.at(-1);
        if (te?.type !== kr.HUMAN) throw new Error("Last bubble is not a human message");
        if (e.onBeforeRequest?.(), this.composerStorageService.state.value.shouldSimulateStartBackgroundComposerError) throw new Wo("[Dev Tools] Simulated start background composer error");
        const ee = n.autoBranch ? n.ref : n.baseRef,
          ne = ee ? zAt(ee) : void 0,
          oe = this.backgroundComposerDataService.getBackgroundComposerEnv() === "fullLocal" ? {
            url: "file://" + this.workspaceContextService.getWorkspace().folders[0].uri.fsPath + "/anyrun/dev-containers/tests/test_data/dev_containers/minimal_flask",
            ref: "1233",
            cursorServerCommit: (await this.getCursorServerCommit()) ?? "",
            userExtensions: await this.getExtensionsToIncludeInDevContainer(),
            gitDiffToApply: void 0,
            environmentJsonOverride: "",
            dontAllowReadingEnvironmentJsonFromDatabase: !1,
            skipBuildCaches: this.backgroundComposerDataService.data.skipBuildCaches ?? !1,
            startingRefs: []
          } : await this.generateDevContainerStartingPoint({
            remote: i,
            gitState: n
          });
        u && (oe.ref = u);
        const le = t.data.createdFromBackgroundAgent?.kickoffMessageId ?? F;
        let ue = v;
        if (ue === void 0) try {
          ue = await this.buildConversationActionFromComposer(t, le, te?.isSimulatedMsg);
        } catch (je) {
          this.structuredLogService.error("background_composer", "failed to build conversationAction; using minimal fallback action", je, {
            bcId: a,
            requestId: D
          });
          const it = te?.text ?? "",
            Ge = new o0({
              text: it,
              messageId: le,
              selectedContext: new Ste({}),
              isSimulatedMsg: te?.isSimulatedMsg
            });
          ue = new T1({
            action: {
              case: "userMessageAction",
              value: new CLe({
                userMessage: Ge,
                sendToInteractionListener: !0
              })
            }
          });
        }
        const {
            selectedModel: de
          } = e,
          pe = de != null,
          fe = de ? this.modelConfigService.resolveModelParametersForSubmission(de.modelId, de.parameters, c?.maxMode) : [],
          me = pe ? [new LM({
            modelId: de.modelId,
            maxMode: c?.maxMode ?? !0,
            parameters: fe.map(je => new NM({
              id: je.id,
              value: je.value
            })),
            credentials: this.convertModelDetailsToRequestedModelCredentials(c)
          })] : [],
          Ce = b ? MYd({
            repoUrl: i.url
          }) : [],
          ye = b && Ce.length > 0,
          ke = this.workspaceContextService.getWorkspace(),
          Re = ke.configuration ?? ke.folders[0]?.uri,
          Ne = ye && Re !== void 0 ? new Utt({
            id: ke.id,
            uri: Re.toString()
          }) : void 0,
          Ke = {
            bcId: a,
            snapshotNameOrId: `${i.url}`,
            customSubagents: [],
            requestedAdditionalStoreIds: [],
            storeMounts: [],
            runEnvVars: {},
            externalMetadata: {},
            teamMcpServerNames: [],
            startForAuthIdOnTeam: "",
            devcontainerStartingPoint: oe,
            snapshotWorkspaceRootPath: this.backgroundComposerDataService.getBackgroundComposerEnv() === "fullLocal" ? this.workspaceContextService.getWorkspace().folders[0].uri.fsPath : XU,
            prompt: "",
            richPrompt: "",
            returnImmediately: !0,
            files: [],
            repoUrl: i.url,
            source: Rc.EDITOR,
            modelDetails: pe ? void 0 : c,
            additionalModelDetails: [],
            requestedModels: me,
            repositoryInfo: {
              repositoryInfo: G,
              pathEncryptionKey: q ?? "",
              shouldSyncIndex: !1,
              repositoryInfoShouldQueryStaging: j,
              queryOnlyRepoAccess: this.repositoryService.maybeGetQueryOnlyRepoAccess(G),
              repositoryInfoShouldQueryProd: z,
              repoQueryAuthToken: z ? this.serverConfigService.cachedServerConfig.indexingConfig?.repo42AuthToken ?? "" : ""
            },
            autoBranch: n.autoBranch,
            baseBranch: ne,
            forceVmBackend: r ? "anyrun" : s ? "legacy-firecracker" : void 0,
            forceCluster: Z === "prod" ? void 0 : Z,
            forceMachineTemplate: X,
            conversationHistory: Q.slice(0, -1).map(je => new Nv({
              text: je.text ?? "",
              type: je.type,
              richText: je.richText ?? ""
            })),
            conversationAction: ue,
            images: [],
            documentationIdentifiers: [],
            externalLinks: [],
            addInitialMessageToResponses: !0,
            promptGroupId: l,
            labels: Ce,
            usePrivateWorker: ye ? !0 : void 0,
            privateWorkspaceIdentifier: Ne,
            conversationState: h,
            preFetchedBlobs: p ?? [],
            agentSessionId: g,
            kickoffMessageId: t.data.createdFromBackgroundAgent?.kickoffMessageId,
            name: f,
            skills: []
          };
        this.backgroundComposerDataService.setData("skipBuildCaches", !1);
        const qe = await Y.startBackgroundComposerFromSnapshot(Ke, {
          signal: H.signal,
          headers: od(F)
        });
        if (this.structuredLogService.debug("background_composer", "successfully made startBackgroundComposerFromSnapshot request", {
          bcId: a,
          requestId: D,
          response: qe
        }), M = !0, qe.composer?.bcId) return y = !0, w = qe.composer.bcId === a, E(), qe.composer.bcId;
      } catch (L) {
        if (this.structuredLogService.error("background_composer", "failed to make startBackgroundComposerFromSnapshot request", L, {
          bcId: a,
          requestId: D
        }), x(L), t.setData("status", "aborted"), L instanceof Wo) {
          const O = sP(L);
          if (O) {
            this.structuredLogService.info("background_composer", "Setting error details on capability", {
              bcId: a,
              composerId: t.data.composerId,
              errorDetails: O.toJsonString()
            });
            const F = this.composerDataService.getHandleIfLoaded(t.data.composerId),
              H = F ? this.composerDataService.getComposerCapability(F, fs.BACKGROUND_COMPOSER) : void 0;
            H && H.setErrorDetails({
              requestId: D ?? "",
              error: O
            });
          }
        }
        e.onError?.(L, {
          bcId: a,
          requestId: D ?? "",
          didRequestGoThrough: M
        });
      } finally {
        D !== void 0 && this.aiService.removeInprogressAIGeneration(D), this._bcCreationPromises.delete(a), y ? w || this.backgroundComposerDataService.setData("backgroundComposers", L => L.filter(O => O.bcId !== a)) : (this.backgroundComposerDataService.setData("backgroundComposers", L => L.bcId === a, "status", yo.ERROR), M || this.backgroundComposerDataService.setData("backgroundComposers", L => L.map(O => O.bcId === a ? {
          ...O,
          name: "Cloud agent failed to start"
        } : O))), t.setData("status", "completed");
      }
    }
    convertModelDetailsToRequestedModelCredentials(e) {
      return e.azureState?.useAzure === !0 ? {
        case: "azureCredentials",
        value: new R8e({
          apiKey: e.azureState.apiKey,
          baseUrl: e.azureState.baseUrl,
          deployment: e.azureState.deployment
        })
      } : e.bedrockState?.useBedrock === !0 ? {
        case: "bedrockCredentials",
        value: new M8e({
          accessKey: e.bedrockState.accessKey,
          secretKey: e.bedrockState.secretKey,
          region: e.bedrockState.region,
          sessionToken: e.bedrockState.sessionToken
        })
      } : e.apiKey ? {
        case: "apiKeyCredentials",
        value: new A8e({
          apiKey: e.apiKey,
          baseUrl: e.openaiApiBaseUrl
        })
      } : {
        case: void 0
      };
    }
    revealFirstChangeInFile(e) {
      let n = 0;
      const i = () => {
        const o = this.inlineDiffService.inlineDiffs.nonReactive().find(a => a.uri.toString() === e.toString());
        return o ? (this.inlineDiffService.revealDiff(o.id), !0) : !1;
      };
      if (i()) return;
      const r = ua();
      if (!r) return;
      const s = r.setInterval(() => {
        n++, (i() || n >= 10) && r.clearInterval(s);
      }, 200);
    }
    async openBackgroundComposerSettings() {
      if (!this.cursorAuthenticationService.isBackgroundComposerEnabled()) {
        this.notificationService.info("Cloud Agent is not enabled. Please enable it in the settings.");
        return;
      }
      await this.commandService.executeCommand(cR, "background-composer");
    }
    async preloadLanguageServers() {
      if (!this.isPreloadingLanguageServers) try {
        const e = this.backgroundComposerDataService.data.inWindowBackgroundComposer?.detailedDiff;
        if (!e) return;
        const t = [],
          n = s => {
            if (!s || s === "/dev/null") return;
            const o = this.workspaceContextService.resolveRelativePath(s);
            o && t.push(o);
          };
        for (const s of e.diff?.diffs ?? []) n(s.to);
        for (const s of e.submoduleDiffs ?? []) for (const o of s.diff?.diffs ?? []) {
          const a = o.to;
          n(a ? Lw(s.relativePath, a) : void 0);
        }
        t.sort((s, o) => s.toString().localeCompare(o.toString()));
        const i = new Map();
        for (const s of t) {
          const o = this.languageService.createByLanguageNameOrFilepathOrFirstLine(null, s, void 0).languageId;
          o && (i.has(o) || i.set(o, s));
        }
        const r = Array.from(this._languageServerPreloadRefs.entries());
        for (const [s, o] of r) {
          const a = i.get(s);
          if (!a) {
            o.ref.dispose(), this._languageServerPreloadRefs.delete(s);
            continue;
          }
          if (Sl.isEqual(o.uri, a)) {
            i.delete(s);
            continue;
          }
          o.ref.dispose(), this._languageServerPreloadRefs.delete(s);
        }
        for (const [s, o] of i.entries()) {
          let a;
          try {
            a = await this.textModelService.createModelReference(o);
            const c = a.object.textEditorModel;
            if (!c || c.getLineCount() > 1e4) {
              a.dispose();
              continue;
            }
            this._languageServerPreloadRefs.set(s, {
              uri: o,
              ref: a
            });
          } catch (c) {
            a && a.dispose(), console.warn("Failed to preload language server for", o.toString(), c);
          }
        }
      } finally {
        this.isPreloadingLanguageServers = !1;
      }
    }
    async markBcAsRead(e) {
      const t = await this.aiService.backgroundComposerClient();
      try {
        await t.markBackgroundComposerRead({
          bcId: e
        });
      } catch (n) {
        console.error("[BackgroundComposer] Failed to mark BC as read", n);
      } finally {
        this.backgroundComposerDataService.setData("backgroundComposers", i => i.bcId === e, "isUnread", !1);
        const n = new Set(this.backgroundComposerDataService.data.viewedBcIds || []);
        n.has(e) && (n.delete(e), this.backgroundComposerDataService.setData("viewedBcIds", n));
      }
    }
    async insertSelectionIntoBackgroundComposerFollowUp(e) {
      const t = this.backgroundComposerDataService.getBackgroundComposerFollowUpInputDataHandle();
      let n;
      e?.origin === "editor" ? n = await rdl(this.aiService) : e?.origin === "terminal" && (n = await Y$o(this.terminalService)), n && (this.cursorIgnoreService.shouldBlockUriFromReading(Ae.revive(n.uri)) || this.composerContextService.addContext({
        composerHandle: t,
        contextType: e?.origin === "terminal" ? "terminalSelections" : "selections",
        value: n
      }));
    }
    pingBackgroundComposerShownForever() {
      if (this._isPingingBackgroundComposerShownForever) throw new Error("Background composer shown forever ping already in progress");
      this._isPingingBackgroundComposerShownForever = !0;
      const e = this.bcIdForThisWindow();
      e && (async () => {
        let t = 0;
        const n = this._backgroundComposerShownPingCancellationToken;
        for (; !n.isCancellationRequested;) {
          const i = await Pk(this.nativeHostService.getWindowInWindows(), n);
          if (!i || n.isCancellationRequested) return;
          const r = i.find(o => aG(o.remoteAuthority) === e);
          if (r && r.isVisible) try {
            if (await this.notifyBackgroundComposerShown(e, n), n.isCancellationRequested) return;
            t = 0;
          } catch (o) {
            if (n.isCancellationRequested) return;
            if (t++, console.error("Error pinging background composer shown forever:", o), t < 3) {
              await $l(1e3, n);
              continue;
            }
          }
          const s = Math.max(this.serverConfigService.cachedServerConfig.backgroundComposerConfig?.windowInWindowPingIntervalMs ?? 1e4, 1e3);
          await $l(s, n);
        }
      })().catch(t => {
        this._backgroundComposerShownPingCancellationToken.isCancellationRequested || console.error("Error pinging background composer shown forever:", t);
      });
    }
    async notifyBackgroundComposerShown(e, t = ur.None) {
      try {
        const n = await Pk(this.aiService.backgroundComposerClient(), t);
        if (!n || t.isCancellationRequested) return;
        const i = new AbortController(),
          r = t.onCancellationRequested(() => i.abort());
        try {
          if (t.isCancellationRequested) return;
          await n.notifyBackgroundComposerShown({
            bcId: e
          }, {
            timeoutMs: 1e4,
            signal: i.signal
          });
        } finally {
          r.dispose();
        }
      } catch (n) {
        t.isCancellationRequested || console.warn("Error notifying background composer shown:", n);
      }
    }
    getWindowBcMapping() {
      const e = this.storageService.get(SGm, -1);
      if (!e) return {};
      try {
        return JSON.parse(e);
      } catch {
        return {};
      }
    }
    saveWindowBcMapping(e) {
      this.storageService.store(SGm, JSON.stringify(e), -1, 1);
    }
    findWindowForBc(e) {
      const t = this.getWindowBcMapping();
      for (const [n, i] of Object.entries(t)) if (i.some(r => r.bcId === e)) return parseInt(n, 10);
    }
    cleanupWindowBcMapping(e) {
      const t = this.getWindowBcMapping(),
        n = e.toString();
      t[n] && (delete t[n], this.saveWindowBcMapping(t));
    }
    async restoreCachedBcWindowData(e) {
      const t = this.backgroundComposerDataService.workspacePersistentData.cachedInWindowBackgroundComposer;
      if (t && t.bcId === e && Date.now() - t.timestamp < Grw) try {
        const i = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(e);
        let r, s;
        i && (r = i.bc, s = i.detailedDiff, i.diffChangesHash);
        const o = {
          ...t.data,
          bc: r,
          detailedDiff: s,
          renderedDetailedDiffs: s
        };
        this.backgroundComposerDataService.setData("inWindowBackgroundComposer", o), this.backgroundComposerDataService.setData("inWindowBackgroundComposerLoadingStatus", "done"), this.backgroundComposerDataService.setData("inWindowBackgroundComposerUsingCache", !0), t.data.renderedSummary !== void 0 && this.backgroundComposerDataService.setData("inWindowBackgroundComposer", "renderedSummary", t.data.renderedSummary);
      } catch (i) {
        console.error("Error restoring cached background composer data:", i), this.backgroundComposerDataService.setWorkspacePersistentData("cachedInWindowBackgroundComposer", void 0), this.backgroundComposerDataService.saveWorkspacePersistentData(), this.backgroundComposerDataService.setData("inWindowBackgroundComposerUsingCache", !1), this.backgroundComposerDataService.setData("inWindowBackgroundComposerLoadingStatus", "loading-bg"), this.backgroundComposerDataService.setData("inWindowBackgroundComposer", void 0);
      }
    }
    attemptUpdateOptimizedDiffDetailsTracker() {
      if (this.bcIdForThisWindow() || this._attemptUpdateOptimizedDiffDetailsPromise) return;
      const e = this.backgroundComposerDataService.data.backgroundComposers.filter(t => t.hasStartedVm && !t.isArchived);
      if (this._optimizedDiffDetailsResponseMemo.size > 0) {
        const t = new Set(this.backgroundComposerDataService.data.backgroundComposers.filter(n => !n.isArchived).map(n => n.bcId));
        for (const n of this._optimizedDiffDetailsResponseMemo.keys()) t.has(n) || this._optimizedDiffDetailsResponseMemo.delete(n);
      }
      e.length !== 0 && (this._attemptUpdateOptimizedDiffDetailsPromise = (async () => {
        await uFn(e, async t => this.fetchOptimizedDiffDetailsAndUpdate(t.bcId), {
          max: 8
        });
      })().catch(t => {
        console.warn("Optimized diff batch update failed:", t);
      }).finally(() => {
        this._attemptUpdateOptimizedDiffDetailsPromise = void 0;
      }));
    }
    async fetchOptimizedDiffDetailsAndUpdate(e, t) {
      return this._fetchOptimizedDiffDetailsAndUpdateImpl(e, t);
    }
    toOptimizedDiffDetailsResponse(e, t, n) {
      if (t !== void 0) {
        const r = this._optimizedDiffDetailsResponseMemo.get(e);
        if (r?.hash === t) return r.msg;
      }
      const i = new $On({
        diff: n.diff,
        submoduleDiffs: n.submoduleDiffs ?? []
      });
      return t !== void 0 && this._optimizedDiffDetailsResponseMemo.set(e, {
        hash: t,
        msg: i
      }), i;
    }
    async handleOptimizedDiffDetailsRequest(e) {
      try {
        const t = await this.fetchOptimizedDiffDetailsAndUpdate(e.bcId, {
          forceRefresh: e.forceRefresh
        });
        let n = t?.detailedDiff,
          i = t?.diffChangesHash;
        if (!n) {
          const r = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(e.bcId).catch(() => {});
          r?.detailedDiff && (n = this.toOptimizedDiffDetailsResponse(e.bcId, r.diffChangesHash, r.detailedDiff), i = r.diffChangesHash);
        }
        this.backgroundComposerEventService.fireDidResolveOptimizedDiffDetails({
          requestId: e.requestId,
          bcId: e.bcId,
          detailedDiff: n,
          diffChangesHash: i
        });
      } catch (t) {
        const n = t instanceof Error ? t.message : String(t);
        console.warn("[bgComposer] Failed optimized diff details request from event bridge", {
          bcId: e.bcId,
          requestId: e.requestId,
          message: n
        }), this.backgroundComposerEventService.fireDidResolveOptimizedDiffDetails({
          requestId: e.requestId,
          bcId: e.bcId,
          error: n
        });
      }
    }
    computeDiffStatsFromResponse(e) {
      let t = 0,
        n = 0,
        i = 0;
      return e.diff && (i += e.diff.diffs.length, e.diff.diffs.forEach(r => {
        t += r.added || 0, n += r.removed || 0;
      })), e.submoduleDiffs && e.submoduleDiffs.forEach(r => {
        !r.errored && r.diff?.diffs && (i += r.diff.diffs.length, r.diff.diffs.forEach(s => {
          t += s.added || 0, n += s.removed || 0;
        }));
      }), {
        totalFiles: i,
        totalAdded: t,
        totalRemoved: n
      };
    }
    async _fetchOptimizedDiffDetailsAndUpdateImpl(e, t) {
      const n = t?.forceRefresh ?? !1,
        i = this._fetchOptimizedDiffDetailsPromises.get(e);
      if (i && this.structuredLogService.debug("background_composer", "Found in-flight optimized diff fetch request", {
        bcId: e,
        forceRefresh: n
      }), i && !n) return this.structuredLogService.debug("background_composer", "Reusing in-flight optimized diff fetch request", {
        bcId: e
      }), i;
      if (i && n) {
        this.structuredLogService.debug("background_composer", "Waiting for in-flight optimized diff fetch before force refresh", {
          bcId: e
        });
        try {
          await i, this.structuredLogService.debug("background_composer", "Finished waiting for in-flight optimized diff fetch; continuing force refresh", {
            bcId: e
          });
        } catch {
          this.structuredLogService.debug("background_composer", "In-flight optimized diff fetch failed; proceeding with force refresh", {
            bcId: e
          });
        }
      }
      const r = (async () => {
        const s = this.backgroundComposerDataService.data.backgroundComposers.find(a => a.bcId === e),
          o = a => {
            s && this.backgroundComposerDataService.setData("backgroundComposers", c => c.bcId === e, a);
          };
        try {
          o({
            isComputingDiffs: !0,
            diffComputingStage: "fetching-hash"
          });
          const a = await this.aiService.backgroundComposerClient(),
            l = (await a.getBackgroundComposerChangesHash({
              bcId: e
            })).hash,
            u = n ? void 0 : await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(e).catch(() => {}),
            h = !!u?.detailedDiff && u.diffChangesHash === l;
          if (!n && h && u?.detailedDiff) return o({
            isComputingDiffs: !1,
            diffComputingStage: "done"
          }), {
            detailedDiff: this.toOptimizedDiffDetailsResponse(e, l, u.detailedDiff),
            diffChangesHash: l
          };
          !n && s?.diffChangesHash === l && this.structuredLogService.debug("background_composer", "Optimized diff hash unchanged but cache is missing or stale; fetching details", {
            bcId: e,
            currentHash: l,
            cachedHash: u?.diffChangesHash,
            hasCachedDiff: !!u?.detailedDiff
          }), o({
            diffComputingStage: "fetching-diffs"
          });
          const p = await a.getOptimizedDiffDetails({
              bcId: e
            }),
            g = this.computeDiffStatsFromResponse(p);
          o({
            diffStats: g,
            diffChangesHash: l,
            isComputingDiffs: !1,
            diffComputingStage: "done",
            cachedFileCount: g.totalFiles
          }), this._optimizedDiffDetailsResponseMemo.set(e, {
            hash: l,
            msg: p
          });
          try {
            const v = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(e).catch(() => {});
            (!v?.detailedDiff || v.diffChangesHash !== l) && (await this.backgroundComposerCachedDetailsStorageService.storeCachedDetails(e, {
              ...v,
              detailedDiff: p,
              diffChangesHash: l
            }));
          } catch (v) {
            console.warn("[bgComposer] Failed to update cached optimized diff details", v);
          }
          const f = this.getForegroundComposerIdForBc(e);
          if (f) {
            const v = this.composerDataService.getHandleIfLoaded(f);
            v && this.composerDataService.updateComposerDataSetStore(v, b => {
              b("filesChangedCount", g.totalFiles), b("totalLinesAdded", g.totalAdded), b("totalLinesRemoved", g.totalRemoved);
            });
          }
          return {
            detailedDiff: p,
            diffChangesHash: l
          };
        } catch (a) {
          o({
            isComputingDiffs: !1,
            diffComputingStage: "done"
          });
          const c = wQi(a);
          if (c === "expected-transient-not-found") {
            this.structuredLogService.debug("background_composer", "Optimized diff is not available yet", {
              bcId: e
            });
            return;
          }
          if (c === "terminal") {
            this.structuredLogService.warn("background_composer", "Optimized diff fetch ended after terminal error", {
              bcId: e,
              error: a instanceof Error ? a.message : String(a)
            });
            return;
          }
          throw a;
        }
      })();
      this._fetchOptimizedDiffDetailsPromises.set(e, r);
      try {
        return await r;
      } finally {
        this._fetchOptimizedDiffDetailsPromises.get(e) === r && this._fetchOptimizedDiffDetailsPromises.delete(e);
      }
    }
    async ensureDiffStatsForBc(e, t = !1) {
      const n = this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === e);
      n || (await this.loadSelectedBackgroundComposer(e));
      const i = n ?? this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === e);
      i && (t !== !0 && i.diffStats || i.isComputingDiffs || i.status === yo.FINISHED && i.hasStartedVm && !i.isArchived && (await this.fetchOptimizedDiffDetailsAndUpdate(e, {
        forceRefresh: !1
      })));
    }