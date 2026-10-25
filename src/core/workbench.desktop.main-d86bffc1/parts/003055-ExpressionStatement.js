gsn.UpdatesCheckInterval = 1e3 * 60 * 60 * 12, gsn = re([rk(0, wt), rk(1, hn), rk(2, aP), rk(3, l0), rk(4, aSe), rk(5, qt), rk(6, pi), rk(7, Hoe), rk(8, qk), rk(9, ec), rk(10, Om), rk(11, qM), rk(12, gc), rk(13, gCm), rk(14, Ko), rk(15, Tn), rk(16, N4), rk(17, Gn), rk(18, Ua), rk(19, Xtn), rk(20, Ed), rk(21, Mi), rk(22, Z_), rk(23, _n), rk(24, Mc), rk(25, GM), rk(26, xa), rk(27, ei), rk(28, Oc), rk(29, Uf), rk(30, Vs), rk(31, c4), rk(32, Xs), rk(33, nr), rk(34, zr)], gsn), I(), ut(), we(), OC(), jr(), ES(), c0t(), mc(), Ul();
var NRa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), r.isWorkspaceTrustEnabled() && s.workspaceTrustInitialized.then(() => {
      const a = new class {
        async participate(c) {
          const l = o.getCursorExtensionsIsolationEnabled() && !n.isExtensionDevelopment;
          if (c && !l) await i.updateExtensionsEnablementsWhenWorkspaceTrustChanges();else if (n.remoteAuthority) t.reload();else {
            const u = await e.stopExtensionHosts(k(6258, null));
            await i.updateExtensionsEnablementsWhenWorkspaceTrustChanges(), u && e.startExtensionHosts();
          }
        }
      }();
      this._register(s.addWorkspaceTrustTransitionParticipant(a));
    });
  }
};
NRa = re([C(0, Ua), C(1, ec), C(2, nr), C(3, qk), C(4, wit), C(5, oE), C(6, gnt)], NRa), I(), Bg(), I(), Lr(), Bg(), Xw();
async function CFm(e, t, n, i, r) {
  try {
    const s = await e.getExtensionsControlManifest();
    if (!s.deprecated) return;
    const o = await e.getInstalled(1);
    for (const [a, c] of Object.entries(s.deprecated)) {
      if (!c?.extension) continue;
      const {
        id: l,
        autoMigrate: u,
        preRelease: h
      } = c.extension;
      if (!u) continue;
      const p = o.find(f => Ao(f.identifier, {
        id: a
      }));
      if (!p) continue;
      const g = (await t.getExtensions([{
        id: l,
        preRelease: h
      }], {
        targetPlatform: await e.getTargetPlatform(),
        compatible: !0
      }, ur.None))[0];
      if (!g) {
        r.info(`Skipping migrating '${p.identifier.id}' extension because, the comaptible target '${l}' extension is not found`);
        continue;
      }
      try {
        r.info(`Migrating '${p.identifier.id}' extension to '${l}' extension...`);
        const f = !i.getDisabledExtensions().some(b => Ao(b, p.identifier));
        await e.uninstall(p), r.info(`Uninstalled the unsupported extension '${p.identifier.id}'`);
        let v = o.find(b => Ao(b.identifier, {
          id: l
        }));
        (!v || !v.isPreReleaseVersion && f) && (v = await e.installFromGallery(g, {
          installPreReleaseVersion: !0,
          isMachineScoped: p.isMachineScoped,
          operation: 4,
          context: {
            [$Te]: !0
          }
        }), r.info(`Installed the pre-release extension '${v.identifier.id}'`), f || (await i.disableExtension(v.identifier), r.info(`Disabled the pre-release extension '${v.identifier.id}' because the unsupported extension '${p.identifier.id}' is disabled`)), u.storage && (n.addToMigrationList(Joe(p.manifest.publisher, p.manifest.name), Joe(v.manifest.publisher, v.manifest.name)), r.info("Added pre-release extension to the storage migration list"))), r.info(`Migrated '${p.identifier.id}' extension to '${l}' extension.`);
      } catch (f) {
        r.error(f);
      }
    }
  } catch (s) {
    r.error(s);
  }
}
Xn(), ES();
var ORa = class {
  constructor(e, t, n, i, r) {
    e.remoteExtensionManagementServer && CFm(e.remoteExtensionManagementServer.extensionManagementService, t, n, i, r), e.webExtensionManagementServer && CFm(e.webExtensionManagementServer.extensionManagementService, t, n, i, r);
  }
};
ORa = re([C(0, qM), C(1, l0), C(2, b_r), C(3, rqt), C(4, Gn)], ORa), qn(), Vn(), Ux(), Xa(), SC(), OW(), I(), ut(), YE(), we(), Bg(), rr(), Ih();
var FRa = class extends Ee {
  constructor(e, t) {
    super(), this.extensionManagementService = e, this._register(t.completionProvider.register({
      language: "jsonc",
      pattern: "**/settings.json"
    }, {
      _debugDisplayName: "extensionsCompletionProvider",
      provideCompletionItems: async (n, i, r, s) => {
        const o = (l, u) => {
            const h = l.getWordAtPosition(u);
            return h ? new _t(u.lineNumber, h.startColumn, u.lineNumber, h.endColumn) : null;
          },
          a = $o_(n.getValue(), n.getOffsetAt(i)),
          c = o(n, i) ?? _t.fromPositions(i, i);
        if (a.path[0] === "extensions.supportUntrustedWorkspaces" && a.path.length === 2 && a.isAtPropertyKey) {
          let l = [];
          try {
            l = Object.keys(jk(n.getValue())["extensions.supportUntrustedWorkspaces"]);
          } catch {}
          return {
            suggestions: await this.provideSupportUntrustedWorkspacesExtensionProposals(l, c)
          };
        }
        return {
          suggestions: []
        };
      }
    }));
  }
  async provideSupportUntrustedWorkspacesExtensionProposals(e, t) {
    const n = [],
      r = (await this.extensionManagementService.getInstalled()).filter(s => s.manifest.main).filter(s => e.indexOf(s.identifier.id) === -1);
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
        range: t
      };
    }));else {
      const s = `"vscode.csharp": {
	"supported": true,
	"version": "0.0.0"
},`;
      n.push({
        label: k(6629, null),
        kind: 13,
        insertText: s,
        filterText: s,
        range: t
      });
    }
    return n;
  }
};
FRa = re([C(0, KE), C(1, sl)], FRa), I(), ut(), gn(), Zp(), Bg(), tr(), Xn(), Ul();
var BRa = class {
  constructor(e, t, n, i, r) {
    this.extensionsManagementService = e, this.extensionsWorkbenchService = t, this.hostService = n, this.logService = i, this.notificationService = r, this.loopCheckForMaliciousExtensions();
  }
  loopCheckForMaliciousExtensions() {
    this.checkForMaliciousExtensions().then(() => $l(1e3 * 60 * 5)).then(() => this.loopCheckForMaliciousExtensions());
  }
  async checkForMaliciousExtensions() {
    try {
      const e = [];
      let t = !1,
        n = !1;
      for (const i of this.extensionsWorkbenchService.installed) i.isMalicious && i.local && (e.push(i.local), t = t || i.runtimeState?.action === "restartExtensions", n = n || i.runtimeState?.action === "reloadWindow");
      e.length && (await this.extensionsManagementService.uninstallExtensions(e.map(i => ({
        extension: i,
        options: {
          remove: !0
        }
      }))), this.notificationService.prompt(Ws.Warning, k(6827, null, e.map(i => i.identifier.id).join(", ")), t || n ? [{
        label: k(t ? 6828 : 6829, null),
        run: () => t ? this.extensionsWorkbenchService.updateRunningExtensions() : this.hostService.reload()
      }] : [], {
        sticky: !0,
        priority: Cy.URGENT
      }));
    } catch (e) {
      this.logService.error(e);
    }
  }
};
BRa = re([C(0, KE), C(1, mh), C(2, ec), C(3, Gn), C(4, pi)], BRa), ni(), I(), ut(), Uu(), ni(), dn(), $i(), I(), ut(), Qt(), Bx(), Si(), hh();
var $Tk = Fi("runtime-extensions-editor-label-icon", Oe.extensions, k(6846, null)),
  TFm = class Ylt extends p0 {
    constructor() {
      super(...arguments), this.resource = Ae.from({
        scheme: "runtime-extensions",
        path: "default"
      });
    }
    get typeId() {
      return Ylt.ID;
    }
    get capabilities() {
      return 10;
    }
    static get instance() {
      return (!Ylt._instance || Ylt._instance.isDisposed()) && (Ylt._instance = new Ylt()), Ylt._instance;
    }
    getName() {
      return k(6847, null);
    }
    getIcon() {
      return $Tk;
    }
    matches(t) {
      return super.matches(t) ? !0 : t instanceof Ylt;
    }
  };
TFm.ID = "workbench.runtimeExtensions.input";
var CQn = TFm,
  HTk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.showRuntimeExtensions",
        title: De(6830, "Show Running Extensions"),
        category: Kn.Developer,
        f1: !0,
        menu: {
          id: Le.ViewContainerTitle,
          when: he.equals("viewContainer", "workbench.view.extensions"),
          group: "2_enablement",
          order: 3
        }
      });
    }
    async run(e) {
      await e.get(hn).openEditor(CQn.instance, {
        pinned: !0
      });
    }
  };
un(mh, gsn, 0), yn.as(gu.Configuration).registerConfiguration({
  id: "extensions",
  order: 30,
  title: k(6565, null),
  type: "object",
  properties: {
    "extensions.autoUpdate": {
      enum: [!0, "onlyEnabledExtensions", !1],
      enumItemLabels: [k(6566, null), k(6567, null), k(6568, null)],
      enumDescriptions: [k(6569, null), k(6570, null), k(6571, null)],
      description: k(6572, null),
      default: !0,
      scope: 1,
      tags: ["usesOnlineServices"]
    },
    "extensions.autoCheckUpdates": {
      type: "boolean",
      description: k(6573, null),
      default: !0,
      scope: 1,
      tags: ["usesOnlineServices"]
    },
    "extensions.installCooldownHours": {
      type: "integer",
      minimum: 0,
      default: 0,
      description: k(6574, null),
      scope: 1,
      tags: ["usesOnlineServices"]
    },
    [RSo]: {
      type: "number",
      description: k(6575, null),
      default: 6e4,
      scope: 1,
      tags: ["advanced", "usesOnlineServices"]
    },
    "extensions.ignoreRecommendations": {
      type: "boolean",
      description: k(6576, null),
      default: !0
    },
    "extensions.showRecommendationsOnlyOnDemand": {
      type: "boolean",
      deprecationMessage: k(6577, null),
      default: !1,
      tags: ["usesOnlineServices"]
    },
    "extensions.closeExtensionDetailsOnViewChange": {
      type: "boolean",
      description: k(6578, null),
      default: !1
    },
    "extensions.confirmedUriHandlerExtensionIds": {
      type: "array",
      items: {
        type: "string"
      },
      description: k(6579, null),
      default: [],
      scope: 1
    },
    "extensions.webWorker": {
      type: ["boolean", "string"],
      enum: [!0, !1, "auto"],
      enumDescriptions: [k(6580, null), k(6581, null), k(6582, null)],
      description: k(6583, null),
      default: "auto"
    },
    "extensions.supportVirtualWorkspaces": {
      type: "object",
      markdownDescription: k(6584, null),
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
      markdownDescription: k(6585, null),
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
    [r3p]: {
      type: "object",
      scope: 1,
      markdownDescription: k(6586, null),
      patternProperties: {
        "([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$": {
          type: "object",
          properties: {
            supported: {
              type: ["boolean", "string"],
              enum: [!0, !1, "limited"],
              enumDescriptions: [k(6587, null), k(6588, null), k(6589, null)],
              description: k(6590, null)
            },
            version: {
              type: "string",
              description: k(6591, null)
            }
          }
        }
      }
    },
    "extensions.experimental.deferredStartupFinishedActivation": {
      type: "boolean",
      description: k(6592, null),
      default: !1
    },
    [YHn]: {
      type: "string",
      description: k(6593, null),
      markdownDescription: `Change the Extension Marketplace Service URL.

Using alternative marketplaces is not officially supported, and as per our terms of service, any use of third-party marketplaces and extensions is between you, the marketplace providers, and the extension publishers, and is subject to their terms.

Please restart Cursor after changing for this setting to take effect.`,
      default: "",
      scope: 1,
      tags: ["usesOnlineServices"],
      included: rb,
      policy: {
        name: "ExtensionGalleryServiceUrl",
        minimumVersion: "1.99"
      }
    },
    [wWn]: {
      type: "boolean",
      description: k(6594, null),
      default: !1,
      included: sw.quality !== "stable"
    },
    [ASo]: {
      type: "boolean",
      description: k(6595, null),
      default: !0,
      scope: 1,
      tags: ["onExp", "usesOnlineServices"]
    },
    [D0t]: {
      type: "object",
      markdownDescription: k(6596, null),
      default: "*",
      defaultSnippets: [{
        body: {},
        description: k(6597, null)
      }, {
        body: {
          "*": !0
        },
        description: k(6598, null)
      }],
      scope: 1,
      policy: {
        name: "AllowedExtensions",
        minimumVersion: "1.96",
        description: k(6599, null)
      },
      additionalProperties: !1,
      patternProperties: {
        "([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$": {
          anyOf: [{
            type: ["boolean", "string"],
            enum: [!0, !1, "stable"],
            description: k(6600, null),
            enumDescriptions: [k(6601, null), k(6602, null), k(6603, null)]
          }, {
            type: "array",
            items: {
              type: "string"
            },
            description: k(6604, null)
          }]
        },
        "([a-z0-9A-Z][a-z0-9-A-Z]*)$": {
          type: ["boolean", "string"],
          enum: [!0, !1, "stable"],
          description: k(6605, null),
          enumDescriptions: [k(6606, null), k(6607, null), k(6608, null)]
        },
        "\\*": {
          type: "boolean",
          enum: [!0, !1],
          description: k(6609, null),
          enumDescriptions: [k(6610, null), k(6611, null)]
        }
      }
    }
  }
});
var WTk = yn.as(p2.JSONContribution);
WTk.registerSchema(IEm, Rek), xi.registerCommand("_extensions.manage", (e, t, n, i, r) => {
  const s = e.get(mh),
    o = s.local.find(a => Ao(a.identifier, {
      id: t
    }));
  if (o) s.open(o, {
    tab: n,
    preserveFocus: i,
    feature: r
  });else throw new Error(k(6612, null, t));
}), xi.registerCommand("extension.open", async (e, t, n, i, r, s) => {
  const o = e.get(mh),
    a = e.get(Wn),
    [c] = await o.getExtensions([{
      id: t
    }], ur.None);
  return c ? o.open(c, {
    tab: n,
    preserveFocus: i,
    feature: r,
    sideByside: s
  }) : a.executeCommand("_extensions.manage", t, n, i, r);
}), xi.registerCommand({
  id: "workbench.extensions.installExtension",
  metadata: {
    description: k(6613, null),
    args: [{
      name: "extensionIdOrVSIXUri",
      description: k(6614, null),
      constraint: e => typeof e == "string" || e instanceof Ae
    }, {
      name: "options",
      description: "(optional) Options for installing the extension. Object with the following properties: `installOnlyNewlyAddedFromExtensionPackVSIX`: When enabled, VS Code installs only newly added extensions from the extension pack VSIX. This option is considered only when installing VSIX. ",
      isOptional: !0,
      schema: {
        type: "object",
        properties: {
          installOnlyNewlyAddedFromExtensionPackVSIX: {
            type: "boolean",
            description: k(6615, null),
            default: !1
          },
          installPreReleaseVersion: {
            type: "boolean",
            description: k(6616, null),
            default: !1
          },
          donotSync: {
            type: "boolean",
            description: k(6617, null),
            default: !1
          },
          justification: {
            type: ["string", "object"],
            description: k(6618, null)
          },
          enable: {
            type: "boolean",
            description: k(6619, null),
            default: !1
          },
          context: {
            type: "object",
            description: k(6620, null)
          }
        }
      }
    }]
  },
  handler: async (e, t, n) => {
    const i = e.get(mh),
      r = e.get(aP),
      s = e.get(l0);
    try {
      if (typeof t == "string") {
        const [o, a] = tAo(t);
        if (i.local.find(l => Ao(l.identifier, {
          id: o,
          uuid: a
        }))?.enablementState === 1) {
          const [l] = await s.getExtensions([{
            id: o,
            preRelease: n?.installPreReleaseVersion
          }], ur.None);
          if (!l) throw new Error(k(6621, null, t));
          await r.installFromGallery(l, {
            isMachineScoped: n?.donotSync ? !0 : void 0,
            installPreReleaseVersion: n?.installPreReleaseVersion,
            installGivenVersion: !!a,
            context: {
              ...n?.context,
              [uBn]: "command"
            }
          });
        } else await i.install(t, {
          version: a,
          installPreReleaseVersion: n?.installPreReleaseVersion,
          context: {
            ...n?.context,
            [uBn]: "command"
          },
          justification: n?.justification,
          enable: n?.enable,
          isMachineScoped: n?.donotSync ? !0 : void 0
        }, 15);
      } else {
        const o = Ae.revive(t);
        await i.install(o, {
          installGivenVersion: !0
        });
      }
    } catch (o) {
      throw Vr(o), o;
    }
  }
}), xi.registerCommand({
  id: "workbench.extensions.uninstallExtension",
  metadata: {
    description: k(6622, null),
    args: [{
      name: k(6623, null),
      schema: {
        type: "string"
      }
    }]
  },
  handler: async (e, t) => {
    if (!t) throw new Error(k(6624, null));
    const n = e.get(KE),
      i = await n.getInstalled(),
      [r] = i.filter(s => Ao(s.identifier, {
        id: t
      }));
    if (!r) throw new Error(k(6625, null, t));
    if (r.isBuiltin) throw new Error(k(6626, null, t));
    try {
      await n.uninstall(r);
    } catch (s) {
      throw Vr(s), s;
    }
  }
}), xi.registerCommand({
  id: "workbench.extensions.search",
  metadata: {
    description: k(6627, null),
    args: [{
      name: k(6628, null),
      schema: {
        type: "string"
      }
    }]
  },
  handler: async (e, t = "") => e.get(mh).openSearch(t)
});
var Oj = new Mt("hasLocalServer", !1),
  lK = new Mt("hasRemoteServer", !1),
  Vme = new Mt("hasWebServer", !1),
  URa = class {
    constructor(e, t, n, i) {
      const r = "trusted-publishers-init-migration";
      if (!i.get(r, -1)) for (const s of t.profiles) e.getInstalled(1, s.extensionsResource).then(async o => {
        const a = new Map();
        for (const c of o) {
          if (!c.publisherDisplayName) continue;
          const l = c.manifest.publisher.toLowerCase();
          n.trustedExtensionPublishers?.includes(l) || c.publisherDisplayName && n.trustedExtensionPublishers?.includes(c.publisherDisplayName.toLowerCase()) || a.set(l, {
            publisher: l,
            publisherDisplayName: c.publisherDisplayName
          });
        }
        a.size && e.trustPublishers(...a.values()), i.store(r, "true", -1, 1);
      });
    }
  };
URa = re([C(0, aP), C(1, zb), C(2, Ko), C(3, _n)], URa);
var HMt = yn.as(Mu.Workbench);
HMt.registerWorkbenchContribution(IRa, 4), HMt.registerWorkbenchContribution(BRa, 4), HMt.registerWorkbenchContribution(xRa, 4), HMt.registerWorkbenchContribution(NRa, 3), HMt.registerWorkbenchContribution(FRa, 3), HMt.registerWorkbenchContribution(ORa, 4), HMt.registerWorkbenchContribution(URa, 4), Ye(HTk), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: kIe,
  migrateFn: (e, t) => e === "onlySelectedExtensions" ? {
    value: !1
  } : []
}]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: "extensions.ignoreRecommendations",
  migrateFn: (e, t) => e === !1 ? {
    value: !0
  } : []
}]);
var EFm = new Mt("gallerySortCapabilities", ""),
  $Ra = new Mt("galleryFilterCapabilities", ""),
  IFm = new Mt("galleryAllRepositorySigned", !1),
  xFm = new Mt("galleryHasExtensionLink", !1);
un(qxr, ERa, 1), un(bGe, TRa, 0), yn.as(aH.Quickaccess).registerQuickAccessProvider({
  ctor: psn,
  prefix: psn.PREFIX,
  placeholder: k(6293, null),
  helpEntries: [{
    description: k(6294, null)
  }]
}), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(Sje, Sje.ID, k(6295, null)), [new uc(csn)]), yn.as(Am.ViewContainersRegistry).registerViewContainer({
  id: xB,
  title: De(6349, "Extensions"),
  openCommandActionDescriptor: {
    id: xB,
    mnemonicTitle: k(6296, null),
    keybindings: {
      primary: Me.CtrlCmd | Me.Shift | ve.KeyX
    },
    order: 4
  },
  ctorDescriptor: new uc(mRa),
  icon: Mek,
  order: 4,
  rejectAddedViews: !0,
  alwaysUseContainerInfo: !0
}, 0);
function HRa(e, t) {
  e?.addImplementation(105, "extensions-editor", n => {
    const r = n.get(hn).activeEditorPane;
    return r instanceof Sje && r.activeWebview?.isFocused ? (t(r.activeWebview), !0) : !1;
  });
}
HRa(Vst, e => e.copy()), HRa(jst, e => e.cut()), HRa(z2e, e => e.paste());
async function yce(e) {
  try {
    await e.run();
  } finally {
    o$(e) && e.dispose();
  }
}
xi.registerCommand(CWn, (e, t) => {
  const n = e.get(wt).createInstance(mct, t);
  return yce(n);
});