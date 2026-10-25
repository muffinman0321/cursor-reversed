constructor(e, t) {
      this.logService = t, this.orphanedIndexHandles = [], this.operationTail = Promise.resolve(), this.searchTail = Promise.resolve(), this.sourceBatchTail = Promise.resolve(), this.pendingSearches = 0, this.reconcileRequested = !1, this.forceHydrationRequested = !1, this.recoveryState = {
        kind: "idle"
      }, this.pendingDirtyConversations = new Map(), this.recentUpdateEvents = [], this.diagnosticsEnabled = !1, this.databaseFullPruneCount = 0, this.corruptionRebuildCount = 0, this.successfulCorruptionRecoveryCount = 0, this.recoveryFailureCountByPhase = {
        source_database: 0,
        index_rebuild: 0,
        post_rebuild_reconcile: 0
      }, this.dirtyFlushCount = 0, this.effectiveConversationCap = dt, this.disposed = !1, this.resetEmitter = new V(), this.changeEmitter = new V(), this.onDidReset = this.resetEmitter.event, this.onDidChange = this.changeEmitter.event;
      const n = It(e, "User", "globalStorage");
      this.sourceDatabasePath = It(n, "state.vscdb"), this.indexDatabasePath = It(n, "conversation-search.db"), this.cloudCache = new tv({
        enqueueIndexOperation: a => this.enqueueIndexOperation(a),
        runInTransaction: (a, s) => this.runInTransaction(a, s),
        run: (a, s, r) => this.run(a, s, r),
        get: (a, s, r) => this.get(a, s, r),
        waitForForegroundSearches: () => this.waitForForegroundSearches(),
        pruneToRecencyCap: a => this.pruneToRecencyCap(a)
      });
    }
    async initialize() {
      await Gt.promises.mkdir(It(this.indexDatabasePath, ".."), {
        recursive: !0
      });
      try {
        this.sourceDatabase = await this.openSourceDatabaseWithContext();
      } catch (e) {
        if (!(e instanceof Tt)) throw e;
        await this.recordSourceDatabaseFailure(e), this.logService.warn("[ConversationSearchIndex] source database unavailable during initialization; preserving the derived index", e);
      }
      try {
        this.indexDatabase = await this.openIndexDatabase(), await this.configureIndexDatabase(this.indexDatabase);
      } catch (e) {
        await this.closeDatabase(this.indexDatabase), this.indexDatabase = void 0, await this.removeIndexFiles(), this.indexDatabase = await this.openIndexDatabase(), await this.configureIndexDatabase(this.indexDatabase), this.logService.warn("[ConversationSearchIndex] rebuilt index after initialization failure", e);
      }
      this.readIndexDatabase = await this.openReadOnlyIndexDatabase(), this.requestReconcileInBackground();
    }
    get isRebuilding() {
      return this.reconcilePromise !== void 0 || this.recoveryState.kind === "rebuilding" || this.recoveryState.kind === "reconciling" || this.recoveryState.kind === "retryScheduled";
    }
    setDiagnosticsEnabled(e) {
      if (this.diagnosticsEnabled !== e && (this.diagnosticsEnabled = e, !e)) {
        for (const t of this.pendingDirtyConversations.keys()) this.pendingDirtyConversations.set(t, void 0);
        this.activeDirtyUpdateStartedAt = void 0, this.activeDirtyUpdateWorkStartedAt = void 0, this.activeReconcileUpdateStartedAt = void 0, this.activeReconcileUpdateWorkStartedAt = void 0, this.recentUpdateEvents.length = 0;
      }
    }
    async getDiagnostics() {
      const e = await this.enqueueIndexOperation(r => this.get(r, "SELECT COUNT(*) AS count FROM conversations")),
        t = B(e) && typeof e.count == "number" ? e.count : 0,
        [n, a, s] = await Promise.all([this.readIndexFileSize(this.indexDatabasePath), this.readIndexFileSize(`${this.indexDatabasePath}-wal`), this.readIndexFileSize(`${this.indexDatabasePath}-shm`)]);
      return {
        status: this.getDiagnosticStatus(),
        indexedConversationCount: t,
        indexSizeBytes: n + a + s,
        pendingUpdateCount: this.pendingDirtyConversations.size,
        activeSearchCount: this.pendingSearches,
        recentUpdateEvents: this.getRecentIndexUpdateEvents()
      };
    }
    getRecoveryStats() {
      return {
        corruptionRebuildCount: this.corruptionRebuildCount,
        successfulCorruptionRecoveryCount: this.successfulCorruptionRecoveryCount,
        recoveryFailureCountByPhase: {
          ...this.recoveryFailureCountByPhase
        }
      };
    }
    async getIndexStats() {
      return this.enqueueIndexOperation(async e => {
        const t = await this.get(e, "PRAGMA page_count"),
          n = await this.get(e, "PRAGMA freelist_count"),
          a = await this.get(e, `SELECT
					COUNT(CASE WHEN source = 'local' THEN 1 END) AS local_count,
					COUNT(CASE WHEN source = 'cloud-cache' THEN 1 END) AS cloud_cache_count,
					COUNT(CASE WHEN source = 'cloud-cache' AND cache_fingerprint IS NULL THEN 1 END) AS unhydrated_cloud_cache_count
				 FROM conversations`);
        return {
          databasePageCount: hn(t, "page_count"),
          freelistPageCount: hn(n, "freelist_count"),
          localConversationCount: hn(a, "local_count"),
          cloudCacheConversationCount: hn(a, "cloud_cache_count"),
          unhydratedCloudCacheConversationCount: hn(a, "unhydrated_cloud_cache_count"),
          effectiveConversationCap: this.effectiveConversationCap,
          lastReconcileDurationMs: this.lastReconcileDurationMs,
          ...this.getRecoveryStats(),
          databaseFullPruneCount: this.databaseFullPruneCount,
          dirtyFlushCount: this.dirtyFlushCount
        };
      });
    }
    getRecentIndexUpdateEvents() {
      if (!this.diagnosticsEnabled) return [];
      const e = Date.now();
      return [...[[this.activeDirtyUpdateStartedAt, this.activeDirtyUpdateWorkStartedAt], [this.activeReconcileUpdateStartedAt, this.activeReconcileUpdateWorkStartedAt], [this.getPendingIndexUpdateStartedAt(), void 0]].flatMap(([a, s]) => a === void 0 ? [] : [{
        startedAt: a,
        durationMs: Math.max(0, e - a),
        workMs: s === void 0 ? 0 : Math.max(0, e - s),
        status: "in-progress"
      }]), ...this.recentUpdateEvents].sort((a, s) => s.startedAt - a.startedAt).slice(0, $i);
    }
    getPendingIndexUpdateStartedAt() {
      let e;
      for (const t of this.pendingDirtyConversations.values()) t !== void 0 && (e = e === void 0 ? t : Math.min(e, t));
      return e;
    }
    finishIndexUpdate(e, t, n) {
      if (!this.diagnosticsEnabled) return;
      const a = Date.now();
      this.recentUpdateEvents.push({
        startedAt: e,
        durationMs: Math.max(0, a - e),
        workMs: Math.max(0, a - n),
        status: t
      }), this.recentUpdateEvents.sort((s, r) => s.startedAt - r.startedAt), this.recentUpdateEvents.length > $i && this.recentUpdateEvents.splice(0, this.recentUpdateEvents.length - $i);
    }
    getDiagnosticStatus() {
      return this.recoveryState.kind === "failed" ? "unavailable" : this.isRebuilding || this.reconcileRequested ? "rebuilding" : this.pendingDirtyConversations.size > 0 || this.dirtyFlushPromise !== void 0 ? "updating" : "ready";
    }
    async readIndexFileSize(e) {
      try {
        return (await Gt.promises.stat(e)).size;
      } catch (t) {
        if (t instanceof Error && "code" in t && t.code === "ENOENT") return 0;
        throw t;
      }
    }
    requestReconcile(e = !1) {
      return this.disposed || this.recoveryState.kind === "failed" ? Promise.resolve() : (this.reconcileRequested = !0, this.forceHydrationRequested ||= e, this.recoveryState.kind === "retryScheduled" ? this.recoveryState.completion.p : this.reconcilePromise !== void 0 ? this.reconcilePromise : (this.reconcilePromise = (async () => {
        for (; (this.reconcileRequested || this.isActiveRecoveryState(this.recoveryState)) && !this.disposed && this.recoveryState.kind !== "failed";) {
          this.reconcileRequested = !1;
          const t = this.forceHydrationRequested;
          this.forceHydrationRequested = !1;
          const n = this.recoveryState;
          try {
            if (n.kind === "rebuilding") {
              if (this.corruptionRebuildCount >= iv) throw this.recoveryState = {
                kind: "failed",
                cause: "index",
                searchable: !1
              }, new Error(`Conversation search index exceeded ${this.corruptionRebuildCount} corruption rebuilds since startup`);
              if (await this.rebuildCorruptIndex(), this.recoveryState !== n) continue;
              this.recoveryState = {
                kind: "reconciling",
                attempts: n.attempts
              };
            }
            await this.reconcile(t), this.changeEmitter.fire(), this.isActiveRecoveryState(n) && this.recoveryState.kind === "reconciling" && (this.successfulCorruptionRecoveryCount += 1, this.recoveryState = {
              kind: "idle"
            });
          } catch (a) {
            if (this.isRecoveryFailed()) throw a;
            let s;
            this.isActiveRecoveryState(n) && (s = n, this.isActiveRecoveryState(this.recoveryState) && (s = this.recoveryState));
            const r = a instanceof Tt;
            r && (await this.recordSourceDatabaseFailure(a));
            const o = !r && dn(a);
            if (t && (s !== void 0 || r || o) && (this.forceHydrationRequested = !0), s === void 0) {
              if (o) {
                this.scheduleCorruptionRebuild();
                continue;
              }
              throw a;
            }
            throw r ? (dn(a.cause) || (this.recoveryFailureCountByPhase.post_rebuild_reconcile += 1, this.scheduleCorruptionRecoveryRetry("reconcile", s.attempts)), a) : (this.recoveryFailureCountByPhase[s.kind === "rebuilding" ? "index_rebuild" : "post_rebuild_reconcile"] += 1, this.scheduleCorruptionRecoveryRetry("rebuild", s.attempts), a);
          }
        }
      })().finally(() => {
        this.reconcilePromise = void 0, (this.reconcileRequested || this.isActiveRecoveryState(this.recoveryState)) && !this.disposed && this.requestReconcileInBackground();
      }), this.reconcilePromise));
    }
    requestReconcileInBackground(e = !1) {
      this.requestReconcile(e).catch(t => this.logService.error("[ConversationSearchIndex] reconciliation failed", t));
    }
    requestDirtyOverflowReconcileInBackground(e) {
      this.activeReconcileUpdateStartedAt = this.activeReconcileUpdateStartedAt === void 0 ? e : Math.min(this.activeReconcileUpdateStartedAt, e), this.activeReconcileUpdateWorkStartedAt ??= Date.now();
      const t = this.requestReconcile(!0);
      this.dirtyOverflowReconcilePromise === void 0 && (this.dirtyOverflowReconcilePromise = t.then(() => {
        const n = this.activeReconcileUpdateStartedAt,
          a = this.activeReconcileUpdateWorkStartedAt;
        this.activeReconcileUpdateStartedAt = void 0, this.activeReconcileUpdateWorkStartedAt = void 0, n !== void 0 && a !== void 0 && this.finishIndexUpdate(n, "complete", a);
      }).catch(n => {
        const a = this.activeReconcileUpdateStartedAt,
          s = this.activeReconcileUpdateWorkStartedAt;
        this.activeReconcileUpdateStartedAt = void 0, this.activeReconcileUpdateWorkStartedAt = void 0, a !== void 0 && s !== void 0 && this.finishIndexUpdate(a, "failed", s), this.logService.error("[ConversationSearchIndex] dirty overflow reconciliation failed", n);
      }).finally(() => {
        this.dirtyOverflowReconcilePromise = void 0;
      }));
    }
    async reconcile(e = !1) {
      if (this.disposed || this.recoveryState.kind === "failed" || this.indexDatabase === void 0) return;
      const t = await this.getOrOpenSourceDatabase();
      if (this.disposed || t === void 0) return;
      const n = Date.now(),
        a = await this.enqueueIndexOperation(r => this.beginOrResumeCandidateScan(r));
      let s = a.cursor;
      for (a.resumed && (this.reconcileRequested = !0); !this.disposed && !this.isRecoveryFailed() && (await this.enqueueSourceDerivedBatch(async () => {
        const o = await this.all(t, `SELECT
						kv.key,
						CASE WHEN length(kv.value) <= ? THEN kv.value END AS value,
						headers.isArchived AS header_is_archived
					 FROM cursorDiskKV AS kv
					 LEFT JOIN composerHeaders AS headers
						ON headers.composerId = substr(kv.key, length('composerData:') + 1)
					 WHERE kv.key > ? AND kv.key >= 'composerData:' AND kv.key < 'composerData;'
					   AND ${Vi}
					 ORDER BY kv.key
					 LIMIT ?`, [un, s, mn]);
        if (o.length === 0) return !1;
        const l = [];
        for (const c of o) {
          if (!B(c) || typeof c.key != "string") continue;
          s = c.key;
          const u = l1(c.value, c.header_is_archived);
          u !== void 0 && l.push(u);
        }
        return await this.enqueueIndexOperation(async c => {
          await this.updateCandidateScan(c, l, s);
        }), !0;
      }));) await ct(0);
      !this.disposed && !this.isRecoveryFailed() && (await this.hydrateCandidateSet(t, e)), this.lastReconcileDurationMs = Date.now() - n;
    }
    async beginOrResumeCandidateScan(e) {
      this.throwIfSourceDatabaseInvalidated();
      const t = await this.get(e, "SELECT cursor, in_progress FROM conversation_search_reconciliation WHERE id = 1");
      if (B(t) && t.in_progress === 1 && typeof t.cursor == "string") return {
        cursor: t.cursor,
        resumed: !0
      };
      await this.run(e, "BEGIN IMMEDIATE");
      try {
        await this.run(e, "DELETE FROM conversation_search_candidates"), await this.run(e, `INSERT INTO conversation_search_reconciliation (id, cursor, in_progress)
				 VALUES (1, '', 1)
				 ON CONFLICT(id) DO UPDATE SET cursor = '', in_progress = 1`), this.throwIfSourceDatabaseInvalidated(), await this.run(e, "COMMIT");
      } catch (n) {
        throw await this.run(e, "ROLLBACK").catch(() => {}), n;
      }
      return {
        cursor: "",
        resumed: !1
      };
    }
    async updateCandidateScan(e, t, n) {
      this.throwIfSourceDatabaseInvalidated(), await this.run(e, "BEGIN IMMEDIATE");
      try {
        for (const a of t) await this.run(e, `INSERT INTO conversation_search_candidates (id, updated_at)
					 VALUES (?, ?)
					 ON CONFLICT(id) DO UPDATE SET updated_at = excluded.updated_at`, [a.conversationId, a.recency]);
        await this.run(e, `DELETE FROM conversation_search_candidates
				 WHERE id IN (
					SELECT id FROM conversation_search_candidates
					ORDER BY updated_at DESC, id
					LIMIT -1 OFFSET ?
				 )`, [this.effectiveConversationCap]), await this.run(e, `UPDATE conversation_search_reconciliation
				 SET cursor = ?, in_progress = 1
				 WHERE id = 1`, [n]), this.throwIfSourceDatabaseInvalidated(), await this.run(e, "COMMIT");
      } catch (a) {
        throw await this.run(e, "ROLLBACK").catch(() => {}), a;
      }
    }
    async hydrateCandidateSet(e, t) {
      if (this.indexDatabase === void 0) return;
      const {
        candidates: n,
        existingFingerprintById: a
      } = await this.enqueueIndexOperation(async s => {
        const r = await this.all(s, `SELECT id, updated_at
					 FROM conversation_search_candidates
					 ORDER BY updated_at DESC, id`),
          o = await this.all(s, `SELECT id, root_fingerprint FROM conversations
					 WHERE source = 'local'`),
          l = r.flatMap(u => B(u) && typeof u.id == "string" ? [u.id] : []),
          c = new Map();
        for (const u of o) B(u) && typeof u.id == "string" && typeof u.root_fingerprint == "string" && c.set(u.id, u.root_fingerprint);
        return {
          candidates: l,
          existingFingerprintById: c
        };
      });
      for (let s = 0; s < n.length && !this.disposed && this.recoveryState.kind !== "failed"; s += mn) {
        const r = n.slice(s, s + mn),
          o = r.map(l => `composerData:${l}`);
        await this.enqueueSourceDerivedBatch(async () => {
          const l = await this.all(e, `SELECT
					kv.key,
					CASE WHEN length(kv.value) <= ? THEN kv.value END AS value,
					headers.isArchived AS header_is_archived
				 FROM cursorDiskKV AS kv
				 LEFT JOIN composerHeaders AS headers
					ON headers.composerId = substr(kv.key, length('composerData:') + 1)
				 WHERE kv.key IN (${o.map(() => "?").join(", ")})
				   AND ${Vi}`, [un, ...o]),
            c = new Map();
          for (const m of l) {
            if (!B(m) || typeof m.key != "string") continue;
            const h = await this.readComposerRoot(e, m);
            h !== void 0 && c.set(h.conversationId, h);
          }
          const u = [],
            d = [];
          for (const m of r) {
            const h = c.get(m);
            if (h === void 0) {
              d.push(m);
              continue;
            }
            !t && a.get(m) === h.rootFingerprint || u.push(await this.readIndexedConversation(e, h));
          }
          await this.waitForForegroundSearches(), await this.enqueueIndexOperation(async m => {
            this.throwIfSourceDatabaseInvalidated();
            for (const h of d) await this.run(m, "DELETE FROM conversation_search_candidates WHERE id = ?", [h]);
            await this.upsertConversationBatch(m, u, d);
          });
        }), await ct(0);
      }
      !this.disposed && this.recoveryState.kind !== "failed" && (await this.enqueueSourceDerivedBatch(() => this.enqueueIndexOperation(s => this.finishCandidateReconciliation(s))));
    }
    async finishCandidateReconciliation(e) {
      this.throwIfSourceDatabaseInvalidated(), await this.run(e, "BEGIN IMMEDIATE");
      try {
        await this.run(e, `DELETE FROM conversation_fts
				 WHERE rowid IN (
					SELECT fts_rowid FROM conversations
						WHERE source = 'local'
						  AND id NOT IN (SELECT id FROM conversation_search_candidates)
				 )`), await this.run(e, `DELETE FROM conversations
				 WHERE source = 'local'
				   AND id NOT IN (SELECT id FROM conversation_search_candidates)`), await this.run(e, `UPDATE conversation_search_reconciliation
				 SET cursor = '', in_progress = 0
				 WHERE id = 1`), this.throwIfSourceDatabaseInvalidated(), await this.run(e, "COMMIT");
      } catch (t) {
        throw await this.run(e, "ROLLBACK").catch(() => {}), t;
      }
      await this.run(e, "PRAGMA incremental_vacuum(128)");
    }
    markConversationsDirty(e, t) {
      if (this.disposed || this.recoveryState.kind === "failed") return;
      const n = this.diagnosticsEnabled ? t ?? Date.now() : void 0;
      for (const a of e) {
        if (typeof a != "string" || a.length === 0 || !this.pendingDirtyConversations.has(a) && this.pendingDirtyConversations.size >= Qs) continue;
        const r = this.pendingDirtyConversations.get(a);
        this.pendingDirtyConversations.set(a, n === void 0 ? r : r === void 0 ? n : Math.min(r, n));
      }
      if (e.length > 0 && this.pendingDirtyConversations.size >= Qs) {
        const a = this.getPendingIndexUpdateStartedAt();
        this.pendingDirtyConversations.clear(), this.cancelDirtyFlushTimer(), a === void 0 ? this.requestReconcileInBackground(!0) : this.requestDirtyOverflowReconcileInBackground(a);
        return;
      }
      this.scheduleDirtyFlush(nv);
    }
    scheduleDirtyFlush(e) {
      this.disposed || this.recoveryState.kind === "failed" || this.pendingDirtyConversations.size === 0 || this.dirtyTimer === void 0 && (this.dirtyTimer = setTimeout(() => {
        this.dirtyTimer = void 0, this.startDirtyFlush();
      }, e));
    }
    startDirtyFlush() {
      if (!(this.disposed || this.pendingDirtyConversations.size === 0)) {
        if (this.dirtyFlushPromise !== void 0) {
          this.scheduleDirtyFlush(gn);
          return;
        }
        this.dirtyFlushPromise = this.flushDirtyConversations().catch(e => this.logService.error("[ConversationSearchIndex] unexpected dirty reconciliation failure", e)).finally(() => {
          this.dirtyFlushPromise = void 0;
        });
      }
    }
    cancelDirtyFlushTimer() {
      this.dirtyTimer !== void 0 && (clearTimeout(this.dirtyTimer), this.dirtyTimer = void 0);
    }
    async deleteConversations(e) {
      const t = e.filter(n => n.length > 0).slice(0, Qs);
      t.length === 0 || this.indexDatabase === void 0 || (await this.enqueueIndexOperation(async n => {
        await this.deleteConversationBatch(n, t);
      }), this.changeEmitter.fire());
    }
    createSearchResponse(e, t = []) {
      return {
        status: e,
        indexStatus: this.recoveryState.kind === "failed" ? "unavailable" : this.isRebuilding ? "rebuilding" : "ready",
        results: t
      };
    }
    async search(e, t = rt.None) {
      const n = m1(e.text),
        a = H7(e.text);
      if (a === void 0 || t.isCancellationRequested) return this.createSearchResponse(t.isCancellationRequested ? "cancelled" : "complete");
      if (this.readIndexDatabase === void 0) return this.createSearchResponse(this.isRebuilding ? "complete" : "failed");
      if (this.recoveryState.kind === "failed" && !this.recoveryState.searchable) return this.createSearchResponse("failed");
      this.pendingSearches++;
      try {
        return await this.enqueueSearchOperation(s => this.executeSearch(s, a, n, e, t));
      } finally {
        this.pendingSearches--;
      }
    }
    async executeSearch(e, t, n, a, s) {
      if (s.isCancellationRequested) return this.createSearchResponse("cancelled");
      if (a.deadlineAt !== void 0 && a.deadlineAt <= Date.now()) return this.createSearchResponse("deadline");
      let r = !1,
        o;
      const l = s.onCancellationRequested(() => e.interrupt());
      a.deadlineAt !== void 0 && (o = setTimeout(() => {
        r = !0, e.interrupt();
      }, Math.max(0, a.deadlineAt - Date.now())));
      const c = () => {
        if (s.isCancellationRequested) return "cancelled";
        if (r || a.deadlineAt !== void 0 && a.deadlineAt <= Date.now()) return "deadline";
      };
      let u;
      try {
        if (u = c(), u !== void 0) return this.createSearchResponse(u);
        const d = Math.min(Math.max(1, a.limit), P7),
          m = a.text.normalize("NFKC").includes('"'),
          h = m ? void 0 : Y7(n);
        if (h !== void 0) {
          const $ = await this.queryTitleRows(e, h, a, d);
          return u = c(), u !== void 0 ? this.createSearchResponse(u) : this.createSearchResponse("complete", this.createSearchResults($, n));
        }
        const f = m ? void 0 : X7(n),
          _ = f === void 0 ? [] : await this.queryFtsRows(e, f, a, d, !0);
        if (u = c(), u !== void 0) return this.createSearchResponse(u);
        const R = _.length >= d ? [] : await this.queryFtsRows(e, t, a, d);
        if (u = c(), u !== void 0) return this.createSearchResponse(u);
        const I = new Set(),
          F = [..._, ...R].filter($ => {
            const G = `${$.source}:${$.conversationId}`;
            return I.has(G) ? !1 : (I.add(G), !0);
          }).slice(0, d);
        return this.createSearchResponse("complete", this.createSearchResults(F, n));
      } catch (d) {
        if (dn(d)) this.scheduleCorruptionRebuild();else if (u = c(), u !== void 0) return this.createSearchResponse(u);
        return this.logService.error("[ConversationSearchIndex] search failed", d), this.createSearchResponse("failed");
      } finally {
        l.dispose(), o !== void 0 && clearTimeout(o);
      }
    }
    createSearchResults(e, t) {
      const n = [...t].sort((a, s) => s.lowercaseText.length - a.lowercaseText.length);
      return e.map((a, s) => {
        const r = qi(a.highlightedTitle),
          o = Wi(r.text, r.highlights, n),
          l = j7(a.bodySnippet, n),
          c = o.length > 0,
          u = l.highlights.length > 0,
          d = c || u ? void 0 : Q7(a.highlightedBranches, n),
          m = d === void 0 ? {
            kind: c ? "title" : "body",
            snippet: l
          } : {
            kind: "branch",
            snippet: d
          };
        return {
          conversationId: a.conversationId,
          title: a.title,
          titleHighlights: o,
          matchKind: m.kind,
          snippet: m.snippet.text,
          snippetHighlights: m.snippet.highlights,
          score: 1 - s / (e.length + 1),
          recency: a.recency,
          source: a.source
        };
      });
    }
    async queryTitleRows(e, t, n, a) {
      const s = t.map(() => "AND c.title LIKE ? ESCAPE '\\'").join(`
			   `);
      return (await this.all(e, `SELECT
				c.id AS conversationId,
				c.title AS title,
				c.updated_at AS recency,
				c.source AS source
			 FROM conversations c
			 WHERE (? = 1 OR c.is_archived = 0)
			   AND (
				c.source = 'local'
				OR (
					c.source = 'cloud-cache'
					AND c.scope = ?
				)
			   )
			   ${s}
			 ORDER BY c.updated_at DESC, c.source, c.scope, c.id
			 LIMIT ?`, [n.includeArchived ? 1 : 0, n.cloudCacheScope ?? null, ...t.map(o => `%${z7(o.text)}%`), a])).flatMap(o => !B(o) || typeof o.conversationId != "string" || typeof o.title != "string" || typeof o.recency != "number" || o.source !== "local" && o.source !== "cloud-cache" ? [] : [{
        conversationId: o.conversationId,
        title: o.title,
        highlightedTitle: K7(o.title, t),
        bodySnippet: "",
        highlightedBranches: "",
        recency: o.recency,
        source: o.source
      }]);
    }
    async queryFtsRows(e, t, n, a, s = !1) {
      const r = s ? `CASE
					WHEN highlight(conversation_fts, 0, char(1), char(2)) <> conversation_fts.title
					THEN 0
					ELSE 1
				END` : `bm25(conversation_fts, 1.25, 1.0, ${uv}) * (
					1.0 + ? / (
						1.0 + MAX(0, ? - c.updated_at) / (1.0 * ?)
					)
				)`,
        o = s ? [] : [cv, Date.now(), dv];
      return (await this.all(e, `SELECT
				c.id AS conversationId,
				c.title AS title,
				highlight(conversation_fts, 0, char(1), char(2)) AS highlightedTitle,
				snippet(conversation_fts, 1, char(1), char(2), ' \u2026 ', 32) AS bodySnippet,
				highlight(conversation_fts, 2, char(1), char(2)) AS highlightedBranches,
				c.updated_at AS recency,
				c.source AS source
			 FROM (
				SELECT
					conversation_fts.rowid AS fts_rowid,
					${r} AS rank_score
				FROM conversation_fts
				JOIN conversations c ON c.fts_rowid = conversation_fts.rowid
				WHERE conversation_fts MATCH ?
				  AND (? = 1 OR c.is_archived = 0)
				  AND (
					c.source = 'local'
					OR (
						c.source = 'cloud-cache'
						AND c.scope = ?
					)
				  )
				ORDER BY rank_score, c.updated_at DESC
				LIMIT ?
			 ) AS matched
			 JOIN conversation_fts ON conversation_fts.rowid = matched.fts_rowid
			 JOIN conversations c ON c.fts_rowid = matched.fts_rowid
			 WHERE conversation_fts MATCH ?
			 ORDER BY matched.rank_score, c.updated_at DESC`, [...o, t, n.includeArchived ? 1 : 0, n.cloudCacheScope ?? null, a, t])).filter(ev);
    }
    async close() {
      this.disposed = !0, this.cancelCorruptionRecoveryRetry(), this.cancelDirtyFlushTimer(), await Promise.allSettled([this.reconcilePromise, this.dirtyFlushPromise]), await this.sourceBatchTail, await this.searchTail.catch(() => {}), await this.operationTail.catch(() => {}), this.indexDatabase !== void 0 && (await this.run(this.indexDatabase, "PRAGMA wal_checkpoint(TRUNCATE)").catch(() => {})), await Promise.all([this.closeDatabase(this.sourceDatabase), this.closeDatabase(this.indexDatabase), this.closeDatabase(this.readIndexDatabase), ...this.orphanedIndexHandles.map(e => this.closeDatabase(e))]), this.sourceDatabase = void 0, this.indexDatabase = void 0, this.readIndexDatabase = void 0, this.orphanedIndexHandles.length = 0, this.resetEmitter.dispose(), this.changeEmitter.dispose();
    }
    async readComposerRoot(e, t) {
      const n = l1(t.value, t.header_is_archived);
      if (n === void 0 || !("headerLog" in n)) return n;
      const a = await dg(this.createHeaderLogReader(e), n.conversationId, n.headerLog, {
        tail: s1
      });
      return a.damage.length > 0 && this.logService.warn(`[ConversationSearchIndex] header log of ${n.conversationId} decoded with ${a.damage.join(", ")}; indexing the ${a.headers.length} headers found`), q7(n, a.headers);
    }
    createHeaderLogReader(e) {
      return {
        cursorDiskKVGetBatch: async t => {
          if (t.length === 0) return [];
          const n = await this.all(e, `SELECT
						key,
						CASE WHEN length(value) <= ? THEN value END AS value
					 FROM cursorDiskKV
					 WHERE key IN (${t.map(() => "?").join(", ")})`, [un, ...t]);
          this.throwIfSourceDatabaseInvalidated();
          const a = [];
          for (const s of n) {
            if (!B(s) || typeof s.key != "string") continue;
            const r = i1(s.value);
            r !== void 0 && a.push([s.key, r]);
          }
          return a;
        }
      };
    }
    async readIndexedConversation(e, t) {
      if (this.throwIfSourceDatabaseInvalidated(), t.messageIds.length === 0) return {
        ...t,
        body: ""
      };
      const n = [];
      let a = 0;
      for (let s = t.messageIds.length; s > 0 && a < Gr; s -= n1) {
        const r = Math.max(0, s - n1),
          o = t.messageIds.slice(r, s),
          l = o.map(d => `bubbleId:${t.conversationId}:${d}`),
          c = await this.all(e, `SELECT
					key,
					CASE WHEN length(value) <= ? THEN value END AS value
				 FROM cursorDiskKV
				 WHERE key IN (${l.map(() => "?").join(", ")})`, [a1, ...l]);
        this.throwIfSourceDatabaseInvalidated();
        const u = new Map();
        for (const d of c) {
          if (!B(d) || typeof d.key != "string") continue;
          const m = d.key.slice(`bubbleId:${t.conversationId}:`.length),
            h = V7(d.value, t.isProjectCoordinator);
          h !== void 0 && u.set(m, h);
        }
        for (let d = o.length - 1; d >= 0; d--) {
          const m = u.get(o[d]);
          if (m === void 0) continue;
          const h = n.length > 0 ? 1 : 0,
            f = Gr - a - h;
          if (f <= 0) break;
          const _ = d1(m, f),
            R = Buffer.byteLength(_, "utf8");
          R !== 0 && (n.unshift(_), a += h + R);
        }
      }
      return {
        ...t,
        body: n.join(`
`)
      };
    }
    async flushDirtyConversations() {
      if (this.disposed || this.recoveryState.kind === "failed") {
        this.pendingDirtyConversations.clear();
        return;
      }
      if (this.indexDatabase === void 0) {
        this.scheduleDirtyFlush(gn);
        return;
      }
      let e;
      try {
        e = await this.getOrOpenSourceDatabase();
      } catch (l) {
        this.logService.warn("[ConversationSearchIndex] source database unavailable during dirty reconciliation", l), this.isRecoveryFailed() || this.scheduleDirtyFlush(gn);
        return;
      }
      if (this.disposed) return;
      if (this.indexDatabase === void 0 || e === void 0) {
        this.scheduleDirtyFlush(gn);
        return;
      }
      this.dirtyFlushCount++;
      const t = this.getPendingIndexUpdateStartedAt(),
        n = Array.from(this.pendingDirtyConversations.entries()),
        a = n.map(([l]) => l),
        s = new Map(n);
      this.activeDirtyUpdateStartedAt = t, this.activeDirtyUpdateWorkStartedAt = Date.now(), this.pendingDirtyConversations.clear();
      let r = 0,
        o;
      try {
        for (let l = 0; l < a.length && !this.disposed && !this.isRecoveryFailed(); l += mn) {
          const c = a.slice(l, l + mn);
          await this.enqueueSourceDerivedBatch(async () => {
            const u = [],
              d = [];
            for (const m of c) {
              const h = await this.get(e, `SELECT
							CASE WHEN length(kv.value) <= ? THEN kv.value END AS value,
							headers.isArchived AS header_is_archived
						 FROM cursorDiskKV AS kv
						 LEFT JOIN composerHeaders AS headers
							ON headers.composerId = substr(kv.key, length('composerData:') + 1)
					 WHERE kv.key = ?
					   AND ${Vi}`, [un, `composerData:${m}`]),
                f = B(h) ? await this.readComposerRoot(e, h) : void 0;
              if (f === void 0) {
                d.push(m);
                continue;
              }
              u.push(await this.readIndexedConversation(e, f));
            }
            await this.waitForForegroundSearches(), await this.enqueueIndexOperation(m => this.upsertConversationBatch(m, u, d));
          }), r = l + c.length, r < a.length && !this.disposed && !this.isRecoveryFailed() && (await ct(0));
        }
        o = this.disposed ? void 0 : "complete";
      } catch (l) {
        if (o = "failed", this.isSourceDatabaseUnavailable()) {
          this.pendingDirtyConversations.clear();
          return;
        }
        let c;
        for (const u of a.slice(r)) if (this.pendingDirtyConversations.has(u) || this.pendingDirtyConversations.set(u, s.get(u)), this.pendingDirtyConversations.size >= Qs) {
          c = this.getPendingIndexUpdateStartedAt(), this.pendingDirtyConversations.clear();
          break;
        }
        this.logService.error("[ConversationSearchIndex] dirty reconciliation failed", l), c === void 0 ? this.requestReconcileInBackground(!0) : this.requestDirtyOverflowReconcileInBackground(c), this.scheduleDirtyFlush(gn);
      } finally {
        const l = this.activeDirtyUpdateStartedAt,
          c = this.activeDirtyUpdateWorkStartedAt;
        this.activeDirtyUpdateStartedAt = void 0, this.activeDirtyUpdateWorkStartedAt = void 0, o !== void 0 && l !== void 0 && c !== void 0 && this.finishIndexUpdate(l, o, c), o === "complete" && this.changeEmitter.fire();
      }
    }
    async upsertConversationBatch(e, t, n) {
      await this.applyBatchWithFullRecovery(e, () => this.applyUpsertBatch(e, t, n));
    }
    async applyUpsertBatch(e, t, n) {
      this.throwIfSourceDatabaseInvalidated(), await this.run(e, "BEGIN IMMEDIATE");
      try {
        await this.deleteConversationRows(e, n);
        for (const a of t) await this.run(e, `INSERT INTO conversation_search_candidates (id, updated_at)
					 VALUES (?, ?)
					 ON CONFLICT(id) DO UPDATE SET updated_at = excluded.updated_at`, [a.conversationId, a.recency]), await this.run(e, `INSERT INTO conversations (
						source, scope, id, title, branches, updated_at, is_archived,
						root_fingerprint, cache_fingerprint
					 )
					 VALUES ('local', '', ?, ?, ?, ?, ?, ?, NULL)
					 ON CONFLICT(source, scope, id) DO UPDATE SET
						title = excluded.title,
						branches = excluded.branches,
						updated_at = excluded.updated_at,
						is_archived = excluded.is_archived,
						root_fingerprint = excluded.root_fingerprint`, [a.conversationId, a.title, a.branches, a.recency, a.isArchived ? 1 : 0, a.rootFingerprint]), await this.run(e, `DELETE FROM conversation_fts WHERE rowid = (
						SELECT fts_rowid FROM conversations
						WHERE source = 'local' AND id = ?
					)`, [a.conversationId]), await this.run(e, `INSERT INTO conversation_fts (rowid, title, body, branches)
					 SELECT fts_rowid, ?, ?, ? FROM conversations
					 WHERE source = 'local' AND id = ?`, [a.title, a.body, a.branches, a.conversationId]);
        await this.run(e, `DELETE FROM conversation_search_candidates
				 WHERE id IN (
					SELECT id FROM conversation_search_candidates
					ORDER BY updated_at DESC, id
					LIMIT -1 OFFSET ?
				 )`, [this.effectiveConversationCap]), await this.pruneToRecencyCap(e), this.throwIfSourceDatabaseInvalidated(), await this.run(e, "COMMIT");
      } catch (a) {
        throw await this.run(e, "ROLLBACK").catch(() => {}), a;
      }
    }
    async deleteConversationBatch(e, t) {
      await this.applyBatchWithFullRecovery(e, () => this.runInTransaction(e, () => this.deleteConversationRows(e, t)));
    }
    async applyBatchWithFullRecovery(e, t) {
      try {
        await t(), await this.maintainIndexAfterBatch(e);
      } catch (n) {
        if (!(n instanceof Error && n.message.includes("SQLITE_FULL"))) throw n;
        if (this.databaseFullPruneCount >= lv) throw this.logService.error(`[ConversationSearchIndex] index still full after ${this.databaseFullPruneCount} prunes since startup; leaving it full`, n), n;
        this.databaseFullPruneCount++, this.logService.warn(`[ConversationSearchIndex] index full; shrinking the conversation cap before retry ${this.databaseFullPruneCount} since startup`, n), await this.recoverFromFullDatabase(e), this.throwIfSourceDatabaseInvalidated(), await t(), await this.maintainIndexAfterBatch(e);
      }
    }
    async maintainIndexAfterBatch(e) {
      await this.run(e, "PRAGMA incremental_vacuum(128)"), await this.run(e, `INSERT INTO conversation_fts(conversation_fts, rank)
			 VALUES('merge', 64)`);
    }