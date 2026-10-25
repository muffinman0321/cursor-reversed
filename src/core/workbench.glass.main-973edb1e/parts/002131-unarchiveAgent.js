async unarchiveAgent(t) {
          const e = this._sideChatSyncStates?.get(t);
          e !== void 0 && this._setSideChatDesiredArchived?.(t, !1);
          const n = this._setPendingArchiveOverride(t, !1);
          let i;
          const r = () => {
            if (n.restore(), e !== void 0 && this._setSideChatSyncState?.(t, e), i === !0) try {
              this._setCloudAgentArchived(t, i);
            } catch (o) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to rollback optimistic unarchive state", {
                agentId: t,
                error: o instanceof Error ? o : void 0
              });
            }
          };
          try {
            i = this._setCloudAgentArchived(t, !1);
          } catch (o) {
            throw r(), o;
          }
          if ((await this._runArchiveOperation(t, {
            request: {
              bcId: t,
              unarchive: !0
            },
            desiredIsArchived: !1,
            onApplied: () => {
              e !== void 0 && this._settleSideChatSyncState?.(t);
            },
            onFailure: o => {
              throw r(), o;
            }
          })) !== "superseded") {
            try {
              await this.refresh();
            } catch (o) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh after unarchive", {
                agentId: t,
                error: o instanceof Error ? o : void 0
              });
            }
            this._onDidUnarchiveAgent.fire({
              agentId: t
            });
          }
        }
        async unarchiveAgents(t) {
          if (t.length === 0) return [];
          const e = new Map(t.map(s => [s, this._setPendingArchiveOverride(s, !1)]));
          let n;
          try {
            n = this._setCloudAgentsArchived(t, !1);
          } catch (s) {
            for (const o of e.values()) o.restore();
            throw s;
          }
          const i = await Promise.allSettled(t.map(s => this._runArchiveOperation(s, {
            request: {
              bcId: s,
              unarchive: !0
            },
            desiredIsArchived: !1,
            onFailure: o => {
              if (e.get(s)?.restore(), n.get(s) === !0) try {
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
          for (let s = 0; s < t.length; s++) {
            const o = i[s];
            o?.status === "fulfilled" && o.value === "applied" ? (this._onDidUnarchiveAgent.fire({
              agentId: t[s]
            }), r.push(t[s])) : o?.status === "rejected" && this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to unarchive agent in batch", {
              agentId: t[s],
              error: o.reason instanceof Error ? o.reason : void 0
            });
          }
          return r;
        }
        async hardDeleteAgents(t) {
          return {
            deletedCount: 0
          };
        }
        async markAgentRead(t) {
          return this._setAgentReadStatus(t, !1);
        }
        async markAgentUnread(t) {
          return this._setAgentReadStatus(t, !0);
        }
        advanceAgentReadCursor(t, e) {
          const n = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
          n && mPi(n, {
            lastReadAtMs: e
          }), this.aiService.backgroundComposerSyncClient.advanceBackgroundComposerReadCursor({
            bcId: t,
            readUpToMs: BigInt(e)
          }).catch(i => {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to advance agent read cursor", i instanceof Error ? i : void 0, {
              agentId: t
            });
          });
        }
        getAgentHeader(t) {
          const e = this._agentHeaders.value.find(s => s.id === t);
          if (e) return e;
          const n = this._perAgentState(t)?.loadedAgent;
          if (n && !n.isDisposed) return n.header;
          const i = this._loadableSubagents.get(t);
          if (i) return this._getOrCreateLoadableSubagentHeader(i);
          if (this._projectWorkerStatusSeededHeaderIds?.has(t)) return this._loadableSubagentHeaders.get(t);
          const r = this._cloudAgents?.find(s => s.bcId === t);
          if (r) return this._getOrCreateLoadableSubagentHeader(r);
        }
        getCloudSubagentHeaderIdentityRevision(t) {
          return this._loadableSubagentHeaders.getRevision(t);
        }
        applySharedProjectRoot(t) {
          const e = this._loadableSubagents.get(t.agentId);
          e !== void 0 && this._loadableSubagents.set(t.agentId, {
            ...e,
            sharedProjectRootId: t.sharedProjectRootId
          }), this._getMutableAgentHeader(t.agentId)?.sharedProjectRootId?.set(t.sharedProjectRootId);
        }
        applyViewerLocks(t) {
          const e = this._getMutableAgentHeader(t.agentId);
          e?.nameLocked?.set(t.nameLocked), e?.appearanceLocked?.set(t.appearanceLocked);
        }
        applyProjectRootArchived(t) {
          const e = this._loadableSubagents.get(t.agentId);
          if (e === void 0) {
            this._getMutableAgentHeader(t.agentId)?.isArchived.set(t.archived);
            return;
          }
          e.isArchived !== t.archived && this._patchLoadableSubagent(t.agentId, {
            isArchived: t.archived
          });
        }
        applyPublishedCloudRepoUrl(t) {
          const e = cg(t.canonicalRepoUrl);
          if (e === "") return;
          const n = this._agentHeaders.value.find(s => s.id === t.agentId),
            i = n?.trackedGitRepos.value;
          if (n === void 0 || i === void 0 || i.length !== 1 || i[0] === void 0) return;
          this._pendingPublishedRepoUrls.set(t.agentId, {
            identityRepoUrl: e,
            transportRepoUrl: t.canonicalRepoUrl
          });
          const r = MCe(e);
          if (this._cloudAgents = this._cloudAgents.map(s => s.bcId === t.agentId ? {
            ...s,
            repoUrl: e,
            repoUrls: [e],
            transportRepoUrls: [t.canonicalRepoUrl],
            cloudTargetKey: r
          } : s), n.targetEnvironment.type === "new") {
            const s = n.targetEnvironment.environment;
            s.cloudTargetKey !== r && (n.targetEnvironment = {
              type: "new",
              environment: {
                ...s,
                id: t.canonicalRepoUrl,
                cloudTargetKey: r,
                repoUrls: [t.canonicalRepoUrl]
              }
            });
          }
          i[0].repoUrl.value !== e && i[0].repoUrl.set(e);
        }
        debugForceDisconnectCloudAgentStream(t) {
          if (!this.getAgentHeader(t)) return {
            ok: !1,
            message: `Not a loaded cloud agent id (no header for ${t}).`
          };
          const e = this._backend.activeStreams.get(t);
          return this._backend.deleteStream(t), e?.abort(), this._backend.activeStreams.delete(t), this._perAgentState(t)?.loadedAgent?.attachStream(void 0), {
            ok: !0,
            message: `Disconnected cloud stream for ${t} (debug).`
          };
        }
        debugFailNextCloudAgentFollowupSubmit(t) {
          return this.getAgentHeader(t) ? (this._debugFailNextFollowupSubmit.add(t), {
            ok: !0,
            message: `Next follow-up submit will fail for ${t} (debug).`
          }) : {
            ok: !1,
            message: `Not a loaded cloud agent id (no header for ${t}).`
          };
        }
        debugReplayCloudAgentStreamErrorFixture(t, e) {
          const n = this._backend.activeStreams.get(t);
          if (!n) return {
            ok: !1,
            message: `No active cloud stream for ${t}. Open the agent first, then retry.`
          };
          this._debugStreamErrorReplayTimers.deleteAndDispose(t);
          const i = new Pt();
          this._debugStreamErrorReplayTimers.set(t, i);
          const r = Nm0(e);
          for (const o of r) $l(() => {
            this._backend.activeStreams.get(t) === n && n.debugInjectStreamMessage(o.message);
          }, o.atMs, i);
          const s = r.length > 0 ? r[r.length - 1].atMs : 0;
          return {
            ok: !0,
            message: `Replaying "${e}" (${r.length} stream messages over ${Math.round(s / 1e3)}s) on ${t} (debug).`
          };
        }
        _preemptSidebarPrewarmForForegroundLoad(t) {
          this._agentPrewarmReferences.cancelPrefetch(t), this._agentPrewarmReferences.preemptHeavyPrefetches(t);
        }
        getAgent(t, e) {
          const n = this._perAgentState(t)?.loadedAgent;
          if (!(!n || n.isDisposed)) return e?.recoverCloudStream === !0 && this._recoverLoadedAgentStreamIfNeeded(t, "load_selected"), this._createLoadedAgentReference(n);
        }
        isAgentLoaded(t) {
          const e = this._perAgentState(t)?.loadedAgent;
          return e !== void 0 && !e.isDisposed;
        }
        getMaterializedWorkspaceId(t) {
          const e = this._perAgentState(t)?.loadedAgent;
          if (!(!e || e.isDisposed)) return e.workspaceFactory.workspace.value?.workspaceIdentifier.id;
        }
        createAgentPrewarmHandle(t) {
          const e = this._agentPrewarmReferences.acquireDisposable(t);
          let n = !1;
          return {
            agentId: t,
            dispose: () => {
              n || (n = !0, e.dispose());
            }
          };
        }
        _createAgentPrewarmReference(t) {
          return new t$f(t, this.aiService, this._cloudAgentCacheService, this.structuredLogService, this._prStatePoller, this.cursorServerUrlWarmupService, () => this._machineIdentityBcIdForMachineOps(t), () => this._cloudAgents.find(n => n.bcId === t), () => this.whenInitialRefreshComplete.then(() => this._hasServerAgentList), this._agentPrewarmScheduler, this.hostService, () => {
            this._hydrateHeaderConversationStateFromCacheIfChanged(t);
          }, this.experimentService);
        }
        wakeCloudAgentPod(t, e) {
          const n = this._machineIdentityBcIdForMachineOps(t),
            i = this._getCloudAgentStatus(n);
          DA(i) || i === void 0 && e?.agentStatus === "in_progress" || this._followupComposeWakeThrottle.send({
            bcId: n,
            wake: r => this.aiService.backgroundComposerSyncClient.wakeBackgroundComposer(r),
            onError: r => {
              this.structuredLogService.warn("background_composer", "Failed to wake pod for follow-up composition", {
                bcId: t,
                error: r instanceof Error ? r : void 0
              });
            }
          });
        }
        createEnvironmentPrewarmHandle(t) {
          return {
            dispose() {}
          };
        }
        _getMigrationRepoUrlsFromDetailedComposer(t) {
          const e = dU(t?.repoConfig?.repos.map(n => n.repoUrl) ?? []);
          return e.length > 0 ? e : dU(t?.composer?.repoUrls ?? []);
        }
        async _getCloudAgentBranchesForMigration(t, e) {
          let n;
          try {
            n = (await (await this.aiService.backgroundComposerClient()).getBackgroundComposerInfo(new xqe({
              bcId: t.bcId
            }))).composer;
          } catch (u) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch cloud agent info for migration", {
              agentId: t.bcId,
              error: u instanceof Error ? u : void 0
            });
          }
          const i = this._getMigrationRepoUrlsFromDetailedComposer(n),
            r = $de(n?.composer?.latestCommitSha ?? t.latestCommitSha),
            s = n1(e?.activeBranchName) ?? n1(n?.composer?.branchName ?? t.branchName),
            o = new Map();
          for (const u of n?.prs ?? []) {
            const d = rTt(u.prUrl);
            if (!d) continue;
            const h = cg(d),
              p = o.get(h);
            p ? p.push(u) : o.set(h, [u]);
          }
          const a = [],
            l = new Set();
          for (const u of [...Fn0(i, t.repoUrl), ...o.keys()]) {
            const d = cg(u);
            !d || l.has(d) || (l.add(d), a.push(u));
          }
          const c = [];
          for (const [u, d] of a.entries()) {
            const h = u === 0 ? t.workspaceRootPath : `${t.workspaceRootPath}#repo-${u}`,
              p = o.get(cg(d)) ?? [],
              f = Bn0({
                repoPrs: p,
                agentBranchName: s,
                isSingleRepo: a.length === 1,
                legacyComposerFallback: {
                  isPrMerged: n?.composer?.isPrMerged === !0,
                  prStatus: n?.composer?.prStatus,
                  baseBranch: n?.baseBranch
                }
              });
            let {
                branchName: g,
                defaultBranch: _
              } = f,
              b = f.prMerged;
            const y = async k => {
              let w = n1(k.defaultBranch),
                T = k.prMerged;
              if (e?.includeLivePrStatus === !0 && k.prUrl) {
                const A = await this._fetchLivePrStatusForMigration({
                  bcId: t.bcId,
                  prUrl: k.prUrl
                });
                A && (T = A.isMerged, w = A.baseBranch ?? w);
              }
              const I = n1(k.branchName);
              return {
                repoPath: h,
                repoUrl: d,
                ...(u === 0 && I === s && r ? {
                  commitSha: r
                } : {}),
                ...(I ? {
                  branchName: I
                } : {}),
                ...(w ? {
                  defaultBranch: w
                } : {}),
                ...(T ? {
                  prMerged: !0
                } : {})
              };
            };
            if (a.length === 1 && e?.includeLivePrStatus === !0) {
              const k = f.source !== "pr-row" || f.sourcePrUrl !== void 0,
                w = await this._fetchLivePrStatusForMigration({
                  bcId: t.bcId,
                  prUrl: f.sourcePrUrl || (f.source === "pr-row" ? void 0 : n?.composer?.prUrl || t.prUrl)
                });
              w && (k ? (b = w.isMerged, _ = w.baseBranch ?? _) : (b = b || w.isMerged, _ = _ ?? w.baseBranch));
            }
            (g || _ || b) && c.push({
              repoPath: h,
              repoUrl: d,
              ...(u === 0 && g === s && r ? {
                commitSha: r
              } : {}),
              ...(g ? {
                branchName: g
              } : {}),
              ...(_ ? {
                defaultBranch: _
              } : {}),
              ...(b ? {
                prMerged: !0
              } : {})
            });
            const S = new Set();
            g && S.add(g);
            for (const k of p) {
              const w = n1(k.branchName);
              !w || S.has(w) || (S.add(w), c.push(await y({
                branchName: w,
                defaultBranch: k.baseBranch,
                prMerged: k.prStatus === nie.PR_STATUS_MERGED,
                prUrl: k.prUrl?.trim() || void 0
              })));
            }
          }
          return {
            entries: c,
            agentBranchName: s
          };
        }
        async _fetchLivePrStatusForMigration(t) {
          try {
            const e = await this.aiService.backgroundComposerClient();
            let n = t.prUrl?.trim();
            if (n || (n = (await Xd(e.getBackgroundComposerPullRequest(new pCi({
              bcId: t.bcId
            })), hwl))?.prUrl?.trim()), !n) return;
            const i = await Xd(e.getDetailedPullRequestStatus(new eYa({
              prUrl: n
            })), hwl);
            return i ? {
              isMerged: i.isMerged === !0,
              baseBranch: n1(i.baseBranch)
            } : void 0;
          } catch (e) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: live PR status check for migration branch recovery failed", {
              bcId: t.bcId,
              error: e instanceof Error ? e : void 0
            });
            return;
          }
        }
        async beginMigration(t) {
          const e = this._cloudAgents.find($ => $.bcId === t);
          let n = "pending",
            i;
          const r = () => {
              if (i?.restore(), i = void 0, e?.isArchived === !1) try {
                this._setCloudAgentArchived(t, !1);
              } catch ($) {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to restore source agent after migration archive", {
                  agentId: t,
                  error: $ instanceof Error ? $ : void 0
                });
              }
            },
            s = {
              applyOptimisticArchive: () => {
                n === "pending" && (n = "applied", e?.isArchived === !1 && this._setCloudAgentArchived(t, !0) !== void 0 && (i = this._setPendingArchiveOverride(t, !0)));
              },
              commitArchive: async () => {
                if (n !== "finished") {
                  s.applyOptimisticArchive(), n = "finished";
                  try {
                    await this.archiveAgent(t, {
                      closePullRequest: !1,
                      suppressFailureNotification: !0,
                      cleanupWorktrees: !1
                    });
                  } catch ($) {
                    throw r(), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to archive migrated source agent", {
                      agentId: t,
                      error: $ instanceof Error ? $ : void 0
                    }), $;
                  }
                }
              },
              rollbackOptimisticArchive: ($, H) => {
                n === "applied" && (n = "finished", r(), $ !== void 0 && h && (h.setData("submitErrorDetails", this._buildSubmitErrorDetails($, H)), h.setData("status", "completed"), h.setData("generatingBubbleIds", []), h.setData("chatGenerationUUID", void 0)));
              }
            },
            a = this._backend.activeStreams.get(t)?.conversationState.value;
          let l;
          const c = () => (l ??= this._cloudAgentCacheService?.loadState(t).catch(() => {}) ?? Promise.resolve(void 0), l),
            u = this._perAgentState(t)?.loadedAgent?.composerDataHandle.data.modelConfig,
            d = this._perAgentState(t)?.loadedAgent?.composerDataHandle.data,
            h = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            f = (h ? this._ensureAgentSessionId(h) : void 0) ?? (await this._handleManager.getHandle(t).then($ => $ ? this._ensureAgentSessionId($) : void 0).catch(() => {})),
            g = d ? {
              conversationMap: {
                ...d.conversationMap
              },
              fullConversationHeadersOnly: [...(d.fullConversationHeadersOnly ?? [])],
              todos: [...(d.todos ?? [])],
              queueItems: [...(d.queueItems ?? [])],
              status: d.status,
              name: d.name
            } : void 0;
          let _ = [...(d?.queueItems ?? [])];
          try {
            const $ = await this.aiService.backgroundComposerSyncClient.listPendingFollowups(new les({
              bcId: t
            }));
            _ = [..._, ...$.pendingFollowups.map(Z2f)];
          } catch ($) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to list pending followups for migration; using local queue view", {
              agentId: t,
              error: $ instanceof Error ? $ : void 0
            });
          }
          const b = Jms(_),
            y = this._perAgentState(t)?.loadedAgent,
            S = y !== void 0 && !y.isDisposed && HKt({
              legacyStatus: this._getCloudAgentStatus(t),
              workflowStatus: y.backgroundComposerData?.workflowStatus
            });
          y !== void 0 && S && y.abortChat();
          const k = a?.activeBranchName ?? d?.conversationState?.activeBranchName,
            w = k ? void 0 : await c(),
            T = k ?? w?.state?.activeBranchName,
            I = e ? await this._getCloudAgentBranchesForMigration(e, {
              includeLivePrStatus: !0,
              activeBranchName: T
            }) : void 0,
            A = I?.entries ?? [],
            P = L7f({
              branchName: I?.agentBranchName ?? this._cloudAgents.find($ => $.bcId === t)?.branchName,
              commitSha: e?.latestCommitSha,
              branchesByRepo: A
            }),
            M = this._createArtifactsStoreForMigration(t),
            N = yzt(d ?? {});
          if (a) {
            const $ = d?.unifiedMode ?? MKt(a.mode),
              H = await this._createCachedBlobStoreMigrationView(t);
            return {
              conversationState: a,
              blobStore: H,
              sourceAgentId: t,
              stableId: f,
              sourceBackgroundAgent: {
                bcId: t
              },
              name: d?.name ?? this.getAgentHeader(t)?.name.value,
              status: d?.status,
              isProject: d?.isProject ?? e?.isProject,
              projectAppearance: d?.projectAppearance ?? e?.projectAppearance,
              projectConversationModel: d?.projectConversationModel ?? (e?.isProject === !0 ? "sendMessage" : void 0),
              unifiedMode: $,
              ...N,
              prehydratedComposerData: g,
              queueItems: b,
              ...(S ? {
                wasActiveTurn: !0
              } : {}),
              modelConfig: u,
              ...P,
              artifactsStore: M,
              sourceFinalizer: s
            };
          }
          const O = w ?? (await c());
          if (!O?.state) throw new Error(`Cannot create migration handle for cloud agent ${t}: no conversation state available`);
          const U = await this._createCachedBlobStoreMigrationView(t),
            j = d?.unifiedMode ?? MKt(O.state.mode);
          return {
            conversationState: O.state,
            blobStore: U,
            sourceAgentId: t,
            stableId: f,
            sourceBackgroundAgent: {
              bcId: t
            },
            name: d?.name ?? this.getAgentHeader(t)?.name.value,
            status: d?.status,
            isProject: d?.isProject ?? e?.isProject,
            projectAppearance: d?.projectAppearance ?? e?.projectAppearance,
            projectConversationModel: d?.projectConversationModel ?? (e?.isProject === !0 ? "sendMessage" : void 0),
            unifiedMode: j,
            ...N,
            prehydratedComposerData: g,
            queueItems: b,
            ...(S ? {
              wasActiveTurn: !0
            } : {}),
            modelConfig: u,
            ...P,
            artifactsStore: M,
            sourceFinalizer: s
          };
        }