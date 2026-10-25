_syncAgentHeaders(e) {
          this._dirtyAgentHeaderIds?.clear(), this._dirtyAgentHeaderFlush?.cancel();
          const t = this._sidebarCloudAgentFilter(),
            n = this._cloudAgents.filter(a => SKh(a, t)),
            i = [...this._loadableSubagents.values()].filter(a => a.sideChatInfo !== void 0),
            r = new Map(this._agentHeaders.value.map(a => [a.id, a])),
            s = [];
          let o = !1;
          for (const a of n) {
            const c = a.privateWorkspaceIdentifier ?? this._createBackgroundComposerEnvironmentReference(a.bcId, a.workspaceRootPath);
            this.agentProjectService.ensureCloudAssignment(a.bcId, c, tM_(a));
            const l = r.get(a.bcId);
            if (l) {
              o = this._updateAgentHeader(l, a) || o, s.push(l);
              continue;
            }
            s.push(this._makeAgentHeader(a));
          }
          for (const a of i) s.push(this._getOrCreateLoadableSubagentHeader(a));
          (o || !yKh(this._agentHeaders.value, s)) && this._agentHeaders.set(s), e?.deferProjectPersist || this.agentProjectService.persistAll();
        }
        _sidebarCloudAgentFilter() {
          return {
            loadableSubagents: this._loadableSubagents,
            excludedHiddenSources: this.storageService !== void 0 ? this._excludedHiddenCloudAgentSources() : new Set(),
            explicitlyShownBcIds: new Set([...(this._pinnedAgentIds?.value ?? []), ...(this._serverPinnedBcIds ?? []), ...(this._onDemandDisplayedCloudAgentIds ?? [])])
          };
        }
        _markAgentHeadersDirty(e) {
          for (const t of e) this._dirtyAgentHeaderIds?.add(t);
          this._dirtyAgentHeaderFlush?.isScheduled() === !1 && this._dirtyAgentHeaderFlush.schedule();
        }
        _onProjectMembershipChanged(e) {
          const t = this._cloudAgents.filter(n => n.managerAgentId?.trim() === e.managerBcId).map(n => n.bcId);
          for (const n of [e.managerBcId, ...e.changedWorkerIds, ...t]) this._dirtyAgentHeaderIds?.add(n);
          this._dirtyAgentHeaderFlush?.cancel(), this._flushDirtyAgentHeaders();
        }
        _markApprovalHeadersDirty(e) {
          this._markAgentHeadersDirty([e, ...this._projectManagerIdsForWorker(e)]);
        }
        _flushDirtyAgentHeaders() {
          if (this._dirtyAgentHeaderIds.size === 0) return;
          const e = [...this._dirtyAgentHeaderIds];
          this._dirtyAgentHeaderIds.clear();
          const t = this._sidebarCloudAgentFilter(),
            n = new Map(this._agentHeaders.value.map(s => [s.id, s])),
            i = [];
          for (const s of e) {
            const o = CYt(this._cloudAgents, s),
              a = n.get(s);
            if ((o !== void 0 && SKh(o, t)) !== (a !== void 0)) {
              this._syncAgentHeaders();
              return;
            }
            a !== void 0 && o !== void 0 && i.push([a, o]);
          }
          let r = !1;
          for (const [s, o] of i) r = this._updateAgentHeader(s, o) || r;
          r && this._agentHeaders.set([...this._agentHeaders.value]);
        }
        _getOrCreateHeaderForAgent(e) {
          if (this._loadableSubagents.has(e.bcId)) return this._getOrCreateLoadableSubagentHeader(e);
          const t = this._sidebarCloudAgentFilter(),
            n = u3o(e, t),
            i = this._agentHeaders.value.find(o => o.id === e.bcId);
          if (i) {
            const o = this._updateAgentHeader(i, e);
            return !Q1t(e) || n ? this._moveDisplayedCloudAgentToLoadable(e, i) : o && this._agentHeaders.set([...this._agentHeaders.value]), i;
          }
          const r = this._cloudAgents.some(o => o.bcId === e.bcId);
          if (n) {
            const o = this._getOrCreateLoadableSubagentHeader(e);
            return r && this._moveDisplayedCloudAgentToLoadable(e, o), o;
          }
          if (Htr(e.source) && !r) return this._getOrCreateLoadableSubagentHeader(e);
          const s = this._makeAgentHeader(e);
          return (!e.isOwnedByDifferentTeamMember || r) && Q1t(e) && this._agentHeaders.set([s, ...this._agentHeaders.value]), s;
        }
        _getOrCreateLoadableSubagentHeader(e) {
          const t = this._loadableSubagentHeaders.get(e.bcId);
          if (t) return this._updateAgentHeader(t, e), t;
          const n = this._makeAgentHeader(e);
          return this._loadableSubagentHeaders.set(e.bcId, n), n;
        }
        _getCloudSubagentHeaders() {
          const e = [];
          for (const t of this._loadableSubagents.values()) {
            if (t.sideChatInfo !== void 0 || t.isOwnedByDifferentTeamMember) continue;
            const n = this._getOrCreateLoadableSubagentHeader(t),
              i = n.subagentParentId?.trim();
            e.push({
              header: n,
              parent: i ? this.getAgentHeader(i) : void 0
            });
          }
          return e;
        }
        _clearLoadableSubagentHeader(e) {
          this._loadableSubagentHeaders.delete(e);
        }
        _dropUnownedLoadableSubagentHeader(e) {
          this._loadableSubagents?.has(e) === !0 || this._projectWorkerStatusSeededHeaderIds?.has(e) === !0 || this._cloudAgents?.some(t => t.bcId === e) === !0 || this._clearLoadableSubagentHeader(e);
        }
        _removeLoadableSubagentRegistration(e, t) {
          const n = this._loadableSubagents.get(e)?.sideChatInfo !== void 0;
          this._projectedCloudSubagentStatus.delete(e), this._projectedCloudSubagentTitle.delete(e), this._cloudSubagentWakeupHydration.delete(e), this._cloudSubagentCompletionLedger.forgetInProgressObservation(e), this.backgroundWorkService.clearSubagentWork(e), t?.preserveHeaderSubscription !== !0 && (this._cloudSubagentLeases.forget(e), this._releaseLoadableSubagentHeaderStream(e), this._clearLoadableSubagentHeaderStreamConsumer(e)), this._loadableSubagents.delete(e), t?.preserveHeaderSubscription !== !0 && this._clearLoadableSubagentHeader(e), this._releasedCloudSubagentStreamFacts.delete(e), this._retiredLoadableSubagents?.delete(e), n && this._syncAgentHeaders();
        }
        _updateAgentHeader(e, t, n) {
          this._settleStaleCloudMcpAuthQueries?.(t.bcId, t);
          let i = !1,
            r = !1;
          const o = this._perAgentState(t.bcId)?.loadedAgent,
            a = o?.pullRequestState.value,
            c = a?.type === "resolved" ? a.value : void 0,
            l = Fqh({
              candidates: Bqh(o?.pullRequestStates?.value),
              fallback: c,
              currentPrUrl: e.prUrl.value
            }) || t.prUrl,
            u = this._resolveCloudSubagentParent(t.bcId, t)?.parentComposerId,
            h = t.sideChatInfo ? gN : t.cloudSubagentParent?.subagentTypeName?.trim() || void 0;
          e.subagentParentId !== u && (e.subagentParentId = u, i = !0, r = !0), e.subagentTypeName !== h && (e.subagentTypeName = h, i = !0, r = !0);
          const p = t.startedAsNewProject === !0;
          e.startedAsNewProject !== void 0 && e.startedAsNewProject.value !== p && (e.startedAsNewProject.set(p), i = !0);
          const g = t.publishButtonHidden !== !1;
          e.publishButtonHidden !== void 0 && e.publishButtonHidden.value !== g && (e.publishButtonHidden.set(g), i = !0);
          const f = t.publishButtonReconnect === !0;
          e.publishButtonReconnect !== void 0 && e.publishButtonReconnect.value !== f && (e.publishButtonReconnect.set(f), i = !0);
          const v = t.initiatedEnvSetup === !0;
          e.initiatedEnvSetup !== void 0 && e.initiatedEnvSetup.value !== v && (e.initiatedEnvSetup.set(v), i = !0), o?.composerDataHandle && (ZOo(o.composerDataHandle, t.cloudSubagentParent), ijh(o.composerDataHandle, t.sideChatInfo), c3o(o.composerDataHandle, t), rUn(o.composerDataHandle, t)), this._followPrivateWorkerWorkspaceRoot(t);
          const b = _Ei(this._perAgentState(t.bcId)?.placementWorkspaceRootPath ?? t.workspaceRootPath) ?? XU,
            y = e.environment.value,
            w = t.privateWorkspaceIdentifier ?? (hFh(y, t.bcId, b) ? y : this._createBackgroundComposerEnvironmentReference(t.bcId, b));
          i = kye(e.isArchived, t.isArchived) || i, Wd(w, y) || e.environment.set(w);
          const E = o?.composerDataHandle?.data,
            x = t.usePrivateWorker,
            A = t.environmentName,
            M = t.environmentPublicId,
            D = this._findSubagentParentTargetEnvironment?.(t);
          let L = this._rowDerivedHeaderFields?.get(t);
          if (L === void 0 || L.environmentReference !== w || L.usePrivateWorker !== x || L.environmentName !== A || L.environmentPublicId !== M || L.parentTargetEnvironment !== D) {
            const j = gB(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : []));
            L = {
              environmentReference: w,
              usePrivateWorker: x,
              environmentName: A,
              environmentPublicId: M,
              parentTargetEnvironment: D,
              targetEnvironment: gFh({
                childTargetEnvironment: mFh(t, w, x),
                parentTargetEnvironment: D
              }),
              normalizedRepoUrls: j,
              transportRepoUrls: t.transportRepoUrls?.length ? t.transportRepoUrls : Z1t(j)
            }, this._rowDerivedHeaderFields?.set(t, L);
          }
          const O = L.targetEnvironment;
          Wd(e.targetEnvironment, O) || (e.targetEnvironment = O, i = !0), i = kye(e.name, t.name ?? (e.name.value || n$e)) || i, i = kye(e.status, this._resolveCloudHeaderStatus(t.bcId, t)) || i, e.hasPendingInteraction !== void 0 && (i = kye(e.hasPendingInteraction, this._resolveCloudHeaderPendingInteraction(t.bcId, t)) || i);
          const F = k3o(t);
          if (i = kye(e.lastUpdatedAt, Math.max(e.lastUpdatedAt.value, E?.lastUpdatedAt ?? 0, F)) || i, i = kye(e.hasUnreadMessages, this._applyPendingReadOverride(t).isUnread ?? !1) || i, e.isProject !== void 0 && (i = kye(e.isProject, t.isProject === !0) || i), e.projectAppearance !== void 0 && !l3o(e.projectAppearance.value, t.projectAppearance) && e.projectAppearance.set(t.projectAppearance), e.privateWorkerId !== void 0 && (i = kye(e.privateWorkerId, t.privateWorkerId) || i), e.privateWorkerDisplayName !== void 0 && (i = kye(e.privateWorkerDisplayName, t.privateWorkerDisplayName) || i), e.sharedProjectRootId !== void 0 && (i = kye(e.sharedProjectRootId, t.sharedProjectRootId) || i), e.readOnlyForViewer !== void 0 && (i = kye(e.readOnlyForViewer, t.readOnlyForViewer === !0) || i), i = kye(e.prUrl, l) || i, e.cloudSource !== t.source) {
            const j = e.cloudSource;
            e.cloudSource = t.source, this._rehydrateLoadedAgentAfterCloudSourceChange(t.bcId, o, j, t.source), i = !0;
          }
          const H = L.normalizedRepoUrls,
            B = L.transportRepoUrls;
          e.transportRepoUrls !== void 0 && !yKh(e.transportRepoUrls.value, B) && e.transportRepoUrls.set(B);
          const G = JOh(E, t.branchName);
          return i = this._syncCloudTrackedGitRepos(e, UFh({
            workspaceRootPath: t.workspaceRootPath,
            normalizedRepoUrls: H,
            activeBranchName: G,
            branchesByRepo: t.branchesByRepo,
            activeBranchLastInteractionAt: t.updatedAt ?? t.createdAt ?? 0
          })) || i, r && n?.isNewHeader !== !0 && this._onDidChangeCloudSubagentHeaderLineage.fire(t.bcId), i;
        }
        _rehydrateLoadedAgentAfterCloudSourceChange(e, t, n, i) {
          if (!(q7e(n) !== q7e(i)) || t === void 0 || t.isDisposed) return;
          const s = this._backend.activeStreams.get(e);
          s !== void 0 && (this._reconcileEventNotificationsAfterCloudSourceBoundaryChange(e, t.composerDataHandle, s, i).catch(o => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to reconcile event notifications after cloud source change", {
              agentId: e,
              error: o instanceof Error ? o.message : String(o)
            });
          }), this._startPostAttachPipeline(e, t.composerDataHandle, s));
        }
        async _reconcileEventNotificationsAfterCloudSourceBoundaryChange(e, t, n, i) {
          const r = q7e(i),
            s = r ? await this._collectEventNotificationsByUserMessageIdFromState(n, i) : new Map();
          bh(() => {
            for (const o of t.data.fullConversationHeadersOnly) {
              const a = t.data.conversationMap[o.bubbleId];
              if (a?.type !== kr.HUMAN || a.eventNotification === void 0 && !r) continue;
              const c = r ? s.get(a.bubbleId) : void 0;
              if (r && !s.has(a.bubbleId) || E1h(a.eventNotification, c)) continue;
              const l = {
                ...a,
                eventNotification: c
              };
              t.setData("conversationMap", a.bubbleId, "eventNotification", c), this._refreshPrLifecycleFromSubscriptionEvent(c);
              const u = t.data.fullConversationHeadersOnly.findIndex(h => h.bubbleId === a.bubbleId);
              u >= 0 && t.setData("fullConversationHeadersOnly", OG(u, jE(l)));
            }
          });
        }
        async _collectEventNotificationsByUserMessageIdFromState(e, t) {
          const n = e.conversationState.value;
          if (n === void 0) return new Map();
          const i = Vh(),
            r = new J5(LG),
            s = new J5(o0),
            o = new Map();
          for (const a of n.turns) {
            const c = await e.blobStore.getBlob(i, a),
              l = r.deserialize(c);
            if (l.turn.case !== "agentConversationTurn") continue;
            const u = l.turn.value.userMessage;
            if (u.length === 0) continue;
            const h = await e.blobStore.getBlob(i, u),
              p = s.deserialize(h),
              g = p.messageId.trim();
            g.length !== 0 && o.set(g, Yqt(t, p));
          }
          return o;
        }
        _syncCloudTrackedGitRepos(e, t) {
          const {
            rows: n,
            didReplaceList: i,
            didUpdateRepoUrls: r
          } = LM_(e.trackedGitRepos.value, t);
          return i && e.trackedGitRepos.set(n), i || r;
        }
        _createBackgroundComposerUri(e, t) {
          const n = t?.trim() ?? "",
            i = n.length === 0 ? XU : _Ei(n);
          return i === void 0 && this.structuredLogService?.warn("background_composer", "CloudAgentRepository: cloud agent workspace root has no URI spelling; using the hosted default", {
            agentId: e,
            rootPathLength: n.length
          }), Ae.from({
            scheme: "vscode-remote",
            authority: `background-composer+${e}`,
            path: i ?? XU
          });
        }
        _createBackgroundComposerEnvironmentReference(e, t) {
          const n = this._createBackgroundComposerUri(e, t);
          return yEo(n);
        }
        _getCloudAgentScmRepositoryCandidates(e, t) {
          const n = yir(t),
            i = [],
            r = s => {
              const o = s?.trim();
              o && !i.includes(o) && i.push(o);
            };
          for (const s of e.trackedGitRepos.value) {
            const o = s.repoUrl.value ? RYd(s.repoUrl.value) : void 0;
            o?.repo && r(eDo({
              workspaceRootPath: n,
              repoName: o.repo
            })), s.repoPath.includes("#") || r(s.repoPath);
          }
          return i;
        }
        async _openCloudAgentScmRepositoriesInWorkspace(e, t, n) {
          for (const i of e) {
            if (n.aborted) return;
            try {
              await t.instantiationService.invokeFunction(r => r.get(Wn).executeCommandWithAbortSignal("git.openRepository", n, i));
            } catch {}
          }
        }
        async _openCloudAgentScmRepositoriesUntilProviderReady(e, t, n, i) {
          const r = t.instantiationService.invokeFunction(s => s.get(Gk));
          await this._openCloudAgentScmRepositoriesInWorkspace(this._getCloudAgentScmRepositoryCandidates(e, n), t, i), !(r.hasGitContextProvider() || i.aborted) && (await j5e(r.waitForGitContextProvider(), "Cloud agent workspace ready hooks released", i), await this._openCloudAgentScmRepositoriesInWorkspace(this._getCloudAgentScmRepositoryCandidates(e, n), t, i));
        }
        _installCloudWorkspaceReadyHooks(e, t, n, i) {
          const r = this._ensurePerAgent(e);
          r.resolvedWorkspaceConnectionListener?.dispose();
          const s = new We();
          r.resolvedWorkspaceConnectionListener = s;
          const o = new AbortController();
          s.add(en(() => o.abort(AYh)));
          const a = o.signal,
            c = () => {
              this._openCloudAgentScmRepositoriesUntilProviderReady(t, n.object, i, a).catch(u => {
                a.aborted || Ia(u) || this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to open cloud agent SCM repositories after workspace ready", {
                  agentId: e,
                  error: u instanceof Error ? u : void 0
                });
              });
            },
            l = () => {
              try {
                return n.object.instantiationService.invokeFunction(u => u.get(Gk).hasGitContextProvider() && u.get(H0).repositoryCount > 0);
              } catch {
                return !1;
              }
            };
          c();
          try {
            const u = n.object.instantiationService.invokeFunction(p => p.get(Y7e));
            let h = u.connectionState.value;
            s.add(u.connectionState.onChange(p => {
              const g = h;
              h = p, p === "connected" && (g === "reconnecting" && l() || c());
            }));
          } catch {}
          this._startWorkspaceConnectionAfterVmReady(e);
        }
        _findSubagentParentTargetEnvironment(e) {
          if (e.usePrivateWorker !== !0) return;
          const t = this._resolveCloudSubagentParent?.(e.bcId, e)?.parentComposerId;
          return t === void 0 ? void 0 : (this._agentHeaders?.value.find(i => i.id === t) ?? this._loadableSubagentHeaders?.get(t))?.targetEnvironment;
        }
        _makeAgentHeader(e) {
          const t = e.privateWorkspaceIdentifier ?? this._createBackgroundComposerEnvironmentReference(e.bcId, e.workspaceRootPath),
            n = new zd([]),
            i = e.transportRepoUrls?.length ? e.transportRepoUrls : Z1t(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : [])),
            r = new zd(t),
            s = e.subagentParentId ?? (e.cloudSubagentParent?.parentAgentId?.trim() || void 0),
            o = e.sideChatInfo ? gN : e.cloudSubagentParent?.subagentTypeName?.trim() || void 0,
            a = ok_({
              subagentParentId: s,
              subagentTypeName: o,
              source: "cloud"
            });
          a !== void 0 && this._stampInteractiveChildInboxParent(a);
          const c = {
            id: e.bcId,
            subagentParentId: s,
            subagentTypeName: o,
            projectId: this.agentProjectService.getMembership(e.bcId) ?? "",
            isArchived: new zd(e.isArchived),
            environment: r,
            targetEnvironment: gFh({
              childTargetEnvironment: mFh(e, t),
              parentTargetEnvironment: this._findSubagentParentTargetEnvironment?.(e)
            }),
            name: new zd(n$e),
            source: "cloud",
            cloudSource: e.source,
            startedAsNewProject: new zd(e.startedAsNewProject === !0),
            publishButtonHidden: new zd(e.publishButtonHidden !== !1),
            publishButtonReconnect: new zd(e.publishButtonReconnect === !0),
            initiatedEnvSetup: new zd(e.initiatedEnvSetup === !0),
            isOwnedByDifferentTeamMember: e.isOwnedByDifferentTeamMember,
            privateWorkerDisplayName: new zd(e.privateWorkerDisplayName),
            privateWorkerId: new zd(e.privateWorkerId),
            sharedProjectRootId: new zd(e.sharedProjectRootId),
            readOnlyForViewer: new zd(e.readOnlyForViewer === !0),
            nameLocked: new zd(void 0),
            appearanceLocked: new zd(void 0),
            pinnedWorkerOffline: new zd(this._backend?.activeStreams.get(e.bcId)?.pinnedWorkerOffline?.value === !0),
            status: new zd("in_progress"),
            hasPendingInteraction: new zd(e.hasPendingInteraction === !0),
            createdAt: e.createdAt ?? 0,
            lastUpdatedAt: new zd(e.updatedAt ?? e.createdAt ?? 0),
            subtitle: new zd(void 0),
            trackedGitRepos: n,
            transportRepoUrls: new zd(i),
            hasUnreadMessages: new zd(!1),
            conversationState: new zd(void 0),
            isProject: new zd(e.isProject === !0),
            projectAppearance: new zd(e.projectAppearance),
            blobStore: this._createHeaderBlobStore(e.bcId),
            prUrl: new zd(void 0)
          };
          return this._updateAgentHeader(c, e, {
            isNewHeader: !0
          }), this._hydrateHeaderConversationStateFromCache(e.bcId), c;
        }
        async _createWorkspaceReference(e, t) {
          const n = Date.now(),
            i = this._createBackgroundComposerEnvironmentReference(e, t);
          let r;
          try {
            return r = await this.workspaceCollectionService.createWorkspaceReference(i, P1.Unknown), this._recordCloudAgentWorkspaceConnectionOutcome({
              agentId: e,
              phase: "workspace_reference",
              outcome: "connected",
              durationMs: Date.now() - n
            }), r;
          } catch (s) {
            throw r?.dispose(), this._recordCloudAgentWorkspaceConnectionOutcome({
              agentId: e,
              phase: "workspace_reference",
              outcome: "failed",
              durationMs: Date.now() - n,
              error: s
            }), s;
          }
        }
        _recordCloudAgentWorkspaceConnectionOutcome(e) {
          const t = this._getCloudAgentStatus(e.agentId),
            n = {
              phase: e.phase,
              outcome: e.outcome,
              remoteName: "background-composer",
              cloudAgentStatus: t === void 0 ? "unknown" : String(t)
            };
          this.metricsService.increment({
            stat: "cloud_agent.workspace_connection",
            tags: n
          }), this.metricsService.distribution({
            stat: "cloud_agent.workspace_connection.duration_ms",
            value: e.durationMs,
            tags: n
          }), e.outcome !== "connected" && this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: cloud agent workspace connection outcome", {
            ...FLo(e.error),
            agentId: e.agentId,
            phase: e.phase,
            outcome: e.outcome,
            durationMs: e.durationMs,
            remoteName: "background-composer",
            cloudAgentStatus: t
          });
        }
        _createResolvingWorkspaceFactory(e, t) {
          const n = this._ensurePerAgent(e),
            i = t.kind === "noRepo" ? "noRepoWorkspaceReference" : "resolvedWorkspaceReference",
            r = new zd(void 0);
          let s = !1,
            o;
          const a = h => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to resolve private-worker workspace reference", {
                agentId: e,
                error: h instanceof Error ? h : void 0
              });
            },
            c = () => new Error(`Cloud agent was disposed before workspace reference resolved. agentId=${e}`),
            l = h => {
              const p = r.value?.object;
              if (p !== void 0) return Promise.resolve(p);
              const g = n.loadedAgent;
              if (!g || g.isDisposed) return Promise.reject(c());
              if (o !== void 0) return o;
              const f = (async () => {
                let v;
                try {
                  v = await this.workspaceCollectionService.createWorkspaceReference(t.kind === "noRepo" ? p$ : t.workspaceIdentifier, h);
                  const b = n.loadedAgent;
                  if (!NKh(b, g)) throw v.dispose(), v = void 0, c();
                  return n[i]?.dispose(), n[i] = OKh(v, r, () => {
                    s = !1;
                  }), r.set(v), t.kind === "privateWorker" && this._installCloudWorkspaceReadyHooks(e, b.header, v, t.workspaceRootPath), v.object;
                } catch (b) {
                  throw v?.dispose(), t.kind === "privateWorker" && a(b), b;
                } finally {
                  o = void 0;
                }
              })();
              return o = f, f;
            };
          t.kind === "privateWorker" && (n.maybeStartWorkspaceConnection = () => {
            r.value === void 0 && s && l(P1.Unknown).catch(() => {});
          });
          const u = {
            load: h => (s = !0, l(h)),
            workspace: GFh(r)
          };
          return t.kind === "noRepo" ? {
            ...u,
            noRepo: !0
          } : u;
        }
        _createWorkspaceFactory(e, t, n, i) {
          if (_8_(i)) return this._createResolvingWorkspaceFactory(e, {
            kind: "noRepo"
          });
          if (n !== void 0) return this._createResolvingWorkspaceFactory(e, {
            kind: "privateWorker",
            workspaceRootPath: t,
            workspaceIdentifier: n
          });
          const r = JMo(i);
          return r.kind === "guest" ? this._createLazyWorkspaceFactory(e, t, r.hostAgentId) : this._createLazyWorkspaceFactory(e, t);
        }
        _createLazyWorkspaceFactory(e, t, n = e) {
          const i = this._ensurePerAgent(e);
          i.placementWorkspaceRootPath === void 0 && this._adoptWorkerWorkspaceRootFromMachine(e);
          const r = () => i.placementWorkspaceRootPath ?? _Ei(t) ?? t;
          let s = 0;
          const o = new zd(void 0),
            a = GFh(o),
            c = {
              get value() {
                return a.value ?? i.optimisticWorkspaceReference?.object;
              },
              onChange(D) {
                const L = new We();
                return L.add(a.onChange(() => D(c.value))), L;
              }
            };
          let l = !1,
            u = !1,
            h,
            p;
          const g = [],
            f = D => {
              for (const L of g.splice(0)) L.resolve(D);
            },
            v = D => {
              for (const L of g.splice(0)) L.reject(D);
            },
            b = () => {
              i.optimisticWorkspaceReference?.dispose(), delete i.optimisticWorkspaceReference;
            },
            y = () => w() ?? new Promise((D, L) => {
              g.push({
                resolve: D,
                reject: L
              });
            }),
            w = () => {
              const D = o.value?.object;
              if (D !== void 0) return Promise.resolve(D);
              if (h !== void 0) return h;
              const L = i.loadedAgent;
              if (!L || L.isDisposed) {
                b();
                const G = new Error(`Cloud agent was disposed before workspace reference resolved. agentId=${e}`);
                return v(G), Promise.reject(G);
              }
              if (!l || this._shouldAwaitWorkerPlacement({
                agentId: e,
                machineOwnerAgentId: n
              })) return;
              u = !0;
              const O = r(),
                F = s;
              let H = !1;
              const B = this._createWorkspaceReference(n, O).then(G => {
                const j = i.loadedAgent,
                  q = j !== void 0 && j !== L;
                if (!NKh(j, L)) {
                  G.dispose(), q || b();
                  const z = new Error(`Cloud agent was disposed before workspace reference resolved. agentId=${e}`);
                  throw v(z), z;
                }
                return F !== s ? (G.dispose(), H = !0, y()) : (i.resolvedWorkspaceReference?.dispose(), i.resolvedWorkspaceReference = OKh(G, o, () => {
                  l = !1;
                }), p = O, o.set(G), b(), f(G.object), this._installCloudWorkspaceReadyHooks(e, j.header, G, O), G.object);
              }).catch(G => {
                if (H) throw G;
                const j = i.loadedAgent;
                if (!j || j.isDisposed) throw b(), v(G), G;
                if (F !== s) return y();
                throw u = !1, v(G), G;
              }).finally(() => {
                h === B && (h = void 0);
              });
              return h = B, B;
            },
            E = () => {
              o.value === void 0 && l && (u || w()?.catch(() => {}));
            };
          i.maybeStartWorkspaceConnection = E;
          const x = () => {
            if (p === r()) return;
            s++, h = void 0, u = !1;
            const D = i.resolvedWorkspaceReference;
            if (D !== void 0) {
              const L = l;
              i.resolvedWorkspaceConnectionListener?.dispose(), i.resolvedWorkspaceConnectionListener = void 0, D.dispose(), delete i.resolvedWorkspaceReference, l = L, p = void 0;
            }
            E();
          };
          i.retargetWorkspaceRoot = x;
          const M = {
            load: async () => {
              l = !0;
              const D = o.value?.object;
              if (D !== void 0) return D;
              const L = w();
              return L !== void 0 ? L : new Promise((O, F) => {
                g.push({
                  resolve: O,
                  reject: F
                });
              });
            },
            workspace: c
          };
          return i.pendingWorkspaceLoadRejectors.set(M, v), M;
        }
        async _setOptimisticWorkspaceReference(e, t) {
          e.optimisticWorkspaceReference?.dispose(), delete e.optimisticWorkspaceReference, t !== void 0 && (e.optimisticWorkspaceReference = await this.workspaceCollectionService.createWorkspaceReference(t, P1.Unknown));
        }
        _clearAccountOwnedState(e) {
          this._projectWorkerMembership.reset("account-change"), this._armedCloudTaskCallIds?.clear(), this._resetPinMutationScope(), this._serverPinnedBcIds = [], this._syncPinnedAgentIds(), this._followupComposeWakeThrottle?.forgetAll(), this._projectSteeringGateExposureLogged = !1, this._cloudAgentListSnapshots.invalidateAuthentication(this.cursorAuthenticationService.getTeamId()), this._resetLoadableSubagentRowRefetches(), this._cloudAgents = [], this._hasServerAgentList = !1, this._lastStartedCloudAgentListQuery = void 0, this._generatingOnlyFromCachedList?.clear(), this._cacheSaveScheduler?.cancel(), this._pendingCacheAgents = void 0, this._persistedStartIdentityBcIds = new Set(), this._nonDurableOptimisticAgentIds.clear(), this._loadableSubagents.clear(), this._loadableSubagentHeaders.clear(), this._retiredLoadableSubagents.clear(), this._cloudSubagentLeases.clear(), this._releasedCloudSubagentStreamFacts.clear(), this._projectedCloudSubagentStatus.clear(), this._projectedCloudSubagentTitle.clear(), this._cloudSubagentWakeupHydration.clear(), this._cloudSubagentCompletionLedger.reset(), this._loadableSubagentStatusPoller.resetBackoff(), this._cloudAgentListRateLimitBackoffUntilMs = void 0, this._onDemandDisplayedCloudAgentIds.clear(), this._pendingArchiveOverrides.clear(), this._pendingReadOverrides.clear(), this._archiveOperationIds.clear(), this._archiveOperationChains.clear(), this._sideChatSyncStateGeneration++, this._sideChatSyncStates.clear(), this._sideChatSyncStatesLoaded = !1, this._sideChatSyncStateLoad = void 0, this._sideChatSyncReconciliations.clear(), this._updatesStreamPatchOverlays?.clear(), this._resetUpdatesStreamForAccountSwitch(), this._clearInFlightCloudAgentLoadState(), this._disposeAllAgentRecords(), this._syncAgentHeaders(), this.agentProjectService.clearAll();
          const t = typeof e == "string" ? e : this.cursorAuthenticationService.getCurrentAuthId();
          PQi(this.storageService, jTt, 0, t), PQi(this.storageService, kar, 0, t), PQi(this.storageService, uUn, 0, t), this._pendingModelOverrides?.reset(), PQi(this.storageService, war, 0, t), ygh(this.storageService, jTt, 0), this.storageService.remove(pUn, 0), this._cloudListCacheHydratedAuthId = void 0, this._cloudAgentCacheService.clearAll().catch(n => {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to clear cloud agent cache after sign-out", n instanceof Error ? n : void 0);
          });
          for (const n of this._loadedComposers?.ids ?? []) {
            const i = this._loadedComposers.getUntrackedSnapshot(n);
            i !== void 0 && ((i.text ?? "") !== "" || (i.richText ?? "") !== "") && (this._loadedComposers.update(n, {
              text: "",
              richText: ""
            }), this._handleManager?.markDirty(n));
          }
          this._backend?.clearAllDraftState().catch(n => {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to clear cloud agent drafts after sign-out", n instanceof Error ? n : void 0);
          });
        }
        clearForSignOut() {
          this._clearAccountOwnedState(), this._requestCloudListRefresh("authentication");
        }
        _loadFromCache(e) {
          try {
            const t = this.cursorAuthenticationService.getCurrentAuthId();
            if (t === void 0) {
              ygh(this.storageService, jTt, 0);
              return;
            }
            this._serverPinnedBcIds = this._readCachedServerPinnedBcIds(t), this._syncPinnedAgentIds();
            const n = this.storageService.get(kgh, -1),
              i = WBn(this.storageService, jTt, 0, t, n === t ? {
                matchingAuthId: t
              } : void 0);
            if (i === void 0) return;
            const r = new Set(this._pinnedAgentIds.value),
              s = JSON.parse(i).map(o => {
                const a = o.workspaceBinding !== void 0 ? {
                  ...o.workspaceBinding,
                  privateWorkspaceIdentifier: GCe(o.workspaceBinding.privateWorkspaceIdentifier)
                } : void 0;
                return J1t({
                  ...o,
                  workspaceBinding: a,
                  privateWorkspaceIdentifier: a?.privateWorkspaceIdentifier ?? GCe(o.privateWorkspaceIdentifier),
                  repoUrl: kir(o.repoUrl),
                  repoUrls: gB(o.repoUrls ?? (o.repoUrl ? [o.repoUrl] : [])),
                  transportRepoUrls: Z1t(o.transportRepoUrls?.length ? o.transportRepoUrls : o.repoUrls ?? (o.repoUrl ? [o.repoUrl] : []))
                });
              }).filter(o => !o.isOwnedByDifferentTeamMember && oM_(o, r));
            Array.isArray(s) && s.length > 0 && (this._cloudAgents = s, this._persistedStartIdentityBcIds = new Set(s.filter(oUn).map(o => o.bcId)), this._cloudListCacheHydratedAuthId = t, this._syncAgentHeaders({
              deferProjectPersist: e?.deferProjectPersist
            }));
          } catch {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to load from cache");
          }
        }
        _saveToCache(e) {
          if (this._pendingCacheAgents = e, e.some(t => oUn(t) && !this._persistedStartIdentityBcIds.has(t.bcId) && this._isDurableCacheAgent(t))) {
            this._cacheSaveScheduler.cancel(), this._writePendingCache();
            return;
          }
          this._cacheSaveScheduler.isScheduled() || this._cacheSaveScheduler.schedule();
        }
        _isDurableCacheAgent(e) {
          return !this._nonDurableOptimisticAgentIds.has(e.bcId) && !this._onDemandDisplayedCloudAgentIds.has(e.bcId);
        }
        _writePendingCache() {
          const e = this._pendingCacheAgents;
          if (this._pendingCacheAgents = void 0, e !== void 0) try {
            const t = this.cursorAuthenticationService.getCurrentAuthId(),
              n = $8_(aUn(this.storageService, t, e.filter(i => this._isDurableCacheAgent(i)).map(B8_)), new Set(this._pinnedAgentIds.value));
            this._persistedStartIdentityBcIds = new Set(n.filter(oUn).map(i => i.bcId)), DQi(this.storageService, jTt, 0, 1, t, JSON.stringify(n));
          } catch {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to save to cache");
          }
        }