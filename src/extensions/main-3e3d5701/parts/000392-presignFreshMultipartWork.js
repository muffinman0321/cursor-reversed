async presignFreshMultipartWork(e) {
          const t = await this.presignFreshWrite(e.previous.candidate, e.previous.precondition, e.summary);
          this.registerMultipartContexts({
            presign: t,
            pendingContexts: e.pendingContexts
          });
          const r = e.restartCount ?? e.previous.restartCount,
            n = e.conflictRenameCount ?? e.previous.conflictRenameCount,
            s = e.expiryRefreshCount ?? e.previous.expiryRefreshCount;
          if ("conflict" === e.previous.target && !Zi(e.previous.presign, this.now()) || Xi(t)) {
            const o = t.conflict;
            if (void 0 === o) throw new zi({
              code: "presign_response_mismatch",
              relPath: e.previous.candidate.relPath,
              message: `Fresh presign for ${e.previous.candidate.relPath} did not include conflict instructions`
            });
            const i = void 0 === t.lockRedirect && (!0 === t.primaryPreconditionFailed || "conflict" === e.previous.target && void 0 === e.previous.presign.lockRedirect);
            if (i && (await this.trySuppressIdenticalWriteConflict(e.previous.candidate, e.summary))) return;
            return void 0 === o.multipart ? void (await this.handleWriteConflict({
              candidate: e.previous.candidate,
              conflict: o,
              precondition: e.previous.precondition,
              summary: e.summary,
              suppressIfRemoteIdentical: i
            })) : {
              target: "conflict",
              candidate: e.previous.candidate,
              presign: t,
              conflict: o,
              upload: o.multipart,
              precondition: e.previous.precondition,
              restartCount: r,
              conflictRenameCount: n,
              expiryRefreshCount: s
            };
          }
          if (void 0 === t.multipart) try {
            return void (await this.completeFreshLegacyWrite({
              candidate: e.previous.candidate,
              presign: t,
              precondition: e.previous.precondition,
              summary: e.summary
            }));
          } catch (t) {
            if (!Qi(t) || s >= this.multipartMaxExpiryRefreshes) throw t;
            return await this.presignFreshMultipartWork({
              previous: e.previous,
              pendingContexts: e.pendingContexts,
              summary: e.summary,
              restartCount: r,
              conflictRenameCount: n,
              expiryRefreshCount: s + 1
            });
          }
          if (void 0 === t.conflict) throw new zi({
            code: "presign_response_mismatch",
            relPath: e.previous.candidate.relPath,
            message: `Fresh multipart presign for ${e.previous.candidate.relPath} did not include conflict instructions`
          });
          return {
            target: "primary",
            candidate: e.previous.candidate,
            presign: t,
            upload: t.multipart,
            precondition: e.previous.precondition,
            restartCount: r,
            conflictRenameCount: n,
            expiryRefreshCount: s
          };
        }
        async completeFreshLegacyWrite(e) {
          if (Zi(e.presign, this.now())) throw new zi({
            code: "presigned_url_expired",
            relPath: e.candidate.relPath,
            message: `Fresh presign for ${e.candidate.relPath} contained an expired lock redirect`
          });
          if (Xi(e.presign)) {
            if (void 0 === e.presign.conflict || void 0 === e.precondition) throw new zi({
              code: "presign_response_mismatch",
              relPath: e.candidate.relPath,
              message: `Fresh conflict-only presign for ${e.candidate.relPath} did not include a conflict target and write precondition`
            });
            return void (await this.handleWriteConflict({
              candidate: e.candidate,
              conflict: e.presign.conflict,
              precondition: e.precondition,
              summary: e.summary,
              suppressIfRemoteIdentical: !0 === e.presign.primaryPreconditionFailed
            }));
          }
          const t = void 0 !== e.precondition && void 0 === e.presign.conflict;
          if (void 0 === e.presign.conflict && ea(e.presign)) throw new zi({
            code: "presign_response_mismatch",
            relPath: e.candidate.relPath,
            message: `Fresh conditional presign for ${e.candidate.relPath} did not include a conflict target`
          });
          try {
            const r = await this.uploadPrimaryWithConflictRetry(e.candidate, e.presign, e.summary);
            this.recordPrimaryPushSuccess({
              candidate: e.candidate,
              etag: r.etag,
              summary: e.summary
            }), t && e.summary.conflictProtectionDowngrades++;
          } catch (t) {
            if (Yi(t) && void 0 !== e.presign.conflict && void 0 !== e.precondition) return void (await this.handleWriteConflict({
              candidate: e.candidate,
              conflict: e.presign.conflict,
              precondition: e.precondition,
              summary: e.summary,
              suppressIfRemoteIdentical: !0
            }));
            throw t;
          }
        }
        async refreshAndCompleteLegacyWrite(e) {
          await this.withFreshLegacyPresign({
            candidate: e.candidate,
            precondition: e.precondition,
            summary: e.summary,
            operation: async t => {
              await this.completeFreshLegacyWrite({
                candidate: e.candidate,
                presign: t,
                precondition: e.precondition,
                summary: e.summary
              });
            }
          });
        }
        async presignFreshWrite(e, t, r) {
          const n = (await this.runQueuedControlRpc(this.queues.presign, "rpc", () => this.client.presignWrites({
            agentId: this.agentId,
            files: [{
              relPath: e.relPath,
              sha: e.sha,
              size: e.size,
              ...(void 0 !== t ? {
                multipartParts: e.multipartParts,
                ...t
              } : {})
            }],
            signal: this.activeRoundSignal
          }), "presign_writes"))[0];
          if (void 0 === n || n.sha !== e.sha || w(n.relPath) !== e.relPath) throw new zi({
            code: "presign_response_mismatch",
            relPath: e.relPath,
            message: `Fresh presign did not match ${e.relPath}`
          });
          return n;
        }
        async withFreshLegacyPresign(e) {
          const t = new Map();
          return await this.withPendingMultipartContexts(t, async () => {
            const r = await this.presignFreshWrite(e.candidate, e.precondition, e.summary);
            return this.registerMultipartContexts({
              presign: r,
              pendingContexts: t
            }), await e.operation(r);
          });
        }
        registerMultipartContexts(e) {
          for (const t of [e.presign.multipart, e.presign.conflict?.multipart]) {
            if (void 0 === t) continue;
            const r = t.context.uploadId;
            if (0 === r.length || e.pendingContexts.has(r)) throw new zi({
              code: "presign_response_mismatch",
              relPath: e.presign.relPath,
              message: `Multipart presign for ${e.presign.relPath} returned an invalid or duplicate upload context`
            });
            e.pendingContexts.set(r, {
              context: t.context,
              acceptedBytes: 0
            });
          }
        }
        validateMultipartInstruction(e) {
          const {
              candidate: t,
              upload: r
            } = e,
            n = "primary" === e.target ? t.relPath : e.conflict.relPath,
            s = "conflict" === e.target ? "expectAbsent" === r.context.precondition.case && !0 === r.context.precondition.value : void 0 !== e.precondition.baseEtag ? "baseEtag" === r.context.precondition.case && r.context.precondition.value === e.precondition.baseEtag : !0 === e.precondition.expectAbsent && "expectAbsent" === r.context.precondition.case && !0 === r.context.precondition.value,
            o = t.multipartParts;
          if (void 0 === o || w(r.context.relPath) !== w(n) || r.context.sha !== t.sha || r.context.sizeBytes !== t.size || !s || r.context.expectedPartCount !== r.parts.length || o.length !== r.parts.length || 0 === r.context.uploadId.length || 0 === r.context.storeId.length || 0 === r.context.sessionId.length || 0 === r.parts.length || !Number.isFinite(r.partUrlsExpiresAtMs)) throw new zi({
            code: "presign_response_mismatch",
            relPath: t.relPath,
            message: `Multipart instructions did not match ${t.relPath}`
          });
          let i = 0;
          for (let e = 0; e < r.parts.length; e++) {
            const n = r.parts[e],
              s = o[e];
            if (void 0 === n || void 0 === s || n.partNumber !== e + 1 || n.partNumber !== s.partNumber || !Number.isSafeInteger(n.offsetBytes) || n.offsetBytes !== i || n.offsetBytes !== s.offsetBytes || !Number.isSafeInteger(n.sizeBytes) || n.sizeBytes <= 0 || n.sizeBytes !== s.sizeBytes || ta(n.headers ?? {}, "x-amz-checksum-sha256") !== Buffer.from(s.checksumSha256).toString("base64") || 0 === n.url.length) throw new zi({
              code: "presign_response_mismatch",
              relPath: t.relPath,
              message: `Multipart part layout did not match ${t.relPath}`
            });
            i += n.sizeBytes;
          }
          if (i !== t.size) throw new zi({
            code: "presign_response_mismatch",
            relPath: t.relPath,
            message: `Multipart parts did not cover ${t.relPath}`
          });
        }
        async withPendingMultipartContexts(e, t) {
          try {
            return await t();
          } finally {
            await this.abortPendingMultipartContexts(e);
          }
        }
        noteMultipartAbandoned(e) {
          for (const t of e.values()) this.notePendingMultipartAbandoned(t);
        }
        notePendingMultipartAbandoned(e) {
          const t = e.acceptedBytes;
          e.acceptedBytes = 0;
          const r = this.onMultipartAbandoned;
          void 0 === r || t <= 0 || r({
            bytes: t,
            roundAborted: !0 === this.activeRoundSignal?.aborted
          });
        }
        async abortPendingMultipartContexts(e) {
          if (this.noteMultipartAbandoned(e), 0 === e.size) return;
          const t = this.client.abortMultipartWrites;
          if (void 0 !== t) try {
            await this.runUnqueuedControlRpc(() => t.call(this.client, {
              agentId: this.agentId,
              uploads: [...e.values()].map(({
                context: e
              }) => ({
                context: e
              })),
              signal: this.activeRoundSignal
            }), "abort_multipart_writes");
          } catch (e) {
            this.rethrowIfRoundAbort(e);
          }
        }
        recordPrimaryPushSuccess(e) {
          this.clearPushPark(e.candidate.relPath), this.throwIfRoundAborted(e.candidate.relPath), e.summary.filesPushed++, e.summary.bytesPushed += e.candidate.size, this.index.upsertFile({
            relPath: e.candidate.relPath,
            lastSeenEtag: e.etag,
            lastSyncedSha: e.candidate.sha,
            size: e.candidate.size,
            lastSyncedMs: this.now(),
            direction: "pushed",
            recordedStat: this.captureRecordedStat(e.candidate)
          }), this.progressReporter("index_commit")(), this.notePathsRefreshedForParkedFullRound([e.candidate.relPath], e.summary);
        }
        async resolvePushPreconditions(e, t, r = {}) {
          const n = !0 === r.preferProbeForLegacy,
            s = new Map(),
            i = new Set();
          let a,
            c = !1;
          if (e.some(e => void 0 !== e.existing && "tombstoned" !== e.existing.state && (void 0 === e.existing.lastSeenEtag || 0 === e.existing.lastSeenEtag.length)) && !n) try {
            const e = await this.listServerFiles(t, {
                tombstoneMode: o.hw.OMIT
              }),
              r = new Set(),
              n = new Map();
            for (const t of e.files) {
              let e;
              try {
                e = w(t.relPath);
              } catch {
                continue;
              }
              r.add(e);
              const s = ze(t.etag);
              s.length > 0 && n.set(e, s);
            }
            a = {
              listedPaths: r,
              etagByPath: n
            };
          } catch (e) {
            this.rethrowIfRoundAbort(e), c = !0, t.errors.push({
              relPath: void 0,
              code: "list_failed",
              message: `Failed to list agent store for legacy push baselines: ${e instanceof Error ? e.message : String(e)}`
            });
          }
          for (const r of e) {
            if (void 0 === r.existing) {
              s.set(r.relPath, {
                expectAbsent: !0
              });
              continue;
            }
            if ("tombstoned" === r.existing.state) {
              const e = r.existing.tombstoneEtag;
              void 0 !== e && e.length > 0 ? s.set(r.relPath, {
                baseEtag: e
              }) : s.set(r.relPath, {
                expectAbsent: !0
              });
              continue;
            }
            const e = r.existing.lastSeenEtag;
            if (void 0 !== e && e.length > 0) {
              s.set(r.relPath, {
                baseEtag: e
              });
              continue;
            }
            if (n) {
              const e = await this.probeLegacyPushPrecondition(r.relPath, t);
              void 0 === e ? i.add(r.relPath) : s.set(r.relPath, e);
              continue;
            }
            if (c || void 0 === a) {
              i.add(r.relPath);
              continue;
            }
            if (!a.listedPaths.has(r.relPath)) {
              s.set(r.relPath, {
                expectAbsent: !0
              });
              continue;
            }
            const o = a.etagByPath.get(r.relPath);
            if (void 0 !== o) {
              s.set(r.relPath, {
                baseEtag: o
              });
              continue;
            }
            const l = await this.probeLegacyPushPrecondition(r.relPath, t);
            void 0 === l ? i.add(r.relPath) : s.set(r.relPath, l);
          }
          return {
            preconditions: s,
            skippedDueToListingFailure: i
          };
        }
        async probeLegacyPushPrecondition(e, t) {
          try {
            const r = await Cs({
              client: this.client,
              agentId: this.agentId,
              relPath: e,
              fetchImpl: this.fetchImpl,
              validatePresignedUrl: this.validatePresignedUrl,
              runPresign: e => this.runQueuedControlRpc(this.queues.presign, "rpc", e, "presign_reads"),
              runS3: e => this.runQueued(this.queues.s3, e, "network", "blob_get"),
              signal: this.activeRoundSignal
            });
            return t.legacyProbes++, "absent" === r.kind ? {
              expectAbsent: !0
            } : {
              baseEtag: r.etag
            };
          } catch (r) {
            if (we(r)) throw r;
            return this.rethrowIfRoundAbort(r, e), void t.errors.push({
              relPath: e,
              code: "probe_failed",
              message: `Failed to probe agent store object for legacy push baseline: ${r instanceof Error ? r.message : String(r)}`
            });
          }
        }
        isPushParked(e) {
          const t = this.pushParkedUntilMs.get(e);
          return void 0 !== t && (!(this.now() >= t) || (this.pushParkedUntilMs.delete(e), !1));
        }
        clearPushPark(e) {
          this.pushParkedUntilMs.delete(e);
          const t = this.pushParkBackoff.get(e);
          void 0 !== t && (t.recordSuccess(), this.pushParkBackoff.delete(e));
        }
        parkPushEntry(e) {
          let t = this.pushParkBackoff.get(e.relPath);
          void 0 === t && (t = new s({
            baseDelayMs: 5e3,
            maxDelayMs: 9e5,
            jitter: .2
          }), this.pushParkBackoff.set(e.relPath, t));
          const r = t.recordFailure();
          this.pushParkedUntilMs.set(e.relPath, this.now() + r), e.summary.pushEntriesParked++, e.summary.errors.push({
            relPath: e.relPath,
            code: e.code ?? "push_terminal",
            message: `${e.message} (parked ${r}ms)`
          });
        }
        parkQuotaExceededEntry(e) {
          this.parkPushEntry({
            relPath: e.relPath,
            summary: e.summary,
            message: e.message,
            code: "quota_exceeded"
          }), this.emitQuotaExceededJournal({
            relPath: e.relPath,
            absPath: e.absPath,
            quota: e.quota
          });
        }
        tryParkQuotaExceeded(e) {
          if (!ie(e.error, se.C.FailedPrecondition) && !ie(e.error, se.C.InvalidArgument)) return !1;
          if (we(e.error)) return !1;
          const t = Ee(e.error);
          return void 0 !== t && (this.parkQuotaExceededEntry({
            relPath: e.relPath,
            absPath: e.absPath,
            summary: e.summary,
            quota: t,
            message: xe(e.error, "Agent-store quota exceeded")
          }), !0);
        }
        emitQuotaExceededJournal(e) {
          const t = {
            kind: "quota_exceeded",
            storeId: this.agentId,
            originalRelPath: e.relPath,
            originalAbsPath: e.absPath,
            source: "local_sync",
            scopeKind: e.quota.scopeKind,
            limitBytes: e.quota.limitBytes,
            usageBytes: e.quota.usageBytes
          };
          this.emitConflictJournalEventWithRetry(t);
        }
        async uploadPrimaryWithConflictRetry(e, t, r) {
          try {
            return await this.uploadOne(e, t, r);
          } catch (n) {
            if (Yi(n) && 409 === n.httpStatus) return await this.uploadOne(e, t, r);
            throw n;
          }
        }
        async tryRecreateOverListedTombstone(e) {
          this.client.invalidateListCache?.({
            agentId: this.agentId
          });
          const t = wa(e.candidate.relPath);
          let r;
          try {
            r = await this.runQueuedControlRpc(this.queues.list, "listing_page", () => this.client.listFiles({
              agentId: this.agentId,
              relPath: t,
              tombstoneMode: o.hw.INCLUDE,
              signal: this.activeRoundSignal
            }), "list");
          } catch (t) {
            return this.rethrowIfRoundAbort(t, e.candidate.relPath), this.rethrowIfLockLost(t), !1;
          }
          const n = _a(r.tombstoneFloorMs);
          if (void 0 === n) return !1;
          const s = n - this.tombstonePruneSlackMs();
          let i;
          for (const t of r.tombstones ?? []) {
            let r;
            try {
              r = w(t.relPath);
            } catch {
              continue;
            }
            if (r !== e.candidate.relPath) continue;
            const n = ze(t.tombstoneEtag);
            if (!(0 === n.length || t.deletedAtMs <= 0) && !(t.deletedAtMs >= s)) {
              i = n;
              break;
            }
          }
          if (void 0 === i) return !1;
          try {
            const t = await this.presignFreshWrite(e.candidate, {
              baseEtag: i
            }, e.summary);
            if (Xi(t) || void 0 !== t.multipart) return !1;
            const r = await this.uploadPrimaryWithConflictRetry(e.candidate, t, e.summary);
            try {
              return this.recordPrimaryPushSuccess({
                candidate: e.candidate,
                etag: r.etag,
                summary: e.summary
              }), !0;
            } finally {
              this.client.invalidateListCache?.({
                agentId: this.agentId
              });
            }
          } catch (t) {
            return this.rethrowIfRoundAbort(t, e.candidate.relPath), this.rethrowIfLockLost(t), !1;
          }
        }
        async handleWriteConflict(e) {
          const {
            candidate: t,
            precondition: r,
            summary: n
          } = e;
          if (void 0 === e.completedUpload && !0 === e.suppressIfRemoteIdentical && (await this.trySuppressIdenticalWriteConflict(t, n))) return;
          if (void 0 === e.completedUpload && !0 === e.suppressIfRemoteIdentical && !0 === r.expectAbsent && (await this.tryRecreateOverListedTombstone({
            candidate: t,
            summary: n
          }))) return;
          let s = e.conflict,
            o = e.completedUpload;
          if (void 0 === o) {
            let e;
            try {
              s.expiresAtMs <= this.now() ? {
                conflict: s,
                uploaded: o
              } = await this.uploadFreshLegacyConflict(t, r, n) : o = await this.uploadConflict(t, s, n);
            } catch (t) {
              e = t;
            }
            if (void 0 === o) {
              if (this.rethrowIfRoundAbort(e, t.relPath), !Yi(e) && !Qi(e)) throw e;
              ({
                conflict: s,
                uploaded: o
              } = await this.uploadFreshLegacyConflict(t, r, n));
            }
          }
          n.filesConflicted++, n.conflicts.push({
            relPath: t.relPath,
            conflictRelPath: s.relPath,
            conflictEtag: o.etag
          });
          try {
            this.materializeAndRecordConflict({
              candidate: t,
              conflict: s,
              precondition: r,
              uploaded: o
            });
          } catch (e) {
            n.errors.push({
              relPath: t.relPath,
              code: e instanceof zi ? e.code : "upload_failed",
              message: e instanceof Error ? e.message : String(e)
            });
          }
        }
        async trySuppressIdenticalWriteConflict(e, t) {
          if (e.size > Ai) return !1;
          let r;
          try {
            const n = (await this.runQueuedControlRpc(this.queues.presign, "rpc", () => this.client.presignReads({
              agentId: this.agentId,
              relPaths: [e.relPath],
              signal: this.activeRoundSignal
            }), "presign_reads"))[0];
            if (void 0 === n || w(n.relPath) !== e.relPath) return !1;
            if (this.assertPresignedUrlSafe({
              rawUrl: n.url,
              relPath: e.relPath
            }), r = await this.runQueued(this.queues.s3, async () => (this.throwIfRoundAborted(e.relPath), await this.fetchImpl(n.url, {
              redirect: "error",
              ...(void 0 !== this.activeRoundSignal ? {
                signal: this.activeRoundSignal
              } : {})
            })), "network", "blob_get"), 200 !== r.status) return !1;
            const s = ze(r.headers.get("etag") ?? void 0);
            if (0 === s.length) return !1;
            const o = (0, Ps.createHash)("sha256");
            let i = 0;
            const a = this.cappedRoundBytes("blob_get_bytes", e.relPath, e.size);
            if (null !== r.body) {
              const t = r.body.getReader();
              try {
                for (;;) {
                  const r = await t.read();
                  if (r.done) break;
                  if (i += r.value.byteLength, a(r.value.byteLength), i > Math.min(e.size, Ai)) return await t.cancel(), !1;
                  o.update(r.value);
                }
              } finally {
                t.releaseLock();
              }
            }
            if (i !== e.size || o.digest("hex") !== e.sha) return !1;
            const c = await Ba({
              absPath: e.absPath,
              maxBytes: this.maxFileSizeBytes,
              expectedDev: e.dev,
              expectedIno: e.ino
            });
            return c.size === e.size && c.sha === e.sha && (this.clearPushPark(e.relPath), this.throwIfRoundAborted(e.relPath), t.identicalContentConflictsSuppressed = (t.identicalContentConflictsSuppressed ?? 0) + 1, this.index.upsertFile({
              relPath: e.relPath,
              lastSeenEtag: s,
              lastSyncedSha: e.sha,
              size: e.size,
              lastSyncedMs: this.now(),
              direction: "pushed"
            }), this.progressReporter("index_commit")(), !0);
          } catch (t) {
            return this.rethrowIfRoundAbort(t, e.relPath), !1;
          } finally {
            await r?.body?.cancel().catch(() => {});
          }
        }
        materializeAndRecordConflict(e) {
          const {
            candidate: t,
            conflict: r,
            precondition: n,
            uploaded: s
          } = e;
          try {
            this.materializeConflictBookkeeping({
              candidate: t,
              conflict: r,
              precondition: n,
              uploaded: s
            });
          } finally {
            this.client.invalidateListCache?.({
              agentId: this.agentId
            });
          }
        }
        materializeConflictBookkeeping(e) {
          const {
              candidate: t,
              conflict: r,
              precondition: n,
              uploaded: s
            } = e,
            o = this.materializeConflictRename(t, r.relPath);
          if (this.emitConflictJournalEvent({
            candidate: t,
            conflictRelPath: r.relPath,
            precondition: n,
            remoteOnly: void 0 === o
          }), void 0 !== o) {
            this.index.upsertFile({
              relPath: o.canonicalRelPath,
              lastSeenEtag: s.etag,
              lastSyncedSha: t.sha,
              size: t.size,
              lastSyncedMs: this.now(),
              direction: "pushed"
            });
            const e = t.existing?.lastSeenEtag;
            void 0 === t.existing || void 0 !== e && 0 !== e.length || this.index.upsertFile({
              ...t.existing,
              lastSeenEtag: s.etag,
              lastSyncedSha: t.sha,
              size: t.size,
              lastSyncedMs: this.now(),
              direction: "pushed"
            });
          } else {
            const e = t.existing?.lastSeenEtag;
            this.index.upsertFile({
              relPath: t.relPath,
              lastSeenEtag: void 0 !== e && e.length > 0 ? e : s.etag,
              lastSyncedSha: t.sha,
              size: t.size,
              lastSyncedMs: this.now(),
              direction: "pushed"
            });
          }
        }
        emitConflictJournalEvent(e) {
          const t = !0 === e.precondition.expectAbsent ? "create_conflict" : "write_conflict";
          let r;
          try {
            r = k({
              base: this.filesDir,
              relPath: w(e.conflictRelPath)
            });
          } catch {
            r = void 0;
          }
          const n = {
            kind: t,
            storeId: this.agentId,
            originalRelPath: e.candidate.relPath,
            conflictRelPath: e.conflictRelPath,
            originalAbsPath: e.candidate.absPath,
            conflictAbsPath: r,
            preservedBytes: e.candidate.size,
            source: "local_sync",
            remoteOnly: e.remoteOnly
          };
          this.emitConflictJournalEventWithRetry(n);
        }
        emitConflictJournalEventWithRetry(e) {
          this.tryEmitConflictJournalEvent(e) || this.tryEmitConflictJournalEvent(e) || (this.enqueuePendingConflictJournalEmit(e), this.warn(`conflict journal append or dedup refresh failed after retry for ${hi({
            relPath: e.originalRelPath,
            salt: this.pathHashSalt
          })}; conflict preserved remotely and event queued for next push round (failures=${this.conflictJournal.appendFailureCount()})`, void 0));
        }
        tryEmitConflictJournalEvent(e) {
          if (!this.conflictJournal.refreshDedupFromDisk()) return !1;
          const t = this.conflictJournal.wouldDedup(e),
            r = this.conflictJournal.rotationCount(),
            n = this.conflictJournal.emit(e);
          if (this.conflictJournal.rotationCount() !== r) {
            for (const e of this.roundJournaledConflictEmits) this.enqueuePendingConflictJournalEmit(e);
            return t || this.enqueuePendingConflictJournalEmit(e), this.roundJournaledConflictEmits = [], this.warn("conflict journal rotated during emit; re-queued same-round notice(s) into the pending sidecar so a rotation cannot wipe a just-flushed event with nothing left to retry", void 0), n;
          }
          return !!n && (t || (this.roundJournaledConflictEmits.push(e), this.enqueuePendingConflictJournalEmit(e)), !0);
        }
        enqueuePendingConflictJournalEmit(e) {
          this.pendingConflictJournal.enqueue(e);
        }
        flushPendingConflictJournalEmits() {
          if (this.pendingConflictJournal.reload(), !this.conflictJournal.refreshDedupFromDisk()) return;
          if (this.pendingConflictJournal.isEmpty()) return;
          const e = this.pendingConflictJournal.list(),
            t = this.conflictJournal.rotationCount(),
            r = [],
            n = [],
            s = [];
          let o = 0;
          for (const t of e) {
            const e = this.conflictJournal.wouldDedup(t);
            this.conflictJournal.emit(t) ? (s.push(t), e || n.push(t)) : (o++, r.push(t));
          }
          this.conflictJournal.rotationCount() === t ? (this.roundJournaledConflictEmits.push(...n), this.pendingConflictJournal.replaceAll([...r, ...s]), o > 0 && this.warn(`conflict journal pending retry failed for ${o} event(s); will retry on the next push round (pending=${this.pendingConflictJournal.size()}, failures=${this.conflictJournal.appendFailureCount()})`, void 0)) : this.warn(`conflict journal rotated during pending flush; keeping ${this.pendingConflictJournal.size()} queued event(s) for the next push round to avoid losing a rotated notice`, void 0);
        }
        stripJournaledPendingConflictMirrors() {
          if (this.pendingConflictJournal.reload(), !this.conflictJournal.refreshDedupFromDisk()) return;
          if (this.pendingConflictJournal.isEmpty()) return;
          const e = [];
          for (const t of this.pendingConflictJournal.list()) this.conflictJournal.wouldDedup(t) || e.push(t);
          e.length !== this.pendingConflictJournal.size() && this.pendingConflictJournal.replaceAll(e);
        }
        conflictJournalPathsSafeForShutdownFlush() {
          for (const e of [this.conflictJournal.path, this.pendingConflictJournal.path]) try {
            if (p.lstatSync(e).isSymbolicLink()) return !1;
          } catch (e) {
            if (!$a(e) || "ENOENT" !== e.code) return !1;
          }
          return !0;
        }
        attemptPendingConflictJournalFlushForShutdown() {
          void 0 !== this.lockProvider && void 0 === this.lockHandle || (this.conflictJournalPathsSafeForShutdownFlush() ? (this.flushPendingConflictJournalEmits(), this.stripJournaledPendingConflictMirrors()) : this.warn("conflict journal shutdown flush skipped; journal or pending sidecar path is not a safe regular file", void 0));
        }
        emitConflictFallbackFailed(e) {
          this.emitConflictJournalEventWithRetry({
            kind: "conflict_fallback_failed",
            storeId: this.agentId,
            originalRelPath: e.candidate.relPath,
            originalAbsPath: e.candidate.absPath,
            source: "local_sync"
          });
        }
        async uploadFreshLegacyConflict(e, t, r) {
          return await this.assertRoundStillOwnsLock(e.relPath, {
            bypassCache: !0
          }), await this.withFreshLegacyPresign({
            candidate: e,
            precondition: t,
            summary: r,
            operation: async t => {
              if (void 0 === t.conflict) throw new zi({
                code: "write_conflict",
                relPath: e.relPath,
                message: `Conflict write for ${e.relPath} collided and the fresh presign returned no usable conflict instruction`
              });
              const n = t.conflict;
              return {
                conflict: n,
                uploaded: await this.uploadConflict(e, n, r)
              };
            }
          });
        }
        async uploadConflict(e, t, r) {
          return this.assertPresignedUrlSafe({
            rawUrl: t.url,
            relPath: t.relPath
          }), await this.runQueued(this.queues.s3, async () => (this.throwIfRoundAborted(t.relPath), this.assertPresignedUrlNotExpired({
            expiresAtMs: t.expiresAtMs,
            relPath: t.relPath
          }), await this.assertRoundStillOwnsLock(e.relPath, {
            bypassCache: !0
          }), await this.blobTransfer.uploadFile({
            url: t.url,
            relPath: t.relPath,
            absPath: e.absPath,
            sha: e.sha,
            size: e.size,
            expectedDev: e.dev,
            expectedIno: e.ino,
            presignHeaders: t.headers,
            signal: this.activeRoundSignal,
            ...(void 0 !== this.onRoundProgress ? {
              onBytes: this.cappedRoundBytes("blob_put_bytes", t.relPath, e.size)
            } : {})
          })), "network", "blob_put");
        }
        parkUnsyncedBytesBesidePath(e) {
          return this.parkUnsyncedBytesAtRelPath({
            absPath: e.absPath,
            parkedRelPath: sa(e.relPath)
          });
        }
        parkUnsyncedBytesOutsideRemovedDir(e) {
          return this.parkUnsyncedBytesAtRelPath({
            absPath: e.absPath,
            parkedRelPath: sa(ua({
              relPath: e.relPath,
              dir: e.dir
            }))
          });
        }
        parkUnsyncedBytesAtRelPath(e) {
          const t = this.materializeConflictRename({
            absPath: e.absPath
          }, e.parkedRelPath);
          if (void 0 === t) return !1;
          let r = 0;
          try {
            r = p.lstatSync(k({
              base: this.filesDir,
              relPath: t.canonicalRelPath
            })).size;
          } catch {}
          return this.index.upsertFile({
            relPath: t.canonicalRelPath,
            lastSyncedSha: "",
            size: r,
            lastSyncedMs: this.now(),
            direction: "pushed"
          }), !0;
        }
        materializeConflictRename(e, t, r = {}) {
          try {
            const n = w(t);
            S({
              relPath: n,
              platform: this.platform
            });
            const s = k({
                base: this.filesDir,
                relPath: n
              }),
              o = h.dirname(s);
            Fa({
              base: this.filesDir,
              parent: o,
              relPath: n
            }), Ua({
              base: this.filesDir,
              target: o,
              relPath: n
            }), Na({
              absPath: s,
              relPath: n
            });
            const i = p.lstatSync(e.absPath);
            if (i.isDirectory()) return;
            if (!1 !== r.requireRegularFile && !i.isFile()) return;
            return p.renameSync(e.absPath, s), {
              canonicalRelPath: n
            };
          } catch {
            return;
          }
        }