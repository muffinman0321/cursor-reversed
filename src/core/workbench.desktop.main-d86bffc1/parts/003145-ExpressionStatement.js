Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.selectForCompare",
      title: De(7502, "Select for Compare"),
      menu: {
        id: Le.TimelineItemContext,
        group: "2_compare_with",
        order: 2,
        when: Wje
      }
    });
  }
  async run(e, t) {
    const n = e.get(fie),
      i = e.get(Tn),
      {
        entry: r
      } = await r3e(n, t);
    r && (pOa = t, H8m.bindTo(i).set(!0));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.compareWithSelected",
      title: De(7503, "Compare with Selected"),
      menu: {
        id: Le.TimelineItemContext,
        group: "2_compare_with",
        order: 1,
        when: he.and(Wje, H8m)
      }
    });
  }
  async run(e, t) {
    const n = e.get(fie),
      i = e.get(Wn);
    if (!pOa) return;
    const r = (await r3e(n, pOa)).entry;
    if (!r) return;
    const {
      entry: s
    } = await r3e(n, t);
    if (s) return i.executeCommand(QEe, ...lei(r, s));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.open",
      title: De(7504, "Show Contents"),
      menu: {
        id: Le.TimelineItemContext,
        group: "3_contents",
        order: 1,
        when: Wje
      }
    });
  }
  async run(e, t) {
    const n = e.get(fie),
      i = e.get(hn),
      {
        entry: r
      } = await r3e(n, t);
    if (r) return mOa(r, i);
  }
});
var W8m = De(7505, "Restore Contents");
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.restoreViaEditor",
      title: W8m,
      menu: {
        id: Le.EditorTitle,
        group: "navigation",
        order: -10,
        when: Ru.Scheme.isEqualTo(i3e.SCHEMA)
      },
      icon: Xjk
    });
  }
  async run(e, t) {
    const {
      associatedResource: n,
      location: i
    } = i3e.fromLocalHistoryFileSystem(t);
    return G8m(e, {
      uri: n,
      handle: _D(i)
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.restore",
      title: W8m,
      menu: {
        id: Le.TimelineItemContext,
        group: "3_contents",
        order: 2,
        when: Wje
      }
    });
  }
  async run(e, t) {
    return G8m(e, t);
  }
});
var Zjk = U5.registerSource("localHistoryRestore.source", k(7479, null));
async function G8m(e, t) {
  const n = e.get(Mi),
    i = e.get(Mc),
    r = e.get(VM),
    s = e.get(fie),
    o = e.get(hn),
    {
      entry: a
    } = await r3e(s, t);
  if (a) {
    const {
      confirmed: c
    } = await i.confirm({
      type: "warning",
      message: k(7480, null, _o(a.workingCopy.resource)),
      detail: k(7481, null),
      primaryButton: k(7482, null)
    });
    if (!c) return;
    const l = r.getAll(a.workingCopy.resource);
    if (l) for (const u of l) u.isDirty() && (await u.revert({
      soft: !0
    }));
    try {
      await n.cloneFile(a.location, a.workingCopy.resource);
    } catch (u) {
      await i.error(k(7483, null, _o(a.workingCopy.resource)), Rg(u));
      return;
    }
    if (l) for (const u of l) await u.revert({
      force: !0
    });
    await o.openEditor({
      resource: a.workingCopy.resource
    }), await s.addEntry({
      resource: a.workingCopy.resource,
      source: Zjk
    }, ur.None), await j8m(a, o);
  }
}
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.restoreViaPicker",
      title: De(7506, "Find Entry to Restore"),
      f1: !0,
      category: hOa,
      precondition: QRr
    });
  }
  async run(e) {
    const t = e.get(fie),
      n = e.get(Vs),
      i = e.get(yc),
      r = e.get(gc),
      s = e.get(pc),
      o = e.get(hn),
      a = e.get(Mi),
      c = e.get(Wn),
      l = e.get(h0),
      u = new We(),
      h = u.add(n.createQuickPick());
    let p = new So();
    u.add(h.onDidHide(() => p.dispose(!0))), h.busy = !0, h.show();
    const g = new UO(await t.getAll(p.token)),
      f = new UO(id(l.getHistory().map(({
        resource: x
      }) => x))),
      v = [];
    for (const x of f) g.has(x) && (v.push(x), g.delete(x));
    v.push(...[...g].sort((x, A) => x.fsPath < A.fsPath ? -1 : 1)), h.busy = !1, h.placeholder = k(7484, null), h.matchOnLabel = !0, h.matchOnDescription = !0, h.items = [...v].map(x => ({
      resource: x,
      label: _D(x),
      description: s.getUriLabel(fl(x), {
        relative: !0
      }),
      iconClasses: w1(i, r, x)
    })), await It.toPromise(h.onDidAccept), u.dispose();
    const b = h.selectedItems.at(0)?.resource;
    if (!b) return;
    const y = new We(),
      w = y.add(n.createQuickPick());
    p = new So(), y.add(w.onDidHide(() => p.dispose(!0))), w.busy = !0, w.show();
    const E = await t.getEntries(b, p.token);
    w.busy = !1, w.canAcceptInBackground = !0, w.placeholder = k(7485, null), w.matchOnLabel = !0, w.matchOnDescription = !0, w.items = Array.from(E).reverse().map(x => ({
      entry: x,
      label: `$(circle-outline) ${U5.getSourceLabel(x.source)}`,
      description: Ron(x.timestamp)
    })), y.add(w.onDidAccept(async x => {
      x.inBackground || y.dispose();
      const A = w.selectedItems.at(0);
      return A ? (await a.exists(A.entry.workingCopy.resource)) ? c.executeCommand(QEe, ...lei(A.entry, A.entry.workingCopy.resource, {
        preserveFocus: x.inBackground
      })) : mOa(A.entry, o, {
        preserveFocus: x.inBackground
      }) : void 0;
    }));
  }
}), Fn.appendMenuItem(Le.TimelineTitle, {
  command: {
    id: "workbench.action.localHistory.restoreViaPicker",
    title: De(7507, "Local History: Find Entry to Restore...")
  },
  group: "submenu",
  order: 1,
  when: QRr
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.rename",
      title: De(7508, "Rename"),
      menu: {
        id: Le.TimelineItemContext,
        group: "5_edit",
        order: 1,
        when: Wje
      }
    });
  }
  async run(e, t) {
    const n = e.get(fie),
      i = e.get(Vs),
      {
        entry: r
      } = await r3e(n, t);
    if (r) {
      const s = new We(),
        o = s.add(i.createInputBox());
      o.title = k(7486, null), o.ignoreFocusOut = !0, o.placeholder = k(7487, null), o.value = U5.getSourceLabel(r.source), o.show(), s.add(o.onDidAccept(() => {
        o.value && n.updateEntry(r, {
          source: o.value
        }, ur.None), s.dispose();
      }));
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.delete",
      title: De(7509, "Delete"),
      menu: {
        id: Le.TimelineItemContext,
        group: "5_edit",
        order: 2,
        when: Wje
      }
    });
  }
  async run(e, t) {
    const n = e.get(fie),
      i = e.get(hn),
      r = e.get(Mc),
      {
        entry: s
      } = await r3e(n, t);
    if (s) {
      const {
        confirmed: o
      } = await r.confirm({
        type: "warning",
        message: k(7488, null, s.workingCopy.name, Ron(s.timestamp)),
        detail: k(7489, null),
        primaryButton: k(7490, null)
      });
      if (!o) return;
      await n.removeEntry(s, ur.None), await j8m(s, i);
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.deleteAll",
      title: De(7510, "Delete All"),
      f1: !0,
      category: hOa,
      precondition: QRr
    });
  }
  async run(e) {
    const t = e.get(Mc),
      n = e.get(fie),
      {
        confirmed: i
      } = await t.confirm({
        type: "warning",
        message: k(7491, null),
        detail: k(7492, null),
        primaryButton: k(7493, null)
      });
    i && (await n.removeAll(ur.None));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.create",
      title: De(7511, "Create Entry"),
      f1: !0,
      category: hOa,
      precondition: he.and(QRr, Uv)
    });
  }
  async run(e) {
    const t = e.get(fie),
      n = e.get(Vs),
      i = e.get(hn),
      r = e.get(pc),
      s = e.get(ql),
      o = Cd.getOriginalUri(i.activeEditor, {
        supportSideBySide: Qd.PRIMARY
      });
    if (o?.scheme !== s.defaultUriScheme && o?.scheme !== ft.vscodeUserData) return;
    const a = new We(),
      c = a.add(n.createInputBox());
    c.title = k(7494, null), c.ignoreFocusOut = !0, c.placeholder = k(7495, null, r.getUriBasenameLabel(o)), c.show(), a.add(c.onDidAccept(async () => {
      const l = c.value;
      a.dispose(), l && (await t.addEntry({
        resource: o,
        source: c.value
      }, ur.None));
    }));
  }
});
async function mOa(e, t, n) {
  const i = i3e.toLocalHistoryFileSystem({
    location: e.location,
    associatedResource: e.workingCopy.resource
  });
  await t.openEditor({
    resource: i,
    label: k(7496, null, e.workingCopy.name, U5.getSourceLabel(e.source), Ron(e.timestamp)),
    options: n
  });
}
async function j8m(e, t) {
  const n = i3e.toLocalHistoryFileSystem({
      location: e.location,
      associatedResource: e.workingCopy.resource
    }),
    i = t.findEditors(n, {
      supportSideBySide: Qd.ANY
    });
  await t.closeEditors(i, {
    preserveFocus: !0
  });
}
function lei(e, t, n) {
  const i = i3e.toLocalHistoryFileSystem({
    location: e.location,
    associatedResource: e.workingCopy.resource
  });
  let r, s;
  if (Ae.isUri(t)) s = t, r = k(7497, null, e.workingCopy.name, U5.getSourceLabel(e.source), Ron(e.timestamp), e.workingCopy.name);else {
    const o = t;
    s = i3e.toLocalHistoryFileSystem({
      location: o.location,
      associatedResource: o.workingCopy.resource
    }), r = k(7498, null, e.workingCopy.name, U5.getSourceLabel(e.source), Ron(e.timestamp), o.workingCopy.name, U5.getSourceLabel(o.source), Ron(o.timestamp));
  }
  return [i, s, r, n ? [void 0, n] : void 0];
}
async function r3e(e, t) {
  const n = await e.getEntries(t.uri, ur.None);
  let i, r;
  for (let s = 0; s < n.length; s++) {
    const o = n[s];
    if (o.id === t.handle) {
      i = o, r = n[s - 1];
      break;
    }
  }
  return {
    entry: i,
    previous: r
  };
}
var Qjk = /\//g;
function Ron(e) {
  return `${B8m().format(e).replace(Qjk, "-")}`;
}
ms(), I(), ut(), Ct(), we(), Qt(), Tu(), x4(), Wi(), jr(), Nc(), Sn(), kg(), hi(), di(), Hhe();
var wlt = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.timelineService = e, this.workingCopyHistoryService = t, this.pathService = n, this.fileService = i, this.environmentService = r, this.configurationService = s, this.contextService = o, this.id = "timeline.localHistory", this.label = k(7512, null), this.scheme = "*", this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.timelineProviderDisposable = this._register(new on()), this.registerComponents(), this.registerListeners();
  }
  registerComponents() {
    this.updateTimelineRegistration(), this._register(this.fileService.registerProvider(i3e.SCHEMA, new i3e(this.fileService)));
  }
  updateTimelineRegistration() {
    this.configurationService.getValue(wlt.LOCAL_HISTORY_ENABLED_SETTINGS_KEY) ? this.timelineProviderDisposable.value = this.timelineService.registerTimelineProvider(this) : this.timelineProviderDisposable.clear();
  }
  registerListeners() {
    this._register(this.workingCopyHistoryService.onDidAddEntry(e => this.onDidChangeWorkingCopyHistoryEntry(e.entry))), this._register(this.workingCopyHistoryService.onDidChangeEntry(e => this.onDidChangeWorkingCopyHistoryEntry(e.entry))), this._register(this.workingCopyHistoryService.onDidReplaceEntry(e => this.onDidChangeWorkingCopyHistoryEntry(e.entry))), this._register(this.workingCopyHistoryService.onDidRemoveEntry(e => this.onDidChangeWorkingCopyHistoryEntry(e.entry))), this._register(this.workingCopyHistoryService.onDidRemoveEntries(() => this.onDidChangeWorkingCopyHistoryEntry(void 0))), this._register(this.workingCopyHistoryService.onDidMoveEntries(() => this.onDidChangeWorkingCopyHistoryEntry(void 0))), this._register(this.configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration(wlt.LOCAL_HISTORY_ENABLED_SETTINGS_KEY) && this.updateTimelineRegistration();
    }));
  }
  onDidChangeWorkingCopyHistoryEntry(e) {
    this._onDidChange.fire({
      id: this.id,
      uri: e?.workingCopy.resource,
      reset: !0
    });
  }
  async provideTimeline(e, t, n) {
    const i = [];
    let r;
    if (e.scheme === i3e.SCHEMA ? r = i3e.fromLocalHistoryFileSystem(e).associatedResource : e.scheme === this.pathService.defaultUriScheme || e.scheme === ft.vscodeUserData ? r = e : this.fileService.hasProvider(e) && (r = Ae.from({
      scheme: this.pathService.defaultUriScheme,
      authority: this.environmentService.remoteAuthority ?? Bs_(this.contextService.getWorkspace()),
      path: e.path
    })), r) {
      const s = await this.workingCopyHistoryService.getEntries(r, n);
      for (const o of s) i.push(this.toTimelineItem(o));
    }
    return {
      source: this.id,
      items: i
    };
  }
  toTimelineItem(e) {
    return {
      handle: e.id,
      label: U5.getSourceLabel(e.source),
      tooltip: new Lc(`$(history) ${B8m().format(e.timestamp)}

${U5.getSourceLabel(e.source)}${e.sourceDescription ? ` (${e.sourceDescription})` : ""}`, {
        supportThemeIcons: !0
      }),
      source: this.id,
      timestamp: e.timestamp,
      themeIcon: Yjk,
      contextValue: U8m,
      command: {
        id: QEe,
        title: $8m.value,
        arguments: lei(e, e.workingCopy.resource)
      }
    };
  }
};
wlt.ID = "workbench.contrib.localHistoryTimeline", wlt.LOCAL_HISTORY_ENABLED_SETTINGS_KEY = "workbench.localHistory.enabled", wlt = re([C(0, AJt), C(1, fie), C(2, ql), C(3, Mi), C(4, nr), C(5, qt), C(6, ei)], wlt), ls(wlt.ID, wlt, ds.BlockRestore, {
  disableInGlass: !0
}), I(), we(), ut(), ni(), _h(), dn(), nt(), pr(), OC(), Ux(), ms(), $i(), QS(), I(), Si(), hi(), Qt(), ut(), hh(), Bx();
var Jjk = Fi("workspace-trust-editor-label-icon", Oe.shield, k(13520, null)),
  V8m = class D7a extends p0 {
    constructor() {
      super(...arguments), this.resource = Ae.from({
        scheme: ft.vscodeWorkspaceTrust,
        path: "workspaceTrustEditor"
      });
    }
    get capabilities() {
      return 10;
    }
    get typeId() {
      return D7a.ID;
    }
    matches(t) {
      return super.matches(t) || t instanceof D7a;
    }
    getName() {
      return k(13521, null);
    }
    getIcon() {
      return Jjk;
    }
  };
V8m.ID = "workbench.input.workspaceTrust";
var JRr = V8m;
I(), we(), Wi(), Xn(), di(), ms(), Tu(), UR();
var uei = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.fileService = e, this.pathService = t, this.workspaceContextService = n, this.logService = i, this.provisionQueue = Promise.resolve(), this.scheduleProvision(), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => this.scheduleProvision())), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => this.scheduleProvision()));
  }
  scheduleProvision() {
    this.provisionQueue = this.provisionQueue.then(async () => {
      try {
        await this.provisionManagedWorkspacePaths();
      } catch (e) {
        this.logService.warn("[WorkspaceProjectProvisioningContribution] Failed to provision managed workspace paths", e);
      }
    });
  }
  async provisionManagedWorkspacePaths() {
    const e = this.workspaceContextService.getWorkspace(),
      t = await mH(e, this.pathService),
      n = [t, lI_(t)];
    for (const i of n) await this.fileService.createFolder(i);
  }
};
uei.ID = "workbench.contrib.workspaceProjectProvisioning", uei = re([C(0, Mi), C(1, ql), C(2, ei), C(3, Gn)], uei), ls(uei.ID, uei, ds.BlockRestore);
var gOa = class extends Ee {
  constructor(e, t, n) {
    super(), this._ctxWorkspaceTrustEnabled = $ct.IsEnabled.bindTo(e), this._ctxWorkspaceTrustEnabled.set(t.isWorkspaceTrustEnabled()), this._ctxWorkspaceTrustState = $ct.IsTrusted.bindTo(e), this._ctxWorkspaceTrustState.set(n.isWorkspaceTrusted()), this._register(n.onDidChangeTrust(i => this._ctxWorkspaceTrustState.set(i)));
  }
};
gOa = re([C(0, Tn), C(1, wit), C(2, oE)], gOa), yn.as(Mu.Workbench).registerWorkbenchContribution(gOa, 3);
var eVk = "workbench.trust.configure",
  q8m = De(11767, "Workspaces");
Ye(class extends vt {
  constructor() {
    super({
      id: eVk,
      title: De(11768, "Configure Workspace Trust Settings"),
      precondition: he.and($ct.IsEnabled, he.equals(`config.${Evr}`, !0)),
      category: q8m,
      f1: !0
    });
  }
  run(e) {
    e.get(sg).openUserSettings({
      jsonEditor: !1,
      query: `@tag:${kRt}`
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Hct,
      title: De(11769, "Manage Workspace Trust"),
      precondition: he.and($ct.IsEnabled, he.equals(`config.${Evr}`, !0)),
      category: q8m,
      f1: !0
    });
  }
  run(e) {
    const t = e.get(hn),
      i = e.get(wt).createInstance(JRr);
    t.openEditor(i, {
      pinned: !0
    });
  }
}), yn.as(gu.Configuration).registerConfiguration({
  ...inr,
  title: k(11751, null),
  properties: {
    [Evr]: {
      type: "boolean",
      default: !1,
      description: k(11752, null),
      tags: [kRt],
      scope: 1,
      policy: {
        name: "WorkspaceTrustEnabled",
        minimumVersion: "1.99",
        description: k(11753, null)
      }
    },
    [n3p]: {
      type: "string",
      default: "once",
      description: k(11754, null),
      tags: [kRt],
      scope: 1,
      enum: ["always", "once", "never"],
      enumDescriptions: [k(11755, null), k(11756, null), k(11757, null)]
    },
    [i3p]: {
      type: "string",
      default: "untilDismissed",
      description: k(11758, null),
      tags: [kRt],
      scope: 1,
      enum: ["always", "untilDismissed", "never"],
      enumDescriptions: [k(11759, null), k(11760, null), k(11761, null)]
    },
    [Ivr]: {
      type: "string",
      default: "prompt",
      markdownDescription: k(11762, null, zXo),
      tags: [kRt],
      scope: 1,
      enum: ["prompt", "open", "newWindow"],
      enumDescriptions: [k(11763, null), k(11764, null), k(11765, null)]
    },
    [zXo]: {
      type: "boolean",
      default: !0,
      markdownDescription: k(11766, null, Ivr),
      tags: [kRt],
      scope: 1
    }
  }
}), I(), Si(), kg(), we(), Ui(), Qt(), ut(), wi(), Sn(), jc(), tf(), Wi(), wm(), xu(), tr(), Xa(), pr(), Vn(), Hhe(), di(), OC(), W0(), ms(), Nc(), Ul(), M1(), cE(), I(), Jt(), tg(), sG(), kx(), zo(), Si(), dw(), Ct(), Hr(), aT(), we(), hi(), A5(), Qt(), ut(), _h(), ka(), jc(), nt(), xu(), Em(), pr(), Hhe(), Vn(), oc(), di(), us(), Ar(), OC(), BA(), ul(), Xw(), ES(), ga(), wI(), jg(), Xa(), hh(), rf(), qn(), ao(), Ui();
var z8m = Fi("workspace-trust-banner", Oe.shield, k(11821, null)),
  tVk = Fi("workspace-trust-editor-check", Oe.check, k(11822, null)),
  nVk = Fi("workspace-trust-editor-cross", Oe.x, k(11823, null)),
  iVk = Fi("workspace-trust-editor-folder-picker", Oe.folder, k(11824, null)),
  rVk = Fi("workspace-trust-editor-edit-folder", Oe.edit, k(11825, null)),
  sVk = Fi("workspace-trust-editor-remove-folder", Oe.close, k(11826, null)),
  fOa = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.container = e, this.instantiationService = t, this.workspaceService = n, this.workspaceTrustManagementService = i, this.uriService = r, this.labelService = s, this.fileDialogService = o, this._onDidAcceptEdit = this._register(new be()), this.onDidAcceptEdit = this._onDidAcceptEdit.event, this._onDidRejectEdit = this._register(new be()), this.onDidRejectEdit = this._onDidRejectEdit.event, this._onEdit = this._register(new be()), this.onEdit = this._onEdit.event, this._onDelete = this._register(new be()), this.onDelete = this._onDelete.event, this.descriptionElement = e.appendChild(ze(".workspace-trusted-folders-description"));
      const a = e.appendChild(ze(".trusted-uris-table")),
        c = e.appendChild(ze(".trusted-uris-button-bar"));
      this.table = this.instantiationService.createInstance(C6e, "WorkspaceTrust", a, new _Oa(), [{
        label: k(11827, null),
        tooltip: "",
        weight: 1,
        templateId: Pon.TEMPLATE_ID,
        project(h) {
          return h;
        }
      }, {
        label: k(11828, null),
        tooltip: "",
        weight: 8,
        templateId: Don.TEMPLATE_ID,
        project(h) {
          return h;
        }
      }, {
        label: "",
        tooltip: "",
        weight: 1,
        minimumWidth: 75,
        maximumWidth: 75,
        templateId: Mon.TEMPLATE_ID,
        project(h) {
          return h;
        }
      }], [this.instantiationService.createInstance(Pon), this.instantiationService.createInstance(Don, this), this.instantiationService.createInstance(Mon, this, this.currentWorkspaceUri)], {
        horizontalScrolling: !1,
        alwaysConsumeMouseWheel: !1,
        openOnSingleClick: !1,
        multipleSelectionSupport: !1,
        accessibilityProvider: {
          getAriaLabel: h => {
            const p = eMr(this.labelService, h);
            return p === void 0 || p.length === 0 ? k(11829, null, this.labelService.getUriLabel(h.uri)) : k(11830, null, this.labelService.getUriLabel(h.uri), p);
          },
          getWidgetAriaLabel: () => k(11831, null)
        },
        identityProvider: {
          getId(h) {
            return h.uri.toString();
          }
        }
      }), this._register(this.table.onDidOpen(h => {
        h && h.element && !h.browserEvent?.defaultPrevented && this.edit(h.element, !0);
      }));
      const l = this._register(new EIt(c)),
        u = this._register(l.addButton({
          title: k(11832, null),
          ...RI
        }));
      u.label = k(11833, null), this._register(u.onDidClick(async () => {
        const h = await this.fileDialogService.showOpenDialog({
          canSelectFiles: !1,
          canSelectFolders: !0,
          canSelectMany: !1,
          defaultUri: this.currentWorkspaceUri,
          openLabel: k(11834, null),
          title: k(11835, null)
        });
        h && this.workspaceTrustManagementService.setUrisTrust(h, !0);
      })), this._register(this.workspaceTrustManagementService.onDidChangeTrustedFolders(() => {
        this.updateTable();
      }));
    }
    getIndexOfTrustedUriEntry(e) {
      const t = this.trustedUriEntries.indexOf(e);
      if (t === -1) {
        for (let n = 0; n < this.trustedUriEntries.length; n++) if (this.trustedUriEntries[n].uri === e.uri) return n;
      }
      return t;
    }
    selectTrustedUriEntry(e, t = !0) {
      const n = this.getIndexOfTrustedUriEntry(e);
      n !== -1 && (t && (this.table.domFocus(), this.table.setFocus([n])), this.table.setSelection([n]));
    }
    get currentWorkspaceUri() {
      return this.workspaceService.getWorkspace().folders[0]?.uri || Ae.file("/");
    }
    get trustedUriEntries() {
      const e = this.workspaceService.getWorkspace(),
        t = e.folders.map(r => r.uri);
      return e.configuration && t.push(e.configuration), this.workspaceTrustManagementService.getTrustedUris().map(r => {
        let s = !1;
        for (const o of t) s = s || this.uriService.extUri.isEqualOrParent(o, r);
        return {
          uri: r,
          parentOfWorkspaceItem: s
        };
      }).sort((r, s) => {
        if (r.uri.scheme !== s.uri.scheme) {
          if (r.uri.scheme === ft.file) return -1;
          if (s.uri.scheme === ft.file) return 1;
        }
        const o = r.uri.path.endsWith(".code-workspace"),
          a = s.uri.path.endsWith(".code-workspace");
        if (o !== a) {
          if (o) return 1;
          if (a) return -1;
        }
        return r.uri.fsPath.localeCompare(s.uri.fsPath);
      });
    }
    layout() {
      this.table.layout(this.trustedUriEntries.length * _Oa.ROW_HEIGHT + _Oa.HEADER_ROW_HEIGHT, void 0);
    }
    updateTable() {
      const e = this.trustedUriEntries;
      this.container.classList.toggle("empty", e.length === 0), this.descriptionElement.innerText = e.length ? k(11836, null) : k(11837, null), this.table.splice(0, Number.POSITIVE_INFINITY, this.trustedUriEntries), this.layout();
    }
    validateUri(e, t) {
      if (!t) return null;
      if (t.uri.scheme === "vscode-vfs") {
        const n = e.split(su.sep).filter(i => i.length);
        if (n.length === 0 && e.startsWith(su.sep)) return {
          type: ZP.WARNING,
          content: k(11838, null, eMr(this.labelService, t))
        };
        if (n.length === 1) return {
          type: ZP.WARNING,
          content: k(11839, null, n[0], eMr(this.labelService, t))
        };
        if (n.length > 2) return {
          type: ZP.ERROR,
          content: k(11840, null, e)
        };
      }
      return null;
    }
    acceptEdit(e, t) {
      const n = this.workspaceTrustManagementService.getTrustedUris(),
        i = n.findIndex(r => this.uriService.extUri.isEqual(r, e.uri));
      i >= n.length || i === -1 ? n.push(t) : n[i] = t, this.workspaceTrustManagementService.setTrustedUris(n), this._onDidAcceptEdit.fire(e);
    }
    rejectEdit(e) {
      this._onDidRejectEdit.fire(e);
    }
    async delete(e) {
      this.table.focusNext(), await this.workspaceTrustManagementService.setUrisTrust([e.uri], !1), this.table.getFocus().length === 0 && this.table.focusLast(), this._onDelete.fire(e), this.table.domFocus();
    }
    async edit(e, t) {
      if ((e.uri.scheme === ft.file || e.uri.scheme === this.currentWorkspaceUri.scheme && this.uriService.extUri.isEqualAuthority(this.currentWorkspaceUri.authority, e.uri.authority) && !q3n(e.uri)) && t) {
        const i = await this.fileDialogService.showOpenDialog({
          canSelectFiles: !1,
          canSelectFolders: !0,
          canSelectMany: !1,
          defaultUri: e.uri,
          openLabel: k(11841, null),
          title: k(11842, null)
        });
        i ? this.acceptEdit(e, i[0]) : this.rejectEdit(e);
      } else this.selectTrustedUriEntry(e), this._onEdit.fire(e);
    }
  };
fOa = re([C(1, wt), C(2, ei), C(3, oE), C(4, xa), C(5, pc), C(6, Uf)], fOa);
var vOa = class P7a {
  constructor() {
    this.headerRowHeight = P7a.HEADER_ROW_HEIGHT;
  }
  getHeight(t) {
    return P7a.ROW_HEIGHT;
  }
};
vOa.HEADER_ROW_HEIGHT = 30, vOa.ROW_HEIGHT = 24;
var _Oa = vOa,
  Mon = class {
    constructor(e, t, n) {
      this.table = e, this.currentWorkspaceUri = t, this.uriService = n, this.templateId = Mon.TEMPLATE_ID;
    }
    renderTemplate(e) {
      const t = e.appendChild(ze(".actions"));
      return {
        actionBar: new pm(t)
      };
    }
    renderElement(e, t, n, i) {
      n.actionBar.clear();
      const r = e.uri.scheme === ft.file || e.uri.scheme === this.currentWorkspaceUri.scheme && this.uriService.extUri.isEqualAuthority(this.currentWorkspaceUri.authority, e.uri.authority) && !q3n(e.uri),
        s = [];
      r && s.push(this.createPickerAction(e)), s.push(this.createEditAction(e)), s.push(this.createDeleteAction(e)), n.actionBar.push(s, {
        icon: !0
      });
    }
    createEditAction(e) {
      return {
        label: "",
        class: Ft.asClassName(rVk),
        enabled: !0,
        id: "editTrustedUri",
        tooltip: k(11843, null),
        run: () => {
          this.table.edit(e, !1);
        }
      };
    }
    createPickerAction(e) {
      return {
        label: "",
        class: Ft.asClassName(iVk),
        enabled: !0,
        id: "pickerTrustedUri",
        tooltip: k(11844, null),
        run: () => {
          this.table.edit(e, !0);
        }
      };
    }
    createDeleteAction(e) {
      return {
        label: "",
        class: Ft.asClassName(sVk),
        enabled: !0,
        id: "deleteTrustedUri",
        tooltip: k(11845, null),
        run: async () => {
          await this.table.delete(e);
        }
      };
    }
    disposeTemplate(e) {
      e.actionBar.dispose();
    }
  };
Mon.TEMPLATE_ID = "actions", Mon = re([C(2, xa)], Mon);
var Don = class {
  constructor(e, t) {
    this.table = e, this.contextViewService = t, this.templateId = Don.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = e.appendChild(ze(".path")),
      n = t.appendChild(ze("div.path-label")),
      i = new L5(t, this.contextViewService, {
        validationOptions: {
          validation: o => this.table.validateUri(o, this.currentItem)
        },
        inputBoxStyles: uN
      }),
      r = new We(),
      s = r.add(new We());
    return {
      element: t,
      pathLabel: n,
      pathInput: i,
      disposables: r,
      renderDisposables: s
    };
  }
  renderElement(e, t, n, i) {
    n.renderDisposables.clear(), this.currentItem = e, n.renderDisposables.add(this.table.onEdit(async c => {
      e === c && (n.element.classList.add("input-mode"), n.pathInput.focus(), n.pathInput.select(), n.element.parentElement.style.paddingLeft = "0px");
    })), n.renderDisposables.add(Yt(n.pathInput.element, On.DBLCLICK, c => {
      Xc.stop(c);
    }));
    const r = () => {
        n.element.classList.remove("input-mode"), n.element.parentElement.style.paddingLeft = "5px";
      },
      s = () => {
        r();
        const c = n.pathInput.value,
          l = igt(c) ? e.uri.with({
            path: su.sep + eMe(c)
          }) : e.uri.with({
            path: c
          });
        n.pathLabel.innerText = this.formatPath(l), l && this.table.acceptEdit(e, l);
      },
      o = () => {
        r(), n.pathInput.value = a, this.table.rejectEdit(e);
      };
    n.renderDisposables.add(Xp(n.pathInput.inputElement, On.KEY_DOWN, c => {
      let l = !1;
      c.equals(ve.Enter) ? (s(), l = !0) : c.equals(ve.Escape) && (o(), l = !0), l && (c.preventDefault(), c.stopPropagation());
    })), n.renderDisposables.add(Yt(n.pathInput.inputElement, On.BLUR, () => {
      o();
    }));
    const a = this.formatPath(e.uri);
    n.pathInput.value = a, n.pathLabel.innerText = a, n.element.classList.toggle("current-workspace-parent", e.parentOfWorkspaceItem);
  }
  disposeTemplate(e) {
    e.disposables.dispose(), e.renderDisposables.dispose();
  }
  formatPath(e) {
    if (e.scheme === ft.file) return Aq(e.fsPath);
    if (e.path.startsWith(su.sep)) {
      const t = e.path.substring(1);
      if (igt(t, !0)) return Aq(rw.normalize(t), !0);
    }
    return e.path;
  }
};
Don.TEMPLATE_ID = "path", Don = re([C(1, Mv)], Don);
function eMr(e, t) {
  return t.uri.authority ? e.getHostLabel(t.uri.scheme, t.uri.authority) : k(11846, null);
}
var Pon = class {
  constructor(e) {
    this.labelService = e, this.templateId = Pon.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = new We(),
      n = t.add(new We()),
      i = e.appendChild(ze(".host")),
      r = i.appendChild(ze("div.host-label")),
      s = i.appendChild(ze("div.button-bar"));
    return {
      element: i,
      hostContainer: r,
      buttonBarContainer: s,
      disposables: t,
      renderDisposables: n
    };
  }
  renderElement(e, t, n, i) {
    n.renderDisposables.clear(), n.renderDisposables.add({
      dispose: () => {
        Hd(n.buttonBarContainer);
      }
    }), n.hostContainer.innerText = eMr(this.labelService, e), n.element.classList.toggle("current-workspace-parent", e.parentOfWorkspaceItem), n.hostContainer.style.display = "", n.buttonBarContainer.style.display = "none";
  }
  disposeTemplate(e) {
    e.disposables.dispose();
  }
};
Pon.TEMPLATE_ID = "host", Pon = re([C(0, pc)], Pon);