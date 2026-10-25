var _DS = class extends vt {
  constructor() {
    super({
      id: "workbench.action.backgroundComposer.revertFile",
      title: {
        value: "Revert File",
        original: "Revert File"
      },
      icon: Oe.discard,
      f1: !1,
      menu: {
        id: Le.ViewItemContext,
        when: he.equals("viewItem", "backgroundComposerFile"),
        group: "inline"
      },
      precondition: Fz.isEqualTo(!0)
    });
  }
  async run(e, t) {
    const n = e.get(vT),
      i = e.get(iE),
      r = e.get(ei),
      s = e.get(pi),
      o = e.get(hn),
      a = e.get(Wn),
      c = e.get(Gk);
    try {
      let l;
      if (typeof t == "string") l = t;else if ("$treeItemHandle" in t) l = t.$treeItemHandle;else if ("handle" in t) l = t.handle;else {
        s.error("Unable to revert file: Invalid context");
        return;
      }
      const u = n.bcIdForThisWindow() ?? i.data.isShowingBcIdInThisWindow;
      if (!u) {
        s.error("Unable to revert file: No background composer found for this window");
        return;
      }
      const h = await n.getBackgroundComposerInfo(u),
        p = qpm(h);
      if (!p) {
        s.error("Unable to revert file: No base branch or starting commit found");
        return;
      }
      const g = r.resolveRelativePath(l),
        f = o.findEditors(g);
      f.length > 0 && (await o.revert([...f], {
        force: !0
      }));
      const v = r.getWorkspaceFolder(g);
      if (!v) {
        s.error(`Unable to revert file: Cannot determine workspace folder for ${l}`);
        return;
      }
      if (await c.waitForGitContextProvider(), !(await c.revertFile(v.uri.path, Hha(l), p))) {
        s.error(`Failed to revert file: ${l}`);
        return;
      }
      n.refreshInWindowBackgroundComposerDiffs(), s.info(`Successfully reverted ${l} to original state`);
    } catch (l) {
      s.error(`Failed to revert file: ${l instanceof Error ? l.message : String(l)}`);
    }
  }
};
Ye(_DS);
var Gha = class sLr extends vt {
  constructor() {
    super({
      id: sLr.ID,
      title: {
        value: sLr.LABEL,
        original: sLr.LABEL
      },
      f1: !1,
      icon: Oe.copy,
      precondition: Fz.isEqualTo(!0),
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        order: 2,
        when: he.regex("view", new RegExp(`^${UXi}`)),
        isHiddenByDefault: !0
      }
    });
  }
  async run(t) {
    const n = t.get(vT),
      i = t.get(Fu),
      r = t.get(pi),
      s = n.bcIdForThisWindow();
    s ? (i.writeText(s), r.info("Request ID copied to clipboard")) : r.error("No Cloud Agent ID found");
  }
};
Gha.ID = "workbench.action.backgroundComposer.copyRequestIdFromPane", Gha.LABEL = "Copy Request ID";
var bDS = Gha;
Ye(bDS);
var jha = class oLr extends vt {
  constructor() {
    super({
      id: oLr.ID,
      title: {
        value: oLr.LABEL,
        original: oLr.LABEL
      },
      precondition: he.and(Fz.isEqualTo(!0), lGe.negate())
    });
  }
  async run(t, n) {
    const i = t.get(vT),
      r = t.get(m0),
      s = t.get(Vs),
      o = t.get(pi),
      a = s.onShow(async g => {
        r.closeDialog();
      }),
      c = Date.now(),
      l = 200,
      u = 800;
    let h = !1,
      p;
    try {
      r.openDialog({
        title: "Applying changes locally\u2026",
        message: "Applying changes locally. This may take a few seconds.",
        primaryButton: {
          id: "loading",
          label: "Applying",
          isLoading: !0
        },
        dialogIcon: Oe.cloudTwo,
        dialogIconColor: "var(--cursor-text-primary)",
        dialogParentClass: "!z-[3000] pointer-events-none"
      }), await i.focusEditor(), await i.applyChangesFromBgAgent(n.bcId, n.options);
    } finally {
      r.closeDialog(), a.dispose();
    }
  }
};
jha.ID = "workbench.action.backgroundComposer.applyChangesLocally", jha.LABEL = "Apply Changes Locally";
var UCr = jha;
Ye(UCr);
var Vha = class aLr extends vt {
  constructor() {
    super({
      id: aLr.ID,
      title: {
        value: aLr.LABEL,
        original: aLr.LABEL
      },
      precondition: he.and(Fz.isEqualTo(!0), lGe.negate())
    });
  }
  async run(t, n) {
    const i = t.get(vT),
      r = t.get(iE),
      s = t.get(pi),
      o = t.get(m0),
      a = t.get(Vs),
      c = n.convertToLocal ?? !1;
    let l = !1;
    const u = a.onShow(async h => {
      o.closeDialog();
    });
    try {
      o.openDialog({
        title: "Checking out branch\u2026",
        message: "Fetching and switching to the Cloud Agent branch.",
        primaryButton: {
          id: "loading",
          label: "Importing",
          isLoading: !0
        },
        dialogParentClass: "!z-[3000] pointer-events-none",
        dialogIcon: Oe.cloudTwo,
        dialogIconColor: "var(--cursor-text-primary)"
      }), l = !0, await i.focusEditor();
      const h = r.data.backgroundComposers.find(p => p.bcId === n.bcId);
      if (!h) {
        s.error("Background Composer not found");
        return;
      }
      await i.checkoutLocally(h, c);
    } finally {
      l && o.closeDialog(), u.dispose();
    }
  }
};
Vha.ID = "workbench.action.backgroundComposer.checkoutLocally", Vha.LABEL = "Checkout Background Composer Locally";
var Kpm = Vha;
Ye(Kpm);
var qha = class T8a extends vt {
  constructor() {
    super({
      id: T8a.ID,
      title: {
        value: T8a.LABEL,
        original: "Start Cloud Agent Environment Setup"
      },
      category: Kn.Cursor,
      f1: !0,
      precondition: he.and(Fz.isEqualTo(!0), lGe.negate())
    });
  }
  async run(t) {
    await t.get(zs).open(Ae.parse("https://cursor.com/onboard"));
  }
};
qha.ID = ndh, qha.LABEL = "Start Cloud Agent Setup";
var yDS = qha;
Ye(yDS);
var zha = class cLr extends vt {
  constructor() {
    super({
      id: cLr.ID,
      title: {
        value: cLr.LABEL,
        original: cLr.LABEL
      },
      category: Kn.Cursor,
      f1: !0,
      precondition: he.and(Fz.isEqualTo(!0), lGe.negate())
    });
  }
  async run(t) {
    await t.get(zs).open(Ae.parse("https://cursor.com/onboard"));
  }
};
zha.ID = tdh, zha.LABEL = "Restart Cloud Agent Environment Setup";
var SDS = zha;
Ye(SDS), Ye(class extends vt {
  constructor() {
    super({
      id: w8c,
      title: {
        value: "Add model to switcher",
        original: "Add model to switcher"
      },
      f1: !1
    });
  }
  async run(e, t, n) {
    const i = e.get(ju),
      r = e.get(Wn),
      s = (await i.getMultipleModelDetails({
        specificModelField: n
      })).map(o => o.modelName).filter(o => o !== void 0);
    s.push(t), r.executeCommand(b_n, s.join(","), n);
  }
});
var Ypm = class extends vt {
    constructor(e, t) {
      super({
        id: e,
        title: {
          value: t,
          original: t
        },
        f1: !1,
        icon: Oe.addTwo,
        precondition: Fz.isEqualTo(!0)
      });
    }
    async run(e) {
      const t = e.get(v_),
        i = e.get(Qs).selectedComposerId;
      await t.showAndFocus(i, {
        view: "pane"
      });
    }
  },
  Kha = class E8a extends Ypm {
    constructor() {
      super(E8a.ID, E8a.LABEL);
    }
  };
Kha.ID = "workbench.action.backgroundComposer.createNewComposerWithPrevContext", Kha.LABEL = "New Chat";
var Yha = Kha,
  Xha = class I8a extends Ypm {
    constructor() {
      super(I8a.ID, I8a.LABEL);
    }
  };
Xha.ID = "workbench.action.backgroundComposer.createNewComposerTab", Xha.LABEL = "New Tab";
var Zha = Xha;
Ye(Yha), Ye(Zha), Fn.appendMenuItem(Le.ViewTitle, {
  command: {
    id: Yha.ID,
    title: Yha.LABEL,
    icon: Oe.addTwo
  },
  alt: {
    id: Zha.ID,
    title: Zha.LABEL,
    icon: Oe.addTwo
  },
  group: "navigation",
  when: he.regex("view", new RegExp(`^${UXi}`)),
  order: 2
});
var Xpm = class Teg {
  static register() {
    xi.registerCommand({
      id: Teg.ID,
      handler: async (t, n) => {
        const i = t.get(vT);
        try {
          return await i.getBackgroundComposerInfo(n);
        } catch (r) {
          return console.error("[GetBackgroundComposerInfoCommand] Failed to get background composer info:", r), null;
        }
      }
    });
  }
};
Xpm.ID = "composer.getBackgroundComposerInfo";
var kDS = Xpm;
kDS.register();
var Zpm = class Eeg {
  static register() {
    xi.registerCommand({
      id: Eeg.ID,
      handler: async t => {
        const n = t.get(H0),
          i = t.get(ei);
        try {
          return Wha(n, i).preferred?.url;
        } catch (r) {
          console.error("[GetCurrentWorkspaceRepoUrlCommand] Failed to get current workspace repo URL:", r);
          return;
        }
      }
    });
  }
};
Zpm.ID = "composer.getCurrentWorkspaceRepoUrl";
var wDS = Zpm;
wDS.register();
var Qpm = class Ieg {
  static register() {
    xi.registerCommand({
      id: Ieg.ID,
      handler: async (t, n) => {
        const i = t.get(m0),
          r = n.expectedRepoUrl.replace("github.com/", ""),
          s = n.currentRepoUrl.replace("github.com/", ""),
          a = n.currentRepoUrl === "no repository open" ? `This background agent is for repository "${r}", but you don't have any repository open.

Please open the correct repository and try again.` : `This background agent is for repository "${r}", but your current workspace is on ${s}.

Please open the correct repository and try again`;
        await i.openDialog({
          title: "Incorrect Repository",
          message: a,
          primaryButton: {
            id: "open-repo",
            label: "OK"
          },
          dialogIcon: Oe.repoForked,
          dialogIconColor: "var(--vscode-notificationsWarningIcon-foreground)"
        });
      }
    });
  }
};
Qpm.ID = "composer.showBackgroundAgentRepositoryMismatchDialog";
var CDS = Qpm;
CDS.register();
var Jpm = class xeg {
  static register() {
    xi.registerCommand({
      id: xeg.ID,
      handler: async (t, n) => {
        const i = t.get(vT),
          r = typeof n == "string" ? n : n?.bcId;
        if (!r) throw new Error("bcId is required");
        try {
          await i.openBackgroundComposerAsChat(r);
        } catch (s) {
          throw console.error("[OpenBackgroundComposerAsChatCommand] Failed to open background composer as chat:", s), s;
        }
      }
    });
  }
};
Jpm.ID = "composer.openBackgroundComposerAsChat";
var emm = Jpm;
emm.register();
var Qha = class Mri extends vt {
  constructor() {
    super({
      id: Mri.ID,
      title: {
        value: Mri.LABEL,
        original: Mri.LABEL
      },
      category: Kn.Cursor,
      f1: !0,
      precondition: he.and(Fz.isEqualTo(!0), lGe.negate())
    });
  }
  async run(t) {
    const n = t.get(Vs),
      i = t.get(Wn),
      s = (await n.input({
        title: Mri.LABEL,
        prompt: "Enter a Cloud Agent ID to open",
        placeHolder: "bc-f6ef9ae1-c8fa-421b-bef0-dba60a486acc",
        ignoreFocusLost: !0,
        validateInput: async o => {
          const a = o.trim();
          return a ? a.startsWith("bc-") ? null : 'Cloud Agent ID must start with "bc-".' : "Please enter a Cloud Agent ID.";
        }
      }))?.trim();
    s && (await i.executeCommand(emm.ID, s));
  }
};
Qha.ID = "workbench.action.backgroundComposer.openCloudAgentById", Qha.LABEL = "Open Cloud Agent by ID";
var TDS = Qha;
Ye(TDS);
var Jha = class lLr extends vt {
  constructor() {
    super({
      id: lLr.ID,
      title: {
        value: lLr.LABEL,
        original: lLr.LABEL
      },
      f1: !1,
      icon: Oe.debugConsole,
      precondition: Fz.isEqualTo(!0),
      menu: {
        id: Le.ViewTitle,
        group: "0_chatManage",
        order: 2,
        when: he.regex("view", new RegExp(`^${UXi}`))
      }
    });
  }
  async run() {
    rn.vscode?.ipcRenderer?.send("vscode:openDevTools");
  }
};
Jha.ID = "workbench.action.backgroundComposer.openDevTools", Jha.LABEL = "Open DevTools";
var EDS = Jha;
Ye(EDS);
var epa = class uLr extends vt {
  constructor() {
    super({
      id: uLr.ID,
      title: {
        value: uLr.LABEL,
        original: uLr.LABEL
      },
      f1: !1,
      precondition: he.and(Fz.isEqualTo(!0), jpm),
      keybinding: {
        primary: Me.CtrlCmd | ve.Period,
        weight: 600
      }
    });
  }
  async run(t) {
    const n = t.get(iE),
      i = n.data.fullScreenWindowBcId;
    if (!i) return;
    const r = n.data.backgroundComposers.find(a => a.bcId === i);
    if (!r) return;
    const s = r.peekContentTab ?? "diffs",
      o = r.isLoaded && !r.peekContentIsLoadingDetailedComposer && !r.peekContentDetailedComposerError;
    s === "diffs" ? n.setData("backgroundComposers", a => a.bcId === i, "peekContentTab", "chat") : s === "chat" && o && n.setData("backgroundComposers", a => a.bcId === i, "peekContentTab", "diffs");
  }
};
epa.ID = "workbench.action.backgroundComposer.togglePeekContentTab", epa.LABEL = "Toggle Between Chat and Diffs";
var IDS = epa;
Ye(IDS);
var tpa = class dLr extends vt {
  constructor() {
    super({
      id: dLr.ID,
      title: {
        value: dLr.LABEL,
        original: dLr.LABEL
      },
      f1: !1,
      precondition: he.and(Fz.isEqualTo(!0), jpm, pDS)
    });
  }
  async run(t, n) {
    const i = t.get(iE),
      r = t.get(vT),
      s = t.get(pi),
      o = n.bcId,
      a = n.convertToLocal ?? !1;
    if (o) {
      i.setData("backgroundComposers", c => c.bcId === o, "isCheckingOutLocally", !0);
      try {
        await r.checkoutLocallyFromBcWindow(o, a);
      } catch (c) {
        s.error(`Failed to checkout locally: ${c?.message ?? String(c)}. Do you have changes in submodules?`);
      } finally {
        i.setData("backgroundComposers", c => c.bcId === o, "isCheckingOutLocally", !1);
      }
    }
  }
};
tpa.ID = "workbench.action.backgroundComposer.checkoutLocallyFromPeekContent", tpa.LABEL = "Checkout Branch Locally";
var tmm = tpa;
Ye(tmm), I(), ti();
var xDS = () => He(() => ({
    supportsGit: !0,
    supportsLink: !0,
    supportsCursorRules: !0,
    supportsCursorCommands: !0,
    supportsSkills: !0,
    supportsSubagents: !0,
    supportsNotepads: !0,
    supportsComposers: !0,
    supportsFilesAndFolders: !0,
    supportsFiles: !1,
    supportsTerminal: !0,
    supportsProjects: !0
  })),
  npa = Et("<div>"),
  ADS = Et("<span>"),
  RDS = Et("<div class=composer-file-list-item><div><span>"),
  MDS = Et("<div><span></span><div class=py-0> File"),
  DDS = Et('<div class="flex gap-1">'),
  PDS = Et("<div class=bg-composer-followup-input-box-toolbar><div>"),
  LDS = Et("<div><span></span><div><span> file"),
  $Cr = () => ({
    display: "flex",
    "align-items": "center",
    gap: "4px",
    cursor: "pointer",
    height: "18.5px",
    "flex-shrink": 0
  }),
  nmm = () => ({
    margin: "0",
    "font-size": "12px",
    "flex-shrink": 0,
    "white-space": "nowrap",
    "text-overflow": "ellipsis",
    overflow: "hidden",
    "flex-basis": 0,
    "flex-grow": 1
  }),
  imm = (e = !1, t) => ({
    "text-wrap": "nowrap",
    "text-overflow": "ellipsis",
    overflow: "hidden",
    "flex-grow": 1,
    "flex-basis": 0,
    display: "inline-flex",
    "align-items": "center",
    "flex-wrap": "nowrap",
    gap: "6px",
    padding: "4px 8px",
    cursor: e ? "pointer" : "default",
    ...(t ? {
      "min-width": t
    } : {})
  });
function NDS(e) {
  const t = xr(),
    [n, i] = $t(0),
    [r, s] = $t(null);
  sn(() => {
    const h = r();
    if (!h) return;
    const p = new ResizeObserver(() => {
      i(h.clientHeight);
    });
    p.observe(h), Rn(() => {
      p.disconnect();
    });
  });
  const o = SEt(),
    a = h => {
      if (!h) return [];
      const p = [];
      return (h.diff?.diffs || []).forEach(g => {
        p.push({
          fileDiff: g,
          submodulePath: void 0
        });
      }), (h.submoduleDiffs || []).forEach(g => {
        (g.diff?.diffs || []).forEach(f => {
          p.push({
            fileDiff: {
              ...f,
              from: f.from.startsWith("/") ? f.from : Lw(g.relativePath, f.from),
              to: f.to.startsWith("/") ? f.to : Lw(g.relativePath, f.to)
            },
            submodulePath: g.relativePath
          });
        });
      }), p;
    },
    c = h => h.to === "/dev/null" ? h.from : h.to,
    l = He(() => a(e.detailedDiff)),
    u = He(() => XKp(l().map(h => c(h.fileDiff))));
  return _e(Dt, {
    get when() {
      return e.isFileListExpanded;
    },
    get children() {
      var h = npa();
      return h.style.setProperty("margin-top", "2px"), h.style.setProperty("background", "color-mix(in srgb, var(--vscode-editor-background) 40%, transparent)"), h.style.setProperty("border-top-left-radius", "4px"), h.style.setProperty("border-top-right-radius", "4px"), h.style.setProperty("contain", "paint"), Fe(h, _e(V8, {
        style: {
          height: "100%"
        },
        contentStyle: {
          display: "flex",
          "flex-direction": "column"
        },
        innerContainerStyle: {
          "min-height": "unset"
        },
        scrollingDirection: "vertical",
        nonReactiveElementOptions: {
          alwaysConsumeMouseWheel: !0
        },
        get children() {
          var p = npa();
          return ou(s, p), Fe(p, _e(Nm, {
            get each() {
              return l();
            },
            children: g => {
              const f = g.fileDiff,
                v = c(f),
                b = u()[v] ?? v;
              return (() => {
                var y = RDS(),
                  w = y.firstChild,
                  E = w.firstChild;
                return y.addEventListener("click", x => {
                  if (x.defaultPrevented) return;
                  const A = e.bcId,
                    M = v;
                  t.backgroundComposerDataService.setData("backgroundComposers", D => D.bcId === A, "peekPendingJumpFullPath", M);
                }), y.style.setProperty("display", "flex"), y.style.setProperty("align-items", "center"), y.style.setProperty("justify-content", "space-between"), y.style.setProperty("gap", "4px"), y.style.setProperty("cursor", "pointer"), y.style.setProperty("border-radius", "4px"), y.style.setProperty("padding", "1.5px 4px"), y.style.setProperty("padding-right", "6px"), y.style.setProperty("height", "20px"), w.style.setProperty("display", "flex"), w.style.setProperty("align-items", "center"), w.style.setProperty("gap", "4px"), w.style.setProperty("min-width", "0"), w.style.setProperty("flex", "1"), Fe(w, _e(Dt, {
                  get when() {
                    return o();
                  },
                  get children() {
                    var x = ADS();
                    return x.style.setProperty("margin-right", "-4px"), x.style.setProperty("scale", "0.9"), x.style.setProperty("height", "14px"), x.style.setProperty("display", "flex"), x.style.setProperty("align-items", "center"), Fe(x, _e(Epe, {
                      fileName: v,
                      get workspaceContextService() {
                        return t.workspaceContextService;
                      },
                      get modelService() {
                        return t.modelService;
                      },
                      get languageService() {
                        return t.languageService;
                      },
                      height: 14
                    })), x;
                  }
                }), E), E.style.setProperty("font-size", "12px"), E.style.setProperty("white-space", "nowrap"), E.style.setProperty("overflow", "hidden"), E.style.setProperty("text-overflow", "ellipsis"), E.style.setProperty("line-height", "120%"), E.style.setProperty("color", "var(--vscode-input-foreground)"), Fe(E, b), y;
              })();
            }
          })), p;
        }
      })), Dn(p => (p = Math.min(n(), 140) + "px") != null ? h.style.setProperty("height", p) : h.style.removeProperty("height")), h;
    }
  });
}