async pullAll(e = Ja(), t = {}) {
          this.ensureDirsExist();
          const r = this.lastCompleteRoundMs(),
            n = this.remoteVersionToSend();
          let s;
          if (void 0 !== n && t.remoteUnchangedVersion === n && !Ma(e)) {
            const t = await this.relistInsteadOfNotModified(e);
            if (void 0 === t) return this.applyNotModified({
              tombstoneWatermarkMs: void 0,
              listedWithInclude: !1
            }, e, "probe_unchanged"), e;
            s = t;
          } else if (s = await this.listServerFiles(e, {
            ifVersionEqual: n
          }), s.notModified) {
            const t = await this.relistInsteadOfNotModified(e);
            if (void 0 === t) return this.applyNotModified(s, e), e;
            s = t;
          }
          this.clearRemoteVersion(e, "before_apply");
          const i = s.listStartMs,
            a = this.shouldApplyAbsenceDeletes({
              listingComplete: s.listingComplete,
              listedWithInclude: s.listedWithInclude,
              tombstoneFloorMs: s.tombstoneFloorMs,
              lastCompleteRoundMs: r
            });
          "needs-include" === a && (s = await this.listServerFiles(e, {
            tombstoneMode: o.hw.INCLUDE
          }));
          const {
            files: c,
            tombstones: l,
            listingComplete: u,
            removedSubdirs: d,
            tombstoneWatermarkMs: p,
            tombstoneFloorMs: m,
            listedWithInclude: h
          } = s;
          e.pullOutcome = void 0 !== s.version ? "listed" : "listed_no_version", this.originListingWanted && u && (this.originListing = new Map(c.map(e => [e.relPath, e.etag]))), this.lastPullListingComplete = u, e.listingComplete = u;
          const f = await this.applyRemoteTombstones(l, e),
            g = await this.applyAbsenceDeletes({
              files: c,
              tombstones: l,
              removedSubdirs: d,
              listingComplete: u,
              listedWithInclude: h,
              tombstoneFloorMs: m,
              lastCompleteRoundMs: r,
              summary: e
            });
          this.pruneExpiredTombstoneRows({
            tombstones: l,
            listingComplete: u,
            tombstoneFloorMs: m,
            listedWithInclude: h
          }), this.commitTombstoneCursor({
            watermarkMs: p,
            listingComplete: u,
            listedWithInclude: h,
            deferred: f.deferred,
            summary: e
          }), await this.applyRemovedLocalDirs(d, c, e);
          const y = this.pullCandidatesFromListing(c, e);
          await this.pullCandidates(y, e);
          const w = this.commitLastCompleteRoundMs({
            listingComplete: u,
            listStartMs: i,
            watermarkMs: p,
            absenceNeeded: "no" !== a,
            tombstoneFloorMs: m,
            absenceDeferred: g.deferred
          });
          return this.maybePersistRemoteVersion({
            version: s.version,
            completeRoundCommitted: w,
            tombstonesDeferred: f.deferred,
            summary: e
          }), e;
        }
        remoteVersionToSend() {
          if (!this.remoteVersionEnabledValue) return;
          if (this.remoteVersionStaleFromPathWrite) return;
          const e = this.index.getMeta(dn);
          if (void 0 === e || "" === e) return;
          const t = this.versionFullListIntervalMsValue;
          if (t > 0) {
            const e = Sa(this.index.getMeta(pn));
            if (void 0 === e || this.now() - e >= t) return;
          }
          return this.tombstoneListingMode().include ? void 0 : e;
        }
        maybePersistRemoteVersion(e) {
          const {
            version: t,
            summary: r
          } = e;
          void 0 !== t && "" !== t && (!e.completeRoundCommitted || e.tombstonesDeferred > 0 || r.pullsDeferred > 0 || r.errors.some(e => !Ta.has(e.code)) || !0 === this.activeRoundSignal?.aborted || (this.index.setMeta({
            key: dn,
            value: t
          }), this.index.setMeta({
            key: pn,
            value: String(this.now())
          }), this.remoteVersionStaleFromPathWrite = !1, Aa(r, {
            event: "persisted",
            reason: "clean_round"
          })));
        }
        clearRemoteVersion(e, t) {
          const r = this.index.deleteMeta(dn);
          this.index.deleteMeta(pn), r && Aa(e, {
            event: "cleared",
            reason: t
          });
        }
        applyNotModified(e, t, r = "not_modified") {
          t.pullOutcome = r, t.listingComplete = !0, this.lastPullListingComplete = !0, this.index.setMeta({
            key: nn,
            value: String(this.now())
          }), e.listedWithInclude ? (this.index.setMeta({
            key: ln,
            value: "0"
          }), this.index.setMeta({
            key: un,
            value: String(this.now())
          })) : this.bumpRoundsSinceInclude(), void 0 !== e.tombstoneWatermarkMs && void 0 !== Sa(this.index.getMeta(rn)) && this.index.setMeta({
            key: rn,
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
            let r;
            try {
              r = k({
                base: this.filesDir,
                relPath: t.relPath
              });
            } catch {
              return !0;
            }
            if (!qa(r)) return !0;
          }
          return !1;
        }
        async auditNotModified(e) {
          const t = this.versionAuditSampleRateValue;
          if (t <= 0 || this.random() >= t) return;
          const r = await this.listServerFiles(e, {
            tombstoneMode: o.hw.INCLUDE
          });
          if (!r.listingComplete) return;
          const n = function (e) {
            const t = new Map();
            for (const r of e.files) {
              let n;
              try {
                n = w(r.relPath);
              } catch {
                continue;
              }
              !0 !== e.pendingDeletePaths?.has(n) && t.set(n, ze(r.etag));
            }
            const r = new Set();
            for (const t of e.tombstones) try {
              r.add(w(t.relPath));
            } catch {
              continue;
            }
            let n = 0;
            const s = new Set();
            for (const o of e.indexed) {
              if ("tombstoned" === o.state || !0 === e.pendingDeletePaths?.has(o.relPath)) continue;
              s.add(o.relPath);
              const i = t.get(o.relPath);
              if (void 0 === i || r.has(o.relPath)) {
                n += 1;
                continue;
              }
              const a = ze(o.lastSeenEtag ?? "");
              "" !== a && a !== i && (n += 1);
            }
            for (const e of t.keys()) s.has(e) || (n += 1);
            return n;
          }({
            files: Ra({
              files: r.files,
              maxFileSizeBytes: this.maxFileSizeBytes,
              platform: this.platform
            }),
            tombstones: r.tombstones,
            indexed: this.index.listFiles(),
            pendingDeletePaths: new Set(this.index.listPendingDeletes().map(e => e.relPath))
          });
          if (0 !== n) return e.versionAudit = "mismatch", this.warn(`Agent store listing version audit: server said not modified but ${n} index row(s) differ from the listing`, void 0), r;
          e.versionAudit = "match";
        }
        async pullDownloadWindow(e) {
          const t = e.candidates,
            r = e.summary;
          this.throwIfRoundAborted(), await this.assertRoundStillOwnsLock(void 0, {
            bypassCache: !0
          });
          const n = this.monotonicNow(),
            s = await this.runQueuedControlRpc(this.queues.presign, "rpc", () => this.client.presignReads({
              agentId: this.agentId,
              relPaths: t.map(e => e.relPath),
              signal: this.activeRoundSignal
            }), "presign_reads");
          r.presignMs = (r.presignMs ?? 0) + (this.monotonicNow() - n);
          const o = new Map();
          for (const e of s) {
            let t;
            try {
              t = w(e.relPath);
            } catch (t) {
              r.errors.push({
                relPath: e.relPath,
                code: "presign_response_mismatch",
                message: `Server returned an unsafe relPath: ${e.relPath} (${t.message})`
              });
              continue;
            }
            o.set(t, e);
          }
          const i = new Set();
          for (const e of t) {
            if (i.size >= 16 && (await Promise.race(i)), "full" === this.activeRoundLane && this.roundScheduler.hasPendingPathRounds() && (await Promise.all(i), await this.yieldToPathRounds()), this.listingSnapshotStaleFor(e.relPath)) {
              r.filesSkipped++;
              continue;
            }
            const t = this.trackQueue((e, t) => this.queues.s3.enqueue(e, t), () => this.downloadPullCandidate(e, o, r), "network", "blob_get").finally(() => i.delete(t));
            i.add(t);
          }
          await Promise.all(i);
        }
        async downloadPullCandidate(e, t, r) {
          const n = this.progressReporter("index_commit");
          await this.assertRoundStillOwnsLock(e.relPath, {
            bypassCache: !0
          });
          const s = t.get(e.relPath);
          if (void 0 !== s) try {
            const t = await this.downloadOne(e, s);
            if ("deferred" === t.kind) return void r.pullsDeferred++;
            this.throwIfRoundAborted(e.relPath), r.filesPulled++, r.bytesPulled += t.size, this.index.upsertFile({
              relPath: e.relPath,
              lastSeenEtag: t.etag,
              lastSyncedSha: t.sha,
              size: t.size,
              lastSyncedMs: this.now(),
              direction: "pulled",
              recordedStat: Yr({
                absPath: e.absPath,
                expectedSize: t.size,
                recordedMs: this.now()
              })
            }), n();
          } catch (t) {
            this.rethrowIfRoundAbort(t, e.relPath), this.rethrowIfLockLost(t), r.errors.push({
              relPath: e.relPath,
              code: t instanceof zi ? t.code : "download_failed",
              message: t instanceof Error ? t.message : String(t),
              ...Ya(t)
            });
          } else r.errors.push({
            relPath: e.relPath,
            code: "presign_response_mismatch",
            message: `Server returned no presigned URL for ${e.relPath}`
          });
        }
        async listServerFiles(e, t) {
          const r = this.monotonicNow();
          try {
            return await this.walkServerFiles(e, t);
          } finally {
            e.listMs = (e.listMs ?? 0) + (this.monotonicNow() - r);
          }
        }
        async walkServerFiles(e, t) {
          this.markRoundPhase("list");
          const r = this.now();
          let n;
          n = t?.tombstoneMode === o.hw.OMIT ? {
            include: !1,
            request: {
              tombstoneMode: o.hw.OMIT
            }
          } : t?.tombstoneMode === o.hw.INCLUDE ? {
            include: !0,
            request: {
              tombstoneMode: o.hw.INCLUDE
            }
          } : this.tombstoneListingMode();
          const s = [],
            i = new Set(),
            a = new Map(),
            c = new Set();
          let l,
            u,
            d = !0,
            p = !1,
            m = [""];
          const h = new Set([""]);
          let f;
          const g = void 0 !== t?.ifVersionEqual && "" !== t.ifVersionEqual ? t.ifVersionEqual : void 0;
          for (; m.length > 0;) {
            const t = m;
            let o;
            m = [], this.throwIfRoundAborted();
            try {
              o = await this.listLevel(t, n.request, g);
            } catch (e) {
              throw this.rethrowIfRoundAbort(e), e;
            }
            this.throwIfRoundAborted();
            for (const [y, v] of t.entries()) {
              const t = o[y];
              if ("" === v) {
                if (f = void 0 !== t.version && "" !== t.version ? t.version : void 0, !0 === t.notModified) {
                  if (void 0 === g) throw new Error("Agent store listing answered not modified without a version condition");
                  return e.tombstonesReceived = 0, {
                    files: [],
                    tombstones: [],
                    listingComplete: !1,
                    removedSubdirs: [],
                    tombstoneWatermarkMs: _a(t.tombstoneWatermarkMs),
                    tombstoneFloorMs: _a(t.tombstoneFloorMs),
                    listedWithInclude: n.include,
                    listStartMs: r,
                    version: f ?? g,
                    notModified: !0
                  };
                }
              } else if (!0 === t.notModified) throw new Error(`Agent store listing of ${v} answered not modified without a condition`);
              !0 !== t.listingComplete && (d = !1);
              const _ = _a(t.tombstoneWatermarkMs),
                b = _a(t.tombstoneFloorMs);
              p ? (l = ba(l, _), u = ba(u, b)) : (l = _, u = b, p = !0);
              for (const e of t.removedSubdirs ?? []) {
                let t;
                try {
                  t = w(e);
                } catch {
                  continue;
                }
                c.add(t), this.index.hasLiveDescendantFiles(t) && this.enqueueRemovedDirWalk(t, m, h);
              }
              const S = [...c].some(e => v === e || v.startsWith(`${e}/`)),
                k = new Set();
              if (!S) for (const e of t.files) {
                let t;
                try {
                  t = w(e.relPath);
                } catch {
                  t = e.relPath;
                }
                i.has(t) || F({
                  relPath: t,
                  listedDir: v,
                  removed: c
                }) || (i.add(t), k.add(t), a.delete(t), s.push(e));
              }
              for (const r of t.tombstones ?? []) {
                let t;
                try {
                  t = w(r.relPath);
                } catch {
                  e.refusals++;
                  continue;
                }
                k.has(t) || a.has(t) || a.set(t, {
                  ...r,
                  relPath: t
                });
              }
              for (const r of t.subdirs) {
                let t;
                try {
                  t = w(r);
                } catch (t) {
                  e.errors.push({
                    relPath: r,
                    code: "presign_response_mismatch",
                    message: `Server returned an unsafe subdir: ${r} (${t.message})`
                  });
                  continue;
                }
                h.has(t) || [...c].some(e => t === e || t.startsWith(`${e}/`)) || (h.add(t), m.push(t));
              }
            }
          }
          const y = [...a.values()];
          return e.tombstonesReceived = y.length, {
            files: s,
            tombstones: y,
            listingComplete: d,
            removedSubdirs: [...c],
            tombstoneWatermarkMs: l,
            tombstoneFloorMs: u,
            listedWithInclude: n.include,
            listStartMs: r,
            version: f,
            notModified: !1
          };
        }
        async listLevel(e, t, r) {
          const n = this.activeRoundSignal,
            s = new AbortController(),
            o = Qa(n, s.signal),
            i = e => {
              !0 === n?.aborted && Ha(e, n.reason), s.signal.throwIfAborted();
            },
            a = new Array(e.length),
            c = new Set();
          let l;
          const u = e => {
            void 0 === l && (l = {
              cause: e
            }, s.abort());
          };
          for (const [n, s] of e.entries()) {
            if (c.size >= this.listWalkConcurrency && (await Promise.race(c)), void 0 !== l) break;
            if ("full" === this.activeRoundLane && this.roundScheduler.hasPendingPathRounds()) {
              if (await Promise.all(c), void 0 !== l) break;
              try {
                await this.yieldToPathRounds();
              } catch (e) {
                u(e);
                break;
              }
            }
            const e = this.trackQueue((e, t) => this.queues.list.enqueue(e, t), async () => {
              const e = this.progressReporter("listing_page");
              i(s), a[n] = await this.client.listFiles({
                agentId: this.agentId,
                relPath: s,
                signal: o,
                ...t,
                ...("" === s && void 0 !== r ? {
                  ifVersionEqual: r
                } : {})
              }), e();
            }, "network", "list").then(na, u).finally(() => c.delete(e));
            c.add(e);
          }
          if (await Promise.all(c), void 0 !== l) throw l.cause;
          return a;
        }
        enqueueRemovedDirWalk(e, t, r) {
          r.has(e) || (r.add(e), t.push(e));
          for (const n of this.index.listFiles()) {
            if ("tombstoned" === n.state) continue;
            if (!ma({
              relPath: n.relPath,
              dir: e
            })) continue;
            let s = da(n.relPath);
            for (; void 0 !== s && "" !== s && ma({
              relPath: s,
              dir: e
            });) r.has(s) || (r.add(s), t.push(s)), s = da(s);
          }
        }
        async applyRemovedLocalDirs(e, t, r) {
          const n = new Set();
          for (const e of t) try {
            n.add(w(e.relPath));
          } catch {}
          const s = [...new Set(e)].sort(fa);
          for (const e of s) "" !== e && (this.index.removePendingRmdir(e), n.has(e) ? (await this.clearLeftoverDescendantsForReusedFile(e, r), this.rmdirLocalEmptyAncestors(e, r)) : this.hasLiveIndexRowsUnder(e) || this.rmdirLocalEmptyAncestors(e, r));
        }
        async clearLeftoverDescendantsForReusedFile(e, t) {
          for (const r of this.index.listFiles()) {
            if ("tombstoned" === r.state || r.relPath === e) continue;
            if (!ma({
              relPath: r.relPath,
              dir: e
            })) continue;
            const n = la({
              base: this.filesDir,
              relPath: r.relPath
            });
            if ("absent" === n.kind) {
              this.index.deleteFile(r.relPath);
              continue;
            }
            if ("refused" === n.kind) {
              t.errors.push({
                relPath: r.relPath,
                code: "not_regular_file",
                message: n.message
              });
              continue;
            }
            const s = n.leafAbs;
            let o, i;
            try {
              o = p.lstatSync(s);
            } catch (e) {
              if (!$a(e) || "ENOENT" !== e.code) {
                t.errors.push({
                  relPath: r.relPath,
                  code: "fs_read_failed",
                  message: e instanceof Error ? e.message : String(e)
                });
                continue;
              }
              this.index.deleteFile(r.relPath);
              continue;
            }
            if (o.isSymbolicLink() || !o.isFile()) {
              if (o.isDirectory()) continue;
              if (!this.relocateBlockerOutsideRemovedDir({
                absPath: s,
                relPath: r.relPath,
                dir: e
              })) {
                t.errors.push({
                  relPath: r.relPath,
                  code: "fs_write_failed",
                  message: `Failed to park leftover ${r.relPath} under reused ${e}`
                });
                continue;
              }
              this.index.deleteFile(r.relPath);
              continue;
            }
            try {
              i = (await Ba({
                absPath: s,
                maxBytes: this.maxFileSizeBytes,
                expectedDev: o.dev,
                expectedIno: o.ino
              })).sha;
            } catch (e) {
              t.errors.push({
                relPath: r.relPath,
                code: e instanceof zi ? e.code : "fs_read_failed",
                message: e instanceof Error ? e.message : String(e)
              });
              continue;
            }
            const a = la({
              base: this.filesDir,
              relPath: r.relPath
            });
            if ("ready" === a.kind && a.leafAbs === s) {
              if (i !== r.lastSyncedSha) {
                if (!this.parkUnsyncedBytesOutsideRemovedDir({
                  absPath: s,
                  relPath: r.relPath,
                  dir: e
                })) {
                  t.errors.push({
                    relPath: r.relPath,
                    code: "fs_write_failed",
                    message: `Failed to park leftover ${r.relPath} under reused ${e}`
                  });
                  continue;
                }
              } else {
                try {
                  p.unlinkSync(s);
                } catch (n) {
                  if (!$a(n) || "ENOENT" !== n.code) {
                    t.errors.push({
                      relPath: r.relPath,
                      code: "fs_write_failed",
                      message: `Failed to unlink leftover ${r.relPath} under reused ${e}: ${n instanceof Error ? n.message : String(n)}`
                    });
                    continue;
                  }
                }
                t.filesDeletedLocal++;
              }
              this.index.deleteFile(r.relPath);
            } else t.errors.push({
              relPath: r.relPath,
              code: "not_regular_file",
              message: `Refusing leftover ${r.relPath}: parent changed before park or unlink`
            });
          }
          this.clearUnindexedDiskLeftoversForReusedFile(e, t);
        }
        clearUnindexedDiskLeftoversForReusedFile(e, t) {
          const r = this.listDiskNodesUnder(e, t);
          r.sort((e, t) => fa(e.relPath, t.relPath));
          for (const n of r) {
            const r = this.index.getFile(n.relPath);
            if (void 0 !== r && "tombstoned" !== r.state) continue;
            ("file" === n.kind ? this.parkUnsyncedBytesOutsideRemovedDir({
              absPath: n.absPath,
              relPath: n.relPath,
              dir: e
            }) : this.relocateBlockerOutsideRemovedDir({
              absPath: n.absPath,
              relPath: n.relPath,
              dir: e
            })) ? void 0 !== r && this.index.deleteFile(n.relPath) : t.errors.push({
              relPath: n.relPath,
              code: "fs_write_failed",
              message: `Failed to park unindexed leftover ${n.relPath} under reused ${e}`
            });
          }
        }
        relocateBlockerOutsideRemovedDir(e) {
          return void 0 !== this.materializeConflictRename({
            absPath: e.absPath
          }, sa(ua({
            relPath: e.relPath,
            dir: e.dir
          })), {
            requireRegularFile: !1
          });
        }
        listDiskNodesUnder(e, t) {
          const r = [];
          let n;
          try {
            n = T({
              base: this.filesDir,
              relPath: e
            });
          } catch (n) {
            return t.errors.push({
              relPath: e,
              code: "fs_read_failed",
              message: n instanceof Error ? n.message : String(n)
            }), r;
          }
          if ("directory" !== n.kind) return r;
          const s = [{
            relPath: e,
            absPath: n.absPath
          }];
          for (; s.length > 0;) {
            const e = s.pop();
            if (void 0 === e) break;
            let n;
            try {
              const r = p.lstatSync(e.absPath);
              if (r.isSymbolicLink() || !r.isDirectory()) {
                t.errors.push({
                  relPath: e.relPath,
                  code: "not_regular_file",
                  message: `Refusing to walk leftover parent ${e.relPath}: not a directory`
                });
                continue;
              }
              n = p.readdirSync(e.absPath, {
                withFileTypes: !0
              });
              const s = p.lstatSync(e.absPath);
              if (s.isSymbolicLink() || !s.isDirectory() || s.dev !== r.dev || s.ino !== r.ino) {
                t.errors.push({
                  relPath: e.relPath,
                  code: "not_regular_file",
                  message: `Refusing to walk leftover parent ${e.relPath}: directory changed during readdir`
                });
                continue;
              }
            } catch (r) {
              if ($a(r) && "ENOENT" === r.code) continue;
              t.errors.push({
                relPath: e.relPath,
                code: "fs_read_failed",
                message: r instanceof Error ? r.message : String(r)
              });
              continue;
            }
            for (const o of n) {
              if ("." === o.name || ".." === o.name || 0 === o.name.length || o.name.includes("/") || o.name.includes("\\")) continue;
              const n = "" === e.relPath ? o.name : `${e.relPath}/${o.name}`;
              try {
                w(n);
              } catch (e) {
                t.errors.push({
                  relPath: n,
                  code: "fs_read_failed",
                  message: e instanceof Error ? e.message : String(e)
                });
                continue;
              }
              const i = h.join(e.absPath, o.name);
              let a;
              try {
                a = p.lstatSync(i);
              } catch (e) {
                if ($a(e) && "ENOENT" === e.code) continue;
                t.errors.push({
                  relPath: n,
                  code: "fs_read_failed",
                  message: e instanceof Error ? e.message : String(e)
                });
                continue;
              }
              !a.isSymbolicLink() && a.isDirectory() ? s.push({
                relPath: n,
                absPath: i
              }) : r.push({
                relPath: n,
                absPath: i,
                kind: a.isFile() ? "file" : "blocker"
              });
            }
          }
          return r;
        }
        rmdirLocalEmptyAncestors(e, t) {
          const {
            removedCount: r
          } = C({
            base: this.filesDir,
            dirRelPath: e
          });
          r > 0 && (t.removedDirsApplied = (t.removedDirsApplied ?? 0) + r);
        }
        async applyRemoteTombstones(e, t, r) {
          const n = !0 === r?.acceptEmptyTombstoneEtag;
          let s = 0,
            o = 0,
            i = 0;
          for (const r of e) {
            if (0 === r.tombstoneEtag.length && !n) {
              s++;
              continue;
            }
            const e = r.relPath;
            if (this.listingSnapshotStaleFor(e)) {
              s++;
              continue;
            }
            const a = this.index.getFile(e);
            if ("tombstoned" === a?.state) {
              const e = va(r.tombstoneEtag);
              void 0 !== e && a.tombstoneEtag !== e && this.index.upsertFile({
                ...a,
                lastSyncedMs: this.now(),
                state: "tombstoned",
                tombstoneEtag: e,
                deletedAtMs: r.deletedAtMs > 0 ? r.deletedAtMs : this.now()
              });
              continue;
            }
            let c, l;
            try {
              c = k({
                base: this.filesDir,
                relPath: e
              });
            } catch (r) {
              t.refusals++, t.errors.push({
                relPath: e,
                code: "not_regular_file",
                message: r instanceof Error ? r.message : String(r)
              }), s++;
              continue;
            }
            try {
              l = p.lstatSync(c);
            } catch (r) {
              if (!$a(r) || "ENOENT" !== r.code) {
                t.errors.push({
                  relPath: e,
                  code: "fs_read_failed",
                  message: r instanceof Error ? r.message : String(r)
                }), s++;
                continue;
              }
            }
            if (void 0 !== l) {
              if (!l.isFile() || l.isSymbolicLink()) {
                t.errors.push({
                  relPath: e,
                  code: "not_regular_file",
                  message: `Refusing to apply tombstone over non-regular file: ${e}`
                }), s++;
                continue;
              }
              if (void 0 === a) {
                if ("readWrite" === this.syncMode) {
                  s++;
                  continue;
                }
                if (!this.parkUnsyncedBytesBesidePath({
                  absPath: c,
                  relPath: e
                })) {
                  s++;
                  continue;
                }
                t.filesDeletedLocal++, this.index.upsertFile({
                  relPath: e,
                  lastSyncedSha: "",
                  size: 0,
                  lastSyncedMs: this.now(),
                  direction: "pulled",
                  state: "tombstoned",
                  tombstoneEtag: va(r.tombstoneEtag),
                  deletedAtMs: r.deletedAtMs > 0 ? r.deletedAtMs : this.now()
                }), o++;
                continue;
              }
              let n;
              try {
                n = (await Ba({
                  absPath: c,
                  maxBytes: this.maxFileSizeBytes,
                  expectedDev: l.dev,
                  expectedIno: l.ino
                })).sha;
              } catch (r) {
                t.errors.push({
                  relPath: e,
                  code: r instanceof zi ? r.code : "fs_read_failed",
                  message: r instanceof Error ? r.message : String(r)
                }), s++;
                continue;
              }
              if (n !== a.lastSyncedSha) {
                if ("readWrite" === this.syncMode) {
                  s++, i++;
                  continue;
                }
                if (!this.parkUnsyncedBytesBesidePath({
                  absPath: c,
                  relPath: e
                })) {
                  s++;
                  continue;
                }
              }
              const u = t.conflicts.find(t => t.relPath === e);
              if (void 0 !== u) {
                const e = this.materializeConflictRename({
                  absPath: c
                }, u.conflictRelPath);
                if (void 0 === e) {
                  s++;
                  continue;
                }
                this.index.upsertFile({
                  relPath: e.canonicalRelPath,
                  lastSeenEtag: u.conflictEtag,
                  lastSyncedSha: n,
                  size: l.size,
                  lastSyncedMs: this.now(),
                  direction: "pushed"
                });
              } else {
                try {
                  p.unlinkSync(c);
                } catch (r) {
                  if (!$a(r) || "ENOENT" !== r.code) {
                    t.errors.push({
                      relPath: e,
                      code: "fs_write_failed",
                      message: `Failed to unlink remotely deleted ${e}: ${r instanceof Error ? r.message : String(r)}`
                    }), s++;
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
              tombstoneEtag: va(r.tombstoneEtag),
              deletedAtMs: r.deletedAtMs > 0 ? r.deletedAtMs : this.now()
            }), o++;
          }
          return {
            deferred: s,
            applied: o,
            skippedModified: i
          };
        }
        tombstoneListingMode() {
          const e = Sa(this.index.getMeta(tn)),
            t = this.tombstoneFullRefreshRounds(),
            r = ka(this.index.getMeta(ln)),
            n = Sa(this.index.getMeta(un)),
            s = this.tombstoneFullRefreshIntervalMs(),
            i = s > 0 && void 0 !== e && (void 0 === n || this.now() - n >= s);
          return void 0 === e || t <= 1 || r + 1 >= t || i ? {
            include: !0,
            request: {
              tombstoneMode: o.hw.INCLUDE
            }
          } : {
            include: !1,
            request: {
              tombstoneMode: o.hw.SINCE,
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
            key: ln,
            value: "0"
          }), this.index.setMeta({
            key: un,
            value: String(this.now())
          })), void 0 === e.watermarkMs || e.deferred > 0) return;
          const t = Sa(this.index.getMeta(tn));
          this.index.setMeta({
            key: tn,
            value: String(e.watermarkMs)
          }), e.summary.tombstoneCursorAdvancedMs = void 0 === t ? 0 : e.watermarkMs - t, e.listedWithInclude || this.bumpRoundsSinceInclude();
        }
        bumpRoundsSinceInclude() {
          const e = ka(this.index.getMeta(ln)) + 1;
          this.index.setMeta({
            key: ln,
            value: String(e)
          });
        }
        pruneExpiredTombstoneRows({
          tombstones: e,
          listingComplete: t,
          tombstoneFloorMs: r,
          listedWithInclude: n
        }) {
          if (void 0 !== r) {
            const e = r - this.tombstonePruneSlackMs();
            for (const t of this.index.listFiles()) {
              if ("tombstoned" !== t.state) continue;
              (t.deletedAtMs ?? t.lastSyncedMs) >= e || this.index.deleteFile(t.relPath);
            }
            return;
          }
          if (!t || !n) return;
          const s = new Set(e.map(e => e.relPath)),
            o = this.now() - Ri;
          for (const e of this.index.listFiles()) {
            if ("tombstoned" !== e.state) continue;
            if (s.has(e.relPath)) continue;
            (e.deletedAtMs ?? e.lastSyncedMs) > o || this.index.deleteFile(e.relPath);
          }
        }
        lastCompleteRoundMs() {
          return Sa(this.index.getMeta(rn)) ?? Sa(this.index.getMeta(sn));
        }
        commitLastCompleteRoundMs(e) {
          return !!e.listingComplete && (this.index.setMeta({
            key: nn,
            value: String(this.now())
          }), (!e.absenceNeeded || void 0 !== e.tombstoneFloorMs) && !(e.absenceDeferred > 0) && (this.index.setMeta({
            key: rn,
            value: String(e.watermarkMs ?? e.listStartMs)
          }), !0));
        }
        shouldApplyAbsenceDeletes(e) {
          return !e.listingComplete || void 0 === e.tombstoneFloorMs || void 0 === e.lastCompleteRoundMs || e.lastCompleteRoundMs >= e.tombstoneFloorMs ? "no" : e.listedWithInclude ? "ready" : "needs-include";
        }