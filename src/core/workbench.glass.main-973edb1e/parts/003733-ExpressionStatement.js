Ir({
  id: "checkForUpdatesFromGlassMenubar",
  title: X1e("idle"),
  icon: "cloud-download",
  glassCategory: "Settings",
  keywords: ["update", "upgrade", "version"],
  f1: !1,
  menu: {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 1,
    title: X1e("idle"),
    when: ft.and(kq.isEqualTo("idle"), Can)
  },
  run: t => t.get(iu).executeCommand("update.check")
}), Ir({
  id: "glassMenubarCheckingForUpdates",
  title: X1e("checking for updates"),
  icon: "loading",
  glassCategory: "Settings",
  keywords: ["update", "checking"],
  f1: !1,
  menu: {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 1,
    title: X1e("checking for updates"),
    when: ft.and(kq.isEqualTo("checking for updates"), Can)
  },
  run: () => {}
}), Ir({
  id: "glassMenubarDownloadUpdate",
  title: X1e("available for download"),
  icon: "cloud-download",
  glassCategory: "Settings",
  keywords: ["update", "download"],
  f1: !1,
  menu: {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 1,
    title: X1e("available for download"),
    when: ft.and(kq.isEqualTo("available for download"), Can)
  },
  run: t => t.get(iu).executeCommand("update.downloadNow")
}), Ir({
  id: "glassMenubarDownloadingUpdate",
  title: X1e("downloading"),
  icon: "loading",
  glassCategory: "Settings",
  keywords: ["update", "downloading"],
  f1: !1,
  menu: {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 1,
    title: X1e("downloading"),
    when: ft.and(kq.isEqualTo("downloading"), Can)
  },
  run: () => {}
}), Ir({
  id: "glassMenubarInstallUpdate",
  title: X1e("downloaded"),
  icon: "cloud-download",
  glassCategory: "Settings",
  keywords: ["update", "install"],
  f1: !1,
  menu: {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 1,
    title: X1e("downloaded"),
    when: ft.and(kq.isEqualTo("downloaded"), Can)
  },
  run: t => t.get(iu).executeCommand("update.install")
}), Ir({
  id: "glassMenubarInstallingUpdate",
  title: X1e("updating"),
  icon: "loading",
  glassCategory: "Settings",
  keywords: ["update", "installing"],
  f1: !1,
  menu: {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 1,
    title: X1e("updating"),
    when: ft.and(kq.isEqualTo("updating"), Can)
  },
  run: () => {}
}), Ir({
  id: "glassMenubarRestartToUpdate",
  title: X1e("ready"),
  icon: "refresh",
  glassCategory: "Settings",
  keywords: ["update", "restart"],
  f1: !1,
  menu: {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 1,
    title: X1e("ready"),
    when: ft.and(kq.isEqualTo("ready"), Can)
  },
  run: t => t.get(iu).executeCommand("update.restart")
}), Ir({
  id: "deleteCloudAgentCache",
  title: "Delete Cloud-Agent Cache",
  icon: "trash",
  glassCategory: "Developer",
  keywords: ["cloud", "agent", "cache", "indexeddb", "clear", "delete"],
  f1: !0,
  run: async t => {
    const e = t.get(bEt),
      n = t.get(el);
    try {
      await e.clearAll(), n.info("Deleted all Cloud-Agent cache data.");
    } catch (i) {
      n.error(`Failed to delete Cloud-Agent cache: ${i instanceof Error ? i.message : String(i)}`);
    }
  }
}), Ir({
  id: "seedStagedProjects",
  title: "Developer: Seed Staged Projects",
  icon: "cube",
  glassCategory: "Developer",
  keywords: ["staged", "projects", "seed", "suggestions"],
  f1: {
    when: qJ
  },
  run: async t => {
    const e = t.get(Utn),
      n = t.get(el);
    try {
      const i = await e.seedForDev(),
        r = Hot[i.outcome] ?? "unknown",
        s = i.stagedProjects.length > 0 ? ` (${i.stagedProjects.length} rows)` : "";
      n.info(`Staged Projects: ${r}${s}`);
    } catch (i) {
      n.error(`Staged Projects: unavailable (${i instanceof Error ? i.message : String(i)})`);
    }
  }
}), Ir({
  id: "previewStagedProjects",
  title: "Developer: Preview Staged Projects",
  icon: "eye",
  glassCategory: "Developer",
  keywords: ["staged", "projects", "preview", "suggestions", "seed", "local"],
  f1: {
    when: qJ
  },
  run: t => {
    const e = t.get(Ql),
      n = t.get(oa),
      i = t.get(Utn),
      r = t.get(Sb),
      s = t.get(el),
      o = a => a ? nRx(n.agents.value.map(UAx), {
        nowMs: Date.now()
      }) : void 0;
    t.get(Nw).openModal("preview-staged-projects", {
      preview: async ({
        includeLocalChats: a
      }) => {
        const l = o(a);
        return {
          response: await (await e.backgroundComposerClient()).previewStagedProjects({
            localEvidence: l?.payload
          }),
          localGather: l?.stats,
          localPayload: l?.payload?.toJson()
        };
      },
      seedStagedProjects: ({
        includeLocalChats: a
      }) => i.seedForDev(o(a)?.payload),
      deleteStagedProjects: () => i.deleteForDev(),
      copyText: a => r.writeText(a),
      toast: a => s.info(a)
    });
  }
}), Ir({
  id: "prunePrLifecycleCache",
  title: "Developer: Prune PR Lifecycle Cache",
  icon: "trash",
  glassCategory: "Developer",
  keywords: ["pr", "pull request", "lifecycle", "cache", "indexeddb", "clear", "prune", "sidebar", "status"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(xle),
      n = t.get(el);
    try {
      await e.prunePersistedCache(), n.info("Pruned persisted PR lifecycle cache. Sidebar PR icons will refetch on next poll.");
    } catch (i) {
      n.error(`Failed to prune PR lifecycle cache: ${i instanceof Error ? i.message : String(i)}`);
    }
  }
}), Ir({
  id: "deleteOldChats",
  title: "Developer: Delete Old Chats\u2026",
  icon: "trash",
  glassCategory: "Developer",
  keywords: ["delete", "old", "chats", "cleanup", "storage", "gc"],
  f1: !0,
  run: async t => {
    const e = t.get(fre),
      n = t.get(oa),
      i = t.get(el),
      r = t.get($C),
      s = t.get(Vu),
      o = t.get($sn),
      a = t.get(Lc),
      l = t.get(Jp),
      c = t.get(no),
      u = await e.input({
        title: "Delete Old Chats",
        prompt: "Delete chats older than how many days?",
        value: "30",
        validateInput: y => {
          const S = parseInt(y, 10);
          return Number.isNaN(S) || S < 1 ? Promise.resolve("Please enter a positive integer") : Promise.resolve(void 0);
        }
      });
    if (!u) return;
    const d = parseInt(u, 10),
      h = Date.now() - d * 24 * 60 * 60 * 1e3,
      p = n.agents.value,
      f = new Set();
    for (const y of p) {
      if (y.source === "cloud" || y.isArchived.value) continue;
      (y.lastUpdatedAt.value ?? y.createdAt) < h && f.add(y.id);
    }
    const g = pbe(await s.collectionQuery(m$));
    for (const y of g) {
      if (y.isArchived === !0) continue;
      (y.lastUpdatedAt ?? y.createdAt) < h && f.add(y.composerId);
    }
    if (f.size === 0) {
      i.info(`No chats older than ${d} days found.`);
      return;
    }
    const _ = await e.pick([{
      label: `Yes, delete ${f.size} chat(s)`,
      id: "confirm"
    }, {
      label: "Cancel",
      id: "cancel"
    }], {
      placeHolder: `Delete ${f.size} chat(s) older than ${d} days?`
    });
    if (!_ || _.id === "cancel") return;
    const b = i.notify({
      severity: ii.Info,
      message: `Deleting ${f.size} old chat(s)...`,
      sticky: !0,
      progress: {
        infinite: !0
      }
    });
    try {
      const y = l.getActiveAgentId();
      y && f.has(y) && (l.setActiveAgentId(void 0), await new Promise(P => setTimeout(P, 0)));
      const S = Date.now(),
        {
          deletedCount: k
        } = await n.hardDeleteAgents([...f]),
        w = ((Date.now() - S) / 1e3).toFixed(1),
        T = n.agents.value.filter(P => P.source !== "cloud" && !f.has(P.id)).map(P => P.conversationState.value).filter(P => P !== void 0),
        I = await nXs({
          storageService: s,
          logService: a,
          updateMessage: P => b.updateMessage(P),
          logPrefix: "DeleteOldChats",
          messagePrefix: "GC Agent KV Blobs",
          extraConversationStates: T,
          isComposerLoaded: P => c.loadedComposers.getUntrackedSnapshot(P) !== void 0,
          readListedChatIds: () => iXs(s, () => o.listChatIdsInWorkspaceLists()),
          compaction: "reclaim"
        });
      b.close();
      const A = await mxb({
        storageService: s,
        quickInputService: e,
        notificationService: i,
        logService: a
      });
      i.notify({
        severity: ii.Info,
        message: `Deleted ${k} chat(s) older than ${d} days in ${w}s. ${I}${A ? `. ${A}` : ""}`,
        actions: {
          primary: [{
            id: "reloadWindow",
            label: "Reload Window",
            tooltip: "",
            class: "",
            enabled: !0,
            run: () => r.reload()
          }]
        }
      });
    } catch (y) {
      b.close(), i.error(`Error deleting old chats: ${y instanceof Error ? y.message : String(y)}`);
    }
  }
}), Ir({
  id: "gcAgentKvBlobs",
  title: "GC Agent KV Blobs",
  icon: "trash",
  glassCategory: "Developer",
  keywords: ["gc", "agent", "kv", "blobs", "cleanup", "storage"],
  f1: !0,
  run: async t => {
    const e = t.get(Vu),
      n = t.get($sn),
      i = t.get(el),
      r = t.get(Lc),
      s = t.get($C),
      o = t.get(no),
      a = i.notify({
        severity: ii.Info,
        message: "GC Agent KV Blobs: starting...",
        sticky: !0,
        progress: {
          infinite: !0
        }
      });
    try {
      const l = await nXs({
        storageService: e,
        logService: r,
        updateMessage: c => a.updateMessage(c),
        logPrefix: "GCAgentKvBlobs",
        messagePrefix: "GC Agent KV Blobs",
        isComposerLoaded: c => o.loadedComposers.getUntrackedSnapshot(c) !== void 0,
        readListedChatIds: () => iXs(e, () => n.listChatIdsInWorkspaceLists())
      });
      a.close(), i.notify({
        severity: ii.Info,
        message: l,
        actions: {
          primary: [{
            id: "reloadWindow",
            label: "Reload Window",
            tooltip: "",
            class: "",
            enabled: !0,
            run: () => s.reload()
          }]
        }
      });
    } catch (l) {
      a.close(), i.error(`GC Agent KV Blobs failed: ${l instanceof Error ? l.message : String(l)}`);
    }
  }
}), Ir({
  id: "reclaimFreeSpace",
  title: "Reclaim Unused Database Pages",
  icon: "database",
  glassCategory: "Developer",
  run: async t => {
    const e = t.get(Vu),
      n = t.get(fre),
      i = t.get(el),
      r = t.get(Lc);
    i.notify({
      severity: ii.Info,
      message: await ciI({
        storageService: e,
        quickInputService: n,
        notificationService: i,
        logService: r
      })
    });
  }
}), Ir({
  id: "simulateNewUser",
  title: "Simulate New User",
  icon: "account",
  glassCategory: "Developer",
  keywords: ["simulate", "new", "user", "fresh", "clean", "profile", "onboarding"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    await t.get(iu).executeCommand("workbench.action.simulateNewUser");
  }
}), Ir({
  id: "showNotificationProgressDemo",
  title: "Show Notification Progress Demo",
  icon: "loading",
  glassCategory: "Developer",
  keywords: ["notification", "progress", "toast", "demo", "showcase", "preview"],
  f1: {
    when: ft.or(ch, Sm)
  },
  keybindingCategory: Sa.WINDOW,
  keybinding: {
    weight: qJi,
    primary: dt.CtrlCmd | dt.Alt | dt.Shift | Xe.KeyP
  },
  run: async t => {
    await iRx(t.get(el));
  }
}), Ir({
  id: "simulateAgentExecTemporaryUnavailable",
  title: "Agent Exec: Toggle Simulate Temporary Unavailable",
  icon: "alert",
  glassCategory: "Developer",
  keywords: ["agent", "exec", "temporary", "unavailable", "tool", "failure", "retry", "repro"],
  f1: {
    when: ch
  },
  run: t => {
    const e = t.get(el);
    if (!Rl.developmentTooling) {
      e.notify({
        severity: ii.Warning,
        message: "Agent exec temporary-unavailable simulation is only available in development builds."
      });
      return;
    }
    const n = !Xu0();
    Yu0(n), e.notify({
      severity: ii.Info,
      message: n ? "Agent exec temporary-unavailable simulation enabled. Local agent tool calls will fail with the generic retryable-looking unavailable error until you run this command again." : "Agent exec temporary-unavailable simulation disabled."
    });
  }
}), Ir({
  id: "triggerReconnectForActiveAgentWorkspace",
  title: "Connection: Trigger Reconnect",
  icon: "refresh",
  glassCategory: "Developer",
  keywords: ["connection", "reconnect", "remote", "ssh", "cloud"],
  f1: {
    when: ft.or(ch, Sm)
  },
  scope: wl.AGENT_WORKSPACE,
  run: async t => {
    const e = t.get(Fh),
      n = t.get(el);
    if (!e.getConnection()) {
      n.notify({
        severity: ii.Warning,
        message: "The active agent workspace does not have a remote connection to reconnect."
      });
      return;
    }
    await e.retryConnection(), n.notify({
      severity: ii.Info,
      message: "Triggered reconnect for the active agent workspace."
    });
  }
}), Ir({
  id: "triggerConnectionDropForActiveAgentWorkspace",
  title: "Connection: Simulate Connection Drop (transient)",
  icon: "plug",
  glassCategory: "Developer",
  keywords: ["connection", "disconnect", "transient", "drop", "socket", "remote", "ssh", "cloud"],
  f1: {
    when: ft.or(ch, Sm)
  },
  scope: wl.AGENT_WORKSPACE,
  run: async t => {
    const e = t.get(Fh),
      n = t.get(el),
      i = e.getConnection();
    if (!i) {
      n.notify({
        severity: ii.Warning,
        message: "The active agent workspace does not have a remote connection."
      });
      return;
    }
    hV.debugTriggerConnectionDrop(i.remoteAuthority), n.notify({
      severity: ii.Info,
      message: "Simulated a connection drop (socket closed). Reconnect runs normally if the remote is still available."
    });
  }
}), Ir({
  id: "triggerPermanentDisconnectForActiveAgentWorkspace",
  title: "Connection: Simulate Permanent Disconnect",
  icon: "alert",
  glassCategory: "Developer",
  keywords: ["connection", "disconnect", "permanent", "retry", "remote", "ssh", "cloud"],
  f1: {
    when: ft.or(ch, Sm)
  },
  scope: wl.AGENT_WORKSPACE,
  run: async t => {
    const e = t.get(Fh),
      n = t.get(el),
      i = e.getConnection();
    if (!i) {
      n.notify({
        severity: ii.Warning,
        message: "The active agent workspace does not have a remote connection to disconnect."
      });
      return;
    }
    hV.debugTriggerPermanentDisconnect(i.remoteAuthority), n.notify({
      severity: ii.Info,
      message: "Dropped the socket and armed the next management reconnect to fail like a resolver error (permanent failure follows the real reconnect path)."
    });
  }
}), Ir({
  id: "injectCursorSocketFailure",
  title: "Inject cursor-socket failure",
  icon: "alert",
  glassCategory: "Developer",
  keywords: ["cursor-socket", "socket", "disconnect", "failure", "inject", "kill"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(iu),
      n = t.get(el),
      i = await e.executeCommand(sRx),
      r = i?.destroyedClientSockets ?? 0,
      s = i?.destroyedServerConnections ?? 0;
    n.notify({
      severity: ii.Info,
      message: `Injected cursor-socket failure into ${r} client socket(s) and ${s} server connection(s).`
    });
  }
}), E(), Lt(), ss(), IR(), Dp(), ax(), Bm(), Ir({
  id: qtv,
  title: "Undo",
  icon: "file",
  f1: !1,
  hidden: !0,
  menu: {
    column: Nt.MenubarEditMenu,
    group: "0_glassOsEdit_undoRedo",
    order: 0,
    title: D({
      key: "glassOsEditUndo",
      comment: ["&& denotes a mnemonic"]
    }, "&&Undo"),
    keybindingCommandId: "undo"
  },
  run: t => {
    if (!t.get(fC).runLastFocusedPromptHistory("undo")) return t.get(iu).executeCommand("undo");
  }
}), Ir({
  id: ztv,
  title: "Redo",
  icon: "file",
  f1: !1,
  hidden: !0,
  menu: {
    column: Nt.MenubarEditMenu,
    group: "0_glassOsEdit_undoRedo",
    order: 1,
    title: D({
      key: "glassOsEditRedo",
      comment: ["&& denotes a mnemonic"]
    }, "&&Redo"),
    keybindingCommandId: "redo"
  },
  run: t => {
    if (!t.get(fC).runLastFocusedPromptHistory("redo")) return t.get(iu).executeCommand("redo");
  }
}), Ir({
  id: Vtv,
  title: "Cut",
  icon: "file",
  f1: !1,
  hidden: !0,
  menu: {
    column: Nt.MenubarEditMenu,
    group: "1_glassOsEdit_clipboard",
    order: 0,
    title: D({
      key: "glassOsEditCut",
      comment: ["&& denotes a mnemonic"]
    }, "Cu&&t"),
    keybindingCommandId: "editor.action.clipboardCutAction"
  },
  run: t => t.get(iu).executeCommand("editor.action.clipboardCutAction")
}), Ir({
  id: Ktv,
  title: "Copy",
  icon: "file",
  f1: !1,
  hidden: !0,
  menu: {
    column: Nt.MenubarEditMenu,
    group: "1_glassOsEdit_clipboard",
    order: 1,
    title: D({
      key: "glassOsEditCopy",
      comment: ["&& denotes a mnemonic"]
    }, "&&Copy"),
    keybindingCommandId: "editor.action.clipboardCopyAction"
  },
  run: t => t.get(iu).executeCommand("editor.action.clipboardCopyAction")
}), Ir({
  id: Ytv,
  title: "Paste",
  icon: "file",
  f1: !1,
  hidden: !0,
  menu: {
    column: Nt.MenubarEditMenu,
    group: "1_glassOsEdit_clipboard",
    order: 2,
    title: D({
      key: "glassOsEditPaste",
      comment: ["&& denotes a mnemonic"]
    }, "&&Paste"),
    keybindingCommandId: "editor.action.clipboardPasteAction"
  },
  run: t => t.get(iu).executeCommand("editor.action.clipboardPasteAction")
}), Ir({
  id: Xtv,
  title: "Select All",
  icon: "file",
  f1: !1,
  hidden: !0,
  menu: {
    column: Nt.MenubarEditMenu,
    group: "2_glassOsEdit_selection",
    order: 0,
    title: D({
      key: "glassOsEditSelectAll",
      comment: ["&& denotes a mnemonic"]
    }, "Select &&All"),
    keybindingCommandId: "editor.action.selectAll"
  },
  run: t => t.get(iu).executeCommand("editor.action.selectAll")
}), E(), IR(), KO();
var QQb = "git.blame.editorDecoration.enabled";
Ir({
  id: "toggleGitBlame",
  title: "Toggle Git Blame",
  icon: "git-commit",
  glassCategory: "View",
  keywords: ["git", "blame", "annotate", "author", "decoration", "commit"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  run: t => {
    const e = t.get(bL);
    return e.updateValue(QQb, e.getValue(QQb) !== !0);
  }
}), E(), Oa(), s0(), IR(), Av(), Dw();
var Slu = 250;
Ir({
  id: "imagePreview.zoomIn",
  title: "Glass Image Preview: Zoom In",
  icon: "zoom-in",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: Slu,
    primary: dt.CtrlCmd | Xe.Equal,
    secondary: [dt.CtrlCmd | dt.Shift | Xe.Equal, dt.CtrlCmd | Xe.NumpadAdd],
    when: ft.equals(t3i.key, !0)
  },
  run: t => {
    t.get(ll).emit({
      type: "imagePreviewZoomRequested",
      payload: {
        action: "zoomIn"
      }
    });
  }
}), Ir({
  id: "imagePreview.zoomOut",
  title: "Glass Image Preview: Zoom Out",
  icon: "zoom-out",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: Slu,
    primary: dt.CtrlCmd | Xe.Minus,
    secondary: [dt.CtrlCmd | dt.Shift | Xe.Minus, dt.CtrlCmd | Xe.NumpadSubtract],
    linux: {
      primary: dt.CtrlCmd | Xe.Minus,
      secondary: [dt.CtrlCmd | Xe.NumpadSubtract]
    },
    when: ft.equals(t3i.key, !0)
  },
  run: t => {
    t.get(ll).emit({
      type: "imagePreviewZoomRequested",
      payload: {
        action: "zoomOut"
      }
    });
  }
}), Ir({
  id: "imagePreview.resetZoom",
  title: "Glass Image Preview: Reset Zoom",
  icon: "search",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: Slu,
    primary: dt.CtrlCmd | Xe.Digit0,
    secondary: [dt.CtrlCmd | Xe.Numpad0],
    when: ft.equals(t3i.key, !0)
  },
  run: t => {
    t.get(ll).emit({
      type: "imagePreviewZoomRequested",
      payload: {
        action: "resetZoom"
      }
    });
  }
}), E(), ss(), cz(), IR(), Dp(), Bm(), Qw.licenseUrl && Ir({
  id: Qtv,
  title: "View License",
  icon: "globe",
  f1: !1,
  hidden: !0,
  menu: {
    column: Nt.MenubarHelpMenu,
    group: "4_legal",
    order: 1,
    title: "View License"
  },
  run: t => t.get(iu).executeCommand("workbench.action.openLicenseUrl")
}), E(), _I(), Oa(), ss(), s0(), A_(), QXl(), j4(), ul(), O_(), gv(), Jy(), bs(), E();
var vRx = "Start a cloud agent or switch to local to start browsing files",
  _Rx = 5e3;
IR(), Av(), F7n(), Dw(), kce(), Gme(), ax(), Cu(), xc(), dy(), MKv(), wPt(), Fb(), Bm();
var vNe = 250,
  ZQb = 500,
  JQb = ft.notEquals(Vqe, !0),
  eZb = 0;
function tZb(t, e) {
  eZb += 1, t.get(Nw).openModal("recent-agent-switcher", {
    initialDirection: e,
    requestKey: eZb
  });
}
function bRx(t) {
  const e = t.get(oa),
    n = t.get(Jp).getActiveAgentId();
  if (n) {
    const r = e.getAgentHeader(n);
    if (r !== void 0) return r.source !== "draft" ? !1 : r.targetEnvironment.type === "new";
  }
  return e.getEmptyStateDraft().header.targetEnvironment.type === "new";
}
Ir({
  id: rHl,
  title: "Settings",
  icon: "settings-gear",
  glassCategory: "Settings",
  keywords: ["preferences", "config"],
  f1: !0,
  menu: [{
    column: Nt.MenubarViewMenu,
    group: "9_settings",
    order: 0,
    title: "Settings",
    when: uZ.toNegated()
  }, {
    column: Nt.MenubarMainMenu,
    group: "0_glassMacApp",
    order: 0,
    title: "Settings",
    when: uZ
  }],
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: vNe,
    primary: dt.CtrlCmd | Xe.Comma
  },
  run: (t, ...e) => {
    const n = t.get(ll),
      i = t.get(fC),
      r = e.length === 0,
      s = i.getContextOverride(Ysn.key) === !0;
    if (r && s) {
      n.emit({
        type: "closeConfigurationRequested"
      });
      return;
    }
    TdC(t, e[0]);
  }
}), Ir({
  id: sHl,
  title: "Close Settings",
  icon: "close",
  glassCategory: "Settings",
  keywords: ["escape", "dismiss", "back"],
  f1: !1,
  hidden: !0,
  keybindingCategory: Sa.GENERAL,
  keybinding: [{
    weight: vNe + 5,
    primary: Xe.Escape,
    when: ft.and(Ysn.isEqualTo(!0), uW.toNegated())
  }, {
    weight: vNe + 5,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: Ysn.isEqualTo(!0)
  }],
  run: t => {
    t.get(ll).emit({
      type: "closeConfigurationRequested"
    });
  }
}), Ir({
  id: d$l,
  title: "Command Palette",
  icon: "search",
  menu: {
    column: Nt.MenubarHelpMenu,
    group: "1_welcome",
    order: 2,
    title: "Command Palette"
  },
  keybindingCategory: Sa.GENERAL,
  activeInModal: "palette",
  keybinding: {
    weight: vNe,
    primary: dt.CtrlCmd | Xe.KeyK,
    when: Ysn.isEqualTo(!1)
  },
  run: t => {
    const e = t.get(Nw);
    e.isOpen("palette") ? nZb(t).filterMode === "all" ? e.closeModal("palette") : e.updateModalProps("palette", {
      filterMode: "all"
    }) : e.openPalette();
  }
}), Ir({
  id: p$l,
  title: "Go to File",
  icon: "file",
  keybindingCategory: Sa.GENERAL,
  activeInModal: "palette",
  keybinding: {
    weight: vNe,
    primary: dt.CtrlCmd | Xe.KeyP
  },
  run: t => {
    if (bRx(t)) {
      t.get(el).notify({
        severity: ii.Info,
        message: vRx,
        id: lm.cloudDraftGoToFile,
        toastDurationMs: _Rx,
        closeNotificationOnToastDismiss: !0
      });
      return;
    }
    const e = t.get(Nw);
    if (e.isOpen("palette")) {
      if (e.getProps("palette")?.fromSettings) return;
      const i = e.getProps("palette")?.filterMode === "files",
        r = t.get(QD).contextMatchesRules(uZ);
      if (i && r) {
        t.get(ll).emit({
          type: "paletteNavigateRequested",
          payload: {
            direction: 1
          }
        });
        return;
      }
      e.updateModalProps("palette", {
        filterMode: "files"
      });
    } else e.openPalette({
      filterMode: "files"
    });
  }
}), Ir({
  id: m$l,
  title: "Search Agents",
  icon: "search",
  glassCategory: "Agent",
  keywords: ["agent", "agents", "chat", "chats", "search"],
  f1: !0,
  keybindingCategory: Sa.GENERAL,
  activeInModal: "palette",
  keybinding: {
    weight: vNe,
    primary: dt.CtrlCmd | dt.Alt | Xe.KeyP
  },
  run: t => {
    const e = t.get(Nw);
    if (e.isOpen("palette")) {
      if (e.getProps("palette")?.fromSettings) return;
      e.updateModalProps("palette", {
        filterMode: "agents"
      });
    } else e.openPalette({
      filterMode: "agents"
    });
  }
}), Ir({
  id: oHl,
  title: "Actions Palette",
  icon: "zap",
  keybindingCategory: Sa.GENERAL,
  activeInModal: "palette",
  keybinding: [{
    weight: vNe,
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyP
  }],
  run: t => {
    const e = t.get(Nw),
      n = E8i("actions", klu(t));
    e.isOpen("palette") ? e.updateModalProps("palette", {
      filterMode: n
    }) : e.openPalette({
      filterMode: n
    });
  }
});
function klu(t) {
  const e = t.get(Pr);
  return {
    projectsEnabled: kZt(t.get(fb)),
    simplifiedTabs: e.checkFeatureGate("glass_palette_simplified_tabs", {
      disableExposureLog: !0
    })
  };
}
function nZb(t) {
  const e = t.get(Nw).getProps("palette"),
    n = klu(t);
  return {
    filterMode: E8i(e?.filterMode ?? "all", n),
    fromSettings: e?.fromSettings ?? !1,
    options: n
  };
}
function iZb(t, e) {
  const n = t.get(Nw);
  if (!n.isOpen("palette")) return;
  const {
    filterMode: i,
    fromSettings: r,
    options: s
  } = nZb(t);
  n.updateModalProps("palette", {
    filterMode: si_(i, e, r, s)
  });
}
var rZb = ft.and(qXt.isEqualTo("palette"), Wys.negate());
Ir({
  id: aHl,
  title: "Next Palette Filter",
  icon: "arrow-right",
  keybindingCategory: Sa.GENERAL,
  activeInModal: "palette",
  keybinding: {
    weight: vNe,
    primary: dt.CtrlCmd | Xe.BracketRight,
    when: rZb
  },
  run: t => iZb(t, 1)
}), Ir({
  id: lHl,
  title: "Previous Palette Filter",
  icon: "arrow-left",
  keybindingCategory: Sa.GENERAL,
  activeInModal: "palette",
  keybinding: {
    weight: vNe,
    primary: dt.CtrlCmd | Xe.BracketLeft,
    when: rZb
  },
  run: t => iZb(t, -1)
}), Ir({
  id: btv,
  title: "Open Recent Agents",
  icon: "arrow-down",
  keybindingCategory: Sa.AGENT,
  activeInModal: "palette",
  keybinding: {
    weight: ZQb,
    primary: dt.CtrlCmd | Xe.Tab,
    mac: {
      primary: dt.WinCtrl | Xe.Tab
    },
    when: ft.and(JQb, Xut.negate())
  },
  run: t => tZb(t, 1)
}), Ir({
  id: ytv,
  title: "Open Least Recent Agents",
  icon: "arrow-up",
  keybindingCategory: Sa.AGENT,
  activeInModal: "palette",
  keybinding: {
    weight: ZQb,
    primary: dt.CtrlCmd | dt.Shift | Xe.Tab,
    mac: {
      primary: dt.WinCtrl | dt.Shift | Xe.Tab
    },
    when: ft.and(JQb, Xut.negate())
  },
  run: t => tZb(t, -1)
}), Ir({
  id: cHl,
  title: "Keyboard Shortcuts",
  icon: "keyboard",
  glassCategory: "Settings",
  keywords: ["keybinding", "shortcut", "shortcuts", "keyboard", "keyboard shortcuts"],
  opensNestedPalette: !0,
  menu: {
    column: Nt.MenubarHelpMenu,
    group: "1_welcome",
    order: 3,
    title: "Keyboard Shortcuts"
  },
  f1: !0,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: vNe,
    primary: dt.CtrlCmd | dt.Shift | Xe.Slash,
    mac: {
      primary: dt.WinCtrl | dt.Shift | Xe.Slash
    }
  },
  run: t => {
    t.get(Nw).openPalette({
      request: {
        kind: "keybinding-help"
      }
    });
  }
});
function wlu(t, e, n) {
  t.addProject(n), e.emit({
    type: "setPendingWorkspaceTargetRequested",
    payload: {
      workspaceIdentifier: n.workspaceIdentifier
    }
  });
}
Ir({
  id: fev,
  title: "Connect via SSH",
  icon: "server",
  glassCategory: "Workspace",
  keywords: ["remote", "server", "ssh"],
  f1: !0,
  run: t => {
    const e = t.get(LP),
      n = t.get(ll);
    t.get(Nw).openModal("configure-ssh-workspace", {
      onWorkspaceSelected: i => wlu(e, n, i)
    });
  }
}), Ir({
  id: gev,
  title: "Connect via WSL",
  icon: "server",
  glassCategory: "Workspace",
  keywords: ["remote", "server", "wsl", "linux"],
  f1: !0,
  run: t => {
    const e = t.get(LP),
      n = t.get(ll);
    t.get(Nw).openModal("configure-wsl-workspace", {
      onWorkspaceSelected: i => wlu(e, n, i)
    });
  }
}), Ir({
  id: vev,
  title: "Clone Repository",
  icon: "book",
  glassCategory: "Workspace",
  keywords: ["git", "clone", "repository", "repo", "github", "gitlab"],
  f1: !0,
  run: t => {
    const e = t.get(LP),
      n = t.get(ll),
      i = t.get(qin),
      r = t.get(Lc);
    t.get(Nw).openModal("clone-repository", {
      onClone: s => {
        (async () => {
          const o = await i.cloneRepository(s);
          o && wlu(e, n, hC(o));
        })().catch(o => {
          r.error("[glass.cloneRepository] Failed to clone repository:", o);
        });
      }
    });
  }
}), Ir({
  id: _ev,
  title: "SSH Connect Dialog Back",
  icon: "arrow-left",
  glassCategory: "Workspace",
  keywords: ["escape", "back", "dismiss", "ssh"],
  f1: !1,
  hidden: !0,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: vNe + 5,
    primary: Xe.Escape,
    when: ft.and(qDi.negate(), qXt.isEqualTo("configure-ssh-workspace"))
  },
  activeInModal: !0,
  run: t => {
    t.get(ll).emit({
      type: "sshConnectDialogBackRequested"
    });
  }
}), Ir({
  id: bev,
  title: "WSL Connect Dialog Back",
  icon: "arrow-left",
  glassCategory: "Workspace",
  keywords: ["escape", "back", "dismiss", "wsl"],
  f1: !1,
  hidden: !0,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: vNe + 5,
    primary: Xe.Escape,
    when: ft.and(qDi.negate(), qXt.isEqualTo("configure-wsl-workspace"))
  },
  activeInModal: !0,
  run: t => {
    t.get(ll).emit({
      type: "wslConnectDialogBackRequested"
    });
  }
}), Ir({
  id: kev,
  title: "Workspace Diagnostics",
  icon: "chart-line",
  glassCategory: "Developer",
  keywords: ["debug", "inspect", "workspaces", "lifecycle"],
  f1: !0,
  run: t => t.get(Nw).openModal("diagnostics")
}), Ir({
  id: wev,
  title: "Display Workspace Metadata",
  icon: "database",
  glassCategory: "Developer",
  keywords: ["metadata", "workspace", "git", "remote", "path", "storage"],
  f1: !0,
  run: t => t.get(Nw).openModal("workspace-metadata")
}), Ir({
  id: Cev,
  title: "Display Explorer Orchestrator Cache",
  icon: "database",
  glassCategory: "Developer",
  keywords: ["explorer", "orchestrator", "cache", "repository", "indexeddb", "debug"],
  f1: !0,
  run: t => t.get(Nw).openModal("explorer-orchestrator-cache")
}), Ir({
  id: Tev,
  title: "Select Backend",
  icon: "server",
  glassCategory: "Developer",
  keywords: ["backend", "server", "environment", "local", "staging", "prod", "developer", "dev"],
  opensNestedPalette: !0,
  f1: {
    when: qJ
  },
  run: t => {
    const e = t.get(QD),
      n = t.get(el),
      i = t.get(jC),
      r = t.get(Nw),
      s = e.getContextKeyValue(Sm.key) ?? !1;
    if (!((e.getContextKeyValue(ch.key) ?? !1) || !i.isBuilt || i.isExtensionDevelopment) && !s) {
      n.notify({
        severity: ii.Warning,
        message: "Backend switching is not available in production builds.",
        id: lm.devBackendSwitchProdGuard
      });
      return;
    }
    r.openPalette({
      request: {
        kind: "backend-selection"
      }
    });
  }
}), Ir({
  id: Eev,
  title: "Simulate Limit Hit Stage",
  icon: "settings-gear",
  glassCategory: "Developer",
  keywords: ["limit", "usage"],
  opensNestedPalette: !0,
  f1: {
    when: qJ
  },
  run: t => {
    t.get(Nw).openPalette({
      request: {
        kind: "limit-hit-stage-selection"
      }
    });
  }
}), Ir({
  id: xev,
  title: "Manage Dynamic Configs",
  icon: "settings-gear",
  glassCategory: "Developer",
  keywords: ["dynamic", "config", "configs", "override", "statsig", "developer", "dev", "ad", "ads", "in-app"],
  opensNestedPalette: !0,
  f1: {
    when: ft.and(qJ, ft.or(ch, Sm))
  },
  run: t => {
    const e = t.get(QD),
      n = t.get(el),
      i = t.get(jC),
      r = t.get(Nw),
      s = e.getContextKeyValue(Sm.key) ?? !1;
    if (!((e.getContextKeyValue(ch.key) ?? !1) || !i.isBuilt || i.isExtensionDevelopment) && !s) {
      n.notify({
        severity: ii.Warning,
        message: "Managing dynamic configs is not available in production builds.",
        id: lm.devDynamicConfigsProdGuard
      });
      return;
    }
    r.openPalette({
      request: {
        kind: "dynamic-configs"
      }
    });
  }
}), Ir({
  id: Aev,
  title: "Manage Feature Flags",
  icon: "settings-gear",
  glassCategory: "Developer",
  keywords: ["feature", "flag", "flags", "override", "experiment", "statsig", "developer", "dev"],
  opensNestedPalette: !0,
  f1: {
    when: ft.and(qJ, ft.or(ch, Sm))
  },
  run: t => {
    t.get(Nw).openPalette({
      request: {
        kind: "feature-flags"
      }
    });
  }
}), Ir({
  id: uHl,
  title: "Reset All Feature Flag Overrides",
  icon: "trash",
  glassCategory: "Developer",
  keywords: ["clear", "feature", "flag", "experiment", "dynamic", "config", "statsig", "developer", "dev"],
  f1: {
    when: ft.and(qJ, ft.or(ch, Sm))
  },
  run: t => {
    const e = t.get(Pr),
      n = t.get(el),
      i = e.clearAllOverrides(),
      r = i.featureFlags + i.experiments + i.dynamicConfigs;
    n.info(r === 0 ? "No local overrides to reset" : `Reset ${r} local ${r === 1 ? "override" : "overrides"}`);
  }
}), Ir({
  id: Rev,
  title: "Manage Experiment Overrides",
  icon: "settings-gear",
  glassCategory: "Developer",
  keywords: ["experiment", "experiments", "override", "statsig", "developer", "dev"],
  opensNestedPalette: !0,
  f1: {
    when: ft.and(qJ, ft.or(ch, Sm))
  },
  run: t => {
    const e = t.get(QD),
      n = t.get(el),
      i = t.get(jC),
      r = t.get(Nw),
      s = e.getContextKeyValue(Sm.key) ?? !1;
    if (!((e.getContextKeyValue(ch.key) ?? !1) || !i.isBuilt || i.isExtensionDevelopment) && !s) {
      n.notify({
        severity: ii.Warning,
        message: "Managing experiment overrides is not available in production builds.",
        id: lm.devExperimentsProdGuard
      });
      return;
    }
    r.openPalette({
      request: {
        kind: "experiments"
      }
    });
  }
}), Ir({
  id: Pev,
  title: "Search Cursor Settings",
  icon: "search",
  glassCategory: "Settings",
  keywords: ["settings", "search", "cursor", "preferences", "find"],
  hidden: !0,
  keybindingCategory: Sa.GENERAL,
  activeInModal: "palette",
  keybinding: {
    weight: 402,
    primary: dt.CtrlCmd | Xe.KeyK,
    when: aYi.isEqualTo(!0)
  },
  run: t => {
    const e = t.get(Nw),
      n = E8i("settings", klu(t)),
      i = {
        filterMode: n,
        fromSettings: n === "settings"
      };
    e.isOpen("palette") ? e.updateModalProps("palette", i) : e.openPalette(i);
  }
}), Ir({
  id: Mev,
  title: "Switch Theme",
  icon: "color-mode",
  glassCategory: "Settings",
  keywords: ["theme", "appearance", "light", "dark", "color scheme"],
  opensNestedPalette: !0,
  f1: {
    when: VXt
  },
  run: t => {
    t.get(Nw).openPalette({
      request: {
        kind: "theme-selection",
        slot: "explicit"
      }
    });
  }
}), Ir({
  id: Iev,
  title: "Force High CPU Usage Toast",
  icon: "terminal",
  glassCategory: "Developer",
  keywords: ["heavy", "load", "cpu", "pressure", "toast", "processes", "dev"],
  f1: {
    when: ft.or(ch, Sm)
  },
  run: async t => {
    const e = t.get(rJi),
      n = t.get(el),
      i = t.get(Nw),
      r = t.get(QD),
      s = t.get(jC),
      o = r.getContextKeyValue(Sm.key) ?? !1;
    if (!((r.getContextKeyValue(ch.key) ?? !1) || !s.isBuilt || s.isExtensionDevelopment) && !o) return;
    const l = await e.getProcessTreeSnapshot();
    n.notify(ozb(() => i.openModal("heavy-load", {
      processes: l,
      onKill: (c, u) => Promise.resolve(e.killAgentProcessTree(c, u))
    })));
  }
}), E(), Oa(), IR(), Dw(), l_(), Bm(), E(), Av(), s0();
var sZb = [TRl, dye, IDn],
  yRx = ft.or(...sZb, ft.and(HMe.negate(), Dxt.negate()));
function Tan(t, ...e) {
  return ft.and(HMe, ...sZb.map(n => n.negate()), ft.or(...t.map(n => cf.isEqualTo(n))), ...e);
}
var SRx = 250;
Ir({
  id: z$l,
  title: "Find in Project Notes",
  icon: "search",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.EDITOR_PANEL,
  keybinding: {
    weight: SRx + 6,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: Tan([Ot.Context])
  },
  run: t => {
    t.get(ll).emit({
      type: "projectNotesFindRequested"
    });
  }
}), E(), IR(), Bm(), Ir({
  id: gJg,
  title: "Ignore Save As Shortcut in Projects",
  icon: "keyboard",
  f1: !1,
  hidden: !0,
  scope: wl.AGENT_WORKSPACE,
  keybinding: {
    weight: oZI,
    primary: aZI,
    when: lZI
  },
  run: () => {}
}), E(), p8i(), q$(), bi(), jx(), Yi(), Sn(), vv(), Sd(), ul(), gv(), id(), ORi(), IR(), Av(), Dp(), KO(), xc(), dx(), mm(), WO(), Bm();