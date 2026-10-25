async presignFreshMultipartWork(e) {
        const t = await this.presignFreshWrite(e.previous.candidate, e.previous.precondition, e.summary);
        this.registerMultipartContexts({
          presign: t,
          pendingContexts: e.pendingContexts
        });
        const i = e.restartCount ?? e.previous.restartCount,
          s = e.conflictRenameCount ?? e.previous.conflictRenameCount,
          n = e.expiryRefreshCount ?? e.previous.expiryRefreshCount;
        if ("conflict" === e.previous.target && !$o(e.previous.presign, this.now()) || Bo(t)) {
          const r = t.conflict;
          if (void 0 === r) throw new Ao({
            code: "presign_response_mismatch",
            relPath: e.previous.candidate.relPath,
            message: `Fresh presign for ${e.previous.candidate.relPath} did not include conflict instructions`
          });
          const o = void 0 === t.lockRedirect && (!0 === t.primaryPreconditionFailed || "conflict" === e.previous.target && void 0 === e.previous.presign.lockRedirect);
          if (o && (await this.trySuppressIdenticalWriteConflict(e.previous.candidate, e.summary))) return;
          return void 0 === r.multipart ? void (await this.handleWriteConflict({
            candidate: e.previous.candidate,
            conflict: r,
            precondition: e.previous.precondition,
            summary: e.summary,
            suppressIfRemoteIdentical: o
          })) : {
            target: "conflict",
            candidate: e.previous.candidate,
            presign: t,
            conflict: r,
            upload: r.multipart,
            precondition: e.previous.precondition,
            restartCount: i,
            conflictRenameCount: s,
            expiryRefreshCount: n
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
          if (!Oo(t) || n >= this.multipartMaxExpiryRefreshes) throw t;
          return await this.presignFreshMultipartWork({
            previous: e.previous,
            pendingContexts: e.pendingContexts,
            summary: e.summary,
            restartCount: i,
            conflictRenameCount: s,
            expiryRefreshCount: n + 1
          });
        }
        if (void 0 === t.conflict) throw new Ao({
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
          restartCount: i,
          conflictRenameCount: s,
          expiryRefreshCount: n
        };
      }
      async completeFreshLegacyWrite(e) {
        if ($o(e.presign, this.now())) throw new Ao({
          code: "presigned_url_expired",
          relPath: e.candidate.relPath,
          message: `Fresh presign for ${e.candidate.relPath} contained an expired lock redirect`
        });
        if (Bo(e.presign)) {
          if (void 0 === e.presign.conflict || void 0 === e.precondition) throw new Ao({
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
        if (void 0 === e.presign.conflict && Uo(e.presign)) throw new Ao({
          code: "presign_response_mismatch",
          relPath: e.candidate.relPath,
          message: `Fresh conditional presign for ${e.candidate.relPath} did not include a conflict target`
        });
        try {
          const i = await this.uploadPrimaryWithConflictRetry(e.candidate, e.presign, e.summary);
          this.recordPrimaryPushSuccess({
            candidate: e.candidate,
            etag: i.etag,
            summary: e.summary
          }), t && e.summary.conflictProtectionDowngrades++;
        } catch (t) {
          if (Lo(t) && void 0 !== e.presign.conflict && void 0 !== e.precondition) return void (await this.handleWriteConflict({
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
      async presignFreshWrite(e, t, i) {
        const s = (await this.runQueuedControlRpc(this.queues.presign, "rpc", () => this.client.presignWrites({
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
        if (void 0 === s || s.sha !== e.sha || v(s.relPath) !== e.relPath) throw new Ao({
          code: "presign_response_mismatch",
          relPath: e.relPath,
          message: `Fresh presign did not match ${e.relPath}`
        });
        return s;
      }
      async withFreshLegacyPresign(e) {
        const t = new Map();
        return await this.withPendingMultipartContexts(t, async () => {
          const i = await this.presignFreshWrite(e.candidate, e.precondition, e.summary);
          return this.registerMultipartContexts({
            presign: i,
            pendingContexts: t
          }), await e.operation(i);
        });
      }
      registerMultipartContexts(e) {
        for (const t of [e.presign.multipart, e.presign.conflict?.multipart]) {
          if (void 0 === t) continue;
          const i = t.context.uploadId;
          if (0 === i.length || e.pendingContexts.has(i)) throw new Ao({
            code: "presign_response_mismatch",
            relPath: e.presign.relPath,
            message: `Multipart presign for ${e.presign.relPath} returned an invalid or duplicate upload context`
          });
          e.pendingContexts.set(i, {
            context: t.context,
            acceptedBytes: 0
          });
        }
      }
      validateMultipartInstruction(e) {
        const {
            candidate: t,
            upload: i
          } = e,
          s = "primary" === e.target ? t.relPath : e.conflict.relPath,
          n = "conflict" === e.target ? "expectAbsent" === i.context.precondition.case && !0 === i.context.precondition.value : void 0 !== e.precondition.baseEtag ? "baseEtag" === i.context.precondition.case && i.context.precondition.value === e.precondition.baseEtag : !0 === e.precondition.expectAbsent && "expectAbsent" === i.context.precondition.case && !0 === i.context.precondition.value,
          r = t.multipartParts;
        if (void 0 === r || v(i.context.relPath) !== v(s) || i.context.sha !== t.sha || i.context.sizeBytes !== t.size || !n || i.context.expectedPartCount !== i.parts.length || r.length !== i.parts.length || 0 === i.context.uploadId.length || 0 === i.context.storeId.length || 0 === i.context.sessionId.length || 0 === i.parts.length || !Number.isFinite(i.partUrlsExpiresAtMs)) throw new Ao({
          code: "presign_response_mismatch",
          relPath: t.relPath,
          message: `Multipart instructions did not match ${t.relPath}`
        });
        let o = 0;
        for (let e = 0; e < i.parts.length; e++) {
          const s = i.parts[e],
            n = r[e];
          if (void 0 === s || void 0 === n || s.partNumber !== e + 1 || s.partNumber !== n.partNumber || !Number.isSafeInteger(s.offsetBytes) || s.offsetBytes !== o || s.offsetBytes !== n.offsetBytes || !Number.isSafeInteger(s.sizeBytes) || s.sizeBytes <= 0 || s.sizeBytes !== n.sizeBytes || Wo(s.headers ?? {}, "x-amz-checksum-sha256") !== Buffer.from(n.checksumSha256).toString("base64") || 0 === s.url.length) throw new Ao({
            code: "presign_response_mismatch",
            relPath: t.relPath,
            message: `Multipart part layout did not match ${t.relPath}`
          });
          o += s.sizeBytes;
        }
        if (o !== t.size) throw new Ao({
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
        const i = this.onMultipartAbandoned;
        void 0 === i || t <= 0 || i({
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
      async resolvePushPreconditions(e, t, i = {}) {
        const s = !0 === i.preferProbeForLegacy,
          n = new Map(),
          o = new Set();
        let a,
          d = !1;
        if (e.some(e => void 0 !== e.existing && "tombstoned" !== e.existing.state && (void 0 === e.existing.lastSeenEtag || 0 === e.existing.lastSeenEtag.length)) && !s) try {
          const e = await this.listServerFiles(t, {
              tombstoneMode: r.hw.OMIT
            }),
            i = new Set(),
            s = new Map();
          for (const t of e.files) {
            let e;
            try {
              e = v(t.relPath);
            } catch {
              continue;
            }
            i.add(e);
            const n = Ne(t.etag);
            n.length > 0 && s.set(e, n);
          }
          a = {
            listedPaths: i,
            etagByPath: s
          };
        } catch (e) {
          this.rethrowIfRoundAbort(e), d = !0, t.errors.push({
            relPath: void 0,
            code: "list_failed",
            message: `Failed to list agent store for legacy push baselines: ${e instanceof Error ? e.message : String(e)}`
          });
        }
        for (const i of e) {
          if (void 0 === i.existing) {
            n.set(i.relPath, {
              expectAbsent: !0
            });
            continue;
          }
          if ("tombstoned" === i.existing.state) {
            const e = i.existing.tombstoneEtag;
            void 0 !== e && e.length > 0 ? n.set(i.relPath, {
              baseEtag: e
            }) : n.set(i.relPath, {
              expectAbsent: !0
            });
            continue;
          }
          const e = i.existing.lastSeenEtag;
          if (void 0 !== e && e.length > 0) {
            n.set(i.relPath, {
              baseEtag: e
            });
            continue;
          }
          if (s) {
            const e = await this.probeLegacyPushPrecondition(i.relPath, t);
            void 0 === e ? o.add(i.relPath) : n.set(i.relPath, e);
            continue;
          }
          if (d || void 0 === a) {
            o.add(i.relPath);
            continue;
          }
          if (!a.listedPaths.has(i.relPath)) {
            n.set(i.relPath, {
              expectAbsent: !0
            });
            continue;
          }
          const r = a.etagByPath.get(i.relPath);
          if (void 0 !== r) {
            n.set(i.relPath, {
              baseEtag: r
            });
            continue;
          }
          const l = await this.probeLegacyPushPrecondition(i.relPath, t);
          void 0 === l ? o.add(i.relPath) : n.set(i.relPath, l);
        }
        return {
          preconditions: n,
          skippedDueToListingFailure: o
        };
      }
      async probeLegacyPushPrecondition(e, t) {
        try {
          const i = await pn({
            client: this.client,
            agentId: this.agentId,
            relPath: e,
            fetchImpl: this.fetchImpl,
            validatePresignedUrl: this.validatePresignedUrl,
            runPresign: e => this.runQueuedControlRpc(this.queues.presign, "rpc", e, "presign_reads"),
            runS3: e => this.runQueued(this.queues.s3, e, "network", "blob_get"),
            signal: this.activeRoundSignal
          });
          return t.legacyProbes++, "absent" === i.kind ? {
            expectAbsent: !0
          } : {
            baseEtag: i.etag
          };
        } catch (i) {
          if (de(i)) throw i;
          return this.rethrowIfRoundAbort(i, e), void t.errors.push({
            relPath: e,
            code: "probe_failed",
            message: `Failed to probe agent store object for legacy push baseline: ${i instanceof Error ? i.message : String(i)}`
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
        void 0 === t && (t = new n({
          baseDelayMs: 5e3,
          maxDelayMs: 9e5,
          jitter: .2
        }), this.pushParkBackoff.set(e.relPath, t));
        const i = t.recordFailure();
        this.pushParkedUntilMs.set(e.relPath, this.now() + i), e.summary.pushEntriesParked++, e.summary.errors.push({
          relPath: e.relPath,
          code: e.code ?? "push_terminal",
          message: `${e.message} (parked ${i}ms)`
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
        if (!Q(e.error, G.C.FailedPrecondition) && !Q(e.error, G.C.InvalidArgument)) return !1;
        if (de(e.error)) return !1;
        const t = pe(e.error);
        return void 0 !== t && (this.parkQuotaExceededEntry({
          relPath: e.relPath,
          absPath: e.absPath,
          summary: e.summary,
          quota: t,
          message: fe(e.error, "Agent-store quota exceeded")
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
      async uploadPrimaryWithConflictRetry(e, t, i) {
        try {
          return await this.uploadOne(e, t, i);
        } catch (s) {
          if (Lo(s) && 409 === s.httpStatus) return await this.uploadOne(e, t, i);
          throw s;
        }
      }
      async tryRecreateOverListedTombstone(e) {
        this.client.invalidateListCache?.({
          agentId: this.agentId
        });
        const t = na(e.candidate.relPath);
        let i;
        try {
          i = await this.runQueuedControlRpc(this.queues.list, "listing_page", () => this.client.listFiles({
            agentId: this.agentId,
            relPath: t,
            tombstoneMode: r.hw.INCLUDE,
            signal: this.activeRoundSignal
          }), "list");
        } catch (t) {
          return this.rethrowIfRoundAbort(t, e.candidate.relPath), this.rethrowIfLockLost(t), !1;
        }
        const s = oa(i.tombstoneFloorMs);
        if (void 0 === s) return !1;
        const n = s - this.tombstonePruneSlackMs();
        let o;
        for (const t of i.tombstones ?? []) {
          let i;
          try {
            i = v(t.relPath);
          } catch {
            continue;
          }
          if (i !== e.candidate.relPath) continue;
          const s = Ne(t.tombstoneEtag);
          if (!(0 === s.length || t.deletedAtMs <= 0) && !(t.deletedAtMs >= n)) {
            o = s;
            break;
          }
        }
        if (void 0 === o) return !1;
        try {
          const t = await this.presignFreshWrite(e.candidate, {
            baseEtag: o
          }, e.summary);
          if (Bo(t) || void 0 !== t.multipart) return !1;
          const i = await this.uploadPrimaryWithConflictRetry(e.candidate, t, e.summary);
          try {
            return this.recordPrimaryPushSuccess({
              candidate: e.candidate,
              etag: i.etag,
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
          precondition: i,
          summary: s
        } = e;
        if (void 0 === e.completedUpload && !0 === e.suppressIfRemoteIdentical && (await this.trySuppressIdenticalWriteConflict(t, s))) return;
        if (void 0 === e.completedUpload && !0 === e.suppressIfRemoteIdentical && !0 === i.expectAbsent && (await this.tryRecreateOverListedTombstone({
          candidate: t,
          summary: s
        }))) return;
        let n = e.conflict,
          r = e.completedUpload;
        if (void 0 === r) {
          let e;
          try {
            n.expiresAtMs <= this.now() ? {
              conflict: n,
              uploaded: r
            } = await this.uploadFreshLegacyConflict(t, i, s) : r = await this.uploadConflict(t, n, s);
          } catch (t) {
            e = t;
          }
          if (void 0 === r) {
            if (this.rethrowIfRoundAbort(e, t.relPath), !Lo(e) && !Oo(e)) throw e;
            ({
              conflict: n,
              uploaded: r
            } = await this.uploadFreshLegacyConflict(t, i, s));
          }
        }
        s.filesConflicted++, s.conflicts.push({
          relPath: t.relPath,
          conflictRelPath: n.relPath,
          conflictEtag: r.etag
        });
        try {
          this.materializeAndRecordConflict({
            candidate: t,
            conflict: n,
            precondition: i,
            uploaded: r
          });
        } catch (e) {
          s.errors.push({
            relPath: t.relPath,
            code: e instanceof Ao ? e.code : "upload_failed",
            message: e instanceof Error ? e.message : String(e)
          });
        }
      }
      async trySuppressIdenticalWriteConflict(e, t) {
        if (e.size > go) return !1;
        let i;
        try {
          const s = (await this.runQueuedControlRpc(this.queues.presign, "rpc", () => this.client.presignReads({
            agentId: this.agentId,
            relPaths: [e.relPath],
            signal: this.activeRoundSignal
          }), "presign_reads"))[0];
          if (void 0 === s || v(s.relPath) !== e.relPath) return !1;
          if (this.assertPresignedUrlSafe({
            rawUrl: s.url,
            relPath: e.relPath
          }), i = await this.runQueued(this.queues.s3, async () => (this.throwIfRoundAborted(e.relPath), await this.fetchImpl(s.url, {
            redirect: "error",
            ...(void 0 !== this.activeRoundSignal ? {
              signal: this.activeRoundSignal
            } : {})
          })), "network", "blob_get"), 200 !== i.status) return !1;
          const n = Ne(i.headers.get("etag") ?? void 0);
          if (0 === n.length) return !1;
          const r = (0, gn.createHash)("sha256");
          let o = 0;
          const a = this.cappedRoundBytes("blob_get_bytes", e.relPath, e.size);
          if (null !== i.body) {
            const t = i.body.getReader();
            try {
              for (;;) {
                const i = await t.read();
                if (i.done) break;
                if (o += i.value.byteLength, a(i.value.byteLength), o > Math.min(e.size, go)) return await t.cancel(), !1;
                r.update(i.value);
              }
            } finally {
              t.releaseLock();
            }
          }
          if (o !== e.size || r.digest("hex") !== e.sha) return !1;
          const d = await wa({
            absPath: e.absPath,
            maxBytes: this.maxFileSizeBytes,
            expectedDev: e.dev,
            expectedIno: e.ino
          });
          return d.size === e.size && d.sha === e.sha && (this.clearPushPark(e.relPath), this.throwIfRoundAborted(e.relPath), t.identicalContentConflictsSuppressed = (t.identicalContentConflictsSuppressed ?? 0) + 1, this.index.upsertFile({
            relPath: e.relPath,
            lastSeenEtag: n,
            lastSyncedSha: e.sha,
            size: e.size,
            lastSyncedMs: this.now(),
            direction: "pushed"
          }), this.progressReporter("index_commit")(), !0);
        } catch (t) {
          return this.rethrowIfRoundAbort(t, e.relPath), !1;
        } finally {
          await i?.body?.cancel().catch(() => {});
        }
      }
      materializeAndRecordConflict(e) {
        const {
          candidate: t,
          conflict: i,
          precondition: s,
          uploaded: n
        } = e;
        try {
          this.materializeConflictBookkeeping({
            candidate: t,
            conflict: i,
            precondition: s,
            uploaded: n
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
            conflict: i,
            precondition: s,
            uploaded: n
          } = e,
          r = this.materializeConflictRename(t, i.relPath);
        if (this.emitConflictJournalEvent({
          candidate: t,
          conflictRelPath: i.relPath,
          precondition: s,
          remoteOnly: void 0 === r
        }), void 0 !== r) {
          this.index.upsertFile({
            relPath: r.canonicalRelPath,
            lastSeenEtag: n.etag,
            lastSyncedSha: t.sha,
            size: t.size,
            lastSyncedMs: this.now(),
            direction: "pushed"
          });
          const e = t.existing?.lastSeenEtag;
          void 0 === t.existing || void 0 !== e && 0 !== e.length || this.index.upsertFile({
            ...t.existing,
            lastSeenEtag: n.etag,
            lastSyncedSha: t.sha,
            size: t.size,
            lastSyncedMs: this.now(),
            direction: "pushed"
          });
        } else {
          const e = t.existing?.lastSeenEtag;
          this.index.upsertFile({
            relPath: t.relPath,
            lastSeenEtag: void 0 !== e && e.length > 0 ? e : n.etag,
            lastSyncedSha: t.sha,
            size: t.size,
            lastSyncedMs: this.now(),
            direction: "pushed"
          });
        }
      }
      emitConflictJournalEvent(e) {
        const t = !0 === e.precondition.expectAbsent ? "create_conflict" : "write_conflict";
        let i;
        try {
          i = b({
            base: this.filesDir,
            relPath: v(e.conflictRelPath)
          });
        } catch {
          i = void 0;
        }
        const s = {
          kind: t,
          storeId: this.agentId,
          originalRelPath: e.candidate.relPath,
          conflictRelPath: e.conflictRelPath,
          originalAbsPath: e.candidate.absPath,
          conflictAbsPath: i,
          preservedBytes: e.candidate.size,
          source: "local_sync",
          remoteOnly: e.remoteOnly
        };
        this.emitConflictJournalEventWithRetry(s);
      }
      emitConflictJournalEventWithRetry(e) {
        this.tryEmitConflictJournalEvent(e) || this.tryEmitConflictJournalEvent(e) || (this.enqueuePendingConflictJournalEmit(e), this.warn(`conflict journal append or dedup refresh failed after retry for ${Zr({
          relPath: e.originalRelPath,
          salt: this.pathHashSalt
        })}; conflict preserved remotely and event queued for next push round (failures=${this.conflictJournal.appendFailureCount()})`, void 0));
      }
      tryEmitConflictJournalEvent(e) {
        if (!this.conflictJournal.refreshDedupFromDisk()) return !1;
        const t = this.conflictJournal.wouldDedup(e),
          i = this.conflictJournal.rotationCount(),
          s = this.conflictJournal.emit(e);
        if (this.conflictJournal.rotationCount() !== i) {
          for (const e of this.roundJournaledConflictEmits) this.enqueuePendingConflictJournalEmit(e);
          return t || this.enqueuePendingConflictJournalEmit(e), this.roundJournaledConflictEmits = [], this.warn("conflict journal rotated during emit; re-queued same-round notice(s) into the pending sidecar so a rotation cannot wipe a just-flushed event with nothing left to retry", void 0), s;
        }
        return !!s && (t || (this.roundJournaledConflictEmits.push(e), this.enqueuePendingConflictJournalEmit(e)), !0);
      }
      enqueuePendingConflictJournalEmit(e) {
        this.pendingConflictJournal.enqueue(e);
      }
      flushPendingConflictJournalEmits() {
        if (this.pendingConflictJournal.reload(), !this.conflictJournal.refreshDedupFromDisk()) return;
        if (this.pendingConflictJournal.isEmpty()) return;
        const e = this.pendingConflictJournal.list(),
          t = this.conflictJournal.rotationCount(),
          i = [],
          s = [],
          n = [];
        let r = 0;
        for (const t of e) {
          const e = this.conflictJournal.wouldDedup(t);
          this.conflictJournal.emit(t) ? (n.push(t), e || s.push(t)) : (r++, i.push(t));
        }
        this.conflictJournal.rotationCount() === t ? (this.roundJournaledConflictEmits.push(...s), this.pendingConflictJournal.replaceAll([...i, ...n]), r > 0 && this.warn(`conflict journal pending retry failed for ${r} event(s); will retry on the next push round (pending=${this.pendingConflictJournal.size()}, failures=${this.conflictJournal.appendFailureCount()})`, void 0)) : this.warn(`conflict journal rotated during pending flush; keeping ${this.pendingConflictJournal.size()} queued event(s) for the next push round to avoid losing a rotated notice`, void 0);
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
          if (u.lstatSync(e).isSymbolicLink()) return !1;
        } catch (e) {
          if (!Ea(e) || "ENOENT" !== e.code) return !1;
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
      async uploadFreshLegacyConflict(e, t, i) {
        return await this.assertRoundStillOwnsLock(e.relPath, {
          bypassCache: !0
        }), await this.withFreshLegacyPresign({
          candidate: e,
          precondition: t,
          summary: i,
          operation: async t => {
            if (void 0 === t.conflict) throw new Ao({
              code: "write_conflict",
              relPath: e.relPath,
              message: `Conflict write for ${e.relPath} collided and the fresh presign returned no usable conflict instruction`
            });
            const s = t.conflict;
            return {
              conflict: s,
              uploaded: await this.uploadConflict(e, s, i)
            };
          }
        });
      }
      async uploadConflict(e, t, i) {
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
          parkedRelPath: Ko(e.relPath)
        });
      }
      parkUnsyncedBytesOutsideRemovedDir(e) {
        return this.parkUnsyncedBytesAtRelPath({
          absPath: e.absPath,
          parkedRelPath: Ko(Qo({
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
        let i = 0;
        try {
          i = u.lstatSync(b({
            base: this.filesDir,
            relPath: t.canonicalRelPath
          })).size;
        } catch {}
        return this.index.upsertFile({
          relPath: t.canonicalRelPath,
          lastSyncedSha: "",
          size: i,
          lastSyncedMs: this.now(),
          direction: "pushed"
        }), !0;
      }
      materializeConflictRename(e, t, i = {}) {
        try {
          const s = v(t);
          P({
            relPath: s,
            platform: this.platform
          });
          const n = b({
              base: this.filesDir,
              relPath: s
            }),
            r = f.dirname(n);
          ka({
            base: this.filesDir,
            parent: r,
            relPath: s
          }), Ia({
            base: this.filesDir,
            target: r,
            relPath: s
          }), Ra({
            absPath: n,
            relPath: s
          });
          const o = u.lstatSync(e.absPath);
          if (o.isDirectory()) return;
          if (!1 !== i.requireRegularFile && !o.isFile()) return;
          return u.renameSync(e.absPath, n), {
            canonicalRelPath: s
          };
        } catch {
          return;
        }
      }
      async pullAll(e = Ma(), t = {}) {
        this.ensureDirsExist();
        const i = this.lastCompleteRoundMs(),
          s = this.remoteVersionToSend();
        let n;
        if (void 0 !== s && t.remoteUnchangedVersion === s && !va(e)) {
          const t = await this.relistInsteadOfNotModified(e);
          if (void 0 === t) return this.applyNotModified({
            tombstoneWatermarkMs: void 0,
            listedWithInclude: !1
          }, e, "probe_unchanged"), e;
          n = t;
        } else if (n = await this.listServerFiles(e, {
          ifVersionEqual: s
        }), n.notModified) {
          const t = await this.relistInsteadOfNotModified(e);
          if (void 0 === t) return this.applyNotModified(n, e), e;
          n = t;
        }
        this.clearRemoteVersion(e, "before_apply");
        const o = n.listStartMs,
          a = this.shouldApplyAbsenceDeletes({
            listingComplete: n.listingComplete,
            listedWithInclude: n.listedWithInclude,
            tombstoneFloorMs: n.tombstoneFloorMs,
            lastCompleteRoundMs: i
          });
        "needs-include" === a && (n = await this.listServerFiles(e, {
          tombstoneMode: r.hw.INCLUDE
        }));
        const {
          files: d,
          tombstones: l,
          listingComplete: c,
          removedSubdirs: h,
          tombstoneWatermarkMs: u,
          tombstoneFloorMs: m,
          listedWithInclude: f
        } = n;
        e.pullOutcome = void 0 !== n.version ? "listed" : "listed_no_version", this.originListingWanted && c && (this.originListing = new Map(d.map(e => [e.relPath, e.etag]))), this.lastPullListingComplete = c, e.listingComplete = c;
        const p = await this.applyRemoteTombstones(l, e),
          g = await this.applyAbsenceDeletes({
            files: d,
            tombstones: l,
            removedSubdirs: h,
            listingComplete: c,
            listedWithInclude: f,
            tombstoneFloorMs: m,
            lastCompleteRoundMs: i,
            summary: e
          });
        this.pruneExpiredTombstoneRows({
          tombstones: l,
          listingComplete: c,
          tombstoneFloorMs: m,
          listedWithInclude: f
        }), this.commitTombstoneCursor({
          watermarkMs: u,
          listingComplete: c,
          listedWithInclude: f,
          deferred: p.deferred,
          summary: e
        }), await this.applyRemovedLocalDirs(h, d, e);
        const y = this.pullCandidatesFromListing(d, e);
        await this.pullCandidates(y, e);
        const v = this.commitLastCompleteRoundMs({
          listingComplete: c,
          listStartMs: o,
          watermarkMs: u,
          absenceNeeded: "no" !== a,
          tombstoneFloorMs: m,
          absenceDeferred: g.deferred
        });
        return this.maybePersistRemoteVersion({
          version: n.version,
          completeRoundCommitted: v,
          tombstonesDeferred: p.deferred,
          summary: e
        }), e;
      }