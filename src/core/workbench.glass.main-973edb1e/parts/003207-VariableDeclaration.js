var yNc,
  SNc,
  fH,
  XWi,
  dWs,
  TQ_,
  EQ_,
  Kce,
  hWs,
  C1e = L({
    "glass-agent-migration-service.js"() {
      "use strict";

      E(), Gd(), qu(), bi(), Ve(), Yi(), Gl(), rb(), ta(), Lt(), ym(), Un(), kt(), jm(), mI(), xS(), Vg(), R7f(), _2n(), y2i(), ul(), vT(), n7(), TFe(), O_(), eme(), vb(), Ug(), Ss(), rp(), pf(), bs(), zd(), Bh(), FO(), put(), Tqw(), kme(), k2t(), d4v(), w2t(), boc(), RR(), _4v(), yoc(), mm(), WO(), S4v(), cBi(), Gqw(), Kqw(), S1(), Dw(), aYe(), ree(), kce(), R3s(), ozw(), ire(), ux(), Cu(), xc(), q$(), fu(), a3(), Sd(), yNc = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), SNc = t => {
        throw TypeError(t);
      }, fH = (t, e) => (n, i) => e(n, i, t), XWi = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && SNc("Object expected");
          var i, r;
          n && (i = e[yNc("asyncDispose")]), i === void 0 && (i = e[yNc("dispose")], n && (r = i)), typeof i != "function" && SNc("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, dWs = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, TQ_ = "Error", EQ_ = new Set(["validate", "preflight", "prepareTarget", "createHandle", "createTarget"]), Kce = gl("glassAgentMigrationService"), hWs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k) {
          super(), this._agentRepositoryService = t, this._cloudAgentRepositoryService = e, this._storageService = n, this._logService = i, this._structuredLogService = r, this._alertDialogService = s, this._workspaceCollectionService = o, this._commandBridgeService = a, this._analyticsService = l, this._metricsService = c, this._clipboardService = u, this._instantiationService = d, this._pathService = h, this._workspaceMetadataService = p, this._worktreeManagerService = f, this._experimentService = g, this._privateWorkerGatingService = _, this._teamPoolListService = b, this._cloudEnvironmentTemplateService = y, this._notificationService = S, this._glassWorkspacesService = k, this._inflightCountsBySourceAgentId = new Map(), this._activeMigrationBySourceAgentId = new Map(), this._pendingConfirmationSignatureBySourceAgentId = new Map(), this._stagedTabHandoffTargetBySourceAgentId = new Map(), this._pendingPinnedAgentIdsBySourceAgentId = new Map(), this._inflightMigrationSourceAgentIds = new aa(new Set()), this._migrationTargetInputsVersion = new aa(0), this._register(this._workspaceMetadataService.onDidChangeMetadata(() => this._publishMigrationTargetInputsVersion())), this._register(this._cloudEnvironmentTemplateService.data.onChange(() => this._publishMigrationTargetInputsVersion())), this._register(this._teamPoolListService.onDidChange(() => this._publishMigrationTargetInputsVersion())), this._register(this._privateWorkerGatingService.onDidChange(() => this._publishMigrationTargetInputsVersion())), this._teamPoolListService.refreshIfStale(), this._register(this._worktreeManagerService.onDidCreateWorktree(() => this._publishMigrationTargetInputsVersion())), this._register(this._worktreeManagerService.onDidRemoveWorktree(() => this._publishMigrationTargetInputsVersion())), this._register(this._worktreeManagerService.onDidUpdateWorktreeMetadata(() => this._publishMigrationTargetInputsVersion()));
          const w = {
              beginMigration: (A, P) => this._agentRepositoryService.beginMigration(A, P),
              createAgentFromMigration: (A, P, M) => this._agentRepositoryService.createAgentFromMigration(A, P, {
                ...M,
                simulateMigrationError: this._shouldSimulateCloudMigrationError(),
                confirmGitTransferFailure: N => this._confirmGitTransferFailure(N),
                onRollback: N => {
                  this._requestMigrationRollbackHandoff({
                    failedAgentId: N.failedAgentId,
                    restoredAgentId: N.restoredAgentId
                  }), M?.onRollback?.(N);
                },
                onCloudProjectAttachFailed: N => this._notifyCloudProjectAttachFailed(N)
              })
            },
            T = async A => {
              if (h7l(A.targetEnvironment) || (await this._ensureCloudTargetAvailable(A.targetEnvironment)), A.skipSourceUncommittedChangesPrompt === !0 || this._isRemoteControlOfSourceWorkspace(A)) return {
                includeUncommittedChanges: !1
              };
              const {
                includeUncommittedChanges: P
              } = await this.preflightLocalToCloud(A.sourceAgentId);
              return {
                includeUncommittedChanges: P
              };
            },
            I = async A => ({
              targetConflictResolution: await this._preflightWorktreeToLocal(A.targetEnvironment)
            });
          this._pipeline = new w4v(Wqw({
            repo: w,
            preflightLocalToCloud: T,
            preflightWorktreeToLocal: I
          }));
        }
        get inflightMigrationSourceAgentIds() {
          return this._inflightMigrationSourceAgentIds;
        }
        get migrationTargetInputsVersion() {
          return this._migrationTargetInputsVersion;
        }
        dispose() {
          for (const t of [...this._stagedTabHandoffTargetBySourceAgentId.keys()]) try {
            this._discardMigrationTabHandoff(t);
          } catch (e) {
            this._logService.error("[GlassAgentMigrationService] Failed to discard staged tab handoff during disposal.", e);
          }
          this._stagedTabHandoffTargetBySourceAgentId.clear();
          for (const t of [...this._pendingPinnedAgentIdsBySourceAgentId.keys()]) this._restorePinnedStateForFailedMigration(t);
          super.dispose();
        }
        _publishInflightSet() {
          this._inflightMigrationSourceAgentIds.set(new Set(this._inflightCountsBySourceAgentId.keys()));
        }
        _publishMigrationTargetInputsVersion() {
          this._migrationTargetInputsVersion.set(this._migrationTargetInputsVersion.value + 1);
        }
        getMigrationTargetsForAgent(t) {
          const e = this._agentRepositoryService.agents.value,
            n = this._experimentService.checkFeatureGate(pTs, {
              disableExposureLog: !0
            });
          return t.source === "local" && this._teamPoolListService.refreshIfStale(), _H0({
            header: t,
            allAgentHeaders: e,
            associationCatalog: pMe(this._cloudEnvironmentTemplateService.data.value, {
              includeGitRepoProjects: !0
            }),
            pathService: this._pathService,
            includeCloudWorktreeTargets: n,
            getCandidateForEnvironment: i => b4v(i, this._pathService, this._workspaceMetadataService),
            getWorkspaceMetadataRepoUrl: i => {
              const r = this._workspaceMetadataService.getMetadata(i);
              return Tpl(r) ?? r?.worktreeInfo?.spawnedFromRepo;
            },
            workspaceMetadataService: this._workspaceMetadataService,
            getWorktreeSourceRepoPath: i => this._worktreeManagerService.getWorktreeMetadataSnapshot().find(r => r.path === i)?.sourceRepoRootPath,
            getCloudWorktreeSiblings: i => this._getCloudWorktreeSiblingsForMainline(i),
            privateWorkerPools: this._teamPoolListService.getSnapshot().destinations,
            requirePrivateWorkers: this._privateWorkerGatingService.getSnapshot().requirePrivateWorkers
          });
        }
        whenMigrationTargetInputsReady() {
          return this._teamPoolListService.waitForInitialLoad();
        }
        _getCloudWorktreeSiblingsForMainline(t) {
          return this._worktreeManagerService.getWorktreeMetadataSnapshot().filter(e => e.sourceRepoRootPath === t && e.ownership === "cursor-managed" && e.status !== "missing" && e.status !== "moved" && e.status !== "archived" && e.status !== "deleted").sort((e, n) => (n.lastAccessedAt ?? n.createdAt) - (e.lastAccessedAt ?? e.createdAt)).map(e => ({
            path: e.path,
            branchName: e.branchName
          }));
        }
        async _ensureCloudTargetAvailable(t) {
          const {
              backgroundComposerService: e,
              projectService: n
            } = this._instantiationService.invokeFunction(l => ({
              backgroundComposerService: l.get(XS),
              projectService: l.get(Qbe)
            })),
            i = jX(t, _Zt, this._workspaceMetadataService),
            r = pDe(i);
          let s = n.getProjectSiblingSections({
            selectedTarget: r
          }).cloudAvailability;
          if (s.status === "available") {
            this._cloudEnvironmentTemplateService.refreshGitRepoEnvironmentTemplates().catch(() => {});
            return;
          }
          try {
            await this._cloudEnvironmentTemplateService.refreshGitRepoEnvironmentTemplates();
          } catch {}
          const o = () => n.getProjectSiblingSections({
            selectedTarget: r
          }).cloudAvailability;
          if (s = await c4v({
            cloudAvailability: o(),
            cloudEnvironmentTemplateService: this._cloudEnvironmentTemplateService,
            readCloudAvailability: o
          }), s = await goc({
            backgroundComposerService: e,
            cloudAvailability: s,
            onAccessGranted: l => this._cloudEnvironmentTemplateService.markGithubRepoAccessible(l)
          }), s.status === "available") return;
          const a = Ten(s);
          throw a && this._openGithubConnectModal(a, i), new Mc();
        }
        _openGithubConnectModal(t, e) {
          const {
              backgroundComposerService: n,
              experimentService: i,
              githubConnectService: r,
              hostService: s,
              modalService: o,
              projectService: a
            } = this._instantiationService.invokeFunction(h => ({
              backgroundComposerService: h.get(XS),
              experimentService: h.get(Pr),
              githubConnectService: h.get(hEe),
              hostService: h.get($C),
              modalService: h.get(Nw),
              projectService: h.get(Qbe)
            })),
            l = T3s(t),
            c = lBi(t) || e.repoUrls?.[0] || "";
          let u;
          const d = () => {
            u?.dispose(), u = void 0;
          };
          u = voc({
            cloudEnvironmentTemplateService: this._cloudEnvironmentTemplateService,
            hostService: s,
            selectedTargetRepoUrl: c,
            onRefresh: async () => (await goc({
              backgroundComposerService: n,
              cloudAvailability: a.getProjectSiblingSections({
                selectedTarget: pDe(e)
              }).cloudAvailability,
              onAccessGranted: p => this._cloudEnvironmentTemplateService.markGithubRepoAccessible(p)
            })).status !== "available" ? !1 : (o.closeModal("github-connect"), d(), !0),
            onTimeout: () => {
              o.closeModal("github-connect"), d();
            }
          }), o.openModal("github-connect", {
            ...l,
            onClose: d,
            onConnectGithub: async () => {
              if (u?.begin(), i.checkFeatureGate(T2t, {
                disableExposureLog: !0
              })) {
                await r.startGithubConnectFlow(p4v(t, "cloud-agent"));
                return;
              }
              await n.openGithubConnectUrl(moc(n, lBi(t)));
            }
          });
        }
        migrateAgent(t) {
          const e = this._agentRepositoryService.agents.value.find(c => c.id === t.sourceAgentId);
          if (e && y1(e)) return new aa({
            phase: "error",
            message: "Side chats cannot be moved to another location"
          });
          const n = Lqw(e, t.targetEnvironment),
            i = {
              sourceAgentId: t.sourceAgentId,
              sourceKind: n.sourceKind,
              targetKind: n.targetKind,
              targetEnvironment: t.targetEnvironment,
              targetLabel: t.targetLabel,
              message: t.message,
              submitOptions: t.submitOptions,
              planBuild: t.planBuild,
              ignoreWorktreeDetachFailure: t.ignoreWorktreeDetachFailure,
              skipSourceUncommittedChangesPrompt: t.skipSourceUncommittedChangesPrompt,
              entrypoint: t.entrypoint,
              promoteMirrorBcId: t.promoteMirrorBcId,
              cloudProjectAgentId: t.cloudProjectAgentId
            },
            r = this._createTelemetryContextFromHeaderLookup(e, i, t.entrypoint ?? "unknown");
          if (e?.status?.value !== "in_progress") return this._runPipelineWithTelemetry(i, r);
          const s = JSON.stringify({
              env: t.targetEnvironment,
              message: t.message ?? null
            }),
            o = this._activeMigrationBySourceAgentId.get(t.sourceAgentId);
          if (o && o.value.phase === "migrating") {
            const c = this._pendingConfirmationSignatureBySourceAgentId.get(t.sourceAgentId);
            return c !== void 0 && c !== s ? new aa({
              phase: "error",
              message: "Another move for this agent is awaiting confirmation"
            }) : (this._logService.warn(`[GlassAgentMigrationService] Reusing in-flight migration for source agent ${t.sourceAgentId}.`), o);
          }
          const a = new aa({
            phase: "migrating"
          });
          this._activeMigrationBySourceAgentId.set(t.sourceAgentId, a), this._pendingConfirmationSignatureBySourceAgentId.set(t.sourceAgentId, s);
          const l = () => {
            this._pendingConfirmationSignatureBySourceAgentId.delete(t.sourceAgentId), this._activeMigrationBySourceAgentId.get(t.sourceAgentId) === a && this._activeMigrationBySourceAgentId.delete(t.sourceAgentId);
          };
          return (async () => {
            const c = await this._confirmMidTurnMigration(t.targetLabel);
            if (l(), !c) {
              a.set({
                phase: "idle"
              });
              return;
            }
            const u = this._runPipelineWithTelemetry(i, r),
              d = p => {
                a.set(p);
              },
              h = u.onChange(p => {
                d(p), p.phase !== "migrating" && h.dispose();
              });
            d(u.value), u.value.phase !== "migrating" && h.dispose();
          })().catch(c => {
            l(), a.set({
              phase: "error",
              message: c instanceof Error ? c.message : String(c)
            });
          }), a;
        }
        async _confirmMidTurnMigration(t) {
          const e = t?.trim() || D("glass.migration.midTurn.defaultTarget", "the new location");
          return (await this._alertDialogService.prompt({
            title: D("glass.migration.midTurn.title", "Move agent while it\u2019s working?"),
            description: D("glass.migration.midTurn.description", "Moving will stop the current turn and continue in {0}. Queued messages move with the agent.", e),
            suggestedAction: {
              label: D("glass.migration.midTurn.move", "Stop and Move"),
              result: "move"
            },
            regretAction: {
              label: D("glass.migration.midTurn.cancel", "Cancel"),
              result: "cancel"
            },
            onDismissResult: "cancel"
          })) === "move";
        }
        _requestMigrationHandoff({
          sourceAgentId: t,
          createdAgentId: e
        }, n, i) {
          this._commandBridgeService.emit({
            type: "migrationHandoffRequested",
            payload: {
              oldAgentId: t,
              newAgentId: e,
              ...(i ? {
                sourceFinalizedBeforeHandoff: !0
              } : {}),
              ...(n ? {
                hasStagedTabHandoff: !0,
                onStagedTabHandoffReplayArmed: () => {
                  this._stagedTabHandoffTargetBySourceAgentId.get(t) === e && this._stagedTabHandoffTargetBySourceAgentId.delete(t);
                }
              } : {})
            }
          });
        }
        _revealMigratedAgentInSidebar(t) {
          try {
            const e = this._agentRepositoryService.getAgentHeader(t);
            if (e === void 0 || GNn(e)) return;
            const n = u4v(e);
            n !== void 0 && this._glassWorkspacesService.addProject(n);
          } catch (e) {
            this._logService.error("[GlassAgentMigrationService] Failed to reveal the migrated agent in the sidebar.", e);
          }
        }
        _prepareMigrationTabHandoff({
          sourceAgentId: t,
          createdAgentId: e
        }) {
          this._commandBridgeService.emit({
            type: "migrationTabHandoffPrepareRequested",
            payload: {
              oldAgentId: t,
              newAgentId: e,
              onPrepared: () => {
                this._stagedTabHandoffTargetBySourceAgentId.set(t, e);
              }
            }
          });
        }
        _discardMigrationTabHandoff(t) {
          const e = this._stagedTabHandoffTargetBySourceAgentId.get(t);
          e !== void 0 && (UP.discardPendingMigratedTabsReplayForAgent(e), this._commandBridgeService.emit({
            type: "migrationTabHandoffDiscardRequested",
            payload: {
              oldAgentId: t,
              newAgentId: e,
              onDiscarded: () => {
                this._stagedTabHandoffTargetBySourceAgentId.get(t) === e && this._stagedTabHandoffTargetBySourceAgentId.delete(t);
              }
            }
          }));
        }
        _hasStagedMigrationTabHandoff(t, e) {
          return this._stagedTabHandoffTargetBySourceAgentId.get(t) === e;
        }
        _requestMigrationRollbackHandoff({
          failedAgentId: t,
          restoredAgentId: e
        }) {
          this._commandBridgeService.emit({
            type: "migrationRollbackRequested",
            payload: {
              failedAgentId: t,
              restoredAgentId: e
            }
          });
        }
        _notifyCloudProjectAttachFailed(t) {
          const e = this._agentRepositoryService.getAgentHeader(t.agentId)?.name.value.trim(),
            n = this._agentRepositoryService.getAgentHeader(t.cloudProjectAgentId)?.name.value.trim(),
            i = e && n ? D("glass.agentMigrationService.projectAttachFailed.named", `"{0}" couldn't be added to {1}`, e, n) : D("glass.agentMigrationService.projectAttachFailed", "The agent couldn't be added to the Project");
          this._notificationService.prompt(Wa.Error, i, [{
            label: D("glass.agentMigrationService.projectAttachFailed.retry", "Retry"),
            run: () => {
              this._agentRepositoryService.reparentAgentIntoProject(t.agentId, t.cloudProjectAgentId).catch(r => {
                this._logService.error("[GlassAgentMigrationService] Retrying Project adoption failed.", r), this._notifyCloudProjectAttachFailed({
                  ...t,
                  error: r
                });
              });
            }
          }]);
        }
        runMigrationPipeline(t, e) {
          const n = this._createTelemetryContextFromPipelineRequest(t);
          return this._runPipelineWithTelemetry(t, n, e);
        }
        _runPipelineWithTelemetry(t, e, n) {
          const i = t.sourceAgentId,
            r = this._activeMigrationBySourceAgentId.get(i);
          if (r && r.value.phase === "migrating") return this._logService.warn(`[GlassAgentMigrationService] Reusing in-flight migration for source agent ${i}.`), r;
          const s = y4v(t),
            o = new T4v(e, this._analyticsService, this._metricsService, this._logService);
          o.start();
          let a;
          const l = {
              onAsyncMigrationStarted: b => {
                o.recordAsyncMigrationStarted(b);
              },
              onAsyncMigrationCompleted: b => {
                o.recordAsyncMigrationCompleted(b);
              },
              onAsyncMigrationFailed: b => {
                o.recordAsyncMigrationFailed(b);
              },
              onPipelineMigrationFailed: b => {
                a = b;
              },
              onMigrationStageStarted: b => {
                o.recordMigrationStageStarted(b);
              },
              onMigrationStageCompleted: b => {
                o.recordMigrationStageCompleted(b);
              },
              onMigrationStageFailed: b => {
                o.recordMigrationStageFailed(b);
              }
            },
            c = this._pipeline.run(t, {
              onMigrationStarted: () => {
                try {
                  this._logService.debug(`[GlassAgentMigrationService] Pipeline migration started: ${t.sourceKind} \u2192 ${t.targetKind}`);
                } finally {
                  n?.onMigrationStarted?.();
                }
              },
              onHandoffRequested: b => {
                const y = this._hasStagedMigrationTabHandoff(b.sourceAgentId, b.createdAgentId);
                try {
                  this._revealMigratedAgentInSidebar(b.createdAgentId), this._requestMigrationHandoff(b, y, s);
                } finally {
                  n?.onHandoffRequested?.(b);
                }
              },
              onTargetAgentCreatedBeforeSourceFinalize: b => {
                try {
                  this._transferPinnedStateForMigration({
                    sourceAgentId: b.sourceAgentId,
                    createdAgentId: b.createdAgentId
                  }), s && this._prepareMigrationTabHandoff(b), t.message === void 0 && this._transferDraftForMigration({
                    sourceAgentId: b.sourceAgentId,
                    createdAgentId: b.createdAgentId
                  });
                } finally {
                  n?.onTargetAgentCreatedBeforeSourceFinalize?.(b);
                }
              },
              onTargetAgentCreated: b => {
                n?.onTargetAgentCreated?.(b);
              },
              onMigrationCompleted: b => {
                try {
                  this._pendingPinnedAgentIdsBySourceAgentId.delete(i), this._logService.debug(`[GlassAgentMigrationService] Pipeline migration completed: ${b}`), o.finishPipeline({
                    outcome: "success",
                    completionKind: t.targetKind === "cloud" ? "optimistic_handoff" : "complete"
                  });
                } finally {
                  n?.onMigrationCompleted?.(b);
                }
              },
              onMigrationFailed: b => {
                try {
                  this._discardMigrationTabHandoff(i), this._restorePinnedStateForFailedMigration(i);
                  const y = bQT(b, t, a);
                  this._logService.error("[GlassAgentMigrationService] Pipeline migration failed.", b), this._structuredLogService.error("cloud_agents", "Glass agent migration failed", b, y), o.finishPipeline({
                    outcome: "error",
                    error: b
                  }), this._alertDialogService.alert({
                    title: D("glass.agentMigrationService.failed.title", "Failed to migrate agent"),
                    description: fQT(b, t),
                    suggestedAction: _QT(b, t, a?.stage) ? {
                      label: D("glass.agentMigrationService.failed.retry", "Retry"),
                      action: ({
                        dismiss: S
                      }) => {
                        S(), this._runPipelineWithTelemetry(t, e);
                      }
                    } : void 0,
                    normalAction: {
                      label: D("glass.agentMigrationService.failed.copyError", "Copy Error"),
                      action: async () => {
                        await this._clipboardService.writeText(vQT(b));
                      }
                    }
                  });
                } finally {
                  n?.onMigrationFailed?.(b);
                }
              },
              onMigrationCancelled: () => {
                try {
                  this._discardMigrationTabHandoff(i), this._restorePinnedStateForFailedMigration(i), this._logService.debug("[GlassAgentMigrationService] Pipeline migration cancelled by user."), o.finishPipeline({
                    outcome: "cancelled"
                  });
                } finally {
                  n?.onMigrationCancelled?.();
                }
              },
              onPostCompletionCleanupFailed: b => {
                try {
                  this._logService.warn("[GlassAgentMigrationService] Migration succeeded but post-completion cleanup failed.", b), o.recordFinalizeFailed(b);
                } finally {
                  n?.onPostCompletionCleanupFailed?.(b);
                }
              }
            }, l);
          o.recordPipelineStatus(c.value);
          const u = Hqw(c),
            d = b => b === "complete" || b === "error" || b === "idle";
          let h = !1;
          this._activeMigrationBySourceAgentId.set(i, u);
          const p = () => {
              if (h) return;
              h = !0;
              const b = this._inflightCountsBySourceAgentId.get(i) ?? 0;
              this._inflightCountsBySourceAgentId.set(i, b + 1), b === 0 && this._publishInflightSet();
            },
            f = () => {
              if (this._activeMigrationBySourceAgentId.get(i) === u && this._activeMigrationBySourceAgentId.delete(i), !h) return;
              h = !1;
              const b = this._inflightCountsBySourceAgentId.get(i) ?? 0;
              b <= 1 ? (this._inflightCountsBySourceAgentId.delete(i), this._publishInflightSet()) : this._inflightCountsBySourceAgentId.set(i, b - 1);
            },
            g = () => {
              queueMicrotask(() => {
                _?.dispose(), u.dispose();
              });
            },
            _ = c.onChange(b => {
              o.recordPipelineStatus(b), d(b.phase) ? (f(), g()) : p();
            });
          return d(c.value.phase) ? (f(), g()) : p(), u;
        }
        _resolveDirtyCheckRepoPath(t) {
          if (!Kl(t) || t.uri.scheme !== Mt.file) return;
          const e = Ots(t)?.trim();
          if (!(!e || !Aj(e))) return e;
        }
        async _tryHasUncommittedChangesByPath(t) {
          const e = this._resolveDirtyCheckRepoPath(t);
          if (e) try {
            return await this._worktreeManagerService.hasDirtyWorkingTree(e);
          } catch {
            return;
          }
        }
        _isRemoteControlOfSourceWorkspace(t) {
          if (t.targetEnvironment.type !== "new") return !1;
          const e = this._agentRepositoryService.agents.value.find(n => n.id === t.sourceAgentId);
          return Lwf(t.targetEnvironment.environment, e?.environment.value);
        }
        async preflightLocalToCloud(t) {
          const e = this._agentRepositoryService.agents.value.find(u => u.id === t);
          if (!e || e.source !== "local") return {
            includeUncommittedChanges: !1
          };
          let n;
          const i = await this._tryHasUncommittedChangesByPath(e.environment.value);
          if (i !== void 0) n = i;else try {
            var r = [];
            try {
              const d = XWi(r, await this._workspaceCollectionService.createWorkspaceReference(e.environment.value, Oc.Git)).object;
              n = await dg(d, qze).hasDirtyWorkingTree();
            } catch (u) {
              var s = u,
                o = !0;
            } finally {
              dWs(r, s, o);
            }
          } catch {
            return {
              includeUncommittedChanges: !1
            };
          }
          if (!n) return {
            includeUncommittedChanges: !1
          };
          const a = SRi(e.trackedGitRepos.value),
            l = a ? ` on "${a}"` : "",
            c = await this._alertDialogService.prompt({
              title: D("glass.migration.uncommitted.title", "Include uncommitted changes?"),
              description: D("glass.migration.uncommitted.description", "You have uncommitted changes{0}. Would you like to include them in the cloud agent?", l),
              suggestedAction: {
                label: D("glass.migration.uncommitted.include", "Include Changes"),
                result: "include"
              },
              normalAction: {
                label: D("glass.migration.uncommitted.exclude", "Exclude Changes"),
                result: "exclude"
              },
              regretAction: {
                label: D("glass.migration.uncommitted.cancel", "Cancel"),
                result: "cancel"
              },
              onDismissResult: "cancel"
            });
          switch (c) {
            case "include":
              return {
                includeUncommittedChanges: !0
              };
            case "exclude":
              return {
                includeUncommittedChanges: !1
              };
            case "cancel":
              throw new Mc();
            default:
              {
                const u = c;
                throw new Error(`Unexpected choice: ${u}`);
              }
          }
        }
        async _confirmGitTransferFailure(t) {
          const e = t.branchName ? ` for \u201C${t.branchName}\u201D` : "";
          if ((await this._alertDialogService.prompt({
            title: D("glass.migration.gitTransferFailure.title", "Move Conversation Without Local Git State?"),
            description: D("glass.migration.gitTransferFailure.description", `Cursor couldn\u2019t transfer local Git state{0}.

{1}

Local branches, commits, and uncommitted changes will remain on this machine and may not be available to the cloud agent.`, e, t.reason),
            normalAction: {
              label: D("glass.migration.gitTransferFailure.continue", "Continue anyway"),
              result: "continue"
            },
            regretAction: {
              label: D("glass.migration.gitTransferFailure.cancel", "Cancel"),
              result: "cancel"
            },
            onDismissResult: "cancel"
          })) === "cancel") throw new Mc();
        }
        async _preflightWorktreeToLocal(t) {
          if (t.type !== "existing") return;
          let e;
          const n = await this._tryHasUncommittedChangesByPath(t.environment);
          if (n !== void 0) e = n;else try {
            var i = [];
            try {
              const l = XWi(i, await this._workspaceCollectionService.createWorkspaceReference(t.environment, Oc.Git)).object;
              e = await dg(l, qze).hasDirtyWorkingTree();
            } catch (a) {
              var r = a,
                s = !0;
            } finally {
              dWs(i, r, s);
            }
          } catch {
            return;
          }
          if (!e) return;
          const o = await this._alertDialogService.prompt({
            title: D("glass.migration.worktreeToLocal.uncommitted.title", "Local changes detected"),
            description: D("glass.migration.worktreeToLocal.uncommitted.description", "Your local workspace has uncommitted changes. How would you like to handle them before switching branches?"),
            suggestedAction: {
              label: D("glass.migration.worktreeToLocal.stash", "Stash Changes"),
              result: "stash"
            },
            normalAction: {
              label: D("glass.migration.worktreeToLocal.commit", "Commit Changes"),
              result: "commit"
            },
            regretAction: {
              label: D("glass.migration.worktreeToLocal.cancel", "Cancel"),
              result: "cancel"
            },
            onDismissResult: "cancel"
          });
          if (o === "cancel") throw new Mc();
          return o;
        }
        _createTelemetryContextFromHeaderLookup(t, e, n) {
          const i = t ? r4v(t) : "unknown",
            r = s4v(e.targetEnvironment);
          return {
            migrationRunId: xi(),
            entrypoint: n,
            sourceEnv: i,
            destEnv: r,
            sourceKind: e.sourceKind,
            targetKind: e.targetKind,
            direction: C4v({
              sourceKind: e.sourceKind,
              targetKind: e.targetKind
            })
          };
        }
        _createTelemetryContextFromPipelineRequest(t) {
          const e = this._resolveSourceEnvKindForAgent(t.sourceAgentId) ?? mQT(t.sourceKind),
            n = s4v(t.targetEnvironment);
          return {
            migrationRunId: xi(),
            entrypoint: t.entrypoint ?? "pipeline",
            sourceEnv: e,
            destEnv: n,
            sourceKind: t.sourceKind,
            targetKind: t.targetKind,
            direction: C4v({
              sourceKind: t.sourceKind,
              targetKind: t.targetKind
            })
          };
        }
        _resolveSourceEnvKindForAgent(t) {
          const e = this._agentRepositoryService.agents.value.find(n => n.id === t);
          if (e) return r4v(e);
        }
        _transferPinnedStateForMigration({
          sourceAgentId: t,
          createdAgentId: e
        }) {
          try {
            const n = this._cloudAgentRepositoryService.pinnedAgentIds.value,
              i = jXp({
                ids: n,
                oldAgentId: t,
                newAgentId: e
              });
            if (i === n) return;
            this._pendingPinnedAgentIdsBySourceAgentId.set(t, [...n]), this._cloudAgentRepositoryService.commitMigratedPinnedAgentIds(i);
          } catch (n) {
            this._pendingPinnedAgentIdsBySourceAgentId.delete(t), this._logService.error("[GlassAgentMigrationService] Failed to transfer pinned state during migration.", n);
          }
        }
        _restorePinnedStateForFailedMigration(t) {
          const e = this._pendingPinnedAgentIdsBySourceAgentId.get(t);
          if (e !== void 0) {
            this._pendingPinnedAgentIdsBySourceAgentId.delete(t);
            try {
              this._cloudAgentRepositoryService.commitMigratedPinnedAgentIds(e);
            } catch (n) {
              this._logService.error("[GlassAgentMigrationService] Failed to restore pinned state after migration abort.", n);
            }
          }
        }
        _transferDraftForMigration({
          sourceAgentId: t,
          createdAgentId: e
        }) {
          var n = [];
          try {
            if (t === e) return;
            const s = XWi(n, this._agentRepositoryService.getAgent(t)),
              o = XWi(n, this._agentRepositoryService.getAgent(e));
            try {
              if (!o) return;
              const a = Mqw(t),
                l = this._resolveDraftForMigration(a, s);
              if (!l) return;
              const c = o.composerDataHandle,
                u = c.data;
              if ((u.text ?? "").trim().length > 0) return;
              l.text.trim().length > 0 && (c.setData("text", l.text), c.setData("richText", l.richText)), u.hasChangedContext !== !0 && l.hasUserContext && l.context !== void 0 && (c.setData("context", {
                ...l.context
              }), c.setData("hasChangedContext", !0));
            } catch (a) {
              this._logService.error("[GlassAgentMigrationService] Failed to transfer prompt draft during migration.", a);
            }
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            dWs(n, i, r);
          }
        }
        _resolveDraftForMigration(t, e) {
          if (t && (t.text.trim().length > 0 || t.hasUserContext)) return t;
          if (!e) return;
          const n = e.composerDataHandle.data,
            i = n.text ?? "",
            r = n.richText ?? "",
            s = n.hasChangedContext === !0 && !!n.context;
          if (!(i.trim().length === 0 && !s)) return {
            text: i,
            richText: r,
            hasUserContext: s,
            context: s ? n.context : void 0
          };
        }
        _shouldSimulateCloudMigrationError() {
          return Rl.developmentTooling ? this._instantiationService.invokeFunction(t => t.get(lkl).getShouldSimulateCloudMigrationError()) : !1;
        }
      }, hWs = Ae([fH(0, oa), fH(1, BC), fH(2, Vu), fH(3, Lc), fH(4, qh), fH(5, zX), fH(6, i0), fH(7, ll), fH(8, Zr), fH(9, Mh), fH(10, Sb), fH(11, _n), fH(12, r9), fH(13, tg), fH(14, JB), fH(15, Pr), fH(16, uBi), fH(17, Toc), fH(18, $1), fH(19, el), fH(20, LP)], hWs), Cn(Kce, hWs, 1, 1);
    }
  });