async flushPendingRmdirs(e) {
          const {
              summary: t,
              ackedDeletePaths: r,
              refusals: n,
              presentRelPaths: s
            } = e,
            o = new Set();
          for (const e of r) {
            const t = da(e);
            void 0 !== t && "" !== t && o.add(t);
          }
          for (const t of this.index.listPendingRmdirs()) (void 0 === e.scopeRelPaths || ga(t.relPath, e.scopeRelPaths)) && o.add(t.relPath);
          if (0 === o.size) return;
          const i = this.client.rmdir?.bind(this.client),
            c = e => (this.index.hasLiveDescendantFiles(e) || function (e, t) {
              if ("" === t) return e.size > 0;
              const r = `${t}/`;
              for (const t of e) if (t.startsWith(r)) return !0;
              return !1;
            }(s, e) || !!ia(n, e)) && (this.index.removePendingRmdir(e), !0);
          if (void 0 === i) {
            for (const e of o) c(e) || this.hasPendingDeletesUnder(e) || this.index.hasPendingRmdir(e) || this.index.upsertPendingRmdir({
              relPath: e,
              requestedAtMs: this.now()
            });
            return;
          }
          for (const e of o) c(e) || this.index.upsertPendingRmdir({
            relPath: e,
            requestedAtMs: this.now()
          });
          const l = [...o].sort(fa),
            u = new Set();
          let d = 0;
          for (; l.length > 0;) {
            const e = l.shift();
            if ("" === e || u.has(e)) continue;
            if (u.add(e), ha(e) > aa) {
              this.index.removePendingRmdir(e);
              const t = da(e);
              void 0 === t || "" === t || u.has(t) || (this.index.upsertPendingRmdir({
                relPath: t,
                requestedAtMs: this.now()
              }), l.push(t), l.sort(fa));
              continue;
            }
            if (this.hasPendingDeletesUnder(e)) continue;
            if (c(e)) continue;
            let r;
            try {
              r = T({
                base: this.filesDir,
                relPath: e
              });
            } catch (t) {
              if (t instanceof f) {
                this.index.removePendingRmdir(e);
                continue;
              }
              if (!$a(t) || "ENOENT" !== t.code) continue;
              r = {
                kind: "absent"
              };
            }
            if ("refused" === r.kind) {
              if (!(r.refusal.relPath === e && "not_regular_file" === r.refusal.reason)) {
                this.index.removePendingRmdir(e);
                continue;
              }
            }
            if ("directory" === r.kind) continue;
            if (d >= ca) break;
            this.index.upsertPendingRmdir({
              relPath: e,
              requestedAtMs: this.now()
            }), await this.assertRoundStillOwnsLock(), d += 1;
            try {
              await this.runQueuedControlRpc(this.queues.presign, "rpc", () => i({
                agentId: this.agentId,
                relPath: e,
                signal: this.activeRoundSignal
              }), "rmdir");
            } catch (r) {
              if (this.rethrowIfRoundAbort(r), r instanceof a) {
                this.index.removePendingRmdir(e);
                let t = da(e);
                for (; void 0 !== t && "" !== t;) this.index.removePendingRmdir(t), u.add(t), t = da(t);
                continue;
              }
              return void t.errors.push({
                relPath: e,
                code: "delete_failed",
                message: `Failed to rmdir ${e}: ${r instanceof Error ? r.message : String(r)}`
              });
            }
            this.index.removePendingRmdir(e), t.rmdirPushed = (t.rmdirPushed ?? 0) + 1;
            const n = da(e);
            void 0 === n || "" === n || u.has(n) || (this.index.upsertPendingRmdir({
              relPath: n,
              requestedAtMs: this.now()
            }), l.push(n), l.sort(fa));
          }
        }
        hasPendingDeletesUnder(e) {
          return this.index.hasPendingDeletesUnder(e);
        }
        hasLiveIndexRowsUnder(e) {
          return this.index.hasLiveFilesUnder(e);
        }
        async pushAll(e = Ja()) {
          this.ensureDirsExist(), void 0 === this.activeRoundSignal && this.unboundByteBudgets.clear(), this.stripJournaledPendingConflictMirrors(), this.roundJournaledConflictEmits = [], this.flushPendingConflictJournalEmits();
          try {
            return await this.pushAllBody(e);
          } finally {
            this.stripJournaledPendingConflictMirrors();
          }
        }
        async pushAllBody(e) {
          this.markRoundPhase("walk");
          const t = E(this.filesDir);
          e.reservedPathsSkipped = (e.reservedPathsSkipped ?? 0) + function (e) {
            const t = [];
            let r = 0;
            for (const n of e.files) (0, Jt.TM)(n.relPath) ? r++ : t.push(n);
            return e.files = t, r;
          }(t);
          const r = this.detectScanDeletions(t, e);
          if ("readOnly" === this.syncMode) {
            for (const e of this.index.listPendingDeletes()) this.index.removePendingDelete(e.relPath);
            for (const e of this.index.listPendingRmdirs()) this.index.removePendingRmdir(e.relPath);
          } else "ok" === r && (await this.flushPendingDeletes({
            summary: e,
            presentRelPaths: new Set(t.files.map(e => e.relPath)),
            refusals: t.refusals
          }));
          if ("readOnly" === this.syncMode || "abort_uploads" === r || e.recoveryDisarms > 0) return e;
          for (const r of t.refusals) e.refusals++, e.errors.push({
            relPath: r.relPath,
            code: r.reason,
            message: `Skipped ${r.relPath} (${r.reason})`
          });
          const n = new Map();
          for (const e of this.index.listFiles()) n.set(e.relPath, e);
          const s = [],
            o = new Map();
          for (const r of t.files) {
            const t = r.relPath.toLowerCase(),
              i = o.get(t);
            if (void 0 !== i && i !== r.relPath) {
              e.errors.push({
                relPath: r.relPath,
                code: "case_collision",
                message: `Agent store has case-colliding paths: ${i} and ${r.relPath}`
              });
              continue;
            }
            if (o.set(t, r.relPath), r.size > this.maxFileSizeBytes) {
              e.errors.push({
                relPath: r.relPath,
                code: "file_too_large",
                message: `File ${r.relPath} (${r.size} bytes) exceeds the ${this.maxFileSizeBytes}-byte cap`
              });
              continue;
            }
            const a = n.get(r.relPath),
              c = {
                relPath: r.relPath,
                absPath: r.absPath,
                size: r.size,
                mtimeMs: r.mtimeMs,
                dev: r.dev,
                ino: r.ino,
                existing: a
              };
            s.push(c);
          }
          this.markRoundPhase("hash");
          const i = await Promise.all(s.map(e => this.trackQueue((e, t) => this.queues.hash.enqueue(e, t), () => (this.throwIfRoundAborted(e.relPath), this.hashCandidate(e)), "local", "hash"))),
            a = this.selectUploadable(i, e);
          return await this.uploadHashedCandidates(a, e), e;
        }
        selectUploadable(e, t) {
          const r = [];
          for (const n of e) if ("stat_unchanged" !== n.kind) {
            if ("error" !== n.kind) {
              if ("skip" === n.statFastPathAudit) {
                const e = void 0 !== n.existing && "tombstoned" !== n.existing.state && n.existing.lastSyncedSha === n.sha && n.existing.size === n.size;
                this.noteStatFastPath(e ? "hit" : "mismatch"), e || this.index.clearRecordedStat(n.relPath);
              }
              void 0 === n.existing || "tombstoned" === n.existing.state || n.existing.lastSyncedSha !== n.sha || n.existing.size !== n.size ? this.isPushParked(n.relPath) ? t.pushEntriesParked++ : r.push(n) : (t.filesSkipped++, this.clearPushPark(n.relPath), this.index.upsertFile({
                ...n.existing,
                lastSyncedMs: this.now(),
                recordedStat: this.captureRecordedStat(n)
              }));
            } else t.errors.push({
              relPath: n.relPath,
              code: n.code,
              message: n.message
            });
          } else t.filesSkipped++, this.noteStatFastPath("hit"), this.clearPushPark(n.relPath), this.index.upsertFile({
            ...n.existing,
            lastSyncedMs: this.now()
          });
          return r;
        }
        async uploadHashedCandidates(e, t, r = {}) {
          if (0 === e.length) return;
          this.markRoundPhase("push");
          const {
            preconditions: n,
            skippedDueToListingFailure: s
          } = await this.resolvePushPreconditions(e, t, {
            preferProbeForLegacy: r.preferProbeForLegacy
          });
          let o = e.filter(e => !s.has(e.relPath));
          if (0 !== o.length) {
            this.throwIfRoundAborted(), "size_asc" === this.pushOrder && (o = [...o].sort((e, t) => e.size - t.size));
            for (let e = 0; e < o.length; e += this.multipartPresignWindowSize) await this.pushUploadWindow({
              candidates: o.slice(e, e + this.multipartPresignWindowSize),
              preconditionByPath: n,
              summary: t,
              signal: r.signal
            });
          }
        }
        async pushUploadWindow(e) {
          const t = e.candidates,
            r = e.preconditionByPath,
            n = e.summary;
          let s;
          this.throwIfRoundAborted(), await this.assertRoundStillOwnsLock();
          const o = this.monotonicNow();
          try {
            s = await this.runQueuedControlRpc(this.queues.presign, "rpc", () => this.client.presignWrites({
              agentId: this.agentId,
              files: t.map(e => {
                const t = r.get(e.relPath);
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
            if (this.rethrowIfRoundAbort(e), we(e)) throw e;
            if (!ie(e, se.C.FailedPrecondition) && !ie(e, se.C.InvalidArgument)) throw e;
            const s = t.filter(e => !r.has(e.relPath)),
              o = Ee(e),
              i = void 0 !== o ? t : s.length > 0 ? s : t;
            for (const t of i) void 0 !== o ? this.parkQuotaExceededEntry({
              relPath: t.relPath,
              absPath: t.absPath,
              summary: n,
              quota: o,
              message: xe(e, "Agent-store quota exceeded")
            }) : this.parkPushEntry({
              relPath: t.relPath,
              summary: n,
              message: e instanceof Error ? e.message : "Terminal push rejection from presignWrites"
            });
            return;
          }
          n.presignMs = (n.presignMs ?? 0) + (this.monotonicNow() - o), this.throwIfRoundAborted();
          const i = new Map();
          for (const e of s) {
            let t;
            try {
              t = w(e.relPath);
            } catch (t) {
              n.errors.push({
                relPath: e.relPath,
                code: "presign_response_mismatch",
                message: `Server returned an unsafe relPath: ${e.relPath} (${t instanceof Error ? t.message : String(t)})`
              });
              continue;
            }
            i.set(t, e);
          }
          const a = await this.processMultipartWrites({
              candidates: t,
              presignedByPath: i,
              preconditionByPath: r,
              summary: n
            }),
            c = this.monotonicNow();
          await Promise.all(t.map(async e => {
            if (await this.assertRoundStillOwnsLock(e.relPath, {
              bypassCache: !0
            }), a.has(e.relPath)) return;
            const t = i.get(e.relPath);
            if (void 0 === t) return void n.errors.push({
              relPath: e.relPath,
              code: "presign_response_mismatch",
              message: `Server returned no presigned URL for ${e.relPath}`
            });
            if (t.sha !== e.sha) return void n.errors.push({
              relPath: e.relPath,
              code: "presign_response_mismatch",
              message: `Presigned write sha mismatch for ${e.relPath} (got ${t.sha}, expected ${e.sha})`
            });
            const s = r.get(e.relPath);
            if (Zi(t, this.now())) {
              try {
                await this.refreshAndCompleteLegacyWrite({
                  candidate: e,
                  precondition: s,
                  summary: n
                });
              } catch (t) {
                if (this.tryParkQuotaExceeded({
                  relPath: e.relPath,
                  absPath: e.absPath,
                  summary: n,
                  error: t
                })) return;
                n.errors.push(ra(e.relPath, t));
              }
              return;
            }
            if (Xi(t)) {
              if (void 0 === s || void 0 === t.conflict) return void n.errors.push({
                relPath: e.relPath,
                code: "presign_response_mismatch",
                message: `Conflict-directed write for ${e.relPath} did not include a conflict target and write precondition`
              });
              try {
                await this.handleWriteConflict({
                  candidate: e,
                  conflict: t.conflict,
                  precondition: s,
                  summary: n,
                  suppressIfRemoteIdentical: !0 === t.primaryPreconditionFailed
                });
              } catch (t) {
                if (this.rethrowIfRoundAbort(t, e.relPath), this.rethrowIfLockLost(t), this.tryParkQuotaExceeded({
                  relPath: e.relPath,
                  absPath: e.absPath,
                  summary: n,
                  error: t
                })) return;
                this.emitConflictFallbackFailed({
                  candidate: e
                }), n.errors.push(ra(e.relPath, t));
              }
              return;
            }
            if (t.expiresAtMs <= this.now()) {
              try {
                await this.refreshAndCompleteLegacyWrite({
                  candidate: e,
                  precondition: s,
                  summary: n
                });
              } catch (t) {
                if (this.tryParkQuotaExceeded({
                  relPath: e.relPath,
                  absPath: e.absPath,
                  summary: n,
                  error: t
                })) return;
                n.errors.push(ra(e.relPath, t));
              }
              return;
            }
            const o = void 0 !== s && void 0 === t.conflict;
            if (o && ea(t)) n.errors.push({
              relPath: e.relPath,
              code: "presign_response_mismatch",
              message: `Presigned write for ${e.relPath} carries a conditional header but no conflict instruction`
            });else try {
              const r = await this.uploadPrimaryWithConflictRetry(e, t, n);
              this.recordPrimaryPushSuccess({
                candidate: e,
                etag: r.etag,
                summary: n
              }), o && n.conflictProtectionDowngrades++;
            } catch (r) {
              if (this.rethrowIfRoundAbort(r, e.relPath), this.rethrowIfLockLost(r), we(r)) throw r;
              if (ie(r, se.C.FailedPrecondition) || ie(r, se.C.InvalidArgument)) {
                const t = Ee(r);
                return void (void 0 !== t ? this.parkQuotaExceededEntry({
                  relPath: e.relPath,
                  absPath: e.absPath,
                  summary: n,
                  quota: t,
                  message: xe(r, "Agent-store quota exceeded")
                }) : this.parkPushEntry({
                  relPath: e.relPath,
                  summary: n,
                  message: r instanceof Error ? r.message : "Terminal push rejection during upload"
                }));
              }
              if (Qi(r)) {
                try {
                  await this.refreshAndCompleteLegacyWrite({
                    candidate: e,
                    precondition: s,
                    summary: n
                  });
                } catch (t) {
                  if (this.tryParkQuotaExceeded({
                    relPath: e.relPath,
                    absPath: e.absPath,
                    summary: n,
                    error: t
                  })) return;
                  n.errors.push(ra(e.relPath, t));
                }
                return;
              }
              if (Yi(r) && void 0 !== s && void 0 !== t.conflict) try {
                return void (await this.handleWriteConflict({
                  candidate: e,
                  conflict: t.conflict,
                  precondition: s,
                  summary: n,
                  suppressIfRemoteIdentical: !0
                }));
              } catch (t) {
                if (this.rethrowIfRoundAbort(t, e.relPath), this.rethrowIfLockLost(t), this.tryParkQuotaExceeded({
                  relPath: e.relPath,
                  absPath: e.absPath,
                  summary: n,
                  error: t
                })) return;
                return this.emitConflictFallbackFailed({
                  candidate: e
                }), void n.errors.push(ra(e.relPath, t));
              }
              n.errors.push(ra(e.relPath, r));
            }
          })), n.uploadMs = (n.uploadMs ?? 0) + (this.monotonicNow() - c);
        }
        async processMultipartWrites(e) {
          const t = new Set(),
            r = new Map(),
            n = [];
          return await this.withPendingMultipartContexts(r, async () => {
            for (const s of e.candidates) {
              const o = e.presignedByPath.get(s.relPath);
              if (void 0 === o) continue;
              const i = Xi(o);
              if (!(void 0 !== o.multipart || void 0 !== o.conflict?.multipart)) continue;
              const a = e.preconditionByPath.get(s.relPath);
              try {
                if (this.registerMultipartContexts({
                  presign: o,
                  pendingContexts: r
                }), o.sha !== s.sha || void 0 === a) continue;
                let c;
                if (i) {
                  const r = o.conflict;
                  if (void 0 === r?.multipart) continue;
                  if (!0 === o.primaryPreconditionFailed && (await this.trySuppressIdenticalWriteConflict(s, e.summary))) {
                    t.add(s.relPath);
                    continue;
                  }
                  c = {
                    target: "conflict",
                    candidate: s,
                    presign: o,
                    conflict: r,
                    upload: r.multipart,
                    precondition: a,
                    restartCount: 0,
                    conflictRenameCount: 0,
                    expiryRefreshCount: 0
                  };
                } else {
                  if (void 0 === o.multipart) continue;
                  if (void 0 === o.conflict) throw new zi({
                    code: "presign_response_mismatch",
                    relPath: s.relPath,
                    message: `Multipart primary write for ${s.relPath} did not include conflict protection`
                  });
                  c = {
                    target: "primary",
                    candidate: s,
                    presign: o,
                    upload: o.multipart,
                    precondition: a,
                    restartCount: 0,
                    conflictRenameCount: 0,
                    expiryRefreshCount: 0
                  };
                }
                n.push(c), t.add(s.relPath);
              } catch (t) {
                this.rethrowIfRoundAbort(t, s.relPath), e.summary.errors.push(ra(s.relPath, t));
              }
            }
            let s = n;
            for (; s.length > 0;) s = await this.runMultipartWorkWave({
              works: s,
              pendingContexts: r,
              summary: e.summary
            });
            return t;
          });
        }
        async runMultipartWorkWave(e) {
          const t = await Promise.all(e.works.map(async t => {
              let r = t;
              try {
                for (; r.upload.partUrlsExpiresAtMs <= this.now() || Zi(r.presign, this.now());) {
                  const t = await this.refreshExpiredMultipartWork({
                    work: r,
                    pendingContexts: e.pendingContexts,
                    summary: e.summary
                  });
                  if (void 0 === t) return {
                    kind: "finished"
                  };
                  r = t;
                }
                return {
                  kind: "uploaded",
                  entry: await this.uploadMultipartWork(r, e.pendingContexts)
                };
              } catch (t) {
                if (this.rethrowIfRoundAbort(t, r.candidate.relPath), this.rethrowIfLockLost(t), Qi(t)) try {
                  const t = await this.refreshExpiredMultipartWork({
                    work: r,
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
                  return this.rethrowIfRoundAbort(t, r.candidate.relPath), this.rethrowIfLockLost(t), this.tryParkQuotaExceeded({
                    relPath: r.candidate.relPath,
                    absPath: r.candidate.absPath,
                    summary: e.summary,
                    error: t
                  }) ? {
                    kind: "finished"
                  } : (e.summary.errors.push(ra(r.candidate.relPath, t)), {
                    kind: "finished"
                  });
                }
                return this.tryParkQuotaExceeded({
                  relPath: r.candidate.relPath,
                  absPath: r.candidate.absPath,
                  summary: e.summary,
                  error: t
                }) || e.summary.errors.push(ra(r.candidate.relPath, t)), {
                  kind: "finished"
                };
              }
            })),
            r = t.filter(e => "uploaded" === e.kind).map(e => e.entry),
            n = t.filter(e => "retry" === e.kind).map(e => e.work);
          if (0 === r.length) return n;
          let s;
          this.throwIfRoundAborted();
          try {
            await this.assertRoundStillOwnsLock(void 0, {
              bypassCache: !0
            }), s = await this.completeMultipartWithTransientRetries(r);
          } catch (t) {
            this.rethrowIfRoundAbort(t), this.rethrowIfLockLost(t);
            for (const n of r) this.tryParkQuotaExceeded({
              relPath: n.work.candidate.relPath,
              absPath: n.work.candidate.absPath,
              summary: e.summary,
              error: t
            }) || e.summary.errors.push(ra(n.work.candidate.relPath, t));
            return n;
          }
          for (let t = 0; t < r.length; t++) {
            const o = r[t],
              i = s[t];
            if (void 0 !== o && void 0 !== i) if ("rpc_error" !== i.kind) try {
              const t = await this.handleMultipartCompletionResult({
                entry: o,
                result: i,
                pendingContexts: e.pendingContexts,
                summary: e.summary
              });
              void 0 !== t && n.push(t);
            } catch (t) {
              if (this.rethrowIfRoundAbort(t, o.work.candidate.relPath), this.rethrowIfLockLost(t), this.tryParkQuotaExceeded({
                relPath: o.work.candidate.relPath,
                absPath: o.work.candidate.absPath,
                summary: e.summary,
                error: t
              })) continue;
              e.summary.errors.push(ra(o.work.candidate.relPath, t));
            } else {
              if (this.rethrowIfRoundAbort(i.error, o.work.candidate.relPath), this.tryParkQuotaExceeded({
                relPath: o.work.candidate.relPath,
                absPath: o.work.candidate.absPath,
                summary: e.summary,
                error: i.error
              })) continue;
              e.summary.errors.push(ra(o.work.candidate.relPath, i.error));
            }
          }
          return n;
        }
        async refreshExpiredMultipartWork(e) {
          if (e.work.expiryRefreshCount >= this.multipartMaxExpiryRefreshes) throw new zi({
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
          const r = "primary" === e.target ? e.candidate.relPath : e.conflict.relPath;
          this.validateMultipartInstruction(e);
          const n = e.candidate.multipartParts;
          if (void 0 === n) throw new zi({
            code: "presign_response_mismatch",
            relPath: e.candidate.relPath,
            message: `Multipart instructions were returned without client part checksums for ${e.candidate.relPath}`
          });
          const s = await Promise.all(e.upload.parts.map(async (s, o) => {
              try {
                const i = n[o];
                if (void 0 === i) throw new zi({
                  code: "presign_response_mismatch",
                  relPath: e.candidate.relPath,
                  message: `Multipart part ${s.partNumber} was not requested for ${e.candidate.relPath}`
                });
                this.assertPresignedUrlSafe({
                  rawUrl: s.url,
                  relPath: r
                });
                const a = await this.runQueued(this.queues.s3, async () => (await this.assertRoundStillOwnsLock(r, {
                    bypassCache: !0
                  }), this.blobTransfer.uploadPart({
                    url: s.url,
                    relPath: r,
                    absPath: e.candidate.absPath,
                    partNumber: s.partNumber,
                    offset: s.offsetBytes,
                    size: s.sizeBytes,
                    fileSize: e.candidate.size,
                    expiresAtMs: e.upload.partUrlsExpiresAtMs,
                    expectedDev: e.candidate.dev,
                    expectedIno: e.candidate.ino,
                    checksumSha256: i.checksumSha256,
                    presignHeaders: s.headers ?? {},
                    signal: this.activeRoundSignal,
                    ...(void 0 !== this.onRoundProgress ? {
                      onBytes: this.cappedRoundBytes("blob_put_bytes", r, e.candidate.size)
                    } : {})
                  })), "network", "blob_put"),
                  c = t.get(e.upload.context.uploadId);
                return void 0 !== c && (c.acceptedBytes += s.sizeBytes), {
                  kind: "success",
                  part: {
                    partNumber: s.partNumber,
                    etag: a.etag,
                    checksumSha256: i.checksumSha256
                  }
                };
              } catch (e) {
                return {
                  kind: "failure",
                  error: e
                };
              }
            })),
            o = s.find(e => "failure" === e.kind);
          if (void 0 !== o) throw o.error;
          const i = s.map(e => {
              if ("failure" === e.kind) throw e.error;
              return e.part;
            }),
            a = await Ba({
              absPath: e.candidate.absPath,
              maxBytes: this.maxFileSizeBytes,
              expectedDev: e.candidate.dev,
              expectedIno: e.candidate.ino
            });
          if (a.size !== e.candidate.size || a.sha !== e.candidate.sha) throw new zi({
            code: "sha_mismatch",
            relPath: e.candidate.relPath,
            message: `Local file ${e.candidate.relPath} changed during multipart upload`
          });
          return {
            work: e,
            completion: {
              context: e.upload.context,
              parts: i
            }
          };
        }
        async completeMultipartWithTransientRetries(e) {
          const t = this.client.completeMultipartWrites;
          if (void 0 === t) throw new zi({
            code: "upload_failed",
            message: "Agent store client does not support multipart completion"
          });
          const r = new Array(e.length);
          let n = e.map((e, t) => ({
            entry: e,
            index: t
          }));
          for (let e = 1; e <= this.multipartCompleteMaxAttempts && n.length > 0; e++) {
            let s;
            try {
              s = await this.runUnqueuedControlRpc(() => t.call(this.client, {
                agentId: this.agentId,
                completions: n.map(e => e.entry.completion),
                signal: this.activeRoundSignal
              }), "complete_multipart_writes");
            } catch (e) {
              for (const t of n) r[t.index] = {
                kind: "rpc_error",
                error: e
              };
              n = [];
              break;
            }
            const o = [];
            for (let t = 0; t < n.length; t++) {
              const i = n[t],
                a = s[t];
              if (void 0 === i || void 0 === a) throw new zi({
                code: "presign_response_mismatch",
                message: "Multipart completion response did not match its request"
              });
              "failure" === a.kind && "transient" === a.code && e < this.multipartCompleteMaxAttempts ? o.push(i) : r[i.index] = a;
            }
            n = o;
          }
          return r.map(e => {
            if (void 0 === e) throw new zi({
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
                const r = t.presign.conflict;
                if (void 0 === r) throw new zi({
                  code: "write_conflict",
                  relPath: t.candidate.relPath,
                  message: `Multipart write for ${t.candidate.relPath} lost its precondition without a conflict target`
                });
                return void 0 === r.multipart ? void (await this.handleWriteConflict({
                  candidate: t.candidate,
                  conflict: r,
                  precondition: t.precondition,
                  summary: e.summary,
                  suppressIfRemoteIdentical: !0
                })) : {
                  target: "conflict",
                  candidate: t.candidate,
                  presign: t.presign,
                  conflict: r,
                  upload: r.multipart,
                  precondition: t.precondition,
                  restartCount: t.restartCount,
                  conflictRenameCount: t.conflictRenameCount,
                  expiryRefreshCount: 0
                };
              }
              if (t.conflictRenameCount >= this.multipartMaxConflictRenames) throw new zi({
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
              if (t.restartCount >= this.multipartMaxRestarts) throw new zi({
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
              throw new zi({
                code: "sha_mismatch",
                relPath: t.candidate.relPath,
                message: `Multipart checksum did not match ${t.candidate.relPath}`
              });
            case "upload_not_found":
              {
                const r = e.pendingContexts.get(t.upload.context.uploadId);
                throw void 0 !== r && this.notePendingMultipartAbandoned(r), e.pendingContexts.delete(t.upload.context.uploadId), new zi({
                  code: "upload_failed",
                  relPath: t.candidate.relPath,
                  message: `Multipart upload for ${t.candidate.relPath} no longer exists`
                });
              }
            case "invalid_parts":
              throw new zi({
                code: "presign_response_mismatch",
                relPath: t.candidate.relPath,
                message: `Multipart completion rejected the uploaded part list for ${t.candidate.relPath}`
              });
            case "transient":
              throw new zi({
                code: "upload_failed",
                relPath: t.candidate.relPath,
                message: `Multipart completion exhausted transient retries for ${t.candidate.relPath}`
              });
            case "internal":
            case "unknown":
              throw new zi({
                code: "upload_failed",
                relPath: t.candidate.relPath,
                message: `Multipart completion failed internally for ${t.candidate.relPath}`
              });
          }
        }