function or(e, t) {
        if (e.uid !== t.identity.uid) throw new Yt({
          code: "foreign_identity_lock",
          message: `Agent store lock is held by uid ${e.uid}, expected ${t.identity.uid}`,
          lockPath: t.lockPath
        });
        if (e.sid !== t.identity.sid) throw new Yt({
          code: "foreign_identity_lock",
          message: `Agent store lock is held by sid ${e.sid}, expected ${t.identity.sid}`,
          lockPath: t.lockPath
        });
      }
      function ir(e, t) {
        return e.pid === t.pid && e.hostname === t.hostname && e.windowId === t.windowId && e.acquiredAt === t.acquiredAt;
      }
      function ar(e) {
        return {
          lockPath: h.resolve(e.lockPath),
          windowId: e.windowId,
          ownerKind: e.ownerKind,
          hostname: e.hostname ?? Nt.hostname(),
          identity: e.identity ?? er(),
          now: e.now ?? Date.now,
          pid: e.pid ?? process.pid,
          processExists: e.processExists ?? lr,
          staleLockMs: e.staleLockMs ?? 6e5,
          staleRecheckDelayMs: e.staleRecheckDelayMs ?? 2e3,
          mtimeUpdateMs: e.mtimeUpdateMs ?? 1e3,
          fs: e.fs ?? {
            readFile: (e, t) => p.promises.readFile(e, t),
            stat: e => p.promises.stat(e),
            unlink: e => p.promises.unlink(e),
            utimes: (e, t, r) => p.promises.utimes(e, t, r),
            writeLockExclusive: (e, t, r) => $t(e, t, r)
          }
        };
      }
      function cr() {
        const e = (0, Jt.Yy)()?.sid;
        if (void 0 === e) throw new Yt({
          code: "missing_identity",
          message: "Could not determine current Windows lock identity",
          lockPath: ""
        });
        return e;
      }
      function lr(e) {
        try {
          return process.kill(e, 0), !0;
        } catch (e) {
          return e instanceof Error && "EPERM" === dr(e);
        }
      }
      async function ur(e) {
        try {
          await e();
        } catch (e) {
          if (!(e instanceof Error) || "ENOENT" !== dr(e)) throw e;
        }
      }
      function dr(e) {
        if ("code" in e && "string" == typeof e.code) return e.code;
      }
      const pr = "exclusive-mutation.lock";
      function mr(e) {
        return h.join(h.dirname(h.resolve(e)), ".sync", pr);
      }
      async function hr(e) {
        const t = mr(e.filesDir);
        (0, Jt.Ew)(h.dirname(t));
        const r = await Xt({
          lockPath: t,
          windowId: e.ownerId
        });
        return "acquired" === r.kind ? r.lock : void 0;
      }
      async function fr(e) {
        return await Zt({
          lockPath: mr(e.filesDir)
        });
      }
      const gr = Object.freeze({
          policy: "recover",
          startJitterMs: 3e4,
          probeBaseMs: 3e5,
          probeMaxMs: 36e5,
          rememberedMountsMax: 16
        }),
        yr = 36e5,
        wr = 864e5,
        vr = {
          kind: "never-started"
        };
      function _r(e) {
        const t = e.attempts ?? 0;
        return {
          kind: "down",
          reason: e.reason,
          since: e.since,
          attempts: t,
          nextProbeAtMs: Sr({
            since: e.since,
            attempts: t,
            retryAfterMs: e.retryAfterMs,
            config: e.config,
            random: e.random
          })
        };
      }
      function br(e) {
        return "down" !== e.previous.kind ? e.previous : _r({
          reason: e.previous.reason,
          since: e.now,
          attempts: e.previous.attempts + 1,
          config: e.config,
          random: e.random
        });
      }
      function Sr(e) {
        const t = e.config ?? gr,
          r = Math.max(1, t.probeBaseMs),
          n = Math.max(r, t.probeMaxMs),
          s = Math.max(0, Math.floor(e.attempts)),
          o = Math.min(r * 2 ** s, n),
          i = void 0 !== e.retryAfterMs ? Math.min(wr, Math.max(0, Math.floor(e.retryAfterMs))) : void 0;
        var a;
        const c = (void 0 !== i ? Math.max(o, i) : o) * (.8 + 2 * (a = (e.random ?? Math.random)(), Number.isFinite(a) ? Math.min(Math.max(a, 0), 1) : 0) * .2);
        let l = Math.max(1, Math.floor(c));
        return void 0 !== i && (l = Math.max(l, i)), e.since + l;
      }
      function kr(e) {
        return "extension_deactivate" === e ? "extension_deactivate" : "gate_off" === e || e.startsWith("gate_off:") ? "gate_off" : "server_disabled";
      }
      function xr(e) {
        switch (e.phase.kind) {
          case "starting":
          case "stopping":
            return "none";
          case "down":
            {
              if ("extension_deactivate" === e.phase.reason) return "none";
              const t = e.config ?? gr;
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
      function Er(e) {
        return "start" === e.action || ("down" !== e.phase?.kind || "gate_off" !== e.phase.reason || "down" !== e.fromPhase?.kind || "gate_off" === e.fromPhase.reason) && "unknown" === e.gateState && "latch" !== e.policy && "gate_change" === (e.trigger ?? "gate_change");
      }
      function Ir(e) {
        return "disabled" === e.gateState || "stopping" !== e.phase.kind && ("down" !== e.phase.kind || "extension_deactivate" !== e.phase.reason) && ("down" !== e.phase.kind || "server_disabled" !== e.phase.reason) && (!e.coreReady || void 0 === e.gateState);
      }
      function Tr(e) {
        if ("down" !== e.fromPhase.kind) return 0;
        const t = e.jitterMs ?? 3e4;
        if (t <= 0) return 0;
        const r = (e.random ?? Math.random)(),
          n = Number.isFinite(r) ? Math.min(Math.max(r, 0), 1) : 0;
        return Math.floor(n * t);
      }
      function Cr(e) {
        return "down" !== e.kind ? "start" : "gate_off" === e.reason ? "recovered_gate_change" : "recovered_server_disabled";
      }
      function Pr(e) {
        return "server_disabled" !== e.reason || void 0 === e.previousDownAttempts ? 0 : e.previousDownAttempts + 1;
      }
      function Ar(e) {
        const t = Math.max(0, e.max ?? 16),
          r = [],
          n = new Set(),
          s = [...[...e.mounts].reverse(), ...(e.remembered ?? [])];
        for (const e of s) {
          if (r.length >= t) break;
          "self" !== e.mountKind && "peer" !== e.mountKind && "share" !== e.mountKind || n.has(e.mountKey) || (n.add(e.mountKey), r.push(e));
        }
        return r;
      }
      function Rr(e) {
        return e.slice().reverse();
      }
      function Mr(e, t) {
        return Rr(e).slice(t).reverse();
      }
      function Jr(e) {
        const t = new Set();
        for (const r of e.pending) t.add(r.mountKey);
        const r = [],
          n = new Map();
        for (const s of e.live) n.set(s.mountKey, s), t.has(s.mountKey) || r.push(s);
        return Ar({
          mounts: r,
          remembered: (e.replayComplete ? e.pending.filter(e => n.has(e.mountKey)) : e.pending).map(e => n.get(e.mountKey) ?? e),
          max: e.max
        });
      }
      function Or(e) {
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
      function Br(e) {
        if ("latch" !== (e.config ?? gr).policy && "down" === e.phase.kind && "extension_deactivate" !== e.phase.reason && "gate_off" !== e.phase.reason) return Math.max(0, e.phase.nextProbeAtMs - e.now);
      }
      function Dr(e) {
        const t = Br(e);
        return void 0 !== t && t > 0;
      }
      function qr(e) {
        if ("probe_timer" === e.trigger) return !1;
        const t = Br(e);
        return void 0 !== t && t <= 0;
      }
      function Nr(e) {
        const t = Br(e);
        return void 0 !== t && t <= 0 ? "probe_timer" : e.trigger;
      }
      function Fr(e) {
        return xr({
          phase: e.stoodDownForSession ? _r({
            reason: "gate_off",
            since: 0
          }) : e.coreUp ? {
            kind: "up"
          } : vr,
          gateState: e.gateState
        });
      }
      function Ur(e) {
        return "down" === e.kind && ("gate_off" === e.reason || "server_disabled" === e.reason);
      }
      function Lr(e) {
        if ("down" === e.phase.kind && "server_disabled" === e.phase.reason && "gate_off" === e.downReason) return _r({
          reason: "gate_off",
          since: e.now,
          attempts: Pr({
            reason: e.downReason,
            previousDownAttempts: e.previousDownAttempts
          }),
          retryAfterMs: e.retryAfterMs,
          config: e.config
        });
      }
      function $r(e) {
        return "stopping" === e.kind || "down" === e.kind;
      }
      function jr(e) {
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
      function Gr(e) {
        return `${jr(e.from)} -> ${jr(e.to)} (${e.reason})`;
      }
      const zr = BigInt(1e6);
      function Wr(e, t) {
        return "all" === e || "posix" === e && "win32" !== t;
      }
      function Hr(e) {
        return Wr(e.mode, e.platform) ? function (e) {
          const t = e.recorded,
            r = e.live;
          if (!e.synced || void 0 === t || 1 !== r.nlink || void 0 === r.mtimeNs || void 0 === r.ctimeNs || void 0 === r.inoNs || void 0 === r.devNs) return !1;
          if (void 0 !== e.indexSize && e.indexSize !== t.size) return !1;
          if (r.size !== t.size || r.mtimeNs !== t.mtimeNs || r.ctimeNs !== t.ctimeNs || r.inoNs !== t.ino || r.devNs !== t.dev) return !1;
          const n = Number.isFinite(e.racyMarginMs) ? e.racyMarginMs : 0,
            s = Number(r.ctimeNs / zr);
          return t.recordedMs - s >= n;
        }(e) ? {
          action: "skip"
        } : {
          action: "hash"
        } : {
          action: "off"
        };
      }
      function Kr(e) {
        if (null === e.stat_size || null === e.stat_mtime_ns || null === e.stat_ctime_ns || null === e.stat_ino || null === e.stat_dev || null === e.stat_recorded_ms) return;
        if (!Number.isSafeInteger(e.stat_size) || e.stat_size < 0) return;
        if (!Number.isSafeInteger(e.stat_recorded_ms)) return;
        const t = Vr(e.stat_mtime_ns),
          r = Vr(e.stat_ctime_ns),
          n = Vr(e.stat_ino),
          s = Vr(e.stat_dev);
        return void 0 !== t && void 0 !== r && void 0 !== n && void 0 !== s ? {
          size: e.stat_size,
          mtimeNs: t,
          ctimeNs: r,
          ino: n,
          dev: s,
          recordedMs: e.stat_recorded_ms
        } : void 0;
      }
      function Vr(e) {
        if (/^\d+$/.test(e)) return BigInt(e);
      }
      function Yr(e) {
        if (!Number.isSafeInteger(e.expectedSize) || e.expectedSize < 0) return;
        let t;
        try {
          t = p.lstatSync(e.absPath, {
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
      const Qr = "deletion_armed",
        Xr = "files_root_dev",
        Zr = "files_root_ino",
        en = "files_root_birthtime_ms",
        tn = "tombstone_cursor_ms",
        rn = "last_complete_round_ms",
        nn = "last_listing_applied_ms",
        sn = "index_created_ms",
        on = "root_id",
        an = "store_id",
        cn = "origin_store_id",
        ln = "tombstone_rounds_since_include",
        un = "tombstone_last_include_ms",
        dn = "remote_version",
        pn = "remote_version_listed_ms";
      class mn extends Error {
        constructor(e, t) {
          super(t), this.code = e, this.name = "LocalIndexError";
        }
      }
      const hn = new Map();
      class fn {
        constructor(e, t) {
          this.indexPath = e, this.core = t, this.closed = !1;
        }
        static open(e, t) {
          const r = h.resolve(e),
            n = hn.get(r);
          if (void 0 !== n) return fn.attach(n, !0 === t.statSchemaEnabled);
          const s = yn.openNew(r, t);
          try {
            return fn.attach(s, !0 === t.statSchemaEnabled);
          } catch (e) {
            throw s.abandon(), e;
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
          const r = new fn(e.indexPath, e);
          return e.register(r, t), hn.set(e.indexPath, e), r;
        }
        assertOpen() {
          if (this.closed) throw new mn("closed", "agent store local index is closed");
        }
        withCore(e) {
          return this.assertOpen(), e(this.core);
        }
      }
      function gn(e) {
        if (void 0 !== e && Number.isFinite(e) && !(e <= 0)) return String(Math.trunc(e));
      }
      class yn {
        static openNew(e, t) {
          let r;
          (0, Jt.rs)(e), (0, Jt.Ew)(h.dirname(e)), (0, Jt.rs)(e);
          try {
            const t = p.statSync(e).mtimeMs;
            Number.isFinite(t) && t > 0 && (r = Math.floor(t));
          } catch {}
          const n = Ft(e, 384);
          let s, o;
          try {
            return s = new t.sqlite(n.sqlitePath), n.verifyOpenedInode(), In(e), o = new yn(e, s, n), s = void 0, o.migrate(r), o;
          } catch (e) {
            throw void 0 !== o ? o.abandon() : (s?.close(), n.close()), e;
          }
        }
        constructor(e, t, r) {
          this.indexPath = e, this.db = t, this.connectionClosed = !1, this.statSchemaEnabled = !1, this.leases = new Set(), this.votes = new Map(), this.opened = r;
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
          const r = !0 === this.votes.get(e);
          this.votes.set(e, t);
          try {
            this.applyVotes();
          } catch (t) {
            this.votes.set(e, r);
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
            this.connectionClosed = !0, hn.get(this.indexPath) === this && hn.delete(this.indexPath);
            try {
              this.db.close();
            } finally {
              this.opened?.close(), this.opened = void 0;
            }
          }
        }
        getFile(e) {
          const t = this.db.prepare(`SELECT ${vn} FROM files WHERE rel_path = ?`).get(e);
          return void 0 === t ? void 0 : xn(t);
        }
        listFiles() {
          return this.db.prepare(`SELECT ${vn} FROM files ORDER BY rel_path ASC`).all().map(xn);
        }
        hasLiveDescendantFiles(e) {
          if ("" === e) return this.hasLiveFilesUnder("");
          const t = En(e);
          return void 0 !== this.db.prepare("SELECT 1 AS ok FROM files\n         WHERE state != 'tombstoned'\n           AND rel_path >= ? AND rel_path < ?\n         LIMIT 1").get(t.start, t.end);
        }
        hasLiveFilesUnder(e) {
          if ("" === e) {
            return void 0 !== this.db.prepare("SELECT 1 AS ok FROM files WHERE state != 'tombstoned' LIMIT 1").get();
          }
          const t = En(e);
          return void 0 !== this.db.prepare("SELECT 1 AS ok FROM files\n         WHERE state != 'tombstoned'\n           AND (rel_path = ? OR (rel_path >= ? AND rel_path < ?))\n         LIMIT 1").get(e, t.start, t.end);
        }
        upsertFile(e) {
          const t = e.state ?? "live",
            r = "tombstoned" === t ? e.tombstoneEtag : null,
            n = "tombstoned" === t ? e.deletedAtMs : null,
            s = "tombstoned" !== t && this.statSchemaEnabled ? e.recordedStat : void 0,
            o = this.statSchemaEnabled ? `stat_size = ${Sn},\n          stat_mtime_ns = ${kn("stat_mtime_ns")},\n          stat_ctime_ns = ${kn("stat_ctime_ns")},\n          stat_ino = ${kn("stat_ino")},\n          stat_dev = ${kn("stat_dev")},\n          stat_recorded_ms = ${kn("stat_recorded_ms")}` : "stat_size = NULL,\n          stat_mtime_ns = NULL,\n          stat_ctime_ns = NULL,\n          stat_ino = NULL,\n          stat_dev = NULL,\n          stat_recorded_ms = NULL";
          this.db.prepare(`\n        INSERT INTO files (\n          rel_path,\n          last_synced_sha,\n          last_seen_etag,\n          size,\n          last_synced_ms,\n          direction,\n          state,\n          tombstone_etag,\n          deleted_at_ms,\n          stat_size,\n          stat_mtime_ns,\n          stat_ctime_ns,\n          stat_ino,\n          stat_dev,\n          stat_recorded_ms\n        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n        ON CONFLICT(rel_path) DO UPDATE SET\n          last_synced_sha = excluded.last_synced_sha,\n          last_seen_etag = excluded.last_seen_etag,\n          size = excluded.size,\n          last_synced_ms = excluded.last_synced_ms,\n          direction = excluded.direction,\n          state = excluded.state,\n          tombstone_etag = excluded.tombstone_etag,\n          deleted_at_ms = excluded.deleted_at_ms,\n          ${o}\n      `).run(e.relPath, e.lastSyncedSha, e.lastSeenEtag ?? null, e.size, e.lastSyncedMs, e.direction, t, r ?? null, n ?? null, s?.size ?? null, void 0 === s ? null : s.mtimeNs.toString(), void 0 === s ? null : s.ctimeNs.toString(), void 0 === s ? null : s.ino.toString(), void 0 === s ? null : s.dev.toString(), s?.recordedMs ?? null), this.restrictFileModes();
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
          const t = En(e);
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
          return this.db.prepare("\n        INSERT INTO meta (key, value)\n        VALUES (?, ?)\n        ON CONFLICT(key) DO UPDATE SET value = excluded.value\n      ").run(Qr, "0"), this.db.prepare("DELETE FROM meta WHERE key = ?").run(Xr), this.db.prepare("DELETE FROM meta WHERE key = ?").run(Zr), this.db.prepare("DELETE FROM meta WHERE key = ?").run(en), this.db.prepare("DELETE FROM meta WHERE key = ?").run(dn), this.db.prepare("DELETE FROM meta WHERE key = ?").run(pn), this.db.prepare("DELETE FROM pending_rmdirs").run(), this.db.prepare("DELETE FROM pending_deletes").run().changes;
        }
        bindRootId(e) {
          const t = this.getMeta(on);
          return void 0 === t ? (this.setMeta({
            key: on,
            value: e
          }), "adopted") : t === e ? "bound" : (this.db.transaction(() => {
            this.clearDeletionRights(), this.db.prepare("\n          INSERT INTO meta (key, value)\n          VALUES (?, ?)\n          ON CONFLICT(key) DO UPDATE SET value = excluded.value\n        ").run(on, e);
          })(), this.restrictFileModes(), "rebound");
        }
        armDeletionWithIdentity(e) {
          const t = gn(e.birthtimeMs);
          this.db.transaction(() => {
            const r = this.db.prepare("\n        INSERT INTO meta (key, value)\n        VALUES (?, ?)\n        ON CONFLICT(key) DO UPDATE SET value = excluded.value\n      ");
            r.run(Qr, "1"), r.run(Xr, String(e.dev)), r.run(Zr, String(e.ino)), void 0 === t ? this.db.prepare("DELETE FROM meta WHERE key = ?").run(en) : r.run(en, t);
          })(), this.restrictFileModes();
        }
        noteFilesRootVolumeRenumber(e) {
          const t = gn(e.birthtimeMs);
          if (void 0 === t) throw new RangeError("files root renumber requires a positive finite birthtime");
          this.db.transaction(() => {
            const r = this.db.prepare("\n        INSERT INTO meta (key, value)\n        VALUES (?, ?)\n        ON CONFLICT(key) DO UPDATE SET value = excluded.value\n      ");
            r.run(Xr, String(e.dev)), r.run(en, t);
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
            r = this.db.prepare(`SELECT 1 AS ok FROM files WHERE ${_n} LIMIT 1`).get();
          t !== String(4) || void 0 !== r ? (this.restrictFileModes(), this.db.transaction(() => {
            void 0 !== r && this.db.exec(bn), t !== String(4) && this.db.prepare("\n            INSERT INTO meta (key, value)\n            VALUES (?, ?)\n            ON CONFLICT(key) DO UPDATE SET value = excluded.value\n          ").run("schema_version", String(4));
          })(), this.statSchemaEnabled = !1) : this.statSchemaEnabled = !1;
        }
        migrate(e) {
          this.db.pragma("journal_mode = WAL"), this.db.pragma("synchronous = NORMAL"), this.db.pragma("busy_timeout = 5000"), this.db.exec("\n      CREATE TABLE IF NOT EXISTS meta (\n        key TEXT PRIMARY KEY,\n        value TEXT NOT NULL\n      );\n    ");
          const t = this.getMeta("schema_version");
          if (void 0 === t) return this.createCurrentSchema(), void this.ensureIndexCreatedMs(e);
          const r = Number(t);
          if (!Number.isInteger(r) || r < 1 || r > 5) throw new mn("unsupported_schema_version", `Unsupported agent store index schema version: ${t}`);
          this.createFilesTableIfNeeded(), r < 4 && (this.deleteMeta(dn), this.deleteMeta(pn)), r < 2 && this.migrateV1ToV2(), r < 3 && this.migrateV2ToV3(), r < 4 && this.migrateV3ToV4(), this.ensureStatColumns(), this.ensureIndexCreatedMs(e);
        }
        ensureIndexCreatedMs(e) {
          const t = this.getMeta(sn);
          if (void 0 !== t && "" !== t) {
            const e = Number(t);
            if (Number.isSafeInteger(e) && e > 0) return;
          }
          const r = void 0 !== e && e > 0 ? e : Date.now();
          this.setMeta({
            key: sn,
            value: String(r)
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
            r = (e, r) => {
              t.has(e) || this.db.exec(`ALTER TABLE files ADD COLUMN ${e} ${r}`);
            };
          r("stat_size", "INTEGER"), r("stat_mtime_ns", "TEXT"), r("stat_ctime_ns", "TEXT"), r("stat_ino", "TEXT"), r("stat_dev", "TEXT"), r("stat_recorded_ms", "INTEGER");
        }
        createPendingRmdirsTableIfNeeded() {
          this.db.exec("\n      CREATE TABLE IF NOT EXISTS pending_rmdirs (\n        rel_path TEXT PRIMARY KEY,\n        requested_at_ms INTEGER NOT NULL\n      );\n    ");
        }
        restrictFileModes() {
          In(this.indexPath);
        }
      }
      function wn(e, t) {
        return fn.open(e, t);
      }
      const vn = "rel_path, last_synced_sha, last_seen_etag, size, last_synced_ms, direction, state, tombstone_etag, deleted_at_ms, stat_size, stat_mtime_ns, stat_ctime_ns, stat_ino, stat_dev, stat_recorded_ms",
        _n = "stat_size IS NOT NULL OR stat_mtime_ns IS NOT NULL OR stat_ctime_ns IS NOT NULL OR stat_ino IS NOT NULL OR stat_dev IS NOT NULL OR stat_recorded_ms IS NOT NULL",
        bn = `UPDATE files SET\n  stat_size = NULL,\n  stat_mtime_ns = NULL,\n  stat_ctime_ns = NULL,\n  stat_ino = NULL,\n  stat_dev = NULL,\n  stat_recorded_ms = NULL\n WHERE ${_n}`,
        Sn = "CASE\n            WHEN excluded.state = 'tombstoned' THEN NULL\n            WHEN excluded.stat_size IS NOT NULL THEN excluded.stat_size\n            WHEN excluded.last_synced_sha = files.last_synced_sha AND excluded.size = files.size THEN files.stat_size\n            ELSE NULL\n          END";
      function kn(e) {
        return `CASE\n            WHEN excluded.state = 'tombstoned' THEN NULL\n            WHEN excluded.stat_size IS NOT NULL THEN excluded.${e}\n            WHEN excluded.last_synced_sha = files.last_synced_sha AND excluded.size = files.size THEN files.${e}\n            ELSE NULL\n          END`;
      }
      function xn(e) {
        const t = Kr(e);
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
      function En(e) {
        return {
          start: `${e}/`,
          end: `${e}0`
        };
      }
      function In(e) {
        for (const t of [e, `${e}-wal`, `${e}-shm`]) p.existsSync(t) && p.chmodSync(t, 384);
      }