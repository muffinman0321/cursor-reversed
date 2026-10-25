var g2e,
  aQh,
  QBo,
  JBo,
  cQh,
  Ocr = W({
    "canvas-index.js"() {
      "use strict";

      I(), Il(), gn(), Ov(), Ct(), we(), Ui(), Wi(), S2(), m2e(), g2e = {
        status: "loading"
      }, aQh = 64 * 1024, QBo = class extends Error {}, JBo = class extends Ee {
        constructor({
          focus: e,
          query: t,
          uriIdentityService: n,
          focusedIntervalMs: i = 2e3,
          unfocusedIntervalMs: r = 3e4,
          maxIntervalMs: s = 3e4,
          isCancellation: o,
          onStart: a,
          onStop: c,
          _testing: l
        }) {
          super(), this._poller = this._register(new on()), this._refreshThrottler = this._register(new LW()), this._refreshGeneration = 0, this._manualRefreshFailureCount = 0, this._manualRefreshBlockedUntil = 0, this._snapshot = g2e, this._started = !1, this._focusedIntervalMs = i, this._unfocusedIntervalMs = r, this._maxIntervalMs = s, this._isCancellation = o, this._onStart = a, this._onStop = c, this._now = l?.now ?? Date.now, this._onDidChange = this._register(new be({
            onWillAddFirstListener: () => this.start(e, t),
            onDidRemoveLastListener: () => this.stop()
          })), this.onDidChange = this._onDidChange.event, this.uriIdentityService = n;
        }
        getSnapshot() {
          return this._snapshot;
        }
        requestRefresh() {
          if (!this._started || this._query === void 0 || this._now() < this._manualRefreshBlockedUntil) return;
          const e = this._refreshGeneration,
            t = this._query;
          this._refreshThrottler.queue(async () => {
            if (!(!this._started || e !== this._refreshGeneration || this._now() < this._manualRefreshBlockedUntil)) try {
              const n = oQh(await t(new AbortController().signal));
              if (!this._started || e !== this._refreshGeneration) return;
              n.shouldBackoff || n.snapshot.status === "unavailable" ? this.recordManualRefreshFailure() : this.resetManualRefreshBackoff(), this.publish(n.snapshot);
            } catch {
              this._started && e === this._refreshGeneration && this.recordManualRefreshFailure();
            }
          }).catch(() => {});
        }
        recordManualRefreshFailure() {
          this._manualRefreshFailureCount++;
          const e = Math.min(this._focusedIntervalMs * Math.pow(2, this._manualRefreshFailureCount - 1), this._maxIntervalMs);
          this._manualRefreshBlockedUntil = this._now() + e;
        }
        resetManualRefreshBackoff() {
          this._manualRefreshFailureCount = 0, this._manualRefreshBlockedUntil = 0;
        }
        start(e, t) {
          if (this._started) return;
          this._query = t, this._started = !0, this._snapshot.status !== "ready" && this.publish(g2e);
          const n = new qq(async i => {
            const r = oQh(await t(i));
            if (i.throwIfAborted(), r.shouldBackoff) throw this._started && this.publish(r.snapshot), new QBo();
            if (r.snapshot.status === "unavailable") throw new Error("Cloud Canvas index is unavailable.");
            this.resetManualRefreshBackoff(), this._started && !i.aborted && this.publish(r.snapshot);
          }, {
            focusedIntervalMs: this._focusedIntervalMs,
            unfocusedIntervalMs: this._unfocusedIntervalMs,
            maxIntervalMs: this._maxIntervalMs,
            focus: e,
            isCancellation: this._isCancellation,
            onTickError: i => {
              this._started && !(i instanceof QBo) && this.publish({
                status: "unavailable"
              });
            }
          });
          this._poller.value = n, n.start(), this._onStart?.();
        }
        stop() {
          this._started = !1, this._refreshGeneration++, this.resetManualRefreshBackoff(), this._query = void 0, this._poller.clear(), this._onStop?.();
        }
        publish(e) {
          ZBo(this._snapshot, e, this.uriIdentityService) || (this._snapshot = e, this._onDidChange.fire(e));
        }
      }, cQh = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.fileService = e, this.uriIdentityService = t, this.resolveDirectory = n, this.onDidInvalidateDirectory = i, this._activeResources = this._register(new on()), this._directoryResources = this._register(new on()), this._refreshThrottler = this._register(new LW()), this._snapshot = g2e, this._directoryInvalidationVersion = 0, this._directoryInvalidated = !0, this._started = !1, this._onDidChange = this._register(new be({
            onWillAddFirstListener: () => this.start(),
            onDidRemoveLastListener: () => this.stop()
          })), this.onDidChange = this._onDidChange.event;
        }
        getSnapshot() {
          return this._snapshot;
        }
        start() {
          if (this._started) return;
          this._started = !0, this._snapshot.status !== "ready" && this.publish(g2e);
          const e = new We();
          e.add(this.onDidInvalidateDirectory(() => {
            this._directoryInvalidated = !0, this._directoryInvalidationVersion++, this.publish(g2e), this.queueRefresh();
          })), this._activeResources.value = e, this.queueRefresh();
        }
        stop() {
          this._started = !1, this._directoryInvalidated = !0, this._directoryInvalidationVersion++, this._directory = void 0, this._directoryResources.clear(), this._activeResources.clear();
        }
        queueRefresh() {
          this._started && this._refreshThrottler.queue(() => this.refresh()).catch(() => {});
        }
        async refresh() {
          if (!this._started) return;
          const e = this._directoryInvalidationVersion;
          try {
            if (this._directoryInvalidated || this._directory === void 0) {
              const i = await this.resolveDirectory();
              if (!this._started || e !== this._directoryInvalidationVersion) return;
              this.bindDirectory(i), this._directoryInvalidated = !1;
            }
            const t = this._directory;
            if (t === void 0) return;
            const n = await K$_(this.fileService, t);
            this._started && e === this._directoryInvalidationVersion && this.publish(n);
          } catch {
            this._started && e === this._directoryInvalidationVersion && this.publish({
              status: "unavailable"
            });
          }
        }
        bindDirectory(e) {
          if (this._directory !== void 0 && this.uriIdentityService.extUri.isEqual(this._directory, e)) return;
          const t = new We();
          try {
            const n = t.add(this.fileService.createWatcher(e, {
              recursive: !1,
              excludes: []
            }));
            t.add(n.onDidChange(i => {
              this.affectsIndex(i, e) && this.queueRefresh();
            }));
          } catch (n) {
            throw t.dispose(), n;
          }
          this._directory = e, this._directoryResources.value = t;
        }
        affectsIndex(e, t) {
          return e.contains(t, 1, 2) ? !0 : [...e.rawAdded, ...e.rawUpdated, ...e.rawDeleted].some(n => n.path.endsWith(w0e) && this.uriIdentityService.extUri.isEqual(fl(n), t));
        }
        publish(e) {
          ZBo(this._snapshot, e, this.uriIdentityService) || (this._snapshot = e, this._onDidChange.fire(e));
        }
      };
    }
  });
function iH_(e) {
  if (e instanceof Wo) {
    if (e.code === ps.NotFound || e.code === ps.PermissionDenied) return "not_found";
    if (e.code === ps.Unauthenticated) return "unauthenticated";
  }
  return "fetch_failed";
}
function lQh(e) {
  let t = e.trim();
  return t = t.replace(/[\x00-\x1f<>:"|?*\\/]+/g, "-"), t = t.replace(/\s+/g, "-"), t = t.replace(/-+/g, "-"), t = t.replace(/^-+|-+$/g, ""), t.length > 0 ? t : "untitled";
}
function uQh(e, t) {
  return Ae.joinPath(e, `${lQh(t)}${w0e}`);
}
async function rH_(e, t, n) {
  let i = n;
  for (let r = 2;; r++) {
    const s = uQh(t, i);
    if (!(await e.exists(s))) return s;
    i = `${n}-${r}`;
  }
}
function sH_(e) {
  switch (e) {
    case "private":
      return RLe.PRIVATE;
    case "team-view":
      return RLe.TEAM_VIEW;
    case "public":
      return RLe.PUBLIC;
  }
}