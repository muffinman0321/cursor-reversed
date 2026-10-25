const oi = Object.freeze({
        policy: "recover",
        startJitterMs: 3e4,
        probeBaseMs: 3e5,
        probeMaxMs: 36e5,
        rememberedMountsMax: 16
      }),
      ai = 36e5,
      di = 864e5,
      li = {
        kind: "never-started"
      };
    function ci(e) {
      const t = e.attempts ?? 0;
      return {
        kind: "down",
        reason: e.reason,
        since: e.since,
        attempts: t,
        nextProbeAtMs: ui({
          since: e.since,
          attempts: t,
          retryAfterMs: e.retryAfterMs,
          config: e.config,
          random: e.random
        })
      };
    }
    function hi(e) {
      return "down" !== e.previous.kind ? e.previous : ci({
        reason: e.previous.reason,
        since: e.now,
        attempts: e.previous.attempts + 1,
        config: e.config,
        random: e.random
      });
    }
    function ui(e) {
      const t = e.config ?? oi,
        i = Math.max(1, t.probeBaseMs),
        s = Math.max(i, t.probeMaxMs),
        n = Math.max(0, Math.floor(e.attempts)),
        r = Math.min(i * 2 ** n, s),
        o = void 0 !== e.retryAfterMs ? Math.min(di, Math.max(0, Math.floor(e.retryAfterMs))) : void 0;
      var a;
      const d = (void 0 !== o ? Math.max(r, o) : r) * (.8 + 2 * (a = (e.random ?? Math.random)(), Number.isFinite(a) ? Math.min(Math.max(a, 0), 1) : 0) * .2);
      let l = Math.max(1, Math.floor(d));
      return void 0 !== o && (l = Math.max(l, o)), e.since + l;
    }
    function mi(e) {
      return "extension_deactivate" === e ? "extension_deactivate" : "gate_off" === e || e.startsWith("gate_off:") ? "gate_off" : "server_disabled";
    }
    function fi(e) {
      switch (e.phase.kind) {
        case "starting":
        case "stopping":
          return "none";
        case "down":
          {
            if ("extension_deactivate" === e.phase.reason) return "none";
            const t = e.config ?? oi;
            if ("disabled" === e.gateState && "server_disabled" === e.phase.reason) return "stand-down";
            if ("latch" === t.policy) return "none";
            if ("disabled" === e.gateState) return "none";
            if ("gate_off" === e.phase.reason) return "enabled" === e.gateState ? "start" : "none";
            if ("enabled" === e.gateState && "disabled" === e.previousGateState) return "start";
            if ("gate_change" === (e.trigger ?? "gate_change") && "enabled" !== e.gateState) return "none";
            return (e.now ?? 0) >= e.phase.nextProbeAtMs ? "start" : "none";
          }
        case "never-started":
          return "enabled" === e.gateState ? "start" : "none";
        case "up":
          return "disabled" === e.gateState ? "stand-down" : "none";
        default:
          return e.phase;
      }
    }
    function pi(e) {
      return "start" === e.action || ("down" !== e.phase?.kind || "gate_off" !== e.phase.reason || "down" !== e.fromPhase?.kind || "gate_off" === e.fromPhase.reason) && "unknown" === e.gateState && "latch" !== e.policy && "gate_change" === (e.trigger ?? "gate_change");
    }
    function gi(e) {
      return "disabled" === e.gateState || "stopping" !== e.phase.kind && ("down" !== e.phase.kind || "extension_deactivate" !== e.phase.reason) && ("down" !== e.phase.kind || "server_disabled" !== e.phase.reason) && (!e.coreReady || void 0 === e.gateState);
    }
    function yi(e) {
      if ("down" !== e.fromPhase.kind) return 0;
      const t = e.jitterMs ?? 3e4;
      if (t <= 0) return 0;
      const i = (e.random ?? Math.random)(),
        s = Number.isFinite(i) ? Math.min(Math.max(i, 0), 1) : 0;
      return Math.floor(s * t);
    }
    function vi(e) {
      return "down" !== e.kind ? "start" : "gate_off" === e.reason ? "recovered_gate_change" : "recovered_server_disabled";
    }
    function Mi(e) {
      return "server_disabled" !== e.reason || void 0 === e.previousDownAttempts ? 0 : e.previousDownAttempts + 1;
    }
    function Si(e) {
      const t = Math.max(0, e.max ?? 16),
        i = [],
        s = new Set(),
        n = [...[...e.mounts].reverse(), ...(e.remembered ?? [])];
      for (const e of n) {
        if (i.length >= t) break;
        "self" !== e.mountKind && "peer" !== e.mountKind && "share" !== e.mountKind || s.has(e.mountKey) || (s.add(e.mountKey), i.push(e));
      }
      return i;
    }
    function wi(e) {
      return e.slice().reverse();
    }
    function Pi(e, t) {
      return wi(e).slice(t).reverse();
    }
    function bi(e) {
      const t = new Set();
      for (const i of e.pending) t.add(i.mountKey);
      const i = [],
        s = new Map();
      for (const n of e.live) s.set(n.mountKey, n), t.has(n.mountKey) || i.push(n);
      return Si({
        mounts: i,
        remembered: (e.replayComplete ? e.pending.filter(e => s.has(e.mountKey)) : e.pending).map(e => s.get(e.mountKey) ?? e),
        max: e.max
      });
    }
    function Ri(e) {
      switch (e.mountKind) {
        case "self":
          return {
            kind: "self",
            agentId: e.remoteTarget.agentId
          };
        case "peer":
          return {
            kind: "peer",
            agentId: e.remoteTarget.agentId,
            ...(void 0 !== e.alias ? {
              alias: e.alias
            } : {}),
            ...(!0 === e.isProjectStore ? {
              isProjectStore: !0
            } : {})
          };
        case "share":
          return {
            kind: "share",
            shareId: e.remoteTarget.shareId,
            ...(void 0 !== e.alias ? {
              alias: e.alias
            } : {})
          };
        default:
          return;
      }
    }
    function ki(e) {
      if ("latch" !== (e.config ?? oi).policy && "down" === e.phase.kind && "extension_deactivate" !== e.phase.reason && "gate_off" !== e.phase.reason) return Math.max(0, e.phase.nextProbeAtMs - e.now);
    }
    function Ii(e) {
      const t = ki(e);
      return void 0 !== t && t > 0;
    }
    function _i(e) {
      if ("probe_timer" === e.trigger) return !1;
      const t = ki(e);
      return void 0 !== t && t <= 0;
    }
    function Ei(e) {
      const t = ki(e);
      return void 0 !== t && t <= 0 ? "probe_timer" : e.trigger;
    }
    function Ci(e) {
      return fi({
        phase: e.stoodDownForSession ? ci({
          reason: "gate_off",
          since: 0
        }) : e.coreUp ? {
          kind: "up"
        } : li,
        gateState: e.gateState
      });
    }
    function xi(e) {
      return "down" === e.kind && ("gate_off" === e.reason || "server_disabled" === e.reason);
    }
    function Ai(e) {
      if ("down" === e.phase.kind && "server_disabled" === e.phase.reason && "gate_off" === e.downReason) return ci({
        reason: "gate_off",
        since: e.now,
        attempts: Mi({
          reason: e.downReason,
          previousDownAttempts: e.previousDownAttempts
        }),
        retryAfterMs: e.retryAfterMs,
        config: e.config
      });
    }
    function Ti(e) {
      return "stopping" === e.kind || "down" === e.kind;
    }
    function Di(e) {
      switch (e.kind) {
        case "never-started":
        case "starting":
        case "up":
          return e.kind;
        case "stopping":
          return "stopping";
        case "down":
          return "down";
        default:
          return e;
      }
    }
    function Fi(e) {
      return `${Di(e.from)} -> ${Di(e.to)} (${e.reason})`;
    }
    const Ni = BigInt(1e6);
    function Li(e, t) {
      return "all" === e || "posix" === e && "win32" !== t;
    }
    function Oi(e) {
      return Li(e.mode, e.platform) ? function (e) {
        const t = e.recorded,
          i = e.live;
        if (!e.synced || void 0 === t || 1 !== i.nlink || void 0 === i.mtimeNs || void 0 === i.ctimeNs || void 0 === i.inoNs || void 0 === i.devNs) return !1;
        if (void 0 !== e.indexSize && e.indexSize !== t.size) return !1;
        if (i.size !== t.size || i.mtimeNs !== t.mtimeNs || i.ctimeNs !== t.ctimeNs || i.inoNs !== t.ino || i.devNs !== t.dev) return !1;
        const s = Number.isFinite(e.racyMarginMs) ? e.racyMarginMs : 0,
          n = Number(i.ctimeNs / Ni);
        return t.recordedMs - n >= s;
      }(e) ? {
        action: "skip"
      } : {
        action: "hash"
      } : {
        action: "off"
      };
    }
    function Bi(e) {
      if (null === e.stat_size || null === e.stat_mtime_ns || null === e.stat_ctime_ns || null === e.stat_ino || null === e.stat_dev || null === e.stat_recorded_ms) return;
      if (!Number.isSafeInteger(e.stat_size) || e.stat_size < 0) return;
      if (!Number.isSafeInteger(e.stat_recorded_ms)) return;
      const t = $i(e.stat_mtime_ns),
        i = $i(e.stat_ctime_ns),
        s = $i(e.stat_ino),
        n = $i(e.stat_dev);
      return void 0 !== t && void 0 !== i && void 0 !== s && void 0 !== n ? {
        size: e.stat_size,
        mtimeNs: t,
        ctimeNs: i,
        ino: s,
        dev: n,
        recordedMs: e.stat_recorded_ms
      } : void 0;
    }
    function $i(e) {
      if (/^\d+$/.test(e)) return BigInt(e);
    }
    function Ui(e) {
      if (!Number.isSafeInteger(e.expectedSize) || e.expectedSize < 0) return;
      let t;
      try {
        t = u.lstatSync(e.absPath, {
          bigint: !0
        });
      } catch {
        return;
      }
      return t.isSymbolicLink() || !t.isFile() || t.size !== BigInt(e.expectedSize) || void 0 !== e.expectedIno && t.ino !== e.expectedIno || void 0 !== e.expectedDev && t.dev !== e.expectedDev ? void 0 : {
        size: e.expectedSize,
        mtimeNs: t.mtimeNs,
        ctimeNs: t.ctimeNs,
        ino: t.ino,
        dev: t.dev,
        recordedMs: e.recordedMs
      };
    }
    const Wi = "deletion_armed",
      zi = "files_root_dev",
      qi = "files_root_ino",
      Ki = "files_root_birthtime_ms",
      ji = "tombstone_cursor_ms",
      Hi = "last_complete_round_ms",
      Gi = "last_listing_applied_ms",
      Vi = "index_created_ms",
      Ji = "root_id",
      Qi = "store_id",
      Xi = "origin_store_id",
      Yi = "tombstone_rounds_since_include",
      Zi = "tombstone_last_include_ms",
      es = "remote_version",
      ts = "remote_version_listed_ms";
    class is extends Error {
      constructor(e, t) {
        super(t), this.code = e, this.name = "LocalIndexError";
      }
    }
    const ss = new Map();
    class ns {
      constructor(e, t) {
        this.indexPath = e, this.core = t, this.closed = !1;
      }
      static open(e, t) {
        const i = f.resolve(e),
          s = ss.get(i);
        if (void 0 !== s) return ns.attach(s, !0 === t.statSchemaEnabled);
        const n = os.openNew(i, t);
        try {
          return ns.attach(n, !0 === t.statSchemaEnabled);
        } catch (e) {
          throw n.abandon(), e;
        }
      }
      close() {
        this.closed || (this.closed = !0, this.core.release(this));
      }
      isClosed() {
        return this.closed;
      }
      setStatSchemaEnabled(e) {
        this.closed || this.core.setVote(this, e);
      }
      getFile(e) {
        return this.withCore(t => t.getFile(e));
      }
      listFiles() {
        return this.withCore(e => e.listFiles());
      }
      hasLiveDescendantFiles(e) {
        return this.withCore(t => t.hasLiveDescendantFiles(e));
      }
      hasLiveFilesUnder(e) {
        return this.withCore(t => t.hasLiveFilesUnder(e));
      }
      upsertFile(e) {
        this.withCore(t => t.upsertFile(e));
      }
      listPendingDeletes() {
        return this.withCore(e => e.listPendingDeletes());
      }
      hasPendingDelete(e) {
        return this.withCore(t => t.hasPendingDelete(e));
      }
      hasPendingDeletesUnder(e) {
        return this.withCore(t => t.hasPendingDeletesUnder(e));
      }
      upsertPendingDelete(e) {
        this.withCore(t => t.upsertPendingDelete(e));
      }
      removePendingDelete(e) {
        return this.withCore(t => t.removePendingDelete(e));
      }
      listPendingRmdirs() {
        return this.withCore(e => e.listPendingRmdirs());
      }
      hasPendingRmdir(e) {
        return this.withCore(t => t.hasPendingRmdir(e));
      }
      upsertPendingRmdir(e) {
        this.withCore(t => t.upsertPendingRmdir(e));
      }
      removePendingRmdir(e) {
        return this.withCore(t => t.removePendingRmdir(e));
      }
      clearPendingDeletes() {
        return this.withCore(e => e.clearPendingDeletes());
      }
      disarmDeletionAndClearPending() {
        return this.withCore(e => e.disarmDeletionAndClearPending());
      }
      bindRootId(e) {
        return this.withCore(t => t.bindRootId(e));
      }
      armDeletionWithIdentity(e) {
        this.withCore(t => t.armDeletionWithIdentity(e));
      }
      noteFilesRootVolumeRenumber(e) {
        this.withCore(t => t.noteFilesRootVolumeRenumber(e));
      }
      deleteFile(e) {
        return this.withCore(t => t.deleteFile(e));
      }
      clearRecordedStat(e) {
        this.withCore(t => t.clearRecordedStat(e));
      }
      getMeta(e) {
        return this.withCore(t => t.getMeta(e));
      }
      setMeta(e) {
        this.withCore(t => t.setMeta(e));
      }
      deleteMeta(e) {
        return this.withCore(t => t.deleteMeta(e));
      }
      static attach(e, t) {
        const i = new ns(e.indexPath, e);
        return e.register(i, t), ss.set(e.indexPath, e), i;
      }
      assertOpen() {
        if (this.closed) throw new is("closed", "agent store local index is closed");
      }
      withCore(e) {
        return this.assertOpen(), e(this.core);
      }
    }
    function rs(e) {
      if (void 0 !== e && Number.isFinite(e) && !(e <= 0)) return String(Math.trunc(e));
    }
    class os {
      static openNew(e, t) {
        let i;
        (0, bt.rs)(e), (0, bt.Ew)(f.dirname(e)), (0, bt.rs)(e);
        try {
          const t = u.statSync(e).mtimeMs;
          Number.isFinite(t) && t > 0 && (i = Math.floor(t));
        } catch {}
        const s = Ct(e, 384);
        let n, r;
        try {
          return n = new t.sqlite(s.sqlitePath), s.verifyOpenedInode(), ps(e), r = new os(e, n, s), n = void 0, r.migrate(i), r;
        } catch (e) {
          throw void 0 !== r ? r.abandon() : (n?.close(), s.close()), e;
        }
      }
      constructor(e, t, i) {
        this.indexPath = e, this.db = t, this.connectionClosed = !1, this.statSchemaEnabled = !1, this.leases = new Set(), this.votes = new Map(), this.opened = i;
      }
      register(e, t) {
        this.leases.add(e), this.votes.set(e, t);
        try {
          this.applyVotes(), 1 === this.leases.size && this.restrictFileModes();
        } catch (t) {
          if (this.leases.delete(e), this.votes.delete(e), this.leases.size > 0) try {
            this.applyVotes();
          } catch {}
          throw t;
        }
      }
      setVote(e, t) {
        if (!this.leases.has(e)) return;
        const i = !0 === this.votes.get(e);
        this.votes.set(e, t);
        try {
          this.applyVotes();
        } catch (t) {
          this.votes.set(e, i);
          try {
            this.applyVotes();
          } catch {}
          throw t;
        }
      }
      release(e) {
        this.leases.delete(e) && (this.votes.delete(e), 0 !== this.leases.size ? this.applyVotes() : this.closeConnection());
      }
      abandon() {
        this.leases.clear(), this.votes.clear(), this.closeConnection();
      }
      applyVotes() {
        let e = !1;
        if (this.votes.size > 0) {
          e = !0;
          for (const t of this.votes.values()) if (!t) {
            e = !1;
            break;
          }
        }
        this.applyStatSchema(e);
      }
      closeConnection() {
        if (!this.connectionClosed) {
          this.connectionClosed = !0, ss.get(this.indexPath) === this && ss.delete(this.indexPath);
          try {
            this.db.close();
          } finally {
            this.opened?.close(), this.opened = void 0;
          }
        }
      }
      getFile(e) {
        const t = this.db.prepare(`SELECT ${ds} FROM files WHERE rel_path = ?`).get(e);
        return void 0 === t ? void 0 : ms(t);
      }
      listFiles() {
        return this.db.prepare(`SELECT ${ds} FROM files ORDER BY rel_path ASC`).all().map(ms);
      }
      hasLiveDescendantFiles(e) {
        if ("" === e) return this.hasLiveFilesUnder("");
        const t = fs(e);
        return void 0 !== this.db.prepare("SELECT 1 AS ok FROM files\n         WHERE state != 'tombstoned'\n           AND rel_path >= ? AND rel_path < ?\n         LIMIT 1").get(t.start, t.end);
      }
      hasLiveFilesUnder(e) {
        if ("" === e) {
          return void 0 !== this.db.prepare("SELECT 1 AS ok FROM files WHERE state != 'tombstoned' LIMIT 1").get();
        }
        const t = fs(e);
        return void 0 !== this.db.prepare("SELECT 1 AS ok FROM files\n         WHERE state != 'tombstoned'\n           AND (rel_path = ? OR (rel_path >= ? AND rel_path < ?))\n         LIMIT 1").get(e, t.start, t.end);
      }
      upsertFile(e) {
        const t = e.state ?? "live",
          i = "tombstoned" === t ? e.tombstoneEtag : null,
          s = "tombstoned" === t ? e.deletedAtMs : null,
          n = "tombstoned" !== t && this.statSchemaEnabled ? e.recordedStat : void 0,
          r = this.statSchemaEnabled ? `stat_size = ${hs},\n          stat_mtime_ns = ${us("stat_mtime_ns")},\n          stat_ctime_ns = ${us("stat_ctime_ns")},\n          stat_ino = ${us("stat_ino")},\n          stat_dev = ${us("stat_dev")},\n          stat_recorded_ms = ${us("stat_recorded_ms")}` : "stat_size = NULL,\n          stat_mtime_ns = NULL,\n          stat_ctime_ns = NULL,\n          stat_ino = NULL,\n          stat_dev = NULL,\n          stat_recorded_ms = NULL";
        this.db.prepare(`\n        INSERT INTO files (\n          rel_path,\n          last_synced_sha,\n          last_seen_etag,\n          size,\n          last_synced_ms,\n          direction,\n          state,\n          tombstone_etag,\n          deleted_at_ms,\n          stat_size,\n          stat_mtime_ns,\n          stat_ctime_ns,\n          stat_ino,\n          stat_dev,\n          stat_recorded_ms\n        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n        ON CONFLICT(rel_path) DO UPDATE SET\n          last_synced_sha = excluded.last_synced_sha,\n          last_seen_etag = excluded.last_seen_etag,\n          size = excluded.size,\n          last_synced_ms = excluded.last_synced_ms,\n          direction = excluded.direction,\n          state = excluded.state,\n          tombstone_etag = excluded.tombstone_etag,\n          deleted_at_ms = excluded.deleted_at_ms,\n          ${r}\n      `).run(e.relPath, e.lastSyncedSha, e.lastSeenEtag ?? null, e.size, e.lastSyncedMs, e.direction, t, i ?? null, s ?? null, n?.size ?? null, void 0 === n ? null : n.mtimeNs.toString(), void 0 === n ? null : n.ctimeNs.toString(), void 0 === n ? null : n.ino.toString(), void 0 === n ? null : n.dev.toString(), n?.recordedMs ?? null), this.restrictFileModes();
      }
      listPendingDeletes() {
        return this.db.prepare("SELECT rel_path, base_etag, requested_at_ms, mutation_id FROM pending_deletes ORDER BY rel_path ASC").all().map(e => ({
          relPath: e.rel_path,
          baseEtag: e.base_etag,
          requestedAtMs: e.requested_at_ms,
          mutationId: e.mutation_id ?? void 0
        }));
      }
      hasPendingDelete(e) {
        return void 0 !== this.db.prepare("SELECT rel_path FROM pending_deletes WHERE rel_path = ?").get(e);
      }
      hasPendingDeletesUnder(e) {
        if ("" === e) {
          return void 0 !== this.db.prepare("SELECT 1 AS ok FROM pending_deletes LIMIT 1").get();
        }
        const t = fs(e);
        return void 0 !== this.db.prepare("SELECT 1 AS ok FROM pending_deletes\n         WHERE rel_path = ? OR (rel_path >= ? AND rel_path < ?)\n         LIMIT 1").get(e, t.start, t.end);
      }
      upsertPendingDelete(e) {
        this.db.prepare("\n        INSERT INTO pending_deletes (\n          rel_path,\n          base_etag,\n          requested_at_ms,\n          mutation_id\n        ) VALUES (?, ?, ?, ?)\n        ON CONFLICT(rel_path) DO UPDATE SET\n          base_etag = excluded.base_etag,\n          requested_at_ms = excluded.requested_at_ms,\n          mutation_id = excluded.mutation_id\n      ").run(e.relPath, e.baseEtag, e.requestedAtMs, e.mutationId ?? null), this.restrictFileModes();
      }
      removePendingDelete(e) {
        return this.db.prepare("DELETE FROM pending_deletes WHERE rel_path = ?").run(e).changes > 0;
      }
      listPendingRmdirs() {
        return this.db.prepare("SELECT rel_path, requested_at_ms FROM pending_rmdirs ORDER BY (LENGTH(rel_path) - LENGTH(REPLACE(rel_path, '/', ''))) DESC, rel_path ASC").all().map(e => ({
          relPath: e.rel_path,
          requestedAtMs: e.requested_at_ms
        }));
      }
      hasPendingRmdir(e) {
        return void 0 !== this.db.prepare("SELECT rel_path FROM pending_rmdirs WHERE rel_path = ?").get(e);
      }
      upsertPendingRmdir(e) {
        this.db.prepare("\n        INSERT INTO pending_rmdirs (rel_path, requested_at_ms)\n        VALUES (?, ?)\n        ON CONFLICT(rel_path) DO UPDATE SET\n          requested_at_ms = excluded.requested_at_ms\n      ").run(e.relPath, e.requestedAtMs), this.restrictFileModes();
      }
      removePendingRmdir(e) {
        return this.db.prepare("DELETE FROM pending_rmdirs WHERE rel_path = ?").run(e).changes > 0;
      }
      clearPendingDeletes() {
        const e = this.db.prepare("DELETE FROM pending_deletes").run();
        return this.db.prepare("DELETE FROM pending_rmdirs").run(), e.changes;
      }
      disarmDeletionAndClearPending() {
        const e = this.db.transaction(() => this.clearDeletionRights())();
        return this.restrictFileModes(), e;
      }
      clearDeletionRights() {
        return this.db.prepare("\n        INSERT INTO meta (key, value)\n        VALUES (?, ?)\n        ON CONFLICT(key) DO UPDATE SET value = excluded.value\n      ").run(Wi, "0"), this.db.prepare("DELETE FROM meta WHERE key = ?").run(zi), this.db.prepare("DELETE FROM meta WHERE key = ?").run(qi), this.db.prepare("DELETE FROM meta WHERE key = ?").run(Ki), this.db.prepare("DELETE FROM meta WHERE key = ?").run(es), this.db.prepare("DELETE FROM meta WHERE key = ?").run(ts), this.db.prepare("DELETE FROM pending_rmdirs").run(), this.db.prepare("DELETE FROM pending_deletes").run().changes;
      }
      bindRootId(e) {
        const t = this.getMeta(Ji);
        return void 0 === t ? (this.setMeta({
          key: Ji,
          value: e
        }), "adopted") : t === e ? "bound" : (this.db.transaction(() => {
          this.clearDeletionRights(), this.db.prepare("\n          INSERT INTO meta (key, value)\n          VALUES (?, ?)\n          ON CONFLICT(key) DO UPDATE SET value = excluded.value\n        ").run(Ji, e);
        })(), this.restrictFileModes(), "rebound");
      }
      armDeletionWithIdentity(e) {
        const t = rs(e.birthtimeMs);
        this.db.transaction(() => {
          const i = this.db.prepare("\n        INSERT INTO meta (key, value)\n        VALUES (?, ?)\n        ON CONFLICT(key) DO UPDATE SET value = excluded.value\n      ");
          i.run(Wi, "1"), i.run(zi, String(e.dev)), i.run(qi, String(e.ino)), void 0 === t ? this.db.prepare("DELETE FROM meta WHERE key = ?").run(Ki) : i.run(Ki, t);
        })(), this.restrictFileModes();
      }
      noteFilesRootVolumeRenumber(e) {
        const t = rs(e.birthtimeMs);
        if (void 0 === t) throw new RangeError("files root renumber requires a positive finite birthtime");
        this.db.transaction(() => {
          const i = this.db.prepare("\n        INSERT INTO meta (key, value)\n        VALUES (?, ?)\n        ON CONFLICT(key) DO UPDATE SET value = excluded.value\n      ");
          i.run(zi, String(e.dev)), i.run(Ki, t);
        })(), this.restrictFileModes();
      }
      deleteFile(e) {
        const t = this.db.prepare("DELETE FROM files WHERE rel_path = ?").run(e);
        return t.changes > 0 && this.restrictFileModes(), t.changes > 0;
      }
      clearRecordedStat(e) {
        this.db.prepare("UPDATE files SET\n          stat_size = NULL,\n          stat_mtime_ns = NULL,\n          stat_ctime_ns = NULL,\n          stat_ino = NULL,\n          stat_dev = NULL,\n          stat_recorded_ms = NULL\n        WHERE rel_path = ?").run(e).changes > 0 && this.restrictFileModes();
      }
      getMeta(e) {
        const t = this.db.prepare("SELECT value FROM meta WHERE key = ?").get(e);
        return t?.value;
      }
      setMeta(e) {
        this.db.prepare("\n        INSERT INTO meta (key, value)\n        VALUES (?, ?)\n        ON CONFLICT(key) DO UPDATE SET value = excluded.value\n      ").run(e.key, e.value), this.restrictFileModes();
      }
      deleteMeta(e) {
        const t = this.db.prepare("DELETE FROM meta WHERE key = ?").run(e);
        return t.changes > 0 && this.restrictFileModes(), t.changes > 0;
      }
      applyStatSchema(e) {
        if (this.ensureStatColumns(), e) return this.getMeta("schema_version") !== String(5) && this.setMeta({
          key: "schema_version",
          value: String(5)
        }), void (this.statSchemaEnabled = !0);
        const t = this.getMeta("schema_version"),
          i = this.db.prepare(`SELECT 1 AS ok FROM files WHERE ${ls} LIMIT 1`).get();
        t !== String(4) || void 0 !== i ? (this.restrictFileModes(), this.db.transaction(() => {
          void 0 !== i && this.db.exec(cs), t !== String(4) && this.db.prepare("\n            INSERT INTO meta (key, value)\n            VALUES (?, ?)\n            ON CONFLICT(key) DO UPDATE SET value = excluded.value\n          ").run("schema_version", String(4));
        })(), this.statSchemaEnabled = !1) : this.statSchemaEnabled = !1;
      }
      migrate(e) {
        this.db.pragma("journal_mode = WAL"), this.db.pragma("synchronous = NORMAL"), this.db.pragma("busy_timeout = 5000"), this.db.exec("\n      CREATE TABLE IF NOT EXISTS meta (\n        key TEXT PRIMARY KEY,\n        value TEXT NOT NULL\n      );\n    ");
        const t = this.getMeta("schema_version");
        if (void 0 === t) return this.createCurrentSchema(), void this.ensureIndexCreatedMs(e);
        const i = Number(t);
        if (!Number.isInteger(i) || i < 1 || i > 5) throw new is("unsupported_schema_version", `Unsupported agent store index schema version: ${t}`);
        this.createFilesTableIfNeeded(), i < 4 && (this.deleteMeta(es), this.deleteMeta(ts)), i < 2 && this.migrateV1ToV2(), i < 3 && this.migrateV2ToV3(), i < 4 && this.migrateV3ToV4(), this.ensureStatColumns(), this.ensureIndexCreatedMs(e);
      }
      ensureIndexCreatedMs(e) {
        const t = this.getMeta(Vi);
        if (void 0 !== t && "" !== t) {
          const e = Number(t);
          if (Number.isSafeInteger(e) && e > 0) return;
        }
        const i = void 0 !== e && e > 0 ? e : Date.now();
        this.setMeta({
          key: Vi,
          value: String(i)
        });
      }
      createCurrentSchema() {
        this.createFilesTableIfNeeded(), this.createPendingDeletesTableIfNeeded(), this.createPendingRmdirsTableIfNeeded(), this.setMeta({
          key: "schema_version",
          value: String(4)
        });
      }
      createFilesTableIfNeeded() {
        this.db.exec("\n      CREATE TABLE IF NOT EXISTS files (\n        rel_path TEXT PRIMARY KEY,\n        last_synced_sha TEXT NOT NULL,\n        last_seen_etag TEXT,\n        size INTEGER NOT NULL,\n        last_synced_ms INTEGER NOT NULL,\n        direction TEXT NOT NULL CHECK(direction IN ('pulled', 'pushed')),\n        state TEXT NOT NULL DEFAULT 'live' CHECK(state IN ('live', 'tombstoned')),\n        tombstone_etag TEXT,\n        deleted_at_ms INTEGER,\n        stat_size INTEGER,\n        stat_mtime_ns TEXT,\n        stat_ctime_ns TEXT,\n        stat_ino TEXT,\n        stat_dev TEXT,\n        stat_recorded_ms INTEGER\n      );\n    ");
      }
      createPendingDeletesTableIfNeeded() {
        this.db.exec("\n      CREATE TABLE IF NOT EXISTS pending_deletes (\n        rel_path TEXT PRIMARY KEY,\n        base_etag TEXT NOT NULL,\n        requested_at_ms INTEGER NOT NULL,\n        mutation_id TEXT\n      );\n    ");
      }
      migrateV1ToV2() {
        const e = this.db.prepare("PRAGMA table_info(files)").all();
        e.some(e => "last_seen_sha" === e.name) && this.db.exec("ALTER TABLE files RENAME COLUMN last_seen_sha TO last_synced_sha"), e.some(e => "last_seen_etag" === e.name) || this.db.exec("ALTER TABLE files ADD COLUMN last_seen_etag TEXT"), this.setMeta({
          key: "schema_version",
          value: "2"
        });
      }
      migrateV2ToV3() {
        const e = this.db.prepare("PRAGMA table_info(files)").all();
        e.some(e => "state" === e.name) || this.db.exec("ALTER TABLE files ADD COLUMN state TEXT NOT NULL DEFAULT 'live' CHECK(state IN ('live', 'tombstoned'))"), e.some(e => "tombstone_etag" === e.name) || this.db.exec("ALTER TABLE files ADD COLUMN tombstone_etag TEXT"), e.some(e => "deleted_at_ms" === e.name) || this.db.exec("ALTER TABLE files ADD COLUMN deleted_at_ms INTEGER"), this.createPendingDeletesTableIfNeeded(), this.setMeta({
          key: "schema_version",
          value: "3"
        });
      }
      migrateV3ToV4() {
        this.createPendingRmdirsTableIfNeeded(), this.setMeta({
          key: "schema_version",
          value: "4"
        });
      }
      ensureStatColumns() {
        const e = this.db.prepare("PRAGMA table_info(files)").all(),
          t = new Set(e.map(e => e.name)),
          i = (e, i) => {
            t.has(e) || this.db.exec(`ALTER TABLE files ADD COLUMN ${e} ${i}`);
          };
        i("stat_size", "INTEGER"), i("stat_mtime_ns", "TEXT"), i("stat_ctime_ns", "TEXT"), i("stat_ino", "TEXT"), i("stat_dev", "TEXT"), i("stat_recorded_ms", "INTEGER");
      }
      createPendingRmdirsTableIfNeeded() {
        this.db.exec("\n      CREATE TABLE IF NOT EXISTS pending_rmdirs (\n        rel_path TEXT PRIMARY KEY,\n        requested_at_ms INTEGER NOT NULL\n      );\n    ");
      }
      restrictFileModes() {
        ps(this.indexPath);
      }
    }
    function as(e, t) {
      return ns.open(e, t);
    }
    const ds = "rel_path, last_synced_sha, last_seen_etag, size, last_synced_ms, direction, state, tombstone_etag, deleted_at_ms, stat_size, stat_mtime_ns, stat_ctime_ns, stat_ino, stat_dev, stat_recorded_ms",
      ls = "stat_size IS NOT NULL OR stat_mtime_ns IS NOT NULL OR stat_ctime_ns IS NOT NULL OR stat_ino IS NOT NULL OR stat_dev IS NOT NULL OR stat_recorded_ms IS NOT NULL",
      cs = `UPDATE files SET\n  stat_size = NULL,\n  stat_mtime_ns = NULL,\n  stat_ctime_ns = NULL,\n  stat_ino = NULL,\n  stat_dev = NULL,\n  stat_recorded_ms = NULL\n WHERE ${ls}`,
      hs = "CASE\n            WHEN excluded.state = 'tombstoned' THEN NULL\n            WHEN excluded.stat_size IS NOT NULL THEN excluded.stat_size\n            WHEN excluded.last_synced_sha = files.last_synced_sha AND excluded.size = files.size THEN files.stat_size\n            ELSE NULL\n          END";
    function us(e) {
      return `CASE\n            WHEN excluded.state = 'tombstoned' THEN NULL\n            WHEN excluded.stat_size IS NOT NULL THEN excluded.${e}\n            WHEN excluded.last_synced_sha = files.last_synced_sha AND excluded.size = files.size THEN files.${e}\n            ELSE NULL\n          END`;
    }
    function ms(e) {
      const t = Bi(e);
      return {
        relPath: e.rel_path,
        lastSyncedSha: e.last_synced_sha,
        lastSeenEtag: e.last_seen_etag ?? void 0,
        size: e.size,
        lastSyncedMs: e.last_synced_ms,
        direction: e.direction,
        state: e.state,
        tombstoneEtag: e.tombstone_etag ?? void 0,
        deletedAtMs: e.deleted_at_ms ?? void 0,
        ...(void 0 === t ? {} : {
          recordedStat: t
        })
      };
    }
    function fs(e) {
      return {
        start: `${e}/`,
        end: `${e}0`
      };
    }
    function ps(e) {
      for (const t of [e, `${e}-wal`, `${e}-shm`]) u.existsSync(t) && u.chmodSync(t, 384);
    }
    function gs(e, t) {
      const i = f.resolve(e);
      let s;
      try {
        s = u.lstatSync(i);
      } catch (e) {
        if (Ss(e) && "ENOENT" === e.code) return {
          kind: "absent"
        };
        throw e;
      }
      if (s.isSymbolicLink() || !s.isFile()) throw new bt.y$({
        code: "symlink_refused",
        message: `Refusing to audit a non-regular index: ${i}`,
        failedPath: i
      });
      if (0 === s.size && !function (e) {
        try {
          const t = u.lstatSync(`${e}-wal`);
          return !t.isFile() || t.size > 0;
        } catch (e) {
          if (Ss(e) && "ENOENT" === e.code) return !1;
          throw e;
        }
      }(i)) return {
        kind: "absent"
      };
      (0, bt.rs)(i);
      const n = xt(i);
      let r;
      try {
        r = new t.sqlite(n.sqlitePath, {
          fileMustExist: !0
        }), n.verifyOpenedInode();
        const e = function (e) {
          const t = e.prepare("SELECT value FROM meta WHERE key = 'schema_version'").get(),
            i = t?.value ?? "",
            s = Number(i);
          if (!Number.isInteger(s) || s < 1 || s > 5) return {
            kind: "unsupported",
            raw: i
          };
          return {
            kind: "ok",
            version: s
          };
        }(r);
        if ("unsupported" === e.kind) return r.close(), n.close(), r = void 0, {
          kind: "unsupported_schema",
          version: e.raw
        };
        const i = new ys(r, n, e.version);
        return r = void 0, {
          kind: "open",
          index: i
        };
      } catch (e) {
        throw r?.close(), n.close(), e;
      }
    }