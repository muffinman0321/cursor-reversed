hasLiveRoundWork() {
          return this.inFlightRounds.size > 0 || this.orphanedRounds.size > 0;
        }
        hasInFlightRounds() {
          return this.inFlightRounds.size > 0;
        }
        whenAbandonedInFlightRoundsIdle() {
          return 0 === this.orphanedRounds.size ? Promise.resolve() : Promise.allSettled([...this.orphanedRounds]).then(() => this.whenAbandonedInFlightRoundsIdle());
        }
        throwIfRoundAborted(e) {
          const t = this.activeRoundSignal;
          !0 === t?.aborted && Ha(e, t.reason);
        }
        throwIfSignalAborted(e) {
          !0 === e?.aborted && Ha(void 0, e.reason);
        }
        isRoundAbortError(e) {
          return e instanceof zi ? "round_aborted" === e.code : !0 === this.activeRoundSignal?.aborted && (e instanceof ne.T && (e.code === se.C.DeadlineExceeded || e.code === se.C.Canceled) || e instanceof Error && ("AbortError" === e.name || "TimeoutError" === e.name));
        }
        rethrowIfRoundAbort(e, t) {
          if (bi(e)) throw e;
          if (this.isRoundAbortError(e)) {
            if (e instanceof zi && "round_aborted" === e.code) throw e;
            Ha(t, this.activeRoundSignal?.reason ?? e);
          }
        }
        rethrowIfLockLost(e) {
          if (e instanceof zi && "lock_held_by_other" === e.code || e instanceof Gs) throw e;
        }
        async runSyncRound(e = {}) {
          return await this.withPublishedRoundSignal(e.signal, e.roundOwner, () => this.runSyncRoundBody(e));
        }
        async withPublishedRoundSignal(e, t, r) {
          const n = new AbortController();
          let s;
          if (void 0 !== e) if (e.aborted) n.abort(e.reason);else {
            const t = () => n.abort(e.reason);
            e.addEventListener("abort", t, {
              once: !0
            }), s = () => e.removeEventListener("abort", t);
          }
          const o = this.activeRoundSignal,
            i = this.activeRoundAbort;
          this.activeRoundSignal = n.signal, this.activeRoundAbort = n, this.notifyRoundBodyStarted(t);
          try {
            return await this.withStoreIdentity(r);
          } finally {
            this.roundByteBudgets.delete(n.signal), this.roundPhases.delete(n.signal), this.activeRoundSignal = o, this.activeRoundAbort = i, s?.();
          }
        }
        async withStoreIdentity(e) {
          if (void 0 === this.pinStoreIdentity || this.fullRoundParkedForYield || !this.syncRoundStillAuthorized()) return await e();
          if (void 0 === this.index.getMeta(an) && !(await this.shouldStartPinning())) return this.client.pinStoreId?.({
            agentId: this.agentId
          }, void 0), await this.runUnpinned(e);
          const t = await this.pinCurrentStore();
          let r;
          try {
            r = await e();
          } catch (e) {
            throw await this.resetIfStoreMoved(t), e;
          }
          const n = await this.resetIfStoreMoved(t);
          if (void 0 !== t && void 0 !== n) throw new Gs({
            expectedStoreId: t,
            storeId: n
          });
          return r;
        }
        async shouldStartPinning() {
          const e = await this.pinStoreIdentity?.();
          return "on" === e || "unknown" === e && !this.teamProjectsNeverOn();
        }
        async runUnpinned(e) {
          const t = this.index.getMeta(cn);
          if ("mixed" === t || void 0 === t && this.originAttemptDone) return await e();
          const r = {
              storeId: this.client.getResolvedStoreId?.({
                agentId: this.agentId
              }),
              moves: this.client.countStoreIdMoves?.({
                agentId: this.agentId
              })
            },
            n = void 0 === t && this.mirrorIsEmpty(),
            s = void 0 === t && !n && this.teamProjectsNeverOn();
          void 0 !== t || n || s || (this.originAttemptDone = !0), this.originListingWanted = s;
          let o = !1;
          try {
            const t = await e();
            return o = !0, t;
          } finally {
            const e = this.originListing;
            this.originListingWanted = !1, this.originListing = void 0, (n || void 0 !== e) && (this.originAttemptDone = !0), this.noteOriginStore({
              origin: t,
              startedEmpty: n,
              succeeded: o,
              before: r,
              listing: e
            });
          }
        }
        async pinCurrentStore() {
          const e = this.index.getMeta(an);
          let t;
          try {
            t = await this.client.resolveStoreId?.({
              agentId: this.agentId,
              signal: this.activeRoundSignal
            });
          } catch (t) {
            if (void 0 === e) throw t;
          }
          void 0 !== t && t !== e && (void 0 === e && this.mayAdoptStore(t) ? this.index.getMeta(cn) !== t && (await this.assertRoundStillOwnsLock(), this.forgetPreviousStore()) : (await this.assertRoundStillOwnsLock(), void 0 === e && (await this.reconcileCleanMirror(t)) || (await this.resetMirrorForNewStore())), this.index.setMeta({
            key: an,
            value: t
          }));
          const r = t ?? e;
          return this.client.pinStoreId?.({
            agentId: this.agentId
          }, r), r;
        }
        mayAdoptStore(e) {
          if (this.mirrorIsEmpty()) return !0;
          return this.index.listFiles().some(e => "tombstoned" !== e.state && "" !== (e.lastSeenEtag ?? "")) && this.index.getMeta(cn) === e;
        }
        mirrorIsEmpty() {
          if (this.index.listFiles().some(e => "tombstoned" !== e.state)) return !1;
          if (!p.lstatSync(this.filesDir, {
            throwIfNoEntry: !1
          })?.isDirectory()) return !0;
          const e = E(this.filesDir);
          return 0 === e.files.length && 0 === e.refusals.length;
        }
        noteOriginStore(e) {
          try {
            const t = this.client.getResolvedStoreId?.({
              agentId: this.agentId
            });
            if (void 0 === t || !this.syncRoundStillAuthorized()) return;
            const r = this.client.countStoreIdMoves?.({
                agentId: this.agentId
              }),
              n = void 0 === e.before.moves || r !== e.before.moves || void 0 !== e.before.storeId && e.before.storeId !== t;
            if (void 0 !== e.origin) return void ((e.origin !== t || n) && this.index.setMeta({
              key: cn,
              value: "mixed"
            }));
            if (n) return;
            if (e.startedEmpty) return void this.index.setMeta({
              key: cn,
              value: t
            });
            const s = e.listing;
            if (!e.succeeded || void 0 === s) return;
            const o = this.index.listFiles().filter(e => "tombstoned" !== e.state);
            o.length > 0 && o.every(e => "" !== (e.lastSeenEtag ?? "") && s.get(e.relPath) === e.lastSeenEtag) && this.index.setMeta({
              key: cn,
              value: t
            });
          } catch {}
        }
        async listWholeStore() {
          const e = await this.listServerFiles(Ja(), {
            tombstoneMode: o.hw.OMIT
          });
          if (e.listingComplete && !e.notModified) return new Map(e.files.map(e => [e.relPath, e.etag]));
        }
        async reconcileCleanMirror(e) {
          const t = this.index.listFiles(),
            r = await this.cleanFilesAgainstBase(t);
          if (void 0 === r) return !1;
          this.client.pinStoreId?.({
            agentId: this.agentId
          }, e);
          const n = await this.listWholeStore();
          if (void 0 === n) return !1;
          this.assertRootStillBound("store change reconcile"), this.index.disarmDeletionAndClearPending();
          const s = new Set();
          for (const e of t) {
            if ("tombstoned" !== e.state && n.get(e.relPath) === e.lastSeenEtag) continue;
            const t = r.get(e.relPath);
            if (void 0 !== t) {
              if (!(await this.isUnchangedSinceSync(t))) return !1;
              p.rmSync(t.absPath, {
                force: !0
              });
              for (const t of pa(e.relPath)) s.add(t);
            }
            this.index.deleteFile(e.relPath);
          }
          for (const e of [...s].sort(fa)) try {
            p.rmdirSync(h.join(this.filesDir, e));
          } catch {}
          const o = E(this.filesDir);
          return !(o.refusals.length > 0 || o.files.some(e => "live" !== this.index.getFile(e.relPath)?.state)) && (this.clearStoreCursors(), !0);
        }
        async cleanFilesAgainstBase(e) {
          const t = e.filter(e => "tombstoned" !== e.state);
          if (0 === t.length || t.some(e => "" === (e.lastSeenEtag ?? "")) || this.index.listPendingDeletes().length > 0 || !p.lstatSync(this.filesDir, {
            throwIfNoEntry: !1
          })?.isDirectory()) return;
          const r = E(this.filesDir);
          if (r.refusals.length > 0 || r.files.length !== t.length) return;
          const n = new Map(r.files.map(e => [e.relPath, e]));
          for (const e of t) {
            const t = n.get(e.relPath);
            if (void 0 === t || !(await this.isUnchangedSinceSync(t))) return;
          }
          return n;
        }
        async resetIfStoreMoved(e) {
          const t = this.client.getResolvedStoreId?.({
            agentId: this.agentId
          });
          if (void 0 !== t && t !== e && this.syncRoundStillAuthorized()) {
            try {
              await this.assertRoundStillOwnsLock(), await this.resetMirrorForNewStore(), this.index.setMeta({
                key: an,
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
          const e = p.lstatSync(this.filesDir, {
            throwIfNoEntry: !1
          });
          e?.isDirectory() ? await this.clearFilesKeepingUnsynced() : void 0 !== e && p.rmSync(this.filesDir, {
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
          for (const e of [dn, pn, tn, rn, nn, ln, un, cn]) this.index.deleteMeta(e);
          this.pushParkedUntilMs.clear(), this.pushParkBackoff.clear();
        }
        async clearFilesKeepingUnsynced() {
          const e = h.join(h.dirname(this.filesDir), ".sync", "store-change");
          p.mkdirSync(e, {
            recursive: !0,
            mode: 448
          });
          const t = p.mkdtempSync(h.join(e, `${this.now()}-`)),
            r = new Set();
          let n = 0;
          for (const e of E(this.filesDir).files) {
            r.add(e.relPath);
            const s = Hi({
              from: e.absPath,
              keepDir: t,
              relPath: e.relPath
            });
            void 0 !== s && ((await this.isUnchangedSinceSync({
              ...e,
              absPath: s
            })) ? p.rmSync(s, {
              force: !0
            }) : n++);
          }
          const s = E(this.filesDir);
          for (const e of s.files) r.add(e.relPath), void 0 !== Hi({
            from: e.absPath,
            keepDir: t,
            relPath: e.relPath
          }) && n++;
          for (const e of s.refusals) r.add(e.relPath), p.rmSync(h.join(this.filesDir, e.relPath), {
            force: !0
          });
          for (const e of [...new Set([...r].flatMap(pa))].sort(fa)) try {
            p.rmdirSync(h.join(this.filesDir, e));
          } catch {}
          if (0 === n) p.rmSync(t, {
            recursive: !0,
            force: !0
          });else {
            this.warn(`agent store changed; kept ${n} unsynced file(s) in ${t}`, void 0);
            try {
              this.onFilesKeptAside?.({
                count: n,
                dir: t
              });
            } catch {}
          }
          const o = E(this.filesDir);
          if (o.files.length > 0 || o.refusals.length > 0) throw new zi({
            code: "fs_write_failed",
            message: "Agent store files changed during the store-change reset"
          });
        }
        async isUnchangedSinceSync(e) {
          const t = this.index.getFile(e.relPath);
          if (void 0 === t || "tombstoned" === t.state || t.size !== e.size) return !1;
          try {
            const {
              sha: r
            } = await Ba({
              absPath: e.absPath,
              maxBytes: this.maxFileSizeBytes,
              expectedDev: e.dev,
              expectedIno: e.ino
            });
            return r === t.lastSyncedSha;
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
            if (void 0 !== this.lockProvider && void 0 === this.lockHandle) return Ja();
          } else {
            if (!this.syncRoundStillAuthorized()) return this.throwIfRoundAborted(), Ja();
            await this.assertRoundStillOwnsLock();
          }
          this.assertRootStillBound("full round"), this.throwIfRoundAborted();
          const t = this.monotonicNow(),
            r = Ja();
          let n = !1;
          const s = "readOnly" !== this.syncMode;
          let o;
          if (s && this.isDeletionArmed() && !this.recoveryDisarmed) {
            const e = this.evaluateFilesRootIdentity(this.acceptSameVolumeFilesRootDevRenumber);
            if ("accept" === e.kind) this.noteAcceptedFilesRootRenumber(e, r), o = e.identity;else if ("compromised" === e.kind) {
              if (!this.prepareIdentityRecovery(r)) return r.durationMs = this.monotonicNow() - t, r;
              n = !0;
            } else if ("unreadable" === e.kind) return r.errors.push({
              relPath: void 0,
              code: "fs_read_failed",
              message: "Agent store files root temporarily unreadable; deletion journal retained"
            }), r.durationMs = this.monotonicNow() - t, r;
          }
          if (!this.tryRemoveObstructingFilesRoot(r)) return r.durationMs = this.monotonicNow() - t, r;
          this.ensureDirsExist();
          let i = void 0 !== (a = {
            accepted: o,
            laterProbe: void 0 === o ? this.probeFilesRootIdentity() : {
              kind: "absent"
            }
          }).accepted ? {
            kind: "present",
            identity: a.accepted
          } : a.laterProbe;
          var a;
          if (!n) {
            if (await this.pushAll(r), r.identityRecoveryWipeFailed) return r.durationMs = this.monotonicNow() - t, r;
            r.recoveryDisarms > 0 && (n = !0, this.ensureDirsExist(), i = this.probeFilesRootIdentity());
          }
          this.throwIfRoundAborted(), await this.pullAll(r, {
            remoteUnchangedVersion: n ? void 0 : e.remoteUnchangedVersion
          });
          let c = this.probeFilesRootIdentity();
          const l = oa({
            start: i,
            end: c
          });
          if (s && l && 0 === r.recoveryDisarms && this.isDeletionArmed() && !this.recoveryDisarmed) {
            if (!this.prepareIdentityRecovery(r)) return r.durationMs = this.monotonicNow() - t, r;
            n = !0, this.ensureDirsExist();
            if (!(await this.pullAllWithFollowUpWipe(r))) return r.durationMs = this.monotonicNow() - t, r;
            c = this.probeFilesRootIdentity();
          } else if (s && l && (n || r.recoveryDisarms > 0)) {
            if (!this.clearCompromisedFilesRoot(r)) return r.durationMs = this.monotonicNow() - t, r;
            this.ensureDirsExist();
            if (!(await this.pullAllWithFollowUpWipe(r))) return r.durationMs = this.monotonicNow() - t, r;
            c = this.probeFilesRootIdentity();
          }
          return l || 0 !== r.recoveryDisarms || this.maybeArmDeletionDetection({
            summary: r,
            filesRootIdentity: c
          }), r.durationMs = this.monotonicNow() - t, r;
        }
        async runSyncPaths(e, t) {
          return await this.withPublishedRoundSignal(t, void 0, () => this.runSyncPathsBody(e, t));
        }
        async runSyncPathsBody(e, t) {
          if (!this.syncRoundStillAuthorized()) return this.throwIfRoundAborted(), Ja("path");
          await this.assertRoundStillOwnsLock(), this.assertRootStillBound("path round");
          const r = this.monotonicNow(),
            n = Ja("path");
          if (this.throwIfRoundAborted(), "readOnly" !== this.syncMode && this.isDeletionArmed() && !this.recoveryDisarmed) {
            const e = this.evaluateFilesRootIdentity(this.acceptSameVolumeFilesRootDevRenumber);
            if ("accept" === e.kind) this.noteAcceptedFilesRootRenumber(e, n);else if ("compromised" === e.kind) return this.prepareIdentityRecovery(n) ? (this.ensureDirsExist(), await this.pullAllWithFollowUpWipe(n), n.durationMs = this.monotonicNow() - r, n) : (n.durationMs = this.monotonicNow() - r, n);
            if ("unreadable" === e.kind) return n.errors.push({
              relPath: void 0,
              code: "fs_read_failed",
              message: "Agent store files root temporarily unreadable; deletion journal retained"
            }), n.durationMs = this.monotonicNow() - r, n;
          }
          if (!this.tryRemoveObstructingFilesRoot(n)) return n.durationMs = this.monotonicNow() - r, n;
          if (this.ensureDirsExist(), "readOnly" === this.syncMode) return this.stripJournaledPendingConflictMirrors(), this.roundJournaledConflictEmits = [], this.flushPendingConflictJournalEmits(), this.stripJournaledPendingConflictMirrors(), n.durationMs = this.monotonicNow() - r, n;
          this.stripJournaledPendingConflictMirrors(), this.roundJournaledConflictEmits = [], this.flushPendingConflictJournalEmits();
          try {
            await this.pushPathsBody(e, n, t);
          } catch (e) {
            throw this.remoteVersionStaleFromPathWrite = !0, e;
          } finally {
            this.stripJournaledPendingConflictMirrors();
          }
          return Ma(n) && (this.remoteVersionStaleFromPathWrite = !0), n.durationMs = this.monotonicNow() - r, n;
        }
        async pushPathsBody(e, t, r) {
          const n = new Set(),
            s = [],
            o = [],
            i = new Map();
          for (const r of e) {
            let e, a;
            try {
              e = w(r);
            } catch (e) {
              t.refusals++, t.errors.push({
                relPath: r,
                code: "not_regular_file",
                message: e instanceof Error ? e.message : `Unsafe path: ${r}`
              });
              continue;
            }
            if (n.has(e)) continue;
            if (n.add(e), (0, Jt.TM)(e)) {
              t.reservedPathsSkipped = (t.reservedPathsSkipped ?? 0) + 1;
              continue;
            }
            try {
              a = I({
                base: this.filesDir,
                relPath: e
              });
            } catch (r) {
              if (r instanceof f) {
                t.refusals++, t.errors.push({
                  relPath: e,
                  code: "symlink_refused" === r.code ? "symlink_refused" : "not_regular_file",
                  message: r.message
                });
                continue;
              }
              t.errors.push({
                relPath: e,
                code: "fs_read_failed",
                message: r instanceof Error ? r.message : String(r)
              });
              continue;
            }
            if ("absent" === a.kind) continue;
            if ("refused" === a.kind) {
              s.push(a.refusal), t.refusals++, t.errors.push({
                relPath: a.refusal.relPath,
                code: a.refusal.reason,
                message: `Skipped ${a.refusal.relPath} (${a.refusal.reason})`
              });
              continue;
            }
            const c = e.toLowerCase(),
              l = i.get(c);
            if (void 0 !== l && l !== e) {
              t.errors.push({
                relPath: e,
                code: "case_collision",
                message: `Agent store has case-colliding paths: ${l} and ${e}`
              });
              continue;
            }
            i.set(c, e);
            const u = a.entry;
            u.size > this.maxFileSizeBytes ? t.errors.push({
              relPath: e,
              code: "file_too_large",
              message: `File ${e} (${u.size} bytes) exceeds the ${this.maxFileSizeBytes}-byte cap`
            }) : o.push({
              relPath: e,
              absPath: u.absPath,
              size: u.size,
              mtimeMs: u.mtimeMs,
              dev: u.dev,
              ino: u.ino,
              existing: this.index.getFile(e)
            });
          }
          this.markRoundPhase("hash");
          const a = this.monotonicNow(),
            c = await Promise.all(o.map(e => this.runQueued(this.queues.hash, () => (this.throwIfRoundAborted(e.relPath), this.hashCandidate(e)), "local", "hash")));
          t.hashMs = (t.hashMs ?? 0) + (this.monotonicNow() - a), this.throwIfRoundAborted();
          const l = this.selectUploadable(c, t);
          await this.uploadHashedCandidates(l, t, {
            preferProbeForLegacy: !0,
            signal: r
          }), this.throwIfRoundAborted(), await this.flushPendingDeletes({
            summary: t,
            presentRelPaths: new Set(o.map(e => e.relPath)),
            refusals: s,
            scopeRelPaths: n
          });
        }
        maybeArmDeletionDetection(e) {
          const {
            summary: t,
            filesRootIdentity: r
          } = e;
          "readOnly" !== this.syncMode && (t.recoveryDisarms > 0 || t.errors.length > 0 || t.refusals > 0 || this.lastPullListingComplete && "present" === r.kind && (this.index.armDeletionWithIdentity(r.identity), this.recoveryDisarmed = !1));
        }
        clearCompromisedFilesRoot(e) {
          this.assertRootStillBound("wiping files/"), this.clearRemoteVersion(e, "before_wipe");
          try {
            return p.rmSync(this.filesDir, {
              recursive: !0,
              force: !0
            }), !0;
          } catch (t) {
            return !(!$a(t) || "ENOENT" !== t.code) || (e.errors.push({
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
          return !oa({
            start: t,
            end: this.probeFilesRootIdentity()
          }) || !!this.clearCompromisedFilesRoot(e) && (this.ensureDirsExist(), await this.pullAll(e), !0);
        }
        tryRemoveObstructingFilesRoot(e) {
          try {
            const e = p.lstatSync(this.filesDir);
            return e.isDirectory() && !e.isSymbolicLink() || p.rmSync(this.filesDir, {
              recursive: !0,
              force: !0
            }), !0;
          } catch (t) {
            return !(!$a(t) || "ENOENT" !== t.code) || (e.errors.push({
              relPath: void 0,
              code: "fs_write_failed",
              message: `Failed to clear obstructing agent store files root: ${t instanceof Error ? t.message : String(t)}`
            }), !1);
          }
        }
        isDeletionArmed() {
          return "1" === this.index.getMeta(Oi);
        }
        probeFilesRootIdentity() {
          try {
            const e = p.lstatSync(this.filesDir);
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
            return $a(e) && "ENOENT" === e.code ? {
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
          const r = this.evaluateFilesRootIdentity(!1);
          if ("compromised" === r.kind) return this.prepareIdentityRecovery(t) || (t.identityRecoveryWipeFailed = !0), "abort_uploads";
          if ("unreadable" === r.kind) return t.errors.push({
            relPath: void 0,
            code: "fs_read_failed",
            message: "Agent store files root temporarily unreadable; pending deletes retained"
          }), "hold";
          const n = new Set(e.files.map(e => e.relPath));
          for (const r of this.index.listFiles()) {
            if ("tombstoned" === r.state) continue;
            if ((0, Jt.TM)(r.relPath)) continue;
            if (n.has(r.relPath)) continue;
            if (this.index.hasPendingDelete(r.relPath)) continue;
            if (ia(e.refusals, r.relPath)) continue;
            if (void 0 === r.lastSeenEtag || 0 === r.lastSeenEtag.length) {
              t.legacyRowsRestored++;
              continue;
            }
            let s;
            try {
              s = k({
                base: this.filesDir,
                relPath: r.relPath
              });
            } catch {
              continue;
            }
            try {
              p.lstatSync(s);
              continue;
            } catch (e) {
              if (!$a(e) || "ENOENT" !== e.code) continue;
            }
            this.index.upsertPendingDelete({
              relPath: r.relPath,
              baseEtag: r.lastSeenEtag,
              requestedAtMs: this.now(),
              mutationId: (0, Ps.randomUUID)()
            }), t.scanDeletesJournaled++;
          }
          return "ok";
        }
        evaluateFilesRootIdentity(e) {
          const t = h.join(h.dirname(this.filesDir), ".sync");
          return function (e) {
            const {
              recordedDev: t,
              recordedIno: r,
              recordedBirthtimeMs: n,
              filesRoot: s,
              siblingSync: o,
              confirmingFilesRoot: i,
              allowRenumber: a
            } = e;
            if (void 0 === t || 0 === t.length) return {
              kind: "compromised"
            };
            if (void 0 === r || 0 === r.length) return {
              kind: "compromised"
            };
            if ("error" === s.kind) return {
              kind: "unreadable"
            };
            if ("directory" !== s.kind) return {
              kind: "compromised"
            };
            const c = s.stat;
            return String(c.ino) !== r ? {
              kind: "compromised"
            } : String(c.dev) === t ? {
              kind: "intact"
            } : a && oi(n, c.birthtimeMs) ? "directory" !== o.kind || String(o.stat.dev) !== String(c.dev) ? {
              kind: "compromised"
            } : "error" === i.kind ? {
              kind: "unreadable"
            } : "directory" === i.kind && i.stat.dev === c.dev && i.stat.ino === c.ino && oi(n, i.stat.birthtimeMs) ? {
              kind: "accept",
              previousDev: t,
              identity: {
                dev: i.stat.dev,
                ino: i.stat.ino,
                birthtimeMs: c.birthtimeMs
              }
            } : {
              kind: "compromised"
            } : {
              kind: "compromised"
            };
          }({
            recordedDev: this.index.getMeta(Bi),
            recordedIno: this.index.getMeta(Di),
            recordedBirthtimeMs: this.index.getMeta(qi),
            filesRoot: this.lstatFilesRootShape(this.filesDir),
            siblingSync: this.lstatFilesRootShape(t),
            confirmingFilesRoot: this.lstatFilesRootShape(this.filesDir),
            allowRenumber: e
          });
        }
        lstatFilesRootShape(e) {
          try {
            const t = p.lstatSync(e);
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
            return $a(e) && "ENOENT" === e.code ? {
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
          const r = _o(t.rootIdPath);
          if ("present" !== r.kind || r.rootId !== t.expected) {
            if ("unreadable" === r.kind) throw new zi({
              code: "fs_read_failed",
              message: `Agent store root id unreadable before ${e}`
            });
            throw new zi({
              code: "root_retired",
              message: `Agent store root identity changed before ${e}`
            });
          }
        }
        async flushPendingDeletes(e) {
          this.assertRootStillBound("delete flush");
          const {
              summary: t,
              presentRelPaths: r,
              refusals: n = [],
              scopeRelPaths: s
            } = e,
            o = void 0 === s ? this.index.listPendingDeletes() : this.index.listPendingDeletes().filter(e => s.has(e.relPath));
          if (0 === o.length) return void (await this.flushPendingRmdirs({
            summary: t,
            ackedDeletePaths: [],
            refusals: n,
            presentRelPaths: r,
            scopeRelPaths: s
          }));
          const i = [];
          for (const e of o) {
            if ((0, Jt.TM)(e.relPath)) {
              this.index.removePendingDelete(e.relPath);
              continue;
            }
            if (r.has(e.relPath)) {
              this.index.removePendingDelete(e.relPath);
              continue;
            }
            if (ia(n, e.relPath)) {
              this.index.removePendingDelete(e.relPath);
              continue;
            }
            let s;
            try {
              s = k({
                base: this.filesDir,
                relPath: e.relPath
              });
            } catch {
              this.index.removePendingDelete(e.relPath);
              continue;
            }
            try {
              p.lstatSync(s), this.index.removePendingDelete(e.relPath);
              continue;
            } catch (r) {
              if (!$a(r) || "ENOENT" !== r.code) {
                this.index.removePendingDelete(e.relPath), t.errors.push({
                  relPath: e.relPath,
                  code: "delete_failed",
                  message: r instanceof Error ? r.message : String(r)
                });
                continue;
              }
            }
            i.push(e);
          }
          if (0 === i.length) return void (await this.flushPendingRmdirs({
            summary: t,
            ackedDeletePaths: [],
            refusals: n,
            presentRelPaths: r,
            scopeRelPaths: s
          }));
          const a = this.client.deleteFiles?.bind(this.client);
          if (void 0 === a) return t.errors.push({
            relPath: void 0,
            code: "delete_failed",
            message: `Agent store client for ${this.agentId} does not support deleteFiles; ${i.length} pending delete(s) deferred`
          }), void (await this.flushPendingRmdirs({
            summary: t,
            ackedDeletePaths: [],
            refusals: n,
            presentRelPaths: r,
            scopeRelPaths: s
          }));
          const c = [];
          for (let e = 0; e < i.length; e += 500) {
            const o = i.slice(e, e + 500);
            let l;
            await this.assertRoundStillOwnsLock();
            try {
              l = await this.runQueuedControlRpc(this.queues.presign, "rpc", () => a({
                agentId: this.agentId,
                files: o.map(e => ({
                  relPath: e.relPath,
                  baseEtag: e.baseEtag,
                  ...(void 0 !== e.mutationId ? {
                    mutationId: e.mutationId
                  } : {})
                })),
                signal: this.activeRoundSignal
              }), "delete_files");
            } catch (o) {
              return this.rethrowIfRoundAbort(o), t.errors.push({
                relPath: void 0,
                code: "delete_failed",
                message: `Failed to delete ${i.length - e} agent store file(s): ${o instanceof Error ? o.message : String(o)}`
              }), void (await this.flushPendingRmdirs({
                summary: t,
                ackedDeletePaths: c,
                refusals: n,
                presentRelPaths: r,
                scopeRelPaths: s
              }));
            }
            const u = new Map(l.map(e => [e.relPath, e]));
            for (const e of o) {
              const r = u.get(e.relPath);
              if (void 0 !== r) switch (this.index.removePendingDelete(e.relPath), r.status) {
                case "deleted":
                case "already_deleted":
                  {
                    const n = r.tombstoneEtag;
                    if (void 0 !== n && n.length > 0) {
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
                        tombstoneEtag: n,
                        deletedAtMs: this.now()
                      });
                    } else this.index.deleteFile(e.relPath);
                    t.filesDeletedRemote++, c.push(e.relPath);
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
            ackedDeletePaths: c,
            refusals: n,
            presentRelPaths: r,
            scopeRelPaths: s
          });
        }