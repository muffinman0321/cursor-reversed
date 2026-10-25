async openBackgroundComposerAsChat(t, e) {
      if (!t) return;
      const n = e?.targetGroup;
      console.log("[backgroundComposerService] opening background composer as chat", t);
      let i = this.backgroundComposerDataService.data.backgroundComposers.find(c => c.bcId === t);
      if (!i) {
        this.structuredLogService.info("background_composer", "Cloud Agent metadata missing from local store before open-as-chat", {
          bcId: t,
          reason: "bc_missing_local_cache_initial"
        });
        try {
          await this.loadSelectedBackgroundComposer(t), this.structuredLogService.info("background_composer", "Hydrated Cloud Agent metadata before open-as-chat", {
            bcId: t,
            reason: "bc_missing_local_cache_hydrated"
          });
        } catch (c) {
          this.structuredLogService.warn("background_composer", "Failed to hydrate Cloud Agent metadata before open-as-chat", {
            bcId: t,
            reason: "bc_missing_local_cache_hydration_failed",
            error: c
          });
        }
        i = this.backgroundComposerDataService.data.backgroundComposers.find(c => c.bcId === t);
      }
      const r = i?.name || i?.branchName || Xqe,
        s = i?.modelDetails;
      let o = i?.promptGroupId ? this.backgroundComposerDataService.data.backgroundComposers.filter(c => c.promptGroupId === i.promptGroupId).sort((c, u) => c.createdAt - u.createdAt) : [i].filter(c => c !== void 0);
      if (o.length === 0) {
        this.structuredLogService.warn("background_composer", "Cloud Agent metadata still missing after hydration during open-as-chat", {
          bcId: t,
          reason: "bc_missing_after_hydration"
        }), this.notificationService.warn("Cloud Agent data is still loading. Please try opening this agent again.");
        return;
      }
      if (o.length > 1) try {
        o = await Xot(o, async c => {
          const u = await this.getBackgroundComposerInfo(c.bcId);
          return {
            ...c,
            modelDetails: u.modelDetails
          };
        }, {
          max: 8
        });
      } catch (c) {
        console.error("[openBackgroundComposerAsChat] Failed to fetch model details:", c);
      }
      for (const c of o) this.aiService.backgroundComposerClient().then(u => u.markBackgroundComposerRead({
        bcId: c.bcId
      })).catch(() => {}), this.backgroundComposerDataService.setData("backgroundComposers", u => u.bcId === c.bcId, "isUnread", !1);
      const a = o[0],
        l = a.bcId;
      try {
        let c = this.composerDataService.scanAllComposersForBackgroundAgentId(l);
        if (!c && l !== t && (c = this.composerDataService.scanAllComposersForBackgroundAgentId(t)), c) {
          const p = this.composerDataService.getHandleIfLoaded(c),
            f = p ? this.composerDataService.getComposerData(p) : void 0;
          if (f?.isBestOfNSubcomposer && f.subagentInfo?.parentComposerId) {
            const g = f.subagentInfo.parentComposerId;
            await this.composerService.openComposer(g, {
              openInNewTab: !1,
              targetGroup: n
            });
            const _ = this.composerDataService.getHandleIfLoaded(g);
            _ && (this.composerDataService.updateComposerDataSetStore(_, b => b("selectedSubComposerId", void 0)), this.composerChatService.startBackgroundAgentAttachment({
              bcId: l,
              composerId: g,
              shouldSetRunningStatus: !1
            }));
          } else this.structuredLogService.info("background_composer", "Found existing composer for bcId", {
            primaryBcId: l,
            composerId: c
          }), await this.composerService.openComposer(c, {
            openInNewTab: !1,
            targetGroup: n
          });
          return;
        }
        let u = a?.kickoffMessageId;
        if (u === void 0 && a?.agentSessionId) {
          const p = this.composerDataService.allComposersData.allComposers?.find(f => f.agentSessionId === a.agentSessionId && f.createdFromBackgroundAgent?.kickoffMessageId !== void 0);
          p?.createdFromBackgroundAgent?.kickoffMessageId !== void 0 && (u = p.createdFromBackgroundAgent.kickoffMessageId);
        }
        const d = o.length > 1 && a.modelDetails ? a.modelDetails : s,
          h = await this.composerService.createComposer({
            unifiedMode: "agent",
            openInNewTab: !0,
            targetGroup: n,
            partialState: {
              createdFromBackgroundAgent: {
                bcId: l,
                shouldStreamMessages: !0,
                kickoffMessageId: u
              },
              name: r,
              ...(d && {
                modelDetails: d
              }),
              createdAt: a?.createdAt,
              lastUpdatedAt: a?.updatedAt ?? a?.createdAt,
              isSpec: !1,
              subagentInfo: void 0
            }
          });
        if (h?.composerId) {
          const p = h.weakHandle,
            f = o.length > 1 && a.modelDetails ? a.modelDetails : d;
          f && this.modelConfigService.setModelConfigForComposer(p, {
            modelName: f.modelName ?? "default",
            maxMode: f.maxMode ?? !1
          });
          const g = await this.createSubComposersForGroup(o, h.composerId, r);
          g.length > 0 && this.composerDataService.updateComposerDataSetStore(p, _ => {
            _("subComposerIds", g.map(b => b.composerId)), _("isBestOfNParent", !0);
          }), await this.composerService.openComposer(h.composerId, {
            openInNewTab: !1,
            targetGroup: n
          }), this.composerChatService.startBackgroundAgentAttachment({
            bcId: l,
            composerId: h.composerId,
            shouldSetRunningStatus: !1
          });
        }
      } catch (c) {
        try {
          this.notificationService.info("Failed to open Cloud Agent as chat");
        } catch {}
        this.structuredLogService.error("background_composer", "Failed to open Cloud Agent as chat", c);
      }
    }
    async focusEditor() {
      this.editorService.activeEditorPane?.focus();
    }
    async focusWindowForBcId(t) {
      const e = await this.nativeHostService.getWindowInWindows(),
        n = t.bcId === "root" ? e.find(i => i.isRoot) : e.find(i => i.remoteAuthority && v2(i.remoteAuthority) === t.bcId);
      n && (await this.nativeHostService.focusWindow({
        targetWindowId: n.windowId,
        webContents: !0
      }), t.alsoCallAction && (await this.nativeHostService.runActionInWindow({
        windowId: n.windowId,
        actionId: t.alsoCallAction,
        args: {}
      })));
    }
    markBcAsReadOnOpen(t) {
      const e = this.backgroundComposerDataService.data.backgroundComposers.find(n => n.bcId === t);
      e && e.isUnread && this.markBcAsRead(t);
    }
    async showWindowForBcId(t) {
      const e = this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === t.bcId);
      if (t.bcId !== "root" && e === void 0) throw new Error(`Background composer ${t.bcId} not found`);
      if (e && !e.hasStartedVm) return {};
      t.bcId !== "root" && this.markBcAsReadOnOpen(t.bcId), this.backgroundComposerDataService.savePersistentData(), this.backgroundComposerDataService.saveWorkspacePersistentData();
      const i = (await this.nativeHostService.getWindowInWindows()).find(r => r.isRoot);
      if (t.bcId === "root") {
        if (i === void 0) throw new Error("No root window found");
        return await this.nativeHostService.showWindowInWindow({
          windowId: i.windowId
        }), t.skipFullScreenBcIdClear || this.backgroundComposerDataService.setData("fullScreenWindowBcId", void 0), {};
      } else {
        const r = await this.openWindowForBcId({
          bcId: t.bcId,
          forceDisableWindowInWindow: t.forceDisableWindowInWindow
        });
        return t.doNotFocus || (await this.nativeHostService.focusWindow({
          targetWindowId: r.windowId,
          webContents: !0
        })), {
          windowId: r.windowId,
          isExternal: !0
        };
      }
    }
    async openWindow(t, e) {
      return this.nativeHostService.openWindow(t, e);
    }
    async openWindowForBcId(t) {
      const e = this.backgroundComposerDataService.data.backgroundComposers.find(o => o.bcId === t.bcId);
      if (!e) throw new Error(`Background composer ${t.bcId} not found`);
      let n = e.workspaceRootPath;
      n.length === 0 && (n = k8);
      const r = (await this.nativeHostService.getWindows({
        includeAuxiliaryWindows: !1
      })).find(o => o.remoteAuthority && v2(o.remoteAuthority) === t.bcId);
      if (r) if (r.parentWindowId !== void 0) await this.nativeHostService.closeWindowNoFallback({
        targetWindowId: r.id
      });else return {
        windowId: r.id,
        parentWindowId: void 0
      };
      if (!n.startsWith("/")) throw new Error(`Workspace root path ${n} is not absolute`);
      const s = await this.nativeHostService.openWindow([{
        folderUri: st.parse(`vscode-remote://background-composer+${t.bcId}${n}`)
      }], {
        forceNewWindow: !0
      });
      return this._onDidLoadBcWindow.fire({
        bcId: t.bcId,
        windowId: s[0].windowId
      }), {
        windowId: s[0].windowId,
        parentWindowId: s[0].parentWindowId
      };
    }
    cleanupBackgroundAgentView() {
      const t = Ui.as(uC.ViewContainersRegistry),
        e = Ui.as(uC.ViewsRegistry),
        n = t.get(zof);
      if (n) {
        const i = e.getViews(n);
        i.length > 0 && e.deregisterViews(i, n), t.deregisterViewContainer(n), console.log("Cleaned up Background Agent view container in non-BC window");
      }
    }
    dispose() {
      this._repoReadyCache = void 0, this._pendingCacheRefresh = !1, this._isRefreshingCache = !1, this._repoReadyWatchers.dispose(), this._autoRefreshInWindowBackgroundComposerPromise = void 0, this._refreshInWindowBackgroundComposerDiffsPromise = void 0, this._recentBranchFetches.clear();
      for (const t of this._languageServerPreloadRefs.values()) try {
        t.ref.dispose();
      } catch {}
      this._languageServerPreloadRefs.clear(), super.dispose();
    }
    async runActionInWindow(t) {
      await this.nativeHostService.runActionInWindow(t);
    }
    async applyChangesFromBgAgent(t, e) {
      try {
        const n = this.backgroundComposerDataService.data.backgroundComposers.find(_ => _.bcId === t);
        if (!n) {
          this.notificationService.error("Cloud Agent data not found");
          return;
        }
        const i = n.baseBranch;
        i || console.warn("Cloud Agent base branch not found, not checking for possible incompatibilities");
        const r = await this.aiService.backgroundComposerClient(),
          [s, o] = await this.progressService.withProgress({
            location: 15,
            title: "Loading cloud agent data...",
            cancellable: !1
          }, async () => {
            const _ = (async () => {
                const y = performance.now(),
                  S = n.diffChangesHash,
                  k = S !== void 0 ? await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(n.bcId) : void 0;
                if (S && k?.detailedDiff && k.diffChangesHash === S) {
                  const I = performance.now() - y;
                  return console.debug("[bgComposer] applyChangesFromBgAgent using cached getOptimizedDiffDetails (no server round trip), timing:", I), new rCi({
                    diff: k.detailedDiff.diff,
                    submoduleDiffs: k.detailedDiff.submoduleDiffs
                  });
                } else console.info("[bgComposer] applyChangesFromBgAgent was not able to use cached changes, fetching from server. currentHash:", S, "cachedHash:", k?.diffChangesHash);
                const w = await r.getOptimizedDiffDetails(new CIn({
                    bcId: n.bcId
                  })),
                  T = performance.now() - y;
                return console.debug("[bgComposer] applyChangesFromBgAgent getOptimizedDiffDetails from server, timing:", T), w;
              })(),
              b = (async () => {
                const y = performance.now(),
                  S = await this.gitContextService.getCurrentBranch(),
                  k = performance.now() - y;
                return console.debug("[bgComposer] applyChangesFromBgAgent getCurrentBranch timing:", k), S;
              })();
            return Promise.all([_, b]);
          });
        if (lhv(s)) {
          this.notificationService.warn(lAs);
          return;
        }
        const a = await this._assembleFilesWithDiffs({
          optimizedDiffDetails: s,
          goBack: e?.goBack,
          currentLocalBranch: o,
          baseBranch: i
        });
        if (a === void 0) {
          console.warn("[debug-apply] No files with content found, not applying diffs");
          return;
        }
        const l = this.getForegroundComposerIdForBc(t),
          c = l !== void 0 ? await this.composerDataService.getComposerHandleById(l) : void 0,
          u = c ? this._hasAppliedInBestOfNGroup(c) : !1,
          {
            choice: d,
            filesWithConflicts: h,
            fileResults: p
          } = await this._getFilePatchesWithMergeConflictDialog(a, c, u, e?.goBack);
        if (d === "cancel") return;
        const g = (await Xot(p, async _ => {
          if (_.isDeleted) {
            try {
              if (await this.fileService.exists(_.uri)) return await this.fileService.del(_.uri, {
                recursive: !1
              }), {
                uri: _.uri,
                workspaceUri: _.uri,
                originalContent: _.originalContent ?? "",
                newContent: ""
              };
            } catch (b) {
              console.warn(`Error deleting file ${_.uri.toString()}:`, b);
            }
            return Promise.resolve(void 0);
          } else {
            if (d === "overwrite" && (_.hasConflicts || u) && _.finalContent !== void 0) return await this.fileService.writeFile(_.uri, Ar.fromString(_.finalContent)), {
              uri: _.uri,
              workspaceUri: _.uri,
              originalContent: _.originalContent ?? "",
              newContent: _.finalContent
            };
            if (_.patchedContent !== void 0) return await this.fileService.writeFile(_.uri, Ar.fromString(_.patchedContent)), {
              uri: _.uri,
              workspaceUri: _.uri,
              originalContent: _.originalContent ?? "",
              newContent: _.patchedContent
            };
          }
          return Promise.resolve(void 0);
        }, {
          max: 4
        })).filter(_ => _ !== void 0);
        if (d !== "overwrite" && (await this._handleOpenFilesWithMergeConflicts(h)), c !== void 0) {
          this.composerDataService.updateComposerDataSetStore(c, S => {
            S("appliedDiffs", g), S("applied", !0);
          });
          const _ = c.data.modelConfig?.modelName,
            b = c.data.isBestOfNSubcomposer && c.data.subagentInfo?.parentComposerId,
            y = c.data.isBestOfNParent && _?.includes(",");
          if (b || y) {
            const S = b ? _ : _?.split(",").map(k => k.trim()).filter(k => k.length > 0)[0];
            if (S && !S.includes(",")) if (b) {
              const k = await this.composerDataService.getComposerHandleById(c.data.subagentInfo.parentComposerId);
              k && this.modelConfigService.setModelConfigForComposer(k, {
                modelName: S
              });
            } else this.modelConfigService.setModelConfigForComposer(c, {
              modelName: S
            });
          }
        } else console.warn("No composer handle found to store applied diffs for undo.");
        if (console.log(`Successfully applied ${g.length} file(s) to workspace`), c !== void 0) {
          const _ = this.composerService.getBackgroundAgentMetadata(c);
          this.telemService.recordCppSessionEvent({
            case: "worktreeEvent",
            event: {
              eventType: gvn.APPLY_TO_MAIN,
              modelName: c.data.modelConfig.modelName,
              bestOfNGroupId: _.bestOfNGroupId,
              allWorktreePaths: [],
              appliedWorktreePath: void 0,
              worktreeComposerMappings: [],
              backgroundAgentComposerMappings: _.backgroundAgentComposerMappings,
              appliedComposerId: c.data.composerId
            }
          });
        }
        if (a.length > 0) {
          const _ = a[0];
          _ && !_.isDeleted && (await this.openerService.open(_.path), this.revealFirstChangeInFile(_.path));
        }
      } catch (n) {
        console.error("Failed to apply diffs from Cloud Agent:", n), this.notificationService.error(`Failed to apply diffs from Cloud Agent: ${n.message}`);
      }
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
      const e = t.isBestOfNSubcomposer ? t.subagentInfo?.parentComposerId : t.composerId;
      if (!e) return [];
      const n = new Set(),
        i = s => {
          if (n.add(s.composerId), s.subComposerIds) for (const o of s.subComposerIds) {
            const a = this.composerDataService.getHandleIfLoaded(o);
            (a ? this.composerDataService.getComposerData(a) : void 0) && n.add(o);
          }
        };
      if (t.composerId === e) i(t);else {
        const s = this.composerDataService.getHandleIfLoaded(e),
          o = s ? this.composerDataService.getComposerData(s) : void 0;
        if (o) i(o);else if (i(t), t.isBestOfNSubcomposer && t.subagentInfo?.parentComposerId) {
          const a = this.composerDataService.getHandleIfLoaded(t.subagentInfo.parentComposerId),
            l = a ? this.composerDataService.getComposerData(a) : void 0;
          l && i(l);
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
        await this.composerService.undoAllAppliedChanges(n);
      } catch (i) {
        const r = this.composerDataService.getHandleIfLoaded(n),
          s = r ? this.composerDataService.getComposerData(r) : void 0,
          o = s?.name?.trim() ? s.name : n,
          a = i instanceof Error ? i.message : String(i);
        throw new Error(`Undo failed for "${o}": ${a}`);
      }
    }
    async _getFilePatchesWithMergeConflictDialog(t, e, n, i) {
      const r = e ? this.composerDataService.getComposerData(e) : void 0,
        {
          filesWithConflicts: s,
          fileResults: o
        } = await this._getFilePatchesToApplyWithoutComposer(t),
        a = s.length > 0 ? "conflicts" : n ? "hasOtherApplied" : null,
        l = a === "hasOtherApplied";
      if (a === null) return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "merge"
      };
      const c = e ? this.composerDataService.getRootHandle(e) : void 0,
        u = c ? this.composerDataService.getComposerData(c) : void 0,
        d = u?.composerId,
        h = l ? void 0 : d ? `composer_apply_changes_pref_${d}` : void 0;
      let p = l ? void 0 : u?.overwriteModalChoice,
        f = p;
      if (p === void 0) {
        const _ = [{
          message: a === "conflicts" ? `Your local changes conflict with agent changes in ${s.length} file${s.length > 1 ? "s" : ""}.` : "Do you want to keep changes from the other agent(s)?"
        }];
        l && _.push({
          message: "Undo & Apply will undo all previously applied chats before applying this one."
        });
        const b = await this.prettyDialogService.openDialog({
          title: a === "conflicts" ? "Merge Conflicts Detected" : "Another agent's changes have been applied",
          message: _,
          primaryButton: l ? {
            id: "undo_apply",
            label: "Undo & Apply",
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
          dialogKey: h,
          shouldShowDontAskAgain: h !== void 0,
          dontAskAgainLabel: "Don't show again for this agent."
        });
        if (l && b === "undo_apply") try {
          r ? (await this._undoOtherAppliedBestOfNComposers(r), p = "merge", f = "undo_apply") : (console.error("Undo & Apply selected but no composer provided"), p = "cancel", f = "cancel");
        } catch (y) {
          const S = y instanceof Error ? y.message : String(y);
          this.notificationService.notify({
            severity: ii.Error,
            message: `Undo & Apply failed: ${S}`
          }), p = "cancel", f = "cancel";
        } else b === "merge" || b === "overwrite" || b === "stash" || b === "cancel" ? (p = b, f = b) : (console.error("Invalid choice from dialog", b), p = "merge", f = "merge");
      }
      if (c && p !== "cancel" && h && (this.reactiveStorageService.applicationUserPersistentStorage.dialogDontAskAgainPreferences || {})[h] && this.composerDataService.updateComposerDataSetStore(c, b => {
        b("overwriteModalChoice", p);
      }), !p || p === "cancel") return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "cancel"
      };
      if (p === "overwrite") return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "overwrite"
      };
      if (p === "stash") try {
        await this.progressService.withProgress({
          location: 15,
          title: "Stashing changes...",
          cancellable: !1
        }, async () => {
          await this.commandService.executeCommand("git.stashIncludeUntracked");
        });
        const {
          filesWithConflicts: g,
          fileResults: _
        } = await this._getFilePatchesToApplyWithoutComposer(t);
        return {
          filesWithConflicts: g,
          fileResults: _,
          choice: "merge"
        };
      } catch (g) {
        return this.notificationService.error(`Failed to stash changes: ${g.message}`), {
          filesWithConflicts: s,
          fileResults: o,
          choice: "cancel"
        };
      }
      return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "merge"
      };
    }
    async _handleOpenFilesWithMergeConflicts(t) {
      if (t.length > 0) {
        for (const {
          uri: r,
          content: s,
          isDeleted: o
        } of t) {
          if (o) continue;
          const a = s.indexOf("<<<<<<< "),
            l = s.indexOf("======="),
            c = s.indexOf(">>>>>>> "),
            u = Math.min(a, l, c),
            d = PZ(r, {
              startColumn: 1,
              startLineNumber: u,
              endColumn: 1,
              endLineNumber: u
            });
          await this.openerService.open(d);
        }
        const e = t.length,
          i = `${e} ${e === 1 ? "file" : "files"} have merge conflicts that need manual resolution. The conflict markers show:
\u2022 "Current (Your changes)" - your local changes
\u2022 "Incoming (Cloud Agent changes)" - the AI's suggested changes`;
        this.notificationService.notify({
          severity: ii.Warning,
          message: i
        });
      }
    }
    async _doesFileHaveLocalChanges(t, e, n) {
      return this.textFileService.isDirty(t) ? !0 : n.some(s => s === e);
    }
    async _getFilePatchesToApplyWithoutComposer(t) {
      t.length > 0 && t.some(s => !s.isDeleted) && (await this.gitContextService.waitForGitContextProvider());
      const e = [],
        n = [];
      let i;
      t.some(s => s.isDeleted) && (i = await this.gitContextService.getGitDiff());
      const r = i?.map(s => s.to || s.from).filter(s => s !== void 0) || [];
      return await OCi(t, async s => {
        const o = s.path;
        if (s.isDeleted) {
          const a = await this._doesFileHaveLocalChanges(o, s.relativePath, r);
          a && e.push({
            uri: o,
            isDeleted: !0,
            content: s.originalContent ?? ""
          }), n.push({
            uri: o,
            isDeleted: !0,
            isNew: !1,
            hasConflicts: a
          });
        } else {
          const a = await this._createPatchForFileWithoutComposer(s);
          a.hasConflicts && a.content && e.push({
            uri: o,
            content: a.content
          }), n.push({
            uri: o,
            patchedContent: a.patchedContent,
            originalContent: a.originalContent,
            finalContent: a.finalContent,
            isDeleted: !1,
            isNew: s.isNew,
            hasConflicts: a.hasConflicts
          });
        }
      }, {
        max: 8
      }), {
        filesWithConflicts: e,
        fileResults: n
      };
    }
    async _assembleFilesWithDiffs({
      baseBranch: t,
      optimizedDiffDetails: e,
      currentLocalBranch: n,
      goBack: i
    }) {
      let r = [];
      if (!e) throw new Error("No diff details found");
      const s = [];
      for (const l of e.diff?.diffs || []) s.push({
        diff: l
      });
      for (const l of e.submoduleDiffs || []) if (!l.errored && l.diff?.diffs) for (const c of l.diff.diffs) s.push({
        diff: c,
        submodulePath: l.relativePath
      });
      let o = !0;
      const a = t !== void 0 ? t.replace(/^origin\//, "") : void 0;
      if (!(a !== void 0 && n !== a && (o = await this.showBranchCheckoutPrompt(n, a, i), !o))) return r = s.map(({
        diff: l,
        submodulePath: c
      }) => {
        const u = l.to !== "/dev/null" ? l.to : l.from,
          d = c ? Cd.join(c, u) : u;
        let h = this.stripWorkspacePrefix(d);
        h.startsWith("/") && (h = h.slice(1));
        const p = this.workspaceContextService.resolveRelativePath(h);
        if (!p) return console.warn("Unable to resolve file path:", h), null;
        const f = l.to === "/dev/null" && l.from !== "/dev/null",
          g = l.from === "/dev/null" && l.to !== "/dev/null";
        return {
          path: p,
          isDeleted: f,
          relativePath: h,
          isNew: g,
          originalContent: l.beforeFileContents || "",
          finalContent: l.afterFileContents || ""
        };
      }).filter(l => l !== null), r;
    }
    async showBranchCheckoutPrompt(t, e, n) {
      if (t !== e) {
        const i = [{
            label: `Checkout ${e}`,
            description: "Recommended to ensure correct base for changes"
          }, {
            label: "Ignore branch difference",
            description: "Proceed anyway (changes might not apply correctly)"
          }, {
            label: "Cancel",
            description: "Abort the operation"
          }],
          r = await this.quickInputService.pick(i, {
            placeHolder: `Current branch does not match background agent base branch ${e}`,
            canPickMany: !1,
            goBack: n
          });
        if (!r || r.label === "Cancel") return !1;
        if (r.label.startsWith("Checkout")) {
          const s = await this.gitContextService.getGitDiff();
          if (s && s.length > 0) {
            const o = [{
                label: "Stash changes",
                description: "Save your changes and restore them later"
              }, {
                label: "Cancel",
                description: "Abort the operation"
              }],
              a = await this.quickInputService.pick(o, {
                placeHolder: "You have unstaged changes that need to be stashed before checkout",
                canPickMany: !1,
                goBack: () => this.showBranchCheckoutPrompt(t, e, n)
              });
            if (!a || a.label === "Cancel") return !1;
            try {
              await this.progressService.withProgress({
                location: 15,
                title: "Stashing changes...",
                cancellable: !1
              }, async () => {
                await this.commandService.executeCommand("git.stash");
              });
            } catch (l) {
              return this.notificationService.error(`Failed to stash changes: ${l.message}`), !1;
            }
          }
          try {
            await this.progressService.withProgress({
              location: 15,
              title: `Checking out branch ${e}...`,
              cancellable: !1
            }, async () => {
              await this.gitContextService.checkoutAndFastForward(e);
            });
          } catch (o) {
            return this.notificationService.error(`Failed to checkout branch: ${o.message}`), !1;
          }
        }
      } else {
        const i = await this.gitContextService.getGitDiff();
        if (i && i.length > 0) return this.notificationService.notify({
          severity: ii.Warning,
          message: "You have unstaged changes that may be affected by the incoming changes from the background agent.",
          actions: {
            primary: [new rl("dismiss", "Dismiss", void 0, !0, () => {})]
          }
        }), !0;
      }
      return !0;
    }
    async getMainWindowInWindow() {
      return (await this.nativeHostService.getWindowInWindows()).find(e => e.isRoot);
    }
    async getExtensionsToIncludeInDevContainer() {
      return (await this.extensionManagementService.getInstalled()).filter(i => this.extensionEnablementService.isEnabled(i) && !i.isBuiltin && this.extensionManifestPropertiesService.canExecuteOnWorkspace(i.manifest) && !this.extensionManifestPropertiesService.prefersExecuteOnUI(i.manifest)).map(i => i.identifier.id);
    }
    async generateDevContainerStartingPoint(t) {
      const e = await this.getExtensionsToIncludeInDevContainer(),
        n = this.getAvailableRemotes(),
        i = t.remote ?? n.preferred;
      if (!i) throw new Error("No remote found");
      const r = await this.getCursorServerCommit(),
        {
          ref: s,
          applyPatch: o
        } = await (async () => ({
          ref: t.gitState.autoBranch ? t.gitState.ref : t.gitState.continueRef,
          applyPatch: void 0
        }))(),
        a = {
          url: i.url,
          ref: s,
          gitDiffToApply: o,
          cursorServerCommit: r ?? "",
          userExtensions: e,
          dontAllowReadingEnvironmentJsonFromDatabase: this.backgroundComposerDataService.data.hasEnvironmentJsonOnDisk ?? !1,
          skipBuildCaches: this.backgroundComposerDataService.data.skipBuildCaches ?? !1,
          environmentJsonOverride: "",
          startingRefs: []
        };
      return new Got(a);
    }
    setupAutoRefreshTimer() {
      this._store.isDisposed || this._armListRefreshPoller();
    }
    _computeListRefreshFocusedIntervalMs() {
      const e = (this.backgroundComposerDataService.data.backgroundComposers || []).length > 0;
      return this.backgroundComposerDataService.data.hasFetchedInitialBackgroundComposers === !0 ? e ? u$x : d$x : c$x;
    }
    _isListRefreshFocusAwareGateOn() {
      return this.experimentService.checkFeatureGate("background_composer_list_focus_aware_poll", {
        disableExposureLog: !0
      });
    }
    _nowMs() {
      return Date.now();
    }
    _listRefreshErrorBackoffMs(t) {
      return $fl(t, {
        defaultDelayMs: rIi,
        nowMs: this._nowMs()
      });
    }
    _unfocusedListRefreshIntervalMs(t) {
      return this._isListRefreshFocusAwareGateOn() ? t * h$x : t;
    }
    _exposeListRefreshFocusGateIfNeeded() {
      this._didExposeListRefreshFocusGate || (this._didExposeListRefreshFocusGate = !0, this.experimentService.checkFeatureGate("background_composer_list_focus_aware_poll", {
        disableExposureLog: !1
      }));
    }
    _createListRefreshPoller() {
      const t = this._computeListRefreshFocusedIntervalMs(),
        e = this._unfocusedListRefreshIntervalMs(t);
      return new pX(n => this._listRefreshTick(n), {
        focusedIntervalMs: t,
        unfocusedIntervalMs: e,
        maxIntervalMs: e,
        focus: this.hostService,
        context: al(),
        getErrorBackoffMs: n => this._listRefreshErrorBackoffMs(n),
        onTickError: n => {
          zTt(n) && this.structuredLogService.warn("background_composer", "listBackgroundComposers rate limited (429), backing off poll", {
            delayMs: this._listRefreshErrorBackoffMs(n),
            focused: this.hostService.hasFocus
          });
        },
        isCancellation: n => Ra(n) || xP(n)
      });
    }
    async _listRefreshTick(t) {
      const e = this.hostService.hasFocus,
        n = this._computeListRefreshFocusedIntervalMs(),
        i = this._isListRefreshFocusAwareGateOn();
      this.structuredLogService.debug("background_composer", "listBackgroundComposers poll tick", {
        focused: e,
        focusedIntervalMs: n,
        unfocusedIntervalMs: this._unfocusedListRefreshIntervalMs(n),
        gateOn: i
      });
      try {
        await this.refreshBackgroundComposers(!0), this._listRefreshDeferRebindForRateLimit = !1;
      } catch (r) {
        throw this._listRefreshDeferRebindForRateLimit = zTt(r), r;
      } finally {
        this._store.isDisposed || (this.attemptUpdateOptimizedDiffDetailsTracker(), queueMicrotask(() => this._rebindListRefreshPollerIfNeeded()));
      }
    }
    _rebindListRefreshPollerIfNeeded() {
      if (this._store.isDisposed || this._listRefreshDeferRebindForRateLimit) return;
      const t = this._computeListRefreshFocusedIntervalMs(),
        e = this._unfocusedListRefreshIntervalMs(t);
      t === this._listRefreshFocusedIntervalMs && e === this._listRefreshUnfocusedIntervalMs || this._armListRefreshPoller();
    }
    _armListRefreshPoller() {
      if (this._store.isDisposed) return;
      this._listRefreshDeferRebindForRateLimit = !1;
      const t = this._computeListRefreshFocusedIntervalMs(),
        e = this._unfocusedListRefreshIntervalMs(t);
      this._listRefreshFocusedIntervalMs = t, this._listRefreshUnfocusedIntervalMs = e, this._exposeListRefreshFocusGateIfNeeded(), this.structuredLogService.debug("background_composer", "listBackgroundComposers poll armed", {
        focused: this.hostService.hasFocus,
        focusedIntervalMs: t,
        unfocusedIntervalMs: e,
        gateOn: this._isListRefreshFocusAwareGateOn()
      });
      const n = this._createListRefreshPoller();
      this._listRefreshPoller.value = n, n.notifyExternalTickCompleted(), n.resetBackoff(), n.start({
        immediate: !1
      });
    }