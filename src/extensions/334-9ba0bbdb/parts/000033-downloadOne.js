async downloadOne(e, t) {
        this.assertPresignedUrlSafe({
          rawUrl: t.url,
          relPath: e.relPath
        });
        const i = this.activeRoundSignal,
          s = function (e) {
            if (e <= 0) return;
            const t = new AbortController();
            let i;
            const s = () => {
              t.signal.aborted || (void 0 !== i && clearTimeout(i), i = setTimeout(() => {
                t.abort(new DOMException(`blob transfer idle timeout after ${e}ms`, "TimeoutError"));
              }, e), i.unref?.());
            };
            return {
              signal: t.signal,
              rearm: s,
              clear: () => {
                void 0 !== i && (clearTimeout(i), i = void 0);
              }
            };
          }(this.blobIdleTimeoutMs),
          n = Oa(i, s?.signal);
        let r;
        try {
          r = await this.fetchImpl(t.url, {
            method: "GET",
            redirect: "error",
            ...(void 0 !== n ? {
              signal: n
            } : {})
          });
        } catch (n) {
          if (s?.clear(), !0 === i?.aborted && Da(e.relPath, i.reason ?? n), Ba(n, s?.signal)) throw new Ao({
            code: "download_failed",
            relPath: e.relPath,
            timeoutClass: "blob_get",
            message: `blob_get idle timeout after ${this.blobIdleTimeoutMs}ms (url=${ln(t.url)})`
          });
          throw n;
        }
        if (!r.ok) {
          s?.clear();
          const i = await async function (e) {
            try {
              return await e.text();
            } catch {
              return "";
            }
          }(r);
          throw new Ao({
            code: "download_failed",
            relPath: e.relPath,
            message: `Download of ${e.relPath} failed (${r.status} ${r.statusText}, url=${ln(t.url)}): ${i}`
          });
        }
        if (null === r.body) throw s?.clear(), new Ao({
          code: "download_failed",
          relPath: e.relPath,
          message: `Download of ${e.relPath} returned an empty response body`
        });
        const o = f.dirname(e.absPath);
        ka({
          base: this.filesDir,
          parent: o,
          relPath: e.relPath
        }), Ia({
          base: this.filesDir,
          target: o,
          relPath: e.relPath
        }), Ra({
          absPath: e.absPath,
          relPath: e.relPath
        });
        const a = `${(0, gn.randomBytes)(16).toString("hex")}.bin`,
          d = b({
            base: this.tmpDir,
            relPath: a
          }),
          l = u.openSync(d, Pa(), 384);
        let c = 0;
        const h = (0, gn.createHash)("sha256"),
          m = this.maxFileSizeBytes,
          p = void 0 === this.onRoundProgress ? void 0 : this.progressReporter("blob_get_bytes"),
          g = new zr.Transform({
            transform: (t, i, n) => {
              const r = Buffer.isBuffer(t) ? t : Buffer.from(t);
              c += r.byteLength, p?.(r.byteLength), s?.rearm(), c > m ? n(new Ao({
                code: "file_too_large",
                relPath: e.relPath,
                message: `Server returned >${m} bytes for ${e.relPath}`
              })) : (h.update(r), n(null, r));
            }
          }),
          y = u.createWriteStream("", {
            fd: l,
            autoClose: !1
          }),
          v = () => {
            s?.rearm();
          };
        let M = !1,
          S = !1,
          w = "",
          P = "";
        try {
          try {
            s?.rearm(), y.on("drain", v), await (0, qr.pipeline)(zr.Readable.fromWeb(r.body), g, y);
          } catch (n) {
            if (n instanceof Ao) throw n;
            if (!0 === i?.aborted && Da(e.relPath, i.reason ?? n), Ba(n, s?.signal)) throw new Ao({
              code: "download_failed",
              relPath: e.relPath,
              timeoutClass: "blob_get",
              message: `blob_get idle timeout after ${this.blobIdleTimeoutMs}ms (url=${ln(t.url)})`
            });
            throw new Ao({
              code: "download_failed",
              relPath: e.relPath,
              message: `Streaming ${e.relPath} from ${ln(t.url)} failed: ${n instanceof Error ? n.message : String(n)}`
            });
          } finally {
            y.off("drain", v), s?.clear();
          }
          try {
            u.fsyncSync(l);
          } catch {}
          if (u.closeSync(l), S = !0, P = Ne(r.headers.get("etag") ?? void 0), 0 === P.length) throw new Ao({
            code: "etag_mismatch",
            relPath: e.relPath,
            message: `Download of ${e.relPath} returned no ETag header (expected ${e.serverEtag})`
          });
          const n = await this.listedIdentity(e, P);
          if (n?.etag !== P) throw new Ao({
            code: "etag_mismatch",
            relPath: e.relPath,
            message: `Downloaded ${e.relPath} etag ${P}, but the server lists ${n?.etag ?? "no such file"} (round listed ${e.serverEtag})`
          });
          if (c !== n.size) throw new Ao({
            code: "etag_mismatch",
            relPath: e.relPath,
            message: `Downloaded ${e.relPath} size ${c}, expected ${n.size}`
          });
          if (w = h.digest("hex"), "readWrite" === this.syncMode && !(await this.isLocalFileReplaceable(e, w))) return {
            kind: "deferred"
          };
          try {
            u.renameSync(d, e.absPath), M = !0;
          } catch (t) {
            throw new Ao({
              code: "fs_write_failed",
              relPath: e.relPath,
              message: `Failed to rename staged blob into ${e.absPath}: ${t instanceof Error ? t.message : String(t)}`
            });
          }
          try {
            u.chmodSync(e.absPath, this.pulledFileMode());
          } catch {}
        } finally {
          if (!S) try {
            u.closeSync(l);
          } catch {}
          if (!M) try {
            u.unlinkSync(d);
          } catch {}
        }
        return {
          kind: "downloaded",
          size: c,
          sha: w,
          etag: P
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
        const i = await this.runQueuedControlRpc(this.queues.list, "listing_page", () => this.client.listFiles({
          agentId: this.agentId,
          relPath: na(e.relPath),
          tombstoneMode: r.hw.OMIT,
          signal: this.activeRoundSignal
        }), "list");
        for (const t of i.files) {
          let i;
          try {
            i = v(t.relPath);
          } catch {
            continue;
          }
          if (i === e.relPath) return {
            etag: Ne(t.etag),
            size: t.size
          };
        }
      }
      async isLocalFileReplaceable(e, t) {
        let i;
        try {
          i = u.lstatSync(e.absPath);
        } catch (e) {
          return !(!Ea(e) || "ENOENT" !== e.code);
        }
        if (!i.isFile()) return !1;
        if (i.nlink > 1) return !0;
        try {
          const {
            sha: s
          } = await wa({
            absPath: e.absPath,
            maxBytes: this.maxFileSizeBytes,
            expectedDev: i.dev,
            expectedIno: i.ino
          });
          if (s === t) return !0;
          const n = this.index.getFile(e.relPath);
          return void 0 !== n && s === n.lastSyncedSha;
        } catch {
          return !1;
        }
      }
      decidePushStatFastPath(e) {
        if (!Li(this.localStatFastPath, this.platform)) return "hash";
        const t = e.existing,
          i = Oi({
            mode: this.localStatFastPath,
            platform: this.platform,
            racyMarginMs: this.localStatRacyMarginMs,
            live: No(e.absPath, e.size),
            recorded: t?.recordedStat,
            synced: void 0 !== t && "tombstoned" !== t.state,
            indexSize: t?.size
          });
        return "skip" !== i.action || this.shouldAuditStatFastPath() ? "skip" === i.action ? "audit" : ("hash" === i.action && this.noteStatFastPath("miss"), "hash") : "unchanged";
      }
      async hashCandidate(e) {
        let t;
        try {
          t = b({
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
        const i = this.decidePushStatFastPath(e);
        if ("unchanged" === i && void 0 !== e.existing) return {
          kind: "stat_unchanged",
          relPath: e.relPath,
          existing: e.existing
        };
        let s, n, r, o;
        "audit" === i && (e = {
          ...e,
          statFastPathAudit: "skip"
        });
        try {
          const t = await wa({
            absPath: e.absPath,
            maxBytes: this.maxFileSizeBytes,
            expectedDev: e.dev,
            expectedIno: e.ino,
            ...(e.size >= this.multipartUploadThresholdBytes ? {
              multipartPartSizeBytes: this.multipartPartSizeBytes
            } : {})
          });
          s = t.size, n = t.sha, r = t.etag, o = t.multipartParts;
        } catch (t) {
          return t instanceof Ao ? {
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
          size: s,
          mtimeMs: e.mtimeMs,
          dev: e.dev,
          ino: e.ino,
          sha: n,
          etag: r,
          ...(void 0 !== o ? {
            multipartParts: o
          } : {}),
          ...(void 0 !== e.statFastPathAudit ? {
            statFastPathAudit: e.statFastPathAudit
          } : {}),
          existing: e.existing
        };
      }
      async uploadOne(e, t, i) {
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
        if (e.expiresAtMs <= this.now()) throw new Ao({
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
          cn({
            rawUrl: e,
            relPath: t,
            validatePresignedUrl: this.validatePresignedUrl
          });
        } catch (e) {
          throw new Ao({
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
        return Ui({
          absPath: e.absPath,
          expectedSize: e.size,
          expectedDev: BigInt(e.dev),
          expectedIno: BigInt(e.ino),
          recordedMs: this.now()
        });
      }
      ensureDirsExist() {
        u.mkdirSync(this.filesDir, {
          recursive: !0,
          mode: 448
        }), u.mkdirSync(this.tmpDir, {
          recursive: !0,
          mode: 448
        });
      }