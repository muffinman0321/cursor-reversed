Ir({
  id: "reloadWindow",
  title: "Reload Window",
  icon: "refresh",
  glassCategory: "Developer",
  keywords: ["refresh", "restart"],
  f1: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: qJi,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyR
  },
  run: t => {
    t.get($C).reload();
  }
}), Ir({
  id: "resetDesignModeComposerPill",
  title: "Developer: Reset Design Mode Quick Action Pill",
  icon: "refresh",
  glassCategory: "Developer",
  keywords: ["design", "mode", "pill", "quick", "action", "reset"],
  f1: {
    when: ch
  },
  run: () => {
    DrC();
  }
}), Ir({
  id: "resetGlassFtuxExperience",
  title: "Developer: Reload and Start Glass FTUX",
  icon: "refresh",
  glassCategory: "Developer",
  keywords: ["ftux", "wizard", "splash", "welcome", "onboarding", "first", "launch", "reset", "reload", "start", "glass"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(Vu),
      n = t.get($C),
      i = t.get(el);
    e.remove(Uh.FIRST_LAUNCH_SPLASH_SHOWN, qo.APPLICATION), e.remove(Uh.FTUX_WIZARD_IMPRESSION_SEEN, qo.APPLICATION), e.store(Uh.FTUX_WIZARD_FORCE_NEXT_LAUNCH, JSON.stringify(!0), qo.APPLICATION, qg.USER), i.info("Glass FTUX cleared. Reloading to start splash and wizard\u2026"), await e.flush(), n.reload();
  }
}), Ir({
  id: "newAdditionalAgentsWindow",
  title: "Developer: New Additional Agents Window",
  icon: "window",
  glassCategory: "Developer",
  keywords: ["glass", "agents", "window", "new", "additional", "developer", "cmdk", "command k"],
  f1: {
    when: ch
  },
  run: t => t.get(iu).executeCommand("cursor.openAdditionalGlassModeWindowDev")
}), Ir({
  id: "toggleDevTools",
  title: "Toggle Developer Tools",
  icon: "terminal",
  glassCategory: "Developer",
  keywords: ["devtools", "inspect", "console", "debug"],
  f1: !0,
  hidden: !0,
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: qJi,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyI,
    mac: {
      primary: dt.CtrlCmd | dt.Alt | Xe.KeyI
    }
  },
  run: t => {
    t.get(iu).executeCommand("workbench.action.toggleDevTools");
  }
}), Rl.developmentTooling && Ir({
  id: "toggleCursorDevTools",
  title: "Toggle Cursor Dev Tools",
  icon: "inspect",
  glassCategory: "Developer",
  keywords: ["cursor", "devtools", "debug", "inspect", "dev tools"],
  f1: {
    when: qJ
  },
  hidden: !0,
  keybinding: {
    weight: qJi,
    primary: dt.Shift | dt.Alt | Xe.KeyD
  },
  run: t => {
    const e = t.get(Vu),
      n = tp(e, "isCursorDevToolsEnabled");
    n.set(!n.get(), void 0), n.dispose();
  }
}), Ir({
  id: "indexedAgentSearchDevTools",
  title: "Toggle Indexed Agent Search Dev Tools",
  icon: "database",
  glassCategory: "Developer",
  keywords: ["indexed", "agent", "search", "latency", "index", "diagnostics", "dev tools"],
  f1: {
    when: Sno
  },
  run: t => {
    if (!t.get(QD).contextMatchesRules(Sno)) return;
    const e = t.get(Nw);
    if (e.isOpen("indexed-agent-search-dev-tools")) {
      e.closeModal("indexed-agent-search-dev-tools");
      return;
    }
    e.openModal("indexed-agent-search-dev-tools");
  }
}), Ir({
  id: "chatSwitchTraceDevTools",
  title: "Toggle Chat Switch Trace HUD",
  icon: "pulse",
  glassCategory: "Developer",
  keywords: ["performance", "latency", "dev tools"],
  f1: {
    when: Sno
  },
  run: t => {
    if (!t.get(QD).contextMatchesRules(Sno)) return;
    const e = t.get(Nw);
    if (e.isOpen("chat-switch-trace-dev-tools")) {
      e.closeModal("chat-switch-trace-dev-tools");
      return;
    }
    aqw(), e.openModal("chat-switch-trace-dev-tools");
  }
}), Ir({
  id: "toggleDevPerformanceBar",
  title: "Toggle Performance Debug Bar",
  icon: "pulse",
  glassCategory: "Developer",
  keywords: ["performance", "fps", "metrics", "debug", "profiling", "memory", "jank", "bar"],
  f1: {
    when: ft.or(ch, Sm)
  },
  keybindingCategory: Sa.DEBUG,
  keybinding: {
    weight: qJi,
    primary: dt.Shift | dt.Alt | Xe.KeyP
  },
  run: t => {
    const e = t.get(Vu),
      n = tp(e, "showFpsMeter");
    n.set(!n.get(), void 0), n.dispose();
  }
}), Ir({
  id: "toggleWorkbenchLifecycleMetric",
  title: "Toggle Workbench Lifecycle Metric (Performance Bar)",
  icon: "pulse",
  glassCategory: "Developer",
  keywords: ["workbench", "workspace", "retained", "leak", "memory", "lifecycle", "performance", "bar"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: t => {
    const e = t.get(Vu),
      n = tp(e, "showWorkbenchLifecycleMetric"),
      i = !n.get();
    if (n.set(i, void 0), n.dispose(), i) {
      const r = tp(e, "showFpsMeter");
      r.get() || r.set(!0, void 0), r.dispose();
    }
  }
}), Ir({
  id: "showStartupPerformance",
  title: "Developer: Startup Performance",
  icon: "history",
  glassCategory: "Developer",
  keywords: ["startup", "performance", "timing", "marks", "present"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: t => {
    t.get(Nw).openModal("startup-performance");
  }
}), Ir({
  id: "showStorageBreakdown",
  title: "Developer: Storage",
  icon: "database",
  glassCategory: "Developer",
  keywords: ["storage", "sqlite", "database", "disk", "gc", "cleanup", "chats", "vacuum"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: t => {
    t.get(Nw).openModal("storage");
  }
}), Rl.developmentTooling && (Ir({
  id: "devForceNextSmartModeClassifierBlock",
  title: "Dev Force Next Auto-review Block",
  icon: "alert",
  glassCategory: "Developer",
  keywords: ["auto-review", "classifier", "block", "dev", "shell", "mcp"],
  f1: {
    when: $Qb
  },
  run: t => t.get(iu).executeCommand("workbench.action.devForceNextSmartModeClassifierBlock")
}), Ir({
  id: "devDelayNextSmartModeClassifier",
  title: `Dev Delay Next Auto-review (${sSr} s)`,
  icon: "watch",
  glassCategory: "Developer",
  keywords: ["auto-review", "classifier", "delay", "dev", "sleep"],
  f1: {
    when: $Qb
  },
  run: t => t.get(iu).executeCommand("workbench.action.devDelayNextSmartModeClassifier")
}), Ir({
  id: "toggleSimulateNoTerminalSandbox",
  title: "Toggle: Simulate No Terminal Sandbox (Dev Only)",
  icon: "terminal",
  glassCategory: "Developer",
  keywords: ["sandbox", "terminal", "simulate", "windows", "allowlist", "dev"],
  f1: {
    when: ch
  },
  run: t => t.get(iu).executeCommand("cursor.dev.toggleSimulateNoTerminalSandbox")
})), Ir({
  id: "openLogsFolder",
  title: "Developer: Open Logs Folder",
  icon: "folder",
  glassCategory: "Developer",
  keywords: ["logs", "folder", "diagnostics", "developer"],
  f1: !0,
  run: t => t.get(iu).executeCommand("workbench.action.openLogsFolder")
}), Ir({
  id: "revealUserDataFolder",
  title: "Developer: Reveal User Data Folder",
  icon: "folder",
  glassCategory: "Developer",
  keywords: ["user data", "folder", "reveal", "storage", "profile", "developer"],
  f1: !0,
  run: t => t.get(iu).executeCommand("workbench.action.revealUserDataFolder")
}), Ir({
  id: "openSkillPublishLogs",
  title: "Debug: Open Skill Publishing Logs",
  icon: "folder",
  glassCategory: "Developer",
  keywords: ["skill", "skills", "publish", "publishing", "logs", "diagnostics", "marketplace"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  run: t => t.get(iu).executeCommand(Xnc)
}), Ir({
  id: "setLogLevel",
  title: "Set Log Level...",
  icon: "settings-gear",
  glassCategory: "Developer",
  keywords: ["log", "level", "debug", "trace", "verbose", "logger", "logging"],
  f1: !0,
  run: t => t.get(iu).executeCommand("workbench.action.setLogLevel")
}), Ir({
  id: "startFileWatchRecording",
  title: "Start File Watch Recording",
  icon: "file",
  glassCategory: "Developer",
  keywords: ["file watch", "watcher", "recording", "fs watcher"],
  f1: !0,
  run: async t => {
    await lRx(t);
  }
}), Ir({
  id: "openExtensionHostDevTools",
  title: "Open Developer Tools for Extension Host",
  icon: "terminal",
  glassCategory: "Developer",
  keywords: ["extension", "extension host", "devtools", "inspect", "eh"],
  f1: !0,
  run: t => {
    t.get(iu).executeCommand("workbench.extensions.action.devtoolsExtensionHost");
  }
}), Ir({
  id: "showRunningExtensions",
  title: "Show Running Extensions",
  icon: "extensions",
  glassCategory: "Developer",
  keywords: ["extensions", "running", "runtime", "extension host", "activated"],
  f1: {
    when: Sm
  },
  hidden: !0,
  run: t => {
    aRx(t);
  }
}), Ir({
  id: "managePrivateWorkers",
  title: "Manage Private Workers",
  icon: "server",
  glassCategory: "Developer",
  keywords: ["private", "worker", "workers", "self-hosted", "release"],
  f1: {
    when: Sm
  },
  run: t => {
    const e = t.get(fre),
      n = t.get(el),
      i = t.get(E7i),
      r = e.createQuickPick(),
      s = new Pt(),
      o = c => c.map(u => ({
        label: u.displayName || u.workerId,
        description: u.isInUse ? `In use${u.activeBcId ? ` by ${u.activeBcId}` : ""}` : "Idle",
        detail: [`${u.repoOwner}/${u.repoName}`, u.workspaceRootPath, u.workerId].filter(d => d !== void 0 && d.length > 0).join(" | "),
        buttons: [WQb],
        pickable: !1,
        worker: u
      })),
      a = (c, u) => {
        r.items = o(c), r.busy = u, r.placeholder = r.items.length > 0 ? "Use the release button on the right of a worker to ask it to exit." : u ? "Loading private workers..." : "No private workers found.";
      };
    r.title = "Manage Private Workers", r.placeholder = "Loading private workers...", r.busy = !0, r.matchOnDescription = !0, r.matchOnDetail = !0, s.add(i.onDidChange(c => {
      a(c.workers, c.isLoading);
    })), s.add(i.acquire()), s.add(r.onDidTriggerItemButton(c => {
      c.button === WQb && (r.busy = !0, i.releaseWorker({
        workerId: c.item.worker.workerId
      }).then(() => {
        n.info(`Release sent to ${c.item.worker.displayName || c.item.worker.workerId}.`);
      }).catch(() => {
        n.error("Failed to release private worker.");
      }).finally(() => {
        r.busy = !1;
      }));
    })), s.add(r.onDidHide(() => {
      s.dispose(), r.dispose();
    })), r.show();
    const l = i.getSnapshot();
    a(l.workers, l.isLoading);
  }
}), Ir({
  id: "setAnyrunCluster",
  title: "Developer: Set Anyrun Cluster",
  icon: "server",
  glassCategory: "Developer",
  keywords: ["anyrun", "cluster", "force", "us1", "background", "composer"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(ia),
      n = t.get(fre),
      i = t.get(el),
      r = e.applicationUserPersistentStorage.backgroundComposerState.forcedCluster ?? "prod",
      s = await n.input({
        title: "Set Anyrun Cluster",
        prompt: "Enter an Anyrun cluster for background composers.",
        placeHolder: "e.g. dev, us1, or prod",
        value: r
      });
    s !== void 0 && (e.setApplicationUserPersistentStorage("backgroundComposerState", "forcedCluster", s), i.info(`Anyrun cluster set to: ${s}`));
  }
});
for (const t of rNv) !Rl.developmentTooling && oRx.has(t.glassCommandId) || Ir({
  id: t.glassCommandId,
  title: t.commandTitle,
  icon: "account",
  glassCategory: "Developer",
  keywords: t.keywords,
  f1: {
    when: ch
  },
  run: e => e.get(iu).executeCommand(t.workbenchCommandId)
});
async function aRx(t) {
  const e = t.get(N3t),
    n = t.get(i0),
    i = t.get(Lc);
  if (n.getMaterializedWorkspaceIdentifiers().length === 0) return;
  const s = await e.open({
    mode: pQe.Normal,
    bounds: {
      width: 800,
      height: 500
    }
  });
  s.window.document.title = "Running Extensions";
  const o = new Pt();
  o.add(s.onUnload(() => o.dispose()));
  const {
      mountAuxiliaryReactRoot: a
    } = await Promise.resolve().then(() => (YGs(), pab)),
    {
      RunningExtensionsRoot: l
    } = await Promise.resolve().then(() => (tcE(), Xlb)),
    {
      PortalProvider: c
    } = await Promise.resolve().then(() => (Rt(), BXp)),
    u = await import("./react-runtime/react/esm-index-production.js");
  a({
    auxiliaryWindow: s,
    disposables: o,
    render: d => u.createElement(c, {
      root: d ?? s.contentContainer,
      children: u.createElement(l, {
        workspaceCollectionService: n
      })
    }),
    onError: d => {
      i.error("[RunningExtensionsWindow] Failed to mount", d);
    }
  });
}
async function lRx(t) {
  await GQb(async () => {
    if (wan) {
      await zQb();
      return;
    }
    await cRx(t);
  });
}
async function cRx(t) {
  const e = t.get(el),
    n = t.get(iu),
    i = t.get(Lc),
    r = t.get(i0),
    s = t.get(Pr),
    o = r.getMaterializedWorkspaceIdentifiers().filter(h => h.id !== eI.id);
  if (o.length === 0) {
    e.info("No materialized workspaces to record.");
    return;
  }
  const a = [],
    l = [],
    c = [],
    u = [];
  let d;
  try {
    for (const f of o) {
      const g = await r.createWorkspaceReference(f, Oc.Unknown);
      try {
        const _ = g.object,
          b = {
            environmentService: dg(_, jC),
            fileService: dg(_, a_),
            fileWatchRecordingService: dg(_, aVs)
          };
        if (!s.checkFeatureGate(HQb, {
          disableExposureLog: !1
        })) {
          c.push(_.displayName), g.dispose();
          continue;
        }
        if (b.fileWatchRecordingService.isRecording) {
          u.push(_.displayName), g.dispose();
          continue;
        }
        d ??= dRx(b.environmentService), a.push({
          workspaceHandle: g,
          workspaceId: _.workspaceIdentifier.id,
          displayName: _.displayName,
          outputDirectory: st.joinPath(d, hRx(_.displayName, a.length)),
          fileWatchRecordingService: b.fileWatchRecordingService,
          fileService: b.fileService,
          environmentService: b.environmentService
        });
      } catch (_) {
        throw g.dispose(), _;
      }
    }
    if (a.length === 0) {
      e.warn(VQb({
        skippedGateDisabled: c,
        skippedAlreadyRecording: u
      }));
      return;
    }
    if (!d) {
      e.warn("No workspaces were available for recording.");
      return;
    }
    for (const f of a) f.fileWatchRecordingService.startRecording(), l.push(f);
    const h = {
        id: "stopGlassFileWatchRecording",
        label: "Stop",
        tooltip: "Stop file watch recording",
        enabled: !0,
        class: void 0,
        run: async () => {
          h.enabled = !1, await GQb(zQb);
        }
      },
      p = e.notify({
        severity: ii.Info,
        message: `File watch recording is running for ${a.length} workspace(s): ${pRx(a)}. Make file changes to record them.`,
        progress: {
          infinite: !0
        },
        actions: {
          primary: [h]
        }
      });
    wan = {
      targets: a,
      notification: p,
      notificationService: e,
      commandService: n,
      logService: i,
      recordingDirectory: d
    }, (c.length > 0 || u.length > 0) && e.info(VQb({
      skippedGateDisabled: c,
      skippedAlreadyRecording: u
    }));
  } catch (h) {
    const p = wan;
    p?.targets === a && (wan = void 0, p.notification.close());
    for (const f of l) try {
      await f.fileWatchRecordingService.stopRecording({
        outputDirectory: f.outputDirectory
      });
    } catch (g) {
      i.error(`[GlassFileWatchRecording] Failed to clean up recording for ${f.displayName}`, g);
    }
    for (const f of a) f.workspaceHandle.dispose();
    e.error(`Failed to start file watch recording: ${h instanceof Error ? h.message : String(h)}`);
  }
}
function GQb(t) {
  if (zJi) return zJi;
  const e = t().finally(() => {
    zJi === e && (zJi = void 0);
  });
  return zJi = e, e;
}
function qQb(t) {
  wan === t && (wan = void 0);
}
async function zQb() {
  const t = wan;
  if (!t) return;
  t.notification.close();
  const e = [],
    n = [];
  for (const c of t.targets) try {
    const u = await c.fileWatchRecordingService.stopRecording({
      outputDirectory: c.outputDirectory
    });
    e.push({
      target: c,
      data: u
    });
    try {
      await mRx(c, u);
    } catch (d) {
      t.logService.warn(`[GlassFileWatchRecording] Failed to write workspace metadata for ${c.displayName}`, d);
    }
  } catch (u) {
    n.push(c.displayName), t.logService.error(`[GlassFileWatchRecording] Failed to stop recording for ${c.displayName}`, u);
  } finally {
    c.workspaceHandle.dispose();
  }
  const i = new Set();
  let r = 0,
    s = 0;
  for (const {
    data: c
  } of e) {
    for (const u of c.changedPaths) i.add(u);
    r += c.totalEventsReceived, s += c.watcherStats.length;
  }
  const o = t.recordingDirectory,
    a = n.length > 0 ? ii.Warning : ii.Info,
    l = `File watch recording complete for ${e.length} workspace(s). Collected ${i.size} unique paths, ${r} total events, and ${s} watcher stats.` + (n.length > 0 ? ` Failed to stop ${n.length} workspace(s): ${n.join(", ")}.` : "");
  if (!o) {
    t.notificationService.notify({
      severity: a,
      message: l
    }), qQb(t);
    return;
  }
  t.notificationService.prompt(a, l, [{
    label: "Open Recording Folder",
    run: () => t.commandService.executeCommand("revealFileInOS", o)
  }]), qQb(t);
}
function VQb({
  skippedGateDisabled: t,
  skippedAlreadyRecording: e
}) {
  const n = [];
  return t.length > 0 && n.push(`Skipped ${t.length} workspace(s) because "${HQb}" is disabled.`), e.length > 0 && n.push(`Skipped ${e.length} workspace(s) that were already recording.`), n.join(" ") || "No workspaces were available for recording.";
}
function uRx(t) {
  return st.joinPath(t.userDataSyncHome, "..", "file-watch-recordings");
}
function dRx(t) {
  const e = new Date().toISOString().replace(/[:.]/g, "-");
  return st.joinPath(uRx(t), e);
}
function hRx(t, e) {
  const n = t.trim().replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
  return `${String(e + 1).padStart(2, "0")}-${n || "workspace"}`;
}
function pRx(t) {
  return t.map(e => e.displayName).join(", ");
}
async function mRx(t, e) {
  e.outputDirectory && (await t.fileService.writeFile(st.joinPath(e.outputDirectory, "glass-workspace.json"), Ar.fromString(JSON.stringify({
    workspaceId: t.workspaceId,
    displayName: t.displayName
  }, null, 2))));
}
function KQb(t) {
  return {
    activeAgentService: t.get(Jp),
    activeWorkspaceService: t.get($me),
    agentRepositoryService: t.get(oa),
    notificationService: t.get(el),
    workspaceCollectionService: t.get(i0)
  };
}
async function YQb({
  activeAgentService: t,
  activeWorkspaceService: e,
  agentRepositoryService: n,
  notificationService: i,
  workspaceCollectionService: r
}, s) {
  try {
    var o = rRx();
    const a = t.getActiveAgentId(),
      l = (a ? n.getAgentHeader(a)?.environment.value : void 0) ?? e.getActiveWorkspaceIdentifier() ?? e.getPreferredWorkspaceIdentifier();
    if (!l || l.id === eI.id) {
      i.info("No current workspace.");
      return;
    }
    const u = o.u(await r.createWorkspaceReference(l, Oc.Commands)).object;
    return await s(u);
  } catch (a) {
    o.e = a;
  } finally {
    o.d();
  }
}
async function ylu(t, e) {
  await YQb(KQb(t), n => dg(n, iu).executeCommand(e));
}
Ir({
  id: "startCurrentWorkspaceExtensionHostProfile",
  title: "Start Extension Host CPU Profiler",
  icon: "terminal",
  glassCategory: "Developer",
  keywords: ["extension", "extension host", "cpu", "profile", "memory", "timeline", "current workspace", "eh"],
  f1: !0,
  run: async t => {
    try {
      await ylu(t, "workbench.extensions.action.startCurrentWorkspaceExtensionHostProfile");
    } catch (e) {
      t.get(el).error(`Failed to start extension host CPU profiler: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
}), Ir({
  id: "startCurrentWorkspaceExtensionHostHeapProfile",
  title: "Start Extension Host Heap Allocation Profiler",
  icon: "terminal",
  glassCategory: "Developer",
  keywords: ["extension", "extension host", "heap", "allocation", "profile", "current workspace", "eh"],
  f1: !0,
  run: async t => {
    try {
      await ylu(t, "workbench.extensions.action.startCurrentWorkspaceExtensionHostHeapProfile");
    } catch (e) {
      t.get(el).error(`Failed to start extension host heap allocation profiler: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
}), Ir({
  id: "startRemoteServerCpuProfile",
  title: "Start Remote Server CPU Profiler",
  icon: "server",
  glassCategory: "Developer",
  keywords: ["remote", "server", "agent", "cpu", "profile", "profiler", "ssh", "cloud"],
  f1: !0,
  run: async t => {
    try {
      await ylu(t, "workbench.extensions.action.startRemoteAgentProfile");
    } catch (e) {
      t.get(el).error(`Failed to start remote server CPU profiler: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
}), Ir({
  id: "startCurrentWorkspaceExtensionHostRpcProfile",
  title: "Developer: Start Network & IPC Profiler",
  icon: "terminal",
  glassCategory: "Developer",
  keywords: ["network", "connect", "extension", "extension host", "rpc", "profile", "profiler", "stats", "current workspace", "eh"],
  f1: {
    when: iis
  },
  run: async t => {
    const e = t.get(el),
      n = t.get(QD),
      i = KQb(t),
      r = t.get(Mw);
    if (!VQm(n)) {
      e.warn("The Network & IPC Profiler is only available in development builds or to internal Cursor developers.");
      return;
    }
    const s = async () => {
      const l = bbe.instance.generateReport();
      bbe.instance.reset(), yno?.close(), yno = void 0;
      try {
        await YQb(i, c => {
          const u = dg(c, E9e),
            d = dg(c, dh),
            h = u.create({
              initialValue: l,
              languageId: "markdown"
            });
          r.setEditorPanelVisibility({
            source: "local-user-intent",
            visible: !0
          }), d.openGlassFileInNewTab({
            uriString: h.resource.toString()
          });
        });
      } catch (c) {
        e.error(`Failed to open communication profiler report: ${c instanceof Error ? c.message : String(c)}`);
      }
    };
    if (bbe.instance.isProfiling()) {
      await s();
      return;
    }
    bbe.instance.start();
    const o = {
      id: "stopGlassExtHostStats",
      label: "Stop",
      tooltip: "Stop profiler and show results",
      enabled: !0,
      class: void 0,
      run: async () => {
        o.enabled = !1, bbe.instance.isProfiling() && (await s());
      }
    };
    yno?.close(), yno = e.notify({
      severity: ii.Info,
      message: "Network & IPC Profiler is running",
      progress: {
        infinite: !0
      },
      actions: {
        primary: [o]
      }
    });
  }
}), Ir({
  id: "openWorkspaceProcessExplorer",
  title: "Process Explorer",
  icon: "compass",
  glassCategory: "Developer",
  keywords: ["process", "cpu", "memory", "diagnostics", "workspace"],
  f1: !0,
  run: t => {
    t.get(iu).executeCommand("workbench.action.openGlassProcessExplorer");
  }
}), Ir({
  id: "startElectronTrace",
  title: "Start Electron Trace",
  icon: "pulse",
  glassCategory: "Developer",
  keywords: ["electron", "trace", "cpu", "profile", "profiler", "perfetto"],
  f1: !0,
  run: async t => {
    await t.get(iu).executeCommand("workbench.action.toggleCPUProfiler");
  }
}), Ir({
  id: "captureAndSendDebuggingData",
  title: "Capture and Send Debugging Data",
  icon: "alert",
  glassCategory: "Developer",
  keywords: ["capture", "send", "debugging", "data", "trace", "diagnostics"],
  f1: !0,
  run: async t => {
    await t.get(iu).executeCommand("workbench.action.developer.captureAndSendDebuggingData");
  }
}), Ir({
  id: "reportBug",
  title: "Report Bug",
  icon: "alert",
  glassCategory: "Developer",
  keywords: ["report", "bug", "issue", "internal", "session"],
  f1: {
    when: Sm
  },
  run: async t => {
    await t.get(iu).executeCommand(Izc);
  }
}), Ir({
  id: "reportLag",
  title: "Report Lag",
  icon: "watch",
  glassCategory: "Developer",
  keywords: ["report", "lag", "slow", "perf", "performance", "internal"],
  f1: {
    when: Sm
  },
  run: async t => {
    await t.get(iu).executeCommand(xzc);
  }
}), Ir({
  id: "copyAuthId",
  title: "Copy Auth ID",
  icon: "copy",
  glassCategory: "Developer",
  keywords: ["auth", "id", "clipboard", "copy", "account", "token"],
  f1: {
    when: Sm
  },
  run: async t => {
    const e = t.get(ts),
      n = t.get(Sb),
      i = t.get(el);
    try {
      const r = await e.getAccessToken(),
        s = r ? e.getAuthIdFromToken(r) : void 0;
      if (!s) {
        i.notify({
          severity: ii.Error,
          message: "Failed to copy auth ID",
          id: lm.copyAuthIdFailed
        });
        return;
      }
      await n.writeText(s), i.notify({
        severity: ii.Info,
        message: "Copied auth ID",
        id: lm.copyAuthId
      });
    } catch {
      i.notify({
        severity: ii.Error,
        message: "Failed to copy auth ID",
        id: lm.copyAuthIdFailed
      });
    }
  }
}), Ir({
  id: "showDummyQuickPick",
  title: "Show Dummy Quick Pick",
  icon: "search",
  glassCategory: "Developer",
  keywords: ["dummy", "quick pick", "test", "testing", "picker"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(fre),
      n = t.get(el),
      i = await e.pick([{
        label: "$(add) Dummy Option Alpha"
      }, {
        label: "Dummy Option Beta"
      }, {
        label: "Dummy Option Gamma"
      }], {
        title: "Dummy Quick Pick",
        placeHolder: "Choose a dummy option for testing"
      });
    i && n.info(`Selected ${i.label}.`);
  }
}), Ir({
  id: "showDummyQuickPickShortDescription",
  title: "Show Dummy Quick Pick (With Short Description)",
  icon: "search",
  glassCategory: "Developer",
  keywords: ["dummy", "quick pick", "test", "testing", "picker", "short", "description"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(fre),
      n = t.get(el),
      i = await e.pick([{
        label: "Dummy Option Alpha",
        description: "First test option"
      }, {
        label: "Dummy Option Beta",
        description: "Second test option"
      }, {
        label: "Dummy Option Gamma",
        description: "Third test option"
      }], {
        title: "Dummy Quick Pick (Short Description)",
        placeHolder: "Choose a dummy option for testing",
        matchOnDescription: !0
      });
    i && n.info(`Selected ${i.label}.`);
  }
});
var VJi = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  fRx = `${VJi} \u2014 Dialog title: stress long header text, wrapping, and layout.`,
  gRx = `${VJi} \u2014 Dialog description (placeholder when search is hidden): stress subtitle under the title.`;
Ir({
  id: "showDummyQuickPickLongDescription",
  title: "Show Dummy Quick Pick (With Long Description)",
  icon: "search",
  glassCategory: "Developer",
  keywords: ["dummy", "quick pick", "test", "testing", "picker", "long", "description"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(fre),
      n = t.get(el),
      i = await e.pick([{
        label: "Dummy Option Alpha",
        description: VJi
      }, {
        label: "Dummy Option Beta",
        description: `${VJi} Second paragraph for extra width.`
      }, {
        label: "Dummy Option Gamma",
        description: VJi
      }], {
        title: fRx,
        placeHolder: gRx,
        matchOnDescription: !0
      });
    i && n.info(`Selected ${i.label}.`);
  }
}), Ir({
  id: "showDummyQuickPickMultiSelect",
  title: "Show Dummy Quick Pick (With Multi Select)",
  icon: "search",
  glassCategory: "Developer",
  keywords: ["dummy", "quick pick", "test", "testing", "picker", "multi", "multiselect", "checkbox"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(fre),
      n = t.get(el),
      i = await e.pick([{
        label: "Dummy Option Alpha",
        description: "First test option"
      }, {
        label: "Dummy Option Beta",
        description: "Second test option"
      }, {
        label: "Dummy Option Gamma",
        description: "Third test option"
      }], {
        canPickMany: !0,
        title: "Dummy Quick Pick (Multi Select)",
        placeHolder: "Choose one or more options",
        matchOnDescription: !0
      });
    i?.length && n.info(`Selected ${i.length}: ${i.map(r => r.label).join(", ")}.`);
  }
}), Ir({
  id: "showDummyQuickInput",
  title: "Show Dummy Quick Input",
  icon: "search",
  glassCategory: "Developer",
  keywords: ["dummy", "quick input", "input", "prompt", "test", "testing"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(fre),
      n = t.get(el),
      i = await e.input({
        title: "Dummy Quick Input",
        placeHolder: "Type something for testing",
        prompt: "This is a dummy prompt for the Glass quick input dialog."
      });
    i !== void 0 && n.info(`Entered: ${i}`);
  }
});
function XQb(t) {
  const n = t.trim().split(/[?#]/)[0].split("/").filter(Boolean).pop();
  return wc(n) ? n : void 0;
}
Ir({
  id: "openCloudAgentByIdPrompt",
  title: "Open Cloud Agent by ID",
  icon: "search",
  glassCategory: "Developer",
  keywords: ["cloud", "agent", "bcid", "bc-", "background", "open", "team"],
  f1: {
    when: ft.and(qJ, ft.or(ch, Sm))
  },
  run: async t => {
    const e = t.get(fre),
      n = t.get(iu),
      i = t.get(el),
      r = await e.input({
        title: "Open Cloud Agent by ID",
        placeHolder: "bc-... or https://cursor.com/agents/bc-...",
        prompt: "Hydrates a team-visible cloud agent that is not in your sidebar list.",
        validateInput: a => Promise.resolve(a.trim().length === 0 || XQb(a) !== void 0 ? void 0 : "Expected a bc-... id or an agent URL ending in one")
      });
    if (r === void 0) return;
    const s = XQb(r);
    if (s === void 0) {
      i.error(`Not a cloud agent id: ${r}`);
      return;
    }
    (await n.executeCommand("glass.openCloudAgentById", s)) !== !0 && i.error(`Could not open ${s}. It may not be visible to your team, or the fetch failed (see logs).`);
  }
}), Ir({
  id: "developer.resetHasAcceptedMaxModeConfirmation",
  title: "Developer: Reset Max Mode Confirmation (model picker)",
  icon: "settings-gear",
  glassCategory: "Developer",
  keywords: ["max", "mode", "confirmation", "model", "picker", "reset", "oneTimeSettings"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: t => {
    const e = t.get(ia),
      n = t.get(el);
    e.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !1), n.info("Max mode confirmation reset; the picker will show the confirmation again when needed.");
  }
}), Ir({
  id: "showAboutCursor",
  title: "About Cursor",
  icon: "compass",
  glassCategory: "Settings",
  keywords: ["about", "cursor", "version", "license"],
  f1: !0,
  menu: {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 0,
    title: "About Cursor",
    when: uZ.toNegated()
  },
  run: t => t.get(xYe).about()
});
var Can = uZ.toNegated();