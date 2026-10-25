var Gnw = ".md",
  YWm = {
    command: "cursor.commands.recentlyUsed",
    skill: "cursor.skills.recentlyUsed",
    subagent: "cursor.subagents.recentlyUsed"
  },
  XWm = "cursor.recentlyUsed.globalOrder",
  i5a = 5,
  r5a = 15,
  s5a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
      super(), this.fileService = e, this.logService = t, this.contextService = n, this.editorService = i, this.editorGroupsService = r, this.analyticsService = s, this.pathService = o, this.workbenchEnvironmentService = a, this.storageService = c, this.globalCommandsService = l, this.teamCommandsService = u, this.commandService = h, this.pluginsProviderService = p, this.experimentService = g, this.instantiationService = f, this.cursorRulesService = v, this._onDidChangeCommands = this._register(new be()), this.onDidChangeCommands = this._onDidChangeCommands.event, this._initialized = !1, this._watchers = this._register(new We()), this.workspaceCommandsDirs = [], this.workspaceClaudeCommandsDirs = [], this._publishedCommands = new Map(), this._publishedCommandUris = new Map(), this._publishedCommandSources = new Map(), this._publishedGlobalCommandMetadata = new Map(), this._publishedPluginCommandMetadata = new Map(), this._refreshGeneration = 0, this.recentlyUsed = new Map([["command", []], ["skill", []], ["subagent", []]]), this.recentlyUsedGlobalOrder = [], this.thirdPartyExtensibilityObservable = this._register(Rh(this.storageService, "thirdPartyExtensibilityEnabled")), this._register(this.contextService.onDidChangeWorkspaceFolders(() => {
        this.reset();
      })), this._register(this.fileService.onDidFilesChange(b => this.onDidFilesChange(b))), this._register(this.teamCommandsService.onDidChangeTeamCommands(() => {
        this.refresh();
      })), this._register(this.globalCommandsService.onDidChangeGlobalCommands(() => {
        this.refresh();
      })), this._register(this.cursorRulesService.onDidChangeRules(() => {
        this.refresh();
      })), this._register(this.pluginsProviderService.onDidPluginsChange(() => {
        this.refresh();
      })), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(() => {
        this.refresh();
      })), this._register(KO(this.thirdPartyExtensibilityObservable, () => {
        this.setupWatchers(), this.refresh();
      })), this.loadAllRecentlyUsed(), this.initialize();
    }
    async onDidFilesChange(e) {
      const t = this.thirdPartyExtensibilityObservable.get(),
        n = [...this.workspaceCommandsDirs];
      t && n.push(...this.workspaceClaudeCommandsDirs), this.personalCommandsDir && n.push(this.personalCommandsDir), t && this.personalClaudeCommandsDir && n.push(this.personalClaudeCommandsDir), n.some(i => e.affects(i)) && (await this.refresh());
    }
    async reset() {
      this.clearState(), await this.initialize();
    }
    clearState() {
      const e = this._publishedCommands.size > 0;
      this._initialized = !1, this._publishedCommands = new Map(), this._publishedCommandUris = new Map(), this._publishedCommandSources = new Map(), this._publishedGlobalCommandMetadata = new Map(), this._publishedPluginCommandMetadata = new Map(), this._watchers.clear(), e && this._onDidChangeCommands.fire();
    }
    async initialize(e) {
      if (this._initialized) return;
      if (this._initializingPromise) {
        await (e ? Pk(this._initializingPromise, e) : this._initializingPromise);
        return;
      }
      const t = this._initializingPromise = this.doInitialize().finally(() => {
        this._initializingPromise = void 0;
      });
      await (e ? Pk(t, e) : t);
    }
    async doInitialize() {
      await this.discoverCommandsDirs(), this.setupWatchers(), await this.refreshStartupCommands(), this._initialized = !0;
    }
    async refreshStartupCommands() {
      for (; (await this.refreshInternal()) === "stale";);
    }
    setupWatchers() {
      this._watchers.clear();
      const e = this.thirdPartyExtensibilityObservable.get(),
        t = [...this.workspaceCommandsDirs];
      e && t.push(...this.workspaceClaudeCommandsDirs), this.personalCommandsDir && t.push(this.personalCommandsDir), e && this.personalClaudeCommandsDir && t.push(this.personalClaudeCommandsDir);
      for (const n of t) this._watchers.add(this.fileService.watch(n));
    }
    async refresh() {
      await this.refreshInternal();
    }
    async refreshInternal() {
      const e = ++this._refreshGeneration,
        t = this._publishedCommands,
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
      if (e !== this._refreshGeneration) return "stale";
      const i = this.detectChanges(t, n.commands);
      return this._publishedCommands = n.commands, this._publishedCommandUris = n.commandUris, this._publishedCommandSources = n.commandSources, this._publishedGlobalCommandMetadata = n.globalCommandMetadataByFilename, this._publishedPluginCommandMetadata = n.pluginCommandMetadata, i && this._onDidChangeCommands.fire(), "published";
    }
    detectChanges(e, t) {
      if (e.size !== t.size) return !0;
      for (const [n, i] of t) {
        const r = e.get(n);
        if (!r || i.content !== r.content) return !0;
      }
      return !1;
    }
    async loadAllCommands(e) {
      const t = this.experimentService.checkFeatureGate("enable_cc_plugin_import", {
          disableExposureLog: !1
        }),
        n = this.thirdPartyExtensibilityObservable.get();
      await this.loadTeamCommands(e), await this.loadGlobalCommands(e);
      const i = {
        allowExtensibilityCommands: n && t
      };
      if (i.allowExtensibilityCommands && (await this.loadPluginCommands(i, e)), n) for (const r of this.workspaceClaudeCommandsDirs) (await this.fileService.exists(r)) && (await this.loadCommandsFromDirectory(r, !1, e));
      for (const r of this.workspaceCommandsDirs) (await this.fileService.exists(r)) && (await this.loadCommandsFromDirectory(r, !1, e));
      n && this.personalClaudeCommandsDir && (await this.fileService.exists(this.personalClaudeCommandsDir)) && (await this.loadCommandsFromDirectory(this.personalClaudeCommandsDir, !0, e)), this.personalCommandsDir && (await this.fileService.exists(this.personalCommandsDir)) && (await this.loadCommandsFromDirectory(this.personalCommandsDir, !0, e));
    }
    getCommandDisplayName(e) {
      return e.replace(/\.(md|mcp|txt)$/i, "");
    }
    hasCommandDisplayName(e, t) {
      const n = t.toLowerCase();
      for (const i of e.commands.keys()) if (this.getCommandDisplayName(i).toLowerCase() === n) return !0;
      return !1;
    }
    async loadGlobalCommands(e) {
      try {
        const t = await this.globalCommandsService.getGlobalCommands(),
          n = await this.computeAllWorkspaceFoldersAreGitRepos(),
          i = new Set(),
          r = await this.getLocalSkillDisplayNamesLowercased();
        for (const s of t) {
          const o = s.name?.trim();
          if (!o || s.requiresAllWorkspaceFoldersAreGitRepos && !n) continue;
          const a = this.getCommandDisplayName(o),
            c = a.toLowerCase();
          if (i.has(c) || this.hasCommandDisplayName(e, a) || r.has(c)) continue;
          i.add(c);
          const l = /\.(md|mcp|txt)$/i.test(o) ? o : `${a}.md`;
          e.commands.set(l, {
            filename: l,
            content: s.content
          }), e.commandSources.set(l, "global"), e.globalCommandMetadataByFilename.set(l, {
            availability: s.availability,
            description: s.description,
            argumentHint: s.argumentHint
          });
        }
      } catch (t) {
        this.logService.error("Failed to load global commands:", t);
      }
    }
    async getLocalSkillDisplayNamesLowercased() {
      const e = new Set();
      try {
        const t = await this.cursorRulesService.getAllRules();
        for (const n of t) {
          const i = Wnw(n);
          i && e.add(i.toLowerCase());
        }
      } catch (t) {
        this.logService.warn("Failed to enumerate local skills while loading global commands:", t);
      }
      return e;
    }
    async computeAllWorkspaceFoldersAreGitRepos() {
      const e = this.contextService.getWorkspace().folders;
      if (e.length === 0) return !1;
      for (const t of e) if (!(await this.folderIsInGitRepo(t.uri))) return !1;
      return !0;
    }
    async folderIsInGitRepo(e) {
      let t = e;
      for (;;) {
        const n = Zr(t, ".git");
        try {
          if (await this.fileService.exists(n)) return !0;
        } catch (r) {
          this.logService.warn(`Failed to check for .git entry at ${n.toString()}:`, r);
        }
        const i = fl(t);
        if (i.toString() === t.toString()) return !1;
        t = i;
      }
    }
    async loadTeamCommands(e) {
      try {
        const t = await this.teamCommandsService.getTeamCommands();
        for (const n of t) {
          const i = {
            filename: n.name,
            content: n.content
          };
          e.commands.has(n.name) || (e.commands.set(n.name, i), e.commandSources.set(n.name, "team"));
        }
      } catch (t) {
        this.logService.error("Failed to load team commands:", t);
      }
    }
    shouldLoadPluginCommand(e, t) {
      switch (e.pluginSource) {
        case "claude-plugin":
        case "cursor-first-party":
        case "cursor-third-party":
        case "user-local":
        case "extension":
          return t.allowExtensibilityCommands;
        case void 0:
          return !1;
        default:
          return e.pluginSource;
      }
    }
    async loadPluginCommands(e, t) {
      try {
        const n = await this.pluginsProviderService.getPluginCommands();
        for (const i of n ?? []) {
          if (!this.shouldLoadPluginCommand(i, e)) continue;
          const r = i.filename;
          t.commands.has(r) || (t.commands.set(r, {
            filename: r,
            content: i.content
          }), t.commandSources.set(r, "plugin"), t.commandUris.set(r, Ae.file(i.filePath)), t.pluginCommandMetadata.set(r, {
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
    generateCommandKey(e, t) {
      const n = t ? this.findPersonalCommandsDir(e) : this.findWorkspaceCommandsDir(e);
      if (!n) return e.path;
      let i = this.getRelativePath(e, n);
      if (!t && this.contextService.getWorkspace().folders.length > 1) {
        const r = this.contextService.getWorkspaceFolder(e);
        if (r) return `${r.name}/${i}`;
      }
      return i;
    }
    findPersonalCommandsDir(e) {
      return this.personalCommandsDir && e.path.startsWith(this.personalCommandsDir.path) ? this.personalCommandsDir : this.personalClaudeCommandsDir && e.path.startsWith(this.personalClaudeCommandsDir.path) ? this.personalClaudeCommandsDir : this.personalCommandsDir;
    }
    findWorkspaceCommandsDir(e) {
      for (const n of this.workspaceCommandsDirs) if (e.path.startsWith(n.path)) return n;
      for (const n of this.workspaceClaudeCommandsDirs) if (e.path.startsWith(n.path)) return n;
      const t = this.contextService.getWorkspaceFolder(e);
      return t ? Ae.joinPath(t.uri, ".cursor", "commands") : void 0;
    }
    getRelativePath(e, t) {
      let n = e.path.substring(t.path.length);
      return n.startsWith("/") && (n = n.substring(1)), n;
    }
    async loadCommandsFromDirectory(e, t, n, i = 0) {
      if (i > 10) return;
      const s = await this.fileService.resolve(e, {
          resolveMetadata: !0
        }),
        o = s.resource.toString();
      if (!n.visitedDirs.has(o) && (n.visitedDirs.add(o), !!s.children)) for (const a of s.children) a.isDirectory ? await this.loadCommandsFromDirectory(a.resource, t, n, i + 1) : this.isCommandFile(a) && (await this.loadCommand(a, t, n));
    }
    async loadCommand(e, t, n) {
      const i = await this.tryReadFile(e.resource);
      if (!i) return;
      const s = e.resource.path.includes("/.claude/commands") ? this.removeFrontmatter(i) : i;
      if (!s.trim()) return;
      const o = this.generateCommandKey(e.resource, t),
        a = {
          filename: o,
          content: s
        };
      n.commands.set(o, a), n.commandUris.set(o, e.resource), n.commandSources.set(o, t ? "user" : "project");
    }
    isCommandFile(e) {
      return !!e.name && (e.name.endsWith(Gnw) || e.name.endsWith(".txt"));
    }
    async tryReadFile(e) {
      try {
        if ((await this.fileService.stat(e)).size > 10485760) {
          this.logService.warn(`Skipping command file ${e.toString()}: exceeds size limit`);
          return;
        }
        const r = (await this.fileService.readFile(e)).value.toString();
        return r.trim() ? r : void 0;
      } catch {
        return;
      }
    }
    removeFrontmatter(e) {
      if (!e.startsWith("---")) return e;
      const t = e.split(`
`);
      let n = -1;
      for (let i = 1; i < t.length; i++) if (t[i] === "---") {
        n = i;
        break;
      }
      return n > 0 ? t.slice(n + 1).join(`
`) : e;
    }
    async getCommands(e) {
      return await this.initialize(e), Array.from(this._publishedCommands.values());
    }
    findNeighboringEditorGroup() {
      const e = this.editorGroupsService.activeGroup,
        t = this.editorGroupsService.findGroup({
          direction: 2
        }, e);
      if (t) return t;
      const n = this.editorGroupsService.findGroup({
        direction: 3
      }, e);
      return n || this.editorGroupsService.findGroup({
        direction: 1
      }, e) || null;
    }
    getCommandEditorGroup(e) {
      if (e?.preferNeighboringGroup && e.openToSide) {
        const t = this.findNeighboringEditorGroup();
        if (t) return t;
      }
      if (e?.openToSide) return cb;
    }
    hasCommandUri(e) {
      return this._publishedCommandUris.has(e);
    }
    getCommandSourceUrisCached() {
      return this._publishedCommandUris;
    }
    getCommandSourceUri(e) {
      return this._publishedCommandUris.get(e);
    }
    formatGlobalCommandPreviewContents(e, t, n) {
      const i = [`# /${this.getCommandDisplayName(e)}`];
      n?.description && i.push(n.description);
      const r = ["**Source:** Global command"];
      return n?.globalAvailability && r.push(`**Availability:** ${this.formatGlobalCommandAvailability(n.globalAvailability)}`), n?.argumentHint && r.push(`**Arguments:** \`${n.argumentHint}\``), i.push(r.join(`  
`)), i.push("## Instruction"), i.push(t), i.join(`

`);
    }
    formatGlobalCommandAvailability(e) {
      switch (e) {
        case Zte.AllAgents:
          return "All agents";
        case Zte.CloudOnly:
          return "Cloud only";
        case Zte.LocalOnly:
          return "Local only";
        default:
          return e;
      }
    }
    async openGlobalCommandPreview(e, t, n) {
      const i = this.getCommandMetadata(e),
        r = this.instantiationService.createInstance(CTa, this.getCommandDisplayName(e), this.formatGlobalCommandPreviewContents(e, t, i));
      await this.editorService.openEditor(r, {
        pinned: !0,
        ...(n?.preserveFocus !== void 0 ? {
          preserveFocus: n.preserveFocus
        } : n?.preferNeighboringGroup ? {
          preserveFocus: !0
        } : {})
      }, this.getCommandEditorGroup(n));
    }
    async openCommand(e, t) {
      await this.initialize();
      const n = this._publishedCommandUris.get(e);
      if (!n) {
        if (this.getCommandMetadata(e)?.source === "global" && !this.workbenchEnvironmentService.isGlass) {
          const s = this._publishedCommands.get(e);
          s && (await this.openGlobalCommandPreview(e, s.content, t));
        }
        return;
      }
      const i = {
        pinned: !0
      };
      if (t?.preserveFocus !== void 0 ? i.preserveFocus = t.preserveFocus : t?.preferNeighboringGroup && (i.preserveFocus = !0), this.workbenchEnvironmentService.isGlass) {
        await this.commandService.executeCommand("glass.openFileInStableTab", {
          uri: n.toJSON()
        });
        return;
      }
      await this.editorService.openEditor({
        resource: n,
        options: i
      }, this.getCommandEditorGroup(t));
    }
    async getCommand(e) {
      return await this.initialize(), this._publishedCommands.get(e);
    }
    getCommandMetadata(e) {
      const t = this._publishedCommandSources.get(e);
      if (!t) return;
      if (t === "global") {
        const l = this._publishedGlobalCommandMetadata.get(e);
        return {
          source: "global",
          globalAvailability: l?.availability,
          description: l?.description,
          argumentHint: l?.argumentHint,
          isClaudeCommand: !1
        };
      }
      if (t === "team") return {
        source: "team",
        isClaudeCommand: !1
      };
      if (t === "plugin") {
        const l = this._publishedPluginCommandMetadata.get(e);
        return {
          source: "plugin",
          isClaudeCommand: !1,
          ...(l && {
            name: l.name,
            description: l.description,
            argumentHint: l.argumentHint
          }),
          pluginName: l?.pluginName,
          marketplace: l?.marketplace,
          pluginId: l?.pluginId,
          marketplaceId: l?.marketplaceId
        };
      }
      const n = this._publishedCommandUris.get(e);
      if (!n) return;
      const i = n.path.includes("/.claude/commands"),
        r = i ? "/.claude/commands/" : "/.cursor/commands/",
        s = n.path.lastIndexOf(r);
      if (s === -1) return {
        source: t,
        isClaudeCommand: i
      };
      const o = n.path.substring(s + r.length),
        a = o.lastIndexOf("/"),
        c = a > 0 ? o.substring(0, a) : void 0;
      return {
        source: t,
        subdirectory: c,
        isClaudeCommand: i
      };
    }
    getCommandTargetDirectory(e) {
      if (e) {
        const t = this.pathService.userHome({
          preferLocal: !0
        });
        return Ae.joinPath(t, ".cursor", "commands");
      } else {
        const t = this.contextService.getWorkspace();
        if (!t.folders.length) throw new Error("No workspace folder available for project commands");
        return Ae.joinPath(t.folders[0].uri, ".cursor", "commands");
      }
    }
    getCommandUri(e, t) {
      const n = this.getCommandTargetDirectory(t),
        i = `${e}.md`;
      return Ae.joinPath(n, i);
    }
    async createCommand(e, t, n) {
      const i = this.getCommandTargetDirectory(n);
      (await this.fileService.exists(i)) || (await this.fileService.createFolder(i));
      const r = `${e}.md`,
        s = Ae.joinPath(i, r);
      return await this.fileService.writeFile(s, Ai.fromString(t)), await this.refresh(), s;
    }
    async discoverCommandsDirs() {
      const e = this.pathService.userHome({
        preferLocal: !0
      });
      this.personalCommandsDir = Ae.joinPath(e, ".cursor", "commands"), this.personalClaudeCommandsDir = Ae.joinPath(e, ".claude", "commands"), this.workspaceCommandsDirs = [], this.workspaceClaudeCommandsDirs = [];
      const t = this.contextService.getWorkspace().folders;
      for (const n of t) {
        const i = Ae.joinPath(n.uri, ".cursor", "commands"),
          r = Ae.joinPath(n.uri, ".claude", "commands");
        this.workspaceCommandsDirs.push(i), this.workspaceClaudeCommandsDirs.push(r);
      }
    }
    loadAllRecentlyUsed() {
      const e = ["command", "skill", "subagent"];
      for (const n of e) {
        const i = this.storageService.get(YWm[n], 0);
        if (i) try {
          const r = JSON.parse(i);
          Array.isArray(r) && this.recentlyUsed.set(n, r.slice(0, i5a));
        } catch {
          this.recentlyUsed.set(n, []);
        }
      }
      const t = this.storageService.get(XWm, 0);
      if (t) try {
        const n = JSON.parse(t);
        Array.isArray(n) && (this.recentlyUsedGlobalOrder = n.filter(i => typeof i == "object" && i !== null && "type" in i && "identifier" in i && typeof i.type == "string" && typeof i.identifier == "string").slice(0, r5a));
      } catch {
        this.recentlyUsedGlobalOrder = [];
      }
    }
    saveRecentlyUsed(e) {
      const t = this.recentlyUsed.get(e) ?? [];
      this.storageService.store(YWm[e], JSON.stringify(t), 0, 0);
    }
    saveRecentlyUsedGlobalOrder() {
      this.storageService.store(XWm, JSON.stringify(this.recentlyUsedGlobalOrder), 0, 0);
    }
    getRecentlyUsed(e) {
      return [...(this.recentlyUsed.get(e) ?? [])];
    }
    getRecentlyUsedGlobalOrder() {
      return [...this.recentlyUsedGlobalOrder];
    }
    markAsRecentlyUsed(e, t) {
      const n = this.recentlyUsed.get(e) ?? [],
        i = n.indexOf(t);
      i !== -1 && n.splice(i, 1), n.unshift(t), n.length > i5a && (n.length = i5a), this.recentlyUsed.set(e, n), this.saveRecentlyUsed(e);
      const r = this.recentlyUsedGlobalOrder.findIndex(s => s.type === e && s.identifier === t);
      r !== -1 && this.recentlyUsedGlobalOrder.splice(r, 1), this.recentlyUsedGlobalOrder.unshift({
        type: e,
        identifier: t
      }), this.recentlyUsedGlobalOrder.length > r5a && (this.recentlyUsedGlobalOrder.length = r5a), this.saveRecentlyUsedGlobalOrder();
    }
  };
s5a = re([C(0, Mi), C(1, Gn), C(2, ei), C(3, hn), C(4, ys), C(5, Yo), C(6, ql), C(7, nr), C(8, _n), C(9, c9n), C(10, KWm), C(11, Wn), C(12, mL), C(13, zr), C(14, wt), C(15, BR)], s5a), un(FZ, s5a, 1), I(), we(), Ct(), Mn(), nt(), wo(), lT(), $u();
var o5a = class extends Ee {
  constructor(e, t) {
    super(), this.instantiationService = e, this.cursorAuthenticationService = t, this._onDidChangeTeamCommands = this._register(new be()), this.onDidChangeTeamCommands = this._onDidChangeTeamCommands.event, this.teamCommands = [], this._initialized = !1, this.dashboardClient = this.instantiationService.createInstance(fb, {
      service: GIt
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
      const n = await (await this.dashboardClient.get()).getTeamCommands(new tqi({
        activeOnly: !0
      }));
      this.teamCommands = n.commands.map(i => ({
        id: i.id,
        name: i.name,
        content: i.content,
        description: i.description || void 0,
        isActive: i.isActive
      })), this._onDidChangeTeamCommands.fire();
    } catch (e) {
      console.error("Failed to load team commands:", e), this.teamCommands = [];
    }
  }
  async getTeamCommands() {
    return await this.initialize(), [...this.teamCommands];
  }
  async refreshTeamCommands() {
    await this.loadTeamCommands();
  }
};
o5a = re([C(0, wt), C(1, Xs)], o5a), un(KWm, o5a, 1, 1), I(), we(), Ct(), Mn(), nt(), Vn(), jr(), wo(), lT(), $u(), dzt(), PM();
var jnw = "cursor.commands.globalCommands",
  Vnw = Pe.enum([Zte.AllAgents, Zte.CloudOnly, Zte.LocalOnly]),
  qnw = Pe.object({
    name: Pe.string(),
    content: Pe.string(),
    description: Pe.string().optional(),
    argumentHint: Pe.string().optional(),
    availability: Vnw,
    requiresAllWorkspaceFoldersAreGitRepos: Pe.boolean().optional()
  }).transform(e => ({
    name: e.name,
    content: e.content,
    description: e.description,
    argumentHint: e.argumentHint,
    availability: e.availability,
    requiresAllWorkspaceFoldersAreGitRepos: e.requiresAllWorkspaceFoldersAreGitRepos ?? !1
  })),
  znw = Pe.array(qnw);
function Knw(e) {
  return e ? "glass" : "classic";
}
var a5a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.instantiationService = e, this.storageService = t, this.workbenchEnvironmentService = n, this.cursorAuthenticationService = i, this._onDidChangeGlobalCommands = this._register(new be()), this.onDidChangeGlobalCommands = this._onDidChangeGlobalCommands.event, this.globalCommands = [], this._initialized = !1, this.dashboardClient = this.instantiationService.createInstance(fb, {
      service: GIt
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
    const e = n => {
        switch (n) {
          case iCt.ALL_AGENTS:
            return Zte.AllAgents;
          case iCt.CLOUD_ONLY:
            return Zte.CloudOnly;
          case iCt.LOCAL_ONLY:
            return Zte.LocalOnly;
          case iCt.UNSPECIFIED:
          default:
            return Zte.AllAgents;
        }
      },
      t = this.workbenchEnvironmentService.isGlass ? hjt.GLASS : hjt.CLASSIC;
    try {
      if (!(await this.cursorAuthenticationService.getAccessToken())) return;
      const r = await (await this.dashboardClient.get()).getGlobalCommands(new nqi({
        surface: t
      }));
      this.globalCommands = r.commands.map(s => ({
        name: s.name,
        content: s.content,
        description: s.description || void 0,
        argumentHint: s.argumentHint || void 0,
        availability: e(s.availability),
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
      const e = this.storageService.get(this.getStorageKey(), -1);
      if (!e) return;
      const t = znw.safeParse(JSON.parse(e));
      if (!t.success) return;
      this.globalCommands = t.data;
    } catch (e) {
      console.error("Failed to restore cached global commands:", e);
    }
  }
  getStorageKey() {
    const e = Knw(!!this.workbenchEnvironmentService.isGlass);
    return `${jnw}.${e}`;
  }
  async getGlobalCommands() {
    return await this.initialize(), [...this.globalCommands];
  }
  async refreshGlobalCommands() {
    await this.loadGlobalCommands();
  }
};
a5a = re([C(0, wt), C(1, _n), C(2, nr), C(3, Xs)], a5a), un(c9n, a5a, 1, 1), I(), I(), Il(), PM(), Ct(), we(), Mn(), Xn(), Vn();
var Alt = mb.number().int().nonnegative(),
  oan = mb.number().finite().nonnegative().optional(),
  Ynw = mb.object({
    selected: Alt,
    removed: Alt,
    submittedFromMenu: Alt,
    submittedFromRawText: Alt,
    applied: Alt,
    agentRead: Alt
  }).passthrough(),
  Xnw = mb.object({
    selectedAtMs: oan,
    removedAtMs: oan,
    submittedFromMenuAtMs: oan,
    submittedFromRawTextAtMs: oan,
    appliedAtMs: oan,
    agentReadAtMs: oan
  }).passthrough(),
  Znw = mb.object({
    syncEligibility: mb.enum(["server-safe", "local-only"]),
    counters: Ynw,
    lastAt: Xnw
  }).passthrough(),
  Qnw = mb.object({
    schemaVersion: mb.literal(1),
    revision: Alt.catch(0),
    entries: mb.record(mb.string(), mb.unknown())
  }).passthrough(),
  Jnw = mb.object({
    schemaVersion: Alt
  }),
  eiw = {
    selected: 0,
    removed: 0,
    submittedFromMenu: 0,
    submittedFromRawText: 0,
    applied: 0,
    agentRead: 0
  },
  c5a = {
    schemaVersion: 1,
    revision: 0,
    entries: new Map(),
    unknownFields: {}
  };
function ZWm(e) {
  return Math.max(e.lastAt.selectedAtMs ?? 0, e.lastAt.removedAtMs ?? 0, e.lastAt.submittedFromMenuAtMs ?? 0, e.lastAt.submittedFromRawTextAtMs ?? 0, e.lastAt.appliedAtMs ?? 0, e.lastAt.agentReadAtMs ?? 0);
}
function tiw(e) {
  const t = e.entries.size <= ulm ? e.entries : new Map([...e.entries.entries()].sort((n, i) => ZWm(i[1]) - ZWm(n[1])).slice(0, ulm));
  return {
    ...e,
    entries: t
  };
}
function QWm(e) {
  return {
    ...e.unknownFields,
    schemaVersion: e.schemaVersion,
    revision: e.revision,
    entries: Object.fromEntries(e.entries)
  };
}
function niw(e) {
  return JSON.stringify(QWm(e));
}
function JWm(e) {
  return JSON.stringify(QWm(e), (t, n) => n === null || Array.isArray(n) || typeof n != "object" ? n : Object.fromEntries(Object.entries(n).sort(([i], [r]) => i < r ? -1 : i > r ? 1 : 0)));
}
function Mti(e, t) {
  return {
    ...e,
    [t]: e[t] + 1
  };
}
function Dti(e, t, n) {
  return {
    ...e,
    [t]: Math.max(e[t] ?? 0, n)
  };
}
function iiw(e, t) {
  const n = e ?? {
      syncEligibility: t.subject.syncEligibility,
      counters: eiw,
      lastAt: {}
    },
    i = n.syncEligibility === "local-only" || t.subject.syncEligibility === "local-only" ? "local-only" : "server-safe";
  switch (t.action) {
    case "selected":
      return {
        ...n,
        syncEligibility: i,
        counters: Mti(n.counters, "selected"),
        lastAt: Dti(n.lastAt, "selectedAtMs", t.occurredAtMs)
      };
    case "removed":
      return {
        ...n,
        syncEligibility: i,
        counters: Mti(n.counters, "removed"),
        lastAt: Dti(n.lastAt, "removedAtMs", t.occurredAtMs)
      };
    case "submitted":
      {
        const r = t.entryMethod === "menu" ? "submittedFromMenu" : "submittedFromRawText",
          s = t.entryMethod === "menu" ? "submittedFromMenuAtMs" : "submittedFromRawTextAtMs";
        return {
          ...n,
          syncEligibility: i,
          counters: Mti(n.counters, r),
          lastAt: Dti(n.lastAt, s, t.occurredAtMs)
        };
      }
    case "applied":
      return {
        ...n,
        syncEligibility: i,
        counters: Mti(n.counters, "applied"),
        lastAt: Dti(n.lastAt, "appliedAtMs", t.occurredAtMs)
      };
    case "agent_read":
      return {
        ...n,
        syncEligibility: i,
        counters: Mti(n.counters, "agentRead"),
        lastAt: Dti(n.lastAt, "agentReadAtMs", t.occurredAtMs)
      };
    default:
      return t;
  }
}
var l5a = class extends Ee {
  constructor(e, t) {
    super(), this.storageService = e, this.logService = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
    const {
      storage: n
    } = this.readStorage();
    this._fingerprint = JWm(n), this._snapshot = this.createSnapshot(n);
    const i = this._register(new We());
    this._register(this.storageService.onDidChangeValue(0, jua, i)(() => {
      const r = this.readStorage();
      r.status === "writable" && this.applyStorage(r.storage);
    }));
  }
  getSnapshot() {
    return this._snapshot;
  }
  record(e) {
    if (!Number.isFinite(e.occurredAtMs) || e.occurredAtMs < 0) {
      this.logService.warn("[slash-usage] ignored occurrence with invalid timestamp");
      return;
    }
    const t = Z8e(e.subject);
    if (!mFn(t)) {
      this.logService.warn("[slash-usage] ignored occurrence with invalid subject key");
      return;
    }
    this.mutate(n => {
      const i = new Map(n.entries);
      return i.set(t, iiw(i.get(t), e)), {
        ...n,
        entries: i
      };
    });
  }
  mutate(e) {
    const t = this.readStorage();
    if (t.status === "unsupported-version") {
      this.logService.warn("[slash-usage] refused to overwrite unsupported-version storage");
      return;
    }
    const n = t.status === "writable" ? t.storage : {
        schemaVersion: 1,
        revision: this._snapshot.revision,
        entries: new Map(this._snapshot.state.entries),
        unknownFields: {}
      },
      i = e(n);
    if (i === n) {
      this.applyStorage(n);
      return;
    }
    const r = tiw({
        ...i,
        revision: n.revision + 1
      }),
      s = niw(r);
    this.storageService.store(jua, s, 0, 1), this.applyStorage(r);
  }
  readStorage() {
    const e = this.storageService.get(jua, 0);
    if (e === void 0) return {
      status: "writable",
      storage: c5a
    };
    let t;
    try {
      t = JSON.parse(e);
    } catch (a) {
      return this.logService.warn(`[slash-usage] failed to parse storage: ${a instanceof Error ? a.message : String(a)}`), {
        status: "malformed",
        storage: c5a
      };
    }
    const n = Qnw.safeParse(t);
    if (!n.success) {
      this.logService.warn("[slash-usage] ignored malformed storage envelope");
      const a = Jnw.safeParse(t);
      return {
        status: a.success && a.data.schemaVersion !== 1 ? "unsupported-version" : "malformed",
        storage: c5a
      };
    }
    const i = new Map();
    let r = 0;
    for (const [a, c] of Object.entries(n.data.entries)) {
      const l = Znw.safeParse(c);
      if (!mFn(a) || !l.success) {
        r++;
        continue;
      }
      i.set(a, l.data);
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
  applyStorage(e) {
    const t = JWm(e);
    t !== this._fingerprint && (this._fingerprint = t, this._snapshot = this.createSnapshot(e), this._onDidChange.fire(this._snapshot));
  }
  createSnapshot(e) {
    const t = {
      entries: new Map(e.entries)
    };
    return {
      policyId: zvS,
      policyVersion: KvS,
      revision: e.revision,
      capturedAtMs: Date.now(),
      state: t
    };
  }
};
l5a = re([C(0, _n), C(1, Gn)], l5a), un(dlm, l5a, 1, 1), I(), Il(), gn(), Ct(), we(), Mn(), Xn(), Vn(), wo(), I(), Il(), PM();
var eGm = 1,
  u5a = mb.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
  riw = mb.object({
    score: mb.number().finite().min(0).max(1),
    sampleCount: mb.number().finite().nonnegative(),
    snapshotVersion: u5a
  }),
  siw = mb.object({
    schemaVersion: mb.literal(eGm),
    authId: mb.string().min(1),
    teamId: mb.number().int().positive(),
    policyId: mb.literal(hqn),
    policyVersion: u5a,
    snapshotVersion: u5a,
    refreshAfterMs: mb.number().finite().nonnegative(),
    scores: mb.record(mb.string(), riw)
  });
function tGm(e) {
  const t = Number(e);
  return Number.isSafeInteger(t) && t >= 0 ? t : void 0;
}
function oiw(e, t) {
  return `${e}\0${t}`;
}
function d5a(e) {
  return `${qvS}:${encodeURIComponent(e.authId)}:${e.teamId}`;
}
function aiw(e, t) {
  if (e === void 0) return;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return;
  }
  const i = siw.safeParse(n);
  if (!i.success || i.data.authId !== t.authId || i.data.teamId !== t.teamId) return;
  const r = {};
  for (const [s, o] of Object.entries(i.data.scores)) mFn(s) && o.snapshotVersion === i.data.snapshotVersion && (r[s] = o);
  return {
    ...i.data,
    scores: r
  };
}
function ciw({
  response: e,
  cache: t,
  now: n,
  refreshDelayMs: i
}) {
  const r = tGm(e.snapshotVersion);
  if (!(t === void 0 || e.policyId !== hqn || e.policyVersion !== t.policyVersion || r === void 0 || r !== t.snapshotVersion)) return {
    ...t,
    refreshAfterMs: n + i
  };
}