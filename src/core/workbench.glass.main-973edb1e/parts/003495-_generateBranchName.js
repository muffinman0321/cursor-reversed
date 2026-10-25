async _generateBranchName(t, e) {
      const n = this._computeWorktreeShortHash(t),
        i = D2s(Lh(this.storageService, "agentBranchPrefix")),
        r = () => {
          const s = new Date(),
            o = s.getFullYear().toString() + "-" + (s.getMonth() + 1).toString().padStart(2, "0") + "-" + s.getDate().toString().padStart(2, "0"),
            a = Math.random().toString(36).substring(2, 6);
          return `${i}${o}-${a}-${n}`;
        };
      try {
        const s = this.composerDataService.getHandleIfLoaded(t.composerId),
          o = s ? this.composerCodeBlockService.getUrisOfCodeblocksWithDiffsInLastAiBubbles(s) : [];
        await this.composerFileService.saveFiles({
          uris: o,
          composerData: t,
          options: {
            ignoreModifiedSince: !0,
            force: !0
          }
        });
        let a = "";
        if (e) a = await this.gitContextService.executeGitCommand(e, ["-c", "diff.autoRefreshIndex=false", "diff", "--patch"]);else {
          const f = t.gitWorktree?.worktreePath;
          if (f) {
            const g = await this.worktreeManagerService.getWorktree(f);
            if (g) a = await g.getDiff();else throw new Error("Fatal: worktree not found");
          } else throw new Error("Fatal: no worktree path found");
        }
        let l = t.name;
        if (!l || l.trim() === "" || l === "Default") {
          const f = t.fullConversationHeadersOnly?.find(g => g.type === 1);
          if (f) {
            const g = t.conversationMap?.[f.bubbleId];
            g?.text && (l = g.text.split(`
`)[0].trim().substring(0, 200));
          }
        }
        const c = 1e4,
          u = this.aiService.generateBranchName({
            diffs: a,
            context: l ?? "Default",
            conversationId: t.composerId
          }),
          d = new Promise(f => {
            setTimeout(() => {
              f("TIMEOUT");
            }, c);
          }),
          h = await Promise.race([u, d]);
        if (h === "TIMEOUT") return this.logService.warn("[composer] Branch name generation timed out after 10s, using locally generated name"), u.catch(() => {}), r();
        let p = h;
        return p = this._sanitizeBranchName(p), p ? `${i}${p}-${n}` : r();
      } catch (s) {
        return this._composerLogService.error("[composer] Failed to generate branch name", s), r();
      }
    }
    _sanitizeBranchName(t) {
      return t.toLowerCase().replace(/[^a-z0-9\-]+/gu, "-").replace(/^[^a-z0-9]+/u, "").slice(0, 36);
    }
    _computeWorktreeShortHash(t) {
      if (t.gitWorktree?.worktreePath) return Yu(t.gitWorktree.worktreePath);
      const e = t.composerId ?? "",
        n = new Bse();
      return n.update(e), n.digest().slice(0, 5);
    }
    async _applyWorktreeToCurrentBranchViaMerge(t) {
      this._composerLogService.info("applyWorktreeToCurrentBranchViaMerge", t);
      const e = await this.composerDataService.getComposerHandleById(t);
      if (!e) {
        this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Composer not found"
        });
        return;
      }
      try {
        this.composerDataService.updateComposerDataSetStore(e, j => {
          j("isApplyingWorktree", !0);
        });
        const n = e.data,
          i = n.gitWorktree;
        if (!i) {
          this._notificationService?.notify?.({
            severity: ii.Warning,
            message: "No git worktree found for this chat"
          });
          return;
        }
        if (!(await this.worktreeManagerService.getWorktree(i.worktreePath))) {
          this._notificationService?.notify?.({
            severity: ii.Error,
            message: "Worktree not found"
          });
          return;
        }
        const s = await this._resolveValidTargetBranch(void 0),
          o = this.workspaceContextService.getWorkspace().folders[0]?.uri;
        if (!o) throw new Error("No workspace open to apply changes into");
        const a = o.scheme === "file" ? o.fsPath : o.path;
        await this._saveComposerFilesForWorktree(t, n);
        const c = (await this.gitContextService.executeGitCommand(a, ["rev-parse", "--show-toplevel"])).trim(),
          u = this.workspaceContextService.getWorkspace().folders[0]?.uri;
        if (!u) throw new Error("No workspace folder found");
        const {
          resources: d
        } = await this.reviewChangesService.getResources({
          composerId: t,
          mode: i_.All,
          omitTextModelCreation: !0,
          signal: void 0
        });
        if (d.length === 0) {
          this.logService.warn(`[Composer] No worktree changes detected during apply. composerId=${t}, worktreePath=${i.worktreePath}`), this._notificationService?.notify?.({
            severity: ii.Warning,
            message: "No changes detected in the worktree."
          });
          return;
        }
        const h = [],
          f = (await Xot(d, async j => {
            const $ = j.goToFileUri;
            if (!$) {
              this._composerLogService.warn("No goToFileUri found for resource", j);
              return;
            }
            const H = this._getWorkspaceUriFromWorktreeUri($, i, c, u),
              W = j.status === "renamed";
            let z;
            if (W && j.renamedFromPath) {
              const Q = $.scheme === "file" ? st.file(i.worktreePath) : st.from({
                  scheme: $.scheme,
                  authority: $.authority,
                  path: i.worktreePath
                }),
                X = st.joinPath(Q, j.renamedFromPath);
              z = this._getWorkspaceUriFromWorktreeUri(X, i, c, u);
            }
            h.push({
              worktreeUri: $,
              workspaceUri: H,
              isDeleted: j.status === "deleted",
              isNew: j.status === "added"
            });
            let K = "";
            j.status !== "deleted" && (K = (await this.composerFileService.readFile({
              uri: $,
              composerData: n
            })).value.toString());
            let G = "";
            if (j.status !== "added") try {
              const Q = W && j.renamedFromPath ? j.renamedFromPath : lAe(i.worktreePath, $.fsPath).replace(/\\/g, "/");
              G = await this.gitContextService.executeGitCommand(i.worktreePath, ["show", `HEAD:${Q}`]);
            } catch {
              const X = this.composerDataService.getHandleIfLoaded(t);
              G = (X ? await this.composerCodeBlockService.getCodeBlockV0ModelLines(X, $) : null)?.join(`
`) ?? "";
            }
            const Y = this.workspaceContextService.asRelativePath(H);
            return {
              path: H,
              relativePath: Y,
              isDeleted: j.status === "deleted",
              isNew: j.status === "added",
              isRenamed: W,
              renamedFromPath: j.renamedFromPath,
              renamedFromUri: z,
              originalContent: G,
              finalContent: K
            };
          }, {
            max: 8
          })).filter(j => j !== void 0),
          g = this._hasAppliedInBestOfNGroup(e, !1),
          {
            choice: _,
            filesWithConflicts: b,
            fileResults: y
          } = await this._getFilePatchesWithMergeConflictDialog(f, e, g);
        if (_ === "cancel") return;
        const k = (await Xot(y, async j => {
          if (j.isDeleted) {
            const $ = await this.composerFileService.exists({
              uri: j.uri,
              composerData: void 0
            });
            try {
              if ($) return await this.composerFileService.deleteFile({
                uri: j.uri,
                composerData: void 0
              }), {
                uri: j.uri,
                workspaceUri: j.uri,
                originalContent: j.originalContent ?? "",
                newContent: ""
              };
            } catch (H) {
              this._composerLogService.warn(`Error deleting file ${j.uri.toString()}:`, H);
            }
            return Promise.resolve(void 0);
          } else if (j.isRenamed && j.renamedFromUri) {
            const $ = await this.composerFileService.exists({
              uri: j.renamedFromUri,
              composerData: void 0
            });
            if ($) try {
              await this.composerFileService.deleteFile({
                uri: j.renamedFromUri,
                composerData: void 0
              });
            } catch (W) {
              this._composerLogService.warn(`Error deleting old file during rename ${j.renamedFromUri.toString()}:`, W);
            }
            const H = _ === "overwrite" && (j.hasConflicts || g) && j.finalContent !== void 0 ? j.finalContent : j.patchedContent;
            return H !== void 0 ? (await this.composerFileService.writeFile({
              uri: j.uri,
              bufferOrReadableOrStream: Ar.fromString(H),
              composerData: void 0
            }), {
              uri: j.uri,
              workspaceUri: j.uri,
              originalContent: j.originalContent ?? "",
              newContent: H,
              renamedFromUri: $ ? j.renamedFromUri : void 0
            }) : Promise.resolve(void 0);
          } else {
            if (_ === "overwrite" && (j.hasConflicts || g) && j.finalContent !== void 0) return await this.composerFileService.writeFile({
              uri: j.uri,
              bufferOrReadableOrStream: Ar.fromString(j.finalContent),
              composerData: void 0
            }), {
              uri: j.uri,
              workspaceUri: j.uri,
              originalContent: j.originalContent ?? "",
              newContent: j.finalContent
            };
            if (j.patchedContent !== void 0) return await this.composerFileService.writeFile({
              uri: j.uri,
              bufferOrReadableOrStream: Ar.fromString(j.patchedContent),
              composerData: void 0
            }), {
              uri: j.uri,
              workspaceUri: j.uri,
              originalContent: j.originalContent ?? "",
              newContent: j.patchedContent
            };
          }
          return Promise.resolve(void 0);
        }, {
          max: 4
        })).filter(j => j !== void 0);
        try {
          const j = new Set(k.map(H => H.workspaceUri.toString())),
            $ = h.filter(H => !H.isDeleted && !H.isNew && j.has(H.workspaceUri.toString())).map(H => ({
              worktreeUri: H.worktreeUri,
              workspaceUri: H.workspaceUri
            }));
          await this._openMainTabsForOpenWorktreeEditors($);
        } catch (j) {
          this.logService.warn("[Composer] Failed to open main workspace tabs after merge-apply:", j);
        }
        if (b.length > 0 && _ !== "overwrite") {
          for (const {
            uri: W,
            content: z,
            isDeleted: K
          } of b) {
            if (K) continue;
            const G = z.indexOf("<<<<<<< "),
              Y = z.indexOf("======="),
              Q = z.indexOf(">>>>>>> "),
              X = Math.min(G, Y, Q),
              ee = PZ(W, {
                startColumn: 1,
                startLineNumber: X,
                endColumn: 1,
                endLineNumber: X
              });
            await this.openerService.open(ee);
          }
          const j = b.length,
            H = `${j} ${j === 1 ? "file" : "files"} have merge conflicts that need manual resolution. The conflict markers show:
	\u2022 "Current (Your changes)" - your local changes
	\u2022 "Incoming (Agent changes)" - the AI's suggested changes`;
          _ === "merge" && this._notificationService.notify({
            severity: ii.Warning,
            message: H
          });
        }
        this.composerDataService.updateComposerDataSetStore(e, j => {
          j("appliedDiffs", k);
        }), this.logService.info(`[Composer] Successfully applied ${k.length} file(s) to workspace`);
        const w = (await this.gitContextService.getCurrentBranch({
          cwd: a
        })) ?? s;
        k.length === 0 && this.logService.warn(`[Composer] Worktree had ${d.length} resource(s) but 0 applied diffs. composerId=${t}, worktreePath=${i.worktreePath}`);
        const T = k.length === 0 ? "No changes detected in the worktree." : void 0;
        await this._finalizeApplyAndCleanup({
          composerId: t,
          handle: e,
          workspaceRoot: a,
          currentBranch: w,
          worktreePath: i.worktreePath,
          notifyMessage: T
        }, {
          skipWorktreeRemoval: !0
        });
        const I = e.data.gitWorktree;
        this.composerDataService.updateComposerDataSetStore(e, j => {
          I && j("reservedWorktree", {
            ...I
          }), j("gitWorktree", void 0), j("applied", !0);
        }), this._focusComposerAfterApply(e.data.composerId);
        const A = e.data.modelConfig?.modelName,
          P = e.data.isBestOfNSubcomposer && e.data.subagentInfo?.parentComposerId,
          M = e.data.isBestOfNParent && A?.includes(",");
        if (P || M) {
          const j = P ? A : A?.split(",").map($ => $.trim()).filter($ => $.length > 0)[0];
          if (j && !j.includes(",")) if (P) {
            const $ = await this.composerDataService.getComposerHandleById(e.data.subagentInfo.parentComposerId);
            $ && this.modelConfigService.setModelConfigForComposer($, {
              modelName: j
            });
          } else this.modelConfigService.setModelConfigForComposer(e, {
            modelName: j
          });
        }
        if (I) {
          const j = new Set();
          j.add(t), j.add(e.data.composerId);
          const $ = e.data.isBestOfNSubcomposer && e.data.subagentInfo?.parentComposerId ? e.data.subagentInfo.parentComposerId : void 0;
          $ && j.add($);
          const H = e.data.isBestOfNParent && e.data.selectedSubComposerId ? e.data.selectedSubComposerId : void 0;
          H && j.add(H);
          for (const W of j) this.composerDataService.fireWorktreeChanged(W, "");
        }
        this.acceptAllDiffs(t, "composer");
        const N = this.composerUtilsService.getBestOfNGroupId(t),
          O = e.data.initialBestOfNAgentRequestId;
        this.analyticsService.trackEvent("git_worktree.apply_to_main", {
          modelName: e.data.modelConfig.modelName,
          bestOfNSubmitId: N,
          initialAgentRequestId: O
        });
        const U = this.getWorktreeMetadata(e);
        this.telemService.recordCppSessionEvent({
          case: "worktreeEvent",
          event: {
            eventType: gvn.APPLY_TO_MAIN,
            modelName: e.data.modelConfig.modelName,
            bestOfNGroupId: U.bestOfNGroupId,
            allWorktreePaths: U.allWorktreePaths,
            appliedWorktreePath: U.currentWorktreePath,
            worktreeComposerMappings: U.worktreeComposerMappings,
            backgroundAgentComposerMappings: [],
            appliedComposerId: e.data.composerId
          }
        });
      } catch (n) {
        if (!(n instanceof Mdl)) {
          const i = this.formatGitErrorMessage(n, "Failed to apply worktree to current branch");
          this._composerLogService.info(n.stack), this._notificationService?.notify?.({
            severity: ii.Error,
            message: i
          });
        }
        throw n;
      } finally {
        this.composerDataService.updateComposerDataSetStore(e, n => {
          n("isApplyingWorktree", !1);
        });
      }
    }
    async _getFilePatchesToApplyWithoutComposer(t) {
      return PoI(t, {
        gitContextService: this.gitContextService,
        doesFileHaveLocalChanges: this._doesFileHaveLocalChanges.bind(this),
        readWorkspaceContentForUndo: this._readWorkspaceContentForUndo.bind(this),
        createPatchForFileWithoutComposer: e => this._createPatchForFileWithoutComposer(e)
      });
    }
    async _readWorkspaceContentForUndo(t) {
      return (await this.composerFileService.exists({
        uri: t,
        composerData: void 0
      })) ? (await this.composerFileService.readFile({
        uri: t,
        composerData: void 0
      })).value.toString() : "";
    }
    async _doesFileHaveLocalChanges(t, e, n) {
      return this.textFileService.isDirty(t) ? !0 : n.some(s => s === e);
    }
    async _createPatchForFileWithoutComposer(t) {
      return RoI(t, {
        gitContextService: this.gitContextService,
        readWorkspaceContentForUndo: this._readWorkspaceContentForUndo.bind(this)
      });
    }
    async _getFilePatchesWithMergeConflictDialog(t, e, n, i) {
      const r = this.composerDataService.getComposerData(e);
      if (!r) return {
        filesWithConflicts: [],
        fileResults: [],
        choice: "cancel"
      };
      const {
          filesWithConflicts: s,
          fileResults: o
        } = await this._getFilePatchesToApplyWithoutComposer(t),
        a = s.length > 0 ? "conflicts" : n ? "hasOtherApplied" : null,
        l = a === "hasOtherApplied",
        c = l ? this._getOtherAppliedBestOfNComposerIds(r).length : 0,
        u = l && c > 1 ? "Undo All & Apply" : "Undo & Apply";
      if (a === null) return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "merge"
      };
      const d = this.composerDataService.getRootHandle(e),
        h = d ? this.composerDataService.getComposerData(d) : void 0,
        p = h?.composerId,
        f = l ? void 0 : p ? `composer_apply_changes_pref_${p}` : void 0;
      let g = l ? void 0 : h?.overwriteModalChoice,
        _ = g;
      if (g === void 0) {
        const S = [{
          message: a === "conflicts" ? `Your local changes conflict with agent changes in ${s.length} file${s.length > 1 ? "s" : ""}.` : "Do you want to keep changes from the other agent(s)?"
        }];
        l && S.push({
          message: `${u} will undo all previously applied chats before applying this one.`
        });
        const k = await this.prettyDialogService.openDialog({
          title: a === "conflicts" ? "Merge Conflicts Detected" : "Another agent's changes have been applied",
          width: "420px",
          message: S,
          primaryButton: l ? {
            id: "undo_apply",
            label: u,
            hoverTooltip: "Undo other applied chats before applying this one."
          } : {
            id: "merge",
            label: "Merge manually",
            hoverTooltip: "Apply all agent changes, then review and resolve conflicts manually in the editor."
          },
          extraButtons: l ? [{
            id: "merge",
            label: "Merge",
            type: "secondary",
            hoverTooltip: "Keep the other applied changes and merge this chat on top."
          }] : [{
            id: "stash",
            label: "Stash changes",
            type: "secondary",
            hoverTooltip: "Stash your local changes (including untracked files) so you can apply them later."
          }, {
            id: "overwrite",
            label: a === "conflicts" ? "Overwrite" : "Full Overwrite",
            type: "secondary",
            hoverTooltip: a === "conflicts" ? "Overwrite files with merge conflicts with the agent's version. Files without conflicts will be merged normally." : "Overwrite ALL files with the agent's version."
          }],
          cancelButton: {
            id: "cancel",
            label: "Cancel"
          },
          onCancel: () => {
            i !== void 0 && i();
          },
          dialogKey: f,
          shouldShowDontAskAgain: f !== void 0,
          dontAskAgainLabel: f ? "Don't show again for this agent." : void 0
        });
        if (l && k === "undo_apply") try {
          await this._undoOtherAppliedBestOfNComposers(r), g = "merge", _ = "undo_apply";
        } catch (w) {
          const T = w instanceof Error ? w.message : String(w);
          this._notificationService?.notify?.({
            severity: ii.Error,
            message: `${u} failed: ${T}`
          }), g = "cancel", _ = "cancel";
        } else k === "merge" || k === "overwrite" || k === "stash" || k === "cancel" ? (g = k, _ = k) : (this._composerLogService.error("Invalid choice from dialog", k), g = "merge", _ = "merge");
      }
      if (d && g !== "cancel" && f) {
        const y = this.reactiveStorageService.applicationUserPersistentStorage.dialogDontAskAgainPreferences || {};
        (f ? !!y[f] : !1) && (this.analyticsService.trackEvent("git_worktree.apply_to_main.preference_saved", {
          modelName: r.modelConfig.modelName,
          choice: g
        }), this.composerDataService.updateComposerDataSetStore(d, k => {
          k("overwriteModalChoice", g);
        }));
      }
      const b = y => {
        const S = y === "undo_apply" ? "undo_and_apply" : y;
        this.analyticsService.trackEvent("git_worktree.apply_to_main.modal_choice", {
          modelName: r.modelConfig.modelName,
          choice: S
        });
      };
      if (!g || g === "cancel") return b(_ ?? "cancel"), {
        filesWithConflicts: s,
        fileResults: o,
        choice: "cancel"
      };
      if (g === "stash") {
        b(_ ?? "stash");
        try {
          await this.commandService.executeCommand("git.stashIncludeUntracked");
          const {
            filesWithConflicts: y,
            fileResults: S
          } = await this._getFilePatchesToApplyWithoutComposer(t);
          return {
            filesWithConflicts: y,
            fileResults: S,
            choice: "merge"
          };
        } catch (y) {
          return this._notificationService.error(`Failed to stash changes: ${y.message}`), {
            filesWithConflicts: s,
            fileResults: o,
            choice: "cancel"
          };
        }
      } else return g === "overwrite" ? (this.logService.info("Overwriting local changes in files with merge conflicts"), b(_ ?? "overwrite"), {
        filesWithConflicts: s,
        fileResults: o,
        choice: "overwrite"
      }) : (b(_ ?? "merge"), {
        filesWithConflicts: s,
        fileResults: o,
        choice: "merge"
      });
    }