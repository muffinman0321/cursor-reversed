var waf,
  Caf,
  mVt,
  erl,
  Ess,
  Taf,
  Eaf,
  Iaf,
  trl,
  nrl,
  Iss,
  xaf,
  Aaf,
  Raf,
  Zqe,
  Paf,
  xss,
  Maf,
  wat = L({
    "artifactCacheService.js"() {
      "use strict";

      E(), qt(), Xn(), Kg(), Ve(), mp(), kt(), Un(), er(), jm(), jc(), cG(), waf = "backgroundComposerArtifactCache", Caf = 1, mVt = "artifacts", erl = 7200 * 60 * 1e3, Ess = 32 * 1024 * 1024, Taf = 128 * 1024 * 1024, Eaf = 512 * 1024, Iaf = 3e4, trl = 4 * 1024 * 1024, nrl = 100 * 1024, Iss = 6e4, xaf = 3e4, Aaf = 300 * 1e3, Raf = 8, Zqe = Qn("artifactCacheService"), Paf = class {
        constructor(t, e) {
          this._url = t, this._onDidChange = new Ze({
            onDidRemoveLastListener: e
          }), this.onDidChange = this._onDidChange.event;
        }
        get url() {
          return this._url;
        }
        get isObserved() {
          return this._onDidChange.hasListeners();
        }
        update(t) {
          t !== this._url && (this._url = t, this._onDidChange.fire(t));
        }
        dispose() {
          this._onDidChange.dispose();
        }
      }, xss = class extends at {
        constructor(t, e, n) {
          super(), this._aiService = t, this._storageService = e, this._structuredLogService = n, this._activeBlobUrls = new Map(), this._activeBlobUrlTotalBytes = 0, this._activeBlobUrlMaxTotalBytes = Taf, this._inflightFetches = new Map(), this._inflightRevalidations = new Set(), this._presignedUrlCache = new Map(), this._presignedUrlRefreshTimers = this._register(new ua()), this._lastFetchedAt = new Map(), this._contentVersions = new Map(), this._artifactListGenerations = new fPe(), this._relistOnNextUse = new Set(), this._handles = new Map(), this._artifactListCache = new Map(), this._artifactListInflight = new Map(), this._smallArtifactMemoryCache = new Map(), this._smallArtifactMemoryCacheTotalBytes = 0, this._releaseEpochs = new Map();
        }
        async resolveArtifactUrl(t, e, n) {
          const i = qTt(t, e),
            r = this._activeBlobUrls.get(i);
          if (r) return this._activeBlobUrls.delete(i), this._activeBlobUrls.set(i, r), this._maybeRevalidateInBackground(t, e, i), this._checkFreshnessInBackground(t), this._getOrCreateHandle(i, r.url);
          if (!Zil(e)) {
            if (!wc(t)) {
              const a = await this._resolveFromLocalStore(t, e);
              if (a) return this._setActiveBlobUrl(i, a.blobUrl, a.sizeBytes), this._lastFetchedAt.set(i, Date.now()), this._getOrCreateHandle(i, a.blobUrl);
            }
            return this._resolvePresignedUrlWithCache(t, e, i, n);
          }
          const s = this._inflightFetches.get(i);
          if (s) return s;
          const o = this._resolveWithDiskCache(t, e, i, n);
          return this._inflightFetches.set(i, o), o.finally(() => {
            this._inflightFetches.delete(i);
          }), o;
        }
        getArtifactBytes(t, e) {
          const n = qTt(t, e),
            i = this._getSmallArtifactMemoryCache(n);
          if (i) return {
            content: i.content,
            contentType: i.contentType
          };
        }
        async fetchArtifactBytes(t, e, n) {
          const i = Date.now(),
            r = qTt(t, e),
            s = Zil(e),
            o = !0,
            a = this._releaseFence(t),
            l = (d, h) => {
              this._structuredLogService.info("background_composer", "ArtifactCacheService.fetchArtifactBytes completed", {
                agentId: t,
                absolutePath: e,
                cacheKey: r,
                cacheSource: d,
                cacheHit: d !== "network" && d !== "network_error",
                diskCachingEligible: s,
                memoryCachingEligible: o,
                memoryCacheBudgetBytes: trl,
                memoryCacheMaxItemBytes: nrl,
                memoryCacheTotalBytes: this._smallArtifactMemoryCacheTotalBytes,
                durationMs: Date.now() - i,
                ...h
              });
            },
            c = this._getSmallArtifactMemoryCache(r);
          if (c) return l("memory_lru", {
            contentType: c.contentType,
            contentSizeBytes: c.sizeBytes
          }), {
            content: c.content,
            contentType: c.contentType
          };
          const u = await this._getLocalStoreBytes(t, e);
          if (u) {
            const d = kaf(e);
            return a() || this._setSmallArtifactMemoryCache(r, u, d), l("local_store", {
              contentType: d,
              contentSizeBytes: u.byteLength
            }), {
              content: u,
              contentType: d
            };
          }
          if (s) {
            const d = await this._idbGet(r);
            if (d) {
              const h = new Uint8Array(d.content),
                p = d.contentType || "application/octet-stream";
              return a() || this._setSmallArtifactMemoryCache(r, h, p), l("idb", {
                contentType: p,
                contentSizeBytes: d.content.byteLength
              }), {
                content: h,
                contentType: p
              };
            }
          }
          try {
            const {
                arrayBuffer: d,
                contentType: h,
                totalSize: p
              } = await this._streamArtifact(t, e, n),
              f = s && p <= Ess;
            return f && this._idbPut(r, {
              content: d,
              contentType: h,
              savedAt: Date.now()
            }).catch(() => {}), a() || (this._setSmallArtifactMemoryCache(r, new Uint8Array(d), h), this._lastFetchedAt.set(r, Date.now())), l("network", {
              cachedInIdb: f,
              contentType: h,
              contentSizeBytes: d.byteLength,
              totalSize: p
            }), {
              content: new Uint8Array(d),
              contentType: h
            };
          } catch (d) {
            l("network_error", {
              errorMessage: d instanceof Error ? d.message : String(d)
            });
            return;
          }
        }
        async listArtifactsCached(t, e) {
          const n = Date.now(),
            i = this._artifactListCache.get(t);
          if (i && n - i.fetchedAt <= Iaf) return i.artifacts;
          const r = this._artifactListInflight.get(t);
          if (r) return r;
          const s = this._fetchArtifactList(t, e).finally(() => {
            this._artifactListInflight.get(t) === s && this._artifactListInflight.delete(t);
          });
          this._artifactListInflight.set(t, s);
          try {
            return await s;
          } catch (o) {
            if (i) return i.artifacts;
            throw o;
          }
        }
        async warmArtifactList(t, e) {
          try {
            const n = await this._fetchArtifactList(t, e);
            await this._warmVideoArtifactUrls(t, n, e);
          } catch {}
        }
        invalidateArtifactListing(t) {
          this._holdsArtifactState(t) && (this._dropArtifactListing(t), this._relistOnNextUse.add(t), this._hasObservedArtifact(t) && this.listArtifactsCached(t).catch(() => {}));
        }
        _dropArtifactListing(t) {
          this._artifactListGenerations.bump(t), this._artifactListCache.delete(t), this._artifactListInflight.delete(t);
        }
        _holdsArtifactState(t) {
          if (this._artifactListCache.has(t) || this._artifactListInflight.has(t)) return !0;
          const e = qTt(t, "");
          for (const n of this._handles.keys()) if (n.startsWith(e)) return !0;
          for (const n of this._contentVersions.keys()) if (n.startsWith(e)) return !0;
          return !1;
        }
        _hasObservedArtifact(t) {
          const e = qTt(t, "");
          for (const [n, i] of this._handles) if (i.isObserved && n.startsWith(e)) return !0;
          return !1;
        }
        releaseAgent(t) {
          this._releaseEpochs.set(t, (this._releaseEpochs.get(t) ?? 0) + 1), this._artifactListGenerations.delete(t), this._relistOnNextUse.delete(t);
          const e = qTt(t, "");
          for (const n of [...this._presignedUrlRefreshTimers.keys()]) n.startsWith(e) && this._presignedUrlRefreshTimers.deleteAndDispose(n);
          for (const n of this._presignedUrlCache.keys()) n.startsWith(e) && this._presignedUrlCache.delete(n);
          for (const n of this._lastFetchedAt.keys()) n.startsWith(e) && this._lastFetchedAt.delete(n);
          for (const n of this._contentVersions.keys()) n.startsWith(e) && this._contentVersions.delete(n);
          for (const n of this._smallArtifactMemoryCache.keys()) n.startsWith(e) && this._deleteSmallArtifactMemoryCache(n);
          for (const [n, i] of this._activeBlobUrls) !n.startsWith(e) || this._handles.get(n)?.isObserved || (this._activeBlobUrls.delete(n), this._activeBlobUrlTotalBytes -= i.sizeBytes, URL.revokeObjectURL(i.url));
          for (const [n, i] of this._handles) !n.startsWith(e) || this._activeBlobUrls.has(n) || (i.dispose(), this._handles.delete(n));
          this._artifactListCache.delete(t), this._artifactListInflight.delete(t);
        }
        _getOrCreateHandle(t, e) {
          let n = this._handles.get(t);
          return n ? (n.update(e), n) : (n = new Paf(e, () => {
            queueMicrotask(() => this._trimActiveBlobUrls());
          }), this._handles.set(t, n), n);
        }
        async _fetchArtifactList(t, e) {
          const n = this._artifactListGenerations.capture(t),
            s = (await (await this._aiService.backgroundComposerClient()).listBackgroundComposerArtifacts({
              bcId: t
            }, e ? {
              signal: e
            } : void 0)).artifacts.map(o => ({
              absolutePath: o.absolutePath,
              sizeBytes: Number(o.sizeBytes),
              updatedAtUnixMs: Number(o.updatedAtUnixMs)
            }));
          return n.isCurrent() && !this._store.isDisposed && (this._artifactListCache.set(t, {
            artifacts: s,
            fetchedAt: Date.now()
          }), this._refreshChangedArtifacts(t, s)), s;
        }
        _checkFreshnessInBackground(t) {
          if (!wc(t)) return;
          this._relistOnNextUse.delete(t) && this._dropArtifactListing(t);
          const e = this._artifactListCache.get(t);
          if (e) {
            this._refreshChangedArtifacts(t, e.artifacts);
            return;
          }
          this.listArtifactsCached(t).catch(() => {});
        }
        _markContentFetched(t, e, n, i) {
          const r = this._artifactListCache.get(t),
            s = r && r.fetchedAt <= i ? r.artifacts.find(o => o.absolutePath === e) : void 0;
          this._contentVersions.set(n, {
            fetchedAtMs: i,
            fingerprint: s ? baf(s) : void 0
          });
        }
        _refreshChangedArtifacts(t, e) {
          for (const n of e) {
            const i = qTt(t, n.absolutePath),
              r = this._contentVersions.get(i);
            if (!r) continue;
            const s = baf(n);
            (r.fingerprint === void 0 ? n.updatedAtUnixMs >= Math.floor(r.fetchedAtMs / 1e3) * 1e3 : r.fingerprint !== s) ? this._refreshChangedArtifact(t, n.absolutePath, i) : r.fingerprint = s;
          }
        }
        _refreshChangedArtifact(t, e, n) {
          if (this._deleteSmallArtifactMemoryCache(n), Zil(e)) {
            this._revalidate(t, e, n, this._releaseFence(t));
            return;
          }
          this._presignedUrlCache.delete(n), this._presignedUrlRefreshTimers.deleteAndDispose(n), this._handles.has(n) && this._refreshPresignedUrlInBackground(t, e, n);
        }
        async _warmVideoArtifactUrls(t, e, n) {
          if (n?.aborted) return;
          const i = e.filter(r => yaf(r.absolutePath)).slice(0, Raf);
          await Promise.allSettled(i.map(r => this._resolvePresignedUrlWithCache(t, r.absolutePath, qTt(t, r.absolutePath), n)));
        }
        async _resolveFromLocalStore(t, e) {
          const n = await this._getLocalStoreBytes(t, e);
          if (!n) return;
          const i = new Uint8Array(n.byteLength);
          return i.set(n), {
            blobUrl: URL.createObjectURL(new Blob([i], {
              type: kaf(e)
            })),
            sizeBytes: n.byteLength
          };
        }
        async _getLocalStoreBytes(t, e) {
          try {
            const n = `${hTt}${t}:${e}`,
              i = await this._storageService.cursorDiskKVGetBinary(n);
            return i || void 0;
          } catch {
            return;
          }
        }
        async _resolveWithDiskCache(t, e, n, i) {
          const r = this._releaseFence(t),
            s = await this._idbGet(n);
          if (s) {
            const c = Jil(s.content, s.contentType);
            return r() ? {
              url: c,
              onDidChange: sn.None
            } : (this._setActiveBlobUrl(n, c, s.content.byteLength), this._contentVersions.has(n) || this._contentVersions.set(n, {
              fetchedAtMs: s.savedAt
            }), Saf(s) ? this._revalidate(t, e, n, r) : this._checkFreshnessInBackground(t), this._getOrCreateHandle(n, c));
          }
          const o = await this._resolveFromLocalStore(t, e);
          if (o) return r() ? {
            url: o.blobUrl,
            onDidChange: sn.None
          } : (this._setActiveBlobUrl(n, o.blobUrl, o.sizeBytes), this._lastFetchedAt.set(n, Date.now()), this._getOrCreateHandle(n, o.blobUrl));
          const a = await this._fetchAndCache(t, e, n, r, i),
            l = this._handles.get(n);
          return l || {
            url: Jil(a.arrayBuffer, a.contentType),
            onDidChange: sn.None
          };
        }
        async _fetchAndCache(t, e, n, i, r) {
          const s = Date.now(),
            {
              arrayBuffer: o,
              contentType: a,
              totalSize: l
            } = await this._streamArtifact(t, e, r);
          if (this._activeBlobUrls.get(n)?.url) {
            const d = await this._idbGet(n);
            if (d && TLk(d.content, o)) return l <= Ess && this._idbPut(n, {
              content: d.content,
              contentType: a,
              savedAt: Date.now()
            }).catch(() => {}), i() || (this._lastFetchedAt.set(n, Date.now()), this._markContentFetched(t, e, n, s)), {
              arrayBuffer: o,
              contentType: a
            };
          }
          if (l <= Ess && this._idbPut(n, {
            content: o,
            contentType: a,
            savedAt: Date.now()
          }).catch(() => {}), i()) return {
            arrayBuffer: o,
            contentType: a
          };
          const u = Jil(o, a);
          return this._setActiveBlobUrl(n, u, o.byteLength), this._lastFetchedAt.set(n, Date.now()), this._markContentFetched(t, e, n, s), this._getOrCreateHandle(n, u), {
            arrayBuffer: o,
            contentType: a
          };
        }
        _setActiveBlobUrl(t, e, n) {
          const i = this._activeBlobUrls.get(t);
          i && (this._activeBlobUrls.delete(t), this._activeBlobUrlTotalBytes -= i.sizeBytes, URL.revokeObjectURL(i.url)), this._activeBlobUrls.set(t, {
            url: e,
            sizeBytes: n
          }), this._activeBlobUrlTotalBytes += n, this._trimActiveBlobUrls(t);
        }
        _trimActiveBlobUrls(t) {
          for (const [e, n] of this._activeBlobUrls) {
            if (this._activeBlobUrlTotalBytes <= this._activeBlobUrlMaxTotalBytes) break;
            e === t || this._handles.get(e)?.isObserved || (this._activeBlobUrls.delete(e), this._activeBlobUrlTotalBytes -= n.sizeBytes, URL.revokeObjectURL(n.url));
          }
        }
        async _streamArtifact(t, e, n) {
          const i = await this._aiService.backgroundComposerClient();
          try {
            const r = i.streamBackgroundComposerArtifact({
              bcId: t,
              absolutePath: e
            }, n ? {
              signal: n
            } : void 0);
            let s = "application/octet-stream",
              o = 0;
            const a = [];
            for await (const c of r) c.contentType && (s = c.contentType), c.totalSize && (o = Number(c.totalSize)), c.contentChunk.length > 0 && a.push(c.contentChunk);
            const l = ELk(a, o);
            return o === 0 && (o = l.byteLength), {
              arrayBuffer: l,
              contentType: s,
              totalSize: o
            };
          } catch {
            try {
              const r = await i.getBackgroundComposerArtifactBytes({
                  bcId: t,
                  absolutePath: e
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
        _maybeRevalidateInBackground(t, e, n) {
          if (this._inflightRevalidations.has(n)) return;
          const i = this._releaseFence(t);
          this._idbGet(n).then(r => {
            if (i()) return;
            if (r) {
              Saf(r) && this._revalidate(t, e, n, i);
              return;
            }
            const s = this._lastFetchedAt.get(n);
            (!s || Date.now() - s > erl) && this._revalidate(t, e, n, i);
          }).catch(() => {});
        }
        _revalidate(t, e, n, i) {
          this._inflightRevalidations.has(n) || (this._inflightRevalidations.add(n), this._fetchAndCache(t, e, n, i, void 0).catch(() => {}).finally(() => {
            this._inflightRevalidations.delete(n);
          }));
        }
        _releaseFence(t) {
          const e = this._releaseEpochs.get(t) ?? 0;
          return () => (this._releaseEpochs.get(t) ?? 0) !== e;
        }
        async _resolveViaPresignedUrl(t, e, n) {
          const r = await (await this._aiService.backgroundComposerClient()).getBackgroundComposerArtifact({
            bcId: t,
            absolutePath: e
          }, n ? {
            signal: n
          } : void 0);
          return {
            url: r.url,
            expiresAtMs: kLk(r.expiresAt)
          };
        }
        async _resolvePresignedUrlWithCache(t, e, n, i) {
          const r = this._presignedUrlCache.get(n);
          if (r && !CLk(r)) {
            const a = this._getOrCreateHandle(n, r.url);
            return wLk(r) ? this._refreshPresignedUrlInBackground(t, e, n) : this._checkFreshnessInBackground(t), a;
          }
          const s = this._inflightFetches.get(n);
          if (s) return s;
          const o = this._fetchAndCachePresignedUrl(t, e, n, i);
          return this._inflightFetches.set(n, o), o.finally(() => {
            this._inflightFetches.delete(n);
          }), o;
        }
        async _fetchAndCachePresignedUrl(t, e, n, i) {
          const r = this._releaseEpochs.get(t) ?? 0,
            s = Date.now(),
            o = await this._resolveViaPresignedUrl(t, e, i);
          return (this._releaseEpochs.get(t) ?? 0) !== r ? {
            url: o.url,
            onDidChange: sn.None
          } : (this._presignedUrlCache.set(n, o), this._markContentFetched(t, e, n, s), this._schedulePresignedUrlRefresh(t, e, n, o), this._getOrCreateHandle(n, o.url));
        }
        _schedulePresignedUrlRefresh(t, e, n, i) {
          this._presignedUrlRefreshTimers.deleteAndDispose(n);
          const r = Math.max(0, i.expiresAtMs - Date.now() - Iss);
          this._presignedUrlRefreshTimers.set(n, $l(() => {
            this._presignedUrlRefreshTimers.deleteAndDispose(n), this._refreshPresignedUrlInBackground(t, e, n);
          }, r));
        }
        _refreshPresignedUrlInBackground(t, e, n) {
          if (this._inflightFetches.has(n)) return;
          const i = this._fetchAndCachePresignedUrl(t, e, n, void 0);
          this._inflightFetches.set(n, i), i.catch(() => {
            const r = this._presignedUrlCache.get(n);
            r && this._schedulePresignedUrlRefresh(t, e, n, {
              ...r,
              expiresAtMs: Date.now() + Iss + xaf
            });
          }).finally(() => {
            this._inflightFetches.delete(n);
          });
        }
        _getDb() {
          if (!this._dbPromise) {
            const t = new Promise((e, n) => {
              const i = indexedDB.open(waf, Caf);
              i.onupgradeneeded = () => {
                const r = i.result;
                r.objectStoreNames.contains(mVt) || r.createObjectStore(mVt);
              }, i.onsuccess = () => e(i.result), i.onerror = () => n(i.error);
            }).then(e => {
              const n = () => {
                this._dbPromise === t && (this._dbPromise = void 0);
              };
              return e.addEventListener("close", n), e.addEventListener("versionchange", () => {
                n(), e.close();
              }), e;
            });
            t.catch(() => {
              this._dbPromise === t && (this._dbPromise = void 0);
            }), this._dbPromise = t;
          }
          return this._dbPromise;
        }
        async _idbGet(t) {
          const e = await this._getDb();
          return new Promise((n, i) => {
            const o = e.transaction(mVt, "readonly").objectStore(mVt).get(t);
            o.onsuccess = () => n(o.result), o.onerror = () => i(o.error);
          });
        }
        async _idbPut(t, e) {
          const n = await this._getDb();
          return new Promise((i, r) => {
            const a = n.transaction(mVt, "readwrite").objectStore(mVt).put(e, t);
            a.onsuccess = () => i(), a.onerror = () => r(a.error);
          });
        }
        _getSmallArtifactMemoryCache(t) {
          const e = this._smallArtifactMemoryCache.get(t);
          if (e) return this._smallArtifactMemoryCache.delete(t), this._smallArtifactMemoryCache.set(t, e), e;
        }
        _setSmallArtifactMemoryCache(t, e, n) {
          const i = e.byteLength;
          if (i >= nrl) {
            this._deleteSmallArtifactMemoryCache(t);
            return;
          }
          this._deleteSmallArtifactMemoryCache(t);
          const r = new Uint8Array(i);
          for (r.set(e), this._smallArtifactMemoryCache.set(t, {
            content: r,
            contentType: n,
            sizeBytes: i
          }), this._smallArtifactMemoryCacheTotalBytes += i; this._smallArtifactMemoryCacheTotalBytes > trl;) {
            const s = this._smallArtifactMemoryCache.keys().next().value;
            if (s === void 0) break;
            this._deleteSmallArtifactMemoryCache(s);
          }
        }
        _deleteSmallArtifactMemoryCache(t) {
          const e = this._smallArtifactMemoryCache.get(t);
          e && (this._smallArtifactMemoryCache.delete(t), this._smallArtifactMemoryCacheTotalBytes -= e.sizeBytes, this._smallArtifactMemoryCacheTotalBytes < 0 && (this._smallArtifactMemoryCacheTotalBytes = 0));
        }
        dispose() {
          super.dispose();
          for (const t of this._activeBlobUrls.values()) URL.revokeObjectURL(t.url);
          this._activeBlobUrls.clear(), this._activeBlobUrlTotalBytes = 0;
          for (const t of this._handles.values()) t.dispose();
          this._handles.clear(), this._presignedUrlCache.clear(), this._contentVersions.clear(), this._relistOnNextUse.clear(), this._releaseEpochs.clear(), this._smallArtifactMemoryCache.clear(), this._smallArtifactMemoryCacheTotalBytes = 0, this._dbPromise?.then(t => t.close()).catch(() => {}), this._dbPromise = void 0;
        }
      }, xss = Ae([F(0, Ql), F(1, yi), F(2, qh)], xss), Maf = {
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
      }, Cn(Zqe, xss, 1);
    }
  });
function irl(t) {
  return new eIi(t.cause instanceof Error && t.cause.message.length > 0 ? t.cause.message : t.fallbackMessage, {
    filename: t.filename,
    uploadId: t.staged.uploadId,
    ...(t.staged.s3UploadId !== void 0 ? {
      s3UploadId: t.staged.s3UploadId
    } : {}),
    ...(t.cause !== void 0 ? {
      cause: t.cause
    } : {})
  });
}
async function ILk(t, e, n) {
  const i = AbortSignal.timeout(Oaf),
    r = await fetch(t, {
      method: "PUT",
      body: e,
      signal: n === void 0 ? i : AbortSignal.any([n, i])
    });
  if (!r.ok) throw new eIi(`Upload PUT failed (${r.status})`);
}
async function Daf(t) {
  const e = t.signal === void 0 ? void 0 : {
      signal: t.signal
    },
    n = await t.transport.presignPromptUpload(new CYa({
      filename: t.filename,
      mimeType: t.mimeType || "application/octet-stream",
      contentLengthBytes: BigInt(t.file.size),
      ...(t.teamId !== void 0 ? {
        teamId: t.teamId
      } : {})
    }), e);
  if (n.upload.case !== "multipart") throw new eIi("Prompt upload presign returned no upload instructions.", {
    filename: t.filename,
    uploadId: n.uploadId
  });
  const i = n.upload.value,
    r = {
      uploadId: n.uploadId,
      ...(i.s3UploadId.length > 0 ? {
        s3UploadId: i.s3UploadId
      } : {})
    };
  t.onStaged?.(r);
  const s = t.putPart ?? ILk;
  try {
    await Xot(i.parts, async a => {
      const l = Number(a.offsetBytes),
        c = l + Number(a.sizeBytes);
      await s(a.url, t.file.slice(l, c), t.signal);
    }, {
      max: Laf
    });
  } catch (a) {
    throw irl({
      staged: r,
      filename: t.filename,
      fallbackMessage: "Prompt upload PUT failed.",
      cause: a
    });
  }
  let o;
  try {
    o = await t.transport.completePromptUpload(new TYa({
      uploadId: n.uploadId,
      s3UploadId: i.s3UploadId
    }), e);
  } catch (a) {
    throw irl({
      staged: r,
      filename: t.filename,
      fallbackMessage: "Prompt upload completion failed.",
      cause: a
    });
  }
  if (o.status !== CVa.COMPLETED) throw irl({
    staged: r,
    filename: t.filename,
    fallbackMessage: `Prompt upload did not complete (${o.status}).`
  });
  return r;
}
async function xLk(t) {
  try {
    await t.transport.abortPromptUpload(new EYa({
      uploadId: t.uploadId,
      ...(t.s3UploadId !== void 0 ? {
        s3UploadId: t.s3UploadId
      } : {})
    }), t.signal === void 0 ? void 0 : {
      signal: t.signal
    });
  } catch {}
}
var Naf,
  Laf,
  Oaf,
  eIi,
  ALk = L({
    "prompt-upload-client.ts"() {
      "use strict";

      E(), Hu(), zo(), Naf = "cloud_agent_prompt_upload_presign", Laf = 4, Oaf = 12e4, eIi = class extends Error {
        constructor(t, e) {
          super(t, e?.cause === void 0 ? void 0 : {
            cause: e.cause
          }), this.name = "PromptUploadError", this.filename = e?.filename, this.uploadId = e?.uploadId, this.s3UploadId = e?.s3UploadId;
        }
      };
    }
  }),
  Faf = L({
    "index.ts"() {
      E(), ALk();
    }
  });
function RLk(t) {
  return t instanceof Ts ? t.code === tr.InvalidArgument && t.rawMessage === Baf || t.code === tr.Unavailable && t.rawMessage === Uaf : !1;
}
var Baf,
  Uaf,
  PLk = L({
    "cloudAgentUpdatesStreamDrop.js"() {
      "use strict";

      E(), Gd(), Baf = "protocol error: missing EndStreamResponse", Uaf = "Server is shutting down; please retry";
    }
  });
function jaf(t) {
  const e = t?.reference;
  return e?.case === "worker" ? e.value : t?.worker;
}
function $af(t) {
  const e = jaf(t);
  return e !== void 0 ? e.cursorServer?.available === !0 ? "worker" : "worker-without-cursor-server" : t?.reference?.case === "pod" || t?.pod !== void 0 ? "pod" : "unknown";
}
function Haf(t) {
  const e = jaf(t)?.workspaceRootPath;
  return e === "" ? void 0 : e;
}
function rrl(t) {
  return t === "worker" || t === "worker-without-cursor-server";
}
function MLk(t) {
  return Gaf.has(t);
}
function cAn(t) {
  return nIi.get(t);
}
function Ass(t, e) {
  nIi.get(t) !== e && (nIi.set(t, e), srl.fire(t));
}
function tIi(t) {
  return iIi.get(t);
}
function Waf(t, e) {
  e === void 0 || iIi.get(t) === e || (iIi.set(t, e), orl.fire(t));
}
function DLk() {
  nIi.clear(), iIi.clear();
}
var Gaf,
  nIi,
  srl,
  Rss,
  iIi,
  orl,
  qaf,
  fVt = L({
    "cloudAgentMachineKind.js"() {
      "use strict";

      E(), qt(), Gaf = new Set(["/workspace", "/agent", "/agent/repos"]), nIi = new Map(), srl = new Ze(), Rss = srl.event, iIi = new Map(), orl = new Ze(), qaf = orl.event;
    }
  });
function Cat(t) {
  return t instanceof Ts && t.code === tr.ResourceExhausted;
}
function gVt(t) {
  return t instanceof Ts && t.code === tr.NotFound;
}
function xP(t) {
  return t instanceof Ts && t.code === tr.Canceled ? !0 : t instanceof Error && t.name === "AbortError";
}
function Pss(t, e, n = new Set()) {
  if (typeof t == "string") return e(t);
  if (t == null || typeof t != "object" || n.has(t)) return !1;
  if (n.add(t), t instanceof Ts) return e(t.message) || e(t.rawMessage) || Pss(t.cause, e, n);
  if (t instanceof Error) return e(t.message) || Pss(t.cause, e, n);
  const i = t;
  return typeof i.message == "string" && e(i.message) || typeof i.rawMessage == "string" && e(i.rawMessage) || Pss(i.cause, e, n);
}
function NLk(t) {
  return Pss(t, e => {
    const n = e.toLowerCase();
    return Yaf.some(i => n.includes(i));
  });
}
function arl(t) {
  return xP(t) || gVt(t) ? "debug" : NLk(t) ? "warn" : "error";
}
function Mss(t) {
  return arl(t) !== "error";
}
function zaf(t, e = Date.now()) {
  if (t == null || t.trim() === "") return;
  const n = Number(t);
  if (Number.isFinite(n)) return Math.max(0, n * 1e3);
  const i = Date.parse(t);
  if (!Number.isNaN(i)) return Math.max(0, i - e);
}
function Jqe(t, e = Date.now()) {
  if (!(t instanceof Ts)) return;
  const n = url.get(t);
  if (n !== void 0) return Math.max(0, n - e);
  const i = zaf(t.metadata.get("retry-after"), e);
  if (i !== void 0) return url.set(t, e + i), i;
}
function lrl(t) {
  if (!(t instanceof Ts)) return !1;
  switch (t.code) {
    case tr.Unavailable:
    case tr.DeadlineExceeded:
    case tr.ResourceExhausted:
      return !0;
    default:
      return !1;
  }
}
function rS(t, e) {
  return (n, i) => n < t && !Tat(i) && !DJa(i) && !(e?.(i) ?? !1);
}
function Tat(t) {
  if (!(t instanceof Ts)) return !1;
  switch (t.code) {
    case tr.Canceled:
    case tr.InvalidArgument:
    case tr.NotFound:
    case tr.AlreadyExists:
    case tr.PermissionDenied:
    case tr.FailedPrecondition:
    case tr.OutOfRange:
    case tr.Unimplemented:
    case tr.Unauthenticated:
      return !0;
    default:
      return !1;
  }
}
function LLk(t) {
  return t instanceof Ts && t.code === tr.InvalidArgument && t.rawMessage.startsWith("protocol error:");
}
function Vaf(t) {
  return t instanceof Ts && Xaf.test(t.rawMessage);
}
function Kaf(t) {
  return Tat(t) && !xP(t) && !LLk(t) && !Vaf(t);
}
function crl(t, e) {
  return e(t.rawMessage) ? !0 : t.findDetails(Mb).some(n => e(n.details?.detail ?? ""));
}
function OLk(t) {
  return !(t instanceof Ts) || t.code !== tr.NotFound ? !1 : crl(t, e => e === drl);
}
function Dss(t) {
  return !(t instanceof Ts) || t.code === tr.Canceled ? "retryable" : t.code !== tr.NotFound ? Tat(t) ? "terminal" : "retryable" : crl(t, e => Qaf.has(e)) ? "expected-transient-not-found" : crl(t, e => e === drl) ? "terminal" : "retryable";
}
var Yaf,
  url,
  Xaf,
  Qaf,
  drl,
  pf = L({
    "connectErrors.js"() {
      "use strict";

      E(), Kg(), Gd(), qu(), Yaf = ["nghttp2_internal_error", "stream-closed-after-headers", "stream closed after headers"], url = new WeakMap(), Xaf = /^HTTP \d{3}$/, Qaf = new Set(["Changes hash not available in cache.", "Diff not available in cache.", "pod not found in backgroundComposerPod kv"]), drl = "Background composer not found.";
    }
  });
function zTt(t) {
  return Cat(t);
}
function hrl(t) {
  return Jqe(t);
}
function prl(t) {
  const {
    error: e,
    normalIntervalMs: n
  } = t;
  if (!zTt(e)) return n;
  const i = hrl(e) ?? rIi,
    r = Math.max(n, i),
    s = t.randomFn ?? Math.random,
    o = r * .25 * (s() * 2 - 1);
  return Math.max(n, Math.round(r + o));
}
var rIi,
  Nss = L({
    "cloudAgentRateLimitBackoff.js"() {
      "use strict";

      E(), pf(), rIi = 6e4;
    }
  });
function mrl(t) {
  if (t.type !== qr.HUMAN || t.isOptimistic === !0 || t.isSimulatedMsg === !0 || t.isPlanExecution === !0 || (t.context?.selectedVideos?.length ?? 0) > 0) return;
  const e = t.serverBubbleId?.trim() || t.bubbleId.trim();
  return e.length > 0 ? e : void 0;
}
var Lss,
  Zaf,
  uAn = L({
    "cloudAgentResubmit.js"() {
      "use strict";

      E(), ju(), Lss = "cloud_agent_resubmit_from_message", Zaf = 9e4;
    }
  }),
  Jaf = {};
fa(Jaf, {
  TOOL_CALL_ID_HINTS_PER_CHAT: () => Trl,
  TURN_KEY_OWNERS_PER_CHAT: () => Crl,
  ToolCallIdHints: () => Erl,
  TurnKeyRegistry: () => Fss,
  TurnStepEntryIds: () => wrl,
  USER_MESSAGE_SLOT: () => yrl,
  assignTurnKeys: () => brl,
  entryId: () => sIi,
  keyHydratedTurn: () => tlf,
  messageTurnKey: () => Oss,
  nextLiveStepIndex: () => nlf,
  positionTurnKey: () => vrl,
  stepIndexOfEntryId: () => elf,
  stepSlot: () => frl,
  toolCallSlot: () => grl,
  toolSlotOfEntryId: () => _rl,
  turnKeyOfEntryId: () => Ibe
});
function sIi({
  turnKey: t,
  slot: e
}) {
  return `${t}/${e}`;
}
function frl(t) {
  return `s:${t}`;
}
function grl(t, e) {
  return e === 0 ? `t:${t}` : `t${e}:${t}`;
}
function Oss(t) {
  const e = t?.trim() ?? "";
  return e.length > 0 && !e.includes("/") ? e : void 0;
}
function vrl(t) {
  return `p${t}`;
}
function FLk(t) {
  if (t === yrl) return !0;
  const e = t.indexOf(":");
  if (e <= 0) return !1;
  const n = t.slice(0, e),
    i = t.slice(e + 1);
  return n === "s" ? krl.test(i) : i.length > 0 && Srl.test(n);
}
function elf(t) {
  const e = t.indexOf("/");
  if (e <= 0 || !t.startsWith("s:", e + 1)) return;
  const n = t.slice(e + 3);
  return krl.test(n) ? Number(n) : void 0;
}
function _rl(t) {
  const e = t.indexOf("/");
  if (e <= 0) return;
  const n = t.slice(e + 1),
    i = n.indexOf(":"),
    r = i <= 0 ? void 0 : Srl.exec(n.slice(0, i));
  if (!(r == null || i === n.length - 1)) return {
    toolCallId: n.slice(i + 1),
    occurrence: r[1] === void 0 ? 0 : Number(r[1])
  };
}
function Ibe(t) {
  const e = t.indexOf("/");
  if (!(e <= 0 || e === t.length - 1)) return FLk(t.slice(e + 1)) ? t.slice(0, e) : void 0;
}
function brl(t, e = new Fss()) {
  const n = new Map();
  for (const i of [...t].sort((r, s) => s.turnIndex - r.turnIndex)) n.set(i.turnIndex, e.keyFor(i.turnIndex, i.userMessageId));
  return n;
}
function BLk(t, e) {
  return t !== void 0 && t.isPlaceholder !== !0 ? t.toolFormerData?.toolCallId ?? "" : e.grouping?.toolCallId;
}