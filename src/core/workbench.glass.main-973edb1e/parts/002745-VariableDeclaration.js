var qnc,
  $Ms,
  mMv,
  HMs,
  znc = L({
    "skillPublicationService.js"() {
      "use strict";

      E(), _a(), Xn(), qt(), Ve(), M_(), ds(), Un(), kt(), Xi(), Gs(), sb(), s_(), Rs(), yR(), xw(), LJt(), $o(), ao(), sh(), fNn(), $6w(), W6w(), rMv(), E6n(), aMv(), dMv(), Q6w(), J6w(), OE(), qnc = 3e4, $Ms = Qn("skillPublicationService"), mMv = {
        pendingPublications: [],
        runningOperations: []
      }, HMs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(), this.clipboardService = t, this.commandService = e, this.cursorAuthenticationService = n, this.cursorCredsService = i, this.editorService = r, this.logService = s, this.notificationService = o, this.pathService = a, this.pluginsProviderService = l, this.primitiveSourceService = c, this.progressService = u, this.workbenchEnvironmentService = d, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._pending = new Map(), this._pendingRetirements = this._register(new ua()), this._running = new Map(), this._snapshot = mMv;
        }
        get snapshot() {
          return this._snapshot;
        }
        reserveSkillOperation(t, e) {
          if (!this._running.has(t)) return this._running.set(t, e), this.notifyChanged(), On(() => {
            this._running.get(t) === e && (this._running.delete(t), this.notifyChanged());
          });
        }
        registerSkillRelocation({
          identity: t,
          skill: e,
          destinationFilePath: n,
          destinationInAgentStore: i
        }) {
          const r = _ce(n);
          this.setPending(t, e, {
            published: !1,
            destinationFilePath: r,
            inAgentStore: i
          }), this.armRelocationRetirement(t, r);
        }
        async publishSkill({
          skill: t
        }) {
          if ($be(t.filePath)) {
            this.notificationService.error("Built-in skills cannot be published.");
            return;
          }
          const e = t.inAgentStore === !0,
            n = await this.pathService.userHome();
          if (!e && !Hkf(t.filePath, n.fsPath)) {
            this.notificationService.error("Only your personal skills in ~/.cursor/skills can be published.");
            return;
          }
          if (this.cursorAuthenticationService.getTeamId() === void 0) {
            this.notificationService.error(Gnc);
            return;
          }
          await this.runOperation(t, "publish", async ({
            register: i,
            retire: r
          }) => {
            const s = e ? await this.moveOutOfStoreForPublish(t, i) : t.filePath;
            if (s === void 0) return;
            let o = !1;
            await j6w({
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
              name: t.name,
              description: t.description
            }), e && !o && r();
          });
        }
        async syncSkill({
          skill: t,
          pluginId: e
        }) {
          await this.runOperation(t, "sync", async () => H6w(this.flowDeps(), {
            pluginId: e,
            name: t.name,
            description: t.description
          }));
        }
        async unpublishSkill({
          skill: t,
          pluginId: e
        }) {
          await this.runOperation(t, "unpublish", async ({
            identity: n,
            register: i
          }) => {
            let r;
            await Z6w({
              ...this.flowDeps(),
              onLocalSkillRestored: s => {
                r = e5w(s, n), i({
                  pluginId: e,
                  published: !0,
                  destinationFilePath: r,
                  inAgentStore: !1
                });
              }
            }, {
              pluginId: e,
              name: t.name
            }), r !== void 0 && (await this.moveIntoStoreAfterUnpublish(t, r, i));
          });
        }
        async moveOutOfStoreForPublish(t, e) {
          const n = await this.runStoreMove("moveOutOfStore", t.name, t.filePath);
          if (!n.deleted || n.filesMove === void 0) {
            this.notify(K6w({
              skillName: t.name,
              result: n
            }));
            return;
          }
          const i = sMv({
            nextDir: n.filesMove.nextDir,
            sourceFilePath: t.filePath
          });
          return e({
            published: !1,
            destinationFilePath: i,
            inAgentStore: !0
          }), await this.retargetEditorsQuietly(t.name, n.filesMove), i;
        }
        async moveIntoStoreAfterUnpublish(t, e, n) {
          if ((await this.resolveStoreMoveAvailability()) !== "available") {
            n({
              published: !1,
              destinationFilePath: e,
              inAgentStore: !1
            });
            return;
          }
          const i = await this.runStoreMove("moveToStore", t.name, e);
          i.deleted && i.filesMove !== void 0 ? (n({
            published: !1,
            destinationFilePath: sMv({
              nextDir: i.filesMove.nextDir,
              sourceFilePath: e
            }),
            inAgentStore: !0
          }), await this.retargetEditorsQuietly(t.name, i.filesMove)) : n({
            published: !1,
            destinationFilePath: e,
            inAgentStore: !1
          }), this.notify(Y6w({
            skillName: t.name,
            result: i
          }));
        }
        async resolveStoreMoveAvailability() {
          let t = [];
          try {
            t = (await this.commandService.executeCommand(L1r)) ?? [];
          } catch (e) {
            this.logService.trace(`Could not read the Agent Store skill roots: ${e instanceof Error ? e.message : String(e)}`);
          }
          return oMv({
            privacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum(),
            agentStoreSkillsDirs: t
          });
        }
        async runStoreMove(t, e, n) {
          try {
            return await this.progressService.withProgress({
              location: 15,
              title: t === "moveToStore" ? `Syncing "${e}"...` : `Unsyncing "${e}"...`
            }, async () => await X6w(this.commandService, t, n));
          } catch (i) {
            return this.logService.warn(`Could not run the Agent Store move for skill "${e}": ${i instanceof Error ? i.message : String(i)}`), {
              confirmed: !1,
              deleted: !1,
              storeUnavailable: !0
            };
          }
        }
        async retargetEditors(t) {
          await iMv({
            commandService: this.commandService,
            editorService: this.editorService,
            isGlass: this.workbenchEnvironmentService.isGlass === !0,
            pathService: this.pathService,
            workbenchEnvironmentService: this.workbenchEnvironmentService
          }, t);
        }
        async retargetEditorsQuietly(t, e) {
          try {
            await this.retargetEditors(e);
          } catch (n) {
            this.logService.warn(`Could not move the editors open on skill "${t}" to its new path: ${n instanceof Error ? n.message : String(n)}`);
          }
        }
        notify(t) {
          this.notificationService.notify({
            severity: hMv[t.severity],
            message: t.message
          });
        }
        async runOperation(t, e, n) {
          const i = jMs(t.filePath);
          if (i === void 0) {
            this.notificationService.error(`Cannot ${e} '${t.name}': it is not inside a skills directory.`);
            return;
          }
          const r = this.reserveSkillOperation(i, e);
          if (r === void 0) return;
          let s = !1;
          try {
            await n({
              identity: i,
              register: o => {
                s = !0, this.setPending(i, t, o);
              },
              retire: () => {
                s = !1, this.retirePending(i);
              }
            });
          } finally {
            r.dispose(), s && this.armRetirement(i);
          }
        }
        setPending(t, e, n) {
          this._pendingRetirements.deleteAndDispose(t), this._pending.set(t, {
            identity: t,
            rowWhenStarted: e,
            pluginId: n.pluginId,
            published: n.published,
            destinationFilePath: n.destinationFilePath === void 0 ? void 0 : _ce(n.destinationFilePath),
            inAgentStore: n.inAgentStore
          }), this.notifyChanged();
        }
        armRetirement(t) {
          const e = new Pt();
          e.add(sn.once(this.primitiveSourceService.onDidChangeSkillDescriptors)(() => this.retirePending(t))), e.add($l(() => this.retirePending(t), qnc)), this._pendingRetirements.set(t, e);
        }
        armRelocationRetirement(t, e) {
          const n = new Pt();
          n.add(this.primitiveSourceService.onDidChangeSkillDescriptors(() => {
            this.retireWhenDestinationListed(t, e);
          })), n.add($l(() => this.retirePending(t), qnc)), this._pendingRetirements.set(t, n);
        }
        async retireWhenDestinationListed(t, e) {
          const n = this._pending.get(t),
            i = await this.primitiveSourceService.getSkillDescriptors();
          n === void 0 || this._pending.get(t) !== n || i.some(r => _ce(r.filePath) === e) && this.retirePending(t);
        }
        retirePending(t) {
          this._pending.delete(t) && (this._pendingRetirements.deleteAndDispose(t), this.notifyChanged());
        }
        notifyChanged() {
          this._snapshot = {
            pendingPublications: [...this._pending.values()],
            runningOperations: [...this._running].map(([t, e]) => ({
              identity: t,
              kind: e
            }))
          }, this._onDidChange.fire();
        }
        flowDeps() {
          return this._marketplaceProvider ??= mNn(this.cursorAuthenticationService), {
            authService: this.cursorAuthenticationService,
            commandService: this.commandService,
            notificationService: this.notificationService,
            progressService: this.progressService,
            pluginsProviderService: this.pluginsProviderService,
            marketplaceProvider: this._marketplaceProvider,
            onSkillFilesMoved: async t => this.retargetEditors(t)
          };
        }
      }, HMs = Ae([F(0, Wf), F(1, sr), F(2, ts), F(3, Fv), F(4, mr), F(5, Ni), F(6, $r), F(7, yd), F(8, Gx), F(9, WKe), F(10, HS), F(11, cs)], HMs), us.registerCommand(uMv, async (t, e) => {
        const n = V6w(e);
        return (await t.get(r0).openDialog({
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
      }), Cn($Ms, HMs, 1);
    }
  });
import { c as Vnc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useInsertionEffect as t5w, useRef as n5w } from "./react-runtime/react/esm-index-production.js";
function fMv(t) {
  const e = Vnc(3),
    n = n5w(t);
  let i, r;
  return e[0] !== t ? (i = () => {
    n.current = t;
  }, r = [t], e[0] = t, e[1] = i, e[2] = r) : (i = e[1], r = e[2]), t5w(i, r), n;
}
function su(t) {
  const e = Vnc(2),
    n = fMv(t);
  let i;
  return e[0] !== n ? (i = (...r) => {
    const s = r;
    return n.current(...s);
  }, e[0] = n, e[1] = i) : i = e[1], i;
}
function men(t) {
  const e = Vnc(2),
    n = fMv(t);
  let i;
  return e[0] !== n ? (i = (...s) => {
    const o = s;
    return n.current(...o);
  }, e[0] = n, e[1] = i) : i = e[1], t === void 0 ? void 0 : i;
}
var a9i = L({
  "use-stable-callback.react.js"() {
    "use strict";

    E();
  }
});
import { useCallback as gMv, useEffect as vMv, useMemo as i5w, useRef as Knc, useState as r5w, useSyncExternalStore as s5w } from "./react-runtime/react/esm-index-production.js";
function Ync(t) {
  const e = Knc(t);
  return dm(e.current, t) || (e.current = t), e.current;
}
function WMs(t, e) {
  const n = gMv(r => {
      const s = {
        beginUpdate() {},
        endUpdate() {
          r();
        },
        handlePossibleChange() {},
        handleChange() {}
      };
      return t.addObserver(s), r(), () => t.removeObserver(s);
    }, [t]),
    i = gMv(() => e ? e(t.get()) : t.get(), [t, e]);
  return s5w(n, i);
}
function I6n(...t) {
  const [e, n] = r5w(0),
    i = Knc(t);
  return vMv(() => {
    const r = [];
    for (const s of i.current) s !== void 0 && r.push(s(() => n(o => o + 1)));
    return () => {
      for (const s of r) s.dispose();
    };
  }, []), e;
}
function $Be(t, e) {
  const n = i5w(() => t.getFeatureGateProperty(e), [t, e]);
  return YO(n);
}
function _Mv(t, e, n) {
  const i = Knc(!1);
  vMv(() => {
    i.current || !n || (i.current = !0, t.checkFeatureGate(e, {
      disableExposureLog: !1
    }));
  }, [t, e, n]);
}
function bMv(t, e, n) {
  const i = $Be(t, e);
  return _Mv(t, e, n), i;
}
var bce = L({
  "customizeReactHooks.react.js"() {
    "use strict";

    E(), ho(), Wut(), a9i();
  }
});
function GMs(t) {
  return t.getLogger(l9i) ?? t.createLogger(l9i, {
    name: yMv
  });
}
function o5w(t, e, n) {
  GMs(t), t.setVisibility(l9i, !0), e.showChannel(HPe(l9i, n));
}
function a5w(t) {
  return `mount workspace=${t.workspace} workspaceId=${t.workspaceId ?? "none"} surface=${t.surface} path=${t.path}`;
}
function l5w(t) {
  return `verdict=${t.verdict} reason=${t.reason} commandsReady=${t.commandsReady} gate=${t.gate} memberPublish=${t.memberPublish} home=${t.home} identity=${t.identity} scan=${t.scan} descriptors=${t.descriptors} matched=${t.matched}`;
}
function c5w(t) {
  return `unmount lastVerdict=${t.lastVerdict} lastReason=${t.lastReason} mountedMs=${t.mountedMs} descriptors=${t.descriptors} liveMissingCommands=${t.liveMissingCommands} liveGate=${t.liveGate}`;
}
function u5w(t) {
  const e = t.detail !== void 0 ? ` detail=${t.detail}` : ` error=${t.error ?? "unknown"}`;
  return `inputFailed input=${t.input}${e}`;
}
var l9i,
  yMv,
  Xnc,
  Qnc = L({
    "skillPublishDiagnostics.js"() {
      "use strict";

      E(), aN(), l9i = "cursorSkillPublish", yMv = "Skill Publishing", Xnc = "workbench.action.customize.openSkillPublishLogs";
    }
  });
function Znc(t) {
  const {
    teamId: e,
    marketplaces: n,
    isTeamPluginsAdmin: i
  } = t;
  if (e === void 0 || n === void 0) return "allowed";
  const r = n.find(s => s.teamId === e && RNa(s));
  return r === void 0 || r.allowUserPublish !== !1 ? "allowed" : i === void 0 ? "adminUnresolved" : i ? "allowed" : "blockedByTeam";
}
var SMv = L({
  "memberPublishAccess.js"() {
    "use strict";

    E(), Rt();
  }
});
function Gye(t) {
  return {
    kind: "notSkill",
    reason: t
  };
}
function d5w(t) {
  const e = Number(t.updatedAt);
  return Number.isFinite(e) && e > 0 ? e : void 0;
}
function h5w(t) {
  const {
    filePath: e,
    skillDescriptors: n,
    installedPlugins: i
  } = t;
  if (e.length === 0) return Gye("emptyPath");
  if ($be(e)) return Gye("builtinSkill");
  const r = _ce(e),
    s = n.find(o => _ce(o.filePath) === r);
  if (s === void 0) return Gye("noDescriptor");
  if (s.scope === "plugin") {
    if (s.pluginId === void 0) return Gye("pluginWithoutId");
    const o = i.find(l => l.id === s.pluginId);
    if (o === void 0) return Gye("pluginNotInstalled");
    const a = o.publisher?.ownerUserId;
    return a === void 0 ? Gye("pluginUnpublished") : {
      kind: "publishedBy",
      ownerUserId: a,
      published: {
        kind: "publishedByYou",
        skill: s,
        pluginId: s.pluginId,
        lastSyncedAtMs: d5w(o)
      }
    };
  }
  return s.inAgentStore !== !0 && !Hkf(e, t.userHomePath) ? Gye("notUserOwnedPath") : {
    kind: "publishable",
    skill: s
  };
}
function p5w(t, e) {
  return t.kind !== "publishedBy" ? t : e === void 0 ? Gye("currentUserUnresolved") : t.ownerUserId === e ? t.published : Gye("publishedByOtherUser");
}
function m5w(t, e) {
  if (t.kind !== "publishable") return t;
  switch (e) {
    case "allowed":
      return t;
    case "blockedByTeam":
      return Gye("memberPublishDisabled");
    case "adminUnresolved":
      return Gye("teamAdminUnresolved");
  }
}
var f5w = L({
  "skillPublishState.js"() {
    "use strict";

    E(), xw(), E6n();
  }
});
import { useCallback as kMv, useSyncExternalStore as g5w } from "./react-runtime/react/esm-index-production.js";
function wMv(t) {
  return g5w(kMv(e => {
    const n = t.onDidChange(e);
    return () => n.dispose();
  }, [t]), kMv(() => t.snapshot, [t]));
}
var CMv = L({
    "useSkillPublication.react.js"() {
      "use strict";

      E();
    }
  }),
  v5w = L({
    "skillPublishMenu.css"() {}
  });
import { useCallback as qMs, useEffect as cdt, useMemo as TMv, useRef as EMv, useState as x6n } from "./react-runtime/react/esm-index-production.js";
import _5w from "./react-runtime/react-dom/esm-client-production.js";
import { jsx as rre, jsxs as Jnc, Fragment as b5w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IMv(t) {
  return t.invokeFunction(e => {
    const n = e.get(cs),
      i = e.get(kr);
    return {
      clipboardService: e.get(Wf),
      cursorAuthenticationService: e.get(ts),
      cursorCredsService: e.get(Fv),
      experimentService: e.get(Pr),
      loggerService: e.get(gA),
      notificationService: e.get($r),
      pathService: e.get(yd),
      pluginsProviderService: e.get(Gx),
      primitiveSourceService: e.get(WKe),
      skillPublicationService: e.get($Ms),
      workbenchCommandRegistry: e.get(yV),
      workspaceRole: y5w(n.glassWorkspaceRole),
      workspaceId: n.isGlass ? i.getWorkspace().id : void 0
    };
  });
}
function y5w(t) {
  switch (t) {
    case "rootWorkspace":
      return "root";
    case "agentWorkspace":
      return "agent";
    default:
      return "classic";
  }
}
function A6n(t, e, n) {
  GMs(t).info(u5w({
    input: e,
    ...n
  }));
}
function S5w(t, e) {
  const [n, i] = x6n({
    descriptors: MMv,
    status: "pending"
  });
  return cdt(() => {
    let r = !1;
    const s = () => {
      t.getSkillDescriptors().then(a => {
        r || i({
          descriptors: a,
          status: "resolved"
        });
      }).catch(a => {
        A6n(e, "scan", {
          error: a instanceof Error ? a.message : String(a)
        }), r || i(l => ({
          ...l,
          status: "failed"
        }));
      });
    };
    s();
    const o = t.onDidChangeSkillDescriptors(s);
    return () => {
      r = !0, o.dispose();
    };
  }, [e, t]), n;
}
function k5w(t, e, n, i) {
  const [r, s] = x6n({
    id: void 0,
    status: "pending"
  });
  return cdt(() => {
    if (!n || !i) return;
    let o = !1;
    const a = () => {
      t.getScopedDashboardProfile().then(c => {
        c.numericId === void 0 && A6n(e, "identity", {
          detail: `noNumericId authenticated=${t.isAuthenticated()}`
        }), o || s(c.numericId === void 0 ? {
          id: void 0,
          status: "failed"
        } : {
          id: c.numericId,
          status: "resolved"
        });
      }).catch(c => {
        A6n(e, "identity", {
          error: c instanceof Error ? c.message : String(c)
        }), o || s({
          id: void 0,
          status: "failed"
        });
      });
    };
    a();
    const l = t.onDidChangeAccessToken(a);
    return () => {
      o = !0, l.dispose();
    };
  }, [i, t, n, e]), n ? r : DMv;
}
function w5w(t, e) {
  const [n, i] = x6n({
    path: void 0,
    status: "pending"
  });
  return cdt(() => {
    let r = !1;
    return t.userHome().then(s => {
      r || i({
        path: s.fsPath,
        status: "resolved"
      });
    }).catch(s => {
      A6n(e, "home", {
        error: s instanceof Error ? s.message : String(s)
      }), r || i({
        path: void 0,
        status: "failed"
      });
    }), () => {
      r = !0;
    };
  }, [e, t]), n;
}
function C5w(t) {
  const [e, n] = x6n(() => t.getTeamId());
  return cdt(() => {
    const i = () => n(t.getTeamId());
    i();
    const r = t.onDidChangeActiveTeamId(i);
    return () => r.dispose();
  }, [t]), e;
}
function T5w(t, e, n, i) {
  const [r, s] = x6n({
    isAdmin: void 0,
    status: "pending"
  });
  return cdt(() => {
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
      t.getTeams().then(c => {
        if (o || t.getTeamId() !== i) return;
        const u = c.find(d => d.id === i);
        if (u === void 0) {
          A6n(e, "teamAdmin", {
            detail: `selectedTeamMissing teams=${c.length}`
          }), s({
            isAdmin: void 0,
            status: "failed"
          });
          return;
        }
        s({
          isAdmin: u.grantedPermissions.includes(Z1r.ManageTeamPlugins),
          status: "resolved"
        });
      }).catch(c => {
        o || (A6n(e, "teamAdmin", {
          error: c instanceof Error ? c.message : String(c)
        }), s({
          isAdmin: void 0,
          status: "failed"
        }));
      });
    };
    a();
    const l = t.onDidChangeAccessToken(a);
    return () => {
      o = !0, l.dispose();
    };
  }, [t, n, e, i]), n ? r : NMv;
}
function E5w(t) {
  const [e, n] = x6n(() => T6n.every(i => t.getCommand(i) !== void 0));
  return cdt(() => {
    const i = o => {
      T6n.includes(o) && n(T6n.every(a => t.getCommand(a) !== void 0));
    };
    i(T6n[0]);
    const r = t.onDidRegisterCommand(i),
      s = t.onDidUnregisterCommand(i);
    return () => {
      r.dispose(), s.dispose();
    };
  }, [t]), e;
}
function I5w(t, e, n) {
  const i = S5w(t.primitiveSourceService, t.loggerService),
    r = i.descriptors,
    s = w5w(t.pathService, t.loggerService),
    o = s.path,
    a = $Be(t.experimentService, "publish_user_skills"),
    l = WMs(t.pluginsProviderService.pluginsCache, AMv) ?? RMv,
    c = TMv(() => a ? e === void 0 ? Gye("emptyPath") : o === void 0 ? Gye("homeUnresolved") : h5w({
      filePath: e,
      userHomePath: o,
      skillDescriptors: r,
      installedPlugins: l.map(b => b.plugin)
    }) : Gye("gateOff"), [e, l, a, r, o]),
    u = k5w(t.cursorAuthenticationService, t.loggerService, c.kind === "publishedBy", n),
    d = WMs(t.pluginsProviderService.pluginsCache, PMv),
    h = C5w(t.cursorAuthenticationService),
    p = Znc({
      teamId: h,
      marketplaces: d,
      isTeamPluginsAdmin: void 0
    }),
    f = T5w(t.cursorAuthenticationService, t.loggerService, c.kind === "publishable" && p === "adminUnresolved", h),
    g = Znc({
      teamId: h,
      marketplaces: d,
      isTeamPluginsAdmin: f.status === "failed" ? !0 : f.isAdmin
    }),
    _ = TMv(() => {
      if (e === void 0) return "none";
      const b = _ce(e);
      return r.find(S => _ce(S.filePath) === b)?.scope ?? "none";
    }, [e, r]);
  return {
    state: m5w(p5w(c, u.id), g),
    gate: a,
    home: s.status,
    identity: u.status,
    scan: i.status,
    descriptors: r.length,
    matched: _,
    memberPublish: g
  };
}
function x5w(t, e, n) {
  const {
      filePath: i
    } = n,
    r = i !== void 0 && Qat(i),
    s = EMv(n);
  cdt(() => {
    s.current = n;
  });
  const o = EMv(void 0);
  cdt(() => {
    if (!r || i === void 0) return;
    const a = GMs(t.loggerService),
      l = Date.now();
    return o.current = void 0, a.info(a5w({
      workspace: t.workspaceRole,
      workspaceId: t.workspaceId,
      surface: e,
      path: i
    })), () => {
      const c = s.current;
      a.info(c5w({
        lastVerdict: c.verdict,
        lastReason: c.reason,
        mountedMs: Date.now() - l,
        descriptors: c.descriptors,
        liveMissingCommands: T6n.filter(u => t.workbenchCommandRegistry.getCommand(u) === void 0).length,
        liveGate: t.experimentService.getFeatureGateProperty("publish_user_skills").nonReactive()
      }));
    };
  }, [i, t, r, e]), cdt(() => {
    if (!r) return;
    const a = l5w(n);
    o.current !== a && (o.current = a, GMs(t.loggerService).info(a));
  });
}
function A5w(t) {
  return t === void 0 ? "Last synced recently" : `Last synced ${IY(new Date(t), !0, !0)}`;
}
function xMv({
  services: t,
  filePath: e,
  surface: n
}) {
  const i = E5w(t.workbenchCommandRegistry),
    {
      state: r,
      gate: s,
      home: o,
      identity: a,
      scan: l,
      descriptors: c,
      matched: u,
      memberPublish: d
    } = I5w(t, e, i),
    h = r.kind === "notSkill" || !i,
    p = r.kind === "notSkill" ? r.reason : i ? "none" : "commandsUnready";
  x5w(t, n, {
    filePath: e,
    verdict: h ? "hidden" : "shown",
    reason: p,
    commandsReady: i,
    gate: s,
    home: o,
    identity: a,
    scan: l,
    descriptors: c,
    matched: u,
    memberPublish: d
  });
  const {
      clipboardService: f,
      cursorCredsService: g,
      notificationService: _,
      skillPublicationService: b
    } = t,
    {
      runningOperations: y
    } = wMv(b),
    S = r.kind === "notSkill" ? void 0 : jMs(r.skill.filePath),
    k = y.some(M => M.identity === S),
    w = qMs(() => {
      r.kind === "publishable" && b.publishSkill({
        skill: r.skill
      });
    }, [b, r]),
    T = qMs(() => {
      r.kind === "publishedByYou" && b.syncSkill({
        skill: r.skill,
        pluginId: r.pluginId
      });
    }, [b, r]),
    I = qMs(() => {
      r.kind === "publishedByYou" && b.unpublishSkill({
        skill: r.skill,
        pluginId: r.pluginId
      });
    }, [b, r]),
    A = qMs(() => {
      r.kind === "publishedByYou" && Onc({
        clipboardService: f,
        notificationService: _,
        link: Lnc({
          websiteUrl: g.getWebsiteUrl(),
          pluginId: r.pluginId
        })
      });
    }, [f, g, _, r]);
  if (h) return null;
  const P = r.kind === "publishedByYou";
  return Jnc(mn, {
    children: [rre(mn.Trigger, {
      disabled: k,
      children: rre(Fn, {
        "aria-label": P ? "Skill publishing" : "Publish skill",
        className: "skill-publish-menu__trigger",
        disabled: k,
        size: "md",
        tone: "secondary",
        variant: "outline",
        leadingIcon: "link",
        trailingIcon: "chevron-down",
        children: rre("span", {
          children: P ? "Published" : "Publish"
        })
      })
    }), rre(mn.Content, {
      "aria-label": "Skill publishing",
      minWidth: 260,
      children: r.kind === "publishedByYou" ? Jnc(b5w, {
        children: [rre(mn.Section, {
          children: rre(mn.Item, {
            disabled: !0,
            children: A5w(r.lastSyncedAtMs)
          })
        }), Jnc(mn.Section, {
          children: [rre(mn.Item, {
            leading: rre($t, {
              name: "refresh"
            }),
            onSelect: T,
            children: "Sync"
          }), rre(mn.Item, {
            leading: rre($t, {
              name: "lock"
            }),
            onSelect: I,
            children: "Unpublish"
          }), rre(mn.Item, {
            leading: rre($t, {
              name: "copy"
            }),
            onSelect: A,
            children: "Copy link"
          })]
        })]
      }) : rre(mn.Section, {
        children: rre(mn.Item, {
          description: "All team members can view",
          leading: rre($t, {
            name: "share"
          }),
          onSelect: w,
          children: "Publish"
        })
      })
    })]
  });
}
function R5w(t, {
  container: e,
  filePath: n
}) {
  fMi();
  const i = IMv(t),
    r = Qr(e),
    s = pV.get(r) ?? r.document.body,
    o = _5w.createRoot(e);
  return o.render(rre(mF, {
    root: s,
    children: rre(xMv, {
      filePath: n,
      services: i,
      surface: "editorTitle"
    })
  })), {
    dispose: () => {
      queueMicrotask(() => o.unmount());
    }
  };
}