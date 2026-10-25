remoteVersionToSend() {
        if (!this.remoteVersionEnabledValue) return;
        if (this.remoteVersionStaleFromPathWrite) return;
        const e = this.index.getMeta(es);
        if (void 0 === e || "" === e) return;
        const t = this.versionFullListIntervalMsValue;
        if (t > 0) {
          const e = da(this.index.getMeta(ts));
          if (void 0 === e || this.now() - e >= t) return;
        }
        return this.tombstoneListingMode().include ? void 0 : e;
      }
      maybePersistRemoteVersion(e) {
        const {
          version: t,
          summary: i
        } = e;
        void 0 !== t && "" !== t && (!e.completeRoundCommitted || e.tombstonesDeferred > 0 || i.pullsDeferred > 0 || i.errors.some(e => !ma.has(e.code)) || !0 === this.activeRoundSignal?.aborted || (this.index.setMeta({
          key: es,
          value: t
        }), this.index.setMeta({
          key: ts,
          value: String(this.now())
        }), this.remoteVersionStaleFromPathWrite = !1, ga(i, {
          event: "persisted",
          reason: "clean_round"
        })));
      }
      clearRemoteVersion(e, t) {
        const i = this.index.deleteMeta(es);
        this.index.deleteMeta(ts), i && ga(e, {
          event: "cleared",
          reason: t
        });
      }
      applyNotModified(e, t, i = "not_modified") {
        t.pullOutcome = i, t.listingComplete = !0, this.lastPullListingComplete = !0, this.index.setMeta({
          key: Gi,
          value: String(this.now())
        }), e.listedWithInclude ? (this.index.setMeta({
          key: Yi,
          value: "0"
        }), this.index.setMeta({
          key: Zi,
          value: String(this.now())
        })) : this.bumpRoundsSinceInclude(), void 0 !== e.tombstoneWatermarkMs && void 0 !== da(this.index.getMeta(Hi)) && this.index.setMeta({
          key: Hi,
          value: String(e.tombstoneWatermarkMs)
        });
      }
      async relistInsteadOfNotModified(e) {
        if (this.hasMissingMirrorFile()) return this.clearRemoteVersion(e, "local_file_missing"), await this.listServerFiles(e);
        const t = await this.auditNotModified(e);
        return void 0 !== t && this.clearRemoteVersion(e, "audit_mismatch"), t;
      }
      hasMissingMirrorFile() {
        const e = new Set(this.index.listPendingDeletes().map(e => e.relPath));
        for (const t of this.index.listFiles()) {
          if ("tombstoned" === t.state || e.has(t.relPath)) continue;
          let i;
          try {
            i = b({
              base: this.filesDir,
              relPath: t.relPath
            });
          } catch {
            return !0;
          }
          if (!ba(i)) return !0;
        }
        return !1;
      }
      async auditNotModified(e) {
        const t = this.versionAuditSampleRateValue;
        if (t <= 0 || this.random() >= t) return;
        const i = await this.listServerFiles(e, {
          tombstoneMode: r.hw.INCLUDE
        });
        if (!i.listingComplete) return;
        const s = function (e) {
          const t = new Map();
          for (const i of e.files) {
            let s;
            try {
              s = v(i.relPath);
            } catch {
              continue;
            }
            !0 !== e.pendingDeletePaths?.has(s) && t.set(s, Ne(i.etag));
          }
          const i = new Set();
          for (const t of e.tombstones) try {
            i.add(v(t.relPath));
          } catch {
            continue;
          }
          let s = 0;
          const n = new Set();
          for (const r of e.indexed) {
            if ("tombstoned" === r.state || !0 === e.pendingDeletePaths?.has(r.relPath)) continue;
            n.add(r.relPath);
            const o = t.get(r.relPath);
            if (void 0 === o || i.has(r.relPath)) {
              s += 1;
              continue;
            }
            const a = Ne(r.lastSeenEtag ?? "");
            "" !== a && a !== o && (s += 1);
          }
          for (const e of t.keys()) n.has(e) || (s += 1);
          return s;
        }({
          files: ya({
            files: i.files,
            maxFileSizeBytes: this.maxFileSizeBytes,
            platform: this.platform
          }),
          tombstones: i.tombstones,
          indexed: this.index.listFiles(),
          pendingDeletePaths: new Set(this.index.listPendingDeletes().map(e => e.relPath))
        });
        if (0 !== s) return e.versionAudit = "mismatch", this.warn(`Agent store listing version audit: server said not modified but ${s} index row(s) differ from the listing`, void 0), i;
        e.versionAudit = "match";
      }
      async pullDownloadWindow(e) {
        const t = e.candidates,
          i = e.summary;
        this.throwIfRoundAborted(), await this.assertRoundStillOwnsLock(void 0, {
          bypassCache: !0
        });
        const s = this.monotonicNow(),
          n = await this.runQueuedControlRpc(this.queues.presign, "rpc", () => this.client.presignReads({
            agentId: this.agentId,
            relPaths: t.map(e => e.relPath),
            signal: this.activeRoundSignal
          }), "presign_reads");
        i.presignMs = (i.presignMs ?? 0) + (this.monotonicNow() - s);
        const r = new Map();
        for (const e of n) {
          let t;
          try {
            t = v(e.relPath);
          } catch (t) {
            i.errors.push({
              relPath: e.relPath,
              code: "presign_response_mismatch",
              message: `Server returned an unsafe relPath: ${e.relPath} (${t.message})`
            });
            continue;
          }
          r.set(t, e);
        }
        const o = new Set();
        for (const e of t) {
          if (o.size >= 16 && (await Promise.race(o)), "full" === this.activeRoundLane && this.roundScheduler.hasPendingPathRounds() && (await Promise.all(o), await this.yieldToPathRounds()), this.listingSnapshotStaleFor(e.relPath)) {
            i.filesSkipped++;
            continue;
          }
          const t = this.trackQueue((e, t) => this.queues.s3.enqueue(e, t), () => this.downloadPullCandidate(e, r, i), "network", "blob_get").finally(() => o.delete(t));
          o.add(t);
        }
        await Promise.all(o);
      }
      async downloadPullCandidate(e, t, i) {
        const s = this.progressReporter("index_commit");
        await this.assertRoundStillOwnsLock(e.relPath, {
          bypassCache: !0
        });
        const n = t.get(e.relPath);
        if (void 0 !== n) try {
          const t = await this.downloadOne(e, n);
          if ("deferred" === t.kind) return void i.pullsDeferred++;
          this.throwIfRoundAborted(e.relPath), i.filesPulled++, i.bytesPulled += t.size, this.index.upsertFile({
            relPath: e.relPath,
            lastSeenEtag: t.etag,
            lastSyncedSha: t.sha,
            size: t.size,
            lastSyncedMs: this.now(),
            direction: "pulled",
            recordedStat: Ui({
              absPath: e.absPath,
              expectedSize: t.size,
              recordedMs: this.now()
            })
          }), s();
        } catch (t) {
          this.rethrowIfRoundAbort(t, e.relPath), this.rethrowIfLockLost(t), i.errors.push({
            relPath: e.relPath,
            code: t instanceof Ao ? t.code : "download_failed",
            message: t instanceof Error ? t.message : String(t),
            ...La(t)
          });
        } else i.errors.push({
          relPath: e.relPath,
          code: "presign_response_mismatch",
          message: `Server returned no presigned URL for ${e.relPath}`
        });
      }
      async listServerFiles(e, t) {
        const i = this.monotonicNow();
        try {
          return await this.walkServerFiles(e, t);
        } finally {
          e.listMs = (e.listMs ?? 0) + (this.monotonicNow() - i);
        }
      }
      async walkServerFiles(e, t) {
        this.markRoundPhase("list");
        const i = this.now();
        let s;
        s = t?.tombstoneMode === r.hw.OMIT ? {
          include: !1,
          request: {
            tombstoneMode: r.hw.OMIT
          }
        } : t?.tombstoneMode === r.hw.INCLUDE ? {
          include: !0,
          request: {
            tombstoneMode: r.hw.INCLUDE
          }
        } : this.tombstoneListingMode();
        const n = [],
          o = new Set(),
          a = new Map(),
          d = new Set();
        let l,
          c,
          h = !0,
          u = !1,
          m = [""];
        const f = new Set([""]);
        let p;
        const g = void 0 !== t?.ifVersionEqual && "" !== t.ifVersionEqual ? t.ifVersionEqual : void 0;
        for (; m.length > 0;) {
          const t = m;
          let r;
          m = [], this.throwIfRoundAborted();
          try {
            r = await this.listLevel(t, s.request, g);
          } catch (e) {
            throw this.rethrowIfRoundAbort(e), e;
          }
          this.throwIfRoundAborted();
          for (const [y, M] of t.entries()) {
            const t = r[y];
            if ("" === M) {
              if (p = void 0 !== t.version && "" !== t.version ? t.version : void 0, !0 === t.notModified) {
                if (void 0 === g) throw new Error("Agent store listing answered not modified without a version condition");
                return e.tombstonesReceived = 0, {
                  files: [],
                  tombstones: [],
                  listingComplete: !1,
                  removedSubdirs: [],
                  tombstoneWatermarkMs: oa(t.tombstoneWatermarkMs),
                  tombstoneFloorMs: oa(t.tombstoneFloorMs),
                  listedWithInclude: s.include,
                  listStartMs: i,
                  version: p ?? g,
                  notModified: !0
                };
              }
            } else if (!0 === t.notModified) throw new Error(`Agent store listing of ${M} answered not modified without a condition`);
            !0 !== t.listingComplete && (h = !1);
            const S = oa(t.tombstoneWatermarkMs),
              w = oa(t.tombstoneFloorMs);
            u ? (l = aa(l, S), c = aa(c, w)) : (l = S, c = w, u = !0);
            for (const e of t.removedSubdirs ?? []) {
              let t;
              try {
                t = v(e);
              } catch {
                continue;
              }
              d.add(t), this.index.hasLiveDescendantFiles(t) && this.enqueueRemovedDirWalk(t, m, f);
            }
            const P = [...d].some(e => M === e || M.startsWith(`${e}/`)),
              b = new Set();
            if (!P) for (const e of t.files) {
              let t;
              try {
                t = v(e.relPath);
              } catch {
                t = e.relPath;
              }
              o.has(t) || $({
                relPath: t,
                listedDir: M,
                removed: d
              }) || (o.add(t), b.add(t), a.delete(t), n.push(e));
            }
            for (const i of t.tombstones ?? []) {
              let t;
              try {
                t = v(i.relPath);
              } catch {
                e.refusals++;
                continue;
              }
              b.has(t) || a.has(t) || a.set(t, {
                ...i,
                relPath: t
              });
            }
            for (const i of t.subdirs) {
              let t;
              try {
                t = v(i);
              } catch (t) {
                e.errors.push({
                  relPath: i,
                  code: "presign_response_mismatch",
                  message: `Server returned an unsafe subdir: ${i} (${t.message})`
                });
                continue;
              }
              f.has(t) || [...d].some(e => t === e || t.startsWith(`${e}/`)) || (f.add(t), m.push(t));
            }
          }
        }
        const y = [...a.values()];
        return e.tombstonesReceived = y.length, {
          files: n,
          tombstones: y,
          listingComplete: h,
          removedSubdirs: [...d],
          tombstoneWatermarkMs: l,
          tombstoneFloorMs: c,
          listedWithInclude: s.include,
          listStartMs: i,
          version: p,
          notModified: !1
        };
      }
      async listLevel(e, t, i) {
        const s = this.activeRoundSignal,
          n = new AbortController(),
          r = Oa(s, n.signal),
          o = e => {
            !0 === s?.aborted && Da(e, s.reason), n.signal.throwIfAborted();
          },
          a = new Array(e.length),
          d = new Set();
        let l;
        const c = e => {
          void 0 === l && (l = {
            cause: e
          }, n.abort());
        };
        for (const [s, n] of e.entries()) {
          if (d.size >= this.listWalkConcurrency && (await Promise.race(d)), void 0 !== l) break;
          if ("full" === this.activeRoundLane && this.roundScheduler.hasPendingPathRounds()) {
            if (await Promise.all(d), void 0 !== l) break;
            try {
              await this.yieldToPathRounds();
            } catch (e) {
              c(e);
              break;
            }
          }
          const e = this.trackQueue((e, t) => this.queues.list.enqueue(e, t), async () => {
            const e = this.progressReporter("listing_page");
            o(n), a[s] = await this.client.listFiles({
              agentId: this.agentId,
              relPath: n,
              signal: r,
              ...t,
              ...("" === n && void 0 !== i ? {
                ifVersionEqual: i
              } : {})
            }), e();
          }, "network", "list").then(qo, c).finally(() => d.delete(e));
          d.add(e);
        }
        if (await Promise.all(d), void 0 !== l) throw l.cause;
        return a;
      }
      enqueueRemovedDirWalk(e, t, i) {
        i.has(e) || (i.add(e), t.push(e));
        for (const s of this.index.listFiles()) {
          if ("tombstoned" === s.state) continue;
          if (!Zo({
            relPath: s.relPath,
            dir: e
          })) continue;
          let n = Xo(s.relPath);
          for (; void 0 !== n && "" !== n && Zo({
            relPath: n,
            dir: e
          });) i.has(n) || (i.add(n), t.push(n)), n = Xo(n);
        }
      }
      async applyRemovedLocalDirs(e, t, i) {
        const s = new Set();
        for (const e of t) try {
          s.add(v(e.relPath));
        } catch {}
        const n = [...new Set(e)].sort(ta);
        for (const e of n) "" !== e && (this.index.removePendingRmdir(e), s.has(e) ? (await this.clearLeftoverDescendantsForReusedFile(e, i), this.rmdirLocalEmptyAncestors(e, i)) : this.hasLiveIndexRowsUnder(e) || this.rmdirLocalEmptyAncestors(e, i));
      }
      async clearLeftoverDescendantsForReusedFile(e, t) {
        for (const i of this.index.listFiles()) {
          if ("tombstoned" === i.state || i.relPath === e) continue;
          if (!Zo({
            relPath: i.relPath,
            dir: e
          })) continue;
          const s = Jo({
            base: this.filesDir,
            relPath: i.relPath
          });
          if ("absent" === s.kind) {
            this.index.deleteFile(i.relPath);
            continue;
          }
          if ("refused" === s.kind) {
            t.errors.push({
              relPath: i.relPath,
              code: "not_regular_file",
              message: s.message
            });
            continue;
          }
          const n = s.leafAbs;
          let r, o;
          try {
            r = u.lstatSync(n);
          } catch (e) {
            if (!Ea(e) || "ENOENT" !== e.code) {
              t.errors.push({
                relPath: i.relPath,
                code: "fs_read_failed",
                message: e instanceof Error ? e.message : String(e)
              });
              continue;
            }
            this.index.deleteFile(i.relPath);
            continue;
          }
          if (r.isSymbolicLink() || !r.isFile()) {
            if (r.isDirectory()) continue;
            if (!this.relocateBlockerOutsideRemovedDir({
              absPath: n,
              relPath: i.relPath,
              dir: e
            })) {
              t.errors.push({
                relPath: i.relPath,
                code: "fs_write_failed",
                message: `Failed to park leftover ${i.relPath} under reused ${e}`
              });
              continue;
            }
            this.index.deleteFile(i.relPath);
            continue;
          }
          try {
            o = (await wa({
              absPath: n,
              maxBytes: this.maxFileSizeBytes,
              expectedDev: r.dev,
              expectedIno: r.ino
            })).sha;
          } catch (e) {
            t.errors.push({
              relPath: i.relPath,
              code: e instanceof Ao ? e.code : "fs_read_failed",
              message: e instanceof Error ? e.message : String(e)
            });
            continue;
          }
          const a = Jo({
            base: this.filesDir,
            relPath: i.relPath
          });
          if ("ready" === a.kind && a.leafAbs === n) {
            if (o !== i.lastSyncedSha) {
              if (!this.parkUnsyncedBytesOutsideRemovedDir({
                absPath: n,
                relPath: i.relPath,
                dir: e
              })) {
                t.errors.push({
                  relPath: i.relPath,
                  code: "fs_write_failed",
                  message: `Failed to park leftover ${i.relPath} under reused ${e}`
                });
                continue;
              }
            } else {
              try {
                u.unlinkSync(n);
              } catch (s) {
                if (!Ea(s) || "ENOENT" !== s.code) {
                  t.errors.push({
                    relPath: i.relPath,
                    code: "fs_write_failed",
                    message: `Failed to unlink leftover ${i.relPath} under reused ${e}: ${s instanceof Error ? s.message : String(s)}`
                  });
                  continue;
                }
              }
              t.filesDeletedLocal++;
            }
            this.index.deleteFile(i.relPath);
          } else t.errors.push({
            relPath: i.relPath,
            code: "not_regular_file",
            message: `Refusing leftover ${i.relPath}: parent changed before park or unlink`
          });
        }
        this.clearUnindexedDiskLeftoversForReusedFile(e, t);
      }
      clearUnindexedDiskLeftoversForReusedFile(e, t) {
        const i = this.listDiskNodesUnder(e, t);
        i.sort((e, t) => ta(e.relPath, t.relPath));
        for (const s of i) {
          const i = this.index.getFile(s.relPath);
          if (void 0 !== i && "tombstoned" !== i.state) continue;
          ("file" === s.kind ? this.parkUnsyncedBytesOutsideRemovedDir({
            absPath: s.absPath,
            relPath: s.relPath,
            dir: e
          }) : this.relocateBlockerOutsideRemovedDir({
            absPath: s.absPath,
            relPath: s.relPath,
            dir: e
          })) ? void 0 !== i && this.index.deleteFile(s.relPath) : t.errors.push({
            relPath: s.relPath,
            code: "fs_write_failed",
            message: `Failed to park unindexed leftover ${s.relPath} under reused ${e}`
          });
        }
      }
      relocateBlockerOutsideRemovedDir(e) {
        return void 0 !== this.materializeConflictRename({
          absPath: e.absPath
        }, Ko(Qo({
          relPath: e.relPath,
          dir: e.dir
        })), {
          requireRegularFile: !1
        });
      }
      listDiskNodesUnder(e, t) {
        const i = [];
        let s;
        try {
          s = _({
            base: this.filesDir,
            relPath: e
          });
        } catch (s) {
          return t.errors.push({
            relPath: e,
            code: "fs_read_failed",
            message: s instanceof Error ? s.message : String(s)
          }), i;
        }
        if ("directory" !== s.kind) return i;
        const n = [{
          relPath: e,
          absPath: s.absPath
        }];
        for (; n.length > 0;) {
          const e = n.pop();
          if (void 0 === e) break;
          let s;
          try {
            const i = u.lstatSync(e.absPath);
            if (i.isSymbolicLink() || !i.isDirectory()) {
              t.errors.push({
                relPath: e.relPath,
                code: "not_regular_file",
                message: `Refusing to walk leftover parent ${e.relPath}: not a directory`
              });
              continue;
            }
            s = u.readdirSync(e.absPath, {
              withFileTypes: !0
            });
            const n = u.lstatSync(e.absPath);
            if (n.isSymbolicLink() || !n.isDirectory() || n.dev !== i.dev || n.ino !== i.ino) {
              t.errors.push({
                relPath: e.relPath,
                code: "not_regular_file",
                message: `Refusing to walk leftover parent ${e.relPath}: directory changed during readdir`
              });
              continue;
            }
          } catch (i) {
            if (Ea(i) && "ENOENT" === i.code) continue;
            t.errors.push({
              relPath: e.relPath,
              code: "fs_read_failed",
              message: i instanceof Error ? i.message : String(i)
            });
            continue;
          }
          for (const r of s) {
            if ("." === r.name || ".." === r.name || 0 === r.name.length || r.name.includes("/") || r.name.includes("\\")) continue;
            const s = "" === e.relPath ? r.name : `${e.relPath}/${r.name}`;
            try {
              v(s);
            } catch (e) {
              t.errors.push({
                relPath: s,
                code: "fs_read_failed",
                message: e instanceof Error ? e.message : String(e)
              });
              continue;
            }
            const o = f.join(e.absPath, r.name);
            let a;
            try {
              a = u.lstatSync(o);
            } catch (e) {
              if (Ea(e) && "ENOENT" === e.code) continue;
              t.errors.push({
                relPath: s,
                code: "fs_read_failed",
                message: e instanceof Error ? e.message : String(e)
              });
              continue;
            }
            !a.isSymbolicLink() && a.isDirectory() ? n.push({
              relPath: s,
              absPath: o
            }) : i.push({
              relPath: s,
              absPath: o,
              kind: a.isFile() ? "file" : "blocker"
            });
          }
        }
        return i;
      }
      rmdirLocalEmptyAncestors(e, t) {
        const {
          removedCount: i
        } = E({
          base: this.filesDir,
          dirRelPath: e
        });
        i > 0 && (t.removedDirsApplied = (t.removedDirsApplied ?? 0) + i);
      }
      async applyRemoteTombstones(e, t, i) {
        const s = !0 === i?.acceptEmptyTombstoneEtag;
        let n = 0,
          r = 0,
          o = 0;
        for (const i of e) {
          if (0 === i.tombstoneEtag.length && !s) {
            n++;
            continue;
          }
          const e = i.relPath;
          if (this.listingSnapshotStaleFor(e)) {
            n++;
            continue;
          }
          const a = this.index.getFile(e);
          if ("tombstoned" === a?.state) {
            const e = ra(i.tombstoneEtag);
            void 0 !== e && a.tombstoneEtag !== e && this.index.upsertFile({
              ...a,
              lastSyncedMs: this.now(),
              state: "tombstoned",
              tombstoneEtag: e,
              deletedAtMs: i.deletedAtMs > 0 ? i.deletedAtMs : this.now()
            });
            continue;
          }
          let d, l;
          try {
            d = b({
              base: this.filesDir,
              relPath: e
            });
          } catch (i) {
            t.refusals++, t.errors.push({
              relPath: e,
              code: "not_regular_file",
              message: i instanceof Error ? i.message : String(i)
            }), n++;
            continue;
          }
          try {
            l = u.lstatSync(d);
          } catch (i) {
            if (!Ea(i) || "ENOENT" !== i.code) {
              t.errors.push({
                relPath: e,
                code: "fs_read_failed",
                message: i instanceof Error ? i.message : String(i)
              }), n++;
              continue;
            }
          }
          if (void 0 !== l) {
            if (!l.isFile() || l.isSymbolicLink()) {
              t.errors.push({
                relPath: e,
                code: "not_regular_file",
                message: `Refusing to apply tombstone over non-regular file: ${e}`
              }), n++;
              continue;
            }
            if (void 0 === a) {
              if ("readWrite" === this.syncMode) {
                n++;
                continue;
              }
              if (!this.parkUnsyncedBytesBesidePath({
                absPath: d,
                relPath: e
              })) {
                n++;
                continue;
              }
              t.filesDeletedLocal++, this.index.upsertFile({
                relPath: e,
                lastSyncedSha: "",
                size: 0,
                lastSyncedMs: this.now(),
                direction: "pulled",
                state: "tombstoned",
                tombstoneEtag: ra(i.tombstoneEtag),
                deletedAtMs: i.deletedAtMs > 0 ? i.deletedAtMs : this.now()
              }), r++;
              continue;
            }
            let s;
            try {
              s = (await wa({
                absPath: d,
                maxBytes: this.maxFileSizeBytes,
                expectedDev: l.dev,
                expectedIno: l.ino
              })).sha;
            } catch (i) {
              t.errors.push({
                relPath: e,
                code: i instanceof Ao ? i.code : "fs_read_failed",
                message: i instanceof Error ? i.message : String(i)
              }), n++;
              continue;
            }
            if (s !== a.lastSyncedSha) {
              if ("readWrite" === this.syncMode) {
                n++, o++;
                continue;
              }
              if (!this.parkUnsyncedBytesBesidePath({
                absPath: d,
                relPath: e
              })) {
                n++;
                continue;
              }
            }
            const c = t.conflicts.find(t => t.relPath === e);
            if (void 0 !== c) {
              const e = this.materializeConflictRename({
                absPath: d
              }, c.conflictRelPath);
              if (void 0 === e) {
                n++;
                continue;
              }
              this.index.upsertFile({
                relPath: e.canonicalRelPath,
                lastSeenEtag: c.conflictEtag,
                lastSyncedSha: s,
                size: l.size,
                lastSyncedMs: this.now(),
                direction: "pushed"
              });
            } else {
              try {
                u.unlinkSync(d);
              } catch (i) {
                if (!Ea(i) || "ENOENT" !== i.code) {
                  t.errors.push({
                    relPath: e,
                    code: "fs_write_failed",
                    message: `Failed to unlink remotely deleted ${e}: ${i instanceof Error ? i.message : String(i)}`
                  }), n++;
                  continue;
                }
              }
              t.filesDeletedLocal++;
            }
          }
          this.index.upsertFile({
            relPath: e,
            lastSyncedSha: a?.lastSyncedSha ?? "",
            ...(void 0 !== a?.lastSeenEtag ? {
              lastSeenEtag: a.lastSeenEtag
            } : {}),
            size: a?.size ?? 0,
            lastSyncedMs: this.now(),
            direction: a?.direction ?? "pulled",
            state: "tombstoned",
            tombstoneEtag: ra(i.tombstoneEtag),
            deletedAtMs: i.deletedAtMs > 0 ? i.deletedAtMs : this.now()
          }), r++;
        }
        return {
          deferred: n,
          applied: r,
          skippedModified: o
        };
      }
      tombstoneListingMode() {
        const e = da(this.index.getMeta(ji)),
          t = this.tombstoneFullRefreshRounds(),
          i = la(this.index.getMeta(Yi)),
          s = da(this.index.getMeta(Zi)),
          n = this.tombstoneFullRefreshIntervalMs(),
          o = n > 0 && void 0 !== e && (void 0 === s || this.now() - s >= n);
        return void 0 === e || t <= 1 || i + 1 >= t || o ? {
          include: !0,
          request: {
            tombstoneMode: r.hw.INCLUDE
          }
        } : {
          include: !1,
          request: {
            tombstoneMode: r.hw.SINCE,
            tombstonesSinceMs: e
          }
        };
      }
      tombstoneFullRefreshRounds() {
        return this.tombstoneFullRefreshRoundsValue;
      }
      tombstoneFullRefreshIntervalMs() {
        return this.tombstoneFullRefreshIntervalMsValue;
      }
      tombstonePruneSlackMs() {
        return this.tombstonePruneSlackMsValue;
      }
      commitTombstoneCursor(e) {
        if (!e.listingComplete) return;
        if (e.listedWithInclude && (this.index.setMeta({
          key: Yi,
          value: "0"
        }), this.index.setMeta({
          key: Zi,
          value: String(this.now())
        })), void 0 === e.watermarkMs || e.deferred > 0) return;
        const t = da(this.index.getMeta(ji));
        this.index.setMeta({
          key: ji,
          value: String(e.watermarkMs)
        }), e.summary.tombstoneCursorAdvancedMs = void 0 === t ? 0 : e.watermarkMs - t, e.listedWithInclude || this.bumpRoundsSinceInclude();
      }
      bumpRoundsSinceInclude() {
        const e = la(this.index.getMeta(Yi)) + 1;
        this.index.setMeta({
          key: Yi,
          value: String(e)
        });
      }
      pruneExpiredTombstoneRows({
        tombstones: e,
        listingComplete: t,
        tombstoneFloorMs: i,
        listedWithInclude: s
      }) {
        if (void 0 !== i) {
          const e = i - this.tombstonePruneSlackMs();
          for (const t of this.index.listFiles()) {
            if ("tombstoned" !== t.state) continue;
            (t.deletedAtMs ?? t.lastSyncedMs) >= e || this.index.deleteFile(t.relPath);
          }
          return;
        }
        if (!t || !s) return;
        const n = new Set(e.map(e => e.relPath)),
          r = this.now() - yo;
        for (const e of this.index.listFiles()) {
          if ("tombstoned" !== e.state) continue;
          if (n.has(e.relPath)) continue;
          (e.deletedAtMs ?? e.lastSyncedMs) > r || this.index.deleteFile(e.relPath);
        }
      }
      lastCompleteRoundMs() {
        return da(this.index.getMeta(Hi)) ?? da(this.index.getMeta(Vi));
      }
      commitLastCompleteRoundMs(e) {
        return !!e.listingComplete && (this.index.setMeta({
          key: Gi,
          value: String(this.now())
        }), (!e.absenceNeeded || void 0 !== e.tombstoneFloorMs) && !(e.absenceDeferred > 0) && (this.index.setMeta({
          key: Hi,
          value: String(e.watermarkMs ?? e.listStartMs)
        }), !0));
      }
      shouldApplyAbsenceDeletes(e) {
        return !e.listingComplete || void 0 === e.tombstoneFloorMs || void 0 === e.lastCompleteRoundMs || e.lastCompleteRoundMs >= e.tombstoneFloorMs ? "no" : e.listedWithInclude ? "ready" : "needs-include";
      }
      async applyAbsenceDeletes(e) {
        const t = e.tombstoneFloorMs;
        if ("ready" !== this.shouldApplyAbsenceDeletes({
          listingComplete: e.listingComplete,
          listedWithInclude: e.listedWithInclude,
          tombstoneFloorMs: t,
          lastCompleteRoundMs: e.lastCompleteRoundMs
        }) || void 0 === t) return {
          deferred: 0
        };
        const i = new Set();
        for (const t of e.files) try {
          i.add(v(t.relPath));
        } catch {
          continue;
        }
        const s = new Set(e.tombstones.map(e => e.relPath)),
          n = [];
        for (const r of this.index.listFiles()) "live" === r.state && void 0 !== r.lastSeenEtag && 0 !== r.lastSeenEtag.length && ((0, bt.TM)(r.relPath) || this.index.hasPendingDelete(r.relPath) || i.has(r.relPath) || s.has(r.relPath) || e.removedSubdirs.some(e => Zo({
          relPath: r.relPath,
          dir: e
        })) || n.push({
          relPath: r.relPath,
          tombstoneEtag: "",
          deletedAtMs: t
        }));
        const r = await this.applyRemoteTombstones(n, e.summary, {
          acceptEmptyTombstoneEtag: !0
        });
        e.summary.absenceDeletesApplied = r.applied, e.summary.absenceDeletesSkippedModified = r.skippedModified;
        const o = new Set();
        for (const e of n) {
          if ("tombstoned" !== this.index.getFile(e.relPath)?.state) continue;
          const t = Xo(e.relPath);
          void 0 !== t && "" !== t && o.add(t);
        }
        for (const t of [...o].sort(ta)) this.hasLiveIndexRowsUnder(t) || this.rmdirLocalEmptyAncestors(t, e.summary);
        return {
          deferred: r.deferred
        };
      }
      preparePullCandidate(e, t) {
        let i, s;
        try {
          i = v(e.relPath), P({
            relPath: i,
            platform: this.platform
          }), s = b({
            base: this.filesDir,
            relPath: i
          });
        } catch (i) {
          t.refusals++;
          let s = "presign_response_mismatch";
          return i instanceof p && (s = "windows_incompatible" === i.code ? "windows_incompatible" : "not_regular_file"), void t.errors.push({
            relPath: e.relPath,
            code: s,
            message: i instanceof Error ? i.message : String(i)
          });
        }
        if (e.size > this.maxFileSizeBytes) return void t.errors.push({
          relPath: i,
          code: "file_too_large",
          message: `Server file ${i} (${e.size} bytes) exceeds the ${this.maxFileSizeBytes}-byte cap`
        });
        if (this.listingSnapshotStaleFor(i)) return void t.filesSkipped++;
        const n = this.index.getFile(i);
        return void 0 !== n && n.lastSeenEtag === Ne(e.etag) && ba(s) ? (this.index.upsertFile({
          ...n,
          lastSyncedMs: this.now(),
          state: "live",
          tombstoneEtag: void 0,
          deletedAtMs: void 0
        }), void t.filesSkipped++) : {
          relPath: i,
          absPath: s,
          serverEtag: Ne(e.etag),
          serverSize: e.size
        };
      }
      pullCandidatesFromListing(e, t, i) {
        const s = new Set(this.index.listPendingDeletes().map(e => e.relPath)),
          n = [],
          r = new Map();
        for (const o of e) {
          let e;
          try {
            e = v(o.relPath);
          } catch (e) {
            void 0 === i && (t.refusals++, t.errors.push({
              relPath: o.relPath,
              code: "presign_response_mismatch",
              message: e instanceof Error ? e.message : String(e)
            }));
            continue;
          }
          const a = e.toLowerCase(),
            d = r.get(a);
          if (void 0 !== d && d !== e) {
            (void 0 === i || i.has(e)) && t.errors.push({
              relPath: e,
              code: "case_collision",
              message: `Server listing has case-colliding paths: ${d} and ${e}`
            });
            continue;
          }
          if (r.set(a, e), void 0 !== i && !i.has(e)) continue;
          if (s.has(e)) {
            t.pullsSkippedPendingDelete++;
            continue;
          }
          const l = this.preparePullCandidate(o, t);
          void 0 !== l && n.push(l);
        }
        return n;
      }
      async pullCandidates(e, t) {
        if (0 !== e.length) {
          this.markRoundPhase("pull");
          for (let i = 0; i < e.length; i += this.pullPresignWindowSize) await this.yieldToPathRounds(), await this.pullDownloadWindow({
            candidates: e.slice(i, i + this.pullPresignWindowSize),
            summary: t
          });
        }
      }