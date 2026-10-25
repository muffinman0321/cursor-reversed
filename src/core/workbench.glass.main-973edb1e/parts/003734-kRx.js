function kRx() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
var oZb = "opensshremotes.generateConnectionReport",
  wRx = "workbench.action.files.newUntitledFile",
  CRx = "workbench.action.closeActiveEditor",
  TRx = "opensshremotes.killServerAndReload",
  ERx = "opensshremotes.reinstallServerAndReload";
async function IRx(t) {
  const e = t.get(r9),
    n = t.get(a_),
    i = t.get(bL),
    r = t.get(iu),
    s = t.get(el),
    o = await e.userHome({
      preferLocal: !0
    }),
    a = i.getValue("remote.SSH.configFile"),
    l = typeof a == "string" ? a.trim() : "",
    c = l.length > 0 ? st.file(S0i(l, o.fsPath)) : st.joinPath(o, ".ssh", "config");
  try {
    await n.stat(c);
  } catch {
    s.notify({
      severity: ii.Error,
      message: "Could not open your SSH configuration file."
    });
    return;
  }
  await r.executeCommand(Wbe, {
    uri: c
  });
}
async function Clu(t, e) {
  await t.whenInstalledExtensionsRegistered();
  const n = await t.getExtension(C2n);
  return n ? (await t.activateById(n.identifier, {
    startup: !1,
    extensionId: n.identifier,
    activationEvent: "onStartupFinished"
  }), !0) : (e.notify({
    severity: ii.Error,
    message: "The Remote - SSH extension is not available. Install or enable it to use this command."
  }), !1);
}
async function aZb(t, e) {
  const n = t.get(iu);
  (await Clu(t.get(nd), t.get(el))) && (await n.executeCommand(e));
}
async function xRx(t) {
  const e = dg(t, hPt),
    n = dg(t, J_).getWorkspace().id,
    i = dg(t, dh);
  let r = nno(e, C2n, shs, n);
  if (r === void 0) {
    if (!(await Clu(dg(t, nd), dg(t, el)))) return;
    r = nno(e, C2n, shs, n);
  }
  if (r === void 0) throw new Error(`Extension output channel is not available: ${C2n}`);
  i.showOutputTab(r);
}
async function ARx(t, e) {
  try {
    var n = kRx();
    const i = t.get(Jp).getActiveAgentId(),
      r = typeof e == "string" ? e : i,
      s = t.get(oa),
      o = n.u(r === void 0 ? void 0 : s.getAgent(r)),
      l = (r === void 0 ? s.getEmptyStateDraft() : o)?.workspaceFactory.workspace.value;
    if (!l) {
      t.get(el).notify({
        severity: ii.Error,
        message: "The Remote - SSH workspace is not available yet."
      });
      return;
    }
    await xRx(l);
  } catch (i) {
    n.e = i;
  } finally {
    n.d();
  }
}
function RRx(t) {
  const e = t.get(Jp).getActiveAgentId();
  if (!e) return;
  const n = t.get(oa).getAgentHeader(e)?.environment.value;
  if (!n || !YCs(n)) return;
  let i;
  if (Kl(n) ? i = n.uri : Eh(n) && (i = n.configPath), !(!i || i.scheme !== Mt.vscodeRemote)) return FNn(i.authority);
}
async function PRx(t) {
  const e = t.get(iu),
    n = t.get(hPt),
    i = t.get(J_).getWorkspace().id,
    r = RRx(t);
  if (!(await Clu(t.get(nd), t.get(el)))) return;
  const s = () => jCx(n, C2n, shs, {
    workspaceId: i
  });
  await s();
  const o = () => r !== void 0 && r.length > 0 ? e.executeCommand(oZb, r) : e.executeCommand(oZb);
  let a = !1;
  try {
    try {
      await o();
    } catch {
      await e.executeCommand(wRx), a = !0, await o();
    }
  } catch (l) {
    Sr(l);
  } finally {
    a && (await e.executeCommand(CRx).catch(() => {})), await s();
  }
}
Ir({
  id: "remoteSshOpenConfigFile",
  title: "Open SSH Configuration File",
  icon: "gear",
  glassCategory: "Workspace",
  keywords: ["ssh", "config", "remote", "known hosts", "~/.ssh"],
  f1: !0,
  run: t => IRx(t)
}), Ir({
  id: "remoteSshGenerateConnectionReport",
  title: "Generate Remote SSH Connection Report",
  icon: "report",
  glassCategory: "Workspace",
  keywords: ["ssh", "remote", "connection", "diagnostics", "report", "support"],
  f1: {
    when: wDn
  },
  scope: wl.AGENT_WORKSPACE,
  run: t => PRx(t)
}), Ir({
  id: M_l,
  title: "Show Remote SSH Output",
  icon: "terminal",
  glassCategory: "Workspace",
  keywords: ["ssh", "remote", "connection", "log", "output"],
  f1: {
    when: wDn
  },
  run: (t, e) => ARx(t, e)
}), Ir({
  id: "remoteSshKillServerAndReload",
  title: "Kill Remote SSH Server and Reload Window",
  icon: "refresh",
  glassCategory: "Workspace",
  keywords: ["ssh", "remote", "server", "kill", "reload"],
  f1: {
    when: wDn
  },
  scope: wl.AGENT_WORKSPACE,
  run: t => aZb(t, TRx)
}), Ir({
  id: "remoteSshReinstallServerAndReload",
  title: "Reinstall Remote SSH Server and Reload Window",
  icon: "trash",
  glassCategory: "Workspace",
  keywords: ["ssh", "remote", "server", "reinstall", "reload"],
  f1: {
    when: wDn
  },
  scope: wl.AGENT_WORKSPACE,
  run: t => aZb(t, ERx)
}), E(), Ri(), cz(), IR(), Dp(), Bm(), vr && Ir({
  id: Ztv,
  title: `Install '${Qw.applicationName}' command`,
  icon: "terminal",
  glassCategory: "Settings",
  keywords: ["cli", "shell", "command line", "path", "terminal", "install", Qw.applicationName],
  f1: !0,
  run: t => t.get(iu).executeCommand("workbench.action.installCommandLine")
}), E(), Oa(), s0(), IR(), Av(), Dw(), Bm();
function KJi(t, e) {
  t.emit({
    type: "modeChangeRequested",
    payload: {
      mode: e
    }
  });
}
Ir({
  id: tHl,
  title: "Plan Mode",
  icon: "list-todo",
  glassCategory: "Mode",
  keywords: ["plan", "mode", "planning"],
  f1: !0,
  run: t => KJi(t.get(ll), "plan")
}), Ir({
  id: nHl,
  title: "Agent Mode",
  icon: "infinity",
  glassCategory: "Mode",
  keywords: ["agent", "mode", "build", "code"],
  f1: !0,
  run: t => KJi(t.get(ll), "agent")
}), Ir({
  id: cev,
  title: "Ask Mode",
  icon: "chat-bubble-question",
  glassCategory: "Mode",
  keywords: ["ask", "chat", "mode", "question"],
  f1: !0,
  run: t => KJi(t.get(ll), "chat")
}), Ir({
  id: iHl,
  title: "Debug Mode",
  icon: "bugbot",
  glassCategory: "Mode",
  keywords: ["debug", "mode", "troubleshoot", "fix", "error"],
  f1: !0,
  run: t => KJi(t.get(ll), "debug")
}), Ir({
  id: dev,
  title: "Multitask Mode",
  icon: "circles",
  glassCategory: "Mode",
  keywords: ["multitask", "mode", "parallel", "tasks"],
  f1: !0,
  run: t => {
    KJi(t.get(ll), "multitask");
  }
}), Ir({
  id: hev,
  title: "Cycle Mode",
  icon: "refresh",
  glassCategory: "Mode",
  keywords: ["cycle", "mode", "switch", "next", "toggle"],
  f1: !1,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: 250,
    primary: dt.Shift | Xe.Tab,
    when: ft.and(YXt.negate(), dye, Vys.negate())
  },
  run: t => {
    t.get(ll).emit({
      type: "cycleModeRequested"
    });
  }
}), E(), Oa(), ss(), A_(), S6s(), Vze(), ul(), i1(), oS(), bs(), Yy(), Bh(), IR(), Av(), dEe(), Dw(), s0(), ire(), Bm();
var pLt = 250;
function MRx(t) {
  return t.slice(17);
}
Ir({
  id: s$l,
  title: "Open Folder",
  icon: "folder-open",
  glassCategory: "Workspace",
  keywords: ["folder", "project"],
  f1: !0,
  menu: {
    column: Nt.MenubarFileMenu,
    group: "1_new",
    order: 2,
    title: "Open Folder"
  },
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: pLt,
    primary: dt.CtrlCmd | Xe.KeyO
  },
  run: t => t.get(ll).emit({
    type: "openFolderRequested"
  })
}), Ir({
  id: I$l,
  title: "Open Workspace",
  icon: "folder",
  glassCategory: "Workspace",
  f1: {
    when: D9e.negate()
  },
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: pLt,
    primary: dt.CtrlCmd | Xe.Period
  },
  run: t => t.get(ll).emit({
    type: "openProjectSelectorRequested"
  })
}), Ir({
  id: x$l,
  title: "Open Instance Selector",
  icon: "server",
  glassCategory: "Workspace",
  keywords: ["environment", "instance", "ssh", "local", "cloud"],
  f1: !1,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: pLt,
    primary: dt.CtrlCmd | dt.Shift | Xe.Period
  },
  run: t => t.get(ll).emit({
    type: "openInstanceSelectorRequested"
  })
}), Ir({
  id: mJg,
  title: "Cycle Instance Selector",
  icon: "server",
  f1: !1,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: pLt,
    primary: dt.CtrlCmd | Xe.Semicolon
  },
  run: t => t.get(ll).emit({
    type: "cycleInstanceSelectorRequested"
  })
}), Ir({
  id: A$l,
  title: "Open Branch Selector",
  icon: "git-branch",
  glassCategory: "Workspace",
  keywords: ["branch", "git", "base branch"],
  f1: !1,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: pLt,
    primary: dt.CtrlCmd | dt.Alt | Xe.Period
  },
  run: t => t.get(ll).emit({
    type: "openBranchSelectorRequested"
  })
}), Ir({
  id: aJg,
  title: "Open Customize",
  icon: "extensions",
  glassCategory: "View",
  keywords: ["customize", "marketplace", "extensions", "plugins", "store"],
  f1: !0,
  run: t => t.get(ll).emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "marketplace"
    }
  })
});
for (const t of y2n) Ir({
  id: MRx(t.commandId),
  title: t.label,
  icon: "extensions",
  glassCategory: "View",
  keywords: t.keywords,
  f1: !0,
  run: e => e.get(ll).emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "marketplace",
      customizeNavigation: {
        view: t.view,
        recordNavigation: !1
      }
    }
  })
});
Ir({
  id: lJg,
  title: "Focus Customize Search",
  icon: "search",
  glassCategory: "View",
  keywords: ["customize", "marketplace", "search", "find"],
  f1: {
    when: Dxt
  },
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: pLt,
    primary: dt.CtrlCmd | Xe.KeyF,
    when: Dxt
  },
  run: t => t.get(Y_).requestFocusCustomizeSearch()
}), Ir({
  id: T$l,
  title: "Close Customize",
  icon: "close",
  glassCategory: "View",
  keywords: ["customize", "marketplace", "escape", "dismiss", "back"],
  f1: !1,
  hidden: !0,
  keybindingCategory: Sa.GENERAL,
  keybinding: [{
    weight: pLt + 5,
    primary: Xe.Escape,
    when: ft.and(Dxt, uW.toNegated())
  }, {
    weight: pLt + 5,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: Dxt
  }],
  run: t => {
    t.get(ll).emit({
      type: "closeConfigurationRequested"
    });
  }
}), Ir({
  id: YZg,
  title: "Apply IDE Workspace Handoff",
  icon: "folder",
  hidden: !0,
  f1: !1,
  run: (t, e) => {
    const n = aQv(e?.workspaceIdentifier);
    if (!n) return;
    const i = t.get(Pr).checkFeatureGate("glass_remember_new_agent_environment_selection", {
      disableExposureLog: !0
    });
    sQv({
      workspaceIdentifier: n
    }, {
      setPreferredWorkspaceIdentifier: r => t.get($me).setPreferredWorkspaceIdentifier(r),
      seedDraftWorkspaceTarget: i ? r => t.get(oa).updateDraftHeader(uh, {
        type: "existing",
        environment: r
      }) : void 0,
      addWorkspaceProject: r => t.get(LP).addProject({
        type: "workspace",
        id: `workspace:${r.id}`,
        workspaceIdentifier: r,
        name: RF(r),
        remoteAuthority: hKt(r)
      })
    });
  }
}), E(), Oa(), s0(), A_(), zx(), IR(), Av(), Bm(), Dw();
var lZb = ft.has(f_l),
  kno = ft.and(lZb, gRl),
  wno = 250;
Ir({
  id: cJg,
  title: "Open Automations",
  icon: "robot",
  glassCategory: "View",
  keywords: ["automations", "agents", "workflows"],
  f1: {
    when: lZb
  },
  keybindingCategory: Sa.GENERAL,
  run: t => t.get(ll).emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "automations"
    }
  })
}), Ir({
  id: uJg,
  title: "Save Automation",
  icon: "check",
  glassCategory: "View",
  keywords: ["automations", "save"],
  f1: !1,
  hidden: !0,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: wno + 6,
    primary: dt.CtrlCmd | Xe.KeyS,
    when: ft.and(kno, vRl)
  },
  run: t => t.get(ll).emit({
    type: "automationsSaveRequested"
  })
}), Ir({
  id: dJg,
  title: "Back From Automation",
  icon: "arrow-left",
  glassCategory: "View",
  keywords: ["automations", "back", "escape"],
  f1: !1,
  hidden: !0,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.GENERAL,
  keybinding: {
    weight: wno + 6,
    primary: Xe.Escape,
    when: ft.and(kno, KDi, uW.toNegated())
  },
  run: t => t.get(ll).emit({
    type: "automationsBackRequested"
  })
}), Ir({
  id: E$l,
  title: "Close Automations",
  icon: "close",
  glassCategory: "View",
  keywords: ["automations", "escape", "dismiss", "close"],
  f1: !1,
  hidden: !0,
  scope: wl.EMPTY_WORKSPACE,
  keybindingCategory: Sa.GENERAL,
  keybinding: [{
    weight: wno + 5,
    primary: Xe.Escape,
    when: ft.and(kno, KDi.toNegated(), uW.toNegated())
  }, {
    weight: wno + 5,
    primary: dt.CtrlCmd | Xe.KeyW,
    when: kno
  }],
  run: t => t.get(ll).emit({
    type: "closeConfigurationRequested"
  })
}), E(), Oa(), s0(), ex(), IR(), Av(), Bm(), E(), Hl(), ul(), OM(), gv();
async function DRx(t, e) {
  const n = t.get(no),
    i = t.get(Jp).getActiveAgentId();
  if (i) {
    const r = Lt0(t.get(oa), i, async s => (await e(s), !0));
    if (r !== void 0) {
      await r;
      return;
    }
  }
  await e(n.selectedComposerHandle ?? n.getHandleIfLoaded(n.resolveComposerIdToSelected(n.selectedComposerId)));
}
var Tlu = 250,
  Elu = is.focusInAny.negate(),
  Ilu = jVe,
  xlu = YXt.negate(),
  cZb = ft.has("composerShellToolPendingKeybindingsActive");
function Alu(t, e) {
  DRx(t, n => rXs(t, e, n));
}
Ir({
  id: eWl,
  title: "Approve Pending Shell Tool",
  icon: "play",
  glassCategory: "Agent",
  keywords: ["approve", "run", "shell", "tool", "terminal"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: Tlu,
    primary: Xe.Enter,
    when: ft.and(Elu, Ilu, xlu, cZb)
  },
  run: t => {
    Alu(t, "run");
  }
}), Ir({
  id: tWl,
  title: "Approve Pending Shell Tool and Allowlist",
  icon: "check",
  glassCategory: "Agent",
  keywords: ["approve", "allowlist", "shell", "tool", "terminal"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: Tlu,
    primary: dt.Shift | Xe.Enter,
    when: ft.and(Elu, Ilu, xlu, ft.has("composerShellToolAllowlistShortcutActive"))
  },
  run: t => {
    Alu(t, "allowlist");
  }
}), Ir({
  id: Jtv,
  title: "Skip Pending Shell Tool",
  icon: "close",
  glassCategory: "Agent",
  keywords: ["skip", "reject", "shell", "tool", "terminal", "escape"],
  f1: !1,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: {
    weight: Tlu,
    primary: Xe.Escape,
    when: ft.and(Elu, Ilu, xlu, cZb)
  },
  run: t => {
    Alu(t, "skip");
  }
}), E(), _a(), Ng(), qn(), fo(), Oa(), Sn(), A0(), hf(), hCt(), ss(), A_(), NT(), wu(), xct(), ug(), zx(), jIt(), F4(), Zie(), sRt(), TEs(), zNi(), R6n(), ex(), ul(), Eie(), $ze(), ume(), gv(), uXl(), Ss(), Rs(), x2(), bs(), zd(), O1_(), F_(), IR(), Av(), LNs(), S1(), Dp(), Dw(), KO(), s0(), Ntn(), mMt(), fme(), my_(), ree(), kce(), ux(), ax(), ytn(), Oie(), Cu(), xc(), dy(), p8i(), fu(), rx(), dx(), Sd(), $xt(), l_(), $q_(), ptc(), E(), Oa(), s0();
var uZb = dt.Alt,
  dZb = dt.WinCtrl,
  NRx = dt.CtrlCmd | dt.Alt,
  LRx = dt.Shift | dt.Alt;
function hZb(t, e) {
  const n = t?.(e) ?? [];
  return n.length > 0 ? [...n] : void 0;
}
function j7(t) {
  const e = hZb(t.secondary, uZb),
    n = hZb(t.secondary, dZb),
    i = {
      weight: t.weight,
      primary: t.primary(uZb),
      ...(e ? {
        secondary: e
      } : {}),
      mac: {
        primary: t.primary(dZb),
        ...(n ? {
          secondary: n
        } : {})
      },
      when: t.when,
      availableWhen: t.availableWhen
    };
  if (t.suppressBackwardCompatibility) return [i];
  const r = {
    weight: t.weight,
    primary: t.primary(NRx),
    mac: {
      primary: t.primary(LRx)
    },
    when: t.when,
    availableWhen: ft.false()
  };
  return [i, r];
}
W4i(), Mee(), RR(), DX(), R8s(), Fb(), mm(), Yn(), E(), DX();
function ORx(t) {
  const e = t.registeredOwnerAgentId ?? (t.existingTabProps === void 0 ? void 0 : $le(t.existingTabProps)),
    n = t.visibleRequestedAgentId !== void 0,
    i = e !== void 0 && n ? t.visibleRequestedAgentId : e;
  return {
    ownerAgentId: e,
    targetAgentId: i,
    shouldActivate: n || i === void 0 || i === t.activeAgentId
  };
}
E();
function FRx({
  panelDisallowed: t,
  panelVisible: e,
  targetTabActive: n,
  showPanel: i,
  activateTarget: r,
  whenTargetAlreadyActive: s
}) {
  if (!t) {
    if (e && n) {
      s?.();
      return;
    }
    i(), r();
  }
}
Bm(), E(), W5n();
function BRx(t, e, n = !1) {
  if (n && e.url !== void 0) {
    const s = t.focusBrowserTabForUrl({
      url: e.url,
      ownerAgentId: e.ownerAgentId
    });
    if (s !== void 0) return CLs(s, {
      showHint: !0,
      source: "context_menu"
    }), !0;
  }
  const i = e.browserId ?? `glass-browser-${crypto.randomUUID()}`;
  CLs(i, {
    showHint: !0,
    source: "context_menu"
  });
  let r = !1;
  try {
    return r = t.createBrowserTab({
      ...e,
      browserId: i
    }), r;
  } finally {
    r || zHv(i);
  }
}
E(), Da(), A0(), lf(), iqt(), hCt(), Dp(), Dw(), mMt(), E(), Ve(), Un(), kt(), gv();
var pZb = Qn("glassFileEditorFindStateService"),
  URx = "",
  Rlu = class extends at {
    constructor(t) {
      super(), this._activeAgentService = t, this._sharedByAgent = new Map(), this._tracked = this._register(new ua());
    }
    getSharedState() {
      return this._sharedByAgent.get(this._activeAgentKey()) ?? {};
    }
    track(t, e) {
      if (this._tracked.has(t)) return;
      const n = new Pt(),
        i = e.getState();
      n.add(i.onFindReplaceStateChange(r => {
        (r.searchString || r.replaceString || r.isRegex || r.wholeWord || r.matchCase || r.preserveCase) && this._capture(i);
      })), n.add(t.onDidDispose(() => this._tracked.deleteAndDispose(t))), this._tracked.set(t, n);
    }
    _activeAgentKey() {
      return this._activeAgentService.getActiveAgentId() ?? URx;
    }
    _capture(t) {
      this._sharedByAgent.set(this._activeAgentKey(), {
        searchString: t.searchString,
        replaceString: t.replaceString,
        isRegex: t.isRegex,
        wholeWord: t.wholeWord,
        matchCase: t.matchCase,
        preserveCase: t.preserveCase
      });
    }
  };
Rlu = Ae([F(0, Jp)], Rlu), Cn(pZb, Rlu, 1), rx(), dx(), l_();
function jRx(t, e) {
  const n = t.get(Xu),
    i = t.get(p3e),
    r = n.getFocusedCodeEditor();
  if (r) {
    const a = i.getHandle(e)?.getEditorControl();
    if (!a) return;
    if (Z1(a) && r === a) return r;
    if (Gj(a)) {
      const l = a.getOriginalEditor(),
        c = a.getModifiedEditor();
      if (r === l || r === c) return r;
    }
  }
  const s = i.getHandle(e);
  if (s) return hO(s.getEditorControl()) ?? void 0;
}
function $Rx(t) {
  const e = t.get(dh),
    n = t.get(iu),
    i = t.get(pZb),
    r = e.getActiveTabId();
  if (!r || e.manager.getTab({
    groupId: Ds,
    tabId: r
  })?.kind !== Ot.File) return;
  const o = t.get(p3e).getHandle(r);
  if (!o) return;
  if (o.markdownWysiwygSurface.isPreviewAvailableForFind()) {
    o.focus(), t.get(ll).emit({
      type: "markdownPreviewFindRequested"
    });
    return;
  }
  o.focus();
  const a = jRx(t, r);
  if (!a) return;
  const l = DB.get(a);
  if (!l) {
    n.executeCommand(NC.StartFindAction);
    return;
  }
  i.track(a, l);
  const c = i.getSharedState(),
    u = (c.searchString?.length ?? 0) > 0,
    d = a.getOption(43),
    h = d.seedSearchStringFromSelection !== "never" ? "single" : "none",
    p = u ? !0 : d.seedSearchStringFromSelection === "selection",
    f = c.isRegex ?? l.getState().isRegex,
    g = h === "single" ? f0i(a, "single", p) : null;
  let _;
  g ? _ = f ? NI(g) : g : _ = c.searchString, a.layout(), l.start({
    forceRevealReplace: !1,
    seedSearchStringFromSelection: "none",
    seedSearchStringFromNonEmptySelection: !1,
    seedSearchStringFromGlobalClipboard: d.globalFindClipboard,
    shouldFocus: 1,
    shouldAnimate: !0,
    updateSearchScope: !1,
    loop: d.loop
  }, {
    ...c,
    searchString: _
  });
}
E(), A0(), Dp(), mMt(), rx(), dx(), l_(), Bm();
var HRx = [1, 2, 3, 4],
  WRx = [{
    id: IJg,
    title: "Fold",
    icon: "chevron-right",
    keywords: ["fold", "collapse", "code", "region"],
    monacoCommandId: "editor.fold"
  }, {
    id: xJg,
    title: "Unfold",
    icon: "chevron-down",
    keywords: ["unfold", "expand", "code", "region"],
    monacoCommandId: "editor.unfold"
  }, {
    id: AJg,
    title: "Fold Recursively",
    icon: "chevron-right",
    keywords: ["fold", "recursively", "collapse", "code", "region"],
    monacoCommandId: "editor.foldRecursively"
  }, {
    id: RJg,
    title: "Unfold Recursively",
    icon: "chevron-down",
    keywords: ["unfold", "recursively", "expand", "code", "region"],
    monacoCommandId: "editor.unfoldRecursively"
  }, {
    id: PJg,
    title: "Fold All",
    icon: "chevron-right",
    keywords: ["fold", "all", "collapse", "code", "region"],
    monacoCommandId: "editor.foldAll"
  }, {
    id: MJg,
    title: "Unfold All",
    icon: "chevron-down",
    keywords: ["unfold", "all", "expand", "code", "region"],
    monacoCommandId: "editor.unfoldAll"
  }, ...HRx.map(t => ({
    id: `${DJg}${t}`,
    title: `Fold Level ${t}`,
    icon: "chevron-right",
    keywords: ["fold", "level", String(t), "collapse", "code"],
    monacoCommandId: `editor.foldLevel${t}`
  }))];
function GRx(t, e) {
  const n = t.get(dh),
    i = n.getActiveTabId();
  if (!i || n.manager.getTab({
    groupId: Ds,
    tabId: i
  })?.kind !== Ot.File) return;
  const s = t.get(p3e).getHandle(i);
  if (!s) return;
  const o = s.getSnapshot();
  o.currentFilePath === void 0 || o.isLoading || o.error !== void 0 || o.largeFileGate !== void 0 || s.isEditorOverlayActive || !hO(s.getEditorControl())?.getModel() || (s.focus(), t.get(iu).executeCommand(e));
}
E(), A0(), Bf(), rqt(), Dp(), mMt(), xc(), rx(), dx(), l_();
function qRx(t) {
  const e = t.get(dh),
    n = e.getActiveTabId();
  if (!n || e.manager.getTab({
    groupId: Ds,
    tabId: n
  })?.kind !== Ot.File) return;
  const r = t.get(p3e).getHandle(n);
  if (!r) return;
  const s = r.getSnapshot();
  if (s.currentFilePath === void 0 || s.isLoading || s.error !== void 0 || s.largeFileGate !== void 0 || r.isEditorOverlayActive) return;
  const o = hO(r.getEditorControl());
  if (!o?.hasModel() || o.getOption(96)) return;
  const a = o.getModel(),
    l = t.get(Dd);
  if (g0i(l.documentFormattingEditProvider, l.documentRangeFormattingEditProvider, a).length === 0) {
    t.get(el).notify({
      severity: ii.Info,
      message: `No formatter available for '${a.getLanguageId()}' files.`
    });
    return;
  }
  r.focus(), t.get(iu).executeCommand("editor.action.formatDocument");
}
E(), qn(), A0(), Dp(), mMt(), rx(), dx(), l_();
function zRx() {
  const t = Y0();
  return t !== null && (g7t(t) || ant(t)) ? (t.select(), !0) : !1;
}
function VRx(t) {
  if (zRx()) return;
  const e = t.get(dh),
    n = e.getActiveTabId();
  if (!n || e.manager.getTab({
    groupId: Ds,
    tabId: n
  })?.kind !== Ot.File) return;
  const r = t.get(p3e).getHandle(n);
  if (!r) return;
  const s = r.getSnapshot();
  if (!(s.currentFilePath === void 0 || s.isLoading || s.error !== void 0 || s.largeFileGate !== void 0 || s.imageDataUrl !== void 0)) {
    if (r.isEditorOverlayActive) {
      r.selectAllInEditorOverlay();
      return;
    }
    hO(r.getEditorControl())?.getModel() && (r.focus(), t.get(iu).executeCommand("editor.action.selectAll"));
  }
}
E(), xc();
var KRx = "Cannot save while this file is read-only";
function YRx(t, e) {
  return !t.handled || t.reason !== "read-only" ? !1 : (e.notify({
    severity: ii.Warning,
    message: KRx
  }), !0);
}
CTc(), Fq_(), E(), zo(), Ng(), Xn(), qt(), Ve(), ul(), ZB(), p5n(), Mlc(), NBi(), Oie(), dx();
var XRx = Ge.object({
  section: Ge.enum(joc).optional(),
  taskId: Ge.string().optional(),
  agentId: Ge.string().optional()
}).optional();
function QRx(t, e) {
  const n = XRx.safeParse(e);
  if (!n.success) return !1;
  const i = t.get(Mw);
  if (i.getSnapshot().editorPanelDisallowed) return !0;
  i.setEditorPanelVisibility({
    source: "local-user-intent",
    visible: !0
  }), t.get(dh).activateApp("project", {
    activation: "user",
    placement: "first",
    projectSection: n.data?.section ?? "notes"
  });
  const r = n.data?.taskId,
    s = n.data?.agentId;
  return r !== void 0 && s !== void 0 && ajv({
    agentId: mZb(t, s),
    taskId: r
  }), !0;
}
function mZb(t, e) {
  const n = t.get(oa);
  return bxi({
    parentAgentId: e,
    getAgentHeader: i => n.getAgentHeader(i),
    isStop: (i, r) => jf(r)
  }) ?? e;
}
var ZRx = Ge.object({
    agentId: Ge.string(),
    taskId: Ge.string()
  }),
  JRx = 3e3;
async function e2x(t, e, n = JRx) {
  const i = ZRx.safeParse(e);
  if (!i.success) return;
  const r = mZb(t, i.data.agentId),
    s = await t2x(t.get(B2t), {
      agentId: r,
      isDraftAgent: !1,
      isProjectStore: !0
    }, n),
    o = s === void 0 ? void 0 : Yot(s),
    a = o?.format === "document" ? o.tasks.find(l => l.id === i.data.taskId) : void 0;
  return a === void 0 ? void 0 : {
    projectAgentId: r,
    task: {
      id: a.id,
      title: a.title,
      status: {
        icon: a.status.icon
      }
    }
  };
}
async function t2x(t, e, n) {
  const i = () => {
      const s = t.get(e)?.file?.content;
      return s?.kind === "ready" ? s.text : void 0;
    },
    r = new Pt();
  try {
    return r.add(t.retain(e)), r.add(t.poll(e)), i() === void 0 && (await Xd(sn.toPromise(sn.filter(t.onDidChange, () => i() !== void 0), r), n)), i();
  } finally {
    r.dispose();
  }
}
VPs(), E(), s0(), Av();
var n2x = ft.and(N9e, Yys.negate(), KXt);
function Plu() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
var i2x = Ge.object({
    url: Ge.string().optional(),
    focusOmnibar: Ge.boolean().optional(),
    preserveFocus: Ge.boolean().optional(),
    inactive: Ge.boolean().optional(),
    browserId: Ge.string().optional(),
    transient: Ge.boolean().optional(),
    agentId: Ge.string().optional(),
    agentControlled: Ge.boolean().optional(),
    reveal: Ge.boolean().optional(),
    designMode: Ge.boolean().optional(),
    reuseExistingUrlTab: Ge.literal(!0).optional()
  }),
  r2x = Ge.object({
    url: Ge.string()
  }),
  fZb = Ge.object({
    startLineNumber: Ge.number().int().min(1),
    startColumn: Ge.number().int().min(1),
    endLineNumber: Ge.number().int().min(1),
    endColumn: Ge.number().int().min(1)
  }).strict(),
  s2x = Ge.object({
    uri: Ge.object({
      scheme: Ge.string(),
      authority: Ge.string().optional(),
      path: Ge.string().optional(),
      query: Ge.string().optional(),
      fragment: Ge.string().optional()
    }),
    verifiedFile: Ge.boolean().optional(),
    missingFile: Ge.boolean().optional(),
    selection: fZb.optional(),
    openEditorPanelFullscreen: Ge.boolean().optional(),
    splitRightInFullscreen: Ge.boolean().optional(),
    pathOwnerAgentId: Ge.string().min(1).optional()
  }).strict(),
  o2x = Ge.object({
    path: Ge.string().min(1),
    selection: fZb.optional(),
    openEditorPanelFullscreen: Ge.boolean().optional(),
    splitRightInFullscreen: Ge.boolean().optional(),
    pathOwnerAgentId: Ge.string().min(1).optional()
  }).strict(),
  gZb = Ge.union([s2x, o2x]);
function vZb(t) {
  return "uri" in t ? {
    uri: st.from(t.uri, !0),
    verifiedFile: t.verifiedFile,
    missingFile: t.missingFile,
    selection: t.selection,
    openEditorPanelFullscreen: t.openEditorPanelFullscreen,
    splitRightInFullscreen: t.splitRightInFullscreen,
    pathOwnerAgentId: t.pathOwnerAgentId
  } : {
    path: t.path,
    selection: t.selection,
    openEditorPanelFullscreen: t.openEditorPanelFullscreen,
    splitRightInFullscreen: t.splitRightInFullscreen,
    pathOwnerAgentId: t.pathOwnerAgentId
  };
}
var a2x = Ge.object({
    sourceUriString: Ge.string().min(1),
    targetUriString: Ge.string().min(1)
  }).strict(),
  l2x = Ge.object({
    path: Ge.string().min(1)
  }).strict(),
  _Zb = Ge.object({
    scheme: Ge.string(),
    authority: Ge.string().optional(),
    path: Ge.string(),
    query: Ge.string().optional(),
    fragment: Ge.string().optional(),
    external: Ge.string().optional(),
    fsPath: Ge.string().optional()
  }).passthrough(),
  c2x = Ge.discriminatedUnion("case", [Ge.object({
    case: Ge.literal("codeSelection"),
    uri: _Zb
  }).passthrough(), Ge.object({
    case: Ge.literal("fileSelection"),
    uri: _Zb
  }).passthrough()]),
  u2x = Ge.object({
    id: Ge.string(),
    uuid: Ge.string().optional(),
    label: Ge.string().optional(),
    rawText: Ge.string().optional(),
    mentionType: Ge.string().optional(),
    secondaryText: Ge.string().optional(),
    payload: c2x
  }).passthrough(),
  d2x = Ge.object({
    mentions: Ge.array(u2x).optional()
  }).strict(),
  gp = 250;
function YJi(t) {
  Ir(t), Ir({
    ...t,
    id: `${t.id}WithoutAgentWorkspace`,
    f1: !1,
    hidden: !0,
    scope: wl.EMPTY_WORKSPACE
  });
}
function Cno(t, e) {
  t.get(ll).emit({
    type: e === 1 ? "workspaceSearchNextResultRequested" : "workspaceSearchPreviousResultRequested"
  });
}
function Tno(t, e) {
  t.get(ll).emit({
    type: e
  });
}
Ga.registerCommandAndKeybindingRule({
  id: "search.action.focusNextSearchResult",
  weight: gp,
  primary: Xe.F4,
  when: ft.and(N9e, yI.HasSearchResults),
  handler: t => {
    Cno(t, 1);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "search.action.focusPreviousSearchResult",
  weight: gp,
  primary: dt.Shift | Xe.F4,
  when: ft.and(N9e, yI.HasSearchResults),
  handler: t => {
    Cno(t, -1);
  }
});
var Mlu = ft.and(N9e, Yys.negate(), ft.or(MX.negate(), KXt));
Ga.registerCommandAndKeybindingRule({
  id: "toggleSearchCaseSensitive",
  weight: gp,
  when: Mlu,
  ...kEn,
  handler: t => {
    Tno(t, "workspaceSearchToggleCaseSensitiveRequested");
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "toggleSearchWholeWord",
  weight: gp,
  when: Mlu,
  ...wEn,
  handler: t => {
    Tno(t, "workspaceSearchToggleWholeWordRequested");
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "toggleSearchRegex",
  weight: gp,
  when: Mlu,
  ...CEn,
  handler: t => {
    Tno(t, "workspaceSearchToggleRegexRequested");
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "toggleSearchPreserveCase",
  weight: gp,
  when: n2x,
  ...TEn,
  handler: t => {
    Tno(t, "workspaceSearchTogglePreserveCaseRequested");
  }
}), Ir({
  id: Btv,
  title: "Next Search Result",
  icon: "arrow-down",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp,
    primary: Xe.F4,
    when: ft.and(N9e, yI.HasSearchResults)
  },
  run: t => {
    Cno(t, 1);
  }
}), Ir({
  id: Utv,
  title: "Previous Search Result",
  icon: "arrow-up",
  glassCategory: "View",
  f1: !1,
  hidden: !0,
  keybindingCategory: Sa.FILE,
  keybinding: {
    weight: gp,
    primary: dt.Shift | Xe.F4,
    when: ft.and(N9e, yI.HasSearchResults)
  },
  run: t => {
    Cno(t, -1);
  }
});
var bZb = [dt.CtrlCmd | dt.Alt | Xe.BracketRight, dt.CtrlCmd | dt.Alt | Xe.RightArrow],
  yZb = [dt.CtrlCmd | dt.Alt | Xe.BracketLeft, dt.CtrlCmd | dt.Alt | Xe.LeftArrow];
function h2x(t, e) {
  if (t === void 0) return;
  const n = d2x.safeParse(t);
  return !n.success || n.data.mentions === void 0 ? [] : n.data.mentions.filter(i => {
    const r = st.revive(i.payload.uri);
    return !e.shouldBlockUriFromReading(r);
  });
}
function p2x(t) {
  return AQb(t);
}
function Eno(t, e) {
  if (e) {
    t.setEditorPanelVisibilityForAgent(e, !0);
    return;
  }
  t.setEditorPanelVisibility({
    source: "local-user-intent",
    visible: !0
  });
}
function m2x(t) {
  if (t === void 0 || typeof t != "object" || t === null) return;
  const {
    scope: e,
    agentId: n,
    filePath: i
  } = t;
  if (e === "lastTurn") return (n === void 0 || typeof n == "string") && (i === void 0 || typeof i == "string") ? {
    scope: e,
    ...(n ? {
      agentId: n
    } : {}),
    ...(i ? {
      filePath: i
    } : {})
  } : void 0;
  if (n === void 0 && i === void 0 && (e === void 0 || e === "unstaged" || e === "staged" || e === "committed")) return e === void 0 ? {} : {
    scope: e
  };
}
function XJi({
  layoutService: t,
  tabPersistenceService: e,
  activate: n,
  whenTargetAlreadyActive: i,
  ...r
}) {
  const s = t.getSnapshot(),
    o = e.getActiveTabId();
  let a = !1;
  r.tabId !== void 0 ? a = o === r.tabId : o && (a = e.manager.getTab({
    groupId: Ds,
    tabId: o
  })?.kind === r.tabKind), FRx({
    panelDisallowed: s.editorPanelDisallowed,
    panelVisible: s.editorPanelVisible,
    targetTabActive: a,
    showPanel: () => {
      t.setEditorPanelVisibility({
        source: "local-user-intent",
        visible: !0
      });
    },
    activateTarget: n,
    whenTargetAlreadyActive: i
  });
}
function SZb(t) {
  const e = t.get(dh),
    n = e.getActiveTabId();
  if (!n) return;
  const i = e.manager.getTab({
    groupId: Ds,
    tabId: n
  });
  if (i?.kind !== Ot.File) return;
  const r = i.props.filePath;
  return r ? st.parse(r) : void 0;
}
async function kZb(t, e) {
  const n = SZb(t);
  n && (await _kc({
    resource: n,
    relative: e,
    clipboardService: t.get(Sb),
    configurationService: t.get(bL),
    labelService: t.get(mPt)
  }));
}