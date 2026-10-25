async _saveComposerFilesForWorktree(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t),
        r = (n ? this.composerCodeBlockService.getCodeBlockFileUris(n) : []).map(s => st.parse(s));
      await this.composerFileService.saveFiles({
        uris: r,
        composerData: e,
        options: {
          ignoreModifiedSince: !0,
          force: !0
        }
      });
    }
    _hasAppliedInBestOfNGroup(t, e = !1) {
      const n = t.data,
        i = r => {
          if (!r || r === t.data.composerId && !e) return !1;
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
        for (const l of a) if (i(l)) return !0;
        return i(n.composerId);
      }
      return i(n.composerId);
    }
    _getOtherAppliedBestOfNComposerIds(t) {
      const e = this.composerUtilsService.getBestOfNGroupId(t.composerId),
        n = new Set(),
        i = s => {
          if (s) {
            n.add(s.composerId);
            for (const o of s.subComposerIds ?? []) n.add(o);
          }
        };
      if (e === t.composerId) i(t);else {
        const s = this.composerDataService.getHandleIfLoaded(e),
          o = s ? this.composerDataService.getComposerData(s) : void 0;
        if (o) i(o);else if (i(t), t.isBestOfNSubcomposer && t.subagentInfo?.parentComposerId) {
          const a = this.composerDataService.getHandleIfLoaded(t.subagentInfo.parentComposerId),
            l = a ? this.composerDataService.getComposerData(a) : void 0;
          i(l);
        }
      }
      n.delete(t.composerId);
      const r = [];
      for (const s of n) {
        const o = this.composerDataService.getHandleIfLoaded(s);
        (o ? this.composerDataService.getComposerData(o) : void 0)?.applied && r.push(s);
      }
      return r;
    }
    async _undoOtherAppliedBestOfNComposers(t) {
      const e = this._getOtherAppliedBestOfNComposerIds(t);
      for (const n of e) try {
        await this.undoAllAppliedChanges(n);
      } catch (i) {
        const r = this.composerDataService.getHandleIfLoaded(n),
          s = r ? this.composerDataService.getComposerData(r) : void 0,
          o = s?.name?.trim() ? s.name : n,
          a = i instanceof Error ? i.message : String(i);
        throw new Error(`Undo failed for "${o}": ${a}`);
      }
    }
    async _finalizeApplyAndCleanup(t, e) {
      await this._finalizeApplyImmediate(t, {
        skipWorktreeRemoval: e?.skipWorktreeRemoval === !0
      }), e?.skipWorktreeRemoval || this._scheduleBackgroundCleanup(t);
    }
    async _finalizeApplyImmediate(t, e) {
      const {
        handle: n,
        currentBranch: i
      } = t;
      if (e?.skipWorktreeRemoval || this.composerDataService.updateComposerDataSetStore(n, o => {
        o("gitWorktree", void 0);
      }), e?.skipWorktreeRemoval) return;
      const r = !!n.data.gitWorktree,
        s = t.notifyMessage ?? (r ? `Applied changes to ${i} branch. The agent is now running locally. Use Undo Apply to go back to the worktree.` : `Applied changes to ${i} branch.`);
      this._notificationService?.notify?.({
        severity: ii.Success,
        message: s
      });
    }
    _scheduleBackgroundCleanup(t) {
      const {
          composerId: e
        } = t,
        n = $l(async () => {
          try {
            await this._finalizeApplyBackground(t);
          } finally {
            this._pendingBackgroundCleanups.get(e) === n && this._pendingBackgroundCleanups.deleteAndDispose(e);
          }
        }, 50);
      this._pendingBackgroundCleanups.set(e, n);
    }
    async _finalizeApplyBackground(t) {
      const {
        handle: e,
        worktreePath: n
      } = t;
      try {
        const i = this.composerDataService.getComposerData(e);
        i || this.logService.debug("[composer] Composer no longer exists; proceeding to remove worktree by path only"), i && !i.gitWorktree && this.composerCodeBlockService.unregisterAllCachedCodeBlocks(e), await this.worktreeManagerService.removeWorktree(n);
      } catch (i) {
        this.logService.error("[composer] Background cleanup failed for worktree:", n, i);
      }
    }
    async openWorktreePR(t, e) {
      const n = await this.composerDataService.getComposerHandleById(t);
      if (!n) {
        this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Composer not found"
        });
        return;
      }
      try {
        const i = n.data;
        let r = i.gitWorktree;
        if (!r) {
          this._notificationService?.notify?.({
            severity: ii.Warning,
            message: "No worktree to open PR"
          });
          return;
        }
        const s = await this.worktreeManagerService.getWorktree(r.worktreePath);
        if (!s) {
          this._notificationService?.notify?.({
            severity: ii.Error,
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
          const c = await this._generateBranchName(i);
          if (!c) {
            this._notificationService?.notify?.({
              severity: ii.Warning,
              message: "Failed to generate branch name for worktree"
            });
            return;
          }
          this.composerDataService.updateComposerDataSetStore(n, u => {
            u("gitWorktree", {
              ...r,
              branchName: c
            });
          }), o = c, s.setBranchName(o), await s.createBranch(o);
        }
        const a = e && e.trim().length > 0 ? e.trim() : `Apply: ${o}`,
          l = await s.createPullRequest(a, void 0, i.prUrl);
        i.prUrl || this.composerDataService.updateComposerDataSetStore(n, c => {
          c("prUrl", l);
        }), await this.openComposerPullRequestUrl(l, "composer_worktree_pr"), this._notificationService?.notify?.({
          severity: ii.Info,
          message: "Opened pull request page"
        }), this.analyticsService.trackEvent("git_worktree.open_pr");
      } catch (i) {
        throw this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Failed to open PR for worktree: " + i.toString()
        }), i;
      }
    }
    async openCurrentBranchPR(t, e) {
      const n = await this.composerDataService.getComposerHandleById(t);
      if (!n) {
        this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Composer not found"
        });
        return;
      }
      try {
        const i = n.data;
        if (i.gitWorktree) {
          await this.openWorktreePR(t, e);
          return;
        }
        const r = i.prUrl?.trim();
        if (r) {
          await this.openComposerPullRequestUrl(r, "composer_current_branch_pr"), this._notificationService?.notify?.({
            severity: ii.Info,
            message: "Opened pull request page"
          });
          return;
        }
        const s = this.workspaceContextService.getWorkspace().folders[0]?.uri,
          o = s?.scheme === "file" ? s.fsPath : s?.path;
        if (!o) {
          this._notificationService?.notify?.({
            severity: ii.Warning,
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
        const l = (await this.gitContextService.getCurrentBranch({
            cwd: o
          })) ?? "HEAD",
          c = l === "main" || l === "master";
        let u = l,
          d = !1,
          h = !1;
        if (c) {
          if ((await this.prettyDialogService.openDialog({
            title: "Create Pull Request",
            message: `You're on ${l}. We'll create a new branch, generate a commit message, stage and commit your changes, push the branch to origin, and open the GitHub compare view to create a PR. Continue?`,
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
              severity: ii.Error,
              message: "Failed to generate a branch name for the PR. Please try again."
            });
            return;
          }
          u = f, d = !0;
        } else {
          let p;
          try {
            p = await this.gitContextService.executeGitCommand(o, ["--no-optional-locks", "status", "--porcelain"]);
          } catch {
            this._notificationService?.notify?.({
              severity: ii.Error,
              message: "Failed to check git status to open PR"
            });
            return;
          }
          if (!(p.trim().length > 0)) h = !0;else {
            const g = await this.prettyDialogService.openDialog({
              title: "Create Pull Request",
              message: `You are on branch ${l}. Choose how to open the PR.`,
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
            if (g === "cancel") return;
            if (g === "new-branch") {
              const _ = await this._generateBranchName(i, o);
              if (!_) {
                this._notificationService?.notify?.({
                  severity: ii.Error,
                  message: "Failed to generate a branch name for the PR. Please try again."
                });
                return;
              }
              u = _, d = !0;
            } else h = !0;
          }
        }
        if (d) {
          const p = await this._prepareCommitMessage(o, e);
          if (!p || !p.hasDiff || !(await this._ensureBranch(o, u)) || !(await this._stageAndCommit(o, p.message, e)) || !(await this._pushBranch(o, u))) return;
          await this._openGitHubCompareView(o, u);
        } else if (h) {
          const p = await this._prepareCommitMessage(o, e);
          if (p && p.hasDiff && !(await this._stageAndCommit(o, p.message, e)) || !(await this._pushBranch(o, u, !1))) return;
          await this._openGitHubCompareView(o, u);
        }
      } catch (i) {
        throw this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Failed to open PR"
        }), i;
      }
    }
    async submitAgentCreatePullRequest(t) {
      const e = await this.composerDataService.getComposerHandleById(t);
      if (!e) {
        this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Composer not found"
        });
        return;
      }
      const n = e.data,
        i = n.prUrl?.trim();
      if (i) {
        await this.openComposerPullRequestUrl(i, n.gitWorktree ? "composer_worktree_pr" : "composer_current_branch_pr");
        return;
      }
      const r = this.composerCodeBlockService.getUrisOfCodeblocksWithDiffsInLastAiBubbles(e);
      await this.composerFileService.saveFiles({
        uris: r,
        composerData: n,
        options: {
          ignoreModifiedSince: !0,
          force: !0
        }
      });
      const s = r.map(f => this.workspaceContextService.getWorkspaceFolder(f)?.uri).find(f => f !== void 0) ?? this.workspaceContextService.getWorkspace().folders[0]?.uri,
        o = n.gitWorktree?.worktreePath ?? (s?.scheme === Mt.file ? s.fsPath : s?.path),
        [a, l, c] = await Promise.all([this.gitContextService.getCurrentBranch({
          cwd: o
        }).catch(() => {}), this.gitContextService.getGitUpstreamURL(o).catch(() => {}), this.gitContextService.getDefaultBranch({
          withoutOrigin: !0,
          cwd: o
        }).catch(() => {})]),
        u = a?.trim(),
        d = u && u !== "HEAD" ? u : void 0,
        h = l && cg(l) || void 0,
        p = await FRb({
          repoUrl: h,
          resolveViaBackend: ORb(this.cursorAuthenticationService)
        });
      this.handleOpenComposer(t), await BRb({
        repoUrl: p.repoUrl ?? h,
        branchName: d,
        baseBranch: c?.trim() || void 0,
        forge: p.forge,
        enablePrCreationForgeGuidance: this.experimentService.checkFeatureGate("enable_forge_source_pr_creation_setting", {
          disableExposureLog: !1
        }),
        switchedFromRepoUrl: p.switched ? h : void 0,
        submitMessage: (f, g) => this.composerChatService.submitChatMaybeAbortCurrent(t, f, {
          ...g,
          contextOverride: Ly(),
          skipClearInput: !0,
          _internalPreserveDraft: !0
        })
      });
    }
    async openComposerPullRequestUrl(t, e) {
      await f6i({
        prUrl: t,
        aiService: this.aiService,
        adminSettingsService: this.adminSettingsService,
        experimentService: this.experimentService,
        cloudEnvironmentTemplateService: this.cloudEnvironmentTemplateService,
        analyticsService: this.analyticsService,
        analyticsSource: e,
        openPullRequestUrl: async n => {
          await this.openerService.open(st.parse(n), {
            githubLinkTelemetrySource: e
          });
        },
        onPreferredOpenError: n => {
          this.logService.error("[ComposerService.openComposerPullRequestUrl] Failed to open preferred PR URL:", n);
        }
      });
    }
    _setupBlockingPendingActionsSync(t) {
      const e = new Pt();
      if (!this.composerDataService.getHandleIfLoaded(t)) return at.None;
      let n;
      const i = a => {
          const l = this.composerDataService.allComposersData.allComposers.find(c => c.composerId === t);
          !l || l.hasBlockingPendingActions === a || this.composerDataService.setAllComposersData("allComposers", c => c.composerId === t, {
            hasBlockingPendingActions: a
          });
        },
        r = a => this.composerDataService.getIsBlockingUserDecision(a) || this.composerUtilsService.getHasPendingQuestionnaireAwaitingInput(a) || zl0(this.composerDataService, a.data.subagentComposerIds),
        s = a => {
          const l = this.composerDataService.getHandleIfLoaded(t);
          if (!l) {
            n !== void 0 && i(n);
            return;
          }
          const c = a ?? r(l);
          if (n = c, l.data.hasBlockingPendingActions === c) {
            i(c);
            return;
          }
          this.composerDataService.updateComposerDataSetStore(l, u => {
            u("hasBlockingPendingActions", c);
          });
        };
      let o;
      return e.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const a = this.composerDataService.getHandleIfLoaded(t);
          return a ? (o = r(a), o) : (o = void 0, !1);
        }],
        onChange: () => {
          s(o);
        },
        runNowToo: !0
      })), e.add({
        dispose: () => s()
      }), e;
    }
    _setupPendingPlanSync(t) {
      const e = new Pt();
      if (!this.composerDataService.getHandleIfLoaded(t)) return at.None;
      const n = () => this.instantiationService.invokeFunction(o => o.get(z4)),
        i = o => {
          const a = this.composerDataService.allComposersData.allComposers.find(l => l.composerId === t);
          !a || a.hasPendingPlan === o || this.composerDataService.setAllComposersData("allComposers", l => l.composerId === t, {
            hasPendingPlan: o
          });
        },
        r = (o = !1) => {
          const a = this.composerDataService.getHandleIfLoaded(t);
          if (!a || a.data.status === "generating" && !o) return;
          let l = !1;
          try {
            l = n().hasPendingPlan(a);
          } catch {
            l = !1;
          }
          if (a.data.hasPendingPlan === l) {
            i(l);
            return;
          }
          this.composerDataService.updateComposerDataSetStore(a, c => {
            c("hasPendingPlan", l);
          });
        };
      r(!0);
      const s = e.add(new Wu(() => r(!0), 0));
      return e.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.composerDataService.getHandleIfLoaded(t)?.data.status ?? ""],
        onChange: () => {
          r();
        }
      })), e.add(n().onDidPlanUpdate(() => {
        s.schedule();
      })), e;
    }
    _setupComposerSubtitleSync(t, e = !1) {
      const n = new Pt(),
        i = new OI(100);
      if (!this.composerDataService.getHandleIfLoaded(t)) return at.None;
      const r = () => this.composerDataService.getHandleIfLoaded(t),
        s = OoI(),
        o = async () => {
          const c = r();
          if (!c) return;
          const u = s.next(),
            d = await FoI(this.composerDataService, c);
          s.isLatest(u) && this.composerDataService.updateComposerDataSetStore(c, h => {
            h("subtitle", p => d === bKi && p && p.trim().length > 0 && p !== bKi ? p : d);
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
          deps: c,
          prevDeps: u
        }) => {
          const d = c?.[0] ?? 0,
            h = u?.[0] ?? 0;
          d !== h && a();
        }
      })), n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const c = r();
          if (!c) return "";
          const u = c.data.fullConversationHeadersOnly,
            d = u.length;
          if (d === 0) return "";
          const h = ws(() => u[d - 1].bubbleId),
            p = c.data.conversationMap[h];
          if (!p) return h;
          let f = h;
          const g = p.text;
          g !== void 0 && (f += `:text:${g.length}`);
          const _ = p.toolFormerData;
          if (_) {
            const b = Jc(_).tool;
            if (b === St.EDIT_FILE || b === St.EDIT_FILE_V2 || b === St.READ_FILE || b === St.READ_FILE_V2) {
              f += `:tool:${b}`;
              const y = _.status;
              y && (f += `:${y}`);
            }
          }
          return `${d}|${f}`;
        }],
        onChange: ({
          deps: c,
          prevDeps: u
        }) => {
          const d = c?.[0] ?? "",
            h = u?.[0] ?? "";
          d !== h && a();
        }
      })), n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => {
          const c = r();
          if (!c) return 0;
          if (c.data.isNAL) return Object.values(c.data.conversationState.fileStatesV2).length;
          const u = c.data.codeBlockData;
          return Object.values(u).length;
        }],
        onChange: ({
          deps: c,
          prevDeps: u
        }) => {
          const d = c?.[0] ?? 0,
            h = u?.[0] ?? 0;
          d !== h && a();
        }
      })), n.add(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => r()?.data.context?.fileSelections?.length ?? 0],
        onChange: ({
          deps: c,
          prevDeps: u
        }) => {
          const d = c?.[0] ?? 0,
            h = u?.[0] ?? 0;
          d !== h && a();
        }
      })), n.add(this.composerEventService.onDidAiEditFile(c => {
        c.composerId !== this.composerDataService.selectedComposerId || hX(c.path) || a();
      }));
      let l = this._inlineDiffsForComposerLength(this.inlineDiffService.inlineDiffs.nonReactive(), t);
      return n.add(this.inlineDiffService.inlineDiffs.event(c => {
        const u = this._inlineDiffsForComposerLength(c, t);
        u !== l && (l = u, a());
      })), e && a(), n;
    }
    get applicationComposerSettings() {
      return this.reactiveStorageService.applicationUserPersistentStorage.composerState;
    }
    updateComposer(t, e) {
      this.composerDataService.updateComposerData(t, e);
    }
    getComposer(t) {
      const e = this.composerDataService.getComposerData(t);
      if (!e) {
        this._composerLogService.error("[composer] getComposer called for non-existent composer", t.composerId);
        return;
      }
      return e;
    }
    cleanUpComposer(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t),
        i = n ? this.getComposer(n) : void 0;
      if (!i) {
        this._composerLogService.error("[composer] no composer found for id", t);
        return;
      }
      this.cancelAll(t), n && this.composerCodeBlockService.unregisterAllCachedCodeBlocks(n), e?.skipCapabilitiesDisposal || wns({
        capabilities: i.capabilities
      }), this.composerIdToAiOpenedFiles.delete(t);
    }
    async resetComposer(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t),
        i = n?.data;
      if (!i) return;
      const r = !this.composerContextService.isComposerContextUntouched(n),
        s = i.text,
        o = i.richText,
        a = e?.text ? e.text : r ? s : "",
        l = e?.richText ? e.richText : r ? o : "",
        c = a === "" && $oI(l) ? "" : l,
        u = e?.unifiedMode ?? i.unifiedMode;
      this.cleanUpComposer(t);
      let d = [],
        h = Ly();
      if (r) {
        for (const _ of lTt) !i.context[_] || !i.context.mentions[_] || (rie(_) ? h[_] = i.context[_].filter(b => {
          const y = aTt(_, b);
          return i.context.mentions[_] && i.context.mentions[_][y]?.length > 0;
        }) : i.context.mentions[_]?.length > 0 && (h[_] = i.context[_]));
        h.mentions = Wzm();
        for (const _ of lTt) if (rie(_)) for (const b of h[_]) {
          const y = aTt(_, b);
          h.mentions[_] || (h.mentions[_] = {}), h.mentions[_][y] = i.context.mentions[_]?.[y] || [];
        } else h.mentions[_] = i.context.mentions[_];
      }
      d = mbe(this.instantiationService, n.composerId);
      const p = i.modelConfig ?? this.modelConfigService.getModelConfig("composer"),
        f = i.browserConnection !== void 0 && e?.browserConnection === void 0,
        g = {
          ...wF({
            ...p
          }),
          composerId: i.composerId ?? xi(),
          createdAt: i.createdAt ?? Date.now(),
          hasChangedContext: !1,
          context: h,
          capabilities: d,
          unifiedMode: u,
          isNAL: !0,
          ...(f ? {
            browserConnection: i.browserConnection
          } : {}),
          ...zZa(e ?? {}),
          text: a,
          richText: c
        };
      this.composerViewsService.isPrevBubbleFocused(g.composerId) && this.composerViewsService.focus(g.composerId), this.composerContextService.ignoreChangesToContext(n), this.updateComposer(n, g), this.composerContextService.removeIgnoreChangesToContext(n), this.composerEventService.fireShouldForceText({
        composerId: g.composerId
      });
    }
    acceptDiff(t, e, n) {
      const i = this.diffChangeSourceRegistry.getDescriptorsForUri(e).find(s => s.metadata?.composerId === t);
      if (!i) {
        this._composerLogService.error("[composer] no diff id for uri", e);
        return;
      }
      const r = n ?? "composer";
      this.diffChangeSourceRegistry.accept(i.id, {
        sourceContext: r
      });
    }
    rejectDiff(t, e, n) {
      const i = this.diffChangeSourceRegistry.getDescriptorsForUri(e).find(s => s.metadata?.composerId === t);
      if (!i) {
        this._composerLogService.error("[composer] no diff id for uri", e);
        return;
      }
      const r = {
        ...n,
        sourceContext: "composer"
      };
      this.diffChangeSourceRegistry.reject(i.id, r);
    }
    accept(t, e) {
      this.acceptDiff(t, e);
    }
    reject(t, e) {
      this.rejectDiff(t, e);
    }
    acceptAllDiffs(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t);
      if (!n) return;
      const i = this.composerDataService.getLoadedSubComposerHandles(n),
        r = [n, ...i],
        s = new Set(),
        o = {
          sourceContext: e
        };
      for (const a of r) {
        const l = this.composerCodeBlockService.getAllPendingDiffDescriptors(a);
        for (const c of l) s.has(c.id) || (s.add(c.id), this.diffChangeSourceRegistry.accept(c.id, o));
      }
    }
    rejectAllDiffs(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t);
      if (!n || !this.composerDataService.getComposerData(n)) return;
      const r = this.composerDataService.getLoadedSubComposerHandles(n),
        s = [n, ...r],
        o = new Set(),
        a = {
          rejectSilently: e?.rejectSilently,
          sourceContext: "composer"
        };
      for (const l of s) {
        const c = this.composerCodeBlockService.getAllPendingDiffDescriptors(l);
        for (const u of c) o.has(u.id) || (o.add(u.id), this.diffChangeSourceRegistry.reject(u.id, a));
      }
    }
    async acceptAll(t) {
      const e = this.composerDataService.getHandleIfLoaded(t),
        n = e?.data;
      if (this.analyticsService.trackEvent("composer.accept_all", {
        composerRequestID: n?.latestChatGenerationUUID,
        model: n?.modelConfig?.modelName ?? void 0,
        isWorktree: !!n?.gitWorktree
      }), n && e) {
        const i = this.composerDataService.getLastHumanBubbleId(e);
        i && (await this.composerUtilsService.runCapabilitiesForProcess(e, "accept-all-edits", {
          composerId: t,
          humanBubbleId: i,
          parentSpanCtx: Lde
        }));
      }
      this.acceptAllDiffs(t, "composer");
    }
    rejectAll(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t),
        i = n ? this.composerDataService.getComposerData(n) : void 0;
      this.analyticsService.trackEvent("composer.reject_all", {
        composerRequestID: i?.latestChatGenerationUUID,
        model: i?.modelConfig?.modelName ?? void 0,
        isWorktree: !!i?.gitWorktree
      }), this.rejectAllDiffs(t, e);
    }
    shouldShowAcceptRejectAll(t) {
      const e = this.composerDataService.getHandleIfLoaded(t);
      return e ? this.composerCodeBlockService.getAllPendingDiffDescriptors(e).length > 0 : !1;
    }
    shouldShowAcceptReject(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t);
      if (!n || !this.composerDataService.getComposerData(n)) return !1;
      const r = e.toString(),
        s = this.composerCodeBlockService.getRelevantComposerIds(n),
        o = l => {
          const c = l === t ? n : this.composerDataService.getHandleIfLoaded(l),
            u = c ? this.composerDataService.getComposerData(c) : void 0;
          return u ? Object.values(u.codeBlockData[r] ?? {}).some(h => h.status === "applying" || h.status === "generating") : !1;
        };
      for (const l of s) if (o(l)) return !1;
      return this.diffChangeSourceRegistry.getDescriptorsForUri(e).some(l => l.metadata?.composerId !== void 0 && s.has(l.metadata.composerId));
    }
    cancelApply(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t);
      if (!n) return !1;
      const i = this.composerDataService.getComposerData(n);
      if (!i) return !1;
      const r = Object.values(i.codeBlockData[e.toString()] ?? {}).find(s => s.status === "applying");
      return r ? (r.applyGenerationUUID && this.composerUtilsService.abortGenerationUUID(r.applyGenerationUUID), n && this.composerCodeBlockService.updateComposerCodeBlock(n, e, r.codeblockId, {
        status: "cancelled",
        applyGenerationUUID: void 0
      }), this.composerFileService.saveFile({
        uri: e,
        composerData: i,
        options: {
          ignoreModifiedSince: !0
        }
      }), !0) : (this._composerLogService.error("[composer] cancelApply called for uri that is not applying", e), !1);
    }
    cancelChat(t) {
      const e = this.composerDataService.getHandleIfLoaded(t);
      if (!e) {
        wc(t) && this.stopSubagent(t).catch(Sr);
        return;
      }
      const n = this.composerDataService.getComposerData(e),
        i = n !== void 0 && (n.status === "generating" || n.conversationActionManager !== void 0);
      if (!n || !i) {
        this.composerEventService.fireDidComposerStopGenerating({
          composerId: t,
          hadActiveGeneration: !1
        });
        return;
      }
      if (n.subagentInfo) try {
        this.instantiationService.invokeFunction(s => s.get(Zze)).cancelSubagentTree(t);
      } catch {}
      this.cancelAllCapabilities(n.composerId), n.chatGenerationUUID && this.composerUtilsService.abortGenerationUUID(n.chatGenerationUUID), n.conversationActionManager?.abort("user_stopped_generation"), this.composerChatService.handleAbortChat(e, {
        abortReason: "user"
      }), this.updateComposer(e, {
        chatGenerationUUID: void 0,
        status: "aborted",
        abortReason: "user",
        lastUpdatedAt: Date.now()
      }), this.composerDataService.setLoadingToolFormerToolsToCancelled(e), this.composerDataService.setPendingToolFormerToolsToCancelled(e), this.composerCodeBlockService.setGeneratingCodeBlocksToAborted(e), this.composerEventService.fireDidComposerStopGenerating({
        composerId: t,
        hadActiveGeneration: !0
      });
    }
    async cancelCurrentStep(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t);
      if (!n) {
        wc(t) && this.stopSubagent(t).catch(Sr);
        return;
      }
      const i = this.composerDataService.getComposerData(n);
      if (!i) return;
      const r = this.composerDataService.getIsBlockingUserDecision(n),
        s = this.composerDataService.getBlockingUserDecisionToolType(n);
      if (i.status === "generating" || r && s === St.RUN_TERMINAL_COMMAND_V2) {
        e?.focusBottomInput && (await this.composerChatService.abortChatAndWaitForFinish(n)), this.cancelChat(t);
        const c = this.composerDataService.getPendingUserDecisionGroup(n);
        if (c.length > 0) for (const u of c) u.reject();
        await CGc(this.composerDataService, n, u => {
          const d = this.composerDataService.getPendingUserDecisionGroup(u);
          for (const h of d) h.reject();
        }), e?.focusBottomInput && (this.composerDataService.updateComposerDataSetStore(n, u => u("editingBubbleId", void 0)), this.composerViewsService.focus(t, !0));
        return;
      }
      if (this.composerCodeBlockService.getCodeBlocksOfStatuses(n, "applying").filter(c => !c.isNotApplied).length > 0) {
        await this.cancelAllApplies(t), e?.focusBottomInput && (this.composerDataService.updateComposerDataSetStore(n, c => c("editingBubbleId", void 0)), this.composerViewsService.focus(t, !0));
        return;
      }
      const a = this.composerDataService.getPendingUserDecisionGroup(n),
        l = [];
      if (await CGc(this.composerDataService, n, c => {
        l.push(...this.composerDataService.getPendingUserDecisionGroup(c));
      }), a.length > 0 || l.length > 0) {
        for (const c of a) c.reject();
        for (const c of l) c.reject();
        e?.focusBottomInput && (this.composerDataService.updateComposerDataSetStore(n, c => c("editingBubbleId", void 0)), this.composerViewsService.focus(t, !0));
        return;
      }
      if (this.composerDataService.isRunningCapabilities(n)) {
        this.cancelAllCapabilities(t), e?.focusBottomInput && (this.composerDataService.updateComposerDataSetStore(n, c => c("editingBubbleId", void 0)), this.composerViewsService.focus(t, !0));
        return;
      }
    }
    cancelAllApplies(t) {
      const e = this.composerDataService.getHandleIfLoaded(t);
      if (!e || !this.composerDataService.getComposerData(e)) return;
      const i = this.composerCodeBlockService.getCodeBlocksOfStatuses(e, "apply_pending");
      for (const o of i) this.composerCodeBlockService.setCodeBlockStatus(e, o.uri, o.codeblockId, "cancelled");
      const r = this.composerCodeBlockService.getCodeBlocksOfStatuses(e, "applying"),
        s = new Set(r.map(({
          uri: o
        }) => o.toString()));
      for (const o of s) this.cancelApply(t, st.parse(o));
    }
    cancelAllCapabilities(t) {
      const e = this.composerDataService.getHandleIfLoaded(t),
        n = e ? this.composerDataService.getComposerData(e) : void 0;
      n && n.capabilities.forEach(i => {
        typeof i.cancel == "function" && i.cancel();
      });
    }
    cancelAll(t) {
      const e = this.composerDataService.getHandleIfLoaded(t),
        n = e ? this.composerDataService.getComposerData(e) : void 0;
      n && (this.cancelChat(n.composerId), this.cancelAllApplies(n.composerId), this.cancelAllCapabilities(n.composerId));
    }
    async stopSubagent(t) {
      await this.instantiationService.invokeFunction(n => n.get(Zze)).stopSubagentTree(t);
    }
    async fixLinterErrorWithAI(t) {
      let e = this.composerDataService.resolveComposerIdToSelected(this.composerDataService.selectedComposerId) || this.composerDataService.selectedComposerId;
      const n = t.editor ?? this._codeEditorService.getActiveCodeEditor();
      if (!n?.hasModel()) return;
      const i = n.getModel();
      if (!i) return;
      const r = n.getPosition();
      (!r || !t.range.containsPosition(r)) && n.setPosition(t.range.getStartPosition());
      const s = Math.max(1, t.range.startLineNumber - 1),
        o = Math.min(i.getLineCount(), t.range.endLineNumber + 2),
        a = new zt(s, 1, o, i.getLineMaxColumn(o)),
        l = `For the code present, we get this error:
\`\`\`
${t.errorMessage}
\`\`\`
Fix it, verify, and then give a concise explanation.`,
        c = this.composerDataService.getHandleIfLoaded(e);
      if (c && this.composerDataService.getLastHumanBubble(c)?.text === l && this.getComposer(c)?.status === "generating") return;
      if (t.addToCurrent) this.composerDataService.getComposerDataIfLoaded(e)?.isBestOfNSubcomposer || this.handleOpenComposer(e);else {
        const d = await this.createComposer();
        if (d) e = d.composerId;else {
          this._composerLogService.error("[composer] error creating composer", d);
          return;
        }
      }
      if (!c) throw new Error("[composer] Composer is not loaded.");
      this.updateComposer(c, {
        text: l,
        richText: ""
      });
      const u = await this.getEditorCode(a, n);
      u && this.addCodeSelectionWithInlineMention(e, u, "editor"), this.composerEventService.fireShouldForceText({
        composerId: e
      }), t.autoSubmit && (await this.composerChatService.submitChatMaybeAbortCurrent(e, l));
    }