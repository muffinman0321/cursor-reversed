class As {
      constructor(e) {
        this.bySessionId = new Map(), this.sessionIdByDirName = new Map(), this.fingerprintByDirName = new Map(), this.pendingDirs = new Map(), this.scanned = !1, this.disposed = !1, this.storage = e.storage, this.log = e.log, this.clock = e.clock, this.watch = e.watch ?? Es, this.onSessionChanged = e.onSessionChanged, this.onTitleChanged = e.onTitleChanged, this.revalidateIntervalMs = e.revalidateIntervalMs ?? 2e3, this.io = e.io ?? Dr;
      }
      list(e, t) {
        this.ensureFresh();
        const r = [],
          n = e => e.updatedAtMs ?? pn(e.origin, e.createdAtMs);
        for (const e of this.bySessionId.values()) {
          if (e.isArchived) continue;
          const s = void 0 === t ? {
            recency: n(e)
          } : t(e);
          void 0 !== s && r.push({
            meta: e,
            recency: s.recency
          });
        }
        return r.sort((e, t) => {
          const r = (t.recency ?? 0) - (e.recency ?? 0);
          return 0 !== r ? r : e.meta.sessionId.localeCompare(t.meta.sessionId);
        }), r.slice(0, Math.max(0, e)).map(e => e.meta);
      }
      hasCatalogEntries(e) {
        if (!Dr.existsSync(this.storage.sessionsDir)) return this.scanned && (this.scanAll(!1), this.scanned = !1), !1;
        e.refresh && this.ensureFresh();
        for (const e of this.bySessionId.values()) if (!e.isArchived) return !0;
        return !1;
      }
      get(e) {
        return this.ensureFresh(), this.bySessionId.get(e);
      }
      cachedRow(e) {
        return this.bySessionId.get(e);
      }
      upsert(e, t, r) {
        this.startWatching(), this.sessionIdByDirName.set(e, t.sessionId), this.bySessionId.set(t.sessionId, t), this.fingerprintByDirName.set(e, r ?? Ts);
      }
      remove(e) {
        const t = this.bySessionId.delete(e);
        for (const [t, r] of this.sessionIdByDirName) r === e && (this.sessionIdByDirName.delete(t), this.fingerprintByDirName.delete(t));
        return t;
      }
      dispose() {
        this.disposed = !0, this.stopWatching(), this.rearmTimer?.dispose(), this.rearmTimer = void 0;
        for (const e of this.pendingDirs.values()) e.dispose();
        this.pendingDirs.clear();
      }
      ensureFresh() {
        if (!this.disposed) {
          if (!this.scanned) return this.startWatching(), this.scanAll(!1), void (this.scanned = !0);
          void 0 === this.watcher && this.startWatching(), (void 0 === this.lastDiskCheckAtMs || this.clock.now() - this.lastDiskCheckAtMs >= this.revalidateIntervalMs) && this.scanAll(!1);
        }
      }
      scanAll(e) {
        let t;
        this.lastDiskCheckAtMs = this.clock.now();
        try {
          t = Dr.readdirSync(this.storage.sessionsDir, {
            withFileTypes: !0
          });
        } catch (e) {
          const {
            code: t
          } = (0, ln.CA)(e);
          if ("ENOENT" !== t) return void this.log.warn(`[hostStorage] could not read the session directory (${t ?? String(e)})`);
          this.stopWatching();
          for (const e of [...this.sessionIdByDirName.keys()]) this.forgetDir(e);
          return;
        }
        const r = new Set();
        for (const n of t) n.isDirectory() && (r.add(n.name), this.refreshDir(n.name, e));
        for (const e of [...this.sessionIdByDirName.keys()]) r.has(e) || this.forgetDir(e);
      }
      statFingerprint(e) {
        const t = fn(Ur.join(this.storage.sessionsDir, e));
        try {
          const e = Dr.statSync(t, {
            throwIfNoEntry: !1
          });
          return void 0 === e ? "absent" : _n(e);
        } catch (t) {
          return void this.log.warn(`[hostStorage] could not stat the listing sidecar in ${e} (${(0, ln.CA)(t).code ?? String(t)}); re-reading it`);
        }
      }
      refreshDir(e, t) {
        if (!(0, ps._)(e) || Cs(this.storage.sessionDbPath(e))) return void this.forgetDir(e);
        const r = this.statFingerprint(e),
          n = this.fingerprintByDirName.get(e);
        if ("absent" === r) {
          if (n === Ps) return;
        } else if (void 0 !== r && void 0 !== n && bn(r, n)) return;
        this.applyDiskState(e, this.readDiskState(e), t);
      }
      readDiskState(e) {
        const t = Sn(this.storage.sessionDir(e), this.io);
        return "ok" === t.kind && t.meta.sessionId !== e ? {
          kind: "unusable",
          reason: `it claims session ${t.meta.sessionId}`,
          fingerprint: t.fingerprint
        } : "ok" === t.kind ? {
          kind: "present",
          meta: t.meta,
          fingerprint: t.fingerprint
        } : Cs(this.storage.sessionDbPath(e)) ? {
          kind: "gone"
        } : t;
      }
      applyDiskState(e, t, r) {
        switch (t.kind) {
          case "gone":
            return void this.forgetDir(e);
          case "present":
            {
              const n = this.bySessionId.get(t.meta.sessionId);
              return this.applyRow(e, t.meta, t.fingerprint, r), void (void 0 !== n && n.title !== t.meta.title && this.onTitleChanged?.(t.meta.sessionId, t.meta.title));
            }
          case "absent":
            return void this.applyRebuiltRow(e, Ps, r);
          case "unusable":
            return this.log.warn(`[hostStorage] the listing sidecar in ${e} is unusable (${t.reason}); leaving it untouched and listing from the store`), void this.applyRebuiltRow(e, t.fingerprint, r);
        }
      }
      applyRebuiltRow(e, t, r) {
        const n = this.rebuildFromStore(e);
        "gone" === n.kind ? this.forgetDir(e) : "manifest-less" === n.kind ? this.unlist(e) : this.applyRow(e, n.meta, t, r);
      }
      applyRow(e, t, r, n) {
        const s = !this.bySessionId.has(t.sessionId);
        this.upsert(e, t, r), s && n && this.onSessionChanged?.(t.sessionId, !0);
      }
      unlist(e) {
        const t = this.sessionIdByDirName.get(e);
        this.sessionIdByDirName.delete(e), this.fingerprintByDirName.delete(e), void 0 !== t && this.bySessionId.delete(t);
      }
      rebuildFromStore(e) {
        try {
          const t = function (e, t) {
            const r = e.readSessionStore(t);
            try {
              const e = an(r);
              if (void 0 === e) return;
              return hn(e, Kr(r));
            } finally {
              r.close();
            }
          }(this.storage, e);
          return void 0 === t ? {
            kind: "manifest-less"
          } : (this.log.info(`[hostStorage] rebuilt the listing row for session ${e} from its store; it has no usable sidecar`), {
            kind: "rebuilt",
            meta: t
          });
        } catch (t) {
          return Cs(this.storage.sessionDbPath(e)) ? {
            kind: "gone"
          } : (t instanceof ln.C8 || this.log.warn(`[hostStorage] could not rebuild the listing row for ${e} from its store: ${(0, pt.g)(t)}`), {
            kind: "manifest-less"
          });
        }
      }
      forgetDir(e) {
        const t = this.sessionIdByDirName.get(e);
        this.unlist(e), void 0 !== t && this.onSessionChanged?.(t, !1);
      }
      startWatching() {
        this.armWatcher(5e3);
      }
      armWatcher(e) {
        if (void 0 === this.watcher && void 0 === this.rearmTimer && !this.disposed) try {
          Dr.mkdirSync(this.storage.sessionsDir, {
            recursive: !0,
            mode: 448
          });
          const t = this.watch(this.storage.sessionsDir, (e, t) => this.onWatchEvent(t));
          this.watcher = t, t.on("error", r => {
            if (this.watcher === t) {
              if (this.stopWatching(), "ENOENT" === (0, ln.CA)(r).code) return this.log.info("[hostStorage] the session directory watcher died on a vanished directory; re-armed"), this.startWatching(), void this.scheduleRefresh("");
              this.rearmAfter(e, r);
            }
          });
        } catch (t) {
          this.rearmAfter(e, t);
        }
      }
      rearmAfter(e, t) {
        this.log.warn(`[hostStorage] the session directory watcher failed (${(0, ln.CA)(t).code ?? String(t)}); re-arming in ${e / 1e3}s, listing relies on revalidation meanwhile`), this.rearmTimer = this.clock.schedule(e, () => {
          this.rearmTimer = void 0, this.armWatcher(Math.min(2 * e, 6e4)), void 0 !== this.watcher && this.scheduleRefresh("");
        });
      }
      onWatchEvent(e) {
        const t = null === e ? "" : e.toString();
        if (0 === t.length) return void this.scheduleRefresh("");
        const [r, ...n] = t.split(Ur.sep);
        if (void 0 === r || 0 === r.length) return void this.scheduleRefresh("");
        const s = n[n.length - 1];
        (void 0 === s || s === un || s.startsWith(`${un}.`)) && this.scheduleRefresh(r);
      }
      stopWatching() {
        this.watcher?.close(), this.watcher = void 0;
      }
      scheduleRefresh(e) {
        this.pendingDirs.get(e)?.dispose(), this.pendingDirs.set(e, this.clock.schedule(50, () => {
          this.pendingDirs.delete(e), this.disposed || (0 !== e.length ? this.refreshDir(e, !0) : this.scanAll(!0));
        }));
      }
    }