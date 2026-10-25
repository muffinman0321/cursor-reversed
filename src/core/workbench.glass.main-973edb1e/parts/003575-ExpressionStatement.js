t$n.UpdatesCheckInterval = 1e3 * 60 * 60 * 12, t$n = Ae([Hw(0, _n), Hw(1, mr), Hw(2, NG), Hw(3, $D), Hw(4, Gxt), Hw(5, fi), Hw(6, $r), Hw(7, Tbe), Hw(8, mU), Hw(9, Ec), Hw(10, HS), Hw(11, i9e), Hw(12, Dh), Hw(13, FPb), Hw(14, _c), Hw(15, Dr), Hw(16, gye), Hw(17, Ni), Hw(18, nd), Hw(19, FVi), Hw(20, Cp), Hw(21, Vr), Hw(22, O0), Hw(23, yi), Hw(24, ud), Hw(25, pL), Hw(26, rh), Hw(27, kr), Hw(28, bb), Hw(29, Zy), Hw(30, Pl), Hw(31, Yae), Hw(32, ts), Hw(33, cs), Hw(34, Pr)], t$n), E(), Lt(), Ve(), qx(), ao(), FA(), kTt(), id(), bd();
var lQc = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), r.isWorkspaceTrustEnabled() && s.workspaceTrustInitialized.then(() => {
      const a = new class {
        async participate(l) {
          const c = o.getCursorExtensionsIsolationEnabled() && !n.isExtensionDevelopment;
          if (l && !c) await i.updateExtensionsEnablementsWhenWorkspaceTrustChanges();else if (n.remoteAuthority) e.reload();else {
            const u = await t.stopExtensionHosts(D(6258, null));
            await i.updateExtensionsEnablementsWhenWorkspaceTrustChanges(), u && t.startExtensionHosts();
          }
        }
      }();
      this._register(s.addWorkspaceTrustTransitionParticipant(a));
    });
  }
};
lQc = Ae([F(0, nd), F(1, Ec), F(2, cs), F(3, mU), F(4, vKt), F(5, NM), F(6, hat)], lQc), E(), By(), E(), fo(), By(), n5();
async function VNb(t, e, n, i, r) {
  try {
    const s = await t.getExtensionsControlManifest();
    if (!s.deprecated) return;
    const o = await t.getInstalled(1);
    for (const [a, l] of Object.entries(s.deprecated)) {
      if (!l?.extension) continue;
      const {
        id: c,
        autoMigrate: u,
        preRelease: d
      } = l.extension;
      if (!u) continue;
      const h = o.find(f => Yc(f.identifier, {
        id: a
      }));
      if (!h) continue;
      const p = (await e.getExtensions([{
        id: c,
        preRelease: d
      }], {
        targetPlatform: await t.getTargetPlatform(),
        compatible: !0
      }, Qs.None))[0];
      if (!p) {
        r.info(`Skipping migrating '${h.identifier.id}' extension because, the comaptible target '${c}' extension is not found`);
        continue;
      }
      try {
        r.info(`Migrating '${h.identifier.id}' extension to '${c}' extension...`);
        const f = !i.getDisabledExtensions().some(_ => Yc(_, h.identifier));
        await t.uninstall(h), r.info(`Uninstalled the unsupported extension '${h.identifier.id}'`);
        let g = o.find(_ => Yc(_.identifier, {
          id: c
        }));
        (!g || !g.isPreReleaseVersion && f) && (g = await t.installFromGallery(p, {
          installPreReleaseVersion: !0,
          isMachineScoped: h.isMachineScoped,
          operation: 4,
          context: {
            [i4e]: !0
          }
        }), r.info(`Installed the pre-release extension '${g.identifier.id}'`), f || (await i.disableExtension(g.identifier), r.info(`Disabled the pre-release extension '${g.identifier.id}' because the unsupported extension '${h.identifier.id}' is disabled`)), u.storage && (n.addToMigrationList(CEt(h.manifest.publisher, h.manifest.name), CEt(g.manifest.publisher, g.manifest.name)), r.info("Added pre-release extension to the storage migration list"))), r.info(`Migrated '${h.identifier.id}' extension to '${c}' extension.`);
      } catch (f) {
        r.error(f);
      }
    }
  } catch (s) {
    r.error(s);
  }
}
Xi(), FA();
var cQc = class {
  constructor(t, e, n, i, r) {
    t.remoteExtensionManagementServer && VNb(t.remoteExtensionManagementServer.extensionManagementService, e, n, i, r), t.webExtensionManagementServer && VNb(t.webExtensionManagementServer.extensionManagementService, e, n, i, r);
  }
};
cQc = Ae([F(0, i9e), F(1, $D), F(2, NVs), F(3, Vxn), F(4, Ni)], cQc), Ri(), er(), r5(), au(), s2(), cz(), S3i(), E(), Lt(), PM(), Ve(), By(), Js(), Bf();
var uQc = class extends at {
  constructor(t, e) {
    super(), this.extensionManagementService = t, this._register(e.completionProvider.register({
      language: "jsonc",
      pattern: "**/settings.json"
    }, {
      _debugDisplayName: "extensionsCompletionProvider",
      provideCompletionItems: async (n, i, r, s) => {
        const o = (c, u) => {
            const d = c.getWordAtPosition(u);
            return d ? new zt(u.lineNumber, d.startColumn, u.lineNumber, d.endColumn) : null;
          },
          a = ANk(n.getValue(), n.getOffsetAt(i)),
          l = o(n, i) ?? zt.fromPositions(i, i);
        if (a.path[0] === "extensions.supportUntrustedWorkspaces" && a.path.length === 2 && a.isAtPropertyKey) {
          let c = [];
          try {
            c = Object.keys(VT(n.getValue())["extensions.supportUntrustedWorkspaces"]);
          } catch {}
          return {
            suggestions: await this.provideSupportUntrustedWorkspacesExtensionProposals(c, l)
          };
        }
        return {
          suggestions: []
        };
      }
    }));
  }
  async provideSupportUntrustedWorkspacesExtensionProposals(t, e) {
    const n = [],
      r = (await this.extensionManagementService.getInstalled()).filter(s => s.manifest.main).filter(s => t.indexOf(s.identifier.id) === -1);
    if (r.length) n.push(...r.map(s => {
      const o = `"${s.identifier.id}": {
	"supported": true,
	"version": "${s.manifest.version}"
},`;
      return {
        label: s.identifier.id,
        kind: 13,
        insertText: o,
        filterText: o,
        range: e
      };
    }));else {
      const s = `"vscode.csharp": {
	"supported": true,
	"version": "0.0.0"
},`;
      n.push({
        label: D(6629, null),
        kind: 13,
        insertText: s,
        filterText: s,
        range: e
      });
    }
    return n;
  }
};
uQc = Ae([F(0, hL), F(1, Dd)], uQc), E(), Lt(), Xn(), rb(), By(), Gs(), Xi(), bd(), F$();
var dQc = class {
  constructor(t, e, n, i, r) {
    this.extensionsManagementService = t, this.extensionsWorkbenchService = e, this.hostService = n, this.logService = i, this.notificationService = r, this.loopCheckForMaliciousExtensions();
  }
  loopCheckForMaliciousExtensions() {
    this.checkForMaliciousExtensions().then(() => pd(1e3 * 60 * 5)).then(() => this.loopCheckForMaliciousExtensions());
  }
  async checkForMaliciousExtensions() {
    try {
      const t = [];
      let e = !1,
        n = !1;
      for (const i of this.extensionsWorkbenchService.installed) i.isMalicious && i.local && (t.push(i.local), e = e || i.runtimeState?.action === "restartExtensions", n = n || i.runtimeState?.action === "reloadWindow");
      t.length && (await this.extensionsManagementService.uninstallExtensions(t.map(i => ({
        extension: i,
        options: {
          remove: !0
        }
      }))), this.notificationService.prompt(Wa.Warning, D(6827, null, t.map(i => i.identifier.id).join(", ")), e || n ? [{
        label: D(e ? 6828 : 6829, null),
        run: () => e ? this.extensionsWorkbenchService.updateRunningExtensions() : this.hostService.reload()
      }] : [], {
        sticky: !0,
        priority: $S.URGENT
      }));
    } catch (t) {
      this.logService.error(t);
    }
  }
};
dQc = Ae([F(0, hL), F(1, O$), F(2, Ec), F(3, Ni), F(4, $r)], dQc), ss(), E(), Lt(), Wm(), ss(), Vi(), $o(), E(), Lt(), Sn(), BO(), vs(), v_();
var oSI = Xa("runtime-extensions-editor-label-icon", yt.extensions, D(6846, null)),
  KNb = class WLt extends MA {
    constructor() {
      super(...arguments), this.resource = st.from({
        scheme: "runtime-extensions",
        path: "default"
      });
    }
    get typeId() {
      return WLt.ID;
    }
    get capabilities() {
      return 10;
    }
    static get instance() {
      return (!WLt._instance || WLt._instance.isDisposed()) && (WLt._instance = new WLt()), WLt._instance;
    }
    getName() {
      return D(6847, null);
    }
    getIcon() {
      return oSI;
    }
    matches(e) {
      return super.matches(e) ? !0 : e instanceof WLt;
    }
  };
KNb.ID = "workbench.runtimeExtensions.input";
var gXi = KNb,
  aSI = class extends ln {
    constructor() {
      super({
        id: "workbench.action.showRuntimeExtensions",
        title: xt(6830, "Show Running Extensions"),
        category: Zi.Developer,
        f1: !0,
        menu: {
          id: Nt.ViewContainerTitle,
          when: ft.equals("viewContainer", "workbench.view.extensions"),
          group: "2_enablement",
          order: 3
        }
      });
    }
    async run(t) {
      await t.get(mr).openEditor(gXi.instance, {
        pinned: !0
      });
    }
  };
Cn(O$, t$n, 0), Ui.as(_p.Configuration).registerConfiguration({
  id: "extensions",
  order: 30,
  title: D(6565, null),
  type: "object",
  properties: {
    "extensions.autoUpdate": {
      enum: [!0, "onlyEnabledExtensions", !1],
      enumItemLabels: [D(6566, null), D(6567, null), D(6568, null)],
      enumDescriptions: [D(6569, null), D(6570, null), D(6571, null)],
      description: D(6572, null),
      default: !0,
      scope: 1,
      tags: ["usesOnlineServices"]
    },
    "extensions.autoCheckUpdates": {
      type: "boolean",
      description: D(6573, null),
      default: !0,
      scope: 1,
      tags: ["usesOnlineServices"]
    },
    "extensions.installCooldownHours": {
      type: "integer",
      minimum: 0,
      default: 0,
      description: D(6574, null),
      scope: 1,
      tags: ["usesOnlineServices"]
    },
    [wil]: {
      type: "number",
      description: D(6575, null),
      default: 6e4,
      scope: 1,
      tags: ["advanced", "usesOnlineServices"]
    },
    "extensions.ignoreRecommendations": {
      type: "boolean",
      description: D(6576, null),
      default: !0
    },
    "extensions.showRecommendationsOnlyOnDemand": {
      type: "boolean",
      deprecationMessage: D(6577, null),
      default: !1,
      tags: ["usesOnlineServices"]
    },
    "extensions.closeExtensionDetailsOnViewChange": {
      type: "boolean",
      description: D(6578, null),
      default: !1
    },
    "extensions.confirmedUriHandlerExtensionIds": {
      type: "array",
      items: {
        type: "string"
      },
      description: D(6579, null),
      default: [],
      scope: 1
    },
    "extensions.webWorker": {
      type: ["boolean", "string"],
      enum: [!0, !1, "auto"],
      enumDescriptions: [D(6580, null), D(6581, null), D(6582, null)],
      description: D(6583, null),
      default: "auto"
    },
    "extensions.supportVirtualWorkspaces": {
      type: "object",
      markdownDescription: D(6584, null),
      patternProperties: {
        "([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$": {
          type: "boolean",
          default: !1
        }
      },
      additionalProperties: !1,
      default: {},
      defaultSnippets: [{
        body: {
          "pub.name": !1
        }
      }]
    },
    "extensions.experimental.affinity": {
      type: "object",
      markdownDescription: D(6585, null),
      patternProperties: {
        "([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$": {
          type: "integer",
          default: 1
        }
      },
      additionalProperties: !1,
      default: {
        "vscodevim.vim": 1,
        "asvetliakov.vscode-neovim": 1
      },
      defaultSnippets: [{
        body: {
          "pub.name": 1
        }
      }]
    },
    [m2l]: {
      type: "object",
      scope: 1,
      markdownDescription: D(6586, null),
      patternProperties: {
        "([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$": {
          type: "object",
          properties: {
            supported: {
              type: ["boolean", "string"],
              enum: [!0, !1, "limited"],
              enumDescriptions: [D(6587, null), D(6588, null), D(6589, null)],
              description: D(6590, null)
            },
            version: {
              type: "string",
              description: D(6591, null)
            }
          }
        }
      }
    },
    "extensions.experimental.deferredStartupFinishedActivation": {
      type: "boolean",
      description: D(6592, null),
      default: !1
    },
    [NDn]: {
      type: "string",
      description: D(6593, null),
      markdownDescription: `Change the Extension Marketplace Service URL.

Using alternative marketplaces is not officially supported, and as per our terms of service, any use of third-party marketplaces and extensions is between you, the marketplace providers, and the extension publishers, and is subject to their terms.

Please restart Cursor after changing for this setting to take effect.`,
      default: "",
      scope: 1,
      tags: ["usesOnlineServices"],
      included: vw,
      policy: {
        name: "ExtensionGalleryServiceUrl",
        minimumVersion: "1.99"
      }
    },
    [T3i]: {
      type: "boolean",
      description: D(6594, null),
      default: !1,
      included: Qw.quality !== "stable"
    },
    [kil]: {
      type: "boolean",
      description: D(6595, null),
      default: !0,
      scope: 1,
      tags: ["onExp", "usesOnlineServices"]
    },
    [rVt]: {
      type: "object",
      markdownDescription: D(6596, null),
      default: "*",
      defaultSnippets: [{
        body: {},
        description: D(6597, null)
      }, {
        body: {
          "*": !0
        },
        description: D(6598, null)
      }],
      scope: 1,
      policy: {
        name: "AllowedExtensions",
        minimumVersion: "1.96",
        description: D(6599, null)
      },
      additionalProperties: !1,
      patternProperties: {
        "([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$": {
          anyOf: [{
            type: ["boolean", "string"],
            enum: [!0, !1, "stable"],
            description: D(6600, null),
            enumDescriptions: [D(6601, null), D(6602, null), D(6603, null)]
          }, {
            type: "array",
            items: {
              type: "string"
            },
            description: D(6604, null)
          }]
        },
        "([a-z0-9A-Z][a-z0-9-A-Z]*)$": {
          type: ["boolean", "string"],
          enum: [!0, !1, "stable"],
          description: D(6605, null),
          enumDescriptions: [D(6606, null), D(6607, null), D(6608, null)]
        },
        "\\*": {
          type: "boolean",
          enum: [!0, !1],
          description: D(6609, null),
          enumDescriptions: [D(6610, null), D(6611, null)]
        }
      }
    }
  }
});
var lSI = Ui.as(w8.JSONContribution);
lSI.registerSchema(GNb, eSI), us.registerCommand("_extensions.manage", (t, e, n, i, r) => {
  const s = t.get(O$),
    o = s.local.find(a => Yc(a.identifier, {
      id: e
    }));
  if (o) s.open(o, {
    tab: n,
    preserveFocus: i,
    feature: r
  });else throw new Error(D(6612, null, e));
}), us.registerCommand("extension.open", async (t, e, n, i, r, s) => {
  const o = t.get(O$),
    a = t.get(sr),
    [l] = await o.getExtensions([{
      id: e
    }], Qs.None);
  return l ? o.open(l, {
    tab: n,
    preserveFocus: i,
    feature: r,
    sideByside: s
  }) : a.executeCommand("_extensions.manage", e, n, i, r);
}), us.registerCommand({
  id: "workbench.extensions.installExtension",
  metadata: {
    description: D(6613, null),
    args: [{
      name: "extensionIdOrVSIXUri",
      description: D(6614, null),
      constraint: t => typeof t == "string" || t instanceof st
    }, {
      name: "options",
      description: "(optional) Options for installing the extension. Object with the following properties: `installOnlyNewlyAddedFromExtensionPackVSIX`: When enabled, VS Code installs only newly added extensions from the extension pack VSIX. This option is considered only when installing VSIX. ",
      isOptional: !0,
      schema: {
        type: "object",
        properties: {
          installOnlyNewlyAddedFromExtensionPackVSIX: {
            type: "boolean",
            description: D(6615, null),
            default: !1
          },
          installPreReleaseVersion: {
            type: "boolean",
            description: D(6616, null),
            default: !1
          },
          donotSync: {
            type: "boolean",
            description: D(6617, null),
            default: !1
          },
          justification: {
            type: ["string", "object"],
            description: D(6618, null)
          },
          enable: {
            type: "boolean",
            description: D(6619, null),
            default: !1
          },
          context: {
            type: "object",
            description: D(6620, null)
          }
        }
      }
    }]
  },
  handler: async (t, e, n) => {
    const i = t.get(O$),
      r = t.get(NG),
      s = t.get($D);
    try {
      if (typeof e == "string") {
        const [o, a] = xpl(e);
        if (i.local.find(c => Yc(c.identifier, {
          id: o,
          uuid: a
        }))?.enablementState === 1) {
          const [c] = await s.getExtensions([{
            id: o,
            preRelease: n?.installPreReleaseVersion
          }], Qs.None);
          if (!c) throw new Error(D(6621, null, e));
          await r.installFromGallery(c, {
            isMachineScoped: n?.donotSync ? !0 : void 0,
            installPreReleaseVersion: n?.installPreReleaseVersion,
            installGivenVersion: !!a,
            context: {
              ...n?.context,
              [REi]: "command"
            }
          });
        } else await i.install(e, {
          version: a,
          installPreReleaseVersion: n?.installPreReleaseVersion,
          context: {
            ...n?.context,
            [REi]: "command"
          },
          justification: n?.justification,
          enable: n?.enable,
          isMachineScoped: n?.donotSync ? !0 : void 0
        }, 15);
      } else {
        const o = st.revive(e);
        await i.install(o, {
          installGivenVersion: !0
        });
      }
    } catch (o) {
      throw Sr(o), o;
    }
  }
}), us.registerCommand({
  id: "workbench.extensions.uninstallExtension",
  metadata: {
    description: D(6622, null),
    args: [{
      name: D(6623, null),
      schema: {
        type: "string"
      }
    }]
  },
  handler: async (t, e) => {
    if (!e) throw new Error(D(6624, null));
    const n = t.get(hL),
      i = await n.getInstalled(),
      [r] = i.filter(s => Yc(s.identifier, {
        id: e
      }));
    if (!r) throw new Error(D(6625, null, e));
    if (r.isBuiltin) throw new Error(D(6626, null, e));
    try {
      await n.uninstall(r);
    } catch (s) {
      throw Sr(s), s;
    }
  }
}), us.registerCommand({
  id: "workbench.extensions.search",
  metadata: {
    description: D(6627, null),
    args: [{
      name: D(6628, null),
      schema: {
        type: "string"
      }
    }]
  },
  handler: async (t, e = "") => t.get(O$).openSearch(e)
});
var XGR = new pn("hasLocalServer", !1),
  QGR = new pn("hasRemoteServer", !1),
  ZGR = new pn("hasWebServer", !1),
  hQc = class {
    constructor(t, e, n, i) {
      const r = "trusted-publishers-init-migration";
      if (!i.get(r, -1)) for (const s of e.profiles) t.getInstalled(1, s.extensionsResource).then(async o => {
        const a = new Map();
        for (const l of o) {
          if (!l.publisherDisplayName) continue;
          const c = l.manifest.publisher.toLowerCase();
          n.trustedExtensionPublishers?.includes(c) || l.publisherDisplayName && n.trustedExtensionPublishers?.includes(l.publisherDisplayName.toLowerCase()) || a.set(c, {
            publisher: c,
            publisherDisplayName: l.publisherDisplayName
          });
        }
        a.size && t.trustPublishers(...a.values()), i.store(r, "true", -1, 1);
      });
    }
  };
hQc = Ae([F(0, NG), F(1, dP), F(2, _c), F(3, yi)], hQc);
var son = Ui.as(gf.Workbench);
son.registerWorkbenchContribution(iQc, 4), son.registerWorkbenchContribution(dQc, 4), son.registerWorkbenchContribution(rQc, 4), son.registerWorkbenchContribution(lQc, 3), son.registerWorkbenchContribution(uQc, 3), son.registerWorkbenchContribution(cQc, 4), son.registerWorkbenchContribution(hQc, 4), Ht(aSI), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: C3i,
  migrateFn: (t, e) => t === "onlySelectedExtensions" ? {
    value: !1
  } : []
}]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: "extensions.ignoreRecommendations",
  migrateFn: (t, e) => t === !1 ? {
    value: !0
  } : []
}]), us.registerCommand(E3i, (t, e) => t.get(sr).executeCommand("workbench.extensions.installExtension", e)), E(), Lt(), Oa(), b4(), To(), ss(), Un(), E(), qt(), Yi(), Sn(), Ve(), kt(), er(), To(), aN(), E(), Xn(), Ep(), wr(), aN(), Ve(), Bf(), b9e(), Yi();
var vXi = class extends at {
  constructor(t, e, n) {
    super(), this.contextService = t, this.modelService = e, this.languageFeaturesService = n, this.worker = this._register(new ei()), this.linkProviderRegistration = this._register(new ei()), this.disposeWorkerScheduler = this._register(new Wu(() => this.disposeWorker(), vXi.DISPOSE_WORKER_TIME)), this.registerListeners(), this.updateLinkProviderWorker();
  }
  registerListeners() {
    this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.updateLinkProviderWorker()));
  }
  updateLinkProviderWorker() {
    this.contextService.getWorkspace().folders.length > 0 ? this.linkProviderRegistration.value || (this.linkProviderRegistration.value = this.languageFeaturesService.linkProvider.register([{
      language: Wls,
      scheme: "*"
    }, {
      language: Gls,
      scheme: "*"
    }], {
      provideLinks: async e => {
        const n = await this.provideLinks(e.uri);
        return n && {
          links: n
        };
      }
    })) : this.linkProviderRegistration.clear(), this.disposeWorker(), this.disposeWorkerScheduler.cancel();
  }
  getOrCreateWorker() {
    return this.disposeWorkerScheduler.schedule(), this.worker.value || (this.worker.value = new pQc(this.contextService, this.modelService)), this.worker.value;
  }
  async provideLinks(t) {
    return this.getOrCreateWorker().provideLinks(t);
  }
  disposeWorker() {
    this.worker.clear();
  }
};
vXi.DISPOSE_WORKER_TIME = 180 * 1e3, vXi = Ae([F(0, kr), F(1, ld), F(2, Dd)], vXi);
var pQc = class extends at {
  constructor(t, e) {
    super(), this.contextService = t, this._workerClient = this._register(qMn(Gp.asBrowserUri("vs/workbench/contrib/output/common/outputLinkComputerMain.js"), "OutputLinkDetectionWorker")), this._workerTextModelSyncClient = this._register(ZHc.create(this._workerClient, e)), this._initializeBarrier = this._ensureWorkspaceFolders();
  }
  async _ensureWorkspaceFolders() {
    await this._workerClient.proxy.$setWorkspaceFolders(this.contextService.getWorkspace().folders.map(t => t.uri.toString()));
  }
  async provideLinks(t) {
    return await this._initializeBarrier, this._workerTextModelSyncClient.ensureSyncedResources([t]), this._workerClient.proxy.$computeLinks(t.toString());
  }
};
pQc = Ae([F(0, kr), F(1, ld)], pQc), Pm(), Xi(), jp(), E(), kt(), Rr(), PW(), qt(), Xn(), fs(), Ep(), Ve(), Eo(), $j(), qc(), Js(), za(), Xi(), fo(), aN(), bi(), AC(), ho();
var YNb = /^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3})\s(\[(info|trace|debug|error|warning)\])\s(\[(.*?)\])?/;
function XNb(t, e) {
  const n = t.getLineContent(e),
    i = YNb.exec(n);
  if (i) {
    const r = new Date(i[1]).getTime(),
      s = new zt(e, 1, e, i[1].length),
      o = cSI(i[3]),
      a = new zt(e, s.endColumn + 1, e, s.endColumn + 1 + i[2].length),
      l = i[5],
      c = e;
    let u = e;
    const d = t.getLineCount();
    for (; u < d;) {
      const p = t.getLineContent(u + 1),
        f = u + 1 === d && p === "";
      if (YNb.test(p) || f) break;
      u++;
    }
    return {
      range: new zt(c, 1, u, t.getLineMaxColumn(u)),
      timestamp: r,
      timestampRange: s,
      logLevel: o,
      logLevelRange: a,
      category: l
    };
  }
  return null;
}
function* QNb(t, e) {
  for (let n = 1; n <= t.getLineCount(); n++) {
    const i = XNb(t, n);
    i && (yield e(i), n = i.range.endLineNumber);
  }
}
function ZNb(t, e) {
  return {
    ...t,
    range: new zt(e, t.range.startColumn, e + t.range.endLineNumber - t.range.startLineNumber, t.range.endColumn),
    timestampRange: new zt(e, t.timestampRange.startColumn, e, t.timestampRange.endColumn),
    logLevelRange: new zt(e, t.logLevelRange.startColumn, e, t.logLevelRange.endColumn)
  };
}
function cSI(t) {
  switch (t.toLowerCase()) {
    case "trace":
      return af.Trace;
    case "debug":
      return af.Debug;
    case "info":
      return af.Info;
    case "warning":
      return af.Warning;
    case "error":
      return af.Error;
    default:
      throw new Error(`Unknown log level: ${t}`);
  }
}
var OQs = class extends at {
  constructor({
    name: t,
    resource: e
  }, n, i, r) {
    super(), this.fileService = n, this.instantiationService = i, this.logService = r, this._onDidAppend = this._register(new Ze()), this.onDidAppend = this._onDidAppend.event, this._onDidReset = this._register(new Ze()), this.onDidReset = this._onDidReset.event, this.watching = !1, this.etag = "", this.logEntries = [], this.startOffset = 0, this.endOffset = 0, this.name = t ?? "", this.resource = e, this.syncDelayer = new lW(500), this._register(On(() => this.unwatch()));
  }
  reset(t) {
    this.endOffset = this.startOffset = t ?? this.startOffset, this.logEntries = [];
  }
  resetToEnd() {
    this.startOffset = this.endOffset, this.logEntries = [];
  }
  watch() {
    this.watching || (this.logService.trace("Started polling", this.resource.toString()), this.poll(), this.watching = !0);
  }
  unwatch() {
    this.watching && (this.syncDelayer.cancel(), this.watching = !1, this.logService.trace("Stopped polling", this.resource.toString()));
  }
  poll() {
    const t = () => this.doWatch().then(() => this.poll());
    this.syncDelayer.trigger(t).catch(e => {
      if (!Ra(e)) throw e;
    });
  }
  async doWatch() {
    try {
      if (!this.fileService.hasProvider(this.resource)) return;
      const t = await this.fileService.stat(this.resource);
      t.etag !== this.etag && (this.etag = t.etag, ZR(t.size) && this.endOffset > t.size ? (this.reset(0), this._onDidReset.fire()) : this._onDidAppend.fire());
    } catch (t) {
      if (aM(t) !== 1) throw t;
    }
  }
  getLogEntries() {
    return this.logEntries;
  }
  async getContent(t) {
    try {
      if (!this.fileService.hasProvider(this.resource)) return {
        name: this.name,
        content: "",
        consume: () => {}
      };
      const e = await this.fileService.readFile(this.resource, {
          position: this.endOffset
        }),
        n = e.value.toString(),
        i = t ? [] : this.parseLogEntries(n, this.logEntries[this.logEntries.length - 1]);
      let r = !1;
      return {
        name: this.name,
        content: n,
        consume: () => {
          r || (r = !0, this.endOffset += e.value.byteLength, this.etag = e.etag, this.logEntries.push(...i));
        }
      };
    } catch (e) {
      if (aM(e) !== 1) throw e;
      return {
        name: this.name,
        content: "",
        consume: () => {}
      };
    }
  }
  parseLogEntries(t, e) {
    const n = this.instantiationService.createInstance(sB, t, Fxi, sB.DEFAULT_CREATION_OPTIONS, null, !1, !1);
    try {
      if (!XNb(n, 1)) return [];
      const i = [];
      let r = e ? e.range.endLineNumber + 1 : 1;
      for (const s of QNb(n, o => ZNb(o, r))) i.push(s), r = s.range.endLineNumber + 1;
      return i;
    } finally {
      n.dispose();
    }
  }
};
OQs = Ae([F(1, Vr), F(2, _n), F(3, Ni)], OQs);
var mQc = class extends at {
  constructor(t, e, n, i) {
    super(), this.instantiationService = e, this.fileService = n, this.logService = i, this._onDidAppend = this._register(new Ze()), this.onDidAppend = this._onDidAppend.event, this.onDidReset = sn.None, this.logEntries = [], this.fileContentProviderItems = [], this.watching = !1;
    for (const r of t) this.fileContentProviderItems.push(this.createFileContentProvider(r));
    this._register(On(() => {
      for (const [, r] of this.fileContentProviderItems) r.dispose();
    }));
  }
  createFileContentProvider(t) {
    const e = new Pt(),
      n = e.add(new OQs(t, this.fileService, this.instantiationService, this.logService));
    return e.add(n.onDidAppend(() => this._onDidAppend.fire())), [n, e];
  }
  watch() {
    if (!this.watching) {
      this.watching = !0;
      for (const [t] of this.fileContentProviderItems) t.watch();
    }
  }
  unwatch() {
    if (this.watching) {
      this.watching = !1;
      for (const [t] of this.fileContentProviderItems) t.unwatch();
    }
  }
  updateFiles(t) {
    const e = this.watching;
    e && this.unwatch();
    const n = DPo(this.fileContentProviderItems.map(([i]) => i), t, (i, r) => Iu.compare(i.resource, r.resource));
    for (const {
      start: i,
      deleteCount: r,
      toInsert: s
    } of n) {
      const o = s.map(l => this.createFileContentProvider(l)),
        a = this.fileContentProviderItems.splice(i, r, ...o);
      for (const [, l] of a) l.dispose();
    }
    e && this.watch();
  }
  reset() {
    for (const [t] of this.fileContentProviderItems) t.reset();
    this.logEntries = [];
  }
  resetToEnd() {
    for (const [t] of this.fileContentProviderItems) t.resetToEnd();
    this.logEntries = [];
  }
  getLogEntries() {
    return this.logEntries;
  }
  async getContent() {
    const t = await Promise.all(this.fileContentProviderItems.map(([r]) => r.getContent(!0))),
      {
        content: e,
        logEntries: n
      } = this.combineLogEntries(t, this.logEntries[this.logEntries.length - 1]);
    let i = !1;
    return {
      content: e,
      consume: () => {
        i || (i = !0, t.forEach(({
          consume: r
        }) => r()), this.logEntries.push(...n));
      }
    };
  }
  combineLogEntries(t, e) {
    if (t = t.filter(l => !!l.content), t.length === 0) return {
      logEntries: [],
      content: ""
    };
    const n = [],
      i = [],
      r = (l, c, u) => {
        const d = l.getValueInRange(c.range),
          h = u ? `${d.substring(0, c.logLevelRange.endColumn)} [${u}]${d.substring(c.logLevelRange.endColumn)}` : d;
        return [{
          ...c,
          category: u,
          range: new zt(c.range.startLineNumber, c.logLevelRange.startColumn, c.range.endLineNumber, u ? c.range.endColumn + u.length + 3 : c.range.endColumn)
        }, h];
      };
    for (const {
      content: l,
      name: c
    } of t) {
      const u = this.instantiationService.createInstance(sB, l, Fxi, sB.DEFAULT_CREATION_OPTIONS, null, !1, !1);
      try {
        const d = QNb(u, p => r(u, p, c));
        let h = d.next();
        if (h.done) continue;
        if (n.length === 0) {
          for (; !h.done;) n.push(h.value[0]), i.push(h.value[1]), h = d.next();
          continue;
        }
        for (; !h.done;) {
          const [p, f] = h.value,
            g = [p],
            _ = [f];
          let b;
          if (p.timestamp >= n[n.length - 1].timestamp) for (b = n.length, h = d.next(); !h.done;) g.push(h.value[0]), _.push(h.value[1]), h = d.next();else {
            if (p.timestamp <= n[0].timestamp) b = 0;else {
              const y = q_t(n, p, (S, k) => S.timestamp - k.timestamp);
              b = y < 0 ? ~y : y;
            }
            for (h = d.next(); !h.done && h.value[0].timestamp <= n[b].timestamp; h = d.next()) g.push(h.value[0]), _.push(h.value[1]);
          }
          i.splice(b, 0, ..._), n.splice(b, 0, ...g);
        }
      } finally {
        u.dispose();
      }
    }
    let s = "";
    const o = [];
    let a = e ? e.range.endLineNumber + 1 : 1;
    for (let l = 0; l < n.length; l++) {
      s += i[l] + `
`;
      const c = ZNb(n[l], a);
      o.push(c), a = c.range.endLineNumber + 1;
    }
    return {
      logEntries: o,
      content: s
    };
  }
};
mQc = Ae([F(1, _n), F(2, Vr), F(3, Ni)], mQc);
var FQs = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.modelUri = t, this.language = e, this.outputContentProvider = n, this.modelService = i, this.editorWorkerService = r, this._onDispose = this._register(new Ze()), this.onDispose = this._onDispose.event, this.loadModelPromise = null, this.modelDisposable = this._register(new ei()), this.model = null, this.modelUpdateInProgress = !1, this.modelUpdateCancellationSource = this._register(new ei()), this.appendThrottler = this._register(new lW(300));
  }
  async loadModel() {
    return this.loadModelPromise = x_.withAsyncBody(async (t, e) => {
      try {
        this.modelDisposable.value = new Pt(), this.model = this.modelService.createModel("", this.language, this.modelUri);
        const {
          content: n,
          consume: i
        } = await this.outputContentProvider.getContent();
        i(), this.doAppendContent(this.model, n), this.modelDisposable.value.add(this.outputContentProvider.onDidReset(() => this.onDidContentChange(!0, !0))), this.modelDisposable.value.add(this.outputContentProvider.onDidAppend(() => this.onDidContentChange(!1, !1))), this.outputContentProvider.watch(), this.modelDisposable.value.add(On(() => this.outputContentProvider.unwatch())), this.modelDisposable.value.add(this.model.onWillDispose(() => {
          this.outputContentProvider.reset(), this.modelDisposable.value = void 0, this.cancelModelUpdate(), this.model = null;
        })), t(this.model);
      } catch (n) {
        e(n);
      }
    }), this.loadModelPromise;
  }
  getLogEntries() {
    return this.outputContentProvider.getLogEntries();
  }
  onDidContentChange(t, e) {
    t && !this.modelUpdateInProgress && this.doUpdate(sle.Clear, !0), this.doUpdate(sle.Append, e);
  }
  doUpdate(t, e) {
    if ((t === sle.Clear || t === sle.Replace) && this.cancelModelUpdate(), !this.model) return;
    this.modelUpdateInProgress = !0, this.modelUpdateCancellationSource.value || (this.modelUpdateCancellationSource.value = new Al());
    const n = this.modelUpdateCancellationSource.value.token;
    if (t === sle.Clear) this.clearContent(this.model);else if (t === sle.Replace) {
      const i = this.replaceContent(this.model, n).finally(() => {
        this.replacePromise === i && (this.replacePromise = void 0);
      });
      this.replacePromise = i;
    } else this.appendContent(this.model, e, n);
  }
  clearContent(t) {
    t.applyEdits([Ak.delete(t.getFullModelRange())]), this.modelUpdateInProgress = !1;
  }
  appendContent(t, e, n) {
    this.appendThrottler.trigger(async () => {
      if (n.isCancellationRequested) return;
      if (this.replacePromise) {
        try {
          await this.replacePromise;
        } catch {}
        if (n.isCancellationRequested) return;
      }
      const {
        content: i,
        consume: r
      } = await this.outputContentProvider.getContent();
      n.isCancellationRequested || (r(), this.doAppendContent(t, i), this.modelUpdateInProgress = !1);
    }, e ? 0 : void 0).catch(i => {
      if (!Ra(i)) throw i;
    });
  }
  doAppendContent(t, e) {
    const n = t.getLineCount(),
      i = t.getLineMaxColumn(n);
    t.applyEdits([Ak.insert(new rr(n, i), e)]);
  }
  async replaceContent(t, e) {
    const {
      content: n,
      consume: i
    } = await this.outputContentProvider.getContent();
    if (e.isCancellationRequested) return;
    const r = await this.getReplaceEdits(t, n.toString());
    e.isCancellationRequested || (i(), r.length && t.applyEdits(r), this.modelUpdateInProgress = !1);
  }
  async getReplaceEdits(t, e) {
    if (!e) return [Ak.delete(t.getFullModelRange())];
    if (e !== t.getValue()) {
      const n = await this.editorWorkerService.computeMoreMinimalEdits(t.uri, [{
        text: e.toString(),
        range: t.getFullModelRange()
      }]);
      if (n?.length) return n.map(i => Ak.replace(zt.lift(i.range), i.text));
    }
    return [];
  }
  cancelModelUpdate() {
    this.modelUpdateCancellationSource.value?.cancel(), this.modelUpdateCancellationSource.value = void 0, this.appendThrottler.cancel(), this.replacePromise = void 0, this.modelUpdateInProgress = !1;
  }
  isVisible() {
    return !!this.model;
  }
  dispose() {
    this._onDispose.fire(), super.dispose();
  }
  append(t) {
    throw new Error("Not supported");
  }
  replace(t) {
    throw new Error("Not supported");
  }
};
FQs = Ae([F(3, ld), F(4, CD)], FQs);