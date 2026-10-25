function Vi(e, t) {
        try {
          const r = p.lstatSync(e, {
            bigint: !0
          });
          if (r.isSymbolicLink() || !r.isFile() || r.size > BigInt(Number.MAX_SAFE_INTEGER)) return {
            size: t
          };
          const n = r.nlink <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(r.nlink) : void 0;
          return {
            size: Number(r.size),
            mtimeNs: r.mtimeNs,
            ctimeNs: r.ctimeNs,
            inoNs: r.ino,
            devNs: r.dev,
            ...(void 0 !== n ? {
              nlink: n
            } : {})
          };
        } catch {
          return {
            size: t
          };
        }
      }
      function Yi(e) {
        return e instanceof zi && "write_conflict" === e.code;
      }
      function Qi(e) {
        return e instanceof zi && "presigned_url_expired" === e.code;
      }
      function Xi(e) {
        return !0 === e.primaryPreconditionFailed || void 0 !== e.lockRedirect;
      }
      function Zi(e, t) {
        return !0 !== e.primaryPreconditionFailed && void 0 !== e.lockRedirect && e.lockRedirect.lockExpiresAtMs <= t;
      }
      function ea(e) {
        for (const t of Object.keys(e.headers ?? {})) {
          const e = t.toLowerCase();
          if ("if-match" === e || "if-none-match" === e) return !0;
        }
        return !1;
      }
      function ta(e, t) {
        const r = t.toLowerCase();
        for (const [t, n] of Object.entries(e)) if (t.toLowerCase() === r) return n;
      }
      function ra(e, t) {
        return {
          relPath: e,
          code: t instanceof zi ? t.code : "upload_failed",
          message: t instanceof Error ? t.message : String(t),
          ...Ya(t)
        };
      }
      function na() {}
      function sa(e) {
        const t = e.lastIndexOf("/"),
          r = t >= 0 ? e.slice(0, t + 1) : "",
          n = t >= 0 ? e.slice(t + 1) : e,
          s = n.lastIndexOf("."),
          o = s > 0,
          i = o ? n.slice(0, s) : n,
          a = o ? n.slice(s) : "";
        return `${r}${i}.local-conflict.${(0, Ps.randomUUID)()}${a}`;
      }
      function oa(e) {
        const {
          start: t,
          end: r
        } = e;
        return "unreadable" !== t.kind && "unreadable" !== r.kind && ("absent" === t.kind || "absent" === r.kind || t.identity.dev !== r.identity.dev || t.identity.ino !== r.identity.ino);
      }
      function ia(e, t) {
        for (const r of e) {
          const e = r.relPath;
          if ("." === e || e === t || t.startsWith(`${e}/`)) return !0;
        }
        return !1;
      }
      const aa = 64,
        ca = 200;
      function la(e) {
        let t;
        try {
          t = w(e.relPath);
        } catch (e) {
          return {
            kind: "refused",
            message: e instanceof Error ? e.message : String(e)
          };
        }
        const r = t.lastIndexOf("/"),
          n = r < 0 ? "" : t.slice(0, r),
          s = r < 0 ? t : t.slice(r + 1);
        if (0 === s.length || "." === s || ".." === s || s.includes("/")) return {
          kind: "refused",
          message: `Refusing leftover leaf ${t}`
        };
        let o;
        if ("" === n) {
          try {
            const t = p.lstatSync(e.base);
            if (t.isSymbolicLink() || !t.isDirectory()) return {
              kind: "refused",
              message: "Refusing leftover under a non-directory store base"
            };
          } catch (e) {
            return {
              kind: "refused",
              message: e instanceof Error ? e.message : String(e)
            };
          }
          o = e.base;
        } else {
          let r;
          try {
            r = T({
              base: e.base,
              relPath: n
            });
          } catch (e) {
            return {
              kind: "refused",
              message: e instanceof Error ? e.message : String(e)
            };
          }
          if ("absent" === r.kind) return {
            kind: "absent"
          };
          if ("directory" !== r.kind) return {
            kind: "refused",
            message: `Refusing leftover ${t}: parent ${n} is not a directory`
          };
          o = r.absPath;
        }
        try {
          const e = p.lstatSync(o);
          if (e.isSymbolicLink() || !e.isDirectory()) return {
            kind: "refused",
            message: `Refusing leftover ${t}: parent changed before the leaf stat`
          };
        } catch (e) {
          return $a(e) && "ENOENT" === e.code ? {
            kind: "absent"
          } : {
            kind: "refused",
            message: e instanceof Error ? e.message : String(e)
          };
        }
        return {
          kind: "ready",
          leafAbs: h.join(o, s)
        };
      }
      function ua(e) {
        const t = `${e.dir}/`,
          r = (e.relPath.startsWith(t) ? e.relPath.slice(t.length) : e.relPath).replaceAll("/", "-"),
          n = da(e.dir);
        return void 0 === n || "" === n ? r : `${n}/${r}`;
      }
      function da(e) {
        if ("" === e) return;
        const t = e.lastIndexOf("/");
        return t < 0 ? "" : e.slice(0, t);
      }
      function pa(e) {
        const t = [];
        for (let r = da(e); void 0 !== r && "" !== r; r = da(r)) t.push(r);
        return t;
      }
      function ma(e) {
        const {
          relPath: t,
          dir: r
        } = e;
        return "" === r || t === r || t.startsWith(`${r}/`);
      }
      function ha(e) {
        return "" === e ? 0 : e.split("/").length;
      }
      function fa(e, t) {
        return ha(t) - ha(e);
      }
      function ga(e, t) {
        for (const r of t) if (ma({
          relPath: r,
          dir: e
        }) || ma({
          relPath: e,
          dir: r
        })) return !0;
        return !1;
      }
      function ya(e) {
        let t;
        for (const r of [e, `${e}-wal`, `${e}-shm`]) try {
          const e = p.lstatSync(r).mtimeMs;
          (void 0 === t || e > t) && (t = e);
        } catch {}
        return t;
      }
      function wa(e) {
        const t = e.lastIndexOf("/");
        return t <= 0 ? "" : e.slice(0, t);
      }
      function va(e) {
        return e.length > 0 ? e : void 0;
      }
      function _a(e) {
        if (void 0 !== e && Number.isSafeInteger(e) && !(e <= 0)) return e;
      }
      function ba(e, t) {
        if (void 0 !== e && void 0 !== t) return Math.min(e, t);
      }
      function Sa(e) {
        if (void 0 === e || "" === e) return;
        const t = Number(e);
        return !Number.isSafeInteger(t) || t <= 0 ? void 0 : t;
      }
      function ka(e) {
        if (void 0 === e || "" === e) return 0;
        const t = Number(e);
        return !Number.isSafeInteger(t) || t < 0 ? 0 : t;
      }
      function xa(e) {
        return void 0 === e || !Number.isSafeInteger(e) || e < 1 ? 2880 : e;
      }
      function Ea(e) {
        return void 0 === e || !Number.isSafeInteger(e) || e < 0 ? Mi : e;
      }
      function Ia(e) {
        return void 0 === e || !Number.isSafeInteger(e) || e < 0 ? Ji : e;
      }
      const Ta = new Set(["file_too_large", "case_collision", "windows_incompatible", "symlink_refused"]);
      function Ca(e) {
        return void 0 === e || !Number.isSafeInteger(e) || e < 0 ? ji : e;
      }
      function Pa(e) {
        return void 0 !== e && Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0;
      }
      function Aa(e, t) {
        (e.remoteVersionEvents ??= []).push(t);
      }
      function Ra(e) {
        const t = [],
          r = new Map();
        for (const n of e.files) {
          let s;
          try {
            s = w(n.relPath);
          } catch {
            t.push(n);
            continue;
          }
          const o = s.toLowerCase(),
            i = r.get(o);
          if ((void 0 === i || i === s) && (r.set(o, s), !(n.size > e.maxFileSizeBytes))) {
            try {
              S({
                relPath: s,
                platform: e.platform
              });
            } catch (e) {
              if (e instanceof f && "windows_incompatible" === e.code) continue;
            }
            t.push(n);
          }
        }
        return t;
      }
      function Ma(e) {
        return e.filesPushed > 0 || e.filesConflicted > 0 || e.filesDeletedRemote > 0 || (e.rmdirPushed ?? 0) > 0 || e.errors.length > 0;
      }
      function Ja(e = "full") {
        return {
          filesPushed: 0,
          bytesPushed: 0,
          filesPulled: 0,
          bytesPulled: 0,
          filesSkipped: 0,
          refusals: 0,
          reservedPathsSkipped: 0,
          filesConflicted: 0,
          conflicts: [],
          identicalContentConflictsSuppressed: 0,
          conflictProtectionDowngrades: 0,
          legacyProbes: 0,
          pushEntriesParked: 0,
          pullsDeferred: 0,
          pullsSkippedPendingDelete: 0,
          filesDeletedRemote: 0,
          filesDeletedLocal: 0,
          deleteConflicts: 0,
          scanDeletesJournaled: 0,
          rmdirPushed: 0,
          removedDirsApplied: 0,
          recoveryDisarms: 0,
          filesRootDevRenumbers: 0,
          identityRecoveryWipeFailed: !1,
          legacyRowsRestored: 0,
          listingComplete: !1,
          errors: [],
          durationMs: 0,
          walkMs: 0,
          hashMs: 0,
          presignMs: 0,
          uploadMs: 0,
          listMs: 0,
          downloadMs: 0,
          scope: e
        };
      }
      function Oa({
        absPath: e,
        maxBytes: t,
        expectedDev: r,
        expectedIno: n
      }) {
        const s = function () {
          const e = p.constants;
          let t = e.O_RDONLY ?? 0;
          "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW);
          "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC);
          return t;
        }();
        let o;
        try {
          o = p.openSync(e, s);
        } catch (t) {
          if ($a(t) && ("ELOOP" === t.code || "EMLINK" === t.code || "ENOENT" === t.code)) throw new zi({
            code: "not_regular_file",
            message: `Refused to open ${e}: ${t.code}`
          });
          throw t;
        }
        try {
          const s = p.fstatSync(o);
          if (!s.isFile()) throw new zi({
            code: "not_regular_file",
            message: `Refused to read non-regular file: ${e}`
          });
          if (s.dev !== r || s.ino !== n) throw new zi({
            code: "toctou_swap_refused",
            message: `Refused to read ${e}: filesystem identity changed between safeWalk and open (expected dev=${r} ino=${n}, got dev=${s.dev} ino=${s.ino})`
          });
          if (s.nlink > 1) throw new zi({
            code: "not_regular_file",
            message: `Refused to read ${e}: hard-linked file (nlink=${s.nlink})`
          });
          if (s.size > t) throw new zi({
            code: "file_too_large",
            message: `${e} (${s.size} bytes) exceeds the ${t}-byte cap`
          });
          return {
            fd: o,
            size: s.size
          };
        } catch (e) {
          throw p.closeSync(o), e;
        }
      }
      async function Ba({
        absPath: e,
        maxBytes: t,
        expectedDev: r,
        expectedIno: n,
        multipartPartSizeBytes: s
      }) {
        if (void 0 !== s && (!Number.isSafeInteger(s) || s <= 0)) throw new RangeError("multipartPartSizeBytes must be a positive integer");
        const {
            fd: o
          } = Oa({
            absPath: e,
            maxBytes: t,
            expectedDev: r,
            expectedIno: n
          }),
          i = p.createReadStream(e, {
            fd: o,
            autoClose: !0
          }),
          a = (0, Ps.createHash)("sha256"),
          c = (0, Ps.createHash)("md5");
        let l = void 0 !== s ? (0, Ps.createHash)("sha256") : void 0;
        const u = [];
        let d = 0,
          m = 0,
          h = 0;
        try {
          for await (const r of i) {
            const n = Buffer.isBuffer(r) ? r : Buffer.from(r);
            if (h += n.byteLength, h > t) throw i.destroy(), new zi({
              code: "file_too_large",
              message: `File at ${e} exceeded ${t} bytes while hashing`
            });
            if (a.update(n), c.update(n), void 0 !== s && void 0 !== l) {
              let e = 0;
              for (; e < n.byteLength;) {
                const t = Math.min(s - m, n.byteLength - e);
                l.update(n.subarray(e, e + t)), m += t, e += t, m === s && (u.push({
                  partNumber: u.length + 1,
                  offsetBytes: d,
                  sizeBytes: m,
                  checksumSha256: new Uint8Array(l.digest())
                }), d += m, m = 0, l = (0, Ps.createHash)("sha256"));
              }
            }
          }
        } finally {
          i.destroyed || i.destroy();
        }
        return void 0 !== l && m > 0 && u.push({
          partNumber: u.length + 1,
          offsetBytes: d,
          sizeBytes: m,
          checksumSha256: new Uint8Array(l.digest())
        }), {
          sha: a.digest("hex"),
          etag: c.digest("hex"),
          size: h,
          ...(void 0 !== s ? {
            multipartParts: u
          } : {})
        };
      }
      const Da = Ht;
      function qa(e) {
        try {
          const t = p.lstatSync(e);
          return t.isFile() && !t.isSymbolicLink();
        } catch {
          return !1;
        }
      }
      function Na({
        absPath: e,
        relPath: t
      }) {
        let r;
        try {
          r = p.lstatSync(e);
        } catch (e) {
          if (!$a(e) || "ENOENT" !== e.code) throw e;
          return;
        }
        if (r.isSymbolicLink()) throw new zi({
          code: "not_regular_file",
          relPath: t,
          message: `Refusing to overwrite symlinked target: ${e}`
        });
        if (!r.isFile()) throw new zi({
          code: "not_regular_file",
          relPath: t,
          message: `Refusing to overwrite non-regular target: ${e}`
        });
      }
      function Fa({
        base: e,
        parent: t,
        relPath: r
      }) {
        const n = h.resolve(e),
          s = h.resolve(t);
        if (!x({
          parent: n,
          candidate: s
        })) throw new zi({
          code: "not_regular_file",
          relPath: r,
          message: `Refusing to write outside the agent store base (${n}): ${s}`
        });
      }
      function Ua({
        base: e,
        target: t,
        relPath: r
      }) {
        const n = h.resolve(e),
          s = h.resolve(t);
        if (s === n) return void La({
          targetPath: n,
          relPath: r
        });
        const o = h.relative(n, s);
        if (0 === o.length || o.startsWith("..") || h.isAbsolute(o)) throw new zi({
          code: "not_regular_file",
          relPath: r,
          message: `Refusing to create ${s} (outside of ${n})`
        });
        const i = o.split(h.sep).filter(e => e.length > 0);
        let a = n;
        La({
          targetPath: a,
          relPath: r
        });
        for (const e of i) {
          let t;
          a = h.join(a, e);
          try {
            t = p.lstatSync(a);
          } catch (e) {
            if (!$a(e) || "ENOENT" !== e.code) throw e;
            try {
              p.mkdirSync(a, {
                mode: 448
              });
            } catch (e) {
              if (!$a(e) || "EEXIST" !== e.code) throw e;
            }
            t = p.lstatSync(a);
          }
          if (t.isSymbolicLink()) throw new zi({
            code: "not_regular_file",
            relPath: r,
            message: `Refusing to traverse symlinked ancestor: ${a}`
          });
          if (!t.isDirectory()) throw new zi({
            code: "not_regular_file",
            relPath: r,
            message: `Refusing to use non-directory ancestor: ${a}`
          });
        }
      }
      function La({
        targetPath: e,
        relPath: t
      }) {
        const r = p.lstatSync(e);
        if (r.isSymbolicLink()) throw new zi({
          code: "not_regular_file",
          relPath: t,
          message: `Refusing to use symlinked agent store base: ${e}`
        });
        if (!r.isDirectory()) throw new zi({
          code: "not_regular_file",
          relPath: t,
          message: `Refusing to use non-directory agent store base: ${e}`
        });
      }
      function $a(e) {
        return e instanceof Error && "string" == typeof e.code;
      }
      const ja = new Set(["content-md5", "content-type", "if-match", "if-none-match"]);
      class Ga {
        constructor(e = {}) {
          if (this.maxFileSizeBytes = e.maxFileSizeBytes ?? 1073741824, this.allowInsecureScheme = e.allowInsecureScheme ?? !1, this.partUploadMaxAttempts = e.partUploadMaxAttempts ?? 3, !Number.isInteger(this.partUploadMaxAttempts) || this.partUploadMaxAttempts < 1) throw new RangeError(`HttpAgentStoreBlobTransfer partUploadMaxAttempts must be a positive integer, got ${this.partUploadMaxAttempts}`);
          if (this.partUploadBaseDelayMs = e.partUploadBaseDelayMs ?? 250, !Number.isFinite(this.partUploadBaseDelayMs) || this.partUploadBaseDelayMs < 0) throw new RangeError(`HttpAgentStoreBlobTransfer partUploadBaseDelayMs must be non-negative, got ${this.partUploadBaseDelayMs}`);
          this.now = e.now ?? Date.now, this.sleep = e.sleep ?? (async e => {
            await new Promise(t => {
              setTimeout(t, e);
            });
          }), this.agent = e.agent, this.onTransferTiming = e.onTransferTiming, this.blobIdleTimeoutMs = za(e.blobIdleTimeoutMs), this.blobConnectTimeoutMs = Wa(e.blobConnectTimeoutMs);
        }
        setBlobIdleTimeoutMs(e) {
          this.blobIdleTimeoutMs = za(e);
        }
        setBlobConnectTimeoutMs(e) {
          this.blobConnectTimeoutMs = Wa(e);
        }
        reportBlobTransferTiming(e) {
          const t = this.onTransferTiming;
          if (void 0 !== t) try {
            t(e);
          } catch {}
        }
        async uploadFile(e) {
          return {
            etag: ze((await this.uploadRange({
              url: e.url,
              relPath: e.relPath,
              absPath: e.absPath,
              offset: 0,
              size: e.size,
              fileSize: e.size,
              expectedDev: e.expectedDev,
              expectedIno: e.expectedIno,
              presignHeaders: e.presignHeaders ?? {
                "x-amz-meta-content-sha256": e.sha
              },
              signal: e.signal,
              onBytes: e.onBytes
            })).etag)
          };
        }
        async uploadPart(e) {
          const t = Buffer.from(e.checksumSha256).toString("base64");
          if (32 !== e.checksumSha256.byteLength || ta(e.presignHeaders, "x-amz-checksum-sha256") !== t) throw new zi({
            code: "presign_response_mismatch",
            relPath: e.relPath,
            message: `Multipart part ${e.partNumber} of ${e.relPath} is missing its signed SHA-256 checksum`,
            retryable: !1
          });
          const r = function (e, t) {
            if (void 0 === e) return;
            let r = 0;
            return n => {
              const s = t - r;
              if (s <= 0) return void e(0);
              const o = Math.min(n, s);
              r += o, e(o);
            };
          }(e.onBytes, e.size);
          for (let t = 1;; t++) {
            if (e.expiresAtMs <= this.now()) throw new zi({
              code: "presigned_url_expired",
              relPath: e.relPath,
              message: `Multipart upload URL expired before part ${e.partNumber} of ${e.relPath} could be sent`,
              retryable: !1
            });
            try {
              return await this.uploadRange({
                url: e.url,
                relPath: e.relPath,
                absPath: e.absPath,
                offset: e.offset,
                size: e.size,
                fileSize: e.fileSize,
                expectedDev: e.expectedDev,
                expectedIno: e.expectedIno,
                presignHeaders: e.presignHeaders,
                signal: e.signal,
                onBytes: r
              });
            } catch (e) {
              if (!(e instanceof zi && !0 === e.retryable) || t >= this.partUploadMaxAttempts) throw e;
              await this.sleep(this.partUploadBaseDelayMs * 2 ** Math.max(0, t - 1));
            }
          }
        }
        async uploadRange(e) {
          const t = 0 === e.offset && 0 === e.size && 0 === e.fileSize;
          if (!Number.isSafeInteger(e.offset) || e.offset < 0 || !Number.isSafeInteger(e.size) || e.size < 0 || 0 === e.size && !t || e.offset + e.size > e.fileSize) throw new zi({
            code: "presign_response_mismatch",
            relPath: e.relPath,
            message: `Invalid multipart byte range for ${e.relPath}`,
            retryable: !1
          });
          const r = new URL(e.url),
            n = this.clientForUrl({
              parsedUrl: r,
              relPath: e.relPath
            }),
            s = function (e, t, r) {
              const n = {};
              for (const [s, o] of Object.entries(e)) {
                const e = s.toLowerCase();
                if ("content-length" !== e) {
                  if (!e.startsWith("x-amz-") && !ja.has(e)) throw new zi({
                    code: "presign_response_mismatch",
                    relPath: t,
                    message: `Refusing to forward unsanctioned presign header for ${t}: ${s}`
                  });
                  n[s] = o;
                } else {
                  if (void 0 === r || o.trim() !== String(r)) throw new zi({
                    code: "presign_response_mismatch",
                    relPath: t,
                    message: `Refusing to forward mismatched content-length for ${t}`
                  });
                  n["content-length"] = String(r);
                }
              }
              return n;
            }(e.presignHeaders, e.relPath, e.size),
            o = Ss(e.url),
            {
              fd: i,
              size: a
            } = Oa({
              absPath: e.absPath,
              maxBytes: this.maxFileSizeBytes,
              expectedDev: e.expectedDev,
              expectedIno: e.expectedIno
            });
          if (a !== e.fileSize) throw p.closeSync(i), new zi({
            code: "sha_mismatch",
            relPath: e.relPath,
            message: `Local file ${e.relPath} changed between hash and upload (size ${e.fileSize} -> ${a})`,
            retryable: !1
          });
          let c;
          t ? (p.closeSync(i), c = ni.Readable.from([])) : c = p.createReadStream(e.absPath, {
            fd: i,
            autoClose: !0,
            start: e.offset,
            end: e.offset + e.size - 1
          });
          try {
            return await new Promise((i, a) => {
              let l = !1,
                u = !1,
                d = () => {},
                p = () => {},
                m = () => {};
              const h = void 0 !== this.onTransferTiming,
                f = h ? Fo() : 0;
              let g,
                y,
                w,
                v,
                _ = !1,
                b = h && t ? f : void 0,
                S = !1,
                k = !1,
                x = !1;
              const E = (e, t, r) => {
                  h && this.reportBlobTransferTiming({
                    phase: e,
                    durationMs: Math.max(0, Fo() - t),
                    reusedSocket: _,
                    outcome: r
                  });
                },
                I = e => {
                  h && !S && (S = !0, v = e, E("connect", g ?? f, e));
                },
                T = () => {
                  u || !h || k || void 0 === b || void 0 === y || (k = !0, w = Math.max(b, y), this.reportBlobTransferTiming({
                    phase: "first_byte_sent",
                    durationMs: Math.max(0, w - f),
                    reusedSocket: _,
                    outcome: "ok"
                  }));
                },
                C = e => {
                  h && !x && (x = !0, E("response", w ?? y ?? f, e));
                },
                P = t => {
                  if (l) return;
                  if (l = !0, u = !0, m(), p(), d(), h) {
                    const e = "success" === t.kind ? "ok" : function (e) {
                      if (bi(e) || e instanceof zi && "round_aborted" === e.code) return "abort";
                      if (e instanceof zi && "blob_put" === e.timeoutClass) return "timeout";
                      return "error";
                    }(t.error);
                    S ? "ok" !== v || k || "ok" === e ? "ok" !== v || x || "ok" === e || C(e) : (k = !0, this.reportBlobTransferTiming({
                      phase: "first_byte_sent",
                      durationMs: Math.max(0, Fo() - f),
                      reusedSocket: _,
                      outcome: e
                    })) : I(e), E("total", f, e);
                  }
                  if ("success" === t.kind) return void i({
                    etag: t.etag
                  });
                  const {
                    error: r
                  } = t;
                  a(r instanceof zi ? r : new zi({
                    code: "upload_failed",
                    relPath: e.relPath,
                    message: `Upload of ${e.relPath} failed (url=${o}): ${r instanceof Error ? r.message : String(r)}`,
                    cause: r,
                    retryable: !0
                  }));
                },
                A = {
                  ...s,
                  "content-length": String(e.size)
                },
                R = n.request(r, {
                  method: "PUT",
                  headers: A,
                  ...(void 0 !== this.agent ? {
                    agent: this.agent
                  } : {})
                }, t => {
                  u ? t.resume() : (T(), C("ok"), t.on("error", e => P({
                    kind: "failure",
                    error: e
                  })), t.resume(), t.on("end", () => {
                    const r = t.statusCode ?? 0;
                    if (r >= 200 && r < 300) {
                      const r = Ge(t.headers.etag);
                      return r.length > 0 ? void P({
                        kind: "success",
                        etag: r
                      }) : void P({
                        kind: "failure",
                        error: new zi({
                          code: "upload_failed",
                          relPath: e.relPath,
                          message: `Upload of ${e.relPath} succeeded but returned no ETag (url=${o})`,
                          retryable: !1
                        })
                      });
                    }
                    P({
                      kind: "failure",
                      error: new zi({
                        code: 412 === r || 409 === r ? "write_conflict" : "upload_failed",
                        relPath: e.relPath,
                        httpStatus: r,
                        message: `Upload of ${e.relPath} failed (${r} ${t.statusMessage ?? ""}, url=${o})`,
                        retryable: 408 === r || 429 === r || r >= 500
                      })
                    });
                  }));
                });
              R.on("error", e => P({
                kind: "failure",
                error: e
              })), R.once("socket", t => {
                if (l) return;
                if (!h && this.blobConnectTimeoutMs <= 0) return;
                h && (g = Fo(), _ = R.reusedSocket);
                const n = t.connecting || t instanceof ri.TLSSocket && function (e) {
                    return !0 === e.secureConnecting;
                  }(t),
                  s = () => {
                    m(), p(), u || (y = Fo(), n ? I("ok") : h && (S = !0, v = "ok"), T());
                  };
                if (!n) return void s();
                if (this.blobConnectTimeoutMs <= 0) {
                  const e = t instanceof ri.TLSSocket && "https:" === r.protocol ? "secureConnect" : "connect";
                  return t.once(e, s), void (m = () => {
                    t.off(e, s);
                  });
                }
                const i = this.blobConnectTimeoutMs,
                  a = setTimeout(() => {
                    const t = new zi({
                      code: "upload_failed",
                      relPath: e.relPath,
                      timeoutClass: "blob_put",
                      message: `blob_put connect timeout after ${i}ms (url=${o})`,
                      retryable: !0
                    });
                    u = !0, m(), I("timeout"), c.destroy(), R.destroy(t), P({
                      kind: "failure",
                      error: t
                    });
                  }, i);
                a.unref?.();
                const d = () => {
                  clearTimeout(a);
                };
                p = d;
                const f = t instanceof ri.TLSSocket && "https:" === r.protocol ? "secureConnect" : "connect";
                t.once(f, s), m = () => {
                  t.off(f, s);
                }, t.once("error", d);
              });
              let M = !1;
              const J = () => {
                  M || this.blobIdleTimeoutMs <= 0 || (M = !0, R.setTimeout(this.blobIdleTimeoutMs, () => {
                    const t = new zi({
                      code: "upload_failed",
                      relPath: e.relPath,
                      timeoutClass: "blob_put",
                      message: `blob_put idle timeout after ${this.blobIdleTimeoutMs}ms (url=${o})`,
                      retryable: !0
                    });
                    u = !0, m(), c.destroy(), R.destroy(t), P({
                      kind: "failure",
                      error: t
                    });
                  }));
                },
                O = e.signal;
              if (void 0 !== O) {
                const t = () => {
                  const t = bi(O.reason) ? O.reason : Va(e.relPath, O.reason);
                  u = !0, m(), c.destroy(), R.destroy(t), P({
                    kind: "failure",
                    error: t
                  });
                };
                if (O.aborted) return void t();
                O.addEventListener("abort", t, {
                  once: !0
                }), d = () => {
                  O.removeEventListener("abort", t);
                };
              }
              const B = e.onBytes,
                D = h ? new ni.Transform({
                  transform: (e, t, r) => {
                    void 0 === b && (b = Fo(), T()), r(null, e);
                  }
                }) : void 0,
                q = e => {
                  const t = e => {
                    P({
                      kind: "failure",
                      error: e
                    });
                  };
                  void 0 === D || void 0 === e ? void 0 === D ? void 0 === e ? (0, si.pipeline)(c, R).catch(t) : (0, si.pipeline)(c, e, R).catch(t) : (0, si.pipeline)(c, D, R).catch(t) : (0, si.pipeline)(c, D, e, R).catch(t);
                };
              if (this.blobIdleTimeoutMs > 0 && t) J(), q(void 0);else if (this.blobIdleTimeoutMs > 0 || void 0 !== B && !t) {
                q(new ni.Transform({
                  transform(e, t, r) {
                    J(), (e => {
                      B?.("string" == typeof e ? Buffer.byteLength(e) : e.byteLength);
                    })(e), r(null, e);
                  }
                }));
              } else q(void 0);
            });
          } catch (e) {
            throw c.destroy(), e;
          }
        }
        clientForUrl(e) {
          const {
            parsedUrl: t,
            relPath: r
          } = e;
          let n;
          if ("https:" === t.protocol ? n = ti : "http:" === t.protocol && this.allowInsecureScheme && (n = Zo), void 0 === n) throw new zi({
            code: "upload_failed",
            relPath: r,
            message: `Refusing to upload over unsupported scheme: ${t.protocol}`,
            retryable: !1
          });
          return n;
        }
      }
      function za(e) {
        return void 0 === e || !Number.isFinite(e) || e < 0 ? 6e4 : Math.floor(e);
      }
      function Wa(e) {
        return void 0 === e || !Number.isFinite(e) || e < 0 ? 0 : Math.floor(e);
      }
      function Ha(e, t) {
        if (bi(t)) throw t;
        throw Va(e, t);
      }
      const Ka = "full round watchdog tripped while parked for path rounds";
      function Va(e, t) {
        const r = function (e) {
          let t = e;
          const r = new Set();
          for (; "object" == typeof t && null !== t && !r.has(t);) {
            if (r.add(t), t instanceof Error) {
              const e = t.message;
              if ("session closing" === e || "host resumed from suspend" === e || e.includes("still draining after watchdog abandon") || e === Ka) return !0;
            }
            t = "cause" in t ? t.cause : void 0;
          }
          return !1;
        }(t);
        return new zi({
          code: "round_aborted",
          message: void 0 !== e ? `Agent store sync round aborted before syncing ${e}` : "Agent store sync round aborted",
          relPath: e,
          cause: t,
          ...(r ? {} : {
            timeoutClass: "round"
          })
        });
      }
      function Ya(e) {
        return e instanceof zi && void 0 !== e.timeoutClass ? {
          timeoutClass: e.timeoutClass
        } : {};
      }
      function Qa(e, t) {
        return void 0 === e ? t : void 0 === t ? e : AbortSignal.any([e, t]);
      }
      function Xa(e, t) {
        return !!(!0 === t?.aborted && (r = t.reason, r instanceof Error && "TimeoutError" === r.name && r.message.includes("blob transfer idle timeout"))) && (e === t.reason || e instanceof Error && ("TimeoutError" === e.name || "AbortError" === e.name));
        var r;
      }