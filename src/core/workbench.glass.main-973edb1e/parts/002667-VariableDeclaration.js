var WKe,
  _2s,
  XQl,
  fkv,
  $On,
  gkv,
  b2s,
  LJt = L({
    "primitiveSourceService.js"() {
      "use strict";

      E(), _a(), za(), qt(), Ve(), Gl(), Sn(), ds(), fs(), Un(), kt(), Xi(), er(), wr(), I2(), Nze(), kie(), yR(), Fkf(), xw(), $o(), ao(), WKe = Qn("primitiveSourceService"), _2s = {
        skill: "workbench.customize.primitiveSourceSnapshot.skills.v3",
        rule: "workbench.customize.primitiveSourceSnapshot.rules.v3",
        mcp: "workbench.customize.primitiveSourceSnapshot.mcps.v3",
        subagent: "workbench.customize.primitiveSourceSnapshot.subagents.v3",
        command: "workbench.customize.primitiveSourceSnapshot.commands.v3"
      }, XQl = 1, fkv = ["skill", "mcp", "subagent", "command"], $On = ["skill", "rule", "mcp", "subagent", "command"], gkv = new Map([["Skills", "skill"], ["MCPs", "mcp"], ["Subagents", "subagent"], ["Commands", "command"]]), b2s = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(), this.cursorRulesService = t, this.subagentsService = e, this.cursorCommandsService = n, this.mcpService = i, this.pluginsProviderService = r, this.editorService = s, this.commandService = o, this.workbenchEnvironmentService = a, this.workspaceContextService = l, this.fileService = c, this.storageService = u, this.logService = d, this._onDidChangeSkillDescriptors = this._register(new Ze()), this.onDidChangeSkillDescriptors = this._onDidChangeSkillDescriptors.event, this._onDidChangeRuleDescriptors = this._register(new Ze()), this.onDidChangeRuleDescriptors = this._onDidChangeRuleDescriptors.event, this._onDidChangeMcpDescriptors = this._register(new Ze()), this.onDidChangeMcpDescriptors = this._onDidChangeMcpDescriptors.event, this._onDidChangeSubagentDescriptors = this._register(new Ze()), this.onDidChangeSubagentDescriptors = this._onDidChangeSubagentDescriptors.event, this._onDidChangeCommandDescriptors = this._register(new Ze()), this.onDidChangeCommandDescriptors = this._onDidChangeCommandDescriptors.event, this.baseDescriptorsByKind = v2s(), this.pluginDescriptorsByKind = v2s(), this.descriptorsByKind = v2s(), this.hasLoadedInitialKind = mkv(), this.hasHydratedSnapshotKind = mkv(), this.initialLoadPromiseByKind = NEw(), this.generationByKind = LEw(), this.pendingDeletionFilePathsByKind = OEw(), this.inFlightAuthorshipByDescriptorKey = new Set(), this.authorshipCacheGeneration = 0, this.hydrateFromStorage(), this.cursorRulesService.refreshTeamRules(), this._register(this.cursorRulesService.onDidChangeRules(() => {
            this.startRefreshKind("skill"), this.startRefreshKind("rule");
          })), this._register(this.subagentsService.onDidSubagentsChange(() => this.startRefreshKind("subagent"))), this._register(this.cursorCommandsService.onDidChangeCommands(() => this.startRefreshKind("command"))), this._register(this.mcpService.onSettingsChanged(() => this.startRefreshKind("mcp"))), this._register(this.mcpService.onDidInitialize(() => this.startRefreshKind("mcp"))), this._register(this.pluginsProviderService.onDidPluginsCacheChange(() => this.refreshPluginComponentDescriptors())), this._register(this.pluginsProviderService.onDidPluginsChange(() => {
            this.refreshPluginDataIfNeeded(), this.refreshPluginComponentDescriptors();
          })), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(() => {
            this.refreshPluginDataIfNeeded(), this.refreshPluginComponentDescriptors();
          }));
          for (const h of $On) this.startRefreshKind(h);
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
        async openPrimitiveDescriptor(t, e) {
          this.findDescriptor(t, e) || (await this.startRefreshKind(e));
          const i = this.findDescriptor(t, e);
          if (!i || i.filePath === "") return;
          const r = this.createUriFromFullPath(i.filePath);
          e === "mcp" && !(await this.fileService.exists(r)) && (await this.fileService.writeFile(r, Ar.fromString(JSON.stringify({
            mcpServers: {}
          }, null, 2)))), await this.openUri(r);
        }
        async deletePrimitiveDescriptor(t, e) {
          const n = this.findDescriptor(t, e);
          if (!n || n.deletable !== !0 || n.filePath === "" || e === "mcp") return;
          const i = FBe(n.filePath);
          this.pendingDeletionFilePathsByKind[e].add(i), this.optimisticallyRemoveDescriptor(t, e, n.filePath);
          try {
            switch (e) {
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
            throw this.logService.error(`[PrimitiveSourceService] Failed to delete ${e} descriptor`, r instanceof Error ? r.message : String(r)), this.pendingDeletionFilePathsByKind[e].delete(i), await this.startRefreshKind(e), r;
          } finally {
            this.pendingDeletionFilePathsByKind[e].delete(i);
          }
        }
        setTeamRulePrimitiveEnabled(t, e) {
          const i = this.findDescriptor(t, "rule")?.aliases?.[0];
          i !== void 0 && (this.cursorRulesService.setTeamRuleEnabled(i, e), this.optimisticallyUpdateTeamRuleEnabled(t, e));
        }
        async resolvePrimitiveDescriptorAuthorship(t) {
          const e = [],
            n = [],
            i = new Map();
          for (const s of t) {
            const o = this.findDescriptor(s.primitiveId, s.primitiveKind);
            if (!o || o.kind === "rule") continue;
            const a = this.findPluginAuthorshipFields(o);
            if (o.authorship !== void 0 && !this.isStalePluginAuthorship(o, a)) {
              e.push({
                primitiveId: o.id,
                primitiveKind: o.kind,
                authorship: o.authorship
              });
              continue;
            }
            const l = this.authorshipSourceId(o.id, o.kind);
            this.inFlightAuthorshipByDescriptorKey.has(l) || i.has(l) || (i.set(l, {
              primitiveId: o.id,
              primitiveKind: o.kind
            }), n.push({
              sourceId: l,
              filePath: o.filePath,
              ...a
            }));
          }
          if (n.length === 0) return e;
          const r = this.authorshipCacheGeneration;
          for (const s of n) this.inFlightAuthorshipByDescriptorKey.add(s.sourceId);
          try {
            const s = await this.pluginsProviderService.getPrimitiveAuthorship(n);
            if (r !== this.authorshipCacheGeneration) return e;
            const o = new Map(s.map(l => [l.sourceId, l.authorship?.label ?? null])),
              a = new Set();
            for (const l of n) {
              const c = i.get(l.sourceId);
              if (!c) continue;
              const u = o.get(l.sourceId) ?? null;
              this.updateDescriptorAuthorship(c.primitiveId, c.primitiveKind, u), a.add(c.primitiveKind), e.push({
                primitiveId: c.primitiveId,
                primitiveKind: c.primitiveKind,
                authorship: u
              });
            }
            for (const l of a) this.persistKind(l), this.fireDidChangeKind(l);
          } catch {
            if (r !== this.authorshipCacheGeneration) return e;
            const s = new Set();
            for (const o of n) {
              const a = i.get(o.sourceId);
              a && (this.updateDescriptorAuthorship(a.primitiveId, a.primitiveKind, null), s.add(a.primitiveKind), e.push({
                primitiveId: a.primitiveId,
                primitiveKind: a.primitiveKind,
                authorship: null
              }));
            }
            for (const o of s) this.persistKind(o), this.fireDidChangeKind(o);
          } finally {
            for (const s of n) this.inFlightAuthorshipByDescriptorKey.delete(s.sourceId);
          }
          return e;
        }
        clearAuthorshipCache() {
          this.authorshipCacheGeneration += 1;
          for (const t of $On) this.descriptorsByKind[t] = this.descriptorsByKind[t].map(g2s), this.baseDescriptorsByKind[t] = this.baseDescriptorsByKind[t].map(g2s), this.pluginDescriptorsByKind[t] = this.pluginDescriptorsByKind[t].map(g2s), this.persistKind(t), this.fireDidChangeKind(t);
          this.inFlightAuthorshipByDescriptorKey.clear();
        }
        clearAllCaches() {
          this.authorshipCacheGeneration += 1;
          for (const t of $On) this.storageService.remove(_2s[t], 1), this.generationByKind[t] += 1, this.baseDescriptorsByKind[t] = [], this.pluginDescriptorsByKind[t] = [], this.descriptorsByKind[t] = [], this.hasLoadedInitialKind[t] = !1, this.hasHydratedSnapshotKind[t] = !1, this.initialLoadPromiseByKind[t] = void 0;
          this.inFlightAuthorshipByDescriptorKey.clear(), this.pluginDataRefreshInFlight = void 0;
          for (const t of $On) this.fireDidChangeKind(t), this.startRefreshKind(t);
          this.refreshPluginComponentDescriptors();
        }
        async getDescriptorsForKind(t) {
          if (!this.hasLoadedInitialKind[t]) {
            if (this.hasHydratedSnapshotKind[t]) return this.startRefreshKind(t), [...this.descriptorsByKind[t]];
            await this.startRefreshKind(t);
          }
          return [...this.descriptorsByKind[t]];
        }
        startRefreshKind(t) {
          const e = this.initialLoadPromiseByKind[t];
          if (e !== void 0 && !this.hasLoadedInitialKind[t]) return e;
          const n = this.refreshKind(t).catch(() => {}).finally(() => {
            this.initialLoadPromiseByKind[t] === n && (this.initialLoadPromiseByKind[t] = void 0);
          });
          return this.initialLoadPromiseByKind[t] = n, n;
        }
        async refreshKind(t) {
          const e = ++this.generationByKind[t];
          let n;
          switch (t) {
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
          e === this.generationByKind[t] && (this.baseDescriptorsByKind[t] = n, this.hasLoadedInitialKind[t] = !0, this.publishKind(t));
        }
        publishKind(t) {
          const e = new Map(this.descriptorsByKind[t].map(c => [c.id, c.authorship])),
            n = new Set(),
            i = new Set(this.pluginDescriptorsByKind[t].map(c => FBe(c.filePath))),
            r = this.pendingDeletionFilePathsByKind[t],
            s = this.pluginsProviderService.pluginsCache.get()?.pluginComponentFiles !== void 0,
            o = t === "skill" && s,
            l = [...this.baseDescriptorsByKind[t].filter(c => {
              const u = FBe(c.filePath);
              return u !== "" && r.has(u) || i.has(u) ? !1 : !(o && IVk(c.filePath));
            }), ...this.pluginDescriptorsByKind[t]].map(c => {
              const u = this.descriptorBaseId(c);
              let d = u,
                h = 2;
              for (; n.has(d);) d = `${u}#${h}`, h += 1;
              n.add(d);
              const p = e.get(d),
                f = e.has(d) && !this.isStalePluginAuthorship({
                  ...c,
                  id: d,
                  authorship: p
                }, this.findPluginAuthorshipFields(c));
              return {
                ...c,
                id: d,
                ...(f && {
                  authorship: p
                })
              };
            });
          this.descriptorsByKind[t] = l, s ? this.persistKind(t) : this.refreshPluginDataIfNeeded(), this.fireDidChangeKind(t);
        }
        hydrateFromStorage() {
          for (const t of $On) {
            const e = this.storageService.get(_2s[t], 1),
              n = DEw(e);
            if (n === void 0) continue;
            const i = n.authorshipVersion === XQl ? n.descriptors : n.descriptors.map(g2s);
            this.descriptorsByKind[t] = i, this.pluginDescriptorsByKind[t] = i.filter(r => r.scope === "plugin"), this.hasHydratedSnapshotKind[t] = !0;
          }
        }
        persistKind(t) {
          const e = {
            lastWrittenAt: Date.now(),
            authorshipVersion: XQl,
            descriptors: this.descriptorsByKind[t]
          };
          this.storageService.store(_2s[t], JSON.stringify(e), 1, 1);
        }
        fireDidChangeKind(t) {
          switch (t) {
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
        async getAllRulesForDescriptors(t) {
          const e = this.cursorRulesService.getAllRulesCached();
          return e.length > 0 ? e : this.cursorRulesService.getAllRules(void 0, t);
        }
        mapRuleToDescriptor(t, e) {
          const n = this.isProjectPath(t.fullPath),
            i = e === "skill" ? fhl(t) : Bkf(t.fullPath || t.filename);
          return {
            id: "",
            kind: e,
            name: i,
            description: t.description,
            ...(e === "skill" && t.parseError ? {
              parseError: t.parseError
            } : {}),
            ...(e === "skill" && t.warnings?.length ? {
              warnings: t.warnings
            } : {}),
            filePath: t.fullPath,
            aliases: [t.filename],
            scope: n ? "project" : "user",
            sourceLabel: n ? "Project" : "User",
            isWorkspaceViewable: n,
            deletable: !RVk(t.fullPath)
          };
        }
        mapTeamRuleToDescriptor(t) {
          return {
            ...this.mapRuleToDescriptor(t, "rule"),
            scope: "team",
            sourceLabel: "Team",
            isWorkspaceViewable: !1,
            deletable: !1,
            teamRuleRequired: t.isRequired === !0,
            teamRuleEnabled: !this.cursorRulesService.isTeamRuleDisabled(t.filename)
          };
        }
        async readAgentStoreSkillsDirs() {
          try {
            return (await this.commandService.executeCommand(L1r)) ?? [];
          } catch {
            return [];
          }
        }
        async getSkillDescriptorSources() {
          const [t, e] = await Promise.all([this.getAllRulesForDescriptors({
            awaitTeamRules: !1
          }), this.readAgentStoreSkillsDirs()]);
          return t.filter(n => hkv(n.fullPath, e)).map(n => {
            const i = this.mapRuleToDescriptor(n, "skill");
            return dkv(n.fullPath, e) ? {
              ...i,
              inAgentStore: !0
            } : i;
          });
        }
        async getRuleDescriptorSources() {
          const [t, e] = await Promise.all([this.getAllRulesForDescriptors({
              awaitTeamRules: !0
            }), this.readAgentStoreSkillsDirs()]),
            n = t.filter(r => !Nkf(r.fullPath)).filter(r => !$be(r.fullPath)).filter(r => !hkv(r.fullPath, e)).map(r => this.mapRuleToDescriptor(r, "rule")),
            i = this.cursorRulesService.getTeamRules({
              includeDisabled: !0
            }).map(r => this.mapTeamRuleToDescriptor(r));
          return [...n, ...i];
        }
        async getSubagentDescriptorSources() {
          return (this.subagentsService.peekRawSubagents() ?? (await this.subagentsService.getAllSubagents())).map(e => {
            const n = AEw(e.fullPath, e.name),
              i = Yu(KQl(e.fullPath)),
              r = this.isProjectPath(e.fullPath);
            return {
              id: "",
              kind: "subagent",
              name: n,
              description: e.description,
              filePath: e.fullPath,
              aliases: n === i ? [] : [i],
              scope: r ? "project" : "user",
              sourceLabel: r ? "Project" : "User",
              isWorkspaceViewable: r,
              deletable: e.fullPath !== "" && !xVk(e.fullPath)
            };
          });
        }
        async getCommandDescriptorSources() {
          const t = await this.cursorCommandsService.getCommands(),
            e = [];
          for (const n of t) {
            const i = this.cursorCommandsService.getCommandMetadata(n.filename),
              r = i?.source === "team";
            let s;
            if (r) s = "";else {
              if (!this.cursorCommandsService.hasCommandUri(n.filename)) continue;
              const h = this.cursorCommandsService.getCommandSourceUri(n.filename);
              if (h?.fsPath === void 0) continue;
              s = h.fsPath;
            }
            const o = i?.name ?? pkv(n.filename),
              a = pkv(n.filename),
              l = a === o ? [] : [a],
              c = i?.source === "project" && this.isProjectPath(s),
              u = i?.source,
              d = s !== "" && i?.isClaudeCommand !== !0 && (u === void 0 || u === "user" || u === "project");
            e.push({
              id: "",
              kind: "command",
              name: o,
              filePath: s,
              aliases: l,
              scope: i?.source === "plugin" ? "plugin" : i?.source === "project" ? "project" : i?.source === "team" ? "team" : "user",
              sourceLabel: i?.source,
              pluginId: i?.pluginId,
              marketplaceId: i?.marketplaceId,
              isWorkspaceViewable: c,
              deletable: d
            });
          }
          return e;
        }
        async getMcpDescriptorSources() {
          const t = [];
          for (const e of this.mcpService.allServers()) {
            const n = $pe(e);
            if (n !== "user" && n !== "project" || !e.name.trim()) continue;
            const i = await this.getMcpServerConfigFilePath(e);
            i !== void 0 && t.push({
              id: "",
              kind: "mcp",
              name: e.name,
              filePath: i,
              scope: n,
              sourceLabel: n,
              isWorkspaceViewable: n === "project"
            });
          }
          return t;
        }
        async getMcpServerConfigFilePath(t) {
          if (t.projectManaged) {
            const e = this.workspaceContextService.getWorkspace().folders.find(n => this.mcpService.folderToKey(n) === t.projectPath);
            return e ? st.joinPath(e.uri, ".cursor", "mcp.json").fsPath : void 0;
          }
          return (await this.mcpService.getUserConfigFilePath()).fsPath;
        }
        refreshPluginComponentDescriptors() {
          const t = this.pluginsProviderService.pluginsCache.get()?.pluginComponentFiles;
          if (t === void 0) {
            this.refreshPluginDataIfNeeded();
            return;
          }
          const e = v2s();
          for (const i of t) for (const r of i.components) {
            const s = gkv.get(r.type);
            s && e[s].push({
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
          for (const i of fkv) this.areDescriptorInputsEqual(this.pluginDescriptorsByKind[i], e[i]) || (this.pluginDescriptorsByKind[i] = e[i], n.add(i));
          for (const i of n) this.hasLoadedInitialKind[i] && this.publishKind(i);
        }
        refreshPluginDataIfNeeded() {
          this.pluginsProviderService.pluginsCache.get()?.pluginComponentFiles !== void 0 && !this.pluginsProviderService.isPluginComponentDataStale() || this.pluginDataRefreshInFlight === void 0 && (this.pluginDataRefreshInFlight = this.pluginsProviderService.refreshPluginData().catch(() => {}).finally(() => {
            this.pluginDataRefreshInFlight = void 0;
          }));
        }
        findPluginAuthorshipFields(t) {
          if (t.scope !== "plugin" && t.pluginId === void 0 && t.marketplaceId === void 0) return;
          const e = this.pluginsProviderService.pluginsCache.get()?.pluginComponentFiles;
          if (e === void 0) return;
          const n = FBe(t.filePath),
            i = e.filter(s => s.components.some(o => FBe(o.filePath) === n));
          if (i.length === 0) return;
          const r = i.find(s => t.pluginId !== void 0 && s.pluginId === t.pluginId) ?? i.find(s => t.marketplaceId !== void 0 && s.marketplaceId === t.marketplaceId) ?? i.find(s => t.sourceLabel !== void 0 && (s.pluginKey === t.sourceLabel || s.pluginName === t.sourceLabel)) ?? i[0];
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
        isStalePluginAuthorship(t, e) {
          const n = e?.publisherName?.trim();
          return t.authorship !== void 0 && t.authorship !== null && e?.pluginSource !== void 0 && n !== void 0 && n.length > 0 && t.authorship !== n;
        }
        findDescriptor(t, e) {
          return this.descriptorsByKind[e].find(n => n.id === t);
        }
        optimisticallyRemoveDescriptor(t, e, n) {
          const i = FBe(n),
            r = this.descriptorsByKind[e].filter(o => o.id !== t),
            s = i === "" ? this.baseDescriptorsByKind[e] : this.baseDescriptorsByKind[e].filter(o => FBe(o.filePath) !== i);
          r.length === this.descriptorsByKind[e].length && s.length === this.baseDescriptorsByKind[e].length || (this.descriptorsByKind[e] = r, this.baseDescriptorsByKind[e] = s, this.persistKind(e), this.fireDidChangeKind(e));
        }
        optimisticallyUpdateTeamRuleEnabled(t, e) {
          let n = !1;
          const i = (r, s) => !s || r.scope !== "team" || r.teamRuleRequired === !0 || r.teamRuleEnabled === e ? r : (n = !0, {
            ...r,
            teamRuleEnabled: e
          });
          this.descriptorsByKind.rule = this.descriptorsByKind.rule.map(r => i(r, r.id === t)), this.baseDescriptorsByKind.rule = this.baseDescriptorsByKind.rule.map(r => i(r, this.descriptorBaseId(r) === t)), n && (this.persistKind("rule"), this.fireDidChangeKind("rule"));
        }
        updateDescriptorAuthorship(t, e, n) {
          this.descriptorsByKind[e] = this.descriptorsByKind[e].map(i => i.id === t ? {
            ...i,
            authorship: n
          } : i), this.baseDescriptorsByKind[e] = this.baseDescriptorsByKind[e].map(i => this.descriptorBaseId(i) === t ? {
            ...i,
            authorship: n
          } : i), this.pluginDescriptorsByKind[e] = this.pluginDescriptorsByKind[e].map(i => this.descriptorBaseId(i) === t ? {
            ...i,
            authorship: n
          } : i);
        }
        authorshipSourceId(t, e) {
          return `${e}:${t}`;
        }
        descriptorBaseId(t) {
          return [t.kind, t.pluginId ?? "no-plugin", t.marketplaceId ?? "no-marketplace", t.sourceLabel ?? "no-source", t.filePath, t.name].map(e => encodeURIComponent(e)).join(":");
        }
        areDescriptorInputsEqual(t, e) {
          if (t.length !== e.length) return !1;
          for (let n = 0; n < t.length; n++) {
            const i = t[n],
              r = e[n];
            if (i?.kind !== r?.kind || i?.name !== r?.name || i?.description !== r?.description || i?.filePath !== r?.filePath || i?.pluginId !== r?.pluginId || i?.marketplaceId !== r?.marketplaceId || i?.sourceLabel !== r?.sourceLabel) return !1;
          }
          return !0;
        }
        async openUri(t) {
          if (this.workbenchEnvironmentService.isGlass) {
            await this.commandService.executeCommand("glass.openFileInStableTab", {
              uri: t.toJSON()
            });
            return;
          }
          await this.editorService.openEditor({
            resource: t,
            options: {
              pinned: !0
            }
          });
        }
        createUriFromFullPath(t) {
          const e = this.workspaceContextService.getWorkspace().folders.find(n => YQl(t, n) !== void 0);
          if (e) {
            const n = YQl(t, e);
            return n ? st.joinPath(e.uri, ...n.split("/")) : e.uri;
          }
          return st.file(t);
        }
        isProjectPath(t) {
          return this.workspaceContextService.getWorkspace().folders.some(e => YQl(t, e) !== void 0);
        }
      }, b2s = Ae([F(0, SR), F(1, YPe), F(2, TV), F(3, Iw), F(4, Gx), F(5, mr), F(6, sr), F(7, cs), F(8, kr), F(9, Vr), F(10, yi), F(11, Ni)], b2s), Cn(WKe, b2s, 1);
    }
  });
function FEw(t) {
  if (t != null) return t instanceof Error ? t.name || "Error" : String(t).slice(0, 80);
}
function BEw(t) {
  if (t != null) return t instanceof Error ? t.stack || t.message || t.name || "Error" : String(t);
}
function vkv(t) {
  if (t == null) return;
  let e;
  try {
    e = JSON.stringify(t, (n, i) => typeof i == "bigint" ? `${i}n` : i, 2);
  } catch {
    e = String(t);
  }
  return e === void 0 && (e = String(t)), e.length > QQl ? UEw(e, QQl) : e;
}
function UEw(t, e) {
  return ` ${t.slice(0, e)}\u2026`.slice(1);
}
function jEw(t) {
  if (t === null || typeof t != "object") return;
  const e = t.headers;
  if (e != null) {
    if (typeof e.get == "function") return e.get(iSr) ?? void 0;
    if (typeof e == "object") {
      const n = e[iSr];
      return typeof n == "string" ? n : void 0;
    }
  }
}
function s9(t, e) {
  const n = ZQl.get(t);
  if (n !== void 0) return n;
  const i = new Map(),
    r = new Proxy(t, {
      get(s, o, a) {
        const l = typeof o == "string" ? i.get(o) : void 0;
        if (l !== void 0) return l;
        const c = Reflect.get(s, o, a);
        if (typeof c != "function" || typeof o != "string") return c;
        const u = o,
          d = function (...h) {
            if (!DRt.isEnabled()) return c.apply(s, h);
            const p = DRt.begin({
              op: u,
              service: e,
              callsite: jEw(h[1]),
              request: h[0]
            });
            let f;
            try {
              f = c.apply(s, h);
            } catch (g) {
              throw p.settle(!1, void 0, g), g;
            }
            return f && typeof f.then == "function" ? f.then(g => (p.settle(!0, g), g), g => {
              throw p.settle(!1, void 0, g), g;
            }) : (p.settle(!0, f), f);
          };
        return i.set(u, d), d;
      }
    });
  return ZQl.set(t, r), r;
}
var _kv,
  bkv,
  QQl,
  ykv,
  Skv,
  kkv,
  DRt,
  ZQl,
  y2s = L({
    "scmRequestRecorder.js"() {
      "use strict";

      E(), _a(), Ns(), qt(), _kv = 2e3, bkv = 200, QQl = 2e4, ykv = {
        settle: () => {}
      }, Skv = {
        enabled: !1,
        recentRequests: [],
        totalRequests: 0,
        inFlightCount: 0,
        errorCount: 0,
        startedAt: Date.now(),
        builtAt: Date.now(),
        revision: 0
      }, kkv = class {
        constructor() {
          this.listeners = new Set(), this._onDidSettleRequest = new Ze(), this.onDidSettleRequest = this._onDidSettleRequest.event, this.enabled = !1, this.nextId = 1, this.startedAt = Date.now(), this.recent = [], this.totalRequests = 0, this.inFlightCount = 0, this.errorCount = 0, this.revision = 0, this.snapshot = Skv, this.subscribe = t => (this.listeners.add(t), () => {
            this.listeners.delete(t);
          }), this.getSnapshot = () => this.snapshot;
        }
        isEnabled() {
          return this.enabled;
        }
        setEnabled(t) {
          this.enabled !== t && (this.enabled = t, this.flushNow());
        }
        begin(t) {
          if (!this.enabled) return ykv;
          const e = {
            id: this.nextId++,
            op: t.op,
            service: t.service,
            callsite: t.callsite,
            request: vkv(t.request),
            startedAt: Date.now(),
            startPerf: performance.now(),
            durationMs: void 0,
            status: "ongoing",
            settled: !1
          };
          return this.recent.push(e), this.recent.length > _kv && this.recent.shift(), this.totalRequests++, this.inFlightCount++, this.scheduleFlush(), {
            settle: (n, i, r) => this.settle(e, n, i, r)
          };
        }
        settle(t, e, n, i) {
          t.settled || (t.settled = !0, t.durationMs = Math.max(0, Math.round(performance.now() - t.startPerf)), t.status = e ? "success" : "error", t.response = e ? vkv(n) : void 0, t.errorName = e ? void 0 : FEw(i), t.errorMessage = e ? void 0 : BEw(i), this.inFlightCount = Math.max(0, this.inFlightCount - 1), e || this.errorCount++, this._onDidSettleRequest.fire({
            op: t.op,
            service: t.service,
            callsite: t.callsite,
            durationMs: t.durationMs,
            success: e,
            errorName: t.errorName,
            totalRequests: this.totalRequests,
            inFlightCount: this.inFlightCount,
            errorCount: this.errorCount
          }), this.scheduleFlush());
        }
        scheduleFlush() {
          this.flushHandle === void 0 && (this.flushHandle = setTimeout(() => {
            this.flushHandle = void 0, this.flushNow();
          }, bkv));
        }
        flushNow() {
          this.flushHandle !== void 0 && (clearTimeout(this.flushHandle), this.flushHandle = void 0), this.revision++;
          const t = [];
          for (let e = this.recent.length - 1; e >= 0; e--) {
            const n = this.recent[e];
            t.push({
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
            recentRequests: t,
            totalRequests: this.totalRequests,
            inFlightCount: this.inFlightCount,
            errorCount: this.errorCount,
            startedAt: this.startedAt,
            builtAt: Date.now(),
            revision: this.revision
          };
          for (const e of this.listeners) e();
          this.updateTick();
        }
        updateTick() {
          const t = this.enabled && this.inFlightCount > 0;
          t && this.tickHandle === void 0 ? this.tickHandle = Ut.setInterval(() => this.flushNow(), 500) : !t && this.tickHandle !== void 0 && (Ut.clearInterval(this.tickHandle), this.tickHandle = void 0);
        }
      }, DRt = new kkv(), ZQl = new WeakMap();
    }
  });
function $Ew(t) {
  throw new Ts(`Per-route quota-path limiter exceeded request deadline. stage=primary quotaPath=scmservice/${t.toLowerCase()} limiterKey=primaryRest`, tr.ResourceExhausted);
}
function HEw(t) {
  const e = t.toLowerCase();
  return e.includes("quota-path limiter") || e.includes("quotapath=scmservice/getpullrequestdiff") || e.includes("scmservice/getpullrequestdiff") || e.includes("github rate limit") || e.includes("rate limit exceeded") || e.includes("rate limited");
}
function wkv(t) {
  if (t instanceof Ts) {
    if (t.code === tr.ResourceExhausted) return "rate_limited";
    if (t.code === tr.Unauthenticated || t.code === tr.PermissionDenied) return "unauthenticated";
  }
}
function Ckv(t) {
  if (t instanceof Ts) {
    const n = wkv(t);
    if (n === "rate_limited") return {
      kind: "rate_limited",
      message: t.message || "GitHub diff loading is rate limited."
    };
    if (n === "unauthenticated") return {
      kind: "unauthenticated",
      message: t.message || "GitHub authentication is required to load this diff."
    };
  }
  const e = t instanceof Error ? t.message : String(t ?? "Unknown error");
  return e.includes("PR files fetch timed out") ? {
    kind: "timeout",
    message: e
  } : HEw(e) ? {
    kind: "rate_limited",
    message: e
  } : {
    kind: "generic",
    message: e
  };
}
function WEw(t) {
  return Ckv(t).kind === "rate_limited";
}
async function GEw(t, e = Tkv) {
  let n;
  try {
    return await Promise.race([t(), new Promise((i, r) => {
      n = setTimeout(() => {
        r(new Error(`PR files fetch timed out after ${e}ms`));
      }, e);
    })]);
  } finally {
    n !== void 0 && clearTimeout(n);
  }
}
var Tkv,
  JQl = L({
    "pullRequestFilesFetchError.js"() {
      "use strict";

      E(), Gd(), Tkv = 35e3;
    }
  });
function qEw(t) {
  return Ekv.test(t) ? `'${t}'` : void 0;
}
function zFi(t, e) {
  const n = [];
  for (const i of e) {
    const r = qEw(i);
    if (r === void 0) return;
    n.push(r);
  }
  return [t, ...n].join(" ");
}
var Ekv,
  eZl = L({
    "agentExecShellArgument.js"() {
      "use strict";

      E(), Ekv = /^[A-Za-z0-9._/+=,#-]+$/;
    }
  });
function tZl(t, e) {
  return {
    timeoutMs: t,
    signal: e,
    onTimeoutMessage: `Bitbucket Data Center request timed out after ${t} ms`
  };
}
function zEw(t) {
  return DJa(t) ? "timeout" : t instanceof Ts ? tr[t.code] : t instanceof Error ? t.name : typeof t;
}
function Ikv(t, e, n) {
  return {
    host: t,
    errorClass: zEw(e),
    ...(n === void 0 ? {} : {
      requestId: n
    })
  };
}
function HOn(t) {
  return t.provider === "bitbucket" && t.gitEnterpriseUuid !== nSr;
}
function VEw(t) {
  if (typeof t != "object" || t === null || Array.isArray(t)) return {};
  const e = {};
  for (const [n, i] of Object.entries(t)) n !== "" && typeof i == "string" && i !== "" && (e[n] = i);
  return e;
}
var xkv,
  nZl,
  Akv = L({
    "bitbucketServerInstallations.js"() {
      "use strict";

      E(), _a(), Kg(), Gd(), xkv = 3e3, nZl = 25e3;
    }
  });
function VFi(t) {
  return t.provider === "github" && t.gitEnterpriseUuid === void 0;
}
function Jut(t) {
  return t.gitEnterpriseUuid ?? t.id;
}
function KEw(t) {
  const e = {};
  for (const n of t) {
    const i = rZl(n);
    i.length > 0 && (e[Jut(n.installation)] = i.map(String));
  }
  return e;
}
function YEw(t) {
  if (typeof t != "object" || t === null || Array.isArray(t)) return {};
  const e = {};
  for (const [n, i] of Object.entries(t)) Array.isArray(i) && i.every(r => typeof r == "string" && /^-?\d+$/.test(r)) && (e[n] = i);
  return e;
}
function XEw(t) {
  const e = {};
  for (const n of t) HOn(n.installation) && (e[Jut(n.installation)] = n.installation.id);
  return e;
}