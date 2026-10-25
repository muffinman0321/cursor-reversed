var cOs,
  uOs,
  dOs,
  Vuc,
  ozv,
  azv,
  lzv,
  czv,
  Kuc,
  Yuc,
  hOs,
  Gme = L({
    "glass-workspaces-service.js"() {
      "use strict";

      E(), JG(), Ng(), Ve(), Sn(), Un(), S_(), Sd(), ul(), O_(), APi(), vb(), i1(), gv(), Ug(), zd(), Ale(), Bh(), F_(), HX(), BBe(), vBe(), eee(), mm(), dEe(), ire(), Cu(), fu(), h7i(), ire(), cOs = Uh.ADDITIONAL_PROJECTS, uOs = Uh.REMOVED_PROJECTS, dOs = Uh.REMOVED_RECENT_PROJECTS, Vuc = Ko.object({}).catchall(Ko.unknown()), ozv = Ko.union([Ko.object({
        id: Ko.string(),
        uri: Vuc
      }), Ko.object({
        id: Ko.string(),
        configPath: Vuc
      }), Ko.object({
        id: Ko.string()
      })]), azv = Ko.object({
        type: Ko.literal("workspace"),
        id: Ko.string(),
        name: Ko.string(),
        lastUsedAt: Ko.number().finite().optional(),
        remoteAuthority: Ko.string().optional(),
        repoUrls: Ko.array(Ko.string()).optional(),
        displayPath: Ko.string().optional(),
        workspaceIdentifier: ozv
      }), lzv = Ko.object({
        type: Ko.literal("repo"),
        id: Ko.string(),
        name: Ko.string(),
        lastUsedAt: Ko.number().finite().optional(),
        repoUrls: Ko.array(Ko.string()).min(1),
        scope: Ko.string().optional()
      }), czv = Ko.discriminatedUnion("type", [azv, lzv]), Kuc = "repo", Yuc = "cloud", hOs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this._workspacesService = t, this._workspaceMetadataService = e, this._storageService = n, this._logService = i, this._agentRepositoryService = r, this._workspaceCollectionService = s, this._glassActiveWorkspaceService = o, this._glassActiveAgentService = a, this._windowIdentityService = l, this._recentlyOpenedWorkspaceProjects = new aa([]), this.recentlyOpenedWorkspaceProjects = this._recentlyOpenedWorkspaceProjects, this._refreshGeneration = 0, this._sidebarProjects = new aa(this._readStoredProjects()), this.sidebarProjects = this._sidebarProjects, this._removedProjects = new aa(this._readRemovedProjects()), this.removedProjects = this._removedProjects, this._removedRecentProjects = new aa(this._readRemovedRecentProjects()), this.removedRecentProjects = this._removedRecentProjects, this._register(this._workspacesService.onDidChangeRecentlyOpened(() => this.refresh())), this._register(this._workspaceMetadataService.onDidChangeMetadata(() => this.refresh()));
          const c = this._register(new Pt()),
            u = this._storageService.onDidChangeValue(qo.APPLICATION, cOs, c);
          c.add(u(() => this.refresh()));
          const d = this._storageService.onDidChangeValue(qo.APPLICATION, uOs, c);
          c.add(d(() => this.refresh()));
          const h = this._storageService.onDidChangeValue(qo.APPLICATION, dOs, c);
          c.add(h(() => this.refresh())), this.refresh();
        }
        addProject(t) {
          this._addProject(t, !0);
        }
        replaceWorkspaceProject(t) {
          const {
              project: e,
              replaces: n
            } = t,
            i = this._readStoredProjects(),
            r = e.workspaceIdentifier.id,
            s = n !== void 0 && n.workspaceIdentifier.id !== r ? n.workspaceIdentifier.id : void 0;
          let o = !1;
          const a = [];
          for (const l of i) if (!(s !== void 0 && lS(l) && l.workspaceIdentifier.id === s)) {
            if (lS(l) && l.workspaceIdentifier.id === r) {
              o = !0, a.push(hC(e.workspaceIdentifier, {
                lastUsedAt: l.lastUsedAt ?? Date.now(),
                remoteAuthority: e.remoteAuthority ?? l.remoteAuthority,
                repoUrls: e.repoUrls ?? l.repoUrls,
                displayPath: e.displayPath ?? l.displayPath
              }));
              continue;
            }
            a.push(l);
          }
          o || a.unshift(hC(e.workspaceIdentifier, {
            lastUsedAt: Date.now(),
            remoteAuthority: e.remoteAuthority,
            repoUrls: e.repoUrls,
            displayPath: e.displayPath
          })), this._writeStoredProjects(a), this._sidebarProjects.set(a), this.refresh();
        }
        recordProjectActivity(t) {
          this._addProject(t, !1);
        }
        _addProject(t, e) {
          const n = E4i(t);
          if (lS(n) && !Nlt(n)) {
            const y = this._workspaceMetadataService.getMetadata(n.workspaceIdentifier)?.worktreeInfo?.cursorManagedWorktreeRepoUrl;
            y && this._addProject(Rle([y], Date.now()), e);
            return;
          }
          const i = Date.now(),
            r = lS(n) ? this._workspaceMetadataService.getMetadata(n.workspaceIdentifier) : void 0,
            s = r ? lle(r) : [],
            o = lS(n) ? hC(n.workspaceIdentifier, {
              lastUsedAt: i,
              remoteAuthority: n.remoteAuthority ?? this._getRemoteAuthorityForWorkspaceIdentifier(n.workspaceIdentifier),
              repoUrls: s.length > 0 ? [...s] : n.repoUrls,
              displayPath: r?.displayPath ?? n.displayPath
            }) : Rle(n.repoUrls, i),
            a = t.type === "logicalEnvironment" || t.type === "cloudBucket" ? t : o;
          e && this._clearRemovedRecentProjectsFor(o);
          const l = this._readRemovedProjects(),
            c = this._agentRepositoryService.agents.value.filter(b => izv(b, o)),
            u = e ? rDw(a, l, c) : l,
            d = u.length < l.length,
            h = e ? u : [],
            p = c.filter(b => !h.some(y => ZIv(y, b))),
            f = p.some(b => $lC(b, o)),
            g = lS(o) && Eh(o.workspaceIdentifier);
          if (!g && !d && f) return;
          if (!g && d && p.length > 0) {
            this._writeRemovedProjects(u), this._removedProjects.set(u), this.refresh();
            return;
          }
          const _ = [o, ...this._readStoredProjects().filter(b => !Qv0(b, o))];
          this._writeStoredProjects(_), this._writeRemovedProjects(u), this._sidebarProjects.set(_), this._removedProjects.set(u), this.refresh();
        }
        removeProject(t) {
          const e = this._readStoredProjects(),
            n = this._readRemovedProjects(),
            {
              nextProjects: i,
              nextRemovedProjects: r
            } = JIv(e, n, t);
          i.length === e.length && szv(r, n) || (this._writeStoredProjects(i), this._writeRemovedProjects(r), this._sidebarProjects.set(i), this._removedProjects.set(r), this.refresh());
        }
        removeProjectFromRecents(t) {
          const e = this._readRemovedRecentProjects(),
            {
              nextRemovedProjects: n
            } = JIv([], e, t);
          this._writeRemovedRecentProjects(n), this._removedRecentProjects.set(n);
        }
        restoreProjectToRecents(t) {
          this._clearRemovedRecentProjectsFor(t);
        }
        _clearRemovedRecentProjectsFor(t) {
          const e = this._readRemovedRecentProjects(),
            n = e.filter(i => !zKe(t, i));
          n.length !== e.length && (this._writeRemovedRecentProjects(n), this._removedRecentProjects.set(n));
        }
        refresh() {
          this._refreshProjects();
        }
        _publishIfChanged(t, e) {
          szv(t.value, e) || t.set(e);
        }
        getWorkspaceRepoUrls(t) {
          for (const n of this._recentlyOpenedWorkspaceProjects.value) if (n.workspaceIdentifier.id === t.id) return n.repoUrls ?? [];
          for (const n of this._sidebarProjects.value) if (lS(n) && n.workspaceIdentifier.id === t.id) return n.repoUrls ?? [];
          const e = this._workspaceMetadataService.getMetadata(t);
          return [...lle(e)];
        }
        findMaterializedLocalWorkspace(t, e, n) {
          const i = [];
          for (const r of this._workspaceCollectionService.getMaterializedWorkspaceIdentifiers()) {
            if (!ezv(r, this._windowIdentityService) || n?.includeCursorManagedWorktrees !== !0 && ZJ(r)) continue;
            const s = this.getWorkspaceRepoUrls(r);
            t(r, s) && i.push({
              workspace: r,
              isLocal: N0(this._workspaceMetadataService, r) === void 0
            });
          }
          return Cj0(i, e);
        }
        getFallbackWorkspaceIdentifier() {
          const t = this._glassActiveAgentService.getActiveAgentId(),
            e = t ? this._agentRepositoryService.getAgentHeader(t)?.environment.value : void 0;
          for (const n of [e, this._glassActiveWorkspaceService.getActiveWorkspaceIdentifier(), this._glassActiveWorkspaceService.getPreferredWorkspaceIdentifier(), this._agentRepositoryService.getEmptyStateDraft().workspaceIdentifier]) if (ezv(n, this._windowIdentityService) && !ZJ(n)) return n;
        }
        async _refreshProjects() {
          const t = ++this._refreshGeneration;
          try {
            const e = await this._workspacesService.getRecentlyOpened(),
              n = Iwl(this._workspaceMetadataService),
              i = await JWf(this._workspacesService, e, n);
            if (t !== this._refreshGeneration) return;
            const r = [];
            for (const s of this._readStoredProjects()) {
              if (!lS(s)) {
                r.push(s);
                continue;
              }
              if (_b(s.workspaceIdentifier)) continue;
              const o = n.get(s.workspaceIdentifier.id),
                a = o ? lle(o) : [],
                l = hC(s.workspaceIdentifier, {
                  lastUsedAt: s.lastUsedAt,
                  remoteAuthority: s.remoteAuthority ?? this._getRemoteAuthorityForWorkspaceIdentifier(s.workspaceIdentifier),
                  repoUrls: a.length > 0 ? [...a] : s.repoUrls,
                  displayPath: o?.displayPath ?? s.displayPath
                });
              l && Nlt(l) && r.push(l);
            }
            this._publishIfChanged(this._recentlyOpenedWorkspaceProjects, [...i.values()]), this._publishIfChanged(this._sidebarProjects, r), this._publishIfChanged(this._removedProjects, this._readRemovedProjects()), this._publishIfChanged(this._removedRecentProjects, this._readRemovedRecentProjects());
          } catch (e) {
            if (t !== this._refreshGeneration) return;
            this._logService.warn("[GlassWorkspacesService] Failed to refresh recently opened workspaces.", e);
          }
        }
        _normalizeRemoteAuthority(t) {
          return t || void 0;
        }
        _getRemoteAuthorityForWorkspaceIdentifier(t) {
          return this._normalizeRemoteAuthority(N0(this._workspaceMetadataService, t));
        }
        _readStoredProjects() {
          return quc(this._storageService.get(cOs, qo.APPLICATION), Guc);
        }
        _writeStoredProjects(t) {
          this._storeJson(cOs, t.map(J5n));
        }
        _readRemovedProjects() {
          return quc(this._storageService.get(uOs, qo.APPLICATION), UlC);
        }
        _writeRemovedProjects(t) {
          this._storeJson(uOs, t.map(BlC));
        }
        _readRemovedRecentProjects() {
          return quc(this._storageService.get(dOs, qo.APPLICATION), Guc);
        }
        _writeRemovedRecentProjects(t) {
          this._storeJson(dOs, t.map(J5n));
        }
        _storeJson(t, e) {
          this._storageService.store(t, JSON.stringify(e), qo.APPLICATION, qg.USER);
        }
      }, hOs = Ae([F(0, SU), F(1, tg), F(2, Vu), F(3, Lc), F(4, oa), F(5, i0), F(6, $me), F(7, Jp), F(8, Z5n)], hOs), Cn(LP, hOs, 1, 1);
    }
  });
function HlC({
  analyticsService: t,
  notificationService: e,
  storageService: n,
  onOpenSettings: i
}) {
  Lh(n, "firstSteerNoticeShown") || (gg(n, "firstSteerNoticeShown", !0), t.trackEvent("composer.first_steer_notice.action", {
    surface: "glass",
    action: "shown"
  }), e60({
    notificationService: e,
    onOpenSettings: () => {
      t.trackEvent("composer.first_steer_notice.action", {
        surface: "glass",
        action: "open_settings"
      }), i();
    }
  }));
}
var WlC = L({
  "first-steer-notice.js"() {
    "use strict";

    E(), wu(), yFl();
  }
});
function eFn(t) {
  return ru(t) ? c_(t.remoteAuthority).type === "background-agent" : !0;
}
function uzv() {
  return {
    label: "Remote Control",
    color: "blue",
    icon: "device-desktop",
    title: "Convert to remote control"
  };
}
function GlC(t) {
  if (!(!t.remoteControlPending || t.pendingMigrationTarget !== void 0)) return {
    title: D("glass.agentPanel.remoteControlPendingSubmitBlockedTitle", "Remote control worker not ready"),
    message: D("glass.agentPanel.remoteControlPendingSubmitBlocked", "Wait for the worker to connect, or remove the Remote Control pill to send without converting."),
    isRetryable: !1,
    skipRecoveryButtons: !0
  };
}
function dzv(t, e = "default") {
  return e === "remote-control" ? uzv() : eFn(t) ? {
    label: "Cloud",
    color: "blue",
    icon: "cloud",
    title: "Target environment: cloud"
  } : {
    label: "Local",
    color: "green",
    icon: "laptop",
    title: "Target environment: local"
  };
}
function Xuc(t) {
  const e = t.target.type === "existing" || t.target.type === "new" ? t.target : tce(t.target),
    n = t.target.type === "existing" || t.target.type === "new" ? void 0 : dzv(t.target).label;
  return t.glassAgentMigrationService.migrateAgent({
    sourceAgentId: t.sourceAgentId,
    targetEnvironment: e,
    targetLabel: n,
    message: t.message,
    submitOptions: t.submitOptions,
    ignoreWorktreeDetachFailure: t.ignoreWorktreeDetachFailure,
    skipSourceUncommittedChangesPrompt: t.skipSourceUncommittedChangesPrompt,
    entrypoint: t.entrypoint,
    promoteMirrorBcId: t.promoteMirrorBcId
  });
}
function qlC(t, e, n) {
  switch (t.phase) {
    case "complete":
      return e(t.agentId), !0;
    case "idle":
      return n(new Mc()), !0;
    case "error":
      return n(new Error(t.message)), !0;
    case "migrating":
      return !1;
    default:
      {
        const i = t;
        return n(new Error(`Unexpected migration status: ${i}`)), !0;
      }
  }
}
function hzv(t) {
  const e = t.value;
  return e.phase === "complete" ? Promise.resolve(e.agentId) : e.phase === "idle" ? Promise.reject(new Mc()) : e.phase === "error" ? Promise.reject(new Error(e.message)) : new Promise((n, i) => {
    const r = t.onChange(s => {
      qlC(s, n, i) && r.dispose();
    });
  });
}
var Y2t = L({
  "followup-compute-target-migration.js"() {
    "use strict";

    E(), bi(), Lt(), UE(), mm();
  }
});
function zlC(t) {
  const e = t.composerData?.conversationState?.goalState;
  return cPg({
    session: t.session,
    draftObjective: t.draftObjective,
    currentGoal: e ? {
      id: e.goalId,
      objective: e.objective
    } : void 0,
    canMutate: t.agentSource === "local" && e !== void 0 && (VTi(e) || Tis(e))
  });
}
function Quc(t, e, n) {
  const i = t.activeCustomMode ?? null,
    r = t.committedCustomMode ?? null,
    s = t.pendingExitedCustomMode ?? null,
    o = i !== null ? null : s ?? (r != null ? {
      id: r.id,
      label: r.label,
      skillFilename: r.skillFilename
    } : null);
  return i === null && o === null ? {} : ckl({
    experimentService: e,
    requiresCloudCustomModesGate: n,
    disableExposureLog: !0
  }) ? {
    activeCustomMode: i,
    pendingExitedCustomMode: o
  } : {};
}
function pzv(t, e) {
  if (t) return e.some(n => n.id === t) ? t : void 0;
}
function VlC(t, e, n) {
  const i = e.find(r => r.id === t);
  return i ? i.replyTo : n?.queueItemId === t ? n.replyTo : void 0;
}
function mzv(t) {
  return !t.hasPendingMigration && !t.isEditingInput;
}
function KlC(t) {
  if (t.expectedGeneration !== void 0) return t.currentGeneration === t.expectedGeneration;
  const e = t.sessionTargetId ?? t.leaseQueueItemId;
  return e === void 0 || t.leaseQueueItemId === e || t.sessionTargetId === e || !t.notifyRepository && t.leaseQueueItemId === void 0;
}
function YlC(t) {
  if (t instanceof nfs) return t.operation === "update" && t.reason === "not_found";
  if (!(t instanceof Error)) return !1;
  const e = t.message.toLowerCase();
  return e.includes("followupid not found in pending queue") || e.includes("followupid not found");
}
function XlC(t, e) {
  return t !== "in_progress" && YlC(e);
}
var Zuc = L({
  "followup-submit-utils.js"() {
    "use strict";

    E(), TP(), Bie(), OYt(), Pms();
  }
});
function QlC(t) {
  return t.hasText || t.hasCommands || t.hasMentions ? !0 : t.blockAttachmentOnlySubmit ? !1 : t.imageCount > 0 || t.videoCount > 0;
}
function fzv(t) {
  return t.text.trim().length > 0 || t.imageCount > 0;
}
function Juc(t, e) {
  return QlC({
    hasText: t.hasText,
    hasCommands: t.hasCommands,
    hasMentions: t.hasMentions,
    imageCount: e.imageCount,
    videoCount: e.videoCount,
    blockAttachmentOnlySubmit: e.blockAttachmentOnlySubmit
  });
}
function ZlC(t, e) {
  return !e.blockAttachmentOnlySubmit || Juc(t, e) ? !1 : e.imageCount > 0 || e.videoCount > 0;
}
var gzv = L({
    "glass-prompt-submit-validation.js"() {
      "use strict";

      E();
    }
  }),
  vzv,
  JlC = L({
    "queue-edit-attachment-generation.js"() {
      "use strict";

      E(), vzv = class {
        constructor() {
          this.appendGeneration = 0, this.conversionGeneration = 0;
        }
        captureAppendGeneration() {
          return this.appendGeneration;
        }
        captureConversionGeneration() {
          return this.conversionGeneration;
        }
        isAppendGenerationCurrent(t) {
          return this.appendGeneration === t;
        }
        isConversionGenerationCurrent(t) {
          return this.conversionGeneration === t;
        }
        advanceLifecycleGeneration() {
          this.appendGeneration += 1, this.conversionGeneration += 1;
        }
      };
    }
  });
async function ecC(t) {
  try {
    return await t.releaseAndDispatch(t.session.targetId), t.restore(), !0;
  } catch {
    return t.onFailure(), !1;
  }
}
function tcC(t) {
  return ONi(t.session, {
    goal: t.cancelGoal,
    queueItem: e => (t.leaveQueueLocally(e), Promise.resolve(!0))
  });
}
var ncC = L({
  "queue-edit-cancellation.js"() {
    "use strict";

    E(), Bie();
  }
});
function edc(t) {
  return t.kind === "goal" ? `${t.kind}:${t.targetId}:${t.editId}` : `${t.kind}:${t.targetId}`;
}
function icC(t, e) {
  return t !== void 0 && edc(t) !== e;
}
function _zv(t, e) {
  Yhe(t, dbe(e.snapshot.richText, e.snapshot.text));
}
var rcC = L({
  "queue-edit-snapshot-hydration.js"() {
    "use strict";

    E(), Rt(), KI();
  }
});
async function tdc(t, e, n) {
  var i = [];
  try {
    const o = t.getMaterializedWorkspaceIdentifiers().find(l => l.id === e);
    if (!o) throw new Error(`Workspace is not available: ${e}`);
    const a = bzv(i, await t.createWorkspaceReference(o, Oc.Unknown));
    return await n(a.object);
  } catch (o) {
    var r = o,
      s = !0;
  } finally {
    yzv(i, r, s);
  }
}
var ndc,
  idc,
  bzv,
  yzv,
  rdc = L({
    "glass-materialized-workspace.js"() {
      "use strict";

      E(), zd(), ndc = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), idc = t => {
        throw TypeError(t);
      }, bzv = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && idc("Object expected");
          var i, r;
          n && (i = e[ndc("asyncDispose")]), i === void 0 && (i = e[ndc("dispose")], n && (r = i)), typeof i != "function" && idc("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, yzv = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      };
    }
  });
async function pOs(t) {
  for (const e of t.getMaterializedWorkspaceIdentifiers()) {
    const n = Kl(e) && (e.uri.scheme === Mt.file || e.uri.scheme === Mt.vscodeRemote);
    await tdc(t, e.id, async i => {
      if (dg(i, jC).glassWorkspaceRole === "agentWorkspace" && !n) return;
      await dg(i, iu).executeCommand(Szv).catch(() => {});
    }).catch(() => {});
  }
}
var Szv,
  sdc = L({
    "reconcile-cursor-agent-worker-in-glass-agent-workspaces.js"() {
      "use strict";

      E(), Yi(), Sd(), Dp(), _I(), rdc(), WO(), Szv = "cursor-agent-worker.reconcile";
    }
  });
function scC(t) {
  return t.trim().replace(/^\//, "").toLowerCase();
}
function ocC(t) {
  for (const e of t) {
    if (e.type !== "skill") continue;
    const n = kzv.get(e.id);
    if (n !== void 0 && scC(e.name) === n) return {
      command: n,
      commandId: e.id
    };
  }
}
function acC(t) {
  const e = t.submitEntry ?? "unknown",
    n = {
      command: t.command,
      commandId: t.commandId,
      submitEntry: e
    };
  return t.gateEnabled ? {
    ...n,
    gateEnabled: !0,
    triggerFired: !0
  } : {
    ...n,
    gateEnabled: !1,
    triggerFired: !1,
    skipReason: "gate_off"
  };
}
function odc({
  data: t,
  analyticsService: e,
  experimentService: n
}) {
  const i = ocC(t.commands);
  if (i === void 0) return;
  const r = n.checkFeatureGate("glass_local_review_first_bugbot_cta", {
      disableExposureLog: !0
    }),
    s = acC({
      command: i.command,
      commandId: i.commandId,
      submitEntry: t.submitEntry,
      gateEnabled: r
    });
  e.trackEvent("glass.review_command.submitted", s), s.triggerFired && QEt.triggerAd();
}
var kzv,
  wzv = L({
    "review-bugbot-cta.js"() {
      "use strict";

      E(), $Ri(), kzv = new Map([["skill-review/SKILL.md", "review"], ["skill-review-bugbot/SKILL.md", "review-bugbot"]]);
    }
  });
function lcC(t) {
  if (t === "draft" || t === "ready" || t === "auto") return t;
}
function adc(t) {
  const e = i3i(Uh.DIFF_TAB_CREATE_PR_PREFERENCE);
  return Ict(t.get(e, qo.APPLICATION), "auto", lcC) !== "ready";
}
var ldc = L({
  "diff-tab-create-pr-preference.js"() {
    "use strict";

    E(), xct(), F_(), fu();
  }
});
function ccC(t) {
  const e = t.associatedBranchName?.trim(),
    n = t.currentWorkspaceBranchName?.trim();
  return t.agentSource === "local" && !t.isWorktreeAgentWorkspace && !t.isViewingCurrentGitState && !t.isBranchStatusPickerEligible && !!e && !!n && e !== n;
}
function Czv(t) {
  const {
    externalWorkTargetsDifferentBranch: e,
    ...n
  } = t;
  return e ? {
    ...n,
    hasUnpushedCommits: !1,
    hasDirtyChanges: !1
  } : n;
}
function Tzv(t, e, n) {
  const i = m7i.filter(r => e.has(r));
  if (t !== "auto" && i.includes(t)) return t;
  if (n.preferCreatePr && !n.hasUnpushedCommits && !n.hasDirtyChanges && i.includes("createPr")) return "createPr";
  if (n.isOnDefaultBranch && n.hasUnpushedCommits) {
    if (n.hasDirtyChanges && i.includes("commitAndPush")) return "commitAndPush";
    if (!n.hasDirtyChanges && i.includes("push")) return "push";
  }
  return i[0] ?? null;
}
function Ezv(t, e) {
  return t.trim().length > 0 && e.trim().length > 0 && t === e;
}
function Izv(t) {
  const e = new Set();
  if (t.hasLoadError) return e;
  if (t.noChanges || (t.isOnDefaultBranch && (e.add("createBranchAndCommit"), e.add("createBranchCommitAndPush"), e.add("createBranch")), e.add("commit"), e.add("commitAndPush"), t.showCreatePr && e.add("createPrWithChanges")), t.hasUnpushedCommits && e.add("push"), t.showCreatePr && t.hasCommittedChanges && e.add("createPr"), t.disableGitMutations) for (const n of Nzv) e.delete(n);
  return e;
}
function ucC(t) {
  return t.divergenceStatus === "remoteAhead" && !t.hasUncommittedChanges && t.disableGitMutations !== !0;
}
function xzv(t) {
  if (t.filePaths.length === 0) return "(none)";
  const e = t.filePaths.slice(0, Lzv),
    n = e.map(r => {
      const s = t.service.getFileEntry({
        scope: t.scope,
        filePath: r,
        subPath: t.subPath
      })?.status;
      return s ? `- ${r} (${s})` : `- ${r}`;
    }),
    i = t.filePaths.length - e.length;
  return i > 0 && n.push(`- ...and ${i} more`), n.join(`
`);
}
function dcC(t) {
  switch (t) {
    case "createBranchAndCommit":
    case "commit":
      return Ou.DIFF_TAB_COMMIT;
    case "createBranch":
      return Ou.DIFF_TAB_CREATE_BRANCH;
    case "createBranchCommitAndPush":
    case "commitAndPush":
      return Ou.DIFF_TAB_COMMIT_AND_PUSH;
    case "createPr":
    case "createPrWithChanges":
      return Ou.DIFF_TAB_CREATE_PR;
    case "push":
      return Ou.DIFF_TAB_PUSH;
    default:
      return t;
  }
}
function cdc(t) {
  switch (t) {
    case "babysitPrInCloud":
    case "fixMergeConflicts":
    case "push":
    case "createBranchCommitAndPush":
    case "commitAndPush":
    case "createPr":
    case "createPrWithChanges":
    case "multitaskSplitPrs":
      return !0;
    case "fastForwardBranch":
    case "createBranch":
    case "createBranchAndCommit":
    case "commit":
      return !1;
    default:
      return t;
  }
}
function hcC(t) {
  return t ? "- Create the pull request as a draft." : "- Create the pull request as ready for review (not draft).";
}
function mOs(t) {
  const e = t.storageService ? D2s(Lh(t.storageService, "agentBranchPrefix")) : void 0;
  return new C$o({
    currentBranch: t.diffService.getCurrentBranch() ?? void 0,
    baseBranch: t.diffService.getBaseBranch() ?? void 0,
    agentBranchPrefix: e
  });
}
function pcC(t, e, n) {
  const i = e.stagedFilePaths.length === 0,
    r = i ? [...e.unstagedFilePaths] : [...e.stagedFilePaths],
    s = i ? [] : [...e.unstagedFilePaths],
    o = r.map(d => ({
      path: d,
      status: (i ? e.unstagedFileStatusesByPath : e.stagedFileStatusesByPath)?.[d]
    })),
    a = s.map(d => ({
      path: d,
      status: e.unstagedFileStatusesByPath?.[d]
    })),
    l = d => d.map(h => new ETr(h)),
    c = d => new HBt({
      filesToCommit: r,
      filesToExcludeFromCommit: s,
      shouldStageAllChanges: i,
      filesToCommitWithStatus: l(o),
      filesToExcludeFromCommitWithStatus: l(a),
      createPrDraft: d
    }),
    u = c();
  switch (t) {
    case "createBranchAndCommit":
      return new Fte({
        params: {
          case: "createBranchAndCommitParams",
          value: u
        },
        branchContext: n
      });
    case "createBranch":
      return new Fte({
        params: {
          case: "createBranchParams",
          value: new S$o({})
        },
        branchContext: n
      });
    case "commit":
      return new Fte({
        params: {
          case: "commitParams",
          value: u
        },
        branchContext: n
      });
    case "createBranchCommitAndPush":
      return new Fte({
        params: {
          case: "createBranchCommitAndPushParams",
          value: u
        },
        branchContext: n
      });
    case "commitAndPush":
      return new Fte({
        params: {
          case: "commitAndPushParams",
          value: u
        },
        branchContext: n
      });
    case "createPrWithChanges":
      return new Fte({
        params: {
          case: "createPrWithChangesParams",
          value: c(e.createPrDraft)
        },
        branchContext: n
      });
    case "push":
      return new Fte({
        params: {
          case: "pushParams",
          value: new Xsi({
            filesToPush: [...e.committedFilePaths]
          })
        },
        branchContext: n
      });
    case "createPr":
      return new Fte({
        params: {
          case: "createPrParams",
          value: new Xsi({
            filesToPush: [...e.committedFilePaths],
            createPrDraft: e.createPrDraft ?? !1
          })
        },
        branchContext: n
      });
    default:
      return t;
  }
}
function Azv(t, e, n) {
  return Object.fromEntries(n.map(i => [i, t.getFileEntry({
    scope: e,
    filePath: i
  })?.status]));
}
function mcC(t) {
  const n = t.action === "createPr" || t.action === "createPrWithChanges" ? t.storageService ? adc(t.storageService) : !0 : void 0;
  return {
    unstagedFilePaths: t.unstagedFilePaths,
    stagedFilePaths: t.stagedFilePaths,
    committedFilePaths: t.committedFilePaths,
    unstagedFileStatusesByPath: Azv(t.diffService, "unstaged", t.unstagedFilePaths),
    stagedFileStatusesByPath: Azv(t.diffService, "staged", t.stagedFilePaths),
    createPrDraft: n
  };
}
function fcC(t, e, n) {
  return {
    diffTabGitAction: pcC(t, e, n)
  };
}
function Rzv(t) {
  const e = mOs({
      diffService: t.diffService,
      storageService: t.storageService
    }),
    n = fcC(t.action, mcC(t), e);
  return {
    action: t.action,
    prompt: p7i(t.action, e.baseBranch),
    simulatedMsgReason: dcC(t.action),
    shouldStartPullRequestStateBurst: cdc(t.action),
    diffTabGitAction: n.diffTabGitAction
  };
}
function gcC(t) {
  return "Execute the selected multitask create-pull-requests action.";
}
function vcC(t) {
  const e = mOs({
    diffService: t.diffService,
    storageService: t.storageService
  });
  return {
    action: "multitaskSplitPrs",
    prompt: p7i("multitaskSplitPrs", e.baseBranch),
    simulatedMsgReason: Ou.MULTITASK_SPLIT_PRS,
    shouldStartPullRequestStateBurst: cdc("multitaskSplitPrs"),
    diffTabGitAction: new Fte({
      branchContext: e
    })
  };
}
function p7i(t, e) {
  switch (t) {
    case "createBranchAndCommit":
      return "Execute the selected diff-tab create-branch-and-commit action.";
    case "createBranch":
      return "Execute the selected diff-tab create-branch action.";
    case "createBranchCommitAndPush":
      return "Execute the selected diff-tab create-branch-commit-and-push action.";
    case "commit":
      return "Execute the selected diff-tab commit action.";
    case "commitAndPush":
      return "Execute the selected diff-tab commit-and-push action.";
    case "push":
      return "Execute the selected diff-tab push action.";
    case "createPr":
      return "Execute the selected diff-tab create-pull-request action.";
    case "createPrWithChanges":
      return "Execute the selected diff-tab commit-and-create-pull-request action.";
    case "fixMergeConflicts":
      return "Execute the selected diff-tab fix-merge-conflicts action.";
    case "babysitPrInCloud":
      return "Execute the selected diff-tab babysit-pull-request-in-cloud action.";
    case "fastForwardBranch":
      return "Execute the selected diff-tab fast-forward-branch action.";
    case "multitaskSplitPrs":
      return gcC(e);
    default:
      return t;
  }
}
function Pzv(t) {
  const e = t.userInstructions?.trim();
  return e ? `${t.prompt}

Additional instructions from the user:
${e}` : t.prompt;
}
function _cC(t) {
  const e = new k$o({
    baseBranch: t.baseBranch,
    prUrl: t.prUrl?.trim() || void 0
  });
  return {
    diffTabGitAction: new Fte({
      params: {
        case: "fixMergeConflictsParams",
        value: e
      },
      branchContext: t.branchContext
    })
  };
}
function bcC(t, e) {
  const n = new w$o({
    baseBranch: t
  });
  return {
    diffTabGitAction: new Fte({
      params: {
        case: "babysitPrInCloudParams",
        value: n
      },
      branchContext: e
    })
  };
}
var Mzv,
  Dzv,
  m7i,
  tFn,
  Nzv,
  Lzv,
  X2t = L({
    "diff-tab-commit-actions.js"() {
      "use strict";

      E(), Su(), fW(), wu(), IZl(), ldc(), Mzv = "Create PRs", Dzv = "Fast Forward Branch", m7i = ["createBranchAndCommit", "createBranchCommitAndPush", "createBranch", "commitAndPush", "commit", "createPrWithChanges", "push", "createPr"], tFn = {
        createBranchAndCommit: {
          label: "Create Branch & Commit",
          loadingLabel: "Committing..."
        },
        createBranchCommitAndPush: {
          label: "Create Branch, Commit & Push",
          loadingLabel: "Committing..."
        },
        createBranch: {
          label: "Create Branch",
          loadingLabel: "Creating Branch..."
        },
        commit: {
          label: "Commit",
          loadingLabel: "Committing..."
        },
        commitAndPush: {
          label: "Commit & Push",
          loadingLabel: "Committing..."
        },
        createPrWithChanges: {
          label: "Commit & Create PR",
          loadingLabel: "Creating PR..."
        },
        push: {
          label: "Push",
          loadingLabel: "Pushing..."
        },
        createPr: {
          label: "Create PR",
          loadingLabel: "Creating PR..."
        }
      }, Nzv = new Set(["createBranchAndCommit", "createBranchCommitAndPush", "createBranch", "commit", "commitAndPush", "push"]), Lzv = 30;
    }
  });
function ycC(t) {
  return ddc.find(e => {
    const n = fOs[e];
    return t === `${udc}${n.slug}`;
  });
}
function ScC(t) {
  if (t.commands.length !== 1) return;
  const e = t.commands[0],
    n = ycC(e.id);
  if (n === void 0) return;
  const i = fOs[n].slug,
    r = `/${i}`;
  if (e.name !== i || e.position !== 0 || t.text.slice(0, r.length) !== r) return;
  const s = t.text.slice(r.length).trim();
  if (s.length === 0) return {
    action: n,
    userContext: void 0
  };
  const o = t.richText;
  if (o !== void 0) return {
    action: n,
    userContext: {
      instructions: s,
      richText: o
    }
  };
}
function kcC() {
  return ddc.map(t => {
    const e = fOs[t];
    return {
      id: `${udc}${e.slug}`,
      name: e.slug,
      description: e.description,
      type: "command",
      sectionTitle: "Actions",
      leadingIcon: e.icon,
      scope: "built-in"
    };
  });
}
var fOs,
  udc,
  ddc,
  Ozv = L({
    "git-action-slash-commands.js"() {
      "use strict";

      E(), X2t(), fOs = {
        commit: {
          slug: "commit",
          description: "Commit the current changes",
          icon: "git-commit"
        },
        commitAndPush: {
          slug: "commit-and-push",
          description: "Commit all changes and push",
          icon: "git-push"
        },
        createBranchAndCommit: {
          slug: "create-branch-and-commit",
          description: "Create a new branch and commit the changes",
          icon: "git-branch"
        },
        createBranchCommitAndPush: {
          slug: "create-branch-commit-and-push",
          description: "Create a new branch, commit, and push",
          icon: "git-push"
        },
        createBranch: {
          slug: "create-branch",
          description: "Create a new branch for the current changes",
          icon: "git-branch"
        },
        push: {
          slug: "push",
          description: "Push unpushed commits",
          icon: "git-push"
        },
        createPr: {
          slug: "create-pr",
          description: "Create a pull request for this branch",
          icon: "git-pull-request-create"
        },
        createPrWithChanges: {
          slug: "commit-and-create-pr",
          description: "Commit the changes and open a pull request",
          icon: "git-pull-request-create"
        },
        fixMergeConflicts: {
          slug: "fix-merge-conflicts",
          description: "Fix merge conflicts with the base branch",
          icon: "git-merge"
        },
        multitaskSplitPrs: {
          slug: "split-prs",
          description: "Split the current work into reviewable pull requests",
          icon: "git-fork"
        }
      }, udc = "glass-git-action-", ddc = [...m7i, "fixMergeConflicts", "multitaskSplitPrs"];
    }
  });
function wcC(t) {
  const e = ScC(t.data);
  return e === void 0 || t.isEditingQueueItem || !t.submitGitAction(e) ? !1 : (t.onSubmitted(), t.clearAttachmentsWithContext(), t.clearPrompt(), !0);
}