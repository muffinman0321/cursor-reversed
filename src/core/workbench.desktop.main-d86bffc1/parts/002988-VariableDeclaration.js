var e_k = class {
    canSerialize(e) {
      return !0;
    }
    serialize(e) {
      const t = e,
        n = t.resource,
        i = t.preferredResource,
        r = {
          resourceJSON: n.toJSON(),
          preferredResourceJSON: xc(n, i) ? void 0 : i,
          name: t.getPreferredName(),
          description: t.getPreferredDescription(),
          encoding: t.getEncoding(),
          modeId: t.getPreferredLanguageId()
        };
      return JSON.stringify(r);
    }
    deserialize(e, t) {
      return e.invokeFunction(n => {
        const i = JSON.parse(t),
          r = Ae.revive(i.resourceJSON),
          s = Ae.revive(i.preferredResourceJSON),
          o = i.name,
          a = i.description,
          c = i.encoding,
          l = i.modeId,
          u = n.get(Jot).createTextEditor({
            resource: r,
            label: o,
            description: a,
            encoding: c,
            languageId: l,
            forceFile: !0
          });
        return s && u.setPreferredResource(s), u;
      });
    }
  },
  _Zn = class extends Ee {
    constructor(e, t, n) {
      super(), this.textEditorService = t, this.fileService = n, this._register(e.registerHandler(this));
    }
    handles(e) {
      return e.typeId === Yrt && this.fileService.canHandleResource(e.resource);
    }
    handlesSync(e) {
      return e.typeId === Yrt && this.fileService.hasProvider(e.resource);
    }
    isOpen(e, t) {
      return this.handlesSync(e) ? xc(e.resource, t.resource) : !1;
    }
    createEditor(e) {
      return this.textEditorService.createTextEditor({
        resource: e.resource,
        forceFile: !0
      });
    }
  };
_Zn.ID = "workbench.contrib.fileEditorWorkingCopyEditorHandler", _Zn = re([C(0, ome), C(1, Jot), C(2, Mi)], _Zn), jT(), Sn(), I(), ut(), Sx(), Ir(), Tu(), zo(), UA(), Dg(), Nc(), REt(), Wi(), di(), Vn(), L_(), nt(), us(), $i(), Gc(), xD(), ul(), Gx(), Sn(), QS(), Ul(), aE(), I(), Jt(), OE(), ut(), ni(), dn(), nt(), Id(), UA(), I(), Sc(), mi(), Jt(), Nbe(), C6(), Lp(), Xn(), tr(), di(), M8(), sE(), wo(), W2();
import { useCallback as KIr, useEffect as uje, useMemo as VPm, useRef as qPm, useState as vrn } from "./react-runtime/react/esm-index-production.js";
import t_k from "./react-runtime/react-dom/esm-client-production.js";
I(), Sc(), gn(), Ct(), we(), Lp(), wi(), Mn(), nt(), Xn(), tr(), bp(), sE(), wo(), W2(), NC(), $i(), jr(), Tu(), Phr(), I(), zo(), Fo(), eo(), tr(), $u(), Cw(), I(), tr();
function LTa(e) {
  const t = e.websiteUrl.endsWith("/") ? e.websiteUrl : `${e.websiteUrl}/`,
    n = new URL("marketplace", t);
  return n.searchParams.set("pluginId", e.pluginId), n.toString();
}
async function NTa(e) {
  try {
    await e.clipboardService.writeText(e.link), e.notificationService.notify({
      severity: _i.Info,
      message: "Skill link copied to clipboard."
    });
  } catch (t) {
    const n = t instanceof Error ? t.name : typeof t;
    e.notificationService.notify({
      severity: _i.Error,
      message: `Failed to copy skill link (${n}). Try again later.`
    });
  }
}
I();
var zPm = "cursor.publishSkill.packSkillPlugin",
  KPm = "cursor.publishSkill.reloadConfirmAndDeleteLocalSkill",
  YPm = "cursor.resyncSkill.packInstalledSkillPlugin",
  XPm = "cursor.resyncSkill.reloadAndConfirmResync",
  ZPm = "cursor.unpublishSkill.restoreLocalSkill",
  QPm = "cursor.unpublishSkill.removePluginCache",
  bZn = [zPm, KPm, YPm, XPm, ZPm, QPm],
  JPm = "Select a team before publishing a skill. Publishing adds the skill to your team marketplace.";
async function n_k(e, t) {
  const {
      authService: n,
      clipboardService: i,
      commandService: r,
      notificationService: s,
      progressService: o,
      pluginsProviderService: a,
      marketplaceProvider: c,
      onLocalSkillDeleted: l,
      onSkillFilesMoved: u,
      websiteUrl: h
    } = e,
    p = n.getTeamId();
  if (p === void 0) {
    s.error(JPm);
    return;
  }
  let g;
  try {
    g = await o.withProgress({
      location: 15,
      title: `Publishing skill "${t.name}"...`
    }, async () => {
      const f = await r.executeCommand(zPm, {
        skillFilePath: t.skillFilePath,
        pluginName: t.name
      });
      if (f === void 0) throw new Error("Failed to pack the skill for publishing.");
      const v = iN(f.tarGzBase64).buffer,
        y = await (await n.dashboardClient()).publishPlugin(new vqi({
          teamId: p,
          name: f.pluginName,
          displayName: t.name,
          description: t.description ?? "",
          pluginTarGz: v,
          commitMessage: `Publish skill ${t.name}`
        }), {
          headers: od(zn())
        }),
        w = y.pluginId.toString();
      let E;
      try {
        return E = await r.executeCommand(KPm, {
          skillFilePath: t.skillFilePath,
          pluginName: f.pluginName,
          pluginId: w,
          commitSha: y.commitSha
        }), E?.deleted === !0 && l(w), E?.filesMove !== void 0 && (await u(E.filesMove)), await Promise.all([a.refreshPluginData(), a.refreshInstalledPlugins({
          useReplica: !1
        })]), await a.refreshMarketplacePlugins(c), a.notifyPluginsChanged(), {
          confirmed: !1,
          deleted: !1,
          ...E,
          pluginId: w
        };
      } catch {
        return {
          confirmed: !1,
          deleted: !1,
          ...E,
          pluginId: w
        };
      }
    });
  } catch (f) {
    s.error(`Failed to publish skill "${t.name}": ${f instanceof Error ? f.message : String(f)}`);
    return;
  }
  if (g?.guardViolation === !0) {
    s.error(`Published skill "${t.name}" to your team, but refused to remove the local copy because it is not a skill in ~/.cursor/skills. Remove it yourself if you no longer want it.`);
    return;
  }
  if (g?.confirmed === !0) {
    const f = LTa({
      websiteUrl: h,
      pluginId: g.pluginId
    });
    s.notify({
      severity: _i.Info,
      message: `Published skill "${t.name}" to your team.`,
      actions: {
        primary: [uh({
          id: "cursor.publishSkill.copyLink",
          label: "Copy link",
          run: () => {
            NTa({
              clipboardService: i,
              notificationService: s,
              link: f
            });
          }
        })]
      }
    });
    return;
  }
  s.warn(`Published skill "${t.name}" to your team, but kept your local skill because it couldn't be confirmed loaded locally yet.`);
}
I(), Fo(), eo(), $u(), Cw();
async function i_k(e, t) {
  const {
      authService: n,
      commandService: i,
      notificationService: r,
      progressService: s,
      pluginsProviderService: o,
      marketplaceProvider: a,
      onSkillFilesMoved: c
    } = e,
    l = n.getTeamId();
  if (l === void 0) {
    r.error("Select a team before syncing a skill. Syncing updates the skill in your team marketplace.");
    return;
  }
  let u;
  try {
    u = await s.withProgress({
      location: 15,
      title: `Syncing skill "${t.name}"...`
    }, async () => {
      const h = await i.executeCommand(YPm, {
        pluginId: t.pluginId,
        displayName: t.name
      });
      if (h === void 0) throw new Error("Failed to pack the skill for syncing.");
      const p = iN(h.tarGzBase64).buffer,
        f = await (await n.dashboardClient()).publishPlugin(new vqi({
          teamId: l,
          name: h.pluginName,
          displayName: t.name,
          description: t.description ?? "",
          pluginTarGz: p,
          commitMessage: `Sync skill ${t.name}`
        }), {
          headers: od(zn())
        });
      try {
        const v = await i.executeCommand(XPm, {
          pluginName: h.pluginName,
          pluginId: t.pluginId,
          commitSha: f.commitSha
        });
        return v?.confirmed === !0 && v.installPath !== void 0 && (await c({
          previousDir: h.installPath,
          nextDir: v.installPath
        })), await Promise.all([o.refreshPluginData(), o.refreshInstalledPlugins({
          useReplica: !1
        })]), await o.refreshMarketplacePlugins(a), o.notifyPluginsChanged(), v?.confirmed === !0;
      } catch {
        return !1;
      }
    });
  } catch (h) {
    r.error(`Failed to sync skill "${t.name}": ${h instanceof Error ? h.message : String(h)}`);
    return;
  }
  u || r.warn(`Synced skill "${t.name}" to your team, but couldn't confirm the update loaded locally yet.`);
}
I(), Ui(), Qt(), Nc(), YG();
function r_k(e, t) {
  const n = Cd.getOriginalUri(e, {
    supportSideBySide: Qd.PRIMARY
  });
  return n?.scheme === t ? n : void 0;
}
async function eLm(e, t) {
  const {
    commandService: n,
    editorService: i,
    isGlass: r,
    pathService: s,
    workbenchEnvironmentService: o
  } = e;
  if (t.previousDir === t.nextDir) return;
  const a = h => rN(Ae.file(h), o.remoteAuthority, s.defaultUriScheme),
    c = a(t.previousDir),
    l = a(t.nextDir);
  if (r) {
    await n.executeCommand(NNh, {
      sourceUriString: c.toString(),
      targetUriString: l.toString()
    });
    return;
  }
  const u = new Map();
  for (const h of i.editors) {
    const p = r_k(h, c.scheme);
    if (p === void 0 || !P3(p, c)) continue;
    const g = VO(c, p);
    if (g === void 0 || g === "") continue;
    const f = Zr(l, g);
    for (const v of i.findEditors(p)) {
      const b = u.get(v.groupId) ?? [];
      b.push({
        editor: v.editor,
        replacement: {
          resource: f
        }
      }), u.set(v.groupId, b);
    }
  }
  for (const [h, p] of u) await i.replaceEditors(p, h);
}
I(), dB();
function qQ(e) {
  return W3n(e, {
    trimTrailingSlashes: !0,
    lowercaseDriveLetter: !0
  });
}
function YIr(e) {
  const t = qQ(e),
    n = t.lastIndexOf("/skills/");
  return n === -1 ? void 0 : t.slice(n + 1);
}
function tLm(e) {
  const t = qQ(e.sourceFilePath),
    n = t.slice(t.lastIndexOf("/") + 1);
  return `${e.nextDir}/${n}`;
}
function s_k(e) {
  if (!(e.scope !== "user" && e.scope !== "plugin")) return YIr(e.filePath);
}
I(), $I();
function o_k(e) {
  return e === bl.NO_STORAGE;
}
function nLm(e) {
  return o_k(e.privacyMode) ? "hidden-legacy-privacy-mode" : e.agentStoreSkillsDirs.length > 0 ? "available" : "hidden-no-store";
}
function a_k(e) {
  const {
      kind: t,
      collision: n
    } = e,
    i = t === "moveToStore" ? "synced" : "local",
    r = n.newerCopy === "destination" ? `The ${i} copy was changed more recently than this one.` : n.newerCopy === "source" ? `This copy was changed more recently than the ${i} one.` : "Both copies were last changed at the same time.";
  return {
    title: "Replace Skill",
    message: `A ${i} skill named "${n.relativePath}" already exists. ${r} Replacing it moves that copy to the trash, where you can recover it.`,
    primaryButton: "Replace"
  };
}
function c_k(e) {
  const {
    skillName: t,
    result: n
  } = e;
  return n.storeUnavailable === !0 ? {
    severity: "error",
    message: `Couldn't publish "${t}" because syncing isn't available right now, and a synced skill has to be unsynced before it can be published. It is unchanged.`
  } : n.reason === "destination-declined" ? {
    severity: "error",
    message: `Kept the copy of "${t}" already in ~/.cursor/skills, so nothing was published and the synced skill is unchanged.`
  } : n.reason === "destination-exists" ? {
    severity: "error",
    message: `Couldn't publish "${t}" because a skill with that name appeared in ~/.cursor/skills first, and it has to unsync there on its way to being published. Remove or rename that one and try again.`
  } : {
    severity: "error",
    message: `Couldn't unsync "${t}", so nothing was published and the skill is unchanged.`
  };
}
function l_k(e) {
  const {
    skillName: t,
    result: n
  } = e;
  return n.deleted ? {
    severity: "info",
    message: `Unpublished and synced "${t}"`
  } : n.storeUnavailable === !0 ? {
    severity: "warning",
    message: `Unpublished "${t}" to ~/.cursor/skills. Syncing isn't available right now, so it stayed there.`
  } : n.reason === "destination-exists" || n.reason === "destination-declined" ? {
    severity: "warning",
    message: `Unpublished "${t}" to ~/.cursor/skills. A synced skill with that name already exists, so it stayed there.`
  } : {
    severity: "warning",
    message: `Unpublished "${t}" to ~/.cursor/skills. Cursor couldn't sync it, so it stayed there.`
  };
}
I();
var u_k = "cursor.skillStore.moveSkillToStore",
  d_k = "cursor.skillStore.moveSkillOutOfStore",
  h_k = "cursor.skillStore.confirmOverwrite";
I(), tr();
var p_k = {
    info: _i.Info,
    warning: _i.Warning,
    error: _i.Error
  },
  m_k = {
    confirmed: !1,
    deleted: !1,
    storeUnavailable: !0
  };
async function g_k(e, t, n) {
  return (await e.executeCommand(t === "moveToStore" ? u_k : d_k, {
    skillFilePath: n
  })) ?? m_k;
}
I(), eo(), $u(), Cw();
async function f_k(e, t) {
  const {
    authService: n,
    commandService: i,
    notificationService: r,
    progressService: s,
    pluginsProviderService: o,
    marketplaceProvider: a,
    onLocalSkillRestored: c,
    onSkillFilesMoved: l
  } = e;
  try {
    await s.withProgress({
      location: 15,
      title: `Unpublishing skill "${t.name}"...`
    }, async () => {
      const u = await i.executeCommand(ZPm, {
        pluginId: t.pluginId
      });
      if (u === void 0 || !u.restored) throw new Error(u?.error ?? "Could not restore the skill to your local skills, so nothing was unpublished.");
      const h = await n.dashboardClient(),
        p = n.getTeamId();
      await h.unpublishPlugin(new Cuo({
        pluginId: BigInt(t.pluginId),
        ...(p !== void 0 ? {
          teamId: p
        } : {}),
        commitMessage: `Unpublish skill ${t.name}`
      }), {
        headers: od(zn())
      }), c(u.skillPaths);
      try {
        if (u.filesMove !== void 0) try {
          await l(u.filesMove);
        } catch {}
        await i.executeCommand(QPm, {
          pluginId: t.pluginId
        }), await Promise.all([o.refreshPluginData(), o.refreshInstalledPlugins({
          useReplica: !1
        })]), await o.refreshMarketplacePlugins(a), o.notifyPluginsChanged();
      } catch {}
    });
  } catch (u) {
    r.error(`Failed to unpublish skill "${t.name}": ${u instanceof Error ? u.message : String(u)}`);
  }
}
WR();
var iLm = 3e4,
  OTa = vn("skillPublicationService"),
  v_k = {
    pendingPublications: [],
    runningOperations: []
  },
  FTa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.clipboardService = e, this.commandService = t, this.cursorAuthenticationService = n, this.cursorCredsService = i, this.editorService = r, this.logService = s, this.notificationService = o, this.pathService = a, this.pluginsProviderService = c, this.primitiveSourceService = l, this.progressService = u, this.workbenchEnvironmentService = h, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._pending = new Map(), this._pendingRetirements = this._register(new fo()), this._running = new Map(), this._snapshot = v_k;
    }
    get snapshot() {
      return this._snapshot;
    }
    reserveSkillOperation(e, t) {
      if (!this._running.has(e)) return this._running.set(e, t), this.notifyChanged(), en(() => {
        this._running.get(e) === t && (this._running.delete(e), this.notifyChanged());
      });
    }
    registerSkillRelocation({
      identity: e,
      skill: t,
      destinationFilePath: n,
      destinationInAgentStore: i
    }) {
      const r = qQ(n);
      this.setPending(e, t, {
        published: !1,
        destinationFilePath: r,
        inAgentStore: i
      }), this.armRelocationRetirement(e, r);
    }
    async publishSkill({
      skill: e
    }) {
      if (epe(e.filePath)) {
        this.notificationService.error("Built-in skills cannot be published.");
        return;
      }
      const t = e.inAgentStore === !0,
        n = await this.pathService.userHome();
      if (!t && !XIh(e.filePath, n.fsPath)) {
        this.notificationService.error("Only your personal skills in ~/.cursor/skills can be published.");
        return;
      }
      if (this.cursorAuthenticationService.getTeamId() === void 0) {
        this.notificationService.error(JPm);
        return;
      }
      await this.runOperation(e, "publish", async ({
        register: i,
        retire: r
      }) => {
        const s = t ? await this.moveOutOfStoreForPublish(e, i) : e.filePath;
        if (s === void 0) return;
        let o = !1;
        await n_k({
          ...this.flowDeps(),
          clipboardService: this.clipboardService,
          onLocalSkillDeleted: a => {
            o = !0, i({
              pluginId: a,
              published: !0,
              inAgentStore: !1
            });
          },
          websiteUrl: this.cursorCredsService.getWebsiteUrl()
        }, {
          skillFilePath: s,
          name: e.name,
          description: e.description
        }), t && !o && r();
      });
    }
    async syncSkill({
      skill: e,
      pluginId: t
    }) {
      await this.runOperation(e, "sync", async () => i_k(this.flowDeps(), {
        pluginId: t,
        name: e.name,
        description: e.description
      }));
    }
    async unpublishSkill({
      skill: e,
      pluginId: t
    }) {
      await this.runOperation(e, "unpublish", async ({
        identity: n,
        register: i
      }) => {
        let r;
        await f_k({
          ...this.flowDeps(),
          onLocalSkillRestored: s => {
            r = __k(s, n), i({
              pluginId: t,
              published: !0,
              destinationFilePath: r,
              inAgentStore: !1
            });
          }
        }, {
          pluginId: t,
          name: e.name
        }), r !== void 0 && (await this.moveIntoStoreAfterUnpublish(e, r, i));
      });
    }
    async moveOutOfStoreForPublish(e, t) {
      const n = await this.runStoreMove("moveOutOfStore", e.name, e.filePath);
      if (!n.deleted || n.filesMove === void 0) {
        this.notify(c_k({
          skillName: e.name,
          result: n
        }));
        return;
      }
      const i = tLm({
        nextDir: n.filesMove.nextDir,
        sourceFilePath: e.filePath
      });
      return t({
        published: !1,
        destinationFilePath: i,
        inAgentStore: !0
      }), await this.retargetEditorsQuietly(e.name, n.filesMove), i;
    }
    async moveIntoStoreAfterUnpublish(e, t, n) {
      if ((await this.resolveStoreMoveAvailability()) !== "available") {
        n({
          published: !1,
          destinationFilePath: t,
          inAgentStore: !1
        });
        return;
      }
      const i = await this.runStoreMove("moveToStore", e.name, t);
      i.deleted && i.filesMove !== void 0 ? (n({
        published: !1,
        destinationFilePath: tLm({
          nextDir: i.filesMove.nextDir,
          sourceFilePath: t
        }),
        inAgentStore: !0
      }), await this.retargetEditorsQuietly(e.name, i.filesMove)) : n({
        published: !1,
        destinationFilePath: t,
        inAgentStore: !1
      }), this.notify(l_k({
        skillName: e.name,
        result: i
      }));
    }
    async resolveStoreMoveAvailability() {
      let e = [];
      try {
        e = (await this.commandService.executeCommand(gEi)) ?? [];
      } catch (t) {
        this.logService.trace(`Could not read the Agent Store skill roots: ${t instanceof Error ? t.message : String(t)}`);
      }
      return nLm({
        privacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum(),
        agentStoreSkillsDirs: e
      });
    }
    async runStoreMove(e, t, n) {
      try {
        return await this.progressService.withProgress({
          location: 15,
          title: e === "moveToStore" ? `Syncing "${t}"...` : `Unsyncing "${t}"...`
        }, async () => await g_k(this.commandService, e, n));
      } catch (i) {
        return this.logService.warn(`Could not run the Agent Store move for skill "${t}": ${i instanceof Error ? i.message : String(i)}`), {
          confirmed: !1,
          deleted: !1,
          storeUnavailable: !0
        };
      }
    }
    async retargetEditors(e) {
      await eLm({
        commandService: this.commandService,
        editorService: this.editorService,
        isGlass: this.workbenchEnvironmentService.isGlass === !0,
        pathService: this.pathService,
        workbenchEnvironmentService: this.workbenchEnvironmentService
      }, e);
    }
    async retargetEditorsQuietly(e, t) {
      try {
        await this.retargetEditors(t);
      } catch (n) {
        this.logService.warn(`Could not move the editors open on skill "${e}" to its new path: ${n instanceof Error ? n.message : String(n)}`);
      }
    }
    notify(e) {
      this.notificationService.notify({
        severity: p_k[e.severity],
        message: e.message
      });
    }
    async runOperation(e, t, n) {
      const i = YIr(e.filePath);
      if (i === void 0) {
        this.notificationService.error(`Cannot ${t} '${e.name}': it is not inside a skills directory.`);
        return;
      }
      const r = this.reserveSkillOperation(i, t);
      if (r === void 0) return;
      let s = !1;
      try {
        await n({
          identity: i,
          register: o => {
            s = !0, this.setPending(i, e, o);
          },
          retire: () => {
            s = !1, this.retirePending(i);
          }
        });
      } finally {
        r.dispose(), s && this.armRetirement(i);
      }
    }
    setPending(e, t, n) {
      this._pendingRetirements.deleteAndDispose(e), this._pending.set(e, {
        identity: e,
        rowWhenStarted: t,
        pluginId: n.pluginId,
        published: n.published,
        destinationFilePath: n.destinationFilePath === void 0 ? void 0 : qQ(n.destinationFilePath),
        inAgentStore: n.inAgentStore
      }), this.notifyChanged();
    }
    armRetirement(e) {
      const t = new We();
      t.add(It.once(this.primitiveSourceService.onDidChangeSkillDescriptors)(() => this.retirePending(e))), t.add(nl(() => this.retirePending(e), iLm)), this._pendingRetirements.set(e, t);
    }
    armRelocationRetirement(e, t) {
      const n = new We();
      n.add(this.primitiveSourceService.onDidChangeSkillDescriptors(() => {
        this.retireWhenDestinationListed(e, t);
      })), n.add(nl(() => this.retirePending(e), iLm)), this._pendingRetirements.set(e, n);
    }
    async retireWhenDestinationListed(e, t) {
      const n = this._pending.get(e),
        i = await this.primitiveSourceService.getSkillDescriptors();
      n === void 0 || this._pending.get(e) !== n || i.some(r => qQ(r.filePath) === t) && this.retirePending(e);
    }
    retirePending(e) {
      this._pending.delete(e) && (this._pendingRetirements.deleteAndDispose(e), this.notifyChanged());
    }
    notifyChanged() {
      this._snapshot = {
        pendingPublications: [...this._pending.values()],
        runningOperations: [...this._running].map(([e, t]) => ({
          identity: e,
          kind: t
        }))
      }, this._onDidChange.fire();
    }
    flowDeps() {
      return this._marketplaceProvider ??= Dhr(this.cursorAuthenticationService), {
        authService: this.cursorAuthenticationService,
        commandService: this.commandService,
        notificationService: this.notificationService,
        progressService: this.progressService,
        pluginsProviderService: this.pluginsProviderService,
        marketplaceProvider: this._marketplaceProvider,
        onSkillFilesMoved: async e => this.retargetEditors(e)
      };
    }
  };
FTa = re([C(0, Fu), C(1, Wn), C(2, Xs), C(3, D1), C(4, hn), C(5, Gn), C(6, pi), C(7, ql), C(8, mL), C(9, wGe), C(10, Om), C(11, nr)], FTa);
function __k(e, t) {
  const n = e.find(i => YIr(`${i}/SKILL.md`) === t) ?? (e.length === 1 ? e[0] : void 0);
  return n === void 0 ? void 0 : qQ(`${n}/SKILL.md`);
}
xi.registerCommand(h_k, async (e, t) => {
  const n = a_k(t);
  return (await e.get(m0).openDialog({
    title: n.title,
    message: n.message,
    primaryButton: {
      id: "replace",
      label: n.primaryButton
    },
    cancelButton: {
      id: "cancel",
      label: "Cancel"
    }
  })) === "replace";
}), un(OTa, FTa, 1), jr(), Ks(), Tu(), NC(), mEt(), I(), br(), yst(), kmr();
import { useCallback as rLm, useEffect as sLm, useMemo as b_k, useRef as BTa, useState as y_k, useSyncExternalStore as S_k } from "./react-runtime/react/esm-index-production.js";
function UTa(e) {
  const t = BTa(e);
  return nh(t.current, e) || (t.current = e), t.current;
}
function XIr(e, t) {
  const n = rLm(r => {
      const s = {
        beginUpdate() {},
        endUpdate() {
          r();
        },
        handlePossibleChange() {},
        handleChange() {}
      };
      return e.addObserver(s), r(), () => e.removeObserver(s);
    }, [e]),
    i = rLm(() => t ? t(e.get()) : e.get(), [e, t]);
  return S_k(n, i);
}
function _rn(...e) {
  const [t, n] = y_k(0),
    i = BTa(e);
  return sLm(() => {
    const r = [];
    for (const s of i.current) s !== void 0 && r.push(s(() => n(o => o + 1)));
    return () => {
      for (const s of r) s.dispose();
    };
  }, []), t;
}
function kxe(e, t) {
  const n = b_k(() => e.getFeatureGateProperty(t), [e, t]);
  return Mae(n);
}
function oLm(e, t, n) {
  const i = BTa(!1);
  sLm(() => {
    i.current || !n || (i.current = !0, e.checkFeatureGate(t, {
      disableExposureLog: !1
    }));
  }, [e, t, n]);
}
function aLm(e, t, n) {
  const i = kxe(e, t);
  return oLm(e, t, n), i;
}
I(), OA();
var ZIr = "cursorSkillPublish",
  k_k = "Skill Publishing",
  w_k = "workbench.action.customize.openSkillPublishLogs";
function QIr(e) {
  return e.getLogger(ZIr) ?? e.createLogger(ZIr, {
    name: k_k
  });
}
function C_k(e, t, n) {
  QIr(e), e.setVisibility(ZIr, !0), t.showChannel(Jbe(ZIr, n));
}
function T_k(e) {
  return `mount workspace=${e.workspace} workspaceId=${e.workspaceId ?? "none"} surface=${e.surface} path=${e.path}`;
}
function E_k(e) {
  return `verdict=${e.verdict} reason=${e.reason} commandsReady=${e.commandsReady} gate=${e.gate} memberPublish=${e.memberPublish} home=${e.home} identity=${e.identity} scan=${e.scan} descriptors=${e.descriptors} matched=${e.matched}`;
}
function I_k(e) {
  return `unmount lastVerdict=${e.lastVerdict} lastReason=${e.lastReason} mountedMs=${e.mountedMs} descriptors=${e.descriptors} liveMissingCommands=${e.liveMissingCommands} liveGate=${e.liveGate}`;
}
function x_k(e) {
  const t = e.detail !== void 0 ? ` detail=${e.detail}` : ` error=${e.error ?? "unknown"}`;
  return `inputFailed input=${e.input}${t}`;
}
I(), mi();
function $Ta(e) {
  const {
    teamId: t,
    marketplaces: n,
    isTeamPluginsAdmin: i
  } = e;
  if (t === void 0 || n === void 0) return "allowed";
  const r = n.find(s => s.teamId === t && ebu(s));
  return r === void 0 || r.allowUserPublish !== !1 ? "allowed" : i === void 0 ? "adminUnresolved" : i ? "allowed" : "blockedByTeam";
}
I(), NC();
function bce(e) {
  return {
    kind: "notSkill",
    reason: e
  };
}
function A_k(e) {
  const t = Number(e.updatedAt);
  return Number.isFinite(t) && t > 0 ? t : void 0;
}
function R_k(e) {
  const {
    filePath: t,
    skillDescriptors: n,
    installedPlugins: i
  } = e;
  if (t.length === 0) return bce("emptyPath");
  if (epe(t)) return bce("builtinSkill");
  const r = qQ(t),
    s = n.find(o => qQ(o.filePath) === r);
  if (s === void 0) return bce("noDescriptor");
  if (s.scope === "plugin") {
    if (s.pluginId === void 0) return bce("pluginWithoutId");
    const o = i.find(c => c.id === s.pluginId);
    if (o === void 0) return bce("pluginNotInstalled");
    const a = o.publisher?.ownerUserId;
    return a === void 0 ? bce("pluginUnpublished") : {
      kind: "publishedBy",
      ownerUserId: a,
      published: {
        kind: "publishedByYou",
        skill: s,
        pluginId: s.pluginId,
        lastSyncedAtMs: A_k(o)
      }
    };
  }
  return s.inAgentStore !== !0 && !XIh(t, e.userHomePath) ? bce("notUserOwnedPath") : {
    kind: "publishable",
    skill: s
  };
}
function M_k(e, t) {
  return e.kind !== "publishedBy" ? e : t === void 0 ? bce("currentUserUnresolved") : e.ownerUserId === t ? e.published : bce("publishedByOtherUser");
}
function D_k(e, t) {
  if (e.kind !== "publishable") return e;
  switch (t) {
    case "allowed":
      return e;
    case "blockedByTeam":
      return bce("memberPublishDisabled");
    case "adminUnresolved":
      return bce("teamAdminUnresolved");
  }
}
I();
import { useCallback as cLm, useSyncExternalStore as P_k } from "./react-runtime/react/esm-index-production.js";
function lLm(e) {
  return P_k(cLm(t => {
    const n = e.onDidChange(t);
    return () => n.dispose();
  }, [e]), cLm(() => e.snapshot, [e]));
}
import { jsx as aK, jsxs as HTa, Fragment as L_k } from "./react-runtime/react/esm-jsx-runtime-production.js";
function N_k(e) {
  return e.invokeFunction(t => {
    const n = t.get(nr),
      i = t.get(ei);
    return {
      clipboardService: t.get(Fu),
      cursorAuthenticationService: t.get(Xs),
      cursorCredsService: t.get(D1),
      experimentService: t.get(zr),
      loggerService: t.get(c1),
      notificationService: t.get(pi),
      pathService: t.get(ql),
      pluginsProviderService: t.get(mL),
      primitiveSourceService: t.get(wGe),
      skillPublicationService: t.get(OTa),
      workbenchCommandRegistry: t.get(f4),
      workspaceRole: O_k(n.glassWorkspaceRole),
      workspaceId: n.isGlass ? i.getWorkspace().id : void 0
    };
  });
}
function O_k(e) {
  switch (e) {
    case "rootWorkspace":
      return "root";
    case "agentWorkspace":
      return "agent";
    default:
      return "classic";
  }
}
var F_k = e => e?.installedPlugins,
  B_k = [],
  U_k = e => e?.marketplaces,
  $_k = [];
function brn(e, t, n) {
  QIr(e).info(x_k({
    input: t,
    ...n
  }));
}
function H_k(e, t) {
  const [n, i] = vrn({
    descriptors: $_k,
    status: "pending"
  });
  return uje(() => {
    let r = !1;
    const s = () => {
      e.getSkillDescriptors().then(a => {
        r || i({
          descriptors: a,
          status: "resolved"
        });
      }).catch(a => {
        brn(t, "scan", {
          error: a instanceof Error ? a.message : String(a)
        }), r || i(c => ({
          ...c,
          status: "failed"
        }));
      });
    };
    s();
    const o = e.onDidChangeSkillDescriptors(s);
    return () => {
      r = !0, o.dispose();
    };
  }, [t, e]), n;
}
var W_k = {
  id: void 0,
  status: "notNeeded"
};
function G_k(e, t, n, i) {
  const [r, s] = vrn({
    id: void 0,
    status: "pending"
  });
  return uje(() => {
    if (!n || !i) return;
    let o = !1;
    const a = () => {
      e.getScopedDashboardProfile().then(l => {
        l.numericId === void 0 && brn(t, "identity", {
          detail: `noNumericId authenticated=${e.isAuthenticated()}`
        }), o || s(l.numericId === void 0 ? {
          id: void 0,
          status: "failed"
        } : {
          id: l.numericId,
          status: "resolved"
        });
      }).catch(l => {
        brn(t, "identity", {
          error: l instanceof Error ? l.message : String(l)
        }), o || s({
          id: void 0,
          status: "failed"
        });
      });
    };
    a();
    const c = e.onDidChangeAccessToken(a);
    return () => {
      o = !0, c.dispose();
    };
  }, [i, e, n, t]), n ? r : W_k;
}
function j_k(e, t) {
  const [n, i] = vrn({
    path: void 0,
    status: "pending"
  });
  return uje(() => {
    let r = !1;
    return e.userHome().then(s => {
      r || i({
        path: s.fsPath,
        status: "resolved"
      });
    }).catch(s => {
      brn(t, "home", {
        error: s instanceof Error ? s.message : String(s)
      }), r || i({
        path: void 0,
        status: "failed"
      });
    }), () => {
      r = !0;
    };
  }, [t, e]), n;
}
function V_k(e) {
  const [t, n] = vrn(() => e.getTeamId());
  return uje(() => {
    const i = () => n(e.getTeamId());
    i();
    const r = e.onDidChangeActiveTeamId(i);
    return () => r.dispose();
  }, [e]), t;
}
var q_k = {
  isAdmin: void 0,
  status: "notNeeded"
};
function z_k(e, t, n, i) {
  const [r, s] = vrn({
    isAdmin: void 0,
    status: "pending"
  });
  return uje(() => {
    if (!n) return;
    let o = !1;
    const a = () => {
      if (o || s({
        isAdmin: void 0,
        status: "pending"
      }), i === void 0) {
        o || s({
          isAdmin: !1,
          status: "resolved"
        });
        return;
      }
      e.getTeams().then(l => {
        if (o || e.getTeamId() !== i) return;
        const u = l.find(h => h.id === i);
        if (u === void 0) {
          brn(t, "teamAdmin", {
            detail: `selectedTeamMissing teams=${l.length}`
          }), s({
            isAdmin: void 0,
            status: "failed"
          });
          return;
        }
        s({
          isAdmin: u.grantedPermissions.includes(IEi.ManageTeamPlugins),
          status: "resolved"
        });
      }).catch(l => {
        o || (brn(t, "teamAdmin", {
          error: l instanceof Error ? l.message : String(l)
        }), s({
          isAdmin: void 0,
          status: "failed"
        }));
      });
    };
    a();
    const c = e.onDidChangeAccessToken(a);
    return () => {
      o = !0, c.dispose();
    };
  }, [e, n, t, i]), n ? r : q_k;
}
function K_k(e) {
  const [t, n] = vrn(() => bZn.every(i => e.getCommand(i) !== void 0));
  return uje(() => {
    const i = o => {
      bZn.includes(o) && n(bZn.every(a => e.getCommand(a) !== void 0));
    };
    i(bZn[0]);
    const r = e.onDidRegisterCommand(i),
      s = e.onDidUnregisterCommand(i);
    return () => {
      r.dispose(), s.dispose();
    };
  }, [e]), t;
}
function Y_k(e, t, n) {
  const i = H_k(e.primitiveSourceService, e.loggerService),
    r = i.descriptors,
    s = j_k(e.pathService, e.loggerService),
    o = s.path,
    a = kxe(e.experimentService, "publish_user_skills"),
    c = XIr(e.pluginsProviderService.pluginsCache, F_k) ?? B_k,
    l = VPm(() => a ? t === void 0 ? bce("emptyPath") : o === void 0 ? bce("homeUnresolved") : R_k({
      filePath: t,
      userHomePath: o,
      skillDescriptors: r,
      installedPlugins: c.map(y => y.plugin)
    }) : bce("gateOff"), [t, c, a, r, o]),
    u = G_k(e.cursorAuthenticationService, e.loggerService, l.kind === "publishedBy", n),
    h = XIr(e.pluginsProviderService.pluginsCache, U_k),
    p = V_k(e.cursorAuthenticationService),
    g = $Ta({
      teamId: p,
      marketplaces: h,
      isTeamPluginsAdmin: void 0
    }),
    f = z_k(e.cursorAuthenticationService, e.loggerService, l.kind === "publishable" && g === "adminUnresolved", p),
    v = $Ta({
      teamId: p,
      marketplaces: h,
      isTeamPluginsAdmin: f.status === "failed" ? !0 : f.isAdmin
    }),
    b = VPm(() => {
      if (t === void 0) return "none";
      const y = qQ(t);
      return r.find(E => qQ(E.filePath) === y)?.scope ?? "none";
    }, [t, r]);
  return {
    state: D_k(M_k(l, u.id), v),
    gate: a,
    home: s.status,
    identity: u.status,
    scan: i.status,
    descriptors: r.length,
    matched: b,
    memberPublish: v
  };
}
function X_k(e, t, n) {
  const {
      filePath: i
    } = n,
    r = i !== void 0 && bit(i),
    s = qPm(n);
  uje(() => {
    s.current = n;
  });
  const o = qPm(void 0);
  uje(() => {
    if (!r || i === void 0) return;
    const a = QIr(e.loggerService),
      c = Date.now();
    return o.current = void 0, a.info(T_k({
      workspace: e.workspaceRole,
      workspaceId: e.workspaceId,
      surface: t,
      path: i
    })), () => {
      const l = s.current;
      a.info(I_k({
        lastVerdict: l.verdict,
        lastReason: l.reason,
        mountedMs: Date.now() - c,
        descriptors: l.descriptors,
        liveMissingCommands: bZn.filter(u => e.workbenchCommandRegistry.getCommand(u) === void 0).length,
        liveGate: e.experimentService.getFeatureGateProperty("publish_user_skills").nonReactive()
      }));
    };
  }, [i, e, r, t]), uje(() => {
    if (!r) return;
    const a = E_k(n);
    o.current !== a && (o.current = a, QIr(e.loggerService).info(a));
  });
}
function Z_k(e) {
  return e === void 0 ? "Last synced recently" : `Last synced ${E5(new Date(e), !0, !0)}`;
}