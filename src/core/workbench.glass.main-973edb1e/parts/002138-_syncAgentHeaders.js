_syncAgentHeaders(t) {
          this._dirtyAgentHeaderIds?.clear(), this._dirtyAgentHeaderFlush?.cancel();
          const e = this._sidebarCloudAgentFilter(),
            n = this._cloudAgents.filter(a => yHf(a, e)),
            i = [...this._loadableSubagents.values()].filter(a => a.sideChatInfo !== void 0),
            r = new Map(this._agentHeaders.value.map(a => [a.id, a])),
            s = [];
          let o = !1;
          for (const a of n) {
            const l = a.privateWorkspaceIdentifier ?? this._createBackgroundComposerEnvironmentReference(a.bcId, a.workspaceRootPath);
            this.agentProjectService.ensureCloudAssignment(a.bcId, l, Tn0(a));
            const c = r.get(a.bcId);
            if (c) {
              o = this._updateAgentHeader(c, a) || o, s.push(c);
              continue;
            }
            s.push(this._makeAgentHeader(a));
          }
          for (const a of i) s.push(this._getOrCreateLoadableSubagentHeader(a));
          (o || !bHf(this._agentHeaders.value, s)) && this._agentHeaders.set(s), t?.deferProjectPersist || this.agentProjectService.persistAll();
        }
        _sidebarCloudAgentFilter() {
          return {
            loadableSubagents: this._loadableSubagents,
            excludedHiddenSources: this.storageService !== void 0 ? this._excludedHiddenCloudAgentSources() : new Set(),
            explicitlyShownBcIds: new Set([...(this._pinnedAgentIds?.value ?? []), ...(this._serverPinnedBcIds ?? []), ...(this._onDemandDisplayedCloudAgentIds ?? [])])
          };
        }
        _markAgentHeadersDirty(t) {
          for (const e of t) this._dirtyAgentHeaderIds?.add(e);
          this._dirtyAgentHeaderFlush?.isScheduled() === !1 && this._dirtyAgentHeaderFlush.schedule();
        }
        _onProjectMembershipChanged(t) {
          const e = this._cloudAgents.filter(n => n.managerAgentId?.trim() === t.managerBcId).map(n => n.bcId);
          for (const n of [t.managerBcId, ...t.changedWorkerIds, ...e]) this._dirtyAgentHeaderIds?.add(n);
          this._dirtyAgentHeaderFlush?.cancel(), this._flushDirtyAgentHeaders();
        }
        _markApprovalHeadersDirty(t) {
          this._markAgentHeadersDirty([t, ...this._projectManagerIdsForWorker(t)]);
        }
        _flushDirtyAgentHeaders() {
          if (this._dirtyAgentHeaderIds.size === 0) return;
          const t = [...this._dirtyAgentHeaderIds];
          this._dirtyAgentHeaderIds.clear();
          const e = this._sidebarCloudAgentFilter(),
            n = new Map(this._agentHeaders.value.map(s => [s.id, s])),
            i = [];
          for (const s of t) {
            const o = EPn(this._cloudAgents, s),
              a = n.get(s);
            if ((o !== void 0 && yHf(o, e)) !== (a !== void 0)) {
              this._syncAgentHeaders();
              return;
            }
            a !== void 0 && o !== void 0 && i.push([a, o]);
          }
          let r = !1;
          for (const [s, o] of i) r = this._updateAgentHeader(s, o) || r;
          r && this._agentHeaders.set([...this._agentHeaders.value]);
        }
        _getOrCreateHeaderForAgent(t) {
          if (this._loadableSubagents.has(t.bcId)) return this._getOrCreateLoadableSubagentHeader(t);
          const e = this._sidebarCloudAgentFilter(),
            n = H0l(t, e),
            i = this._agentHeaders.value.find(o => o.id === t.bcId);
          if (i) {
            const o = this._updateAgentHeader(i, t);
            return !jKt(t) || n ? this._moveDisplayedCloudAgentToLoadable(t, i) : o && this._agentHeaders.set([...this._agentHeaders.value]), i;
          }
          const r = this._cloudAgents.some(o => o.bcId === t.bcId);
          if (n) {
            const o = this._getOrCreateLoadableSubagentHeader(t);
            return r && this._moveDisplayedCloudAgentToLoadable(t, o), o;
          }
          if (nAi(t.source) && !r) return this._getOrCreateLoadableSubagentHeader(t);
          const s = this._makeAgentHeader(t);
          return (!t.isOwnedByDifferentTeamMember || r) && jKt(t) && this._agentHeaders.set([s, ...this._agentHeaders.value]), s;
        }
        _getOrCreateLoadableSubagentHeader(t) {
          const e = this._loadableSubagentHeaders.get(t.bcId);
          if (e) return this._updateAgentHeader(e, t), e;
          const n = this._makeAgentHeader(t);
          return this._loadableSubagentHeaders.set(t.bcId, n), n;
        }
        _getCloudSubagentHeaders() {
          const t = [];
          for (const e of this._loadableSubagents.values()) {
            if (e.sideChatInfo !== void 0 || e.isOwnedByDifferentTeamMember) continue;
            const n = this._getOrCreateLoadableSubagentHeader(e),
              i = n.subagentParentId?.trim();
            t.push({
              header: n,
              parent: i ? this.getAgentHeader(i) : void 0
            });
          }
          return t;
        }
        _clearLoadableSubagentHeader(t) {
          this._loadableSubagentHeaders.delete(t);
        }
        _dropUnownedLoadableSubagentHeader(t) {
          this._loadableSubagents?.has(t) === !0 || this._projectWorkerStatusSeededHeaderIds?.has(t) === !0 || this._cloudAgents?.some(e => e.bcId === t) === !0 || this._clearLoadableSubagentHeader(t);
        }
        _removeLoadableSubagentRegistration(t, e) {
          const n = this._loadableSubagents.get(t)?.sideChatInfo !== void 0;
          this._projectedCloudSubagentStatus.delete(t), this._projectedCloudSubagentTitle.delete(t), this._cloudSubagentWakeupHydration.delete(t), this._cloudSubagentCompletionLedger.forgetInProgressObservation(t), this.backgroundWorkService.clearSubagentWork(t), e?.preserveHeaderSubscription !== !0 && (this._cloudSubagentLeases.forget(t), this._releaseLoadableSubagentHeaderStream(t), this._clearLoadableSubagentHeaderStreamConsumer(t)), this._loadableSubagents.delete(t), e?.preserveHeaderSubscription !== !0 && this._clearLoadableSubagentHeader(t), this._releasedCloudSubagentStreamFacts.delete(t), this._retiredLoadableSubagents?.delete(t), n && this._syncAgentHeaders();
        }
        _updateAgentHeader(t, e, n) {
          this._settleStaleCloudMcpAuthQueries?.(e.bcId, e);
          let i = !1,
            r = !1;
          const o = this._perAgentState(e.bcId)?.loadedAgent,
            a = o?.pullRequestState.value,
            l = a?.type === "resolved" ? a.value : void 0,
            c = Njf({
              candidates: Ljf(o?.pullRequestStates?.value),
              fallback: l,
              currentPrUrl: t.prUrl.value
            }) || e.prUrl,
            u = this._resolveCloudSubagentParent(e.bcId, e)?.parentComposerId,
            d = e.sideChatInfo ? tI : e.cloudSubagentParent?.subagentTypeName?.trim() || void 0;
          t.subagentParentId !== u && (t.subagentParentId = u, i = !0, r = !0), t.subagentTypeName !== d && (t.subagentTypeName = d, i = !0, r = !0);
          const h = e.startedAsNewProject === !0;
          t.startedAsNewProject !== void 0 && t.startedAsNewProject.value !== h && (t.startedAsNewProject.set(h), i = !0);
          const p = e.publishButtonHidden !== !1;
          t.publishButtonHidden !== void 0 && t.publishButtonHidden.value !== p && (t.publishButtonHidden.set(p), i = !0);
          const f = e.publishButtonReconnect === !0;
          t.publishButtonReconnect !== void 0 && t.publishButtonReconnect.value !== f && (t.publishButtonReconnect.set(f), i = !0);
          const g = e.initiatedEnvSetup === !0;
          t.initiatedEnvSetup !== void 0 && t.initiatedEnvSetup.value !== g && (t.initiatedEnvSetup.set(g), i = !0), o?.composerDataHandle && (ukl(o.composerDataHandle, e.cloudSubagentParent), M7f(o.composerDataHandle, e.sideChatInfo), j0l(o.composerDataHandle, e), mPi(o.composerDataHandle, e)), this._followPrivateWorkerWorkspaceRoot(e);
          const _ = $1r(this._perAgentState(e.bcId)?.placementWorkspaceRootPath ?? e.workspaceRootPath) ?? k8,
            b = t.environment.value,
            y = e.privateWorkspaceIdentifier ?? (q2f(b, e.bcId, _) ? b : this._createBackgroundComposerEnvironmentReference(e.bcId, _));
          i = yMe(t.isArchived, e.isArchived) || i, Jh(y, b) || t.environment.set(y);
          const S = o?.composerDataHandle?.data,
            k = e.usePrivateWorker,
            w = e.environmentName,
            T = e.environmentPublicId,
            I = this._findSubagentParentTargetEnvironment?.(e);
          let A = this._rowDerivedHeaderFields?.get(e);
          if (A === void 0 || A.environmentReference !== y || A.usePrivateWorker !== k || A.environmentName !== w || A.environmentPublicId !== T || A.parentTargetEnvironment !== I) {
            const j = dU(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : []));
            A = {
              environmentReference: y,
              usePrivateWorker: k,
              environmentName: w,
              environmentPublicId: T,
              parentTargetEnvironment: I,
              targetEnvironment: K2f({
                childTargetEnvironment: V2f(e, y, k),
                parentTargetEnvironment: I
              }),
              normalizedRepoUrls: j,
              transportRepoUrls: e.transportRepoUrls?.length ? e.transportRepoUrls : UKt(j)
            }, this._rowDerivedHeaderFields?.set(e, A);
          }
          const P = A.targetEnvironment;
          Jh(t.targetEnvironment, P) || (t.targetEnvironment = P, i = !0), i = yMe(t.name, e.name ?? (t.name.value || wG)) || i, i = yMe(t.status, this._resolveCloudHeaderStatus(e.bcId, e)) || i, t.hasPendingInteraction !== void 0 && (i = yMe(t.hasPendingInteraction, this._resolveCloudHeaderPendingInteraction(e.bcId, e)) || i);
          const M = ewl(e);
          if (i = yMe(t.lastUpdatedAt, Math.max(t.lastUpdatedAt.value, S?.lastUpdatedAt ?? 0, M)) || i, i = yMe(t.hasUnreadMessages, this._applyPendingReadOverride(e).isUnread ?? !1) || i, t.isProject !== void 0 && (i = yMe(t.isProject, e.isProject === !0) || i), t.projectAppearance !== void 0 && !$0l(t.projectAppearance.value, e.projectAppearance) && t.projectAppearance.set(e.projectAppearance), t.privateWorkerId !== void 0 && (i = yMe(t.privateWorkerId, e.privateWorkerId) || i), t.privateWorkerDisplayName !== void 0 && (i = yMe(t.privateWorkerDisplayName, e.privateWorkerDisplayName) || i), t.sharedProjectRootId !== void 0 && (i = yMe(t.sharedProjectRootId, e.sharedProjectRootId) || i), t.readOnlyForViewer !== void 0 && (i = yMe(t.readOnlyForViewer, e.readOnlyForViewer === !0) || i), i = yMe(t.prUrl, c) || i, t.cloudSource !== e.source) {
            const j = t.cloudSource;
            t.cloudSource = e.source, this._rehydrateLoadedAgentAfterCloudSourceChange(e.bcId, o, j, e.source), i = !0;
          }
          const N = A.normalizedRepoUrls,
            O = A.transportRepoUrls;
          t.transportRepoUrls !== void 0 && !bHf(t.transportRepoUrls.value, O) && t.transportRepoUrls.set(O);
          const U = Zgl(S, e.branchName);
          return i = this._syncCloudTrackedGitRepos(t, Sds({
            workspaceRootPath: e.workspaceRootPath,
            normalizedRepoUrls: N,
            activeBranchName: U,
            branchesByRepo: e.branchesByRepo,
            activeBranchLastInteractionAt: e.updatedAt ?? e.createdAt ?? 0
          })) || i, r && n?.isNewHeader !== !0 && this._onDidChangeCloudSubagentHeaderLineage.fire(e.bcId), i;
        }
        _rehydrateLoadedAgentAfterCloudSourceChange(t, e, n, i) {
          if (!(Gat(n) !== Gat(i)) || e === void 0 || e.isDisposed) return;
          const s = this._backend.activeStreams.get(t);
          s !== void 0 && (this._reconcileEventNotificationsAfterCloudSourceBoundaryChange(t, e.composerDataHandle, s, i).catch(o => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to reconcile event notifications after cloud source change", {
              agentId: t,
              error: o instanceof Error ? o.message : String(o)
            });
          }), this._startPostAttachPipeline(t, e.composerDataHandle, s));
        }
        async _reconcileEventNotificationsAfterCloudSourceBoundaryChange(t, e, n, i) {
          const r = Gat(i),
            s = r ? await this._collectEventNotificationsByUserMessageIdFromState(n, i) : new Map();
          Am(() => {
            for (const o of e.data.fullConversationHeadersOnly) {
              const a = e.data.conversationMap[o.bubbleId];
              if (a?.type !== qr.HUMAN || a.eventNotification === void 0 && !r) continue;
              const l = r ? s.get(a.bubbleId) : void 0;
              if (r && !s.has(a.bubbleId) || Eyf(a.eventNotification, l)) continue;
              const c = {
                ...a,
                eventNotification: l
              };
              e.setData("conversationMap", a.bubbleId, "eventNotification", l), this._refreshPrLifecycleFromSubscriptionEvent(l);
              const u = e.data.fullConversationHeadersOnly.findIndex(d => d.bubbleId === a.bubbleId);
              u >= 0 && e.setData("fullConversationHeadersOnly", uJ(u, _R(c)));
            }
          });
        }
        async _collectEventNotificationsByUserMessageIdFromState(t, e) {
          const n = t.conversationState.value;
          if (n === void 0) return new Map();
          const i = Yp(),
            r = new IO(vW),
            s = new IO(Qk),
            o = new Map();
          for (const a of n.turns) {
            const l = await t.blobStore.getBlob(i, a),
              c = r.deserialize(l);
            if (c.turn.case !== "agentConversationTurn") continue;
            const u = c.turn.value.userMessage;
            if (u.length === 0) continue;
            const d = await t.blobStore.getBlob(i, u),
              h = s.deserialize(d),
              p = h.messageId.trim();
            p.length !== 0 && o.set(p, QAn(e, h));
          }
          return o;
        }
        _syncCloudTrackedGitRepos(t, e) {
          const {
            rows: n,
            didReplaceList: i,
            didUpdateRepoUrls: r
          } = c2n(t.trackedGitRepos.value, e);
          return i && t.trackedGitRepos.set(n), i || r;
        }
        _createBackgroundComposerUri(t, e) {
          const n = e?.trim() ?? "",
            i = n.length === 0 ? k8 : $1r(n);
          return i === void 0 && this.structuredLogService?.warn("background_composer", "CloudAgentRepository: cloud agent workspace root has no URI spelling; using the hosted default", {
            agentId: t,
            rootPathLength: n.length
          }), st.from({
            scheme: "vscode-remote",
            authority: `background-composer+${t}`,
            path: i ?? k8
          });
        }
        _createBackgroundComposerEnvironmentReference(t, e) {
          const n = this._createBackgroundComposerUri(t, e);
          return ZVt(n);
        }
        _getCloudAgentScmRepositoryCandidates(t, e) {
          const n = cds(e),
            i = [],
            r = s => {
              const o = s?.trim();
              o && !i.includes(o) && i.push(o);
            };
          for (const s of t.trackedGitRepos.value) {
            const o = s.repoUrl.value ? gts(s.repoUrl.value) : void 0;
            o?.repo && r(evl({
              workspaceRootPath: n,
              repoName: o.repo
            })), s.repoPath.includes("#") || r(s.repoPath);
          }
          return i;
        }
        async _openCloudAgentScmRepositoriesInWorkspace(t, e, n) {
          for (const i of t) {
            if (n.aborted) return;
            try {
              await e.instantiationService.invokeFunction(r => r.get(sr).executeCommandWithAbortSignal("git.openRepository", n, i));
            } catch {}
          }
        }
        async _openCloudAgentScmRepositoriesUntilProviderReady(t, e, n, i) {
          const r = e.instantiationService.invokeFunction(s => s.get(ob));
          await this._openCloudAgentScmRepositoriesInWorkspace(this._getCloudAgentScmRepositoryCandidates(t, n), e, i), !(r.hasGitContextProvider() || i.aborted) && (await n$e(r.waitForGitContextProvider(), "Cloud agent workspace ready hooks released", i), await this._openCloudAgentScmRepositoriesInWorkspace(this._getCloudAgentScmRepositoryCandidates(t, n), e, i));
        }
        _installCloudWorkspaceReadyHooks(t, e, n, i) {
          const r = this._ensurePerAgent(t);
          r.resolvedWorkspaceConnectionListener?.dispose();
          const s = new Pt();
          r.resolvedWorkspaceConnectionListener = s;
          const o = new AbortController();
          s.add(On(() => o.abort(xWf)));
          const a = o.signal,
            l = () => {
              this._openCloudAgentScmRepositoriesUntilProviderReady(e, n.object, i, a).catch(u => {
                a.aborted || Ra(u) || this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to open cloud agent SCM repositories after workspace ready", {
                  agentId: t,
                  error: u instanceof Error ? u : void 0
                });
              });
            },
            c = () => {
              try {
                return n.object.instantiationService.invokeFunction(u => u.get(ob).hasGitContextProvider() && u.get(OC).repositoryCount > 0);
              } catch {
                return !1;
              }
            };
          l();
          try {
            const u = n.object.instantiationService.invokeFunction(h => h.get(_ie));
            let d = u.connectionState.value;
            s.add(u.connectionState.onChange(h => {
              const p = d;
              d = h, h === "connected" && (p === "reconnecting" && c() || l());
            }));
          } catch {}
          this._startWorkspaceConnectionAfterVmReady(t);
        }
        _findSubagentParentTargetEnvironment(t) {
          if (t.usePrivateWorker !== !0) return;
          const e = this._resolveCloudSubagentParent?.(t.bcId, t)?.parentComposerId;
          return e === void 0 ? void 0 : (this._agentHeaders?.value.find(i => i.id === e) ?? this._loadableSubagentHeaders?.get(e))?.targetEnvironment;
        }
        _makeAgentHeader(t) {
          const e = t.privateWorkspaceIdentifier ?? this._createBackgroundComposerEnvironmentReference(t.bcId, t.workspaceRootPath),
            n = new aa([]),
            i = t.transportRepoUrls?.length ? t.transportRepoUrls : UKt(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : [])),
            r = new aa(e),
            s = t.subagentParentId ?? (t.cloudSubagentParent?.parentAgentId?.trim() || void 0),
            o = t.sideChatInfo ? tI : t.cloudSubagentParent?.subagentTypeName?.trim() || void 0,
            a = Dul({
              subagentParentId: s,
              subagentTypeName: o,
              source: "cloud"
            });
          a !== void 0 && this._stampInteractiveChildInboxParent(a);
          const l = {
            id: t.bcId,
            subagentParentId: s,
            subagentTypeName: o,
            projectId: this.agentProjectService.getMembership(t.bcId) ?? "",
            isArchived: new aa(t.isArchived),
            environment: r,
            targetEnvironment: K2f({
              childTargetEnvironment: V2f(t, e),
              parentTargetEnvironment: this._findSubagentParentTargetEnvironment?.(t)
            }),
            name: new aa(wG),
            source: "cloud",
            cloudSource: t.source,
            startedAsNewProject: new aa(t.startedAsNewProject === !0),
            publishButtonHidden: new aa(t.publishButtonHidden !== !1),
            publishButtonReconnect: new aa(t.publishButtonReconnect === !0),
            initiatedEnvSetup: new aa(t.initiatedEnvSetup === !0),
            isOwnedByDifferentTeamMember: t.isOwnedByDifferentTeamMember,
            privateWorkerDisplayName: new aa(t.privateWorkerDisplayName),
            privateWorkerId: new aa(t.privateWorkerId),
            sharedProjectRootId: new aa(t.sharedProjectRootId),
            readOnlyForViewer: new aa(t.readOnlyForViewer === !0),
            nameLocked: new aa(void 0),
            appearanceLocked: new aa(void 0),
            pinnedWorkerOffline: new aa(this._backend?.activeStreams.get(t.bcId)?.pinnedWorkerOffline?.value === !0),
            status: new aa("in_progress"),
            hasPendingInteraction: new aa(t.hasPendingInteraction === !0),
            createdAt: t.createdAt ?? 0,
            lastUpdatedAt: new aa(t.updatedAt ?? t.createdAt ?? 0),
            subtitle: new aa(void 0),
            trackedGitRepos: n,
            transportRepoUrls: new aa(i),
            hasUnreadMessages: new aa(!1),
            conversationState: new aa(void 0),
            isProject: new aa(t.isProject === !0),
            projectAppearance: new aa(t.projectAppearance),
            blobStore: this._createHeaderBlobStore(t.bcId),
            prUrl: new aa(void 0)
          };
          return this._updateAgentHeader(l, t, {
            isNewHeader: !0
          }), this._hydrateHeaderConversationStateFromCache(t.bcId), l;
        }
        async _createWorkspaceReference(t, e) {
          const n = Date.now(),
            i = this._createBackgroundComposerEnvironmentReference(t, e);
          let r;
          try {
            return r = await this.workspaceCollectionService.createWorkspaceReference(i, Oc.Unknown), this._recordCloudAgentWorkspaceConnectionOutcome({
              agentId: t,
              phase: "workspace_reference",
              outcome: "connected",
              durationMs: Date.now() - n
            }), r;
          } catch (s) {
            throw r?.dispose(), this._recordCloudAgentWorkspaceConnectionOutcome({
              agentId: t,
              phase: "workspace_reference",
              outcome: "failed",
              durationMs: Date.now() - n,
              error: s
            }), s;
          }
        }
        _recordCloudAgentWorkspaceConnectionOutcome(t) {
          const e = this._getCloudAgentStatus(t.agentId),
            n = {
              phase: t.phase,
              outcome: t.outcome,
              remoteName: "background-composer",
              cloudAgentStatus: e === void 0 ? "unknown" : String(e)
            };
          this.metricsService.increment({
            stat: "cloud_agent.workspace_connection",
            tags: n
          }), this.metricsService.distribution({
            stat: "cloud_agent.workspace_connection.duration_ms",
            value: t.durationMs,
            tags: n
          }), t.outcome !== "connected" && this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: cloud agent workspace connection outcome", {
            ...jbl(t.error),
            agentId: t.agentId,
            phase: t.phase,
            outcome: t.outcome,
            durationMs: t.durationMs,
            remoteName: "background-composer",
            cloudAgentStatus: e
          });
        }
        _createResolvingWorkspaceFactory(t, e) {
          const n = this._ensurePerAgent(t),
            i = e.kind === "noRepo" ? "noRepoWorkspaceReference" : "resolvedWorkspaceReference",
            r = new aa(void 0);
          let s = !1,
            o;
          const a = d => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to resolve private-worker workspace reference", {
                agentId: t,
                error: d instanceof Error ? d : void 0
              });
            },
            l = () => new Error(`Cloud agent was disposed before workspace reference resolved. agentId=${t}`),
            c = d => {
              const h = r.value?.object;
              if (h !== void 0) return Promise.resolve(h);
              const p = n.loadedAgent;
              if (!p || p.isDisposed) return Promise.reject(l());
              if (o !== void 0) return o;
              const f = (async () => {
                let g;
                try {
                  g = await this.workspaceCollectionService.createWorkspaceReference(e.kind === "noRepo" ? eI : e.workspaceIdentifier, d);
                  const _ = n.loadedAgent;
                  if (!NHf(_, p)) throw g.dispose(), g = void 0, l();
                  return n[i]?.dispose(), n[i] = LHf(g, r, () => {
                    s = !1;
                  }), r.set(g), e.kind === "privateWorker" && this._installCloudWorkspaceReadyHooks(t, _.header, g, e.workspaceRootPath), g.object;
                } catch (_) {
                  throw g?.dispose(), e.kind === "privateWorker" && a(_), _;
                } finally {
                  o = void 0;
                }
              })();
              return o = f, f;
            };
          e.kind === "privateWorker" && (n.maybeStartWorkspaceConnection = () => {
            r.value === void 0 && s && c(Oc.Unknown).catch(() => {});
          });
          const u = {
            load: d => (s = !0, c(d)),
            workspace: kds(r)
          };
          return e.kind === "noRepo" ? {
            ...u,
            noRepo: !0
          } : u;
        }
        _createWorkspaceFactory(t, e, n, i) {
          if (lv0(i)) return this._createResolvingWorkspaceFactory(t, {
            kind: "noRepo"
          });
          if (n !== void 0) return this._createResolvingWorkspaceFactory(t, {
            kind: "privateWorker",
            workspaceRootPath: e,
            workspaceIdentifier: n
          });
          const r = Jgl(i);
          return r.kind === "guest" ? this._createLazyWorkspaceFactory(t, e, r.hostAgentId) : this._createLazyWorkspaceFactory(t, e);
        }
        _createLazyWorkspaceFactory(t, e, n = t) {
          const i = this._ensurePerAgent(t);
          i.placementWorkspaceRootPath === void 0 && this._adoptWorkerWorkspaceRootFromMachine(t);
          const r = () => i.placementWorkspaceRootPath ?? $1r(e) ?? e;
          let s = 0;
          const o = new aa(void 0),
            a = kds(o),
            l = {
              get value() {
                return a.value ?? i.optimisticWorkspaceReference?.object;
              },
              onChange(I) {
                const A = new Pt();
                return A.add(a.onChange(() => I(l.value))), A;
              }
            };
          let c = !1,
            u = !1,
            d,
            h;
          const p = [],
            f = I => {
              for (const A of p.splice(0)) A.resolve(I);
            },
            g = I => {
              for (const A of p.splice(0)) A.reject(I);
            },
            _ = () => {
              i.optimisticWorkspaceReference?.dispose(), delete i.optimisticWorkspaceReference;
            },
            b = () => y() ?? new Promise((I, A) => {
              p.push({
                resolve: I,
                reject: A
              });
            }),
            y = () => {
              const I = o.value?.object;
              if (I !== void 0) return Promise.resolve(I);
              if (d !== void 0) return d;
              const A = i.loadedAgent;
              if (!A || A.isDisposed) {
                _();
                const U = new Error(`Cloud agent was disposed before workspace reference resolved. agentId=${t}`);
                return g(U), Promise.reject(U);
              }
              if (!c || this._shouldAwaitWorkerPlacement({
                agentId: t,
                machineOwnerAgentId: n
              })) return;
              u = !0;
              const P = r(),
                M = s;
              let N = !1;
              const O = this._createWorkspaceReference(n, P).then(U => {
                const j = i.loadedAgent,
                  $ = j !== void 0 && j !== A;
                if (!NHf(j, A)) {
                  U.dispose(), $ || _();
                  const H = new Error(`Cloud agent was disposed before workspace reference resolved. agentId=${t}`);
                  throw g(H), H;
                }
                return M !== s ? (U.dispose(), N = !0, b()) : (i.resolvedWorkspaceReference?.dispose(), i.resolvedWorkspaceReference = LHf(U, o, () => {
                  c = !1;
                }), h = P, o.set(U), _(), f(U.object), this._installCloudWorkspaceReadyHooks(t, j.header, U, P), U.object);
              }).catch(U => {
                if (N) throw U;
                const j = i.loadedAgent;
                if (!j || j.isDisposed) throw _(), g(U), U;
                if (M !== s) return b();
                throw u = !1, g(U), U;
              }).finally(() => {
                d === O && (d = void 0);
              });
              return d = O, O;
            },
            S = () => {
              o.value === void 0 && c && (u || y()?.catch(() => {}));
            };
          i.maybeStartWorkspaceConnection = S;
          const k = () => {
            if (h === r()) return;
            s++, d = void 0, u = !1;
            const I = i.resolvedWorkspaceReference;
            if (I !== void 0) {
              const A = c;
              i.resolvedWorkspaceConnectionListener?.dispose(), i.resolvedWorkspaceConnectionListener = void 0, I.dispose(), delete i.resolvedWorkspaceReference, c = A, h = void 0;
            }
            S();
          };
          i.retargetWorkspaceRoot = k;
          const T = {
            load: async () => {
              c = !0;
              const I = o.value?.object;
              if (I !== void 0) return I;
              const A = y();
              return A !== void 0 ? A : new Promise((P, M) => {
                p.push({
                  resolve: P,
                  reject: M
                });
              });
            },
            workspace: l
          };
          return i.pendingWorkspaceLoadRejectors.set(T, g), T;
        }
        async _setOptimisticWorkspaceReference(t, e) {
          t.optimisticWorkspaceReference?.dispose(), delete t.optimisticWorkspaceReference, e !== void 0 && (t.optimisticWorkspaceReference = await this.workspaceCollectionService.createWorkspaceReference(e, Oc.Unknown));
        }
        _clearAccountOwnedState(t) {
          this._projectWorkerMembership.reset("account-change"), this._armedCloudTaskCallIds?.clear(), this._resetPinMutationScope(), this._serverPinnedBcIds = [], this._syncPinnedAgentIds(), this._followupComposeWakeThrottle?.forgetAll(), this._projectSteeringGateExposureLogged = !1, this._cloudAgentListSnapshots.invalidateAuthentication(this.cursorAuthenticationService.getTeamId()), this._resetLoadableSubagentRowRefetches(), this._cloudAgents = [], this._hasServerAgentList = !1, this._lastStartedCloudAgentListQuery = void 0, this._generatingOnlyFromCachedList?.clear(), this._cacheSaveScheduler?.cancel(), this._pendingCacheAgents = void 0, this._persistedStartIdentityBcIds = new Set(), this._nonDurableOptimisticAgentIds.clear(), this._loadableSubagents.clear(), this._loadableSubagentHeaders.clear(), this._retiredLoadableSubagents.clear(), this._cloudSubagentLeases.clear(), this._releasedCloudSubagentStreamFacts.clear(), this._projectedCloudSubagentStatus.clear(), this._projectedCloudSubagentTitle.clear(), this._cloudSubagentWakeupHydration.clear(), this._cloudSubagentCompletionLedger.reset(), this._loadableSubagentStatusPoller.resetBackoff(), this._cloudAgentListRateLimitBackoffUntilMs = void 0, this._onDemandDisplayedCloudAgentIds.clear(), this._pendingArchiveOverrides.clear(), this._pendingReadOverrides.clear(), this._archiveOperationIds.clear(), this._archiveOperationChains.clear(), this._sideChatSyncStateGeneration++, this._sideChatSyncStates.clear(), this._sideChatSyncStatesLoaded = !1, this._sideChatSyncStateLoad = void 0, this._sideChatSyncReconciliations.clear(), this._updatesStreamPatchOverlays?.clear(), this._resetUpdatesStreamForAccountSwitch(), this._clearInFlightCloudAgentLoadState(), this._disposeAllAgentRecords(), this._syncAgentHeaders(), this.agentProjectService.clearAll();
          const e = typeof t == "string" ? t : this.cursorAuthenticationService.getCurrentAuthId();
          qss(this.storageService, jYt, 0, e), qss(this.storageService, Nfs, 0, e), qss(this.storageService, yPi, 0, e), this._pendingModelOverrides?.reset(), qss(this.storageService, Lfs, 0, e), vlf(this.storageService, jYt, 0), this.storageService.remove(wPi, 0), this._cloudListCacheHydratedAuthId = void 0, this._cloudAgentCacheService.clearAll().catch(n => {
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
        _loadFromCache(t) {
          try {
            const e = this.cursorAuthenticationService.getCurrentAuthId();
            if (e === void 0) {
              vlf(this.storageService, jYt, 0);
              return;
            }
            this._serverPinnedBcIds = this._readCachedServerPinnedBcIds(e), this._syncPinnedAgentIds();
            const n = this.storageService.get(zss, -1),
              i = dIi(this.storageService, jYt, 0, e, n === e ? {
                matchingAuthId: e
              } : void 0);
            if (i === void 0) return;
            const r = new Set(this._pinnedAgentIds.value),
              s = JSON.parse(i).map(o => {
                const a = o.workspaceBinding !== void 0 ? {
                  ...o.workspaceBinding,
                  privateWorkspaceIdentifier: Y9(o.workspaceBinding.privateWorkspaceIdentifier)
                } : void 0;
                return $Kt({
                  ...o,
                  workspaceBinding: a,
                  privateWorkspaceIdentifier: a?.privateWorkspaceIdentifier ?? Y9(o.privateWorkspaceIdentifier),
                  repoUrl: dds(o.repoUrl),
                  repoUrls: dU(o.repoUrls ?? (o.repoUrl ? [o.repoUrl] : [])),
                  transportRepoUrls: UKt(o.transportRepoUrls?.length ? o.transportRepoUrls : o.repoUrls ?? (o.repoUrl ? [o.repoUrl] : []))
                });
              }).filter(o => !o.isOwnedByDifferentTeamMember && Rn0(o, r));
            Array.isArray(s) && s.length > 0 && (this._cloudAgents = s, this._persistedStartIdentityBcIds = new Set(s.filter(gPi).map(o => o.bcId)), this._cloudListCacheHydratedAuthId = e, this._syncAgentHeaders({
              deferProjectPersist: t?.deferProjectPersist
            }));
          } catch {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to load from cache");
          }
        }
        _saveToCache(t) {
          if (this._pendingCacheAgents = t, t.some(e => gPi(e) && !this._persistedStartIdentityBcIds.has(e.bcId) && this._isDurableCacheAgent(e))) {
            this._cacheSaveScheduler.cancel(), this._writePendingCache();
            return;
          }
          this._cacheSaveScheduler.isScheduled() || this._cacheSaveScheduler.schedule();
        }
        _isDurableCacheAgent(t) {
          return !this._nonDurableOptimisticAgentIds.has(t.bcId) && !this._onDemandDisplayedCloudAgentIds.has(t.bcId);
        }
        _writePendingCache() {
          const t = this._pendingCacheAgents;
          if (this._pendingCacheAgents = void 0, t !== void 0) try {
            const e = this.cursorAuthenticationService.getCurrentAuthId(),
              n = Rv0(vPi(this.storageService, e, t.filter(i => this._isDurableCacheAgent(i)).map(xv0)), new Set(this._pinnedAgentIds.value));
            this._persistedStartIdentityBcIds = new Set(n.filter(gPi).map(i => i.bcId)), Gss(this.storageService, jYt, 0, 1, e, JSON.stringify(n));
          } catch {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to save to cache");
          }
        }