var Fio = xt(11939, "Shell Command"),
  dBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.installCommandLine",
        title: xt(11940, "Install '{0}' command", Qw.applicationName),
        category: Fio,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Ah),
        n = t.get(ud),
        i = t.get(_c);
      try {
        await e.installShellCommand(), n.info(D(11934, null, i.applicationName));
      } catch (r) {
        n.error(Gg(r));
      }
    }
  },
  hBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.replaceCommandLine",
        title: {
          value: D(11935, null),
          original: "Install 'code' command"
        },
        category: Fio,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Ah),
        n = t.get(ud);
      try {
        await e.replaceShellCommand(), n.info(D(11936, null));
      } catch (i) {
        if (Ra(i)) return;
        n.error(Gg(i));
      }
    }
  },
  pBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.restoreCommandLine",
        title: xt(11941, "Uninstall '{0}' command from PATH", "code"),
        category: Fio,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Ah),
        n = t.get(ud);
      try {
        await e.restoreShellCommand(), n.info(D(11937, null));
      } catch (i) {
        if (Ra(i)) return;
        n.error(Gg(i));
      }
    }
  },
  mBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.uninstallCommandLine",
        title: xt(11942, "Uninstall '{0}' command from PATH", Qw.applicationName),
        category: Fio,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Ah),
        n = t.get(ud),
        i = t.get(_c);
      try {
        await e.uninstallShellCommand(), n.info(D(11938, null, i.applicationName));
      } catch (r) {
        if (Ra(r)) return;
        n.error(Gg(r));
      }
    }
  };
ug(), F4(), zv(), ur(), qn(), OE(), Hl(), r5(), $o(), MO(), ul(), (function () {
  if (Ht(Z9x), Ht(eBx), Ht(tBx), Ht(J9x), Ht(nBx), Ht(iBx), Ht(miy), vr && Ga.registerCommandAndKeybindingRule({
    id: "workbench.action.closeWindowOrEditorOnMac",
    weight: 200,
    when: ft.and(Bqf, ft.or(ft.and(YPn, ft.or(cnl, ft.has(RTt.key).negate())))),
    primary: dt.CtrlCmd | Xe.KeyW,
    handler: async e => {
      const n = e.get(mr),
        i = e.get(sr);
      if (!!n.activeEditor) {
        await i.executeCommand("workbench.action.closeActiveEditor");
        return;
      }
      await i.executeCommand(miy.ID);
    }
  }), vr && (Ht(dBx), Ht(mBx)), Ht(hBx), Ht(pBx), Ga.registerCommandAndKeybindingRule({
    id: "workbench.action.quit",
    weight: 200,
    async handler(e) {
      const n = e.get(Ah),
        i = e.get(fi),
        r = e.get(r0),
        s = e.get(no),
        o = e.get(WD),
        a = e.get(oa),
        l = e.get(_n);
      if (!(await IHw(s, o, a)) && !(await hiy(r, "quit"))) return;
      const u = i.getValue("window.confirmBeforeClose");
      (u === "always" || u === "keyboardOnly" && Pve.getInstance().isModifierPressed) && !(await l.invokeFunction(h => oZi.confirmOnShutdown(h, 2))) || n.quit();
    },
    when: void 0,
    mac: {
      primary: dt.CtrlCmd | Xe.KeyQ
    },
    linux: {
      primary: dt.CtrlCmd | Xe.KeyQ
    }
  }), vr) for (const e of [{
    handler: sBx,
    id: "workbench.action.newWindowTab",
    title: xt(12021, "New Window Tab")
  }, {
    handler: oBx,
    id: "workbench.action.showPreviousWindowTab",
    title: xt(12022, "Show Previous Window Tab")
  }, {
    handler: aBx,
    id: "workbench.action.showNextWindowTab",
    title: xt(12023, "Show Next Window Tab")
  }, {
    handler: lBx,
    id: "workbench.action.moveWindowTabToNewWindow",
    title: xt(12024, "Move Window Tab to New Window")
  }, {
    handler: cBx,
    id: "workbench.action.mergeAllWindowTabs",
    title: xt(12025, "Merge All Windows")
  }, {
    handler: uBx,
    id: "workbench.action.toggleWindowTabsBar",
    title: xt(12026, "Toggle Window Tabs Bar")
  }]) us.registerCommand(e.id, e.handler), Gi.appendMenuItem(Nt.CommandPalette, {
    command: e,
    when: ft.and(ft.equals("config.window.nativeTabs", !0), ft.has("isGlass").negate())
  });
  Ht(Y9x), Ht(K9x), Ht(V9x), Ht(X9x), Ht(Q9x);
})(), (function () {
  Gi.appendMenuItem(Nt.MenubarFileMenu, {
    group: "z_Exit",
    command: {
      id: "workbench.action.quit",
      title: D(11969, null)
    },
    order: 1,
    when: gni.toNegated()
  });
})(), (function () {
  const e = Ui.as(_p.Configuration);
  e.registerConfiguration({
    ...hAi,
    properties: {
      "application.shellEnvironmentResolutionTimeout": {
        type: "number",
        default: 10,
        minimum: 1,
        maximum: 120,
        included: !La,
        scope: 1,
        markdownDescription: D(11970, null)
      }
    }
  }), e.registerConfiguration({
    id: "window",
    order: 8,
    title: D(11971, null),
    type: "object",
    properties: {
      "window.confirmSaveUntitledWorkspace": {
        type: "boolean",
        default: !0,
        description: D(11972, null)
      },
      "window.openWithoutArgumentsInNewWindow": {
        type: "string",
        enum: ["on", "off"],
        enumDescriptions: [D(11973, null), D(11974, null)],
        default: vr ? "off" : "on",
        scope: 1,
        markdownDescription: D(11975, null)
      },
      "window.restoreWindows": {
        type: "string",
        enum: ["preserve", "all", "folders", "one", "none"],
        enumDescriptions: [D(11976, null), D(11977, null), D(11978, null), D(11979, null), D(11980, null)],
        default: "all",
        scope: 1,
        description: D(11981, null)
      },
      "window.restoreFullscreen": {
        type: "boolean",
        default: !1,
        scope: 1,
        description: D(11982, null)
      },
      "window.zoomLevel": {
        type: "number",
        default: 0,
        minimum: Tnu,
        maximum: Cnu,
        markdownDescription: D(11983, null, "`#window.zoomPerWindow#`"),
        ignoreSync: !0,
        tags: ["accessibility"]
      },
      "window.zoomPerWindow": {
        type: "boolean",
        default: !0,
        markdownDescription: D(11984, null, "`#window.zoomLevel#`"),
        tags: ["accessibility"]
      },
      "window.newWindowDimensions": {
        type: "string",
        enum: ["default", "inherit", "offset", "maximized", "fullscreen"],
        enumDescriptions: [D(11985, null), D(11986, null), D(11987, null), D(11988, null), D(11989, null)],
        default: "default",
        scope: 1,
        description: D(11990, null)
      },
      "window.closeWhenEmpty": {
        type: "boolean",
        default: !1,
        description: D(11991, null)
      },
      "window.doubleClickIconToClose": {
        type: "boolean",
        default: !1,
        scope: 1,
        markdownDescription: D(11992, null, "`#window.titleBarStyle#`")
      },
      "window.titleBarStyle": {
        type: "string",
        enum: ["native", "custom"],
        default: "custom",
        scope: 1,
        description: D(11993, null)
      },
      "window.controlsStyle": {
        type: "string",
        enum: ["native", "custom", "hidden"],
        default: "native",
        included: !vr,
        scope: 1,
        description: D(11994, null)
      },
      "window.dialogStyle": {
        type: "string",
        enum: ["native", "custom"],
        default: "native",
        scope: 1,
        description: D(11995, null)
      },
      "window.nativeTabs": {
        type: "boolean",
        default: !1,
        scope: 1,
        description: D(11996, null),
        included: vr
      },
      "window.nativeFullScreen": {
        type: "boolean",
        default: !0,
        description: D(11997, null),
        scope: 1,
        included: vr
      },
      "window.clickThroughInactive": {
        type: "boolean",
        default: !0,
        scope: 1,
        description: D(11998, null),
        included: vr
      }
    }
  }), e.registerConfiguration({
    id: "telemetry",
    order: 110,
    title: D(11999, null),
    type: "object",
    properties: {
      "telemetry.enableCrashReporter": {
        type: "boolean",
        description: D(12e3, null),
        default: !0,
        tags: ["usesOnlineServices", "telemetry"],
        markdownDeprecationMessage: D(12001, null, `\`#${K1t}#\``)
      }
    }
  }), e.registerConfiguration({
    id: "keyboard",
    order: 15,
    type: "object",
    title: D(12002, null),
    properties: {
      "keyboard.touchbar.enabled": {
        type: "boolean",
        default: !0,
        description: D(12003, null),
        included: vr
      },
      "keyboard.touchbar.ignored": {
        type: "array",
        items: {
          type: "string"
        },
        default: [],
        markdownDescription: D(12004, null),
        included: vr
      }
    }
  }), e.registerConfiguration({
    ...Wcs,
    properties: {
      "security.promptForLocalFileProtocolHandling": {
        type: "boolean",
        default: !0,
        markdownDescription: D(12005, null),
        scope: 1
      },
      "security.promptForRemoteFileProtocolHandling": {
        type: "boolean",
        default: !0,
        markdownDescription: D(12006, null),
        scope: 1
      }
    }
  });
})(), (function () {
  const e = "vscode://schemas/argv",
    n = Ui.as(w8.JSONContribution),
    i = {
      id: e,
      allowComments: !0,
      allowTrailingCommas: !0,
      description: "VSCode static command line definition file",
      type: "object",
      additionalProperties: !1,
      properties: {
        locale: {
          type: "string",
          description: D(12007, null)
        },
        "disable-lcd-text": {
          type: "boolean",
          description: D(12008, null)
        },
        "proxy-bypass-list": {
          type: "string",
          description: D(12009, null)
        },
        "disable-hardware-acceleration": {
          type: "boolean",
          description: D(12010, null)
        },
        "force-color-profile": {
          type: "string",
          markdownDescription: D(12011, null)
        },
        "enable-crash-reporter": {
          type: "boolean",
          markdownDescription: D(12012, null)
        },
        "crash-reporter-id": {
          type: "string",
          markdownDescription: D(12013, null)
        },
        "enable-proposed-api": {
          type: "array",
          description: D(12014, null),
          items: {
            type: "string"
          }
        },
        "log-level": {
          type: ["string", "array"],
          description: D(12015, null)
        },
        "disable-chromium-sandbox": {
          type: "boolean",
          description: D(12016, null)
        },
        "use-inmemory-secretstorage": {
          type: "boolean",
          description: D(12017, null)
        },
        "enable-react-devtools": {
          type: "boolean",
          description: D(12018, null)
        }
      }
    };
  n_ && (i.properties["force-renderer-accessibility"] = {
    type: "boolean",
    description: D(12019, null)
  }, i.properties["password-store"] = {
    type: "string",
    description: D(12020, null)
  }), n.registerSchema(e, i);
})(), E(), ss(), ym(), I9i(), E(), Gl(), rb(), za(), ta(), Lt(), Wm(), ss(), M_(), Vi(), A_(), Xi(), Gs(), Gu(), Ja(), er(), s2(), PJ(), Hl(), ME(), N4f(), s_(), Cls(), Ype(), yR(), Rs(), ao(), _a();
var fBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.logDataDirectories",
        title: xt(11901, "Log Data Directories"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(wb),
        n = t.get(dP),
        i = t.get(Ni),
        r = t.get($r),
        s = t.get(Wf),
        o = {
          "User Data Directory": e.userDataPath,
          "User Home": e.userHome.fsPath,
          "User Roaming Data Home": e.userRoamingDataHome.fsPath,
          "App Settings Home": e.appSettingsHome.fsPath,
          "Workspace Storage Home": e.workspaceStorageHome.fsPath,
          "Global Storage Home": n.defaultProfile.globalStorageHome.fsPath,
          "Logs Home": e.logsHome.fsPath,
          "Extensions Path": e.extensionsPath,
          "Built-in Extensions Path": e.builtinExtensionsPath,
          "Extensions Download Location": e.extensionsDownloadLocation.fsPath,
          "Cache Home": e.cacheHome.fsPath,
          "State Resource": e.stateResource.fsPath,
          "Machine Settings Resource": e.machineSettingsResource.fsPath,
          "Profiles Home": n.profilesHome.fsPath,
          "Temp Directory": e.tmpDir.fsPath,
          "Untitled Workspaces Home": e.untitledWorkspacesHome.fsPath,
          "User Data Sync Home": e.userDataSyncHome.fsPath,
          "Local History Home": e.localHistoryHome.fsPath,
          "Service Machine ID Resource": e.serviceMachineIdResource.fsPath,
          "Keyboard Layout Resource": e.keyboardLayoutResource.fsPath,
          "Argv Resource": e.argvResource.fsPath
        };
      i.info("=== VS Code Data Directories ===");
      for (const [l, c] of Object.entries(o)) i.info(`${l}: ${c}`);
      i.info("================================");
      const a = Object.entries(o).map(([l, c]) => `${l}: ${c}`).join(`
`);
      r.prompt(Wa.Info, `VS Code Data Directories:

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
  gBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.reloadWindowWithHMR",
        title: xt(11902, "Reload With HMR"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      return t.get(Ah).reload({
        hmr: !0
      });
    }
  },
  vBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.hangRendererThread",
        title: xt(11903, "Hang Renderer Thread (30 s)"),
        category: Zi.Developer,
        f1: !0,
        precondition: ch
      });
    }
    run() {
      const t = Date.now();
      for (; Date.now() - t < 3e4;);
    }
  },
  giy = ft.and(ch, wls);
function viy(t, e) {
  return qul(t.get(Fv).getBackendUrl()) ? !0 : (t.get($r).warn(`${e} only works against a local backend.`), !1);
}
var _Bx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devForceNextSmartModeClassifierBlock",
        title: xt(11904, "Dev Force Next Auto-review Block"),
        category: Zi.Developer,
        f1: !0,
        precondition: giy
      });
    }
    run(t) {
      if (!viy(t, "Dev Force Next Auto-review Block")) return;
      const e = t.get(yi),
        n = t.get($r),
        i = xi();
      e.store(V1l, i, -1, 0), n.info("Next Auto-review tool preflight will use the dev block.");
    }
  },
  bBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devDelayNextSmartModeClassifier",
        title: xt(11905, "Dev Delay Next Auto-review ({0} s)", sSr),
        category: Zi.Developer,
        f1: !0,
        precondition: giy
      });
    }
    run(t) {
      if (!viy(t, "Dev Delay Next Auto-review")) return;
      const e = t.get(yi),
        n = t.get($r),
        i = xi();
      e.store(K1l, i, -1, 0), n.info(`Next Auto-review classifier will wait ${sSr} seconds.`);
    }
  },
  yBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.restartInTemporaryProfile",
        title: xt(11906, "Restart in Temporary Profile"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Ah),
        n = t.get(wb),
        i = MT(n.tmpDir.fsPath, `vscode-temp-profile-${Date.now()}`);
      await e.relaunch({
        addArgs: [`--user-data-dir=${i}`]
      });
    }
  },
  ehu = !1,
  SBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.startInfiniteComposerSession",
        title: xt(11907, "Start Infinite Composer Session"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(L0),
        n = t.get(no);
      async function i() {
        const r = ["write a long poem", "run 'sleep 1' in the foreground", "list out the files in the current directory with attributes", "make some small edits to this file for testing", "summarize the current file", "read a random file in the project"];
        for (ehu = !0; ehu;) {
          await new Promise(o => setTimeout(o, 1e3));
          const s = r[Math.floor(Math.random() * r.length)];
          await e.submitChatMaybeAbortCurrent(n.selectedComposerId, s);
        }
      }
      i();
    }
  },
  kBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.stopInfiniteComposerSession",
        title: xt(11908, "Stop Infinite Composer Session"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      ehu = !1;
    }
  },
  wBx = {
    "dev-free": xt(11909, "Dev Auto Login (Free)"),
    "dev-trial": xt(11910, "Dev Auto Login (Pro Trial)"),
    "dev-pro": xt(11911, "Dev Auto Login (Pro)"),
    "dev-pro-plus-trial": xt(11912, "Dev Auto Login (Pro Plus Trial)"),
    "dev-pro-plus": xt(11913, "Dev Auto Login (Pro Plus)"),
    "dev-ultra": xt(11914, "Dev Auto Login (Ultra)"),
    "dev-enterprise": xt(11915, "Dev Auto Login (Enterprise)")
  };
function CBx(t) {
  return class extends ln {
    constructor() {
      super({
        id: t.workbenchCommandId,
        title: wBx[t.mode],
        category: Zi.Developer,
        f1: !0,
        precondition: ch
      });
    }
    async run(e) {
      await e.get(ts).login(t.mode);
    }
  };
}
var TBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devAutoLoginFakeForTesting",
        title: xt(11916, "Dev Auto Login (Fake Tokens for Testing)"),
        category: Zi.Developer,
        f1: !0,
        precondition: ch
      });
    }
    async run(t) {
      const e = t.get(yi),
        n = Math.floor(Date.now() / 1e3),
        i = n + 3600 * 24 * 180,
        r = e2(Ar.fromString(JSON.stringify({
          alg: "none",
          typ: "JWT"
        }), {
          dontUseNodeBuffer: !0
        }), !1, !0),
        s = e2(Ar.fromString(JSON.stringify({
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
      e.store("cursorAuth/accessToken", o, -1, 1), e.store("cursorAuth/refreshToken", "fake-refresh-token-for-testing", -1, 1), e.remove("cursorAuth/teamId", -1), e.remove("autorun.cachedAdminSettings", -1);
    }
  },
  EBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devSetApplicationStorageForTesting",
        title: xt(11917, "Dev Set Application Storage (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t, e, n, i) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevSetApplicationStorageForTesting can only be used with --enable-smoke-test-driver");
      if (e.startsWith("cursor/") || i !== void 0) {
        const l = t.get(yi),
          c = i === "workspace" ? 1 : -1;
        typeof n == "string" ? l.store(e, n, c, 0) : typeof n == "number" || typeof n == "boolean" ? l.store(e, String(n), c, 0) : l.store(e, JSON.stringify(n), c, 0);
        return;
      }
      if (typeof n != "object" || n === null) throw new Error(`DevSetApplicationStorageForTesting: value must be an object for reactive storage merge mode, got ${typeof n}`);
      const s = t.get(ia),
        o = e,
        a = n;
      s.setApplicationUserPersistentStorage(o, l => ({
        ...l,
        ...a
      }));
    }
  },
  IBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devGetApplicationStorageForTesting",
        title: xt(11918, "Dev Get Application Storage (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t, e, n) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevGetApplicationStorageForTesting can only be used with --enable-smoke-test-driver");
      if (e.startsWith("cursor/") || n !== void 0) {
        const s = t.get(yi),
          o = n === "workspace" ? 1 : -1;
        return s.get(e, o);
      }
      return t.get(ia).applicationUserPersistentStorage[e];
    }
  },
  xBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devIsAgentHostEnabledForTesting",
        title: xt(11919, "Dev Is Agent Host Enabled (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    run(t) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevIsAgentHostEnabledForTesting can only be used with --enable-smoke-test-driver");
      return t.get(Sie).isCursorAgentHostEnabled();
    }
  },
  ABx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devBatchSetApplicationStorageForTesting",
        title: xt(11920, "Dev Batch Set Application Storage (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t, e) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevBatchSetApplicationStorageForTesting can only be used with --enable-smoke-test-driver");
      const i = t.get(yi),
        r = t.get(ia);
      for (const s of e) if (s.storageKey.startsWith("cursor/") || s.scope !== void 0) {
        const o = s.scope === "workspace" ? 1 : -1;
        typeof s.value == "string" ? i.store(s.storageKey, s.value, o, 0) : typeof s.value == "number" || typeof s.value == "boolean" ? i.store(s.storageKey, String(s.value), o, 0) : i.store(s.storageKey, JSON.stringify(s.value), o, 0);
      } else {
        if (typeof s.value != "object" || s.value === null) throw new Error(`Batch storage: value must be an object for reactive storage key '${s.storageKey}'`);
        const o = s.storageKey,
          a = s.value;
        r.setApplicationUserPersistentStorage(o, l => ({
          ...l,
          ...a
        }));
      }
    }
  },
  RBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devSetComposerModeAutoRun",
        title: xt(11921, "Dev Set Composer Mode AutoRun (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t, e, n) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevSetComposerModeAutoRun can only be used with --enable-smoke-test-driver");
      t.get(hk).setModeAutoRun(e, n);
    }
  },
  PBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devGetComposerDataForTesting",
        title: xt(11922, "Dev Get Composer Data (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t, e) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevGetComposerDataForTesting can only be used with --enable-smoke-test-driver");
      const i = t.get(no),
        r = typeof e == "string" && e.length > 0 ? e : i.selectedComposerId,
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
  MBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devSetAnyrunCluster",
        title: xt(11923, "Set Anyrun Cluster"),
        category: Zi.Developer,
        f1: !0,
        precondition: ch
      });
    }
    async run(t) {
      const e = t.get(ia),
        n = t.get(Pl),
        i = t.get($r),
        r = e.applicationUserPersistentStorage.backgroundComposerState.forcedCluster ?? "prod",
        s = await n.input({
          title: "Set Anyrun Cluster",
          prompt: "Enter an Anyrun cluster for background composers.",
          placeHolder: "e.g. dev, us1, or prod",
          value: r
        });
      s !== void 0 && (e.setApplicationUserPersistentStorage("backgroundComposerState", "forcedCluster", s), i.info(`Anyrun cluster set to: ${s}`));
    }
  },
  DBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devGetAutorunSettingForTesting",
        title: xt(11924, "Dev Get Autorun Setting (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t, e, n) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevGetAutorunSettingForTesting can only be used with --enable-smoke-test-driver");
      if (n !== void 0) return t.get(hk).getModeAutoRun(n);
      if (typeof e == "string" && e.startsWith("modeAutoRun:")) {
        const o = e.substring(12);
        return t.get(hk).getModeAutoRun(o);
      }
      if (typeof e == "string" && e.startsWith("modeFullAutoRun:")) {
        const o = e.substring(16);
        return t.get(hk).getModeFullAutoRun(o);
      }
      const {
          getAutorunSettingsValues_reactive: r
        } = await Promise.resolve().then(() => (x$(), ryl)),
        s = r();
      return e && typeof e == "string" ? s[e] : s;
    }
  },
  NBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devGetLoadedPluginsSummaryForTesting",
        title: xt(11925, "Dev Get Loaded Plugins Summary (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevGetLoadedPluginsSummaryForTesting can only be used with --enable-smoke-test-driver");
      return t.get(Gx).getLoadedPluginsSummary();
    }
  },
  LBx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.devGetModelConfigForSurfaceForTesting",
        title: xt(11926, "Dev Get Model Config For Surface (For Testing)"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t, e) {
      if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevGetModelConfigForSurfaceForTesting can only be used with --enable-smoke-test-driver");
      const r = t.get(ia).applicationUserPersistentStorage.aiSettings.modelConfig[e];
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
  OBx = "workbench.action.simulateNewUser",
  FBx = class extends ln {
    constructor() {
      super({
        id: OBx,
        title: xt(11927, "Simulate New User"),
        category: Zi.Developer,
        f1: !1,
        precondition: ch
      });
    }
    async run(t) {
      await t.get(Ah).openGlassWindowAsNewUser();
    }
  };
E(), Lt(), Wm(), ss(), A_(), Ja(), Jy(), lTe(), Rs(), ao();
var BBx = class extends ln {
  constructor() {
    super({
      id: "workbench.action.devRefreshTeamAdminSettings",
      title: xt(11933, "Dev Refresh Team Admin Settings (For Testing)"),
      category: Zi.Developer,
      f1: !1,
      precondition: ch
    });
  }
  async run(t, e) {
    if (!t.get(cs).enableSmokeTestDriver) throw new Error("DevRefreshTeamAdminSettings can only be used with --enable-smoke-test-driver");
    const i = t.get(ia),
      r = t.get(Vbe),
      s = t.get(ts),
      o = t.get(fb),
      {
        forceRefreshAutorunSettings: a
      } = await Promise.resolve().then(() => (x$(), ryl)),
      l = e ? 999999 : void 0,
      c = s.getTeamId() === l ? Promise.resolve() : new Promise((u, d) => {
        let h;
        const p = setTimeout(() => {
          h?.dispose(), d(new Error(`Timed out waiting for active team ID. Expected ${l}, actual ${s.getTeamId()}.`));
        }, 1e4);
        h = s.onDidChangeActiveTeamId(f => {
          f === l && (h?.dispose(), clearTimeout(p), u());
        });
      });
    i.setApplicationUserPersistentStorage("aiSettings", u => ({
      ...u,
      teamIds: l === void 0 ? [] : [l]
    })), await c, r.invalidateTeamSettingsCache(), await Promise.all([a(), o.forceRefresh(), s.forceRefreshRepoBlocklist()]);
  }
};
if (Rl.developmentTooling) {
  Ht(SBx), Ht(kBx);
  for (const t of _en) Ht(CBx(t));
  Ht(MBx), Ht(_Bx), Ht(bBx);
}
Ht(TBx), Ht(EBx), Ht(IBx), Ht(xBx), Ht(ABx), Ht(RBx), Ht(PBx), Ht(DBx), Ht(NBx), Ht(LBx), Ht(BBx), Ht(fBx), Ht(vBx), Ht(yBx), Ht(gBx), Ht(FBx), E(), Lt(), E(), Lt(), y_(), cd(), jp(), fs(), Ve(), Gl(), ao(), I9e(), aAl(), E(), Lt(), nT(), qt(), Sn(), Ve(), kt(), hu(), fs(), Xn(), bi(), E(), Xn(), fo(), Xi(), sb(), Ve(), v8(), Lt(), Gs(), bi();
var thu = class extends at {
  constructor(t, e) {
    super(), this.logService = t, this.progressService = e, this.saveParticipants = new WN();
  }
  addSaveParticipant(t) {
    const e = this.saveParticipants.push(t);
    return On(() => e());
  }
  async participate(t, e, n, i) {
    const r = new Al(i);
    try {
      t.textEditorModel?.pushStackElement(), n.report({
        message: D(13038, null)
      });
      let s = !1;
      if (await this.progressService.withProgress({
        priority: $S.URGENT,
        location: 15,
        cancellable: D(13039, null),
        delay: t.isDirty() ? 5e3 : 3e3
      }, async o => {
        const a = Array.from(this.saveParticipants).sort((l, c) => {
          const u = l.ordinal ?? 0,
            d = c.ordinal ?? 0;
          return u - d;
        });
        for (const l of a) {
          if (r.token.isCancellationRequested || !t.textEditorModel) break;
          try {
            const c = l.participate(t, e, o, r.token);
            await QE(c, r.token);
          } catch (c) {
            Ra(c) ? r.token.isCancellationRequested || (r.cancel(), s = !0) : this.logService.error(c);
          }
        }
      }, () => {
        r.cancel();
      }), t.textEditorModel?.pushStackElement(), s) throw new Mc();
    } finally {
      r.dispose();
    }
  }
  dispose() {
    this.saveParticipants.clear(), super.dispose();
  }
};
thu = Ae([F(0, Ni), F(1, HS)], thu), Gs(), Hle(), Rr(), AC(), b4(), zp(), Ep();