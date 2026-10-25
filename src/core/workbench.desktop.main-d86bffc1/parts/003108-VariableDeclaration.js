var YAr = Zu("userAgentStoreSkillsSyncSettingsService"),
  kLa = class extends Ee {
    constructor(e, t, n) {
      super(), this.cursorAuthenticationService = e, this.experimentService = t, this.experimentRefreshService = n, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this._state = I9m, this._fetch = this._register(new MTe()), this._wasRequested = !1;
      const i = r => this._resetForIdentityChange(r);
      this.cursorAuthenticationService.addLoginChangedListener(i), this._register(en(() => this.cursorAuthenticationService.removeLoginChangedListener(i))), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => this._resetForIdentityChange(this.cursorAuthenticationService.isAuthenticated())));
    }
    getState() {
      return this._state;
    }
    async ensureLoaded() {
      return this._state.status !== "loading" ? this._state : await this._fetchState();
    }
    async refresh() {
      return this._fetch.invalidate(), await this._fetchState();
    }
    async setEnabled(e) {
      return await (await this.cursorAuthenticationService.dashboardClient()).updateUserAgentStoreSkillsSettings({
        enabled: e
      }), await this.refresh();
    }
    _resetForIdentityChange(e) {
      this._fetch.invalidate(), this._setState(I9m), e && this._wasRequested && this._fetchState();
    }
    async _fetchState() {
      this._wasRequested = !0;
      try {
        return await this._fetch.run(async e => {
          try {
            if (await this.experimentRefreshService.whenStartupRefreshComplete(), await this.experimentRefreshService.whenAuthChangeRefreshComplete(), e.throwIfStale(), !this.experimentService.checkFeatureGate(bNk, {
              disableExposureLog: !1
            })) return this._setState(x9m), this._state;
            const n = await (await this.cursorAuthenticationService.dashboardClient()).getEffectiveUserAgentStoreSkillsSettings({});
            e.throwIfStale();
            const i = yNk(n);
            return this._setState(i), i;
          } catch (t) {
            throw e.throwIfStale(), t;
          }
        });
      } catch (e) {
        return Ia(e) ? this._state : (this._setState(x9m), this._state);
      }
    }
    _setState(e) {
      SNk(this._state, e) || (this._state = e, this._onDidChangeState.fire(e));
    }
  };
kLa = re([C(0, Xs), C(1, zr), C(2, w8)], kLa);
function SNk(e, t) {
  return e.status !== t.status ? !1 : e.status !== "resolved" || t.status !== "resolved" ? !0 : e.setting.enabled === t.setting.enabled && e.setting.disabledByTeamAdmin === t.setting.disabledByTeamAdmin && e.setting.disabledByPrivacyMode === t.setting.disabledByPrivacyMode;
}
un(YAr, kLa, 1, 1), wo(), $i(), jr(), Tu(), I(), Sc(), Sc();
var kNk = "cursor.skillStore.copySkillsToStore",
  wNk = "cursor.skillStore.copySkillsFromStore",
  CNk = "cursor.skillStore.confirmStoreSkillsSynced",
  TNk = "cursor.skillStore.trashMigratedHomeSkills",
  ENk = "cursor.skillStore.trashMigratedStoreSkills",
  INk = "cursor.skillStore.reportMigrationProgress",
  xNk = "cursor.skillStore.isMigrationCancelled",
  Pje = Zu("skillMigrationService"),
  wLa = [],
  ANk = 3e4,
  RNk = 3e4,
  CLa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.aiService = e, this.analyticsService = t, this.commandService = n, this.cursorAuthenticationService = i, this.editorService = r, this.logService = s, this.notificationService = o, this.pathService = a, this.primitiveSourceService = c, this.userAgentStoreSkillsSyncSettingsService = l, this.storageService = u, this.workbenchEnvironmentService = h, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.devForcedOffer = !1, this.run = this._register(new MTe()), this.syncSetting = {
        status: "loading"
      }, this.storeSkillsDirs = wLa, this.cancelRequested = !1, this.bannerShownReported = !1, this.storeServingDeadlineMs = ANk, this.storeMountedDeadlineMs = RNk, this.marker = this._register(Rh(this.storageService, "userAgentStoreSkillsMigration")), this.devOverride = this._register(Rh(this.storageService, "userAgentStoreSkillsMigrationDevOverride")), this.devForcedOffer = this.devOverride.get() === !0, this._register(f9e(this.marker, () => this._onDidChange.fire())), this._register(this.userAgentStoreSkillsSyncSettingsService.onDidChangeState(p => {
        this.syncSetting = p, this._onDidChange.fire();
      }));
    }
    bannerState() {
      return dNk({
        account: this.accountState(),
        storeAvailable: nLm({
          privacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum(),
          agentStoreSkillsDirs: this.storeSkillsDirs
        }) === "available",
        storeSourceId: this.storeSkillsDirs[0],
        marker: this.readMarker(),
        pendingRun: this.pendingRun,
        bannerRunStartedAtMs: this.bannerRunStartedAtMs,
        devForcedOffer: this.devForcedOffer
      });
    }
    storeMounted() {
      return this.storeSkillsDirs[0] !== void 0;
    }
    accountState() {
      if (this.syncSetting.status === "resolved") return {
        syncEnabled: this.syncSetting.setting.enabled,
        disabledByTeamAdmin: this.syncSetting.setting.disabledByTeamAdmin
      };
    }
    async refresh() {
      const [e, t] = await Promise.all([this.readStoreSkillsDirs(), this.userAgentStoreSkillsSyncSettingsService.ensureLoaded()]);
      this.storeSkillsDirs = e, this.syncSetting = t, this._onDidChange.fire();
    }
    reportBannerShown() {
      this.bannerShownReported || (this.bannerShownReported = !0, this.analyticsService.trackEvent("skill_migration.banner_shown"));
    }
    async start(e, t) {
      t === "banner" && this.analyticsService.trackEvent("skill_migration.banner_action", {
        action: "sync"
      }), await this.run.run(async () => {
        this.cancelRequested = !1, this.pendingRun = {
          direction: e,
          fromBanner: t === "banner"
        }, this._onDidChange.fire();
        let n;
        try {
          n = await this.awaitStoreMounted();
        } finally {
          this.pendingRun = void 0;
        }
        if (n === void 0) {
          this._onDidChange.fire(), this.cancelRequested || this.notificationService.notify({
            severity: _i.Info,
            message: Xme.notReady
          });
          return;
        }
        await this.migrate(e, n, "start", t);
      });
    }
    async awaitStoreMounted() {
      const e = Date.now() + this.storeMountedDeadlineMs,
        t = async () => (await this.refresh(), this.storeSkillsDirs[0]);
      let n = await t();
      for (; n === void 0;) {
        if (this.cancelRequested) return;
        const i = e - Date.now();
        if (i <= 0) return;
        await this.awaitStoreChange(i), n = await t();
      }
      return n;
    }
    awaitStoreChange(e) {
      return new Promise(t => {
        const n = new We(),
          i = () => {
            n.dispose(), t();
          };
        n.add(this.onDidChange(i)), n.add(nl(i, e));
      });
    }
    async dismissBanner() {
      this.analyticsService.trackEvent("skill_migration.banner_action", {
        action: "not_now"
      }), await this.writeMarker(mNk({
        nowMs: Date.now(),
        storeSourceId: this.storeSkillsDirs[0],
        previous: this.readMarker()
      })), this._onDidChange.fire();
    }
    async enableDevForcedOffer() {
      return await this.clearMarker(), await this.writeDevOverride(!0), await this.refresh(), {
        storeMounted: this.storeMounted()
      };
    }
    async clearDevForcedOffer() {
      await this.writeDevOverride(!1);
    }
    async cancel() {
      if (this.cancelRequested = !0, this.run.isInFlight) {
        this.pendingRun !== void 0 && this._onDidChange.fire();
        return;
      }
      const e = this.readMarker();
      e === void 0 || e.status !== "MIGRATION_RUNNING" || (await this.clearMarker());
    }
    async resumeFromStoredStatus() {
      await this.refresh();
      const e = this.readMarker();
      if (e?.status === "MIGRATION_DONE") {
        await this.reassertSyncAfterMigration(e.direction);
        return;
      }
      const t = this.storeSkillsDirs[0];
      if (!hNk({
        marker: e,
        storeSourceId: t
      })) {
        e?.status === "MIGRATION_RUNNING" && e.attempts >= T9m && this.logService.info(`Skills migration: not resuming, attempt cap reached (lastCode=${e.lastCode ?? "none"})`);
        return;
      }
      const n = t ?? "",
        i = e?.direction ?? "TO_STORE";
      await this.run.run(async () => {
        this.cancelRequested = !1, await this.migrate(i, n, "resume", void 0);
      });
    }
    async reassertSyncAfterMigration(e) {
      if (this.syncSetting.status !== "resolved") return;
      const t = e === "TO_STORE";
      if (this.syncSetting.setting.enabled === t || t && this.syncSetting.setting.disabledByTeamAdmin) return;
      let n;
      try {
        n = await this.userAgentStoreSkillsSyncSettingsService.setEnabled(t);
      } catch (i) {
        this.logService.warn(`Skills migration: could not restore skill sync to ${t} after a finished migration: ${llt(i)}`);
        return;
      }
      if (n.status === "resolved" && n.setting.enabled === t) {
        await this.refreshResolvedSetting();
        return;
      }
      this.logService.warn(`Skills migration: the server declined to set skill sync to ${t}, so this machine will try again next launch`);
    }
    reportCopyProgress(e) {
      const t = this.readMarker();
      t?.status === "MIGRATION_RUNNING" && this.marker.set({
        ...t,
        copiedCount: e.done,
        totalCount: e.total
      }, void 0);
    }
    isCancelled() {
      return this.cancelRequested;
    }
    async migrate(e, t, n, i) {
      const r = this.readMarker();
      let s = pNk({
        direction: e,
        storeSourceId: t,
        nowMs: Date.now(),
        totalCount: r?.totalCount ?? 0,
        resuming: n === "resume" ? r : void 0
      });
      i === "banner" && (this.bannerRunStartedAtMs = s.startedAtMs), await this.writeMarker(s);
      const o = await this.copySkills(e);
      if (o === void 0) {
        await this.writeMarker({
          ...s,
          lastCode: "copy-unavailable"
        });
        return;
      }
      if (s = {
        ...s,
        copiedCount: o.doneCount,
        totalCount: o.total
      }, this.cancelRequested) {
        await this.clearMarker();
        return;
      }
      if (!o.complete) {
        await this.writeMarker({
          ...s,
          lastCode: o.failed[0]?.reason ?? "copy-incomplete"
        });
        return;
      }
      if (o.migratedRelativePaths.length !== o.total) {
        this.logService.warn(`Skills migration: the copy loop reported complete with ${o.migratedRelativePaths.length} of ${o.total} skills; leaving every source copy in place`), await this.writeMarker({
          ...s,
          lastCode: "copy-count-mismatch"
        });
        return;
      }
      await this.writeMarker(s), await this.cutover(s, o.migratedRelativePaths, n);
    }
    async cutover(e, t, n) {
      const i = e.direction === "TO_STORE";
      if (this.cancelRequested) {
        await this.clearMarker();
        return;
      }
      if (i) {
        const s = await this.confirmStoreSkillsSynced();
        if (!s.confirmed) {
          await this.writeMarker({
            ...e,
            lastCode: s.reason ?? "not-synced"
          });
          return;
        }
      }
      if (!(await this.writeSkillSyncFlag(i))) {
        await this.writeMarker({
          ...e,
          lastCode: "flag-write-failed"
        });
        return;
      }
      await this.refreshResolvedSetting();
      const r = await this.awaitDestinationServingMigratedSkills(e.direction, t);
      if (!r.ok) {
        this.logService.warn(`Skills migration: the destination is not serving the migrated skills yet (direction=${e.direction} reason=${r.reason} count=${r.count}); leaving every source copy in place`), await this.writeMarker({
          ...e,
          lastCode: r.reason
        });
        return;
      }
      if (this.cancelRequested) {
        await this.clearMarker();
        return;
      }
      await this.trashMigratedSourceSkills(e.direction, t), await this.writeMarker({
        ...e,
        status: "MIGRATION_DONE"
      }), await this.writeDevOverride(!1), i && n === "start" && this.notificationService.notify({
        severity: _i.Success,
        message: Xme.syncedToastMessage,
        toastDurationMs: 8e3,
        closeNotificationOnToastDismiss: !0
      });
    }
    async awaitDestinationServingMigratedSkills(e, t) {
      const n = [await this.homeSkillsRoot()],
        i = e === "TO_STORE",
        r = i ? this.storeSkillsDirs : n,
        s = i ? n : this.storeSkillsDirs,
        o = Date.now() + this.storeServingDeadlineMs,
        a = async () => vNk({
          migratedRelativePaths: t,
          servedSkills: await this.primitiveSourceService.getSkillDescriptors(),
          destinationRoots: r,
          sourceRoots: s
        });
      let c = await a();
      for (; !c.ok;) {
        const l = o - Date.now();
        if (l <= 0) return c;
        await this.awaitSkillDescriptorChange(l), c = await a();
      }
      return c;
    }
    awaitSkillDescriptorChange(e) {
      return new Promise(t => {
        const n = new We(),
          i = () => {
            n.dispose(), t();
          };
        n.add(this.primitiveSourceService.onDidChangeSkillDescriptors(i)), n.add(nl(i, e));
      });
    }
    readMarker() {
      return E9m(this.marker.get());
    }
    async writeMarker(e) {
      this.marker.set(e, void 0), await this.storageService.flushStorage(-1);
    }
    async writeDevOverride(e) {
      this.devOverride.set(e, void 0), e || (this.devForcedOffer = !1), await this.storageService.flushStorage(-1), this._onDidChange.fire();
    }
    async clearMarker() {
      await this.writeMarker(null);
    }
    async readStoreSkillsDirs() {
      try {
        return (await this.commandService.executeCommand(rcl)) ?? wLa;
      } catch (e) {
        return this.logService.trace(`Skills migration: could not read the store skills dir: ${llt(e)}`), wLa;
      }
    }
    async writeSkillSyncFlag(e) {
      try {
        const t = await this.userAgentStoreSkillsSyncSettingsService.setEnabled(e);
        return t.status === "resolved" && t.setting.enabled === e;
      } catch (t) {
        return this.logService.warn(`Skills migration: could not set skill sync to ${e}: ${llt(t)}`), !1;
      }
    }
    async copySkills(e) {
      const t = e === "TO_STORE" ? kNk : wNk;
      try {
        return await this.commandService.executeCommand(t);
      } catch (n) {
        this.logService.warn(`Skills migration: the copy loop did not run (direction=${e}): ${llt(n)}`);
        return;
      }
    }
    async confirmStoreSkillsSynced() {
      try {
        return (await this.commandService.executeCommand(CNk)) ?? {
          confirmed: !1,
          reason: "unavailable"
        };
      } catch (e) {
        return this.logService.trace(`Skills migration: the confirming round did not run: ${llt(e)}`), {
          confirmed: !1,
          reason: "unavailable"
        };
      }
    }
    async refreshResolvedSetting() {
      try {
        await this.commandService.executeCommand(scl);
      } catch (e) {
        this.logService.trace(`Skills migration: could not refresh the resolved setting: ${llt(e)}`);
      }
    }
    async trashMigratedSourceSkills(e, t) {
      if (t.length === 0) return;
      const n = e === "TO_STORE" ? TNk : ENk;
      let i;
      try {
        i = await this.commandService.executeCommand(n, {
          relativePaths: t
        });
      } catch (r) {
        this.logService.warn(`Skills migration: the source copies were not trashed (direction=${e}): ${llt(r)}`);
        return;
      }
      if (i !== void 0) {
        i.failedCount > 0 && this.logService.info(`Skills migration: ${i.failedCount} source skill folders were left in place (direction=${e}); they duplicate skills the destination is serving`);
        for (const r of i.moves) try {
          await eLm({
            commandService: this.commandService,
            editorService: this.editorService,
            isGlass: this.workbenchEnvironmentService.isGlass === !0,
            pathService: this.pathService,
            workbenchEnvironmentService: this.workbenchEnvironmentService
          }, r);
        } catch (s) {
          this.logService.warn(`Skills migration: could not move an open skill editor to its new path: ${llt(s)}`);
        }
      }
    }
    async homeSkillsRoot() {
      const e = await this.pathService.userHome();
      return `${qQ(e.fsPath)}/.cursor/skills`;
    }
  };
CLa = re([C(0, ju), C(1, Yo), C(2, Wn), C(3, Xs), C(4, hn), C(5, Gn), C(6, pi), C(7, ql), C(8, wGe), C(9, YAr), C(10, _n), C(11, nr)], CLa);
function llt(e) {
  return e instanceof Error ? e.message : String(e);
}
xi.registerCommand(INk, (e, t) => {
  e.get(Pje).reportCopyProgress(t);
}), xi.registerCommand(xNk, e => e.get(Pje).isCancelled()), xi.registerCommand(ocl, async e => {
  await e.get(Pje).refresh();
}), un(Pje, CLa, 1, 1), Ec(), mne();
import { jsx as Ksn, jsxs as A9m } from "./react-runtime/react/esm-jsx-runtime-production.js";
var MNk = {
    entryRoot: {
      khm7nJ: "glass-nz9w4z glass-1x84wdd glass-15jcrow",
      $$css: !0
    }
  },
  DNk = ["skills", ".cursor/skills", "cloud agents", "agent store", "sync"];
function PNk(e, t) {
  return e.kind !== t.kind ? !1 : e.kind === "progress" && t.kind === "progress" ? e.direction === t.direction && e.doneCount === t.doneCount && e.totalCount === t.totalCount : !0;
}
var LNk = {
  isEqual: PNk
};
function NNk(e, t, n) {
  if (e.status === "resolved") return t.kind === "progress" ? {
    checked: t.direction === "TO_STORE",
    disabled: !0,
    disabledReason: rDt.migrationRunning,
    progress: {
      direction: t.direction,
      doneCount: t.doneCount,
      totalCount: t.totalCount
    }
  } : e.setting.disabledByPrivacyMode ? {
    checked: !1,
    disabled: !0,
    disabledReason: rDt.disabledByPrivacyMode
  } : e.setting.disabledByTeamAdmin ? {
    checked: !1,
    disabled: !0,
    disabledReason: rDt.disabledByTeamAdmin
  } : n ? {
    checked: e.setting.enabled,
    disabled: !1
  } : {
    checked: e.setting.enabled,
    disabled: !0,
    disabledReason: rDt.storeUnavailable
  };
}
function ONk(e) {
  const t = C9m(30),
    {
      trackSettingChange: n
    } = e,
    i = qi(Pje),
    r = qi(YAr);
  let s;
  t[0] !== r ? (s = () => r.getState(), t[0] = r, t[1] = s) : s = t[1];
  const o = s,
    a = zx(r.onDidChangeState, o);
  let c;
  t[2] !== i ? (c = () => i.bannerState(), t[2] = i, t[3] = c) : c = t[3];
  const l = c,
    u = zx(i.onDidChange, l, LNk);
  let h;
  t[4] !== i ? (h = () => i.storeMounted(), t[4] = i, t[5] = h) : h = t[5];
  const p = h,
    g = zx(i.onDidChange, p);
  let f, v;
  t[6] !== i || t[7] !== r ? (f = () => {
    r.ensureLoaded(), i.refresh();
  }, v = [i, r], t[6] = i, t[7] = r, t[8] = f, t[9] = v) : (f = t[8], v = t[9]), oNk(f, v);
  let b;
  t[10] !== i || t[11] !== n ? (b = O => {
    n("skills_sync", "context", O), i.start(O ? "TO_STORE" : "TO_HOME", "settings");
  }, t[10] = i, t[11] = n, t[12] = b) : b = t[12];
  const y = b;
  let w;
  t[13] !== i ? (w = () => {
    i.cancel();
  }, t[13] = i, t[14] = w) : w = t[14];
  const E = w;
  let x;
  t[15] !== u || t[16] !== a || t[17] !== g ? (x = NNk(a, u, g), t[15] = u, t[16] = a, t[17] = g, t[18] = x) : x = t[18];
  const A = x;
  if (A === void 0) return null;
  let M;
  t[19] !== E || t[20] !== A.progress ? (M = A.progress === void 0 ? void 0 : Ksn(FNk, {
    onCancel: E,
    progress: A.progress
  }), t[19] = E, t[20] = A.progress, t[21] = M) : M = t[21];
  let D;
  t[22] !== y || t[23] !== A.checked || t[24] !== A.disabled || t[25] !== A.disabledReason ? (D = Ksn(eM, {
    checked: A.checked,
    disabled: A.disabled,
    disabledReason: A.disabledReason,
    onCheckedChange: y
  }), t[22] = y, t[23] = A.checked, t[24] = A.disabled, t[25] = A.disabledReason, t[26] = D) : D = t[26];
  let L;
  return t[27] !== D || t[28] !== M ? (L = Ksn(to.Entry, {
    description: rDt.description,
    id: Yir,
    label: rDt.label,
    rootStyle: MNk.entryRoot,
    searchAliases: DNk,
    supplemental: M,
    children: D
  }), t[27] = D, t[28] = M, t[29] = L) : L = t[29], L;
}
function FNk(e) {
  const t = C9m(18),
    {
      onCancel: n,
      progress: i
    } = e;
  let r;
  t[0] !== i.doneCount || t[1] !== i.totalCount ? (r = Xme.progressDescription(i.doneCount, i.totalCount), t[0] = i.doneCount, t[1] = i.totalCount, t[2] = r) : r = t[2];
  const s = r;
  let o;
  t[3] !== i.direction ? (o = Xme.progressTitle(i.direction), t[3] = i.direction, t[4] = o) : o = t[4];
  const a = `${o} ${s}`;
  let c;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (c = Ksn(xx, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }), t[5] = c) : c = t[5];
  let l;
  t[6] !== i.direction ? (l = rDt.progressLabel(i.direction), t[6] = i.direction, t[7] = l) : l = t[7];
  const u = `${l} ${s}`;
  let h;
  t[8] !== u ? (h = Ksn($s, {
    color: "secondary",
    size: "sm",
    children: u
  }), t[8] = u, t[9] = h) : h = t[9];
  let p;
  t[10] !== a || t[11] !== h ? (p = A9m("span", {
    "aria-label": a,
    role: "status",
    className: "glass-6s0dn4 glass-78zum5 glass-17d4w8g",
    children: [c, h]
  }), t[10] = a, t[11] = h, t[12] = p) : p = t[12];
  let g;
  t[13] !== n ? (g = Ksn(Sr, {
    onClick: n,
    size: "sm",
    variant: "outline",
    children: Xme.progressCancel
  }), t[13] = n, t[14] = g) : g = t[14];
  let f;
  return t[15] !== p || t[16] !== g ? (f = A9m("span", {
    className: "glass-6s0dn4 glass-78zum5 glass-167g77z",
    children: [p, g]
  }), t[15] = p, t[16] = g, t[17] = f) : f = t[17], f;
}
I();
import { c as BNk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function PL(e, t) {
  const n = BNk(2);
  let i;
  return n[0] !== t ? (i = r => t(r.applicationUserPersistentStorage), n[0] = t, n[1] = i) : i = n[1], FH(e, i);
}
Ec(), kmr();
import { jsx as GFe, jsxs as UNk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $Nk(e) {
  const t = rNk(42),
    {
      isRunEverythingMode: n,
      isAutoRunDisabledByAdmin: i,
      trackSettingChange: r
    } = e,
    s = qi(Co),
    o = qi(HR),
    a = PL(s, jNk),
    c = PL(s, GNk),
    l = PL(s, WNk),
    u = PL(s, HNk),
    [h, p] = w9m(0),
    [g, f] = w9m(),
    v = g?.attempt === h ? g.enabled : g?.enabled ?? a;
  let b;
  t[0] !== a ? (b = () => a, t[0] = a, t[1] = b) : b = t[1];
  const y = Rl(b);
  let w, E;
  t[2] !== o || t[3] !== y || t[4] !== h ? (w = () => {
    const q = h;
    let z = !1;
    return (async () => {
      try {
        const Y = await o.getShouldWebSearchBeEnabled();
        z || f(Z => Z !== void 0 && Z.attempt > q ? Z : {
          attempt: q,
          enabled: Y
        });
      } catch {
        if (!z) {
          const Y = y();
          f(Z => Z !== void 0 && Z.attempt > q ? Z : {
            attempt: q,
            enabled: Y
          });
        }
      }
    })(), () => {
      z = !0;
    };
  }, E = [o, y, h], t[2] = o, t[3] = y, t[4] = h, t[5] = w, t[6] = E) : (w = t[5], E = t[6]), sNk(w, E);
  const x = n || i;
  let A;
  t[7] !== s || t[8] !== r ? (A = q => {
    s.setApplicationUserPersistentStorage("composerState", "isWebSearchToolEnabled3", q), r("web_search_tool_enabled", "context", q), p(z => {
      const Y = z + 1;
      return f({
        attempt: Y,
        enabled: q
      }), Y;
    });
  }, t[7] = s, t[8] = r, t[9] = A) : A = t[9];
  let M;
  t[10] !== v || t[11] !== A ? (M = GFe(to.Entry, {
    description: "Allow Agent to search the web for relevant information",
    label: "Web Search Tool",
    children: GFe(eM, {
      checked: v,
      onCheckedChange: A
    })
  }), t[10] = v, t[11] = A, t[12] = M) : M = t[12];
  let D;
  t[13] !== x || t[14] !== c || t[15] !== v || t[16] !== i || t[17] !== n || t[18] !== s || t[19] !== r ? (D = v ? GFe(to.Entry, {
    description: i ? "Disabled by your team admin." : n ? "Enabled by Run Everything Auto-Run Mode: Agent bypasses approval prompts for tools including Web Search." : "Skip approval dialog; Agent may run web searches automatically",
    label: "Auto-Accept Web Search",
    children: GFe(eM, {
      checked: i ? !1 : n ? !0 : c,
      disabled: x,
      disabledReason: i ? "Disabled by your team admin." : "Enabled by Run Everything Auto-Run Mode.",
      onCheckedChange: q => {
        x || (s.setApplicationUserPersistentStorage("composerState", "autoAcceptWebSearchTool", q), r("auto_accept_web_search", "context", q));
      }
    })
  }) : null, t[13] = x, t[14] = c, t[15] = v, t[16] = i, t[17] = n, t[18] = s, t[19] = r, t[20] = D) : D = t[20];
  let L;
  t[21] !== s || t[22] !== r ? (L = q => {
    s.setApplicationUserPersistentStorage("composerState", "isWebFetchToolEnabled", q), r("web_fetch_tool_enabled", "context", q);
  }, t[21] = s, t[22] = r, t[23] = L) : L = t[23];
  let O;
  t[24] !== L || t[25] !== l ? (O = GFe(to.Entry, {
    description: "Allow Agent to fetch content from URLs",
    label: "Web Fetch Tool",
    children: GFe(eM, {
      checked: l,
      onCheckedChange: L
    })
  }), t[24] = L, t[25] = l, t[26] = O) : O = t[26];
  let F;
  t[27] === Symbol.for("react.memo_cache_sentinel") ? (F = ["mcp", "authentication", "auth", "oauth", "timeout", "wait"], t[27] = F) : F = t[27];
  let H;
  t[28] !== s || t[29] !== r ? (H = q => {
    s.setApplicationUserPersistentStorage("composerState", z => ({
      ...z,
      mcpAuthBlocking: q
    })), r("mcp_auth_blocking", "context", q);
  }, t[28] = s, t[29] = r, t[30] = H) : H = t[30];
  let B;
  t[31] !== u || t[32] !== H ? (B = GFe(to.Entry, {
    description: "Wait indefinitely to authenticate when prompted. When off, skip authentication prompts after 30 seconds.",
    id: KDo,
    label: "Wait for MCP Authentication",
    searchAliases: F,
    children: GFe(eM, {
      checked: u,
      onCheckedChange: H
    })
  }), t[31] = u, t[32] = H, t[33] = B) : B = t[33];
  let G;
  t[34] !== r ? (G = GFe(ONk, {
    trackSettingChange: r
  }), t[34] = r, t[35] = G) : G = t[35];
  let j;
  return t[36] !== B || t[37] !== G || t[38] !== M || t[39] !== D || t[40] !== O ? (j = GFe(Vv, {
    title: "Context and Tools",
    children: UNk(to.Root, {
      accessibleLabel: "Context and Tools",
      children: [M, D, O, B, G]
    })
  }), t[36] = B, t[37] = G, t[38] = M, t[39] = D, t[40] = O, t[41] = j) : j = t[41], j;
}
function HNk(e) {
  return e.composerState.mcpAuthBlocking ?? !0;
}
function WNk(e) {
  return e.composerState.isWebFetchToolEnabled ?? !0;
}
function GNk(e) {
  return e.composerState.autoAcceptWebSearchTool ?? !1;
}
function jNk(e) {
  return e.composerState.isWebSearchToolEnabled3 ?? !0;
}
I(), mi(), xo(), qn(), Na(), sd();
import { c as VNk } from "./react-runtime/react/esm-compiler-runtime-production.js";
V2(), xor(), Rae(), _$e(), I(), mi(), tr(), Na(), Ec();
import { jsx as R9m } from "./react-runtime/react/esm-jsx-runtime-production.js";
var qNk = {
    fullWidthTrailing: {
      kzQI83: "glass-1iyjqo2",
      kmuXW: "glass-s83m0k",
      kCS8Yb: "glass-1l7klhg",
      kjj79g: "glass-1nhvcw1",
      kzqmXN: "glass-h8yej3",
      ks0D6T: "glass-1x1rfll",
      $$css: !0
    }
  },
  zNk = {
    agents: {
      label: "Voice Submit Keywords",
      description: "Custom words that submit a voice prompt. Spaces and punctuation are ignored."
    },
    voice: {
      label: "Submit Keywords",
      description: "Words that send your prompt while you dictate. Voice chats ignore them."
    }
  };
function M9m({
  placement: e,
  settingsWorkspace: t
}) {
  const n = qi(Co),
    i = Ou(t, pi),
    r = mLa(t),
    s = FH(n, c => c.applicationUserPersistentStorage.voiceModeSubmitKeywords ?? ["submit"]),
    {
      label: o,
      description: a
    } = zNk[e];
  return R9m(to.Entry, {
    align: "top",
    description: a,
    label: o,
    searchAliases: ["voice submit keywords"],
    trailingStyle: qNk.fullWidthTrailing,
    children: R9m(TJn, {
      elementName: "keyword",
      elements: s,
      onChange: c => {
        const l = Hva(c);
        l.length < c.length && i.warn("Voice mode submit keywords must be single words without spaces or punctuation; duplicates, spaces, and empty entries are removed automatically"), n.setApplicationUserPersistentStorage("voiceModeSubmitKeywords", l), r("voice_mode_submit_keywords", "voice_mode", `count:${l.length}`);
      },
      placeholder: "e.g., send, submit, cursor"
    })
  });
}
I(), Sn(), Ec();
import { c as TLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as D9m } from "./react-runtime/react/esm-index-production.js";
var KNk = [{
  key: "workspaceFolder",
  target: 6
}, {
  key: "workspace",
  target: 5
}, {
  key: "userRemote",
  target: 4
}, {
  key: "userLocal",
  target: 3
}, {
  key: "application",
  target: 1
}];
function YNk(e) {
  const t = KNk.find(n => e[n.key]?.override !== void 0);
  if (t) return t.target;
  if (e.default?.override !== void 0) return e.userRemote?.value !== void 0 || e.userRemote?.override !== void 0 ? 4 : 3;
}
function zH(e, t, n) {
  const i = P9m();
  return L9m(i, e, t, n);
}
function XNk(e) {
  const t = TLa(3),
    n = P9m();
  let i;
  t[0] !== e || t[1] !== n ? (i = () => n.inspect(e).policyValue, t[0] = e, t[1] = n, t[2] = i) : i = t[2];
  const r = i,
    s = N9m(n, e);
  return D9m(s, r);
}
function P9m() {
  return qi(qt);
}
function ELa(e, t, n, i) {
  const r = Ou(e, qt);
  return L9m(r, t, n, i);
}
function L9m(e, t, n, i) {
  const r = TLa(12);
  let s;
  r[0] !== t || r[1] !== e || r[2] !== n || r[3] !== i ? (s = () => (i ? e.getValue(t, i) : e.getValue(t)) ?? n, r[0] = t, r[1] = e, r[2] = n, r[3] = i, r[4] = s) : s = r[4];
  const o = s,
    a = N9m(e, t),
    c = D9m(a, o);
  let l;
  r[5] !== t || r[6] !== e || r[7] !== i ? (l = p => {
    if (i?.overrideIdentifier) {
      const g = e.inspect(t, i),
        f = YNk(g);
      if (f !== void 0) {
        e.updateValue(t, p, i, f);
        return;
      }
    }
    e.updateValue(t, p, {
      resource: i?.resource
    });
  }, r[5] = t, r[6] = e, r[7] = i, r[8] = l) : l = r[8];
  const u = l;
  let h;
  return r[9] !== u || r[10] !== c ? (h = [c, u], r[9] = u, r[10] = c, r[11] = h) : h = r[11], h;
}
function N9m(e, t) {
  const n = TLa(3);
  let i;
  return n[0] !== t || n[1] !== e ? (i = r => {
    const s = e.onDidChangeConfiguration(o => {
      o.affectsConfiguration(t) && r();
    });
    return () => s.dispose();
  }, n[0] = t, n[1] = e, n[2] = i) : i = n[2], i;
}
uP(), I(), Vn(), Ec();
function ult(e, t) {
  const n = qi(_n);
  return _j(n, e, t);
}
Ec(), Vn();
import { jsx as r3, Fragment as ZNk, jsxs as O9m } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ILa = {
    label: "Steer",
    description: "Steer the agent without stopping it"
  },
  XAr = {
    label: "Interrupt",
    description: "Stop the agent and send the message"
  },
  F9m = {
    queue: "Queue",
    steer: ILa.label,
    "stop-and-send": XAr.label,
    interrupt: XAr.label
  },
  QNk = [{
    value: "steer",
    ...ILa
  }, {
    value: "queue",
    label: "Queue",
    description: "Send after Agent finishes"
  }, {
    value: "stop-and-send",
    ...XAr
  }],
  JNk = [{
    value: "steer",
    ...ILa
  }, {
    value: "interrupt",
    ...XAr
  }];