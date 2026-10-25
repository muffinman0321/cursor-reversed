_describeMigrationBlobReferences(t, e) {
    const n = new Map(),
      i = (c, u) => {
        if (!c || c.length === 0) return;
        const d = av(c);
        let h = n.get(d);
        h || (h = new Set(), n.set(d, h)), h.add(u);
      },
      r = new IO(vW),
      s = new IO(Qk),
      o = new IO(VBt),
      a = new Set(),
      l = (c, u) => {
        (c.turns ?? []).forEach((d, h) => {
          const p = `${u}.turns[${h}]`;
          i(d, `${p}:turn`);
          const f = t.get(av(d));
          if (!f) return;
          let g;
          try {
            g = r.deserialize(f);
          } catch {
            return;
          }
          if (g.turn.case === "agentConversationTurn") {
            const _ = g.turn.value;
            if (i(_.userMessage, `${p}:userMessage`), _.userMessage && _.userMessage.length > 0) {
              const b = t.get(av(_.userMessage));
              if (b) try {
                const y = s.deserialize(b),
                  S = [];
                lls(y.selectedContext, S), S.forEach(k => {
                  i(k, `${p}:userMessageSelectedContext`);
                });
              } catch {}
            }
            (_.steps ?? []).forEach((b, y) => {
              i(b, `${p}.steps[${y}]:step`);
            });
          } else if (g.turn.case === "shellConversationTurn") {
            const _ = g.turn.value;
            i(_.shellCommand, `${p}:shellCommand`), i(_.shellOutput, `${p}:shellOutput`);
          }
        }), (c.rootPromptMessagesJson ?? []).forEach((d, h) => i(d, `${u}.rootPromptMessagesJson[${h}]:rootPromptMessagesJson`)), (c.todos ?? []).forEach((d, h) => i(d, `${u}.todos[${h}]:todo`)), (c.summaryArchives ?? []).forEach((d, h) => i(d, `${u}.summaryArchives[${h}]:summaryArchive`)), i(c.summary, `${u}.summary:summary`), i(c.summaryArchive, `${u}.summaryArchive:summaryArchive`), i(c.plan, `${u}.plan:plan`);
        for (const [d, h] of Object.entries(c.fileStates ?? {})) i(h, `${u}.fileStates[${d}]:fileState`);
        for (const [d, h] of Object.entries(c.fileStatesV2 ?? {})) i(h.content, `${u}.fileStatesV2[${d}].content:fileStateContent`), i(h.initialContent, `${u}.fileStatesV2[${d}].initialContent:fileStateInitialContent`);
        for (const [d, h] of Object.entries(c.subagentStates ?? {})) h.conversationState && l(h.conversationState, `${u}.subagentStates[${d}].conversationState`);
        for (const [d, h] of Object.entries(c.subagentStateRefs ?? {})) {
          const p = `${u}.subagentStateRefs[${d}]`;
          if (i(h, `${p}:subagentStateRef`), !h || h.length === 0) continue;
          const f = av(h);
          if (a.has(f)) continue;
          a.add(f);
          const g = t.get(f);
          if (g) try {
            const _ = o.deserialize(g);
            _.conversationState && l(_.conversationState, `${p}.conversationState`);
          } catch {
            continue;
          }
        }
      };
    return l(e, "conversationState"), new Map(Array.from(n.entries(), ([c, u]) => [c, Array.from(u)]));
  }
  _getMigrationStateBlobCounts(t) {
    const e = {
        rootTurnCount: 0,
        rootPromptMessageCount: 0,
        todoCount: 0,
        summaryArchiveCount: 0,
        summaryCount: 0,
        planCount: 0,
        fileStateCount: 0,
        fileStateV2Count: 0,
        fileStateV2ContentCount: 0,
        fileStateV2InitialContentCount: 0,
        subagentStateCount: 0
      },
      n = (r, s) => {
        r && r.length > 0 && e[s]++;
      },
      i = r => {
        for (const s of r.turns ?? []) n(s, "rootTurnCount");
        for (const s of r.rootPromptMessagesJson ?? []) n(s, "rootPromptMessageCount");
        for (const s of r.todos ?? []) n(s, "todoCount");
        for (const s of r.summaryArchives ?? []) n(s, "summaryArchiveCount");
        n(r.summary, "summaryCount"), n(r.summaryArchive, "summaryArchiveCount"), n(r.plan, "planCount");
        for (const s of Object.values(r.fileStates ?? {})) n(s, "fileStateCount");
        for (const s of Object.values(r.fileStatesV2 ?? {})) e.fileStateV2Count++, n(s.content, "fileStateV2ContentCount"), n(s.initialContent, "fileStateV2InitialContentCount");
        for (const s of Object.values(r.subagentStates ?? {})) e.subagentStateCount++, s.conversationState && i(s.conversationState);
      };
    return i(t), e;
  }
  _wireMigratedAgentPlaceholderResolution(t, e) {
    if (t.data.onPlaceholderDisplayed !== void 0 || t.data.createdFromBackgroundAgent === void 0) return;
    const n = t.data.conversationState;
    if (!n || n.turns.length === 0) return;
    const i = e.instantiationService.invokeFunction(a => a.get(TG)),
      r = new UD(this.storageService, t.composerId),
      s = $Fx({
        handle: t,
        registry: this.composerDataService,
        blobStore: {
          getBlob: async (a, l) => {
            const c = await r.getBlob(a, l);
            if (!c) throw new Error(`Missing migrated conversation blob: ${av(l)}`);
            return c;
          },
          hasBlobCached: () => !1
        },
        instantiationService: e.instantiationService,
        selectedContextService: i,
        structuredLogService: this.structuredLogService
      }),
      o = w0l(s, t, this.composerDataService);
    t.setData("onPlaceholderDisplayed", () => o);
  }
  async _persistMigrationBlobs(t) {
    const {
        composerId: e,
        conversationState: n,
        sourceBlobStore: i,
        storageService: r
      } = t,
      s = new UD(r, e),
      o = Yp();
    try {
      const a = await fze(n, i);
      await Promise.all(a.map(async l => {
        const c = await i.getBlob(o, l);
        await s.setBlob(o, l, c);
      }));
    } catch (a) {
      throw a;
    }
  }
  async _persistMigrationArtifacts(t) {
    const {
        composerId: e,
        artifactsStore: n,
        storageService: i,
        composerPlanService: r
      } = t,
      s = await n.listArtifacts();
    s.length !== 0 && (await Promise.all(s.map(async o => {
      try {
        const a = await n.getArtifactBytes(o.absolutePath);
        if (!a) return;
        const l = `${hTt}${e}:${o.absolutePath}`;
        if (await i.cursorDiskKVSetBinary(l, a.content), r && this._isCloudPlanArtifactPath(o.absolutePath)) {
          const c = o.absolutePath.split(/[\\/]/).pop();
          if (!c) return;
          try {
            await r.importPlanFileForComposer(e, c, Ar.wrap(a.content).toString());
          } catch {
            this.structuredLogService.warn("composer", "Failed to import plan artifact during migration", {
              composerId: e,
              absolutePath: o.absolutePath
            });
          }
        }
      } catch {
        this.structuredLogService.warn("composer", "Failed to download artifact during migration", {
          composerId: e,
          absolutePath: o.absolutePath
        });
      }
    })));
  }
  _isCloudPlanArtifactPath(t) {
    return t.replace(/\\/g, "/").toLowerCase().endsWith(".plan.md");
  }
  async _copyArtifacts(t) {
    const {
      storageService: e,
      sourceAgentId: n,
      destAgentId: i
    } = t;
    try {
      const r = `${hTt}${n}:`,
        s = await e.cursorDiskKVGetPrefixBinary(r);
      if (s.length === 0) return;
      await Promise.all(s.map(([o, a]) => {
        const l = o.slice(r.length),
          c = `${hTt}${i}:${l}`;
        return e.cursorDiskKVSetBinary(c, a);
      }));
    } catch {
      this.structuredLogService.warn("composer", "Failed to copy artifacts during duplication", {
        sourceAgentId: n,
        destAgentId: i
      });
    }
  }
  async refreshAgents() {
    let t = "failure";
    try {
      const n = (await this.localAgentStorageService.scanAgents({
        prioritizeAgentIds: Zwe(this.storageService)
      })).map(i => ({
        ...i,
        workspaceIdentifier: Y9(i.workspaceIdentifier)
      })).filter(i => !Uny(i.workspaceIdentifier));
      this.agentMap.clear(), this.headersByWorkspaceId.clear();
      for (const i of n) this.agentProjectService.repairLocalWorkspaceIdentifier(i), this.agentMap.set(i.composerId, i);
      this._agents.set(n.map(i => this.makeAgentHeader(i, i.isArchived))), t = "success";
    } catch (e) {
      this.structuredLogService.warn("composer", "Failed to refresh local agent repository", {
        error: String(e)
      });
    } finally {
      this._initialRefreshResultDeferred.isSettled || this._initialRefreshResultDeferred.complete(t);
    }
  }
  getConversationCheckpointLastUpdatedAt(t) {
    const e = this._loadedAgents.get(t);
    return e && !e.isDisposed ? e.composerDataHandle.data.conversationCheckpointLastUpdatedAt ?? 0 : this.agentMap.get(t)?.conversationCheckpointLastUpdatedAt ?? 0;
  }
  _syncUnloadedHeaderStatusesFromBackgroundWork() {
    const t = new Set();
    for (const e of this.backgroundWorkService.backgroundWorkItems.value) e.kind !== "shell" && t.add(e.composerId);
    for (const e of this._agents.value) {
      const n = e.status.value;
      if (n === "needs_attention" || !t.has(e.id) && n !== "in_progress") continue;
      const i = this._loadedAgents.get(e.id);
      if (i !== void 0 && !i.isDisposed || this._composerHandleSyncByAgentId.has(e.id)) continue;
      const r = sUf({
        isArchived: e.isArchived.value,
        backgroundWorkService: this.backgroundWorkService,
        composerId: e.id,
        experimentService: this.experimentService
      });
      n !== r && e.status.set(r);
    }
  }
  applyCanonicalHeaderToLoadedAgentHeader(t, e) {
    const n = this._loadedAgents.get(t.id),
      i = this._composerHandleSyncByAgentId.has(t.id);
    if (n !== void 0 && !n.isDisposed) return i || this._pendingCanonicalReconciliationIds.add(t.id), !1;
    if (i) return !1;
    let r = !1;
    const s = e.lastUpdatedAt ?? e.createdAt ?? 0;
    t.lastUpdatedAt.value !== s && (t.lastUpdatedAt.set(s), r = !0), t.unfinishedRunAt = e.unfinishedRunAt, e.name !== void 0 && t.name.value !== e.name && t.name.set(e.name), t.subtitle.value !== e.subtitle && t.subtitle.set(e.subtitle);
    const o = e.hasUnreadMessages ?? !1;
    t.hasUnreadMessages.value !== o && t.hasUnreadMessages.set(o);
    const a = oUf({
      header: e,
      isArchived: t.isArchived.value,
      backgroundWorkService: this.backgroundWorkService,
      composerId: t.id,
      experimentService: this.experimentService
    });
    t.status.value !== a && t.status.set(a), t.projectIcon?.set(e.projectIcon), t.location?.set(e.agentLocation), t.locationHistory?.set(e.agentLocationHistory ?? Idu);
    const l = this.agentMap.get(t.id);
    l && (l.unfinishedRunAt = e.unfinishedRunAt, l.projectIcon = e.projectIcon, l.agentLocation = e.agentLocation, l.agentLocationHistory = e.agentLocationHistory, t.targetEnvironment = Aio(l, this.workspaceMetadataService));
    const c = this.workspaceMetadataService.getMetadata(Edu(t, this.workspaceMetadataService)),
      u = l2n(e.trackedGitRepos, c),
      {
        rows: d,
        didReplaceList: h
      } = c2n(t.trackedGitRepos.value, u);
    return h && t.trackedGitRepos.set(d), r;
  }
  removeLocalAgentHeaderFromCanonicalSync(t, e, n, i) {
    const r = e.environment.value.id ?? this.agentMap.get(t)?.workspaceIdentifier.id,
      s = this._loadedAgents.get(t);
    s ? s.forceDispose() : this._composerHandleSyncByAgentId.deleteAndDispose(t), this.agentMap.delete(t), i.delete(t);
    const o = n.findIndex(c => c.id === t);
    if (o !== -1 && n.splice(o, 1), !r) return;
    const a = this.headersByWorkspaceId.get(r);
    if (!a) return;
    const l = a.filter(c => c.id !== t);
    l.length > 0 ? this.headersByWorkspaceId.set(r, l) : this.headersByWorkspaceId.delete(r);
  }
  async syncLocalAgentsFromComposerHeaders() {
    await this.syncNewAgentsFromCanonicalComposerHeaders();
  }
  async moveWorkspaceAgents({
    from: t,
    to: e
  }) {
    const n = new Map(),
      i = pbe(await this.storageService.collectionQuery(m$));
    for (const o of i) {
      const a = Y9(o.workspaceIdentifier);
      a === void 0 || o.isDraft || o.isEphemeral || mG(o) || n.set(o.composerId, {
        workspaceIdentifier: a,
        agentLocation: o.agentLocation
      });
    }
    for (const o of this.agentMap.values()) n.set(o.composerId, o);
    const r = P$(t),
      s = [];
    for (const [o, a] of n) {
      const l = Y9(Tdu(a, this.workspaceMetadataService));
      if (l === void 0 || l.id !== t.id && P$(l) !== r) continue;
      const c = n4x(a, e);
      try {
        await this.composerDataService.persistComposerWorkspacePlacement(o, c);
      } catch (d) {
        s.push(o), this.structuredLogService.warn("composer", "Failed to move local agent to workspace", {
          agentId: o,
          workspaceId: e.id,
          error: String(d)
        });
        continue;
      }
      const u = this.agentMap.get(o);
      u && this.followAgentPlacement(u, this._agents.value.find(d => d.id === o), c);
    }
    return {
      unmovedAgentIds: s
    };
  }
  async syncNewAgentsFromCanonicalComposerHeaders() {
    const t = await this.storageService.collectionQuery(m$),
      e = pbe(t);
    if (e.length === 0) return;
    const n = [...this._agents.value],
      i = new Map(n.map(o => [o.id, o]));
    let r = !1;
    const s = [];
    for (const o of e) {
      if (this._pendingMigratedAgentIds?.has(o.composerId)) continue;
      const a = i.get(o.composerId);
      if (mG(o)) {
        a && xio(o) >= kdu(a) && (this.removeLocalAgentHeaderFromCanonicalSync(o.composerId, a, n, i), r = !0);
        continue;
      }
      if (o.isArchived === !0) {
        if (a) {
          this.followNewerCanonicalPlacement(o, a);
          const f = xio(o);
          a.lastUpdatedAt.value < f && (a.lastUpdatedAt.set(f), r = !0), a.isArchived.value || (a.isArchived.set(!0), r = !0);
        }
        continue;
      }
      if (o.isArchived === !1 && a && a.isArchived.value) if (xio(o) >= kdu(a)) a.isArchived.set(!1), r = !0;else continue;
      const l = this.toLocalAgentFromCanonicalComposerHeader(o);
      if (!l) continue;
      if (!a) {
        if (this._deferredHeaderPublishIds?.has(o.composerId)) continue;
        this.agentMap.set(l.composerId, l), this.agentProjectService.repairLocalWorkspaceIdentifier(l);
        const f = this.makeAgentHeader(l);
        n.push(f), i.set(l.composerId, f), r = !0;
        continue;
      }
      const c = l.subagentParentComposerId?.trim();
      if (c && !a.subagentParentId?.trim()) {
        a.subagentParentId = c, a.subagentTypeName === void 0 && (a.subagentTypeName = l.subagentTypeName), this._stampInteractiveChildInboxFromHeader({
          subagentParentId: c,
          subagentTypeName: a.subagentTypeName ?? l.subagentTypeName,
          source: "local"
        });
        const f = this.agentMap.get(l.composerId);
        f && (f.subagentParentComposerId = c, f.subagentTypeName ??= l.subagentTypeName), r = !0;
      }
      const u = (l.conversationCheckpointLastUpdatedAt ?? 0) > this.getConversationCheckpointLastUpdatedAt(l.composerId),
        d = this.agentMap.get(l.composerId);
      if (this.followNewerCanonicalPlacement(o, a), !u) continue;
      const h = this._loadedAgents.get(l.composerId),
        p = h !== void 0 && !h.isDisposed || this._composerHandleSyncByAgentId.has(l.composerId);
      d && !p ? (d.name = l.name, d.createdAt = l.createdAt, d.lastUpdatedAt = l.lastUpdatedAt, d.unfinishedRunAt = l.unfinishedRunAt, d.workspaceIdentifier = l.workspaceIdentifier, d.subtitle = l.subtitle, d.trackedGitRepos = l.trackedGitRepos, d.hasUnreadMessages = l.hasUnreadMessages, d.hasBlockingPendingActions = l.hasBlockingPendingActions, d.hasPendingPlan = l.hasPendingPlan, d.subagentParentComposerId = l.subagentParentComposerId, d.subagentTypeName = l.subagentTypeName, d.projectIcon = l.projectIcon, d.agentLocation = l.agentLocation, d.agentLocationHistory = l.agentLocationHistory, d.conversationCheckpointLastUpdatedAt = l.conversationCheckpointLastUpdatedAt) : d || this.agentMap.set(l.composerId, l), r = this.applyCanonicalHeaderToLoadedAgentHeader(a, o) || r, h && !h.isDisposed && s.push(h.composerDataHandle.restore().catch(f => {
        this.structuredLogService.warn("composer", "Failed to restore loaded local agent composer from disk", {
          agentId: l.composerId,
          error: String(f)
        });
      }));
    }
    r && (n.sort(Lny), this._agents.set(n)), await Promise.all(s);
  }
  toLocalAgentFromCanonicalComposerHeader(t) {
    if (!GFx(t)) return;
    const e = Y9(t.workspaceIdentifier) ?? eI;
    if (!Uny(e)) return {
      composerId: t.composerId,
      name: t.name,
      createdAt: t.createdAt,
      lastUpdatedAt: t.lastUpdatedAt,
      unfinishedRunAt: t.unfinishedRunAt,
      conversationCheckpointLastUpdatedAt: t.conversationCheckpointLastUpdatedAt,
      workspaceIdentifier: e,
      subtitle: t.subtitle,
      trackedGitRepos: BWn(t.trackedGitRepos),
      hasUnreadMessages: t.hasUnreadMessages,
      hasBlockingPendingActions: t.hasBlockingPendingActions,
      hasPendingPlan: t.hasPendingPlan,
      subagentParentComposerId: t.subagentInfo?.parentComposerId,
      subagentTypeName: t.subagentInfo?.subagentTypeName,
      createdFromLocalScheduledTask: t.createdFromLocalScheduledTask,
      projectIcon: t.projectIcon,
      projectId: t.agentProjectId,
      agentLocation: t.agentLocation,
      agentLocationHistory: t.agentLocationHistory
    };
  }
  resortAgentsByRecency() {
    const t = this._agents.value,
      e = [...t].sort(Lny);
    e.every((n, i) => n === t[i]) || this._agents.set(e);
  }
  syncFromHandle(t, e) {
    if (this._composerHandleSyncByAgentId.has(t)) return;
    const n = e ?? this._agents.value.find(s => s.id === t);
    if (!n) return;
    const i = n.trackedGitRepos;
    let r;
    Mx(s => {
      r = s;
      const o = Qms(this.backgroundWorkService);
      jn(() => {
        o();
        const a = this.composerDataService.getHandleIfLoadedReactive(t);
        if (!a) return;
        const l = a.data;
        if ((l.isProject === !0 || l.projectAppearance !== void 0 || l.projectConversationModel !== void 0) && (a.setData("isProject", void 0), a.setData("projectAppearance", void 0), a.setData("projectConversationModel", void 0)), l.name !== void 0 && n.name.set(l.name), l.lastUpdatedAt !== void 0) {
          const _ = n.lastUpdatedAt.value !== l.lastUpdatedAt;
          if (n.lastUpdatedAt.set(l.lastUpdatedAt), _) {
            const b = l.subagentInfo?.subagentTypeName === tI ? l.subagentInfo.parentComposerId : void 0,
              y = b ? ws(() => this.composerDataService.getHandleIfLoaded(b)) : void 0;
            if (y) {
              const S = ws(() => y.data.lastUpdatedAt ?? y.data.createdAt ?? 0);
              l.lastUpdatedAt > S && this.composerDataService.updateComposerData(y, {
                lastUpdatedAt: l.lastUpdatedAt
              });
            } else this.resortAgentsByRecency();
          }
        }
        n.unfinishedRunAt = l.unfinishedRunAt, mg.equals(n.conversationState.value, l.conversationState) || n.conversationState.set(l.conversationState), n.projectIcon?.set(l.projectIcon), l.agentLocation !== void 0 && (n.location?.set(l.agentLocation), n.locationHistory?.set(l.agentLocationHistory ?? Idu)), l.hasUnreadMessages !== void 0 && n.hasUnreadMessages.set(l.hasUnreadMessages), n.subtitle.set(l.subtitle), n.status.set(nPi(l, {
          backgroundWorkService: this.backgroundWorkService,
          composerId: t,
          experimentService: this.experimentService
        }));
        const c = Edu(n, this.workspaceMetadataService, {
            workspaceIdentifier: l.workspaceIdentifier,
            location: l.agentLocation
          }),
          u = this.workspaceMetadataService.getMetadata(c),
          d = l2n(l.trackedGitRepos, u),
          {
            rows: h,
            didReplaceList: p
          } = c2n(i.value, d);
        p && i.set(h);
        const f = this.agentMap.get(t);
        f && (f.name = l.name ?? f.name, f.lastUpdatedAt = l.lastUpdatedAt ?? f.lastUpdatedAt, f.unfinishedRunAt = l.unfinishedRunAt, f.subtitle = l.subtitle, f.hasUnreadMessages = l.hasUnreadMessages ?? f.hasUnreadMessages, f.conversationCheckpointLastUpdatedAt = l.conversationCheckpointLastUpdatedAt, f.trackedGitRepos = BWn(l.trackedGitRepos), f.projectIcon = l.projectIcon, f.createdFromLocalScheduledTask = l.createdFromLocalScheduledTask, l.agentLocation !== void 0 && (f.agentLocation = l.agentLocation, f.agentLocationHistory = l.agentLocationHistory));
        const g = l.subagentInfo?.parentComposerId?.trim();
        g && !n.subagentParentId?.trim() && (n.subagentParentId = g, n.subagentTypeName === void 0 && (n.subagentTypeName = l.subagentInfo?.subagentTypeName), f && (f.subagentParentComposerId = g, f.subagentTypeName ??= l.subagentInfo?.subagentTypeName), this._agents.set([...this._agents.value]));
      });
    }), this._composerHandleSyncByAgentId.set(t, On(() => {
      r?.();
    }));
  }
  _stampInteractiveChildInboxFromHeader(t) {
    const e = Dul(t);
    e !== void 0 && wxi(e, n => {
      const i = this.composerDataService.getHandleIfLoaded(n);
      if (!(i === void 0 || i.data.hasInteractiveChildInboxActivity === !0)) return {
        stamp: () => {
          this.composerDataService.updateComposerData(i, {
            hasInteractiveChildInboxActivity: !0
          });
        }
      };
    });
  }
  makeAgentHeader(t, e, n) {
    this._stampInteractiveChildInboxFromHeader({
      subagentParentId: t.subagentParentComposerId,
      subagentTypeName: t.subagentTypeName,
      source: "local"
    });
    const i = this.repairWorkspaceIdentifier(t.workspaceIdentifier, t);
    i !== t.workspaceIdentifier && (t.workspaceIdentifier = i);
    const r = this.workspaceMetadataService.getMetadata(Tdu(t, this.workspaceMetadataService)),
      s = l2n(t.trackedGitRepos, r),
      o = new aa(s),
      a = new aa(t.workspaceIdentifier),
      l = {
        id: t.composerId,
        subagentParentId: t.subagentParentComposerId,
        subagentTypeName: t.subagentTypeName,
        createdFromLocalScheduledTask: t.createdFromLocalScheduledTask,
        projectId: t.projectId ?? "",
        isArchived: new aa(e ?? !1),
        targetEnvironment: Aio(t, this.workspaceMetadataService),
        environment: a,
        name: new aa(t.name ?? "Untitled"),
        source: "local",
        status: new aa(t.hasBlockingPendingActions === !0 || t.hasPendingPlan === !0 ? "needs_attention" : "done"),
        createdAt: t.createdAt ?? 0,
        lastUpdatedAt: new aa(t.lastUpdatedAt ?? t.createdAt ?? 0),
        unfinishedRunAt: t.unfinishedRunAt,
        subtitle: new aa(t.subtitle),
        trackedGitRepos: o,
        location: new aa(t.agentLocation),
        locationHistory: new aa(t.agentLocationHistory ?? Idu),
        hasUnreadMessages: new aa(t.hasUnreadMessages ?? !1),
        conversationState: new aa(void 0),
        isProject: new aa(!1),
        projectIcon: new aa(t.projectIcon),
        blobStore: tns,
        prUrl: new aa(void 0)
      };
    if (n?.indexByWorkspace !== !1) {
      const c = t.workspaceIdentifier.id,
        u = this.headersByWorkspaceId.get(c) ?? [];
      u.push(l), this.headersByWorkspaceId.set(c, u);
    }
    return l;
  }
  repairWorkspaceIdentifier(t, e) {
    return wny(t, {
      getMetadataById: n => this.lookupMetadataSlices(n),
      getProjectWorkspaceIdentifier: () => this.lookupProjectWorkspaceIdentifier(e)
    });
  }
  lookupMetadataSlices(t) {
    const e = this.workspaceMetadataService.getMetadata({
      id: t
    });
    if (e) return {
      folderUri: e.folderUri,
      configPath: e.configPath
    };
  }
  lookupProjectWorkspaceIdentifier(t) {
    const e = t.projectId ?? this.agentProjectService.getMembership(t.composerId);
    if (!e) return;
    const n = this.agentProjectService.findProjectRow(e);
    return n ? n.workspaceIdentifier : this.agentProjectService.getProject(e)?.workspaceIdentifier;
  }