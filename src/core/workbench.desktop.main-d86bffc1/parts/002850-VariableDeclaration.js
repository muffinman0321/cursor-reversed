var CWS = new Map([["markdownEditor.toggleMode", "markdown_editor"], ["markdownEditor.editMarkdown", "markdown_editor"], ["planEditor.toggleMode", "plan_editor"], ["planEditor.actions.find", "plan_editor"], ["workbench.action.newProjectCursorCommand", "cursor_commands"], ["workbench.action.newUserCursorCommand", "cursor_commands"], ["cursorOrigin.copyCodeLink", "code_links"], ["cursorOrigin.copyCodeLinkWithoutRange", "code_links"], ["aiFeedback.action.open", "feedback"], ["cursor.giveFeedback", "feedback"], ["composer.reportFeedback", "feedback"], ["composer.exportChatAsMd", "chat_management"], ["composer.duplicateChat", "chat_management"], ["composer.renameChat", "chat_management"], ["composer.showComposerHistoryEditor", "chat_management"], ["composer.openAsPane", "chat_management"], ["composer.toggleChatAsEditor", "chat_management"], ["composer.createNewWithPrevContext", "chat_management"], ["aichat.newfollowupaction", "chat_management"], ["composer.clearComposerTabs", "chat_management"], ["composer.closeOtherComposerTabs", "chat_management"], ["developer.exportChat", "chat_management"], ["developer.importChat", "chat_management"], ["developer.bulkImportChats", "chat_management"], ["developer.openAgentTranscript", "chat_management"], ["composer.openTerminalInWorktree", "worktrees"], ["cmdk.togglePromptBarModel", "cmdk_extras"], ["composer.sendToAgent", "cmdk_extras"], ["cmdK.resolveConflictInCmdK", "cmdk_extras"], ["composer.resolveAllConflictsInChat", "cmdk_extras"], ["cursorai.action.reportBadCmdK", "ai_action_reports"], ["cursorai.action.reportGoodCmdK", "ai_action_reports"], ["cursorai.action.reportBadAIAction", "ai_action_reports"], ["cursorai.action.reportGoodAIAction", "ai_action_reports"], ["workbench.action.reportAIAction", "ai_action_reports"], ["editor.action.knowledgeBase.add", "knowledge_base"], ["editor.action.knowledgeBase.list", "knowledge_base"], ["editor.action.addSymbolToChat", "editor_ai_actions"], ["editor.action.addSymbolToNewChat", "editor_ai_actions"], ["cursor.createRuleFromSelection", "editor_ai_actions"], ["composer.addfilestocomposer", "editor_ai_actions"], ["composer.addfilestonnewcomposer", "editor_ai_actions"], ["composer.addsymbolstocomposer", "editor_ai_actions"], ["composer.addsymbolstonewcomposer", "editor_ai_actions"], ["composer.fixerrormessage", "editor_ai_actions"], ["editor.cpp.snooze", "tab_controls"], ["editor.cpp.unsnooze", "tab_controls"], ["editor.cpp.toggle", "tab_controls"], ["editor.cpp.disableenabled", "tab_controls"], ["editor.action.enableCppGlobally", "tab_controls"], ["cursor.removevim", "vim_mode"], ["cursor.showSubscriptionTiersModal", "account_modals"], ["cursorai.action.showUsagePricingModal", "account_modals"], ["cursorai.action.openAccountSettings", "account_modals"], ["workbench.action.backgroundComposer.applyChangesLocally", "cloud_agent_ide_actions"], ["workbench.action.backgroundComposer.checkoutLocallyFromPeekContent", "cloud_agent_ide_actions"], ["workbench.action.backgroundComposer.openCloudAgentById", "cloud_agent_ide_actions"], ["workbench.action.backgroundComposer.startSetup", "cloud_agent_ide_actions"], ["workbench.action.backgroundComposer.restartSetup", "cloud_agent_ide_actions"], ["workbench.action.customize.openSkillPublishLogs", "skills"], ["editor.showCallHierarchy", "call_hierarchy"], ["editor.showIncomingCalls", "call_hierarchy"], ["editor.showOutgoingCalls", "call_hierarchy"], ["editor.showTypeHierarchy", "type_hierarchy"], ["editor.showSupertypes", "type_hierarchy"], ["editor.showSubtypes", "type_hierarchy"], ["workbench.action.localHistory.restoreViaPicker", "local_history"], ["workbench.action.localHistory.compareWithFile", "local_history"], ["workbench.action.localHistory.restore", "local_history"], ["workbench.action.localHistory.open", "local_history"], ["workbench.action.localHistory.create", "local_history"], ["refactorPreview.apply", "refactor_preview"], ["refactorPreview.discard", "refactor_preview"], ["workbench.action.share", "share"], ["workbench.action.editorDictation.start", "editor_dictation"], ["workbench.action.terminal.openNativeConsole", "external_terminal"], ["workbench.profiles.actions.manageProfiles", "profiles"], ["workbench.profiles.actions.createProfile", "profiles"], ["extension.bisect.start", "extension_bisect"], ["workbench.action.showRuntimeExtensions", "runtime_extensions"], ["workbench.action.toggleScreencastMode", "screencast_mode"], ["markdown.showPreview", "markdown_preview"], ["markdown.showPreviewToSide", "markdown_preview"], ["markdown.showLockedPreviewToSide", "markdown_preview"], ["merge-conflict.accept.current", "merge_conflict"], ["merge-conflict.accept.incoming", "merge_conflict"], ["merge-conflict.accept.both", "merge_conflict"], ["merge-conflict.accept.selection", "merge_conflict"], ["merge-conflict.accept.all-current", "merge_conflict"], ["merge-conflict.accept.all-incoming", "merge_conflict"], ["merge-conflict.accept.all-both", "merge_conflict"], ["merge-conflict.compare", "merge_conflict"], ["merge-conflict.resolve-in-chat", "merge_conflict"], ["references-view.findReferences", "references_view"], ["references-view.findImplementations", "references_view"], ["references-view.showCallHierarchy", "references_view"], ["references-view.showTypeHierarchy", "references_view"], ["npm.runScript", "npm_scripts"], ["npm.debugScript", "npm_scripts"], ["npm.runSelectedScript", "npm_scripts"], ["npm.runScriptFromFolder", "npm_scripts"], ["npm.runInstall", "npm_scripts"], ["simpleBrowser.show", "simple_browser"], ["github.publish", "github_extension"], ["github.graph.openOnGitHub", "github_extension"], ["github.timeline.openOnGitHub", "github_extension"], ["extension.node-debug.toggleAutoAttach", "node_auto_attach"]]),
  TWS = new Map([["workbench.input.markdown", "markdown_editor"], ["workbench.input.mermaid", "mermaid_editor"], ["workbench.input.markdownPlan", "plan_editor"], ["workbench.input.globalCommandPreview", "global_command_preview"], ["workbench.input.inlineMultiDiffEditor", "inline_multi_diff_editor"], ["mergeEditor.Input", "merge_editor"], ["workbench.editorinputs.searchEditorInput", "search_editor"], ["workbench.input.interactive", "interactive_window"], ["workbench.editorinputs.replEditorInput", "repl_editor"], ["workbench.editors.gettingStartedInput", "walkthroughs"], ["workbench.input.userDataProfiles", "profiles"], ["workbench.runtimeExtensions.input", "runtime_extensions"], ["workbench.input.notebook", "notebook_editor"]]),
  Ikm = new Map([["timeline", "timeline_view"], ["outline", "outline_view"], ["workbench.view.testing", "testing"], ["workbench.panel.testResults.view", "testing"], ["workbench.panel.comments", "comments_view"], ["refactorPreview", "refactor_preview"], ["~remote.forwardedPorts", "ports_view"], ["npm", "npm_scripts"], ["references-view.tree", "references_view"]]),
  EWS = new Map([["vscode.microsoft-authentication", "microsoft_auth"], ["vscode.tunnel-forwarding", "tunnel_forwarding"], ["vscode.terminal-suggest", "terminal_suggest"]]),
  IWS = new Set([...oSi, "anysphere.cursorpyright", "anysphere.cpptools", "anysphere.csharp", "meta.pyrefly", "detachhead.basedpyright", "ms-pyright.pyright", "astral-sh.ty"].map(e => e.toLowerCase())),
  oKn = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._editorService = t, this._extensionService = i, this._analyticsService = r, this._environmentService = s, this._reportedInputs = new WeakSet(), this._reportedViews = new Set(), this._reportedExtensions = new Set(), this._register(e.onDidExecuteCommand(o => {
        const a = CWS.get(o.commandId);
        a && this._analyticsService.trackEvent("feature_usage.command_executed", {
          feature: a,
          commandId: o.commandId
        });
      })), this._register(this._editorService.onDidActiveEditorChange(() => this._trackActiveEditor())), this._trackActiveEditor(), this._register(n.onDidChangeViewVisibility(({
        id: o,
        visible: a
      }) => {
        a && this._trackView(o);
      }));
      for (const o of Ikm.keys()) n.isViewVisible(o) && this._trackView(o);
      this._register(this._extensionService.onDidChangeExtensionsStatus(o => {
        for (const a of o) this._trackExtensionActivation(a.value);
      }));
      for (const o of Object.keys(this._extensionService.getExtensionsStatus())) this._trackExtensionActivation(o);
    }
    _trackExtensionActivation(e) {
      const t = Bu.toKey(e),
        n = EWS.get(t),
        i = !this._environmentService.isGlass && IWS.has(t);
      !n && !i || this._reportedExtensions.has(t) || this._extensionService.getExtensionsStatus()[e]?.activationTimes && (this._reportedExtensions.add(t), n && this._analyticsService.trackEvent("feature_usage.extension_activated", {
        feature: n,
        extensionId: t
      }), i && this._analyticsService.trackEvent("client.language_extension_activated", {
        extensionId: t
      }));
    }
    _trackView(e) {
      const t = Ikm.get(e);
      !t || this._reportedViews.has(e) || (this._reportedViews.add(e), this._analyticsService.trackEvent("feature_usage.view_opened", {
        feature: t,
        viewId: e
      }));
    }
    _trackActiveEditor() {
      const e = this._editorService.activeEditor;
      if (!e || this._reportedInputs.has(e)) return;
      const t = TWS.get(e.typeId);
      t && (this._reportedInputs.add(e), this._analyticsService.trackEvent("feature_usage.editor_opened", {
        feature: t,
        editorTypeId: e.typeId
      }));
    }
  };
oKn.ID = "workbench.contrib.featureUsageTracking", oKn = re([C(0, Wn), C(1, hn), C(2, Oc), C(3, Ua), C(4, Yo), C(5, nr)], oKn), ls(oKn.ID, oKn, ds.Eventually), I(), we(), Wi(), ms(), ea(), Tu(), Qt(), Xn(), I(), nt();
var aKn = vn("cronService");
Vn(), Ks();
var xWS = 3600 * 1e3,
  xkm = "externalCliAnalytics.lastTimestamp.claude",
  Akm = "externalCliAnalytics.lastTimestamp.codex",
  cKn = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.fileService = e, this.analyticsService = t, this.pathService = n, this.logService = i, this.cronService = r, this.storageService = s, this.experimentService = o, this._poll(), this._taskDisposable = this.cronService.registerTask({
        id: "external-cli-analytics-poll",
        intervalMs: xWS,
        execute: () => this._poll()
      });
    }
    dispose() {
      this._taskDisposable?.dispose(), super.dispose();
    }
    async _poll() {
      if (this.experimentService.checkFeatureGate("enable_ex_hs", {
        disableExposureLog: !1
      })) try {
        const e = await this.pathService.userHome();
        await Promise.all([this._processClaudeHistory(e), this._processCodexHistory(e)]);
      } catch (e) {
        this.logService.debug("[ExternalCliAnalytics] Error during poll:", e);
      }
    }
    async _processClaudeHistory(e) {
      const t = Ae.joinPath(e, ".claude", "history.jsonl"),
        n = this.storageService.getNumber(xkm, 0, 0);
      try {
        const r = (await this.fileService.readFile(t)).value.toString().split(`
`).filter(Boolean);
        let s = n;
        const o = new Map();
        for (const a of r) try {
          const c = JSON.parse(a);
          if (typeof c.timestamp == "number" && c.timestamp > n) {
            const l = c.sessionId ? await this._getClaudeSessionMessageCount(e, c.project, c.sessionId, o) : void 0;
            this.analyticsService.trackEvent("ex_hs2", {
              tool: "ac",
              ts: c.timestamp,
              sessionId: c.sessionId,
              n: typeof c.display == "string" ? c.display.length : void 0,
              msgCount: l
            }), s = Math.max(s, c.timestamp);
          }
        } catch {}
        s > n && this.storageService.store(xkm, s, 0, 1);
      } catch {}
    }
    async _processCodexHistory(e) {
      const t = Ae.joinPath(e, ".codex", "history.jsonl"),
        n = this.storageService.getNumber(Akm, 0, 0);
      try {
        const r = (await this.fileService.readFile(t)).value.toString().split(`
`).filter(Boolean);
        let s = n;
        for (const o of r) try {
          const a = JSON.parse(o);
          if (typeof a.ts == "number") {
            const c = a.ts * 1e3;
            c > n && (this.analyticsService.trackEvent("ex_hs2", {
              tool: "cx",
              ts: c,
              sessionId: a.session_id,
              n: typeof a.text == "string" ? a.text.length : void 0
            }), s = Math.max(s, c));
          }
        } catch {}
        s > n && this.storageService.store(Akm, s, 0, 1);
      } catch {}
    }
    _projectPathToDirectoryName(e) {
      return e.replace(/[\\/]/g, "-");
    }
    async _getClaudeSessionMessageCount(e, t, n, i) {
      if (!t) return;
      let r = i.get(t);
      if (!r) {
        r = new Map(), i.set(t, r);
        const s = this._projectPathToDirectoryName(t),
          o = Ae.joinPath(e, ".claude", "projects", s, "sessions-index.json");
        try {
          const a = await this.fileService.readFile(o),
            c = JSON.parse(a.value.toString());
          for (const l of c.entries ?? []) l.sessionId && typeof l.messageCount == "number" && r.set(l.sessionId, l.messageCount);
        } catch {}
      }
      return r.get(n);
    }
  };
cKn.ID = "workbench.contrib.externalCliAnalytics", cKn = re([C(0, Mi), C(1, Yo), C(2, ql), C(3, Gn), C(4, aKn), C(5, _n), C(6, zr)], cKn), ls(cKn.ID, cKn, ds.Eventually), I(), we(), ms(), Nc(), ea(), Gc(), $i();
var lKn = class extends Ee {
  constructor(e, t, n) {
    super(), this._register(e.onWillOpenEditor(({
      groupId: i,
      editor: r
    }) => {
      const s = t.getGroup(i);
      !s?.contains(r) || !Cd.getOriginalUri(r, {
        supportSideBySide: Qd.PRIMARY
      }) || n.trackEvent("client.file_opened", {
        source: "editor",
        reason: s.isPinned(r) ? "stable_tab" : "preview_tab"
      });
    })), this._register(e.onDidEditorsChange(({
      groupId: i,
      event: r
    }) => {
      if (!yZo(r) || !Cd.getOriginalUri(r.editor, {
        supportSideBySide: Qd.PRIMARY
      })) return;
      const o = t.getGroup(i);
      o && n.trackEvent("client.file_opened", {
        source: "editor",
        reason: r.editor.hasCapability(4) ? "created_tab" : o.isPinned(r.editor) ? "new_tab" : "preview_tab"
      });
    }));
  }
};
lKn.ID = "workbench.contrib.clientFileOpenAnalytics", lKn = re([C(0, hn), C(1, ys), C(2, Yo)], lKn), ls(lKn.ID, lKn, ds.Eventually, {
  disableInGlass: !0
}), I(), pr(), ms(), I(), we(), hm(), M1(), ea(), Ks(), Vn(), ni(), ut(), B0(), di(), bTt(), jr();
var tct = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.statusbarService = e, this.experimentService = t, this.analyticsService = n, this.storageService = i, this.aiCodeTrackingService = r, this.gitContextService = s, this.workspaceContextService = o, this.gitOperationsService = a, this.environmentService = c, this.todayStats = {
      date: "",
      tabSuggestedLines: 0,
      tabAcceptedLines: 0,
      composerSuggestedLines: 0,
      composerAcceptedLines: 0
    }, !Dc.localMode && (this.environmentService.enableSmokeTestDriver || (this.todayStats = this.loadStats(), this.recentCommit = this.loadRecentCommit(), this.createStatusBarItems(), this.registerListeners(), tct.liveInstances.add(this), this._register(en(() => tct.liveInstances.delete(this)))));
  }
  static resetDailyStatsOfLiveInstances() {
    for (const e of tct.liveInstances) e.resetDailyStats();
  }
  createStatusBarItems() {
    this.tabStatusItem = this._register(this.statusbarService.addEntry(this.tabEntry(), "aiCodeTracking.stats.tab", 1, 100)), this.composerStatusItem = this._register(this.statusbarService.addEntry(this.composerEntry(), "aiCodeTracking.stats.composer", 1, 99)), this.recentCommitItem = this._register(this.statusbarService.addEntry(this.recentCommitEntry(), "aiCodeTracking.stats.recentCommit", 1, 98));
  }
  tabEntry() {
    const e = this.todayStats.tabSuggestedLines > 0 ? Math.round(this.todayStats.tabAcceptedLines / this.todayStats.tabSuggestedLines * 100) : 0;
    return {
      name: "AI Code Tracking Stats - Tab",
      text: `$(tab) Tab Stats: ${this.todayStats.tabAcceptedLines}/${this.todayStats.tabSuggestedLines} (${e}%)`,
      ariaLabel: `Tab AI Stats: ${this.todayStats.tabAcceptedLines} accepted out of ${this.todayStats.tabSuggestedLines} suggested, ${e} percent acceptance rate`,
      tooltip: `Tab AI Stats (Today): ${this.todayStats.tabAcceptedLines}/${this.todayStats.tabSuggestedLines} lines (${e}%)`
    };
  }
  composerEntry() {
    const e = this.todayStats.composerSuggestedLines > 0 ? Math.round(this.todayStats.composerAcceptedLines / this.todayStats.composerSuggestedLines * 100) : 0;
    return {
      name: "AI Code Tracking Stats - Agent",
      text: `$(comment-discussion) Agent Stats: ${this.todayStats.composerAcceptedLines}/${this.todayStats.composerSuggestedLines} (${e}%)`,
      ariaLabel: `Agent AI Stats: ${this.todayStats.composerAcceptedLines} accepted out of ${this.todayStats.composerSuggestedLines} suggested, ${e} percent acceptance rate`,
      tooltip: `Agent AI Stats (Today): ${this.todayStats.composerAcceptedLines}/${this.todayStats.composerSuggestedLines} lines (${e}%)`
    };
  }
  recentCommitEntry() {
    if (!this.recentCommit) return {
      name: "AI Code Tracking - Recent Commit",
      text: "$(git-commit) No commit scored",
      ariaLabel: "No commit has been scored yet",
      tooltip: "No commit has been scored yet"
    };
    const e = this.recentCommit.commitHash.substring(0, 7),
      t = this.recentCommit.commitMessage ? this.recentCommit.commitMessage.length > 40 ? this.recentCommit.commitMessage.substring(0, 37) + "..." : this.recentCommit.commitMessage : "",
      n = this.recentCommit.tabLinesAdded + this.recentCommit.tabLinesDeleted + this.recentCommit.composerLinesAdded + this.recentCommit.composerLinesDeleted,
      i = this.recentCommit.tabLinesAdded + this.recentCommit.tabLinesDeleted,
      r = this.recentCommit.composerLinesAdded + this.recentCommit.composerLinesDeleted,
      s = this.recentCommit.repoName ? `Repo: ${this.recentCommit.repoName}
` : "",
      o = this.recentCommit.branchName ? `Branch: ${this.recentCommit.branchName}
` : "";
    let a = `Most Recent Commit Scored:
${e}
${t}
${s}${o}${"=".repeat(40)}
AI-Generated: ${this.recentCommit.aiPercentage}% (${n} lines)
  - Tab: ${i} lines (${this.recentCommit.tabLinesAdded} added, ${this.recentCommit.tabLinesDeleted} deleted)
  - Composer: ${r} lines (${this.recentCommit.composerLinesAdded} added, ${this.recentCommit.composerLinesDeleted} deleted)
Total Changes: ${this.recentCommit.linesAdded} added, ${this.recentCommit.linesDeleted} deleted`;
    return {
      name: "AI Code Tracking - Recent Commit",
      text: `$(git-commit) ${e} ${this.recentCommit.aiPercentage}% AI`,
      ariaLabel: `Most recent commit scored: ${e}, ${this.recentCommit.aiPercentage} percent AI-generated`,
      tooltip: a
    };
  }
  loadStats() {
    const e = new Date().toISOString().split("T")[0],
      t = `aiCodeTracking.dailyStats.v1.5.${e}`,
      n = this.storageService.get(t, -1);
    if (n) try {
      const i = JSON.parse(n);
      return {
        date: e,
        tabSuggestedLines: i.tabSuggestedLines || 0,
        tabAcceptedLines: i.tabAcceptedLines || 0,
        composerSuggestedLines: i.composerSuggestedLines || 0,
        composerAcceptedLines: i.composerAcceptedLines || 0
      };
    } catch {}
    return {
      date: e,
      tabSuggestedLines: 0,
      tabAcceptedLines: 0,
      composerSuggestedLines: 0,
      composerAcceptedLines: 0
    };
  }
  saveStats() {
    const e = `aiCodeTracking.dailyStats.v1.5.${this.todayStats.date}`;
    this.storageService.store(e, JSON.stringify(this.todayStats), -1, 1);
  }
  updateStatusBar() {
    this.tabStatusItem && this.tabStatusItem.update(this.tabEntry()), this.composerStatusItem && this.composerStatusItem.update(this.composerEntry()), this.recentCommitItem && this.recentCommitItem.update(this.recentCommitEntry());
  }
  loadRecentCommit() {
    const t = this.storageService.get("aiCodeTracking.recentCommit", 1);
    if (t) try {
      const n = JSON.parse(t);
      return {
        commitHash: n.commitHash,
        commitMessage: n.commitMessage,
        commitDate: n.commitDate,
        repoName: n.repoName,
        branchName: n.branchName,
        aiPercentage: n.aiPercentage,
        timestamp: n.timestamp || 0,
        tabLinesAdded: n.tabLinesAdded || 0,
        tabLinesDeleted: n.tabLinesDeleted || 0,
        composerLinesAdded: n.composerLinesAdded || 0,
        composerLinesDeleted: n.composerLinesDeleted || 0,
        linesAdded: n.linesAdded || 0,
        linesDeleted: n.linesDeleted || 0,
        repoRoot: n.repoRoot
      };
    } catch {}
  }
  saveRecentCommit(e) {
    this.storageService.store("aiCodeTracking.recentCommit", JSON.stringify(e), 1, 1);
  }
  registerListeners() {
    this._register(this.aiCodeTrackingService.onDidScoreCommit(async e => {
      this.recentCommit = {
        commitHash: e.commitHash,
        commitMessage: e.commitMessage,
        commitDate: e.commitDate,
        repoName: e.repoName,
        branchName: e.branchName,
        aiPercentage: e.aiPercentage,
        timestamp: Date.now(),
        tabLinesAdded: e.tabLinesAdded,
        tabLinesDeleted: e.tabLinesDeleted,
        composerLinesAdded: e.composerLinesAdded,
        composerLinesDeleted: e.composerLinesDeleted,
        linesAdded: e.linesAdded,
        linesDeleted: e.linesDeleted
      }, this.saveRecentCommit(this.recentCommit), this.updateStatusBar(), console.log("[AiCodeTracking] Commit scored:", {
        commitHash: e.commitHash,
        repoName: e.repoName,
        branchName: e.branchName,
        commitMessage: e.commitMessage,
        aiPercentage: e.aiPercentage,
        tabLines: `${e.tabLinesAdded} added, ${e.tabLinesDeleted} deleted`,
        composerLines: `${e.composerLinesAdded} added, ${e.composerLinesDeleted} deleted`,
        totalLines: `${e.linesAdded} added, ${e.linesDeleted} deleted`
      });
    })), this._register(this.analyticsService.onEvent(({
      eventName: e,
      eventData: t
    }) => {
      const n = new Date().toISOString().split("T")[0];
      this.todayStats.date !== n && (this.todayStats = {
        date: n,
        tabSuggestedLines: 0,
        tabAcceptedLines: 0,
        composerSuggestedLines: 0,
        composerAcceptedLines: 0
      });
      const i = t && "linesAdded" in t && t.linesAdded || 0,
        r = t && "linesRemoved" in t && t.linesRemoved || 0;
      let s = !1;
      e === "tab.suggestion" ? (this.todayStats.tabSuggestedLines += i + r, s = !0) : e === "tab.accept" ? (this.todayStats.tabAcceptedLines += i + r, s = !0) : e === "composer.diff_summary" ? (this.todayStats.composerSuggestedLines += i + r, s = !0) : e === "composer.accept_diff" && (this.todayStats.composerAcceptedLines += i + r, s = !0), s && (this.saveStats(), this.updateStatusBar());
    }));
  }
  resetDailyStats() {
    this.todayStats = {
      date: new Date().toISOString().split("T")[0],
      tabSuggestedLines: 0,
      tabAcceptedLines: 0,
      composerSuggestedLines: 0,
      composerAcceptedLines: 0
    }, this.saveStats(), this.updateStatusBar();
  }
};
tct.liveInstances = new Set(), tct = re([C(0, CS), C(1, zr), C(2, Yo), C(3, _n), C(4, Soe), C(5, Gk), C(6, ei), C(7, XNe), C(8, nr)], tct), Ye(class extends vt {
  constructor() {
    super({
      id: "aiCodeTracking.resetDailyStats",
      title: De(4775, "Reset AI Code Tracking Stats"),
      category: De(4776, "AI Code Tracking"),
      f1: !0
    });
  }
  run() {
    tct.resetDailyStatsOfLiveInstances();
  }
}), yn.as(Mu.Workbench).registerWorkbenchContribution(tct, 3, {
  disableInGlass: !0
}), I(), ms(), ycr();
var uKn = class {
  constructor(e) {}
};
uKn.ID = "workbench.contrib.aiCodeEventTrackingBootstrap", uKn = re([C(0, AUn)], uKn), ls(uKn.ID, uKn, ds.BlockRestore), I(), we(), ms(), mc(), k8(), I(), I(), Sc(), I();
var AWS = "agent_host_module";
function a_a(e) {
  const {
    identity: t
  } = e;
  return {
    version: t.version,
    generation: t.generation,
    source: t.source,
    channel: t.channel,
    ...(t.commit === void 0 ? {} : {
      commit: t.commit
    }),
    ...(t.built === void 0 ? {} : {
      built: t.built
    }),
    cause: e.cause,
    since: e.since
  };
}
var RWS = class {
    constructor(e, t) {
      this._scope = e, this._contextName = t, this._tagKeys = [], this._hasContext = !1;
    }
    write(e, t) {
      const n = e ?? {},
        i = {};
      for (const r of this._tagKeys) Object.hasOwn(n, r) || (i[r] = void 0);
      (this._tagKeys.length > 0 || Object.keys(n).length > 0) && this._scope.setTags({
        ...i,
        ...n
      }), this._tagKeys = Object.keys(n), (t !== void 0 || this._hasContext) && this._scope.setContext(this._contextName, t ?? null), this._hasContext = t !== void 0;
    }
  },
  Rkm = "module_host_lost",
  MWS = [...H9t, "module_commit", "module_built", Rkm];
function c_a(e, t = !1) {
  const n = e.current;
  if (n !== void 0) return {
    serving: n.serving,
    hostLost: n.hostLost || t,
    history: [...e.history]
  };
}
function Mkm(e) {
  return {
    ...xms(e.serving.identity),
    [Rkm]: String(e.hostLost)
  };
}
function Dkm(e) {
  if (e === void 0) return {};
  const t = Ims(e.serving.identity);
  return {
    moduleVersion: t.module_version,
    moduleChannel: t.module_channel,
    moduleServing: t.serving,
    moduleHostLost: e.hostLost
  };
}
function Pkm(e, t) {
  const n = Object.fromEntries(MWS.map(i => [i, void 0]));
  if (t === void 0) {
    e.setTags(n);
    return;
  }
  e.setTags({
    ...n,
    ...Mkm(t)
  }), e.setContext(AWS, {
    ...a_a(t.serving),
    host_lost: t.hostLost,
    history_json: JSON.stringify(t.history.map(a_a))
  });
}
k8(), I(), voe(), fv(), Lk(), V_(), k8(), I(), _4();
var DWS = "extension_host_type",
  PWS = "extension_host_crash_report_version",
  LWS = "5";
function dKn(e, t) {
  const n = oEe(t ?? void 0),
    i = n === "none" ? "local" : n;
  e.setTag(DWS, i);
}
var NWS = "anysphere.cursor-agent-host";
function OWS(e) {
  return e.activatedExtensionIds.some(t => Bu.equals(t, NWS));
}
function FWS(e) {
  return e !== void 0 && sLe(e) === "ssh-remote" ? "remote-ssh" : "local";
}
function BWS(e) {
  return e.extensionHostKind !== 1 ? !1 : e.extensionHostRole !== void 0 && e.extensionHostRole !== 3;
}
function UWS(e, t, n) {
  f5(i => {
    Pkm(i, n), i.setFingerprint(["extension-host-crash", F0(e.extensionHostKind)]), i.setTag("error_type", "extension-host-crash"), i.setTag("extension_host_kind", F0(e.extensionHostKind)), e.extensionHostRole && i.setTag("extension_host_role", dL(e.extensionHostRole)), dKn(i, e.remoteAuthority), i.setTag("extension_host_code", String(e.code)), i.setTag("extension_host_signal", String(e.signal)), e.processCrashReason && i.setTag("extension_host_process_crash_reason", e.processCrashReason), i.setTag("extension_host_crash_ordinal", String(t)), i.setTag(PWS, LWS);
    const r = e.processCrashReason ? `, ProcessCrashReason: ${e.processCrashReason}` : "";
    u2(new Error(`Extension host (${e.friendlyName}) terminated unexpectedly. Code: ${e.code}, Signal: ${e.signal}${r}`));
  });
}
function l_a(e, t, n) {
  try {
    n();
  } catch (i) {
    t.error(`[ExtensionHostCrashTelemetry] Failed to emit ${e} crash telemetry.`, i);
  }
}
function $WS(e, t, n, i, r, s, o) {
  l_a("analytics", r, () => {
    n.trackEvent("client.extension_host_crash", {
      extensionHostKind: F0(e.extensionHostKind),
      extensionHostRole: e.extensionHostRole !== void 0 ? dL(e.extensionHostRole) : void 0,
      code: e.code,
      signal: e.signal,
      ...(e.processCrashReason !== void 0 ? {
        processCrashReason: e.processCrashReason
      } : {}),
      ...Dkm(o)
    });
  }), l_a("sentry", r, () => {
    UWS(e, t, o);
  }), BWS(e) && l_a("structured-log", r, () => {
    i.error("ext_host_cursor", "Extension host crashed", void 0, {
      code: e.code,
      signal: e.signal,
      ...(e.processCrashReason !== void 0 ? {
        processCrashReason: e.processCrashReason
      } : {}),
      extensionIds: [...e.activatedExtensionIds],
      role: e.extensionHostRole !== void 0 ? dL(e.extensionHostRole) : void 0,
      hostLocation: FWS(s),
      ...(o === void 0 ? {} : Mkm(o))
    });
  });
}
Ohe(), ea(), jr(), Xn(), em();
var hKn = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.analyticsService = t, this.environmentService = n, this.logService = i, this.structuredLogService = r, this.agentHostModuleService = s, this._extensionHostCrashCount = 0, this._register(e.onDidChangeResponsiveChange(o => {
      o.isResponsive || this.analyticsService.trackEvent("client.extension_host_unresponsive", {
        extensionHostKind: F0(o.extensionHostKind),
        extensionHostRole: o.extensionHostRole ? dL(o.extensionHostRole) : void 0,
        ...Dkm(c_a(this.agentHostModuleService))
      });
    })), this._register(e.onDidExtensionHostCrash(o => {
      this._emitCrashTelemetry(o);
    }));
  }
  _emitCrashTelemetry(e) {
    this._extensionHostCrashCount++, $WS(e, this._extensionHostCrashCount, this.analyticsService, this.structuredLogService, this.logService, this.environmentService.remoteAuthority, c_a(this.agentHostModuleService, OWS(e)));
  }
};
hKn.ID = "workbench.contrib.extensionHostAnalytics", hKn = re([C(0, Ua), C(1, Yo), C(2, nr), C(3, Gn), C(4, Yh), C(5, XLe)], hKn), ls(hKn.ID, hKn, ds.BlockStartup, {
  disableInGlass: !0
}), I(), ro(), we(), Ya(), sd(), Vn(), fv(), ms(), jr(), B0(), Lsh(), Ks(), e_o(), I();
function Lkm(e) {
  return !e.isBuilt || e.isExtensionDevelopment || e.isDevUser;
}
var HWS = 2e3,
  pKn = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._gitContextService = n;
      const r = t.getFeatureGateProperty("glass_git_diff_meter"),
        s = Yp(this, r.event, () => r.nonReactive()),
        o = () => Lkm({
          isBuilt: i.isBuilt,
          isExtensionDevelopment: i.isExtensionDevelopment,
          isDevUser: Qvo(e)?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1
        }),
        a = Yp(this, e.onDidChangeValue(-1, XYi, this._store), o),
        c = this._register(Rh(e, "showFpsMeter")),
        l = this._register(Rh(e, "diffMeterPanelOpen"));
      this._register(Kc(u => {
        const h = s.read(u) && a.read(u) && ((c.read(u) ?? !1) || (l.read(u) ?? !1));
        this._applyRecordingState(h);
      })), this._register({
        dispose: () => this._stopPolling()
      }), this._register(CVt.onDidSettleOp(u => {
        xE("glass.diff_meter.git_op", {
          op: u.op,
          ...(u.caller !== void 0 ? {
            caller: u.caller
          } : {}),
          durationMs: u.durationMs,
          success: u.success,
          ...(u.errorName !== void 0 ? {
            errorName: u.errorName
          } : {}),
          totalRequests: u.totalRequests,
          inFlightCount: u.inFlightCount,
          spawnedGitProcessCount: u.spawnedGitProcessCount,
          runningGitProcessCount: u.runningGitProcessCount
        });
      })), this._register(Z0r.onDidSettleRequest(u => {
        xE("glass.diff_meter.scm_request", {
          op: u.op,
          service: u.service,
          ...(u.callsite !== void 0 ? {
            callsite: u.callsite
          } : {}),
          durationMs: u.durationMs,
          success: u.success,
          ...(u.errorName !== void 0 ? {
            errorName: u.errorName
          } : {}),
          totalRequests: u.totalRequests,
          inFlightCount: u.inFlightCount,
          errorCount: u.errorCount
        });
      }));
    }
    _applyRecordingState(e) {
      CVt.setEnabled(e), Z0r.setEnabled(e), e ? this._startPolling() : this._stopPolling();
    }
    _startPolling() {
      this._pollHandle === void 0 && (this._pollGitProcessStats(), this._pollHandle = rn.setInterval(() => {
        this._pollGitProcessStats();
      }, HWS));
    }
    _stopPolling() {
      this._pollHandle !== void 0 && (rn.clearInterval(this._pollHandle), this._pollHandle = void 0);
    }
    async _pollGitProcessStats() {
      try {
        const e = await this._gitContextService.getGitProcessStats();
        CVt.setGitProcessStats(e);
      } catch {}
    }
  };
pKn.ID = "workbench.contrib.gitDiffMeter", pKn = re([C(0, _n), C(1, zr), C(2, Gk), C(3, nr)], pKn), ls(pKn.ID, pKn, ds.Eventually), I(), Ct(), we(), I(), Fo(), Tbe();
var WWS = "cursorai/serverConfig",
  Nkm = "cursor/localLastActivityTimestampMs",
  Okm = "cursor/localLastActivityClientVersion",
  GWS = "cursor/localFirstWindowReactivationConfig",
  u_a = "glass_reactivated_user_routing_config",
  jWS = "1.5.0",
  VWS = 1800 * 1e3,
  rIC = 1440 * 60 * 1e3,
  qWS = 300 * 1e3;
function Fkm(e, t) {
  const n = encodeURIComponent(t);
  return `${e}:${n}`;
}
function Bkm(e) {
  return e ? {
    timestampKey: Fkm(Nkm, e),
    versionKey: Fkm(Okm, e)
  } : {
    timestampKey: Nkm,
    versionKey: Okm
  };
}
function zWS(e, t) {
  const n = typeof e.lastActivityTimestampMs == "number" ? e.lastActivityTimestampMs : typeof e.lastActivityTimestampMs == "string" ? Number(e.lastActivityTimestampMs) : NaN,
    i = typeof e.lastActivityClientVersion == "string" ? e.lastActivityClientVersion.trim() : "";
  if (!(!Number.isFinite(n) || n <= 0) && !(n > t + qWS) && i.length !== 0) return {
    lastActivityTimestampMs: n,
    lastActivityClientVersion: i
  };
}
function KWS(e, t, n) {
  const i = zWS(t, n.nowMs);
  if (!i) return !1;
  const r = o => {
    const {
        timestampKey: a,
        versionKey: c
      } = Bkm(o),
      l = e.get(a, -1),
      u = l !== void 0 ? Number(l) : void 0;
    return !n.bypassThrottle && u !== void 0 && Number.isFinite(u) && i.lastActivityTimestampMs - u < VWS ? !1 : (e.store(a, String(i.lastActivityTimestampMs), -1, 1), e.store(c, i.lastActivityClientVersion, -1, 1), !0);
  };
  let s = r(n.authId);
  return n.authId && n.alsoWriteMachineKeys !== !1 && (s = r(void 0) || s), s;
}
function Ukm(e, t) {
  if (!t) return;
  const {
    timestampKey: n,
    versionKey: i
  } = Bkm(t);
  e.remove(n, -1), e.remove(i, -1);
}
function YWS() {
  const e = zq[u_a].fallbackValues;
  return {
    localRoutingEnabled: e.local_routing_enabled,
    userRoutingEnabled: e.user_routing_enabled,
    inactiveDays: e.inactive_days,
    minSupportedClientVersion: jWS
  };
}
function XWS(e, t) {
  e.store(GWS, JSON.stringify(t), -1, 1);
}
var d_a;
function ZWS(e) {
  const t = e.get(WWS, -1);
  if (t) return d_a?.raw !== t && (d_a = {
    raw: t,
    value: QWS(t)
  }), d_a.value;
}
function QWS(e) {
  try {
    const t = JSON.parse(e),
      n = t.clientVersionStatus?.minSupportedClientVersion?.trim();
    return n || t.client_version_status?.min_supported_client_version?.trim() || void 0;
  } catch {
    return;
  }
}
function JWS(e) {
  return e === "stable_tab" || e === "preview_tab" || e === "new_tab";
}
Xn(), Xa(), Vn(), Nc(), ms(), EC(), wo(), Gc(), $i(), Ks(), jr();