async unarchiveAgent(e) {
          const t = this._sideChatSyncStates?.get(e);
          t !== void 0 && this._setSideChatDesiredArchived?.(e, !1);
          const n = this._setPendingArchiveOverride(e, !1);
          let i;
          const r = () => {
            if (n.restore(), t !== void 0 && this._setSideChatSyncState?.(e, t), i === !0) try {
              this._setCloudAgentArchived(e, i);
            } catch (o) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to rollback optimistic unarchive state", {
                agentId: e,
                error: o instanceof Error ? o : void 0
              });
            }
          };
          try {
            i = this._setCloudAgentArchived(e, !1);
          } catch (o) {
            throw r(), o;
          }
          if ((await this._runArchiveOperation(e, {
            request: {
              bcId: e,
              unarchive: !0
            },
            desiredIsArchived: !1,
            onApplied: () => {
              t !== void 0 && this._settleSideChatSyncState?.(e);
            },
            onFailure: o => {
              throw r(), o;
            }
          })) !== "superseded") {
            try {
              await this.refresh();
            } catch (o) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after unarchive", {
                agentId: e,
                error: o instanceof Error ? o : void 0
              });
            }
            this._onDidUnarchiveAgent.fire({
              agentId: e
            });
          }
        }
        async unarchiveAgents(e) {
          if (e.length === 0) return [];
          const t = new Map(e.map(s => [s, this._setPendingArchiveOverride(s, !1)]));
          let n;
          try {
            n = this._setCloudAgentsArchived(e, !1);
          } catch (s) {
            for (const o of t.values()) o.restore();
            throw s;
          }
          const i = await Promise.allSettled(e.map(s => this._runArchiveOperation(s, {
            request: {
              bcId: s,
              unarchive: !0
            },
            desiredIsArchived: !1,
            onFailure: o => {
              if (t.get(s)?.restore(), n.get(s) === !0) try {
                this._setCloudAgentArchived(s, !0);
              } catch (a) {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to rollback optimistic unarchive state", {
                  agentId: s,
                  error: a instanceof Error ? a : void 0
                });
              }
              throw o;
            }
          })));
          try {
            await this.refresh();
          } catch (s) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after batch unarchive", {
              error: s instanceof Error ? s : void 0
            });
          }
          const r = [];
          for (let s = 0; s < e.length; s++) {
            const o = i[s];
            o?.status === "fulfilled" && o.value === "applied" ? (this._onDidUnarchiveAgent.fire({
              agentId: e[s]
            }), r.push(e[s])) : o?.status === "rejected" && this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to unarchive agent in batch", {
              agentId: e[s],
              error: o.reason instanceof Error ? o.reason : void 0
            });
          }
          return r;
        }
        async hardDeleteAgents(e) {
          return {
            deletedCount: 0
          };
        }
        async markAgentRead(e) {
          return this._setAgentReadStatus(e, !1);
        }
        async markAgentUnread(e) {
          return this._setAgentReadStatus(e, !0);
        }
        advanceAgentReadCursor(e, t) {
          const n = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
          n && rUn(n, {
            lastReadAtMs: t
          }), this.aiService.backgroundComposerSyncClient.advanceBackgroundComposerReadCursor({
            bcId: e,
            readUpToMs: BigInt(t)
          }).catch(i => {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to advance agent read cursor", i instanceof Error ? i : void 0, {
              agentId: e
            });
          });
        }
        getAgentHeader(e) {
          const t = this._agentHeaders.value.find(s => s.id === e);
          if (t) return t;
          const n = this._perAgentState(e)?.loadedAgent;
          if (n && !n.isDisposed) return n.header;
          const i = this._loadableSubagents.get(e);
          if (i) return this._getOrCreateLoadableSubagentHeader(i);
          if (this._projectWorkerStatusSeededHeaderIds?.has(e)) return this._loadableSubagentHeaders.get(e);
          const r = this._cloudAgents?.find(s => s.bcId === e);
          if (r) return this._getOrCreateLoadableSubagentHeader(r);
        }
        getCloudSubagentHeaderIdentityRevision(e) {
          return this._loadableSubagentHeaders.getRevision(e);
        }
        applySharedProjectRoot(e) {
          const t = this._loadableSubagents.get(e.agentId);
          t !== void 0 && this._loadableSubagents.set(e.agentId, {
            ...t,
            sharedProjectRootId: e.sharedProjectRootId
          }), this._getMutableAgentHeader(e.agentId)?.sharedProjectRootId?.set(e.sharedProjectRootId);
        }
        applyViewerLocks(e) {
          const t = this._getMutableAgentHeader(e.agentId);
          t?.nameLocked?.set(e.nameLocked), t?.appearanceLocked?.set(e.appearanceLocked);
        }
        applyProjectRootArchived(e) {
          const t = this._loadableSubagents.get(e.agentId);
          if (t === void 0) {
            this._getMutableAgentHeader(e.agentId)?.isArchived.set(e.archived);
            return;
          }
          t.isArchived !== e.archived && this._patchLoadableSubagent(e.agentId, {
            isArchived: e.archived
          });
        }
        applyPublishedCloudRepoUrl(e) {
          const t = a0(e.canonicalRepoUrl);
          if (t === "") return;
          const n = this._agentHeaders.value.find(s => s.id === e.agentId),
            i = n?.trackedGitRepos.value;
          if (n === void 0 || i === void 0 || i.length !== 1 || i[0] === void 0) return;
          this._pendingPublishedRepoUrls.set(e.agentId, {
            identityRepoUrl: t,
            transportRepoUrl: e.canonicalRepoUrl
          });
          const r = Sqt(t);
          if (this._cloudAgents = this._cloudAgents.map(s => s.bcId === e.agentId ? {
            ...s,
            repoUrl: t,
            repoUrls: [t],
            transportRepoUrls: [e.canonicalRepoUrl],
            cloudTargetKey: r
          } : s), n.targetEnvironment.type === "new") {
            const s = n.targetEnvironment.environment;
            s.cloudTargetKey !== r && (n.targetEnvironment = {
              type: "new",
              environment: {
                ...s,
                id: e.canonicalRepoUrl,
                cloudTargetKey: r,
                repoUrls: [e.canonicalRepoUrl]
              }
            });
          }
          i[0].repoUrl.value !== t && i[0].repoUrl.set(t);
        }
        debugForceDisconnectCloudAgentStream(e) {
          if (!this.getAgentHeader(e)) return {
            ok: !1,
            message: `Not a loaded cloud agent id (no header for ${e}).`
          };
          const t = this._backend.activeStreams.get(e);
          return this._backend.deleteStream(e), t?.abort(), this._backend.activeStreams.delete(e), this._perAgentState(e)?.loadedAgent?.attachStream(void 0), {
            ok: !0,
            message: `Disconnected cloud stream for ${e} (debug).`
          };
        }
        debugFailNextCloudAgentFollowupSubmit(e) {
          return this.getAgentHeader(e) ? (this._debugFailNextFollowupSubmit.add(e), {
            ok: !0,
            message: `Next follow-up submit will fail for ${e} (debug).`
          }) : {
            ok: !1,
            message: `Not a loaded cloud agent id (no header for ${e}).`
          };
        }
        debugReplayCloudAgentStreamErrorFixture(e, t) {
          const n = this._backend.activeStreams.get(e);
          if (!n) return {
            ok: !1,
            message: `No active cloud stream for ${e}. Open the agent first, then retry.`
          };
          this._debugStreamErrorReplayTimers.deleteAndDispose(e);
          const i = new We();
          this._debugStreamErrorReplayTimers.set(e, i);
          const r = w6_(t);
          for (const o of r) nl(() => {
            this._backend.activeStreams.get(e) === n && n.debugInjectStreamMessage(o.message);
          }, o.atMs, i);
          const s = r.length > 0 ? r[r.length - 1].atMs : 0;
          return {
            ok: !0,
            message: `Replaying "${t}" (${r.length} stream messages over ${Math.round(s / 1e3)}s) on ${e} (debug).`
          };
        }
        _preemptSidebarPrewarmForForegroundLoad(e) {
          this._agentPrewarmReferences.cancelPrefetch(e), this._agentPrewarmReferences.preemptHeavyPrefetches(e);
        }
        getAgent(e, t) {
          const n = this._perAgentState(e)?.loadedAgent;
          if (!(!n || n.isDisposed)) return t?.recoverCloudStream === !0 && this._recoverLoadedAgentStreamIfNeeded(e, "load_selected"), this._createLoadedAgentReference(n);
        }
        isAgentLoaded(e) {
          const t = this._perAgentState(e)?.loadedAgent;
          return t !== void 0 && !t.isDisposed;
        }
        getMaterializedWorkspaceId(e) {
          const t = this._perAgentState(e)?.loadedAgent;
          if (!(!t || t.isDisposed)) return t.workspaceFactory.workspace.value?.workspaceIdentifier.id;
        }
        createAgentPrewarmHandle(e) {
          const t = this._agentPrewarmReferences.acquireDisposable(e);
          let n = !1;
          return {
            agentId: e,
            dispose: () => {
              n || (n = !0, t.dispose());
            }
          };
        }
        _createAgentPrewarmReference(e) {
          return new rzh(e, this.aiService, this._cloudAgentCacheService, this.structuredLogService, this._prStatePoller, this.cursorServerUrlWarmupService, () => this._machineIdentityBcIdForMachineOps(e), () => this._cloudAgents.find(n => n.bcId === e), () => this.whenInitialRefreshComplete.then(() => this._hasServerAgentList), this._agentPrewarmScheduler, this.hostService, () => {
            this._hydrateHeaderConversationStateFromCacheIfChanged(e);
          }, this.experimentService);
        }
        wakeCloudAgentPod(e, t) {
          const n = this._machineIdentityBcIdForMachineOps(e),
            i = this._getCloudAgentStatus(n);
          mT(i) || i === void 0 && t?.agentStatus === "in_progress" || this._followupComposeWakeThrottle.send({
            bcId: n,
            wake: r => this.aiService.backgroundComposerSyncClient.wakeBackgroundComposer(r),
            onError: r => {
              this.structuredLogService.warn("background_composer", "Failed to wake pod for follow-up composition", {
                bcId: e,
                error: r instanceof Error ? r : void 0
              });
            }
          });
        }
        createEnvironmentPrewarmHandle(e) {
          return {
            dispose() {}
          };
        }
        _getMigrationRepoUrlsFromDetailedComposer(e) {
          const t = gB(e?.repoConfig?.repos.map(n => n.repoUrl) ?? []);
          return t.length > 0 ? t : gB(e?.composer?.repoUrls ?? []);
        }
        async _getCloudAgentBranchesForMigration(e, t) {
          let n;
          try {
            n = (await (await this.aiService.backgroundComposerClient()).getBackgroundComposerInfo(new Y8e({
              bcId: e.bcId
            }))).composer;
          } catch (u) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch cloud agent info for migration", {
              agentId: e.bcId,
              error: u instanceof Error ? u : void 0
            });
          }
          const i = this._getMigrationRepoUrlsFromDetailedComposer(n),
            r = k0e(n?.composer?.latestCommitSha ?? e.latestCommitSha),
            s = FC(t?.activeBranchName) ?? FC(n?.composer?.branchName ?? e.branchName),
            o = new Map();
          for (const u of n?.prs ?? []) {
            const h = RCt(u.prUrl);
            if (!h) continue;
            const p = a0(h),
              g = o.get(p);
            g ? g.push(u) : o.set(p, [u]);
          }
          const a = [],
            c = new Set();
          for (const u of [...pM_(i, e.repoUrl), ...o.keys()]) {
            const h = a0(u);
            !h || c.has(h) || (c.add(h), a.push(u));
          }
          const l = [];
          for (const [u, h] of a.entries()) {
            const p = u === 0 ? e.workspaceRootPath : `${e.workspaceRootPath}#repo-${u}`,
              g = o.get(a0(h)) ?? [],
              f = mM_({
                repoPrs: g,
                agentBranchName: s,
                isSingleRepo: a.length === 1,
                legacyComposerFallback: {
                  isPrMerged: n?.composer?.isPrMerged === !0,
                  prStatus: n?.composer?.prStatus,
                  baseBranch: n?.baseBranch
                }
              });
            let {
                branchName: v,
                defaultBranch: b
              } = f,
              y = f.prMerged;
            const w = async x => {
              let A = FC(x.defaultBranch),
                M = x.prMerged;
              if (t?.includeLivePrStatus === !0 && x.prUrl) {
                const L = await this._fetchLivePrStatusForMigration({
                  bcId: e.bcId,
                  prUrl: x.prUrl
                });
                L && (M = L.isMerged, A = L.baseBranch ?? A);
              }
              const D = FC(x.branchName);
              return {
                repoPath: p,
                repoUrl: h,
                ...(u === 0 && D === s && r ? {
                  commitSha: r
                } : {}),
                ...(D ? {
                  branchName: D
                } : {}),
                ...(A ? {
                  defaultBranch: A
                } : {}),
                ...(M ? {
                  prMerged: !0
                } : {})
              };
            };
            if (a.length === 1 && t?.includeLivePrStatus === !0) {
              const x = f.source !== "pr-row" || f.sourcePrUrl !== void 0,
                A = await this._fetchLivePrStatusForMigration({
                  bcId: e.bcId,
                  prUrl: f.sourcePrUrl || (f.source === "pr-row" ? void 0 : n?.composer?.prUrl || e.prUrl)
                });
              A && (x ? (y = A.isMerged, b = A.baseBranch ?? b) : (y = y || A.isMerged, b = b ?? A.baseBranch));
            }
            (v || b || y) && l.push({
              repoPath: p,
              repoUrl: h,
              ...(u === 0 && v === s && r ? {
                commitSha: r
              } : {}),
              ...(v ? {
                branchName: v
              } : {}),
              ...(b ? {
                defaultBranch: b
              } : {}),
              ...(y ? {
                prMerged: !0
              } : {})
            });
            const E = new Set();
            v && E.add(v);
            for (const x of g) {
              const A = FC(x.branchName);
              !A || E.has(A) || (E.add(A), l.push(await w({
                branchName: A,
                defaultBranch: x.baseBranch,
                prMerged: x.prStatus === Oq.PR_STATUS_MERGED,
                prUrl: x.prUrl?.trim() || void 0
              })));
            }
          }
          return {
            entries: l,
            agentBranchName: s
          };
        }
        async _fetchLivePrStatusForMigration(e) {
          try {
            const t = await this.aiService.backgroundComposerClient();
            let n = e.prUrl?.trim();
            if (n || (n = (await op(t.getBackgroundComposerPullRequest(new zOn({
              bcId: e.bcId
            })), L3o))?.prUrl?.trim()), !n) return;
            const i = await op(t.getDetailedPullRequestStatus(new Lho({
              prUrl: n
            })), L3o);
            return i ? {
              isMerged: i.isMerged === !0,
              baseBranch: FC(i.baseBranch)
            } : void 0;
          } catch (t) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: live PR status check for migration branch recovery failed", {
              bcId: e.bcId,
              error: t instanceof Error ? t : void 0
            });
            return;
          }
        }
        async beginMigration(e) {
          const t = this._cloudAgents.find(q => q.bcId === e);
          let n = "pending",
            i;
          const r = () => {
              if (i?.restore(), i = void 0, t?.isArchived === !1) try {
                this._setCloudAgentArchived(e, !1);
              } catch (q) {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to restore source agent after migration archive", {
                  agentId: e,
                  error: q instanceof Error ? q : void 0
                });
              }
            },
            s = {
              applyOptimisticArchive: () => {
                n === "pending" && (n = "applied", t?.isArchived === !1 && this._setCloudAgentArchived(e, !0) !== void 0 && (i = this._setPendingArchiveOverride(e, !0)));
              },
              commitArchive: async () => {
                if (n !== "finished") {
                  s.applyOptimisticArchive(), n = "finished";
                  try {
                    await this.archiveAgent(e, {
                      closePullRequest: !1,
                      suppressFailureNotification: !0,
                      cleanupWorktrees: !1
                    });
                  } catch (q) {
                    throw r(), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to archive migrated source agent", {
                      agentId: e,
                      error: q instanceof Error ? q : void 0
                    }), q;
                  }
                }
              },
              rollbackOptimisticArchive: (q, z) => {
                n === "applied" && (n = "finished", r(), q !== void 0 && p && (p.setData("submitErrorDetails", this._buildSubmitErrorDetails(q, z)), p.setData("status", "completed"), p.setData("generatingBubbleIds", []), p.setData("chatGenerationUUID", void 0)));
              }
            },
            a = this._backend.activeStreams.get(e)?.conversationState.value;
          let c;
          const l = () => (c ??= this._cloudAgentCacheService?.loadState(e).catch(() => {}) ?? Promise.resolve(void 0), c),
            u = this._perAgentState(e)?.loadedAgent?.composerDataHandle.data.modelConfig,
            h = this._perAgentState(e)?.loadedAgent?.composerDataHandle.data,
            p = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            f = (p ? this._ensureAgentSessionId(p) : void 0) ?? (await this._handleManager.getHandle(e).then(q => q ? this._ensureAgentSessionId(q) : void 0).catch(() => {})),
            v = h ? {
              conversationMap: {
                ...h.conversationMap
              },
              fullConversationHeadersOnly: [...(h.fullConversationHeadersOnly ?? [])],
              todos: [...(h.todos ?? [])],
              queueItems: [...(h.queueItems ?? [])],
              status: h.status,
              name: h.name
            } : void 0;
          let b = [...(h?.queueItems ?? [])];
          try {
            const q = await this.aiService.backgroundComposerSyncClient.listPendingFollowups(new Xqi({
              bcId: e
            }));
            b = [...b, ...q.pendingFollowups.map(yFh)];
          } catch (q) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to list pending followups for migration; using local queue view", {
              agentId: e,
              error: q instanceof Error ? q : void 0
            });
          }
          const y = bVh(b),
            w = this._perAgentState(e)?.loadedAgent,
            E = w !== void 0 && !w.isDisposed && nKt({
              legacyStatus: this._getCloudAgentStatus(e),
              workflowStatus: w.backgroundComposerData?.workflowStatus
            });
          w !== void 0 && E && w.abortChat();
          const x = a?.activeBranchName ?? h?.conversationState?.activeBranchName,
            A = x ? void 0 : await l(),
            M = x ?? A?.state?.activeBranchName,
            D = t ? await this._getCloudAgentBranchesForMigration(t, {
              includeLivePrStatus: !0,
              activeBranchName: M
            }) : void 0,
            L = D?.entries ?? [],
            O = T9_({
              branchName: D?.agentBranchName ?? this._cloudAgents.find(q => q.bcId === e)?.branchName,
              commitSha: t?.latestCommitSha,
              branchesByRepo: L
            }),
            F = this._createArtifactsStoreForMigration(e),
            H = Ego(h ?? {});
          if (a) {
            const q = h?.unifiedMode ?? g6n(a.mode),
              z = await this._createCachedBlobStoreMigrationView(e);
            return {
              conversationState: a,
              blobStore: z,
              sourceAgentId: e,
              stableId: f,
              sourceBackgroundAgent: {
                bcId: e
              },
              name: h?.name ?? this.getAgentHeader(e)?.name.value,
              status: h?.status,
              isProject: h?.isProject ?? t?.isProject,
              projectAppearance: h?.projectAppearance ?? t?.projectAppearance,
              projectConversationModel: h?.projectConversationModel ?? (t?.isProject === !0 ? "sendMessage" : void 0),
              unifiedMode: q,
              ...H,
              prehydratedComposerData: v,
              queueItems: y,
              ...(E ? {
                wasActiveTurn: !0
              } : {}),
              modelConfig: u,
              ...O,
              artifactsStore: F,
              sourceFinalizer: s
            };
          }
          const B = A ?? (await l());
          if (!B?.state) throw new Error(`Cannot create migration handle for cloud agent ${e}: no conversation state available`);
          const G = await this._createCachedBlobStoreMigrationView(e),
            j = h?.unifiedMode ?? g6n(B.state.mode);
          return {
            conversationState: B.state,
            blobStore: G,
            sourceAgentId: e,
            stableId: f,
            sourceBackgroundAgent: {
              bcId: e
            },
            name: h?.name ?? this.getAgentHeader(e)?.name.value,
            status: h?.status,
            isProject: h?.isProject ?? t?.isProject,
            projectAppearance: h?.projectAppearance ?? t?.projectAppearance,
            projectConversationModel: h?.projectConversationModel ?? (t?.isProject === !0 ? "sendMessage" : void 0),
            unifiedMode: j,
            ...H,
            prehydratedComposerData: v,
            queueItems: y,
            ...(E ? {
              wasActiveTurn: !0
            } : {}),
            modelConfig: u,
            ...O,
            artifactsStore: F,
            sourceFinalizer: s
          };
        }