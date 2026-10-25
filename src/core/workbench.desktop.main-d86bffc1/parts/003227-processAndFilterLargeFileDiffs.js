async processAndFilterLargeFileDiffs(e) {
      const t = {
        ...e,
        diff: e.diff ? {
          ...e.diff,
          diffs: [...(e.diff.diffs || [])]
        } : void 0,
        submoduleDiffs: e.submoduleDiffs ? [...e.submoduleDiffs] : []
      };
      if (t.diff?.diffs) for (let n = 0; n < t.diff.diffs.length; n++) {
        const i = t.diff.diffs[n];
        if (!i) continue;
        const r = i.to !== "/dev/null" ? i.to : i.from;
        if (!r) continue;
        (await this.shouldFileBeLazyLoaded(r, i)) && (t.diff.diffs[n] = {
          ...i,
          beforeFileContents: void 0,
          afterFileContents: void 0,
          chunks: i.chunks
        });
      }
      if (t.submoduleDiffs) for (let n = 0; n < t.submoduleDiffs.length; n++) {
        const i = t.submoduleDiffs[n];
        if (i?.diff?.diffs) {
          t.submoduleDiffs[n] = {
            ...i,
            diff: {
              ...i.diff,
              diffs: [...(i.diff.diffs || [])]
            }
          };
          for (let r = 0; r < i.diff.diffs.length; r++) {
            const s = i.diff.diffs[r];
            if (!s) continue;
            const o = s.from.startsWith("/") ? s.from : su.join(i.relativePath, s.from),
              a = s.to.startsWith("/") ? s.to : su.join(i.relativePath, s.to),
              c = a !== "/dev/null" ? a : o;
            if (!c) continue;
            (await this.shouldFileBeLazyLoaded(c, s)) && (t.submoduleDiffs[n].diff.diffs[r] = {
              ...s,
              beforeFileContents: void 0,
              afterFileContents: void 0,
              chunks: s.chunks
            });
          }
        }
      }
      return t;
    }
    async refreshInWindowBackgroundComposerDiffs() {
      return this._refreshInWindowBackgroundComposerDiffsPromise ? this._refreshInWindowBackgroundComposerDiffsPromise : (this._refreshInWindowBackgroundComposerDiffsPromise = (async () => {
        const e = this.backgroundComposerDataService.data.inWindowBackgroundComposer,
          t = e?.bc ? qpm(e.bc) : void 0,
          n = this.bcIdForThisWindowIncludingLocal();
        if (!(!t || !n)) {
          await this.gitContextService.waitForGitContextProvider();
          try {
            await Vpm(async () => {
              const i = await this.gitContextService.getDiff(new rDe({
                  baseRef: t,
                  maxUntrackedFiles: 20,
                  mergeBase: !0,
                  submoduleRecurseDepth: 1,
                  outputFormat: Pwn.DIFFS_WITH_BEFORE_AND_AFTER
                })),
                r = i ? await this.processAndFilterLargeFileDiffs(i) : void 0;
              let s = !1;
              try {
                const o = await this.gitContextService.getGitDiff();
                s = o !== void 0 && o.length > 0;
              } catch (o) {
                console.warn("Error checking for local git changes:", o);
              }
              this.backgroundComposerDataService.setData("inWindowBackgroundComposer", "detailedDiff", r), this.backgroundComposerDataService.setData("inWindowBackgroundComposer", "hasLocalChanges", s), this.updateInWindowBCLoadingStatus("done"), r && this.backgroundComposerDataService.data.inWindowBackgroundComposer?.renderedDetailedDiffs && this.backgroundComposerDataService.data.inWindowBackgroundComposerHasScrolled && this.backgroundComposerDataService.setData("inWindowBackgroundComposer", "hasInWindowPendingChanges", !0), await this.cacheInWindowBackgroundComposer(), this.preloadLanguageServers().catch(o => console.warn("Error preloading language servers", o));
            }, byo, yyo);
          } catch (i) {
            this.updateInWindowBCLoadingStatus("error", i instanceof Error ? i.message : String(i));
          }
        }
      })().finally(() => {
        this._refreshInWindowBackgroundComposerDiffsPromise = void 0;
      }), this._refreshInWindowBackgroundComposerDiffsPromise);
    }
    async shouldFileBeLazyLoaded(e, t) {
      if (t.to === "/dev/null") return "deleted";
      const n = e.split("/").pop() || "",
        i = n.includes(".") ? n.split(".").pop()?.toLowerCase() : "";
      if (i && GXd.has(i)) return "unsupported-file";
      if (sdh.some(a => !!(n === a || a.startsWith(".") && e.endsWith(a)))) return "lock-file";
      if ((t.added || 0) + (t.removed || 0) > rdh) return "diff-too-large";
      const o = await this.getFileSize(e);
      return o && o > idh ? "large-file" : null;
    }
    async getFileSize(e) {
      try {
        const t = this.workspaceContextService.resolveRelativePath(e);
        return t ? (await this.fileService.stat(t)).size : void 0;
      } catch {
        return;
      }
    }
    async maybeSetQueryOnlyIndex() {
      const e = this.bcIdForThisWindow();
      if (!e) return;
      const n = await (await this.aiService.backgroundComposerClient()).getBackgroundComposerRepositoryInfo({
        bcId: e
      });
      n.repositoryInfo !== void 0 && n.pathEncryptionKey !== void 0 && n.queryOnlyRepoAccess !== void 0 && this.repositoryService.setQueryOnlyIndex({
        pathEncryptionKey: n.pathEncryptionKey,
        repositoryInfo: n.repositoryInfo,
        queryOnlyRepoAccess: n.queryOnlyRepoAccess
      });
    }
    async checkoutLocallyFromBcWindow(e, t = !1) {
      const n = await this.getMainWindowInWindow();
      if (!n) {
        this.notificationService.warn("No main window found.");
        return;
      }
      await this.nativeHostService.runActionInWindow({
        windowId: n.windowId,
        actionId: Kpm.ID,
        args: {
          bcId: e,
          convertToLocal: t
        }
      }), await this.showWindowForBcId({
        bcId: "root"
      });
    }
    async checkoutLocally(e, t = !1) {
      const n = {};
      let r = performance.now();
      const s = o => {
        const a = performance.now();
        n[o] = a - r, console.debug("[bgComposer] checkoutLocally phase:", o, n[o]), r = a;
      };
      if (this.bcIdForThisWindow() !== void 0) {
        this.notificationService.warn("Cannot checkout locally in a BC window.");
        return;
      }
      if (!e || !e.branchName) {
        this.notificationService.warn("No branch available to checkout for this background composer");
        return;
      }
      try {
        s("start");
        const o = e.branchName,
          a = e.bcId;
        let c = !1;
        await this.progressService.withProgress({
          location: 15,
          title: `Checking out branch ${o}...`,
          cancellable: !0
        }, async l => {
          if (c) return;
          const u = 6;
          for (let h = 1; h <= u; h++) {
            if (c) return;
            try {
              await this.gitContextService.checkoutAndFastForward(o);
              break;
            } catch (p) {
              if (p instanceof Error && p.message?.includes("Aborting checkout") || h === u) throw p;
              console.debug("[bgComposer] fast-forward failed, retrying attempt", h), await new Promise(g => setTimeout(g, 200 * h));
            }
          }
          s("checkout"), !c && (t && (await this._convertBackgroundComposerToLocalAfterCheckout({
            bcId: a
          }), s("convert_to_local")), this.backgroundComposerDataService.setData("isShowingBcIdInThisWindow", e.bcId), this.backgroundComposerDataService.setData("shouldFetchBaseBranch", !0), this.notificationService.info(t ? `Checked out branch for: ${e.branchName}. The agent is now running locally.` : `Checked out branch for: ${e.branchName}`));
        }, () => {
          c = !0;
        });
      } catch (o) {
        if (o instanceof Error && o.message?.includes("Aborting checkout")) return;
        console.error("[bgComposer] Failed to checkout branch:", o), this.notificationService.error(`Failed to checkout branch: ${o instanceof Error ? o.message : String(o)}`);
      }
    }
    async _backfillCheckpointBlobsForLocalConversion(e) {
      const {
          bcId: t,
          composerId: n
        } = e,
        i = await this.aiService.backgroundComposerClient();
      await Wrw({
        bcId: t,
        composerId: n,
        waitForPendingWrites: () => this.cloudAgentStorageService.waitForPendingWrites({
          bcId: t,
          composerId: n
        }),
        getConversationState: async () => {
          const {
            value: r
          } = await this.cloudAgentStorageService.getCloudAgentState({
            bcId: t,
            composerId: n
          });
          return r.conversationState;
        },
        getCachedBlob: r => this.cloudAgentStorageService.getBlob({
          bcId: t,
          composerId: n,
          blobId: r
        }),
        storeBlobs: r => this.cloudAgentStorageService.storePreFetchedBlobs({
          bcId: t,
          composerId: n,
          blobs: r.map(s => new _8({
            id: s.id,
            value: s.value
          }))
        }),
        fetchBlobFromAgentKv: async r => (await i.getBlobForAgentKV(new LLe({
          bcId: t,
          blobId: r
        }))).blobData,
        structuredLogService: this.structuredLogService
      });
    }
    async _convertBackgroundComposerToLocalAfterCheckout(e) {
      const t = e.bcId,
        n = this.composerDataService.scanAllComposersForBackgroundAgentId(t);
      if (!n) {
        this.structuredLogService.debug("background_composer", "No linked composer found for checkout conversion", {
          bcId: t
        });
        return;
      }
      const i = this.composerDataService.getHandleIfLoaded(n);
      if (!i) {
        this.structuredLogService.debug("background_composer", "Linked composer not loaded; skipping checkout conversion", {
          bcId: t,
          composerId: n
        });
        return;
      }
      const r = i.data.fullConversationHeadersOnly.slice(),
        s = {
          ...i.data.conversationMap
        };
      await this.composerChatService.stopBackgroundAgentAttachment({
        composerId: n,
        reason: "Checkout locally - convert background composer to local"
      }), this.composerDataService.updateComposerDataSetStore(i, a => {
        a("fullConversationHeadersOnly", r), a("conversationMap", s);
      });
      const o = i.data.conversationActionManager;
      if (o) try {
        o.dispose();
      } catch (a) {
        this.structuredLogService.warn("background_composer", "Failed to dispose conversationActionManager during checkout conversion", {
          bcId: t,
          composerId: n,
          error: a
        });
      }
      this.composerDataService.updateComposerDataSetStore(i, a => {
        a("conversationActionManager", void 0), Amo(i.data, a), a("isLoadingBackgroundConversationFromState", !1);
      }), await this._backfillCheckpointBlobsForLocalConversion({
        bcId: t,
        composerId: n
      }), await this.composerDataService.manuallyPersistComposer(n);
    }
    async getCursorServerCommit() {
      return this.productService.commit ?? this.productService.nightlyCommit;
    }
    async refreshBackgroundComposers(e = !1) {
      return this._refreshBackgroundComposersPromise ? this._refreshBackgroundComposersPromise : (this._didCompleteLatestBackgroundComposerRefresh = !1, this._refreshBackgroundComposersPromise = this.refreshBackgroundComposersInner(e).finally(() => {
        this._refreshBackgroundComposersPromise = void 0;
      }), this._refreshBackgroundComposersPromise);
    }
    async refreshBackgroundComposersInner(e = !1) {
      if (this.structuredLogService.debug("background_composer", "Refreshing background composers", {
        shouldFetchStatuses: e
      }), !this.cursorAuthenticationService.isBackgroundComposerEnabled()) {
        this.structuredLogService.debug("background_composer", "Background composer disabled, not refreshing background composers"), this._didCompleteLatestBackgroundComposerRefresh = !0;
        return;
      }
      const t = await this.aiService.backgroundComposerClient(),
        n = this.getAvailableRemotes(),
        i = n.preferred,
        r = n.all.filter(x => x !== i);
      if (!i) {
        this.structuredLogService.debug("background_composer", "No repo URL, not refreshing background composers"), this._didCompleteLatestBackgroundComposerRefresh = !0;
        return;
      }
      const s = zn(),
        o = this.experimentService.getDynamicConfigParam("background_composer_list_limit", "limit", {
          disableExposureLog: !1
        });
      this.structuredLogService.debug("background_composer", "Listing background composers", {
        limit: o
      });
      const a = this.cursorAuthenticationService.getTeamId(),
        c = await t.listBackgroundComposers(new Rjt({
          n: o,
          preferredRepoUrl: i?.url,
          additionalRepoUrls: r.map(x => x.url),
          includeStatus: e,
          teamId: a
        }), {
          headers: od(s)
        }),
        l = this.backgroundComposerDataService.data.backgroundComposers,
        u = [...c.composers.map(x => {
          const A = l.find(M => M.bcId === x.bcId);
          return {
            ...A,
            bcId: x.bcId,
            createdAt: x.createdAtMs,
            workspaceRootPath: x.workspaceRootPath,
            warmedCommit: A?.warmedCommit,
            isOwnedByDifferentTeamMember: x.isOwnedByDifferentTeamMember,
            name: x.name || A?.name,
            branchName: x.branchName,
            hasStartedVm: x.hasStartedVm,
            repoUrl: x.repoUrl,
            isArchived: x.isArchived === !0 || A?.isArchived === !0,
            nId: x.nId,
            promptGroupId: x.promptGroupId,
            status: x.status !== void 0 && c.didLoadStatus && x.status !== yo.UNSPECIFIED ? x.status : A?.status,
            isUnread: x.isUnread !== void 0 && c.didLoadStatus ? x.isUnread : A?.isUnread,
            isKilled: x.isKilled,
            source: x.source,
            githubIssueId: x.githubIssueId || A?.githubIssueId,
            linearIssueId: x.linearIssueId || A?.linearIssueId,
            prUrl: x.prUrl || A?.prUrl,
            externalSourceMetadata: x.externalSourceMetadata ?? A?.externalSourceMetadata,
            modelDetails: x.modelDetails ?? A?.modelDetails,
            agentSessionId: x.agentSessionId || A?.agentSessionId,
            kickoffMessageId: x.kickoffMessageId || A?.kickoffMessageId
          };
        })],
        h = u.filter((x, A) => u.findIndex(M => M.bcId === x.bcId) === A),
        p = new Map(l.map(x => [x.bcId, x.status])),
        g = new Map(l.map(x => [x.bcId, x.isUnread])),
        v = [...(await ACt(h, async x => {
          let A = x.summary,
            M = x.modelDetails;
          if (!A || !M) try {
            const D = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(x.bcId, {
              skipDetailedDiff: !0
            });
            D?.bc?.summary && !A && (A = D.bc.summary), D?.bc?.modelDetails && !M && (M = D.bc.modelDetails);
          } catch (D) {
            console.warn("Error getting cached details for", x.bcId, D);
          }
          return {
            ...x,
            status: (c.didLoadStatus && x.status !== yo.UNSPECIFIED ? x.status : p.get(x.bcId)) ?? yo.UNSPECIFIED,
            isUnread: (c.didLoadStatus ? x.isUnread : g.get(x.bcId)) ?? !1,
            isLoaded: !0,
            summary: A,
            modelDetails: M
          };
        }, {
          max: 16
        })), ...l.filter(x => !h.some(A => A.bcId === x.bcId))];
      this.structuredLogService.debug("background_composer", "Setting background composers", {
        finalComposers: v.length
      }), this.backgroundComposerDataService.setData("backgroundComposers", v);
      const b = new Set();
      for (const x of v) (x.isKilled === !0 || x.status === yo.EXPIRED) && b.add(x.bcId);
      const y = this.composerDataService.findComposerIdsByBackgroundAgentIds(b),
        w = new Map(this.composerDataService.allComposersData.allComposers.map(x => [x.composerId, x])),
        E = [];
      for (const x of v) {
        const A = b.has(x.bcId) ? y.get(x.bcId) : void 0;
        if (A === void 0) continue;
        const M = w.get(A);
        M && !M.isArchived && E.push(A);
      }
      if (E.length > 0) {
        this.structuredLogService.debug("background_composer", "Archiving composers", {
          composerIdsToArchive: E.length
        });
        for (const A of E) this.structuredLogService.debug("background_composer", "Composer to archive", {
          composerId: A
        });
        const x = Date.now();
        for (const A of E) this.composerDataService.setAllComposersData("allComposers", M => M.composerId === A, {
          isArchived: !0,
          lastUpdatedAt: x
        });
        await uFn(E, async A => {
          try {
            console.log(`[bgComposer] archiving composer ${A}`);
            const M = await this.composerDataService.getComposerHandleById(A);
            M && this.composerDataService.updateComposerDataSetStore(M, D => {
              D("isArchived", !0);
            });
          } catch (M) {
            console.info(`[bgComposer] Failed to update composer ${A} instance data (header already updated, continuing):`, M);
          }
        }, {
          max: 8
        });
      }
      if (!this.bcIdForThisWindow()) {
        const x = this.nativeHostService.windowId,
          A = v.filter(D => !D.isOwnedByDifferentTeamMember && !D.isArchived),
          M = this.getWindowBcMapping();
        M[x.toString()] = A.map(D => ({
          bcId: D.bcId
        })), this.saveWindowBcMapping(M);
      }
      await uFn(h, async x => {
        if (!e) return;
        const A = c.composers.find(M => M.bcId === x.bcId);
        if (!(c.didLoadStatus && A && A.status !== yo.UNSPECIFIED)) try {
          const M = await this.getBackgroundComposerStatusRaw(x.bcId),
            D = p.get(x.bcId) ?? yo.UNSPECIFIED,
            L = g.get(x.bcId) ?? !1;
          (() => {
            this.backgroundComposerDataService.setData("backgroundComposers", F => F.bcId === x.bcId, "status", M?.status ?? yo.UNSPECIFIED), this.backgroundComposerDataService.setData("backgroundComposers", F => F.bcId === x.bcId, "isUnread", M?.isUnread ?? !1);
          })(), M?.status !== D && this._onDidBcIdStatusChange.fire({
            bcId: x.bcId,
            newStatus: M?.status ?? yo.UNSPECIFIED
          }), M?.isUnread !== L && this._onDidBcIdUnreadChange.fire({
            bcId: x.bcId,
            oldIsUnread: L,
            newIsUnread: M?.isUnread ?? !1
          });
        } catch {} finally {
          this.backgroundComposerDataService.setData("backgroundComposers", M => M.bcId === x.bcId, "hasFetchedStatus", !0);
        }
      }, {
        max: 4
      }), this.structuredLogService.debug("background_composer", "Finished refreshing background composers", {
        uniqueComposers: h.length
      }), this._didCompleteLatestBackgroundComposerRefresh = !0, this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0);
    }
    async refreshSpecificBackgroundComposerAfterFinished(e) {
      console.log(`[backgroundComposerService] refreshing background composer ${e}`);
      const t = await this.aiService.backgroundComposerClient(),
        i = this.getAvailableRemotes().preferred;
      if (!i) return;
      const r = zn();
      try {
        const s = this.cursorAuthenticationService.getTeamId(),
          o = await t.listBackgroundComposers(new Rjt({
            n: 1,
            bcId: e,
            preferredRepoUrl: i?.url,
            includeStatus: !0,
            teamId: s
          }), {
            headers: od(r)
          });
        if (o.composers.length === 0) {
          console.warn(`No composer found for bcId: ${e}`);
          return;
        }
        const a = o.composers[0],
          c = this.backgroundComposerDataService.data.backgroundComposers,
          l = c.find(g => g.bcId === e),
          u = {
            ...l,
            bcId: a.bcId,
            createdAt: a.createdAtMs,
            workspaceRootPath: a.workspaceRootPath,
            warmedCommit: l?.warmedCommit,
            isOwnedByDifferentTeamMember: a.isOwnedByDifferentTeamMember,
            name: a.name,
            branchName: a.branchName,
            hasStartedVm: a.hasStartedVm,
            isArchived: a.isArchived === !0 || l?.isArchived === !0,
            nId: a.nId,
            promptGroupId: a.promptGroupId,
            isUnread: a.isUnread !== void 0 && o.didLoadStatus ? a.isUnread : l?.isUnread ?? !1,
            isKilled: a.isKilled,
            source: a.source,
            isLoaded: !0
          };
        let h = u.modelDetails;
        if (!u.summary || !u.modelDetails) try {
          const g = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(a.bcId, {
            skipDetailedDiff: !0
          });
          g?.bc?.summary && !u.summary && (u.summary = g.bc.summary), g?.bc?.modelDetails && !h && (h = g.bc.modelDetails, u.modelDetails = h);
        } catch (g) {
          console.warn("Error getting cached details for", a.bcId, g);
        }
        const p = c.map(g => g.bcId === e ? u : g);
        this.backgroundComposerDataService.setData("backgroundComposers", p);
      } catch (s) {
        throw console.error(`Failed to refresh background composer ${e}:`, s), s;
      }
    }
    async prewarmPersonalComposers() {
      if (!this.isPrewarmingPersonalComposers) try {
        const e = await this.aiService.backgroundComposerClient(),
          t = this.getPersonalComposers();
        t.sort((r, s) => s.createdAt - r.createdAt);
        const n = t.slice(0, 10),
          i = await this.getCursorServerCommit();
        for (const r of n) if (r.warmedCommit !== i) try {
          const s = zn();
          await e.getCursorServerUrl(new Ydo({
            bcId: r.bcId,
            commit: i
          }), {
            headers: od(s),
            timeoutMs: 1e4
          }), this.backgroundComposerDataService.setData("backgroundComposers", o => o.bcId === r.bcId, "warmedCommit", i);
        } catch (s) {
          console.warn(`Error warming cursor server for ${r.bcId}: ${s}`);
        }
      } finally {
        this.isPrewarmingPersonalComposers = !1;
      }
    }
    scrollInWindowBcToBottom() {
      this.backgroundComposerDataService.setData("inWindowBackgroundComposerScrollToBottomTrigger", Date.now());
    }
    getPersonalComposers() {
      return this.backgroundComposerDataService.data.backgroundComposers.filter(e => !e.isOwnedByDifferentTeamMember).filter(e => !e.isArchived);
    }
    bcIdForThisWindow() {
      return aG(this.nativeWorkbenchEnvironmentService.remoteAuthority);
    }
    async openWindowIdForBc(e) {
      if (this.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === e)) try {
        return await this.openBackgroundComposerAsChat(e), this.structuredLogService.info("background_composer", "Routed cloud agent open to current window", {
          bcId: e,
          reason: "opened_in_current_window"
        }), {
          windowId: this.nativeHostService.windowId,
          success: !0,
          reason: "opened_in_current_window"
        };
      } catch (i) {
        return this.structuredLogService.warn("background_composer", "Failed to route cloud agent open to current window", {
          bcId: e,
          reason: "open_in_current_window_failed",
          error: i
        }), {
          windowId: this.nativeHostService.windowId,
          success: !1,
          reason: "open_in_current_window_failed",
          error: `Failed to open cloud agent in current window: ${i instanceof Error ? i.message : String(i)}`
        };
      }
      const n = this.findWindowForBc(e);
      if (n === void 0) return this.structuredLogService.info("background_composer", "No mapped window found for cloud agent open", {
        bcId: e,
        reason: "window_mapping_not_found"
      }), {
        windowId: -1,
        success: !1,
        reason: "window_mapping_not_found"
      };
      try {
        return await this.nativeHostService.focusWindow({
          targetWindowId: n,
          force: !0,
          webContents: !0
        }), await this.nativeHostService.runActionInWindow({
          windowId: n,
          actionId: "composer.openBackgroundComposerAsChat",
          args: {
            bcId: e
          }
        }), this.structuredLogService.info("background_composer", "Routed cloud agent open to mapped window", {
          bcId: e,
          windowId: n,
          reason: "opened_in_mapped_window"
        }), {
          windowId: n,
          success: !0,
          reason: "opened_in_mapped_window"
        };
      } catch (i) {
        return this.structuredLogService.warn("background_composer", "Failed to route cloud agent open to mapped window", {
          bcId: e,
          windowId: n,
          reason: "open_in_mapped_window_failed",
          error: i
        }), {
          windowId: n,
          success: !1,
          reason: "open_in_mapped_window_failed",
          error: `Failed to open cloud agent in mapped window: ${i instanceof Error ? i.message : String(i)}`
        };
      }
    }
    bcIdForThisWindowIncludingLocal() {
      const e = this.bcIdForThisWindow();
      return e || this.backgroundComposerDataService.data.isShowingBcIdInThisWindow;
    }
    async showAndFocus() {
      this.viewsService.openView(nmh, !0), setTimeout(() => {
        this.backgroundComposerDataService.data.isBranchSelectorOpen || this.backgroundComposerDataService.data.backgroundComposerFollowUpInputBoxDelegate?.focus();
      });
    }
    hideAndBlur() {
      this.workbenchLayoutService.setPartHidden(!0, "workbench.parts.auxiliarybar"), this.editorService.activeEditorPane?.focus();
    }
    isFocused() {
      return this.backgroundComposerDataService.data.backgroundComposerFollowUpInputBoxDelegate?.isFocused() ?? !1;
    }
    async listBackgroundComposers(e) {
      return (await (await this.aiService.backgroundComposerClient()).listBackgroundComposers(e)).composers;
    }
    async loadSelectedBackgroundComposer(e) {
      const t = this._loadSelectedBackgroundComposerPromises.get(e);
      if (t) return await t;
      const n = this._loadSelectedBackgroundComposerImpl(e);
      this._loadSelectedBackgroundComposerPromises.set(e, n);
      try {
        return await n;
      } finally {
        this._loadSelectedBackgroundComposerPromises.delete(e);
      }
    }
    async _loadSelectedBackgroundComposerImpl(e) {
      const t = await this.getBackgroundComposerInfo(e),
        n = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(e),
        i = {
          bcId: e,
          createdAt: t.composer?.createdAtMs || Date.now(),
          updatedAt: t.composer?.updatedAtMs,
          workspaceRootPath: t.composer?.workspaceRootPath || this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath || "",
          warmedCommit: t.startingCommit || void 0,
          isOwnedByDifferentTeamMember: t.composer?.isOwnedByDifferentTeamMember || !1,
          name: t.composer?.name,
          branchName: t.composer?.branchName,
          baseBranch: t.baseBranch,
          hasStartedVm: t.composer?.hasStartedVm || !1,
          isArchived: t.composer?.isArchived || !1,
          isUnread: t.unread || t.composer?.isUnread,
          nId: t.composer?.nId,
          status: t.status,
          isLoaded: !0,
          modelDetails: t.modelDetails,
          summary: t.summary,
          isKilled: t.composer?.isKilled,
          source: t.composer?.source,
          githubIssueId: t.composer?.githubIssueId,
          linearIssueId: t.composer?.linearIssueId,
          prUrl: t.composer?.prUrl,
          externalSourceMetadata: t.composer?.externalSourceMetadata
        };
      n?.detailedDiff && n.diffChangesHash && (i.diffChangesHash = n.diffChangesHash, i.diffStats = this.computeDiffStatsFromResponse(n.detailedDiff)), this.backgroundComposerDataService.setData("backgroundComposers", s => [i, ...s.filter(o => o.bcId !== e)]);
      let r = !0;
      if (t.status === yo.FINISHED) {
        const s = await this.fetchOptimizedDiffDetailsAndUpdate(e);
        s && (r = !1, this.backgroundComposerCachedDetailsStorageService.storeCachedDetails(e, {
          bc: t,
          detailedDiff: s.detailedDiff,
          diffChangesHash: s.diffChangesHash
        }));
      }
      !n && r && this.backgroundComposerCachedDetailsStorageService.storeCachedDetails(e, {
        bc: t
      });
    }
    async getBackgroundComposerInfo(e, t) {
      const n = await this.aiService.backgroundComposerClient(),
        i = t?.requestId ?? zn(),
        s = (await n.getBackgroundComposerInfo(new Y8e({
          bcId: e,
          includeDiff: t?.includeDiff
        }), {
          headers: od(i)
        })).composer;
      if (!s) throw new Error("No composer info found");
      return s.baseBranch = this.getCanonicalBaseBranch(s.baseBranch), s;
    }
    getCanonicalBaseBranch(e) {
      return e === "" ? "" : e.startsWith("origin/") ? e : "origin/" + e;
    }
    async openBackgroundComposer(e, t, n) {
      if (console.log("[backgroundComposerService] opening background composer", e), this.bcIdForThisWindow()) throw new Error("Cannot open control panel in a background composer window");
      if (e) {
        this.aiService.backgroundComposerClient().then(o => o.markBackgroundComposerRead({
          bcId: e
        })).catch(() => {}), this.backgroundComposerDataService.setData("backgroundComposers", o => o.bcId === e, "isUnread", !1);
        const r = this.backgroundComposerDataService.data.backgroundComposers.find(o => o.bcId === e)?.displayPreference ?? (this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.defaultDisplayPreference4 || Syo),
          s = this.backgroundComposerDataService.getDisplayPreference(e);
        setTimeout(() => {
          n || this.backgroundComposerDataService.setData("fullScreenWindowBcId", e), (r === "peek" || r === "chat") && this.openBackgroundComposerAsChat(e);
        }, 0), t && s === "machine" && setTimeout(() => {
          this.focusWindowForBcId({
            bcId: e
          });
        }, 100);
      }
      this.backgroundComposerDataService.data.backgroundComposers.filter(r => !r.isOwnedByDifferentTeamMember && !r.isArchived && r.isUnread && r.status === yo.FINISHED).length === 0 && this.actionBadgeService.clearBadge(TYs);
    }
    async createSubComposersForGroup(e, t, n) {
      const i = this.composerDataService.getHandleIfLoaded(t),
        r = i ? this.composerDataService.getComposerData(i) : void 0,
        s = r?.createdFromBackgroundAgent?.kickoffMessageId,
        o = [];
      for (let a = 1; a < e.length; a++) {
        const c = e[a];
        try {
          const l = zn(),
            u = kTe(this.instantiationService, l),
            h = jjt(r?.gitWorktree, Q5(this.modelConfigService.getModelConfig("background-composer"), l));
          h.name = n, h.createdFromBackgroundAgent = {
            bcId: c.bcId,
            shouldStreamMessages: !0,
            importedWithSummary: !1,
            kickoffMessageId: s
          }, c.modelDetails && (h.modelConfig = this.modelConfigService.fixupModelConfigForCurrentFlag({
            modelName: c.modelDetails.modelName ?? "default",
            maxMode: c.modelDetails.maxMode ?? !1
          })), h.createdAt = c.createdAt, h.lastUpdatedAt = c.updatedAt ?? c.createdAt, h.isSpec = !1, h.isBestOfNSubcomposer = !0, h.capabilities = u, h.subagentInfo = {
            subagentType: _he.SPEC,
            parentComposerId: t,
            conversationLengthAtSpawn: 0,
            additionalData: {
              originalPlan: ""
            }
          }, await this.composerDataService.appendSubComposer(h), o.push({
            composerId: h.composerId,
            bcId: c.bcId
          });
        } catch (l) {
          console.error("Failed to create sub-composer for", c.bcId, l);
        }
      }
      return o;
    }