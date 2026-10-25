var gUx = ".md",
  pry = {
    command: "cursor.commands.recentlyUsed",
    skill: "cursor.skills.recentlyUsed",
    subagent: "cursor.subagents.recentlyUsed"
  },
  mry = "cursor.recentlyUsed.globalOrder",
  kpu = 5,
  wpu = 15,
  Cpu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
      super(), this.fileService = t, this.logService = e, this.contextService = n, this.editorService = i, this.editorGroupsService = r, this.analyticsService = s, this.pathService = o, this.workbenchEnvironmentService = a, this.storageService = l, this.globalCommandsService = c, this.teamCommandsService = u, this.commandService = d, this.pluginsProviderService = h, this.experimentService = p, this.instantiationService = f, this.cursorRulesService = g, this._onDidChangeCommands = this._register(new Ze()), this.onDidChangeCommands = this._onDidChangeCommands.event, this._initialized = !1, this._watchers = this._register(new Pt()), this.workspaceCommandsDirs = [], this.workspaceClaudeCommandsDirs = [], this._publishedCommands = new Map(), this._publishedCommandUris = new Map(), this._publishedCommandSources = new Map(), this._publishedGlobalCommandMetadata = new Map(), this._publishedPluginCommandMetadata = new Map(), this._refreshGeneration = 0, this.recentlyUsed = new Map([["command", []], ["skill", []], ["subagent", []]]), this.recentlyUsedGlobalOrder = [], this.thirdPartyExtensibilityObservable = this._register(tp(this.storageService, "thirdPartyExtensibilityEnabled")), this._register(this.contextService.onDidChangeWorkspaceFolders(() => {
        this.reset();
      })), this._register(this.fileService.onDidFilesChange(_ => this.onDidFilesChange(_))), this._register(this.teamCommandsService.onDidChangeTeamCommands(() => {
        this.refresh();
      })), this._register(this.globalCommandsService.onDidChangeGlobalCommands(() => {
        this.refresh();
      })), this._register(this.cursorRulesService.onDidChangeRules(() => {
        this.refresh();
      })), this._register(this.pluginsProviderService.onDidPluginsChange(() => {
        this.refresh();
      })), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(() => {
        this.refresh();
      })), this._register(lF(this.thirdPartyExtensibilityObservable, () => {
        this.setupWatchers(), this.refresh();
      })), this.loadAllRecentlyUsed(), this.initialize();
    }
    async onDidFilesChange(t) {
      const e = this.thirdPartyExtensibilityObservable.get(),
        n = [...this.workspaceCommandsDirs];
      e && n.push(...this.workspaceClaudeCommandsDirs), this.personalCommandsDir && n.push(this.personalCommandsDir), e && this.personalClaudeCommandsDir && n.push(this.personalClaudeCommandsDir), n.some(i => t.affects(i)) && (await this.refresh());
    }
    async reset() {
      this.clearState(), await this.initialize();
    }
    clearState() {
      const t = this._publishedCommands.size > 0;
      this._initialized = !1, this._publishedCommands = new Map(), this._publishedCommandUris = new Map(), this._publishedCommandSources = new Map(), this._publishedGlobalCommandMetadata = new Map(), this._publishedPluginCommandMetadata = new Map(), this._watchers.clear(), t && this._onDidChangeCommands.fire();
    }
    async initialize(t) {
      if (this._initialized) return;
      if (this._initializingPromise) {
        await (t ? QE(this._initializingPromise, t) : this._initializingPromise);
        return;
      }
      const e = this._initializingPromise = this.doInitialize().finally(() => {
        this._initializingPromise = void 0;
      });
      await (t ? QE(e, t) : e);
    }
    async doInitialize() {
      await this.discoverCommandsDirs(), this.setupWatchers(), await this.refreshStartupCommands(), this._initialized = !0;
    }
    async refreshStartupCommands() {
      for (; (await this.refreshInternal()) === "stale";);
    }
    setupWatchers() {
      this._watchers.clear();
      const t = this.thirdPartyExtensibilityObservable.get(),
        e = [...this.workspaceCommandsDirs];
      t && e.push(...this.workspaceClaudeCommandsDirs), this.personalCommandsDir && e.push(this.personalCommandsDir), t && this.personalClaudeCommandsDir && e.push(this.personalClaudeCommandsDir);
      for (const n of e) this._watchers.add(this.fileService.watch(n));
    }
    async refresh() {
      await this.refreshInternal();
    }
    async refreshInternal() {
      const t = ++this._refreshGeneration,
        e = this._publishedCommands,
        n = {
          commands: new Map(),
          commandUris: new Map(),
          commandSources: new Map(),
          globalCommandMetadataByFilename: new Map(),
          pluginCommandMetadata: new Map(),
          visitedDirs: new Set()
        };
      try {
        await this.loadAllCommands(n);
      } catch {
        return "failed";
      }
      if (t !== this._refreshGeneration) return "stale";
      const i = this.detectChanges(e, n.commands);
      return this._publishedCommands = n.commands, this._publishedCommandUris = n.commandUris, this._publishedCommandSources = n.commandSources, this._publishedGlobalCommandMetadata = n.globalCommandMetadataByFilename, this._publishedPluginCommandMetadata = n.pluginCommandMetadata, i && this._onDidChangeCommands.fire(), "published";
    }
    detectChanges(t, e) {
      if (t.size !== e.size) return !0;
      for (const [n, i] of e) {
        const r = t.get(n);
        if (!r || i.content !== r.content) return !0;
      }
      return !1;
    }
    async loadAllCommands(t) {
      const e = this.experimentService.checkFeatureGate("enable_cc_plugin_import", {
          disableExposureLog: !1
        }),
        n = this.thirdPartyExtensibilityObservable.get();
      await this.loadTeamCommands(t), await this.loadGlobalCommands(t);
      const i = {
        allowExtensibilityCommands: n && e
      };
      if (i.allowExtensibilityCommands && (await this.loadPluginCommands(i, t)), n) for (const r of this.workspaceClaudeCommandsDirs) (await this.fileService.exists(r)) && (await this.loadCommandsFromDirectory(r, !1, t));
      for (const r of this.workspaceCommandsDirs) (await this.fileService.exists(r)) && (await this.loadCommandsFromDirectory(r, !1, t));
      n && this.personalClaudeCommandsDir && (await this.fileService.exists(this.personalClaudeCommandsDir)) && (await this.loadCommandsFromDirectory(this.personalClaudeCommandsDir, !0, t)), this.personalCommandsDir && (await this.fileService.exists(this.personalCommandsDir)) && (await this.loadCommandsFromDirectory(this.personalCommandsDir, !0, t));
    }
    getCommandDisplayName(t) {
      return t.replace(/\.(md|mcp|txt)$/i, "");
    }
    hasCommandDisplayName(t, e) {
      const n = e.toLowerCase();
      for (const i of t.commands.keys()) if (this.getCommandDisplayName(i).toLowerCase() === n) return !0;
      return !1;
    }
    async loadGlobalCommands(t) {
      try {
        const e = await this.globalCommandsService.getGlobalCommands(),
          n = await this.computeAllWorkspaceFoldersAreGitRepos(),
          i = new Set(),
          r = await this.getLocalSkillDisplayNamesLowercased();
        for (const s of e) {
          const o = s.name?.trim();
          if (!o || s.requiresAllWorkspaceFoldersAreGitRepos && !n) continue;
          const a = this.getCommandDisplayName(o),
            l = a.toLowerCase();
          if (i.has(l) || this.hasCommandDisplayName(t, a) || r.has(l)) continue;
          i.add(l);
          const c = /\.(md|mcp|txt)$/i.test(o) ? o : `${a}.md`;
          t.commands.set(c, {
            filename: c,
            content: s.content
          }), t.commandSources.set(c, "global"), t.globalCommandMetadataByFilename.set(c, {
            availability: s.availability,
            description: s.description,
            argumentHint: s.argumentHint
          });
        }
      } catch (e) {
        this.logService.error("Failed to load global commands:", e);
      }
    }
    async getLocalSkillDisplayNamesLowercased() {
      const t = new Set();
      try {
        const e = await this.cursorRulesService.getAllRules();
        for (const n of e) {
          const i = fUx(n);
          i && t.add(i.toLowerCase());
        }
      } catch (e) {
        this.logService.warn("Failed to enumerate local skills while loading global commands:", e);
      }
      return t;
    }
    async computeAllWorkspaceFoldersAreGitRepos() {
      const t = this.contextService.getWorkspace().folders;
      if (t.length === 0) return !1;
      for (const e of t) if (!(await this.folderIsInGitRepo(e.uri))) return !1;
      return !0;
    }
    async folderIsInGitRepo(t) {
      let e = t;
      for (;;) {
        const n = js(e, ".git");
        try {
          if (await this.fileService.exists(n)) return !0;
        } catch (r) {
          this.logService.warn(`Failed to check for .git entry at ${n.toString()}:`, r);
        }
        const i = Dc(e);
        if (i.toString() === e.toString()) return !1;
        e = i;
      }
    }
    async loadTeamCommands(t) {
      try {
        const e = await this.teamCommandsService.getTeamCommands();
        for (const n of e) {
          const i = {
            filename: n.name,
            content: n.content
          };
          t.commands.has(n.name) || (t.commands.set(n.name, i), t.commandSources.set(n.name, "team"));
        }
      } catch (e) {
        this.logService.error("Failed to load team commands:", e);
      }
    }
    shouldLoadPluginCommand(t, e) {
      switch (t.pluginSource) {
        case "claude-plugin":
        case "cursor-first-party":
        case "cursor-third-party":
        case "user-local":
        case "extension":
          return e.allowExtensibilityCommands;
        case void 0:
          return !1;
        default:
          return t.pluginSource;
      }
    }
    async loadPluginCommands(t, e) {
      try {
        const n = await this.pluginsProviderService.getPluginCommands();
        for (const i of n ?? []) {
          if (!this.shouldLoadPluginCommand(i, t)) continue;
          const r = i.filename;
          e.commands.has(r) || (e.commands.set(r, {
            filename: r,
            content: i.content
          }), e.commandSources.set(r, "plugin"), e.commandUris.set(r, st.file(i.filePath)), e.pluginCommandMetadata.set(r, {
            name: i.name,
            description: i.description,
            argumentHint: i.argumentHint,
            pluginName: i.pluginName,
            marketplace: i.marketplace,
            pluginId: i.pluginId,
            marketplaceId: i.marketplaceId
          }));
        }
      } catch (n) {
        this.logService.error("Failed to load plugin commands:", n);
      }
    }
    generateCommandKey(t, e) {
      const n = e ? this.findPersonalCommandsDir(t) : this.findWorkspaceCommandsDir(t);
      if (!n) return t.path;
      let i = this.getRelativePath(t, n);
      if (!e && this.contextService.getWorkspace().folders.length > 1) {
        const r = this.contextService.getWorkspaceFolder(t);
        if (r) return `${r.name}/${i}`;
      }
      return i;
    }
    findPersonalCommandsDir(t) {
      return this.personalCommandsDir && t.path.startsWith(this.personalCommandsDir.path) ? this.personalCommandsDir : this.personalClaudeCommandsDir && t.path.startsWith(this.personalClaudeCommandsDir.path) ? this.personalClaudeCommandsDir : this.personalCommandsDir;
    }
    findWorkspaceCommandsDir(t) {
      for (const n of this.workspaceCommandsDirs) if (t.path.startsWith(n.path)) return n;
      for (const n of this.workspaceClaudeCommandsDirs) if (t.path.startsWith(n.path)) return n;
      const e = this.contextService.getWorkspaceFolder(t);
      return e ? st.joinPath(e.uri, ".cursor", "commands") : void 0;
    }
    getRelativePath(t, e) {
      let n = t.path.substring(e.path.length);
      return n.startsWith("/") && (n = n.substring(1)), n;
    }
    async loadCommandsFromDirectory(t, e, n, i = 0) {
      if (i > 10) return;
      const s = await this.fileService.resolve(t, {
          resolveMetadata: !0
        }),
        o = s.resource.toString();
      if (!n.visitedDirs.has(o) && (n.visitedDirs.add(o), !!s.children)) for (const a of s.children) a.isDirectory ? await this.loadCommandsFromDirectory(a.resource, e, n, i + 1) : this.isCommandFile(a) && (await this.loadCommand(a, e, n));
    }
    async loadCommand(t, e, n) {
      const i = await this.tryReadFile(t.resource);
      if (!i) return;
      const s = t.resource.path.includes("/.claude/commands") ? this.removeFrontmatter(i) : i;
      if (!s.trim()) return;
      const o = this.generateCommandKey(t.resource, e),
        a = {
          filename: o,
          content: s
        };
      n.commands.set(o, a), n.commandUris.set(o, t.resource), n.commandSources.set(o, e ? "user" : "project");
    }
    isCommandFile(t) {
      return !!t.name && (t.name.endsWith(gUx) || t.name.endsWith(".txt"));
    }
    async tryReadFile(t) {
      try {
        if ((await this.fileService.stat(t)).size > 10485760) {
          this.logService.warn(`Skipping command file ${t.toString()}: exceeds size limit`);
          return;
        }
        const r = (await this.fileService.readFile(t)).value.toString();
        return r.trim() ? r : void 0;
      } catch {
        return;
      }
    }
    removeFrontmatter(t) {
      if (!t.startsWith("---")) return t;
      const e = t.split(`
`);
      let n = -1;
      for (let i = 1; i < e.length; i++) if (e[i] === "---") {
        n = i;
        break;
      }
      return n > 0 ? e.slice(n + 1).join(`
`) : t;
    }
    async getCommands(t) {
      return await this.initialize(t), Array.from(this._publishedCommands.values());
    }
    findNeighboringEditorGroup() {
      const t = this.editorGroupsService.activeGroup,
        e = this.editorGroupsService.findGroup({
          direction: 2
        }, t);
      if (e) return e;
      const n = this.editorGroupsService.findGroup({
        direction: 3
      }, t);
      return n || this.editorGroupsService.findGroup({
        direction: 1
      }, t) || null;
    }
    getCommandEditorGroup(t) {
      if (t?.preferNeighboringGroup && t.openToSide) {
        const e = this.findNeighboringEditorGroup();
        if (e) return e;
      }
      if (t?.openToSide) return _2;
    }
    hasCommandUri(t) {
      return this._publishedCommandUris.has(t);
    }
    getCommandSourceUrisCached() {
      return this._publishedCommandUris;
    }
    getCommandSourceUri(t) {
      return this._publishedCommandUris.get(t);
    }
    formatGlobalCommandPreviewContents(t, e, n) {
      const i = [`# /${this.getCommandDisplayName(t)}`];
      n?.description && i.push(n.description);
      const r = ["**Source:** Global command"];
      return n?.globalAvailability && r.push(`**Availability:** ${this.formatGlobalCommandAvailability(n.globalAvailability)}`), n?.argumentHint && r.push(`**Arguments:** \`${n.argumentHint}\``), i.push(r.join(`  
`)), i.push("## Instruction"), i.push(e), i.join(`

`);
    }
    formatGlobalCommandAvailability(t) {
      switch (t) {
        case qpe.AllAgents:
          return "All agents";
        case qpe.CloudOnly:
          return "Cloud only";
        case qpe.LocalOnly:
          return "Local only";
        default:
          return t;
      }
    }
    async openGlobalCommandPreview(t, e, n) {
      const i = this.getCommandMetadata(t),
        r = this.instantiationService.createInstance(EYc, this.getCommandDisplayName(t), this.formatGlobalCommandPreviewContents(t, e, i));
      await this.editorService.openEditor(r, {
        pinned: !0,
        ...(n?.preserveFocus !== void 0 ? {
          preserveFocus: n.preserveFocus
        } : n?.preferNeighboringGroup ? {
          preserveFocus: !0
        } : {})
      }, this.getCommandEditorGroup(n));
    }
    async openCommand(t, e) {
      await this.initialize();
      const n = this._publishedCommandUris.get(t);
      if (!n) {
        if (this.getCommandMetadata(t)?.source === "global" && !this.workbenchEnvironmentService.isGlass) {
          const s = this._publishedCommands.get(t);
          s && (await this.openGlobalCommandPreview(t, s.content, e));
        }
        return;
      }
      const i = {
        pinned: !0
      };
      if (e?.preserveFocus !== void 0 ? i.preserveFocus = e.preserveFocus : e?.preferNeighboringGroup && (i.preserveFocus = !0), this.workbenchEnvironmentService.isGlass) {
        await this.commandService.executeCommand("glass.openFileInStableTab", {
          uri: n.toJSON()
        });
        return;
      }
      await this.editorService.openEditor({
        resource: n,
        options: i
      }, this.getCommandEditorGroup(e));
    }
    async getCommand(t) {
      return await this.initialize(), this._publishedCommands.get(t);
    }
    getCommandMetadata(t) {
      const e = this._publishedCommandSources.get(t);
      if (!e) return;
      if (e === "global") {
        const c = this._publishedGlobalCommandMetadata.get(t);
        return {
          source: "global",
          globalAvailability: c?.availability,
          description: c?.description,
          argumentHint: c?.argumentHint,
          isClaudeCommand: !1
        };
      }
      if (e === "team") return {
        source: "team",
        isClaudeCommand: !1
      };
      if (e === "plugin") {
        const c = this._publishedPluginCommandMetadata.get(t);
        return {
          source: "plugin",
          isClaudeCommand: !1,
          ...(c && {
            name: c.name,
            description: c.description,
            argumentHint: c.argumentHint
          }),
          pluginName: c?.pluginName,
          marketplace: c?.marketplace,
          pluginId: c?.pluginId,
          marketplaceId: c?.marketplaceId
        };
      }
      const n = this._publishedCommandUris.get(t);
      if (!n) return;
      const i = n.path.includes("/.claude/commands"),
        r = i ? "/.claude/commands/" : "/.cursor/commands/",
        s = n.path.lastIndexOf(r);
      if (s === -1) return {
        source: e,
        isClaudeCommand: i
      };
      const o = n.path.substring(s + r.length),
        a = o.lastIndexOf("/"),
        l = a > 0 ? o.substring(0, a) : void 0;
      return {
        source: e,
        subdirectory: l,
        isClaudeCommand: i
      };
    }
    getCommandTargetDirectory(t) {
      if (t) {
        const e = this.pathService.userHome({
          preferLocal: !0
        });
        return st.joinPath(e, ".cursor", "commands");
      } else {
        const e = this.contextService.getWorkspace();
        if (!e.folders.length) throw new Error("No workspace folder available for project commands");
        return st.joinPath(e.folders[0].uri, ".cursor", "commands");
      }
    }
    getCommandUri(t, e) {
      const n = this.getCommandTargetDirectory(e),
        i = `${t}.md`;
      return st.joinPath(n, i);
    }
    async createCommand(t, e, n) {
      const i = this.getCommandTargetDirectory(n);
      (await this.fileService.exists(i)) || (await this.fileService.createFolder(i));
      const r = `${t}.md`,
        s = st.joinPath(i, r);
      return await this.fileService.writeFile(s, Ar.fromString(e)), await this.refresh(), s;
    }
    async discoverCommandsDirs() {
      const t = this.pathService.userHome({
        preferLocal: !0
      });
      this.personalCommandsDir = st.joinPath(t, ".cursor", "commands"), this.personalClaudeCommandsDir = st.joinPath(t, ".claude", "commands"), this.workspaceCommandsDirs = [], this.workspaceClaudeCommandsDirs = [];
      const e = this.contextService.getWorkspace().folders;
      for (const n of e) {
        const i = st.joinPath(n.uri, ".cursor", "commands"),
          r = st.joinPath(n.uri, ".claude", "commands");
        this.workspaceCommandsDirs.push(i), this.workspaceClaudeCommandsDirs.push(r);
      }
    }
    loadAllRecentlyUsed() {
      const t = ["command", "skill", "subagent"];
      for (const n of t) {
        const i = this.storageService.get(pry[n], 0);
        if (i) try {
          const r = JSON.parse(i);
          Array.isArray(r) && this.recentlyUsed.set(n, r.slice(0, kpu));
        } catch {
          this.recentlyUsed.set(n, []);
        }
      }
      const e = this.storageService.get(mry, 0);
      if (e) try {
        const n = JSON.parse(e);
        Array.isArray(n) && (this.recentlyUsedGlobalOrder = n.filter(i => typeof i == "object" && i !== null && "type" in i && "identifier" in i && typeof i.type == "string" && typeof i.identifier == "string").slice(0, wpu));
      } catch {
        this.recentlyUsedGlobalOrder = [];
      }
    }
    saveRecentlyUsed(t) {
      const e = this.recentlyUsed.get(t) ?? [];
      this.storageService.store(pry[t], JSON.stringify(e), 0, 0);
    }
    saveRecentlyUsedGlobalOrder() {
      this.storageService.store(mry, JSON.stringify(this.recentlyUsedGlobalOrder), 0, 0);
    }
    getRecentlyUsed(t) {
      return [...(this.recentlyUsed.get(t) ?? [])];
    }
    getRecentlyUsedGlobalOrder() {
      return [...this.recentlyUsedGlobalOrder];
    }
    markAsRecentlyUsed(t, e) {
      const n = this.recentlyUsed.get(t) ?? [],
        i = n.indexOf(e);
      i !== -1 && n.splice(i, 1), n.unshift(e), n.length > kpu && (n.length = kpu), this.recentlyUsed.set(t, n), this.saveRecentlyUsed(t);
      const r = this.recentlyUsedGlobalOrder.findIndex(s => s.type === t && s.identifier === e);
      r !== -1 && this.recentlyUsedGlobalOrder.splice(r, 1), this.recentlyUsedGlobalOrder.unshift({
        type: t,
        identifier: e
      }), this.recentlyUsedGlobalOrder.length > wpu && (this.recentlyUsedGlobalOrder.length = wpu), this.saveRecentlyUsedGlobalOrder();
    }
  };
Cpu = Ae([F(0, Vr), F(1, Ni), F(2, kr), F(3, mr), F(4, wa), F(5, Zr), F(6, yd), F(7, cs), F(8, yi), F(9, Gxi), F(10, hry), F(11, sr), F(12, Gx), F(13, Pr), F(14, _n), F(15, SR)], Cpu), Cn(TV, Cpu, 1), E(), Ve(), qt(), Un(), kt(), Rs(), cC(), Mu();
var Tpu = class extends at {
  constructor(t, e) {
    super(), this.instantiationService = t, this.cursorAuthenticationService = e, this._onDidChangeTeamCommands = this._register(new Ze()), this.onDidChangeTeamCommands = this._onDidChangeTeamCommands.event, this.teamCommands = [], this._initialized = !1, this.dashboardClient = this.instantiationService.createInstance(gb, {
      service: Urn
    }), this.cursorAuthenticationService.addLoginChangedListener(async () => {
      await this.refreshTeamCommands();
    }), this.initialize();
  }
  async initialize() {
    if (!this._initialized) return this._initializingPromise ? this._initializingPromise : (this._initializingPromise = this.loadTeamCommands().then(() => {
      this._initialized = !0;
    }).finally(() => {
      this._initializingPromise = void 0;
    }), this._initializingPromise);
  }
  async loadTeamCommands() {
    try {
      if (!(await this.cursorAuthenticationService.getAccessToken())) {
        this.teamCommands = [];
        return;
      }
      const n = await (await this.dashboardClient.get()).getTeamCommands(new nJr({
        activeOnly: !0
      }));
      this.teamCommands = n.commands.map(i => ({
        id: i.id,
        name: i.name,
        content: i.content,
        description: i.description || void 0,
        isActive: i.isActive
      })), this._onDidChangeTeamCommands.fire();
    } catch (t) {
      console.error("Failed to load team commands:", t), this.teamCommands = [];
    }
  }
  async getTeamCommands() {
    return await this.initialize(), [...this.teamCommands];
  }
  async refreshTeamCommands() {
    await this.loadTeamCommands();
  }
};
Tpu = Ae([F(0, _n), F(1, ts)], Tpu), Cn(hry, Tpu, 1, 1), E(), Ve(), qt(), Un(), kt(), er(), ao(), Rs(), cC(), Mu(), pRn(), Ng();
var vUx = "cursor.commands.globalCommands",
  _Ux = Ge.enum([qpe.AllAgents, qpe.CloudOnly, qpe.LocalOnly]),
  bUx = Ge.object({
    name: Ge.string(),
    content: Ge.string(),
    description: Ge.string().optional(),
    argumentHint: Ge.string().optional(),
    availability: _Ux,
    requiresAllWorkspaceFoldersAreGitRepos: Ge.boolean().optional()
  }).transform(t => ({
    name: t.name,
    content: t.content,
    description: t.description,
    argumentHint: t.argumentHint,
    availability: t.availability,
    requiresAllWorkspaceFoldersAreGitRepos: t.requiresAllWorkspaceFoldersAreGitRepos ?? !1
  })),
  yUx = Ge.array(bUx);
function SUx(t) {
  return t ? "glass" : "classic";
}
var Epu = class extends at {
  constructor(t, e, n, i) {
    super(), this.instantiationService = t, this.storageService = e, this.workbenchEnvironmentService = n, this.cursorAuthenticationService = i, this._onDidChangeGlobalCommands = this._register(new Ze()), this.onDidChangeGlobalCommands = this._onDidChangeGlobalCommands.event, this.globalCommands = [], this._initialized = !1, this.dashboardClient = this.instantiationService.createInstance(gb, {
      service: Urn
    }), this.restoreGlobalCommandsFromStorage(), this.cursorAuthenticationService.addLoginChangedListener(async () => {
      await this.refreshGlobalCommands();
    }), this.initialize();
  }
  async initialize() {
    if (!this._initialized) return this._initializingPromise ? this._initializingPromise : (this._initializingPromise = this.loadGlobalCommands().then(() => {
      this._initialized = !0;
    }).finally(() => {
      this._initializingPromise = void 0;
    }), this._initializingPromise);
  }
  async loadGlobalCommands() {
    const t = n => {
        switch (n) {
          case Fqt.ALL_AGENTS:
            return qpe.AllAgents;
          case Fqt.CLOUD_ONLY:
            return qpe.CloudOnly;
          case Fqt.LOCAL_ONLY:
            return qpe.LocalOnly;
          case Fqt.UNSPECIFIED:
          default:
            return qpe.AllAgents;
        }
      },
      e = this.workbenchEnvironmentService.isGlass ? lIn.GLASS : lIn.CLASSIC;
    try {
      if (!(await this.cursorAuthenticationService.getAccessToken())) return;
      const r = await (await this.dashboardClient.get()).getGlobalCommands(new iJr({
        surface: e
      }));
      this.globalCommands = r.commands.map(s => ({
        name: s.name,
        content: s.content,
        description: s.description || void 0,
        argumentHint: s.argumentHint || void 0,
        availability: t(s.availability),
        requiresAllWorkspaceFoldersAreGitRepos: s.requiresAllWorkspaceFoldersAreGitRepos === !0
      })), this.persistGlobalCommands(), this._onDidChangeGlobalCommands.fire();
    } catch (n) {
      console.error("Failed to load global commands:", n);
    }
  }
  persistGlobalCommands() {
    this.storageService.store(this.getStorageKey(), JSON.stringify(this.globalCommands), -1, 1);
  }
  restoreGlobalCommandsFromStorage() {
    try {
      const t = this.storageService.get(this.getStorageKey(), -1);
      if (!t) return;
      const e = yUx.safeParse(JSON.parse(t));
      if (!e.success) return;
      this.globalCommands = e.data;
    } catch (t) {
      console.error("Failed to restore cached global commands:", t);
    }
  }
  getStorageKey() {
    const t = SUx(!!this.workbenchEnvironmentService.isGlass);
    return `${vUx}.${t}`;
  }
  async getGlobalCommands() {
    return await this.initialize(), [...this.globalCommands];
  }
  async refreshGlobalCommands() {
    await this.loadGlobalCommands();
  }
};
Epu = Ae([F(0, _n), F(1, yi), F(2, cs), F(3, ts)], Epu), Cn(Gxi, Epu, 1, 1), E(), E(), zo(), Ng(), qt(), Ve(), Un(), Xi(), er(), Vzl();
var kLt = Ko.number().int().nonnegative(),
  GWn = Ko.number().finite().nonnegative().optional(),
  kUx = Ko.object({
    selected: kLt,
    removed: kLt,
    submittedFromMenu: kLt,
    submittedFromRawText: kLt,
    applied: kLt,
    agentRead: kLt
  }).passthrough(),
  wUx = Ko.object({
    selectedAtMs: GWn,
    removedAtMs: GWn,
    submittedFromMenuAtMs: GWn,
    submittedFromRawTextAtMs: GWn,
    appliedAtMs: GWn,
    agentReadAtMs: GWn
  }).passthrough(),
  CUx = Ko.object({
    syncEligibility: Ko.enum(["server-safe", "local-only"]),
    counters: kUx,
    lastAt: wUx
  }).passthrough(),
  TUx = Ko.object({
    schemaVersion: Ko.literal(1),
    revision: kLt.catch(0),
    entries: Ko.record(Ko.string(), Ko.unknown())
  }).passthrough(),
  EUx = Ko.object({
    schemaVersion: kLt
  }),
  IUx = {
    selected: 0,
    removed: 0,
    submittedFromMenu: 0,
    submittedFromRawText: 0,
    applied: 0,
    agentRead: 0
  },
  Ipu = {
    schemaVersion: 1,
    revision: 0,
    entries: new Map(),
    unknownFields: {}
  };
function fry(t) {
  return Math.max(t.lastAt.selectedAtMs ?? 0, t.lastAt.removedAtMs ?? 0, t.lastAt.submittedFromMenuAtMs ?? 0, t.lastAt.submittedFromRawTextAtMs ?? 0, t.lastAt.appliedAtMs ?? 0, t.lastAt.agentReadAtMs ?? 0);
}
function xUx(t) {
  const e = t.entries.size <= zzl ? t.entries : new Map([...t.entries.entries()].sort((n, i) => fry(i[1]) - fry(n[1])).slice(0, zzl));
  return {
    ...t,
    entries: e
  };
}
function gry(t) {
  return {
    ...t.unknownFields,
    schemaVersion: t.schemaVersion,
    revision: t.revision,
    entries: Object.fromEntries(t.entries)
  };
}
function AUx(t) {
  return JSON.stringify(gry(t));
}
function vry(t) {
  return JSON.stringify(gry(t), (e, n) => n === null || Array.isArray(n) || typeof n != "object" ? n : Object.fromEntries(Object.entries(n).sort(([i], [r]) => i < r ? -1 : i > r ? 1 : 0)));
}
function etr(t, e) {
  return {
    ...t,
    [e]: t[e] + 1
  };
}
function ttr(t, e, n) {
  return {
    ...t,
    [e]: Math.max(t[e] ?? 0, n)
  };
}
function RUx(t, e) {
  const n = t ?? {
      syncEligibility: e.subject.syncEligibility,
      counters: IUx,
      lastAt: {}
    },
    i = n.syncEligibility === "local-only" || e.subject.syncEligibility === "local-only" ? "local-only" : "server-safe";
  switch (e.action) {
    case "selected":
      return {
        ...n,
        syncEligibility: i,
        counters: etr(n.counters, "selected"),
        lastAt: ttr(n.lastAt, "selectedAtMs", e.occurredAtMs)
      };
    case "removed":
      return {
        ...n,
        syncEligibility: i,
        counters: etr(n.counters, "removed"),
        lastAt: ttr(n.lastAt, "removedAtMs", e.occurredAtMs)
      };
    case "submitted":
      {
        const r = e.entryMethod === "menu" ? "submittedFromMenu" : "submittedFromRawText",
          s = e.entryMethod === "menu" ? "submittedFromMenuAtMs" : "submittedFromRawTextAtMs";
        return {
          ...n,
          syncEligibility: i,
          counters: etr(n.counters, r),
          lastAt: ttr(n.lastAt, s, e.occurredAtMs)
        };
      }
    case "applied":
      return {
        ...n,
        syncEligibility: i,
        counters: etr(n.counters, "applied"),
        lastAt: ttr(n.lastAt, "appliedAtMs", e.occurredAtMs)
      };
    case "agent_read":
      return {
        ...n,
        syncEligibility: i,
        counters: etr(n.counters, "agentRead"),
        lastAt: ttr(n.lastAt, "agentReadAtMs", e.occurredAtMs)
      };
    default:
      return e;
  }
}
var xpu = class extends at {
  constructor(t, e) {
    super(), this.storageService = t, this.logService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
    const {
      storage: n
    } = this.readStorage();
    this._fingerprint = vry(n), this._snapshot = this.createSnapshot(n);
    const i = this._register(new Pt());
    this._register(this.storageService.onDidChangeValue(0, Gxs, i)(() => {
      const r = this.readStorage();
      r.status === "writable" && this.applyStorage(r.storage);
    }));
  }
  getSnapshot() {
    return this._snapshot;
  }
  record(t) {
    if (!Number.isFinite(t.occurredAtMs) || t.occurredAtMs < 0) {
      this.logService.warn("[slash-usage] ignored occurrence with invalid timestamp");
      return;
    }
    const e = Qot(t.subject);
    if (!jCi(e)) {
      this.logService.warn("[slash-usage] ignored occurrence with invalid subject key");
      return;
    }
    this.mutate(n => {
      const i = new Map(n.entries);
      return i.set(e, RUx(i.get(e), t)), {
        ...n,
        entries: i
      };
    });
  }
  mutate(t) {
    const e = this.readStorage();
    if (e.status === "unsupported-version") {
      this.logService.warn("[slash-usage] refused to overwrite unsupported-version storage");
      return;
    }
    const n = e.status === "writable" ? e.storage : {
        schemaVersion: 1,
        revision: this._snapshot.revision,
        entries: new Map(this._snapshot.state.entries),
        unknownFields: {}
      },
      i = t(n);
    if (i === n) {
      this.applyStorage(n);
      return;
    }
    const r = xUx({
        ...i,
        revision: n.revision + 1
      }),
      s = AUx(r);
    this.storageService.store(Gxs, s, 0, 1), this.applyStorage(r);
  }
  readStorage() {
    const t = this.storageService.get(Gxs, 0);
    if (t === void 0) return {
      status: "writable",
      storage: Ipu
    };
    let e;
    try {
      e = JSON.parse(t);
    } catch (a) {
      return this.logService.warn(`[slash-usage] failed to parse storage: ${a instanceof Error ? a.message : String(a)}`), {
        status: "malformed",
        storage: Ipu
      };
    }
    const n = TUx.safeParse(e);
    if (!n.success) {
      this.logService.warn("[slash-usage] ignored malformed storage envelope");
      const a = EUx.safeParse(e);
      return {
        status: a.success && a.data.schemaVersion !== 1 ? "unsupported-version" : "malformed",
        storage: Ipu
      };
    }
    const i = new Map();
    let r = 0;
    for (const [a, l] of Object.entries(n.data.entries)) {
      const c = CUx.safeParse(l);
      if (!jCi(a) || !c.success) {
        r++;
        continue;
      }
      i.set(a, c.data);
    }
    r > 0 && this.logService.warn(`[slash-usage] dropped ${r} entries`);
    const s = new Set(["schemaVersion", "revision", "entries"]),
      o = Object.fromEntries(Object.entries(n.data).filter(([a]) => !s.has(a)));
    return {
      status: "writable",
      storage: {
        schemaVersion: 1,
        revision: n.data.revision,
        entries: i,
        unknownFields: o
      }
    };
  }
  applyStorage(t) {
    const e = vry(t);
    e !== this._fingerprint && (this._fingerprint = e, this._snapshot = this.createSnapshot(t), this._onDidChange.fire(this._snapshot));
  }
  createSnapshot(t) {
    const e = {
      entries: new Map(t.entries)
    };
    return {
      policyId: Tuv,
      policyVersion: Euv,
      revision: t.revision,
      capturedAtMs: Date.now(),
      state: e
    };
  }
};
xpu = Ae([F(0, yi), F(1, Ni)], xpu), Cn(qxs, xpu, 1, 1), E(), zo(), Xn(), qt(), Ve(), Un(), Xi(), er(), Rs(), E(), zo(), Ng(), qzl();
var _ry = 1,
  Apu = Ko.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
  PUx = Ko.object({
    score: Ko.number().finite().min(0).max(1),
    sampleCount: Ko.number().finite().nonnegative(),
    snapshotVersion: Apu
  }),
  MUx = Ko.object({
    schemaVersion: Ko.literal(_ry),
    authId: Ko.string().min(1),
    teamId: Ko.number().int().positive(),
    policyId: Ko.literal(pOn),
    policyVersion: Apu,
    snapshotVersion: Apu,
    refreshAfterMs: Ko.number().finite().nonnegative(),
    scores: Ko.record(Ko.string(), PUx)
  });
function bry(t) {
  const e = Number(t);
  return Number.isSafeInteger(e) && e >= 0 ? e : void 0;
}
function DUx(t, e) {
  return `${t}\0${e}`;
}
function Rpu(t) {
  return `${Cuv}:${encodeURIComponent(t.authId)}:${t.teamId}`;
}
function NUx(t, e) {
  if (t === void 0) return;
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return;
  }
  const i = MUx.safeParse(n);
  if (!i.success || i.data.authId !== e.authId || i.data.teamId !== e.teamId) return;
  const r = {};
  for (const [s, o] of Object.entries(i.data.scores)) jCi(s) && o.snapshotVersion === i.data.snapshotVersion && (r[s] = o);
  return {
    ...i.data,
    scores: r
  };
}
function LUx({
  response: t,
  cache: e,
  now: n,
  refreshDelayMs: i
}) {
  const r = bry(t.snapshotVersion);
  if (!(e === void 0 || t.policyId !== pOn || t.policyVersion !== e.policyVersion || r === void 0 || r !== e.snapshotVersion)) return {
    ...e,
    refreshAfterMs: n + i
  };
}