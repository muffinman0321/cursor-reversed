async function orI(t, e) {
  const n = t.get(Zr),
    i = t.get(r0),
    r = t.get(kr),
    s = t.get(Vr),
    o = t.get($r),
    a = t.get(SR),
    l = e.name,
    c = e.content,
    u = e.correlationId ?? crypto.randomUUID();
  n.trackEvent("deeplink.opened", {
    type: "rule",
    correlationId: u,
    ruleName: l,
    ruleLength: c.length
  });
  const d = r.getWorkspace(),
    h = d.folders.length > 0,
    p = h ? `Add to ${d.folders[0].name}` : "Add to Project";
  let f = !1,
    g = !1;
  try {
    const w = [s.exists(a.getRuleUri(l, !0))];
    h && w.unshift(s.exists(a.getRuleUri(l, !1)));
    const T = await Promise.all(w);
    h ? (f = T[0], g = T[1]) : g = T[0];
  } catch {}
  const _ = f || g,
    b = [{
      message: _ ? `This will override the existing rule "${l}"` : `This will create a new rule "${l}"`
    }, {
      message: c,
      className: Vci
    }, {
      message: "Review this rule content carefully before proceeding",
      type: "callout",
      icon: yt.warningTwo,
      iconColor: "var(--vscode-editorWarning-foreground)"
    }],
    y = await i.openDialog({
      title: _ ? "Override Custom Rule" : "Create Custom Rule",
      message: b,
      width: "min(520px, calc(100vw - 64px))",
      dialogClass: "pretty-dialog-modal--no-top-margin",
      dialogParentClass: "pretty-dialog-parent--center",
      primaryButton: h ? {
        id: "install-project",
        label: p
      } : {
        id: "install-home",
        label: "Add to Home"
      },
      extraButtons: h ? [{
        id: "install-home",
        label: "Add to Home",
        type: "secondary"
      }] : [],
      cancelButton: {
        id: "cancel",
        label: "Decline"
      }
    });
  if (y === "cancel") {
    n.trackEvent("deeplink.declined", {
      type: "rule",
      correlationId: u,
      ruleName: l
    });
    return;
  }
  const S = y === "install-home" ? "home" : "project",
    k = y === "install-home";
  n.trackEvent("deeplink.accepted", {
    type: "rule",
    correlationId: u,
    ruleName: l,
    ruleLength: c.length,
    location: S
  });
  try {
    const w = await a.createRule(l, c, k);
    o.notify({
      severity: ii.Info,
      message: `Rule '${l}' created successfully in ${S} rules directory: ${w.fsPath}`
    });
  } catch (w) {
    const T = w instanceof Error ? w.message : String(w);
    n.trackEvent("deeplink.error", {
      type: "rule",
      correlationId: u,
      errorType: "file_system_error",
      errorMessage: T,
      ruleName: l
    }), o.error(`Failed to create rule: ${T}`);
  }
}
us.registerCommand("deeplink.rule.create", orI);
var arI = class extends ln {
  constructor() {
    super({
      id: "composer.toggleSandboxDebugLogging",
      title: {
        value: "Toggle Sandbox Debug Logging",
        original: "Toggle Sandbox Debug Logging"
      },
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(yi),
      n = t.get($r),
      i = t.get(oc),
      r = t.get(Vr),
      s = t.get(oy),
      o = Lh(e, "sandboxDebugOutputDir");
    if (o && o !== "") gg(e, "sandboxDebugOutputDir", ""), n.info("Sandbox debug logging disabled");else {
      const a = s.logsHome,
        l = st.joinPath(a, "cursor-sandbox-debug"),
        c = l.fsPath;
      try {
        (await r.exists(l)) || (await r.createFolder(l));
      } catch (u) {
        n.error(`Failed to create debug directory: ${u instanceof Error ? u.message : String(u)}`);
        return;
      }
      gg(e, "sandboxDebugOutputDir", c), n.notify({
        severity: ii.Info,
        message: "Sandbox debug logging enabled",
        actions: {
          primary: [{
            id: "open-debug-dir",
            label: "Open Debug Directory",
            tooltip: "Open Debug Directory",
            class: void 0,
            enabled: !0,
            run: () => (i.open(st.file(c), {
              openExternal: !0
            }), Promise.resolve())
          }]
        }
      });
    }
  }
};
Ht(arI);
var AAb = class Sfy extends ln {
  constructor() {
    super({
      id: Sfy.ID,
      title: {
        value: "Toggle Voice Mode",
        original: "Toggle Voice Mode"
      },
      category: Zi.Cursor,
      f1: !0,
      precondition: BA.negate(),
      keybinding: {
        primary: dt.CtrlCmd | dt.Shift | Xe.Space,
        weight: 201,
        when: ft.and(BA.negate(), ft.not("terminalFocus"))
      }
    });
  }
  async run(e) {
    if (e.get(Dr).getContextKeyValue(BA.key)) return;
    const i = e.get(oCe),
      r = e.get(Uy),
      s = e.get(no),
      o = i.getState();
    if (o.status === "idle" || o.status === "error") {
      const a = s.selectedComposerId;
      r.isShowing(a) || (await r.showAndFocus(a, {
        skipFocus: !0
      })), await i.start(mNg({
        composerId: a,
        bubbleId: s.getComposerDataIfLoaded(a)?.lastFocusedBubbleId
      }));
    } else o.status === "recording" && (await i.stop());
  }
};
AAb.ID = g8a;
var lrI = AAb,
  RAb = class kfy extends ln {
    constructor() {
      super({
        id: kfy.ID,
        title: {
          value: "Cancel Voice Mode",
          original: "Cancel Voice Mode"
        },
        category: Zi.Cursor,
        f1: !1,
        keybinding: {
          when: ft.and(ft.or(ft.equals("activeEditor", DJt), ft.and(ft.equals("view", pD), ft.has("composerIsVisible"))), ft.has("voiceInputRecording")),
          primary: Xe.Escape,
          weight: 201
        }
      });
    }
    async run(e) {
      const n = e.get(oCe),
        i = n.getState().status;
      (i === "recording" || i === "processing") && (await n.cancel());
    }
  };
RAb.ID = "composer.cancelVoiceDictation";
var crI = RAb;
Ht(lrI), Ht(crI), us.registerCommand("cursor.browserAutomation.internal.captureScreenshot", async (t, e, n) => {
  const i = t.get(sr),
    s = t.get(QS).getView(e);
  if (!s) return {
    success: !1,
    error: "Browser view not found"
  };
  const o = await s.getWebContentsId();
  return o === void 0 || typeof o != "number" ? {
    success: !1,
    error: "Could not get webContentsId for browser view."
  } : await i.executeCommand("cursor.browserAutomation.captureWebviewScreenshot", o, n);
}), us.registerCommand("cursor.browserAutomation.internal.navigateWebview", async (t, e, n) => {
  const i = t.get(z4e),
    r = t.get(QS);
  try {
    const s = n.url,
      o = r.getView(e);
    return o ? (o.navigate(s), {
      success: !0,
      url: s
    }) : {
      success: !1,
      error: "Browser view not found"
    };
  } catch (s) {
    return {
      success: !1,
      error: s instanceof Error ? s.message : String(s)
    };
  }
});
var urI = class extends ln {
  constructor() {
    super({
      id: oQp,
      title: {
        value: "Find in Chat",
        original: "Find in Chat"
      },
      f1: !1,
      keybinding: {
        primary: dt.CtrlCmd | Xe.KeyF,
        weight: 200,
        when: ft.and(ft.has("composerFocused"), PTt.negate())
      }
    });
  }
  async run(t) {
    const e = t.get(Uy),
      i = t.get(no).selectedComposerId;
    i && e.revealFindWidget(i);
  }
};
Ht(urI);
var drI = class extends ln {
  constructor() {
    super({
      id: aQp,
      title: {
        value: "Close Find in Chat",
        original: "Close Find in Chat"
      },
      f1: !1,
      keybinding: {
        primary: Xe.Escape,
        weight: 200,
        when: PTt
      }
    });
  }
  async run(t) {
    const e = t.get(Uy),
      i = t.get(no).selectedComposerId;
    i && e.hideFindWidget(i);
  }
};
Ht(drI);
var hrI = class extends ln {
  constructor() {
    super({
      id: lQp,
      title: {
        value: "Find Next in Chat",
        original: "Find Next in Chat"
      },
      f1: !1,
      keybinding: [{
        primary: Xe.F3,
        weight: 200,
        when: PTt
      }, {
        primary: Xe.Enter,
        weight: 200,
        when: PTt
      }]
    });
  }
  async run(t) {
    const e = t.get(Uy),
      i = t.get(no).selectedComposerId;
    i && e.findNext(i);
  }
};
Ht(hrI);
var prI = class extends ln {
  constructor() {
    super({
      id: cQp,
      title: {
        value: "Find Previous in Chat",
        original: "Find Previous in Chat"
      },
      f1: !1,
      keybinding: [{
        primary: dt.Shift | Xe.F3,
        weight: 200,
        when: PTt
      }, {
        primary: dt.Shift | Xe.Enter,
        weight: 200,
        when: PTt
      }]
    });
  }
  async run(t) {
    const e = t.get(Uy),
      i = t.get(no).selectedComposerId;
    i && e.findPrevious(i);
  }
};
Ht(prI), E(), _a(), Xn(), Ve(), ss(), E();
var PAb = "cursor.desktopBridge.enabled";
function mrI(t) {
  return t.isBuilt ? t.featureGateEnabled && t.userEnabled : !0;
}
var dXs = "cursor.desktopBridge.rendererInvocationToken",
  frI = "bridgeInvocationToken",
  grI = "composer.desktopBridge.listThreads",
  vrI = "composer.desktopBridge.sendMessage",
  _rI = "Desktop bridge list invocation is not authorized",
  brI = class extends Error {
    constructor() {
      super(_rI), this.name = "DesktopBridgeListUnauthorizedError";
    }
  };
Xi(), wu(), er(), sa(), ul(), oS(), ao(), bs(), CF(), Hl(), PJ();
function MGc(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function MAb(t, e, n) {
  return mrI({
    isBuilt: t.isBuilt,
    featureGateEnabled: e.checkFeatureGate("desktop_bridge", {
      disableExposureLog: !0
    }),
    userEnabled: Lh(n, "desktopBridgeUserEnabled")
  });
}
var yrI = 750;
function cKi(t, e) {
  if (t.length !== e.length) return !1;
  let n = 0;
  for (let i = 0; i < t.length; i++) n |= t.charCodeAt(i) ^ e.charCodeAt(i);
  return n === 0;
}
async function SrI(t, e) {
  const n = t.get(dXs, -1);
  if (typeof n == "string" && cKi(n, e)) return n;
  const i = new Pt();
  try {
    const r = await Xd(new Promise(o => {
      i.add(t.onDidChangeValue(-1, dXs, i)(() => {
        const a = t.get(dXs, -1);
        typeof a == "string" && cKi(a, e) && o(a);
      }));
    }), yrI);
    if (typeof r == "string" && cKi(r, e)) return r;
    const s = t.get(dXs, -1);
    return typeof s == "string" && cKi(s, e) ? s : void 0;
  } finally {
    i.dispose();
  }
}
async function krI(t, e) {
  if (!MGc(e)) return !1;
  const n = e[frI];
  if (typeof n != "string" || n.length === 0) return !1;
  const i = await SrI(t, n);
  return typeof i == "string" && i.length > 0 && cKi(n, i);
}
async function DAb(t, e) {
  if ((await krI(e, t)) && !(!MGc(t) || typeof t.windowId != "number" || !Number.isInteger(t.windowId))) return {
    windowId: t.windowId
  };
}
async function wrI(t, e) {
  const n = await DAb(t, e);
  if (!n || !MGc(t)) return;
  const i = Ge1({
    type: "sendMessage",
    threadId: t.threadId,
    text: t.text,
    force: t.force
  });
  if (i?.type === "sendMessage") return {
    ...n,
    ...i
  };
}
function CrI(t) {
  switch (t) {
    case "local":
      return "local";
    case "cloud":
      return "cloud";
    case "draft":
      return "draft";
    case "claude-code":
      return "claude-code";
    default:
      return t;
  }
}
function TrI(t) {
  switch (t) {
    case "in_progress":
      return "running";
    case "needs_attention":
      return "idle";
    case "error":
      return "error";
    case "done":
      return "completed";
    default:
      return t;
  }
}
function ErI(t) {
  switch (t) {
    case "none":
      return "idle";
    case "generating":
      return "running";
    case "aborted":
      return "error";
    case "completed":
      return "completed";
    default:
      return t;
  }
}
function DGc(t, e) {
  t.error("[desktop bridge] Thread submission failed", e instanceof Error ? e.name : "Unknown error");
}
function IrI(t, e) {
  const n = [];
  for (const i of t) !DNo(i.id) || tTe(i.id) || n.push({
    id: i.id,
    title: i.name.value || "New Agent",
    source: CrI(i.source),
    status: TrI(i.status.value),
    lastUpdatedAt: i.lastUpdatedAt.value,
    windowId: e
  });
  return n.sort((i, r) => r.lastUpdatedAt - i.lastUpdatedAt).slice(0, NNo);
}
var xrI = class extends ln {
    constructor() {
      super({
        id: grI,
        title: {
          value: "List Desktop Bridge Threads",
          original: "List Desktop Bridge Threads"
        }
      });
    }
    async run(t, e) {
      const n = t.get(cs),
        i = t.get(Pr),
        r = t.get(yi);
      if (!MAb(n, i, r)) return [];
      const s = t.get(oa),
        o = t.get(no),
        a = await DAb(e, r);
      if (!a) throw new brI();
      const l = s.agents.value;
      if (n.isGlass || l.length > 0) return IrI(l, a.windowId);
      const c = [];
      for (const u of o.allComposersData.allComposers) {
        if (!DNo(u.composerId) || u.isDraft === !0 || tTe(u.composerId)) continue;
        const d = o.getHandleIfLoaded(u.composerId);
        c.push({
          id: u.composerId,
          title: u.name || "New Agent",
          source: u.createdFromBackgroundAgent?.bcId ? "cloud" : "local",
          status: d === void 0 ? "unknown" : ErI(d.data.status),
          lastUpdatedAt: u.lastUpdatedAt ?? u.createdAt,
          windowId: a.windowId
        });
      }
      return c.sort((u, d) => d.lastUpdatedAt - u.lastUpdatedAt).slice(0, NNo);
    }
  },
  ArI = class extends ln {
    constructor() {
      super({
        id: vrI,
        title: {
          value: "Send Desktop Bridge Message",
          original: "Send Desktop Bridge Message"
        }
      });
    }
    async run(t, e) {
      const n = t.get(cs),
        i = t.get(Pr),
        r = t.get(yi);
      if (!MAb(n, i, r)) return {
        outcome: "error",
        message: "Desktop bridge is disabled."
      };
      const s = t.get(oa),
        o = t.get(no),
        a = t.get(L0),
        l = t.get(Ni),
        c = await wrI(e, r);
      if (!c) return {
        outcome: "error",
        message: "Invalid desktop bridge action arguments."
      };
      const u = s.getAgentHeader(c.threadId);
      if (u) return this.sendThroughAgentRepository({
        args: c,
        agentHeader: u,
        agentRepositoryService: s,
        logService: l
      });
      if (n.isGlass) return {
        outcome: "not-found"
      };
      const d = o.allComposersData.allComposers.find(g => g.composerId === c.threadId);
      if (!d) return {
        outcome: "not-found"
      };
      if (d.isDraft === !0 || tTe(c.threadId)) return {
        outcome: "not-sendable",
        reason: "Draft threads cannot accept messages."
      };
      const p = o.getHandleIfLoaded(c.threadId) ?? (await o.getComposerHandleById(c.threadId)),
        f = p?.data.status === "generating" && c.force !== !0 ? "queued" : "submitted";
      return (async () => (p ?? (await o.getComposerHandleById(c.threadId))) && (await a.submitChatMaybeAbortCurrent(c.threadId, c.text, {
        skipFocusAfterSubmission: !0,
        submitEventCtx: {
          source: "desktop_bridge"
        },
        ...(c.force === !0 ? {
          ignoreQueuing: !0
        } : {})
      }).catch(_ => DGc(l, _))))(), {
        outcome: f,
        threadTitle: d.name || "New Agent"
      };
    }
    sendThroughAgentRepository(t) {
      const {
        args: e,
        agentHeader: n,
        agentRepositoryService: i,
        logService: r
      } = t;
      if (n.source === "draft") return {
        outcome: "not-sendable",
        reason: "Draft threads cannot accept messages."
      };
      if (n.source === "claude-code") return {
        outcome: "not-sendable",
        reason: "Claude Code threads cannot accept messages."
      };
      const s = i.getAgent(e.threadId),
        a = e.force !== !0 && (n.status.value === "in_progress" || s?.composerDataHandle.data.status === "generating") ? "queued" : "submitted",
        l = n.name.value || "New Agent",
        c = u => {
          u.submitMessage(e.text, {
            skipFocusAfterSubmission: !0,
            submitEventCtx: {
              source: "desktop_bridge"
            },
            ...(e.force === !0 ? {
              forceSubmit: !0
            } : {})
          }).catch(d => DGc(r, d)).finally(() => u.dispose());
        };
      return s ? (c(s), {
        outcome: a,
        threadTitle: l
      }) : (i.loadAgent(e.threadId).then(c).catch(u => DGc(r, u)), {
        outcome: a,
        threadTitle: l
      });
    }
  },
  NGc = class extends at {
    constructor(t, e, n) {
      super(), this.experimentService = t, this.experimentRefreshService = e, this.storageService = n;
      const i = c => {
          this.storageService.getBoolean(PAb, -1) !== c && this.storageService.store(PAb, c, -1, 1);
        },
        r = () => {
          if (!this.experimentService.isInitialized()) return;
          const c = this.experimentService.checkFeatureGate("desktop_bridge", {
            disableExposureLog: !0
          });
          i(c);
        },
        s = () => {
          if (this.experimentService.isInitialized()) {
            r();
            return;
          }
          try {
            i(!1);
          } catch {}
        },
        o = () => {
          this.experimentRefreshService.whenStartupRefreshComplete().then(() => {
            s();
          });
        };
      this._register(this.experimentService.onDidChangeGates(c => {
        (!c.changedGates || c.changedGates.has("desktop_bridge")) && r();
      })), (this.storageService.initialize?.() ?? Promise.resolve()).then(() => {
        r(), o();
      }).catch(() => {
        o();
      });
    }
  };
NGc = Ae([F(0, Pr), F(1, AO), F(2, yi)], NGc), Ht(xrI), Ht(ArI), Wo("composer.desktopBridgeGateMirror", NGc, Ho.BlockRestore), FB(), PJ(), cI(), JEt(), Lzt(), eTe(), E(), Ve(), Gl(), Sn(), ta(), Un(), Ja(), NB(), hle(), IM(), Hl(), iS(), ME(), LC(), x2(), Ss(), tMn(), kie(), Ep(), Vp(), xv(), wr(), D1(), qf(), UY(), Zpe(), cI(), Zpe();