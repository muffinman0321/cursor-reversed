async runSyncRound(e = {}) {
        return await this.withPublishedRoundSignal(e.signal, e.roundOwner, () => this.runSyncRoundBody(e));
      }
      async withPublishedRoundSignal(e, t, i) {
        const s = new AbortController();
        let n;
        if (void 0 !== e) if (e.aborted) s.abort(e.reason);else {
          const t = () => s.abort(e.reason);
          e.addEventListener("abort", t, {
            once: !0
          }), n = () => e.removeEventListener("abort", t);
        }
        const r = this.activeRoundSignal,
          o = this.activeRoundAbort;
        this.activeRoundSignal = s.signal, this.activeRoundAbort = s, this.notifyRoundBodyStarted(t);
        try {
          return await this.withStoreIdentity(i);
        } finally {
          this.roundByteBudgets.delete(s.signal), this.roundPhases.delete(s.signal), this.activeRoundSignal = r, this.activeRoundAbort = o, n?.();
        }
      }
      async withStoreIdentity(e) {
        if (void 0 === this.pinStoreIdentity || this.fullRoundParkedForYield || !this.syncRoundStillAuthorized()) return await e();
        if (void 0 === this.index.getMeta(Qi) && !(await this.shouldStartPinning())) return this.client.pinStoreId?.({
          agentId: this.agentId
        }, void 0), await this.runUnpinned(e);
        const t = await this.pinCurrentStore();
        let i;
        try {
          i = await e();
        } catch (e) {
          throw await this.resetIfStoreMoved(t), e;
        }
        const s = await this.resetIfStoreMoved(t);
        if (void 0 !== t && void 0 !== s) throw new An({
          expectedStoreId: t,
          storeId: s
        });
        return i;
      }
      async shouldStartPinning() {
        const e = await this.pinStoreIdentity?.();
        return "on" === e || "unknown" === e && !this.teamProjectsNeverOn();
      }
      async runUnpinned(e) {
        const t = this.index.getMeta(Xi);
        if ("mixed" === t || void 0 === t && this.originAttemptDone) return await e();
        const i = {
            storeId: this.client.getResolvedStoreId?.({
              agentId: this.agentId
            }),
            moves: this.client.countStoreIdMoves?.({
              agentId: this.agentId
            })
          },
          s = void 0 === t && this.mirrorIsEmpty(),
          n = void 0 === t && !s && this.teamProjectsNeverOn();
        void 0 !== t || s || n || (this.originAttemptDone = !0), this.originListingWanted = n;
        let r = !1;
        try {
          const t = await e();
          return r = !0, t;
        } finally {
          const e = this.originListing;
          this.originListingWanted = !1, this.originListing = void 0, (s || void 0 !== e) && (this.originAttemptDone = !0), this.noteOriginStore({
            origin: t,
            startedEmpty: s,
            succeeded: r,
            before: i,
            listing: e
          });
        }
      }
      async pinCurrentStore() {
        const e = this.index.getMeta(Qi);
        let t;
        try {
          t = await this.client.resolveStoreId?.({
            agentId: this.agentId,
            signal: this.activeRoundSignal
          });
        } catch (t) {
          if (void 0 === e) throw t;
        }
        void 0 !== t && t !== e && (void 0 === e && this.mayAdoptStore(t) ? this.index.getMeta(Xi) !== t && (await this.assertRoundStillOwnsLock(), this.forgetPreviousStore()) : (await this.assertRoundStillOwnsLock(), void 0 === e && (await this.reconcileCleanMirror(t)) || (await this.resetMirrorForNewStore())), this.index.setMeta({
          key: Qi,
          value: t
        }));
        const i = t ?? e;
        return this.client.pinStoreId?.({
          agentId: this.agentId
        }, i), i;
      }
      mayAdoptStore(e) {
        if (this.mirrorIsEmpty()) return !0;
        return this.index.listFiles().some(e => "tombstoned" !== e.state && "" !== (e.lastSeenEtag ?? "")) && this.index.getMeta(Xi) === e;
      }
      mirrorIsEmpty() {
        if (this.index.listFiles().some(e => "tombstoned" !== e.state)) return !1;
        if (!u.lstatSync(this.filesDir, {
          throwIfNoEntry: !1
        })?.isDirectory()) return !0;
        const e = k(this.filesDir);
        return 0 === e.files.length && 0 === e.refusals.length;
      }
      noteOriginStore(e) {
        try {
          const t = this.client.getResolvedStoreId?.({
            agentId: this.agentId
          });
          if (void 0 === t || !this.syncRoundStillAuthorized()) return;
          const i = this.client.countStoreIdMoves?.({
              agentId: this.agentId
            }),
            s = void 0 === e.before.moves || i !== e.before.moves || void 0 !== e.before.storeId && e.before.storeId !== t;
          if (void 0 !== e.origin) return void ((e.origin !== t || s) && this.index.setMeta({
            key: Xi,
            value: "mixed"
          }));
          if (s) return;
          if (e.startedEmpty) return void this.index.setMeta({
            key: Xi,
            value: t
          });
          const n = e.listing;
          if (!e.succeeded || void 0 === n) return;
          const r = this.index.listFiles().filter(e => "tombstoned" !== e.state);
          r.length > 0 && r.every(e => "" !== (e.lastSeenEtag ?? "") && n.get(e.relPath) === e.lastSeenEtag) && this.index.setMeta({
            key: Xi,
            value: t
          });
        } catch {}
      }
      async listWholeStore() {
        const e = await this.listServerFiles(Ma(), {
          tombstoneMode: r.hw.OMIT
        });
        if (e.listingComplete && !e.notModified) return new Map(e.files.map(e => [e.relPath, e.etag]));
      }
      async reconcileCleanMirror(e) {
        const t = this.index.listFiles(),
          i = await this.cleanFilesAgainstBase(t);
        if (void 0 === i) return !1;
        this.client.pinStoreId?.({
          agentId: this.agentId
        }, e);
        const s = await this.listWholeStore();
        if (void 0 === s) return !1;
        this.assertRootStillBound("store change reconcile"), this.index.disarmDeletionAndClearPending();
        const n = new Set();
        for (const e of t) {
          if ("tombstoned" !== e.state && s.get(e.relPath) === e.lastSeenEtag) continue;
          const t = i.get(e.relPath);
          if (void 0 !== t) {
            if (!(await this.isUnchangedSinceSync(t))) return !1;
            u.rmSync(t.absPath, {
              force: !0
            });
            for (const t of Yo(e.relPath)) n.add(t);
          }
          this.index.deleteFile(e.relPath);
        }
        for (const e of [...n].sort(ta)) try {
          u.rmdirSync(f.join(this.filesDir, e));
        } catch {}
        const r = k(this.filesDir);
        return !(r.refusals.length > 0 || r.files.some(e => "live" !== this.index.getFile(e.relPath)?.state)) && (this.clearStoreCursors(), !0);
      }
      async cleanFilesAgainstBase(e) {
        const t = e.filter(e => "tombstoned" !== e.state);
        if (0 === t.length || t.some(e => "" === (e.lastSeenEtag ?? "")) || this.index.listPendingDeletes().length > 0 || !u.lstatSync(this.filesDir, {
          throwIfNoEntry: !1
        })?.isDirectory()) return;
        const i = k(this.filesDir);
        if (i.refusals.length > 0 || i.files.length !== t.length) return;
        const s = new Map(i.files.map(e => [e.relPath, e]));
        for (const e of t) {
          const t = s.get(e.relPath);
          if (void 0 === t || !(await this.isUnchangedSinceSync(t))) return;
        }
        return s;
      }
      async resetIfStoreMoved(e) {
        const t = this.client.getResolvedStoreId?.({
          agentId: this.agentId
        });
        if (void 0 !== t && t !== e && this.syncRoundStillAuthorized()) {
          try {
            await this.assertRoundStillOwnsLock(), await this.resetMirrorForNewStore(), this.index.setMeta({
              key: Qi,
              value: t
            }), this.client.pinStoreId?.({
              agentId: this.agentId
            }, t);
          } catch (e) {
            this.warn("agent store changed; mirror reset failed", e);
          }
          return t;
        }
      }
      async resetMirrorForNewStore() {
        this.assertRootStillBound("store change reset"), this.index.disarmDeletionAndClearPending();
        const e = u.lstatSync(this.filesDir, {
          throwIfNoEntry: !1
        });
        e?.isDirectory() ? await this.clearFilesKeepingUnsynced() : void 0 !== e && u.rmSync(this.filesDir, {
          force: !0
        });
        for (const e of this.index.listFiles()) this.index.deleteFile(e.relPath);
        this.clearStoreCursors();
      }
      forgetPreviousStore() {
        this.index.disarmDeletionAndClearPending();
        for (const e of this.index.listFiles()) this.index.deleteFile(e.relPath);
        this.clearStoreCursors();
      }
      clearStoreCursors() {
        for (const e of [es, ts, ji, Hi, Gi, Yi, Zi, Xi]) this.index.deleteMeta(e);
        this.pushParkedUntilMs.clear(), this.pushParkBackoff.clear();
      }
      async clearFilesKeepingUnsynced() {
        const e = f.join(f.dirname(this.filesDir), ".sync", "store-change");
        u.mkdirSync(e, {
          recursive: !0,
          mode: 448
        });
        const t = u.mkdtempSync(f.join(e, `${this.now()}-`)),
          i = new Set();
        let s = 0;
        for (const e of k(this.filesDir).files) {
          i.add(e.relPath);
          const n = Do({
            from: e.absPath,
            keepDir: t,
            relPath: e.relPath
          });
          void 0 !== n && ((await this.isUnchangedSinceSync({
            ...e,
            absPath: n
          })) ? u.rmSync(n, {
            force: !0
          }) : s++);
        }
        const n = k(this.filesDir);
        for (const e of n.files) i.add(e.relPath), void 0 !== Do({
          from: e.absPath,
          keepDir: t,
          relPath: e.relPath
        }) && s++;
        for (const e of n.refusals) i.add(e.relPath), u.rmSync(f.join(this.filesDir, e.relPath), {
          force: !0
        });
        for (const e of [...new Set([...i].flatMap(Yo))].sort(ta)) try {
          u.rmdirSync(f.join(this.filesDir, e));
        } catch {}
        if (0 === s) u.rmSync(t, {
          recursive: !0,
          force: !0
        });else {
          this.warn(`agent store changed; kept ${s} unsynced file(s) in ${t}`, void 0);
          try {
            this.onFilesKeptAside?.({
              count: s,
              dir: t
            });
          } catch {}
        }
        const r = k(this.filesDir);
        if (r.files.length > 0 || r.refusals.length > 0) throw new Ao({
          code: "fs_write_failed",
          message: "Agent store files changed during the store-change reset"
        });
      }
      async isUnchangedSinceSync(e) {
        const t = this.index.getFile(e.relPath);
        if (void 0 === t || "tombstoned" === t.state || t.size !== e.size) return !1;
        try {
          const {
            sha: i
          } = await wa({
            absPath: e.absPath,
            maxBytes: this.maxFileSizeBytes,
            expectedDev: e.dev,
            expectedIno: e.ino
          });
          return i === t.lastSyncedSha;
        } catch {
          return !1;
        }
      }
      abortActiveRound(e) {
        this.activeRoundAbort?.abort(e);
      }
      abortParkedYieldRound(e) {
        this.fullRoundParkedForYield && this.abortActiveRound(e);
      }
      async awaitInFlightRoundsSettled() {
        await this.drainInFlightRounds();
      }
      async runSyncRoundBody(e = {}) {
        if (e.finalFlush) {
          if (void 0 !== this.lockProvider && void 0 === this.lockHandle) return Ma();
        } else {
          if (!this.syncRoundStillAuthorized()) return this.throwIfRoundAborted(), Ma();
          await this.assertRoundStillOwnsLock();
        }
        this.assertRootStillBound("full round"), this.throwIfRoundAborted();
        const t = this.monotonicNow(),
          i = Ma();
        let s = !1;
        const n = "readOnly" !== this.syncMode;
        let r;
        if (n && this.isDeletionArmed() && !this.recoveryDisarmed) {
          const e = this.evaluateFilesRootIdentity(this.acceptSameVolumeFilesRootDevRenumber);
          if ("accept" === e.kind) this.noteAcceptedFilesRootRenumber(e, i), r = e.identity;else if ("compromised" === e.kind) {
            if (!this.prepareIdentityRecovery(i)) return i.durationMs = this.monotonicNow() - t, i;
            s = !0;
          } else if ("unreadable" === e.kind) return i.errors.push({
            relPath: void 0,
            code: "fs_read_failed",
            message: "Agent store files root temporarily unreadable; deletion journal retained"
          }), i.durationMs = this.monotonicNow() - t, i;
        }
        if (!this.tryRemoveObstructingFilesRoot(i)) return i.durationMs = this.monotonicNow() - t, i;
        this.ensureDirsExist();
        let o = void 0 !== (a = {
          accepted: r,
          laterProbe: void 0 === r ? this.probeFilesRootIdentity() : {
            kind: "absent"
          }
        }).accepted ? {
          kind: "present",
          identity: a.accepted
        } : a.laterProbe;
        var a;
        if (!s) {
          if (await this.pushAll(i), i.identityRecoveryWipeFailed) return i.durationMs = this.monotonicNow() - t, i;
          i.recoveryDisarms > 0 && (s = !0, this.ensureDirsExist(), o = this.probeFilesRootIdentity());
        }
        this.throwIfRoundAborted(), await this.pullAll(i, {
          remoteUnchangedVersion: s ? void 0 : e.remoteUnchangedVersion
        });
        let d = this.probeFilesRootIdentity();
        const l = jo({
          start: o,
          end: d
        });
        if (n && l && 0 === i.recoveryDisarms && this.isDeletionArmed() && !this.recoveryDisarmed) {
          if (!this.prepareIdentityRecovery(i)) return i.durationMs = this.monotonicNow() - t, i;
          s = !0, this.ensureDirsExist();
          if (!(await this.pullAllWithFollowUpWipe(i))) return i.durationMs = this.monotonicNow() - t, i;
          d = this.probeFilesRootIdentity();
        } else if (n && l && (s || i.recoveryDisarms > 0)) {
          if (!this.clearCompromisedFilesRoot(i)) return i.durationMs = this.monotonicNow() - t, i;
          this.ensureDirsExist();
          if (!(await this.pullAllWithFollowUpWipe(i))) return i.durationMs = this.monotonicNow() - t, i;
          d = this.probeFilesRootIdentity();
        }
        return l || 0 !== i.recoveryDisarms || this.maybeArmDeletionDetection({
          summary: i,
          filesRootIdentity: d
        }), i.durationMs = this.monotonicNow() - t, i;
      }
      async runSyncPaths(e, t) {
        return await this.withPublishedRoundSignal(t, void 0, () => this.runSyncPathsBody(e, t));
      }
      async runSyncPathsBody(e, t) {
        if (!this.syncRoundStillAuthorized()) return this.throwIfRoundAborted(), Ma("path");
        await this.assertRoundStillOwnsLock(), this.assertRootStillBound("path round");
        const i = this.monotonicNow(),
          s = Ma("path");
        if (this.throwIfRoundAborted(), "readOnly" !== this.syncMode && this.isDeletionArmed() && !this.recoveryDisarmed) {
          const e = this.evaluateFilesRootIdentity(this.acceptSameVolumeFilesRootDevRenumber);
          if ("accept" === e.kind) this.noteAcceptedFilesRootRenumber(e, s);else if ("compromised" === e.kind) return this.prepareIdentityRecovery(s) ? (this.ensureDirsExist(), await this.pullAllWithFollowUpWipe(s), s.durationMs = this.monotonicNow() - i, s) : (s.durationMs = this.monotonicNow() - i, s);
          if ("unreadable" === e.kind) return s.errors.push({
            relPath: void 0,
            code: "fs_read_failed",
            message: "Agent store files root temporarily unreadable; deletion journal retained"
          }), s.durationMs = this.monotonicNow() - i, s;
        }
        if (!this.tryRemoveObstructingFilesRoot(s)) return s.durationMs = this.monotonicNow() - i, s;
        if (this.ensureDirsExist(), "readOnly" === this.syncMode) return this.stripJournaledPendingConflictMirrors(), this.roundJournaledConflictEmits = [], this.flushPendingConflictJournalEmits(), this.stripJournaledPendingConflictMirrors(), s.durationMs = this.monotonicNow() - i, s;
        this.stripJournaledPendingConflictMirrors(), this.roundJournaledConflictEmits = [], this.flushPendingConflictJournalEmits();
        try {
          await this.pushPathsBody(e, s, t);
        } catch (e) {
          throw this.remoteVersionStaleFromPathWrite = !0, e;
        } finally {
          this.stripJournaledPendingConflictMirrors();
        }
        return va(s) && (this.remoteVersionStaleFromPathWrite = !0), s.durationMs = this.monotonicNow() - i, s;
      }
      async pushPathsBody(e, t, i) {
        const s = new Set(),
          n = [],
          r = [],
          o = new Map();
        for (const i of e) {
          let e, a;
          try {
            e = v(i);
          } catch (e) {
            t.refusals++, t.errors.push({
              relPath: i,
              code: "not_regular_file",
              message: e instanceof Error ? e.message : `Unsafe path: ${i}`
            });
            continue;
          }
          if (s.has(e)) continue;
          if (s.add(e), (0, bt.TM)(e)) {
            t.reservedPathsSkipped = (t.reservedPathsSkipped ?? 0) + 1;
            continue;
          }
          try {
            a = I({
              base: this.filesDir,
              relPath: e
            });
          } catch (i) {
            if (i instanceof p) {
              t.refusals++, t.errors.push({
                relPath: e,
                code: "symlink_refused" === i.code ? "symlink_refused" : "not_regular_file",
                message: i.message
              });
              continue;
            }
            t.errors.push({
              relPath: e,
              code: "fs_read_failed",
              message: i instanceof Error ? i.message : String(i)
            });
            continue;
          }
          if ("absent" === a.kind) continue;
          if ("refused" === a.kind) {
            n.push(a.refusal), t.refusals++, t.errors.push({
              relPath: a.refusal.relPath,
              code: a.refusal.reason,
              message: `Skipped ${a.refusal.relPath} (${a.refusal.reason})`
            });
            continue;
          }
          const d = e.toLowerCase(),
            l = o.get(d);
          if (void 0 !== l && l !== e) {
            t.errors.push({
              relPath: e,
              code: "case_collision",
              message: `Agent store has case-colliding paths: ${l} and ${e}`
            });
            continue;
          }
          o.set(d, e);
          const c = a.entry;
          c.size > this.maxFileSizeBytes ? t.errors.push({
            relPath: e,
            code: "file_too_large",
            message: `File ${e} (${c.size} bytes) exceeds the ${this.maxFileSizeBytes}-byte cap`
          }) : r.push({
            relPath: e,
            absPath: c.absPath,
            size: c.size,
            mtimeMs: c.mtimeMs,
            dev: c.dev,
            ino: c.ino,
            existing: this.index.getFile(e)
          });
        }
        this.markRoundPhase("hash");
        const a = this.monotonicNow(),
          d = await Promise.all(r.map(e => this.runQueued(this.queues.hash, () => (this.throwIfRoundAborted(e.relPath), this.hashCandidate(e)), "local", "hash")));
        t.hashMs = (t.hashMs ?? 0) + (this.monotonicNow() - a), this.throwIfRoundAborted();
        const l = this.selectUploadable(d, t);
        await this.uploadHashedCandidates(l, t, {
          preferProbeForLegacy: !0,
          signal: i
        }), this.throwIfRoundAborted(), await this.flushPendingDeletes({
          summary: t,
          presentRelPaths: new Set(r.map(e => e.relPath)),
          refusals: n,
          scopeRelPaths: s
        });
      }
      maybeArmDeletionDetection(e) {
        const {
          summary: t,
          filesRootIdentity: i
        } = e;
        "readOnly" !== this.syncMode && (t.recoveryDisarms > 0 || t.errors.length > 0 || t.refusals > 0 || this.lastPullListingComplete && "present" === i.kind && (this.index.armDeletionWithIdentity(i.identity), this.recoveryDisarmed = !1));
      }
      clearCompromisedFilesRoot(e) {
        this.assertRootStillBound("wiping files/"), this.clearRemoteVersion(e, "before_wipe");
        try {
          return u.rmSync(this.filesDir, {
            recursive: !0,
            force: !0
          }), !0;
        } catch (t) {
          return !(!Ea(t) || "ENOENT" !== t.code) || (e.errors.push({
            relPath: void 0,
            code: "fs_write_failed",
            message: `Failed to clear compromised agent store files root: ${t instanceof Error ? t.message : String(t)}`
          }), !1);
        }
      }
      prepareIdentityRecovery(e) {
        return !!this.tryRemoveObstructingFilesRoot(e) && !!this.clearCompromisedFilesRoot(e) && (this.enterDeletionRecovery(e), !0);
      }
      async pullAllWithFollowUpWipe(e) {
        const t = this.probeFilesRootIdentity();
        await this.pullAll(e);
        return !jo({
          start: t,
          end: this.probeFilesRootIdentity()
        }) || !!this.clearCompromisedFilesRoot(e) && (this.ensureDirsExist(), await this.pullAll(e), !0);
      }
      tryRemoveObstructingFilesRoot(e) {
        try {
          const e = u.lstatSync(this.filesDir);
          return e.isDirectory() && !e.isSymbolicLink() || u.rmSync(this.filesDir, {
            recursive: !0,
            force: !0
          }), !0;
        } catch (t) {
          return !(!Ea(t) || "ENOENT" !== t.code) || (e.errors.push({
            relPath: void 0,
            code: "fs_write_failed",
            message: `Failed to clear obstructing agent store files root: ${t instanceof Error ? t.message : String(t)}`
          }), !1);
        }
      }
      isDeletionArmed() {
        return "1" === this.index.getMeta(So);
      }
      probeFilesRootIdentity() {
        try {
          const e = u.lstatSync(this.filesDir);
          return !e.isDirectory() || e.isSymbolicLink() ? {
            kind: "absent"
          } : {
            kind: "present",
            identity: {
              dev: e.dev,
              ino: e.ino,
              birthtimeMs: e.birthtimeMs
            }
          };
        } catch (e) {
          return Ea(e) && "ENOENT" === e.code ? {
            kind: "absent"
          } : {
            kind: "unreadable"
          };
        }
      }
      enterDeletionRecovery(e) {
        this.index.disarmDeletionAndClearPending(), this.recoveryDisarmed = !0, e.recoveryDisarms++;
      }
      detectScanDeletions(e, t) {
        if ("readOnly" === this.syncMode) return "ok";
        if (void 0 !== this.lockProvider && void 0 === this.lockHandle) return "ok";
        if (!this.isDeletionArmed() || this.recoveryDisarmed) return "ok";
        this.assertRootStillBound("delete scan");
        const i = this.evaluateFilesRootIdentity(!1);
        if ("compromised" === i.kind) return this.prepareIdentityRecovery(t) || (t.identityRecoveryWipeFailed = !0), "abort_uploads";
        if ("unreadable" === i.kind) return t.errors.push({
          relPath: void 0,
          code: "fs_read_failed",
          message: "Agent store files root temporarily unreadable; pending deletes retained"
        }), "hold";
        const s = new Set(e.files.map(e => e.relPath));
        for (const i of this.index.listFiles()) {
          if ("tombstoned" === i.state) continue;
          if ((0, bt.TM)(i.relPath)) continue;
          if (s.has(i.relPath)) continue;
          if (this.index.hasPendingDelete(i.relPath)) continue;
          if (Ho(e.refusals, i.relPath)) continue;
          if (void 0 === i.lastSeenEtag || 0 === i.lastSeenEtag.length) {
            t.legacyRowsRestored++;
            continue;
          }
          let n;
          try {
            n = b({
              base: this.filesDir,
              relPath: i.relPath
            });
          } catch {
            continue;
          }
          try {
            u.lstatSync(n);
            continue;
          } catch (e) {
            if (!Ea(e) || "ENOENT" !== e.code) continue;
          }
          this.index.upsertPendingDelete({
            relPath: i.relPath,
            baseEtag: i.lastSeenEtag,
            requestedAtMs: this.now(),
            mutationId: (0, gn.randomUUID)()
          }), t.scanDeletesJournaled++;
        }
        return "ok";
      }
      evaluateFilesRootIdentity(e) {
        const t = f.join(f.dirname(this.filesDir), ".sync");
        return function (e) {
          const {
            recordedDev: t,
            recordedIno: i,
            recordedBirthtimeMs: s,
            filesRoot: n,
            siblingSync: r,
            confirmingFilesRoot: o,
            allowRenumber: a
          } = e;
          if (void 0 === t || 0 === t.length) return {
            kind: "compromised"
          };
          if (void 0 === i || 0 === i.length) return {
            kind: "compromised"
          };
          if ("error" === n.kind) return {
            kind: "unreadable"
          };
          if ("directory" !== n.kind) return {
            kind: "compromised"
          };
          const d = n.stat;
          return String(d.ino) !== i ? {
            kind: "compromised"
          } : String(d.dev) === t ? {
            kind: "intact"
          } : a && Kr(s, d.birthtimeMs) ? "directory" !== r.kind || String(r.stat.dev) !== String(d.dev) ? {
            kind: "compromised"
          } : "error" === o.kind ? {
            kind: "unreadable"
          } : "directory" === o.kind && o.stat.dev === d.dev && o.stat.ino === d.ino && Kr(s, o.stat.birthtimeMs) ? {
            kind: "accept",
            previousDev: t,
            identity: {
              dev: o.stat.dev,
              ino: o.stat.ino,
              birthtimeMs: d.birthtimeMs
            }
          } : {
            kind: "compromised"
          } : {
            kind: "compromised"
          };
        }({
          recordedDev: this.index.getMeta(wo),
          recordedIno: this.index.getMeta(Po),
          recordedBirthtimeMs: this.index.getMeta(bo),
          filesRoot: this.lstatFilesRootShape(this.filesDir),
          siblingSync: this.lstatFilesRootShape(t),
          confirmingFilesRoot: this.lstatFilesRootShape(this.filesDir),
          allowRenumber: e
        });
      }
      lstatFilesRootShape(e) {
        try {
          const t = u.lstatSync(e);
          return !t.isDirectory() || t.isSymbolicLink() ? {
            kind: "not_directory"
          } : {
            kind: "directory",
            stat: {
              dev: t.dev,
              ino: t.ino,
              birthtimeMs: t.birthtimeMs
            }
          };
        } catch (e) {
          return Ea(e) && "ENOENT" === e.code ? {
            kind: "enoent"
          } : {
            kind: "error"
          };
        }
      }
      noteAcceptedFilesRootRenumber(e, t) {
        this.index.noteFilesRootVolumeRenumber({
          dev: e.identity.dev,
          birthtimeMs: e.identity.birthtimeMs
        }), t.filesRootDevRenumbers++, this.warn(`agent store files root device id changed for ${this.agentId}: ${e.previousDev} -> ${e.identity.dev} ino ${e.identity.ino}`, void 0);
      }
      syncRoundStillAuthorized() {
        return !this.disposed && "running" === this.state && (void 0 === this.lockProvider || void 0 !== this.lockHandle);
      }
      assertRootStillBound(e) {
        const t = this.rootIdFence;
        if (void 0 === t || !t.enabled) return;
        const i = or(t.rootIdPath);
        if ("present" !== i.kind || i.rootId !== t.expected) {
          if ("unreadable" === i.kind) throw new Ao({
            code: "fs_read_failed",
            message: `Agent store root id unreadable before ${e}`
          });
          throw new Ao({
            code: "root_retired",
            message: `Agent store root identity changed before ${e}`
          });
        }
      }
      async flushPendingDeletes(e) {
        this.assertRootStillBound("delete flush");
        const {
            summary: t,
            presentRelPaths: i,
            refusals: s = [],
            scopeRelPaths: n
          } = e,
          r = void 0 === n ? this.index.listPendingDeletes() : this.index.listPendingDeletes().filter(e => n.has(e.relPath));
        if (0 === r.length) return void (await this.flushPendingRmdirs({
          summary: t,
          ackedDeletePaths: [],
          refusals: s,
          presentRelPaths: i,
          scopeRelPaths: n
        }));
        const o = [];
        for (const e of r) {
          if ((0, bt.TM)(e.relPath)) {
            this.index.removePendingDelete(e.relPath);
            continue;
          }
          if (i.has(e.relPath)) {
            this.index.removePendingDelete(e.relPath);
            continue;
          }
          if (Ho(s, e.relPath)) {
            this.index.removePendingDelete(e.relPath);
            continue;
          }
          let n;
          try {
            n = b({
              base: this.filesDir,
              relPath: e.relPath
            });
          } catch {
            this.index.removePendingDelete(e.relPath);
            continue;
          }
          try {
            u.lstatSync(n), this.index.removePendingDelete(e.relPath);
            continue;
          } catch (i) {
            if (!Ea(i) || "ENOENT" !== i.code) {
              this.index.removePendingDelete(e.relPath), t.errors.push({
                relPath: e.relPath,
                code: "delete_failed",
                message: i instanceof Error ? i.message : String(i)
              });
              continue;
            }
          }
          o.push(e);
        }
        if (0 === o.length) return void (await this.flushPendingRmdirs({
          summary: t,
          ackedDeletePaths: [],
          refusals: s,
          presentRelPaths: i,
          scopeRelPaths: n
        }));
        const a = this.client.deleteFiles?.bind(this.client);
        if (void 0 === a) return t.errors.push({
          relPath: void 0,
          code: "delete_failed",
          message: `Agent store client for ${this.agentId} does not support deleteFiles; ${o.length} pending delete(s) deferred`
        }), void (await this.flushPendingRmdirs({
          summary: t,
          ackedDeletePaths: [],
          refusals: s,
          presentRelPaths: i,
          scopeRelPaths: n
        }));
        const d = [];
        for (let e = 0; e < o.length; e += 500) {
          const r = o.slice(e, e + 500);
          let l;
          await this.assertRoundStillOwnsLock();
          try {
            l = await this.runQueuedControlRpc(this.queues.presign, "rpc", () => a({
              agentId: this.agentId,
              files: r.map(e => ({
                relPath: e.relPath,
                baseEtag: e.baseEtag,
                ...(void 0 !== e.mutationId ? {
                  mutationId: e.mutationId
                } : {})
              })),
              signal: this.activeRoundSignal
            }), "delete_files");
          } catch (r) {
            return this.rethrowIfRoundAbort(r), t.errors.push({
              relPath: void 0,
              code: "delete_failed",
              message: `Failed to delete ${o.length - e} agent store file(s): ${r instanceof Error ? r.message : String(r)}`
            }), void (await this.flushPendingRmdirs({
              summary: t,
              ackedDeletePaths: d,
              refusals: s,
              presentRelPaths: i,
              scopeRelPaths: n
            }));
          }
          const c = new Map(l.map(e => [e.relPath, e]));
          for (const e of r) {
            const i = c.get(e.relPath);
            if (void 0 !== i) switch (this.index.removePendingDelete(e.relPath), i.status) {
              case "deleted":
              case "already_deleted":
                {
                  const s = i.tombstoneEtag;
                  if (void 0 !== s && s.length > 0) {
                    const t = this.index.getFile(e.relPath);
                    this.index.upsertFile({
                      relPath: e.relPath,
                      lastSyncedSha: t?.lastSyncedSha ?? "",
                      ...(void 0 !== t?.lastSeenEtag ? {
                        lastSeenEtag: t.lastSeenEtag
                      } : {}),
                      size: t?.size ?? 0,
                      lastSyncedMs: this.now(),
                      direction: t?.direction ?? "pushed",
                      state: "tombstoned",
                      tombstoneEtag: s,
                      deletedAtMs: this.now()
                    });
                  } else this.index.deleteFile(e.relPath);
                  t.filesDeletedRemote++, d.push(e.relPath);
                  break;
                }
              case "conflict":
                t.deleteConflicts++;
            } else t.errors.push({
              relPath: e.relPath,
              code: "delete_failed",
              message: `Server returned no delete outcome for ${e.relPath}`
            });
          }
        }
        await this.flushPendingRmdirs({
          summary: t,
          ackedDeletePaths: d,
          refusals: s,
          presentRelPaths: i,
          scopeRelPaths: n
        });
      }