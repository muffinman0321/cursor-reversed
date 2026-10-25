var zV_,
  VV_,
  KV_,
  YV_,
  XV_,
  y3c,
  QV_,
  ZV_,
  S3c,
  JV_,
  xHs,
  eK_,
  P7n,
  tK_,
  nK_,
  iK_,
  rK_,
  AHs,
  BWi = L({
    "glass-placement-grants-service.js"() {
      "use strict";

      E(), Gd(), Hu(), ho(), Xn(), Kg(), bi(), qt(), Ve(), Yi(), Rr(), Lt(), Un(), kt(), jm(), xS(), Q1s(), jc(), rp(), pf(), Rs(), bs(), R7n(), bGT(), yGT(), SGT(), EL(), Cu(), xc(), zV_ = 5e3, VV_ = 4, KV_ = 3e4, YV_ = 6e4, XV_ = 10 * 6e4, y3c = 11e3, QV_ = "glass.projects.offline_worker_restart", ZV_ = "glass.projects.offline_worker_restart.duration_ms", S3c = "worker:", JV_ = 3e4, xHs = {
        kind: "loading"
      }, eK_ = {
        kind: "hidden"
      }, P7n = gl("glassPlacementGrantsService"), tK_ = {
        kind: "inFlight"
      }, nK_ = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this.restartService = t, this.experimentService = e, this.logService = n, this.metricsService = i, this.acquiredProjects = s, this._asks = new Map(), this._providerRegistrations = 0, this._log = this._register(new WV_(r));
        }
        restartOfflineAllowedWorkers(t, e) {
          this._log.observeList(t, e);
          const n = Date.now(),
            i = qV_(t).filter(r => {
              const s = this._asks.get(r);
              return s === void 0 || s.kind !== "inFlight" && s.nextAttemptAt <= n;
            });
          if (i.length !== 0) {
            if (!this.experimentService.checkFeatureGate("glass_projects_restart_offline_workers", {
              disableExposureLog: !1
            })) {
              this._log.skippedForGate(i);
              return;
            }
            for (const r of i) this._asks.set(r, tK_);
            this._restart(i);
          }
        }
        onListFailed(t) {
          this._log.listFailed(t);
        }
        onDidRegisterProvider() {
          this._providerRegistrations += 1;
          let t = !1;
          for (const [e, n] of this._asks) n.kind === "noOutcome" && (this._asks.delete(e), t = !0);
          t && this._refetchOpenProjectsWhileEnabled();
        }
        _isEnabled() {
          return this.experimentService.checkFeatureGate("glass_projects_restart_offline_workers", {
            disableExposureLog: !0
          });
        }
        _refetchOpenProjectsWhileEnabled() {
          if (this._isEnabled()) for (const t of this.acquiredProjects()) t.refetch();
        }
        _refetchProjectsListingOffline(t) {
          $l(() => {
            if (this._isEnabled()) for (const e of this.acquiredProjects()) qV_(e.snapshot).some(n => t.includes(n)) && e.refetch();
          }, y3c, this._store);
        }
        async _restart(t) {
          const e = this._providerRegistrations,
            n = this.restartService.hasProvider(),
            i = this._log.startAttempt(t, n),
            r = Date.now(),
            s = await this.restartService.restartOfflineWorkers(t);
          if (this._store.isDisposed) return;
          const o = Date.now(),
            a = u => s === void 0 ? n ? "provider_error" : "no_provider" : s[u] ?? "missing";
          this.logService.info(`[GlassPlacementGrantsService] restartOfflineWorkers took ${o - r} ms: ${s === void 0 ? "no outcome" : JSON.stringify(s)}`);
          for (const u of t) this.metricsService.increment({
            stat: QV_,
            tags: {
              outcome: AGT(s, u)
            }
          });
          if (this.metricsService.distribution({
            stat: ZV_,
            value: o - r,
            tags: {
              result: s === void 0 ? "no_outcome" : "settled"
            }
          }), s === void 0 && this._providerRegistrations !== e) {
            for (const u of t) this._asks.delete(u);
            this._log.settleAttempt(i, o - r, t.map(u => ({
              workerId: u,
              result: a(u),
              nextAttemptInMs: 0
            }))), this._refetchOpenProjectsWhileEnabled();
            return;
          }
          const l = [];
          for (const u of t) {
            const d = s?.[u],
              h = d === "started" || d === "already_running" ? {
                kind: "settled",
                nextAttemptAt: o + YV_
              } : {
                kind: s === void 0 ? "noOutcome" : "settled",
                nextAttemptAt: o + XV_
              };
            this._asks.set(u, h), l.push({
              workerId: u,
              result: a(u),
              nextAttemptInMs: h.nextAttemptAt - o
            });
          }
          this._log.settleAttempt(i, o - r, l);
          const c = t.filter(u => s?.[u] === "started");
          c.length > 0 && this._refetchProjectsListingOffline(c);
        }
      }, iK_ = class extends at {
        constructor(t, e) {
          super(), this.cloudEnvService = t, this.logService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._status = "loading", this._candidates = [], this._searchCandidates = [], this._searchResults = new Map(), this._searchFetch = this._register(new hJ()), this._listed = [], this._readList(), this._list(), this._register(t.data.onChange(() => {
            this._readList() && this._changed();
          }));
        }
        get status() {
          return this._status;
        }
        get candidates() {
          return this._listed;
        }
        get activeSearch() {
          return this._search;
        }
        dispose() {
          this._searchAbortController?.abort(), super.dispose();
        }
        search(t) {
          const e = t.trim();
          if (this._store.isDisposed || e === (this._search?.query ?? "")) return;
          if (this._cancelSearch(), e === "") {
            this._changed();
            return;
          }
          const n = Date.now();
          for (const [s, o] of this._searchResults) n - o.loadedAt >= JV_ && this._searchResults.delete(s);
          const i = this._searchResults.get(e);
          if (this._search = {
            query: e,
            status: i === void 0 ? "pending" : "answered"
          }, this._searchCandidates = i?.candidates ?? [], this._changed(), i !== void 0) return;
          const r = new AbortController();
          this._searchAbortController = r, this._searchFetch.run(async s => {
            try {
              const o = await this.cloudEnvService.listLogicalEnvironmentsBySearch(e, {
                signal: r.signal
              });
              s.throwIfStale(), this._searchCandidates = RV_(o), this._searchResults.set(e, {
                candidates: this._searchCandidates,
                loadedAt: Date.now()
              }), this._search = {
                query: e,
                status: "answered"
              };
            } catch (o) {
              if (!s.isCurrent()) return;
              this.logService.warn(`[GlassPlacementGrantsService] ListEnvironments search failed: ${IHs(o)}`), this._search = {
                query: e,
                status: "failed"
              };
            }
            this._changed();
          }).catch(s => {
            Ra(s) || Sr(s);
          });
        }
        reset() {
          this._cancelSearch(), this._searchResults.clear(), this._changed();
        }
        _readList() {
          const t = this.cloudEnvService.data.value,
            e = t.hasFetchedLogicalEnvironments ? "loaded" : t.hasSettledLogicalEnvironments && !t.isFetchingLogicalEnvironments ? "failed" : "loading";
          return e === this._status && t.logicalEnvironments === this._environments ? !1 : (this._status = e, t.logicalEnvironments !== this._environments && (this._environments = t.logicalEnvironments, this._candidates = RV_(t.logicalEnvironments)), !0);
        }
        _cancelSearch() {
          this._searchFetch.invalidate(), this._searchAbortController?.abort(), this._searchAbortController = void 0, this._search = void 0, this._searchCandidates = [];
        }
        _changed() {
          this._list(), this._onDidChange.fire();
        }
        _list() {
          const t = new Set(this._candidates.map(({
              row: n
            }) => n.id)),
            e = this._searchCandidates.filter(({
              row: n
            }) => !t.has(n.id));
          this._listed = e.length === 0 ? this._candidates : [...this._candidates, ...e];
        }
      }, rK_ = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this.projectRootId = t, this.aiService = e, this.logService = n, this.offlineWorkerRestarter = i, this.environmentCandidates = r, this.addFolderServices = s, this.onDidPublish = o, this._server = xHs, this._published = xHs, this._queuedWrites = [], this._toggledRows = new Map(), this._fetch = this._register(new hJ()), this._refetchQueued = !1, this._appliedFetchCount = 0, this._writeAbortController = new AbortController(), this._retryTimer = this._register(new ei()), this._retryAttempt = 0, this._consumers = 0;
        }
        get snapshot() {
          return this._published;
        }
        get acquired() {
          return this._consumers > 0;
        }
        dispose() {
          this._fetchAbortController?.abort(), this._writeAbortController.abort();
          for (const t of this._queuedWrites.splice(0)) t.result.error(new Mc());
          super.dispose();
        }
        acquire() {
          this._consumers += 1, this._consumers === 1 && (this._retryAttempt = 0, this._startFetch());
          let t = !1;
          return On(() => {
            t || (t = !0, this._consumers -= 1, this._consumers === 0 && (this._cancelFetch(), this._retryTimer.clear(), this._retryAttempt = 0));
          });
        }
        republish() {
          this._store.isDisposed || this._publish();
        }
        refetch() {
          if (!(this._consumers === 0 || this._store.isDisposed || this._retryTimer.value !== void 0)) {
            if (this._fetch.isInFlight) {
              this._refetchQueued = !0;
              return;
            }
            this._startFetch();
          }
        }
        select(t, e = () => !0) {
          const n = this._published;
          if (n.kind !== "ready" || this._store.isDisposed) return Promise.resolve();
          const i = new Set(t);
          let r;
          for (const s of n.rows) {
            if (!e(s.id)) continue;
            const o = i.has(s.id);
            o === s.allowed || o && !s.connected || (r ??= this._togglesBatch(), r.targets.set(s.id, o), this._toggledRows.set(s.id, s));
          }
          return r === void 0 ? Promise.resolve() : (this._publish(), this._flushWrite(), r.result.p);
        }
        addFolder(t) {
          return this._store.isDisposed ? Promise.resolve() : (this._addFolderTasks ??= this._register(new UV_(this, this.addFolderServices)), this._addFolderTasks.add(t));
        }
        isConfirmedAllowed(t) {
          return this._server.kind === "ready" && !this._unconfirmedToggles().has(t) && this._server.rows.some(e => e.id === t && e.allowed);
        }
        allowInOwnBatch(t) {
          if (this._store.isDisposed) return Promise.reject(new Mc());
          const e = {
            source: "add_folder",
            targets: new Map([[t, !0]]),
            result: new df()
          };
          return this._queuedWrites.push(e), this._publish(), this._flushWrite(), e.result.p;
        }
        onDidChangeTasks() {
          this._publish();
        }
        _togglesBatch() {
          const t = this._queuedWrites.at(-1);
          if (t?.source === "toggles") return t;
          const e = {
            source: "toggles",
            targets: new Map(),
            result: new df()
          };
          return this._queuedWrites.push(e), e;
        }
        _startFetch() {
          this._retryTimer.clear(), this._cancelFetch();
          const t = new AbortController();
          this._fetchAbortController = t, this._fetch.run(async e => {
            try {
              const i = await (await this.aiService.backgroundComposerClient()).listPlacementGrants(new yYa({
                bcId: this.projectRootId
              }), {
                signal: t.signal
              });
              e.throwIfStale(), this._server = AV_(i.view), this._appliedFetchCount += 1, this._retryAttempt = 0, this._publish();
              const r = Date.now(),
                s = this._lastListAt === void 0 ? void 0 : r - this._lastListAt;
              this._lastListAt = r, this.offlineWorkerRestarter.restartOfflineAllowedWorkers(this._published, s), this._refetchQueued && this._startFetch();
            } catch (n) {
              e.isCurrent() && this._handleFetchError(n);
            }
          }).catch(e => {
            Ra(e) || Sr(e);
          });
        }
        _cancelFetch() {
          this._fetch.invalidate(), this._fetchAbortController?.abort(), this._fetchAbortController = void 0, this._refetchQueued = !1;
        }
        _handleFetchError(t) {
          this.logService.warn(`[GlassPlacementGrantsService] ListPlacementGrants failed: ${IHs(t)}`);
          const e = Ts.from(t).code;
          if (e === tr.Unimplemented) {
            this._server = eK_, this._publish();
            return;
          }
          if (this._consumers === 0) return;
          const i = (!Tat(t) || e === tr.NotFound && this._server.kind === "loading") && this._retryAttempt < VV_;
          if (this.offlineWorkerRestarter.onListFailed({
            code: IHs(t),
            retryAttempt: this._retryAttempt,
            willRetry: i
          }), !i) {
            this._refetchQueued && this._startFetch();
            return;
          }
          const r = Math.round(Math.min(zV_ * 2 ** this._retryAttempt, KV_) * (.5 + Math.random()));
          this._retryAttempt += 1, this._retryTimer.value = $l(() => this._startFetch(), r);
        }
        _flushWrite() {
          if (this._inFlightWrite !== void 0) return;
          const t = this._queuedWrites.shift();
          t !== void 0 && (this._inFlightWrite = t, this._sendWrite(t));
        }
        async _sendWrite(t) {
          const e = [],
            n = [];
          for (const [r, s] of t.targets) (s ? e : n).push(cGT(r));
          const i = this._appliedFetchCount;
          try {
            const s = await (await this.aiService.backgroundComposerClient()).updatePlacementGrants(new SYa({
              bcId: this.projectRootId,
              allow: e,
              revoke: n
            }), {
              signal: this._writeAbortController.signal
            });
            if (!this._store.isDisposed) {
              const o = this._fetch.isInFlight || this._appliedFetchCount !== i;
              this._cancelFetch(), this._server = AV_(s.view), o && this._consumers > 0 && this._startFetch();
            }
            t.result.complete();
          } catch (r) {
            this._store.isDisposed || (this.logService.warn(`[GlassPlacementGrantsService] UpdatePlacementGrants failed: ${IHs(r)}`), this._consumers > 0 && this._startFetch()), t.result.error(this._store.isDisposed ? new Mc() : r);
          } finally {
            this._inFlightWrite = void 0, this._store.isDisposed || (this._publish(), this._flushWrite());
          }
        }
        _unconfirmedToggles() {
          const t = new Map(this._inFlightWrite?.targets);
          for (const e of this._queuedWrites) for (const [n, i] of e.targets) t.set(n, i);
          return t;
        }
        _publish() {
          const t = this._unconfirmedToggles();
          for (const n of this._toggledRows.keys()) t.has(n) || this._toggledRows.delete(n);
          const e = xGT(TGT(lGT(this._server, this.environmentCandidates.status, this.environmentCandidates.candidates, this.environmentCandidates.activeSearch), t, this._toggledRows), this._addFolderTasks?.tasks() ?? []);
          CGT(this._published, e) || (this._published = e, this.onDidPublish());
        }
      }, AHs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c) {
          super(), this.aiService = t, this.logService = e, this.authenticationService = s, this.fileDialogService = l, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._projects = this._register(new ua()), this._recordedWorkers = this._register(new $V_(i)), this.onDidChangeRecordedWorkers = this._recordedWorkers.onDidChange, this._addFolderServices = {
            restartService: i,
            notificationService: a,
            metricsService: r,
            logService: e,
            recordedWorkers: this._recordedWorkers,
            workerListedAfterStartMs: y3c
          }, this._environmentCandidates = this._register(new iK_(o, e)), this._register(this._environmentCandidates.onDidChange(() => {
            for (const u of this._projects.values()) u.republish();
          })), this._principal = this._currentPrincipal(), this._register(this.authenticationService.onDidChangeAccessToken(() => this._onDidChangePrincipal())), this._register(this.authenticationService.onDidChangeActiveTeamId(() => this._onDidChangePrincipal())), this._offlineWorkerRestarter = this._register(new nK_(i, n, e, r, c, () => [...this._projects.values()].filter(u => u.acquired))), this._register(i.onDidRegisterProvider(() => this._offlineWorkerRestarter.onDidRegisterProvider()));
        }
        getSnapshot(t) {
          return this._projects.get(t)?.snapshot ?? xHs;
        }
        acquire(t) {
          if (this._store.isDisposed) return at.None;
          let e = this._projects.get(t);
          return e === void 0 && (e = new rK_(t, this.aiService, this.logService, this._offlineWorkerRestarter, this._environmentCandidates, this._addFolderServices, () => this._onDidChange.fire(t)), this._projects.set(t, e)), e.acquire();
        }
        refetch(t) {
          this._projects.get(t)?.refetch();
        }
        searchEnvironmentCandidates(t) {
          this._environmentCandidates.search(t);
        }
        select(t, e, n) {
          return this._projects.get(t)?.select(e, n) ?? Promise.resolve();
        }
        addFolder(t, e) {
          return this._projects.get(t)?.addFolder(e) ?? Promise.resolve();
        }
        async pickAndAddFolder(t) {
          const n = (await this.fileDialogService.showOpenDialog({
            title: D("glass.allowedMachines.addFolder.dialogTitle", "Choose a Folder for This Project"),
            canSelectFiles: !1,
            canSelectFolders: !0,
            canSelectMany: !1,
            defaultUri: await this.fileDialogService.defaultFolderPath()
          }))?.[0];
          n?.scheme === Mt.file && (await this.addFolder(t, n));
        }
        getRecordedWorkerIds() {
          return this._recordedWorkers.ids;
        }
        acquireRecordedWorkers() {
          return this._recordedWorkers.acquire();
        }
        refreshRecordedWorkersWhenIdle() {
          this._recordedWorkers.refreshWhenIdle();
        }
        _currentPrincipal() {
          return `${this.authenticationService.getCurrentAuthId() ?? ""}\0${this.authenticationService.getTeamId() ?? ""}`;
        }
        _onDidChangePrincipal() {
          const t = this._currentPrincipal();
          t !== this._principal && (this._principal = t, this._environmentCandidates.reset());
        }
      }, AHs = Ae([F(0, Ql), F(1, Lc), F(2, Pr), F(3, N3i), F(4, Mh), F(5, ts), F(6, $1), F(7, el), F(8, S7), F(9, qh)], AHs), Cn(P7n, AHs, 1, 1);
    }
  });
import { c as M7n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as RGT, useState as PGT } from "./react-runtime/react/esm-index-production.js";
import { jsx as S1e, Fragment as MGT, jsxs as sK_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oK_(t) {
  const e = M7n(9),
    {
      text: n,
      children: i
    } = t,
    r = RGT(null),
    [s, o] = PGT(!1);
  let a;
  e[0] !== n ? (a = S1e(to, {
    title: n
  }), e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = d => {
    const h = r.current;
    o(d && h !== null && h.scrollWidth > h.clientWidth);
  }, e[2] = l) : l = e[2];
  let c;
  e[3] !== i ? (c = i(r), e[3] = i, e[4] = c) : c = e[4];
  let u;
  return e[5] !== s || e[6] !== a || e[7] !== c ? (u = S1e(Cs, {
    content: a,
    maxWidth: "24rem",
    onOpenChange: l,
    open: s,
    sameAxisOnly: !0,
    children: c
  }), e[5] = s, e[6] = a, e[7] = c, e[8] = u) : u = e[8], u;
}
function DGT(t) {
  const e = M7n(8),
    {
      icon: n,
      text: i
    } = t,
    r = cK_[n],
    s = n === "cloud-laptop" ? "lg" : "sm";
  let o;
  e[0] !== r || e[1] !== s ? (o = S1e($t, {
    "aria-hidden": "true",
    name: r,
    rootStyle: PHs.leadingIcon,
    size: s
  }), e[0] = r, e[1] = s, e[2] = o) : o = e[2];
  let a;
  e[3] !== i ? (a = S1e("span", {
    className: "glass-s83m0k glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1ja60sm",
    children: i
  }), e[3] = i, e[4] = a) : a = e[4];
  let l;
  return e[5] !== o || e[6] !== a ? (l = sK_(MGT, {
    children: [o, a]
  }), e[5] = o, e[6] = a, e[7] = l) : l = e[7], l;
}
function k3c(t) {
  const e = M7n(11),
    {
      icon: n,
      text: i,
      tooltipWhenClipped: r
    } = t,
    s = r === void 0 ? !0 : r;
  let o;
  e[0] !== i ? (o = d => S1e("span", {
    "data-run-on-row-label": !0,
    ref: d,
    className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: i
  }), e[0] = i, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n ? (l = S1e($t, {
    "aria-hidden": "true",
    color: "secondary",
    name: n
  }), e[2] = n, e[3] = l) : l = e[3];
  let c;
  e[4] !== a || e[5] !== i || e[6] !== s ? (c = s ? S1e(oK_, {
    text: i,
    children: a
  }) : a(), e[4] = a, e[5] = i, e[6] = s, e[7] = c) : c = e[7];
  let u;
  return e[8] !== l || e[9] !== c ? (u = sK_("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-193iq5w glass-h8yej3",
    children: [l, c]
  }), e[8] = l, e[9] = c, e[10] = u) : u = e[10], u;
}
function w3c(t) {
  const e = M7n(5),
    {
      text: n
    } = t;
  let i;
  e[0] !== n ? (i = s => S1e(Jt, {
    color: "tertiary",
    "data-run-on-row-directory": !0,
    ref: s,
    rootStyle: PHs.detail,
    size: "sm",
    truncate: !0,
    children: n
  }), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i || e[3] !== n ? (r = S1e(oK_, {
    text: n,
    children: i
  }), e[2] = i, e[3] = n, e[4] = r) : r = e[4], r;
}
function NGT(t) {
  const e = M7n(4),
    {
      repos: n
    } = t;
  let i;
  e[0] !== n ? (i = n.map(LGT), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = S1e(yTs, {
    detailRows: aK_,
    leading: i
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
function LGT(t) {
  return S1e(E7l, {
    hasSecondary: !0,
    icon: S1e($t, {
      color: "tertiary",
      name: "git-branch",
      size: "sm"
    }),
    children: S1e(Jt, {
      as: "div",
      color: "secondary",
      "data-run-on-repo": !0,
      rootStyle: PHs.repoName,
      size: "sm",
      children: t
    })
  }, t);
}
function OGT(t) {
  const e = M7n(4),
    {
      allowed: n
    } = t;
  let i;
  e[0] !== n ? (i = n ? D("glass.allowedMachines.repoRevokeHint", "Unchecking stops new cloud VMs on this repo. Agents already running keep going.") : D("glass.allowedMachines.repoAllowHint", "An agent asks for a repo when it needs one. Approve its request to allow this repo again."), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = S1e(Jt, {
    as: "div",
    color: "secondary",
    size: "sm",
    children: i
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
var RHs,
  aK_,
  lK_,
  PHs,
  cK_,
  MHs = L({
    "run-on-labels.react.js"() {
      "use strict";

      E(), Rt(), STs(), Lt(), RHs = "cloud", aK_ = [], lK_ = "cloud-laptop", PHs = {
        leadingIcon: {
          kmuXW: "glass-2lah0s",
          k71WvV: "glass-13hu3r4",
          $$css: !0
        },
        detail: {
          ks0D6T: "glass-18qnofl",
          $$css: !0
        },
        repoName: {
          k7Eaqz: "glass-euugli",
          kHjlTd: "glass-j0a0fe",
          $$css: !0
        }
      }, cK_ = {
        cloud: RHs,
        "cloud-laptop": lK_
      };
    }
  });
import { c as FGT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as uK_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as rpt, jsxs as dK_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hK_(t) {
  const e = FGT(42),
    {
      value: n,
      icon: i,
      label: r,
      trailing: s,
      placeholder: o,
      groups: a,
      footer: l,
      itemToStringLabel: c,
      selectedIds: u,
      onSelectedChange: d,
      filterItem: h,
      renderRow: p,
      statusText: f,
      parentOpen: g,
      query: _,
      onQueryChange: b
    } = t,
    [y, S] = uK_(!1),
    [k, w] = uK_(""),
    T = _ ?? k,
    I = b ?? w;
  !g && y && S(!1), !y && k !== "" && w("");
  let A;
  e[0] !== b ? (A = Q => {
    S(Q), Q || b?.("");
  }, e[0] = b, e[1] = A) : A = e[1];
  const P = A;
  let M;
  e[2] !== d ? (M = Q => d(Q.filter(BGT)), e[2] = d, e[3] = M) : M = e[3];
  const N = M;
  let O;
  e[4] !== l || e[5] !== a ? (O = l === void 0 ? a : [...a, l], e[4] = l, e[5] = a, e[6] = O) : O = e[6];
  const U = O;
  let j;
  e[7] !== T || e[8] !== f ? (j = f(T), e[7] = T, e[8] = f, e[9] = j) : j = e[9];
  let $;
  e[10] !== j ? ($ = rpt(Ua.Status, {
    children: j
  }), e[10] = j, e[11] = $) : $ = e[11];
  const H = $;
  let W;
  e[12] !== i ? (W = rpt($t, {
    "aria-hidden": "true",
    color: "secondary",
    name: i
  }), e[12] = i, e[13] = W) : W = e[13];
  let z;
  e[14] !== s ? (z = s === void 0 ? void 0 : rpt(w3c, {
    text: s
  }), e[14] = s, e[15] = z) : z = e[15];
  let K;
  e[16] !== r || e[17] !== W || e[18] !== z || e[19] !== n ? (K = rpt(Ua.SubMenuTrigger, {
    leading: W,
    trailing: z,
    value: n,
    children: r
  }), e[16] = r, e[17] = W, e[18] = z, e[19] = n, e[20] = K) : K = e[20];
  let G;
  e[21] !== h || e[22] !== l || e[23] !== a || e[24] !== N || e[25] !== c || e[26] !== r || e[27] !== y || e[28] !== g || e[29] !== o || e[30] !== T || e[31] !== p || e[32] !== U || e[33] !== u || e[34] !== I || e[35] !== H ? (G = y && g ? rpt(Ua.Root, {
    filter: h,
    groups: U,
    inputValue: T,
    itemToStringLabel: c,
    mode: "multiple",
    onInputValueChange: I,
    onValueChange: N,
    value: [...u],
    children: dK_(Ua.SubMenuSearchContent, {
      "aria-label": r,
      maxHeight: $Bi,
      maxWidth: fLs,
      minWidth: vYe,
      children: [rpt(Ua.Input, {
        placeholder: o
      }), l === void 0 ? null : H, rpt(Ua.List, {
        footer: l === void 0 ? void 0 : rpt(Ua.Footer, {
          group: l,
          children: p
        }),
        children: a.map(Q => rpt(Ua.Section, {
          group: Q,
          title: Q.title,
          children: p
        }, Q.id))
      }), l === void 0 ? H : null]
    })
  }) : null, e[21] = h, e[22] = l, e[23] = a, e[24] = N, e[25] = c, e[26] = r, e[27] = y, e[28] = g, e[29] = o, e[30] = T, e[31] = p, e[32] = U, e[33] = u, e[34] = I, e[35] = H, e[36] = G) : G = e[36];
  let Y;
  return e[37] !== P || e[38] !== y || e[39] !== K || e[40] !== G ? (Y = dK_(Ua.SubMenu, {
    contentType: "search",
    onOpenChange: P,
    open: y,
    children: [K, G]
  }), e[37] = P, e[38] = y, e[39] = K, e[40] = G, e[41] = Y) : Y = e[41], Y;
}
function BGT(t) {
  return xV_(t);
}
var UGT = L({
  "checklist-submenu.react.js"() {
    "use strict";

    E(), Rt(), Xx(), R7n(), MHs();
  }
});
import { c as pK_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as D7n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mK_(t) {
  return D("glass.allowedMachines.addFolderOnMachine", "Add folder on {0}", t);
}
function fK_(t) {
  return gK_[t.state]();
}
function jGT(t) {
  const e = pK_(6),
    {
      machineName: n,
      onSelect: i
    } = t;
  let r;
  e[0] !== n ? (r = mK_(n), e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = D7n($t, {
    name: "plus"
  }), e[2] = o) : o = e[2];
  let a;
  return e[3] !== s || e[4] !== i ? (a = D7n(Ua.Item, {
    "aria-label": s,
    leading: o,
    onSelect: i,
    value: N7n,
    children: s
  }), e[3] = s, e[4] = i, e[5] = a) : a = e[5], a;
}
function $GT(t) {
  const e = pK_(15),
    {
      row: n
    } = t;
  let i, r, s;
  e[0] !== n ? (r = fK_(n), i = Ua.Item, s = D("glass.allowedMachines.rowAriaLabel", "{0}, {1}", n.label, r), e[0] = n, e[1] = i, e[2] = r, e[3] = s) : (i = e[1], r = e[2], s = e[3]);
  let o;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = D7n(Ua.ItemIndicator, {
    variant: "checkbox"
  }), e[4] = o) : o = e[4];
  let a;
  e[5] !== r ? (a = D7n(w3c, {
    text: r
  }), e[5] = r, e[6] = a) : a = e[6];
  let l;
  e[7] !== n.label ? (l = D7n(k3c, {
    icon: gBe,
    text: n.label
  }), e[7] = n.label, e[8] = l) : l = e[8];
  let c;
  return e[9] !== i || e[10] !== n.id || e[11] !== s || e[12] !== a || e[13] !== l ? (c = D7n(i, {
    "aria-label": s,
    disabled: !0,
    leading: o,
    trailing: a,
    value: n.id,
    children: l
  }), e[9] = i, e[10] = n.id, e[11] = s, e[12] = a, e[13] = l, e[14] = c) : c = e[14], c;
}
var N7n,
  gK_,
  HGT = L({
    "add-folder-row.react.js"() {
      "use strict";

      E(), Rt(), Lt(), Kie(), MHs(), N7n = "add-folder", gK_ = {
        starting: () => D("glass.allowedMachines.addFolder.starting", "Starting"),
        allowing: () => D("glass.allowedMachines.addFolder.allowing", "Allowing")
      };
    }
  });
import { c as vK_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as n8e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _K_() {
  return D("glass.allowedMachines.offline", "Offline");
}
function bK_(t, e) {
  const n = e.trim().toLowerCase();
  return t.some(i => i.toLowerCase().includes(n));
}
function WGT(t, e, n) {
  const i = t.connected ? [e, t.queryText, t.detail] : [e, t.queryText, t.detail, _K_()];
  return bK_(i, n);
}
function GGT(t, e) {
  return bK_([t.label, fK_(t)], e);
}
function yK_(t, e) {
  return t.queryText.toLowerCase().includes(e.trim().toLowerCase());
}
function qGT(t, e) {
  const n = t.connected ? t.detail : [t.detail, _K_()].filter(i => i !== "").join(", ");
  return n === "" ? e : D("glass.allowedMachines.rowAriaLabel", "{0}, {1}", e, n);
}
function zGT(t) {
  return kHs(t.id) ? SK_ : t.connected ? gBe : wK_;
}
function VGT(t, e, n, i) {
  const r = D("glass.allowedMachines.loadingEnvironments", "Loading environments\u2026"),
    s = D("glass.allowedMachines.environmentsFailed", "Could not load environments");
  return t === "unloaded" || t === "loading" ? r : e === "idle" ? t === "failed" ? s : n.length === 0 ? D("glass.allowedMachines.noEnvironments", "No environments") : null : n.some(o => yK_(o, i)) ? null : e === "searching" ? r : e === "failed" ? s : D("glass.allowedMachines.noMatchingEnvironments", "No matching environments");
}
function KGT(t, e, n, i, r) {
  const s = vK_(41),
    o = r !== void 0;
  let a;
  s[0] !== i ? (a = new Map(i.map(JGT)), s[0] = i, s[1] = a) : a = s[1];
  const l = a;
  let c, u, d, h;
  if (s[2] !== i || s[3] !== t) {
    const {
      machines: N,
      pools: O
    } = v3c(t);
    h = {
      id: "machines",
      title: D("glass.allowedMachines.myMachinesSection", "My Machines"),
      items: [...N.map(ZGT), ...i.map(QGT)]
    }, c = "pools", s[8] === Symbol.for("react.memo_cache_sentinel") ? (u = D("glass.allowedMachines.poolsSection", "Pools"), s[8] = u) : u = s[8], d = O.map(XGT), s[2] = i, s[3] = t, s[4] = c, s[5] = u, s[6] = d, s[7] = h;
  } else c = s[4], u = s[5], d = s[6], h = s[7];
  let p;
  s[9] !== c || s[10] !== u || s[11] !== d ? (p = {
    id: c,
    title: u,
    items: d
  }, s[9] = c, s[10] = u, s[11] = d, s[12] = p) : p = s[12];
  let f;
  s[13] !== h || s[14] !== p ? (f = [h, p].filter(YGT), s[13] = h, s[14] = p, s[15] = f) : f = s[15];
  const g = f;
  let _;
  s[16] !== o ? (_ = o ? {
    id: "add-folder",
    items: [N7n]
  } : void 0, s[16] = o, s[17] = _) : _ = s[17];
  const b = _;
  let y;
  s[18] !== l || s[19] !== e || s[20] !== n.name ? (y = N => N === N7n ? mK_(n.name) : m3c(N) ? l.get(N)?.label ?? "" : e.get(N)?.queryText ?? "", s[18] = l, s[19] = e, s[20] = n.name, s[21] = y) : y = s[21];
  const S = y;
  let k;
  s[22] !== l || s[23] !== e || s[24] !== n ? (k = (N, O) => {
    if (N === N7n) return !0;
    if (m3c(N)) {
      const j = l.get(N);
      return j !== void 0 && GGT(j, O);
    }
    const U = e.get(N);
    return U !== void 0 && WGT(U, PV_(U, n), O);
  }, s[22] = l, s[23] = e, s[24] = n, s[25] = k) : k = s[25];
  const w = k;
  let T;
  s[26] !== r || s[27] !== l || s[28] !== e || s[29] !== n ? (T = N => {
    if (N === N7n) return r === void 0 ? null : n8e(jGT, {
      machineName: n.name,
      onSelect: r
    }, N);
    if (m3c(N)) {
      const j = l.get(N);
      return j === void 0 ? null : n8e($GT, {
        row: j
      }, N);
    }
    const O = e.get(N);
    if (O === void 0) return null;
    const U = PV_(O, n);
    return n8e(Ua.Item, {
      "aria-label": qGT(O, U),
      disabled: !O.connected && !O.allowed,
      leading: n8e(Ua.ItemIndicator, {
        variant: "checkbox"
      }),
      trailing: O.detail === "" ? void 0 : n8e(w3c, {
        text: O.detail
      }),
      value: N,
      children: n8e(k3c, {
        icon: zGT(O),
        text: U
      })
    }, N);
  }, s[26] = r, s[27] = l, s[28] = e, s[29] = n, s[30] = T) : T = s[30];
  const I = T;
  let A;
  s[31] !== w || s[32] !== g ? (A = N => g.some(O => O.items.some(U => w(U, N))) ? null : D("glass.allowedMachines.noMatchingTargets", "No matching machines or pools"), s[31] = w, s[32] = g, s[33] = A) : A = s[33];
  const P = A;
  let M;
  return s[34] !== w || s[35] !== b || s[36] !== g || s[37] !== S || s[38] !== I || s[39] !== P ? (M = {
    groups: g,
    footer: b,
    itemToStringLabel: S,
    filterItem: w,
    renderRow: I,
    statusText: P
  }, s[34] = w, s[35] = b, s[36] = g, s[37] = S, s[38] = I, s[39] = P, s[40] = M) : M = s[40], M;
}
function YGT(t) {
  return t.items.length > 0;
}
function XGT(t) {
  return t.id;
}
function QGT(t) {
  return t.id;
}
function ZGT(t) {
  return t.id;
}
function JGT(t) {
  return [t.id, t];
}
function eqT(t, e, n, i) {
  const r = vK_(21);
  let s;
  if (r[0] !== t) {
    e: {
      const {
        environments: _,
        repos: b
      } = v3c(t);
      if (b.length === 0) {
        s = [{
          id: "environments",
          items: _.map(rqT)
        }];
        break e;
      }
      let y;
      r[2] === Symbol.for("react.memo_cache_sentinel") ? (y = D("glass.allowedMachines.reposSection", "Repos"), r[2] = y) : y = r[2];
      const S = [{
        id: "environments",
        title: D("glass.allowedMachines.environmentsSection", "Environments"),
        items: _.map(iqT)
      }, {
        id: "repos",
        title: y,
        items: b.map(nqT)
      }];
      let k;
      r[3] !== S ? (k = S.filter(tqT), r[3] = S, r[4] = k) : k = r[4], s = k;
    }
    r[0] = t, r[1] = s;
  } else s = r[1];
  const o = s;
  let a;
  r[5] !== e ? (a = _ => e.get(_)?.queryText ?? "", r[5] = e, r[6] = a) : a = r[6];
  const l = a;
  let c;
  r[7] !== e ? (c = (_, b) => {
    const y = e.get(_);
    return y !== void 0 && yK_(y, b);
  }, r[7] = e, r[8] = c) : c = r[8];
  const u = c;
  let d;
  r[9] !== e ? (d = _ => {
    const b = e.get(_);
    if (b === void 0) return null;
    const {
        repoCard: y
      } = b,
      S = NWi(_);
    return n8e(Ua.Item, {
      "aria-label": b.label,
      disabled: S && !b.allowed,
      leading: n8e(Ua.ItemIndicator, {
        variant: "checkbox"
      }),
      tooltip: () => S ? n8e(OGT, {
        allowed: b.allowed
      }) : y === void 0 ? null : n8e(NGT, {
        repos: y.repos
      }),
      tooltipDisabled: !S && y === void 0,
      value: _,
      children: n8e(k3c, {
        icon: S ? kK_ : RHs,
        text: b.label,
        tooltipWhenClipped: y?.coversLabel !== !0
      })
    }, _);
  }, r[9] = e, r[10] = d) : d = r[10];
  const h = d;
  let p;
  r[11] !== t || r[12] !== i || r[13] !== n ? (p = _ => VGT(n, i, t, _), r[11] = t, r[12] = i, r[13] = n, r[14] = p) : p = r[14];
  const f = p;
  let g;
  return r[15] !== u || r[16] !== o || r[17] !== l || r[18] !== h || r[19] !== f ? (g = {
    groups: o,
    itemToStringLabel: l,
    filterItem: u,
    renderRow: h,
    statusText: f
  }, r[15] = u, r[16] = o, r[17] = l, r[18] = h, r[19] = f, r[20] = g) : g = r[20], g;
}
function tqT(t) {
  return t.items.length > 0;
}
function nqT(t) {
  return t.id;
}