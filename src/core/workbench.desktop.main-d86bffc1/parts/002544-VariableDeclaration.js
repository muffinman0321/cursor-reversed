var OFy = class extends Ee {
    constructor(e, t) {
      super(), this.item = e, this.onClose = t, this._onDidClose = this._register(new be()), this.onDidClose = this._onDidClose.event, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.registerListeners();
    }
    registerListeners() {
      this._register(this.item.onDidChangeVisibility(e => this._onDidChangeVisibility.fire(e))), It.once(this.item.onDidClose)(() => {
        this._onDidClose.fire(), this.dispose();
      });
    }
    get progress() {
      return this.item.progress;
    }
    updateSeverity(e) {
      this.item.updateSeverity(e);
    }
    updateMessage(e) {
      this.item.updateMessage(e);
    }
    updateActions(e) {
      this.item.updateActions(e);
    }
    close() {
      this.onClose(this.item), this.dispose();
    }
  },
  cYp = class peg extends Ee {
    constructor() {
      super(...arguments), this._onDidChangeNotification = this._register(new be()), this.onDidChangeNotification = this._onDidChangeNotification.event, this._onDidChangeStatusMessage = this._register(new be()), this.onDidChangeStatusMessage = this._onDidChangeStatusMessage.event, this._onDidChangeFilter = this._register(new be()), this.onDidChangeFilter = this._onDidChangeFilter.event, this._notifications = [], this.filter = {
        global: Ok.OFF,
        sources: new Map()
      };
    }
    get notifications() {
      return this._notifications;
    }
    get statusMessage() {
      return this._statusMessage;
    }
    setFilter(t) {
      let n = !1;
      typeof t.global == "number" && (n = this.filter.global !== t.global, this.filter.global = t.global);
      let i = !1;
      t.sources && (i = !u6c(this.filter.sources, t.sources), this.filter.sources = t.sources), (n || i) && this._onDidChangeFilter.fire({
        global: n ? t.global : void 0,
        sources: i ? t.sources : void 0
      });
    }
    addNotification(t) {
      (t.source === "Github.copilot" || typeof t.source != "string" && t.source?.id === "Github.copilot") && (t = {
        ...t,
        message: "From COPILOT: " + t.message
      });
      const n = this.createViewItem(t);
      return n ? (this.findNotification(n)?.close(), this._notifications.splice(0, 0, n), this._onDidChangeNotification.fire({
        item: n,
        index: 0,
        kind: 0
      }), new OFy(n, r => this.onClose(r))) : peg.NO_OP_NOTIFICATION;
    }
    onClose(t) {
      const n = this.findNotification(t);
      n && n !== t ? n.close() : t.close();
    }
    findNotification(t) {
      return this._notifications.find(n => n.equals(t));
    }
    createViewItem(t) {
      const n = jra.create(t, this.filter);
      if (!n) return;
      const i = (o, a) => {
          const c = this._notifications.indexOf(n);
          c >= 0 && this._onDidChangeNotification.fire({
            item: n,
            index: c,
            kind: o,
            detail: a
          });
        },
        r = n.onDidChangeExpansion(() => i(2)),
        s = n.onDidChangeContent(o => i(1, o.kind));
      return It.once(n.onDidClose)(() => {
        r.dispose(), s.dispose();
        const o = this._notifications.indexOf(n);
        o >= 0 && (this._notifications.splice(o, 1), this._onDidChangeNotification.fire({
          item: n,
          index: o,
          kind: 3
        }));
      }), n;
    }
    showStatusMessage(t, n) {
      const i = UFy.create(t, n);
      return i ? (this._statusMessage = i, this._onDidChangeStatusMessage.fire({
        kind: 0,
        item: i
      }), {
        close: () => {
          this._statusMessage === i && (this._statusMessage = void 0, this._onDidChangeStatusMessage.fire({
            kind: 1,
            item: i
          }));
        }
      }) : {
        close: () => {}
      };
    }
  };
cYp.NO_OP_NOTIFICATION = new Vki();
var FFy = cYp;
function Gra(e) {
  return e instanceof jra;
}
var BFy = class extends Ee {
    constructor() {
      super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._state = Object.create(null);
    }
    get state() {
      return this._state;
    }
    infinite() {
      this._state.infinite || (this._state.infinite = !0, this._state.total = void 0, this._state.worked = void 0, this._state.done = void 0, this._onDidChange.fire());
    }
    done() {
      this._state.done || (this._state.done = !0, this._state.infinite = void 0, this._state.total = void 0, this._state.worked = void 0, this._onDidChange.fire());
    }
    total(e) {
      this._state.total !== e && (this._state.total = e, this._state.infinite = void 0, this._state.done = void 0, this._onDidChange.fire());
    }
    worked(e) {
      typeof this._state.worked == "number" ? this._state.worked += e : this._state.worked = e, this._state.infinite = void 0, this._state.done = void 0, this._onDidChange.fire();
    }
  },
  lYp = class icn extends Ee {
    constructor(t, n, i, r, s, o, a, c, l, u, h, p, g) {
      super(), this.id = t, this._severity = n, this._sticky = i, this._priority = r, this._message = s, this._source = o, this._toastDurationMs = l, this._toastTitle = u, this._toastDescription = h, this._toastCode = p, this._closeNotificationOnToastDismiss = g, this._visible = !1, this._onDidChangeExpansion = this._register(new be()), this.onDidChangeExpansion = this._onDidChangeExpansion.event, this._onDidClose = this._register(new be()), this.onDidClose = this._onDidClose.event, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, a && this.setProgress(a), this.setActions(c);
    }
    static create(t, n) {
      if (!t || !t.message || Ia(t.message)) return;
      let i;
      typeof t.severity == "number" ? i = t.severity : i = _i.Info;
      const r = icn.parseNotificationMessage(t.message);
      if (!r) return;
      let s;
      t.actions ? s = t.actions : cki(t.message) && (s = {
        primary: t.message.actions
      });
      let o = t.priority ?? Cy.DEFAULT;
      return (o === Cy.DEFAULT || o === Cy.OPTIONAL) && i !== _i.Error && (n.global === Ok.ERROR || jki(t.source) && n.sources.get(t.source.id) === Ok.ERROR) && (o = Cy.SILENT), new icn(t.id, i, t.sticky, o, r, t.source, t.progress, s, t.toastDurationMs, t.toastTitle, t.toastDescription, t.toastCode, t.closeNotificationOnToastDismiss);
    }
    static parseNotificationMessage(t) {
      let n;
      if (t instanceof Error ? n = Rg(t, !1) : typeof t == "string" && (n = t), !n) return;
      const i = n;
      n.length > icn.MAX_MESSAGE_LENGTH && (n = `${n.substr(0, icn.MAX_MESSAGE_LENGTH)}...`), n = n.replace(/(\r\n|\n|\r)/gm, " ").trim();
      const r = DIe(n);
      return {
        raw: i,
        linkedText: r,
        original: t
      };
    }
    setProgress(t) {
      t.infinite ? this.progress.infinite() : t.total && (this.progress.total(t.total), t.worked && this.progress.worked(t.worked));
    }
    setActions(t = {
      primary: [],
      secondary: []
    }) {
      this._actions = {
        primary: Array.isArray(t.primary) ? t.primary : [],
        secondary: Array.isArray(t.secondary) ? t.secondary : []
      }, this._expanded = t.primary && t.primary.length > 0;
    }
    get canCollapse() {
      return !this.hasActions;
    }
    get expanded() {
      return !!this._expanded;
    }
    get severity() {
      return this._severity;
    }
    get sticky() {
      if (this._sticky) return !0;
      const t = this.hasActions;
      return !!(t && this._severity === _i.Error || !t && this._expanded || this._progress && !this._progress.state.done);
    }
    get priority() {
      return this._priority;
    }
    get hasActions() {
      return !this._actions || !this._actions.primary ? !1 : this._actions.primary.length > 0;
    }
    get hasProgress() {
      return !!this._progress;
    }
    get progress() {
      return this._progress || (this._progress = this._register(new BFy()), this._register(this._progress.onDidChange(() => this._onDidChangeContent.fire({
        kind: 3
      })))), this._progress;
    }
    get toastDurationMs() {
      return this._toastDurationMs;
    }
    get toastTitle() {
      return this._toastTitle;
    }
    get toastDescription() {
      return this._toastDescription;
    }
    get toastCode() {
      return this._toastCode;
    }
    get closeNotificationOnToastDismiss() {
      return this._closeNotificationOnToastDismiss;
    }
    get message() {
      return this._message;
    }
    get source() {
      return typeof this._source == "string" ? this._source : this._source ? this._source.label : void 0;
    }
    get sourceId() {
      return this._source && typeof this._source != "string" && "id" in this._source ? this._source.id : void 0;
    }
    get actions() {
      return this._actions;
    }
    get visible() {
      return this._visible;
    }
    updateSeverity(t) {
      t !== this._severity && (this._severity = t, this._onDidChangeContent.fire({
        kind: 0
      }));
    }
    updateMessage(t) {
      const n = icn.parseNotificationMessage(t);
      !n || n.raw === this._message.raw || (this._message = n, this._onDidChangeContent.fire({
        kind: 1
      }));
    }
    updateActions(t) {
      this.setActions(t), this._onDidChangeContent.fire({
        kind: 2
      });
    }
    updateVisibility(t) {
      this._visible !== t && (this._visible = t, this._onDidChangeVisibility.fire(t));
    }
    expand() {
      this._expanded || !this.canCollapse || (this._expanded = !0, this._onDidChangeExpansion.fire());
    }
    collapse(t) {
      !this._expanded || !this.canCollapse || (this._expanded = !1, t || this._onDidChangeExpansion.fire());
    }
    toggle() {
      this._expanded ? this.collapse() : this.expand();
    }
    close() {
      this._onDidClose.fire(), this.dispose();
    }
    equals(t) {
      if (this.hasProgress || t.hasProgress) return !1;
      if (typeof this.id == "string" || typeof t.id == "string") return this.id === t.id;
      if (typeof this._source == "object") {
        if (this._source.label !== t.source || this._source.id !== t.sourceId) return !1;
      } else if (this._source !== t.source) return !1;
      if (this._message.raw !== t.message.raw) return !1;
      const n = this._actions && this._actions.primary || [],
        i = t.actions && t.actions.primary || [];
      return nh(n, i, (r, s) => r.id + r.label === s.id + s.label);
    }
  };
lYp.MAX_MESSAGE_LENGTH = 1e3;
var jra = lYp,
  Ajn = class meg extends dr {
    constructor(t, n) {
      super(t, n.label, void 0, !0, async () => {
        n.run(), this._onDidRun.fire();
      }), this._onDidRun = this._register(new be()), this.onDidRun = this._onDidRun.event, this._keepOpen = !!n.keepOpen, this._menu = !n.isSecondary && n.menu ? n.menu.map((i, r) => new meg(`${t}.${r}`, i)) : void 0;
    }
    get menu() {
      return this._menu;
    }
    get keepOpen() {
      return this._keepOpen;
    }
  },
  UFy = class {
    static create(e, t) {
      if (!e || Ia(e)) return;
      let n;
      if (e instanceof Error ? n = Rg(e, !1) : typeof e == "string" && (n = e), !!n) return {
        message: n,
        options: t
      };
    }
  };
function uYp(e) {
  return e.instantiationService.invokeFunction(t => t.get(ju));
}
function $Fy(e) {
  return e.instantiationService.invokeFunction(t => t.get(ESe));
}
function dYp(e) {
  if (!e || e.length === 0) return;
  const t = e.map(a => ({
    bug: a,
    location: a.locations?.[0]
  })).filter(a => a.location && typeof a.location.file == "string" && typeof a.location.startLine == "number");
  if (t.length === 0) return;
  const n = [],
    i = new Map();
  for (const a of t) {
    const c = a.location.file;
    i.has(c) || (n.push(c), i.set(c, [])), i.get(c).push(a);
  }
  const r = n[0],
    s = i.get(r);
  s.sort((a, c) => a.location.startLine - c.location.startLine);
  const o = s[0].location;
  return {
    file: o.file,
    line: o.endLine,
    endLine: o.endLine
  };
}
var HFy = 10;
function WFy(e) {
  let t = 0;
  for (const n of e) for (const i of n.chunks) for (const r of i.lines) (r.startsWith("+") && !r.startsWith("+++") || r.startsWith("-") && !r.startsWith("---")) && t++;
  return t;
}
var MOe = new Set(),
  DOe = new Map();
async function Rjn(e) {
  await e.viewsService.openView(iat, !0);
  const t = e.viewDescriptorService.getViewContainerByViewId(iat);
  if (!t) return;
  const n = e.viewsService.getActiveViewPaneContainerWithId(t.id);
  if (!n) return;
  const i = new Set([iat, "workbench.scm", "workbench.scm.repositories"]);
  for (const r of n.views) i.has(r.id) || r.setExpanded(!1);
}
function GFy() {
  DOe.clear();
  for (const e of Array.from(MOe)) try {
    e.close();
  } finally {
    MOe.delete(e);
  }
}
function wen(e, t, n, i) {
  const r = e.notificationService.notify({
    severity: t,
    message: n,
    sticky: !1
  });
  MOe.add(r), It.once(r.onDidClose)(() => {
    MOe.delete(r);
  }), i !== void 0 && setTimeout(() => r.close(), i);
}
function jFy(e, t, n, i) {
  if (n <= 0) return;
  let r = DOe.get(t);
  if (!(r && r.dismissedByUser === !0)) if (r || (r = {
    handle: void 0,
    dismissedByUser: !1,
    closedByProgram: !1
  }, DOe.set(t, r)), r.handle) r.handle.updateSeverity(_i.Warning), r.handle.updateMessage(i), r.handle.updateActions({
    primary: []
  });else {
    const s = e.notificationService.notify({
      severity: _i.Warning,
      message: i,
      sticky: !0
    });
    r.handle = s, MOe.add(s), It.once(s.onDidClose)(() => {
      MOe.delete(s);
      const o = DOe.get(t);
      o && (o.closedByProgram === !1 ? (o.dismissedByUser = !0, o.handle = void 0) : DOe.delete(t));
    }), s.updateActions({
      primary: []
    });
  }
}
async function VFy(e, t, n, i, r) {
  const s = Math.floor(Math.random() * t.length),
    o = t[s],
    a = o.to ?? o.from ?? "unknown";
  let c = 1;
  const l = [];
  for (const h of o.chunks) {
    let p = h.newStart;
    for (const g of h.lines) g.startsWith("+") && !g.startsWith("+++") && l.push(p), g.startsWith("-") || p++;
  }
  l.length > 0 && (c = l[Math.floor(Math.random() * l.length)]);
  const u = new jwt({
    id: `fake-bug-${crypto.randomUUID()}`,
    title: "Potential issue detected (FAKE DEV MODE)",
    description: "This is a fake bug generated for frontend development. The agent_review_fake_dev feature flag is enabled.",
    severity: "medium",
    category: "logic",
    confidence: .85,
    locations: [{
      file: a,
      startLine: c,
      endLine: c,
      codeLines: []
    }]
  });
  n.markStreaming(i), r?.onStatus?.("Analyzing changes..."), n.appendStatus("Analyzing changes...", i), await new Promise(h => setTimeout(h, 500)), r?.onProgress?.(50), n.updateProgress(50, i), await new Promise(h => setTimeout(h, 500)), r?.onStatus?.("Found 1 potential issue"), n.appendStatus("Found 1 potential issue", i), r?.onBugs?.([u]), n.setBugs([u], i), r?.onProgress?.(100), n.updateProgress(100, i), Vra(e, i, 1, "Agent Review complete - Found 1 potential issue"), n.complete(i);
}
function Vra(e, t, n, i) {
  let r = DOe.get(t);
  if (!(r && r.dismissedByUser === !0)) {
    if (r || (r = {
      handle: void 0,
      dismissedByUser: !1,
      closedByProgram: !1
    }, DOe.set(t, r)), r.handle) r.handle.updateSeverity(n > 0 ? _i.Warning : _i.Success), r.handle.updateMessage(i), r.handle.updateActions({
      primary: []
    });else {
      const s = e.notificationService.notify({
        severity: n > 0 ? _i.Warning : _i.Success,
        message: i,
        sticky: !0
      });
      r.handle = s, MOe.add(s), It.once(s.onDidClose)(() => {
        MOe.delete(s);
        const o = DOe.get(t);
        o && (o.closedByProgram === !1 ? (o.dismissedByUser = !0, o.handle = void 0) : DOe.delete(t));
      }), s.updateActions({
        primary: []
      });
    }
    r.handle && setTimeout(() => {
      const s = DOe.get(t);
      !s || !s.handle || (s.closedByProgram = !0, s.handle.close());
    }, 3e4);
  }
}
function qFy(e, t) {
  return new Ajn("bugbot-learn-more", {
    label: "Learn More",
    keepOpen: !0,
    run: () => {
      e.open(Ae.parse(t));
    }
  });
}
function zFy(e) {
  return new Ajn("bugbot-open-settings", {
    label: "Settings",
    keepOpen: !0,
    run: () => e.executeCommand(cR, "git-prs", Zir)
  });
}
function KFy(e, t, n, i, r) {
  const s = typeof e == "number" ? e : void 0;
  return typeof s == "number" && s > t ? (n?.onProgress?.(s), i.updateProgress(s, r), s) : t;
}
async function YFy(e, t, n, i, r, s, o) {
  if (Dc.localMode) return;
  const a = e.instantiationService.invokeFunction(B => B.get(A1));
  if (!XD(a, "agent-review")) throw new $he("agent-review");
  const u = await e.instantiationService.createInstance(fb, {
      service: tEe,
      headerInjector: async () => i !== void 0 ? od(i) : {}
    }).get(),
    [h, p] = Vh().withCancel();
  if (n.addEventListener("abort", p, {
    once: !0
  }), n.aborted) {
    p();
    return;
  }
  const g = new ATe(void 0);
  g.push(new F2n({
    message: {
      case: "start",
      value: t
    }
  }));
  const f = u.streamBugBotAgentic(g, {
      signal: n
    }),
    v = e.instantiationService.invokeFunction(B => B.get(mae)),
    y = e.workspaceContextService.getWorkspace().folders.map(B => B.uri.fsPath),
    w = v.createRemoteAccessor(async B => ({
      approved: !1
    }), async (B, G, j, q) => ({
      action: "decline"
    }), async B => {}, {
      workspacePaths: y
    }, () => Promise.resolve({
      allow: [],
      deny: [],
      approvalMode: "unrestricted",
      userConfiguredPolicy: {
        type: "workspace_readonly",
        networkAccess: !1
      }
    }), It.None, new eOo()),
    E = e.instantiationService.invokeFunction(B => B.get(zr)).checkFeatureGate("git_diff_collect_stderr", {
      disableExposureLog: !1
    }),
    x = oXi.fromResources(w, {
      includeGitStderrInThrows: E
    });
  let A = 0,
    M = !1,
    D = 0,
    L,
    O = !1,
    F = !1;
  async function H() {
    if (n.aborted) return;
    const B = performance.now(),
      G = new ATe(void 0),
      j = {
        write: async Y => {
          Y instanceof cTe ? g.push(new F2n({
            message: {
              case: "execClientMessage",
              value: Y
            }
          })) : Y instanceof Ioe && g.push(new F2n({
            message: {
              case: "execClientControlMessage",
              value: Y
            }
          }));
        }
      },
      z = new Vbo(G, j, x).run(h);
    try {
      for await (const Y of f) {
        if (n.aborted) break;
        if (Y.message.case === "execServerMessage") G.push(Y.message.value);else if (Y.message.case === "execServerControlMessage") G.push(Y.message.value);else if (Y.message.case === "bugbotResponse") {
          const Z = Y.message.value;
          if (!F) {
            const Q = Z.trialNotification;
            if (Q?.show === !0) {
              const te = Q.message ?? "This is your last free Agent Review run. Future runs will be billed at your plan rate.",
                ee = e.instantiationService.invokeFunction(ue => ue.get(zs)),
                ne = e.instantiationService.invokeFunction(ue => ue.get(Wn)),
                oe = Q.learnMoreUrl ?? "https://cursor.com/docs/agent/review#agent-review",
                ce = e.notificationService.notify({
                  severity: _i.Info,
                  message: te,
                  sticky: !0
                }),
                le = [];
              oe !== void 0 && le.push(qFy(ee, oe)), le.push(zFy(ne)), ce.updateActions({
                primary: le
              }), MOe.add(ce), It.once(ce.onDidClose)(() => {
                MOe.delete(ce);
              }), F = !0;
            }
          }
          const X = Z.status;
          if (X !== void 0 && X.message !== void 0 && X.message !== "" && (L = X.message, A = KFy(X.iterationsCompleted, A, o, r, s), o?.onStatus?.(X.message), r.appendStatus(X.message, s), X.status === zji.ERROR)) {
            O = !0, M = !0, r.error(s);
            let Q;
            X.message.includes("insufficient funds") && (Q = "insufficient funds"), e.analyticsService.trackEvent("bug_bot.error", {
              reason: Q,
              request_id: s
            }), Q === "insufficient funds" && e.analyticsService.trackEvent("bug_bot.billing_error", {
              reason: Q,
              request_id: s
            }), wen(e, _i.Error, X.message);
          }
          if (Z.bugReports !== void 0 && Z.bugReports.bugReports.length > 0) {
            const Q = Z.bugReports.bugReports;
            D = Q.length, o?.onBugs?.(Q), r.setBugs(Q, s);
            const te = X?.message && X.message !== "" ? X.message : void 0;
            te !== void 0 && jFy(e, s, D, te);
          }
          if (X?.status === zji.DONE && X?.message !== void 0 && X.message !== "") {
            M = !0;
            const Q = Z.bugReports?.bugReports.length ?? 0,
              te = X.message;
            e.analyticsService.trackEvent("bug_bot.run_complete", {
              issue_count: Q,
              user_latency_ms: performance.now() - B
            }), Vra(e, s, Q, te);
          }
        }
      }
    } finally {
      G.end(), n.aborted || (await z);
    }
  }
  try {
    await H(), !M && !n.aborted && !O && typeof L == "string" && L !== "" && Vra(e, s, D, L);
  } catch (B) {
    if (!O) throw B;
  } finally {
    w.dispose(), g.end(), p();
  }
}
async function iAt(e, t) {
  const n = $Fy(e),
    i = e.instantiationService.invokeFunction(u => u.get(zr)),
    r = e.instantiationService.invokeFunction(u => u.get(A1));
  if (!XD(r, "agent-review")) {
    t.inBackgroundSubsidized !== !0 && e.notificationService.info(`Agent Review: ${xvt}`);
    return;
  }
  t.inBackgroundSubsidized !== !0 && wKt.triggerAd();
  const o = ph(e.storageService, "bugbotIncludeSubmodules") ?? !0,
    a = ph(e.storageService, "bugbotIncludeUntrackedFiles") ?? !0;
  GFy();
  let c, l;
  try {
    const u = t.where.source.kind;
    let h, p;
    if (u === "pendingDiffs" || u === "allAgentChanges") {
      const {
        composerId: ne
      } = qra(e);
      h = ne;
    }
    if (t.where.source.kind === "workingTree") {
      const ne = t.where.source.baseRef;
      if (typeof ne == "string") {
        const oe = ne.trim();
        oe.length > 0 && (p = oe);
      }
    }
    const g = n.beginRun({
      sourceKind: u,
      composerId: h,
      instructionText: (t.instructionText ?? "").trim().length > 0 ? (t.instructionText ?? "").trim() : void 0,
      baseRef: p
    });
    c = g.runId;
    const f = g.signal,
      v = uYp(e),
      b = t.instructionText ? `Agent Review: ${t.instructionText}` : "Agent Review";
    if ([l] = v.registerNewGeneration({
      metadata: {
        type: "bugbot",
        textDescription: b
      }
    }), f.aborted) {
      n.complete(c);
      return;
    }
    const y = await e.everythingProviderService.waitForCommandEverythingProvider(1500, aVt.ComputeLocalContext),
      w = i.getDynamicConfig("editor_bugbot_config", {
        disableExposureLog: !1
      }),
      E = typeof w.context_lines == "number" && w.context_lines >= 0 ? w.context_lines : 10,
      x = async ne => ne.kind === "pendingDiffs" ? {
        kind: "pendingDiffs",
        files: (await XFy(e)).files
      } : ne.kind === "allAgentChanges" ? {
        kind: "pendingDiffs",
        files: (await ZFy(e)).files
      } : ne,
      A = {
        submodules: o,
        untracked: a,
        bugbotRules: !0,
        context: E
      },
      M = [];
    if (t.where.location === "workspace") {
      const ne = e.workspaceContextService.getWorkspace().folders[t.where.index];
      M.push({
        workspaceFolderIdx: t.where.index,
        source: await x(t.where.source),
        includes: A,
        requestId: l,
        repoRoot: ne !== void 0 ? ySr(ne.uri) : void 0
      });
    } else if (t.where.location === "repo") {
      const ne = e.workspaceContextService.getWorkspaceFolder(t.where.rootUri);
      M.push({
        workspaceFolderIdx: ne?.index ?? 0,
        source: await x(t.where.source),
        includes: A,
        requestId: l,
        repoRoot: ySr(t.where.rootUri)
      });
    } else if (t.where.location === "allWorkspaces") {
      const ne = await x(t.where.source);
      for (const oe of e.workspaceContextService.getWorkspace().folders) M.push({
        workspaceFolderIdx: oe.index,
        source: ne,
        includes: A,
        requestId: l,
        repoRoot: ySr(oe.uri)
      });
    }
    const D = (await y.runCommand(aVt.ComputeLocalContext, M)) ?? [];
    if (f.aborted) {
      n.complete(c);
      return;
    }
    const L = [];
    for (const ne of D) "error" in ne ? wen(e, _i.Error, ne.error) : L.push(ne);
    if (L.length === 0) {
      t?.onStatus?.("No local context available"), n.complete(c);
      return;
    }
    const O = [],
      F = [],
      H = e.workspaceContextService.getWorkspace().folders;
    let B = !1;
    for (const [ne, oe] of L.entries()) {
      const ce = M[ne];
      if (ce.source.kind === "pendingDiffs") {
        if (B) continue;
        B = !0, F.push(...oe.contextFiles), O.push(...oe.gitDiff.diffs);
      } else {
        const le = H[ce.workspaceFolderIdx].uri,
          ue = await e.cursorIgnoreService.filterCursorIgnoredFiles(oe.contextFiles, pe => Ae.joinPath(le, pe.relativeWorkspacePath), "bugbot"),
          de = ue && (await e.cursorIgnoreService.filterCursorIgnoredFiles(oe.gitDiff.diffs, pe => Ae.joinPath(le, pe.from ?? pe.to ?? ""), "bugbot"));
        if (ue === void 0 || de === void 0) {
          t?.onStatus?.(".cursorignore rules have not loaded"), t.inBackgroundSubsidized !== !0 && wen(e, _i.Info, "Review skipped: .cursorignore rules have not loaded, so changed files could not be checked.", 4e3), n.clear(c);
          return;
        }
        F.push(...ue), O.push(...de);
      }
    }
    if (WFy(O) < HFy) {
      t?.onStatus?.("Not enough changes to review"), t.inBackgroundSubsidized !== !0 && wen(e, _i.Info, "Not enough changes to review.", 4e3), n.clear(c);
      return;
    }
    const G = new B5({
        diffs: O.map(ne => new E6e({
          from: ne.from ?? "",
          to: ne.to ?? "",
          added: ne.added ?? 0,
          removed: ne.removed ?? 0,
          chunks: ne.chunks.map(oe => new B9t({
            content: oe.content,
            lines: oe.lines,
            oldStart: oe.oldStart,
            oldLines: oe.oldLines,
            newStart: oe.newStart,
            newLines: oe.newLines
          }))
        })),
        diffType: Fve.DIFF_TO_HEAD
      }),
      j = F.map(ne => new EM({
        relativeWorkspacePath: ne.relativeWorkspacePath,
        contents: ne.contents
      }));
    if (i.checkFeatureGate("agent_review_fake_dev", {
      disableExposureLog: !1
    }) && O.length > 0) {
      await VFy(e, O, n, c, t);
      return;
    }
    const z = L.map(ne => ne.bugbotRules).flat().join(`

`),
      Y = (t?.instructionText ?? "").trim(),
      Z = z.trim().length > 0,
      X = Y.length > 0;
    let K;
    if (Z || X) {
      const ne = [];
      Z && ne.push(z), X && ne.push(`[EXTREMELY IMPORTANT] User instructions for this run:
${Y}`), K = ne.join(`

`);
    }
    const Q = ph(e.storageService, "bugbotDeepReviewDefault"),
      te = t?.deepReview ?? Q ?? !1,
      ee = new _ji({
        gitDiff: G,
        contextFiles: j,
        ...(K !== void 0 ? {
          userInstructions: K
        } : {}),
        inBackgroundSubsidized: t?.inBackgroundSubsidized === !0,
        deepReview: te
      });
    n.markStreaming(c), await YFy(e, ee, f, l, n, c, t);
  } catch (u) {
    if (u instanceof Wo && u.code === ps.Canceled) wen(e, _i.Info, "Agent Review cancelled", 3e3);else {
      c && n.error(c), console.error("[runEditorBugbot] failed to run review", u);
      let p = "Failed to run review",
        g;
      if (u instanceof Wo) {
        const f = u.findDetails(Mb).at(0);
        g = f?.details?.title || f?.details?.detail, typeof g == "string" && g.trim().length > 0 && (p = g);
      }
      e.analyticsService.trackEvent("bug_bot.error", {
        reason: g,
        request_id: c
      }), wen(e, _i.Error, p);
    }
  } finally {
    n.complete(c), l && uYp(e).removeInprogressAIGeneration(l);
  }
}
function qra(e) {
  const n = e.instantiationService.invokeFunction(i => i.get(Qs)).selectedComposerId;
  if (!n) throw new Error("No active composer");
  return {
    composerId: n
  };
}
async function XFy(e) {
  const {
      composerId: t
    } = qra(e),
    n = e.instantiationService.invokeFunction(s => s.get(uye)),
    {
      resources: i
    } = await n.getResources({
      mode: Fg.Pending,
      composerId: t,
      omitTextModelCreation: !0
    }),
    r = [];
  for (const s of i) {
    const o = s.modifiedContents,
      a = s.originalContents;
    if (o === void 0) continue;
    const c = s.goToFileUri ?? s.modifiedUri;
    if (!c) continue;
    const l = LVt(e.workspaceContextService, c) ?? c.path.replace(/^\//, "");
    r.push({
      relativePath: l,
      ...(a !== void 0 ? {
        beforeContent: a
      } : {}),
      afterContent: o
    });
  }
  return {
    files: r
  };
}
async function ZFy(e) {
  const {
      composerId: t
    } = qra(e),
    n = e.instantiationService.invokeFunction(s => s.get(uye)),
    {
      resources: i
    } = await n.getResources({
      mode: Fg.All,
      composerId: t,
      omitTextModelCreation: !0
    }),
    r = [];
  for (const s of i) {
    const o = s.modifiedContents,
      a = s.originalContents;
    if (o === void 0) continue;
    const c = s.goToFileUri ?? s.modifiedUri;
    if (!c) continue;
    const l = LVt(e.workspaceContextService, c) ?? c.path.replace(/^\//, "");
    r.push({
      relativePath: l,
      ...(a !== void 0 ? {
        beforeContent: a
      } : {}),
      afterContent: o
    });
  }
  return {
    files: r
  };
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), xy(), Jt(), aBn(), aZ(), gji(), Tg(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), Ar(), b_(), SH(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Fo(), Si(), hi(), Ar(), Qt(), eo(), I(), Ve(), v0(), ho(), I(), mi(), qn(), gH();
import { useCallback as Mjn, useEffect as rAt, useMemo as SSr, useRef as sAt, useState as ISe } from "./react-runtime/react/esm-index-production.js";
I(), hi(), qn(), Qt(), ut(), di(), mi(), Il(), YG(), VUo();
var QFy = "revealFileInOS";
function JFy() {
  return k(Ho ? 5308 : Di ? 5309 : 5310, null);
}
function Cen() {
  return k(5311, null);
}
function e3y() {
  return k(5312, null);
}
function hYp(e) {
  return e.scheme === ft.file && e.authority.length === 0;
}
function pYp(e) {
  const t = e.scheme;
  return hYp(e) || t === ft.vscodeRemote;
}
function kSr(e) {
  return pYp(e) || mYp(e);
}
function mYp(e) {
  const t = e.scheme;
  return hYp(e) || t === ft.vscodeUserData;
}
async function gYp(e, t) {
  const n = e.trim();
  if (!n) return;
  const i = t.get(ei);
  try {
    const l = Ae.parse(n, !0);
    if (l.scheme === ft.file && l.authority.length > 0) return;
    if (l.scheme !== ft.untitled && /^[a-zA-Z][a-zA-Z0-9+.-]*:/u.test(n) && kSr(l)) return l.with({
      fragment: ""
    });
  } catch {}
  const r = Vdr(t),
    s = await fYp(n, r);
  if (s) return s;
  const o = Htt(n)?.path ?? n,
    a = i.resolveRelativePath(o),
    c = await Mup(o, r);
  if (c && kSr(c)) return c;
  if (a && kSr(a)) return a;
}
function t3y(e) {
  const t = gcu(e),
    n = t?.path.trim();
  if (t === void 0 || !n) return;
  const i = e.kind !== "revealCodeSelection" ? void 0 : e.startLine === e.endLine ? `${e.startLine}` : `${e.startLine}-${e.endLine}`;
  return (t.scheme === "" || t.scheme === ft.file) && !t.authority && !/^\/[A-Za-z]:\//u.test(n) ? i === void 0 ? n : `${n}:${i}` : Ae.from({
    scheme: t.scheme || ft.file,
    authority: t.authority,
    path: t.path,
    fragment: i === void 0 ? void 0 : `L${i}`
  }).toString();
}
async function fYp(e, t) {
  const n = Htt(e)?.path ?? e,
    i = t.workspaceContextService.resolveRelativePath(n);
  return i && kSr(i) && (await cst(t.fileService, i)) !== void 0 ? i : void 0;
}
async function n3y(e, t, n) {
  const i = e.trim();
  if (!i || !n) return;
  const r = await fYp(i, n.invokeFunction(Vdr));
  if (r) return r;
  const o = (await t.executeCommand(dMo, {
    path: i
  }))?.trim() || i;
  return n.invokeFunction(a => gYp(o, a));
}
I(), mi(), $u(), Cw();
import { useCallback as rat, useEffect as zra, useMemo as vYp, useRef as Kra, useState as wSr } from "./react-runtime/react/esm-index-production.js";
I();
function i3y(e) {
  const t = e.websiteUrl.replace(/\/+$/, ""),
    n = new URLSearchParams({
      path: e.absolutePath
    }).toString();
  return `${t}/agents/${encodeURIComponent(e.bcId)}/artifacts?${n}`;
}
function r3y(e) {
  return `${e.websiteUrl.replace(/\/+$/, "")}/artifacts/v/${encodeURIComponent(e.artifactId)}`;
}
import { jsx as c7, jsxs as Djn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _Yp(e) {
  return e.revokedAtMs === void 0;
}