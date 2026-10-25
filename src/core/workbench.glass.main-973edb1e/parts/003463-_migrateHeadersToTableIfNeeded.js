async _migrateHeadersToTableIfNeeded() {
    try {
      const t = await this._storageService.cursorDiskKVGet(Z9t),
        e = this._storageService.get(Lni, -1);
      if (t === "1") {
        if (e === void 0) return !0;
        try {
          const a = yZa(e);
          if (a === null) return this._logService.error("[composer-header-table] leftover header blob is unparseable; keeping it"), !0;
          const l = await this._importParsedHeaderBlob(a);
          if (a.allComposers.length > 0 && l === 0) return this._logService.error("[composer-header-table] leftover header blob rows all failed validation; keeping it"), !0;
          this._storageService.remove(Lni, -1);
        } catch (a) {
          this._logService.error("[composer-header-table] leftover header blob import failed", a);
        }
        return !0;
      }
      if (e === void 0) return t === void 0 ? await this._storageService.cursorDiskKVSetIfAbsent(Z9t, "1") : await this._storageService.cursorDiskKVReplaceIfEquals(Z9t, t, "1"), !0;
      const n = `backfilling:${xi()}`;
      let i;
      if (t === void 0 ? i = await this._storageService.cursorDiskKVSetIfAbsent(Z9t, n) : i = await this._storageService.cursorDiskKVReplaceIfEquals(Z9t, t, n), !i) return !1;
      const r = yZa(e);
      if (r === null) return this._logService.error("[composer-header-table] header blob is unparseable; keeping it"), !0;
      const s = await this._importParsedHeaderBlob(r);
      return r.allComposers.length > 0 && s === 0 ? (this._logService.error("[composer-header-table] header blob rows all failed validation; keeping it"), !0) : (await this._storageService.cursorDiskKVReplaceIfEquals(Z9t, n, "1")) ? (this._storageService.remove(Lni, -1), !0) : !1;
    } catch (t) {
      return this._logService.error("[composer-header-table] migration failed", t), !1;
    }
  }
  async _importParsedHeaderBlob(t) {
    const e = exn(ZTk(t));
    return e.length === 0 ? 0 : (await this._storageService.collectionUpsertIfPreferred(m$, e.map(txn)), this._bumpHeaderTableSentinel(), e.length);
  }
  _bumpHeaderTableSentinel() {
    this._storageService.store(sns, `${Date.now()}-${++this._headerTableSentinelCounter}`, -1, 1);
  }
  async _writeHeaderTableDelta(t) {
    try {
      const e = t.map(txn),
        n = e.filter(s => this._headerTableSnapshot.get(s.pk) !== s.value);
      let i = 0,
        r = new Set();
      if (n.length > 0) {
        const s = await this._storageService.collectionUpsertIfPreferred(m$, n);
        i = s.applied, r = new Set(s.rejected);
      }
      this._headerTableSnapshot.clear();
      for (const s of e) r.has(s.pk) || this._headerTableSnapshot.set(s.pk, s.value);
      i > 0 && this._bumpHeaderTableSentinel();
    } catch (e) {
      this._logService.error("[composer-header-table] delta write failed", e);
    }
  }
  async _adoptStoredHeader(t, e) {
    try {
      const n = await this._readStoredHeader(t);
      return n === void 0 || e.isDisposed ? !1 : (await this._mergeCanonicalHeadersIntoMemory([n]), !0);
    } catch (n) {
      return this._logService.error("[composer-header-table] stored header adoption failed", n), !1;
    }
  }
  async _readStoredHeader(t) {
    const [e] = pbe(await this._storageService.collectionQuery(m$, {
      where: {
        composerId: t
      }
    }));
    return e;
  }
  async syncComposerHeadersFromCanonicalStorage() {
    if (this._environmentService.isGlass) return;
    await this.whenInitialComposerDataLoaded();
    const t = _w(this._workspaceContextService.getWorkspace()),
      e = pbe(await this._storageService.collectionQuery(m$, {
        where: {
          workspaceId: t.id
        }
      })),
      n = SZa(e, t);
    n.length !== 0 && (await this._mergeCanonicalHeadersIntoMemory(n));
  }
  async _mergeCanonicalHeadersIntoMemory(t) {
    const e = ws(() => Jc(this.allComposersData.allComposers)),
      n = new Map(e.map((o, a) => [o.composerId, a])),
      i = new Map(),
      r = [],
      s = [];
    for (const o of t) {
      const a = n.get(o.composerId);
      if (a === void 0) {
        n.set(o.composerId, e.length + r.length), r.push(o);
        continue;
      }
      const l = e[a];
      if (l && JKm(o, l) && !Jh(l, o) && (i.set(a, o), (o.conversationCheckpointLastUpdatedAt ?? 0) > (l.conversationCheckpointLastUpdatedAt ?? 0))) {
        const c = this.getHandleIfLoaded(o.composerId);
        c && s.push(c.restore().catch(() => {}));
      }
    }
    if (i.size === 0 && r.length === 0) {
      await Promise.allSettled(s);
      return;
    }
    this._suppressHeadersDirty = !0;
    try {
      const o = e.length;
      Am(() => {
        for (const [a, l] of i) this.setAllComposersData("allComposers", a, l);
        r.forEach((a, l) => {
          this.setAllComposersData("allComposers", o + l, a);
        }), this._rebuildPlanReferencesIndexFromHeaders();
      });
    } finally {
      this._suppressHeadersDirty = !1;
    }
    await Promise.allSettled(s);
  }
  async loadMoreArchivedComposers(t) {
    if (this._environmentService.isGlass) return;
    await this.whenInitialComposerDataLoaded();
    const e = performance.now(),
      n = _w(this._workspaceContextService.getWorkspace());
    let i;
    try {
      i = await this._storageService.collectionQuery(m$, {
        where: {
          workspaceId: n.id,
          isArchived: 1
        },
        orderByDesc: "recency",
        limit: t
      });
    } catch (o) {
      this._logService.error("[composer-header-table] archived page read failed", o);
      return;
    }
    const r = () => {
        let o = 0;
        for (const a of i) o += a.length;
        this._clientNumericMetricsService.report("composer.headers.archived_page.rows", i.length), this._clientNumericMetricsService.report("composer.headers.archived_page.bytes", o), this._clientNumericMetricsService.report("composer.headers.archived_page.ms", Math.round(performance.now() - e));
      },
      s = SZa(pbe(i), n);
    if (s.length === 0) {
      r();
      return;
    }
    await this._mergeCanonicalHeadersIntoMemory(s), r();
  }
  async loadMoreComposerHeaders(t) {
    if (!this.isGlassHeaderPaginationEnabled()) return !0;
    await this.whenInitialComposerDataLoaded();
    const e = performance.now();
    let n;
    try {
      n = await this._storageService.collectionQuery(m$, {
        orderByDesc: "recency",
        limit: t
      });
    } catch (s) {
      return this._logService.error("[composer-header-table] glass page read failed", s), !1;
    }
    const i = () => {
        let s = 0;
        for (const o of n) s += o.length;
        this._clientNumericMetricsService.report("composer.headers.glass_page.rows", n.length), this._clientNumericMetricsService.report("composer.headers.glass_page.bytes", s), this._clientNumericMetricsService.report("composer.headers.glass_page.ms", Math.round(performance.now() - e));
      },
      r = pbe(n);
    return r.length === 0 ? (i(), !1) : (await this._mergeCanonicalHeadersIntoMemory(r), i(), !0);
  }
  async ensureAllComposerHeadersLoaded() {
    return this.isGlassHeaderPaginationEnabled() ? this._ensureAllHeadersPromise ??= (async () => {
      await this.whenInitialComposerDataLoaded();
      try {
        const e = await this._storageService.collectionQuery(m$),
          n = pbe(e);
        return n.length === 0 ? (this._ensureAllHeadersPromise = void 0, !1) : (await this._mergeCanonicalHeadersIntoMemory(n), !0);
      } catch (e) {
        return this._ensureAllHeadersPromise = void 0, this._logService.error("[composer-header-table] glass full header load failed", e), !1;
      }
    })() : !0;
  }
  async persistComposerArchivedState(t, e) {
    const n = this.allComposersData.allComposers.find(d => d.composerId === t),
      i = n === void 0 ? void 0 : {
        ...n
      };
    let r = this.getHandleIfLoaded(t);
    i === void 0 && r === void 0 && (r = await this.getComposerHandleById(t));
    const s = i ?? (r === void 0 ? void 0 : _Ce(r.data));
    if (s === void 0) return !1;
    const o = {
        ...s
      },
      a = r === void 0 ? void 0 : {
        isArchived: r.data.isArchived,
        lastUpdatedAt: r.data.lastUpdatedAt
      },
      l = Date.now(),
      c = {
        ...s,
        isArchived: e,
        lastUpdatedAt: l,
        workspaceIdentifier: s.workspaceIdentifier ?? _w(this._workspaceContextService.getWorkspace())
      };
    let u = !1;
    try {
      r?.setData({
        isArchived: e,
        lastUpdatedAt: l
      }), i === void 0 ? this.setAllComposersData("allComposers", p => [c, ...p]) : this.setAllComposersData("allComposers", p => p.composerId === t, c), u = !0;
      const d = txn(c),
        h = await this._storageService.collectionUpsertIfPreferred(m$, [d]);
      return await this._storageService.flush(), h.applied > 0 && (this._headerTableSnapshot.set(d.pk, d.value), this._bumpHeaderTableSentinel()), !0;
    } catch (d) {
      if (a !== void 0 && r?.setData(a), i === void 0 ? this.setAllComposersData("allComposers", h => h.filter(p => p.composerId !== t)) : this.setAllComposersData("allComposers", h => h.map(p => p.composerId === t ? i : p)), u) try {
        const h = {
            ...o,
            isArchived: o.isArchived === !0,
            lastUpdatedAt: Math.max(Date.now(), l + 1)
          },
          p = txn(h);
        (await this._storageService.collectionUpsertIfPreferred(m$, [p])).applied > 0 && (this._headerTableSnapshot.set(p.pk, p.value), this._bumpHeaderTableSentinel()), await this._storageService.flush();
      } catch {}
      throw d;
    }
  }
  async persistComposerWorkspacePlacement(t, e) {
    const n = this.getHandleIfLoaded(t) ?? (await this.getComposerHandleById(t));
    if (n === void 0) throw new Error(`[composer] No composer data to move: ${t}`);
    const i = this.allComposersData.allComposers.find(c => c.composerId === t) ?? _Ce(n.data),
      r = await this._readStoredHeader(t),
      s = Math.max(JIn(i), r ? JIn(r) : 0) + 1,
      o = r !== void 0 && !QKm(i, r),
      a = {
        ...e,
        lastUpdatedAt: s
      };
    n.setData(a);
    const l = {
      ...(o ? r : i),
      ...a
    };
    if (this._replaceInMemoryHeader(t, l), await this.manuallyPersistComposerOrThrow(t), !(await this._persistCanonicalHeader(l))) throw new Error(`[composer] Stored header is preferred over the moved one: ${t}`);
  }
  async retargetStoredDrafts(t, e) {
    const n = pbe(await this._storageService.collectionQuery(m$));
    for (const i of n) {
      const r = i.draftTarget;
      if (!i.isDraft || r?.type !== "existing" || r.environment.id !== t) continue;
      const s = {
          ...r,
          environment: e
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
  async _persistCanonicalHeader(t) {
    const e = txn(t),
      {
        applied: n
      } = await this._storageService.collectionUpsertIfPreferred(m$, [e]);
    return await this._storageService.flush(), n === 0 ? !1 : (this._headerTableSnapshot.set(e.pk, e.value), this._bumpHeaderTableSentinel(), !0);
  }
  _replaceInMemoryHeader(t, e) {
    this.setAllComposersData("allComposers", n => n.some(i => i.composerId === t) ? n.map(i => i.composerId === t ? e : i) : [e, ...n]);
  }
  async tombstoneDeletedComposers(t) {
    const e = new Set(t),
      n = [],
      i = ws(() => Jc(this.allComposersData.allComposers));
    for (const r of i) e.delete(r.composerId) && n.push(r);
    for (const r of e) {
      const s = this.getHandleIfLoaded(r),
        o = s ? this.getComposerData(s) : void 0;
      o && (e.delete(r), n.push(_Ce(o)));
    }
    if (e.size > 0) {
      const r = pbe(await this._storageService.collectionQuery(m$));
      for (const s of r) e.delete(s.composerId) && n.push(s);
    }
    await this._writeDeletedComposerTombstones(n);
  }
  async _writeDeletedComposerTombstones(t) {
    const e = Date.now(),
      n = t.map(s => txn({
        ...s,
        name: void 0,
        subtitle: void 0,
        isArchived: !0,
        isDraft: !1,
        draftTarget: void 0,
        lastUpdatedAt: e,
        workspaceIdentifier: s.workspaceIdentifier ?? _w(this._workspaceContextService.getWorkspace())
      }));
    if (n.length === 0) return;
    const i = await this._storageService.collectionUpsertIfPreferred(m$, n),
      r = new Set(i.rejected);
    for (const s of n) r.has(s.pk) || this._headerTableSnapshot.set(s.pk, s.value);
    i.applied > 0 && this._bumpHeaderTableSentinel();
  }
  updateComposerDataSetStore(t, e, n) {
    let i;
    try {
      i = t.data.conversationState;
    } catch {
      i = void 0;
    }
    Am(() => e(t.setData));
    let r;
    try {
      r = t.data.conversationState;
    } catch {
      return;
    }
    if (i && i !== r) try {
      const s = n ?? {
          reason: "other",
          hostOwned: "unknown"
        },
        o = Aif({
          sessionId: t.composerId,
          before: i,
          after: r,
          provenance: s,
          metricsService: this._metricsService,
          logService: this._logService
        });
      o !== void 0 && xTt.record(t.composerId, s, o);
    } catch {}
  }
  cleanupStaleActiveCanvasForComposer(t) {
    const e = this.getComposerData(t),
      n = vhe(e?.activeCanvas);
    if (!e || !n) return;
    const i = n.path;
    tfh({
      activeCanvas: n,
      fileExists: r => this._composerFileService.exists({
        uri: xui(r),
        composerData: e
      }),
      clearActiveCanvas: () => {
        this.clearActiveCanvasIfCurrent(t, i);
      }
    }).catch(r => {
      mv(r, {
        tags: {
          client_error_type: "composer_active_canvas_cleanup_failure"
        }
      });
    });
  }
  clearActiveCanvasIfCurrent(t, e) {
    const n = vhe(t.data.activeCanvas);
    return !n || !xRe(n.path, e) ? !1 : (this.updateComposerDataSetStore(t, i => i("activeCanvas", void 0)), !0);
  }
  clearActiveCanvasAfterDelete(t, e) {
    return xb1({
      activeCanvas: vhe(t.data.activeCanvas),
      deletedResource: e,
      clearActiveCanvas: n => this.clearActiveCanvasIfCurrent(t, n)
    }).cleared;
  }
  clearLoadedActiveCanvasesAfterDelete(t) {
    let e = 0;
    for (const n of this.getLoadedComposers()) {
      const i = this.getHandleIfLoaded(n);
      i && this.clearActiveCanvasAfterDelete(i, t) && e++;
    }
    return e;
  }
  updateComposerData(t, e, n, i) {
    var r = [];
    try {
      const a = $ee(r, Rre(n, "ComposerDataService.updateComposerData"));
      let l;
      if (e.conversationState !== void 0) try {
        l = t.data.conversationState;
      } catch {
        l = void 0;
      }
      t.setData(e);
      let c;
      if (l !== void 0) try {
        c = t.data.conversationState;
      } catch {
        c = void 0;
      }
      if (l !== void 0 && c !== void 0 && l !== c) try {
        const u = i ?? {
            reason: "other",
            hostOwned: "unknown"
          },
          d = Aif({
            sessionId: t.composerId,
            before: l,
            after: c,
            provenance: u,
            metricsService: this._metricsService,
            logService: this._logService
          });
        d !== void 0 && xTt.record(t.composerId, u, d);
      } catch {}
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      Hee(r, s, o);
    }
  }
  async saveComposers(t) {
    var e = [];
    try {
      const r = $ee(e, Rre(t, "ComposerDataService.saveComposers"));
      if (!this._headersDirty) return;
      if (this._saveInFlight) return await this._saveInFlight, this._headersDirty ? this.saveComposers(t) : void 0;
      this._saveInFlight = (async () => {
        this._headersDirty = !1;
        try {
          const s = (() => {
              var g = [];
              try {
                const y = $ee(g, r.startSpan("ComposerDataService.getOrderedSelectedComposerIds"));
                return this._instantiationService.invokeFunction(S => S.get(Uy).getOrderedSelectedComposerIds());
              } catch (y) {
                var _ = y,
                  b = !0;
              } finally {
                Hee(g, _, b);
              }
            })(),
            o = g => {
              const _ = this.getComposerDataIfLoaded(g) ?? this.allComposersData.allComposers.find(b => b.composerId === g);
              return !_ || _.isBestOfNSubcomposer ? !1 : !!(_.composerId.startsWith("task-") || _.subagentInfo?.parentComposerId);
            },
            a = s.filter(g => !o(g));
          let l = this.allComposersData.lastFocusedComposerIds.filter(g => !o(g));
          l.length === 0 && a.length > 0 && (l = [a[0]]);
          const c = _w(this._workspaceContextService.getWorkspace()),
            u = this._environmentService.isGlass === !0,
            d = ws(() => Jc(this.allComposersData.allComposers)),
            h = u ? eYm(d, c, () => !1) : this._stampEditorWindowHeaders(d, c),
            p = {
              selectedComposerIds: a,
              lastFocusedComposerIds: l,
              hasMigratedComposerData: this.allComposersData.hasMigratedComposerData,
              hasMigratedMultipleComposers: this.allComposersData.hasMigratedMultipleComposers
            },
            f = JSON.stringify(p);
          u || this._storageService.store(this.composerDataStorageID, f, 1, 1), await this._writeHeaderTableDelta(h);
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
      Hee(e, n, i);
    }
  }
  _stampEditorWindowHeaders(t, e) {
    const n = eYm(t, e, i => this._isUntitledWorkspaceHome(i));
    this._suppressHeadersDirty = !0;
    try {
      Am(() => {
        n.forEach((i, r) => {
          t[r].workspaceIdentifier?.id !== i.workspaceIdentifier?.id && this.setAllComposersData("allComposers", r, "workspaceIdentifier", i.workspaceIdentifier);
        });
      });
    } finally {
      this._suppressHeadersDirty = !1;
    }
    return n;
  }
  _isUntitledWorkspaceHome(t) {
    const e = Y9(t);
    return Eh(e) && f$e(e.configPath, this._environmentService);
  }
  async appendComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(t, e) {
    var n = [];
    try {
      const s = $ee(n, Rre(e, "ComposerDataService.appendComposer"));
      if (this.allComposersData.allComposers.find(u => u.composerId === t.composerId)) {
        this._composerLogService.error(`[composer] appendComposer called with existing composerId ${t.composerId}`), mv(new Error("appendComposer called with existing composerId"), {
          tags: {
            client_error_type: "appendComposer_duplicate"
          },
          extra: {
            composerId: t.composerId
          }
        });
        return;
      }
      const a = _Ce(t);
      return this.setAllComposersData("allComposers", u => [a, ...u]), this.allComposersData.selectedComposerIds.length === 0 && this.setAllComposersData("selectedComposerIds", [t.composerId]), await this.composerDataHandleManager.persistLoadedComposer(t, void 0, void 0, {
        trigger: "composer_create"
      }), await this.saveComposers(), this.composerDataHandleManager.pushComposer(t) ?? (await this.composerDataHandleManager.getHandle(t.composerId));
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      Hee(n, i, r);
    }
  }
  async appendSubComposer(t, e) {
    var n = [];
    try {
      const s = $ee(n, Rre(e, "ComposerDataService.appendSubComposer"));
      if (this.allComposersData.allComposers.find(c => c.composerId === t.composerId)) {
        this._composerLogService.error(`[composer] appendSubComposer called with existing composerId ${t.composerId}`), mv(new Error("appendSubComposer called with existing composerId"), {
          tags: {
            client_error_type: "appendSubComposer_duplicate"
          },
          extra: {
            composerId: t.composerId
          }
        });
        return;
      }
      const a = _Ce(t);
      return await this.composerDataHandleManager.persistLoadedComposer(t, void 0, void 0, {
        trigger: "composer_create"
      }), await this.saveComposers(), this.setAllComposersData("allComposers", c => [a, ...c]), this.composerDataHandleManager.pushComposer(t) ?? (await this.composerDataHandleManager.getHandle(t.composerId));
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      Hee(n, i, r);
    }
  }
  async ensureSubagentPersistedForStandaloneOpen(t) {
    const e = t.composerId,
      n = await this.peekComposerModelConfig(e),
      i = FWk(t.modelConfig, n);
    i !== t.modelConfig && (t = {
      ...t,
      modelConfig: i
    });
    const r = this.allComposersData.allComposers.find(s => s.composerId === e);
    if (r) !r.name && t.name && this.setAllComposersData("allComposers", s => s.composerId === e, {
      name: t.name
    });else {
      const s = _Ce(t);
      this.setAllComposersData("allComposers", o => [s, ...o]);
    }
    this.composerDataHandleManager.pushComposer(t), await this.composerDataHandleManager.persistLoadedComposer(t, void 0, void 0, {
      trigger: "subagent_open"
    });
  }
  _isUnmigratedLegacyTaskV2Message(t) {
    const e = "toolFormerData" in t ? t.toolFormerData : void 0;
    return e?.tool === St.TASK_V2 && e.additionalData?.composerData !== void 0 && !e.additionalData.subagentComposerId;
  }
  async migrateLegacyInlineTaskV2Subagents(t, e) {
    for (const n of e) {
      const i = `${t.composerId}:${n}`;
      if (!this._legacyTaskV2MigrationsInFlight.has(i)) {
        this._legacyTaskV2MigrationsInFlight.add(i);
        try {
          await this._migrateLegacyInlineTaskV2Message(t, n);
        } catch (r) {
          this._logService.error("[composer] legacy TASK_V2 subagent migration failed", r);
        } finally {
          this._legacyTaskV2MigrationsInFlight.delete(i);
        }
      }
    }
  }
  async _migrateLegacyInlineTaskV2Message(t, e) {
    const n = this.getComposerBubble(t, e),
      i = n && "toolFormerData" in n ? n.toolFormerData : void 0;
    if (i?.tool !== St.TASK_V2) return;
    const r = i.additionalData;
    if (!r || !r.composerData || r.subagentComposerId) return;
    const s = r.composerData,
      o = s.composerId;
    if (!o) return;
    this.allComposersData.allComposers.find(u => u.composerId === o) ? (await this.composerDataHandleManager.getHandle(o)) || (await this.composerDataHandleManager.persistLoadedComposer(s, void 0, void 0, {
      trigger: "subagent_open"
    }), this.composerDataHandleManager.pushComposer(s)) : await this.appendSubComposer(s), await this.composerDataHandleManager.getHandle(o), this.updateComposerBubbleSetStore(t, e, u => {
      u("toolFormerData", "additionalData", d => ({
        ...(d ?? {}),
        subagentComposerId: o
      }));
    });
    const l = this.getComposerBubble(t, e);
    l && (await this._composerMessageStorageService.storeMessage(t.composerId, l, void 0, {
      suppressPersistEvent: !0
    }));
    const c = this.getComposerData(t);
    c && !(c.subagentComposerIds ?? []).includes(o) && this.updateComposerDataSetStore(t, u => u("subagentComposerIds", [...(c.subagentComposerIds ?? []), o]));
  }
  unlistComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(t) {
    this._bubbleIndexCacheByComposerId.delete(t), this._loadedConversationCacheByComposerId.delete(t), this.allComposersData.allComposers.some(e => e.composerId === t) && this.setAllComposersData("allComposers", e => e.filter(n => n.composerId !== t)), this.allComposersData.selectedComposerIds.includes(t) && this.setAllComposersData("selectedComposerIds", e => e.filter(n => n !== t));
  }
  async deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(t, e, n) {
    var i = [];
    try {
      const o = $ee(i, Rre(n, "ComposerDataService.deleteComposer"));
      this._bubbleIndexCacheByComposerId.delete(t), this._loadedConversationCacheByComposerId.delete(t);
      const a = this.getHandleIfLoaded(t),
        l = a ? this.getComposerData(a) : void 0,
        c = l?.subComposerIds || [];
      if (a && l?.isBestOfNSubcomposer) {
        const h = this.getRootHandle(a);
        if (h && h !== a) {
          const p = h.composerId,
            f = this.getComposerData(h),
            g = (f?.subComposerIds || []).filter(_ => _ !== t);
          if (this.updateComposerDataSetStore(h, _ => _("subComposerIds", g)), f?.selectedSubComposerId === t) {
            const _ = g.length > 0 ? g[0] : p;
            this.updateComposerDataSetStore(h, b => b("selectedSubComposerId", _));
          }
        }
      }
      const u = this.instantiationService.invokeFunction(h => h.get(ep));
      try {
        l?.status === "generating" && (this._composerLogService.info(`[composer] Stopping composer ${t} before deletion`), u.cancelChat(t));
      } catch (h) {
        this._composerLogService.info("[composer] Error stopping composer before deletion (continuing):", h);
      }
      for (const h of c) try {
        const p = this.getHandleIfLoaded(h);
        (p ? this.getComposerData(p) : void 0)?.status === "generating" && (this._composerLogService.info(`[composer] Stopping subcomposer ${h} before deletion`), u.cancelChat(h));
      } catch (p) {
        this._composerLogService.info(`[composer] Error stopping subcomposer ${h} before deletion (continuing):`, p);
      }
      try {
        const h = l?.createdFromBackgroundAgent?.bcId;
        h && l?.createdFromBackgroundAgent?.shouldStreamMessages && this.instantiationService.invokeFunction(f => f.get(XS)).archiveBackgroundComposer(h);
      } catch (h) {
        this._composerLogService.info("[composer] Error archiving linked background composer (continuing):", h);
      }
      try {
        const h = l?.gitWorktree?.worktreePath;
        if (h) {
          const p = this.getHandleIfLoaded(t);
          p && this.updateComposerDataSetStore(p, f => f("gitWorktree", void 0)), (async () => {
            try {
              await this._worktreeManagerService.removeWorktree(h);
            } catch (f) {
              this._composerLogService.info("[composer] Async worktree cleanup failed (continuing):", f);
            }
          })();
        }
      } catch (h) {
        this._composerLogService.info("[composer] Error scheduling worktree cleanup (continuing with delete):", h);
      }
      const d = this.allComposersData.allComposers.find(h => h.composerId === t) ?? (l ? _Ce(l) : void 0);
      !e && d && FrI(d) && this._writeDeletedComposerTombstones([d]), this.unlistComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(t), await Promise.all([this._composerCheckpointStorageService.clearComposerCheckpoints(t), this._composerCodeBlockDiffStorageService.clearComposerDiffs(t), this._composerMessageStorageService.clearComposerMessages(t), this._composerCodeBlockPartialInlineDiffFatesStorageService.clearComposerPartialInlineDiffFates(t), this.composerDataHandleManager.deleteComposer(t), this._storageService.cursorDiskKVDelete(RrI(t)).catch(h => this._logService.info("[composer] Error deleting mailbox cursor row (continuing):", h))]);
      for (const h of c) await this.deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(h, !0);
      e || (await this.saveComposers(), await this._storageService.flush()), this._composerEventService.fireDidDeleteComposer({
        composerId: t
      });
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Hee(i, r, s);
    }
  }
  getComposerData(t) {
    try {
      return t.data;
    } catch {
      return;
    }
  }
  getComposerDataIfLoaded(t) {
    const e = this.getHandleIfLoaded(t);
    if (e) return e.data;
  }
  getComposerDataIfLoadedReactive(t) {
    return this.loadedComposers.getById(t);
  }
  getContextWindowStatus(t) {
    try {
      const e = this.getComposerDataIfLoaded(t),
        n = e?.contextUsagePercent,
        i = e?.contextTokensUsed,
        r = e?.contextTokenLimit;
      return n !== void 0 ? {
        percentageRemaining: 100 - n,
        tokensUsed: i,
        tokenLimit: r
      } : void 0;
    } catch {
      return;
    }
  }
  getAllCachedCodeBlocks(t) {
    const e = this.getComposerData(t);
    if (!e) throw Error("[composer] composer doesn't exist");
    const {
        codeBlockData: n
      } = e,
      i = [];
    for (const r of Object.keys(n)) {
      const s = n[r];
      for (const o of Object.keys(s)) i.push(s[o]);
    }
    return i.filter(({
      isCached: r
    }) => r === !0);
  }
  isRunningCapabilities(t) {
    const e = this.getComposerData(t);
    if (!e) return !1;
    for (const n of e.capabilities) if (n.isRunning()) return !0;
    return !1;
  }
  isComposerRunning(t) {
    const e = this.getComposerData(t);
    return e ? e.status === "generating" ? !0 : Object.values(e.codeBlockData ?? {}).some(i => Object.values(i).some(r => r.status === "applying" && !r.isNotApplied)) : !1;
  }
  getToolFormer(t) {
    return this.getComposerCapability(t, lo.TOOL_FORMER);
  }
  rejectAllPendingUserDecisions(t) {
    this.getToolFormer(t)?.rejectAllPendingUserDecisions();
  }
  getPendingUserDecisionGroup(t) {
    const e = this.getToolFormer(t);
    return e ? e.getPendingUserDecisionGroup()() : [];
  }
  getIsBlockingUserDecision(t) {
    const e = this.getToolFormer(t);
    return e ? e.getIsBlockingUserDecision()() : !1;
  }
  getBlockingUserDecisionToolType(t) {
    const e = this.getToolFormer(t);
    if (!e) return;
    const n = e.getPendingUserDecisionGroup()();
    if (n.length !== 0) return n[0].clientSideTool;
  }
  setLoadingToolFormerToolsToCancelled(t) {
    const e = this.getToolFormer(t);
    e && e.setLoadingToolsToCancelled();
  }
  setPendingToolFormerToolsToCancelled(t) {
    const e = this.getToolFormer(t);
    e && e.setPendingToolsToCancelled();
  }
  getComposerCapability(t, e) {
    const n = this.getComposerData(t);
    if (n) return ws(() => {
      let i = n.capabilities.find(r => r.type === e);
      if (!((!i || !(i instanceof lie)) && (this.loadComposerCapabilities(t), i = n.capabilities.find(r => r.type === e), !i || !(i instanceof lie)))) return i;
    });
  }
  getLoadedConversation(t) {
    const e = this.getComposerData(t);
    return e ? ws(() => {
      const n = t.composerId,
        i = this.loadedComposers.getDataVersion(n);
      if (i !== void 0) {
        const r = this._loadedConversationCacheByComposerId.get(n);
        if (r !== void 0 && r.version === i) return r.value;
        const s = this._buildLoadedConversationTail(e);
        return this._loadedConversationCacheByComposerId.set(n, {
          version: i,
          value: s
        }), s;
      }
      return this._buildLoadedConversationTail(e);
    }) : [];
  }
  getComposerDataVersion(t) {
    return this.loadedComposers.getDataVersion(t.composerId);
  }
  getDisplayConversationHeaders(t) {
    const e = this.getComposerData(t);
    return e ? NKt(e) : [];
  }
  getDisplayGeneratingBubbleIds(t) {
    const e = this.getComposerData(t);
    return e ? PRf(e) : [];
  }
  isComposerGeneratingForDisplay(t, e) {
    const n = this.getComposerData(t);
    return n ? Ke0(n, e) : !1;
  }
  _buildLoadedConversationTail(t) {
    const e = t.conversationMap,
      n = Jc(e),
      i = Jc(t.fullConversationHeadersOnly),
      r = [];
    for (let s = i.length - 1; s >= 0; s--) {
      const o = i[s];
      if (n[o.bubbleId]) r.push(e[o.bubbleId]);else break;
    }
    return r.reverse();
  }
  getLoadedConversationById(t) {
    const e = ws(() => this.loadedComposers.byId[t]);
    if (!e) return [];
    const n = e.conversationMap,
      i = e.fullConversationHeadersOnly,
      r = i.length;
    return ws(() => {
      const s = [];
      for (let o = i.length - 1; o >= 0; o--) {
        const a = i[o],
          l = n[a.bubbleId];
        if (l) s.push(l);else break;
      }
      return s.reverse();
    });
  }
  unloadBubblesByIds(t, e, n) {
    var i = [];
    try {
      const o = $ee(i, Rre(n, "ComposerDataService.unloadBubblesByIds")),
        a = this.getComposerData(t);
      if (!a) return;
      const l = new Set(a.generatingBubbleIds ?? []),
        c = e.filter(h => !l.has(h) && a.conversationMap[h] != null && !this.composerDataHandleManager.isMessageDirty(t.composerId, h));
      if (c.length === 0) return;
      const u = new Set(c),
        d = new Map();
      for (let h = a.fullConversationHeadersOnly.length - 1; h >= 0 && d.size < u.size; h--) {
        const p = a.fullConversationHeadersOnly[h].bubbleId;
        u.has(p) && !d.has(p) && d.set(p, h);
      }
      Am(() => {
        for (const h of c) {
          const p = d.get(h);
          p !== void 0 && this._refreshHeaderGroupingForBubble(t, h, (f, g) => {
            if (g.kind === "replace-header") {
              this.composerDataHandleManager.updateWithoutMarkingDirty(t.composerId, "fullConversationHeadersOnly", uJ(f, g.header));
              return;
            }
            this.composerDataHandleManager.updateWithoutMarkingDirty(t.composerId, "fullConversationHeadersOnly", f, "contentHeightHint", g.value);
          }, p);
        }
      }), this.composerDataHandleManager.updateWithoutMarkingDirty(t.composerId, "conversationMap", N_n(h => {
        for (const p of c) delete h[p];
      }));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Hee(i, r, s);
    }
  }
  async deleteComposerBubbles(t, e, n) {
    var i = [];
    try {
      const o = $ee(i, Rre(n, "ComposerDataService.deleteComposerBubbles"));
      this.updateComposerDataSetStore(t, a => a("fullConversationHeadersOnly", l => l.filter(c => !e.includes(c.bubbleId))));
      for (const a of e) this.updateComposerDataSetStore(t, l => l("conversationMap", a, void 0));
      await Promise.all(e.map(a => this._composerMessageStorageService.deleteMessage(t.composerId, a, {
        suppressPersistEvent: !0
      }))), e.length > 0 && (await this.composerDataHandleManager.persistLoadedComposer(t.data, new Set(), void 0, {
        trigger: "bubble_commit"
      }));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Hee(i, r, s);
    }
  }