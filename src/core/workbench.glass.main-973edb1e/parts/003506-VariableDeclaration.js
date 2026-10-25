var JaI = new Map([["markdownEditor.toggleMode", "markdown_editor"], ["markdownEditor.editMarkdown", "markdown_editor"], ["planEditor.toggleMode", "plan_editor"], ["planEditor.actions.find", "plan_editor"], ["workbench.action.newProjectCursorCommand", "cursor_commands"], ["workbench.action.newUserCursorCommand", "cursor_commands"], ["cursorOrigin.copyCodeLink", "code_links"], ["cursorOrigin.copyCodeLinkWithoutRange", "code_links"], ["aiFeedback.action.open", "feedback"], ["cursor.giveFeedback", "feedback"], ["composer.reportFeedback", "feedback"], ["composer.exportChatAsMd", "chat_management"], ["composer.duplicateChat", "chat_management"], ["composer.renameChat", "chat_management"], ["composer.showComposerHistoryEditor", "chat_management"], ["composer.openAsPane", "chat_management"], ["composer.toggleChatAsEditor", "chat_management"], ["composer.createNewWithPrevContext", "chat_management"], ["aichat.newfollowupaction", "chat_management"], ["composer.clearComposerTabs", "chat_management"], ["composer.closeOtherComposerTabs", "chat_management"], ["developer.exportChat", "chat_management"], ["developer.importChat", "chat_management"], ["developer.bulkImportChats", "chat_management"], ["developer.openAgentTranscript", "chat_management"], ["composer.openTerminalInWorktree", "worktrees"], ["cmdk.togglePromptBarModel", "cmdk_extras"], ["composer.sendToAgent", "cmdk_extras"], ["cmdK.resolveConflictInCmdK", "cmdk_extras"], ["composer.resolveAllConflictsInChat", "cmdk_extras"], ["cursorai.action.reportBadCmdK", "ai_action_reports"], ["cursorai.action.reportGoodCmdK", "ai_action_reports"], ["cursorai.action.reportBadAIAction", "ai_action_reports"], ["cursorai.action.reportGoodAIAction", "ai_action_reports"], ["workbench.action.reportAIAction", "ai_action_reports"], ["editor.action.knowledgeBase.add", "knowledge_base"], ["editor.action.knowledgeBase.list", "knowledge_base"], ["editor.action.addSymbolToChat", "editor_ai_actions"], ["editor.action.addSymbolToNewChat", "editor_ai_actions"], ["cursor.createRuleFromSelection", "editor_ai_actions"], ["composer.addfilestocomposer", "editor_ai_actions"], ["composer.addfilestonnewcomposer", "editor_ai_actions"], ["composer.addsymbolstocomposer", "editor_ai_actions"], ["composer.addsymbolstonewcomposer", "editor_ai_actions"], ["composer.fixerrormessage", "editor_ai_actions"], ["editor.cpp.snooze", "tab_controls"], ["editor.cpp.unsnooze", "tab_controls"], ["editor.cpp.toggle", "tab_controls"], ["editor.cpp.disableenabled", "tab_controls"], ["editor.action.enableCppGlobally", "tab_controls"], ["cursor.removevim", "vim_mode"], ["cursor.showSubscriptionTiersModal", "account_modals"], ["cursorai.action.showUsagePricingModal", "account_modals"], ["cursorai.action.openAccountSettings", "account_modals"], ["workbench.action.backgroundComposer.applyChangesLocally", "cloud_agent_ide_actions"], ["workbench.action.backgroundComposer.checkoutLocallyFromPeekContent", "cloud_agent_ide_actions"], ["workbench.action.backgroundComposer.openCloudAgentById", "cloud_agent_ide_actions"], ["workbench.action.backgroundComposer.startSetup", "cloud_agent_ide_actions"], ["workbench.action.backgroundComposer.restartSetup", "cloud_agent_ide_actions"], ["workbench.action.customize.openSkillPublishLogs", "skills"], ["editor.showCallHierarchy", "call_hierarchy"], ["editor.showIncomingCalls", "call_hierarchy"], ["editor.showOutgoingCalls", "call_hierarchy"], ["editor.showTypeHierarchy", "type_hierarchy"], ["editor.showSupertypes", "type_hierarchy"], ["editor.showSubtypes", "type_hierarchy"], ["workbench.action.localHistory.restoreViaPicker", "local_history"], ["workbench.action.localHistory.compareWithFile", "local_history"], ["workbench.action.localHistory.restore", "local_history"], ["workbench.action.localHistory.open", "local_history"], ["workbench.action.localHistory.create", "local_history"], ["refactorPreview.apply", "refactor_preview"], ["refactorPreview.discard", "refactor_preview"], ["workbench.action.share", "share"], ["workbench.action.editorDictation.start", "editor_dictation"], ["workbench.action.terminal.openNativeConsole", "external_terminal"], ["workbench.profiles.actions.manageProfiles", "profiles"], ["workbench.profiles.actions.createProfile", "profiles"], ["extension.bisect.start", "extension_bisect"], ["workbench.action.showRuntimeExtensions", "runtime_extensions"], ["workbench.action.toggleScreencastMode", "screencast_mode"], ["markdown.showPreview", "markdown_preview"], ["markdown.showPreviewToSide", "markdown_preview"], ["markdown.showLockedPreviewToSide", "markdown_preview"], ["merge-conflict.accept.current", "merge_conflict"], ["merge-conflict.accept.incoming", "merge_conflict"], ["merge-conflict.accept.both", "merge_conflict"], ["merge-conflict.accept.selection", "merge_conflict"], ["merge-conflict.accept.all-current", "merge_conflict"], ["merge-conflict.accept.all-incoming", "merge_conflict"], ["merge-conflict.accept.all-both", "merge_conflict"], ["merge-conflict.compare", "merge_conflict"], ["merge-conflict.resolve-in-chat", "merge_conflict"], ["references-view.findReferences", "references_view"], ["references-view.findImplementations", "references_view"], ["references-view.showCallHierarchy", "references_view"], ["references-view.showTypeHierarchy", "references_view"], ["npm.runScript", "npm_scripts"], ["npm.debugScript", "npm_scripts"], ["npm.runSelectedScript", "npm_scripts"], ["npm.runScriptFromFolder", "npm_scripts"], ["npm.runInstall", "npm_scripts"], ["simpleBrowser.show", "simple_browser"], ["github.publish", "github_extension"], ["github.graph.openOnGitHub", "github_extension"], ["github.timeline.openOnGitHub", "github_extension"], ["extension.node-debug.toggleAutoAttach", "node_auto_attach"]]),
  elI = new Map([["workbench.input.markdown", "markdown_editor"], ["workbench.input.mermaid", "mermaid_editor"], ["workbench.input.markdownPlan", "plan_editor"], ["workbench.input.globalCommandPreview", "global_command_preview"], ["workbench.input.inlineMultiDiffEditor", "inline_multi_diff_editor"], ["mergeEditor.Input", "merge_editor"], ["workbench.editorinputs.searchEditorInput", "search_editor"], ["workbench.input.interactive", "interactive_window"], ["workbench.editorinputs.replEditorInput", "repl_editor"], ["workbench.editors.gettingStartedInput", "walkthroughs"], ["workbench.input.userDataProfiles", "profiles"], ["workbench.runtimeExtensions.input", "runtime_extensions"], ["workbench.input.notebook", "notebook_editor"]]),
  u2b = new Map([["timeline", "timeline_view"], ["outline", "outline_view"], ["workbench.view.testing", "testing"], ["workbench.panel.testResults.view", "testing"], ["workbench.panel.comments", "comments_view"], ["refactorPreview", "refactor_preview"], ["~remote.forwardedPorts", "ports_view"], ["npm", "npm_scripts"], ["references-view.tree", "references_view"]]),
  tlI = new Map([["vscode.microsoft-authentication", "microsoft_auth"], ["vscode.tunnel-forwarding", "tunnel_forwarding"], ["vscode.terminal-suggest", "terminal_suggest"]]),
  nlI = new Set([...Dbt, "anysphere.cursorpyright", "anysphere.cpptools", "anysphere.csharp", "meta.pyrefly", "detachhead.basedpyright", "ms-pyright.pyright", "astral-sh.ty"].map(t => t.toLowerCase())),
  PKi = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._editorService = e, this._extensionService = i, this._analyticsService = r, this._environmentService = s, this._reportedInputs = new WeakSet(), this._reportedViews = new Set(), this._reportedExtensions = new Set(), this._register(t.onDidExecuteCommand(o => {
        const a = JaI.get(o.commandId);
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
      for (const o of u2b.keys()) n.isViewVisible(o) && this._trackView(o);
      this._register(this._extensionService.onDidChangeExtensionsStatus(o => {
        for (const a of o) this._trackExtensionActivation(a.value);
      }));
      for (const o of Object.keys(this._extensionService.getExtensionsStatus())) this._trackExtensionActivation(o);
    }
    _trackExtensionActivation(t) {
      const e = am.toKey(t),
        n = tlI.get(e),
        i = !this._environmentService.isGlass && nlI.has(e);
      !n && !i || this._reportedExtensions.has(e) || this._extensionService.getExtensionsStatus()[t]?.activationTimes && (this._reportedExtensions.add(e), n && this._analyticsService.trackEvent("feature_usage.extension_activated", {
        feature: n,
        extensionId: e
      }), i && this._analyticsService.trackEvent("client.language_extension_activated", {
        extensionId: e
      }));
    }
    _trackView(t) {
      const e = u2b.get(t);
      !e || this._reportedViews.has(t) || (this._reportedViews.add(t), this._analyticsService.trackEvent("feature_usage.view_opened", {
        feature: e,
        viewId: t
      }));
    }
    _trackActiveEditor() {
      const t = this._editorService.activeEditor;
      if (!t || this._reportedInputs.has(t)) return;
      const e = elI.get(t.typeId);
      e && (this._reportedInputs.add(t), this._analyticsService.trackEvent("feature_usage.editor_opened", {
        feature: e,
        editorTypeId: t.typeId
      }));
    }
  };
PKi.ID = "workbench.contrib.featureUsageTracking", PKi = Ae([F(0, sr), F(1, mr), F(2, bb), F(3, nd), F(4, Zr), F(5, cs)], PKi), Wo(PKi.ID, PKi, Ho.Eventually), E(), Ve(), fs(), sa(), Ss(), sh(), Sn(), Xi(), E(), kt();
var MKi = Qn("cronService");
er(), bs();
var ilI = 3600 * 1e3,
  d2b = "externalCliAnalytics.lastTimestamp.claude",
  h2b = "externalCliAnalytics.lastTimestamp.codex",
  DKi = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.fileService = t, this.analyticsService = e, this.pathService = n, this.logService = i, this.cronService = r, this.storageService = s, this.experimentService = o, this._poll(), this._taskDisposable = this.cronService.registerTask({
        id: "external-cli-analytics-poll",
        intervalMs: ilI,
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
        const t = await this.pathService.userHome();
        await Promise.all([this._processClaudeHistory(t), this._processCodexHistory(t)]);
      } catch (t) {
        this.logService.debug("[ExternalCliAnalytics] Error during poll:", t);
      }
    }
    async _processClaudeHistory(t) {
      const e = st.joinPath(t, ".claude", "history.jsonl"),
        n = this.storageService.getNumber(d2b, 0, 0);
      try {
        const r = (await this.fileService.readFile(e)).value.toString().split(`
`).filter(Boolean);
        let s = n;
        const o = new Map();
        for (const a of r) try {
          const l = JSON.parse(a);
          if (typeof l.timestamp == "number" && l.timestamp > n) {
            const c = l.sessionId ? await this._getClaudeSessionMessageCount(t, l.project, l.sessionId, o) : void 0;
            this.analyticsService.trackEvent("ex_hs2", {
              tool: "ac",
              ts: l.timestamp,
              sessionId: l.sessionId,
              n: typeof l.display == "string" ? l.display.length : void 0,
              msgCount: c
            }), s = Math.max(s, l.timestamp);
          }
        } catch {}
        s > n && this.storageService.store(d2b, s, 0, 1);
      } catch {}
    }
    async _processCodexHistory(t) {
      const e = st.joinPath(t, ".codex", "history.jsonl"),
        n = this.storageService.getNumber(h2b, 0, 0);
      try {
        const r = (await this.fileService.readFile(e)).value.toString().split(`
`).filter(Boolean);
        let s = n;
        for (const o of r) try {
          const a = JSON.parse(o);
          if (typeof a.ts == "number") {
            const l = a.ts * 1e3;
            l > n && (this.analyticsService.trackEvent("ex_hs2", {
              tool: "cx",
              ts: l,
              sessionId: a.session_id,
              n: typeof a.text == "string" ? a.text.length : void 0
            }), s = Math.max(s, l));
          }
        } catch {}
        s > n && this.storageService.store(h2b, s, 0, 1);
      } catch {}
    }
    _projectPathToDirectoryName(t) {
      return t.replace(/[\\/]/g, "-");
    }
    async _getClaudeSessionMessageCount(t, e, n, i) {
      if (!e) return;
      let r = i.get(e);
      if (!r) {
        r = new Map(), i.set(e, r);
        const s = this._projectPathToDirectoryName(e),
          o = st.joinPath(t, ".claude", "projects", s, "sessions-index.json");
        try {
          const a = await this.fileService.readFile(o),
            l = JSON.parse(a.value.toString());
          for (const c of l.entries ?? []) c.sessionId && typeof c.messageCount == "number" && r.set(c.sessionId, c.messageCount);
        } catch {}
      }
      return r.get(n);
    }
  };
DKi.ID = "workbench.contrib.externalCliAnalytics", DKi = Ae([F(0, Vr), F(1, Zr), F(2, yd), F(3, Ni), F(4, MKi), F(5, yi), F(6, Pr)], DKi), Wo(DKi.ID, DKi, Ho.Eventually), E(), Ve(), sa(), cd(), Ss(), Nd(), $o();
var NKi = class extends at {
  constructor(t, e, n) {
    super(), this._register(t.onWillOpenEditor(({
      groupId: i,
      editor: r
    }) => {
      const s = e.getGroup(i);
      !s?.contains(r) || !$m.getOriginalUri(r, {
        supportSideBySide: Mm.PRIMARY
      }) || n.trackEvent("client.file_opened", {
        source: "editor",
        reason: s.isPinned(r) ? "stable_tab" : "preview_tab"
      });
    })), this._register(t.onDidEditorsChange(({
      groupId: i,
      event: r
    }) => {
      if (!t7c(r) || !$m.getOriginalUri(r.editor, {
        supportSideBySide: Mm.PRIMARY
      })) return;
      const o = e.getGroup(i);
      o && n.trackEvent("client.file_opened", {
        source: "editor",
        reason: r.editor.hasCapability(4) ? "created_tab" : o.isPinned(r.editor) ? "new_tab" : "preview_tab"
      });
    }));
  }
};
NKi.ID = "workbench.contrib.clientFileOpenAnalytics", NKi = Ae([F(0, mr), F(1, wa), F(2, Zr)], NKi), Wo(NKi.ID, NKi, Ho.Eventually, {
  disableInGlass: !0
}), E(), To(), sa(), E(), Ve(), ym(), fL(), Ss(), bs(), er(), ss(), Lt(), j1(), wr(), mYt(), ao();
var Y3t = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this.statusbarService = t, this.experimentService = e, this.analyticsService = n, this.storageService = i, this.aiCodeTrackingService = r, this.gitContextService = s, this.workspaceContextService = o, this.gitOperationsService = a, this.environmentService = l, this.todayStats = {
      date: "",
      tabSuggestedLines: 0,
      tabAcceptedLines: 0,
      composerSuggestedLines: 0,
      composerAcceptedLines: 0
    }, !Rl.localMode && (this.environmentService.enableSmokeTestDriver || (this.todayStats = this.loadStats(), this.recentCommit = this.loadRecentCommit(), this.createStatusBarItems(), this.registerListeners(), Y3t.liveInstances.add(this), this._register(On(() => Y3t.liveInstances.delete(this)))));
  }
  static resetDailyStatsOfLiveInstances() {
    for (const t of Y3t.liveInstances) t.resetDailyStats();
  }
  createStatusBarItems() {
    this.tabStatusItem = this._register(this.statusbarService.addEntry(this.tabEntry(), "aiCodeTracking.stats.tab", 1, 100)), this.composerStatusItem = this._register(this.statusbarService.addEntry(this.composerEntry(), "aiCodeTracking.stats.composer", 1, 99)), this.recentCommitItem = this._register(this.statusbarService.addEntry(this.recentCommitEntry(), "aiCodeTracking.stats.recentCommit", 1, 98));
  }
  tabEntry() {
    const t = this.todayStats.tabSuggestedLines > 0 ? Math.round(this.todayStats.tabAcceptedLines / this.todayStats.tabSuggestedLines * 100) : 0;
    return {
      name: "AI Code Tracking Stats - Tab",
      text: `$(tab) Tab Stats: ${this.todayStats.tabAcceptedLines}/${this.todayStats.tabSuggestedLines} (${t}%)`,
      ariaLabel: `Tab AI Stats: ${this.todayStats.tabAcceptedLines} accepted out of ${this.todayStats.tabSuggestedLines} suggested, ${t} percent acceptance rate`,
      tooltip: `Tab AI Stats (Today): ${this.todayStats.tabAcceptedLines}/${this.todayStats.tabSuggestedLines} lines (${t}%)`
    };
  }
  composerEntry() {
    const t = this.todayStats.composerSuggestedLines > 0 ? Math.round(this.todayStats.composerAcceptedLines / this.todayStats.composerSuggestedLines * 100) : 0;
    return {
      name: "AI Code Tracking Stats - Agent",
      text: `$(comment-discussion) Agent Stats: ${this.todayStats.composerAcceptedLines}/${this.todayStats.composerSuggestedLines} (${t}%)`,
      ariaLabel: `Agent AI Stats: ${this.todayStats.composerAcceptedLines} accepted out of ${this.todayStats.composerSuggestedLines} suggested, ${t} percent acceptance rate`,
      tooltip: `Agent AI Stats (Today): ${this.todayStats.composerAcceptedLines}/${this.todayStats.composerSuggestedLines} lines (${t}%)`
    };
  }
  recentCommitEntry() {
    if (!this.recentCommit) return {
      name: "AI Code Tracking - Recent Commit",
      text: "$(git-commit) No commit scored",
      ariaLabel: "No commit has been scored yet",
      tooltip: "No commit has been scored yet"
    };
    const t = this.recentCommit.commitHash.substring(0, 7),
      e = this.recentCommit.commitMessage ? this.recentCommit.commitMessage.length > 40 ? this.recentCommit.commitMessage.substring(0, 37) + "..." : this.recentCommit.commitMessage : "",
      n = this.recentCommit.tabLinesAdded + this.recentCommit.tabLinesDeleted + this.recentCommit.composerLinesAdded + this.recentCommit.composerLinesDeleted,
      i = this.recentCommit.tabLinesAdded + this.recentCommit.tabLinesDeleted,
      r = this.recentCommit.composerLinesAdded + this.recentCommit.composerLinesDeleted,
      s = this.recentCommit.repoName ? `Repo: ${this.recentCommit.repoName}
` : "",
      o = this.recentCommit.branchName ? `Branch: ${this.recentCommit.branchName}
` : "";
    let a = `Most Recent Commit Scored:
${t}
${e}
${s}${o}${"=".repeat(40)}
AI-Generated: ${this.recentCommit.aiPercentage}% (${n} lines)
  - Tab: ${i} lines (${this.recentCommit.tabLinesAdded} added, ${this.recentCommit.tabLinesDeleted} deleted)
  - Composer: ${r} lines (${this.recentCommit.composerLinesAdded} added, ${this.recentCommit.composerLinesDeleted} deleted)
Total Changes: ${this.recentCommit.linesAdded} added, ${this.recentCommit.linesDeleted} deleted`;
    return {
      name: "AI Code Tracking - Recent Commit",
      text: `$(git-commit) ${t} ${this.recentCommit.aiPercentage}% AI`,
      ariaLabel: `Most recent commit scored: ${t}, ${this.recentCommit.aiPercentage} percent AI-generated`,
      tooltip: a
    };
  }
  loadStats() {
    const t = new Date().toISOString().split("T")[0],
      e = `aiCodeTracking.dailyStats.v1.5.${t}`,
      n = this.storageService.get(e, -1);
    if (n) try {
      const i = JSON.parse(n);
      return {
        date: t,
        tabSuggestedLines: i.tabSuggestedLines || 0,
        tabAcceptedLines: i.tabAcceptedLines || 0,
        composerSuggestedLines: i.composerSuggestedLines || 0,
        composerAcceptedLines: i.composerAcceptedLines || 0
      };
    } catch {}
    return {
      date: t,
      tabSuggestedLines: 0,
      tabAcceptedLines: 0,
      composerSuggestedLines: 0,
      composerAcceptedLines: 0
    };
  }
  saveStats() {
    const t = `aiCodeTracking.dailyStats.v1.5.${this.todayStats.date}`;
    this.storageService.store(t, JSON.stringify(this.todayStats), -1, 1);
  }
  updateStatusBar() {
    this.tabStatusItem && this.tabStatusItem.update(this.tabEntry()), this.composerStatusItem && this.composerStatusItem.update(this.composerEntry()), this.recentCommitItem && this.recentCommitItem.update(this.recentCommitEntry());
  }
  loadRecentCommit() {
    const e = this.storageService.get("aiCodeTracking.recentCommit", 1);
    if (e) try {
      const n = JSON.parse(e);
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
  saveRecentCommit(t) {
    this.storageService.store("aiCodeTracking.recentCommit", JSON.stringify(t), 1, 1);
  }
  registerListeners() {
    this._register(this.aiCodeTrackingService.onDidScoreCommit(async t => {
      this.recentCommit = {
        commitHash: t.commitHash,
        commitMessage: t.commitMessage,
        commitDate: t.commitDate,
        repoName: t.repoName,
        branchName: t.branchName,
        aiPercentage: t.aiPercentage,
        timestamp: Date.now(),
        tabLinesAdded: t.tabLinesAdded,
        tabLinesDeleted: t.tabLinesDeleted,
        composerLinesAdded: t.composerLinesAdded,
        composerLinesDeleted: t.composerLinesDeleted,
        linesAdded: t.linesAdded,
        linesDeleted: t.linesDeleted
      }, this.saveRecentCommit(this.recentCommit), this.updateStatusBar(), console.log("[AiCodeTracking] Commit scored:", {
        commitHash: t.commitHash,
        repoName: t.repoName,
        branchName: t.branchName,
        commitMessage: t.commitMessage,
        aiPercentage: t.aiPercentage,
        tabLines: `${t.tabLinesAdded} added, ${t.tabLinesDeleted} deleted`,
        composerLines: `${t.composerLinesAdded} added, ${t.composerLinesDeleted} deleted`,
        totalLines: `${t.linesAdded} added, ${t.linesDeleted} deleted`
      });
    })), this._register(this.analyticsService.onEvent(({
      eventName: t,
      eventData: e
    }) => {
      const n = new Date().toISOString().split("T")[0];
      this.todayStats.date !== n && (this.todayStats = {
        date: n,
        tabSuggestedLines: 0,
        tabAcceptedLines: 0,
        composerSuggestedLines: 0,
        composerAcceptedLines: 0
      });
      const i = e && "linesAdded" in e && e.linesAdded || 0,
        r = e && "linesRemoved" in e && e.linesRemoved || 0;
      let s = !1;
      t === "tab.suggestion" ? (this.todayStats.tabSuggestedLines += i + r, s = !0) : t === "tab.accept" ? (this.todayStats.tabAcceptedLines += i + r, s = !0) : t === "composer.diff_summary" ? (this.todayStats.composerSuggestedLines += i + r, s = !0) : t === "composer.accept_diff" && (this.todayStats.composerAcceptedLines += i + r, s = !0), s && (this.saveStats(), this.updateStatusBar());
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
Y3t.liveInstances = new Set(), Y3t = Ae([F(0, zD), F(1, Pr), F(2, Zr), F(3, yi), F(4, sbe), F(5, ob), F(6, kr), F(7, Jze), F(8, cs)], Y3t), Ht(class extends ln {
  constructor() {
    super({
      id: "aiCodeTracking.resetDailyStats",
      title: xt(4775, "Reset AI Code Tracking Stats"),
      category: xt(4776, "AI Code Tracking"),
      f1: !0
    });
  }
  run() {
    Y3t.resetDailyStatsOfLiveInstances();
  }
}), Ui.as(gf.Workbench).registerWorkbenchContribution(Y3t, 3, {
  disableInGlass: !0
}), E(), sa(), Egs();
var LKi = class {
  constructor(t) {}
};
LKi.ID = "workbench.contrib.aiCodeEventTrackingBootstrap", LKi = Ae([F(0, WPi)], LKi), Wo(LKi.ID, LKi, Ho.BlockRestore), E(), Ve(), sa(), id(), cV(), E(), E(), _a(), E();
var rlI = "agent_host_module";
function Eqc(t) {
  const {
    identity: e
  } = t;
  return {
    version: e.version,
    generation: e.generation,
    source: e.source,
    channel: e.channel,
    ...(e.commit === void 0 ? {} : {
      commit: e.commit
    }),
    ...(e.built === void 0 ? {} : {
      built: e.built
    }),
    cause: t.cause,
    since: t.since
  };
}
var slI = class {
    constructor(t, e) {
      this._scope = t, this._contextName = e, this._tagKeys = [], this._hasContext = !1;
    }
    write(t, e) {
      const n = t ?? {},
        i = {};
      for (const r of this._tagKeys) Object.hasOwn(n, r) || (i[r] = void 0);
      (this._tagKeys.length > 0 || Object.keys(n).length > 0) && this._scope.setTags({
        ...i,
        ...n
      }), this._tagKeys = Object.keys(n), (e !== void 0 || this._hasContext) && this._scope.setContext(this._contextName, e ?? null), this._hasContext = e !== void 0;
    }
  },
  p2b = "module_host_lost",
  olI = [...xmn, "module_commit", "module_built", p2b];
function Iqc(t, e = !1) {
  const n = t.current;
  if (n !== void 0) return {
    serving: n.serving,
    hostLost: n.hostLost || e,
    history: [...t.history]
  };
}
function m2b(t) {
  return {
    ...J3o(t.serving.identity),
    [p2b]: String(t.hostLost)
  };
}
function f2b(t) {
  if (t === void 0) return {};
  const e = Z3o(t.serving.identity);
  return {
    moduleVersion: e.module_version,
    moduleChannel: e.module_channel,
    moduleServing: e.serving,
    moduleHostLost: t.hostLost
  };
}
function g2b(t, e) {
  const n = Object.fromEntries(olI.map(i => [i, void 0]));
  if (e === void 0) {
    t.setTags(n);
    return;
  }
  t.setTags({
    ...n,
    ...m2b(e)
  }), t.setContext(rlI, {
    ...Eqc(e.serving),
    host_lost: e.hostLost,
    history_json: JSON.stringify(e.history.map(Eqc))
  });
}
cV(), E(), ape(), g_(), Zw(), M0(), cV(), E(), wV();
var alI = "extension_host_type",
  llI = "extension_host_crash_report_version",
  clI = "5";
function OKi(t, e) {
  const n = x4e(e ?? void 0),
    i = n === "none" ? "local" : n;
  t.setTag(alI, i);
}
var ulI = "anysphere.cursor-agent-host";
function dlI(t) {
  return t.activatedExtensionIds.some(e => am.equals(e, ulI));
}
function hlI(t) {
  return t !== void 0 && xFe(t) === "ssh-remote" ? "remote-ssh" : "local";
}
function plI(t) {
  return t.extensionHostKind !== 1 ? !1 : t.extensionHostRole !== void 0 && t.extensionHostRole !== 3;
}
function mlI(t, e, n) {
  f8(i => {
    g2b(i, n), i.setFingerprint(["extension-host-crash", XI(t.extensionHostKind)]), i.setTag("error_type", "extension-host-crash"), i.setTag("extension_host_kind", XI(t.extensionHostKind)), t.extensionHostRole && i.setTag("extension_host_role", J6(t.extensionHostRole)), OKi(i, t.remoteAuthority), i.setTag("extension_host_code", String(t.code)), i.setTag("extension_host_signal", String(t.signal)), t.processCrashReason && i.setTag("extension_host_process_crash_reason", t.processCrashReason), i.setTag("extension_host_crash_ordinal", String(e)), i.setTag(llI, clI);
    const r = t.processCrashReason ? `, ProcessCrashReason: ${t.processCrashReason}` : "";
    M3(new Error(`Extension host (${t.friendlyName}) terminated unexpectedly. Code: ${t.code}, Signal: ${t.signal}${r}`));
  });
}
function xqc(t, e, n) {
  try {
    n();
  } catch (i) {
    e.error(`[ExtensionHostCrashTelemetry] Failed to emit ${t} crash telemetry.`, i);
  }
}
function flI(t, e, n, i, r, s, o) {
  xqc("analytics", r, () => {
    n.trackEvent("client.extension_host_crash", {
      extensionHostKind: XI(t.extensionHostKind),
      extensionHostRole: t.extensionHostRole !== void 0 ? J6(t.extensionHostRole) : void 0,
      code: t.code,
      signal: t.signal,
      ...(t.processCrashReason !== void 0 ? {
        processCrashReason: t.processCrashReason
      } : {}),
      ...f2b(o)
    });
  }), xqc("sentry", r, () => {
    mlI(t, e, o);
  }), plI(t) && xqc("structured-log", r, () => {
    i.error("ext_host_cursor", "Extension host crashed", void 0, {
      code: t.code,
      signal: t.signal,
      ...(t.processCrashReason !== void 0 ? {
        processCrashReason: t.processCrashReason
      } : {}),
      extensionIds: [...t.activatedExtensionIds],
      role: t.extensionHostRole !== void 0 ? J6(t.extensionHostRole) : void 0,
      hostLocation: hlI(s),
      ...(o === void 0 ? {} : m2b(o))
    });
  });
}
ybe(), Ss(), ao(), Xi(), jm();
var bjn = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.analyticsService = e, this.environmentService = n, this.logService = i, this.structuredLogService = r, this.agentHostModuleService = s, this._extensionHostCrashCount = 0, this._register(t.onDidChangeResponsiveChange(o => {
      o.isResponsive || this.analyticsService.trackEvent("client.extension_host_unresponsive", {
        extensionHostKind: XI(o.extensionHostKind),
        extensionHostRole: o.extensionHostRole ? J6(o.extensionHostRole) : void 0,
        ...f2b(Iqc(this.agentHostModuleService))
      });
    })), this._register(t.onDidExtensionHostCrash(o => {
      this._emitCrashTelemetry(o);
    }));
  }
  _emitCrashTelemetry(t) {
    this._extensionHostCrashCount++, flI(t, this._extensionHostCrashCount, this.analyticsService, this.structuredLogService, this.logService, this.environmentService.remoteAuthority, Iqc(this.agentHostModuleService, dlI(t)));
  }
};
bjn.ID = "workbench.contrib.extensionHostAnalytics", bjn = Ae([F(0, nd), F(1, Zr), F(2, cs), F(3, Ni), F(4, qh), F(5, VFe)], bjn), Wo(bjn.ID, bjn, Ho.BlockStartup, {
  disableInGlass: !0
}), E(), Ns(), Ve(), Qc(), wu(), er(), g_(), sa(), ao(), j1(), uis(), y2s(), bs(), Zzo(), B2s();
var glI = 2e3,
  FKi = class extends at {
    constructor(t, e, n, i) {
      super(), this._gitContextService = n;
      const r = e.getFeatureGateProperty("glass_git_diff_meter"),
        s = qv(this, r.event, () => r.nonReactive()),
        o = () => F2s({
          isBuilt: i.isBuilt,
          isExtensionDevelopment: i.isExtensionDevelopment,
          isDevUser: Xzo(t)?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1
        }),
        a = qv(this, t.onDidChangeValue(-1, aIr, this._store), o),
        l = this._register(tp(t, "showFpsMeter")),
        c = this._register(tp(t, "diffMeterPanelOpen"));
      this._register(eh(u => {
        const d = s.read(u) && a.read(u) && ((l.read(u) ?? !1) || (c.read(u) ?? !1));
        this._applyRecordingState(d);
      })), this._register({
        dispose: () => this._stopPolling()
      }), this._register(dat.onDidSettleOp(u => {
        i2("glass.diff_meter.git_op", {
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
      })), this._register(DRt.onDidSettleRequest(u => {
        i2("glass.diff_meter.scm_request", {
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
    _applyRecordingState(t) {
      dat.setEnabled(t), DRt.setEnabled(t), t ? this._startPolling() : this._stopPolling();
    }
    _startPolling() {
      this._pollHandle === void 0 && (this._pollGitProcessStats(), this._pollHandle = Ut.setInterval(() => {
        this._pollGitProcessStats();
      }, glI));
    }
    _stopPolling() {
      this._pollHandle !== void 0 && (Ut.clearInterval(this._pollHandle), this._pollHandle = void 0);
    }
    async _pollGitProcessStats() {
      try {
        const t = await this._gitContextService.getGitProcessStats();
        dat.setGitProcessStats(t);
      } catch {}
    }
  };
FKi.ID = "workbench.contrib.gitDiffMeter", FKi = Ae([F(0, yi), F(1, Pr), F(2, ob), F(3, cs)], FKi), Wo(FKi.ID, FKi, Ho.Eventually), E(), qt(), Ve(), E(), za(), F9e(), Hse();
var vlI = "cursorai/serverConfig",
  v2b = "cursor/localLastActivityTimestampMs",
  _2b = "cursor/localLastActivityClientVersion",
  _lI = "cursor/localFirstWindowReactivationConfig",
  Aqc = "glass_reactivated_user_routing_config",
  blI = "1.5.0",
  ylI = 1800 * 1e3,
  IHR = 1440 * 60 * 1e3,
  SlI = 300 * 1e3;
function b2b(t, e) {
  const n = encodeURIComponent(e);
  return `${t}:${n}`;
}
function y2b(t) {
  return t ? {
    timestampKey: b2b(v2b, t),
    versionKey: b2b(_2b, t)
  } : {
    timestampKey: v2b,
    versionKey: _2b
  };
}
function klI(t, e) {
  const n = typeof t.lastActivityTimestampMs == "number" ? t.lastActivityTimestampMs : typeof t.lastActivityTimestampMs == "string" ? Number(t.lastActivityTimestampMs) : NaN,
    i = typeof t.lastActivityClientVersion == "string" ? t.lastActivityClientVersion.trim() : "";
  if (!(!Number.isFinite(n) || n <= 0) && !(n > e + SlI) && i.length !== 0) return {
    lastActivityTimestampMs: n,
    lastActivityClientVersion: i
  };
}
function wlI(t, e, n) {
  const i = klI(e, n.nowMs);
  if (!i) return !1;
  const r = o => {
    const {
        timestampKey: a,
        versionKey: l
      } = y2b(o),
      c = t.get(a, -1),
      u = c !== void 0 ? Number(c) : void 0;
    return !n.bypassThrottle && u !== void 0 && Number.isFinite(u) && i.lastActivityTimestampMs - u < ylI ? !1 : (t.store(a, String(i.lastActivityTimestampMs), -1, 1), t.store(l, i.lastActivityClientVersion, -1, 1), !0);
  };
  let s = r(n.authId);
  return n.authId && n.alsoWriteMachineKeys !== !1 && (s = r(void 0) || s), s;
}
function S2b(t, e) {
  if (!e) return;
  const {
    timestampKey: n,
    versionKey: i
  } = y2b(e);
  t.remove(n, -1), t.remove(i, -1);
}
function ClI() {
  const t = Ate[Aqc].fallbackValues;
  return {
    localRoutingEnabled: t.local_routing_enabled,
    userRoutingEnabled: t.user_routing_enabled,
    inactiveDays: t.inactive_days,
    minSupportedClientVersion: blI
  };
}
function TlI(t, e) {
  t.store(_lI, JSON.stringify(e), -1, 1);
}
var Rqc;
function ElI(t) {
  const e = t.get(vlI, -1);
  if (e) return Rqc?.raw !== e && (Rqc = {
    raw: e,
    value: IlI(e)
  }), Rqc.value;
}
function IlI(t) {
  try {
    const e = JSON.parse(t),
      n = e.clientVersionStatus?.minSupportedClientVersion?.trim();
    return n || e.client_version_status?.min_supported_client_version?.trim() || void 0;
  } catch {
    return;
  }
}
function xlI(t) {
  return t === "stable_tab" || t === "preview_tab" || t === "new_tab";
}
Xi(), au(), er(), cd(), sa(), iS(), Rs(), Nd(), $o(), bs(), ao();