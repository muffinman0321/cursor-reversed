async _generateBranchName(e, t) {
      const n = this._computeWorktreeShortHash(e),
        i = hHS(ph(this.storageService, "agentBranchPrefix")),
        r = () => {
          const s = new Date(),
            o = s.getFullYear().toString() + "-" + (s.getMonth() + 1).toString().padStart(2, "0") + "-" + s.getDate().toString().padStart(2, "0"),
            a = Math.random().toString(36).substring(2, 6);
          return `${i}${o}-${a}-${n}`;
        };
      try {
        const s = this.composerDataService.getHandleIfLoaded(e.composerId),
          o = s ? this.composerCodeBlockService.getUrisOfCodeblocksWithDiffsInLastAiBubbles(s) : [];
        await this.composerFileService.saveFiles({
          uris: o,
          composerData: e,
          options: {
            ignoreModifiedSince: !0,
            force: !0
          }
        });
        let a = "";
        if (t) a = await this.gitContextService.executeGitCommand(t, ["-c", "diff.autoRefreshIndex=false", "diff", "--patch"]);else {
          const f = e.gitWorktree?.worktreePath;
          if (f) {
            const v = await this.worktreeManagerService.getWorktree(f);
            if (v) a = await v.getDiff();else throw new Error("Fatal: worktree not found");
          } else throw new Error("Fatal: no worktree path found");
        }
        let c = e.name;
        if (!c || c.trim() === "" || c === "Default") {
          const f = e.fullConversationHeadersOnly?.find(v => v.type === 1);
          if (f) {
            const v = e.conversationMap?.[f.bubbleId];
            v?.text && (c = v.text.split(`
`)[0].trim().substring(0, 200));
          }
        }
        const l = 1e4,
          u = this.aiService.generateBranchName({
            diffs: a,
            context: c ?? "Default",
            conversationId: e.composerId
          }),
          h = new Promise(f => {
            setTimeout(() => {
              f("TIMEOUT");
            }, l);
          }),
          p = await Promise.race([u, h]);
        if (p === "TIMEOUT") return this.logService.warn("[composer] Branch name generation timed out after 10s, using locally generated name"), u.catch(() => {}), r();
        let g = p;
        return g = this._sanitizeBranchName(g), g ? `${i}${g}-${n}` : r();
      } catch (s) {
        return this._composerLogService.error("[composer] Failed to generate branch name", s), r();
      }
    }
    _sanitizeBranchName(e) {
      return e.toLowerCase().replace(/[^a-z0-9\-]+/gu, "-").replace(/^[^a-z0-9]+/u, "").slice(0, 36);
    }
    _computeWorktreeShortHash(e) {
      if (e.gitWorktree?.worktreePath) return du(e.gitWorktree.worktreePath);
      const t = e.composerId ?? "",
        n = new Zre();
      return n.update(t), n.digest().slice(0, 5);
    }
    async _applyWorktreeToCurrentBranchViaMerge(e) {
      this._composerLogService.info("applyWorktreeToCurrentBranchViaMerge", e);
      const t = await this.composerDataService.getComposerHandleById(e);
      if (!t) {
        this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Composer not found"
        });
        return;
      }
      try {
        this.composerDataService.updateComposerDataSetStore(t, j => {
          j("isApplyingWorktree", !0);
        });
        const n = t.data,
          i = n.gitWorktree;
        if (!i) {
          this._notificationService?.notify?.({
            severity: _i.Warning,
            message: "No git worktree found for this chat"
          });
          return;
        }
        if (!(await this.worktreeManagerService.getWorktree(i.worktreePath))) {
          this._notificationService?.notify?.({
            severity: _i.Error,
            message: "Worktree not found"
          });
          return;
        }
        const s = await this._resolveValidTargetBranch(void 0),
          o = this.workspaceContextService.getWorkspace().folders[0]?.uri;
        if (!o) throw new Error("No workspace open to apply changes into");
        const a = o.scheme === "file" ? o.fsPath : o.path;
        await this._saveComposerFilesForWorktree(e, n);
        const l = (await this.gitContextService.executeGitCommand(a, ["rev-parse", "--show-toplevel"])).trim(),
          u = this.workspaceContextService.getWorkspace().folders[0]?.uri;
        if (!u) throw new Error("No workspace folder found");
        const {
          resources: h
        } = await this.reviewChangesService.getResources({
          composerId: e,
          mode: Fg.All,
          omitTextModelCreation: !0,
          signal: void 0
        });
        if (h.length === 0) {
          this.logService.warn(`[Composer] No worktree changes detected during apply. composerId=${e}, worktreePath=${i.worktreePath}`), this._notificationService?.notify?.({
            severity: _i.Warning,
            message: "No changes detected in the worktree."
          });
          return;
        }
        const p = [],
          f = (await ACt(h, async j => {
            const q = j.goToFileUri;
            if (!q) {
              this._composerLogService.warn("No goToFileUri found for resource", j);
              return;
            }
            const z = this._getWorkspaceUriFromWorktreeUri(q, i, l, u),
              Y = j.status === "renamed";
            let Z;
            if (Y && j.renamedFromPath) {
              const te = q.scheme === "file" ? Ae.file(i.worktreePath) : Ae.from({
                  scheme: q.scheme,
                  authority: q.authority,
                  path: i.worktreePath
                }),
                ee = Ae.joinPath(te, j.renamedFromPath);
              Z = this._getWorkspaceUriFromWorktreeUri(ee, i, l, u);
            }
            p.push({
              worktreeUri: q,
              workspaceUri: z,
              isDeleted: j.status === "deleted",
              isNew: j.status === "added"
            });
            let X = "";
            j.status !== "deleted" && (X = (await this.composerFileService.readFile({
              uri: q,
              composerData: n
            })).value.toString());
            let K = "";
            if (j.status !== "added") try {
              const te = Y && j.renamedFromPath ? j.renamedFromPath : Z5e(i.worktreePath, q.fsPath).replace(/\\/g, "/");
              K = await this.gitContextService.executeGitCommand(i.worktreePath, ["show", `HEAD:${te}`]);
            } catch {
              const ee = this.composerDataService.getHandleIfLoaded(e);
              K = (ee ? await this.composerCodeBlockService.getCodeBlockV0ModelLines(ee, q) : null)?.join(`
`) ?? "";
            }
            const Q = this.workspaceContextService.asRelativePath(z);
            return {
              path: z,
              relativePath: Q,
              isDeleted: j.status === "deleted",
              isNew: j.status === "added",
              isRenamed: Y,
              renamedFromPath: j.renamedFromPath,
              renamedFromUri: Z,
              originalContent: K,
              finalContent: X
            };
          }, {
            max: 8
          })).filter(j => j !== void 0),
          v = this._hasAppliedInBestOfNGroup(t, !1),
          {
            choice: b,
            filesWithConflicts: y,
            fileResults: w
          } = await this._getFilePatchesWithMergeConflictDialog(f, t, v);
        if (b === "cancel") return;
        const x = (await ACt(w, async j => {
          if (j.isDeleted) {
            const q = await this.composerFileService.exists({
              uri: j.uri,
              composerData: void 0
            });
            try {
              if (q) return await this.composerFileService.deleteFile({
                uri: j.uri,
                composerData: void 0
              }), {
                uri: j.uri,
                workspaceUri: j.uri,
                originalContent: j.originalContent ?? "",
                newContent: ""
              };
            } catch (z) {
              this._composerLogService.warn(`Error deleting file ${j.uri.toString()}:`, z);
            }
            return Promise.resolve(void 0);
          } else if (j.isRenamed && j.renamedFromUri) {
            const q = await this.composerFileService.exists({
              uri: j.renamedFromUri,
              composerData: void 0
            });
            if (q) try {
              await this.composerFileService.deleteFile({
                uri: j.renamedFromUri,
                composerData: void 0
              });
            } catch (Y) {
              this._composerLogService.warn(`Error deleting old file during rename ${j.renamedFromUri.toString()}:`, Y);
            }
            const z = b === "overwrite" && (j.hasConflicts || v) && j.finalContent !== void 0 ? j.finalContent : j.patchedContent;
            return z !== void 0 ? (await this.composerFileService.writeFile({
              uri: j.uri,
              bufferOrReadableOrStream: Ai.fromString(z),
              composerData: void 0
            }), {
              uri: j.uri,
              workspaceUri: j.uri,
              originalContent: j.originalContent ?? "",
              newContent: z,
              renamedFromUri: q ? j.renamedFromUri : void 0
            }) : Promise.resolve(void 0);
          } else {
            if (b === "overwrite" && (j.hasConflicts || v) && j.finalContent !== void 0) return await this.composerFileService.writeFile({
              uri: j.uri,
              bufferOrReadableOrStream: Ai.fromString(j.finalContent),
              composerData: void 0
            }), {
              uri: j.uri,
              workspaceUri: j.uri,
              originalContent: j.originalContent ?? "",
              newContent: j.finalContent
            };
            if (j.patchedContent !== void 0) return await this.composerFileService.writeFile({
              uri: j.uri,
              bufferOrReadableOrStream: Ai.fromString(j.patchedContent),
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
          const j = new Set(x.map(z => z.workspaceUri.toString())),
            q = p.filter(z => !z.isDeleted && !z.isNew && j.has(z.workspaceUri.toString())).map(z => ({
              worktreeUri: z.worktreeUri,
              workspaceUri: z.workspaceUri
            }));
          await this._openMainTabsForOpenWorktreeEditors(q);
        } catch (j) {
          this.logService.warn("[Composer] Failed to open main workspace tabs after merge-apply:", j);
        }
        if (y.length > 0 && b !== "overwrite") {
          for (const {
            uri: Y,
            content: Z,
            isDeleted: X
          } of y) {
            if (X) continue;
            const K = Z.indexOf("<<<<<<< "),
              Q = Z.indexOf("======="),
              te = Z.indexOf(">>>>>>> "),
              ee = Math.min(K, Q, te),
              ne = q3(Y, {
                startColumn: 1,
                startLineNumber: ee,
                endColumn: 1,
                endLineNumber: ee
              });
            await this.openerService.open(ne);
          }
          const j = y.length,
            z = `${j} ${j === 1 ? "file" : "files"} have merge conflicts that need manual resolution. The conflict markers show:
	\u2022 "Current (Your changes)" - your local changes
	\u2022 "Incoming (Agent changes)" - the AI's suggested changes`;
          b === "merge" && this._notificationService.notify({
            severity: _i.Warning,
            message: z
          });
        }
        this.composerDataService.updateComposerDataSetStore(t, j => {
          j("appliedDiffs", x);
        }), this.logService.info(`[Composer] Successfully applied ${x.length} file(s) to workspace`);
        const A = (await this.gitContextService.getCurrentBranch({
          cwd: a
        })) ?? s;
        x.length === 0 && this.logService.warn(`[Composer] Worktree had ${h.length} resource(s) but 0 applied diffs. composerId=${e}, worktreePath=${i.worktreePath}`);
        const M = x.length === 0 ? "No changes detected in the worktree." : void 0;
        await this._finalizeApplyAndCleanup({
          composerId: e,
          handle: t,
          workspaceRoot: a,
          currentBranch: A,
          worktreePath: i.worktreePath,
          notifyMessage: M
        }, {
          skipWorktreeRemoval: !0
        });
        const D = t.data.gitWorktree;
        this.composerDataService.updateComposerDataSetStore(t, j => {
          D && j("reservedWorktree", {
            ...D
          }), j("gitWorktree", void 0), j("applied", !0);
        }), this._focusComposerAfterApply(t.data.composerId);
        const L = t.data.modelConfig?.modelName,
          O = t.data.isBestOfNSubcomposer && t.data.subagentInfo?.parentComposerId,
          F = t.data.isBestOfNParent && L?.includes(",");
        if (O || F) {
          const j = O ? L : L?.split(",").map(q => q.trim()).filter(q => q.length > 0)[0];
          if (j && !j.includes(",")) if (O) {
            const q = await this.composerDataService.getComposerHandleById(t.data.subagentInfo.parentComposerId);
            q && this.modelConfigService.setModelConfigForComposer(q, {
              modelName: j
            });
          } else this.modelConfigService.setModelConfigForComposer(t, {
            modelName: j
          });
        }
        if (D) {
          const j = new Set();
          j.add(e), j.add(t.data.composerId);
          const q = t.data.isBestOfNSubcomposer && t.data.subagentInfo?.parentComposerId ? t.data.subagentInfo.parentComposerId : void 0;
          q && j.add(q);
          const z = t.data.isBestOfNParent && t.data.selectedSubComposerId ? t.data.selectedSubComposerId : void 0;
          z && j.add(z);
          for (const Y of j) this.composerDataService.fireWorktreeChanged(Y, "");
        }
        this.acceptAllDiffs(e, "composer");
        const H = this.composerUtilsService.getBestOfNGroupId(e),
          B = t.data.initialBestOfNAgentRequestId;
        this.analyticsService.trackEvent("git_worktree.apply_to_main", {
          modelName: t.data.modelConfig.modelName,
          bestOfNSubmitId: H,
          initialAgentRequestId: B
        });
        const G = this.getWorktreeMetadata(t);
        this.telemService.recordCppSessionEvent({
          case: "worktreeEvent",
          event: {
            eventType: tjt.APPLY_TO_MAIN,
            modelName: t.data.modelConfig.modelName,
            bestOfNGroupId: G.bestOfNGroupId,
            allWorktreePaths: G.allWorktreePaths,
            appliedWorktreePath: G.currentWorktreePath,
            worktreeComposerMappings: G.worktreeComposerMappings,
            backgroundAgentComposerMappings: [],
            appliedComposerId: t.data.composerId
          }
        });
      } catch (n) {
        if (!(n instanceof cIo)) {
          const i = this.formatGitErrorMessage(n, "Failed to apply worktree to current branch");
          this._composerLogService.info(n.stack), this._notificationService?.notify?.({
            severity: _i.Error,
            message: i
          });
        }
        throw n;
      } finally {
        this.composerDataService.updateComposerDataSetStore(t, n => {
          n("isApplyingWorktree", !1);
        });
      }
    }
    async _getFilePatchesToApplyWithoutComposer(e) {
      return sHS(e, {
        gitContextService: this.gitContextService,
        doesFileHaveLocalChanges: this._doesFileHaveLocalChanges.bind(this),
        readWorkspaceContentForUndo: this._readWorkspaceContentForUndo.bind(this),
        createPatchForFileWithoutComposer: t => this._createPatchForFileWithoutComposer(t)
      });
    }
    async _readWorkspaceContentForUndo(e) {
      return (await this.composerFileService.exists({
        uri: e,
        composerData: void 0
      })) ? (await this.composerFileService.readFile({
        uri: e,
        composerData: void 0
      })).value.toString() : "";
    }
    async _doesFileHaveLocalChanges(e, t, n) {
      return this.textFileService.isDirty(e) ? !0 : n.some(s => s === t);
    }
    async _createPatchForFileWithoutComposer(e) {
      return rHS(e, {
        gitContextService: this.gitContextService,
        readWorkspaceContentForUndo: this._readWorkspaceContentForUndo.bind(this)
      });
    }
    async _getFilePatchesWithMergeConflictDialog(e, t, n, i) {
      const r = this.composerDataService.getComposerData(t);
      if (!r) return {
        filesWithConflicts: [],
        fileResults: [],
        choice: "cancel"
      };
      const {
          filesWithConflicts: s,
          fileResults: o
        } = await this._getFilePatchesToApplyWithoutComposer(e),
        a = s.length > 0 ? "conflicts" : n ? "hasOtherApplied" : null,
        c = a === "hasOtherApplied",
        l = c ? this._getOtherAppliedBestOfNComposerIds(r).length : 0,
        u = c && l > 1 ? "Undo All & Apply" : "Undo & Apply";
      if (a === null) return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "merge"
      };
      const h = this.composerDataService.getRootHandle(t),
        p = h ? this.composerDataService.getComposerData(h) : void 0,
        g = p?.composerId,
        f = c ? void 0 : g ? `composer_apply_changes_pref_${g}` : void 0;
      let v = c ? void 0 : p?.overwriteModalChoice,
        b = v;
      if (v === void 0) {
        const E = [{
          message: a === "conflicts" ? `Your local changes conflict with agent changes in ${s.length} file${s.length > 1 ? "s" : ""}.` : "Do you want to keep changes from the other agent(s)?"
        }];
        c && E.push({
          message: `${u} will undo all previously applied chats before applying this one.`
        });
        const x = await this.prettyDialogService.openDialog({
          title: a === "conflicts" ? "Merge Conflicts Detected" : "Another agent's changes have been applied",
          width: "420px",
          message: E,
          primaryButton: c ? {
            id: "undo_apply",
            label: u,
            hoverTooltip: "Undo other applied chats before applying this one."
          } : {
            id: "merge",
            label: "Merge manually",
            hoverTooltip: "Apply all agent changes, then review and resolve conflicts manually in the editor."
          },
          extraButtons: c ? [{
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
        if (c && x === "undo_apply") try {
          await this._undoOtherAppliedBestOfNComposers(r), v = "merge", b = "undo_apply";
        } catch (A) {
          const M = A instanceof Error ? A.message : String(A);
          this._notificationService?.notify?.({
            severity: _i.Error,
            message: `${u} failed: ${M}`
          }), v = "cancel", b = "cancel";
        } else x === "merge" || x === "overwrite" || x === "stash" || x === "cancel" ? (v = x, b = x) : (this._composerLogService.error("Invalid choice from dialog", x), v = "merge", b = "merge");
      }
      if (h && v !== "cancel" && f) {
        const w = this.reactiveStorageService.applicationUserPersistentStorage.dialogDontAskAgainPreferences || {};
        (f ? !!w[f] : !1) && (this.analyticsService.trackEvent("git_worktree.apply_to_main.preference_saved", {
          modelName: r.modelConfig.modelName,
          choice: v
        }), this.composerDataService.updateComposerDataSetStore(h, x => {
          x("overwriteModalChoice", v);
        }));
      }
      const y = w => {
        const E = w === "undo_apply" ? "undo_and_apply" : w;
        this.analyticsService.trackEvent("git_worktree.apply_to_main.modal_choice", {
          modelName: r.modelConfig.modelName,
          choice: E
        });
      };
      if (!v || v === "cancel") return y(b ?? "cancel"), {
        filesWithConflicts: s,
        fileResults: o,
        choice: "cancel"
      };
      if (v === "stash") {
        y(b ?? "stash");
        try {
          await this.commandService.executeCommand("git.stashIncludeUntracked");
          const {
            filesWithConflicts: w,
            fileResults: E
          } = await this._getFilePatchesToApplyWithoutComposer(e);
          return {
            filesWithConflicts: w,
            fileResults: E,
            choice: "merge"
          };
        } catch (w) {
          return this._notificationService.error(`Failed to stash changes: ${w.message}`), {
            filesWithConflicts: s,
            fileResults: o,
            choice: "cancel"
          };
        }
      } else return v === "overwrite" ? (this.logService.info("Overwriting local changes in files with merge conflicts"), y(b ?? "overwrite"), {
        filesWithConflicts: s,
        fileResults: o,
        choice: "overwrite"
      }) : (y(b ?? "merge"), {
        filesWithConflicts: s,
        fileResults: o,
        choice: "merge"
      });
    }