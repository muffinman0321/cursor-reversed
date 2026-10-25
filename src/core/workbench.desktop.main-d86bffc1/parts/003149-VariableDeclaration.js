var _ei = class extends Ee {
  constructor(e, t) {
    super(), this.editorService = e, this.statusbarService = t, this.paneInitialScrollTop = new Map(), this.syncScrollDispoasbles = this._register(new We()), this.paneDisposables = new We(), this.statusBarEntry = this._register(new on()), this.isActive = !1, this._reentrancyBarrier = new MZo(), this.registerActions();
  }
  registerActiveListeners() {
    this.syncScrollDispoasbles.add(this.editorService.onDidVisibleEditorsChange(() => this.trackVisiblePanes()));
  }
  activate() {
    this.registerActiveListeners(), this.trackVisiblePanes();
  }
  toggle() {
    this.isActive ? this.deactivate() : this.activate(), this.isActive = !this.isActive, this.toggleStatusbarItem(this.isActive);
  }
  trackVisiblePanes() {
    this.paneDisposables.clear(), this.paneInitialScrollTop.clear();
    for (const e of this.getAllVisiblePanes()) Lgs(e) && (this.paneInitialScrollTop.set(e, e.getScrollPosition()), this.paneDisposables.add(e.onDidChangeScroll(() => this._reentrancyBarrier.runExclusivelyOrSkip(() => {
      this.onDidEditorPaneScroll(e);
    }))));
  }
  onDidEditorPaneScroll(e) {
    const t = this.paneInitialScrollTop.get(e);
    if (t === void 0) throw new Error("Scrolled pane not tracked");
    if (!Lgs(e)) throw new Error("Scrolled pane does not support scrolling");
    const n = e.getScrollPosition(),
      i = {
        scrollTop: n.scrollTop - t.scrollTop,
        scrollLeft: n.scrollLeft !== void 0 && t.scrollLeft !== void 0 ? n.scrollLeft - t.scrollLeft : void 0
      };
    for (const r of this.getAllVisiblePanes()) {
      if (r === e || !Lgs(r)) continue;
      const s = this.paneInitialScrollTop.get(r);
      if (s === void 0) throw new Error("Could not find initial offset for pane");
      const o = r.getScrollPosition(),
        a = {
          scrollTop: s.scrollTop + i.scrollTop,
          scrollLeft: s.scrollLeft !== void 0 && i.scrollLeft !== void 0 ? s.scrollLeft + i.scrollLeft : void 0
        };
      o.scrollTop === a.scrollTop && o.scrollLeft === a.scrollLeft || r.setScrollPosition(a);
    }
  }
  getAllVisiblePanes() {
    const e = [];
    for (const t of this.editorService.visibleEditorPanes) {
      if (t instanceof y9) {
        const n = t.getPrimaryEditorPane(),
          i = t.getSecondaryEditorPane();
        n && e.push(n), i && e.push(i);
        continue;
      }
      e.push(t);
    }
    return e;
  }
  deactivate() {
    this.paneDisposables.clear(), this.syncScrollDispoasbles.clear(), this.paneInitialScrollTop.clear();
  }
  toggleStatusbarItem(e) {
    if (e) {
      if (!this.statusBarEntry.value) {
        const t = k(9344, null),
          n = k(9345, null);
        this.statusBarEntry.value = this.statusbarService.addEntry({
          name: t,
          text: t,
          tooltip: n,
          ariaLabel: t,
          command: {
            id: "workbench.action.toggleLockedScrolling",
            title: ""
          },
          kind: "prominent",
          showInAllWindows: !0
        }, "status.scrollLockingEnabled", 1, 102);
      }
    } else this.statusBarEntry.clear();
  }
  registerActions() {
    const e = this;
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.toggleLockedScrolling",
          title: {
            ...De(9349, "Toggle Locked Scrolling Across Editors"),
            mnemonicTitle: k(9346, null)
          },
          category: Kn.View,
          f1: !0,
          metadata: {
            description: k(9347, null)
          }
        });
      }
      run() {
        e.toggle();
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.holdLockedScrolling",
          title: {
            ...De(9350, "Hold Locked Scrolling Across Editors"),
            mnemonicTitle: k(9348, null)
          },
          category: Kn.View
        });
      }
      run(t) {
        const n = t.get(Yr);
        e.toggle();
        const i = n.enableKeybindingHoldMode("workbench.action.holdLockedScrolling");
        i && i.finally(() => {
          e.toggle();
        });
      }
    }));
  }
  dispose() {
    this.deactivate(), super.dispose();
  }
};
_ei.ID = "workbench.contrib.syncScrolling", _ei = re([C(0, hn), C(1, CS)], _ei), ls(_ei.ID, _ei, ds.Eventually), I(), I(), Cc(), I(), ut(), a6e(), we(), Ya(), Yfe(), Zp(), iG();
var lke = class extends Ee {
  constructor(e, t) {
    super(), this._editor = e, this._languageStatusService = t, this._state = Os(this, n => {
      const i = this._c?.model.read(n);
      if (i && fR(this._editor).isFocused.read(n)) return {
        model: i,
        status: trs(i.status, 300)
      };
    }), this._c = F1.get(this._editor), this._register(aw((n, i) => {
      const r = this._state.read(n);
      if (!r) return;
      const s = r.status.read(n),
        o = {
          loading: {
            shortLabel: "",
            label: k(7380, null),
            loading: !0
          },
          ghostText: {
            shortLabel: "$(lightbulb)",
            label: "$(copilot) " + k(7381, null),
            loading: !1
          },
          inlineEdit: {
            shortLabel: "$(lightbulb-sparkle)",
            label: "$(copilot) " + k(7382, null),
            loading: !1
          },
          noSuggestion: {
            shortLabel: "$(circle-slash)",
            label: "$(copilot) " + k(7383, null),
            loading: !1
          }
        };
      lke._languageStatus.clear();
      const a = this._languageStatusService.addStatus({
        accessibilityInfo: void 0,
        busy: o[s].loading,
        command: void 0,
        detail: k(7384, null),
        id: "inlineSuggestions",
        label: {
          value: o[s].label,
          shortValue: o[s].shortLabel
        },
        name: k(7385, null),
        selector: {
          pattern: r.model.textModel.uri.fsPath
        },
        severity: Ws.Info,
        source: "inlineSuggestions"
      });
      lke._languageStatus.value = a, i.add(en(() => {
        lke._languageStatus.value === a && lke._languageStatus.clear();
      }));
    }));
  }
};
lke.hot = pSn(lke), lke.Id = "vs.editor.contrib.inlineCompletionLanguageStatusBarContribution", lke._languageStatus = $O(new on()), lke = re([C(1, gJt)], lke), vp(lke.Id, hDp(lke.hot), 3), I(), _h(), pr(), ms(), I(), zo(), ut(), QS();
var bei = class {
  constructor(e) {
    this._preferencesService = e, CL.setConfigureDefaultAction(uh({
      id: "workbench.action.configurePreferredPasteAction",
      label: k(6182, null),
      run: () => this.configurePreferredPasteAction()
    })), AH.setConfigureDefaultAction(uh({
      id: "workbench.action.configurePreferredDropAction",
      label: k(6183, null),
      run: () => this.configurePreferredDropAction()
    }));
  }
  configurePreferredPasteAction() {
    return this._preferencesService.openUserSettings({
      jsonEditor: !0,
      revealSetting: {
        key: uqo,
        edit: !0
      }
    });
  }
  configurePreferredDropAction() {
    return this._preferencesService.openUserSettings({
      jsonEditor: !0,
      revealSetting: {
        key: Rqo,
        edit: !0
      }
    });
  }
};
bei.ID = "workbench.contrib.dropOrPasteInto", bei = re([C(0, sg)], bei), I(), Ct(), we(), Ih(), ut(), _h(), ao(), pr();
var OOa = [],
  MVk = {
    type: "array",
    scope: 6,
    description: k(6184, null),
    default: [],
    items: {
      description: k(6185, null),
      anyOf: [{
        type: "string"
      }, {
        enum: OOa
      }]
    }
  },
  FOa = [],
  DVk = {
    type: "array",
    scope: 6,
    description: k(6186, null),
    default: [],
    items: {
      description: k(6187, null),
      anyOf: [{
        type: "string"
      }, {
        enum: FOa
      }]
    }
  },
  o7m = Object.freeze({
    ...lIe,
    properties: {
      [uqo]: DVk,
      [Rqo]: MVk
    }
  }),
  yei = class extends Ee {
    constructor(e, t) {
      super(), this.languageFeatures = t, this._onDidChangeSchemaContributions = this._register(new be()), this._allProvidedDropKinds = [], this._allProvidedPasteKinds = [], this._register(It.runAndSubscribe(It.debounce(It.any(t.documentPasteEditProvider.onDidChange, t.documentPasteEditProvider.onDidChange), () => {}, 1e3), () => {
        this.updateProvidedKinds(), this.updateConfigurationSchema(), this._onDidChangeSchemaContributions.fire();
      })), this._register(e.registerSchemaContribution({
        getSchemaAdditions: () => this.getKeybindingSchemaAdditions(),
        onDidChange: this._onDidChangeSchemaContributions.event
      }));
    }
    updateProvidedKinds() {
      const e = new Map();
      for (const n of this.languageFeatures.documentDropEditProvider.allNoModel()) for (const i of n.providedDropEditKinds ?? []) e.set(i.value, i);
      this._allProvidedDropKinds = Array.from(e.values());
      const t = new Map();
      for (const n of this.languageFeatures.documentPasteEditProvider.allNoModel()) for (const i of n.providedPasteEditKinds ?? []) t.set(i.value, i);
      this._allProvidedPasteKinds = Array.from(t.values());
    }
    updateConfigurationSchema() {
      FOa.length = 0;
      for (const e of this._allProvidedPasteKinds) FOa.push(e.value);
      OOa.length = 0;
      for (const e of this._allProvidedDropKinds) OOa.push(e.value);
      yn.as(gu.Configuration).notifyConfigurationSchemaUpdated(o7m);
    }
    getKeybindingSchemaAdditions() {
      return [{
        if: {
          required: ["command"],
          properties: {
            command: {
              const: KMp
            }
          }
        },
        then: {
          properties: {
            args: {
              oneOf: [{
                required: ["kind"],
                properties: {
                  kind: {
                    anyOf: [{
                      enum: Array.from(this._allProvidedPasteKinds.map(e => e.value))
                    }, {
                      type: "string"
                    }]
                  }
                }
              }, {
                required: ["preferences"],
                properties: {
                  preferences: {
                    type: "array",
                    items: {
                      anyOf: [{
                        enum: Array.from(this._allProvidedPasteKinds.map(e => e.value))
                      }, {
                        type: "string"
                      }]
                    }
                  }
                }
              }]
            }
          }
        }
      }];
    }
  };
yei.ID = "workbench.contrib.dropOrPasteIntoSchema", yei = re([C(0, Yr), C(1, sl)], yei), ls(bei.ID, bei, ds.Eventually), ls(yei.ID, yei, ds.Eventually), yn.as(gu.Configuration).registerConfiguration(o7m), I(), GS(), we(), ni(), wi(), Xn(), tr(), ms(), I(), Sc(), we(), Mn(), nt(), Xn(), Xa(), Ait(), wo(), K7e(), I(), fm(), $u(), PNe(), GS(), we(), KG();
var PVk = "mcp.hosted_placement.client_probe",
  LVk = new Set(["unreachable", "inconclusive"]),
  NVk = new Set(["plugin"]),
  OVk = new Set(["custom"]);
function FVk(e) {
  return NVk.has(e) ? "yes" : OVk.has(e) ? "no" : "unknown";
}
function BVk(e, t) {
  const n = y4(e.url);
  return n !== void 0 && t.normalizedUrl !== void 0 && n === t.normalizedUrl;
}
function UVk(e) {
  return e !== void 0 && (e.type === "connected" || e.type === "needsAuth");
}
var $Vk = class extends Ee {
  constructor(e) {
    super(), this.deps = e, this.kicked = new Set(), this.reclassified = new Set(), this.workbenches = new Set(), this._register(e.placement.onDidChangeSnapshot(() => this.onSnapshotChanged())), this._register(e.onDidCloudMcpServersChange(() => this.onCloudMcpServersChanged())), this.onSnapshotChanged();
  }
  attachLocalServers(e) {
    this.workbenches.add(e);
    const t = new We();
    return t.add(e.onDidChangeServerStatus(n => this.onLocalStatus(e, n.identifier, n.status))), t.add(en(() => this.workbenches.delete(e))), this.judgeCurrentStatuses(e), t;
  }
  onCloudMcpServersChanged() {
    this.deps.placement.isRoutingEnabled() && this.deps.placement.refresh("cloud_mcp_saved", {
      force: !0,
      fresh: !0
    });
  }
  onSnapshotChanged() {
    if (this.deps.placement.snapshot.source === "none" && (this.kicked.clear(), this.reclassified.clear()), !!this.deps.placement.isRoutingEnabled()) {
      this.kickUnprobedRows();
      for (const e of this.workbenches) this.judgeCurrentStatuses(e);
    }
  }
  judgeCurrentStatuses(e) {
    if (this.deps.placement.isRoutingEnabled()) for (const [t, n] of Object.entries(e.statusCache())) this.onLocalStatus(e, t, n);
  }
  async kickUnprobedRows() {
    if (!this.deps.placement.isRoutingEnabled()) return;
    const e = [],
      t = [],
      n = [];
    for (const r of this.deps.placement.snapshot.listedRows) if (!(r.placement !== "undecided" || r.probe !== "none" || r.servedBy === NG.GROK || this.kicked.has(r.rowServerIdentifier))) {
      if (FVk(r.rowKind) === "no") {
        n.push(r.rowServerIdentifier);
        continue;
      }
      this.kicked.add(r.rowServerIdentifier), e.push(r.serverIdentifier), t.push(r.rowServerIdentifier);
    }
    if (n.length > 0 && this.deps.log.trace(`[HostedMcpClientProbe] not asking the backend probe about ${n.length} undecided row(s) of a kind it does not decide (${n.join(", ")})`), e.length === 0) return;
    let i = !1;
    try {
      await (await this.deps.backend()).checkHttpMcpStatus({
        serverIds: [],
        serverIdentifiers: e,
        oauthRedirectUri: this.deps.oauthRedirectUri()
      }), i = !0, this.deps.log.trace(`[HostedMcpClientProbe] asked the backend probe about ${e.length} undecided row(s)`), await this.deps.placement.refresh("client_probe_kick", {
        force: !0,
        fresh: !0
      });
      const s = this.stillUnprobed(t);
      s > 0 && this.deps.log.info(`[HostedMcpClientProbe] the backend probe did not judge ${s} of ${e.length} row(s); left alone for this window`);
    } catch (r) {
      if (!i) for (const s of t) this.kicked.delete(s);
      this.deps.log.warn(`[HostedMcpClientProbe] backend probe request failed for ${e.length} row(s): ${Rg(r)}`);
    }
  }
  stillUnprobed(e) {
    return this.deps.placement.snapshot.listedRows.filter(t => e.includes(t.rowServerIdentifier) && t.placement === "undecided" && t.probe === "none").length;
  }
  onLocalStatus(e, t, n) {
    if (!this.deps.placement.isRoutingEnabled() || !UVk(n)) return;
    const i = e.allServers().find(s => s.identifier === t);
    if (i === void 0) return;
    const r = this.deps.placement.listedRowFor(wnr(i));
    if (!(r === void 0 || r.placement !== "undecided" || !LVk.has(r.probe) || r.servedBy === NG.GROK)) {
      if (!BVk(i, r)) {
        this.deps.log.warn("[HostedMcpClientProbe] a local server matched a row by identifier but dials a different URL; its connect is no evidence for that row");
        return;
      }
      if (r.rowKind === "team") {
        this.deps.log.trace("[HostedMcpClientProbe] a local server reached a team row; its placement stays with the team's admins");
        return;
      }
      if (!r.viewerCanDecide) {
        this.deps.log.trace("[HostedMcpClientProbe] a local server reached a row this session may not place; leaving it to the row's admin");
        return;
      }
      this.reclassified.has(r.rowServerIdentifier) || (this.reclassified.add(r.rowServerIdentifier), this.reclassifyToClient({
        row: r,
        localStatus: n.type
      }));
    }
  }
  async reclassifyToClient(e) {
    const {
      row: t,
      localStatus: n
    } = e;
    let i;
    try {
      const s = await (await this.deps.backend()).setMcpServerPlacement(new P9n({
        serverIdentifier: t.rowServerIdentifier,
        placement: rye.CLIENT,
        source: hnr.CLIENT_PROBE
      }));
      i = HVk(s);
    } catch (r) {
      i = WVk(r), this.deps.log.warn(`[HostedMcpClientProbe] SetMcpServerPlacement(CLIENT) failed: ${Rg(r)}`);
    }
    this.deps.metrics.increment({
      stat: PVk,
      value: 1,
      tags: {
        outcome: i,
        probe: t.probe,
        local_status: n
      }
    }), this.deps.log.info(`[HostedMcpClientProbe] a local server reached a row the backend could not (local ${n}, probe ${t.probe}); reclassify to client \u2192 ${i}`), i === "written" && (await this.deps.placement.refresh("client_probe_written", {
      force: !0,
      fresh: !0
    }));
  }
};
function HVk(e) {
  switch (e.outcome.case) {
    case "updated":
      return "written";
    case "preconditionFailed":
      return "precondition_failed";
    case "rejectedDeclaredPlacement":
    case "rejectedGrokRow":
    case "notImplemented":
      return "skipped";
    default:
      return "failed";
  }
}
function WVk(e) {
  if (e instanceof Wo) {
    if (e.code === ps.PermissionDenied) return "forbidden";
    if (e.code === ps.NotFound) return "not_found";
  }
  return "failed";
}
KG(), $zt(), Tp();
var a7m = Zu("hostedMcpClientProbeService"),
  BOa = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.probe = this._register(new $Vk({
        placement: e,
        oauthRedirectUri: () => i.isEnabled() ? A6e : egs(r.urlProtocol),
        onDidCloudMcpServersChange: l6n,
        backend: async () => {
          const [a, c] = await Promise.all([t.client(), n.dashboardClient()]);
          return {
            checkHttpMcpStatus: l => c.checkHttpMcpStatus(l),
            setMcpServerPlacement: l => a.setMcpServerPlacement(l)
          };
        },
        metrics: s,
        log: o
      }));
    }
    attachLocalServers(e) {
      return this.probe.attachLocalServers(e);
    }
  };
BOa = re([C(0, spe), C(1, F1t), C(2, Xs), C(3, z7e), C(4, Ko), C(5, yp), C(6, Gn)], BOa), un(a7m, BOa, 1, 1), KG(), I(), we(), KG();
var GVk = 3 * 6e4,
  jVk = [0, 2e4, 6e4, 15e4],
  VVk = "Cursor's servers couldn't reach this server.",
  qVk = "Run it on this machine",
  zVk = class extends Ee {
    constructor(e) {
      super(), this.deps = e, this.pending = new Map(), this.relistsByKey = this._register(new fo()), this.now = e.now ?? (() => Date.now()), this.windowMs = e.windowMs ?? GVk, this.schedule = e.schedule ?? ((t, n) => {
        const i = setTimeout(t, n);
        return en(() => clearTimeout(i));
      }), this._register(e.onDidAddCloudMcpServer(t => this.remember(t))), this._register(e.placement.onDidChangeSnapshot(() => this.judge()));
    }
    remember(e) {
      if (!this.deps.placement.isRoutingEnabled() || e.url === void 0) return;
      const t = y4(e.url);
      t !== void 0 && (this.forget(t), this.pending.set(t, {
        added: e,
        at: this.now()
      }), this.judge(), this.pending.has(t) && this.scheduleRelists(t));
    }
    forget(e) {
      this.relistsByKey.deleteAndDispose(e), this.pending.delete(e);
    }
    scheduleRelists(e) {
      const t = new We();
      this.relistsByKey.set(e, t);
      for (const n of jVk) t.add(this.schedule(() => {
        this.pending.has(e) && this.deps.placement.refresh("cloud_mcp_saved", {
          force: !0
        });
      }, n));
    }
    judge() {
      if (this.pending.size === 0) return;
      const e = this.now();
      for (const [t, n] of [...this.pending]) {
        if (e - n.at > this.windowMs) {
          this.forget(t);
          continue;
        }
        const i = this.deps.placement.snapshot.listedRows.find(r => r.normalizedUrl === t);
        if (i !== void 0) {
          if (i.placement !== "undecided") {
            this.forget(t);
            continue;
          }
          (i.probe === "unreachable" || i.probe === "inconclusive") && (this.forget(t), this.deps.show({
            added: n.added,
            row: i
          }));
        }
      }
    }
  };
NA(), $zt(), Ait(), LNe(), Bte(), WR(), I(), ni(), Uu(), qZ(), ITt();
var c7m = class Hng extends vt {
  constructor() {
    super({
      id: Hng.ID,
      title: {
        value: "Clear All MCP Tokens",
        original: "Clear All MCP Tokens"
      },
      category: Kn.Cursor,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get($0),
      i = t.get(ert),
      [r, s] = await Promise.allSettled([i.clearAllSharedProcessTokensForCurrentProfile(), n.clearAllTokens()]);
    if (s.status === "rejected") throw s.reason;
    if (r.status === "rejected") throw r.reason;
  }
};
c7m.ID = "workbench.action.mcp.clearAllTokens";
var KVk = c7m,
  l7m = class Wng extends vt {
    constructor() {
      super({
        id: Wng.ID,
        title: {
          value: "Migrate MCP Grants To Server",
          original: "Migrate MCP Grants To Server"
        },
        category: Kn.Cursor,
        f1: !1
      });
    }
    run(t) {
      return t.get(pon).migrateServerPlacedGrants();
    }
  };
l7m.ID = "workbench.action.mcp.migrateGrantsToServer";
var u7m = l7m;
Ye(KVk), Ye(u7m);
var Sei = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.register("migrateMcpGrantsToServer", () => t.executeCommand(u7m.ID)));
  }
};
Sei.ID = "workbench.contrib.mcpGrantMigrationDevConsole", Sei = re([C(0, I8), C(1, Wn)], Sei), ls(Sei.ID, Sei, ds.Eventually);
var kei = class extends Ee {
  constructor(e, t) {
    super(), this._register(L1t(n => {
      if (n.stage !== "completed" || !n.serverUrl) return;
      const i = n.serverUrl;
      e.convertGrantHoldsAfterServerLogin(i).then(r => {
        for (const s of r) t.info(`[McpGrantMigration] server-side login completed: ${s.identifier} \u2192 ${s.outcome.kind}${"reason" in s.outcome ? ` (${s.outcome.reason})` : ""}${"stage" in s.outcome ? ` (${s.outcome.stage})` : ""}${"to" in s.outcome ? ` (${s.outcome.from} \u2192 ${s.outcome.to})` : ""}${"detail" in s.outcome && s.outcome.detail ? `: ${s.outcome.detail}` : ""}`);
      }, r => {
        t.warn(`[McpGrantMigration] could not settle grant holds after a server-side login: ${Rg(r)}`);
      });
    }));
  }
};
kei.ID = "workbench.contrib.mcpGrantHoldOnServerLogin", kei = re([C(0, pon), C(1, Gn)], kei), ls(kei.ID, kei, ds.AfterRestored);
async function YVk(e) {
  const t = _Um({
    listed: e.row,
    target: "client",
    serverName: e.serverName
  });
  if (t !== void 0 && (await e.openDialog(bUm(t))) !== r2a) return;
  const n = await e.reclassify();
  n.kind === "refused" ? e.warn(n.message) : n.warning !== void 0 && e.warn(n.warning);
}
var wei = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._register(new zVk({
      placement: e,
      onDidAddCloudMcpServer: ENh,
      show: ({
        added: o,
        row: a
      }) => {
        i.prompt(_i.Info, `${o.name}: ${VVk}`, [{
          label: qVk,
          run: () => {
            YVk({
              serverName: o.name,
              row: a,
              openDialog: c => r.openDialog(c),
              reclassify: () => MUm({
                row: a,
                placement: "client",
                deps: {
                  mcpToolServiceClient: t,
                  grantMigrationService: n,
                  placementService: e
                }
              }),
              warn: c => i.warn(c)
            }).catch(c => {
              s.warn(`[HostedMcpPlacement] run-on-this-machine from the post-add prompt failed: ${Rg(c)}`);
            });
          }
        }]);
      }
    }));
  }
};
wei.ID = "workbench.contrib.hostedMcpPostAddPlacementToast", wei = re([C(0, spe), C(1, F1t), C(2, pon), C(3, pi), C(4, m0), C(5, Gn)], wei), ls(wei.ID, wei, ds.Eventually);
var Cei = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.attachLocalServers(t));
  }
};
Cei.ID = "workbench.contrib.hostedMcpClientProbe", Cei = re([C(0, a7m), C(1, $0)], Cei), ls(Cei.ID, Cei, ds.AfterRestored), I(), pr(), F3();
var d7m = "vscode://schemas/cursor/worktrees",
  XVk = {
    $id: d7m,
    type: "object",
    additionalProperties: !1,
    properties: {
      "setup-worktree": {
        description: "Setup to run inside a newly created worktree (generic fallback). Either an array of shell commands or a path to a script file relative to this JSON file.",
        oneOf: [{
          type: "array",
          items: {
            type: "string"
          }
        }, {
          type: "string"
        }]
      },
      "setup-worktree-unix": {
        description: "UNIX (macOS/Linux) specific setup. Either an array of shell commands or a path to a script file relative to this JSON file. Takes precedence over setup-worktree on UNIX.",
        oneOf: [{
          type: "array",
          items: {
            type: "string"
          }
        }, {
          type: "string"
        }]
      },
      "setup-worktree-windows": {
        description: "Windows specific setup. Either an array of commands or a path to a script file relative to this JSON file. Takes precedence over setup-worktree on Windows.",
        oneOf: [{
          type: "array",
          items: {
            type: "string"
          }
        }, {
          type: "string"
        }]
      }
    }
  };
yn.as(p2.JSONContribution).registerSchema(d7m, XVk), I(), Lk(), Kre(), ms(), Ks(), wo(), ea(), I();
function Lon(e, t) {
  const n = Error.prepareStackTrace;
  let i = "unknown",
    r = "unknown";
  try {
    Error.prepareStackTrace = (o, a) => {
      const c = a.slice(t);
      c.length > 0 && (i = c[0].getFunctionName() ?? c[0].getMethodName() ?? "unknown", r = c[0].getFileName() ?? "unknown");
      const l = c.map(u => {
        const h = u.getFunctionName() ?? "<anonymous>",
          p = u.getFileName() ?? "unknown",
          g = u.getLineNumber() ?? 0,
          f = u.getColumnNumber() ?? 0;
        return `    at ${h} (${p}:${g}:${f})`;
      });
      return `${o.name}: ${o.message}
${l.join(`
`)}`;
    };
    const s = new Error(e);
    return s.stack, {
      error: s,
      callerFunction: i,
      callerFile: r
    };
  } finally {
    Error.prepareStackTrace = n;
  }
}
T3n();
var h7m = 1e6,
  ZVk = 10 * h7m,
  Tei = class {
    constructor(e, t, n) {
      this._authService = t, this._analyticsService = n, this._sentryThresholdBytes = 1 / 0, this._attachContent = !1;
      const i = e.getDynamicConfigParamProperty("giant_json_stringify_config", "sentry_threshold_bytes"),
        r = e.getDynamicConfigParamProperty("giant_json_stringify_config", "attach_content");
      i.event(u => {
        this._sentryThresholdBytes = u ?? ZVk;
      }), r.event(u => {
        this._attachContent = u ?? !1;
      });
      const s = i.nonReactive(),
        o = r.nonReactive();
      s !== void 0 && (this._sentryThresholdBytes = s), o !== void 0 && (this._attachContent = o);
      const a = () => (new Error().stack || "").includes("nalClientTraceLogger");
      let c = !1;
      const l = JSON.stringify;
      JSON.stringify = (u, h, p) => {
        const g = performance.now(),
          f = l(u, h, p);
        if (f && f.length > this._sentryThresholdBytes && !c) {
          const v = performance.now() - g,
            b = dJv();
          if (!(u && typeof u == "object" && "extensions" in u && u.extensions?.allExtensions) && !a()) {
            c = !0;
            try {
              const {
                error: w,
                callerFunction: E,
                callerFile: x
              } = Lon("Giant JSON.stringify detected", 2);
              Jm(w, {
                captureContext: {
                  fingerprint: ["giant-json-stringify", E],
                  tags: {
                    client_error_type: "giant_json_stringify",
                    force_upload: "forced",
                    ...(b?.source ? {
                      stringify_source: b.source
                    } : void 0),
                    ...(b?.rpcMethod ? {
                      rpc_method: b.rpcMethod
                    } : void 0),
                    ...(b?.rpcPhase ? {
                      rpc_phase: b.rpcPhase
                    } : void 0),
                    ...(b?.extensionId ? {
                      extension_id: b.extensionId
                    } : void 0),
                    ...(b?.uriScheme ? {
                      uri_scheme: b.uriScheme
                    } : void 0),
                    ...(b?.commandId ? {
                      command_id: b.commandId
                    } : void 0)
                  },
                  extra: {
                    stringLength: f.length,
                    stringLengthMB: (f.length / h7m).toFixed(2),
                    callerFunction: E,
                    stringifyDurationMs: v.toFixed(2),
                    rpcMethod: b?.rpcMethod,
                    rpcPhase: b?.rpcPhase,
                    extensionId: b?.extensionId,
                    uriScheme: b?.uriScheme,
                    isFlush: b?.isFlush,
                    numChanges: b?.numChanges,
                    maxChangeLength: b?.maxChangeLength,
                    commandId: b?.commandId,
                    messageCount: b?.source === "persist" ? b.messageCount : void 0
                  }
                }
              });
              try {
                this._authService.privacyMode() || this._analyticsService.trackEvent("client.giant_json_stringify", {
                  stringLength: f.length,
                  callerFunction: E,
                  callerFile: x,
                  stringifyDurationMs: v,
                  isInternalUser: !!WT().isInternalUser,
                  stringifySource: b?.source,
                  messageCount: b?.source === "persist" ? b.messageCount : void 0,
                  rpcMethod: b?.rpcMethod,
                  rpcPhase: b?.rpcPhase,
                  uriScheme: b?.uriScheme,
                  isFlush: b?.isFlush,
                  numChanges: b?.numChanges,
                  maxChangeLength: b?.maxChangeLength,
                  commandId: b?.commandId
                });
              } catch {}
            } finally {
              c = !1;
            }
          }
        }
        return f;
      };
    }
  };
Tei.ID = "workbench.contrib.giantJsonStringify", Tei = re([C(0, zr), C(1, Xs), C(2, Yo)], Tei), ls(Tei.ID, Tei, ds.BlockStartup), I(), we(), Lk(), ms(), Ks(), T3n();
var p7m = 1e6,
  QVk = 1e3 * p7m,
  Eei = class extends Ee {
    constructor(e) {
      super(), this._sentryThresholdBytes = 1 / 0;
      const t = e.getDynamicConfigParamProperty("giant_json_parse_config", "sentry_threshold_bytes"),
        n = () => {
          e.isInitialized() && (this._sentryThresholdBytes = t.nonReactive() ?? QVk);
        };
      this._register(t.event(n)), this._register(e.onDidChangeGates(n)), n();
      let i = !1;
      const r = JSON.parse;
      JSON.parse = (s, o) => {
        const a = typeof s == "string" && s.length > this._sentryThresholdBytes,
          c = a ? performance.now() : 0,
          l = r(s, o),
          u = a ? performance.now() - c : 0;
        if (a && !i) {
          const h = pJv();
          i = !0;
          try {
            const {
              error: p,
              callerFunction: g
            } = Lon("Giant JSON.parse detected", 2);
            Jm(p, {
              captureContext: {
                fingerprint: ["giant-json-parse", g],
                tags: {
                  client_error_type: "giant_json_parse",
                  force_upload: "forced",
                  ...(h?.rpcMethod ? {
                    rpc_method: h.rpcMethod
                  } : void 0),
                  ...(h?.rpcPhase ? {
                    rpc_phase: h.rpcPhase
                  } : void 0),
                  ...(h?.extensionId ? {
                    extension_id: h.extensionId
                  } : void 0)
                },
                extra: {
                  stringLength: s.length,
                  stringLengthMB: (s.length / p7m).toFixed(2),
                  callerFunction: g,
                  parseDurationMs: u.toFixed(2),
                  rpcMethod: h?.rpcMethod,
                  rpcPhase: h?.rpcPhase,
                  extensionId: h?.extensionId
                }
              }
            });
          } finally {
            i = !1;
          }
        }
        return s && s.length > 5e6, l;
      };
    }
  };
Eei.ID = "workbench.contrib.giantJsonParse", Eei = re([C(0, zr)], Eei), ls(Eei.ID, Eei, ds.BlockStartup), I(), we(), Lk(), ms(), Ks(), Na(), Vn(), zy();
var JVk = 9e4,
  eqk = 20,
  tqk = "reactive_storage_size_report_enabled",
  Iei = class extends Ee {
    constructor(e, t, n) {
      super(), this.experimentService = e, this.reactiveStorageService = t, this.storageService = n, this._reported = !1, this._gatesListener = this._register(new on());
      const i = setTimeout(() => this.tryReport(), JVk);
      this._register(en(() => clearTimeout(i)));
    }
    tryReport() {
      if (!this._reported) {
        if (!this.experimentService.isInitialized()) {
          this._gatesListener.value = this.experimentService.onDidChangeGates(() => {
            this._gatesListener.clear(), this.tryReport();
          });
          return;
        }
        if (this.experimentService.checkFeatureGate(tqk, {
          disableExposureLog: !0
        })) {
          this._reported = !0;
          try {
            this.measureAndReport();
          } catch {}
        }
      }
    }
    measureAndReport() {
      const e = performance.now(),
        t = [[-1, "application"], [0, "profile"], [1, "workspace"]],
        n = [[0, "user"], [1, "machine"]],
        i = [],
        r = {};
      for (const [g, f] of t) {
        let v = 0;
        for (const [b] of n) for (const y of this.storageService.keys(g, b)) {
          const w = this.storageService.get(y, g)?.length ?? 0;
          v += w, i.push({
            key: this.sanitizeKey(y),
            scope: f,
            bytes: w
          });
        }
        r[f] = v;
      }
      i.sort((g, f) => f.bytes - g.bytes);
      const s = i.slice(0, eqk),
        o = i.reduce((g, f) => g + f.bytes, 0),
        a = this.reactiveStorageService.applicationUserPersistentStorage,
        c = {};
      let l = 0;
      for (const g of Object.keys(a)) {
        let f = 0;
        try {
          f = JSON.stringify(xl(a[g]))?.length ?? 0;
        } catch {
          f = -1;
        }
        c[g] = f, f > 0 && (l += f);
      }
      const u = performance.now() - e,
        {
          error: h,
          callerFunction: p
        } = Lon("Reactive storage size report", 2);
      Jm(h, {
        captureContext: {
          fingerprint: ["reactive-storage-size-report"],
          tags: {
            client_error_type: "reactive_storage_size_report",
            force_upload: "forced"
          },
          extra: {
            callerFunction: p,
            totalPersistedBytes: o,
            perScopeTotals: r,
            topPersistedKeys: s,
            persistedKeyCount: i.length,
            appUserTotalBytes: l,
            appUserPerKeyBytes: c,
            measureDurationMs: u.toFixed(2)
          }
        }
      });
    }
    sanitizeKey(e) {
      return e.replace(/[0-9a-fA-F-]{16,}/g, "*").slice(0, 120);
    }
  };
Iei.ID = "workbench.contrib.reactiveStorageSizeReport", Iei = re([C(0, zr), C(1, Co), C(2, _n)], Iei), ls(Iei.ID, Iei, ds.Eventually), I(), Fo(), Lk(), ms(), Ks(), T3n();