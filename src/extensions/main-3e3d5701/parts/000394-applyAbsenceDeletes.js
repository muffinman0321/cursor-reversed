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
          const r = new Set();
          for (const t of e.files) try {
            r.add(w(t.relPath));
          } catch {
            continue;
          }
          const n = new Set(e.tombstones.map(e => e.relPath)),
            s = [];
          for (const o of this.index.listFiles()) "live" === o.state && void 0 !== o.lastSeenEtag && 0 !== o.lastSeenEtag.length && ((0, Jt.TM)(o.relPath) || this.index.hasPendingDelete(o.relPath) || r.has(o.relPath) || n.has(o.relPath) || e.removedSubdirs.some(e => ma({
            relPath: o.relPath,
            dir: e
          })) || s.push({
            relPath: o.relPath,
            tombstoneEtag: "",
            deletedAtMs: t
          }));
          const o = await this.applyRemoteTombstones(s, e.summary, {
            acceptEmptyTombstoneEtag: !0
          });
          e.summary.absenceDeletesApplied = o.applied, e.summary.absenceDeletesSkippedModified = o.skippedModified;
          const i = new Set();
          for (const e of s) {
            if ("tombstoned" !== this.index.getFile(e.relPath)?.state) continue;
            const t = da(e.relPath);
            void 0 !== t && "" !== t && i.add(t);
          }
          for (const t of [...i].sort(fa)) this.hasLiveIndexRowsUnder(t) || this.rmdirLocalEmptyAncestors(t, e.summary);
          return {
            deferred: o.deferred
          };
        }
        preparePullCandidate(e, t) {
          let r, n;
          try {
            r = w(e.relPath), S({
              relPath: r,
              platform: this.platform
            }), n = k({
              base: this.filesDir,
              relPath: r
            });
          } catch (r) {
            t.refusals++;
            let n = "presign_response_mismatch";
            return r instanceof f && (n = "windows_incompatible" === r.code ? "windows_incompatible" : "not_regular_file"), void t.errors.push({
              relPath: e.relPath,
              code: n,
              message: r instanceof Error ? r.message : String(r)
            });
          }
          if (e.size > this.maxFileSizeBytes) return void t.errors.push({
            relPath: r,
            code: "file_too_large",
            message: `Server file ${r} (${e.size} bytes) exceeds the ${this.maxFileSizeBytes}-byte cap`
          });
          if (this.listingSnapshotStaleFor(r)) return void t.filesSkipped++;
          const s = this.index.getFile(r);
          return void 0 !== s && s.lastSeenEtag === ze(e.etag) && qa(n) ? (this.index.upsertFile({
            ...s,
            lastSyncedMs: this.now(),
            state: "live",
            tombstoneEtag: void 0,
            deletedAtMs: void 0
          }), void t.filesSkipped++) : {
            relPath: r,
            absPath: n,
            serverEtag: ze(e.etag),
            serverSize: e.size
          };
        }
        pullCandidatesFromListing(e, t, r) {
          const n = new Set(this.index.listPendingDeletes().map(e => e.relPath)),
            s = [],
            o = new Map();
          for (const i of e) {
            let e;
            try {
              e = w(i.relPath);
            } catch (e) {
              void 0 === r && (t.refusals++, t.errors.push({
                relPath: i.relPath,
                code: "presign_response_mismatch",
                message: e instanceof Error ? e.message : String(e)
              }));
              continue;
            }
            const a = e.toLowerCase(),
              c = o.get(a);
            if (void 0 !== c && c !== e) {
              (void 0 === r || r.has(e)) && t.errors.push({
                relPath: e,
                code: "case_collision",
                message: `Server listing has case-colliding paths: ${c} and ${e}`
              });
              continue;
            }
            if (o.set(a, e), void 0 !== r && !r.has(e)) continue;
            if (n.has(e)) {
              t.pullsSkippedPendingDelete++;
              continue;
            }
            const l = this.preparePullCandidate(i, t);
            void 0 !== l && s.push(l);
          }
          return s;
        }
        async pullCandidates(e, t) {
          if (0 !== e.length) {
            this.markRoundPhase("pull");
            for (let r = 0; r < e.length; r += this.pullPresignWindowSize) await this.yieldToPathRounds(), await this.pullDownloadWindow({
              candidates: e.slice(r, r + this.pullPresignWindowSize),
              summary: t
            });
          }
        }
        async downloadOne(e, t) {
          this.assertPresignedUrlSafe({
            rawUrl: t.url,
            relPath: e.relPath
          });
          const r = this.activeRoundSignal,
            n = function (e) {
              if (e <= 0) return;
              const t = new AbortController();
              let r;
              const n = () => {
                t.signal.aborted || (void 0 !== r && clearTimeout(r), r = setTimeout(() => {
                  t.abort(new DOMException(`blob transfer idle timeout after ${e}ms`, "TimeoutError"));
                }, e), r.unref?.());
              };
              return {
                signal: t.signal,
                rearm: n,
                clear: () => {
                  void 0 !== r && (clearTimeout(r), r = void 0);
                }
              };
            }(this.blobIdleTimeoutMs),
            s = Qa(r, n?.signal);
          let o;
          try {
            o = await this.fetchImpl(t.url, {
              method: "GET",
              redirect: "error",
              ...(void 0 !== s ? {
                signal: s
              } : {})
            });
          } catch (s) {
            if (n?.clear(), !0 === r?.aborted && Ha(e.relPath, r.reason ?? s), Xa(s, n?.signal)) throw new zi({
              code: "download_failed",
              relPath: e.relPath,
              timeoutClass: "blob_get",
              message: `blob_get idle timeout after ${this.blobIdleTimeoutMs}ms (url=${Ss(t.url)})`
            });
            throw s;
          }
          if (!o.ok) {
            n?.clear();
            const r = await async function (e) {
              try {
                return await e.text();
              } catch {
                return "";
              }
            }(o);
            throw new zi({
              code: "download_failed",
              relPath: e.relPath,
              message: `Download of ${e.relPath} failed (${o.status} ${o.statusText}, url=${Ss(t.url)}): ${r}`
            });
          }
          if (null === o.body) throw n?.clear(), new zi({
            code: "download_failed",
            relPath: e.relPath,
            message: `Download of ${e.relPath} returned an empty response body`
          });
          const i = h.dirname(e.absPath);
          Fa({
            base: this.filesDir,
            parent: i,
            relPath: e.relPath
          }), Ua({
            base: this.filesDir,
            target: i,
            relPath: e.relPath
          }), Na({
            absPath: e.absPath,
            relPath: e.relPath
          });
          const a = `${(0, Ps.randomBytes)(16).toString("hex")}.bin`,
            c = k({
              base: this.tmpDir,
              relPath: a
            }),
            l = p.openSync(c, Da(), 384);
          let u = 0;
          const d = (0, Ps.createHash)("sha256"),
            m = this.maxFileSizeBytes,
            f = void 0 === this.onRoundProgress ? void 0 : this.progressReporter("blob_get_bytes"),
            g = new ni.Transform({
              transform: (t, r, s) => {
                const o = Buffer.isBuffer(t) ? t : Buffer.from(t);
                u += o.byteLength, f?.(o.byteLength), n?.rearm(), u > m ? s(new zi({
                  code: "file_too_large",
                  relPath: e.relPath,
                  message: `Server returned >${m} bytes for ${e.relPath}`
                })) : (d.update(o), s(null, o));
              }
            }),
            y = p.createWriteStream("", {
              fd: l,
              autoClose: !1
            }),
            w = () => {
              n?.rearm();
            };
          let v = !1,
            _ = !1,
            b = "",
            S = "";
          try {
            try {
              n?.rearm(), y.on("drain", w), await (0, si.pipeline)(ni.Readable.fromWeb(o.body), g, y);
            } catch (s) {
              if (s instanceof zi) throw s;
              if (!0 === r?.aborted && Ha(e.relPath, r.reason ?? s), Xa(s, n?.signal)) throw new zi({
                code: "download_failed",
                relPath: e.relPath,
                timeoutClass: "blob_get",
                message: `blob_get idle timeout after ${this.blobIdleTimeoutMs}ms (url=${Ss(t.url)})`
              });
              throw new zi({
                code: "download_failed",
                relPath: e.relPath,
                message: `Streaming ${e.relPath} from ${Ss(t.url)} failed: ${s instanceof Error ? s.message : String(s)}`
              });
            } finally {
              y.off("drain", w), n?.clear();
            }
            try {
              p.fsyncSync(l);
            } catch {}
            if (p.closeSync(l), _ = !0, S = ze(o.headers.get("etag") ?? void 0), 0 === S.length) throw new zi({
              code: "etag_mismatch",
              relPath: e.relPath,
              message: `Download of ${e.relPath} returned no ETag header (expected ${e.serverEtag})`
            });
            const s = await this.listedIdentity(e, S);
            if (s?.etag !== S) throw new zi({
              code: "etag_mismatch",
              relPath: e.relPath,
              message: `Downloaded ${e.relPath} etag ${S}, but the server lists ${s?.etag ?? "no such file"} (round listed ${e.serverEtag})`
            });
            if (u !== s.size) throw new zi({
              code: "etag_mismatch",
              relPath: e.relPath,
              message: `Downloaded ${e.relPath} size ${u}, expected ${s.size}`
            });
            if (b = d.digest("hex"), "readWrite" === this.syncMode && !(await this.isLocalFileReplaceable(e, b))) return {
              kind: "deferred"
            };
            try {
              p.renameSync(c, e.absPath), v = !0;
            } catch (t) {
              throw new zi({
                code: "fs_write_failed",
                relPath: e.relPath,
                message: `Failed to rename staged blob into ${e.absPath}: ${t instanceof Error ? t.message : String(t)}`
              });
            }
            try {
              p.chmodSync(e.absPath, this.pulledFileMode());
            } catch {}
          } finally {
            if (!_) try {
              p.closeSync(l);
            } catch {}
            if (!v) try {
              p.unlinkSync(c);
            } catch {}
          }
          return {
            kind: "downloaded",
            size: u,
            sha: b,
            etag: S
          };
        }
        async listedIdentity(e, t) {
          if (t === e.serverEtag) return {
            etag: e.serverEtag,
            size: e.serverSize
          };
          this.client.invalidateListCache?.({
            agentId: this.agentId
          });
          const r = await this.runQueuedControlRpc(this.queues.list, "listing_page", () => this.client.listFiles({
            agentId: this.agentId,
            relPath: wa(e.relPath),
            tombstoneMode: o.hw.OMIT,
            signal: this.activeRoundSignal
          }), "list");
          for (const t of r.files) {
            let r;
            try {
              r = w(t.relPath);
            } catch {
              continue;
            }
            if (r === e.relPath) return {
              etag: ze(t.etag),
              size: t.size
            };
          }
        }
        async isLocalFileReplaceable(e, t) {
          let r;
          try {
            r = p.lstatSync(e.absPath);
          } catch (e) {
            return !(!$a(e) || "ENOENT" !== e.code);
          }
          if (!r.isFile()) return !1;
          if (r.nlink > 1) return !0;
          try {
            const {
              sha: n
            } = await Ba({
              absPath: e.absPath,
              maxBytes: this.maxFileSizeBytes,
              expectedDev: r.dev,
              expectedIno: r.ino
            });
            if (n === t) return !0;
            const s = this.index.getFile(e.relPath);
            return void 0 !== s && n === s.lastSyncedSha;
          } catch {
            return !1;
          }
        }
        decidePushStatFastPath(e) {
          if (!Wr(this.localStatFastPath, this.platform)) return "hash";
          const t = e.existing,
            r = Hr({
              mode: this.localStatFastPath,
              platform: this.platform,
              racyMarginMs: this.localStatRacyMarginMs,
              live: Vi(e.absPath, e.size),
              recorded: t?.recordedStat,
              synced: void 0 !== t && "tombstoned" !== t.state,
              indexSize: t?.size
            });
          return "skip" !== r.action || this.shouldAuditStatFastPath() ? "skip" === r.action ? "audit" : ("hash" === r.action && this.noteStatFastPath("miss"), "hash") : "unchanged";
        }
        async hashCandidate(e) {
          let t;
          try {
            t = k({
              base: this.filesDir,
              relPath: e.relPath
            });
          } catch (t) {
            return {
              kind: "error",
              relPath: e.relPath,
              code: "not_regular_file",
              message: t instanceof Error ? t.message : `Unsafe path: ${e.relPath}`
            };
          }
          if (t !== e.absPath) return {
            kind: "error",
            relPath: e.relPath,
            code: "not_regular_file",
            message: `Resolved path ${t} did not match walk-reported path ${e.absPath}`
          };
          const r = this.decidePushStatFastPath(e);
          if ("unchanged" === r && void 0 !== e.existing) return {
            kind: "stat_unchanged",
            relPath: e.relPath,
            existing: e.existing
          };
          let n, s, o, i;
          "audit" === r && (e = {
            ...e,
            statFastPathAudit: "skip"
          });
          try {
            const t = await Ba({
              absPath: e.absPath,
              maxBytes: this.maxFileSizeBytes,
              expectedDev: e.dev,
              expectedIno: e.ino,
              ...(e.size >= this.multipartUploadThresholdBytes ? {
                multipartPartSizeBytes: this.multipartPartSizeBytes
              } : {})
            });
            n = t.size, s = t.sha, o = t.etag, i = t.multipartParts;
          } catch (t) {
            return t instanceof zi ? {
              kind: "error",
              relPath: e.relPath,
              code: t.code,
              message: t.message
            } : {
              kind: "error",
              relPath: e.relPath,
              code: "fs_read_failed",
              message: t instanceof Error ? t.message : `Failed to hash file: ${t}`
            };
          }
          return {
            kind: "hashed",
            relPath: e.relPath,
            absPath: e.absPath,
            size: n,
            mtimeMs: e.mtimeMs,
            dev: e.dev,
            ino: e.ino,
            sha: s,
            etag: o,
            ...(void 0 !== i ? {
              multipartParts: i
            } : {}),
            ...(void 0 !== e.statFastPathAudit ? {
              statFastPathAudit: e.statFastPathAudit
            } : {}),
            existing: e.existing
          };
        }
        async uploadOne(e, t, r) {
          return this.assertPresignedUrlSafe({
            rawUrl: t.url,
            relPath: e.relPath
          }), await this.runQueued(this.queues.s3, async () => (this.throwIfRoundAborted(e.relPath), this.assertPresignedUrlNotExpired({
            expiresAtMs: t.expiresAtMs,
            relPath: e.relPath
          }), await this.assertRoundStillOwnsLock(e.relPath, {
            bypassCache: !0
          }), await this.blobTransfer.uploadFile({
            url: t.url,
            relPath: e.relPath,
            absPath: e.absPath,
            sha: e.sha,
            size: e.size,
            expectedDev: e.dev,
            expectedIno: e.ino,
            presignHeaders: t.headers,
            signal: this.activeRoundSignal,
            ...(void 0 !== this.onRoundProgress ? {
              onBytes: this.cappedRoundBytes("blob_put_bytes", e.relPath, e.size)
            } : {})
          })), "network", "blob_put");
        }
        assertPresignedUrlNotExpired(e) {
          if (e.expiresAtMs <= this.now()) throw new zi({
            code: "presigned_url_expired",
            relPath: e.relPath,
            message: `Presigned upload URL expired before ${e.relPath} could be sent`,
            retryable: !1
          });
        }
        assertPresignedUrlSafe({
          rawUrl: e,
          relPath: t
        }) {
          try {
            ks({
              rawUrl: e,
              relPath: t,
              validatePresignedUrl: this.validatePresignedUrl
            });
          } catch (e) {
            throw new zi({
              code: "presigned_url_rejected",
              relPath: t,
              message: e instanceof Error ? e.message : String(e),
              cause: e instanceof Error ? e : void 0
            });
          }
        }
        shouldAuditStatFastPath() {
          const e = this.localStatFastPathAuditRate;
          return e > 0 && (e >= 1 || this.random() < e);
        }
        noteStatFastPath(e) {
          try {
            this.onStatFastPath?.(e);
          } catch {}
        }
        captureRecordedStat(e) {
          return Yr({
            absPath: e.absPath,
            expectedSize: e.size,
            expectedDev: BigInt(e.dev),
            expectedIno: BigInt(e.ino),
            recordedMs: this.now()
          });
        }
        ensureDirsExist() {
          p.mkdirSync(this.filesDir, {
            recursive: !0,
            mode: 448
          }), p.mkdirSync(this.tmpDir, {
            recursive: !0,
            mode: 448
          });
        }