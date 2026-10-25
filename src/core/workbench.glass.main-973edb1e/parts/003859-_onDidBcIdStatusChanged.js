_onDidBcIdStatusChanged(t, e) {
      if (!this.bcIdForThisWindow() && e === Io.FINISHED) {
        const n = this.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === t);
        if (n && !n.isArchived) {
          const i = n.branchName ? 500 : 0;
          n.branchName && this.proactiveFetchBranch(n.branchName).catch(r => {
            console.warn(`Failed to proactively fetch branch ${n.branchName} after status changed to FINISHED:`, r);
          }), setTimeout(() => {
            this.fetchOptimizedDiffDetailsAndUpdate(t, {
              forceRefresh: !0
            }).catch(r => {
              console.warn(`[ian] Failed to fetch optimized diff details for ${t} after FINISHED:`, r);
            });
          }, i), this.refreshSpecificBackgroundComposerAfterFinished(t).catch(r => {
            console.warn(`Failed to refresh background composer ${t} after FINISHED:`, r);
          });
        }
      }
    }
    setupCloudAgentStateListener(t, e) {
      if (this._cloudAgentStateListeners.has(t)) return;
      const i = this.cloudAgentStorageService.getCloudAgentStateProperty({
        bcId: t,
        composerId: e
      }).event(r => {
        if (r === "not_loaded") return;
        const s = this.backgroundComposerDataService.data.backgroundComposers,
          o = s.findIndex(u => u.bcId === t);
        if (o === -1) return;
        const a = r.agentName;
        if (a === void 0) return;
        const l = s[o].name;
        l !== a && (this.structuredLogService.debug("background_composer", "Updating agent name from cloud agent state", {
          bcId: t,
          oldName: l,
          newName: a
        }), this.backgroundComposerDataService.setData("backgroundComposers", o, "name", a));
        const c = this.composerDataService.scanAllComposersForBackgroundAgentId(t);
        if (c && this.composerDataService.allComposersData.allComposers.find(d => d.composerId === c)?.name !== a) {
          const d = this.composerDataService.getHandleIfLoaded(c);
          (d ? this.composerDataService.getComposerData(d) : void 0) && d ? this.composerDataService.updateComposerDataSetStore(d, p => p("name", a)) : this.composerDataService.getComposerHandleById(c).then(p => {
            p && this.composerDataService.updateComposerDataSetStore(p, f => f("name", a));
          }).catch(p => {
            this.structuredLogService.error("background_composer", "Failed to update composer name from cloud agent state", p, {
              bcId: t,
              relatedComposerId: c
            });
          });
        }
      });
      this._cloudAgentStateListeners.set(t, i);
    }
    async proactiveFetchBranch(t) {
      if (this.bcIdForThisWindow()) return;
      const e = this._recentBranchFetches.get(t);
      if (e && Date.now() - e < this.BRANCH_FETCH_COOLDOWN_MS) {
        console.log(`[backgroundComposer] Skipping proactive fetch for ${t} - cooldown active`);
        return;
      }
      try {
        const i = this.getAvailableRemotes().preferred;
        if (!i) {
          console.warn("[backgroundComposer] No preferred remote found for proactive fetch");
          return;
        }
        if (console.log(`[backgroundComposer] Proactively fetching branch ${t} from remote ${i.name}`), this._recentBranchFetches.set(t, Date.now()), this._recentBranchFetches.size > 100) {
          const s = Date.now() - this.BRANCH_FETCH_COOLDOWN_MS;
          for (const [o, a] of this._recentBranchFetches.entries()) a < s && this._recentBranchFetches.delete(o);
        }
        const r = La && i.rootUri.scheme === "file" ? i.rootUri.fsPath : i.rootUri.path;
        await this.gitContextService.gitFetch({
          cwd: r,
          branch: t,
          remote: i.name
        }), console.log(`[backgroundComposer] Successfully pre-fetched branch ${t}`);
      } catch (n) {
        console.warn(`[backgroundComposer] Failed to proactively fetch branch ${t}:`, n), this._recentBranchFetches.delete(t);
      }
    }
    async _createPatchForFileWithoutComposer(t) {
      if (t.isDeleted) return {
        hasConflicts: !1,
        patchedContent: void 0,
        originalContent: void 0,
        finalContent: void 0
      };
      {
        let e = "";
        t.isNew || (await this.fileService.exists(t.path)) && (e = (await this.fileService.readFile(t.path)).value.toString());
        const n = await this.generateAndApplyPatch(t.originalContent ?? "", t.finalContent ?? "", e),
          i = /^<<<<<<<\s/m.test(n) && /^=======$/m.test(n) && /^>>>>>>>\s/m.test(n),
          r = t.originalContent ?? "",
          s = t.finalContent;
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
    async generateAndApplyPatch(t, e, n) {
      return await this.gitContextService.waitForGitContextProvider(), this.gitContextService.generateAndApplyPatch(t, e, n);
    }
    async startNewBackgroundComposer(t) {
      const e = t.multipleModelDetails.length > 1 ? xi() : void 0,
        n = this.backgroundComposerDataService.workspacePersistentData.cachedBranchSelectionMode ?? "current-with-changes";
      let i;
      const r = t.gitState.autoBranch ? t.gitState.ref : t.gitState.baseRef,
        s = r ? RJt(r) : void 0,
        o = await this.gitContextService.getCurrentBranch();
      if (s && n === "current-with-changes" && s !== void 0 && s === o) {
        const h = this.getCanonicalBaseBranch(s);
        i = await ACw(this.gitContextService, this.workspaceContextService, h);
      }
      const l = [];
      if (t.multipleModelDetails.length === 0) {
        this.structuredLogService.warn("background_composer", "No model details provided, cannot start background composer");
        return;
      }
      const c = t.preGeneratedBcIds && t.preGeneratedBcIds.length === t.multipleModelDetails.length ? t.preGeneratedBcIds : t.multipleModelDetails.map(() => `bc-${xi()}`),
        u = c[0];
      for (let h = 0; h < t.multipleModelDetails.length; h++) {
        const p = t.multipleModelDetails[h],
          f = c[h],
          g = t.selectedModels?.[h],
          _ = this.startSingleBackgroundComposer({
            ...t,
            bcId: f,
            modelDetails: p,
            selectedModel: g,
            promptGroupId: e,
            worktreeBranch: i
          });
        l.push(_);
      }
      t.composerDataHandle.setData("createdFromBackgroundAgent", {
        ...t.composerDataHandle.data.createdFromBackgroundAgent,
        bcId: u
      });
      let d = [];
      try {
        d = (await Promise.all(l)).filter(p => p !== void 0);
      } catch (h) {
        throw this.structuredLogService.error("background_composer", "Failed to start background composers", h, {
          numCreations: l.length,
          bcId: u
        }), h;
      } finally {
        await this.refreshBackgroundComposers();
      }
      if (d.length !== 0) return {
        bcId: d[0],
        allBcIds: d.length > 1 ? d : void 0
      };
    }
    async buildConversationActionFromComposer(t, e, n) {
      const i = this.composerDataService.getLastHumanBubble(t);
      if (!i) throw new Error("No last human message found");
      const r = i.text,
        s = await this.composerAgentService.buildComposerSelectedContext(Yp(), t, {
          trackSubmittedSlashSubjects: n !== !0
        }),
        o = this.filterBlobIdOnlyValues(s),
        a = new Qk({
          text: r,
          messageId: e,
          selectedContext: o,
          isSimulatedMsg: n
        });
      return new FI({
        action: {
          case: "userMessageAction",
          value: new h6e({
            userMessage: a,
            sendToInteractionListener: !0
          })
        }
      });
    }
    async startSingleBackgroundComposer(t) {
      const {
        composerDataHandle: e,
        gitState: n,
        remote: i,
        useAnyrunInFullLocal: r,
        useLegacyFirecracker: s,
        forcedCluster: o,
        bcId: a,
        modelDetails: l,
        promptGroupId: c,
        worktreeBranch: u,
        conversationState: d,
        preFetchedBlobs: h,
        agentSessionId: p,
        name: f,
        conversationActionOverride: g,
        usePrivateWorker: _
      } = t;
      let b = !1,
        y = !1,
        S = mGc,
        k = mGc;
      const w = new Promise((A, P) => {
        S = A, k = P;
      });
      let T = !1;
      this._bcCreationPromises.set(a, w);
      let I;
      try {
        const A = {
          bcId: a,
          createdAt: Date.now(),
          workspaceRootPath: "",
          warmedCommit: void 0,
          isOwnedByDifferentTeamMember: !1,
          name: f || Xqe,
          branchName: void 0,
          hasStartedVm: !1,
          isArchived: !1,
          isLoaded: !1,
          status: Io.CREATING,
          promptGroupId: c,
          modelDetails: l,
          selectedModel: t.selectedModel
        };
        this.backgroundComposerDataService.setData("backgroundComposers", _e => [..._e, A]);
        const P = e.data.text;
        if (P.trim() === "" && e.data.fullConversationHeadersOnly.length === 0) {
          this.notificationService.warn("Please provide a prompt before starting Cloud Agent."), e.setData("status", "none");
          return;
        }
        const [M, N] = this.aiService.registerNewGeneration({
          metadata: {
            type: "composer",
            textDescription: P,
            isNAL: !0
          }
        });
        I = M, this.structuredLogService.debug("background_composer", "startSingleBackgroundComposer", {
          bcId: a,
          requestId: I
        });
        const O = await this.repositoryService.getNewRepoInfo(),
          U = O && this.repositoryService.isIndexedRepository() ? new Nx(O) : void 0,
          j = this.cursorCredsService.getRepoBackendUrl().includes("dev-staging.cursor.sh"),
          $ = await this.repositoryService.getPathEncryptionKey(),
          H = this.cursorCredsService.getRepoBackendUrl().includes("repo42.cursor.sh") && !this.cursorCredsService.getBackendUrl().includes("cursor.sh") && this.backgroundComposerDataService.getBackgroundComposerEnv() !== "prod",
          W = await this.aiService.backgroundComposerClient(),
          z = o,
          K = this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.forceMachineTemplate;
        let G,
          Y = [];
        if (e.data.fullConversationHeadersOnly.length > 0) {
          Y = this.composerDataService.getLoadedConversation(t.composerDataHandle).slice(0, -2);
          const Ee = this.composerDataService.getLastHumanBubble(e);
          if (!Ee) throw new Error("No last human message found");
          const ye = Ee.context ?? Ly();
          G = {
            ...Q_(),
            text: Ee.text,
            richText: Ee.richText ?? "",
            context: SS(ye),
            isSimulatedMsg: Ee.isSimulatedMsg,
            conversationState: HFe(e.data.conversationState),
            externalLinks: ye.externalLinks ?? [],
            documentationSelections: ye.selectedDocs ?? []
          };
        } else {
          const _e = e.data,
            Ee = _e.context;
          G = {
            ...Q_(),
            text: _e.text,
            richText: _e.richText,
            context: SS(Ee),
            conversationState: HFe(_e.conversationState),
            externalLinks: Ee.externalLinks ?? [],
            documentationSelections: Ee.selectedDocs ?? []
          };
        }
        Y.push(G);
        const Q = Y.at(-1);
        if (Q?.type !== qr.HUMAN) throw new Error("Last bubble is not a human message");
        if (t.onBeforeRequest?.(), this.composerStorageService.state.value.shouldSimulateStartBackgroundComposerError) throw new Ts("[Dev Tools] Simulated start background composer error");
        const X = n.autoBranch ? n.ref : n.baseRef,
          ee = X ? RJt(X) : void 0,
          te = this.backgroundComposerDataService.getBackgroundComposerEnv() === "fullLocal" ? {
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
        u && (te.ref = u);
        const re = e.data.createdFromBackgroundAgent?.kickoffMessageId ?? M;
        let se = g;
        if (se === void 0) try {
          se = await this.buildConversationActionFromComposer(e, re, Q?.isSimulatedMsg);
        } catch (_e) {
          this.structuredLogService.error("background_composer", "failed to build conversationAction; using minimal fallback action", _e, {
            bcId: a,
            requestId: I
          });
          const Ee = Q?.text ?? "",
            ye = new Qk({
              text: Ee,
              messageId: re,
              selectedContext: new Xse({}),
              isSimulatedMsg: Q?.isSimulatedMsg
            });
          se = new FI({
            action: {
              case: "userMessageAction",
              value: new h6e({
                userMessage: ye,
                sendToInteractionListener: !0
              })
            }
          });
        }
        const {
            selectedModel: oe
          } = t,
          le = oe != null,
          ce = oe ? this.modelConfigService.resolveModelParametersForSubmission(oe.modelId, oe.parameters, l?.maxMode) : [],
          ae = le ? [new mD({
            modelId: oe.modelId,
            maxMode: l?.maxMode ?? !0,
            parameters: ce.map(_e => new F3({
              id: _e.id,
              value: _e.value
            })),
            credentials: this.convertModelDetailsToRequestedModelCredentials(l)
          })] : [],
          de = _ ? hQa({
            repoUrl: i.url
          }) : [],
          ue = _ && de.length > 0,
          pe = this.workspaceContextService.getWorkspace(),
          me = pe.configuration ?? pe.folders[0]?.uri,
          fe = ue && me !== void 0 ? new XCt({
            id: pe.id,
            uri: me.toString()
          }) : void 0,
          be = {
            bcId: a,
            snapshotNameOrId: `${i.url}`,
            customSubagents: [],
            requestedAdditionalStoreIds: [],
            storeMounts: [],
            runEnvVars: {},
            externalMetadata: {},
            teamMcpServerNames: [],
            startForAuthIdOnTeam: "",
            devcontainerStartingPoint: te,
            snapshotWorkspaceRootPath: this.backgroundComposerDataService.getBackgroundComposerEnv() === "fullLocal" ? this.workspaceContextService.getWorkspace().folders[0].uri.fsPath : k8,
            prompt: "",
            richPrompt: "",
            returnImmediately: !0,
            files: [],
            repoUrl: i.url,
            source: Ll.EDITOR,
            modelDetails: le ? void 0 : l,
            additionalModelDetails: [],
            requestedModels: ae,
            repositoryInfo: {
              repositoryInfo: U,
              pathEncryptionKey: $ ?? "",
              shouldSyncIndex: !1,
              repositoryInfoShouldQueryStaging: j,
              queryOnlyRepoAccess: this.repositoryService.maybeGetQueryOnlyRepoAccess(U),
              repositoryInfoShouldQueryProd: H,
              repoQueryAuthToken: H ? this.serverConfigService.cachedServerConfig.indexingConfig?.repo42AuthToken ?? "" : ""
            },
            autoBranch: n.autoBranch,
            baseBranch: ee,
            forceVmBackend: r ? "anyrun" : s ? "legacy-firecracker" : void 0,
            forceCluster: z === "prod" ? void 0 : z,
            forceMachineTemplate: K,
            conversationHistory: Y.slice(0, -1).map(_e => new ky({
              text: _e.text ?? "",
              type: _e.type,
              richText: _e.richText ?? ""
            })),
            conversationAction: se,
            images: [],
            documentationIdentifiers: [],
            externalLinks: [],
            addInitialMessageToResponses: !0,
            promptGroupId: c,
            labels: de,
            usePrivateWorker: ue ? !0 : void 0,
            privateWorkspaceIdentifier: fe,
            conversationState: d,
            preFetchedBlobs: h ?? [],
            agentSessionId: p,
            kickoffMessageId: e.data.createdFromBackgroundAgent?.kickoffMessageId,
            name: f,
            skills: []
          };
        this.backgroundComposerDataService.setData("skipBuildCaches", !1);
        const ge = await W.startBackgroundComposerFromSnapshot(be, {
          signal: N.signal,
          headers: bh(M)
        });
        if (this.structuredLogService.debug("background_composer", "successfully made startBackgroundComposerFromSnapshot request", {
          bcId: a,
          requestId: I,
          response: ge
        }), T = !0, ge.composer?.bcId) return b = !0, y = ge.composer.bcId === a, S(), ge.composer.bcId;
      } catch (A) {
        if (this.structuredLogService.error("background_composer", "failed to make startBackgroundComposerFromSnapshot request", A, {
          bcId: a,
          requestId: I
        }), k(A), e.setData("status", "aborted"), A instanceof Ts) {
          const P = vL(A);
          if (P) {
            this.structuredLogService.info("background_composer", "Setting error details on capability", {
              bcId: a,
              composerId: e.data.composerId,
              errorDetails: P.toJsonString()
            });
            const M = this.composerDataService.getHandleIfLoaded(e.data.composerId),
              N = M ? this.composerDataService.getComposerCapability(M, lo.BACKGROUND_COMPOSER) : void 0;
            N && N.setErrorDetails({
              requestId: I ?? "",
              error: P
            });
          }
        }
        t.onError?.(A, {
          bcId: a,
          requestId: I ?? "",
          didRequestGoThrough: T
        });
      } finally {
        I !== void 0 && this.aiService.removeInprogressAIGeneration(I), this._bcCreationPromises.delete(a), b ? y || this.backgroundComposerDataService.setData("backgroundComposers", A => A.filter(P => P.bcId !== a)) : (this.backgroundComposerDataService.setData("backgroundComposers", A => A.bcId === a, "status", Io.ERROR), T || this.backgroundComposerDataService.setData("backgroundComposers", A => A.map(P => P.bcId === a ? {
          ...P,
          name: "Cloud agent failed to start"
        } : P))), e.setData("status", "completed");
      }
    }
    convertModelDetailsToRequestedModelCredentials(t) {
      return t.azureState?.useAzure === !0 ? {
        case: "azureCredentials",
        value: new Htt({
          apiKey: t.azureState.apiKey,
          baseUrl: t.azureState.baseUrl,
          deployment: t.azureState.deployment
        })
      } : t.bedrockState?.useBedrock === !0 ? {
        case: "bedrockCredentials",
        value: new Wtt({
          accessKey: t.bedrockState.accessKey,
          secretKey: t.bedrockState.secretKey,
          region: t.bedrockState.region,
          sessionToken: t.bedrockState.sessionToken
        })
      } : t.apiKey ? {
        case: "apiKeyCredentials",
        value: new $tt({
          apiKey: t.apiKey,
          baseUrl: t.openaiApiBaseUrl
        })
      } : {
        case: void 0
      };
    }
    revealFirstChangeInFile(t) {
      let n = 0;
      const i = () => {
        const o = this.inlineDiffService.inlineDiffs.nonReactive().find(a => a.uri.toString() === t.toString());
        return o ? (this.inlineDiffService.revealDiff(o.id), !0) : !1;
      };
      if (i()) return;
      const r = al();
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
      await this.commandService.executeCommand(hP, "background-composer");
    }
    async preloadLanguageServers() {
      if (!this.isPreloadingLanguageServers) try {
        const t = this.backgroundComposerDataService.data.inWindowBackgroundComposer?.detailedDiff;
        if (!t) return;
        const e = [],
          n = s => {
            if (!s || s === "/dev/null") return;
            const o = this.workspaceContextService.resolveRelativePath(s);
            o && e.push(o);
          };
        for (const s of t.diff?.diffs ?? []) n(s.to);
        for (const s of t.submoduleDiffs ?? []) for (const o of s.diff?.diffs ?? []) {
          const a = o.to;
          n(a ? MT(s.relativePath, a) : void 0);
        }
        e.sort((s, o) => s.toString().localeCompare(o.toString()));
        const i = new Map();
        for (const s of e) {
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
          if (Iu.isEqual(o.uri, a)) {
            i.delete(s);
            continue;
          }
          o.ref.dispose(), this._languageServerPreloadRefs.delete(s);
        }
        for (const [s, o] of i.entries()) {
          let a;
          try {
            a = await this.textModelService.createModelReference(o);
            const l = a.object.textEditorModel;
            if (!l || l.getLineCount() > 1e4) {
              a.dispose();
              continue;
            }
            this._languageServerPreloadRefs.set(s, {
              uri: o,
              ref: a
            });
          } catch (l) {
            a && a.dispose(), console.warn("Failed to preload language server for", o.toString(), l);
          }
        }
      } finally {
        this.isPreloadingLanguageServers = !1;
      }
    }
    async markBcAsRead(t) {
      const e = await this.aiService.backgroundComposerClient();
      try {
        await e.markBackgroundComposerRead({
          bcId: t
        });
      } catch (n) {
        console.error("[BackgroundComposer] Failed to mark BC as read", n);
      } finally {
        this.backgroundComposerDataService.setData("backgroundComposers", i => i.bcId === t, "isUnread", !1);
        const n = new Set(this.backgroundComposerDataService.data.viewedBcIds || []);
        n.has(t) && (n.delete(t), this.backgroundComposerDataService.setData("viewedBcIds", n));
      }
    }
    async insertSelectionIntoBackgroundComposerFollowUp(t) {
      const e = this.backgroundComposerDataService.getBackgroundComposerFollowUpInputDataHandle();
      let n;
      t?.origin === "editor" ? n = await SMr(this.aiService) : t?.origin === "terminal" && (n = await yEs(this.terminalService)), n && (this.cursorIgnoreService.shouldBlockUriFromReading(st.revive(n.uri)) || this.composerContextService.addContext({
        composerHandle: e,
        contextType: t?.origin === "terminal" ? "terminalSelections" : "selections",
        value: n
      }));
    }
    pingBackgroundComposerShownForever() {
      if (this._isPingingBackgroundComposerShownForever) throw new Error("Background composer shown forever ping already in progress");
      this._isPingingBackgroundComposerShownForever = !0;
      const t = this.bcIdForThisWindow();
      t && (async () => {
        let e = 0;
        const n = this._backgroundComposerShownPingCancellationToken;
        for (; !n.isCancellationRequested;) {
          const i = await QE(this.nativeHostService.getWindowInWindows(), n);
          if (!i || n.isCancellationRequested) return;
          const r = i.find(o => pF(o.remoteAuthority) === t);
          if (r && r.isVisible) try {
            if (await this.notifyBackgroundComposerShown(t, n), n.isCancellationRequested) return;
            e = 0;
          } catch (o) {
            if (n.isCancellationRequested) return;
            if (e++, console.error("Error pinging background composer shown forever:", o), e < 3) {
              await pd(1e3, n);
              continue;
            }
          }
          const s = Math.max(this.serverConfigService.cachedServerConfig.backgroundComposerConfig?.windowInWindowPingIntervalMs ?? 1e4, 1e3);
          await pd(s, n);
        }
      })().catch(e => {
        this._backgroundComposerShownPingCancellationToken.isCancellationRequested || console.error("Error pinging background composer shown forever:", e);
      });
    }
    async notifyBackgroundComposerShown(t, e = Qs.None) {
      try {
        const n = await QE(this.aiService.backgroundComposerClient(), e);
        if (!n || e.isCancellationRequested) return;
        const i = new AbortController(),
          r = e.onCancellationRequested(() => i.abort());
        try {
          if (e.isCancellationRequested) return;
          await n.notifyBackgroundComposerShown({
            bcId: t
          }, {
            timeoutMs: 1e4,
            signal: i.signal
          });
        } finally {
          r.dispose();
        }
      } catch (n) {
        e.isCancellationRequested || console.warn("Error notifying background composer shown:", n);
      }
    }
    getWindowBcMapping() {
      const t = this.storageService.get(Nry, -1);
      if (!t) return {};
      try {
        return JSON.parse(t);
      } catch {
        return {};
      }
    }
    saveWindowBcMapping(t) {
      this.storageService.store(Nry, JSON.stringify(t), -1, 1);
    }
    findWindowForBc(t) {
      const e = this.getWindowBcMapping();
      for (const [n, i] of Object.entries(e)) if (i.some(r => r.bcId === t)) return parseInt(n, 10);
    }
    cleanupWindowBcMapping(t) {
      const e = this.getWindowBcMapping(),
        n = t.toString();
      e[n] && (delete e[n], this.saveWindowBcMapping(e));
    }
    async restoreCachedBcWindowData(t) {
      const e = this.backgroundComposerDataService.workspacePersistentData.cachedInWindowBackgroundComposer;
      if (e && e.bcId === t && Date.now() - e.timestamp < l$x) try {
        const i = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(t);
        let r, s;
        i && (r = i.bc, s = i.detailedDiff, i.diffChangesHash);
        const o = {
          ...e.data,
          bc: r,
          detailedDiff: s,
          renderedDetailedDiffs: s
        };
        this.backgroundComposerDataService.setData("inWindowBackgroundComposer", o), this.backgroundComposerDataService.setData("inWindowBackgroundComposerLoadingStatus", "done"), this.backgroundComposerDataService.setData("inWindowBackgroundComposerUsingCache", !0), e.data.renderedSummary !== void 0 && this.backgroundComposerDataService.setData("inWindowBackgroundComposer", "renderedSummary", e.data.renderedSummary);
      } catch (i) {
        console.error("Error restoring cached background composer data:", i), this.backgroundComposerDataService.setWorkspacePersistentData("cachedInWindowBackgroundComposer", void 0), this.backgroundComposerDataService.saveWorkspacePersistentData(), this.backgroundComposerDataService.setData("inWindowBackgroundComposerUsingCache", !1), this.backgroundComposerDataService.setData("inWindowBackgroundComposerLoadingStatus", "loading-bg"), this.backgroundComposerDataService.setData("inWindowBackgroundComposer", void 0);
      }
    }
    attemptUpdateOptimizedDiffDetailsTracker() {
      if (this.bcIdForThisWindow() || this._attemptUpdateOptimizedDiffDetailsPromise) return;
      const t = this.backgroundComposerDataService.data.backgroundComposers.filter(e => e.hasStartedVm && !e.isArchived);
      if (this._optimizedDiffDetailsResponseMemo.size > 0) {
        const e = new Set(this.backgroundComposerDataService.data.backgroundComposers.filter(n => !n.isArchived).map(n => n.bcId));
        for (const n of this._optimizedDiffDetailsResponseMemo.keys()) e.has(n) || this._optimizedDiffDetailsResponseMemo.delete(n);
      }
      t.length !== 0 && (this._attemptUpdateOptimizedDiffDetailsPromise = (async () => {
        await OCi(t, async e => this.fetchOptimizedDiffDetailsAndUpdate(e.bcId), {
          max: 8
        });
      })().catch(e => {
        console.warn("Optimized diff batch update failed:", e);
      }).finally(() => {
        this._attemptUpdateOptimizedDiffDetailsPromise = void 0;
      }));
    }
    async fetchOptimizedDiffDetailsAndUpdate(t, e) {
      return this._fetchOptimizedDiffDetailsAndUpdateImpl(t, e);
    }
    toOptimizedDiffDetailsResponse(t, e, n) {
      if (e !== void 0) {
        const r = this._optimizedDiffDetailsResponseMemo.get(t);
        if (r?.hash === e) return r.msg;
      }
      const i = new rCi({
        diff: n.diff,
        submoduleDiffs: n.submoduleDiffs ?? []
      });
      return e !== void 0 && this._optimizedDiffDetailsResponseMemo.set(t, {
        hash: e,
        msg: i
      }), i;
    }
    async handleOptimizedDiffDetailsRequest(t) {
      try {
        const e = await this.fetchOptimizedDiffDetailsAndUpdate(t.bcId, {
          forceRefresh: t.forceRefresh
        });
        let n = e?.detailedDiff,
          i = e?.diffChangesHash;
        if (!n) {
          const r = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(t.bcId).catch(() => {});
          r?.detailedDiff && (n = this.toOptimizedDiffDetailsResponse(t.bcId, r.diffChangesHash, r.detailedDiff), i = r.diffChangesHash);
        }
        this.backgroundComposerEventService.fireDidResolveOptimizedDiffDetails({
          requestId: t.requestId,
          bcId: t.bcId,
          detailedDiff: n,
          diffChangesHash: i
        });
      } catch (e) {
        const n = e instanceof Error ? e.message : String(e);
        console.warn("[bgComposer] Failed optimized diff details request from event bridge", {
          bcId: t.bcId,
          requestId: t.requestId,
          message: n
        }), this.backgroundComposerEventService.fireDidResolveOptimizedDiffDetails({
          requestId: t.requestId,
          bcId: t.bcId,
          error: n
        });
      }
    }
    computeDiffStatsFromResponse(t) {
      let e = 0,
        n = 0,
        i = 0;
      return t.diff && (i += t.diff.diffs.length, t.diff.diffs.forEach(r => {
        e += r.added || 0, n += r.removed || 0;
      })), t.submoduleDiffs && t.submoduleDiffs.forEach(r => {
        !r.errored && r.diff?.diffs && (i += r.diff.diffs.length, r.diff.diffs.forEach(s => {
          e += s.added || 0, n += s.removed || 0;
        }));
      }), {
        totalFiles: i,
        totalAdded: e,
        totalRemoved: n
      };
    }
    async _fetchOptimizedDiffDetailsAndUpdateImpl(t, e) {
      const n = e?.forceRefresh ?? !1,
        i = this._fetchOptimizedDiffDetailsPromises.get(t);
      if (i && this.structuredLogService.debug("background_composer", "Found in-flight optimized diff fetch request", {
        bcId: t,
        forceRefresh: n
      }), i && !n) return this.structuredLogService.debug("background_composer", "Reusing in-flight optimized diff fetch request", {
        bcId: t
      }), i;
      if (i && n) {
        this.structuredLogService.debug("background_composer", "Waiting for in-flight optimized diff fetch before force refresh", {
          bcId: t
        });
        try {
          await i, this.structuredLogService.debug("background_composer", "Finished waiting for in-flight optimized diff fetch; continuing force refresh", {
            bcId: t
          });
        } catch {
          this.structuredLogService.debug("background_composer", "In-flight optimized diff fetch failed; proceeding with force refresh", {
            bcId: t
          });
        }
      }
      const r = (async () => {
        const s = this.backgroundComposerDataService.data.backgroundComposers.find(a => a.bcId === t),
          o = a => {
            s && this.backgroundComposerDataService.setData("backgroundComposers", l => l.bcId === t, a);
          };
        try {
          o({
            isComputingDiffs: !0,
            diffComputingStage: "fetching-hash"
          });
          const a = await this.aiService.backgroundComposerClient(),
            c = (await a.getBackgroundComposerChangesHash({
              bcId: t
            })).hash,
            u = n ? void 0 : await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(t).catch(() => {}),
            d = !!u?.detailedDiff && u.diffChangesHash === c;
          if (!n && d && u?.detailedDiff) return o({
            isComputingDiffs: !1,
            diffComputingStage: "done"
          }), {
            detailedDiff: this.toOptimizedDiffDetailsResponse(t, c, u.detailedDiff),
            diffChangesHash: c
          };
          !n && s?.diffChangesHash === c && this.structuredLogService.debug("background_composer", "Optimized diff hash unchanged but cache is missing or stale; fetching details", {
            bcId: t,
            currentHash: c,
            cachedHash: u?.diffChangesHash,
            hasCachedDiff: !!u?.detailedDiff
          }), o({
            diffComputingStage: "fetching-diffs"
          });
          const h = await a.getOptimizedDiffDetails({
              bcId: t
            }),
            p = this.computeDiffStatsFromResponse(h);
          o({
            diffStats: p,
            diffChangesHash: c,
            isComputingDiffs: !1,
            diffComputingStage: "done",
            cachedFileCount: p.totalFiles
          }), this._optimizedDiffDetailsResponseMemo.set(t, {
            hash: c,
            msg: h
          });
          try {
            const g = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(t).catch(() => {});
            (!g?.detailedDiff || g.diffChangesHash !== c) && (await this.backgroundComposerCachedDetailsStorageService.storeCachedDetails(t, {
              ...g,
              detailedDiff: h,
              diffChangesHash: c
            }));
          } catch (g) {
            console.warn("[bgComposer] Failed to update cached optimized diff details", g);
          }
          const f = this.getForegroundComposerIdForBc(t);
          if (f) {
            const g = this.composerDataService.getHandleIfLoaded(f);
            g && this.composerDataService.updateComposerDataSetStore(g, _ => {
              _("filesChangedCount", p.totalFiles), _("totalLinesAdded", p.totalAdded), _("totalLinesRemoved", p.totalRemoved);
            });
          }
          return {
            detailedDiff: h,
            diffChangesHash: c
          };
        } catch (a) {
          o({
            isComputingDiffs: !1,
            diffComputingStage: "done"
          });
          const l = Dss(a);
          if (l === "expected-transient-not-found") {
            this.structuredLogService.debug("background_composer", "Optimized diff is not available yet", {
              bcId: t
            });
            return;
          }
          if (l === "terminal") {
            this.structuredLogService.warn("background_composer", "Optimized diff fetch ended after terminal error", {
              bcId: t,
              error: a instanceof Error ? a.message : String(a)
            });
            return;
          }
          throw a;
        }
      })();
      this._fetchOptimizedDiffDetailsPromises.set(t, r);
      try {
        return await r;
      } finally {
        this._fetchOptimizedDiffDetailsPromises.get(t) === r && this._fetchOptimizedDiffDetailsPromises.delete(t);
      }
    }
    async ensureDiffStatsForBc(t, e = !1) {
      const n = this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === t);
      n || (await this.loadSelectedBackgroundComposer(t));
      const i = n ?? this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === t);
      i && (e !== !0 && i.diffStats || i.isComputingDiffs || i.status === Io.FINISHED && i.hasStartedVm && !i.isArchived && (await this.fetchOptimizedDiffDetailsAndUpdate(t, {
        forceRefresh: !1
      })));
    }