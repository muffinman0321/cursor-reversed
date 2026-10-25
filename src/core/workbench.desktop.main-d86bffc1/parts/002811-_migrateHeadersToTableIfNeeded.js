async _migrateHeadersToTableIfNeeded() {
    try {
      const e = await this._storageService.cursorDiskKVGet(Sgt),
        t = this._storageService.get(M_n, -1);
      if (e === "1") {
        if (t === void 0) return !0;
        try {
          const a = hgo(t);
          if (a === null) return this._logService.error("[composer-header-table] leftover header blob is unparseable; keeping it"), !0;
          const c = await this._importParsedHeaderBlob(a);
          if (a.allComposers.length > 0 && c === 0) return this._logService.error("[composer-header-table] leftover header blob rows all failed validation; keeping it"), !0;
          this._storageService.remove(M_n, -1);
        } catch (a) {
          this._logService.error("[composer-header-table] leftover header blob import failed", a);
        }
        return !0;
      }
      if (t === void 0) return e === void 0 ? await this._storageService.cursorDiskKVSetIfAbsent(Sgt, "1") : await this._storageService.cursorDiskKVReplaceIfEquals(Sgt, e, "1"), !0;
      const n = `backfilling:${zn()}`;
      let i;
      if (e === void 0 ? i = await this._storageService.cursorDiskKVSetIfAbsent(Sgt, n) : i = await this._storageService.cursorDiskKVReplaceIfEquals(Sgt, e, n), !i) return !1;
      const r = hgo(t);
      if (r === null) return this._logService.error("[composer-header-table] header blob is unparseable; keeping it"), !0;
      const s = await this._importParsedHeaderBlob(r);
      return r.allComposers.length > 0 && s === 0 ? (this._logService.error("[composer-header-table] header blob rows all failed validation; keeping it"), !0) : (await this._storageService.cursorDiskKVReplaceIfEquals(Sgt, n, "1")) ? (this._storageService.remove(M_n, -1), !0) : !1;
    } catch (e) {
      return this._logService.error("[composer-header-table] migration failed", e), !1;
    }
  }
  async _importParsedHeaderBlob(e) {
    const t = Qjt(ZKv(e));
    return t.length === 0 ? 0 : (await this._storageService.collectionUpsertIfPreferred(eH, t.map(Jjt)), this._bumpHeaderTableSentinel(), t.length);
  }
  _bumpHeaderTableSentinel() {
    this._storageService.store(mgo, `${Date.now()}-${++this._headerTableSentinelCounter}`, -1, 1);
  }
  async _writeHeaderTableDelta(e) {
    try {
      const t = e.map(Jjt),
        n = t.filter(s => this._headerTableSnapshot.get(s.pk) !== s.value);
      let i = 0,
        r = new Set();
      if (n.length > 0) {
        const s = await this._storageService.collectionUpsertIfPreferred(eH, n);
        i = s.applied, r = new Set(s.rejected);
      }
      this._headerTableSnapshot.clear();
      for (const s of t) r.has(s.pk) || this._headerTableSnapshot.set(s.pk, s.value);
      i > 0 && this._bumpHeaderTableSentinel();
    } catch (t) {
      this._logService.error("[composer-header-table] delta write failed", t);
    }
  }
  async _adoptStoredHeader(e, t) {
    try {
      const n = await this._readStoredHeader(e);
      return n === void 0 || t.isDisposed ? !1 : (await this._mergeCanonicalHeadersIntoMemory([n]), !0);
    } catch (n) {
      return this._logService.error("[composer-header-table] stored header adoption failed", n), !1;
    }
  }
  async _readStoredHeader(e) {
    const [t] = STe(await this._storageService.collectionQuery(eH, {
      where: {
        composerId: e
      }
    }));
    return t;
  }
  async syncComposerHeadersFromCanonicalStorage() {
    if (this._environmentService.isGlass) return;
    await this.whenInitialComposerDataLoaded();
    const e = fS(this._workspaceContextService.getWorkspace()),
      t = STe(await this._storageService.collectionQuery(eH, {
        where: {
          workspaceId: e.id
        }
      })),
      n = pgo(t, e);
    n.length !== 0 && (await this._mergeCanonicalHeadersIntoMemory(n));
  }
  async _mergeCanonicalHeadersIntoMemory(e) {
    const t = yr(() => xl(this.allComposersData.allComposers)),
      n = new Map(t.map((o, a) => [o.composerId, a])),
      i = new Map(),
      r = [],
      s = [];
    for (const o of e) {
      const a = n.get(o.composerId);
      if (a === void 0) {
        n.set(o.composerId, t.length + r.length), r.push(o);
        continue;
      }
      const c = t[a];
      if (c && kQd(o, c) && !Wd(c, o) && (i.set(a, o), (o.conversationCheckpointLastUpdatedAt ?? 0) > (c.conversationCheckpointLastUpdatedAt ?? 0))) {
        const l = this.getHandleIfLoaded(o.composerId);
        l && s.push(l.restore().catch(() => {}));
      }
    }
    if (i.size === 0 && r.length === 0) {
      await Promise.allSettled(s);
      return;
    }
    this._suppressHeadersDirty = !0;
    try {
      const o = t.length;
      bh(() => {
        for (const [a, c] of i) this.setAllComposersData("allComposers", a, c);
        r.forEach((a, c) => {
          this.setAllComposersData("allComposers", o + c, a);
        }), this._rebuildPlanReferencesIndexFromHeaders();
      });
    } finally {
      this._suppressHeadersDirty = !1;
    }
    await Promise.allSettled(s);
  }
  async loadMoreArchivedComposers(e) {
    if (this._environmentService.isGlass) return;
    await this.whenInitialComposerDataLoaded();
    const t = performance.now(),
      n = fS(this._workspaceContextService.getWorkspace());
    let i;
    try {
      i = await this._storageService.collectionQuery(eH, {
        where: {
          workspaceId: n.id,
          isArchived: 1
        },
        orderByDesc: "recency",
        limit: e
      });
    } catch (o) {
      this._logService.error("[composer-header-table] archived page read failed", o);
      return;
    }
    const r = () => {
        let o = 0;
        for (const a of i) o += a.length;
        this._clientNumericMetricsService.report("composer.headers.archived_page.rows", i.length), this._clientNumericMetricsService.report("composer.headers.archived_page.bytes", o), this._clientNumericMetricsService.report("composer.headers.archived_page.ms", Math.round(performance.now() - t));
      },
      s = pgo(STe(i), n);
    if (s.length === 0) {
      r();
      return;
    }
    await this._mergeCanonicalHeadersIntoMemory(s), r();
  }
  async loadMoreComposerHeaders(e) {
    if (!this.isGlassHeaderPaginationEnabled()) return !0;
    await this.whenInitialComposerDataLoaded();
    const t = performance.now();
    let n;
    try {
      n = await this._storageService.collectionQuery(eH, {
        orderByDesc: "recency",
        limit: e
      });
    } catch (s) {
      return this._logService.error("[composer-header-table] glass page read failed", s), !1;
    }
    const i = () => {
        let s = 0;
        for (const o of n) s += o.length;
        this._clientNumericMetricsService.report("composer.headers.glass_page.rows", n.length), this._clientNumericMetricsService.report("composer.headers.glass_page.bytes", s), this._clientNumericMetricsService.report("composer.headers.glass_page.ms", Math.round(performance.now() - t));
      },
      r = STe(n);
    return r.length === 0 ? (i(), !1) : (await this._mergeCanonicalHeadersIntoMemory(r), i(), !0);
  }
  async ensureAllComposerHeadersLoaded() {
    return this.isGlassHeaderPaginationEnabled() ? this._ensureAllHeadersPromise ??= (async () => {
      await this.whenInitialComposerDataLoaded();
      try {
        const t = await this._storageService.collectionQuery(eH),
          n = STe(t);
        return n.length === 0 ? (this._ensureAllHeadersPromise = void 0, !1) : (await this._mergeCanonicalHeadersIntoMemory(n), !0);
      } catch (t) {
        return this._ensureAllHeadersPromise = void 0, this._logService.error("[composer-header-table] glass full header load failed", t), !1;
      }
    })() : !0;
  }
  async persistComposerArchivedState(e, t) {
    const n = this.allComposersData.allComposers.find(h => h.composerId === e),
      i = n === void 0 ? void 0 : {
        ...n
      };
    let r = this.getHandleIfLoaded(e);
    i === void 0 && r === void 0 && (r = await this.getComposerHandleById(e));
    const s = i ?? (r === void 0 ? void 0 : xhe(r.data));
    if (s === void 0) return !1;
    const o = {
        ...s
      },
      a = r === void 0 ? void 0 : {
        isArchived: r.data.isArchived,
        lastUpdatedAt: r.data.lastUpdatedAt
      },
      c = Date.now(),
      l = {
        ...s,
        isArchived: t,
        lastUpdatedAt: c,
        workspaceIdentifier: s.workspaceIdentifier ?? fS(this._workspaceContextService.getWorkspace())
      };
    let u = !1;
    try {
      r?.setData({
        isArchived: t,
        lastUpdatedAt: c
      }), i === void 0 ? this.setAllComposersData("allComposers", g => [l, ...g]) : this.setAllComposersData("allComposers", g => g.composerId === e, l), u = !0;
      const h = Jjt(l),
        p = await this._storageService.collectionUpsertIfPreferred(eH, [h]);
      return await this._storageService.flush(), p.applied > 0 && (this._headerTableSnapshot.set(h.pk, h.value), this._bumpHeaderTableSentinel()), !0;
    } catch (h) {
      if (a !== void 0 && r?.setData(a), i === void 0 ? this.setAllComposersData("allComposers", p => p.filter(g => g.composerId !== e)) : this.setAllComposersData("allComposers", p => p.map(g => g.composerId === e ? i : g)), u) try {
        const p = {
            ...o,
            isArchived: o.isArchived === !0,
            lastUpdatedAt: Math.max(Date.now(), c + 1)
          },
          g = Jjt(p);
        (await this._storageService.collectionUpsertIfPreferred(eH, [g])).applied > 0 && (this._headerTableSnapshot.set(g.pk, g.value), this._bumpHeaderTableSentinel()), await this._storageService.flush();
      } catch {}
      throw h;
    }
  }
  async persistComposerWorkspacePlacement(e, t) {
    const n = this.getHandleIfLoaded(e) ?? (await this.getComposerHandleById(e));
    if (n === void 0) throw new Error(`[composer] No composer data to move: ${e}`);
    const i = this.allComposersData.allComposers.find(l => l.composerId === e) ?? xhe(n.data),
      r = await this._readStoredHeader(e),
      s = Math.max(Zjt(i), r ? Zjt(r) : 0) + 1,
      o = r !== void 0 && !yQd(i, r),
      a = {
        ...t,
        lastUpdatedAt: s
      };
    n.setData(a);
    const c = {
      ...(o ? r : i),
      ...a
    };
    if (this._replaceInMemoryHeader(e, c), await this.manuallyPersistComposerOrThrow(e), !(await this._persistCanonicalHeader(c))) throw new Error(`[composer] Stored header is preferred over the moved one: ${e}`);
  }
  async retargetStoredDrafts(e, t) {
    const n = STe(await this._storageService.collectionQuery(eH));
    for (const i of n) {
      const r = i.draftTarget;
      if (!i.isDraft || r?.type !== "existing" || r.environment.id !== e) continue;
      const s = {
          ...r,
          environment: t
        },
        o = this.getHandleIfLoaded(i.composerId) ?? (await this.getComposerHandleById(i.composerId));
      if (o !== void 0 && (this.updateComposerData(o, {
        draftTarget: s
      }), await this.manuallyPersistComposerOrThrow(i.composerId)), this.setAllComposersData("allComposers", a => a.composerId === i.composerId, {
        draftTarget: s
      }), !(await this._persistCanonicalHeader({
        ...i,
        draftTarget: s
      }))) throw new Error(`[composer] Stored header is preferred over the retargeted draft: ${i.composerId}`);
    }
  }
  async _persistCanonicalHeader(e) {
    const t = Jjt(e),
      {
        applied: n
      } = await this._storageService.collectionUpsertIfPreferred(eH, [t]);
    return await this._storageService.flush(), n === 0 ? !1 : (this._headerTableSnapshot.set(t.pk, t.value), this._bumpHeaderTableSentinel(), !0);
  }
  _replaceInMemoryHeader(e, t) {
    this.setAllComposersData("allComposers", n => n.some(i => i.composerId === e) ? n.map(i => i.composerId === e ? t : i) : [t, ...n]);
  }
  async tombstoneDeletedComposers(e) {
    const t = new Set(e),
      n = [],
      i = yr(() => xl(this.allComposersData.allComposers));
    for (const r of i) t.delete(r.composerId) && n.push(r);
    for (const r of t) {
      const s = this.getHandleIfLoaded(r),
        o = s ? this.getComposerData(s) : void 0;
      o && (t.delete(r), n.push(xhe(o)));
    }
    if (t.size > 0) {
      const r = STe(await this._storageService.collectionQuery(eH));
      for (const s of r) t.delete(s.composerId) && n.push(s);
    }
    await this._writeDeletedComposerTombstones(n);
  }
  async _writeDeletedComposerTombstones(e) {
    const t = Date.now(),
      n = e.map(s => Jjt({
        ...s,
        name: void 0,
        subtitle: void 0,
        isArchived: !0,
        isDraft: !1,
        draftTarget: void 0,
        lastUpdatedAt: t,
        workspaceIdentifier: s.workspaceIdentifier ?? fS(this._workspaceContextService.getWorkspace())
      }));
    if (n.length === 0) return;
    const i = await this._storageService.collectionUpsertIfPreferred(eH, n),
      r = new Set(i.rejected);
    for (const s of n) r.has(s.pk) || this._headerTableSnapshot.set(s.pk, s.value);
    i.applied > 0 && this._bumpHeaderTableSentinel();
  }
  updateComposerDataSetStore(e, t, n) {
    let i;
    try {
      i = e.data.conversationState;
    } catch {
      i = void 0;
    }
    bh(() => t(e.setData));
    let r;
    try {
      r = e.data.conversationState;
    } catch {
      return;
    }
    if (i && i !== r) try {
      const s = n ?? {
          reason: "other",
          hostOwned: "unknown"
        },
        o = Ouh({
          sessionId: e.composerId,
          before: i,
          after: r,
          provenance: s,
          metricsService: this._metricsService,
          logService: this._logService
        });
      o !== void 0 && Snt.record(e.composerId, s, o);
    } catch {}
  }
  cleanupStaleActiveCanvasForComposer(e) {
    const t = this.getComposerData(e),
      n = jue(t?.activeCanvas);
    if (!t || !n) return;
    const i = n.path;
    Bul({
      activeCanvas: n,
      fileExists: r => this._composerFileService.exists({
        uri: LEi(r),
        composerData: t
      }),
      clearActiveCanvas: () => {
        this.clearActiveCanvasIfCurrent(e, i);
      }
    }).catch(r => {
      Jm(r, {
        tags: {
          client_error_type: "composer_active_canvas_cleanup_failure"
        }
      });
    });
  }
  clearActiveCanvasIfCurrent(e, t) {
    const n = jue(e.data.activeCanvas);
    return !n || !Rvt(n.path, t) ? !1 : (this.updateComposerDataSetStore(e, i => i("activeCanvas", void 0)), !0);
  }
  clearActiveCanvasAfterDelete(e, t) {
    return EJg({
      activeCanvas: jue(e.data.activeCanvas),
      deletedResource: t,
      clearActiveCanvas: n => this.clearActiveCanvasIfCurrent(e, n)
    }).cleared;
  }
  clearLoadedActiveCanvasesAfterDelete(e) {
    let t = 0;
    for (const n of this.getLoadedComposers()) {
      const i = this.getHandleIfLoaded(n);
      i && this.clearActiveCanvasAfterDelete(i, e) && t++;
    }
    return t;
  }
  updateComposerData(e, t, n, i) {
    var r = [];
    try {
      const a = kj(r, Zz(n, "ComposerDataService.updateComposerData"));
      let c;
      if (t.conversationState !== void 0) try {
        c = e.data.conversationState;
      } catch {
        c = void 0;
      }
      e.setData(t);
      let l;
      if (c !== void 0) try {
        l = e.data.conversationState;
      } catch {
        l = void 0;
      }
      if (c !== void 0 && l !== void 0 && c !== l) try {
        const u = i ?? {
            reason: "other",
            hostOwned: "unknown"
          },
          h = Ouh({
            sessionId: e.composerId,
            before: c,
            after: l,
            provenance: u,
            metricsService: this._metricsService,
            logService: this._logService
          });
        h !== void 0 && Snt.record(e.composerId, u, h);
      } catch {}
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      wj(r, s, o);
    }
  }
  async saveComposers(e) {
    var t = [];
    try {
      const r = kj(t, Zz(e, "ComposerDataService.saveComposers"));
      if (!this._headersDirty) return;
      if (this._saveInFlight) return await this._saveInFlight, this._headersDirty ? this.saveComposers(e) : void 0;
      this._saveInFlight = (async () => {
        this._headersDirty = !1;
        try {
          const s = (() => {
              var v = [];
              try {
                const w = kj(v, r.startSpan("ComposerDataService.getOrderedSelectedComposerIds"));
                return this._instantiationService.invokeFunction(E => E.get(v_).getOrderedSelectedComposerIds());
              } catch (w) {
                var b = w,
                  y = !0;
              } finally {
                wj(v, b, y);
              }
            })(),
            o = v => {
              const b = this.getComposerDataIfLoaded(v) ?? this.allComposersData.allComposers.find(y => y.composerId === v);
              return !b || b.isBestOfNSubcomposer ? !1 : !!(b.composerId.startsWith("task-") || b.subagentInfo?.parentComposerId);
            },
            a = s.filter(v => !o(v));
          let c = this.allComposersData.lastFocusedComposerIds.filter(v => !o(v));
          c.length === 0 && a.length > 0 && (c = [a[0]]);
          const l = fS(this._workspaceContextService.getWorkspace()),
            u = this._environmentService.isGlass === !0,
            h = yr(() => xl(this.allComposersData.allComposers)),
            p = u ? wQd(h, l, () => !1) : this._stampEditorWindowHeaders(h, l),
            g = {
              selectedComposerIds: a,
              lastFocusedComposerIds: c,
              hasMigratedComposerData: this.allComposersData.hasMigratedComposerData,
              hasMigratedMultipleComposers: this.allComposersData.hasMigratedMultipleComposers
            },
            f = JSON.stringify(g);
          u || this._storageService.store(this.composerDataStorageID, f, 1, 1), await this._writeHeaderTableDelta(p);
        } catch (s) {
          throw this._headersDirty = !0, s;
        }
      })();
      try {
        await this._saveInFlight;
      } finally {
        this._saveInFlight = void 0;
      }
    } catch (r) {
      var n = r,
        i = !0;
    } finally {
      wj(t, n, i);
    }
  }
  _stampEditorWindowHeaders(e, t) {
    const n = wQd(e, t, i => this._isUntitledWorkspaceHome(i));
    this._suppressHeadersDirty = !0;
    try {
      bh(() => {
        n.forEach((i, r) => {
          e[r].workspaceIdentifier?.id !== i.workspaceIdentifier?.id && this.setAllComposersData("allComposers", r, "workspaceIdentifier", i.workspaceIdentifier);
        });
      });
    } finally {
      this._suppressHeadersDirty = !1;
    }
    return n;
  }
  _isUntitledWorkspaceHome(e) {
    const t = GCe(e);
    return mk(t) && VCe(t.configPath, this._environmentService);
  }
  async appendComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(e, t) {
    var n = [];
    try {
      const s = kj(n, Zz(t, "ComposerDataService.appendComposer"));
      if (this.allComposersData.allComposers.find(u => u.composerId === e.composerId)) {
        this._composerLogService.error(`[composer] appendComposer called with existing composerId ${e.composerId}`), Jm(new Error("appendComposer called with existing composerId"), {
          tags: {
            client_error_type: "appendComposer_duplicate"
          },
          extra: {
            composerId: e.composerId
          }
        });
        return;
      }
      const a = xhe(e);
      return this.setAllComposersData("allComposers", u => [a, ...u]), this.allComposersData.selectedComposerIds.length === 0 && this.setAllComposersData("selectedComposerIds", [e.composerId]), await this.composerDataHandleManager.persistLoadedComposer(e, void 0, void 0, {
        trigger: "composer_create"
      }), await this.saveComposers(), this.composerDataHandleManager.pushComposer(e) ?? (await this.composerDataHandleManager.getHandle(e.composerId));
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      wj(n, i, r);
    }
  }
  async appendSubComposer(e, t) {
    var n = [];
    try {
      const s = kj(n, Zz(t, "ComposerDataService.appendSubComposer"));
      if (this.allComposersData.allComposers.find(l => l.composerId === e.composerId)) {
        this._composerLogService.error(`[composer] appendSubComposer called with existing composerId ${e.composerId}`), Jm(new Error("appendSubComposer called with existing composerId"), {
          tags: {
            client_error_type: "appendSubComposer_duplicate"
          },
          extra: {
            composerId: e.composerId
          }
        });
        return;
      }
      const a = xhe(e);
      return await this.composerDataHandleManager.persistLoadedComposer(e, void 0, void 0, {
        trigger: "composer_create"
      }), await this.saveComposers(), this.setAllComposersData("allComposers", l => [a, ...l]), this.composerDataHandleManager.pushComposer(e) ?? (await this.composerDataHandleManager.getHandle(e.composerId));
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      wj(n, i, r);
    }
  }
  async ensureSubagentPersistedForStandaloneOpen(e) {
    const t = e.composerId,
      n = await this.peekComposerModelConfig(t),
      i = ty_(e.modelConfig, n);
    i !== e.modelConfig && (e = {
      ...e,
      modelConfig: i
    });
    const r = this.allComposersData.allComposers.find(s => s.composerId === t);
    if (r) !r.name && e.name && this.setAllComposersData("allComposers", s => s.composerId === t, {
      name: e.name
    });else {
      const s = xhe(e);
      this.setAllComposersData("allComposers", o => [s, ...o]);
    }
    this.composerDataHandleManager.pushComposer(e), await this.composerDataHandleManager.persistLoadedComposer(e, void 0, void 0, {
      trigger: "subagent_open"
    });
  }
  _isUnmigratedLegacyTaskV2Message(e) {
    const t = "toolFormerData" in e ? e.toolFormerData : void 0;
    return t?.tool === ct.TASK_V2 && t.additionalData?.composerData !== void 0 && !t.additionalData.subagentComposerId;
  }
  async migrateLegacyInlineTaskV2Subagents(e, t) {
    for (const n of t) {
      const i = `${e.composerId}:${n}`;
      if (!this._legacyTaskV2MigrationsInFlight.has(i)) {
        this._legacyTaskV2MigrationsInFlight.add(i);
        try {
          await this._migrateLegacyInlineTaskV2Message(e, n);
        } catch (r) {
          this._logService.error("[composer] legacy TASK_V2 subagent migration failed", r);
        } finally {
          this._legacyTaskV2MigrationsInFlight.delete(i);
        }
      }
    }
  }
  async _migrateLegacyInlineTaskV2Message(e, t) {
    const n = this.getComposerBubble(e, t),
      i = n && "toolFormerData" in n ? n.toolFormerData : void 0;
    if (i?.tool !== ct.TASK_V2) return;
    const r = i.additionalData;
    if (!r || !r.composerData || r.subagentComposerId) return;
    const s = r.composerData,
      o = s.composerId;
    if (!o) return;
    this.allComposersData.allComposers.find(u => u.composerId === o) ? (await this.composerDataHandleManager.getHandle(o)) || (await this.composerDataHandleManager.persistLoadedComposer(s, void 0, void 0, {
      trigger: "subagent_open"
    }), this.composerDataHandleManager.pushComposer(s)) : await this.appendSubComposer(s), await this.composerDataHandleManager.getHandle(o), this.updateComposerBubbleSetStore(e, t, u => {
      u("toolFormerData", "additionalData", h => ({
        ...(h ?? {}),
        subagentComposerId: o
      }));
    });
    const c = this.getComposerBubble(e, t);
    c && (await this._composerMessageStorageService.storeMessage(e.composerId, c, void 0, {
      suppressPersistEvent: !0
    }));
    const l = this.getComposerData(e);
    l && !(l.subagentComposerIds ?? []).includes(o) && this.updateComposerDataSetStore(e, u => u("subagentComposerIds", [...(l.subagentComposerIds ?? []), o]));
  }
  unlistComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(e) {
    this._bubbleIndexCacheByComposerId.delete(e), this._loadedConversationCacheByComposerId.delete(e), this.allComposersData.allComposers.some(t => t.composerId === e) && this.setAllComposersData("allComposers", t => t.filter(n => n.composerId !== e)), this.allComposersData.selectedComposerIds.includes(e) && this.setAllComposersData("selectedComposerIds", t => t.filter(n => n !== e));
  }
  async deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(e, t, n) {
    var i = [];
    try {
      const o = kj(i, Zz(n, "ComposerDataService.deleteComposer"));
      this._bubbleIndexCacheByComposerId.delete(e), this._loadedConversationCacheByComposerId.delete(e);
      const a = this.getHandleIfLoaded(e),
        c = a ? this.getComposerData(a) : void 0,
        l = c?.subComposerIds || [];
      if (a && c?.isBestOfNSubcomposer) {
        const p = this.getRootHandle(a);
        if (p && p !== a) {
          const g = p.composerId,
            f = this.getComposerData(p),
            v = (f?.subComposerIds || []).filter(b => b !== e);
          if (this.updateComposerDataSetStore(p, b => b("subComposerIds", v)), f?.selectedSubComposerId === e) {
            const b = v.length > 0 ? v[0] : g;
            this.updateComposerDataSetStore(p, y => y("selectedSubComposerId", b));
          }
        }
      }
      const u = this.instantiationService.invokeFunction(p => p.get(Hh));
      try {
        c?.status === "generating" && (this._composerLogService.info(`[composer] Stopping composer ${e} before deletion`), u.cancelChat(e));
      } catch (p) {
        this._composerLogService.info("[composer] Error stopping composer before deletion (continuing):", p);
      }
      for (const p of l) try {
        const g = this.getHandleIfLoaded(p);
        (g ? this.getComposerData(g) : void 0)?.status === "generating" && (this._composerLogService.info(`[composer] Stopping subcomposer ${p} before deletion`), u.cancelChat(p));
      } catch (g) {
        this._composerLogService.info(`[composer] Error stopping subcomposer ${p} before deletion (continuing):`, g);
      }
      try {
        const p = c?.createdFromBackgroundAgent?.bcId;
        p && c?.createdFromBackgroundAgent?.shouldStreamMessages && this.instantiationService.invokeFunction(f => f.get(vT)).archiveBackgroundComposer(p);
      } catch (p) {
        this._composerLogService.info("[composer] Error archiving linked background composer (continuing):", p);
      }
      try {
        const p = c?.gitWorktree?.worktreePath;
        if (p) {
          const g = this.getHandleIfLoaded(e);
          g && this.updateComposerDataSetStore(g, f => f("gitWorktree", void 0)), (async () => {
            try {
              await this._worktreeManagerService.removeWorktree(p);
            } catch (f) {
              this._composerLogService.info("[composer] Async worktree cleanup failed (continuing):", f);
            }
          })();
        }
      } catch (p) {
        this._composerLogService.info("[composer] Error scheduling worktree cleanup (continuing with delete):", p);
      }
      const h = this.allComposersData.allComposers.find(p => p.composerId === e) ?? (c ? xhe(c) : void 0);
      !t && h && a7S(h) && this._writeDeletedComposerTombstones([h]), this.unlistComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(e), await Promise.all([this._composerCheckpointStorageService.clearComposerCheckpoints(e), this._composerCodeBlockDiffStorageService.clearComposerDiffs(e), this._composerMessageStorageService.clearComposerMessages(e), this._composerCodeBlockPartialInlineDiffFatesStorageService.clearComposerPartialInlineDiffFates(e), this.composerDataHandleManager.deleteComposer(e), this._storageService.cursorDiskKVDelete(J8S(e)).catch(p => this._logService.info("[composer] Error deleting mailbox cursor row (continuing):", p))]);
      for (const p of l) await this.deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(p, !0);
      t || (await this.saveComposers(), await this._storageService.flush()), this._composerEventService.fireDidDeleteComposer({
        composerId: e
      });
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      wj(i, r, s);
    }
  }
  getComposerData(e) {
    try {
      return e.data;
    } catch {
      return;
    }
  }
  getComposerDataIfLoaded(e) {
    const t = this.getHandleIfLoaded(e);
    if (t) return t.data;
  }
  getComposerDataIfLoadedReactive(e) {
    return this.loadedComposers.getById(e);
  }
  getContextWindowStatus(e) {
    try {
      const t = this.getComposerDataIfLoaded(e),
        n = t?.contextUsagePercent,
        i = t?.contextTokensUsed,
        r = t?.contextTokenLimit;
      return n !== void 0 ? {
        percentageRemaining: 100 - n,
        tokensUsed: i,
        tokenLimit: r
      } : void 0;
    } catch {
      return;
    }
  }
  getAllCachedCodeBlocks(e) {
    const t = this.getComposerData(e);
    if (!t) throw Error("[composer] composer doesn't exist");
    const {
        codeBlockData: n
      } = t,
      i = [];
    for (const r of Object.keys(n)) {
      const s = n[r];
      for (const o of Object.keys(s)) i.push(s[o]);
    }
    return i.filter(({
      isCached: r
    }) => r === !0);
  }
  isRunningCapabilities(e) {
    const t = this.getComposerData(e);
    if (!t) return !1;
    for (const n of t.capabilities) if (n.isRunning()) return !0;
    return !1;
  }
  isComposerRunning(e) {
    const t = this.getComposerData(e);
    return t ? t.status === "generating" ? !0 : Object.values(t.codeBlockData ?? {}).some(i => Object.values(i).some(r => r.status === "applying" && !r.isNotApplied)) : !1;
  }
  getToolFormer(e) {
    return this.getComposerCapability(e, fs.TOOL_FORMER);
  }
  rejectAllPendingUserDecisions(e) {
    this.getToolFormer(e)?.rejectAllPendingUserDecisions();
  }
  getPendingUserDecisionGroup(e) {
    const t = this.getToolFormer(e);
    return t ? t.getPendingUserDecisionGroup()() : [];
  }
  getIsBlockingUserDecision(e) {
    const t = this.getToolFormer(e);
    return t ? t.getIsBlockingUserDecision()() : !1;
  }
  getBlockingUserDecisionToolType(e) {
    const t = this.getToolFormer(e);
    if (!t) return;
    const n = t.getPendingUserDecisionGroup()();
    if (n.length !== 0) return n[0].clientSideTool;
  }
  setLoadingToolFormerToolsToCancelled(e) {
    const t = this.getToolFormer(e);
    t && t.setLoadingToolsToCancelled();
  }
  setPendingToolFormerToolsToCancelled(e) {
    const t = this.getToolFormer(e);
    t && t.setPendingToolsToCancelled();
  }
  getComposerCapability(e, t) {
    const n = this.getComposerData(e);
    if (n) return yr(() => {
      let i = n.capabilities.find(r => r.type === t);
      if (!((!i || !(i instanceof Gq)) && (this.loadComposerCapabilities(e), i = n.capabilities.find(r => r.type === t), !i || !(i instanceof Gq)))) return i;
    });
  }
  getLoadedConversation(e) {
    const t = this.getComposerData(e);
    return t ? yr(() => {
      const n = e.composerId,
        i = this.loadedComposers.getDataVersion(n);
      if (i !== void 0) {
        const r = this._loadedConversationCacheByComposerId.get(n);
        if (r !== void 0 && r.version === i) return r.value;
        const s = this._buildLoadedConversationTail(t);
        return this._loadedConversationCacheByComposerId.set(n, {
          version: i,
          value: s
        }), s;
      }
      return this._buildLoadedConversationTail(t);
    }) : [];
  }
  getComposerDataVersion(e) {
    return this.loadedComposers.getDataVersion(e.composerId);
  }
  getDisplayConversationHeaders(e) {
    const t = this.getComposerData(e);
    return t ? Y1t(t) : [];
  }
  getDisplayGeneratingBubbleIds(e) {
    const t = this.getComposerData(e);
    return t ? z2h(t) : [];
  }
  isComposerGeneratingForDisplay(e, t) {
    const n = this.getComposerData(e);
    return n ? _A_(n, t) : !1;
  }
  _buildLoadedConversationTail(e) {
    const t = e.conversationMap,
      n = xl(t),
      i = xl(e.fullConversationHeadersOnly),
      r = [];
    for (let s = i.length - 1; s >= 0; s--) {
      const o = i[s];
      if (n[o.bubbleId]) r.push(t[o.bubbleId]);else break;
    }
    return r.reverse();
  }
  getLoadedConversationById(e) {
    const t = yr(() => this.loadedComposers.byId[e]);
    if (!t) return [];
    const n = t.conversationMap,
      i = t.fullConversationHeadersOnly,
      r = i.length;
    return yr(() => {
      const s = [];
      for (let o = i.length - 1; o >= 0; o--) {
        const a = i[o],
          c = n[a.bubbleId];
        if (c) s.push(c);else break;
      }
      return s.reverse();
    });
  }
  unloadBubblesByIds(e, t, n) {
    var i = [];
    try {
      const o = kj(i, Zz(n, "ComposerDataService.unloadBubblesByIds")),
        a = this.getComposerData(e);
      if (!a) return;
      const c = new Set(a.generatingBubbleIds ?? []),
        l = t.filter(p => !c.has(p) && a.conversationMap[p] != null && !this.composerDataHandleManager.isMessageDirty(e.composerId, p));
      if (l.length === 0) return;
      const u = new Set(l),
        h = new Map();
      for (let p = a.fullConversationHeadersOnly.length - 1; p >= 0 && h.size < u.size; p--) {
        const g = a.fullConversationHeadersOnly[p].bubbleId;
        u.has(g) && !h.has(g) && h.set(g, p);
      }
      bh(() => {
        for (const p of l) {
          const g = h.get(p);
          g !== void 0 && this._refreshHeaderGroupingForBubble(e, p, (f, v) => {
            if (v.kind === "replace-header") {
              this.composerDataHandleManager.updateWithoutMarkingDirty(e.composerId, "fullConversationHeadersOnly", OG(f, v.header));
              return;
            }
            this.composerDataHandleManager.updateWithoutMarkingDirty(e.composerId, "fullConversationHeadersOnly", f, "contentHeightHint", v.value);
          }, g);
        }
      }), this.composerDataHandleManager.updateWithoutMarkingDirty(e.composerId, "conversationMap", VBt(p => {
        for (const g of l) delete p[g];
      }));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      wj(i, r, s);
    }
  }
  async deleteComposerBubbles(e, t, n) {
    var i = [];
    try {
      const o = kj(i, Zz(n, "ComposerDataService.deleteComposerBubbles"));
      this.updateComposerDataSetStore(e, a => a("fullConversationHeadersOnly", c => c.filter(l => !t.includes(l.bubbleId))));
      for (const a of t) this.updateComposerDataSetStore(e, c => c("conversationMap", a, void 0));
      await Promise.all(t.map(a => this._composerMessageStorageService.deleteMessage(e.composerId, a, {
        suppressPersistEvent: !0
      }))), t.length > 0 && (await this.composerDataHandleManager.persistLoadedComposer(e.data, new Set(), void 0, {
        trigger: "bubble_commit"
      }));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      wj(i, r, s);
    }
  }