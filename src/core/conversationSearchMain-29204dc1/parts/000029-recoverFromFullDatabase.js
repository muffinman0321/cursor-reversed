async recoverFromFullDatabase(e) {
      this.throwIfSourceDatabaseInvalidated();
      const t = await this.get(e, "SELECT COUNT(*) AS count FROM conversations"),
        n = B(t) && typeof t.count == "number" ? t.count : 0,
        a = Math.min(Math.max(n - p1, f1), this.effectiveConversationCap),
        s = n > a ? a : Math.max(n - p1, 0);
      await this.run(e, `PRAGMA max_page_count = ${Math.floor(Ji * 1.1)}`);
      try {
        this.throwIfSourceDatabaseInvalidated(), await this.runInTransaction(e, async () => {
          await this.run(e, `UPDATE conversation_search_settings
					 SET effective_conversation_cap = ?
					 WHERE id = 1`, [a]), this.throwIfSourceDatabaseInvalidated();
        }), this.effectiveConversationCap = a;
        let r = Math.max(0, n - s);
        for (; r > 0 && !this.disposed && this.recoveryState.kind !== "failed";) {
          const o = Math.min(r, ov);
          await this.pruneOldestConversations(e, o), r -= o;
        }
        this.throwIfSourceDatabaseInvalidated(), await this.run(e, "PRAGMA wal_checkpoint(TRUNCATE)"), await this.run(e, "PRAGMA incremental_vacuum");
      } finally {
        await this.run(e, `PRAGMA max_page_count = ${Ji}`).catch(() => {});
      }
    }
    async pruneOldestConversations(e, t) {
      this.throwIfSourceDatabaseInvalidated(), await this.runInTransaction(e, async () => {
        await this.run(e, `DELETE FROM conversation_search_candidates
				 WHERE id IN (
					SELECT id FROM conversations
					WHERE source = 'local'
					  AND fts_rowid IN (
						SELECT fts_rowid FROM conversations
						ORDER BY updated_at, source, scope, id
						LIMIT ?
					  )
				 )`, [t]), await this.run(e, `DELETE FROM conversation_fts
				 WHERE rowid IN (
					SELECT fts_rowid FROM conversations
					ORDER BY updated_at, source, scope, id
					LIMIT ?
				 )`, [t]), await this.run(e, `DELETE FROM conversations
				 WHERE fts_rowid IN (
					SELECT fts_rowid FROM conversations
					ORDER BY updated_at, source, scope, id
					LIMIT ?
				 )`, [t]), this.throwIfSourceDatabaseInvalidated();
      });
    }
    async deleteConversationRows(e, t) {
      for (const n of t) await this.run(e, `DELETE FROM conversation_fts WHERE rowid = (
					SELECT fts_rowid FROM conversations
					WHERE source = 'local' AND id = ?
				)`, [n]), await this.run(e, `DELETE FROM conversations
				 WHERE source = 'local' AND id = ?`, [n]), await this.run(e, "DELETE FROM conversation_search_candidates WHERE id = ?", [n]);
    }
    async pruneToRecencyCap(e) {
      await this.run(e, `DELETE FROM conversation_fts
			 WHERE rowid IN (
				SELECT fts_rowid FROM conversations
				ORDER BY updated_at DESC, source, scope, id
				LIMIT -1 OFFSET ?
			 )`, [this.effectiveConversationCap]), await this.run(e, `DELETE FROM conversations
			 WHERE fts_rowid IN (
				SELECT fts_rowid FROM conversations
				ORDER BY updated_at DESC, source, scope, id
				LIMIT -1 OFFSET ?
			 )`, [this.effectiveConversationCap]);
    }
    async waitForForegroundSearches() {
      for (; !this.disposed && this.pendingSearches > 0;) await ct(5);
    }
    async getOrOpenSourceDatabase() {
      return this.sourceDatabase !== void 0 ? this.sourceDatabase : this.enqueueSourceDerivedBatch(async () => (this.sourceDatabase ??= await this.openSourceDatabaseWithContext(), this.sourceDatabase));
    }
    enqueueSourceDerivedBatch(e) {
      const t = this.sourceBatchTail.then(async () => {
        this.throwIfSourceDatabaseInvalidated();
        try {
          return await e();
        } catch (n) {
          throw n instanceof Tt && (await this.recordSourceDatabaseFailure(n)), n;
        }
      });
      return this.sourceBatchTail = t.then(() => {}, () => {}), t;
    }
    enqueueSerializedIndexWork(e) {
      const n = (async () => (await this.operationTail.catch(() => {}), e()))();
      return this.operationTail = n.then(() => {}, () => {}), n;
    }
    enqueueSearchOperation(e) {
      const t = this.readIndexDatabase;
      if (t === void 0) return Promise.reject(new Error("Conversation search read index is unavailable"));
      const a = (async () => (await this.searchTail.catch(() => {}), e(t)))();
      return this.searchTail = a.then(() => {}, () => {}), a;
    }
    enqueueIndexOperation(e) {
      return this.enqueueSerializedIndexWork(async () => {
        if (this.indexDatabase === void 0) throw new Error("Conversation search index is unavailable");
        try {
          return await e(this.indexDatabase);
        } catch (t) {
          throw dn(t) && this.scheduleCorruptionRebuild(), t;
        }
      });
    }
    scheduleCorruptionRebuild() {
      if (!(this.disposed || this.recoveryState.kind === "failed")) {
        if (this.recoveryState.kind === "retryScheduled") {
          this.scheduleCorruptionRecoveryRetry("rebuild", this.recoveryState.attempts);
          return;
        }
        this.recoveryState.kind === "idle" && (this.recoveryState = {
          kind: "rebuilding",
          attempts: 1
        }, this.requestReconcileInBackground());
      }
    }
    scheduleCorruptionRecoveryRetry(e, t) {
      if (this.disposed) return;
      if (t >= rv) {
        this.recoveryState = {
          kind: "failed",
          cause: "index",
          searchable: e === "reconcile" && this.readIndexDatabase !== void 0
        };
        return;
      }
      let n;
      if (this.recoveryState.kind === "retryScheduled") {
        if (n = this.recoveryState.completion, this.recoveryState.action === "rebuild" || this.recoveryState.action === e) return;
        clearTimeout(this.recoveryState.timer);
      } else n = new rm(), n.p.catch(() => {});
      const a = sv * 2 ** (t - 1),
        s = {
          kind: "retryScheduled",
          action: e,
          attempts: t,
          completion: n,
          timer: setTimeout(() => {
            this.recoveryState !== s || this.disposed || (this.recoveryState = e === "rebuild" ? {
              kind: "rebuilding",
              attempts: t + 1
            } : {
              kind: "reconciling",
              attempts: t + 1
            }, this.requestReconcile().then(() => n.complete(), r => {
              n.error(r), this.logService.error("[ConversationSearchIndex] corruption recovery failed", r);
            }));
          }, a)
        };
      this.recoveryState = s;
    }
    isActiveRecoveryState(e) {
      return e.kind === "rebuilding" || e.kind === "reconciling";
    }
    isRecoveryFailed() {
      return this.recoveryState.kind === "failed";
    }
    cancelCorruptionRecoveryRetry() {
      this.recoveryState.kind === "retryScheduled" && (clearTimeout(this.recoveryState.timer), this.recoveryState.completion.complete());
    }
    isSourceDatabaseUnavailable() {
      return this.recoveryState.kind === "failed" && this.recoveryState.cause === "source";
    }
    async recordSourceDatabaseFailure(e) {
      if (this.isSourceDatabaseUnavailable() || !dn(e.cause)) return;
      this.recoveryFailureCountByPhase.source_database += 1;
      const t = this.recoveryState.kind === "idle" || this.recoveryState.kind === "reconciling" || this.recoveryState.kind === "retryScheduled" && this.recoveryState.action === "reconcile";
      this.cancelCorruptionRecoveryRetry(), this.recoveryState = {
        kind: "failed",
        cause: "source",
        searchable: t
      }, this.pendingDirtyConversations.clear(), this.cancelDirtyFlushTimer();
      const n = this.sourceDatabase;
      this.sourceDatabase = void 0, await this.closeDatabase(n);
    }
    throwIfSourceDatabaseInvalidated() {
      if (this.isSourceDatabaseUnavailable()) throw new Tt(new Error("Conversation search source database was invalidated"));
    }
    async rebuildCorruptIndex() {
      await this.enqueueSourceDerivedBatch(async () => {
        this.corruptionRebuildCount += 1, this.readIndexDatabase !== void 0 && this.orphanedIndexHandles.push(this.readIndexDatabase), this.readIndexDatabase = void 0, this.indexDatabase !== void 0 && this.orphanedIndexHandles.push(this.indexDatabase), this.indexDatabase = void 0, await this.searchTail.catch(() => {}), await this.enqueueSerializedIndexWork(async () => {
          for (; this.orphanedIndexHandles.length > 0;) {
            const e = this.orphanedIndexHandles[0];
            if (e === void 0) break;
            await this.closeDatabaseForRecovery(e), this.orphanedIndexHandles.shift();
          }
          await this.removeIndexFiles(), this.indexDatabase = await this.openIndexDatabase(), await this.configureIndexDatabase(this.indexDatabase), this.readIndexDatabase = await this.openReadOnlyIndexDatabase(), this.resetEmitter.fire();
        });
      });
    }
    async openSourceDatabaseWithContext() {
      try {
        return await this.openSourceDatabase();
      } catch (e) {
        throw this.asSourceDatabaseError(e);
      }
    }
    async openSourceDatabase() {
      try {
        await Gt.promises.access(this.sourceDatabasePath, Gt.constants.R_OK);
      } catch {
        return;
      }
      const e = await import("@vscode/sqlite3"),
        t = await this.openDatabase(e.default.Database, this.sourceDatabasePath, e.default.OPEN_READONLY);
      try {
        return await this.run(t, `PRAGMA busy_timeout = ${av}`), t;
      } catch (n) {
        throw await this.closeDatabase(t), n;
      }
    }
    async openIndexDatabase() {
      const e = await import("@vscode/sqlite3");
      return this.openDatabase(e.default.Database, this.indexDatabasePath, e.default.OPEN_READWRITE | e.default.OPEN_CREATE);
    }
    async openReadOnlyIndexDatabase() {
      const e = await import("@vscode/sqlite3"),
        t = await this.openDatabase(e.default.Database, this.indexDatabasePath, e.default.OPEN_READONLY);
      try {
        return await this.run(t, "PRAGMA busy_timeout = 3000"), t;
      } catch (n) {
        throw await this.closeDatabase(t), n;
      }
    }
    async openDatabase(e, t, n) {
      return new Promise((a, s) => {
        const r = new e(t, n, o => {
          o !== null ? s(o) : a(r);
        });
      });
    }
    async configureIndexDatabase(e) {
      await this.run(e, "PRAGMA journal_mode = WAL"), await this.run(e, "PRAGMA synchronous = NORMAL"), await this.run(e, "PRAGMA busy_timeout = 3000"), await this.run(e, "PRAGMA temp_store = MEMORY"), await this.run(e, "PRAGMA wal_autocheckpoint = 512"), await this.run(e, "PRAGMA journal_size_limit = 16777216"), await this.run(e, "PRAGMA auto_vacuum = INCREMENTAL"), await this.run(e, `PRAGMA max_page_count = ${Ji}`);
      const t = await this.get(e, "PRAGMA user_version");
      if ((B(t) && typeof t.user_version == "number" ? t.user_version : 0) !== h1) {
        await this.run(e, "VACUUM"), await this.run(e, "BEGIN IMMEDIATE");
        try {
          await this.run(e, "DROP TABLE IF EXISTS conversation_fts"), await this.run(e, "DROP TABLE IF EXISTS conversation_search_candidates"), await this.run(e, "DROP TABLE IF EXISTS conversation_search_reconciliation"), await this.run(e, "DROP TABLE IF EXISTS conversation_search_settings"), await this.run(e, "DROP TABLE IF EXISTS conversations"), await this.run(e, `CREATE TABLE conversations (
						fts_rowid INTEGER PRIMARY KEY,
						source TEXT NOT NULL CHECK (source IN ('local', 'cloud-cache')),
						scope TEXT NOT NULL,
						id TEXT NOT NULL,
						title TEXT NOT NULL,
						branches TEXT NOT NULL,
						updated_at INTEGER NOT NULL,
						is_archived INTEGER NOT NULL,
						root_fingerprint TEXT,
						cache_fingerprint TEXT,
						UNIQUE(source, scope, id),
						CHECK (
							(
								source = 'local'
								AND scope = ''
								AND root_fingerprint IS NOT NULL
								AND cache_fingerprint IS NULL
							)
							OR (
								source = 'cloud-cache'
								AND scope <> ''
								AND root_fingerprint IS NULL
							)
						)
					 )`), await this.run(e, `CREATE INDEX conversations_recency
					 ON conversations(updated_at DESC, source, scope, id)`), await this.run(e, `CREATE TABLE conversation_search_candidates (
						id TEXT PRIMARY KEY,
						updated_at INTEGER NOT NULL
					 )`), await this.run(e, `CREATE INDEX conversation_search_candidates_recency
					 ON conversation_search_candidates(updated_at DESC, id)`), await this.run(e, `CREATE TABLE conversation_search_reconciliation (
						id INTEGER PRIMARY KEY CHECK (id = 1),
						cursor TEXT NOT NULL,
						in_progress INTEGER NOT NULL
					 )`), await this.run(e, `INSERT INTO conversation_search_reconciliation (id, cursor, in_progress)
					 VALUES (1, '', 0)`), await this.run(e, `CREATE VIRTUAL TABLE conversation_fts USING fts5(
						title,
						body,
						branches,
						tokenize = 'unicode61 remove_diacritics 2',
						prefix = '2 3'
					 )`), await this.run(e, `PRAGMA user_version = ${h1}`), await this.run(e, "COMMIT");
        } catch (s) {
          throw await this.run(e, "ROLLBACK").catch(() => {}), s;
        }
      }
      await this.run(e, `CREATE TABLE IF NOT EXISTS conversation_search_settings (
				id INTEGER PRIMARY KEY CHECK (id = 1),
				effective_conversation_cap INTEGER NOT NULL
			 )`), await this.run(e, `INSERT OR IGNORE INTO conversation_search_settings (id, effective_conversation_cap)
			 VALUES (1, ?)`, [dt]);
      const a = await this.get(e, "SELECT effective_conversation_cap FROM conversation_search_settings WHERE id = 1");
      this.effectiveConversationCap = B(a) && typeof a.effective_conversation_cap == "number" ? Math.min(Math.max(a.effective_conversation_cap, f1), dt) : dt;
    }
    async removeIndexFiles() {
      await Promise.all([this.indexDatabasePath, `${this.indexDatabasePath}-wal`, `${this.indexDatabasePath}-shm`].map(e => Gt.promises.rm(e, {
        force: !0
      })));
    }
    async closeDatabase(e) {
      e !== void 0 && (await new Promise(t => e.close(() => t())));
    }
    async closeDatabaseForRecovery(e) {
      e !== void 0 && (await new Promise((t, n) => {
        e.close(a => {
          a !== null ? n(a) : t();
        });
      }));
    }
    classifyDatabaseError(e, t) {
      return e === this.sourceDatabase ? this.asSourceDatabaseError(t) : t;
    }
    asSourceDatabaseError(e) {
      return e instanceof Tt ? e : new Tt(e);
    }
    async runInTransaction(e, t) {
      await this.run(e, "BEGIN IMMEDIATE");
      try {
        const n = await t();
        return await this.run(e, "COMMIT"), n;
      } catch (n) {
        throw await this.run(e, "ROLLBACK").catch(() => {}), n;
      }
    }
    async run(e, t, n = []) {
      await new Promise((a, s) => {
        e.run(t, n, r => {
          r !== null ? s(this.classifyDatabaseError(e, r)) : a();
        });
      });
    }
    async all(e, t, n = []) {
      return new Promise((a, s) => {
        e.all(t, n, (r, o) => {
          r !== null ? s(this.classifyDatabaseError(e, r)) : a(o);
        });
      });
    }
    async get(e, t, n = []) {
      return new Promise((a, s) => {
        e.get(t, n, (r, o) => {
          r !== null ? s(this.classifyDatabaseError(e, r)) : a(o);
        });
      });
    }