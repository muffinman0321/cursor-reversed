var uMg,
  dOl,
  dMg,
  hMg,
  hOl,
  xks,
  xQt,
  pMg,
  AQt = L({
    "notifications.js"() {
      "use strict";

      E(), Gs(), nT(), qt(), Ve(), bi(), gu(), ho(), fQt(), hu(), uMg = class extends at {
        constructor(t, e) {
          super(), this.item = t, this.onClose = e, this._onDidClose = this._register(new Ze()), this.onDidClose = this._onDidClose.event, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.registerListeners();
        }
        registerListeners() {
          this._register(this.item.onDidChangeVisibility(t => this._onDidChangeVisibility.fire(t))), sn.once(this.item.onDidClose)(() => {
            this._onDidClose.fire(), this.dispose();
          });
        }
        get progress() {
          return this.item.progress;
        }
        updateSeverity(t) {
          this.item.updateSeverity(t);
        }
        updateMessage(t) {
          this.item.updateMessage(t);
        }
        updateActions(t) {
          this.item.updateActions(t);
        }
        close() {
          this.onClose(this.item), this.dispose();
        }
      }, dOl = class Thy extends at {
        constructor() {
          super(...arguments), this._onDidChangeNotification = this._register(new Ze()), this.onDidChangeNotification = this._onDidChangeNotification.event, this._onDidChangeStatusMessage = this._register(new Ze()), this.onDidChangeStatusMessage = this._onDidChangeStatusMessage.event, this._onDidChangeFilter = this._register(new Ze()), this.onDidChangeFilter = this._onDidChangeFilter.event, this._notifications = [], this.filter = {
            global: LT.OFF,
            sources: new Map()
          };
        }
        get notifications() {
          return this._notifications;
        }
        get statusMessage() {
          return this._statusMessage;
        }
        setFilter(e) {
          let n = !1;
          typeof e.global == "number" && (n = this.filter.global !== e.global, this.filter.global = e.global);
          let i = !1;
          e.sources && (i = !jPo(this.filter.sources, e.sources), this.filter.sources = e.sources), (n || i) && this._onDidChangeFilter.fire({
            global: n ? e.global : void 0,
            sources: i ? e.sources : void 0
          });
        }
        addNotification(e) {
          (e.source === "Github.copilot" || typeof e.source != "string" && e.source?.id === "Github.copilot") && (e = {
            ...e,
            message: "From COPILOT: " + e.message
          });
          const n = this.createViewItem(e);
          return n ? (this.findNotification(n)?.close(), this._notifications.splice(0, 0, n), this._onDidChangeNotification.fire({
            item: n,
            index: 0,
            kind: 0
          }), new uMg(n, r => this.onClose(r))) : Thy.NO_OP_NOTIFICATION;
        }
        onClose(e) {
          const n = this.findNotification(e);
          n && n !== e ? n.close() : e.close();
        }
        findNotification(e) {
          return this._notifications.find(n => n.equals(e));
        }
        createViewItem(e) {
          const n = xks.create(e, this.filter);
          if (!n) return;
          const i = (o, a) => {
              const l = this._notifications.indexOf(n);
              l >= 0 && this._onDidChangeNotification.fire({
                item: n,
                index: l,
                kind: o,
                detail: a
              });
            },
            r = n.onDidChangeExpansion(() => i(2)),
            s = n.onDidChangeContent(o => i(1, o.kind));
          return sn.once(n.onDidClose)(() => {
            r.dispose(), s.dispose();
            const o = this._notifications.indexOf(n);
            o >= 0 && (this._notifications.splice(o, 1), this._onDidChangeNotification.fire({
              item: n,
              index: o,
              kind: 3
            }));
          }), n;
        }
        showStatusMessage(e, n) {
          const i = pMg.create(e, n);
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
      }, dOl.NO_OP_NOTIFICATION = new Cxr(), dMg = dOl, hMg = class extends at {
        constructor() {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._state = Object.create(null);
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
        total(t) {
          this._state.total !== t && (this._state.total = t, this._state.infinite = void 0, this._state.done = void 0, this._onDidChange.fire());
        }
        worked(t) {
          typeof this._state.worked == "number" ? this._state.worked += t : this._state.worked = t, this._state.infinite = void 0, this._state.done = void 0, this._onDidChange.fire();
        }
      }, hOl = class PGn extends at {
        constructor(e, n, i, r, s, o, a, l, c, u, d, h, p) {
          super(), this.id = e, this._severity = n, this._sticky = i, this._priority = r, this._message = s, this._source = o, this._toastDurationMs = c, this._toastTitle = u, this._toastDescription = d, this._toastCode = h, this._closeNotificationOnToastDismiss = p, this._visible = !1, this._onDidChangeExpansion = this._register(new Ze()), this.onDidChangeExpansion = this._onDidChangeExpansion.event, this._onDidClose = this._register(new Ze()), this.onDidClose = this._onDidClose.event, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, a && this.setProgress(a), this.setActions(l);
        }
        static create(e, n) {
          if (!e || !e.message || Ra(e.message)) return;
          let i;
          typeof e.severity == "number" ? i = e.severity : i = ii.Info;
          const r = PGn.parseNotificationMessage(e.message);
          if (!r) return;
          let s;
          e.actions ? s = e.actions : kDo(e.message) && (s = {
            primary: e.message.actions
          });
          let o = e.priority ?? $S.DEFAULT;
          return (o === $S.DEFAULT || o === $S.OPTIONAL) && i !== ii.Error && (n.global === LT.ERROR || NKo(e.source) && n.sources.get(e.source.id) === LT.ERROR) && (o = $S.SILENT), new PGn(e.id, i, e.sticky, o, r, e.source, e.progress, s, e.toastDurationMs, e.toastTitle, e.toastDescription, e.toastCode, e.closeNotificationOnToastDismiss);
        }
        static parseNotificationMessage(e) {
          let n;
          if (e instanceof Error ? n = Gg(e, !1) : typeof e == "string" && (n = e), !n) return;
          const i = n;
          n.length > PGn.MAX_MESSAGE_LENGTH && (n = `${n.substr(0, PGn.MAX_MESSAGE_LENGTH)}...`), n = n.replace(/(\r\n|\n|\r)/gm, " ").trim();
          const r = lNi(n);
          return {
            raw: i,
            linkedText: r,
            original: e
          };
        }
        setProgress(e) {
          e.infinite ? this.progress.infinite() : e.total && (this.progress.total(e.total), e.worked && this.progress.worked(e.worked));
        }
        setActions(e = {
          primary: [],
          secondary: []
        }) {
          this._actions = {
            primary: Array.isArray(e.primary) ? e.primary : [],
            secondary: Array.isArray(e.secondary) ? e.secondary : []
          }, this._expanded = e.primary && e.primary.length > 0;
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
          const e = this.hasActions;
          return !!(e && this._severity === ii.Error || !e && this._expanded || this._progress && !this._progress.state.done);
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
          return this._progress || (this._progress = this._register(new hMg()), this._register(this._progress.onDidChange(() => this._onDidChangeContent.fire({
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
        updateSeverity(e) {
          e !== this._severity && (this._severity = e, this._onDidChangeContent.fire({
            kind: 0
          }));
        }
        updateMessage(e) {
          const n = PGn.parseNotificationMessage(e);
          !n || n.raw === this._message.raw || (this._message = n, this._onDidChangeContent.fire({
            kind: 1
          }));
        }
        updateActions(e) {
          this.setActions(e), this._onDidChangeContent.fire({
            kind: 2
          });
        }
        updateVisibility(e) {
          this._visible !== e && (this._visible = e, this._onDidChangeVisibility.fire(e));
        }
        expand() {
          this._expanded || !this.canCollapse || (this._expanded = !0, this._onDidChangeExpansion.fire());
        }
        collapse(e) {
          !this._expanded || !this.canCollapse || (this._expanded = !1, e || this._onDidChangeExpansion.fire());
        }
        toggle() {
          this._expanded ? this.collapse() : this.expand();
        }
        close() {
          this._onDidClose.fire(), this.dispose();
        }
        equals(e) {
          if (this.hasProgress || e.hasProgress) return !1;
          if (typeof this.id == "string" || typeof e.id == "string") return this.id === e.id;
          if (typeof this._source == "object") {
            if (this._source.label !== e.source || this._source.id !== e.sourceId) return !1;
          } else if (this._source !== e.source) return !1;
          if (this._message.raw !== e.message.raw) return !1;
          const n = this._actions && this._actions.primary || [],
            i = e.actions && e.actions.primary || [];
          return dm(n, i, (r, s) => r.id + r.label === s.id + s.label);
        }
      }, hOl.MAX_MESSAGE_LENGTH = 1e3, xks = hOl, xQt = class Ehy extends rl {
        constructor(e, n) {
          super(e, n.label, void 0, !0, async () => {
            n.run(), this._onDidRun.fire();
          }), this._onDidRun = this._register(new Ze()), this.onDidRun = this._onDidRun.event, this._keepOpen = !!n.keepOpen, this._menu = !n.isSecondary && n.menu ? n.menu.map((i, r) => new Ehy(`${e}.${r}`, i)) : void 0;
        }
        get menu() {
          return this._menu;
        }
        get keepOpen() {
          return this._keepOpen;
        }
      }, pMg = class {
        static create(t, e) {
          if (!t || Ra(t)) return;
          let n;
          if (t instanceof Error ? n = Gg(t, !1) : typeof t == "string" && (n = t), !!n) return {
            message: n,
            options: e
          };
        }
      };
    }
  });
function mMg(t) {
  return t.instantiationService.invokeFunction(e => e.get(Ql));
}
function gP0(t) {
  return t.instantiationService.invokeFunction(e => e.get(iKe));
}
function fMg(t) {
  if (!t || t.length === 0) return;
  const e = t.map(a => ({
    bug: a,
    location: a.locations?.[0]
  })).filter(a => a.location && typeof a.location.file == "string" && typeof a.location.startLine == "number");
  if (e.length === 0) return;
  const n = [],
    i = new Map();
  for (const a of e) {
    const l = a.location.file;
    i.has(l) || (n.push(l), i.set(l, [])), i.get(l).push(a);
  }
  const r = n[0],
    s = i.get(r);
  s.sort((a, l) => a.location.startLine - l.location.startLine);
  const o = s[0].location;
  return {
    file: o.file,
    line: o.endLine,
    endLine: o.endLine
  };
}
function vP0(t) {
  let e = 0;
  for (const n of t) for (const i of n.chunks) for (const r of i.lines) (r.startsWith("+") && !r.startsWith("+++") || r.startsWith("-") && !r.startsWith("---")) && e++;
  return e;
}
async function GNi(t) {
  await t.viewsService.openView(WNi, !0);
  const e = t.viewDescriptorService.getViewContainerByViewId(WNi);
  if (!e) return;
  const n = t.viewsService.getActiveViewPaneContainerWithId(e.id);
  if (!n) return;
  const i = new Set([WNi, "workbench.scm", "workbench.scm.repositories"]);
  for (const r of n.views) i.has(r.id) || r.setExpanded(!1);
}
function _P0() {
  J9e.clear();
  for (const t of Array.from(Z9e)) try {
    t.close();
  } finally {
    Z9e.delete(t);
  }
}
function k3n(t, e, n, i) {
  const r = t.notificationService.notify({
    severity: e,
    message: n,
    sticky: !1
  });
  Z9e.add(r), sn.once(r.onDidClose)(() => {
    Z9e.delete(r);
  }), i !== void 0 && setTimeout(() => r.close(), i);
}
function bP0(t, e, n, i) {
  if (n <= 0) return;
  let r = J9e.get(e);
  if (!(r && r.dismissedByUser === !0)) if (r || (r = {
    handle: void 0,
    dismissedByUser: !1,
    closedByProgram: !1
  }, J9e.set(e, r)), r.handle) r.handle.updateSeverity(ii.Warning), r.handle.updateMessage(i), r.handle.updateActions({
    primary: []
  });else {
    const s = t.notificationService.notify({
      severity: ii.Warning,
      message: i,
      sticky: !0
    });
    r.handle = s, Z9e.add(s), sn.once(s.onDidClose)(() => {
      Z9e.delete(s);
      const o = J9e.get(e);
      o && (o.closedByProgram === !1 ? (o.dismissedByUser = !0, o.handle = void 0) : J9e.delete(e));
    }), s.updateActions({
      primary: []
    });
  }
}
async function yP0(t, e, n, i, r) {
  const s = Math.floor(Math.random() * e.length),
    o = e[s],
    a = o.to ?? o.from ?? "unknown";
  let l = 1;
  const c = [];
  for (const d of o.chunks) {
    let h = d.newStart;
    for (const p of d.lines) p.startsWith("+") && !p.startsWith("+++") && c.push(h), p.startsWith("-") || h++;
  }
  c.length > 0 && (l = c[Math.floor(Math.random() * c.length)]);
  const u = new aBt({
    id: `fake-bug-${crypto.randomUUID()}`,
    title: "Potential issue detected (FAKE DEV MODE)",
    description: "This is a fake bug generated for frontend development. The agent_review_fake_dev feature flag is enabled.",
    severity: "medium",
    category: "logic",
    confidence: .85,
    locations: [{
      file: a,
      startLine: l,
      endLine: l,
      codeLines: []
    }]
  });
  n.markStreaming(i), r?.onStatus?.("Analyzing changes..."), n.appendStatus("Analyzing changes...", i), await new Promise(d => setTimeout(d, 500)), r?.onProgress?.(50), n.updateProgress(50, i), await new Promise(d => setTimeout(d, 500)), r?.onStatus?.("Found 1 potential issue"), n.appendStatus("Found 1 potential issue", i), r?.onBugs?.([u]), n.setBugs([u], i), r?.onProgress?.(100), n.updateProgress(100, i), pOl(t, i, 1, "Agent Review complete - Found 1 potential issue"), n.complete(i);
}
function pOl(t, e, n, i) {
  let r = J9e.get(e);
  if (!(r && r.dismissedByUser === !0)) {
    if (r || (r = {
      handle: void 0,
      dismissedByUser: !1,
      closedByProgram: !1
    }, J9e.set(e, r)), r.handle) r.handle.updateSeverity(n > 0 ? ii.Warning : ii.Success), r.handle.updateMessage(i), r.handle.updateActions({
      primary: []
    });else {
      const s = t.notificationService.notify({
        severity: n > 0 ? ii.Warning : ii.Success,
        message: i,
        sticky: !0
      });
      r.handle = s, Z9e.add(s), sn.once(s.onDidClose)(() => {
        Z9e.delete(s);
        const o = J9e.get(e);
        o && (o.closedByProgram === !1 ? (o.dismissedByUser = !0, o.handle = void 0) : J9e.delete(e));
      }), s.updateActions({
        primary: []
      });
    }
    r.handle && setTimeout(() => {
      const s = J9e.get(e);
      !s || !s.handle || (s.closedByProgram = !0, s.handle.close());
    }, 3e4);
  }
}
function SP0(t, e) {
  return new xQt("bugbot-learn-more", {
    label: "Learn More",
    keepOpen: !0,
    run: () => {
      t.open(st.parse(e));
    }
  });
}
function kP0(t) {
  return new xQt("bugbot-open-settings", {
    label: "Settings",
    keepOpen: !0,
    run: () => t.executeCommand(hP, "git-prs", Hds)
  });
}
function wP0(t, e, n, i, r) {
  const s = typeof t == "number" ? t : void 0;
  return typeof s == "number" && s > e ? (n?.onProgress?.(s), i.updateProgress(s, r), s) : e;
}
async function CP0(t, e, n, i, r, s, o) {
  if (Rl.localMode) return;
  const a = t.instantiationService.invokeFunction(O => O.get(zT));
  if (!dL(a, "agent-review")) throw new ECe("agent-review");
  const u = await t.instantiationService.createInstance(gb, {
      service: C4e,
      headerInjector: async () => i !== void 0 ? bh(i) : {}
    }).get(),
    [d, h] = Yp().withCancel();
  if (n.addEventListener("abort", h, {
    once: !0
  }), n.aborted) {
    h();
    return;
  }
  const p = new mPe(void 0);
  p.push(new Poi({
    message: {
      case: "start",
      value: e
    }
  }));
  const f = u.streamBugBotAgentic(p, {
      signal: n
    }),
    g = t.instantiationService.invokeFunction(O => O.get(Vbe)),
    b = t.workspaceContextService.getWorkspace().folders.map(O => O.uri.fsPath),
    y = g.createRemoteAccessor(async O => ({
      approved: !1
    }), async (O, U, j, $) => ({
      action: "decline"
    }), async O => {}, {
      workspacePaths: b
    }, () => Promise.resolve({
      allow: [],
      deny: [],
      approvalMode: "unrestricted",
      userConfiguredPolicy: {
        type: "workspace_readonly",
        networkAccess: !1
      }
    }), sn.None, new uSl()),
    S = t.instantiationService.invokeFunction(O => O.get(Pr)).checkFeatureGate("git_diff_collect_stderr", {
      disableExposureLog: !1
    }),
    k = mis.fromResources(y, {
      includeGitStderrInThrows: S
    });
  let w = 0,
    T = !1,
    I = 0,
    A,
    P = !1,
    M = !1;
  async function N() {
    if (n.aborted) return;
    const O = performance.now(),
      U = new mPe(void 0),
      j = {
        write: async W => {
          W instanceof m6e ? p.push(new Poi({
            message: {
              case: "execClientMessage",
              value: W
            }
          })) : W instanceof Eve && p.push(new Poi({
            message: {
              case: "execClientControlMessage",
              value: W
            }
          }));
        }
      },
      H = new Ptl(U, j, k).run(d);
    try {
      for await (const W of f) {
        if (n.aborted) break;
        if (W.message.case === "execServerMessage") U.push(W.message.value);else if (W.message.case === "execServerControlMessage") U.push(W.message.value);else if (W.message.case === "bugbotResponse") {
          const z = W.message.value;
          if (!M) {
            const Y = z.trialNotification;
            if (Y?.show === !0) {
              const Q = Y.message ?? "This is your last free Agent Review run. Future runs will be billed at your plan rate.",
                X = t.instantiationService.invokeFunction(se => se.get(oc)),
                ee = t.instantiationService.invokeFunction(se => se.get(sr)),
                te = Y.learnMoreUrl ?? "https://cursor.com/docs/agent/review#agent-review",
                ie = t.notificationService.notify({
                  severity: ii.Info,
                  message: Q,
                  sticky: !0
                }),
                re = [];
              te !== void 0 && re.push(SP0(X, te)), re.push(kP0(ee)), ie.updateActions({
                primary: re
              }), Z9e.add(ie), sn.once(ie.onDidClose)(() => {
                Z9e.delete(ie);
              }), M = !0;
            }
          }
          const K = z.status;
          if (K !== void 0 && K.message !== void 0 && K.message !== "" && (A = K.message, w = wP0(K.iterationsCompleted, w, o, r, s), o?.onStatus?.(K.message), r.appendStatus(K.message, s), K.status === WEr.ERROR)) {
            P = !0, T = !0, r.error(s);
            let Y;
            K.message.includes("insufficient funds") && (Y = "insufficient funds"), t.analyticsService.trackEvent("bug_bot.error", {
              reason: Y,
              request_id: s
            }), Y === "insufficient funds" && t.analyticsService.trackEvent("bug_bot.billing_error", {
              reason: Y,
              request_id: s
            }), k3n(t, ii.Error, K.message);
          }
          if (z.bugReports !== void 0 && z.bugReports.bugReports.length > 0) {
            const Y = z.bugReports.bugReports;
            I = Y.length, o?.onBugs?.(Y), r.setBugs(Y, s);
            const Q = K?.message && K.message !== "" ? K.message : void 0;
            Q !== void 0 && bP0(t, s, I, Q);
          }
          if (K?.status === WEr.DONE && K?.message !== void 0 && K.message !== "") {
            T = !0;
            const Y = z.bugReports?.bugReports.length ?? 0,
              Q = K.message;
            t.analyticsService.trackEvent("bug_bot.run_complete", {
              issue_count: Y,
              user_latency_ms: performance.now() - O
            }), pOl(t, s, Y, Q);
          }
        }
      }
    } finally {
      U.end(), n.aborted || (await H);
    }
  }
  try {
    await N(), !T && !n.aborted && !P && typeof A == "string" && A !== "" && pOl(t, s, I, A);
  } catch (O) {
    if (!P) throw O;
  } finally {
    y.dispose(), p.end(), h();
  }
}
async function w3n(t, e) {
  const n = gP0(t),
    i = t.instantiationService.invokeFunction(u => u.get(Pr)),
    r = t.instantiationService.invokeFunction(u => u.get(zT));
  if (!dL(r, "agent-review")) {
    e.inBackgroundSubsidized !== !0 && t.notificationService.info(`Agent Review: ${Nmn}`);
    return;
  }
  e.inBackgroundSubsidized !== !0 && QEt.triggerAd();
  const o = Lh(t.storageService, "bugbotIncludeSubmodules") ?? !0,
    a = Lh(t.storageService, "bugbotIncludeUntrackedFiles") ?? !0;
  _P0();
  let l, c;
  try {
    const u = e.where.source.kind;
    let d, h;
    if (u === "pendingDiffs" || u === "allAgentChanges") {
      const {
        composerId: ee
      } = mOl(t);
      d = ee;
    }
    if (e.where.source.kind === "workingTree") {
      const ee = e.where.source.baseRef;
      if (typeof ee == "string") {
        const te = ee.trim();
        te.length > 0 && (h = te);
      }
    }
    const p = n.beginRun({
      sourceKind: u,
      composerId: d,
      instructionText: (e.instructionText ?? "").trim().length > 0 ? (e.instructionText ?? "").trim() : void 0,
      baseRef: h
    });
    l = p.runId;
    const f = p.signal,
      g = mMg(t),
      _ = e.instructionText ? `Agent Review: ${e.instructionText}` : "Agent Review";
    if ([c] = g.registerNewGeneration({
      metadata: {
        type: "bugbot",
        textDescription: _
      }
    }), f.aborted) {
      n.complete(l);
      return;
    }
    const b = await t.everythingProviderService.waitForCommandEverythingProvider(1500, cxn.ComputeLocalContext),
      y = i.getDynamicConfig("editor_bugbot_config", {
        disableExposureLog: !1
      }),
      S = typeof y.context_lines == "number" && y.context_lines >= 0 ? y.context_lines : 10,
      k = async ee => ee.kind === "pendingDiffs" ? {
        kind: "pendingDiffs",
        files: (await TP0(t)).files
      } : ee.kind === "allAgentChanges" ? {
        kind: "pendingDiffs",
        files: (await EP0(t)).files
      } : ee,
      w = {
        submodules: o,
        untracked: a,
        bugbotRules: !0,
        context: S
      },
      T = [];
    if (e.where.location === "workspace") {
      const ee = t.workspaceContextService.getWorkspace().folders[e.where.index];
      T.push({
        workspaceFolderIdx: e.where.index,
        source: await k(e.where.source),
        includes: w,
        requestId: c,
        repoRoot: ee !== void 0 ? Eks(ee.uri) : void 0
      });
    } else if (e.where.location === "repo") {
      const ee = t.workspaceContextService.getWorkspaceFolder(e.where.rootUri);
      T.push({
        workspaceFolderIdx: ee?.index ?? 0,
        source: await k(e.where.source),
        includes: w,
        requestId: c,
        repoRoot: Eks(e.where.rootUri)
      });
    } else if (e.where.location === "allWorkspaces") {
      const ee = await k(e.where.source);
      for (const te of t.workspaceContextService.getWorkspace().folders) T.push({
        workspaceFolderIdx: te.index,
        source: ee,
        includes: w,
        requestId: c,
        repoRoot: Eks(te.uri)
      });
    }
    const I = (await b.runCommand(cxn.ComputeLocalContext, T)) ?? [];
    if (f.aborted) {
      n.complete(l);
      return;
    }
    const A = [];
    for (const ee of I) "error" in ee ? k3n(t, ii.Error, ee.error) : A.push(ee);
    if (A.length === 0) {
      e?.onStatus?.("No local context available"), n.complete(l);
      return;
    }
    const P = [],
      M = [],
      N = t.workspaceContextService.getWorkspace().folders;
    let O = !1;
    for (const [ee, te] of A.entries()) {
      const ie = T[ee];
      if (ie.source.kind === "pendingDiffs") {
        if (O) continue;
        O = !0, M.push(...te.contextFiles), P.push(...te.gitDiff.diffs);
      } else {
        const re = N[ie.workspaceFolderIdx].uri,
          se = await t.cursorIgnoreService.filterCursorIgnoredFiles(te.contextFiles, le => st.joinPath(re, le.relativeWorkspacePath), "bugbot"),
          oe = se && (await t.cursorIgnoreService.filterCursorIgnoredFiles(te.gitDiff.diffs, le => st.joinPath(re, le.from ?? le.to ?? ""), "bugbot"));
        if (se === void 0 || oe === void 0) {
          e?.onStatus?.(".cursorignore rules have not loaded"), e.inBackgroundSubsidized !== !0 && k3n(t, ii.Info, "Review skipped: .cursorignore rules have not loaded, so changed files could not be checked.", 4e3), n.clear(l);
          return;
        }
        M.push(...se), P.push(...oe);
      }
    }
    if (vP0(P) < gMg) {
      e?.onStatus?.("Not enough changes to review"), e.inBackgroundSubsidized !== !0 && k3n(t, ii.Info, "Not enough changes to review.", 4e3), n.clear(l);
      return;
    }
    const U = new Oj({
        diffs: P.map(ee => new Stt({
          from: ee.from ?? "",
          to: ee.to ?? "",
          added: ee.added ?? 0,
          removed: ee.removed ?? 0,
          chunks: ee.chunks.map(te => new Yfn({
            content: te.content,
            lines: te.lines,
            oldStart: te.oldStart,
            oldLines: te.oldLines,
            newStart: te.newStart,
            newLines: te.newLines
          }))
        })),
        diffType: DAe.DIFF_TO_HEAD
      }),
      j = M.map(ee => new VN({
        relativeWorkspacePath: ee.relativeWorkspacePath,
        contents: ee.contents
      }));
    if (i.checkFeatureGate("agent_review_fake_dev", {
      disableExposureLog: !1
    }) && P.length > 0) {
      await yP0(t, P, n, l, e);
      return;
    }
    const H = A.map(ee => ee.bugbotRules).flat().join(`

`),
      W = (e?.instructionText ?? "").trim(),
      z = H.trim().length > 0,
      K = W.length > 0;
    let G;
    if (z || K) {
      const ee = [];
      z && ee.push(H), K && ee.push(`[EXTREMELY IMPORTANT] User instructions for this run:
${W}`), G = ee.join(`

`);
    }
    const Y = Lh(t.storageService, "bugbotDeepReviewDefault"),
      Q = e?.deepReview ?? Y ?? !1,
      X = new Nwr({
        gitDiff: U,
        contextFiles: j,
        ...(G !== void 0 ? {
          userInstructions: G
        } : {}),
        inBackgroundSubsidized: e?.inBackgroundSubsidized === !0,
        deepReview: Q
      });
    n.markStreaming(l), await CP0(t, X, f, c, n, l, e);
  } catch (u) {
    if (u instanceof Ts && u.code === tr.Canceled) k3n(t, ii.Info, "Agent Review cancelled", 3e3);else {
      l && n.error(l), console.error("[runEditorBugbot] failed to run review", u);
      let h = "Failed to run review",
        p;
      if (u instanceof Ts) {
        const f = u.findDetails(Mb).at(0);
        p = f?.details?.title || f?.details?.detail, typeof p == "string" && p.trim().length > 0 && (h = p);
      }
      t.analyticsService.trackEvent("bug_bot.error", {
        reason: p,
        request_id: l
      }), k3n(t, ii.Error, h);
    }
  } finally {
    n.complete(l), c && mMg(t).removeInprogressAIGeneration(c);
  }
}
function mOl(t) {
  const n = t.instantiationService.invokeFunction(i => i.get(no)).selectedComposerId;
  if (!n) throw new Error("No active composer");
  return {
    composerId: n
  };
}
async function TP0(t) {
  const {
      composerId: e
    } = mOl(t),
    n = t.instantiationService.invokeFunction(s => s.get(rMe)),
    {
      resources: i
    } = await n.getResources({
      mode: i_.Pending,
      composerId: e,
      omitTextModelCreation: !0
    }),
    r = [];
  for (const s of i) {
    const o = s.modifiedContents,
      a = s.originalContents;
    if (o === void 0) continue;
    const l = s.goToFileUri ?? s.modifiedUri;
    if (!l) continue;
    const c = Exn(t.workspaceContextService, l) ?? l.path.replace(/^\//, "");
    r.push({
      relativePath: c,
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
async function EP0(t) {
  const {
      composerId: e
    } = mOl(t),
    n = t.instantiationService.invokeFunction(s => s.get(rMe)),
    {
      resources: i
    } = await n.getResources({
      mode: i_.All,
      composerId: e,
      omitTextModelCreation: !0
    }),
    r = [];
  for (const s of i) {
    const o = s.modifiedContents,
      a = s.originalContents;
    if (o === void 0) continue;
    const l = s.goToFileUri ?? s.modifiedUri;
    if (!l) continue;
    const c = Exn(t.workspaceContextService, l) ?? l.path.replace(/^\//, "");
    r.push({
      relativePath: c,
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
var gMg,
  Z9e,
  J9e,
  C3n = L({
    "runEditorBugbot.js"() {
      "use strict";

      E(), ym(), _a(), uI(), sU(), Gs(), Hm(), Hl(), flt(), $Ri(), uOl(), Sn(), Gd(), qu(), cC(), Cze(), lBt(), cM(), cMg(), uAt(), bs(), qt(), wu(), jc(), fT(), $B(), Zse(), Kg(), Ef(), lTe(), uie(), dV(), kc(), ds(), ba(), UO(), AQt(), gMg = 10, Z9e = new Set(), J9e = new Map();
    }
  });
function vMg(t, e, n) {
  const i = Object.create(null),
    r = [...t].sort((a, l) => HEi(a, l, e, !0, F8, i)),
    s = [],
    o = new od();
  for (const a of r) {
    const l = a.resource;
    if (!(!l || o.has(l))) {
      if (!a.highlights) {
        const {
          score: c
        } = mV(a, e, !0, F8, i);
        if (!c) continue;
      }
      if (o.set(l, !0), s.push(a), s.length >= n) break;
    }
  }
  return s;
}
async function dAt(t, e) {
  try {
    const n = await t.stat(e);
    return n.isFile ? "file" : n.isDirectory ? "directory" : void 0;
  } catch {
    return;
  }
}
async function fOl(t, e) {
  return (await dAt(t, e)) === "file";
}
async function gOl(t, e) {
  return (await dAt(t, e)) === "directory";
}
function IP0(t) {
  return t.length <= 1 || /^[A-Za-z]:[\\/]?$/u.test(t) ? t : t.replace(/[\\/]+$/u, "");
}
function xP0(t) {
  return !t.includes("/") && !t.includes("\\");
}
function T3n(t) {
  return {
    fileService: t.get(Vr),
    workspaceContextService: t.get(kr),
    instantiationService: t.get(_n)
  };
}
function _Mg(t) {
  let e = yOl.get(t);
  return e || (e = new Map(), yOl.set(t, e)), e;
}
function bMg(t, e) {
  const {
    fileService: n,
    workspaceContextService: i
  } = t;
  if (n.isDisposed || i.isDisposed || typeof n.onDidFilesChange != "function" || typeof i.onDidChangeWorkspaceFolders != "function") {
    qNi.get(n)?.dispose(), qNi.delete(n);
    return;
  }
  if (qNi.has(n)) return;
  const r = nF(new Pt()),
    s = () => {
      e.clear(), Aks.get(n)?.lookups.clear();
    };
  r.add(n.onDidFilesChange(o => {
    (o.gotAdded() || o.gotDeleted()) && s();
  })), r.add(i.onDidChangeWorkspaceFolders(s)), qNi.set(n, r);
}
function yMg(t, e, n, i, r) {
  const s = t.get(e);
  if (s && (s.staleAt === void 0 || Date.now() < s.staleAt)) return s.promise;
  t.size >= n && t.clear();
  const o = {
    promise: i(),
    staleAt: void 0
  };
  return t.set(e, o), o.promise.then(a => {
    a === void 0 ? o.staleAt = Date.now() + bOl : r !== void 0 && (o.staleAt = Date.now() + r);
  }, () => {
    t.get(e) === o && t.delete(e);
  }), o.promise;
}
function AP0(t) {
  let e = Aks.get(t);
  return e || (e = {
    lookups: new Map(),
    providerWaits: new Map(),
    activating: new Set()
  }, Aks.set(t, e)), e;
}
function RP0(t, {
  providerWaits: e
}, n) {
  if (t.hasProvider(n)) return Promise.resolve();
  const {
    scheme: i
  } = n;
  let r = e.get(i);
  return r || (r = sn.toPromise(sn.filter(t.onDidChangeFileSystemProviderRegistrations, s => s.added && s.scheme === i)).finally(() => e.delete(i)), e.set(i, r)), r;
}
function PP0(t, {
  activating: e
}, n) {
  const {
    scheme: i
  } = n;
  e.has(i) || (e.add(i), t.canHandleResource(n).catch(() => !1).finally(() => e.delete(i)));
}
async function vOl(t, e, n) {
  const i = t.trim();
  if (!i || n?.isCancellationRequested) return;
  const r = async () => (await _Ol(i, e)) ?? SMg(i, e);
  if (n === void 0) return r();
  const {
      fileService: s,
      workspaceContextService: o
    } = e,
    a = o.resolveRelativePath(i),
    l = AP0(s);
  s.hasProvider(a) || PP0(s, l, a), bMg(e, _Mg(s));
  const c = yMg(l.lookups, i, TMg, async () => (await RP0(s, l, a), r()), bOl);
  return MP0(c, n);
}
function MP0(t, e) {
  let n = SOl.get(t);
  if (!n) {
    const r = {
        waiters: new Set()
      },
      s = o => {
        r.settled = {
          uri: o
        };
        for (const a of r.waiters) a(o);
      };
    t.then(s, () => s(void 0)), SOl.set(t, r), n = r;
  }
  if (n.settled) return Promise.resolve(n.settled.uri);
  const {
    waiters: i
  } = n;
  return new Promise(r => {
    const s = e.onCancellationRequested(() => o(void 0));
    i.add(o);
    function o(a) {
      i.delete(o), s.dispose(), r(a);
    }
  });
}
async function _Ol(t, e) {
  const {
      fileService: n,
      workspaceContextService: i
    } = e,
    r = i.resolveRelativePath(t);
  if (r && (await fOl(n, r))) return r;
}
async function SMg(t, e) {
  const {
    fileService: n
  } = e;
  if (e.searchFilePicks) return wMg(t, e);
  const i = _Mg(n);
  return bMg(e, i), yMg(i, t, CMg, () => wMg(t, e));
}
async function kMg(t, e) {
  const n = IP0(t.trim());
  if (!n) return;
  const {
      fileService: i,
      workspaceContextService: r
    } = e,
    s = r.resolveRelativePath(n);
  if (s && (await gOl(i, s))) return s;
  const o = r.getWorkspace().folders;
  if (o.length > 1) for (const a of o) {
    const l = js(a.uri, n);
    if (await gOl(i, l)) return l;
  }
}
async function wMg(t, e) {
  const {
      fileService: n,
      instantiationService: i
    } = e,
    r = qB(t),
    s = e.searchFilePicks ? await e.searchFilePicks(r) : await DP0(i, r);
  if (s.length === 0) return;
  if (xP0(t)) {
    const a = new Map();
    for (const c of s) !c.resource || Ta(c.resource) !== t || a.set(c.resource.toString(), c.resource);
    if (a.size !== 1) return;
    const l = a.values().next().value;
    return l && (await fOl(n, l)) ? l : void 0;
  }
  const o = vMg(s, r, s.length);
  for (const a of o) if (a.resource && (await fOl(n, a.resource))) return a.resource;
}