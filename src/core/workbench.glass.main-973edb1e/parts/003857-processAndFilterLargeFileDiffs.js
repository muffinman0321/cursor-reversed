async processAndFilterLargeFileDiffs(t) {
      const e = {
        ...t,
        diff: t.diff ? {
          ...t.diff,
          diffs: [...(t.diff.diffs || [])]
        } : void 0,
        submoduleDiffs: t.submoduleDiffs ? [...t.submoduleDiffs] : []
      };
      if (e.diff?.diffs) for (let n = 0; n < e.diff.diffs.length; n++) {
        const i = e.diff.diffs[n];
        if (!i) continue;
        const r = i.to !== "/dev/null" ? i.to : i.from;
        if (!r) continue;
        (await this.shouldFileBeLazyLoaded(r, i)) && (e.diff.diffs[n] = {
          ...i,
          beforeFileContents: void 0,
          afterFileContents: void 0,
          chunks: i.chunks
        });
      }
      if (e.submoduleDiffs) for (let n = 0; n < e.submoduleDiffs.length; n++) {
        const i = e.submoduleDiffs[n];
        if (i?.diff?.diffs) {
          e.submoduleDiffs[n] = {
            ...i,
            diff: {
              ...i.diff,
              diffs: [...(i.diff.diffs || [])]
            }
          };
          for (let r = 0; r < i.diff.diffs.length; r++) {
            const s = i.diff.diffs[r];
            if (!s) continue;
            const o = s.from.startsWith("/") ? s.from : Cd.join(i.relativePath, s.from),
              a = s.to.startsWith("/") ? s.to : Cd.join(i.relativePath, s.to),
              l = a !== "/dev/null" ? a : o;
            if (!l) continue;
            (await this.shouldFileBeLazyLoaded(l, s)) && (e.submoduleDiffs[n].diff.diffs[r] = {
              ...s,
              beforeFileContents: void 0,
              afterFileContents: void 0,
              chunks: s.chunks
            });
          }
        }
      }
      return e;
    }
    async refreshInWindowBackgroundComposerDiffs() {
      return this._refreshInWindowBackgroundComposerDiffsPromise ? this._refreshInWindowBackgroundComposerDiffsPromise : (this._refreshInWindowBackgroundComposerDiffsPromise = (async () => {
        const t = this.backgroundComposerDataService.data.inWindowBackgroundComposer,
          e = t?.bc ? Eyv(t.bc) : void 0,
          n = this.bcIdForThisWindowIncludingLocal();
        if (!(!e || !n)) {
          await this.gitContextService.waitForGitContextProvider();
          try {
            await Tyv(async () => {
              const i = await this.gitContextService.getDiff(new N$e({
                  baseRef: e,
                  maxUntrackedFiles: 20,
                  mergeBase: !0,
                  submoduleRecurseDepth: 1,
                  outputFormat: Xii.DIFFS_WITH_BEFORE_AND_AFTER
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
            }, snl, onl);
          } catch (i) {
            this.updateInWindowBCLoadingStatus("error", i instanceof Error ? i.message : String(i));
          }
        }
      })().finally(() => {
        this._refreshInWindowBackgroundComposerDiffsPromise = void 0;
      }), this._refreshInWindowBackgroundComposerDiffsPromise);
    }
    async shouldFileBeLazyLoaded(t, e) {
      if (e.to === "/dev/null") return "deleted";
      const n = t.split("/").pop() || "",
        i = n.includes(".") ? n.split(".").pop()?.toLowerCase() : "";
      if (i && SVm.has(i)) return "unsupported-file";
      if (Qif.some(a => !!(n === a || a.startsWith(".") && t.endsWith(a)))) return "lock-file";
      if ((e.added || 0) + (e.removed || 0) > Xif) return "diff-too-large";
      const o = await this.getFileSize(t);
      return o && o > Yif ? "large-file" : null;
    }
    async getFileSize(t) {
      try {
        const e = this.workspaceContextService.resolveRelativePath(t);
        return e ? (await this.fileService.stat(e)).size : void 0;
      } catch {
        return;
      }
    }
    async maybeSetQueryOnlyIndex() {
      const t = this.bcIdForThisWindow();
      if (!t) return;
      const n = await (await this.aiService.backgroundComposerClient()).getBackgroundComposerRepositoryInfo({
        bcId: t
      });
      n.repositoryInfo !== void 0 && n.pathEncryptionKey !== void 0 && n.queryOnlyRepoAccess !== void 0 && this.repositoryService.setQueryOnlyIndex({
        pathEncryptionKey: n.pathEncryptionKey,
        repositoryInfo: n.repositoryInfo,
        queryOnlyRepoAccess: n.queryOnlyRepoAccess
      });
    }
    async checkoutLocallyFromBcWindow(t, e = !1) {
      const n = await this.getMainWindowInWindow();
      if (!n) {
        this.notificationService.warn("No main window found.");
        return;
      }
      await this.nativeHostService.runActionInWindow({
        windowId: n.windowId,
        actionId: nQl.ID,
        args: {
          bcId: t,
          convertToLocal: e
        }
      }), await this.showWindowForBcId({
        bcId: "root"
      });
    }
    async checkoutLocally(t, e = !1) {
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
      if (!t || !t.branchName) {
        this.notificationService.warn("No branch available to checkout for this background composer");
        return;
      }
      try {
        s("start");
        const o = t.branchName,
          a = t.bcId;
        let l = !1;
        await this.progressService.withProgress({
          location: 15,
          title: `Checking out branch ${o}...`,
          cancellable: !0
        }, async c => {
          if (l) return;
          const u = 6;
          for (let d = 1; d <= u; d++) {
            if (l) return;
            try {
              await this.gitContextService.checkoutAndFastForward(o);
              break;
            } catch (h) {
              if (h instanceof Error && h.message?.includes("Aborting checkout") || d === u) throw h;
              console.debug("[bgComposer] fast-forward failed, retrying attempt", d), await new Promise(p => setTimeout(p, 200 * d));
            }
          }
          s("checkout"), !l && (e && (await this._convertBackgroundComposerToLocalAfterCheckout({
            bcId: a
          }), s("convert_to_local")), this.backgroundComposerDataService.setData("isShowingBcIdInThisWindow", t.bcId), this.backgroundComposerDataService.setData("shouldFetchBaseBranch", !0), this.notificationService.info(e ? `Checked out branch for: ${t.branchName}. The agent is now running locally.` : `Checked out branch for: ${t.branchName}`));
        }, () => {
          l = !0;
        });
      } catch (o) {
        if (o instanceof Error && o.message?.includes("Aborting checkout")) return;
        console.error("[bgComposer] Failed to checkout branch:", o), this.notificationService.error(`Failed to checkout branch: ${o instanceof Error ? o.message : String(o)}`);
      }
    }
    async _backfillCheckpointBlobsForLocalConversion(t) {
      const {
          bcId: e,
          composerId: n
        } = t,
        i = await this.aiService.backgroundComposerClient();
      await a$x({
        bcId: e,
        composerId: n,
        waitForPendingWrites: () => this.cloudAgentStorageService.waitForPendingWrites({
          bcId: e,
          composerId: n
        }),
        getConversationState: async () => {
          const {
            value: r
          } = await this.cloudAgentStorageService.getCloudAgentState({
            bcId: e,
            composerId: n
          });
          return r.conversationState;
        },
        getCachedBlob: r => this.cloudAgentStorageService.getBlob({
          bcId: e,
          composerId: n,
          blobId: r
        }),
        storeBlobs: r => this.cloudAgentStorageService.storePreFetchedBlobs({
          bcId: e,
          composerId: n,
          blobs: r.map(s => new rV({
            id: s.id,
            value: s.value
          }))
        }),
        fetchBlobFromAgentKv: async r => (await i.getBlobForAgentKV(new Tqe({
          bcId: e,
          blobId: r
        }))).blobData,
        structuredLogService: this.structuredLogService
      });
    }
    async _convertBackgroundComposerToLocalAfterCheckout(t) {
      const e = t.bcId,
        n = this.composerDataService.scanAllComposersForBackgroundAgentId(e);
      if (!n) {
        this.structuredLogService.debug("background_composer", "No linked composer found for checkout conversion", {
          bcId: e
        });
        return;
      }
      const i = this.composerDataService.getHandleIfLoaded(n);
      if (!i) {
        this.structuredLogService.debug("background_composer", "Linked composer not loaded; skipping checkout conversion", {
          bcId: e,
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
          bcId: e,
          composerId: n,
          error: a
        });
      }
      this.composerDataService.updateComposerDataSetStore(i, a => {
        a("conversationActionManager", void 0), FQa(i.data, a), a("isLoadingBackgroundConversationFromState", !1);
      }), await this._backfillCheckpointBlobsForLocalConversion({
        bcId: e,
        composerId: n
      }), await this.composerDataService.manuallyPersistComposer(n);
    }
    async getCursorServerCommit() {
      return this.productService.commit ?? this.productService.nightlyCommit;
    }
    async refreshBackgroundComposers(t = !1) {
      return this._refreshBackgroundComposersPromise ? this._refreshBackgroundComposersPromise : (this._didCompleteLatestBackgroundComposerRefresh = !1, this._refreshBackgroundComposersPromise = this.refreshBackgroundComposersInner(t).finally(() => {
        this._refreshBackgroundComposersPromise = void 0;
      }), this._refreshBackgroundComposersPromise);
    }
    async refreshBackgroundComposersInner(t = !1) {
      if (this.structuredLogService.debug("background_composer", "Refreshing background composers", {
        shouldFetchStatuses: t
      }), !this.cursorAuthenticationService.isBackgroundComposerEnabled()) {
        this.structuredLogService.debug("background_composer", "Background composer disabled, not refreshing background composers"), this._didCompleteLatestBackgroundComposerRefresh = !0;
        return;
      }
      const e = await this.aiService.backgroundComposerClient(),
        n = this.getAvailableRemotes(),
        i = n.preferred,
        r = n.all.filter(k => k !== i);
      if (!i) {
        this.structuredLogService.debug("background_composer", "No repo URL, not refreshing background composers"), this._didCompleteLatestBackgroundComposerRefresh = !0;
        return;
      }
      const s = xi(),
        o = this.experimentService.getDynamicConfigParam("background_composer_list_limit", "limit", {
          disableExposureLog: !1
        });
      this.structuredLogService.debug("background_composer", "Listing background composers", {
        limit: o
      });
      const a = this.cursorAuthenticationService.getTeamId(),
        l = await e.listBackgroundComposers(new izt({
          n: o,
          preferredRepoUrl: i?.url,
          additionalRepoUrls: r.map(k => k.url),
          includeStatus: t,
          teamId: a
        }), {
          headers: bh(s)
        }),
        c = this.backgroundComposerDataService.data.backgroundComposers,
        u = [...l.composers.map(k => {
          const w = c.find(T => T.bcId === k.bcId);
          return {
            ...w,
            bcId: k.bcId,
            createdAt: k.createdAtMs,
            workspaceRootPath: k.workspaceRootPath,
            warmedCommit: w?.warmedCommit,
            isOwnedByDifferentTeamMember: k.isOwnedByDifferentTeamMember,
            name: k.name || w?.name,
            branchName: k.branchName,
            hasStartedVm: k.hasStartedVm,
            repoUrl: k.repoUrl,
            isArchived: k.isArchived === !0 || w?.isArchived === !0,
            nId: k.nId,
            promptGroupId: k.promptGroupId,
            status: k.status !== void 0 && l.didLoadStatus && k.status !== Io.UNSPECIFIED ? k.status : w?.status,
            isUnread: k.isUnread !== void 0 && l.didLoadStatus ? k.isUnread : w?.isUnread,
            isKilled: k.isKilled,
            source: k.source,
            githubIssueId: k.githubIssueId || w?.githubIssueId,
            linearIssueId: k.linearIssueId || w?.linearIssueId,
            prUrl: k.prUrl || w?.prUrl,
            externalSourceMetadata: k.externalSourceMetadata ?? w?.externalSourceMetadata,
            modelDetails: k.modelDetails ?? w?.modelDetails,
            agentSessionId: k.agentSessionId || w?.agentSessionId,
            kickoffMessageId: k.kickoffMessageId || w?.kickoffMessageId
          };
        })],
        d = u.filter((k, w) => u.findIndex(T => T.bcId === k.bcId) === w),
        h = new Map(c.map(k => [k.bcId, k.status])),
        p = new Map(c.map(k => [k.bcId, k.isUnread])),
        g = [...(await Xot(d, async k => {
          let w = k.summary,
            T = k.modelDetails;
          if (!w || !T) try {
            const I = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(k.bcId, {
              skipDetailedDiff: !0
            });
            I?.bc?.summary && !w && (w = I.bc.summary), I?.bc?.modelDetails && !T && (T = I.bc.modelDetails);
          } catch (I) {
            console.warn("Error getting cached details for", k.bcId, I);
          }
          return {
            ...k,
            status: (l.didLoadStatus && k.status !== Io.UNSPECIFIED ? k.status : h.get(k.bcId)) ?? Io.UNSPECIFIED,
            isUnread: (l.didLoadStatus ? k.isUnread : p.get(k.bcId)) ?? !1,
            isLoaded: !0,
            summary: w,
            modelDetails: T
          };
        }, {
          max: 16
        })), ...c.filter(k => !d.some(w => w.bcId === k.bcId))];
      this.structuredLogService.debug("background_composer", "Setting background composers", {
        finalComposers: g.length
      }), this.backgroundComposerDataService.setData("backgroundComposers", g);
      const _ = new Set();
      for (const k of g) (k.isKilled === !0 || k.status === Io.EXPIRED) && _.add(k.bcId);
      const b = this.composerDataService.findComposerIdsByBackgroundAgentIds(_),
        y = new Map(this.composerDataService.allComposersData.allComposers.map(k => [k.composerId, k])),
        S = [];
      for (const k of g) {
        const w = _.has(k.bcId) ? b.get(k.bcId) : void 0;
        if (w === void 0) continue;
        const T = y.get(w);
        T && !T.isArchived && S.push(w);
      }
      if (S.length > 0) {
        this.structuredLogService.debug("background_composer", "Archiving composers", {
          composerIdsToArchive: S.length
        });
        for (const w of S) this.structuredLogService.debug("background_composer", "Composer to archive", {
          composerId: w
        });
        const k = Date.now();
        for (const w of S) this.composerDataService.setAllComposersData("allComposers", T => T.composerId === w, {
          isArchived: !0,
          lastUpdatedAt: k
        });
        await OCi(S, async w => {
          try {
            console.log(`[bgComposer] archiving composer ${w}`);
            const T = await this.composerDataService.getComposerHandleById(w);
            T && this.composerDataService.updateComposerDataSetStore(T, I => {
              I("isArchived", !0);
            });
          } catch (T) {
            console.info(`[bgComposer] Failed to update composer ${w} instance data (header already updated, continuing):`, T);
          }
        }, {
          max: 8
        });
      }
      if (!this.bcIdForThisWindow()) {
        const k = this.nativeHostService.windowId,
          w = g.filter(I => !I.isOwnedByDifferentTeamMember && !I.isArchived),
          T = this.getWindowBcMapping();
        T[k.toString()] = w.map(I => ({
          bcId: I.bcId
        })), this.saveWindowBcMapping(T);
      }
      await OCi(d, async k => {
        if (!t) return;
        const w = l.composers.find(T => T.bcId === k.bcId);
        if (!(l.didLoadStatus && w && w.status !== Io.UNSPECIFIED)) try {
          const T = await this.getBackgroundComposerStatusRaw(k.bcId),
            I = h.get(k.bcId) ?? Io.UNSPECIFIED,
            A = p.get(k.bcId) ?? !1;
          (() => {
            this.backgroundComposerDataService.setData("backgroundComposers", M => M.bcId === k.bcId, "status", T?.status ?? Io.UNSPECIFIED), this.backgroundComposerDataService.setData("backgroundComposers", M => M.bcId === k.bcId, "isUnread", T?.isUnread ?? !1);
          })(), T?.status !== I && this._onDidBcIdStatusChange.fire({
            bcId: k.bcId,
            newStatus: T?.status ?? Io.UNSPECIFIED
          }), T?.isUnread !== A && this._onDidBcIdUnreadChange.fire({
            bcId: k.bcId,
            oldIsUnread: A,
            newIsUnread: T?.isUnread ?? !1
          });
        } catch {} finally {
          this.backgroundComposerDataService.setData("backgroundComposers", T => T.bcId === k.bcId, "hasFetchedStatus", !0);
        }
      }, {
        max: 4
      }), this.structuredLogService.debug("background_composer", "Finished refreshing background composers", {
        uniqueComposers: d.length
      }), this._didCompleteLatestBackgroundComposerRefresh = !0, this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0);
    }
    async refreshSpecificBackgroundComposerAfterFinished(t) {
      console.log(`[backgroundComposerService] refreshing background composer ${t}`);
      const e = await this.aiService.backgroundComposerClient(),
        i = this.getAvailableRemotes().preferred;
      if (!i) return;
      const r = xi();
      try {
        const s = this.cursorAuthenticationService.getTeamId(),
          o = await e.listBackgroundComposers(new izt({
            n: 1,
            bcId: t,
            preferredRepoUrl: i?.url,
            includeStatus: !0,
            teamId: s
          }), {
            headers: bh(r)
          });
        if (o.composers.length === 0) {
          console.warn(`No composer found for bcId: ${t}`);
          return;
        }
        const a = o.composers[0],
          l = this.backgroundComposerDataService.data.backgroundComposers,
          c = l.find(p => p.bcId === t),
          u = {
            ...c,
            bcId: a.bcId,
            createdAt: a.createdAtMs,
            workspaceRootPath: a.workspaceRootPath,
            warmedCommit: c?.warmedCommit,
            isOwnedByDifferentTeamMember: a.isOwnedByDifferentTeamMember,
            name: a.name,
            branchName: a.branchName,
            hasStartedVm: a.hasStartedVm,
            isArchived: a.isArchived === !0 || c?.isArchived === !0,
            nId: a.nId,
            promptGroupId: a.promptGroupId,
            isUnread: a.isUnread !== void 0 && o.didLoadStatus ? a.isUnread : c?.isUnread ?? !1,
            isKilled: a.isKilled,
            source: a.source,
            isLoaded: !0
          };
        let d = u.modelDetails;
        if (!u.summary || !u.modelDetails) try {
          const p = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(a.bcId, {
            skipDetailedDiff: !0
          });
          p?.bc?.summary && !u.summary && (u.summary = p.bc.summary), p?.bc?.modelDetails && !d && (d = p.bc.modelDetails, u.modelDetails = d);
        } catch (p) {
          console.warn("Error getting cached details for", a.bcId, p);
        }
        const h = l.map(p => p.bcId === t ? u : p);
        this.backgroundComposerDataService.setData("backgroundComposers", h);
      } catch (s) {
        throw console.error(`Failed to refresh background composer ${t}:`, s), s;
      }
    }
    async prewarmPersonalComposers() {
      if (!this.isPrewarmingPersonalComposers) try {
        const t = await this.aiService.backgroundComposerClient(),
          e = this.getPersonalComposers();
        e.sort((r, s) => s.createdAt - r.createdAt);
        const n = e.slice(0, 10),
          i = await this.getCursorServerCommit();
        for (const r of n) if (r.warmedCommit !== i) try {
          const s = xi();
          await t.getCursorServerUrl(new aKa({
            bcId: r.bcId,
            commit: i
          }), {
            headers: bh(s),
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
      return this.backgroundComposerDataService.data.backgroundComposers.filter(t => !t.isOwnedByDifferentTeamMember).filter(t => !t.isArchived);
    }
    bcIdForThisWindow() {
      return pF(this.nativeWorkbenchEnvironmentService.remoteAuthority);
    }
    async openWindowIdForBc(t) {
      if (this.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === t)) try {
        return await this.openBackgroundComposerAsChat(t), this.structuredLogService.info("background_composer", "Routed cloud agent open to current window", {
          bcId: t,
          reason: "opened_in_current_window"
        }), {
          windowId: this.nativeHostService.windowId,
          success: !0,
          reason: "opened_in_current_window"
        };
      } catch (i) {
        return this.structuredLogService.warn("background_composer", "Failed to route cloud agent open to current window", {
          bcId: t,
          reason: "open_in_current_window_failed",
          error: i
        }), {
          windowId: this.nativeHostService.windowId,
          success: !1,
          reason: "open_in_current_window_failed",
          error: `Failed to open cloud agent in current window: ${i instanceof Error ? i.message : String(i)}`
        };
      }
      const n = this.findWindowForBc(t);
      if (n === void 0) return this.structuredLogService.info("background_composer", "No mapped window found for cloud agent open", {
        bcId: t,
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
            bcId: t
          }
        }), this.structuredLogService.info("background_composer", "Routed cloud agent open to mapped window", {
          bcId: t,
          windowId: n,
          reason: "opened_in_mapped_window"
        }), {
          windowId: n,
          success: !0,
          reason: "opened_in_mapped_window"
        };
      } catch (i) {
        return this.structuredLogService.warn("background_composer", "Failed to route cloud agent open to mapped window", {
          bcId: t,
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
      const t = this.bcIdForThisWindow();
      return t || this.backgroundComposerDataService.data.isShowingBcIdInThisWindow;
    }
    async showAndFocus() {
      this.viewsService.openView(Vof, !0), setTimeout(() => {
        this.backgroundComposerDataService.data.isBranchSelectorOpen || this.backgroundComposerDataService.data.backgroundComposerFollowUpInputBoxDelegate?.focus();
      });
    }
    hideAndBlur() {
      this.workbenchLayoutService.setPartHidden(!0, "workbench.parts.auxiliarybar"), this.editorService.activeEditorPane?.focus();
    }
    isFocused() {
      return this.backgroundComposerDataService.data.backgroundComposerFollowUpInputBoxDelegate?.isFocused() ?? !1;
    }
    async listBackgroundComposers(t) {
      return (await (await this.aiService.backgroundComposerClient()).listBackgroundComposers(t)).composers;
    }
    async loadSelectedBackgroundComposer(t) {
      const e = this._loadSelectedBackgroundComposerPromises.get(t);
      if (e) return await e;
      const n = this._loadSelectedBackgroundComposerImpl(t);
      this._loadSelectedBackgroundComposerPromises.set(t, n);
      try {
        return await n;
      } finally {
        this._loadSelectedBackgroundComposerPromises.delete(t);
      }
    }
    async _loadSelectedBackgroundComposerImpl(t) {
      const e = await this.getBackgroundComposerInfo(t),
        n = await this.backgroundComposerCachedDetailsStorageService.getCachedDetails(t),
        i = {
          bcId: t,
          createdAt: e.composer?.createdAtMs || Date.now(),
          updatedAt: e.composer?.updatedAtMs,
          workspaceRootPath: e.composer?.workspaceRootPath || this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath || "",
          warmedCommit: e.startingCommit || void 0,
          isOwnedByDifferentTeamMember: e.composer?.isOwnedByDifferentTeamMember || !1,
          name: e.composer?.name,
          branchName: e.composer?.branchName,
          baseBranch: e.baseBranch,
          hasStartedVm: e.composer?.hasStartedVm || !1,
          isArchived: e.composer?.isArchived || !1,
          isUnread: e.unread || e.composer?.isUnread,
          nId: e.composer?.nId,
          status: e.status,
          isLoaded: !0,
          modelDetails: e.modelDetails,
          summary: e.summary,
          isKilled: e.composer?.isKilled,
          source: e.composer?.source,
          githubIssueId: e.composer?.githubIssueId,
          linearIssueId: e.composer?.linearIssueId,
          prUrl: e.composer?.prUrl,
          externalSourceMetadata: e.composer?.externalSourceMetadata
        };
      n?.detailedDiff && n.diffChangesHash && (i.diffChangesHash = n.diffChangesHash, i.diffStats = this.computeDiffStatsFromResponse(n.detailedDiff)), this.backgroundComposerDataService.setData("backgroundComposers", s => [i, ...s.filter(o => o.bcId !== t)]);
      let r = !0;
      if (e.status === Io.FINISHED) {
        const s = await this.fetchOptimizedDiffDetailsAndUpdate(t);
        s && (r = !1, this.backgroundComposerCachedDetailsStorageService.storeCachedDetails(t, {
          bc: e,
          detailedDiff: s.detailedDiff,
          diffChangesHash: s.diffChangesHash
        }));
      }
      !n && r && this.backgroundComposerCachedDetailsStorageService.storeCachedDetails(t, {
        bc: e
      });
    }
    async getBackgroundComposerInfo(t, e) {
      const n = await this.aiService.backgroundComposerClient(),
        i = e?.requestId ?? xi(),
        s = (await n.getBackgroundComposerInfo(new xqe({
          bcId: t,
          includeDiff: e?.includeDiff
        }), {
          headers: bh(i)
        })).composer;
      if (!s) throw new Error("No composer info found");
      return s.baseBranch = this.getCanonicalBaseBranch(s.baseBranch), s;
    }
    getCanonicalBaseBranch(t) {
      return t === "" ? "" : t.startsWith("origin/") ? t : "origin/" + t;
    }
    async openBackgroundComposer(t, e, n) {
      if (console.log("[backgroundComposerService] opening background composer", t), this.bcIdForThisWindow()) throw new Error("Cannot open control panel in a background composer window");
      if (t) {
        this.aiService.backgroundComposerClient().then(o => o.markBackgroundComposerRead({
          bcId: t
        })).catch(() => {}), this.backgroundComposerDataService.setData("backgroundComposers", o => o.bcId === t, "isUnread", !1);
        const r = this.backgroundComposerDataService.data.backgroundComposers.find(o => o.bcId === t)?.displayPreference ?? (this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.defaultDisplayPreference4 || anl),
          s = this.backgroundComposerDataService.getDisplayPreference(t);
        setTimeout(() => {
          n || this.backgroundComposerDataService.setData("fullScreenWindowBcId", t), (r === "peek" || r === "chat") && this.openBackgroundComposerAsChat(t);
        }, 0), e && s === "machine" && setTimeout(() => {
          this.focusWindowForBcId({
            bcId: t
          });
        }, 100);
      }
      this.backgroundComposerDataService.data.backgroundComposers.filter(r => !r.isOwnedByDifferentTeamMember && !r.isArchived && r.isUnread && r.status === Io.FINISHED).length === 0 && this.actionBadgeService.clearBadge(n8a);
    }
    async createSubComposersForGroup(t, e, n) {
      const i = this.composerDataService.getHandleIfLoaded(e),
        r = i ? this.composerDataService.getComposerData(i) : void 0,
        s = r?.createdFromBackgroundAgent?.kickoffMessageId,
        o = [];
      for (let a = 1; a < t.length; a++) {
        const l = t[a];
        try {
          const c = xi(),
            u = mbe(this.instantiationService, c),
            d = zIn(r?.gitWorktree, wF(this.modelConfigService.getModelConfig("background-composer"), c));
          d.name = n, d.createdFromBackgroundAgent = {
            bcId: l.bcId,
            shouldStreamMessages: !0,
            importedWithSummary: !1,
            kickoffMessageId: s
          }, l.modelDetails && (d.modelConfig = this.modelConfigService.fixupModelConfigForCurrentFlag({
            modelName: l.modelDetails.modelName ?? "default",
            maxMode: l.modelDetails.maxMode ?? !1
          })), d.createdAt = l.createdAt, d.lastUpdatedAt = l.updatedAt ?? l.createdAt, d.isSpec = !1, d.isBestOfNSubcomposer = !0, d.capabilities = u, d.subagentInfo = {
            subagentType: Qse.SPEC,
            parentComposerId: e,
            conversationLengthAtSpawn: 0,
            additionalData: {
              originalPlan: ""
            }
          }, await this.composerDataService.appendSubComposer(d), o.push({
            composerId: d.composerId,
            bcId: l.bcId
          });
        } catch (c) {
          console.error("Failed to create sub-composer for", l.bcId, c);
        }
      }
      return o;
    }