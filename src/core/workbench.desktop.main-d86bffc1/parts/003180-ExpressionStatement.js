Id(), T8(), ap(), Sn(), Jt(), WR(), rl(), Ux(), $i(), kZ(), N_(), (function () {
  if (Ye(yZk), Ye(kZk), Ye(wZk), Ye(SZk), Ye(CZk), Ye(TZk), Ye(eHm), Di && rs.registerCommandAndKeybindingRule({
    id: "workbench.action.closeWindowOrEditorOnMac",
    weight: 200,
    when: he.and($Zh, he.or(he.and(GYt, he.or(Cyo, he.has(b0t.key).negate())))),
    primary: Me.CtrlCmd | ve.KeyW,
    handler: async t => {
      const n = t.get(hn),
        i = t.get(Wn);
      if (!!n.activeEditor) {
        await i.executeCommand("workbench.action.closeActiveEditor");
        return;
      }
      await i.executeCommand(eHm.ID);
    }
  }), Di && (Ye(PZk), Ye(OZk)), Ye(LZk), Ye(NZk), rs.registerCommandAndKeybindingRule({
    id: "workbench.action.quit",
    weight: 200,
    async handler(t) {
      const n = t.get(yd),
        i = t.get(qt),
        r = t.get(m0),
        s = t.get(Qs),
        o = t.get(Zq),
        a = t.get($f),
        c = t.get(wt);
      if (!(await tzk(s, o, a)) && !(await Q$m(r, "quit"))) return;
      const u = i.getValue("window.confirmBeforeClose");
      (u === "always" || u === "keyboardOnly" && UCe.getInstance().isModifierPressed) && !(await c.invokeFunction(p => Gei.confirmOnShutdown(p, 2))) || n.quit();
    },
    when: void 0,
    mac: {
      primary: Me.CtrlCmd | ve.KeyQ
    },
    linux: {
      primary: Me.CtrlCmd | ve.KeyQ
    }
  }), Di) for (const t of [{
    handler: IZk,
    id: "workbench.action.newWindowTab",
    title: De(12021, "New Window Tab")
  }, {
    handler: xZk,
    id: "workbench.action.showPreviousWindowTab",
    title: De(12022, "Show Previous Window Tab")
  }, {
    handler: AZk,
    id: "workbench.action.showNextWindowTab",
    title: De(12023, "Show Next Window Tab")
  }, {
    handler: RZk,
    id: "workbench.action.moveWindowTabToNewWindow",
    title: De(12024, "Move Window Tab to New Window")
  }, {
    handler: MZk,
    id: "workbench.action.mergeAllWindowTabs",
    title: De(12025, "Merge All Windows")
  }, {
    handler: DZk,
    id: "workbench.action.toggleWindowTabsBar",
    title: De(12026, "Toggle Window Tabs Bar")
  }]) xi.registerCommand(t.id, t.handler), Fn.appendMenuItem(Le.CommandPalette, {
    command: t,
    when: he.and(he.equals("config.window.nativeTabs", !0), he.has("isGlass").negate())
  });
  Ye(vZk), Ye(fZk), Ye(gZk), Ye(_Zk), Ye(bZk);
})(), (function () {
  Fn.appendMenuItem(Le.MenubarFileMenu, {
    group: "z_Exit",
    command: {
      id: "workbench.action.quit",
      title: k(11969, null)
    },
    order: 1,
    when: Eps.toNegated()
  });
})(), (function () {
  const t = yn.as(gu.Configuration);
  t.registerConfiguration({
    ...x9n,
    properties: {
      "application.shellEnvironmentResolutionTimeout": {
        type: "number",
        default: 10,
        minimum: 1,
        maximum: 120,
        included: !Ho,
        scope: 1,
        markdownDescription: k(11970, null)
      }
    }
  }), t.registerConfiguration({
    id: "window",
    order: 8,
    title: k(11971, null),
    type: "object",
    properties: {
      "window.confirmSaveUntitledWorkspace": {
        type: "boolean",
        default: !0,
        description: k(11972, null)
      },
      "window.openWithoutArgumentsInNewWindow": {
        type: "string",
        enum: ["on", "off"],
        enumDescriptions: [k(11973, null), k(11974, null)],
        default: Di ? "off" : "on",
        scope: 1,
        markdownDescription: k(11975, null)
      },
      "window.restoreWindows": {
        type: "string",
        enum: ["preserve", "all", "folders", "one", "none"],
        enumDescriptions: [k(11976, null), k(11977, null), k(11978, null), k(11979, null), k(11980, null)],
        default: "all",
        scope: 1,
        description: k(11981, null)
      },
      "window.restoreFullscreen": {
        type: "boolean",
        default: !1,
        scope: 1,
        description: k(11982, null)
      },
      "window.zoomLevel": {
        type: "number",
        default: 0,
        minimum: hFa,
        maximum: dFa,
        markdownDescription: k(11983, null, "`#window.zoomPerWindow#`"),
        ignoreSync: !0,
        tags: ["accessibility"]
      },
      "window.zoomPerWindow": {
        type: "boolean",
        default: !0,
        markdownDescription: k(11984, null, "`#window.zoomLevel#`"),
        tags: ["accessibility"]
      },
      "window.newWindowDimensions": {
        type: "string",
        enum: ["default", "inherit", "offset", "maximized", "fullscreen"],
        enumDescriptions: [k(11985, null), k(11986, null), k(11987, null), k(11988, null), k(11989, null)],
        default: "default",
        scope: 1,
        description: k(11990, null)
      },
      "window.closeWhenEmpty": {
        type: "boolean",
        default: !1,
        description: k(11991, null)
      },
      "window.doubleClickIconToClose": {
        type: "boolean",
        default: !1,
        scope: 1,
        markdownDescription: k(11992, null, "`#window.titleBarStyle#`")
      },
      "window.titleBarStyle": {
        type: "string",
        enum: ["native", "custom"],
        default: "custom",
        scope: 1,
        description: k(11993, null)
      },
      "window.controlsStyle": {
        type: "string",
        enum: ["native", "custom", "hidden"],
        default: "native",
        included: !Di,
        scope: 1,
        description: k(11994, null)
      },
      "window.dialogStyle": {
        type: "string",
        enum: ["native", "custom"],
        default: "native",
        scope: 1,
        description: k(11995, null)
      },
      "window.nativeTabs": {
        type: "boolean",
        default: !1,
        scope: 1,
        description: k(11996, null),
        included: Di
      },
      "window.nativeFullScreen": {
        type: "boolean",
        default: !0,
        description: k(11997, null),
        scope: 1,
        included: Di
      },
      "window.clickThroughInactive": {
        type: "boolean",
        default: !0,
        scope: 1,
        description: k(11998, null),
        included: Di
      }
    }
  }), t.registerConfiguration({
    id: "telemetry",
    order: 110,
    title: k(11999, null),
    type: "object",
    properties: {
      "telemetry.enableCrashReporter": {
        type: "boolean",
        description: k(12e3, null),
        default: !0,
        tags: ["usesOnlineServices", "telemetry"],
        markdownDeprecationMessage: k(12001, null, `\`#${kXe}#\``)
      }
    }
  }), t.registerConfiguration({
    id: "keyboard",
    order: 15,
    type: "object",
    title: k(12002, null),
    properties: {
      "keyboard.touchbar.enabled": {
        type: "boolean",
        default: !0,
        description: k(12003, null),
        included: Di
      },
      "keyboard.touchbar.ignored": {
        type: "array",
        items: {
          type: "string"
        },
        default: [],
        markdownDescription: k(12004, null),
        included: Di
      }
    }
  }), t.registerConfiguration({
    ...inr,
    properties: {
      "security.promptForLocalFileProtocolHandling": {
        type: "boolean",
        default: !0,
        markdownDescription: k(12005, null),
        scope: 1
      },
      "security.promptForRemoteFileProtocolHandling": {
        type: "boolean",
        default: !0,
        markdownDescription: k(12006, null),
        scope: 1
      }
    }
  });
})(), (function () {
  const t = "vscode://schemas/argv",
    n = yn.as(p2.JSONContribution),
    i = {
      id: t,
      allowComments: !0,
      allowTrailingCommas: !0,
      description: "VSCode static command line definition file",
      type: "object",
      additionalProperties: !1,
      properties: {
        locale: {
          type: "string",
          description: k(12007, null)
        },
        "disable-lcd-text": {
          type: "boolean",
          description: k(12008, null)
        },
        "proxy-bypass-list": {
          type: "string",
          description: k(12009, null)
        },
        "disable-hardware-acceleration": {
          type: "boolean",
          description: k(12010, null)
        },
        "force-color-profile": {
          type: "string",
          markdownDescription: k(12011, null)
        },
        "enable-crash-reporter": {
          type: "boolean",
          markdownDescription: k(12012, null)
        },
        "crash-reporter-id": {
          type: "string",
          markdownDescription: k(12013, null)
        },
        "enable-proposed-api": {
          type: "array",
          description: k(12014, null),
          items: {
            type: "string"
          }
        },
        "log-level": {
          type: ["string", "array"],
          description: k(12015, null)
        },
        "disable-chromium-sandbox": {
          type: "boolean",
          description: k(12016, null)
        },
        "use-inmemory-secretstorage": {
          type: "boolean",
          description: k(12017, null)
        },
        "enable-react-devtools": {
          type: "boolean",
          description: k(12018, null)
        }
      }
    };
  ff && (i.properties["force-renderer-accessibility"] = {
    type: "boolean",
    description: k(12019, null)
  }, i.properties["password-store"] = {
    type: "string",
    description: k(12020, null)
  }), n.registerSchema(t, i);
})(), I(), ni(), hm(), I(), ga(), Zp(), Fo(), eo(), ut(), Uu(), ni(), Lp(), dn(), sf(), Xn(), tr(), tc(), Na(), Vn(), SC(), vz(), rl(), DA(), rHh(), sE(), wEo(), dEe(), W2(), wo(), jr(), Sc();
var FZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.logDataDirectories",
        title: De(11901, "Log Data Directories"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yv),
        n = e.get(zb),
        i = e.get(Gn),
        r = e.get(pi),
        s = e.get(Fu),
        o = {
          "User Data Directory": t.userDataPath,
          "User Home": t.userHome.fsPath,
          "User Roaming Data Home": t.userRoamingDataHome.fsPath,
          "App Settings Home": t.appSettingsHome.fsPath,
          "Workspace Storage Home": t.workspaceStorageHome.fsPath,
          "Global Storage Home": n.defaultProfile.globalStorageHome.fsPath,
          "Logs Home": t.logsHome.fsPath,
          "Extensions Path": t.extensionsPath,
          "Built-in Extensions Path": t.builtinExtensionsPath,
          "Extensions Download Location": t.extensionsDownloadLocation.fsPath,
          "Cache Home": t.cacheHome.fsPath,
          "State Resource": t.stateResource.fsPath,
          "Machine Settings Resource": t.machineSettingsResource.fsPath,
          "Profiles Home": n.profilesHome.fsPath,
          "Temp Directory": t.tmpDir.fsPath,
          "Untitled Workspaces Home": t.untitledWorkspacesHome.fsPath,
          "User Data Sync Home": t.userDataSyncHome.fsPath,
          "Local History Home": t.localHistoryHome.fsPath,
          "Service Machine ID Resource": t.serviceMachineIdResource.fsPath,
          "Keyboard Layout Resource": t.keyboardLayoutResource.fsPath,
          "Argv Resource": t.argvResource.fsPath
        };
      i.info("=== VS Code Data Directories ===");
      for (const [c, l] of Object.entries(o)) i.info(`${c}: ${l}`);
      i.info("================================");
      const a = Object.entries(o).map(([c, l]) => `${c}: ${l}`).join(`
`);
      r.prompt(Ws.Info, `VS Code Data Directories:

${a}

To reset VS Code data, delete the User Data Directory and restart VS Code.`, [{
        label: "Copy to Clipboard",
        run: async () => {
          try {
            await s.writeText(a), r.info("Data directories copied to clipboard");
          } catch {
            r.error("Failed to copy to clipboard");
          }
        }
      }]);
    }
  },
  BZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.reloadWindowWithHMR",
        title: De(11902, "Reload With HMR"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      return e.get(yd).reload({
        hmr: !0
      });
    }
  },
  UZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.hangRendererThread",
        title: De(11903, "Hang Renderer Thread (30 s)"),
        category: Kn.Developer,
        f1: !0,
        precondition: wg
      });
    }
    run() {
      const e = Date.now();
      for (; Date.now() - e < 3e4;);
    }
  },
  nHm = he.and(wg, kEo);
function iHm(e, t) {
  return SEo(e.get(D1).getBackendUrl()) ? !0 : (e.get(pi).warn(`${t} only works against a local backend.`), !1);
}
var $Zk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devForceNextSmartModeClassifierBlock",
        title: De(11904, "Dev Force Next Auto-review Block"),
        category: Kn.Developer,
        f1: !0,
        precondition: nHm
      });
    }
    run(e) {
      if (!iHm(e, "Dev Force Next Auto-review Block")) return;
      const t = e.get(_n),
        n = e.get(pi),
        i = zn();
      t.store(F2o, i, -1, 0), n.info("Next Auto-review tool preflight will use the dev block.");
    }
  },
  HZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devDelayNextSmartModeClassifier",
        title: De(11905, "Dev Delay Next Auto-review ({0} s)", xgs),
        category: Kn.Developer,
        f1: !0,
        precondition: nHm
      });
    }
    run(e) {
      if (!iHm(e, "Dev Delay Next Auto-review")) return;
      const t = e.get(_n),
        n = e.get(pi),
        i = zn();
      t.store(B2o, i, -1, 0), n.info(`Next Auto-review classifier will wait ${xgs} seconds.`);
    }
  },
  WZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.restartInTemporaryProfile",
        title: De(11906, "Restart in Temporary Profile"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yd),
        n = e.get(yv),
        i = Lw(n.tmpDir.fsPath, `vscode-temp-profile-${Date.now()}`);
      await t.relaunch({
        addArgs: [`--user-data-dir=${i}`]
      });
    }
  },
  JFa = !1,
  GZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.startInfiniteComposerSession",
        title: De(11907, "Start Infinite Composer Session"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get($R),
        n = e.get(Qs);
      async function i() {
        const r = ["write a long poem", "run 'sleep 1' in the foreground", "list out the files in the current directory with attributes", "make some small edits to this file for testing", "summarize the current file", "read a random file in the project"];
        for (JFa = !0; JFa;) {
          await new Promise(o => setTimeout(o, 1e3));
          const s = r[Math.floor(Math.random() * r.length)];
          await t.submitChatMaybeAbortCurrent(n.selectedComposerId, s);
        }
      }
      i();
    }
  },
  jZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.stopInfiniteComposerSession",
        title: De(11908, "Stop Infinite Composer Session"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      JFa = !1;
    }
  },
  VZk = {
    "dev-free": De(11909, "Dev Auto Login (Free)"),
    "dev-trial": De(11910, "Dev Auto Login (Pro Trial)"),
    "dev-pro": De(11911, "Dev Auto Login (Pro)"),
    "dev-pro-plus-trial": De(11912, "Dev Auto Login (Pro Plus Trial)"),
    "dev-pro-plus": De(11913, "Dev Auto Login (Pro Plus)"),
    "dev-ultra": De(11914, "Dev Auto Login (Ultra)"),
    "dev-enterprise": De(11915, "Dev Auto Login (Enterprise)")
  };
function qZk(e) {
  return class extends vt {
    constructor() {
      super({
        id: e.workbenchCommandId,
        title: VZk[e.mode],
        category: Kn.Developer,
        f1: !0,
        precondition: wg
      });
    }
    async run(t) {
      await t.get(Xs).login(e.mode);
    }
  };
}
var zZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devAutoLoginFakeForTesting",
        title: De(11916, "Dev Auto Login (Fake Tokens for Testing)"),
        category: Kn.Developer,
        f1: !0,
        precondition: wg
      });
    }
    async run(e) {
      const t = e.get(_n),
        n = Math.floor(Date.now() / 1e3),
        i = n + 3600 * 24 * 180,
        r = vx(Ai.fromString(JSON.stringify({
          alg: "none",
          typ: "JWT"
        }), {
          dontUseNodeBuffer: !0
        }), !1, !0),
        s = vx(Ai.fromString(JSON.stringify({
          iss: "cursor-smoke-test",
          sub: "fake-user",
          aud: ["cursor"],
          iat: n,
          exp: i,
          azp: "cursor-smoke-test",
          scope: "smoke-test"
        }), {
          dontUseNodeBuffer: !0
        }), !1, !0),
        o = `${r}.${s}.`;
      t.store("cursorAuth/accessToken", o, -1, 1), t.store("cursorAuth/refreshToken", "fake-refresh-token-for-testing", -1, 1), t.remove("cursorAuth/teamId", -1), t.remove("autorun.cachedAdminSettings", -1);
    }
  },
  KZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devSetApplicationStorageForTesting",
        title: De(11917, "Dev Set Application Storage (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e, t, n, i) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevSetApplicationStorageForTesting can only be used with --enable-smoke-test-driver");
      if (t.startsWith("cursor/") || i !== void 0) {
        const c = e.get(_n),
          l = i === "workspace" ? 1 : -1;
        typeof n == "string" ? c.store(t, n, l, 0) : typeof n == "number" || typeof n == "boolean" ? c.store(t, String(n), l, 0) : c.store(t, JSON.stringify(n), l, 0);
        return;
      }
      if (typeof n != "object" || n === null) throw new Error(`DevSetApplicationStorageForTesting: value must be an object for reactive storage merge mode, got ${typeof n}`);
      const s = e.get(Co),
        o = t,
        a = n;
      s.setApplicationUserPersistentStorage(o, c => ({
        ...c,
        ...a
      }));
    }
  },
  YZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devGetApplicationStorageForTesting",
        title: De(11918, "Dev Get Application Storage (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e, t, n) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevGetApplicationStorageForTesting can only be used with --enable-smoke-test-driver");
      if (t.startsWith("cursor/") || n !== void 0) {
        const s = e.get(_n),
          o = n === "workspace" ? 1 : -1;
        return s.get(t, o);
      }
      return e.get(Co).applicationUserPersistentStorage[t];
    }
  },
  XZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devIsAgentHostEnabledForTesting",
        title: De(11919, "Dev Is Agent Host Enabled (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    run(e) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevIsAgentHostEnabledForTesting can only be used with --enable-smoke-test-driver");
      return e.get(rpe).isCursorAgentHostEnabled();
    }
  },
  ZZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devBatchSetApplicationStorageForTesting",
        title: De(11920, "Dev Batch Set Application Storage (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e, t) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevBatchSetApplicationStorageForTesting can only be used with --enable-smoke-test-driver");
      const i = e.get(_n),
        r = e.get(Co);
      for (const s of t) if (s.storageKey.startsWith("cursor/") || s.scope !== void 0) {
        const o = s.scope === "workspace" ? 1 : -1;
        typeof s.value == "string" ? i.store(s.storageKey, s.value, o, 0) : typeof s.value == "number" || typeof s.value == "boolean" ? i.store(s.storageKey, String(s.value), o, 0) : i.store(s.storageKey, JSON.stringify(s.value), o, 0);
      } else {
        if (typeof s.value != "object" || s.value === null) throw new Error(`Batch storage: value must be an object for reactive storage key '${s.storageKey}'`);
        const o = s.storageKey,
          a = s.value;
        r.setApplicationUserPersistentStorage(o, c => ({
          ...c,
          ...a
        }));
      }
    }
  },
  QZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devSetComposerModeAutoRun",
        title: De(11921, "Dev Set Composer Mode AutoRun (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e, t, n) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevSetComposerModeAutoRun can only be used with --enable-smoke-test-driver");
      e.get(PC).setModeAutoRun(t, n);
    }
  },
  JZk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devGetComposerDataForTesting",
        title: De(11922, "Dev Get Composer Data (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e, t) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevGetComposerDataForTesting can only be used with --enable-smoke-test-driver");
      const i = e.get(Qs),
        r = typeof t == "string" && t.length > 0 ? t : i.selectedComposerId,
        s = i.getComposerDataIfLoaded(r);
      if (!s) throw new Error(`Composer not found for id: ${r}`);
      return {
        composerId: s.composerId,
        isBestOfNParent: s.isBestOfNParent === !0,
        isBestOfNSubcomposer: s.isBestOfNSubcomposer === !0,
        subComposerIds: Array.isArray(s.subComposerIds) ? s.subComposerIds : [],
        selectedSubComposerId: typeof s.selectedSubComposerId == "string" ? s.selectedSubComposerId : void 0,
        gitWorktreePath: s.gitWorktree?.worktreePath,
        reservedWorktreePath: s.reservedWorktree?.worktreePath,
        applied: s.applied === !0,
        modelName: s.modelConfig?.modelName,
        selectedModels: s.modelConfig?.selectedModels?.map(o => ({
          modelId: o.modelId,
          parameters: (o.parameters ?? []).map(a => ({
            id: a.id,
            value: a.value
          }))
        })),
        pendingCreateWorktree: s.pendingCreateWorktree === !0,
        pendingBackgroundAgent: s.pendingBackgroundAgent === !0
      };
    }
  },
  eQk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devSetAnyrunCluster",
        title: De(11923, "Set Anyrun Cluster"),
        category: Kn.Developer,
        f1: !0,
        precondition: wg
      });
    }
    async run(e) {
      const t = e.get(Co),
        n = e.get(Vs),
        i = e.get(pi),
        r = t.applicationUserPersistentStorage.backgroundComposerState.forcedCluster ?? "prod",
        s = await n.input({
          title: "Set Anyrun Cluster",
          prompt: "Enter an Anyrun cluster for background composers.",
          placeHolder: "e.g. dev, us1, or prod",
          value: r
        });
      s !== void 0 && (t.setApplicationUserPersistentStorage("backgroundComposerState", "forcedCluster", s), i.info(`Anyrun cluster set to: ${s}`));
    }
  },
  tQk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devGetAutorunSettingForTesting",
        title: De(11924, "Dev Get Autorun Setting (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e, t, n) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevGetAutorunSettingForTesting can only be used with --enable-smoke-test-driver");
      if (n !== void 0) return e.get(PC).getModeAutoRun(n);
      if (typeof t == "string" && t.startsWith("modeAutoRun:")) {
        const o = t.substring(12);
        return e.get(PC).getModeAutoRun(o);
      }
      if (typeof t == "string" && t.startsWith("modeFullAutoRun:")) {
        const o = t.substring(16);
        return e.get(PC).getModeFullAutoRun(o);
      }
      const {
          getAutorunSettingsValues_reactive: r
        } = await Promise.resolve().then(() => (g9(), iNo)),
        s = r();
      return t && typeof t == "string" ? s[t] : s;
    }
  },
  nQk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devGetLoadedPluginsSummaryForTesting",
        title: De(11925, "Dev Get Loaded Plugins Summary (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevGetLoadedPluginsSummaryForTesting can only be used with --enable-smoke-test-driver");
      return e.get(mL).getLoadedPluginsSummary();
    }
  },
  iQk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.devGetModelConfigForSurfaceForTesting",
        title: De(11926, "Dev Get Model Config For Surface (For Testing)"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e, t) {
      if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevGetModelConfigForSurfaceForTesting can only be used with --enable-smoke-test-driver");
      const r = e.get(Co).applicationUserPersistentStorage.aiSettings.modelConfig[t];
      return r ? {
        modelName: r.modelName,
        maxMode: r.maxMode,
        selectedModels: r.selectedModels?.map(s => ({
          modelId: s.modelId,
          parameters: (s.parameters ?? []).map(o => ({
            id: o.id,
            value: o.value
          }))
        }))
      } : {
        modelName: "default",
        maxMode: !1
      };
    }
  },
  rQk = "workbench.action.simulateNewUser",
  sQk = class extends vt {
    constructor() {
      super({
        id: rQk,
        title: De(11927, "Simulate New User"),
        category: Kn.Developer,
        f1: !1,
        precondition: wg
      });
    }
    async run(e) {
      await e.get(yd).openGlassWindowAsNewUser();
    }
  };
I(), ut(), Uu(), ni(), sf(), Na(), I1(), bye(), wo(), jr();
var oQk = class extends vt {
  constructor() {
    super({
      id: "workbench.action.devRefreshTeamAdminSettings",
      title: De(11933, "Dev Refresh Team Admin Settings (For Testing)"),
      category: Kn.Developer,
      f1: !1,
      precondition: wg
    });
  }
  async run(e, t) {
    if (!e.get(nr).enableSmokeTestDriver) throw new Error("DevRefreshTeamAdminSettings can only be used with --enable-smoke-test-driver");
    const i = e.get(Co),
      r = e.get(mae),
      s = e.get(Xs),
      o = e.get(kw),
      {
        forceRefreshAutorunSettings: a
      } = await Promise.resolve().then(() => (g9(), iNo)),
      c = t ? 999999 : void 0,
      l = s.getTeamId() === c ? Promise.resolve() : new Promise((u, h) => {
        let p;
        const g = setTimeout(() => {
          p?.dispose(), h(new Error(`Timed out waiting for active team ID. Expected ${c}, actual ${s.getTeamId()}.`));
        }, 1e4);
        p = s.onDidChangeActiveTeamId(f => {
          f === c && (p?.dispose(), clearTimeout(g), u());
        });
      });
    i.setApplicationUserPersistentStorage("aiSettings", u => ({
      ...u,
      teamIds: c === void 0 ? [] : [c]
    })), await l, r.invalidateTeamSettingsCache(), await Promise.all([a(), o.forceRefresh(), s.forceRefreshRepoBlocklist()]);
  }
};
if (Dc.developmentTooling) {
  Ye(GZk), Ye(jZk);
  for (const e of WLa) Ye(qZk(e));
  Ye(eQk), Ye($Zk), Ye(HZk);
}
Ye(zZk), Ye(KZk), Ye(YZk), Ye(XZk), Ye(ZZk), Ye(QZk), Ye(JZk), Ye(tQk), Ye(nQk), Ye(iQk), Ye(oQk), Ye(FZk), Ye(UZk), Ye(WZk), Ye(BZk), Ye(sQk), I(), Lp(), wi(), Sn(), jc(), ao(), DI(), Xn(), Xa(), ms(), I(), ut(), jc(), DI(), Xn(), Zp(), we(), ao(), Xa(), Lp(), C6(), nt(), P5(), lo(), hm(), I(), Mn(), nt();
var xMr = vn("aboutSurfaceInfo"),
  aQk = class {
    constructor() {
      this.layoutLabel = "IDE";
    }
  };
un(xMr, aQk, 1);
var Zei = class extends nfo {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.logService = e, this.layoutService = t, this.keybindingService = n, this.productService = r, this.clipboardService = s, this.openerService = o, this.aboutSurfaceInfo = a, this.markdownRenderer = i.createInstance(b2, {});
  }
  async prompt(e) {
    this.logService.trace("DialogService#prompt", e.message);
    const t = this.getPromptButtons(e),
      {
        button: n,
        checkboxChecked: i
      } = await this.doShow(e.type, e.message, t, e.detail, e.cancelButton ? t.length - 1 : -1, e.checkbox, void 0, typeof e?.custom == "object" ? e.custom : void 0);
    return this.getPromptResult(e, n, i);
  }
  async confirm(e) {
    this.logService.trace("DialogService#confirm", e.message);
    const t = this.getConfirmationButtons(e),
      {
        button: n,
        checkboxChecked: i
      } = await this.doShow(e.type ?? "question", e.message, t, e.detail, t.length - 1, e.checkbox, void 0, typeof e?.custom == "object" ? e.custom : void 0);
    return {
      confirmed: n === 0,
      checkboxChecked: i
    };
  }
  async input(e) {
    this.logService.trace("DialogService#input", e.message);
    const t = this.getInputButtons(e),
      {
        button: n,
        checkboxChecked: i,
        values: r
      } = await this.doShow(e.type ?? "question", e.message, t, e.detail, t.length - 1, e?.checkbox, e.inputs, typeof e.custom == "object" ? e.custom : void 0);
    return {
      confirmed: n === 0,
      checkboxChecked: i,
      values: r
    };
  }
  async about() {
    const e = r => {
        const s = k(3289, null, this.productService.version || "Unknown", this.productService.commit || "Unknown", this.productService.date ? `${this.productService.date}${r ? " (" + E5(new Date(this.productService.date), !0) + ")" : ""}` : "Unknown", this.aboutSurfaceInfo.layoutLabel, navigator.userAgent);
        return Dc.localMode ? `${s}
${k(3290, null)}` : s;
      },
      t = e(!0),
      n = e(!1),
      {
        button: i
      } = await this.doShow(Ws.Info, this.productService.nameLong, [k(3291, null), k(3292, null)], t, 1);
    i === 0 && this.clipboardService.writeText(n);
  }
  async doShow(e, t, n, i, r, s, o, a) {
    const c = new We(),
      l = a ? p => {
        p.classList.add(...(a.classes || [])), a.markdownDetails?.forEach(g => {
          const f = this.markdownRenderer.render(g.markdown, {
            actionHandler: {
              callback: v => (g.dismissOnLinkClick && u.dispose(), Z5t(this.openerService, v, g.markdown.isTrusted, !0)),
              disposables: c
            }
          });
          p.appendChild(f.element), f.element.classList.add(...(g.classes || [])), c.add(f);
        });
      } : void 0,
      u = new Rfm(this.layoutService.activeContainer, t, n, Mfm({
        detail: i,
        cancelId: r,
        type: this.getDialogType(e),
        renderBody: l,
        icon: a?.icon,
        disableCloseAction: a?.disableCloseAction,
        buttonDetails: a?.buttonDetails,
        checkboxLabel: s?.label,
        checkboxChecked: s?.checked,
        inputs: o
      }, this.keybindingService, this.layoutService, Zei.ALLOWABLE_COMMANDS));
    c.add(u);
    const h = await u.show();
    return c.dispose(), h;
  }
};
Zei.ALLOWABLE_COMMANDS = ["copy", "cut", "editor.action.selectAll", "editor.action.clipboardCopyAction", "editor.action.clipboardCutAction", "editor.action.clipboardPasteAction"], Zei = re([C(0, Gn), C(1, kC), C(2, Yr), C(3, wt), C(4, Ko), C(5, Fu), C(6, zs), C(7, xMr)], Zei), I(), ut(), Fo(), C6(), qn(), Lp(), wi(), Sn(), jc(), Xn(), Xa(), Jt(), hm(), I();
var rHm = "6.1.0-beta.291";
l4(), I(), mi(), Jt(), Tm(), ii(), we(), ut(), mne();
import { useCallback as Oxe, useEffect as Qei, useLayoutEffect as cQk, useRef as AMr, useState as sHm, useSyncExternalStore as lQk } from "./react-runtime/react/esm-index-production.js";
yst(), I(), qn();
var uQk = 300,
  dQk = 4e3,
  hQk = {
    idle: {
      disabled: !1,
      showProgress: !1,
      action: "check"
    },
    "checking for updates": {
      disabled: !0,
      showProgress: !0,
      action: void 0
    },
    "available for download": {
      disabled: !1,
      showProgress: !1,
      action: "download"
    },
    downloading: {
      disabled: !0,
      showProgress: !0,
      action: void 0
    },
    downloaded: {
      disabled: !1,
      showProgress: !1,
      action: "apply"
    },
    updating: {
      disabled: !0,
      showProgress: !0,
      action: void 0
    },
    ready: {
      disabled: !1,
      showProgress: !1,
      action: "restart"
    },
    disabled: {
      disabled: !0,
      showProgress: !1,
      action: void 0
    },
    uninitialized: {
      disabled: !0,
      showProgress: !1,
      action: void 0
    }
  },
  pQk = "No updates available",
  mQk = "Updates unavailable";
function gQk({
  previous: e,
  next: t
}) {
  return e.type === "checking for updates" && e.explicit && t.type === "idle" && t.error === void 0;
}
function fQk({
  previous: e,
  next: t
}) {
  return e.type === "idle" && e.error === void 0 && t.type === "idle" && t.error === void 0;
}
function vQk(e, {
  isTestingUpdateButton: t,
  showUpToDate: n,
  isInstalling: i
}) {
  const r = i ? "updating" : t ? "ready" : e.type;
  if (n && r === "idle") return {
    type: r,
    noUpdateResult: !0,
    disabled: !0,
    showProgress: !1,
    action: void 0,
    label: pQk
  };
  const o = _Qk(r);
  return {
    type: r,
    noUpdateResult: !1,
    ...hQk[o],
    label: dMk(o) ?? mQk
  };
}
function _Qk(e, t = Di) {
  return e === "downloaded" && t ? "downloading" : e;
}
I(), Nbe(), we();
import bQk from "./react-runtime/react-dom/esm-client-production.js";
function yQk({
  auxiliaryWindow: e,
  disposables: t,
  render: n,
  createRoot: i = bQk.createRoot,
  getPortalRoot: r = c => HG.get(c) ?? null,
  onError: s,
  onMounted: o,
  fillWindow: a = !0
}) {
  let c = !1,
    l,
    u;
  t.add(en(() => {
    c = !0, l?.unmount(), l = void 0, u?.remove(), u = void 0;
  })), e.whenStylesHaveLoaded.then(() => {
    if (c || e.window.closed) return;
    const h = e.window.document.createElement("div");
    a && (h.style.width = "100%", h.style.height = "100%"), e.contentContainer.appendChild(h), u = h;
    const p = r(e.window);
    l = i(h), l.render(n(p)), o?.();
  }).catch(h => {
    l?.unmount(), l = void 0, u?.remove(), u = void 0, s?.(h);
  });
}
import { jsx as Q4, jsxs as xlt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var e3a = 380,
  SQk = {
    width: e3a,
    height: 400
  },
  kQk = 1500,
  oHm = 40,
  wQk = "cursor-glass-os-vibrancy-on",
  CQk = 1.25,
  TQk = {
    top: 0,
    height: oHm,
    WebkitAppRegion: "drag"
  };
function aHm(e) {
  return Math.ceil(e.scrollHeight);
}
function cHm(e, t, n) {
  const i = t.getComputedStyle(n),
    r = i.backgroundColor,
    s = Ri.Format.CSS.parse(r);
  !s || s.isTransparent() || e.updateAboutWindowControls({
    backgroundColor: r,
    symbolColor: i.color
  }).catch(Vr);
}
function EQk(e) {
  const t = Oxe(i => {
      const r = new e.MutationObserver(i);
      return r.observe(e.document.body, {
        attributes: !0,
        attributeFilter: ["class"]
      }), () => r.disconnect();
    }, [e]),
    n = Oxe(() => e.document.body.classList.contains(wQk), [e]);
  return lQk(t, n, n);
}
var Xje, Jei;
function lHm(e) {
  Xje === e && (Xje = void 0), e.window.closed || e.window.close();
}