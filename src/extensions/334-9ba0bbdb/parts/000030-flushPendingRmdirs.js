async flushPendingRmdirs(e) {
        const {
            summary: t,
            ackedDeletePaths: i,
            refusals: s,
            presentRelPaths: n
          } = e,
          r = new Set();
        for (const e of i) {
          const t = Xo(e);
          void 0 !== t && "" !== t && r.add(t);
        }
        for (const t of this.index.listPendingRmdirs()) (void 0 === e.scopeRelPaths || ia(t.relPath, e.scopeRelPaths)) && r.add(t.relPath);
        if (0 === r.size) return;
        const o = this.client.rmdir?.bind(this.client),
          d = e => (this.index.hasLiveDescendantFiles(e) || function (e, t) {
            if ("" === t) return e.size > 0;
            const i = `${t}/`;
            for (const t of e) if (t.startsWith(i)) return !0;
            return !1;
          }(n, e) || !!Ho(s, e)) && (this.index.removePendingRmdir(e), !0);
        if (void 0 === o) {
          for (const e of r) d(e) || this.hasPendingDeletesUnder(e) || this.index.hasPendingRmdir(e) || this.index.upsertPendingRmdir({
            relPath: e,
            requestedAtMs: this.now()
          });
          return;
        }
        for (const e of r) d(e) || this.index.upsertPendingRmdir({
          relPath: e,
          requestedAtMs: this.now()
        });
        const l = [...r].sort(ta),
          c = new Set();
        let h = 0;
        for (; l.length > 0;) {
          const e = l.shift();
          if ("" === e || c.has(e)) continue;
          if (c.add(e), ea(e) > Go) {
            this.index.removePendingRmdir(e);
            const t = Xo(e);
            void 0 === t || "" === t || c.has(t) || (this.index.upsertPendingRmdir({
              relPath: t,
              requestedAtMs: this.now()
            }), l.push(t), l.sort(ta));
            continue;
          }
          if (this.hasPendingDeletesUnder(e)) continue;
          if (d(e)) continue;
          let i;
          try {
            i = _({
              base: this.filesDir,
              relPath: e
            });
          } catch (t) {
            if (t instanceof p) {
              this.index.removePendingRmdir(e);
              continue;
            }
            if (!Ea(t) || "ENOENT" !== t.code) continue;
            i = {
              kind: "absent"
            };
          }
          if ("refused" === i.kind) {
            if (!(i.refusal.relPath === e && "not_regular_file" === i.refusal.reason)) {
              this.index.removePendingRmdir(e);
              continue;
            }
          }
          if ("directory" === i.kind) continue;
          if (h >= Vo) break;
          this.index.upsertPendingRmdir({
            relPath: e,
            requestedAtMs: this.now()
          }), await this.assertRoundStillOwnsLock(), h += 1;
          try {
            await this.runQueuedControlRpc(this.queues.presign, "rpc", () => o({
              agentId: this.agentId,
              relPath: e,
              signal: this.activeRoundSignal
            }), "rmdir");
          } catch (i) {
            if (this.rethrowIfRoundAbort(i), i instanceof a) {
              this.index.removePendingRmdir(e);
              let t = Xo(e);
              for (; void 0 !== t && "" !== t;) this.index.removePendingRmdir(t), c.add(t), t = Xo(t);
              continue;
            }
            return void t.errors.push({
              relPath: e,
              code: "delete_failed",
              message: `Failed to rmdir ${e}: ${i instanceof Error ? i.message : String(i)}`
            });
          }
          this.index.removePendingRmdir(e), t.rmdirPushed = (t.rmdirPushed ?? 0) + 1;
          const s = Xo(e);
          void 0 === s || "" === s || c.has(s) || (this.index.upsertPendingRmdir({
            relPath: s,
            requestedAtMs: this.now()
          }), l.push(s), l.sort(ta));
        }
      }
      hasPendingDeletesUnder(e) {
        return this.index.hasPendingDeletesUnder(e);
      }
      hasLiveIndexRowsUnder(e) {
        return this.index.hasLiveFilesUnder(e);
      }
      async pushAll(e = Ma()) {
        this.ensureDirsExist(), void 0 === this.activeRoundSignal && this.unboundByteBudgets.clear(), this.stripJournaledPendingConflictMirrors(), this.roundJournaledConflictEmits = [], this.flushPendingConflictJournalEmits();
        try {
          return await this.pushAllBody(e);
        } finally {
          this.stripJournaledPendingConflictMirrors();
        }
      }
      async pushAllBody(e) {
        this.markRoundPhase("walk");
        const t = k(this.filesDir);
        e.reservedPathsSkipped = (e.reservedPathsSkipped ?? 0) + function (e) {
          const t = [];
          let i = 0;
          for (const s of e.files) (0, bt.TM)(s.relPath) ? i++ : t.push(s);
          return e.files = t, i;
        }(t);
        const i = this.detectScanDeletions(t, e);
        if ("readOnly" === this.syncMode) {
          for (const e of this.index.listPendingDeletes()) this.index.removePendingDelete(e.relPath);
          for (const e of this.index.listPendingRmdirs()) this.index.removePendingRmdir(e.relPath);
        } else "ok" === i && (await this.flushPendingDeletes({
          summary: e,
          presentRelPaths: new Set(t.files.map(e => e.relPath)),
          refusals: t.refusals
        }));
        if ("readOnly" === this.syncMode || "abort_uploads" === i || e.recoveryDisarms > 0) return e;
        for (const i of t.refusals) e.refusals++, e.errors.push({
          relPath: i.relPath,
          code: i.reason,
          message: `Skipped ${i.relPath} (${i.reason})`
        });
        const s = new Map();
        for (const e of this.index.listFiles()) s.set(e.relPath, e);
        const n = [],
          r = new Map();
        for (const i of t.files) {
          const t = i.relPath.toLowerCase(),
            o = r.get(t);
          if (void 0 !== o && o !== i.relPath) {
            e.errors.push({
              relPath: i.relPath,
              code: "case_collision",
              message: `Agent store has case-colliding paths: ${o} and ${i.relPath}`
            });
            continue;
          }
          if (r.set(t, i.relPath), i.size > this.maxFileSizeBytes) {
            e.errors.push({
              relPath: i.relPath,
              code: "file_too_large",
              message: `File ${i.relPath} (${i.size} bytes) exceeds the ${this.maxFileSizeBytes}-byte cap`
            });
            continue;
          }
          const a = s.get(i.relPath),
            d = {
              relPath: i.relPath,
              absPath: i.absPath,
              size: i.size,
              mtimeMs: i.mtimeMs,
              dev: i.dev,
              ino: i.ino,
              existing: a
            };
          n.push(d);
        }
        this.markRoundPhase("hash");
        const o = await Promise.all(n.map(e => this.trackQueue((e, t) => this.queues.hash.enqueue(e, t), () => (this.throwIfRoundAborted(e.relPath), this.hashCandidate(e)), "local", "hash"))),
          a = this.selectUploadable(o, e);
        return await this.uploadHashedCandidates(a, e), e;
      }
      selectUploadable(e, t) {
        const i = [];
        for (const s of e) if ("stat_unchanged" !== s.kind) {
          if ("error" !== s.kind) {
            if ("skip" === s.statFastPathAudit) {
              const e = void 0 !== s.existing && "tombstoned" !== s.existing.state && s.existing.lastSyncedSha === s.sha && s.existing.size === s.size;
              this.noteStatFastPath(e ? "hit" : "mismatch"), e || this.index.clearRecordedStat(s.relPath);
            }
            void 0 === s.existing || "tombstoned" === s.existing.state || s.existing.lastSyncedSha !== s.sha || s.existing.size !== s.size ? this.isPushParked(s.relPath) ? t.pushEntriesParked++ : i.push(s) : (t.filesSkipped++, this.clearPushPark(s.relPath), this.index.upsertFile({
              ...s.existing,
              lastSyncedMs: this.now(),
              recordedStat: this.captureRecordedStat(s)
            }));
          } else t.errors.push({
            relPath: s.relPath,
            code: s.code,
            message: s.message
          });
        } else t.filesSkipped++, this.noteStatFastPath("hit"), this.clearPushPark(s.relPath), this.index.upsertFile({
          ...s.existing,
          lastSyncedMs: this.now()
        });
        return i;
      }
      async uploadHashedCandidates(e, t, i = {}) {
        if (0 === e.length) return;
        this.markRoundPhase("push");
        const {
          preconditions: s,
          skippedDueToListingFailure: n
        } = await this.resolvePushPreconditions(e, t, {
          preferProbeForLegacy: i.preferProbeForLegacy
        });
        let r = e.filter(e => !n.has(e.relPath));
        if (0 !== r.length) {
          this.throwIfRoundAborted(), "size_asc" === this.pushOrder && (r = [...r].sort((e, t) => e.size - t.size));
          for (let e = 0; e < r.length; e += this.multipartPresignWindowSize) await this.pushUploadWindow({
            candidates: r.slice(e, e + this.multipartPresignWindowSize),
            preconditionByPath: s,
            summary: t,
            signal: i.signal
          });
        }
      }
      async pushUploadWindow(e) {
        const t = e.candidates,
          i = e.preconditionByPath,
          s = e.summary;
        let n;
        this.throwIfRoundAborted(), await this.assertRoundStillOwnsLock();
        const r = this.monotonicNow();
        try {
          n = await this.runQueuedControlRpc(this.queues.presign, "rpc", () => this.client.presignWrites({
            agentId: this.agentId,
            files: t.map(e => {
              const t = i.get(e.relPath);
              return {
                relPath: e.relPath,
                sha: e.sha,
                size: e.size,
                ...(void 0 !== t ? {
                  multipartParts: e.multipartParts,
                  ...t
                } : {})
              };
            }),
            signal: this.activeRoundSignal
          }), "presign_writes");
        } catch (e) {
          if (this.rethrowIfRoundAbort(e), de(e)) throw e;
          if (!Q(e, G.C.FailedPrecondition) && !Q(e, G.C.InvalidArgument)) throw e;
          const n = t.filter(e => !i.has(e.relPath)),
            r = pe(e),
            o = void 0 !== r ? t : n.length > 0 ? n : t;
          for (const t of o) void 0 !== r ? this.parkQuotaExceededEntry({
            relPath: t.relPath,
            absPath: t.absPath,
            summary: s,
            quota: r,
            message: fe(e, "Agent-store quota exceeded")
          }) : this.parkPushEntry({
            relPath: t.relPath,
            summary: s,
            message: e instanceof Error ? e.message : "Terminal push rejection from presignWrites"
          });
          return;
        }
        s.presignMs = (s.presignMs ?? 0) + (this.monotonicNow() - r), this.throwIfRoundAborted();
        const o = new Map();
        for (const e of n) {
          let t;
          try {
            t = v(e.relPath);
          } catch (t) {
            s.errors.push({
              relPath: e.relPath,
              code: "presign_response_mismatch",
              message: `Server returned an unsafe relPath: ${e.relPath} (${t instanceof Error ? t.message : String(t)})`
            });
            continue;
          }
          o.set(t, e);
        }
        const a = await this.processMultipartWrites({
            candidates: t,
            presignedByPath: o,
            preconditionByPath: i,
            summary: s
          }),
          d = this.monotonicNow();
        await Promise.all(t.map(async e => {
          if (await this.assertRoundStillOwnsLock(e.relPath, {
            bypassCache: !0
          }), a.has(e.relPath)) return;
          const t = o.get(e.relPath);
          if (void 0 === t) return void s.errors.push({
            relPath: e.relPath,
            code: "presign_response_mismatch",
            message: `Server returned no presigned URL for ${e.relPath}`
          });
          if (t.sha !== e.sha) return void s.errors.push({
            relPath: e.relPath,
            code: "presign_response_mismatch",
            message: `Presigned write sha mismatch for ${e.relPath} (got ${t.sha}, expected ${e.sha})`
          });
          const n = i.get(e.relPath);
          if ($o(t, this.now())) {
            try {
              await this.refreshAndCompleteLegacyWrite({
                candidate: e,
                precondition: n,
                summary: s
              });
            } catch (t) {
              if (this.tryParkQuotaExceeded({
                relPath: e.relPath,
                absPath: e.absPath,
                summary: s,
                error: t
              })) return;
              s.errors.push(zo(e.relPath, t));
            }
            return;
          }
          if (Bo(t)) {
            if (void 0 === n || void 0 === t.conflict) return void s.errors.push({
              relPath: e.relPath,
              code: "presign_response_mismatch",
              message: `Conflict-directed write for ${e.relPath} did not include a conflict target and write precondition`
            });
            try {
              await this.handleWriteConflict({
                candidate: e,
                conflict: t.conflict,
                precondition: n,
                summary: s,
                suppressIfRemoteIdentical: !0 === t.primaryPreconditionFailed
              });
            } catch (t) {
              if (this.rethrowIfRoundAbort(t, e.relPath), this.rethrowIfLockLost(t), this.tryParkQuotaExceeded({
                relPath: e.relPath,
                absPath: e.absPath,
                summary: s,
                error: t
              })) return;
              this.emitConflictFallbackFailed({
                candidate: e
              }), s.errors.push(zo(e.relPath, t));
            }
            return;
          }
          if (t.expiresAtMs <= this.now()) {
            try {
              await this.refreshAndCompleteLegacyWrite({
                candidate: e,
                precondition: n,
                summary: s
              });
            } catch (t) {
              if (this.tryParkQuotaExceeded({
                relPath: e.relPath,
                absPath: e.absPath,
                summary: s,
                error: t
              })) return;
              s.errors.push(zo(e.relPath, t));
            }
            return;
          }
          const r = void 0 !== n && void 0 === t.conflict;
          if (r && Uo(t)) s.errors.push({
            relPath: e.relPath,
            code: "presign_response_mismatch",
            message: `Presigned write for ${e.relPath} carries a conditional header but no conflict instruction`
          });else try {
            const i = await this.uploadPrimaryWithConflictRetry(e, t, s);
            this.recordPrimaryPushSuccess({
              candidate: e,
              etag: i.etag,
              summary: s
            }), r && s.conflictProtectionDowngrades++;
          } catch (i) {
            if (this.rethrowIfRoundAbort(i, e.relPath), this.rethrowIfLockLost(i), de(i)) throw i;
            if (Q(i, G.C.FailedPrecondition) || Q(i, G.C.InvalidArgument)) {
              const t = pe(i);
              return void (void 0 !== t ? this.parkQuotaExceededEntry({
                relPath: e.relPath,
                absPath: e.absPath,
                summary: s,
                quota: t,
                message: fe(i, "Agent-store quota exceeded")
              }) : this.parkPushEntry({
                relPath: e.relPath,
                summary: s,
                message: i instanceof Error ? i.message : "Terminal push rejection during upload"
              }));
            }
            if (Oo(i)) {
              try {
                await this.refreshAndCompleteLegacyWrite({
                  candidate: e,
                  precondition: n,
                  summary: s
                });
              } catch (t) {
                if (this.tryParkQuotaExceeded({
                  relPath: e.relPath,
                  absPath: e.absPath,
                  summary: s,
                  error: t
                })) return;
                s.errors.push(zo(e.relPath, t));
              }
              return;
            }
            if (Lo(i) && void 0 !== n && void 0 !== t.conflict) try {
              return void (await this.handleWriteConflict({
                candidate: e,
                conflict: t.conflict,
                precondition: n,
                summary: s,
                suppressIfRemoteIdentical: !0
              }));
            } catch (t) {
              if (this.rethrowIfRoundAbort(t, e.relPath), this.rethrowIfLockLost(t), this.tryParkQuotaExceeded({
                relPath: e.relPath,
                absPath: e.absPath,
                summary: s,
                error: t
              })) return;
              return this.emitConflictFallbackFailed({
                candidate: e
              }), void s.errors.push(zo(e.relPath, t));
            }
            s.errors.push(zo(e.relPath, i));
          }
        })), s.uploadMs = (s.uploadMs ?? 0) + (this.monotonicNow() - d);
      }
      async processMultipartWrites(e) {
        const t = new Set(),
          i = new Map(),
          s = [];
        return await this.withPendingMultipartContexts(i, async () => {
          for (const n of e.candidates) {
            const r = e.presignedByPath.get(n.relPath);
            if (void 0 === r) continue;
            const o = Bo(r);
            if (!(void 0 !== r.multipart || void 0 !== r.conflict?.multipart)) continue;
            const a = e.preconditionByPath.get(n.relPath);
            try {
              if (this.registerMultipartContexts({
                presign: r,
                pendingContexts: i
              }), r.sha !== n.sha || void 0 === a) continue;
              let d;
              if (o) {
                const i = r.conflict;
                if (void 0 === i?.multipart) continue;
                if (!0 === r.primaryPreconditionFailed && (await this.trySuppressIdenticalWriteConflict(n, e.summary))) {
                  t.add(n.relPath);
                  continue;
                }
                d = {
                  target: "conflict",
                  candidate: n,
                  presign: r,
                  conflict: i,
                  upload: i.multipart,
                  precondition: a,
                  restartCount: 0,
                  conflictRenameCount: 0,
                  expiryRefreshCount: 0
                };
              } else {
                if (void 0 === r.multipart) continue;
                if (void 0 === r.conflict) throw new Ao({
                  code: "presign_response_mismatch",
                  relPath: n.relPath,
                  message: `Multipart primary write for ${n.relPath} did not include conflict protection`
                });
                d = {
                  target: "primary",
                  candidate: n,
                  presign: r,
                  upload: r.multipart,
                  precondition: a,
                  restartCount: 0,
                  conflictRenameCount: 0,
                  expiryRefreshCount: 0
                };
              }
              s.push(d), t.add(n.relPath);
            } catch (t) {
              this.rethrowIfRoundAbort(t, n.relPath), e.summary.errors.push(zo(n.relPath, t));
            }
          }
          let n = s;
          for (; n.length > 0;) n = await this.runMultipartWorkWave({
            works: n,
            pendingContexts: i,
            summary: e.summary
          });
          return t;
        });
      }
      async runMultipartWorkWave(e) {
        const t = await Promise.all(e.works.map(async t => {
            let i = t;
            try {
              for (; i.upload.partUrlsExpiresAtMs <= this.now() || $o(i.presign, this.now());) {
                const t = await this.refreshExpiredMultipartWork({
                  work: i,
                  pendingContexts: e.pendingContexts,
                  summary: e.summary
                });
                if (void 0 === t) return {
                  kind: "finished"
                };
                i = t;
              }
              return {
                kind: "uploaded",
                entry: await this.uploadMultipartWork(i, e.pendingContexts)
              };
            } catch (t) {
              if (this.rethrowIfRoundAbort(t, i.candidate.relPath), this.rethrowIfLockLost(t), Oo(t)) try {
                const t = await this.refreshExpiredMultipartWork({
                  work: i,
                  pendingContexts: e.pendingContexts,
                  summary: e.summary
                });
                return void 0 === t ? {
                  kind: "finished"
                } : {
                  kind: "retry",
                  work: t
                };
              } catch (t) {
                return this.rethrowIfRoundAbort(t, i.candidate.relPath), this.rethrowIfLockLost(t), this.tryParkQuotaExceeded({
                  relPath: i.candidate.relPath,
                  absPath: i.candidate.absPath,
                  summary: e.summary,
                  error: t
                }) ? {
                  kind: "finished"
                } : (e.summary.errors.push(zo(i.candidate.relPath, t)), {
                  kind: "finished"
                });
              }
              return this.tryParkQuotaExceeded({
                relPath: i.candidate.relPath,
                absPath: i.candidate.absPath,
                summary: e.summary,
                error: t
              }) || e.summary.errors.push(zo(i.candidate.relPath, t)), {
                kind: "finished"
              };
            }
          })),
          i = t.filter(e => "uploaded" === e.kind).map(e => e.entry),
          s = t.filter(e => "retry" === e.kind).map(e => e.work);
        if (0 === i.length) return s;
        let n;
        this.throwIfRoundAborted();
        try {
          await this.assertRoundStillOwnsLock(void 0, {
            bypassCache: !0
          }), n = await this.completeMultipartWithTransientRetries(i);
        } catch (t) {
          this.rethrowIfRoundAbort(t), this.rethrowIfLockLost(t);
          for (const s of i) this.tryParkQuotaExceeded({
            relPath: s.work.candidate.relPath,
            absPath: s.work.candidate.absPath,
            summary: e.summary,
            error: t
          }) || e.summary.errors.push(zo(s.work.candidate.relPath, t));
          return s;
        }
        for (let t = 0; t < i.length; t++) {
          const r = i[t],
            o = n[t];
          if (void 0 !== r && void 0 !== o) if ("rpc_error" !== o.kind) try {
            const t = await this.handleMultipartCompletionResult({
              entry: r,
              result: o,
              pendingContexts: e.pendingContexts,
              summary: e.summary
            });
            void 0 !== t && s.push(t);
          } catch (t) {
            if (this.rethrowIfRoundAbort(t, r.work.candidate.relPath), this.rethrowIfLockLost(t), this.tryParkQuotaExceeded({
              relPath: r.work.candidate.relPath,
              absPath: r.work.candidate.absPath,
              summary: e.summary,
              error: t
            })) continue;
            e.summary.errors.push(zo(r.work.candidate.relPath, t));
          } else {
            if (this.rethrowIfRoundAbort(o.error, r.work.candidate.relPath), this.tryParkQuotaExceeded({
              relPath: r.work.candidate.relPath,
              absPath: r.work.candidate.absPath,
              summary: e.summary,
              error: o.error
            })) continue;
            e.summary.errors.push(zo(r.work.candidate.relPath, o.error));
          }
        }
        return s;
      }
      async refreshExpiredMultipartWork(e) {
        if (e.work.expiryRefreshCount >= this.multipartMaxExpiryRefreshes) throw new Ao({
          code: "presigned_url_expired",
          relPath: e.work.candidate.relPath,
          message: `Multipart upload URLs for ${e.work.candidate.relPath} expired again after a fresh presign`,
          retryable: !1
        });
        return await this.assertRoundStillOwnsLock(e.work.candidate.relPath, {
          bypassCache: !0
        }), await this.presignFreshMultipartWork({
          previous: e.work,
          pendingContexts: e.pendingContexts,
          summary: e.summary,
          expiryRefreshCount: e.work.expiryRefreshCount + 1
        });
      }
      async uploadMultipartWork(e, t) {
        const i = "primary" === e.target ? e.candidate.relPath : e.conflict.relPath;
        this.validateMultipartInstruction(e);
        const s = e.candidate.multipartParts;
        if (void 0 === s) throw new Ao({
          code: "presign_response_mismatch",
          relPath: e.candidate.relPath,
          message: `Multipart instructions were returned without client part checksums for ${e.candidate.relPath}`
        });
        const n = await Promise.all(e.upload.parts.map(async (n, r) => {
            try {
              const o = s[r];
              if (void 0 === o) throw new Ao({
                code: "presign_response_mismatch",
                relPath: e.candidate.relPath,
                message: `Multipart part ${n.partNumber} was not requested for ${e.candidate.relPath}`
              });
              this.assertPresignedUrlSafe({
                rawUrl: n.url,
                relPath: i
              });
              const a = await this.runQueued(this.queues.s3, async () => (await this.assertRoundStillOwnsLock(i, {
                  bypassCache: !0
                }), this.blobTransfer.uploadPart({
                  url: n.url,
                  relPath: i,
                  absPath: e.candidate.absPath,
                  partNumber: n.partNumber,
                  offset: n.offsetBytes,
                  size: n.sizeBytes,
                  fileSize: e.candidate.size,
                  expiresAtMs: e.upload.partUrlsExpiresAtMs,
                  expectedDev: e.candidate.dev,
                  expectedIno: e.candidate.ino,
                  checksumSha256: o.checksumSha256,
                  presignHeaders: n.headers ?? {},
                  signal: this.activeRoundSignal,
                  ...(void 0 !== this.onRoundProgress ? {
                    onBytes: this.cappedRoundBytes("blob_put_bytes", i, e.candidate.size)
                  } : {})
                })), "network", "blob_put"),
                d = t.get(e.upload.context.uploadId);
              return void 0 !== d && (d.acceptedBytes += n.sizeBytes), {
                kind: "success",
                part: {
                  partNumber: n.partNumber,
                  etag: a.etag,
                  checksumSha256: o.checksumSha256
                }
              };
            } catch (e) {
              return {
                kind: "failure",
                error: e
              };
            }
          })),
          r = n.find(e => "failure" === e.kind);
        if (void 0 !== r) throw r.error;
        const o = n.map(e => {
            if ("failure" === e.kind) throw e.error;
            return e.part;
          }),
          a = await wa({
            absPath: e.candidate.absPath,
            maxBytes: this.maxFileSizeBytes,
            expectedDev: e.candidate.dev,
            expectedIno: e.candidate.ino
          });
        if (a.size !== e.candidate.size || a.sha !== e.candidate.sha) throw new Ao({
          code: "sha_mismatch",
          relPath: e.candidate.relPath,
          message: `Local file ${e.candidate.relPath} changed during multipart upload`
        });
        return {
          work: e,
          completion: {
            context: e.upload.context,
            parts: o
          }
        };
      }
      async completeMultipartWithTransientRetries(e) {
        const t = this.client.completeMultipartWrites;
        if (void 0 === t) throw new Ao({
          code: "upload_failed",
          message: "Agent store client does not support multipart completion"
        });
        const i = new Array(e.length);
        let s = e.map((e, t) => ({
          entry: e,
          index: t
        }));
        for (let e = 1; e <= this.multipartCompleteMaxAttempts && s.length > 0; e++) {
          let n;
          try {
            n = await this.runUnqueuedControlRpc(() => t.call(this.client, {
              agentId: this.agentId,
              completions: s.map(e => e.entry.completion),
              signal: this.activeRoundSignal
            }), "complete_multipart_writes");
          } catch (e) {
            for (const t of s) i[t.index] = {
              kind: "rpc_error",
              error: e
            };
            s = [];
            break;
          }
          const r = [];
          for (let t = 0; t < s.length; t++) {
            const o = s[t],
              a = n[t];
            if (void 0 === o || void 0 === a) throw new Ao({
              code: "presign_response_mismatch",
              message: "Multipart completion response did not match its request"
            });
            "failure" === a.kind && "transient" === a.code && e < this.multipartCompleteMaxAttempts ? r.push(o) : i[o.index] = a;
          }
          s = r;
        }
        return i.map(e => {
          if (void 0 === e) throw new Ao({
            code: "upload_failed",
            message: "Multipart completion exhausted transient retries"
          });
          return e;
        });
      }
      async handleMultipartCompletionResult(e) {
        const {
          work: t
        } = e.entry;
        if ("success" === e.result.kind) return e.pendingContexts.delete(t.upload.context.uploadId), void ("primary" === t.target ? this.recordPrimaryPushSuccess({
          candidate: t.candidate,
          etag: e.result.etag,
          summary: e.summary
        }) : await this.handleWriteConflict({
          candidate: t.candidate,
          conflict: t.conflict,
          precondition: t.precondition,
          summary: e.summary,
          completedUpload: {
            etag: e.result.etag
          }
        }));
        switch (e.result.code) {
          case "precondition_failed":
            if ("primary" === t.target) {
              if (await this.trySuppressIdenticalWriteConflict(t.candidate, e.summary)) return;
              const i = t.presign.conflict;
              if (void 0 === i) throw new Ao({
                code: "write_conflict",
                relPath: t.candidate.relPath,
                message: `Multipart write for ${t.candidate.relPath} lost its precondition without a conflict target`
              });
              return void 0 === i.multipart ? void (await this.handleWriteConflict({
                candidate: t.candidate,
                conflict: i,
                precondition: t.precondition,
                summary: e.summary,
                suppressIfRemoteIdentical: !0
              })) : {
                target: "conflict",
                candidate: t.candidate,
                presign: t.presign,
                conflict: i,
                upload: i.multipart,
                precondition: t.precondition,
                restartCount: t.restartCount,
                conflictRenameCount: t.conflictRenameCount,
                expiryRefreshCount: 0
              };
            }
            if (t.conflictRenameCount >= this.multipartMaxConflictRenames) throw new Ao({
              code: "write_conflict",
              relPath: t.candidate.relPath,
              message: `Multipart conflict target for ${t.candidate.relPath} collided after a fresh presign`
            });
            return await this.presignFreshMultipartWork({
              previous: t,
              pendingContexts: e.pendingContexts,
              summary: e.summary,
              conflictRenameCount: t.conflictRenameCount + 1
            });
          case "restart_required":
            if (t.restartCount >= this.multipartMaxRestarts) throw new Ao({
              code: "upload_failed",
              relPath: t.candidate.relPath,
              message: `Multipart upload for ${t.candidate.relPath} still required restart after a fresh presign`
            });
            return await this.presignFreshMultipartWork({
              previous: t,
              pendingContexts: e.pendingContexts,
              summary: e.summary,
              restartCount: t.restartCount + 1
            });
          case "checksum_mismatch":
            throw new Ao({
              code: "sha_mismatch",
              relPath: t.candidate.relPath,
              message: `Multipart checksum did not match ${t.candidate.relPath}`
            });
          case "upload_not_found":
            {
              const i = e.pendingContexts.get(t.upload.context.uploadId);
              throw void 0 !== i && this.notePendingMultipartAbandoned(i), e.pendingContexts.delete(t.upload.context.uploadId), new Ao({
                code: "upload_failed",
                relPath: t.candidate.relPath,
                message: `Multipart upload for ${t.candidate.relPath} no longer exists`
              });
            }
          case "invalid_parts":
            throw new Ao({
              code: "presign_response_mismatch",
              relPath: t.candidate.relPath,
              message: `Multipart completion rejected the uploaded part list for ${t.candidate.relPath}`
            });
          case "transient":
            throw new Ao({
              code: "upload_failed",
              relPath: t.candidate.relPath,
              message: `Multipart completion exhausted transient retries for ${t.candidate.relPath}`
            });
          case "internal":
          case "unknown":
            throw new Ao({
              code: "upload_failed",
              relPath: t.candidate.relPath,
              message: `Multipart completion failed internally for ${t.candidate.relPath}`
            });
        }
      }