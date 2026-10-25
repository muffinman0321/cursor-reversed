function HFw({
  autoRun: t
}) {
  const {
    settings: e
  } = t;
  return e.isDisabledByAdmin ? "Run Mode Disabled by Team Admin" : e.isAdminControlled ? e.sandboxingControls?.sandboxing === "enabled" && t.sandboxOptionsVisible ? "Run Mode Controlled by Team Admin (Sandbox Enabled)" : "Run Mode Controlled by Team Admin" : t.permissionsFileConstrainsUnrestrictedMode ? `Run Mode (Enforced by ~/${t.dataFolderName ?? ".cursor"}/permissions.json)` : "Run Mode";
}
function WFw(t) {
  const e = yic(19),
    {
      autoRun: n
    } = t,
    i = Qe(oc);
  let r;
  if (e[0] !== n.dataFolderName || e[1] !== n.displayedMode || e[2] !== n.mcpAllowlistSource || e[3] !== n.permissionsFileApprovalModeSource || e[4] !== n.permissionsFileConstrainsUnrestrictedMode || e[5] !== n.settings.isAdminControlled || e[6] !== n.settings.sandboxingControls?.sandboxing || e[7] !== n.terminalAllowlistSource) {
    const u = [n.permissionsFileApprovalModeSource, n.terminalAllowlistSource, n.mcpAllowlistSource].find(GFw);
    e: {
      if (n.settings.isAdminControlled && u !== void 0) {
        r = `Allowlist controls are set by ${mic(u, n.dataFolderName)}. Dashboard values apply for auto-run fields omitted by that file.`;
        break e;
      }
      if (!n.settings.isAdminControlled && n.permissionsFileConstrainsUnrestrictedMode) {
        r = `Allowlist and approval behavior are set by ${mic(u ?? "userPermissionsFile", n.dataFolderName)}. Run Everything is disabled while that file defines allowlists or a restrictive approvalMode.`;
        break e;
      }
      if (n.settings.isAdminControlled && n.settings.sandboxingControls?.sandboxing === "disabled") {
        r = "Sandboxing is disabled by your admin.";
        break e;
      }
      let d;
      e[9] !== n.displayedMode ? (d = gFw(n.displayedMode), e[9] = n.displayedMode, e[10] = d) : d = e[10], r = d;
    }
    e[0] = n.dataFolderName, e[1] = n.displayedMode, e[2] = n.mcpAllowlistSource, e[3] = n.permissionsFileApprovalModeSource, e[4] = n.permissionsFileConstrainsUnrestrictedMode, e[5] = n.settings.isAdminControlled, e[6] = n.settings.sandboxingControls?.sandboxing, e[7] = n.terminalAllowlistSource, e[8] = r;
  } else r = e[8];
  const s = r;
  let o;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (o = ore("span", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: bDv
  }), e[11] = o) : o = e[11];
  let a;
  e[12] !== s ? (a = s.length > 0 ? ore("span", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: s
  }) : null, e[12] = s, e[13] = a) : a = e[13];
  let l;
  e[14] !== i ? (l = ore("span", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: ore("a", {
      className: "glass-1wd3ewq glass-eztc46 glass-7tzsy9 glass-ujl8zx glass-rys4gj glass-1ypdohk glass-1k57tk5 glass-4xl6zf glass-1t137rt glass-9v5kkp glass-1uczgqu glass-8w47nc glass-1hl8ikr",
      href: gic,
      onClick: u => {
        u.preventDefault(), i.open(gic, {
          openExternal: !0
        });
      },
      rel: "noopener noreferrer",
      target: "_blank",
      children: "Learn more"
    })
  }), e[14] = i, e[15] = l) : l = e[15];
  let c;
  return e[16] !== a || e[17] !== l ? (c = Sic("span", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [o, a, l]
  }), e[16] = a, e[17] = l, e[18] = c) : c = e[18], c;
}
function GFw(t) {
  return t !== void 0 && t !== "dashboard" && t !== "ide";
}
function qFw(t) {
  const {
      settings: e,
      modeAvailability: n,
      sandboxOptionsVisible: i
    } = t,
    r = a => {
      switch (a) {
        case Yg.ASK_EVERY_TIME:
          return e.isAdminControlled || e.isDisabledByAdmin;
        case Yg.YOLO:
          return !n.canUseYoloMode;
        case Yg.YOLO_WITH_SANDBOX:
          return !n.canUseSandboxYoloMode;
        case Yg.SMART_AUTO:
          return !n.canUseSmartAutoMode;
        case Yg.SMART_AUTO_WITH_SANDBOX:
          return !n.canUseSandboxSmartAutoMode;
        case Yg.FULL_YOLO:
          return !n.canUseRunEverythingMode;
        default:
          return a;
      }
    },
    s = a => ({
      value: a,
      label: fFw(a, i),
      disabled: r(a)
    }),
    o = [];
  return t.displayedMode === Yg.ASK_EVERY_TIME && o.push(s(Yg.ASK_EVERY_TIME)), UFw({
    isAdminControlled: e.isAdminControlled,
    sandboxOptionsVisible: i
  }) && o.push(s(Yg.YOLO)), i && o.push(s(Yg.YOLO_WITH_SANDBOX)), o.push(s(gOf({
    enableSmartAuto: !e.isAdminControlled || e.enableSmartAuto,
    canUseSmartAutoMode: n.canUseSmartAutoMode,
    canUseSandboxSmartAutoMode: n.canUseSandboxSmartAutoMode
  }) ?? (i ? Yg.SMART_AUTO_WITH_SANDBOX : Yg.SMART_AUTO))), o.push(s(Yg.FULL_YOLO)), o;
}
var xDv,
  zFw = L({
    "agents-auto-run-section.react.js"() {
      "use strict";

      E(), Rt(), VJ(), wu(), Qhs(), x$(), UO(), vYt(), NFw(), mDv(), h9i(), FFw(), pN(), Nc(), kc(), er(), xDv = {
        runModeControl: {
          ks0D6T: "glass-1x1rfll",
          $$css: !0
        }
      };
    }
  });
function VFw(t) {
  return t === "MIGRATION_RUNNING" || t === "MIGRATION_DONE" || t === "BANNER_DISMISSED";
}
function KFw(t) {
  return t === "TO_STORE" || t === "TO_HOME";
}
function aDs(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function ADv(t) {
  if (typeof t != "object" || t === null) return;
  const e = t;
  if (!VFw(e.status) || !KFw(e.direction) || typeof e.storeSourceId != "string" || e.status === "MIGRATION_RUNNING" && e.storeSourceId === "" || !aDs(e.startedAtMs) || !aDs(e.copiedCount) || !aDs(e.totalCount) || !aDs(e.attempts)) return;
  const n = typeof e.lastCode == "string" ? e.lastCode : void 0;
  return {
    status: e.status,
    direction: e.direction,
    storeSourceId: e.storeSourceId,
    startedAtMs: e.startedAtMs,
    copiedCount: e.copiedCount,
    totalCount: e.totalCount,
    attempts: e.attempts,
    ...(n !== void 0 ? {
      lastCode: n
    } : {})
  };
}
function YFw(t) {
  return ADv(t)?.status ?? "NO_MIGRATION";
}
function XFw(t) {
  const {
    bannerRunStartedAtMs: e,
    devForcedOffer: n,
    marker: i,
    pendingRun: r,
    storeAvailable: s,
    storeSourceId: o
  } = t;
  if (r !== void 0) return {
    kind: "progress",
    direction: r.direction,
    doneCount: 0,
    totalCount: 0,
    startedFromBanner: r.fromBanner
  };
  if (!s || o === void 0) return g9i;
  if (i !== void 0) {
    if (i.status !== "MIGRATION_RUNNING") return g9i;
    if (i.storeSourceId === o) return {
      kind: "progress",
      direction: i.direction,
      doneCount: i.copiedCount,
      totalCount: i.totalCount,
      startedFromBanner: e !== void 0 && i.startedAtMs === e
    };
  }
  const a = n ? RDv : t.account;
  return a === void 0 || a.disabledByTeamAdmin || a.syncEnabled ? g9i : {
    kind: "offer"
  };
}
function QFw(t) {
  const {
    marker: e,
    storeSourceId: n
  } = t;
  return e === void 0 || n === void 0 || e.storeSourceId !== n || e.status !== "MIGRATION_RUNNING" ? !1 : e.attempts < kic;
}
function ZFw(t) {
  const {
      direction: e,
      nowMs: n,
      resuming: i,
      storeSourceId: r,
      totalCount: s
    } = t,
    o = i !== void 0 && i.storeSourceId === r && i.direction === e && i.status === "MIGRATION_RUNNING";
  return {
    status: "MIGRATION_RUNNING",
    direction: e,
    storeSourceId: r,
    startedAtMs: o ? i.startedAtMs : n,
    copiedCount: o ? i.copiedCount : 0,
    totalCount: o ? Math.max(i.totalCount, s) : s,
    attempts: (o ? i.attempts : 0) + 1
  };
}
function JFw(t) {
  const {
    nowMs: e,
    previous: n,
    storeSourceId: i
  } = t;
  return n !== void 0 ? {
    ...n,
    status: "BANNER_DISMISSED"
  } : {
    status: "BANNER_DISMISSED",
    direction: "TO_STORE",
    storeSourceId: i ?? "",
    startedAtMs: e,
    copiedCount: 0,
    totalCount: 0,
    attempts: 0
  };
}
function e4w(t, e) {
  const n = _ce(e),
    i = _ce(t);
  if (n === "" || i === n) return;
  const r = `${n}/`;
  if (!i.startsWith(r)) return;
  const s = i.slice(r.length);
  return s === "" || s.split("/").includes("..") ? void 0 : s;
}
function t4w(t) {
  const e = _ce(t),
    n = e.lastIndexOf("/");
  return n <= 0 ? e : e.slice(0, n);
}
function n4w(t) {
  const {
      destinationRoots: e,
      migratedRelativePaths: n,
      servedSkills: i,
      sourceRoots: r
    } = t,
    s = new Map(),
    o = new Map(),
    a = (d, h, p) => {
      for (const f of h) {
        const g = e4w(d, f);
        if (g !== void 0) return p.set(g, (p.get(g) ?? 0) + 1), !0;
      }
      return !1;
    };
  for (const d of i) {
    const h = t4w(d.filePath);
    a(h, e, s) || a(h, r, o);
  }
  let l = 0,
    c = 0,
    u = 0;
  for (const d of n) {
    const h = s.get(d) ?? 0,
      p = o.get(d) ?? 0;
    h + p === 0 ? l++ : h === 0 ? c++ : h + p > 1 && u++;
  }
  return u > 0 ? {
    ok: !1,
    reason: "duplicated",
    count: u
  } : c > 0 ? {
    ok: !1,
    reason: "not-in-destination",
    count: c
  } : l > 0 ? {
    ok: !1,
    reason: "missing",
    count: l
  } : {
    ok: !0
  };
}
var kic,
  g9i,
  RDv,
  PDv,
  zye,
  i2t,
  lDs = L({
    "skillMigration.js"() {
      "use strict";

      E(), ba(), UO(), E6n(), kic = 5, g9i = {
        kind: "hidden"
      }, RDv = {
        syncEnabled: !1,
        disabledByTeamAdmin: !1
      }, PDv = `command:${hP}?${encodeURIComponent(JSON.stringify({
        openTab: "chat",
        idToScrollTo: jds
      }))}`, zye = {
        offerTitle: "Use your skills with Cloud Agents",
        offerDescription: "Sync your local skills to use them with Cloud Agents. Any changes will update automatically.",
        offerAction: "Sync",
        offerDismiss: "Not now",
        progressTitle: t => t === "TO_STORE" ? "Syncing your skills\u2026" : "Moving your skills back to this machine\u2026",
        progressCancel: "Cancel",
        progressDescription: (t, e) => `${t} of ${e}`,
        syncedToastMessage: `Skills synced. Manage setting [here](${PDv})`,
        notReady: "Cursor can't sync your skills right now. Try again in a moment.",
        ariaLabel: "Use your skills with Cloud Agents"
      }, i2t = {
        label: "Sync Skills for Cloud Agents",
        description: "Cursor syncs your local skills so they can be used with Cloud Agents. Turn this off to disable syncing.",
        disabledByTeamAdmin: "Disabled by your team admin.",
        disabledByPrivacyMode: "Unavailable under your privacy mode, which keeps your code off Cursor\u2019s servers.",
        storeUnavailable: "Cursor is still starting up. Try again in a moment.",
        migrationRunning: "Moving your skills. This takes a moment.",
        progressLabel: t => t === "TO_STORE" ? "Syncing" : "Restoring"
      };
    }
  });
function i4w(t) {
  return {
    status: "resolved",
    setting: {
      enabled: t.enabled,
      disabledByTeamAdmin: t.disabledByTeamAdmin,
      disabledByPrivacyMode: t.disabledByPrivacyMode
    }
  };
}
function r4w(t, e) {
  return t.status !== e.status ? !1 : t.status !== "resolved" || e.status !== "resolved" ? !0 : t.setting.enabled === e.setting.enabled && t.setting.disabledByTeamAdmin === e.setting.disabledByTeamAdmin && t.setting.disabledByPrivacyMode === e.setting.disabledByPrivacyMode;
}
var MDv,
  wic,
  Cic,
  v9i,
  cDs,
  uDs = L({
    "userAgentStoreSkillsSyncSettingsService.js"() {
      "use strict";

      E(), bi(), qt(), Ve(), Kg(), Un(), kt(), Rs(), CF(), bs(), MDv = "private_skills_user_store", wic = {
        status: "loading"
      }, Cic = {
        status: "unavailable"
      }, v9i = gl("userAgentStoreSkillsSyncSettingsService"), cDs = class extends at {
        constructor(t, e, n) {
          super(), this.cursorAuthenticationService = t, this.experimentService = e, this.experimentRefreshService = n, this._onDidChangeState = this._register(new Ze()), this.onDidChangeState = this._onDidChangeState.event, this._state = wic, this._fetch = this._register(new hJ()), this._wasRequested = !1;
          const i = r => this._resetForIdentityChange(r);
          this.cursorAuthenticationService.addLoginChangedListener(i), this._register(On(() => this.cursorAuthenticationService.removeLoginChangedListener(i))), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => this._resetForIdentityChange(this.cursorAuthenticationService.isAuthenticated())));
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
        async setEnabled(t) {
          return await (await this.cursorAuthenticationService.dashboardClient()).updateUserAgentStoreSkillsSettings({
            enabled: t
          }), await this.refresh();
        }
        _resetForIdentityChange(t) {
          this._fetch.invalidate(), this._setState(wic), t && this._wasRequested && this._fetchState();
        }
        async _fetchState() {
          this._wasRequested = !0;
          try {
            return await this._fetch.run(async t => {
              try {
                if (await this.experimentRefreshService.whenStartupRefreshComplete(), await this.experimentRefreshService.whenAuthChangeRefreshComplete(), t.throwIfStale(), !this.experimentService.checkFeatureGate(MDv, {
                  disableExposureLog: !1
                })) return this._setState(Cic), this._state;
                const n = await (await this.cursorAuthenticationService.dashboardClient()).getEffectiveUserAgentStoreSkillsSettings({});
                t.throwIfStale();
                const i = i4w(n);
                return this._setState(i), i;
              } catch (e) {
                throw t.throwIfStale(), e;
              }
            });
          } catch (t) {
            return Ra(t) ? this._state : (this._setState(Cic), this._state);
          }
        }
        _setState(t) {
          r4w(this._state, t) || (this._state = t, this._onDidChangeState.fire(t));
        }
      }, cDs = Ae([F(0, ts), F(1, Pr), F(2, AO)], cDs), Cn(v9i, cDs, 1, 1);
    }
  }),
  DDv,
  NDv,
  LDv,
  ODv,
  FDv,
  BDv,
  UDv,
  s4w = L({
    "skillMigrationCommands.js"() {
      "use strict";

      E(), _a(), _a(), DDv = "cursor.skillStore.copySkillsToStore", NDv = "cursor.skillStore.copySkillsFromStore", LDv = "cursor.skillStore.confirmStoreSkillsSynced", ODv = "cursor.skillStore.trashMigratedHomeSkills", FDv = "cursor.skillStore.trashMigratedStoreSkills", BDv = "cursor.skillStore.reportMigrationProgress", UDv = "cursor.skillStore.isMigrationCancelled";
    }
  });
function r2t(t) {
  return t instanceof Error ? t.message : String(t);
}
var UDe,
  dDs,
  jDv,
  $Dv,
  hDs,
  pDs = L({
    "skillMigrationService.js"() {
      "use strict";

      E(), _a(), Kg(), Xn(), qt(), Ve(), Qc(), ds(), Un(), kt(), Xi(), Gs(), wu(), er(), Ss(), jc(), uDs(), Rs(), LJt(), $o(), ao(), sh(), rMv(), E6n(), lDs(), s4w(), aMv(), UDe = gl("skillMigrationService"), dDs = [], jDv = 3e4, $Dv = 3e4, hDs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(), this.aiService = t, this.analyticsService = e, this.commandService = n, this.cursorAuthenticationService = i, this.editorService = r, this.logService = s, this.notificationService = o, this.pathService = a, this.primitiveSourceService = l, this.userAgentStoreSkillsSyncSettingsService = c, this.storageService = u, this.workbenchEnvironmentService = d, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.devForcedOffer = !1, this.run = this._register(new hJ()), this.syncSetting = {
            status: "loading"
          }, this.storeSkillsDirs = dDs, this.cancelRequested = !1, this.bannerShownReported = !1, this.storeServingDeadlineMs = jDv, this.storeMountedDeadlineMs = $Dv, this.marker = this._register(tp(this.storageService, "userAgentStoreSkillsMigration")), this.devOverride = this._register(tp(this.storageService, "userAgentStoreSkillsMigrationDevOverride")), this.devForcedOffer = this.devOverride.get() === !0, this._register(Rve(this.marker, () => this._onDidChange.fire())), this._register(this.userAgentStoreSkillsSyncSettingsService.onDidChangeState(h => {
            this.syncSetting = h, this._onDidChange.fire();
          }));
        }
        bannerState() {
          return XFw({
            account: this.accountState(),
            storeAvailable: oMv({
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
          const [t, e] = await Promise.all([this.readStoreSkillsDirs(), this.userAgentStoreSkillsSyncSettingsService.ensureLoaded()]);
          this.storeSkillsDirs = t, this.syncSetting = e, this._onDidChange.fire();
        }
        reportBannerShown() {
          this.bannerShownReported || (this.bannerShownReported = !0, this.analyticsService.trackEvent("skill_migration.banner_shown"));
        }
        async start(t, e) {
          e === "banner" && this.analyticsService.trackEvent("skill_migration.banner_action", {
            action: "sync"
          }), await this.run.run(async () => {
            this.cancelRequested = !1, this.pendingRun = {
              direction: t,
              fromBanner: e === "banner"
            }, this._onDidChange.fire();
            let n;
            try {
              n = await this.awaitStoreMounted();
            } finally {
              this.pendingRun = void 0;
            }
            if (n === void 0) {
              this._onDidChange.fire(), this.cancelRequested || this.notificationService.notify({
                severity: ii.Info,
                message: zye.notReady
              });
              return;
            }
            await this.migrate(t, n, "start", e);
          });
        }
        async awaitStoreMounted() {
          const t = Date.now() + this.storeMountedDeadlineMs,
            e = async () => (await this.refresh(), this.storeSkillsDirs[0]);
          let n = await e();
          for (; n === void 0;) {
            if (this.cancelRequested) return;
            const i = t - Date.now();
            if (i <= 0) return;
            await this.awaitStoreChange(i), n = await e();
          }
          return n;
        }
        awaitStoreChange(t) {
          return new Promise(e => {
            const n = new Pt(),
              i = () => {
                n.dispose(), e();
              };
            n.add(this.onDidChange(i)), n.add($l(i, t));
          });
        }
        async dismissBanner() {
          this.analyticsService.trackEvent("skill_migration.banner_action", {
            action: "not_now"
          }), await this.writeMarker(JFw({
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
          const t = this.readMarker();
          t === void 0 || t.status !== "MIGRATION_RUNNING" || (await this.clearMarker());
        }
        async resumeFromStoredStatus() {
          await this.refresh();
          const t = this.readMarker();
          if (t?.status === "MIGRATION_DONE") {
            await this.reassertSyncAfterMigration(t.direction);
            return;
          }
          const e = this.storeSkillsDirs[0];
          if (!QFw({
            marker: t,
            storeSourceId: e
          })) {
            t?.status === "MIGRATION_RUNNING" && t.attempts >= kic && this.logService.info(`Skills migration: not resuming, attempt cap reached (lastCode=${t.lastCode ?? "none"})`);
            return;
          }
          const n = e ?? "",
            i = t?.direction ?? "TO_STORE";
          await this.run.run(async () => {
            this.cancelRequested = !1, await this.migrate(i, n, "resume", void 0);
          });
        }
        async reassertSyncAfterMigration(t) {
          if (this.syncSetting.status !== "resolved") return;
          const e = t === "TO_STORE";
          if (this.syncSetting.setting.enabled === e || e && this.syncSetting.setting.disabledByTeamAdmin) return;
          let n;
          try {
            n = await this.userAgentStoreSkillsSyncSettingsService.setEnabled(e);
          } catch (i) {
            this.logService.warn(`Skills migration: could not restore skill sync to ${e} after a finished migration: ${r2t(i)}`);
            return;
          }
          if (n.status === "resolved" && n.setting.enabled === e) {
            await this.refreshResolvedSetting();
            return;
          }
          this.logService.warn(`Skills migration: the server declined to set skill sync to ${e}, so this machine will try again next launch`);
        }
        reportCopyProgress(t) {
          const e = this.readMarker();
          e?.status === "MIGRATION_RUNNING" && this.marker.set({
            ...e,
            copiedCount: t.done,
            totalCount: t.total
          }, void 0);
        }
        isCancelled() {
          return this.cancelRequested;
        }
        async migrate(t, e, n, i) {
          const r = this.readMarker();
          let s = ZFw({
            direction: t,
            storeSourceId: e,
            nowMs: Date.now(),
            totalCount: r?.totalCount ?? 0,
            resuming: n === "resume" ? r : void 0
          });
          i === "banner" && (this.bannerRunStartedAtMs = s.startedAtMs), await this.writeMarker(s);
          const o = await this.copySkills(t);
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
        async cutover(t, e, n) {
          const i = t.direction === "TO_STORE";
          if (this.cancelRequested) {
            await this.clearMarker();
            return;
          }
          if (i) {
            const s = await this.confirmStoreSkillsSynced();
            if (!s.confirmed) {
              await this.writeMarker({
                ...t,
                lastCode: s.reason ?? "not-synced"
              });
              return;
            }
          }
          if (!(await this.writeSkillSyncFlag(i))) {
            await this.writeMarker({
              ...t,
              lastCode: "flag-write-failed"
            });
            return;
          }
          await this.refreshResolvedSetting();
          const r = await this.awaitDestinationServingMigratedSkills(t.direction, e);
          if (!r.ok) {
            this.logService.warn(`Skills migration: the destination is not serving the migrated skills yet (direction=${t.direction} reason=${r.reason} count=${r.count}); leaving every source copy in place`), await this.writeMarker({
              ...t,
              lastCode: r.reason
            });
            return;
          }
          if (this.cancelRequested) {
            await this.clearMarker();
            return;
          }
          await this.trashMigratedSourceSkills(t.direction, e), await this.writeMarker({
            ...t,
            status: "MIGRATION_DONE"
          }), await this.writeDevOverride(!1), i && n === "start" && this.notificationService.notify({
            severity: ii.Success,
            message: zye.syncedToastMessage,
            toastDurationMs: 8e3,
            closeNotificationOnToastDismiss: !0
          });
        }
        async awaitDestinationServingMigratedSkills(t, e) {
          const n = [await this.homeSkillsRoot()],
            i = t === "TO_STORE",
            r = i ? this.storeSkillsDirs : n,
            s = i ? n : this.storeSkillsDirs,
            o = Date.now() + this.storeServingDeadlineMs,
            a = async () => n4w({
              migratedRelativePaths: e,
              servedSkills: await this.primitiveSourceService.getSkillDescriptors(),
              destinationRoots: r,
              sourceRoots: s
            });
          let l = await a();
          for (; !l.ok;) {
            const c = o - Date.now();
            if (c <= 0) return l;
            await this.awaitSkillDescriptorChange(c), l = await a();
          }
          return l;
        }
        awaitSkillDescriptorChange(t) {
          return new Promise(e => {
            const n = new Pt(),
              i = () => {
                n.dispose(), e();
              };
            n.add(this.primitiveSourceService.onDidChangeSkillDescriptors(i)), n.add($l(i, t));
          });
        }
        readMarker() {
          return ADv(this.marker.get());
        }
        async writeMarker(t) {
          this.marker.set(t, void 0), await this.storageService.flushStorage(-1);
        }
        async writeDevOverride(t) {
          this.devOverride.set(t, void 0), t || (this.devForcedOffer = !1), await this.storageService.flushStorage(-1), this._onDidChange.fire();
        }
        async clearMarker() {
          await this.writeMarker(null);
        }
        async readStoreSkillsDirs() {
          try {
            return (await this.commandService.executeCommand(dNo)) ?? dDs;
          } catch (t) {
            return this.logService.trace(`Skills migration: could not read the store skills dir: ${r2t(t)}`), dDs;
          }
        }
        async writeSkillSyncFlag(t) {
          try {
            const e = await this.userAgentStoreSkillsSyncSettingsService.setEnabled(t);
            return e.status === "resolved" && e.setting.enabled === t;
          } catch (e) {
            return this.logService.warn(`Skills migration: could not set skill sync to ${t}: ${r2t(e)}`), !1;
          }
        }
        async copySkills(t) {
          const e = t === "TO_STORE" ? DDv : NDv;
          try {
            return await this.commandService.executeCommand(e);
          } catch (n) {
            this.logService.warn(`Skills migration: the copy loop did not run (direction=${t}): ${r2t(n)}`);
            return;
          }
        }
        async confirmStoreSkillsSynced() {
          try {
            return (await this.commandService.executeCommand(LDv)) ?? {
              confirmed: !1,
              reason: "unavailable"
            };
          } catch (t) {
            return this.logService.trace(`Skills migration: the confirming round did not run: ${r2t(t)}`), {
              confirmed: !1,
              reason: "unavailable"
            };
          }
        }
        async refreshResolvedSetting() {
          try {
            await this.commandService.executeCommand(sbd);
          } catch (t) {
            this.logService.trace(`Skills migration: could not refresh the resolved setting: ${r2t(t)}`);
          }
        }
        async trashMigratedSourceSkills(t, e) {
          if (e.length === 0) return;
          const n = t === "TO_STORE" ? ODv : FDv;
          let i;
          try {
            i = await this.commandService.executeCommand(n, {
              relativePaths: e
            });
          } catch (r) {
            this.logService.warn(`Skills migration: the source copies were not trashed (direction=${t}): ${r2t(r)}`);
            return;
          }
          if (i !== void 0) {
            i.failedCount > 0 && this.logService.info(`Skills migration: ${i.failedCount} source skill folders were left in place (direction=${t}); they duplicate skills the destination is serving`);
            for (const r of i.moves) try {
              await iMv({
                commandService: this.commandService,
                editorService: this.editorService,
                isGlass: this.workbenchEnvironmentService.isGlass === !0,
                pathService: this.pathService,
                workbenchEnvironmentService: this.workbenchEnvironmentService
              }, r);
            } catch (s) {
              this.logService.warn(`Skills migration: could not move an open skill editor to its new path: ${r2t(s)}`);
            }
          }
        }
        async homeSkillsRoot() {
          const t = await this.pathService.userHome();
          return `${_ce(t.fsPath)}/.cursor/skills`;
        }
      }, hDs = Ae([F(0, Ql), F(1, Zr), F(2, sr), F(3, ts), F(4, mr), F(5, Ni), F(6, $r), F(7, yd), F(8, WKe), F(9, v9i), F(10, yi), F(11, cs)], hDs), us.registerCommand(BDv, (t, e) => {
        t.get(UDe).reportCopyProgress(e);
      }), us.registerCommand(UDv, t => t.get(UDe).isCancelled()), us.registerCommand(obd, async t => {
        await t.get(UDe).refresh();
      }), Cn(UDe, hDs, 1, 1);
    }
  });
import { c as HDv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as o4w } from "./react-runtime/react/esm-index-production.js";
import { jsx as M6n, jsxs as WDv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function a4w(t, e) {
  return t.kind !== e.kind ? !1 : t.kind === "progress" && e.kind === "progress" ? t.direction === e.direction && t.doneCount === e.doneCount && t.totalCount === e.totalCount : !0;
}
function l4w(t, e, n) {
  if (t.status === "resolved") return e.kind === "progress" ? {
    checked: e.direction === "TO_STORE",
    disabled: !0,
    disabledReason: i2t.migrationRunning,
    progress: {
      direction: e.direction,
      doneCount: e.doneCount,
      totalCount: e.totalCount
    }
  } : t.setting.disabledByPrivacyMode ? {
    checked: !1,
    disabled: !0,
    disabledReason: i2t.disabledByPrivacyMode
  } : t.setting.disabledByTeamAdmin ? {
    checked: !1,
    disabled: !0,
    disabledReason: i2t.disabledByTeamAdmin
  } : n ? {
    checked: t.setting.enabled,
    disabled: !1
  } : {
    checked: t.setting.enabled,
    disabled: !0,
    disabledReason: i2t.storeUnavailable
  };
}
function c4w(t) {
  const e = HDv(30),
    {
      trackSettingChange: n
    } = t,
    i = Qe(UDe),
    r = Qe(v9i);
  let s;
  e[0] !== r ? (s = () => r.getState(), e[0] = r, e[1] = s) : s = e[1];
  const o = s,
    a = Lp(r.onDidChangeState, o);
  let l;
  e[2] !== i ? (l = () => i.bannerState(), e[2] = i, e[3] = l) : l = e[3];
  const c = l,
    u = Lp(i.onDidChange, c, zDv);
  let d;
  e[4] !== i ? (d = () => i.storeMounted(), e[4] = i, e[5] = d) : d = e[5];
  const h = d,
    p = Lp(i.onDidChange, h);
  let f, g;
  e[6] !== i || e[7] !== r ? (f = () => {
    r.ensureLoaded(), i.refresh();
  }, g = [i, r], e[6] = i, e[7] = r, e[8] = f, e[9] = g) : (f = e[8], g = e[9]), o4w(f, g);
  let _;
  e[10] !== i || e[11] !== n ? (_ = P => {
    n("skills_sync", "context", P), i.start(P ? "TO_STORE" : "TO_HOME", "settings");
  }, e[10] = i, e[11] = n, e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] !== i ? (y = () => {
    i.cancel();
  }, e[13] = i, e[14] = y) : y = e[14];
  const S = y;
  let k;
  e[15] !== u || e[16] !== a || e[17] !== p ? (k = l4w(a, u, p), e[15] = u, e[16] = a, e[17] = p, e[18] = k) : k = e[18];
  const w = k;
  if (w === void 0) return null;
  let T;
  e[19] !== S || e[20] !== w.progress ? (T = w.progress === void 0 ? void 0 : M6n(u4w, {
    onCancel: S,
    progress: w.progress
  }), e[19] = S, e[20] = w.progress, e[21] = T) : T = e[21];
  let I;
  e[22] !== b || e[23] !== w.checked || e[24] !== w.disabled || e[25] !== w.disabledReason ? (I = M6n(GA, {
    checked: w.checked,
    disabled: w.disabled,
    disabledReason: w.disabledReason,
    onCheckedChange: b
  }), e[22] = b, e[23] = w.checked, e[24] = w.disabled, e[25] = w.disabledReason, e[26] = I) : I = e[26];
  let A;
  return e[27] !== I || e[28] !== T ? (A = M6n(Ys.Entry, {
    description: i2t.description,
    id: jds,
    label: i2t.label,
    rootStyle: GDv.entryRoot,
    searchAliases: qDv,
    supplemental: T,
    children: I
  }), e[27] = I, e[28] = T, e[29] = A) : A = e[29], A;
}
function u4w(t) {
  const e = HDv(18),
    {
      onCancel: n,
      progress: i
    } = t;
  let r;
  e[0] !== i.doneCount || e[1] !== i.totalCount ? (r = zye.progressDescription(i.doneCount, i.totalCount), e[0] = i.doneCount, e[1] = i.totalCount, e[2] = r) : r = e[2];
  const s = r;
  let o;
  e[3] !== i.direction ? (o = zye.progressTitle(i.direction), e[3] = i.direction, e[4] = o) : o = e[4];
  const a = `${o} ${s}`;
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = M6n(Ig, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }), e[5] = l) : l = e[5];
  let c;
  e[6] !== i.direction ? (c = i2t.progressLabel(i.direction), e[6] = i.direction, e[7] = c) : c = e[7];
  const u = `${c} ${s}`;
  let d;
  e[8] !== u ? (d = M6n(Jt, {
    color: "secondary",
    size: "sm",
    children: u
  }), e[8] = u, e[9] = d) : d = e[9];
  let h;
  e[10] !== a || e[11] !== d ? (h = WDv("span", {
    "aria-label": a,
    role: "status",
    className: "glass-6s0dn4 glass-78zum5 glass-17d4w8g",
    children: [l, d]
  }), e[10] = a, e[11] = d, e[12] = h) : h = e[12];
  let p;
  e[13] !== n ? (p = M6n(Fn, {
    onClick: n,
    size: "sm",
    variant: "outline",
    children: zye.progressCancel
  }), e[13] = n, e[14] = p) : p = e[14];
  let f;
  return e[15] !== h || e[16] !== p ? (f = WDv("span", {
    className: "glass-6s0dn4 glass-78zum5 glass-167g77z",
    children: [h, p]
  }), e[15] = h, e[16] = p, e[17] = f) : f = e[17], f;
}
var GDv,
  qDv,
  zDv,
  d4w = L({
    "agents-skills-sync-entry.react.js"() {
      "use strict";

      E(), Rt(), UO(), lDs(), pDs(), uDs(), ZKe(), Nc(), vme(), GDv = {
        entryRoot: {
          khm7nJ: "glass-nz9w4z glass-1x84wdd glass-15jcrow",
          $$css: !0
        }
      }, qDv = ["skills", ".cursor/skills", "cloud agents", "agent store", "sync"], zDv = {
        isEqual: a4w
      };
    }
  });
import { c as h4w } from "./react-runtime/react/esm-compiler-runtime-production.js";
function t6(t, e) {
  const n = h4w(2);
  let i;
  return n[0] !== e ? (i = r => e(r.applicationUserPersistentStorage), n[0] = e, n[1] = i) : i = n[1], zl(t, i);
}
var jDe = L({
  "use-reactive-storage.react.js"() {
    "use strict";

    E(), p5();
  }
});
import { c as p4w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as m4w, useState as VDv } from "./react-runtime/react/esm-index-production.js";
import { jsx as JKe, jsxs as f4w } from "./react-runtime/react/esm-jsx-runtime-production.js";