var Emh,
  Imh,
  $0t,
  oko,
  fQi,
  xmh,
  Amh,
  Rmh,
  ako,
  cko,
  vQi,
  Mmh,
  Dmh,
  Pmh,
  H0t,
  Lmh,
  _Qi,
  Nmh,
  bqt = W({
    "artifactCacheService.js"() {
      "use strict";

      I(), Ct(), gn(), Ov(), we(), A_(), nt(), Mn(), Vn(), em(), eh(), y8(), Emh = "backgroundComposerArtifactCache", Imh = 1, $0t = "artifacts", oko = 7200 * 60 * 1e3, fQi = 32 * 1024 * 1024, xmh = 128 * 1024 * 1024, Amh = 512 * 1024, Rmh = 3e4, ako = 4 * 1024 * 1024, cko = 100 * 1024, vQi = 6e4, Mmh = 3e4, Dmh = 300 * 1e3, Pmh = 8, H0t = vn("artifactCacheService"), Lmh = class {
        constructor(e, t) {
          this._url = e, this._onDidChange = new be({
            onDidRemoveLastListener: t
          }), this.onDidChange = this._onDidChange.event;
        }
        get url() {
          return this._url;
        }
        get isObserved() {
          return this._onDidChange.hasListeners();
        }
        update(e) {
          e !== this._url && (this._url = e, this._onDidChange.fire(e));
        }
        dispose() {
          this._onDidChange.dispose();
        }
      }, _Qi = class extends Ee {
        constructor(e, t, n) {
          super(), this._aiService = e, this._storageService = t, this._structuredLogService = n, this._activeBlobUrls = new Map(), this._activeBlobUrlTotalBytes = 0, this._activeBlobUrlMaxTotalBytes = xmh, this._inflightFetches = new Map(), this._inflightRevalidations = new Set(), this._presignedUrlCache = new Map(), this._presignedUrlRefreshTimers = this._register(new fo()), this._lastFetchedAt = new Map(), this._contentVersions = new Map(), this._artifactListGenerations = new RTe(), this._relistOnNextUse = new Set(), this._handles = new Map(), this._artifactListCache = new Map(), this._artifactListInflight = new Map(), this._smallArtifactMemoryCache = new Map(), this._smallArtifactMemoryCacheTotalBytes = 0, this._releaseEpochs = new Map();
        }
        async resolveArtifactUrl(e, t, n) {
          const i = Gnt(e, t),
            r = this._activeBlobUrls.get(i);
          if (r) return this._activeBlobUrls.delete(i), this._activeBlobUrls.set(i, r), this._maybeRevalidateInBackground(e, t, i), this._checkFreshnessInBackground(e), this._getOrCreateHandle(i, r.url);
          if (!rko(t)) {
            if (!Im(e)) {
              const a = await this._resolveFromLocalStore(e, t);
              if (a) return this._setActiveBlobUrl(i, a.blobUrl, a.sizeBytes), this._lastFetchedAt.set(i, Date.now()), this._getOrCreateHandle(i, a.blobUrl);
            }
            return this._resolvePresignedUrlWithCache(e, t, i, n);
          }
          const s = this._inflightFetches.get(i);
          if (s) return s;
          const o = this._resolveWithDiskCache(e, t, i, n);
          return this._inflightFetches.set(i, o), o.finally(() => {
            this._inflightFetches.delete(i);
          }), o;
        }
        getArtifactBytes(e, t) {
          const n = Gnt(e, t),
            i = this._getSmallArtifactMemoryCache(n);
          if (i) return {
            content: i.content,
            contentType: i.contentType
          };
        }
        async fetchArtifactBytes(e, t, n) {
          const i = Date.now(),
            r = Gnt(e, t),
            s = rko(t),
            o = !0,
            a = this._releaseFence(e),
            c = (h, p) => {
              this._structuredLogService.info("background_composer", "ArtifactCacheService.fetchArtifactBytes completed", {
                agentId: e,
                absolutePath: t,
                cacheKey: r,
                cacheSource: h,
                cacheHit: h !== "network" && h !== "network_error",
                diskCachingEligible: s,
                memoryCachingEligible: o,
                memoryCacheBudgetBytes: ako,
                memoryCacheMaxItemBytes: cko,
                memoryCacheTotalBytes: this._smallArtifactMemoryCacheTotalBytes,
                durationMs: Date.now() - i,
                ...p
              });
            },
            l = this._getSmallArtifactMemoryCache(r);
          if (l) return c("memory_lru", {
            contentType: l.contentType,
            contentSizeBytes: l.sizeBytes
          }), {
            content: l.content,
            contentType: l.contentType
          };
          const u = await this._getLocalStoreBytes(e, t);
          if (u) {
            const h = Tmh(t);
            return a() || this._setSmallArtifactMemoryCache(r, u, h), c("local_store", {
              contentType: h,
              contentSizeBytes: u.byteLength
            }), {
              content: u,
              contentType: h
            };
          }
          if (s) {
            const h = await this._idbGet(r);
            if (h) {
              const p = new Uint8Array(h.content),
                g = h.contentType || "application/octet-stream";
              return a() || this._setSmallArtifactMemoryCache(r, p, g), c("idb", {
                contentType: g,
                contentSizeBytes: h.content.byteLength
              }), {
                content: p,
                contentType: g
              };
            }
          }
          try {
            const {
                arrayBuffer: h,
                contentType: p,
                totalSize: g
              } = await this._streamArtifact(e, t, n),
              f = s && g <= fQi;
            return f && this._idbPut(r, {
              content: h,
              contentType: p,
              savedAt: Date.now()
            }).catch(() => {}), a() || (this._setSmallArtifactMemoryCache(r, new Uint8Array(h), p), this._lastFetchedAt.set(r, Date.now())), c("network", {
              cachedInIdb: f,
              contentType: p,
              contentSizeBytes: h.byteLength,
              totalSize: g
            }), {
              content: new Uint8Array(h),
              contentType: p
            };
          } catch (h) {
            c("network_error", {
              errorMessage: h instanceof Error ? h.message : String(h)
            });
            return;
          }
        }
        async listArtifactsCached(e, t) {
          const n = Date.now(),
            i = this._artifactListCache.get(e);
          if (i && n - i.fetchedAt <= Rmh) return i.artifacts;
          const r = this._artifactListInflight.get(e);
          if (r) return r;
          const s = this._fetchArtifactList(e, t).finally(() => {
            this._artifactListInflight.get(e) === s && this._artifactListInflight.delete(e);
          });
          this._artifactListInflight.set(e, s);
          try {
            return await s;
          } catch (o) {
            if (i) return i.artifacts;
            throw o;
          }
        }
        async warmArtifactList(e, t) {
          try {
            const n = await this._fetchArtifactList(e, t);
            await this._warmVideoArtifactUrls(e, n, t);
          } catch {}
        }
        invalidateArtifactListing(e) {
          this._holdsArtifactState(e) && (this._dropArtifactListing(e), this._relistOnNextUse.add(e), this._hasObservedArtifact(e) && this.listArtifactsCached(e).catch(() => {}));
        }
        _dropArtifactListing(e) {
          this._artifactListGenerations.bump(e), this._artifactListCache.delete(e), this._artifactListInflight.delete(e);
        }
        _holdsArtifactState(e) {
          if (this._artifactListCache.has(e) || this._artifactListInflight.has(e)) return !0;
          const t = Gnt(e, "");
          for (const n of this._handles.keys()) if (n.startsWith(t)) return !0;
          for (const n of this._contentVersions.keys()) if (n.startsWith(t)) return !0;
          return !1;
        }
        _hasObservedArtifact(e) {
          const t = Gnt(e, "");
          for (const [n, i] of this._handles) if (i.isObserved && n.startsWith(t)) return !0;
          return !1;
        }
        releaseAgent(e) {
          this._releaseEpochs.set(e, (this._releaseEpochs.get(e) ?? 0) + 1), this._artifactListGenerations.delete(e), this._relistOnNextUse.delete(e);
          const t = Gnt(e, "");
          for (const n of [...this._presignedUrlRefreshTimers.keys()]) n.startsWith(t) && this._presignedUrlRefreshTimers.deleteAndDispose(n);
          for (const n of this._presignedUrlCache.keys()) n.startsWith(t) && this._presignedUrlCache.delete(n);
          for (const n of this._lastFetchedAt.keys()) n.startsWith(t) && this._lastFetchedAt.delete(n);
          for (const n of this._contentVersions.keys()) n.startsWith(t) && this._contentVersions.delete(n);
          for (const n of this._smallArtifactMemoryCache.keys()) n.startsWith(t) && this._deleteSmallArtifactMemoryCache(n);
          for (const [n, i] of this._activeBlobUrls) !n.startsWith(t) || this._handles.get(n)?.isObserved || (this._activeBlobUrls.delete(n), this._activeBlobUrlTotalBytes -= i.sizeBytes, URL.revokeObjectURL(i.url));
          for (const [n, i] of this._handles) !n.startsWith(t) || this._activeBlobUrls.has(n) || (i.dispose(), this._handles.delete(n));
          this._artifactListCache.delete(e), this._artifactListInflight.delete(e);
        }
        _getOrCreateHandle(e, t) {
          let n = this._handles.get(e);
          return n ? (n.update(t), n) : (n = new Lmh(t, () => {
            queueMicrotask(() => this._trimActiveBlobUrls());
          }), this._handles.set(e, n), n);
        }
        async _fetchArtifactList(e, t) {
          const n = this._artifactListGenerations.capture(e),
            s = (await (await this._aiService.backgroundComposerClient()).listBackgroundComposerArtifacts({
              bcId: e
            }, t ? {
              signal: t
            } : void 0)).artifacts.map(o => ({
              absolutePath: o.absolutePath,
              sizeBytes: Number(o.sizeBytes),
              updatedAtUnixMs: Number(o.updatedAtUnixMs)
            }));
          return n.isCurrent() && !this._store.isDisposed && (this._artifactListCache.set(e, {
            artifacts: s,
            fetchedAt: Date.now()
          }), this._refreshChangedArtifacts(e, s)), s;
        }
        _checkFreshnessInBackground(e) {
          if (!Im(e)) return;
          this._relistOnNextUse.delete(e) && this._dropArtifactListing(e);
          const t = this._artifactListCache.get(e);
          if (t) {
            this._refreshChangedArtifacts(e, t.artifacts);
            return;
          }
          this.listArtifactsCached(e).catch(() => {});
        }
        _markContentFetched(e, t, n, i) {
          const r = this._artifactListCache.get(e),
            s = r && r.fetchedAt <= i ? r.artifacts.find(o => o.absolutePath === t) : void 0;
          this._contentVersions.set(n, {
            fetchedAtMs: i,
            fingerprint: s ? kmh(s) : void 0
          });
        }
        _refreshChangedArtifacts(e, t) {
          for (const n of t) {
            const i = Gnt(e, n.absolutePath),
              r = this._contentVersions.get(i);
            if (!r) continue;
            const s = kmh(n);
            (r.fingerprint === void 0 ? n.updatedAtUnixMs >= Math.floor(r.fetchedAtMs / 1e3) * 1e3 : r.fingerprint !== s) ? this._refreshChangedArtifact(e, n.absolutePath, i) : r.fingerprint = s;
          }
        }
        _refreshChangedArtifact(e, t, n) {
          if (this._deleteSmallArtifactMemoryCache(n), rko(t)) {
            this._revalidate(e, t, n, this._releaseFence(e));
            return;
          }
          this._presignedUrlCache.delete(n), this._presignedUrlRefreshTimers.deleteAndDispose(n), this._handles.has(n) && this._refreshPresignedUrlInBackground(e, t, n);
        }
        async _warmVideoArtifactUrls(e, t, n) {
          if (n?.aborted) return;
          const i = t.filter(r => wmh(r.absolutePath)).slice(0, Pmh);
          await Promise.allSettled(i.map(r => this._resolvePresignedUrlWithCache(e, r.absolutePath, Gnt(e, r.absolutePath), n)));
        }
        async _resolveFromLocalStore(e, t) {
          const n = await this._getLocalStoreBytes(e, t);
          if (!n) return;
          const i = new Uint8Array(n.byteLength);
          return i.set(n), {
            blobUrl: URL.createObjectURL(new Blob([i], {
              type: Tmh(t)
            })),
            sizeBytes: n.byteLength
          };
        }
        async _getLocalStoreBytes(e, t) {
          try {
            const n = `${Ago}${e}:${t}`,
              i = await this._storageService.cursorDiskKVGetBinary(n);
            return i || void 0;
          } catch {
            return;
          }
        }
        async _resolveWithDiskCache(e, t, n, i) {
          const r = this._releaseFence(e),
            s = await this._idbGet(n);
          if (s) {
            const l = sko(s.content, s.contentType);
            return r() ? {
              url: l,
              onDidChange: It.None
            } : (this._setActiveBlobUrl(n, l, s.content.byteLength), this._contentVersions.has(n) || this._contentVersions.set(n, {
              fetchedAtMs: s.savedAt
            }), Cmh(s) ? this._revalidate(e, t, n, r) : this._checkFreshnessInBackground(e), this._getOrCreateHandle(n, l));
          }
          const o = await this._resolveFromLocalStore(e, t);
          if (o) return r() ? {
            url: o.blobUrl,
            onDidChange: It.None
          } : (this._setActiveBlobUrl(n, o.blobUrl, o.sizeBytes), this._lastFetchedAt.set(n, Date.now()), this._getOrCreateHandle(n, o.blobUrl));
          const a = await this._fetchAndCache(e, t, n, r, i),
            c = this._handles.get(n);
          return c || {
            url: sko(a.arrayBuffer, a.contentType),
            onDidChange: It.None
          };
        }
        async _fetchAndCache(e, t, n, i, r) {
          const s = Date.now(),
            {
              arrayBuffer: o,
              contentType: a,
              totalSize: c
            } = await this._streamArtifact(e, t, r);
          if (this._activeBlobUrls.get(n)?.url) {
            const h = await this._idbGet(n);
            if (h && Ya_(h.content, o)) return c <= fQi && this._idbPut(n, {
              content: h.content,
              contentType: a,
              savedAt: Date.now()
            }).catch(() => {}), i() || (this._lastFetchedAt.set(n, Date.now()), this._markContentFetched(e, t, n, s)), {
              arrayBuffer: o,
              contentType: a
            };
          }
          if (c <= fQi && this._idbPut(n, {
            content: o,
            contentType: a,
            savedAt: Date.now()
          }).catch(() => {}), i()) return {
            arrayBuffer: o,
            contentType: a
          };
          const u = sko(o, a);
          return this._setActiveBlobUrl(n, u, o.byteLength), this._lastFetchedAt.set(n, Date.now()), this._markContentFetched(e, t, n, s), this._getOrCreateHandle(n, u), {
            arrayBuffer: o,
            contentType: a
          };
        }
        _setActiveBlobUrl(e, t, n) {
          const i = this._activeBlobUrls.get(e);
          i && (this._activeBlobUrls.delete(e), this._activeBlobUrlTotalBytes -= i.sizeBytes, URL.revokeObjectURL(i.url)), this._activeBlobUrls.set(e, {
            url: t,
            sizeBytes: n
          }), this._activeBlobUrlTotalBytes += n, this._trimActiveBlobUrls(e);
        }
        _trimActiveBlobUrls(e) {
          for (const [t, n] of this._activeBlobUrls) {
            if (this._activeBlobUrlTotalBytes <= this._activeBlobUrlMaxTotalBytes) break;
            t === e || this._handles.get(t)?.isObserved || (this._activeBlobUrls.delete(t), this._activeBlobUrlTotalBytes -= n.sizeBytes, URL.revokeObjectURL(n.url));
          }
        }
        async _streamArtifact(e, t, n) {
          const i = await this._aiService.backgroundComposerClient();
          try {
            const r = i.streamBackgroundComposerArtifact({
              bcId: e,
              absolutePath: t
            }, n ? {
              signal: n
            } : void 0);
            let s = "application/octet-stream",
              o = 0;
            const a = [];
            for await (const l of r) l.contentType && (s = l.contentType), l.totalSize && (o = Number(l.totalSize)), l.contentChunk.length > 0 && a.push(l.contentChunk);
            const c = Xa_(a, o);
            return o === 0 && (o = c.byteLength), {
              arrayBuffer: c,
              contentType: s,
              totalSize: o
            };
          } catch {
            try {
              const r = await i.getBackgroundComposerArtifactBytes({
                  bcId: e,
                  absolutePath: t
                }, n ? {
                  signal: n
                } : void 0),
                s = r.content.buffer.slice(r.content.byteOffset, r.content.byteOffset + r.content.byteLength),
                o = r.contentType || "application/octet-stream";
              return {
                arrayBuffer: s,
                contentType: o,
                totalSize: s.byteLength
              };
            } catch (r) {
              throw r;
            }
          }
        }
        _maybeRevalidateInBackground(e, t, n) {
          if (this._inflightRevalidations.has(n)) return;
          const i = this._releaseFence(e);
          this._idbGet(n).then(r => {
            if (i()) return;
            if (r) {
              Cmh(r) && this._revalidate(e, t, n, i);
              return;
            }
            const s = this._lastFetchedAt.get(n);
            (!s || Date.now() - s > oko) && this._revalidate(e, t, n, i);
          }).catch(() => {});
        }
        _revalidate(e, t, n, i) {
          this._inflightRevalidations.has(n) || (this._inflightRevalidations.add(n), this._fetchAndCache(e, t, n, i, void 0).catch(() => {}).finally(() => {
            this._inflightRevalidations.delete(n);
          }));
        }
        _releaseFence(e) {
          const t = this._releaseEpochs.get(e) ?? 0;
          return () => (this._releaseEpochs.get(e) ?? 0) !== t;
        }
        async _resolveViaPresignedUrl(e, t, n) {
          const r = await (await this._aiService.backgroundComposerClient()).getBackgroundComposerArtifact({
            bcId: e,
            absolutePath: t
          }, n ? {
            signal: n
          } : void 0);
          return {
            url: r.url,
            expiresAtMs: qa_(r.expiresAt)
          };
        }
        async _resolvePresignedUrlWithCache(e, t, n, i) {
          const r = this._presignedUrlCache.get(n);
          if (r && !Ka_(r)) {
            const a = this._getOrCreateHandle(n, r.url);
            return za_(r) ? this._refreshPresignedUrlInBackground(e, t, n) : this._checkFreshnessInBackground(e), a;
          }
          const s = this._inflightFetches.get(n);
          if (s) return s;
          const o = this._fetchAndCachePresignedUrl(e, t, n, i);
          return this._inflightFetches.set(n, o), o.finally(() => {
            this._inflightFetches.delete(n);
          }), o;
        }
        async _fetchAndCachePresignedUrl(e, t, n, i) {
          const r = this._releaseEpochs.get(e) ?? 0,
            s = Date.now(),
            o = await this._resolveViaPresignedUrl(e, t, i);
          return (this._releaseEpochs.get(e) ?? 0) !== r ? {
            url: o.url,
            onDidChange: It.None
          } : (this._presignedUrlCache.set(n, o), this._markContentFetched(e, t, n, s), this._schedulePresignedUrlRefresh(e, t, n, o), this._getOrCreateHandle(n, o.url));
        }
        _schedulePresignedUrlRefresh(e, t, n, i) {
          this._presignedUrlRefreshTimers.deleteAndDispose(n);
          const r = Math.max(0, i.expiresAtMs - Date.now() - vQi);
          this._presignedUrlRefreshTimers.set(n, nl(() => {
            this._presignedUrlRefreshTimers.deleteAndDispose(n), this._refreshPresignedUrlInBackground(e, t, n);
          }, r));
        }
        _refreshPresignedUrlInBackground(e, t, n) {
          if (this._inflightFetches.has(n)) return;
          const i = this._fetchAndCachePresignedUrl(e, t, n, void 0);
          this._inflightFetches.set(n, i), i.catch(() => {
            const r = this._presignedUrlCache.get(n);
            r && this._schedulePresignedUrlRefresh(e, t, n, {
              ...r,
              expiresAtMs: Date.now() + vQi + Mmh
            });
          }).finally(() => {
            this._inflightFetches.delete(n);
          });
        }
        _getDb() {
          if (!this._dbPromise) {
            const e = new Promise((t, n) => {
              const i = indexedDB.open(Emh, Imh);
              i.onupgradeneeded = () => {
                const r = i.result;
                r.objectStoreNames.contains($0t) || r.createObjectStore($0t);
              }, i.onsuccess = () => t(i.result), i.onerror = () => n(i.error);
            }).then(t => {
              const n = () => {
                this._dbPromise === e && (this._dbPromise = void 0);
              };
              return t.addEventListener("close", n), t.addEventListener("versionchange", () => {
                n(), t.close();
              }), t;
            });
            e.catch(() => {
              this._dbPromise === e && (this._dbPromise = void 0);
            }), this._dbPromise = e;
          }
          return this._dbPromise;
        }
        async _idbGet(e) {
          const t = await this._getDb();
          return new Promise((n, i) => {
            const o = t.transaction($0t, "readonly").objectStore($0t).get(e);
            o.onsuccess = () => n(o.result), o.onerror = () => i(o.error);
          });
        }
        async _idbPut(e, t) {
          const n = await this._getDb();
          return new Promise((i, r) => {
            const a = n.transaction($0t, "readwrite").objectStore($0t).put(t, e);
            a.onsuccess = () => i(), a.onerror = () => r(a.error);
          });
        }
        _getSmallArtifactMemoryCache(e) {
          const t = this._smallArtifactMemoryCache.get(e);
          if (t) return this._smallArtifactMemoryCache.delete(e), this._smallArtifactMemoryCache.set(e, t), t;
        }
        _setSmallArtifactMemoryCache(e, t, n) {
          const i = t.byteLength;
          if (i >= cko) {
            this._deleteSmallArtifactMemoryCache(e);
            return;
          }
          this._deleteSmallArtifactMemoryCache(e);
          const r = new Uint8Array(i);
          for (r.set(t), this._smallArtifactMemoryCache.set(e, {
            content: r,
            contentType: n,
            sizeBytes: i
          }), this._smallArtifactMemoryCacheTotalBytes += i; this._smallArtifactMemoryCacheTotalBytes > ako;) {
            const s = this._smallArtifactMemoryCache.keys().next().value;
            if (s === void 0) break;
            this._deleteSmallArtifactMemoryCache(s);
          }
        }
        _deleteSmallArtifactMemoryCache(e) {
          const t = this._smallArtifactMemoryCache.get(e);
          t && (this._smallArtifactMemoryCache.delete(e), this._smallArtifactMemoryCacheTotalBytes -= t.sizeBytes, this._smallArtifactMemoryCacheTotalBytes < 0 && (this._smallArtifactMemoryCacheTotalBytes = 0));
        }
        dispose() {
          super.dispose();
          for (const e of this._activeBlobUrls.values()) URL.revokeObjectURL(e.url);
          this._activeBlobUrls.clear(), this._activeBlobUrlTotalBytes = 0;
          for (const e of this._handles.values()) e.dispose();
          this._handles.clear(), this._presignedUrlCache.clear(), this._contentVersions.clear(), this._relistOnNextUse.clear(), this._releaseEpochs.clear(), this._smallArtifactMemoryCache.clear(), this._smallArtifactMemoryCacheTotalBytes = 0, this._dbPromise?.then(e => e.close()).catch(() => {}), this._dbPromise = void 0;
        }
      }, _Qi = re([C(0, ju), C(1, _n), C(2, Yh)], _Qi), Nmh = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".gif": "image/gif",
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
        ".mp4": "video/mp4",
        ".webm": "video/webm",
        ".mov": "video/quicktime",
        ".txt": "text/plain",
        ".log": "text/plain",
        ".md": "text/markdown",
        ".json": "application/json"
      }, un(H0t, _Qi, 1);
    }
  });
function lko(e) {
  return new MBn(e.cause instanceof Error && e.cause.message.length > 0 ? e.cause.message : e.fallbackMessage, {
    filename: e.filename,
    uploadId: e.staged.uploadId,
    ...(e.staged.s3UploadId !== void 0 ? {
      s3UploadId: e.staged.s3UploadId
    } : {}),
    ...(e.cause !== void 0 ? {
      cause: e.cause
    } : {})
  });
}
async function Za_(e, t, n) {
  const i = AbortSignal.timeout(Umh),
    r = await fetch(e, {
      method: "PUT",
      body: t,
      signal: n === void 0 ? i : AbortSignal.any([n, i])
    });
  if (!r.ok) throw new MBn(`Upload PUT failed (${r.status})`);
}
async function Omh(e) {
  const t = e.signal === void 0 ? void 0 : {
      signal: e.signal
    },
    n = await e.transport.presignPromptUpload(new epo({
      filename: e.filename,
      mimeType: e.mimeType || "application/octet-stream",
      contentLengthBytes: BigInt(e.file.size),
      ...(e.teamId !== void 0 ? {
        teamId: e.teamId
      } : {})
    }), t);
  if (n.upload.case !== "multipart") throw new MBn("Prompt upload presign returned no upload instructions.", {
    filename: e.filename,
    uploadId: n.uploadId
  });
  const i = n.upload.value,
    r = {
      uploadId: n.uploadId,
      ...(i.s3UploadId.length > 0 ? {
        s3UploadId: i.s3UploadId
      } : {})
    };
  e.onStaged?.(r);
  const s = e.putPart ?? Za_;
  try {
    await ACt(i.parts, async a => {
      const c = Number(a.offsetBytes),
        l = c + Number(a.sizeBytes);
      await s(a.url, e.file.slice(c, l), e.signal);
    }, {
      max: Bmh
    });
  } catch (a) {
    throw lko({
      staged: r,
      filename: e.filename,
      fallbackMessage: "Prompt upload PUT failed.",
      cause: a
    });
  }
  let o;
  try {
    o = await e.transport.completePromptUpload(new tpo({
      uploadId: n.uploadId,
      s3UploadId: i.s3UploadId
    }), t);
  } catch (a) {
    throw lko({
      staged: r,
      filename: e.filename,
      fallbackMessage: "Prompt upload completion failed.",
      cause: a
    });
  }
  if (o.status !== kdo.COMPLETED) throw lko({
    staged: r,
    filename: e.filename,
    fallbackMessage: `Prompt upload did not complete (${o.status}).`
  });
  return r;
}
async function Qa_(e) {
  try {
    await e.transport.abortPromptUpload(new npo({
      uploadId: e.uploadId,
      ...(e.s3UploadId !== void 0 ? {
        s3UploadId: e.s3UploadId
      } : {})
    }), e.signal === void 0 ? void 0 : {
      signal: e.signal
    });
  } catch {}
}
var Fmh,
  Bmh,
  Umh,
  MBn,
  Ja_ = W({
    "prompt-upload-client.ts"() {
      "use strict";

      I(), Rp(), Il(), Fmh = "cloud_agent_prompt_upload_presign", Bmh = 4, Umh = 12e4, MBn = class extends Error {
        constructor(e, t) {
          super(e, t?.cause === void 0 ? void 0 : {
            cause: t.cause
          }), this.name = "PromptUploadError", this.filename = t?.filename, this.uploadId = t?.uploadId, this.s3UploadId = t?.s3UploadId;
        }
      };
    }
  }),
  $mh = W({
    "index.ts"() {
      I(), Ja_();
    }
  });
function ec_(e) {
  return e instanceof Wo ? e.code === ps.InvalidArgument && e.rawMessage === Hmh || e.code === ps.Unavailable && e.rawMessage === Wmh : !1;
}
var Hmh,
  Wmh,
  tc_ = W({
    "cloudAgentUpdatesStreamDrop.js"() {
      "use strict";

      I(), fm(), Hmh = "protocol error: missing EndStreamResponse", Wmh = "Server is shutting down; please retry";
    }
  });
function Gmh(e) {
  const t = e?.reference;
  return t?.case === "worker" ? t.value : e?.worker;
}
function nc_(e) {
  const t = Gmh(e);
  return t !== void 0 ? t.cursorServer?.available === !0 ? "worker" : "worker-without-cursor-server" : e?.reference?.case === "pod" || e?.pod !== void 0 ? "pod" : "unknown";
}
function ic_(e) {
  const t = Gmh(e)?.workspaceRootPath;
  return t === "" ? void 0 : t;
}
function rc_(e) {
  return e === "worker" || e === "worker-without-cursor-server";
}
function sc_(e) {
  return jmh.has(e);
}
function DBn(e) {
  return LBn.get(e);
}
function uko(e, t) {
  LBn.get(e) !== t && (LBn.set(e, t), dko.fire(e));
}
function PBn(e) {
  return NBn.get(e);
}
function oc_(e, t) {
  t === void 0 || NBn.get(e) === t || (NBn.set(e, t), pko.fire(e));
}
function ac_() {
  LBn.clear(), NBn.clear();
}
var jmh,
  LBn,
  dko,
  hko,
  NBn,
  pko,
  Vmh,
  bQi = W({
    "cloudAgentMachineKind.js"() {
      "use strict";

      I(), Ct(), jmh = new Set(["/workspace", "/agent", "/agent/repos"]), LBn = new Map(), dko = new be(), hko = dko.event, NBn = new Map(), pko = new be(), Vmh = pko.event;
    }
  });
function yqt(e) {
  return e instanceof Wo && e.code === ps.ResourceExhausted;
}
function yQi(e) {
  return e instanceof Wo && e.code === ps.NotFound;
}
function $2(e) {
  return e instanceof Wo && e.code === ps.Canceled ? !0 : e instanceof Error && e.name === "AbortError";
}
function SQi(e, t, n = new Set()) {
  if (typeof e == "string") return t(e);
  if (e == null || typeof e != "object" || n.has(e)) return !1;
  if (n.add(e), e instanceof Wo) return t(e.message) || t(e.rawMessage) || SQi(e.cause, t, n);
  if (e instanceof Error) return t(e.message) || SQi(e.cause, t, n);
  const i = e;
  return typeof i.message == "string" && t(i.message) || typeof i.rawMessage == "string" && t(i.rawMessage) || SQi(i.cause, t, n);
}
function cc_(e) {
  return SQi(e, t => {
    const n = t.toLowerCase();
    return zmh.some(i => n.includes(i));
  });
}
function mko(e) {
  return $2(e) || yQi(e) ? "debug" : cc_(e) ? "warn" : "error";
}
function kQi(e) {
  return mko(e) !== "error";
}
function qmh(e, t = Date.now()) {
  if (e == null || e.trim() === "") return;
  const n = Number(e);
  if (Number.isFinite(n)) return Math.max(0, n * 1e3);
  const i = Date.parse(e);
  if (!Number.isNaN(i)) return Math.max(0, i - t);
}
function M7e(e, t = Date.now()) {
  if (!(e instanceof Wo)) return;
  const n = vko.get(e);
  if (n !== void 0) return Math.max(0, n - t);
  const i = qmh(e.metadata.get("retry-after"), t);
  if (i !== void 0) return vko.set(e, t + i), i;
}
function gko(e) {
  if (!(e instanceof Wo)) return !1;
  switch (e.code) {
    case ps.Unavailable:
    case ps.DeadlineExceeded:
    case ps.ResourceExhausted:
      return !0;
    default:
      return !1;
  }
}
function XE(e, t) {
  return (n, i) => n < e && !W0t(i) && !Mfo(i) && !(t?.(i) ?? !1);
}
function W0t(e) {
  if (!(e instanceof Wo)) return !1;
  switch (e.code) {
    case ps.Canceled:
    case ps.InvalidArgument:
    case ps.NotFound:
    case ps.AlreadyExists:
    case ps.PermissionDenied:
    case ps.FailedPrecondition:
    case ps.OutOfRange:
    case ps.Unimplemented:
    case ps.Unauthenticated:
      return !0;
    default:
      return !1;
  }
}
function lc_(e) {
  return e instanceof Wo && e.code === ps.InvalidArgument && e.rawMessage.startsWith("protocol error:");
}
function uc_(e) {
  return e instanceof Wo && Kmh.test(e.rawMessage);
}
function dc_(e) {
  return W0t(e) && !$2(e) && !lc_(e) && !uc_(e);
}
function fko(e, t) {
  return t(e.rawMessage) ? !0 : e.findDetails(Mb).some(n => t(n.details?.detail ?? ""));
}
function hc_(e) {
  return !(e instanceof Wo) || e.code !== ps.NotFound ? !1 : fko(e, t => t === _ko);
}
function wQi(e) {
  return !(e instanceof Wo) || e.code === ps.Canceled ? "retryable" : e.code !== ps.NotFound ? W0t(e) ? "terminal" : "retryable" : fko(e, t => Ymh.has(t)) ? "expected-transient-not-found" : fko(e, t => t === _ko) ? "terminal" : "retryable";
}
var zmh,
  vko,
  Kmh,
  Ymh,
  _ko,
  Bv = W({
    "connectErrors.js"() {
      "use strict";

      I(), Ov(), fm(), Su(), zmh = ["nghttp2_internal_error", "stream-closed-after-headers", "stream closed after headers"], vko = new WeakMap(), Kmh = /^HTTP \d{3}$/, Ymh = new Set(["Changes hash not available in cache.", "Diff not available in cache.", "pod not found in backgroundComposerPod kv"]), _ko = "Background composer not found.";
    }
  });
function jnt(e) {
  return yqt(e);
}
function bko(e) {
  return M7e(e);
}
function yko(e) {
  const {
    error: t,
    normalIntervalMs: n
  } = e;
  if (!jnt(t)) return n;
  const i = bko(t) ?? OBn,
    r = Math.max(n, i),
    s = e.randomFn ?? Math.random,
    o = r * .25 * (s() * 2 - 1);
  return Math.max(n, Math.round(r + o));
}
var OBn,
  CQi = W({
    "cloudAgentRateLimitBackoff.js"() {
      "use strict";

      I(), Bv(), OBn = 6e4;
    }
  });
function Sko(e) {
  if (e.type !== kr.HUMAN || e.isOptimistic === !0 || e.isSimulatedMsg === !0 || e.isPlanExecution === !0 || (e.context?.selectedVideos?.length ?? 0) > 0) return;
  const t = e.serverBubbleId?.trim() || e.bubbleId.trim();
  return t.length > 0 ? t : void 0;
}
var kko,
  Xmh,
  FBn = W({
    "cloudAgentResubmit.js"() {
      "use strict";

      I(), Nu(), kko = "cloud_agent_resubmit_from_message", Xmh = 9e4;
    }
  }),
  Zmh = {};
rc(Zmh, {
  TOOL_CALL_ID_HINTS_PER_CHAT: () => Pko,
  TURN_KEY_OWNERS_PER_CHAT: () => Dko,
  ToolCallIdHints: () => Lko,
  TurnKeyRegistry: () => EQi,
  TurnStepEntryIds: () => Mko,
  USER_MESSAGE_SLOT: () => xko,
  assignTurnKeys: () => Iko,
  entryId: () => BBn,
  keyHydratedTurn: () => Jmh,
  messageTurnKey: () => TQi,
  nextLiveStepIndex: () => egh,
  positionTurnKey: () => Tko,
  stepIndexOfEntryId: () => Qmh,
  stepSlot: () => wko,
  toolCallSlot: () => Cko,
  toolSlotOfEntryId: () => Eko,
  turnKeyOfEntryId: () => Woe
});
function BBn({
  turnKey: e,
  slot: t
}) {
  return `${e}/${t}`;
}
function wko(e) {
  return `s:${e}`;
}
function Cko(e, t) {
  return t === 0 ? `t:${e}` : `t${t}:${e}`;
}
function TQi(e) {
  const t = e?.trim() ?? "";
  return t.length > 0 && !t.includes("/") ? t : void 0;
}
function Tko(e) {
  return `p${e}`;
}
function pc_(e) {
  if (e === xko) return !0;
  const t = e.indexOf(":");
  if (t <= 0) return !1;
  const n = e.slice(0, t),
    i = e.slice(t + 1);
  return n === "s" ? Rko.test(i) : i.length > 0 && Ako.test(n);
}
function Qmh(e) {
  const t = e.indexOf("/");
  if (t <= 0 || !e.startsWith("s:", t + 1)) return;
  const n = e.slice(t + 3);
  return Rko.test(n) ? Number(n) : void 0;
}
function Eko(e) {
  const t = e.indexOf("/");
  if (t <= 0) return;
  const n = e.slice(t + 1),
    i = n.indexOf(":"),
    r = i <= 0 ? void 0 : Ako.exec(n.slice(0, i));
  if (!(r == null || i === n.length - 1)) return {
    toolCallId: n.slice(i + 1),
    occurrence: r[1] === void 0 ? 0 : Number(r[1])
  };
}
function Woe(e) {
  const t = e.indexOf("/");
  if (!(t <= 0 || t === e.length - 1)) return pc_(e.slice(t + 1)) ? e.slice(0, t) : void 0;
}
function Iko(e, t = new EQi()) {
  const n = new Map();
  for (const i of [...e].sort((r, s) => s.turnIndex - r.turnIndex)) n.set(i.turnIndex, t.keyFor(i.turnIndex, i.userMessageId));
  return n;
}
function mc_(e, t) {
  return e !== void 0 && e.isPlaceholder !== !0 ? e.toolFormerData?.toolCallId ?? "" : t.grouping?.toolCallId;
}