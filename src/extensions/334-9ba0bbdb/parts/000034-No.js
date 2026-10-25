function No(e, t) {
      try {
        const i = u.lstatSync(e, {
          bigint: !0
        });
        if (i.isSymbolicLink() || !i.isFile() || i.size > BigInt(Number.MAX_SAFE_INTEGER)) return {
          size: t
        };
        const s = i.nlink <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(i.nlink) : void 0;
        return {
          size: Number(i.size),
          mtimeNs: i.mtimeNs,
          ctimeNs: i.ctimeNs,
          inoNs: i.ino,
          devNs: i.dev,
          ...(void 0 !== s ? {
            nlink: s
          } : {})
        };
      } catch {
        return {
          size: t
        };
      }
    }
    function Lo(e) {
      return e instanceof Ao && "write_conflict" === e.code;
    }
    function Oo(e) {
      return e instanceof Ao && "presigned_url_expired" === e.code;
    }
    function Bo(e) {
      return !0 === e.primaryPreconditionFailed || void 0 !== e.lockRedirect;
    }
    function $o(e, t) {
      return !0 !== e.primaryPreconditionFailed && void 0 !== e.lockRedirect && e.lockRedirect.lockExpiresAtMs <= t;
    }
    function Uo(e) {
      for (const t of Object.keys(e.headers ?? {})) {
        const e = t.toLowerCase();
        if ("if-match" === e || "if-none-match" === e) return !0;
      }
      return !1;
    }
    function Wo(e, t) {
      const i = t.toLowerCase();
      for (const [t, s] of Object.entries(e)) if (t.toLowerCase() === i) return s;
    }
    function zo(e, t) {
      return {
        relPath: e,
        code: t instanceof Ao ? t.code : "upload_failed",
        message: t instanceof Error ? t.message : String(t),
        ...La(t)
      };
    }
    function qo() {}
    function Ko(e) {
      const t = e.lastIndexOf("/"),
        i = t >= 0 ? e.slice(0, t + 1) : "",
        s = t >= 0 ? e.slice(t + 1) : e,
        n = s.lastIndexOf("."),
        r = n > 0,
        o = r ? s.slice(0, n) : s,
        a = r ? s.slice(n) : "";
      return `${i}${o}.local-conflict.${(0, gn.randomUUID)()}${a}`;
    }
    function jo(e) {
      const {
        start: t,
        end: i
      } = e;
      return "unreadable" !== t.kind && "unreadable" !== i.kind && ("absent" === t.kind || "absent" === i.kind || t.identity.dev !== i.identity.dev || t.identity.ino !== i.identity.ino);
    }
    function Ho(e, t) {
      for (const i of e) {
        const e = i.relPath;
        if ("." === e || e === t || t.startsWith(`${e}/`)) return !0;
      }
      return !1;
    }
    const Go = 64,
      Vo = 200;
    function Jo(e) {
      let t;
      try {
        t = v(e.relPath);
      } catch (e) {
        return {
          kind: "refused",
          message: e instanceof Error ? e.message : String(e)
        };
      }
      const i = t.lastIndexOf("/"),
        s = i < 0 ? "" : t.slice(0, i),
        n = i < 0 ? t : t.slice(i + 1);
      if (0 === n.length || "." === n || ".." === n || n.includes("/")) return {
        kind: "refused",
        message: `Refusing leftover leaf ${t}`
      };
      let r;
      if ("" === s) {
        try {
          const t = u.lstatSync(e.base);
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
        r = e.base;
      } else {
        let i;
        try {
          i = _({
            base: e.base,
            relPath: s
          });
        } catch (e) {
          return {
            kind: "refused",
            message: e instanceof Error ? e.message : String(e)
          };
        }
        if ("absent" === i.kind) return {
          kind: "absent"
        };
        if ("directory" !== i.kind) return {
          kind: "refused",
          message: `Refusing leftover ${t}: parent ${s} is not a directory`
        };
        r = i.absPath;
      }
      try {
        const e = u.lstatSync(r);
        if (e.isSymbolicLink() || !e.isDirectory()) return {
          kind: "refused",
          message: `Refusing leftover ${t}: parent changed before the leaf stat`
        };
      } catch (e) {
        return Ea(e) && "ENOENT" === e.code ? {
          kind: "absent"
        } : {
          kind: "refused",
          message: e instanceof Error ? e.message : String(e)
        };
      }
      return {
        kind: "ready",
        leafAbs: f.join(r, n)
      };
    }
    function Qo(e) {
      const t = `${e.dir}/`,
        i = (e.relPath.startsWith(t) ? e.relPath.slice(t.length) : e.relPath).replaceAll("/", "-"),
        s = Xo(e.dir);
      return void 0 === s || "" === s ? i : `${s}/${i}`;
    }
    function Xo(e) {
      if ("" === e) return;
      const t = e.lastIndexOf("/");
      return t < 0 ? "" : e.slice(0, t);
    }
    function Yo(e) {
      const t = [];
      for (let i = Xo(e); void 0 !== i && "" !== i; i = Xo(i)) t.push(i);
      return t;
    }
    function Zo(e) {
      const {
        relPath: t,
        dir: i
      } = e;
      return "" === i || t === i || t.startsWith(`${i}/`);
    }
    function ea(e) {
      return "" === e ? 0 : e.split("/").length;
    }
    function ta(e, t) {
      return ea(t) - ea(e);
    }
    function ia(e, t) {
      for (const i of t) if (Zo({
        relPath: i,
        dir: e
      }) || Zo({
        relPath: e,
        dir: i
      })) return !0;
      return !1;
    }
    function sa(e) {
      let t;
      for (const i of [e, `${e}-wal`, `${e}-shm`]) try {
        const e = u.lstatSync(i).mtimeMs;
        (void 0 === t || e > t) && (t = e);
      } catch {}
      return t;
    }
    function na(e) {
      const t = e.lastIndexOf("/");
      return t <= 0 ? "" : e.slice(0, t);
    }
    function ra(e) {
      return e.length > 0 ? e : void 0;
    }
    function oa(e) {
      if (void 0 !== e && Number.isSafeInteger(e) && !(e <= 0)) return e;
    }
    function aa(e, t) {
      if (void 0 !== e && void 0 !== t) return Math.min(e, t);
    }
    function da(e) {
      if (void 0 === e || "" === e) return;
      const t = Number(e);
      return !Number.isSafeInteger(t) || t <= 0 ? void 0 : t;
    }
    function la(e) {
      if (void 0 === e || "" === e) return 0;
      const t = Number(e);
      return !Number.isSafeInteger(t) || t < 0 ? 0 : t;
    }
    function ca(e) {
      return void 0 === e || !Number.isSafeInteger(e) || e < 1 ? 2880 : e;
    }
    function ha(e) {
      return void 0 === e || !Number.isSafeInteger(e) || e < 0 ? vo : e;
    }
    function ua(e) {
      return void 0 === e || !Number.isSafeInteger(e) || e < 0 ? Mo : e;
    }
    const ma = new Set(["file_too_large", "case_collision", "windows_incompatible", "symlink_refused"]);
    function fa(e) {
      return void 0 === e || !Number.isSafeInteger(e) || e < 0 ? Co : e;
    }
    function pa(e) {
      return void 0 !== e && Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0;
    }
    function ga(e, t) {
      (e.remoteVersionEvents ??= []).push(t);
    }
    function ya(e) {
      const t = [],
        i = new Map();
      for (const s of e.files) {
        let n;
        try {
          n = v(s.relPath);
        } catch {
          t.push(s);
          continue;
        }
        const r = n.toLowerCase(),
          o = i.get(r);
        if ((void 0 === o || o === n) && (i.set(r, n), !(s.size > e.maxFileSizeBytes))) {
          try {
            P({
              relPath: n,
              platform: e.platform
            });
          } catch (e) {
            if (e instanceof p && "windows_incompatible" === e.code) continue;
          }
          t.push(s);
        }
      }
      return t;
    }
    function va(e) {
      return e.filesPushed > 0 || e.filesConflicted > 0 || e.filesDeletedRemote > 0 || (e.rmdirPushed ?? 0) > 0 || e.errors.length > 0;
    }
    function Ma(e = "full") {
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
    function Sa({
      absPath: e,
      maxBytes: t,
      expectedDev: i,
      expectedIno: s
    }) {
      const n = function () {
        const e = u.constants;
        let t = e.O_RDONLY ?? 0;
        "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW);
        "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC);
        return t;
      }();
      let r;
      try {
        r = u.openSync(e, n);
      } catch (t) {
        if (Ea(t) && ("ELOOP" === t.code || "EMLINK" === t.code || "ENOENT" === t.code)) throw new Ao({
          code: "not_regular_file",
          message: `Refused to open ${e}: ${t.code}`
        });
        throw t;
      }
      try {
        const n = u.fstatSync(r);
        if (!n.isFile()) throw new Ao({
          code: "not_regular_file",
          message: `Refused to read non-regular file: ${e}`
        });
        if (n.dev !== i || n.ino !== s) throw new Ao({
          code: "toctou_swap_refused",
          message: `Refused to read ${e}: filesystem identity changed between safeWalk and open (expected dev=${i} ino=${s}, got dev=${n.dev} ino=${n.ino})`
        });
        if (n.nlink > 1) throw new Ao({
          code: "not_regular_file",
          message: `Refused to read ${e}: hard-linked file (nlink=${n.nlink})`
        });
        if (n.size > t) throw new Ao({
          code: "file_too_large",
          message: `${e} (${n.size} bytes) exceeds the ${t}-byte cap`
        });
        return {
          fd: r,
          size: n.size
        };
      } catch (e) {
        throw u.closeSync(r), e;
      }
    }
    async function wa({
      absPath: e,
      maxBytes: t,
      expectedDev: i,
      expectedIno: s,
      multipartPartSizeBytes: n
    }) {
      if (void 0 !== n && (!Number.isSafeInteger(n) || n <= 0)) throw new RangeError("multipartPartSizeBytes must be a positive integer");
      const {
          fd: r
        } = Sa({
          absPath: e,
          maxBytes: t,
          expectedDev: i,
          expectedIno: s
        }),
        o = u.createReadStream(e, {
          fd: r,
          autoClose: !0
        }),
        a = (0, gn.createHash)("sha256"),
        d = (0, gn.createHash)("md5");
      let l = void 0 !== n ? (0, gn.createHash)("sha256") : void 0;
      const c = [];
      let h = 0,
        m = 0,
        f = 0;
      try {
        for await (const i of o) {
          const s = Buffer.isBuffer(i) ? i : Buffer.from(i);
          if (f += s.byteLength, f > t) throw o.destroy(), new Ao({
            code: "file_too_large",
            message: `File at ${e} exceeded ${t} bytes while hashing`
          });
          if (a.update(s), d.update(s), void 0 !== n && void 0 !== l) {
            let e = 0;
            for (; e < s.byteLength;) {
              const t = Math.min(n - m, s.byteLength - e);
              l.update(s.subarray(e, e + t)), m += t, e += t, m === n && (c.push({
                partNumber: c.length + 1,
                offsetBytes: h,
                sizeBytes: m,
                checksumSha256: new Uint8Array(l.digest())
              }), h += m, m = 0, l = (0, gn.createHash)("sha256"));
            }
          }
        }
      } finally {
        o.destroyed || o.destroy();
      }
      return void 0 !== l && m > 0 && c.push({
        partNumber: c.length + 1,
        offsetBytes: h,
        sizeBytes: m,
        checksumSha256: new Uint8Array(l.digest())
      }), {
        sha: a.digest("hex"),
        etag: d.digest("hex"),
        size: f,
        ...(void 0 !== n ? {
          multipartParts: c
        } : {})
      };
    }
    const Pa = Ot;
    function ba(e) {
      try {
        const t = u.lstatSync(e);
        return t.isFile() && !t.isSymbolicLink();
      } catch {
        return !1;
      }
    }
    function Ra({
      absPath: e,
      relPath: t
    }) {
      let i;
      try {
        i = u.lstatSync(e);
      } catch (e) {
        if (!Ea(e) || "ENOENT" !== e.code) throw e;
        return;
      }
      if (i.isSymbolicLink()) throw new Ao({
        code: "not_regular_file",
        relPath: t,
        message: `Refusing to overwrite symlinked target: ${e}`
      });
      if (!i.isFile()) throw new Ao({
        code: "not_regular_file",
        relPath: t,
        message: `Refusing to overwrite non-regular target: ${e}`
      });
    }
    function ka({
      base: e,
      parent: t,
      relPath: i
    }) {
      const s = f.resolve(e),
        n = f.resolve(t);
      if (!R({
        parent: s,
        candidate: n
      })) throw new Ao({
        code: "not_regular_file",
        relPath: i,
        message: `Refusing to write outside the agent store base (${s}): ${n}`
      });
    }
    function Ia({
      base: e,
      target: t,
      relPath: i
    }) {
      const s = f.resolve(e),
        n = f.resolve(t);
      if (n === s) return void _a({
        targetPath: s,
        relPath: i
      });
      const r = f.relative(s, n);
      if (0 === r.length || r.startsWith("..") || f.isAbsolute(r)) throw new Ao({
        code: "not_regular_file",
        relPath: i,
        message: `Refusing to create ${n} (outside of ${s})`
      });
      const o = r.split(f.sep).filter(e => e.length > 0);
      let a = s;
      _a({
        targetPath: a,
        relPath: i
      });
      for (const e of o) {
        let t;
        a = f.join(a, e);
        try {
          t = u.lstatSync(a);
        } catch (e) {
          if (!Ea(e) || "ENOENT" !== e.code) throw e;
          try {
            u.mkdirSync(a, {
              mode: 448
            });
          } catch (e) {
            if (!Ea(e) || "EEXIST" !== e.code) throw e;
          }
          t = u.lstatSync(a);
        }
        if (t.isSymbolicLink()) throw new Ao({
          code: "not_regular_file",
          relPath: i,
          message: `Refusing to traverse symlinked ancestor: ${a}`
        });
        if (!t.isDirectory()) throw new Ao({
          code: "not_regular_file",
          relPath: i,
          message: `Refusing to use non-directory ancestor: ${a}`
        });
      }
    }
    function _a({
      targetPath: e,
      relPath: t
    }) {
      const i = u.lstatSync(e);
      if (i.isSymbolicLink()) throw new Ao({
        code: "not_regular_file",
        relPath: t,
        message: `Refusing to use symlinked agent store base: ${e}`
      });
      if (!i.isDirectory()) throw new Ao({
        code: "not_regular_file",
        relPath: t,
        message: `Refusing to use non-directory agent store base: ${e}`
      });
    }
    function Ea(e) {
      return e instanceof Error && "string" == typeof e.code;
    }
    const Ca = new Set(["content-md5", "content-type", "if-match", "if-none-match"]);
    class xa {
      constructor(e = {}) {
        if (this.maxFileSizeBytes = e.maxFileSizeBytes ?? 1073741824, this.allowInsecureScheme = e.allowInsecureScheme ?? !1, this.partUploadMaxAttempts = e.partUploadMaxAttempts ?? 3, !Number.isInteger(this.partUploadMaxAttempts) || this.partUploadMaxAttempts < 1) throw new RangeError(`HttpAgentStoreBlobTransfer partUploadMaxAttempts must be a positive integer, got ${this.partUploadMaxAttempts}`);
        if (this.partUploadBaseDelayMs = e.partUploadBaseDelayMs ?? 250, !Number.isFinite(this.partUploadBaseDelayMs) || this.partUploadBaseDelayMs < 0) throw new RangeError(`HttpAgentStoreBlobTransfer partUploadBaseDelayMs must be non-negative, got ${this.partUploadBaseDelayMs}`);
        this.now = e.now ?? Date.now, this.sleep = e.sleep ?? (async e => {
          await new Promise(t => {
            setTimeout(t, e);
          });
        }), this.agent = e.agent, this.onTransferTiming = e.onTransferTiming, this.blobIdleTimeoutMs = Aa(e.blobIdleTimeoutMs), this.blobConnectTimeoutMs = Ta(e.blobConnectTimeoutMs);
      }
      setBlobIdleTimeoutMs(e) {
        this.blobIdleTimeoutMs = Aa(e);
      }
      setBlobConnectTimeoutMs(e) {
        this.blobConnectTimeoutMs = Ta(e);
      }
      reportBlobTransferTiming(e) {
        const t = this.onTransferTiming;
        if (void 0 !== t) try {
          t(e);
        } catch {}
      }
      async uploadFile(e) {
        return {
          etag: Ne((await this.uploadRange({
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
        if (32 !== e.checksumSha256.byteLength || Wo(e.presignHeaders, "x-amz-checksum-sha256") !== t) throw new Ao({
          code: "presign_response_mismatch",
          relPath: e.relPath,
          message: `Multipart part ${e.partNumber} of ${e.relPath} is missing its signed SHA-256 checksum`,
          retryable: !1
        });
        const i = function (e, t) {
          if (void 0 === e) return;
          let i = 0;
          return s => {
            const n = t - i;
            if (n <= 0) return void e(0);
            const r = Math.min(s, n);
            i += r, e(r);
          };
        }(e.onBytes, e.size);
        for (let t = 1;; t++) {
          if (e.expiresAtMs <= this.now()) throw new Ao({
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
              onBytes: i
            });
          } catch (e) {
            if (!(e instanceof Ao && !0 === e.retryable) || t >= this.partUploadMaxAttempts) throw e;
            await this.sleep(this.partUploadBaseDelayMs * 2 ** Math.max(0, t - 1));
          }
        }
      }
      async uploadRange(e) {
        const t = 0 === e.offset && 0 === e.size && 0 === e.fileSize;
        if (!Number.isSafeInteger(e.offset) || e.offset < 0 || !Number.isSafeInteger(e.size) || e.size < 0 || 0 === e.size && !t || e.offset + e.size > e.fileSize) throw new Ao({
          code: "presign_response_mismatch",
          relPath: e.relPath,
          message: `Invalid multipart byte range for ${e.relPath}`,
          retryable: !1
        });
        const i = new URL(e.url),
          s = this.clientForUrl({
            parsedUrl: i,
            relPath: e.relPath
          }),
          n = function (e, t, i) {
            const s = {};
            for (const [n, r] of Object.entries(e)) {
              const e = n.toLowerCase();
              if ("content-length" !== e) {
                if (!e.startsWith("x-amz-") && !Ca.has(e)) throw new Ao({
                  code: "presign_response_mismatch",
                  relPath: t,
                  message: `Refusing to forward unsanctioned presign header for ${t}: ${n}`
                });
                s[n] = r;
              } else {
                if (void 0 === i || r.trim() !== String(i)) throw new Ao({
                  code: "presign_response_mismatch",
                  relPath: t,
                  message: `Refusing to forward mismatched content-length for ${t}`
                });
                s["content-length"] = String(i);
              }
            }
            return s;
          }(e.presignHeaders, e.relPath, e.size),
          r = ln(e.url),
          {
            fd: o,
            size: a
          } = Sa({
            absPath: e.absPath,
            maxBytes: this.maxFileSizeBytes,
            expectedDev: e.expectedDev,
            expectedIno: e.expectedIno
          });
        if (a !== e.fileSize) throw u.closeSync(o), new Ao({
          code: "sha_mismatch",
          relPath: e.relPath,
          message: `Local file ${e.relPath} changed between hash and upload (size ${e.fileSize} -> ${a})`,
          retryable: !1
        });
        let d;
        t ? (u.closeSync(o), d = zr.Readable.from([])) : d = u.createReadStream(e.absPath, {
          fd: o,
          autoClose: !0,
          start: e.offset,
          end: e.offset + e.size - 1
        });
        try {
          return await new Promise((o, a) => {
            let l = !1,
              c = !1,
              h = () => {},
              u = () => {},
              m = () => {};
            const f = void 0 !== this.onTransferTiming,
              p = f ? Rr() : 0;
            let g,
              y,
              v,
              M,
              S = !1,
              w = f && t ? p : void 0,
              P = !1,
              b = !1,
              R = !1;
            const k = (e, t, i) => {
                f && this.reportBlobTransferTiming({
                  phase: e,
                  durationMs: Math.max(0, Rr() - t),
                  reusedSocket: S,
                  outcome: i
                });
              },
              I = e => {
                f && !P && (P = !0, M = e, k("connect", g ?? p, e));
              },
              _ = () => {
                c || !f || b || void 0 === w || void 0 === y || (b = !0, v = Math.max(w, y), this.reportBlobTransferTiming({
                  phase: "first_byte_sent",
                  durationMs: Math.max(0, v - p),
                  reusedSocket: S,
                  outcome: "ok"
                }));
              },
              E = e => {
                f && !R && (R = !0, k("response", v ?? y ?? p, e));
              },
              C = t => {
                if (l) return;
                if (l = !0, c = !0, m(), u(), h(), f) {
                  const e = "success" === t.kind ? "ok" : function (e) {
                    if (oo(e) || e instanceof Ao && "round_aborted" === e.code) return "abort";
                    if (e instanceof Ao && "blob_put" === e.timeoutClass) return "timeout";
                    return "error";
                  }(t.error);
                  P ? "ok" !== M || b || "ok" === e ? "ok" !== M || R || "ok" === e || E(e) : (b = !0, this.reportBlobTransferTiming({
                    phase: "first_byte_sent",
                    durationMs: Math.max(0, Rr() - p),
                    reusedSocket: S,
                    outcome: e
                  })) : I(e), k("total", p, e);
                }
                if ("success" === t.kind) return void o({
                  etag: t.etag
                });
                const {
                  error: i
                } = t;
                a(i instanceof Ao ? i : new Ao({
                  code: "upload_failed",
                  relPath: e.relPath,
                  message: `Upload of ${e.relPath} failed (url=${r}): ${i instanceof Error ? i.message : String(i)}`,
                  cause: i,
                  retryable: !0
                }));
              },
              x = {
                ...n,
                "content-length": String(e.size)
              },
              A = s.request(i, {
                method: "PUT",
                headers: x,
                ...(void 0 !== this.agent ? {
                  agent: this.agent
                } : {})
              }, t => {
                c ? t.resume() : (_(), E("ok"), t.on("error", e => C({
                  kind: "failure",
                  error: e
                })), t.resume(), t.on("end", () => {
                  const i = t.statusCode ?? 0;
                  if (i >= 200 && i < 300) {
                    const i = Fe(t.headers.etag);
                    return i.length > 0 ? void C({
                      kind: "success",
                      etag: i
                    }) : void C({
                      kind: "failure",
                      error: new Ao({
                        code: "upload_failed",
                        relPath: e.relPath,
                        message: `Upload of ${e.relPath} succeeded but returned no ETag (url=${r})`,
                        retryable: !1
                      })
                    });
                  }
                  C({
                    kind: "failure",
                    error: new Ao({
                      code: 412 === i || 409 === i ? "write_conflict" : "upload_failed",
                      relPath: e.relPath,
                      httpStatus: i,
                      message: `Upload of ${e.relPath} failed (${i} ${t.statusMessage ?? ""}, url=${r})`,
                      retryable: 408 === i || 429 === i || i >= 500
                    })
                  });
                }));
              });
            A.on("error", e => C({
              kind: "failure",
              error: e
            })), A.once("socket", t => {
              if (l) return;
              if (!f && this.blobConnectTimeoutMs <= 0) return;
              f && (g = Rr(), S = A.reusedSocket);
              const s = t.connecting || t instanceof Wr.TLSSocket && function (e) {
                  return !0 === e.secureConnecting;
                }(t),
                n = () => {
                  m(), u(), c || (y = Rr(), s ? I("ok") : f && (P = !0, M = "ok"), _());
                };
              if (!s) return void n();
              if (this.blobConnectTimeoutMs <= 0) {
                const e = t instanceof Wr.TLSSocket && "https:" === i.protocol ? "secureConnect" : "connect";
                return t.once(e, n), void (m = () => {
                  t.off(e, n);
                });
              }
              const o = this.blobConnectTimeoutMs,
                a = setTimeout(() => {
                  const t = new Ao({
                    code: "upload_failed",
                    relPath: e.relPath,
                    timeoutClass: "blob_put",
                    message: `blob_put connect timeout after ${o}ms (url=${r})`,
                    retryable: !0
                  });
                  c = !0, m(), I("timeout"), d.destroy(), A.destroy(t), C({
                    kind: "failure",
                    error: t
                  });
                }, o);
              a.unref?.();
              const h = () => {
                clearTimeout(a);
              };
              u = h;
              const p = t instanceof Wr.TLSSocket && "https:" === i.protocol ? "secureConnect" : "connect";
              t.once(p, n), m = () => {
                t.off(p, n);
              }, t.once("error", h);
            });
            let T = !1;
            const D = () => {
                T || this.blobIdleTimeoutMs <= 0 || (T = !0, A.setTimeout(this.blobIdleTimeoutMs, () => {
                  const t = new Ao({
                    code: "upload_failed",
                    relPath: e.relPath,
                    timeoutClass: "blob_put",
                    message: `blob_put idle timeout after ${this.blobIdleTimeoutMs}ms (url=${r})`,
                    retryable: !0
                  });
                  c = !0, m(), d.destroy(), A.destroy(t), C({
                    kind: "failure",
                    error: t
                  });
                }));
              },
              F = e.signal;
            if (void 0 !== F) {
              const t = () => {
                const t = oo(F.reason) ? F.reason : Na(e.relPath, F.reason);
                c = !0, m(), d.destroy(), A.destroy(t), C({
                  kind: "failure",
                  error: t
                });
              };
              if (F.aborted) return void t();
              F.addEventListener("abort", t, {
                once: !0
              }), h = () => {
                F.removeEventListener("abort", t);
              };
            }
            const N = e.onBytes,
              L = f ? new zr.Transform({
                transform: (e, t, i) => {
                  void 0 === w && (w = Rr(), _()), i(null, e);
                }
              }) : void 0,
              O = e => {
                const t = e => {
                  C({
                    kind: "failure",
                    error: e
                  });
                };
                void 0 === L || void 0 === e ? void 0 === L ? void 0 === e ? (0, qr.pipeline)(d, A).catch(t) : (0, qr.pipeline)(d, e, A).catch(t) : (0, qr.pipeline)(d, L, A).catch(t) : (0, qr.pipeline)(d, L, e, A).catch(t);
              };
            if (this.blobIdleTimeoutMs > 0 && t) D(), O(void 0);else if (this.blobIdleTimeoutMs > 0 || void 0 !== N && !t) {
              O(new zr.Transform({
                transform(e, t, i) {
                  D(), (e => {
                    N?.("string" == typeof e ? Buffer.byteLength(e) : e.byteLength);
                  })(e), i(null, e);
                }
              }));
            } else O(void 0);
          });
        } catch (e) {
          throw d.destroy(), e;
        }
      }
      clientForUrl(e) {
        const {
          parsedUrl: t,
          relPath: i
        } = e;
        let s;
        if ("https:" === t.protocol ? s = Ur : "http:" === t.protocol && this.allowInsecureScheme && (s = Br), void 0 === s) throw new Ao({
          code: "upload_failed",
          relPath: i,
          message: `Refusing to upload over unsupported scheme: ${t.protocol}`,
          retryable: !1
        });
        return s;
      }
    }
    function Aa(e) {
      return void 0 === e || !Number.isFinite(e) || e < 0 ? 6e4 : Math.floor(e);
    }
    function Ta(e) {
      return void 0 === e || !Number.isFinite(e) || e < 0 ? 0 : Math.floor(e);
    }
    function Da(e, t) {
      if (oo(t)) throw t;
      throw Na(e, t);
    }
    const Fa = "full round watchdog tripped while parked for path rounds";
    function Na(e, t) {
      const i = function (e) {
        let t = e;
        const i = new Set();
        for (; "object" == typeof t && null !== t && !i.has(t);) {
          if (i.add(t), t instanceof Error) {
            const e = t.message;
            if ("session closing" === e || "host resumed from suspend" === e || e.includes("still draining after watchdog abandon") || e === Fa) return !0;
          }
          t = "cause" in t ? t.cause : void 0;
        }
        return !1;
      }(t);
      return new Ao({
        code: "round_aborted",
        message: void 0 !== e ? `Agent store sync round aborted before syncing ${e}` : "Agent store sync round aborted",
        relPath: e,
        cause: t,
        ...(i ? {} : {
          timeoutClass: "round"
        })
      });
    }
    function La(e) {
      return e instanceof Ao && void 0 !== e.timeoutClass ? {
        timeoutClass: e.timeoutClass
      } : {};
    }
    function Oa(e, t) {
      return void 0 === e ? t : void 0 === t ? e : AbortSignal.any([e, t]);
    }
    function Ba(e, t) {
      return !!(!0 === t?.aborted && (i = t.reason, i instanceof Error && "TimeoutError" === i.name && i.message.includes("blob transfer idle timeout"))) && (e === t.reason || e instanceof Error && ("TimeoutError" === e.name || "AbortError" === e.name));
      var i;
    }