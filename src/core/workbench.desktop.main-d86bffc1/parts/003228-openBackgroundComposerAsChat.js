async openBackgroundComposerAsChat(e, t) {
      if (!e) return;
      const n = t?.targetGroup;
      console.log("[backgroundComposerService] opening background composer as chat", e);
      let i = this.backgroundComposerDataService.data.backgroundComposers.find(l => l.bcId === e);
      if (!i) {
        this.structuredLogService.info("background_composer", "Cloud Agent metadata missing from local store before open-as-chat", {
          bcId: e,
          reason: "bc_missing_local_cache_initial"
        });
        try {
          await this.loadSelectedBackgroundComposer(e), this.structuredLogService.info("background_composer", "Hydrated Cloud Agent metadata before open-as-chat", {
            bcId: e,
            reason: "bc_missing_local_cache_hydrated"
          });
        } catch (l) {
          this.structuredLogService.warn("background_composer", "Failed to hydrate Cloud Agent metadata before open-as-chat", {
            bcId: e,
            reason: "bc_missing_local_cache_hydration_failed",
            error: l
          });
        }
        i = this.backgroundComposerDataService.data.backgroundComposers.find(l => l.bcId === e);
      }
      const r = i?.name || i?.branchName || sNe,
        s = i?.modelDetails;
      let o = i?.promptGroupId ? this.backgroundComposerDataService.data.backgroundComposers.filter(l => l.promptGroupId === i.promptGroupId).sort((l, u) => l.createdAt - u.createdAt) : [i].filter(l => l !== void 0);
      if (o.length === 0) {
        this.structuredLogService.warn("background_composer", "Cloud Agent metadata still missing after hydration during open-as-chat", {
          bcId: e,
          reason: "bc_missing_after_hydration"
        }), this.notificationService.warn("Cloud Agent data is still loading. Please try opening this agent again.");
        return;
      }
      if (o.length > 1) try {
        o = await ACt(o, async l => {
          const u = await this.getBackgroundComposerInfo(l.bcId);
          return {
            ...l,
            modelDetails: u.modelDetails
          };
        }, {
          max: 8
        });
      } catch (l) {
        console.error("[openBackgroundComposerAsChat] Failed to fetch model details:", l);
      }
      for (const l of o) this.aiService.backgroundComposerClient().then(u => u.markBackgroundComposerRead({
        bcId: l.bcId
      })).catch(() => {}), this.backgroundComposerDataService.setData("backgroundComposers", u => u.bcId === l.bcId, "isUnread", !1);
      const a = o[0],
        c = a.bcId;
      try {
        let l = this.composerDataService.scanAllComposersForBackgroundAgentId(c);
        if (!l && c !== e && (l = this.composerDataService.scanAllComposersForBackgroundAgentId(e)), l) {
          const g = this.composerDataService.getHandleIfLoaded(l),
            f = g ? this.composerDataService.getComposerData(g) : void 0;
          if (f?.isBestOfNSubcomposer && f.subagentInfo?.parentComposerId) {
            const v = f.subagentInfo.parentComposerId;
            await this.composerService.openComposer(v, {
              openInNewTab: !1,
              targetGroup: n
            });
            const b = this.composerDataService.getHandleIfLoaded(v);
            b && (this.composerDataService.updateComposerDataSetStore(b, y => y("selectedSubComposerId", void 0)), this.composerChatService.startBackgroundAgentAttachment({
              bcId: c,
              composerId: v,
              shouldSetRunningStatus: !1
            }));
          } else this.structuredLogService.info("background_composer", "Found existing composer for bcId", {
            primaryBcId: c,
            composerId: l
          }), await this.composerService.openComposer(l, {
            openInNewTab: !1,
            targetGroup: n
          });
          return;
        }
        let u = a?.kickoffMessageId;
        if (u === void 0 && a?.agentSessionId) {
          const g = this.composerDataService.allComposersData.allComposers?.find(f => f.agentSessionId === a.agentSessionId && f.createdFromBackgroundAgent?.kickoffMessageId !== void 0);
          g?.createdFromBackgroundAgent?.kickoffMessageId !== void 0 && (u = g.createdFromBackgroundAgent.kickoffMessageId);
        }
        const h = o.length > 1 && a.modelDetails ? a.modelDetails : s,
          p = await this.composerService.createComposer({
            unifiedMode: "agent",
            openInNewTab: !0,
            targetGroup: n,
            partialState: {
              createdFromBackgroundAgent: {
                bcId: c,
                shouldStreamMessages: !0,
                kickoffMessageId: u
              },
              name: r,
              ...(h && {
                modelDetails: h
              }),
              createdAt: a?.createdAt,
              lastUpdatedAt: a?.updatedAt ?? a?.createdAt,
              isSpec: !1,
              subagentInfo: void 0
            }
          });
        if (p?.composerId) {
          const g = p.weakHandle,
            f = o.length > 1 && a.modelDetails ? a.modelDetails : h;
          f && this.modelConfigService.setModelConfigForComposer(g, {
            modelName: f.modelName ?? "default",
            maxMode: f.maxMode ?? !1
          });
          const v = await this.createSubComposersForGroup(o, p.composerId, r);
          v.length > 0 && this.composerDataService.updateComposerDataSetStore(g, b => {
            b("subComposerIds", v.map(y => y.composerId)), b("isBestOfNParent", !0);
          }), await this.composerService.openComposer(p.composerId, {
            openInNewTab: !1,
            targetGroup: n
          }), this.composerChatService.startBackgroundAgentAttachment({
            bcId: c,
            composerId: p.composerId,
            shouldSetRunningStatus: !1
          });
        }
      } catch (l) {
        try {
          this.notificationService.info("Failed to open Cloud Agent as chat");
        } catch {}
        this.structuredLogService.error("background_composer", "Failed to open Cloud Agent as chat", l);
      }
    }
    async focusEditor() {
      this.editorService.activeEditorPane?.focus();
    }
    async focusWindowForBcId(e) {
      const t = await this.nativeHostService.getWindowInWindows(),
        n = e.bcId === "root" ? t.find(i => i.isRoot) : t.find(i => i.remoteAuthority && yR(i.remoteAuthority) === e.bcId);
      n && (await this.nativeHostService.focusWindow({
        targetWindowId: n.windowId,
        webContents: !0
      }), e.alsoCallAction && (await this.nativeHostService.runActionInWindow({
        windowId: n.windowId,
        actionId: e.alsoCallAction,
        args: {}
      })));
    }
    markBcAsReadOnOpen(e) {
      const t = this.backgroundComposerDataService.data.backgroundComposers.find(n => n.bcId === e);
      t && t.isUnread && this.markBcAsRead(e);
    }
    async showWindowForBcId(e) {
      const t = this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === e.bcId);
      if (e.bcId !== "root" && t === void 0) throw new Error(`Background composer ${e.bcId} not found`);
      if (t && !t.hasStartedVm) return {};
      e.bcId !== "root" && this.markBcAsReadOnOpen(e.bcId), this.backgroundComposerDataService.savePersistentData(), this.backgroundComposerDataService.saveWorkspacePersistentData();
      const i = (await this.nativeHostService.getWindowInWindows()).find(r => r.isRoot);
      if (e.bcId === "root") {
        if (i === void 0) throw new Error("No root window found");
        return await this.nativeHostService.showWindowInWindow({
          windowId: i.windowId
        }), e.skipFullScreenBcIdClear || this.backgroundComposerDataService.setData("fullScreenWindowBcId", void 0), {};
      } else {
        const r = await this.openWindowForBcId({
          bcId: e.bcId,
          forceDisableWindowInWindow: e.forceDisableWindowInWindow
        });
        return e.doNotFocus || (await this.nativeHostService.focusWindow({
          targetWindowId: r.windowId,
          webContents: !0
        })), {
          windowId: r.windowId,
          isExternal: !0
        };
      }
    }
    async openWindow(e, t) {
      return this.nativeHostService.openWindow(e, t);
    }
    async openWindowForBcId(e) {
      const t = this.backgroundComposerDataService.data.backgroundComposers.find(o => o.bcId === e.bcId);
      if (!t) throw new Error(`Background composer ${e.bcId} not found`);
      let n = t.workspaceRootPath;
      n.length === 0 && (n = XU);
      const r = (await this.nativeHostService.getWindows({
        includeAuxiliaryWindows: !1
      })).find(o => o.remoteAuthority && yR(o.remoteAuthority) === e.bcId);
      if (r) if (r.parentWindowId !== void 0) await this.nativeHostService.closeWindowNoFallback({
        targetWindowId: r.id
      });else return {
        windowId: r.id,
        parentWindowId: void 0
      };
      if (!n.startsWith("/")) throw new Error(`Workspace root path ${n} is not absolute`);
      const s = await this.nativeHostService.openWindow([{
        folderUri: Ae.parse(`vscode-remote://background-composer+${e.bcId}${n}`)
      }], {
        forceNewWindow: !0
      });
      return this._onDidLoadBcWindow.fire({
        bcId: e.bcId,
        windowId: s[0].windowId
      }), {
        windowId: s[0].windowId,
        parentWindowId: s[0].parentWindowId
      };
    }
    cleanupBackgroundAgentView() {
      const e = yn.as(Am.ViewContainersRegistry),
        t = yn.as(Am.ViewsRegistry),
        n = e.get(tmh);
      if (n) {
        const i = t.getViews(n);
        i.length > 0 && t.deregisterViews(i, n), e.deregisterViewContainer(n), console.log("Cleaned up Background Agent view container in non-BC window");
      }
    }
    dispose() {
      this._repoReadyCache = void 0, this._pendingCacheRefresh = !1, this._isRefreshingCache = !1, this._repoReadyWatchers.dispose(), this._autoRefreshInWindowBackgroundComposerPromise = void 0, this._refreshInWindowBackgroundComposerDiffsPromise = void 0, this._recentBranchFetches.clear();
      for (const e of this._languageServerPreloadRefs.values()) try {
        e.ref.dispose();
      } catch {}
      this._languageServerPreloadRefs.clear(), super.dispose();
    }
    async runActionInWindow(e) {
      await this.nativeHostService.runActionInWindow(e);
    }
    async applyChangesFromBgAgent(e, t) {
      try {
        const n = this.backgroundComposerDataService.data.backgroundComposers.find(b => b.bcId === e);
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
            const b = (async () => {
                const w = performance.now(),
                  E = n.diffChangesHash,
                  x = E !== void 0 ? await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(n.bcId) : void 0;
                if (E && x?.detailedDiff && x.diffChangesHash === E) {
                  const D = performance.now() - w;
                  return console.debug("[bgComposer] applyChangesFromBgAgent using cached getOptimizedDiffDetails (no server round trip), timing:", D), new $On({
                    diff: x.detailedDiff.diff,
                    submoduleDiffs: x.detailedDiff.submoduleDiffs
                  });
                } else console.info("[bgComposer] applyChangesFromBgAgent was not able to use cached changes, fetching from server. currentHash:", E, "cachedHash:", x?.diffChangesHash);
                const A = await r.getOptimizedDiffDetails(new UOn({
                    bcId: n.bcId
                  })),
                  M = performance.now() - w;
                return console.debug("[bgComposer] applyChangesFromBgAgent getOptimizedDiffDetails from server, timing:", M), A;
              })(),
              y = (async () => {
                const w = performance.now(),
                  E = await this.gitContextService.getCurrentBranch(),
                  x = performance.now() - w;
                return console.debug("[bgComposer] applyChangesFromBgAgent getCurrentBranch timing:", x), E;
              })();
            return Promise.all([b, y]);
          });
        if (num(s)) {
          this.notificationService.warn(oda);
          return;
        }
        const a = await this._assembleFilesWithDiffs({
          optimizedDiffDetails: s,
          goBack: t?.goBack,
          currentLocalBranch: o,
          baseBranch: i
        });
        if (a === void 0) {
          console.warn("[debug-apply] No files with content found, not applying diffs");
          return;
        }
        const c = this.getForegroundComposerIdForBc(e),
          l = c !== void 0 ? await this.composerDataService.getComposerHandleById(c) : void 0,
          u = l ? this._hasAppliedInBestOfNGroup(l) : !1,
          {
            choice: h,
            filesWithConflicts: p,
            fileResults: g
          } = await this._getFilePatchesWithMergeConflictDialog(a, l, u, t?.goBack);
        if (h === "cancel") return;
        const v = (await ACt(g, async b => {
          if (b.isDeleted) {
            try {
              if (await this.fileService.exists(b.uri)) return await this.fileService.del(b.uri, {
                recursive: !1
              }), {
                uri: b.uri,
                workspaceUri: b.uri,
                originalContent: b.originalContent ?? "",
                newContent: ""
              };
            } catch (y) {
              console.warn(`Error deleting file ${b.uri.toString()}:`, y);
            }
            return Promise.resolve(void 0);
          } else {
            if (h === "overwrite" && (b.hasConflicts || u) && b.finalContent !== void 0) return await this.fileService.writeFile(b.uri, Ai.fromString(b.finalContent)), {
              uri: b.uri,
              workspaceUri: b.uri,
              originalContent: b.originalContent ?? "",
              newContent: b.finalContent
            };
            if (b.patchedContent !== void 0) return await this.fileService.writeFile(b.uri, Ai.fromString(b.patchedContent)), {
              uri: b.uri,
              workspaceUri: b.uri,
              originalContent: b.originalContent ?? "",
              newContent: b.patchedContent
            };
          }
          return Promise.resolve(void 0);
        }, {
          max: 4
        })).filter(b => b !== void 0);
        if (h !== "overwrite" && (await this._handleOpenFilesWithMergeConflicts(p)), l !== void 0) {
          this.composerDataService.updateComposerDataSetStore(l, E => {
            E("appliedDiffs", v), E("applied", !0);
          });
          const b = l.data.modelConfig?.modelName,
            y = l.data.isBestOfNSubcomposer && l.data.subagentInfo?.parentComposerId,
            w = l.data.isBestOfNParent && b?.includes(",");
          if (y || w) {
            const E = y ? b : b?.split(",").map(x => x.trim()).filter(x => x.length > 0)[0];
            if (E && !E.includes(",")) if (y) {
              const x = await this.composerDataService.getComposerHandleById(l.data.subagentInfo.parentComposerId);
              x && this.modelConfigService.setModelConfigForComposer(x, {
                modelName: E
              });
            } else this.modelConfigService.setModelConfigForComposer(l, {
              modelName: E
            });
          }
        } else console.warn("No composer handle found to store applied diffs for undo.");
        if (console.log(`Successfully applied ${v.length} file(s) to workspace`), l !== void 0) {
          const b = this.composerService.getBackgroundAgentMetadata(l);
          this.telemService.recordCppSessionEvent({
            case: "worktreeEvent",
            event: {
              eventType: tjt.APPLY_TO_MAIN,
              modelName: l.data.modelConfig.modelName,
              bestOfNGroupId: b.bestOfNGroupId,
              allWorktreePaths: [],
              appliedWorktreePath: void 0,
              worktreeComposerMappings: [],
              backgroundAgentComposerMappings: b.backgroundAgentComposerMappings,
              appliedComposerId: l.data.composerId
            }
          });
        }
        if (a.length > 0) {
          const b = a[0];
          b && !b.isDeleted && (await this.openerService.open(b.path), this.revealFirstChangeInFile(b.path));
        }
      } catch (n) {
        console.error("Failed to apply diffs from Cloud Agent:", n), this.notificationService.error(`Failed to apply diffs from Cloud Agent: ${n.message}`);
      }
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
      const t = e.isBestOfNSubcomposer ? e.subagentInfo?.parentComposerId : e.composerId;
      if (!t) return [];
      const n = new Set(),
        i = s => {
          if (n.add(s.composerId), s.subComposerIds) for (const o of s.subComposerIds) {
            const a = this.composerDataService.getHandleIfLoaded(o);
            (a ? this.composerDataService.getComposerData(a) : void 0) && n.add(o);
          }
        };
      if (e.composerId === t) i(e);else {
        const s = this.composerDataService.getHandleIfLoaded(t),
          o = s ? this.composerDataService.getComposerData(s) : void 0;
        if (o) i(o);else if (i(e), e.isBestOfNSubcomposer && e.subagentInfo?.parentComposerId) {
          const a = this.composerDataService.getHandleIfLoaded(e.subagentInfo.parentComposerId),
            c = a ? this.composerDataService.getComposerData(a) : void 0;
          c && i(c);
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
        await this.composerService.undoAllAppliedChanges(n);
      } catch (i) {
        const r = this.composerDataService.getHandleIfLoaded(n),
          s = r ? this.composerDataService.getComposerData(r) : void 0,
          o = s?.name?.trim() ? s.name : n,
          a = i instanceof Error ? i.message : String(i);
        throw new Error(`Undo failed for "${o}": ${a}`);
      }
    }
    async _getFilePatchesWithMergeConflictDialog(e, t, n, i) {
      const r = t ? this.composerDataService.getComposerData(t) : void 0,
        {
          filesWithConflicts: s,
          fileResults: o
        } = await this._getFilePatchesToApplyWithoutComposer(e),
        a = s.length > 0 ? "conflicts" : n ? "hasOtherApplied" : null,
        c = a === "hasOtherApplied";
      if (a === null) return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "merge"
      };
      const l = t ? this.composerDataService.getRootHandle(t) : void 0,
        u = l ? this.composerDataService.getComposerData(l) : void 0,
        h = u?.composerId,
        p = c ? void 0 : h ? `composer_apply_changes_pref_${h}` : void 0;
      let g = c ? void 0 : u?.overwriteModalChoice,
        f = g;
      if (g === void 0) {
        const b = [{
          message: a === "conflicts" ? `Your local changes conflict with agent changes in ${s.length} file${s.length > 1 ? "s" : ""}.` : "Do you want to keep changes from the other agent(s)?"
        }];
        c && b.push({
          message: "Undo & Apply will undo all previously applied chats before applying this one."
        });
        const y = await this.prettyDialogService.openDialog({
          title: a === "conflicts" ? "Merge Conflicts Detected" : "Another agent's changes have been applied",
          message: b,
          primaryButton: c ? {
            id: "undo_apply",
            label: "Undo & Apply",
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
          dialogKey: p,
          shouldShowDontAskAgain: p !== void 0,
          dontAskAgainLabel: "Don't show again for this agent."
        });
        if (c && y === "undo_apply") try {
          r ? (await this._undoOtherAppliedBestOfNComposers(r), g = "merge", f = "undo_apply") : (console.error("Undo & Apply selected but no composer provided"), g = "cancel", f = "cancel");
        } catch (w) {
          const E = w instanceof Error ? w.message : String(w);
          this.notificationService.notify({
            severity: _i.Error,
            message: `Undo & Apply failed: ${E}`
          }), g = "cancel", f = "cancel";
        } else y === "merge" || y === "overwrite" || y === "stash" || y === "cancel" ? (g = y, f = y) : (console.error("Invalid choice from dialog", y), g = "merge", f = "merge");
      }
      if (l && g !== "cancel" && p && (this.reactiveStorageService.applicationUserPersistentStorage.dialogDontAskAgainPreferences || {})[p] && this.composerDataService.updateComposerDataSetStore(l, y => {
        y("overwriteModalChoice", g);
      }), !g || g === "cancel") return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "cancel"
      };
      if (g === "overwrite") return {
        filesWithConflicts: s,
        fileResults: o,
        choice: "overwrite"
      };
      if (g === "stash") try {
        await this.progressService.withProgress({
          location: 15,
          title: "Stashing changes...",
          cancellable: !1
        }, async () => {
          await this.commandService.executeCommand("git.stashIncludeUntracked");
        });
        const {
          filesWithConflicts: v,
          fileResults: b
        } = await this._getFilePatchesToApplyWithoutComposer(e);
        return {
          filesWithConflicts: v,
          fileResults: b,
          choice: "merge"
        };
      } catch (v) {
        return this.notificationService.error(`Failed to stash changes: ${v.message}`), {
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
    async _handleOpenFilesWithMergeConflicts(e) {
      if (e.length > 0) {
        for (const {
          uri: r,
          content: s,
          isDeleted: o
        } of e) {
          if (o) continue;
          const a = s.indexOf("<<<<<<< "),
            c = s.indexOf("======="),
            l = s.indexOf(">>>>>>> "),
            u = Math.min(a, c, l),
            h = q3(r, {
              startColumn: 1,
              startLineNumber: u,
              endColumn: 1,
              endLineNumber: u
            });
          await this.openerService.open(h);
        }
        const t = e.length,
          i = `${t} ${t === 1 ? "file" : "files"} have merge conflicts that need manual resolution. The conflict markers show:
\u2022 "Current (Your changes)" - your local changes
\u2022 "Incoming (Cloud Agent changes)" - the AI's suggested changes`;
        this.notificationService.notify({
          severity: _i.Warning,
          message: i
        });
      }
    }
    async _doesFileHaveLocalChanges(e, t, n) {
      return this.textFileService.isDirty(e) ? !0 : n.some(s => s === t);
    }
    async _getFilePatchesToApplyWithoutComposer(e) {
      e.length > 0 && e.some(s => !s.isDeleted) && (await this.gitContextService.waitForGitContextProvider());
      const t = [],
        n = [];
      let i;
      e.some(s => s.isDeleted) && (i = await this.gitContextService.getGitDiff());
      const r = i?.map(s => s.to || s.from).filter(s => s !== void 0) || [];
      return await uFn(e, async s => {
        const o = s.path;
        if (s.isDeleted) {
          const a = await this._doesFileHaveLocalChanges(o, s.relativePath, r);
          a && t.push({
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
          a.hasConflicts && a.content && t.push({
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
        filesWithConflicts: t,
        fileResults: n
      };
    }
    async _assembleFilesWithDiffs({
      baseBranch: e,
      optimizedDiffDetails: t,
      currentLocalBranch: n,
      goBack: i
    }) {
      let r = [];
      if (!t) throw new Error("No diff details found");
      const s = [];
      for (const c of t.diff?.diffs || []) s.push({
        diff: c
      });
      for (const c of t.submoduleDiffs || []) if (!c.errored && c.diff?.diffs) for (const l of c.diff.diffs) s.push({
        diff: l,
        submodulePath: c.relativePath
      });
      let o = !0;
      const a = e !== void 0 ? e.replace(/^origin\//, "") : void 0;
      if (!(a !== void 0 && n !== a && (o = await this.showBranchCheckoutPrompt(n, a, i), !o))) return r = s.map(({
        diff: c,
        submodulePath: l
      }) => {
        const u = c.to !== "/dev/null" ? c.to : c.from,
          h = l ? su.join(l, u) : u;
        let p = this.stripWorkspacePrefix(h);
        p.startsWith("/") && (p = p.slice(1));
        const g = this.workspaceContextService.resolveRelativePath(p);
        if (!g) return console.warn("Unable to resolve file path:", p), null;
        const f = c.to === "/dev/null" && c.from !== "/dev/null",
          v = c.from === "/dev/null" && c.to !== "/dev/null";
        return {
          path: g,
          isDeleted: f,
          relativePath: p,
          isNew: v,
          originalContent: c.beforeFileContents || "",
          finalContent: c.afterFileContents || ""
        };
      }).filter(c => c !== null), r;
    }
    async showBranchCheckoutPrompt(e, t, n) {
      if (e !== t) {
        const i = [{
            label: `Checkout ${t}`,
            description: "Recommended to ensure correct base for changes"
          }, {
            label: "Ignore branch difference",
            description: "Proceed anyway (changes might not apply correctly)"
          }, {
            label: "Cancel",
            description: "Abort the operation"
          }],
          r = await this.quickInputService.pick(i, {
            placeHolder: `Current branch does not match background agent base branch ${t}`,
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
                goBack: () => this.showBranchCheckoutPrompt(e, t, n)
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
            } catch (c) {
              return this.notificationService.error(`Failed to stash changes: ${c.message}`), !1;
            }
          }
          try {
            await this.progressService.withProgress({
              location: 15,
              title: `Checking out branch ${t}...`,
              cancellable: !1
            }, async () => {
              await this.gitContextService.checkoutAndFastForward(t);
            });
          } catch (o) {
            return this.notificationService.error(`Failed to checkout branch: ${o.message}`), !1;
          }
        }
      } else {
        const i = await this.gitContextService.getGitDiff();
        if (i && i.length > 0) return this.notificationService.notify({
          severity: _i.Warning,
          message: "You have unstaged changes that may be affected by the incoming changes from the background agent.",
          actions: {
            primary: [new dr("dismiss", "Dismiss", void 0, !0, () => {})]
          }
        }), !0;
      }
      return !0;
    }
    async getMainWindowInWindow() {
      return (await this.nativeHostService.getWindowInWindows()).find(t => t.isRoot);
    }
    async getExtensionsToIncludeInDevContainer() {
      return (await this.extensionManagementService.getInstalled()).filter(i => this.extensionEnablementService.isEnabled(i) && !i.isBuiltin && this.extensionManifestPropertiesService.canExecuteOnWorkspace(i.manifest) && !this.extensionManifestPropertiesService.prefersExecuteOnUI(i.manifest)).map(i => i.identifier.id);
    }
    async generateDevContainerStartingPoint(e) {
      const t = await this.getExtensionsToIncludeInDevContainer(),
        n = this.getAvailableRemotes(),
        i = e.remote ?? n.preferred;
      if (!i) throw new Error("No remote found");
      const r = await this.getCursorServerCommit(),
        {
          ref: s,
          applyPatch: o
        } = await (async () => ({
          ref: e.gitState.autoBranch ? e.gitState.ref : e.gitState.continueRef,
          applyPatch: void 0
        }))(),
        a = {
          url: i.url,
          ref: s,
          gitDiffToApply: o,
          cursorServerCommit: r ?? "",
          userExtensions: t,
          dontAllowReadingEnvironmentJsonFromDatabase: this.backgroundComposerDataService.data.hasEnvironmentJsonOnDisk ?? !1,
          skipBuildCaches: this.backgroundComposerDataService.data.skipBuildCaches ?? !1,
          environmentJsonOverride: "",
          startingRefs: []
        };
      return new z8e(a);
    }
    setupAutoRefreshTimer() {
      this._store.isDisposed || this._armListRefreshPoller();
    }
    _computeListRefreshFocusedIntervalMs() {
      const t = (this.backgroundComposerDataService.data.backgroundComposers || []).length > 0;
      return this.backgroundComposerDataService.data.hasFetchedInitialBackgroundComposers === !0 ? t ? Vrw : qrw : jrw;
    }
    _isListRefreshFocusAwareGateOn() {
      return this.experimentService.checkFeatureGate("background_composer_list_focus_aware_poll", {
        disableExposureLog: !0
      });
    }
    _nowMs() {
      return Date.now();
    }
    _listRefreshErrorBackoffMs(e) {
      return iMo(e, {
        defaultDelayMs: OBn,
        nowMs: this._nowMs()
      });
    }
    _unfocusedListRefreshIntervalMs(e) {
      return this._isListRefreshFocusAwareGateOn() ? e * zrw : e;
    }
    _exposeListRefreshFocusGateIfNeeded() {
      this._didExposeListRefreshFocusGate || (this._didExposeListRefreshFocusGate = !0, this.experimentService.checkFeatureGate("background_composer_list_focus_aware_poll", {
        disableExposureLog: !1
      }));
    }
    _createListRefreshPoller() {
      const e = this._computeListRefreshFocusedIntervalMs(),
        t = this._unfocusedListRefreshIntervalMs(e);
      return new qq(n => this._listRefreshTick(n), {
        focusedIntervalMs: e,
        unfocusedIntervalMs: t,
        maxIntervalMs: t,
        focus: this.hostService,
        context: ua(),
        getErrorBackoffMs: n => this._listRefreshErrorBackoffMs(n),
        onTickError: n => {
          jnt(n) && this.structuredLogService.warn("background_composer", "listBackgroundComposers rate limited (429), backing off poll", {
            delayMs: this._listRefreshErrorBackoffMs(n),
            focused: this.hostService.hasFocus
          });
        },
        isCancellation: n => Ia(n) || $2(n)
      });
    }
    async _listRefreshTick(e) {
      const t = this.hostService.hasFocus,
        n = this._computeListRefreshFocusedIntervalMs(),
        i = this._isListRefreshFocusAwareGateOn();
      this.structuredLogService.debug("background_composer", "listBackgroundComposers poll tick", {
        focused: t,
        focusedIntervalMs: n,
        unfocusedIntervalMs: this._unfocusedListRefreshIntervalMs(n),
        gateOn: i
      });
      try {
        await this.refreshBackgroundComposers(!0), this._listRefreshDeferRebindForRateLimit = !1;
      } catch (r) {
        throw this._listRefreshDeferRebindForRateLimit = jnt(r), r;
      } finally {
        this._store.isDisposed || (this.attemptUpdateOptimizedDiffDetailsTracker(), queueMicrotask(() => this._rebindListRefreshPollerIfNeeded()));
      }
    }
    _rebindListRefreshPollerIfNeeded() {
      if (this._store.isDisposed || this._listRefreshDeferRebindForRateLimit) return;
      const e = this._computeListRefreshFocusedIntervalMs(),
        t = this._unfocusedListRefreshIntervalMs(e);
      e === this._listRefreshFocusedIntervalMs && t === this._listRefreshUnfocusedIntervalMs || this._armListRefreshPoller();
    }
    _armListRefreshPoller() {
      if (this._store.isDisposed) return;
      this._listRefreshDeferRebindForRateLimit = !1;
      const e = this._computeListRefreshFocusedIntervalMs(),
        t = this._unfocusedListRefreshIntervalMs(e);
      this._listRefreshFocusedIntervalMs = e, this._listRefreshUnfocusedIntervalMs = t, this._exposeListRefreshFocusGateIfNeeded(), this.structuredLogService.debug("background_composer", "listBackgroundComposers poll armed", {
        focused: this.hostService.hasFocus,
        focusedIntervalMs: e,
        unfocusedIntervalMs: t,
        gateOn: this._isListRefreshFocusAwareGateOn()
      });
      const n = this._createListRefreshPoller();
      this._listRefreshPoller.value = n, n.notifyExternalTickCompleted(), n.resetBackoff(), n.start({
        immediate: !1
      });
    }