async _saveComposerFilesForWorktree(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e),
        r = (n ? this.composerCodeBlockService.getCodeBlockFileUris(n) : []).map(s => Ae.parse(s));
      await this.composerFileService.saveFiles({
        uris: r,
        composerData: t,
        options: {
          ignoreModifiedSince: !0,
          force: !0
        }
      });
    }
    _hasAppliedInBestOfNGroup(e, t = !1) {
      const n = e.data,
        i = r => {
          if (!r || r === e.data.composerId && !t) return !1;
          const s = this.composerDataService.getHandleIfLoaded(r);
          return !!(s ? this.composerDataService.getComposerData(s) : void 0)?.applied;
        };
      if (n.isBestOfNParent || n.subComposerIds && n.subComposerIds.length > 0) {
        if (i(n.composerId)) return !0;
        for (const r of n.subComposerIds ?? []) if (i(r)) return !0;
        return !1;
      }
      if (n.isBestOfNSubcomposer) {
        const r = n.subagentInfo?.parentComposerId;
        if (i(r)) return !0;
        const s = r ? this.composerDataService.getHandleIfLoaded(r) : void 0,
          a = (s ? this.composerDataService.getComposerData(s) : void 0)?.subComposerIds ?? [];
        for (const c of a) if (i(c)) return !0;
        return i(n.composerId);
      }
      return i(n.composerId);
    }
    _getOtherAppliedBestOfNComposerIds(e) {
      const t = this.composerUtilsService.getBestOfNGroupId(e.composerId),
        n = new Set(),
        i = s => {
          if (s) {
            n.add(s.composerId);
            for (const o of s.subComposerIds ?? []) n.add(o);
          }
        };
      if (t === e.composerId) i(e);else {
        const s = this.composerDataService.getHandleIfLoaded(t),
          o = s ? this.composerDataService.getComposerData(s) : void 0;
        if (o) i(o);else if (i(e), e.isBestOfNSubcomposer && e.subagentInfo?.parentComposerId) {
          const a = this.composerDataService.getHandleIfLoaded(e.subagentInfo.parentComposerId),
            c = a ? this.composerDataService.getComposerData(a) : void 0;
          i(c);
        }
      }
      n.delete(e.composerId);
      const r = [];
      for (const s of n) {
        const o = this.composerDataService.getHandleIfLoaded(s);
        (o ? this.composerDataService.getComposerData(o) : void 0)?.applied && r.push(s);
      }
      return r;
    }
    async _undoOtherAppliedBestOfNComposers(e) {
      const t = this._getOtherAppliedBestOfNComposerIds(e);
      for (const n of t) try {
        await this.undoAllAppliedChanges(n);
      } catch (i) {
        const r = this.composerDataService.getHandleIfLoaded(n),
          s = r ? this.composerDataService.getComposerData(r) : void 0,
          o = s?.name?.trim() ? s.name : n,
          a = i instanceof Error ? i.message : String(i);
        throw new Error(`Undo failed for "${o}": ${a}`);
      }
    }
    async _finalizeApplyAndCleanup(e, t) {
      await this._finalizeApplyImmediate(e, {
        skipWorktreeRemoval: t?.skipWorktreeRemoval === !0
      }), t?.skipWorktreeRemoval || this._scheduleBackgroundCleanup(e);
    }
    async _finalizeApplyImmediate(e, t) {
      const {
        handle: n,
        currentBranch: i
      } = e;
      if (t?.skipWorktreeRemoval || this.composerDataService.updateComposerDataSetStore(n, o => {
        o("gitWorktree", void 0);
      }), t?.skipWorktreeRemoval) return;
      const r = !!n.data.gitWorktree,
        s = e.notifyMessage ?? (r ? `Applied changes to ${i} branch. The agent is now running locally. Use Undo Apply to go back to the worktree.` : `Applied changes to ${i} branch.`);
      this._notificationService?.notify?.({
        severity: _i.Success,
        message: s
      });
    }
    _scheduleBackgroundCleanup(e) {
      const {
          composerId: t
        } = e,
        n = nl(async () => {
          try {
            await this._finalizeApplyBackground(e);
          } finally {
            this._pendingBackgroundCleanups.get(t) === n && this._pendingBackgroundCleanups.deleteAndDispose(t);
          }
        }, 50);
      this._pendingBackgroundCleanups.set(t, n);
    }
    async _finalizeApplyBackground(e) {
      const {
        handle: t,
        worktreePath: n
      } = e;
      try {
        const i = this.composerDataService.getComposerData(t);
        i || this.logService.debug("[composer] Composer no longer exists; proceeding to remove worktree by path only"), i && !i.gitWorktree && this.composerCodeBlockService.unregisterAllCachedCodeBlocks(t), await this.worktreeManagerService.removeWorktree(n);
      } catch (i) {
        this.logService.error("[composer] Background cleanup failed for worktree:", n, i);
      }
    }
    async openWorktreePR(e, t) {
      const n = await this.composerDataService.getComposerHandleById(e);
      if (!n) {
        this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Composer not found"
        });
        return;
      }
      try {
        const i = n.data;
        let r = i.gitWorktree;
        if (!r) {
          this._notificationService?.notify?.({
            severity: _i.Warning,
            message: "No worktree to open PR"
          });
          return;
        }
        const s = await this.worktreeManagerService.getWorktree(r.worktreePath);
        if (!s) {
          this._notificationService?.notify?.({
            severity: _i.Error,
            message: "Worktree not found"
          });
          return;
        }
        r.branchName && s.setBranchName(r.branchName);
        let o;
        if (r.branchName) {
          if (o = r.branchName, (await s.getCurrentBranch()) !== o) try {
            await s.checkoutBranch(o);
          } catch {
            await s.createBranch(o);
          }
        } else {
          const l = await this._generateBranchName(i);
          if (!l) {
            this._notificationService?.notify?.({
              severity: _i.Warning,
              message: "Failed to generate branch name for worktree"
            });
            return;
          }
          this.composerDataService.updateComposerDataSetStore(n, u => {
            u("gitWorktree", {
              ...r,
              branchName: l
            });
          }), o = l, s.setBranchName(o), await s.createBranch(o);
        }
        const a = t && t.trim().length > 0 ? t.trim() : `Apply: ${o}`,
          c = await s.createPullRequest(a, void 0, i.prUrl);
        i.prUrl || this.composerDataService.updateComposerDataSetStore(n, l => {
          l("prUrl", c);
        }), await this.openComposerPullRequestUrl(c, "composer_worktree_pr"), this._notificationService?.notify?.({
          severity: _i.Info,
          message: "Opened pull request page"
        }), this.analyticsService.trackEvent("git_worktree.open_pr");
      } catch (i) {
        throw this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Failed to open PR for worktree: " + i.toString()
        }), i;
      }
    }
    async openCurrentBranchPR(e, t) {
      const n = await this.composerDataService.getComposerHandleById(e);
      if (!n) {
        this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Composer not found"
        });
        return;
      }
      try {
        const i = n.data;
        if (i.gitWorktree) {
          await this.openWorktreePR(e, t);
          return;
        }
        const r = i.prUrl?.trim();
        if (r) {
          await this.openComposerPullRequestUrl(r, "composer_current_branch_pr"), this._notificationService?.notify?.({
            severity: _i.Info,
            message: "Opened pull request page"
          });
          return;
        }
        const s = this.workspaceContextService.getWorkspace().folders[0]?.uri,
          o = s?.scheme === "file" ? s.fsPath : s?.path;
        if (!o) {
          this._notificationService?.notify?.({
            severity: _i.Warning,
            message: "No workspace open to create PR from"
          });
          return;
        }
        await this.gitContextService.executeGitCommand(o, ["rev-parse", "--show-toplevel"]).catch(() => {
          throw new Error("Workspace is not a git repository");
        });
        const a = this.composerCodeBlockService.getUrisOfCodeblocksWithDiffsInLastAiBubbles(n);
        await this.composerFileService.saveFiles({
          uris: a,
          composerData: i,
          options: {
            ignoreModifiedSince: !0,
            force: !0
          }
        });
        const c = (await this.gitContextService.getCurrentBranch({
            cwd: o
          })) ?? "HEAD",
          l = c === "main" || c === "master";
        let u = c,
          h = !1,
          p = !1;
        if (l) {
          if ((await this.prettyDialogService.openDialog({
            title: "Create Pull Request",
            message: `You're on ${c}. We'll create a new branch, generate a commit message, stage and commit your changes, push the branch to origin, and open the GitHub compare view to create a PR. Continue?`,
            cancelButton: {
              id: "cancel",
              label: "Cancel"
            },
            primaryButton: {
              id: "proceed",
              label: "Continue"
            }
          })) !== "proceed") return;
          const f = await this._generateBranchName(i, o);
          if (!f) {
            this._notificationService?.notify?.({
              severity: _i.Error,
              message: "Failed to generate a branch name for the PR. Please try again."
            });
            return;
          }
          u = f, h = !0;
        } else {
          let g;
          try {
            g = await this.gitContextService.executeGitCommand(o, ["--no-optional-locks", "status", "--porcelain"]);
          } catch {
            this._notificationService?.notify?.({
              severity: _i.Error,
              message: "Failed to check git status to open PR"
            });
            return;
          }
          if (!(g.trim().length > 0)) p = !0;else {
            const v = await this.prettyDialogService.openDialog({
              title: "Create Pull Request",
              message: `You are on branch ${c}. Choose how to open the PR.`,
              cancelButton: {
                id: "cancel",
                label: "Cancel"
              },
              primaryButton: {
                id: "use-current",
                label: "Open from this branch"
              },
              extraButtons: [{
                id: "new-branch",
                label: "Open from new branch"
              }]
            });
            if (v === "cancel") return;
            if (v === "new-branch") {
              const b = await this._generateBranchName(i, o);
              if (!b) {
                this._notificationService?.notify?.({
                  severity: _i.Error,
                  message: "Failed to generate a branch name for the PR. Please try again."
                });
                return;
              }
              u = b, h = !0;
            } else p = !0;
          }
        }
        if (h) {
          const g = await this._prepareCommitMessage(o, t);
          if (!g || !g.hasDiff || !(await this._ensureBranch(o, u)) || !(await this._stageAndCommit(o, g.message, t)) || !(await this._pushBranch(o, u))) return;
          await this._openGitHubCompareView(o, u);
        } else if (p) {
          const g = await this._prepareCommitMessage(o, t);
          if (g && g.hasDiff && !(await this._stageAndCommit(o, g.message, t)) || !(await this._pushBranch(o, u, !1))) return;
          await this._openGitHubCompareView(o, u);
        }
      } catch (i) {
        throw this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Failed to open PR"
        }), i;
      }
    }
    async submitAgentCreatePullRequest(e) {
      const t = await this.composerDataService.getComposerHandleById(e);
      if (!t) {
        this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Composer not found"
        });
        return;
      }
      const n = t.data,
        i = n.prUrl?.trim();
      if (i) {
        await this.openComposerPullRequestUrl(i, n.gitWorktree ? "composer_worktree_pr" : "composer_current_branch_pr");
        return;
      }
      const r = this.composerCodeBlockService.getUrisOfCodeblocksWithDiffsInLastAiBubbles(t);
      await this.composerFileService.saveFiles({
        uris: r,
        composerData: n,
        options: {
          ignoreModifiedSince: !0,
          force: !0
        }
      });
      const s = r.map(f => this.workspaceContextService.getWorkspaceFolder(f)?.uri).find(f => f !== void 0) ?? this.workspaceContextService.getWorkspace().folders[0]?.uri,
        o = n.gitWorktree?.worktreePath ?? (s?.scheme === ft.file ? s.fsPath : s?.path),
        [a, c, l] = await Promise.all([this.gitContextService.getCurrentBranch({
          cwd: o
        }).catch(() => {}), this.gitContextService.getGitUpstreamURL(o).catch(() => {}), this.gitContextService.getDefaultBranch({
          withoutOrigin: !0,
          cwd: o
        }).catch(() => {})]),
        u = a?.trim(),
        h = u && u !== "HEAD" ? u : void 0,
        p = c && a0(c) || void 0,
        g = await cHS({
          repoUrl: p,
          resolveViaBackend: aHS(this.cursorAuthenticationService)
        });
      this.handleOpenComposer(e), await dHS({
        repoUrl: g.repoUrl ?? p,
        branchName: h,
        baseBranch: l?.trim() || void 0,
        forge: g.forge,
        enablePrCreationForgeGuidance: this.experimentService.checkFeatureGate("enable_forge_source_pr_creation_setting", {
          disableExposureLog: !1
        }),
        switchedFromRepoUrl: g.switched ? p : void 0,
        submitMessage: (f, v) => this.composerChatService.submitChatMaybeAbortCurrent(e, f, {
          ...v,
          contextOverride: zS(),
          skipClearInput: !0,
          _internalPreserveDraft: !0
        })
      });
    }
    async openComposerPullRequestUrl(e, t) {
      await Baa({
        prUrl: e,
        aiService: this.aiService,
        adminSettingsService: this.adminSettingsService,
        experimentService: this.experimentService,
        cloudEnvironmentTemplateService: this.cloudEnvironmentTemplateService,
        analyticsService: this.analyticsService,
        analyticsSource: t,
        openPullRequestUrl: async n => {
          await this.openerService.open(Ae.parse(n), {
            githubLinkTelemetrySource: t
          });
        },
        onPreferredOpenError: n => {
          this.logService.error("[ComposerService.openComposerPullRequestUrl] Failed to open preferred PR URL:", n);
        }
      });
    }
    _setupBlockingPendingActionsSync(e) {
      const t = new We();
      if (!this.composerDataService.getHandleIfLoaded(e)) return Ee.None;
      let n;
      const i = a => {
          const c = this.composerDataService.allComposersData.allComposers.find(l => l.composerId === e);
          !c || c.hasBlockingPendingActions === a || this.composerDataService.setAllComposersData("allComposers", l => l.composerId === e, {
            hasBlockingPendingActions: a
          });
        },
        r = a => this.composerDataService.getIsBlockingUserDecision(a) || this.composerUtilsService.getHasPendingQuestionnaireAwaitingInput(a) || BO_(this.composerDataService, a.data.subagentComposerIds),
        s = a => {
          const c = this.composerDataService.getHandleIfLoaded(e);
          if (!c) {
            n !== void 0 && i(n);
            return;
          }
          const l = a ?? r(c);
          if (n = l, c.data.hasBlockingPendingActions === l) {
            i(l);
            return;
          }
          this.composerDataService.updateComposerDataSetStore(c, u => {
            u("hasBlockingPendingActions", l);
          });
        };
      let o;
      return t.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const a = this.composerDataService.getHandleIfLoaded(e);
          return a ? (o = r(a), o) : (o = void 0, !1);
        }],
        onChange: () => {
          s(o);
        },
        runNowToo: !0
      })), t.add({
        dispose: () => s()
      }), t;
    }
    _setupPendingPlanSync(e) {
      const t = new We();
      if (!this.composerDataService.getHandleIfLoaded(e)) return Ee.None;
      const n = () => this.instantiationService.invokeFunction(o => o.get(gz)),
        i = o => {
          const a = this.composerDataService.allComposersData.allComposers.find(c => c.composerId === e);
          !a || a.hasPendingPlan === o || this.composerDataService.setAllComposersData("allComposers", c => c.composerId === e, {
            hasPendingPlan: o
          });
        },
        r = (o = !1) => {
          const a = this.composerDataService.getHandleIfLoaded(e);
          if (!a || a.data.status === "generating" && !o) return;
          let c = !1;
          try {
            c = n().hasPendingPlan(a);
          } catch {
            c = !1;
          }
          if (a.data.hasPendingPlan === c) {
            i(c);
            return;
          }
          this.composerDataService.updateComposerDataSetStore(a, l => {
            l("hasPendingPlan", c);
          });
        };
      r(!0);
      const s = t.add(new sc(() => r(!0), 0));
      return t.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.composerDataService.getHandleIfLoaded(e)?.data.status ?? ""],
        onChange: () => {
          r();
        }
      })), t.add(n().onDidPlanUpdate(() => {
        s.schedule();
      })), t;
    }
    _setupComposerSubtitleSync(e, t = !1) {
      const n = new We(),
        i = new bg(100);
      if (!this.composerDataService.getHandleIfLoaded(e)) return Ee.None;
      const r = () => this.composerDataService.getHandleIfLoaded(e),
        s = pHS(),
        o = async () => {
          const l = r();
          if (!l) return;
          const u = s.next(),
            h = await mHS(this.composerDataService, l);
          s.isLatest(u) && this.composerDataService.updateComposerDataSetStore(l, p => {
            p("subtitle", g => h === Kzn && g && g.trim().length > 0 && g !== Kzn ? g : h);
          });
        },
        a = () => {
          i.trigger(async () => {
            try {
              await o();
            } catch {}
          });
        };
      n.add(i), n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => r()?.data.fullConversationHeadersOnly.length ?? 0],
        onChange: ({
          deps: l,
          prevDeps: u
        }) => {
          const h = l?.[0] ?? 0,
            p = u?.[0] ?? 0;
          h !== p && a();
        }
      })), n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const l = r();
          if (!l) return "";
          const u = l.data.fullConversationHeadersOnly,
            h = u.length;
          if (h === 0) return "";
          const p = yr(() => u[h - 1].bubbleId),
            g = l.data.conversationMap[p];
          if (!g) return p;
          let f = p;
          const v = g.text;
          v !== void 0 && (f += `:text:${v.length}`);
          const b = g.toolFormerData;
          if (b) {
            const y = xl(b).tool;
            if (y === ct.EDIT_FILE || y === ct.EDIT_FILE_V2 || y === ct.READ_FILE || y === ct.READ_FILE_V2) {
              f += `:tool:${y}`;
              const w = b.status;
              w && (f += `:${w}`);
            }
          }
          return `${h}|${f}`;
        }],
        onChange: ({
          deps: l,
          prevDeps: u
        }) => {
          const h = l?.[0] ?? "",
            p = u?.[0] ?? "";
          h !== p && a();
        }
      })), n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const l = r();
          if (!l) return 0;
          if (l.data.isNAL) return Object.values(l.data.conversationState.fileStatesV2).length;
          const u = l.data.codeBlockData;
          return Object.values(u).length;
        }],
        onChange: ({
          deps: l,
          prevDeps: u
        }) => {
          const h = l?.[0] ?? 0,
            p = u?.[0] ?? 0;
          h !== p && a();
        }
      })), n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => r()?.data.context?.fileSelections?.length ?? 0],
        onChange: ({
          deps: l,
          prevDeps: u
        }) => {
          const h = l?.[0] ?? 0,
            p = u?.[0] ?? 0;
          h !== p && a();
        }
      })), n.add(this.composerEventService.onDidAiEditFile(l => {
        l.composerId !== this.composerDataService.selectedComposerId || jq(l.path) || a();
      }));
      let c = this._inlineDiffsForComposerLength(this.inlineDiffService.inlineDiffs.nonReactive(), e);
      return n.add(this.inlineDiffService.inlineDiffs.event(l => {
        const u = this._inlineDiffsForComposerLength(l, e);
        u !== c && (c = u, a());
      })), t && a(), n;
    }
    get applicationComposerSettings() {
      return this.reactiveStorageService.applicationUserPersistentStorage.composerState;
    }
    updateComposer(e, t) {
      this.composerDataService.updateComposerData(e, t);
    }
    getComposer(e) {
      const t = this.composerDataService.getComposerData(e);
      if (!t) {
        this._composerLogService.error("[composer] getComposer called for non-existent composer", e.composerId);
        return;
      }
      return t;
    }
    cleanUpComposer(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e),
        i = n ? this.getComposer(n) : void 0;
      if (!i) {
        this._composerLogService.error("[composer] no composer found for id", e);
        return;
      }
      this.cancelAll(e), n && this.composerCodeBlockService.unregisterAllCachedCodeBlocks(n), t?.skipCapabilitiesDisposal || UKi({
        capabilities: i.capabilities
      }), this.composerIdToAiOpenedFiles.delete(e);
    }
    async resetComposer(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e),
        i = n?.data;
      if (!i) return;
      const r = !this.composerContextService.isComposerContextUntouched(n),
        s = i.text,
        o = i.richText,
        a = t?.text ? t.text : r ? s : "",
        c = t?.richText ? t.richText : r ? o : "",
        l = a === "" && _HS(c) ? "" : c,
        u = t?.unifiedMode ?? i.unifiedMode;
      this.cleanUpComposer(e);
      let h = [],
        p = zS();
      if (r) {
        for (const b of ztt) !i.context[b] || !i.context.mentions[b] || (Uq(b) ? p[b] = i.context[b].filter(y => {
          const w = qtt(b, y);
          return i.context.mentions[b] && i.context.mentions[b][w]?.length > 0;
        }) : i.context.mentions[b]?.length > 0 && (p[b] = i.context[b]));
        p.mentions = lXd();
        for (const b of ztt) if (Uq(b)) for (const y of p[b]) {
          const w = qtt(b, y);
          p.mentions[b] || (p.mentions[b] = {}), p.mentions[b][w] = i.context.mentions[b]?.[w] || [];
        } else p.mentions[b] = i.context.mentions[b];
      }
      h = kTe(this.instantiationService, n.composerId);
      const g = i.modelConfig ?? this.modelConfigService.getModelConfig("composer"),
        f = i.browserConnection !== void 0 && t?.browserConnection === void 0,
        v = {
          ...Q5({
            ...g
          }),
          composerId: i.composerId ?? zn(),
          createdAt: i.createdAt ?? Date.now(),
          hasChangedContext: !1,
          context: p,
          capabilities: h,
          unifiedMode: u,
          isNAL: !0,
          ...(f ? {
            browserConnection: i.browserConnection
          } : {}),
          ...Hgo(t ?? {}),
          text: a,
          richText: l
        };
      this.composerViewsService.isPrevBubbleFocused(v.composerId) && this.composerViewsService.focus(v.composerId), this.composerContextService.ignoreChangesToContext(n), this.updateComposer(n, v), this.composerContextService.removeIgnoreChangesToContext(n), this.composerEventService.fireShouldForceText({
        composerId: v.composerId
      });
    }
    acceptDiff(e, t, n) {
      const i = this.diffChangeSourceRegistry.getDescriptorsForUri(t).find(s => s.metadata?.composerId === e);
      if (!i) {
        this._composerLogService.error("[composer] no diff id for uri", t);
        return;
      }
      const r = n ?? "composer";
      this.diffChangeSourceRegistry.accept(i.id, {
        sourceContext: r
      });
    }
    rejectDiff(e, t, n) {
      const i = this.diffChangeSourceRegistry.getDescriptorsForUri(t).find(s => s.metadata?.composerId === e);
      if (!i) {
        this._composerLogService.error("[composer] no diff id for uri", t);
        return;
      }
      const r = {
        ...n,
        sourceContext: "composer"
      };
      this.diffChangeSourceRegistry.reject(i.id, r);
    }
    accept(e, t) {
      this.acceptDiff(e, t);
    }
    reject(e, t) {
      this.rejectDiff(e, t);
    }
    acceptAllDiffs(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e);
      if (!n) return;
      const i = this.composerDataService.getLoadedSubComposerHandles(n),
        r = [n, ...i],
        s = new Set(),
        o = {
          sourceContext: t
        };
      for (const a of r) {
        const c = this.composerCodeBlockService.getAllPendingDiffDescriptors(a);
        for (const l of c) s.has(l.id) || (s.add(l.id), this.diffChangeSourceRegistry.accept(l.id, o));
      }
    }
    rejectAllDiffs(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e);
      if (!n || !this.composerDataService.getComposerData(n)) return;
      const r = this.composerDataService.getLoadedSubComposerHandles(n),
        s = [n, ...r],
        o = new Set(),
        a = {
          rejectSilently: t?.rejectSilently,
          sourceContext: "composer"
        };
      for (const c of s) {
        const l = this.composerCodeBlockService.getAllPendingDiffDescriptors(c);
        for (const u of l) o.has(u.id) || (o.add(u.id), this.diffChangeSourceRegistry.reject(u.id, a));
      }
    }
    async acceptAll(e) {
      const t = this.composerDataService.getHandleIfLoaded(e),
        n = t?.data;
      if (this.analyticsService.trackEvent("composer.accept_all", {
        composerRequestID: n?.latestChatGenerationUUID,
        model: n?.modelConfig?.modelName ?? void 0,
        isWorktree: !!n?.gitWorktree
      }), n && t) {
        const i = this.composerDataService.getLastHumanBubbleId(t);
        i && (await this.composerUtilsService.runCapabilitiesForProcess(t, "accept-all-edits", {
          composerId: e,
          humanBubbleId: i,
          parentSpanCtx: oee
        }));
      }
      this.acceptAllDiffs(e, "composer");
    }
    rejectAll(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e),
        i = n ? this.composerDataService.getComposerData(n) : void 0;
      this.analyticsService.trackEvent("composer.reject_all", {
        composerRequestID: i?.latestChatGenerationUUID,
        model: i?.modelConfig?.modelName ?? void 0,
        isWorktree: !!i?.gitWorktree
      }), this.rejectAllDiffs(e, t);
    }
    shouldShowAcceptRejectAll(e) {
      const t = this.composerDataService.getHandleIfLoaded(e);
      return t ? this.composerCodeBlockService.getAllPendingDiffDescriptors(t).length > 0 : !1;
    }
    shouldShowAcceptReject(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e);
      if (!n || !this.composerDataService.getComposerData(n)) return !1;
      const r = t.toString(),
        s = this.composerCodeBlockService.getRelevantComposerIds(n),
        o = c => {
          const l = c === e ? n : this.composerDataService.getHandleIfLoaded(c),
            u = l ? this.composerDataService.getComposerData(l) : void 0;
          return u ? Object.values(u.codeBlockData[r] ?? {}).some(p => p.status === "applying" || p.status === "generating") : !1;
        };
      for (const c of s) if (o(c)) return !1;
      return this.diffChangeSourceRegistry.getDescriptorsForUri(t).some(c => c.metadata?.composerId !== void 0 && s.has(c.metadata.composerId));
    }
    cancelApply(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e);
      if (!n) return !1;
      const i = this.composerDataService.getComposerData(n);
      if (!i) return !1;
      const r = Object.values(i.codeBlockData[t.toString()] ?? {}).find(s => s.status === "applying");
      return r ? (r.applyGenerationUUID && this.composerUtilsService.abortGenerationUUID(r.applyGenerationUUID), n && this.composerCodeBlockService.updateComposerCodeBlock(n, t, r.codeblockId, {
        status: "cancelled",
        applyGenerationUUID: void 0
      }), this.composerFileService.saveFile({
        uri: t,
        composerData: i,
        options: {
          ignoreModifiedSince: !0
        }
      }), !0) : (this._composerLogService.error("[composer] cancelApply called for uri that is not applying", t), !1);
    }
    cancelChat(e) {
      const t = this.composerDataService.getHandleIfLoaded(e);
      if (!t) {
        Im(e) && this.stopSubagent(e).catch(Vr);
        return;
      }
      const n = this.composerDataService.getComposerData(t),
        i = n !== void 0 && (n.status === "generating" || n.conversationActionManager !== void 0);
      if (!n || !i) {
        this.composerEventService.fireDidComposerStopGenerating({
          composerId: e,
          hadActiveGeneration: !1
        });
        return;
      }
      if (n.subagentInfo) try {
        this.instantiationService.invokeFunction(s => s.get(Zit)).cancelSubagentTree(e);
      } catch {}
      this.cancelAllCapabilities(n.composerId), n.chatGenerationUUID && this.composerUtilsService.abortGenerationUUID(n.chatGenerationUUID), n.conversationActionManager?.abort("user_stopped_generation"), this.composerChatService.handleAbortChat(t, {
        abortReason: "user"
      }), this.updateComposer(t, {
        chatGenerationUUID: void 0,
        status: "aborted",
        abortReason: "user",
        lastUpdatedAt: Date.now()
      }), this.composerDataService.setLoadingToolFormerToolsToCancelled(t), this.composerDataService.setPendingToolFormerToolsToCancelled(t), this.composerCodeBlockService.setGeneratingCodeBlocksToAborted(t), this.composerEventService.fireDidComposerStopGenerating({
        composerId: e,
        hadActiveGeneration: !0
      });
    }
    async cancelCurrentStep(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e);
      if (!n) {
        Im(e) && this.stopSubagent(e).catch(Vr);
        return;
      }
      const i = this.composerDataService.getComposerData(n);
      if (!i) return;
      const r = this.composerDataService.getIsBlockingUserDecision(n),
        s = this.composerDataService.getBlockingUserDecisionToolType(n);
      if (i.status === "generating" || r && s === ct.RUN_TERMINAL_COMMAND_V2) {
        t?.focusBottomInput && (await this.composerChatService.abortChatAndWaitForFinish(n)), this.cancelChat(e);
        const l = this.composerDataService.getPendingUserDecisionGroup(n);
        if (l.length > 0) for (const u of l) u.reject();
        await ypa(this.composerDataService, n, u => {
          const h = this.composerDataService.getPendingUserDecisionGroup(u);
          for (const p of h) p.reject();
        }), t?.focusBottomInput && (this.composerDataService.updateComposerDataSetStore(n, u => u("editingBubbleId", void 0)), this.composerViewsService.focus(e, !0));
        return;
      }
      if (this.composerCodeBlockService.getCodeBlocksOfStatuses(n, "applying").filter(l => !l.isNotApplied).length > 0) {
        await this.cancelAllApplies(e), t?.focusBottomInput && (this.composerDataService.updateComposerDataSetStore(n, l => l("editingBubbleId", void 0)), this.composerViewsService.focus(e, !0));
        return;
      }
      const a = this.composerDataService.getPendingUserDecisionGroup(n),
        c = [];
      if (await ypa(this.composerDataService, n, l => {
        c.push(...this.composerDataService.getPendingUserDecisionGroup(l));
      }), a.length > 0 || c.length > 0) {
        for (const l of a) l.reject();
        for (const l of c) l.reject();
        t?.focusBottomInput && (this.composerDataService.updateComposerDataSetStore(n, l => l("editingBubbleId", void 0)), this.composerViewsService.focus(e, !0));
        return;
      }
      if (this.composerDataService.isRunningCapabilities(n)) {
        this.cancelAllCapabilities(e), t?.focusBottomInput && (this.composerDataService.updateComposerDataSetStore(n, l => l("editingBubbleId", void 0)), this.composerViewsService.focus(e, !0));
        return;
      }
    }
    cancelAllApplies(e) {
      const t = this.composerDataService.getHandleIfLoaded(e);
      if (!t || !this.composerDataService.getComposerData(t)) return;
      const i = this.composerCodeBlockService.getCodeBlocksOfStatuses(t, "apply_pending");
      for (const o of i) this.composerCodeBlockService.setCodeBlockStatus(t, o.uri, o.codeblockId, "cancelled");
      const r = this.composerCodeBlockService.getCodeBlocksOfStatuses(t, "applying"),
        s = new Set(r.map(({
          uri: o
        }) => o.toString()));
      for (const o of s) this.cancelApply(e, Ae.parse(o));
    }
    cancelAllCapabilities(e) {
      const t = this.composerDataService.getHandleIfLoaded(e),
        n = t ? this.composerDataService.getComposerData(t) : void 0;
      n && n.capabilities.forEach(i => {
        typeof i.cancel == "function" && i.cancel();
      });
    }
    cancelAll(e) {
      const t = this.composerDataService.getHandleIfLoaded(e),
        n = t ? this.composerDataService.getComposerData(t) : void 0;
      n && (this.cancelChat(n.composerId), this.cancelAllApplies(n.composerId), this.cancelAllCapabilities(n.composerId));
    }
    async stopSubagent(e) {
      await this.instantiationService.invokeFunction(n => n.get(Zit)).stopSubagentTree(e);
    }
    async fixLinterErrorWithAI(e) {
      let t = this.composerDataService.resolveComposerIdToSelected(this.composerDataService.selectedComposerId) || this.composerDataService.selectedComposerId;
      const n = e.editor ?? this._codeEditorService.getActiveCodeEditor();
      if (!n?.hasModel()) return;
      const i = n.getModel();
      if (!i) return;
      const r = n.getPosition();
      (!r || !e.range.containsPosition(r)) && n.setPosition(e.range.getStartPosition());
      const s = Math.max(1, e.range.startLineNumber - 1),
        o = Math.min(i.getLineCount(), e.range.endLineNumber + 2),
        a = new _t(s, 1, o, i.getLineMaxColumn(o)),
        c = `For the code present, we get this error:
\`\`\`
${e.errorMessage}
\`\`\`
Fix it, verify, and then give a concise explanation.`,
        l = this.composerDataService.getHandleIfLoaded(t);
      if (l && this.composerDataService.getLastHumanBubble(l)?.text === c && this.getComposer(l)?.status === "generating") return;
      if (e.addToCurrent) this.composerDataService.getComposerDataIfLoaded(t)?.isBestOfNSubcomposer || this.handleOpenComposer(t);else {
        const h = await this.createComposer();
        if (h) t = h.composerId;else {
          this._composerLogService.error("[composer] error creating composer", h);
          return;
        }
      }
      if (!l) throw new Error("[composer] Composer is not loaded.");
      this.updateComposer(l, {
        text: c,
        richText: ""
      });
      const u = await this.getEditorCode(a, n);
      u && this.addCodeSelectionWithInlineMention(t, u, "editor"), this.composerEventService.fireShouldForceText({
        composerId: t
      }), e.autoSubmit && (await this.composerChatService.submitChatMaybeAbortCurrent(t, c));
    }