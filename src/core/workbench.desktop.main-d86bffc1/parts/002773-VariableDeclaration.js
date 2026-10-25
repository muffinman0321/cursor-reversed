var _fa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this.cursorRulesService = e, this.subagentsService = t, this.cursorCommandsService = n, this.mcpService = i, this.pluginsProviderService = r, this.editorService = s, this.commandService = o, this.workbenchEnvironmentService = a, this.workspaceContextService = c, this.fileService = l, this.storageService = u, this.logService = h, this._onDidChangeSkillDescriptors = this._register(new be()), this.onDidChangeSkillDescriptors = this._onDidChangeSkillDescriptors.event, this._onDidChangeRuleDescriptors = this._register(new be()), this.onDidChangeRuleDescriptors = this._onDidChangeRuleDescriptors.event, this._onDidChangeMcpDescriptors = this._register(new be()), this.onDidChangeMcpDescriptors = this._onDidChangeMcpDescriptors.event, this._onDidChangeSubagentDescriptors = this._register(new be()), this.onDidChangeSubagentDescriptors = this._onDidChangeSubagentDescriptors.event, this._onDidChangeCommandDescriptors = this._register(new be()), this.onDidChangeCommandDescriptors = this._onDidChangeCommandDescriptors.event, this.baseDescriptorsByKind = X0r(), this.pluginDescriptorsByKind = X0r(), this.descriptorsByKind = X0r(), this.hasLoadedInitialKind = Nbm(), this.hasHydratedSnapshotKind = Nbm(), this.initialLoadPromiseByKind = H6S(), this.generationByKind = W6S(), this.pendingDeletionFilePathsByKind = G6S(), this.inFlightAuthorshipByDescriptorKey = new Set(), this.authorshipCacheGeneration = 0, this.hydrateFromStorage(), this.cursorRulesService.refreshTeamRules(), this._register(this.cursorRulesService.onDidChangeRules(() => {
      this.startRefreshKind("skill"), this.startRefreshKind("rule");
    })), this._register(this.subagentsService.onDidSubagentsChange(() => this.startRefreshKind("subagent"))), this._register(this.cursorCommandsService.onDidChangeCommands(() => this.startRefreshKind("command"))), this._register(this.mcpService.onSettingsChanged(() => this.startRefreshKind("mcp"))), this._register(this.mcpService.onDidInitialize(() => this.startRefreshKind("mcp"))), this._register(this.pluginsProviderService.onDidPluginsCacheChange(() => this.refreshPluginComponentDescriptors())), this._register(this.pluginsProviderService.onDidPluginsChange(() => {
      this.refreshPluginDataIfNeeded(), this.refreshPluginComponentDescriptors();
    })), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(() => {
      this.refreshPluginDataIfNeeded(), this.refreshPluginComponentDescriptors();
    }));
    for (const p of Ezn) this.startRefreshKind(p);
    this.refreshPluginComponentDescriptors();
  }
  async getSkillDescriptors() {
    return this.getDescriptorsForKind("skill");
  }
  async getRuleDescriptors() {
    return this.getDescriptorsForKind("rule");
  }
  async getMcpDescriptors() {
    return this.getDescriptorsForKind("mcp");
  }
  async getSubagentDescriptors() {
    return this.getDescriptorsForKind("subagent");
  }
  async getCommandDescriptors() {
    return this.getDescriptorsForKind("command");
  }
  async openPrimitiveDescriptor(e, t) {
    this.findDescriptor(e, t) || (await this.startRefreshKind(t));
    const i = this.findDescriptor(e, t);
    if (!i || i.filePath === "") return;
    const r = this.createUriFromFullPath(i.filePath);
    t === "mcp" && !(await this.fileService.exists(r)) && (await this.fileService.writeFile(r, Ai.fromString(JSON.stringify({
      mcpServers: {}
    }, null, 2)))), await this.openUri(r);
  }
  async deletePrimitiveDescriptor(e, t) {
    const n = this.findDescriptor(e, t);
    if (!n || n.deletable !== !0 || n.filePath === "" || t === "mcp") return;
    const i = oxe(n.filePath);
    this.pendingDeletionFilePathsByKind[t].add(i), this.optimisticallyRemoveDescriptor(e, t, n.filePath);
    try {
      switch (t) {
        case "skill":
        case "rule":
          {
            const r = n.aliases?.[0],
              s = (r ? this.cursorRulesService.getRuleUriByFilename(r) : void 0) ?? this.createUriFromFullPath(n.filePath);
            await this.fileService.del(s), await this.cursorRulesService.refresh();
            return;
          }
        case "subagent":
          {
            const r = this.createUriFromFullPath(n.filePath);
            await this.fileService.del(r), await this.subagentsService.reload();
            return;
          }
        case "command":
          {
            const r = this.createUriFromFullPath(n.filePath);
            await this.fileService.del(r), await this.cursorCommandsService.refresh();
            return;
          }
      }
    } catch (r) {
      throw this.logService.error(`[PrimitiveSourceService] Failed to delete ${t} descriptor`, r instanceof Error ? r.message : String(r)), this.pendingDeletionFilePathsByKind[t].delete(i), await this.startRefreshKind(t), r;
    } finally {
      this.pendingDeletionFilePathsByKind[t].delete(i);
    }
  }
  setTeamRulePrimitiveEnabled(e, t) {
    const i = this.findDescriptor(e, "rule")?.aliases?.[0];
    i !== void 0 && (this.cursorRulesService.setTeamRuleEnabled(i, t), this.optimisticallyUpdateTeamRuleEnabled(e, t));
  }
  async resolvePrimitiveDescriptorAuthorship(e) {
    const t = [],
      n = [],
      i = new Map();
    for (const s of e) {
      const o = this.findDescriptor(s.primitiveId, s.primitiveKind);
      if (!o || o.kind === "rule") continue;
      const a = this.findPluginAuthorshipFields(o);
      if (o.authorship !== void 0 && !this.isStalePluginAuthorship(o, a)) {
        t.push({
          primitiveId: o.id,
          primitiveKind: o.kind,
          authorship: o.authorship
        });
        continue;
      }
      const c = this.authorshipSourceId(o.id, o.kind);
      this.inFlightAuthorshipByDescriptorKey.has(c) || i.has(c) || (i.set(c, {
        primitiveId: o.id,
        primitiveKind: o.kind
      }), n.push({
        sourceId: c,
        filePath: o.filePath,
        ...a
      }));
    }
    if (n.length === 0) return t;
    const r = this.authorshipCacheGeneration;
    for (const s of n) this.inFlightAuthorshipByDescriptorKey.add(s.sourceId);
    try {
      const s = await this.pluginsProviderService.getPrimitiveAuthorship(n);
      if (r !== this.authorshipCacheGeneration) return t;
      const o = new Map(s.map(c => [c.sourceId, c.authorship?.label ?? null])),
        a = new Set();
      for (const c of n) {
        const l = i.get(c.sourceId);
        if (!l) continue;
        const u = o.get(c.sourceId) ?? null;
        this.updateDescriptorAuthorship(l.primitiveId, l.primitiveKind, u), a.add(l.primitiveKind), t.push({
          primitiveId: l.primitiveId,
          primitiveKind: l.primitiveKind,
          authorship: u
        });
      }
      for (const c of a) this.persistKind(c), this.fireDidChangeKind(c);
    } catch {
      if (r !== this.authorshipCacheGeneration) return t;
      const s = new Set();
      for (const o of n) {
        const a = i.get(o.sourceId);
        a && (this.updateDescriptorAuthorship(a.primitiveId, a.primitiveKind, null), s.add(a.primitiveKind), t.push({
          primitiveId: a.primitiveId,
          primitiveKind: a.primitiveKind,
          authorship: null
        }));
      }
      for (const o of s) this.persistKind(o), this.fireDidChangeKind(o);
    } finally {
      for (const s of n) this.inFlightAuthorshipByDescriptorKey.delete(s.sourceId);
    }
    return t;
  }
  clearAuthorshipCache() {
    this.authorshipCacheGeneration += 1;
    for (const e of Ezn) this.descriptorsByKind[e] = this.descriptorsByKind[e].map(Y0r), this.baseDescriptorsByKind[e] = this.baseDescriptorsByKind[e].map(Y0r), this.pluginDescriptorsByKind[e] = this.pluginDescriptorsByKind[e].map(Y0r), this.persistKind(e), this.fireDidChangeKind(e);
    this.inFlightAuthorshipByDescriptorKey.clear();
  }
  clearAllCaches() {
    this.authorshipCacheGeneration += 1;
    for (const e of Ezn) this.storageService.remove(gfa[e], 1), this.generationByKind[e] += 1, this.baseDescriptorsByKind[e] = [], this.pluginDescriptorsByKind[e] = [], this.descriptorsByKind[e] = [], this.hasLoadedInitialKind[e] = !1, this.hasHydratedSnapshotKind[e] = !1, this.initialLoadPromiseByKind[e] = void 0;
    this.inFlightAuthorshipByDescriptorKey.clear(), this.pluginDataRefreshInFlight = void 0;
    for (const e of Ezn) this.fireDidChangeKind(e), this.startRefreshKind(e);
    this.refreshPluginComponentDescriptors();
  }
  async getDescriptorsForKind(e) {
    if (!this.hasLoadedInitialKind[e]) {
      if (this.hasHydratedSnapshotKind[e]) return this.startRefreshKind(e), [...this.descriptorsByKind[e]];
      await this.startRefreshKind(e);
    }
    return [...this.descriptorsByKind[e]];
  }
  startRefreshKind(e) {
    const t = this.initialLoadPromiseByKind[e];
    if (t !== void 0 && !this.hasLoadedInitialKind[e]) return t;
    const n = this.refreshKind(e).catch(() => {}).finally(() => {
      this.initialLoadPromiseByKind[e] === n && (this.initialLoadPromiseByKind[e] = void 0);
    });
    return this.initialLoadPromiseByKind[e] = n, n;
  }
  async refreshKind(e) {
    const t = ++this.generationByKind[e];
    let n;
    switch (e) {
      case "skill":
        n = await this.getSkillDescriptorSources();
        break;
      case "rule":
        n = await this.getRuleDescriptorSources();
        break;
      case "mcp":
        n = await this.getMcpDescriptorSources();
        break;
      case "subagent":
        n = await this.getSubagentDescriptorSources();
        break;
      case "command":
        n = await this.getCommandDescriptorSources();
        break;
    }
    t === this.generationByKind[e] && (this.baseDescriptorsByKind[e] = n, this.hasLoadedInitialKind[e] = !0, this.publishKind(e));
  }
  publishKind(e) {
    const t = new Map(this.descriptorsByKind[e].map(l => [l.id, l.authorship])),
      n = new Set(),
      i = new Set(this.pluginDescriptorsByKind[e].map(l => oxe(l.filePath))),
      r = this.pendingDeletionFilePathsByKind[e],
      s = this.pluginsProviderService.pluginsCache.get()?.pluginComponentFiles !== void 0,
      o = e === "skill" && s,
      c = [...this.baseDescriptorsByKind[e].filter(l => {
        const u = oxe(l.filePath);
        return u !== "" && r.has(u) || i.has(u) ? !1 : !(o && Zw_(l.filePath));
      }), ...this.pluginDescriptorsByKind[e]].map(l => {
        const u = this.descriptorBaseId(l);
        let h = u,
          p = 2;
        for (; n.has(h);) h = `${u}#${p}`, p += 1;
        n.add(h);
        const g = t.get(h),
          f = t.has(h) && !this.isStalePluginAuthorship({
            ...l,
            id: h,
            authorship: g
          }, this.findPluginAuthorshipFields(l));
        return {
          ...l,
          id: h,
          ...(f && {
            authorship: g
          })
        };
      });
    this.descriptorsByKind[e] = c, s ? this.persistKind(e) : this.refreshPluginDataIfNeeded(), this.fireDidChangeKind(e);
  }
  hydrateFromStorage() {
    for (const e of Ezn) {
      const t = this.storageService.get(gfa[e], 1),
        n = $6S(t);
      if (n === void 0) continue;
      const i = n.authorshipVersion === Abm ? n.descriptors : n.descriptors.map(Y0r);
      this.descriptorsByKind[e] = i, this.pluginDescriptorsByKind[e] = i.filter(r => r.scope === "plugin"), this.hasHydratedSnapshotKind[e] = !0;
    }
  }
  persistKind(e) {
    const t = {
      lastWrittenAt: Date.now(),
      authorshipVersion: Abm,
      descriptors: this.descriptorsByKind[e]
    };
    this.storageService.store(gfa[e], JSON.stringify(t), 1, 1);
  }
  fireDidChangeKind(e) {
    switch (e) {
      case "skill":
        this._onDidChangeSkillDescriptors.fire();
        return;
      case "rule":
        this._onDidChangeRuleDescriptors.fire();
        return;
      case "mcp":
        this._onDidChangeMcpDescriptors.fire();
        return;
      case "subagent":
        this._onDidChangeSubagentDescriptors.fire();
        return;
      case "command":
        this._onDidChangeCommandDescriptors.fire();
        return;
    }
  }
  async getAllRulesForDescriptors(e) {
    const t = this.cursorRulesService.getAllRulesCached();
    return t.length > 0 ? t : this.cursorRulesService.getAllRules(void 0, e);
  }
  mapRuleToDescriptor(e, t) {
    const n = this.isProjectPath(e.fullPath),
      i = t === "skill" ? zIh(e) : VIh(e.fullPath || e.filename);
    return {
      id: "",
      kind: t,
      name: i,
      description: e.description,
      ...(t === "skill" && e.parseError ? {
        parseError: e.parseError
      } : {}),
      ...(t === "skill" && e.warnings?.length ? {
        warnings: e.warnings
      } : {}),
      filePath: e.fullPath,
      aliases: [e.filename],
      scope: n ? "project" : "user",
      sourceLabel: n ? "Project" : "User",
      isWorkspaceViewable: n,
      deletable: !eC_(e.fullPath)
    };
  }
  mapTeamRuleToDescriptor(e) {
    return {
      ...this.mapRuleToDescriptor(e, "rule"),
      scope: "team",
      sourceLabel: "Team",
      isWorkspaceViewable: !1,
      deletable: !1,
      teamRuleRequired: e.isRequired === !0,
      teamRuleEnabled: !this.cursorRulesService.isTeamRuleDisabled(e.filename)
    };
  }
  async readAgentStoreSkillsDirs() {
    try {
      return (await this.commandService.executeCommand(gEi)) ?? [];
    } catch {
      return [];
    }
  }
  async getSkillDescriptorSources() {
    const [e, t] = await Promise.all([this.getAllRulesForDescriptors({
      awaitTeamRules: !1
    }), this.readAgentStoreSkillsDirs()]);
    return e.filter(n => Pbm(n.fullPath, t)).map(n => {
      const i = this.mapRuleToDescriptor(n, "skill");
      return Dbm(n.fullPath, t) ? {
        ...i,
        inAgentStore: !0
      } : i;
    });
  }
  async getRuleDescriptorSources() {
    const [e, t] = await Promise.all([this.getAllRulesForDescriptors({
        awaitTeamRules: !0
      }), this.readAgentStoreSkillsDirs()]),
      n = e.filter(r => !HIh(r.fullPath)).filter(r => !epe(r.fullPath)).filter(r => !Pbm(r.fullPath, t)).map(r => this.mapRuleToDescriptor(r, "rule")),
      i = this.cursorRulesService.getTeamRules({
        includeDisabled: !0
      }).map(r => this.mapTeamRuleToDescriptor(r));
    return [...n, ...i];
  }
  async getSubagentDescriptorSources() {
    return (this.subagentsService.peekRawSubagents() ?? (await this.subagentsService.getAllSubagents())).map(t => {
      const n = O6S(t.fullPath, t.name),
        i = du(ffa(t.fullPath)),
        r = this.isProjectPath(t.fullPath);
      return {
        id: "",
        kind: "subagent",
        name: n,
        description: t.description,
        filePath: t.fullPath,
        aliases: n === i ? [] : [i],
        scope: r ? "project" : "user",
        sourceLabel: r ? "Project" : "User",
        isWorkspaceViewable: r,
        deletable: t.fullPath !== "" && !Qw_(t.fullPath)
      };
    });
  }
  async getCommandDescriptorSources() {
    const e = await this.cursorCommandsService.getCommands(),
      t = [];
    for (const n of e) {
      const i = this.cursorCommandsService.getCommandMetadata(n.filename),
        r = i?.source === "team";
      let s;
      if (r) s = "";else {
        if (!this.cursorCommandsService.hasCommandUri(n.filename)) continue;
        const p = this.cursorCommandsService.getCommandSourceUri(n.filename);
        if (p?.fsPath === void 0) continue;
        s = p.fsPath;
      }
      const o = i?.name ?? Lbm(n.filename),
        a = Lbm(n.filename),
        c = a === o ? [] : [a],
        l = i?.source === "project" && this.isProjectPath(s),
        u = i?.source,
        h = s !== "" && i?.isClaudeCommand !== !0 && (u === void 0 || u === "user" || u === "project");
      t.push({
        id: "",
        kind: "command",
        name: o,
        filePath: s,
        aliases: c,
        scope: i?.source === "plugin" ? "plugin" : i?.source === "project" ? "project" : i?.source === "team" ? "team" : "user",
        sourceLabel: i?.source,
        pluginId: i?.pluginId,
        marketplaceId: i?.marketplaceId,
        isWorkspaceViewable: l,
        deletable: h
      });
    }
    return t;
  }
  async getMcpDescriptorSources() {
    const e = [];
    for (const t of this.mcpService.allServers()) {
      const n = zte(t);
      if (n !== "user" && n !== "project" || !t.name.trim()) continue;
      const i = await this.getMcpServerConfigFilePath(t);
      i !== void 0 && e.push({
        id: "",
        kind: "mcp",
        name: t.name,
        filePath: i,
        scope: n,
        sourceLabel: n,
        isWorkspaceViewable: n === "project"
      });
    }
    return e;
  }
  async getMcpServerConfigFilePath(e) {
    if (e.projectManaged) {
      const t = this.workspaceContextService.getWorkspace().folders.find(n => this.mcpService.folderToKey(n) === e.projectPath);
      return t ? Ae.joinPath(t.uri, ".cursor", "mcp.json").fsPath : void 0;
    }
    return (await this.mcpService.getUserConfigFilePath()).fsPath;
  }
  refreshPluginComponentDescriptors() {
    const e = this.pluginsProviderService.pluginsCache.get()?.pluginComponentFiles;
    if (e === void 0) {
      this.refreshPluginDataIfNeeded();
      return;
    }
    const t = X0r();
    for (const i of e) for (const r of i.components) {
      const s = N6S.get(r.type);
      s && t[s].push({
        id: "",
        kind: s,
        name: r.name,
        description: r.description,
        filePath: r.filePath,
        scope: "plugin",
        sourceLabel: i.pluginKey ?? i.pluginName,
        pluginId: i.pluginId,
        marketplaceId: i.marketplaceId,
        isWorkspaceViewable: !0,
        deletable: !1
      });
    }
    const n = new Set();
    for (const i of L6S) this.areDescriptorInputsEqual(this.pluginDescriptorsByKind[i], t[i]) || (this.pluginDescriptorsByKind[i] = t[i], n.add(i));
    for (const i of n) this.hasLoadedInitialKind[i] && this.publishKind(i);
  }
  refreshPluginDataIfNeeded() {
    this.pluginsProviderService.pluginsCache.get()?.pluginComponentFiles !== void 0 && !this.pluginsProviderService.isPluginComponentDataStale() || this.pluginDataRefreshInFlight === void 0 && (this.pluginDataRefreshInFlight = this.pluginsProviderService.refreshPluginData().catch(() => {}).finally(() => {
      this.pluginDataRefreshInFlight = void 0;
    }));
  }
  findPluginAuthorshipFields(e) {
    if (e.scope !== "plugin" && e.pluginId === void 0 && e.marketplaceId === void 0) return;
    const t = this.pluginsProviderService.pluginsCache.get()?.pluginComponentFiles;
    if (t === void 0) return;
    const n = oxe(e.filePath),
      i = t.filter(s => s.components.some(o => oxe(o.filePath) === n));
    if (i.length === 0) return;
    const r = i.find(s => e.pluginId !== void 0 && s.pluginId === e.pluginId) ?? i.find(s => e.marketplaceId !== void 0 && s.marketplaceId === e.marketplaceId) ?? i.find(s => e.sourceLabel !== void 0 && (s.pluginKey === e.sourceLabel || s.pluginName === e.sourceLabel)) ?? i[0];
    if (r !== void 0) return {
      pluginName: r.pluginName,
      ...(r.pluginKey !== void 0 && {
        pluginKey: r.pluginKey
      }),
      ...(r.pluginSource !== void 0 && {
        pluginSource: r.pluginSource
      }),
      ...(r.publisherName !== void 0 && {
        publisherName: r.publisherName
      })
    };
  }
  isStalePluginAuthorship(e, t) {
    const n = t?.publisherName?.trim();
    return e.authorship !== void 0 && e.authorship !== null && t?.pluginSource !== void 0 && n !== void 0 && n.length > 0 && e.authorship !== n;
  }
  findDescriptor(e, t) {
    return this.descriptorsByKind[t].find(n => n.id === e);
  }
  optimisticallyRemoveDescriptor(e, t, n) {
    const i = oxe(n),
      r = this.descriptorsByKind[t].filter(o => o.id !== e),
      s = i === "" ? this.baseDescriptorsByKind[t] : this.baseDescriptorsByKind[t].filter(o => oxe(o.filePath) !== i);
    r.length === this.descriptorsByKind[t].length && s.length === this.baseDescriptorsByKind[t].length || (this.descriptorsByKind[t] = r, this.baseDescriptorsByKind[t] = s, this.persistKind(t), this.fireDidChangeKind(t));
  }
  optimisticallyUpdateTeamRuleEnabled(e, t) {
    let n = !1;
    const i = (r, s) => !s || r.scope !== "team" || r.teamRuleRequired === !0 || r.teamRuleEnabled === t ? r : (n = !0, {
      ...r,
      teamRuleEnabled: t
    });
    this.descriptorsByKind.rule = this.descriptorsByKind.rule.map(r => i(r, r.id === e)), this.baseDescriptorsByKind.rule = this.baseDescriptorsByKind.rule.map(r => i(r, this.descriptorBaseId(r) === e)), n && (this.persistKind("rule"), this.fireDidChangeKind("rule"));
  }
  updateDescriptorAuthorship(e, t, n) {
    this.descriptorsByKind[t] = this.descriptorsByKind[t].map(i => i.id === e ? {
      ...i,
      authorship: n
    } : i), this.baseDescriptorsByKind[t] = this.baseDescriptorsByKind[t].map(i => this.descriptorBaseId(i) === e ? {
      ...i,
      authorship: n
    } : i), this.pluginDescriptorsByKind[t] = this.pluginDescriptorsByKind[t].map(i => this.descriptorBaseId(i) === e ? {
      ...i,
      authorship: n
    } : i);
  }
  authorshipSourceId(e, t) {
    return `${t}:${e}`;
  }
  descriptorBaseId(e) {
    return [e.kind, e.pluginId ?? "no-plugin", e.marketplaceId ?? "no-marketplace", e.sourceLabel ?? "no-source", e.filePath, e.name].map(t => encodeURIComponent(t)).join(":");
  }
  areDescriptorInputsEqual(e, t) {
    if (e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) {
      const i = e[n],
        r = t[n];
      if (i?.kind !== r?.kind || i?.name !== r?.name || i?.description !== r?.description || i?.filePath !== r?.filePath || i?.pluginId !== r?.pluginId || i?.marketplaceId !== r?.marketplaceId || i?.sourceLabel !== r?.sourceLabel) return !1;
    }
    return !0;
  }
  async openUri(e) {
    if (this.workbenchEnvironmentService.isGlass) {
      await this.commandService.executeCommand("glass.openFileInStableTab", {
        uri: e.toJSON()
      });
      return;
    }
    await this.editorService.openEditor({
      resource: e,
      options: {
        pinned: !0
      }
    });
  }
  createUriFromFullPath(e) {
    const t = this.workspaceContextService.getWorkspace().folders.find(n => vfa(e, n) !== void 0);
    if (t) {
      const n = vfa(e, t);
      return n ? Ae.joinPath(t.uri, ...n.split("/")) : t.uri;
    }
    return Ae.file(e);
  }
  isProjectPath(e) {
    return this.workspaceContextService.getWorkspace().folders.some(t => vfa(e, t) !== void 0);
  }
};
_fa = re([C(0, BR), C(1, sye), C(2, FZ), C(3, $0), C(4, mL), C(5, hn), C(6, Wn), C(7, nr), C(8, ei), C(9, Mi), C(10, _n), C(11, Gn)], _fa), un(wGe, _fa, 1), I(), gn(), ii(), we(), Ct(), A_(), Mn(), Vn(), em(), jr(), N_(), vEe(), QG();
var JOe = class extends Ee {
  constructor(e, t, n, i) {
    if (super(), this._storageService = e, this._agentRepositoryService = t, this._workbenchEnvironmentService = n, this._structuredLogService = i, this._pendingValidationDisposables = this._register(new We()), this._onDidChangeActiveAgentId = this._register(new be()), this.onDidChangeActiveAgentId = this._onDidChangeActiveAgentId.event, this._onDidClearUnavailableActiveAgent = this._register(new be()), this.onDidClearUnavailableActiveAgent = this._onDidClearUnavailableActiveAgent.event, !this._workbenchEnvironmentService.isGlass) return;
    const r = this._storageService.get(JOe.STORAGE_KEY, -1);
    this.getLastRealAgentId() === void 0 && r !== void 0 && !cKt(r) && this._storageService.store(D6n, r, -1, 0), r !== void 0 && aKt(r) && this._storageService.remove(JOe.STORAGE_KEY, -1), this.activeAgentId = r !== void 0 && !aKt(r) ? r : void 0, this._validateActiveAgentAvailability(this.activeAgentId);
  }
  getActiveAgentId() {
    return this.activeAgentId;
  }
  getLastRealAgentId() {
    const e = this._storageService.get(D6n, -1);
    return e !== void 0 && !cKt(e) ? e : void 0;
  }
  clearActiveAgentForStartup() {
    this.activeAgentId !== void 0 && (this.activeAgentId = void 0, this._onDidChangeActiveAgentId.fire(void 0));
  }
  markSkipPersistAdopt() {
    this._storageService.store(Lir, "1", -1, 0), this._storageService.flushStorage(-1);
  }
  hasSkipPersistAdopt() {
    return this._storageService.get(Lir, -1) === "1";
  }
  consumeSkipPersistAdopt() {
    const e = this.hasSkipPersistAdopt();
    return e && this._storageService.remove(Lir, -1), e;
  }
  setActiveAgentId(e) {
    const t = e !== void 0 && !aKt(e),
      n = e !== void 0 && !cKt(e);
    t && this._storageService.store(JOe.STORAGE_KEY, e, -1, 0), n && this._storageService.store(D6n, e, -1, 0), this.activeAgentId !== e && (this.activeAgentId = e, t || this._storageService.remove(JOe.STORAGE_KEY, -1), this._onDidChangeActiveAgentId.fire(e), e !== void 0 && !this._agentRepositoryService.getAgentHeader(e) && this._validateActiveAgentAvailability(e));
  }
  async _validateActiveAgentAvailability(e) {
    if (!(e !== void 0 && aKt(e)) && !(!e || this._agentRepositoryService.getAgentHeader(e))) {
      if (Im(e)) await this._agentRepositoryService.whenCloudAgentListInitialFetchComplete;else if (await this._agentRepositoryService.whenLocalAgentScanComplete, this.getActiveAgentId() === e && !this._agentRepositoryService.getAgentHeader(e)) try {
        await this._waitForLocalAgentHeader(e);
      } catch (t) {
        if (Ia(t)) return;
        throw t;
      }
      this.getActiveAgentId() === e && (this._agentRepositoryService.getAgentHeader(e) || (this._structuredLogService.info("composer", "GlassActiveAgentService: stale active agent id missing after bootstrap, clearing selection", {
        agentId: e
      }), this.getLastRealAgentId() === e && this._storageService.remove(D6n, -1), this.setActiveAgentId(void 0), this._onDidClearUnavailableActiveAgent.fire(e)));
    }
  }
  async _waitForLocalAgentHeader(e) {
    if (this._agentRepositoryService.getAgentHeader(e)) return;
    if (this._pendingValidationDisposables.isDisposed) throw new Ml();
    let t;
    const n = $l(JOe.LOCAL_AGENT_HEADER_SYNC_WAIT_MS),
      i = this._pendingValidationDisposables.add(en(() => n.cancel()));
    try {
      await Promise.race([new Promise(r => {
        t = this._agentRepositoryService.agents.onChange(() => {
          this._agentRepositoryService.getAgentHeader(e) && r();
        }), this._agentRepositoryService.getAgentHeader(e) && r();
      }), n]);
    } finally {
      t?.dispose(), this._pendingValidationDisposables.delete(i);
    }
  }
};
JOe.STORAGE_KEY = "cursor/glass.selectedAgent", JOe.LOCAL_AGENT_HEADER_SYNC_WAIT_MS = 15e3, JOe = re([C(0, _n), C(1, $f), C(2, nr), C(3, Yh)], JOe), un(B8, JOe, 1, 1), OIo(), BIo(), I(), Mn(), Ct(), we(), zUn();
var j6S = class extends Ee {
  constructor() {
    super(...arguments), this._browserOwners = new Map(), this._terminalOwners = new Map(), this._onDidChangeBrowserOwners = this._register(new be()), this._onDidChangeTerminalOwners = this._register(new be()), this.onDidChangeBrowserOwners = this._onDidChangeBrowserOwners.event, this.onDidChangeTerminalOwners = this._onDidChangeTerminalOwners.event, this._portClaims = [], this._onDidChangeServedPorts = this._register(new be()), this.onDidChangeServedPorts = this._onDidChangeServedPorts.event, this._onDidClaimServedPort = this._register(new be()), this.onDidClaimServedPort = this._onDidClaimServedPort.event;
  }
  getAllBrowserOwners() {
    return this._browserOwners;
  }
  getBrowserOwner(e) {
    return this._browserOwners.get(e);
  }
  setBrowserOwner(e, t) {
    const n = new Map(this._browserOwners);
    if (t) {
      if (n.get(e) === t) return;
      n.set(e, t);
    } else {
      if (!n.has(e)) return;
      n.delete(e);
    }
    this._browserOwners = n, this._onDidChangeBrowserOwners.fire();
  }
  getAllTerminalOwners() {
    return this._terminalOwners;
  }
  getTerminalOwner(e) {
    return this._terminalOwners.get(e);
  }
  setTerminalOwner(e, t) {
    const n = new Map(this._terminalOwners);
    if (t) {
      if (n.get(e) === t) return;
      n.set(e, t);
    } else {
      if (!n.has(e)) return;
      n.delete(e);
    }
    this._terminalOwners = n, this._onDidChangeTerminalOwners.fire();
  }
  getPortServingWorkspace(e) {
    return this._portClaims.findLast(t => t.port === e)?.workspaceId;
  }
  claimServedPort(e, t) {
    const n = {
      port: e,
      workspaceId: t
    };
    return this._portClaims.push(n), this._onDidChangeServedPorts.fire(), this._onDidClaimServedPort.fire(e), en(() => {
      const i = this._portClaims.indexOf(n);
      i !== -1 && (this._portClaims.splice(i, 1), this._onDidChangeServedPorts.fire());
    });
  }
};
un(y2e, j6S, 1, 1), I(), gn(), Ct(), we(), Mn(), nt(), Q8e(), Vn(), lT(), Tp(), I(), Sc(), ro(), Ct();
var V6S = 2e3,
  q6S = 200,
  Obm = 2e4,
  z6S = {
    settle: () => {}
  },
  K6S = {
    enabled: !1,
    recentRequests: [],
    totalRequests: 0,
    inFlightCount: 0,
    errorCount: 0,
    startedAt: Date.now(),
    builtAt: Date.now(),
    revision: 0
  },
  Y6S = class {
    constructor() {
      this.listeners = new Set(), this._onDidSettleRequest = new be(), this.onDidSettleRequest = this._onDidSettleRequest.event, this.enabled = !1, this.nextId = 1, this.startedAt = Date.now(), this.recent = [], this.totalRequests = 0, this.inFlightCount = 0, this.errorCount = 0, this.revision = 0, this.snapshot = K6S, this.subscribe = e => (this.listeners.add(e), () => {
        this.listeners.delete(e);
      }), this.getSnapshot = () => this.snapshot;
    }
    isEnabled() {
      return this.enabled;
    }
    setEnabled(e) {
      this.enabled !== e && (this.enabled = e, this.flushNow());
    }
    begin(e) {
      if (!this.enabled) return z6S;
      const t = {
        id: this.nextId++,
        op: e.op,
        service: e.service,
        callsite: e.callsite,
        request: Fbm(e.request),
        startedAt: Date.now(),
        startPerf: performance.now(),
        durationMs: void 0,
        status: "ongoing",
        settled: !1
      };
      return this.recent.push(t), this.recent.length > V6S && this.recent.shift(), this.totalRequests++, this.inFlightCount++, this.scheduleFlush(), {
        settle: (n, i, r) => this.settle(t, n, i, r)
      };
    }
    settle(e, t, n, i) {
      e.settled || (e.settled = !0, e.durationMs = Math.max(0, Math.round(performance.now() - e.startPerf)), e.status = t ? "success" : "error", e.response = t ? Fbm(n) : void 0, e.errorName = t ? void 0 : X6S(i), e.errorMessage = t ? void 0 : Z6S(i), this.inFlightCount = Math.max(0, this.inFlightCount - 1), t || this.errorCount++, this._onDidSettleRequest.fire({
        op: e.op,
        service: e.service,
        callsite: e.callsite,
        durationMs: e.durationMs,
        success: t,
        errorName: e.errorName,
        totalRequests: this.totalRequests,
        inFlightCount: this.inFlightCount,
        errorCount: this.errorCount
      }), this.scheduleFlush());
    }
    scheduleFlush() {
      this.flushHandle === void 0 && (this.flushHandle = setTimeout(() => {
        this.flushHandle = void 0, this.flushNow();
      }, q6S));
    }
    flushNow() {
      this.flushHandle !== void 0 && (clearTimeout(this.flushHandle), this.flushHandle = void 0), this.revision++;
      const e = [];
      for (let t = this.recent.length - 1; t >= 0; t--) {
        const n = this.recent[t];
        e.push({
          id: n.id,
          op: n.op,
          service: n.service,
          callsite: n.callsite,
          startedAt: n.startedAt,
          durationMs: n.durationMs,
          status: n.status,
          request: n.request,
          response: n.response,
          errorName: n.errorName,
          errorMessage: n.errorMessage
        });
      }
      this.snapshot = {
        enabled: this.enabled,
        recentRequests: e,
        totalRequests: this.totalRequests,
        inFlightCount: this.inFlightCount,
        errorCount: this.errorCount,
        startedAt: this.startedAt,
        builtAt: Date.now(),
        revision: this.revision
      };
      for (const t of this.listeners) t();
      this.updateTick();
    }
    updateTick() {
      const e = this.enabled && this.inFlightCount > 0;
      e && this.tickHandle === void 0 ? this.tickHandle = rn.setInterval(() => this.flushNow(), 500) : !e && this.tickHandle !== void 0 && (rn.clearInterval(this.tickHandle), this.tickHandle = void 0);
    }
  };
function X6S(e) {
  if (e != null) return e instanceof Error ? e.name || "Error" : String(e).slice(0, 80);
}
function Z6S(e) {
  if (e != null) return e instanceof Error ? e.stack || e.message || e.name || "Error" : String(e);
}
function Fbm(e) {
  if (e == null) return;
  let t;
  try {
    t = JSON.stringify(e, (n, i) => typeof i == "bigint" ? `${i}n` : i, 2);
  } catch {
    t = String(e);
  }
  return t === void 0 && (t = String(e)), t.length > Obm ? Q6S(t, Obm) : t;
}
function Q6S(e, t) {
  return ` ${e.slice(0, t)}\u2026`.slice(1);
}
var Z0r = new Y6S();
function J6S(e) {
  if (e === null || typeof e != "object") return;
  const t = e.headers;
  if (t != null) {
    if (typeof t.get == "function") return t.get(MEi) ?? void 0;
    if (typeof t == "object") {
      const n = t[MEi];
      return typeof n == "string" ? n : void 0;
    }
  }
}
var Bbm = new WeakMap();
function tO(e, t) {
  const n = Bbm.get(e);
  if (n !== void 0) return n;
  const i = new Map(),
    r = new Proxy(e, {
      get(s, o, a) {
        const c = typeof o == "string" ? i.get(o) : void 0;
        if (c !== void 0) return c;
        const l = Reflect.get(s, o, a);
        if (typeof l != "function" || typeof o != "string") return l;
        const u = o,
          h = function (...p) {
            if (!Z0r.isEnabled()) return l.apply(s, p);
            const g = Z0r.begin({
              op: u,
              service: t,
              callsite: J6S(p[1]),
              request: p[0]
            });
            let f;
            try {
              f = l.apply(s, p);
            } catch (v) {
              throw g.settle(!1, void 0, v), v;
            }
            return f && typeof f.then == "function" ? f.then(v => (g.settle(!0, v), v), v => {
              throw g.settle(!1, void 0, v), v;
            }) : (g.settle(!0, f), f);
          };
        return i.set(u, h), h;
      }
    });
  return Bbm.set(e, r), r;
}
Bv(), bye(), Ks(), qE(), t9(), M6n(), yye(), N2(), WTt(), eUn(), L1(), I(), fm();
var e4S = 35e3;
function t4S(e) {
  throw new Wo(`Per-route quota-path limiter exceeded request deadline. stage=primary quotaPath=scmservice/${e.toLowerCase()} limiterKey=primaryRest`, ps.ResourceExhausted);
}
function n4S(e) {
  const t = e.toLowerCase();
  return t.includes("quota-path limiter") || t.includes("quotapath=scmservice/getpullrequestdiff") || t.includes("scmservice/getpullrequestdiff") || t.includes("github rate limit") || t.includes("rate limit exceeded") || t.includes("rate limited");
}
function i4S(e) {
  if (e instanceof Wo) {
    if (e.code === ps.ResourceExhausted) return "rate_limited";
    if (e.code === ps.Unauthenticated || e.code === ps.PermissionDenied) return "unauthenticated";
  }
}
function Ubm(e) {
  if (e instanceof Wo) {
    const n = i4S(e);
    if (n === "rate_limited") return {
      kind: "rate_limited",
      message: e.message || "GitHub diff loading is rate limited."
    };
    if (n === "unauthenticated") return {
      kind: "unauthenticated",
      message: e.message || "GitHub authentication is required to load this diff."
    };
  }
  const t = e instanceof Error ? e.message : String(e ?? "Unknown error");
  return t.includes("PR files fetch timed out") ? {
    kind: "timeout",
    message: t
  } : n4S(t) ? {
    kind: "rate_limited",
    message: t
  } : {
    kind: "generic",
    message: t
  };
}
function r4S(e) {
  return Ubm(e).kind === "rate_limited";
}
async function s4S(e, t = e4S) {
  let n;
  try {
    return await Promise.race([e(), new Promise((i, r) => {
      n = setTimeout(() => {
        r(new Error(`PR files fetch timed out after ${t}ms`));
      }, t);
    })]);
  } finally {
    n !== void 0 && clearTimeout(n);
  }
}
I(), Il(), Q8e(), I();
var o4S = /^[A-Za-z0-9._/+=,#-]+$/;
function a4S(e) {
  return o4S.test(e) ? `'${e}'` : void 0;
}
function xzn(e, t) {
  const n = [];
  for (const i of t) {
    const r = a4S(i);
    if (r === void 0) return;
    n.push(r);
  }
  return [e, ...n].join(" ");
}
var c4S = 4,
  $bm = /^[A-Za-z0-9_.-]+$/;
function l4S(e) {
  const t = e.trim();
  if (!t) return;
  const n = Doe(t);
  if (n) return n;
  const i = a0(t);
  return i ? `https://${i}` : void 0;
}