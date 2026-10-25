var FYi = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.mcpProviderService = t, this.localSubscriptionClient = e, this.cursorAuthenticationService = n, this.experimentService = i, this.mailboxService = r, this.logService = o, this.abortController = new AbortController(), this.registration = this._register(new ei()), this.toolsRequest = this._register(new MEt({
      cacheTtlMs: MgI,
      timeoutMs: DgI
    })), this.offeringsGeneration = 0, this.isFeatureEnabled = !1, this._register(On(() => this.abortController.abort())), this.lastIsAuthenticated = this.cursorAuthenticationService.isAuthenticated(), this.lastAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this.lastPrivacyMode = this.cursorAuthenticationService.granularPrivacyModeRawEnum(), this.identityKnown = this.lastIsAuthenticated && this.lastAuthId !== void 0, this.identityKnown && this.mailboxService.markIdentitySettled(), this._register(this.experimentService.onDidChangeGates(a => {
      VAv(a.changedGates) && this.syncProviderRegistration();
    })), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(() => {
      this.notifyIfToolAvailabilityChanged();
    })), this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
      this.notifyIfToolAvailabilityChanged();
    })), this.syncProviderRegistration();
  }
  syncProviderRegistration() {
    const t = zAv(e => this.experimentService.checkFeatureGate(e, {
      disableExposureLog: !0
    }));
    if (t !== this.isFeatureEnabled) {
      if (this.isFeatureEnabled = t, this.offeringsGeneration++, this.toolsRequest.invalidate(), t) {
        this.registration.value = this.mcpProviderService.registerMcpProvider(this.createProvider());
        return;
      }
      this.registration.clear();
    }
  }
  notifyIfToolAvailabilityChanged() {
    const t = this.cursorAuthenticationService.isAuthenticated(),
      e = this.cursorAuthenticationService.getCurrentAuthId(),
      n = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
    t === this.lastIsAuthenticated && e === this.lastAuthId && n === this.lastPrivacyMode || (this.lastIsAuthenticated = t, this.lastAuthId = e, this.lastPrivacyMode = n, this.offeringsGeneration++, this.toolsRequest.invalidate(), this.identityKnown ? this.mailboxService.clearWatches() : t && e !== void 0 && (this.identityKnown = !0, this.mailboxService.markIdentitySettled()), this.mcpProviderService.notifyMcpProviderChanged(YAn));
  }
  isEligibleForSubscriptionTools() {
    return KAv({
      isAuthenticated: this.cursorAuthenticationService.isAuthenticated(),
      privacyMode: this.cursorAuthenticationService.userPrivacyModeRawEnum()
    });
  }
  isOfferingsRequestCurrent(t) {
    return this.isFeatureEnabled && t === this.offeringsGeneration && this.isEligibleForSubscriptionTools();
  }
  createProvider() {
    return {
      id: YAn,
      name: YAn,
      instructions: PgI,
      shouldAutoApproveTool: () => !1,
      listOfferings: async () => {
        const t = this.offeringsGeneration;
        if (!this.isOfferingsRequestCurrent(t)) return {
          tools: [],
          prompts: []
        };
        let e;
        try {
          const n = await this.toolsRequest.get(i => this.localSubscriptionClient.listLocalSubscriptionTools(Yp().withName("localSubscriptionsMcp.listOfferings"), i), {
            signal: this.abortController.signal
          });
          e = {
            tools: NgI(n.tools),
            prompts: []
          };
        } catch (n) {
          xP(n) || this.logService.warn("[localSubscriptions] Failed to list local subscription MCP tools", n), e = void 0;
        }
        return this.isOfferingsRequestCurrent(t) ? e : {
          tools: [],
          prompts: []
        };
      },
      callTool: async (t, e, n) => {
        const i = n?.conversationId?.trim();
        if (!i) return GKc("could not identify the calling conversation; do not retry");
        if (BgI({
          conversationId: i,
          composerId: n?.composerId,
          isSubagent: this.mailboxService.isSubagentConversation(i)
        })) return this.logService.warn("[localSubscriptions] Refusing a subscription tool call from a subagent conversation", {
          conversationId: i,
          toolName: t,
          composerId: n?.composerId
        }), GKc(FgI);
        await this.mailboxService.rememberCandidate(i);
        try {
          const r = await this.localSubscriptionClient.callLocalSubscriptionTool(Yp().withName("localSubscriptionsMcp.callTool"), {
            conversationId: i,
            toolName: t,
            toolArgsJson: JSON.stringify(e)
          }, this.abortController.signal);
          return r.isError || this.mailboxService.updateWatchHint(i, OgI(r.watchExpiresAtUnixMs)), LgI(r);
        } catch (r) {
          if (xP(r)) throw r;
          this.logService.warn("[localSubscriptions] Failed to call local subscription MCP tool", r);
          const s = r instanceof Error ? r.message : String(r);
          return GKc(`failed to execute local subscription tool: ${s}`);
        }
      }
    };
  }
};
FYi.ID = "workbench.contrib.localSubscriptionsMcp", FYi = Ae([F(0, U4e), F(1, MKc), F(2, ts), F(3, Pr), F(4, ten), F(5, DDb), F(6, Ni)], FYi), Wo(FYi.ID, FYi, Ho.AfterRestored), E(), Ns();
var UgI = "glass-typography-refresh";
Ut.document.body.classList.add(UgI), E(), Lt(), To(), Wm(), ss(), E(), Lt(), gu(), Xi(), Gu(), aN(), E(), Xi(), kt(), ao(), fs(), mMe(), Eo(), Hvl(), Un(), PM(), Ve(), qt();
var Ljn = Qn("IDefaultLogLevelsService"),
  qKc = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.environmentService = t, this.fileService = e, this.jsonEditingService = n, this.logService = i, this.loggerService = r, this._onDidChangeDefaultLogLevels = this._register(new Ze()), this.onDidChangeDefaultLogLevels = this._onDidChangeDefaultLogLevels.event;
    }
    async getDefaultLogLevels() {
      const t = await this._parseLogLevelsFromArgv();
      return {
        default: t?.default ?? this._getDefaultLogLevelFromEnv(),
        extensions: t?.extensions ?? this._getExtensionsDefaultLogLevelsFromEnv()
      };
    }
    async getDefaultLogLevel(t) {
      const e = (await this._parseLogLevelsFromArgv()) ?? {};
      return t ? (t = t.toLowerCase(), this._getDefaultLogLevel(e, t)) : this._getDefaultLogLevel(e);
    }
    async setDefaultLogLevel(t, e) {
      const n = (await this._parseLogLevelsFromArgv()) ?? {};
      if (e) {
        e = e.toLowerCase();
        const i = this._getDefaultLogLevel(n, e);
        n.extensions = n.extensions ?? [];
        const r = n.extensions.find(([o]) => o === e);
        r ? r[1] = t : n.extensions.push([e, t]), await this._writeLogLevelsToArgv(n);
        const s = [...this.loggerService.getRegisteredLoggers()].filter(o => o.extensionId && o.extensionId.toLowerCase() === e);
        for (const {
          resource: o
        } of s) this.loggerService.getLogLevel(o) === i && this.loggerService.setLogLevel(o, t);
      } else {
        const i = this._getDefaultLogLevel(n);
        n.default = t, await this._writeLogLevelsToArgv(n), this.loggerService.getLogLevel() === i && this.loggerService.setLogLevel(t);
      }
      this._onDidChangeDefaultLogLevels.fire();
    }
    _getDefaultLogLevel(t, e) {
      if (e) {
        const n = t.extensions?.find(([i]) => i === e);
        if (n) return n[1];
      }
      return t.default ?? hgd(this.environmentService);
    }
    async _writeLogLevelsToArgv(t) {
      const e = [];
      Dv(t.default) || e.push(_Ae(t.default));
      for (const [n, i] of t.extensions ?? []) e.push(`${n}=${_Ae(i)}`);
      await this.jsonEditingService.write(this.environmentService.argvResource, [{
        path: ["log-level"],
        value: e.length ? e : void 0
      }], !0);
    }
    async _parseLogLevelsFromArgv() {
      const t = {
          extensions: []
        },
        e = await this._readLogLevelsFromArgv();
      for (const n of e) {
        const i = b2n.exec(n);
        if (i && i[1] && i[2]) {
          const r = Wei(i[2]);
          Dv(r) || t.extensions?.push([i[1].toLowerCase(), r]);
        } else {
          const r = Wei(n);
          Dv(r) || (t.default = r);
        }
      }
      return !Dv(t.default) || t.extensions?.length ? t : void 0;
    }
    async _readLogLevelsFromArgv() {
      try {
        const t = await this.fileService.readFile(this.environmentService.argvResource),
          e = VT(t.value.toString());
        return Zo(e["log-level"]) ? [e["log-level"]] : Array.isArray(e["log-level"]) ? e["log-level"] : [];
      } catch (t) {
        aM(t) !== 1 && this.logService.error(t);
      }
      return [];
    }
    _getDefaultLogLevelFromEnv() {
      return hgd(this.environmentService);
    }
    _getExtensionsDefaultLogLevelsFromEnv() {
      const t = [];
      for (const [e, n] of this.environmentService.extensionLogLevel ?? []) {
        const i = Wei(n);
        Dv(i) || t.push([e, i]);
      }
      return t;
    }
  };
qKc = Ae([F(0, cs), F(1, Vr), F(2, aTe), F(3, Ni), F(4, gA)], qKc), Cn(Ljn, qKc, 1), vs(), na(), Ve();
var amt = class extends rl {
  constructor(t, e, n, i, r, s) {
    super(t, e), this.quickInputService = n, this.loggerService = i, this.outputService = r, this.defaultLogLevelsService = s;
  }
  async run() {
    const t = await this.selectLogLevelOrChannel();
    t !== null && (Yyr(t) ? this.loggerService.setLogLevel(t) : await this.setLogLevelForChannel(t));
  }
  async selectLogLevelOrChannel() {
    const t = await this.defaultLogLevelsService.getDefaultLogLevels(),
      e = [],
      n = [],
      i = this.loggerService.getLogLevel();
    for (const s of this.outputService.getChannelDescriptors()) {
      if (!this.outputService.canSetLogLevel(s)) continue;
      const o = Ube(s) ? [s.source] : Tze(s) ? s.source : [];
      if (!o.length) continue;
      const a = o.reduce((c, u) => Math.min(c, this.loggerService.getLogLevel(u.resource) ?? i), i),
        l = {
          id: s.id,
          label: s.label,
          description: a !== i ? this.getLabel(a) : void 0,
          channel: s
        };
      s.extensionId ? e.push(l) : n.push(l);
    }
    const r = [];
    return r.push({
      type: "separator",
      label: D(7545, null)
    }), r.push(...this.getLogLevelEntries(t.default, this.loggerService.getLogLevel(), !0)), e.length && (r.push({
      type: "separator",
      label: D(7546, null)
    }), r.push(...e.sort((s, o) => s.label.localeCompare(o.label)))), r.push({
      type: "separator",
      label: D(7547, null)
    }), r.push(...n.sort((s, o) => s.label.localeCompare(o.label))), new Promise((s, o) => {
      const a = new Pt(),
        l = a.add(this.quickInputService.createQuickPick({
          useSeparators: !0
        }));
      l.placeholder = D(7548, null), l.items = r;
      let c;
      a.add(l.onDidTriggerItemButton(u => {
        l.hide(), this.defaultLogLevelsService.setDefaultLogLevel(u.item.level);
      })), a.add(l.onDidAccept(u => {
        c = l.selectedItems[0], l.hide();
      })), a.add(l.onDidHide(() => {
        const u = c ? c.level ?? c : null;
        a.dispose(), s(u);
      })), l.show();
    });
  }
  async setLogLevelForChannel(t) {
    const e = await this.defaultLogLevelsService.getDefaultLogLevels(),
      n = e.extensions.find(r => r[0] === t.channel.extensionId?.toLowerCase())?.[1] ?? e.default,
      i = this.getLogLevelEntries(n, this.outputService.getLogLevel(t.channel) ?? n, !!t.channel.extensionId);
    return new Promise((r, s) => {
      const o = new Pt(),
        a = o.add(this.quickInputService.createQuickPick());
      a.placeholder = t ? D(7549, null, t?.label) : D(7550, null), a.items = i, a.activeItems = i.filter(c => c.level === this.loggerService.getLogLevel());
      let l;
      o.add(a.onDidTriggerItemButton(c => {
        a.hide(), this.defaultLogLevelsService.setDefaultLogLevel(c.item.level, t.channel.extensionId);
      })), o.add(a.onDidAccept(c => {
        l = a.selectedItems[0], a.hide();
      })), o.add(a.onDidHide(() => {
        l && this.outputService.setLogLevel(t.channel, l.level), o.dispose(), r();
      })), a.show();
    });
  }
  getLogLevelEntries(t, e, n) {
    const i = n ? {
      iconClass: ni.asClassName(yt.checkAll),
      tooltip: D(7551, null)
    } : void 0;
    return [{
      label: this.getLabel(af.Trace, e),
      level: af.Trace,
      description: this.getDescription(af.Trace, t),
      buttons: i && t !== af.Trace ? [i] : void 0
    }, {
      label: this.getLabel(af.Debug, e),
      level: af.Debug,
      description: this.getDescription(af.Debug, t),
      buttons: i && t !== af.Debug ? [i] : void 0
    }, {
      label: this.getLabel(af.Info, e),
      level: af.Info,
      description: this.getDescription(af.Info, t),
      buttons: i && t !== af.Info ? [i] : void 0
    }, {
      label: this.getLabel(af.Warning, e),
      level: af.Warning,
      description: this.getDescription(af.Warning, t),
      buttons: i && t !== af.Warning ? [i] : void 0
    }, {
      label: this.getLabel(af.Error, e),
      level: af.Error,
      description: this.getDescription(af.Error, t),
      buttons: i && t !== af.Error ? [i] : void 0
    }, {
      label: this.getLabel(af.Off, e),
      level: af.Off,
      description: this.getDescription(af.Off, t),
      buttons: i && t !== af.Off ? [i] : void 0
    }];
  }
  getLabel(t, e) {
    const n = LDo(t).value;
    return t === e ? `$(check) ${n}` : n;
  }
  getDescription(t, e) {
    return e === t ? D(7552, null) : void 0;
  }
};
amt.ID = "workbench.action.setLogLevel", amt.TITLE = xt(7553, "Set Log Level..."), amt = Ae([F(2, Pl), F(3, gA), F(4, KT), F(5, Ljn)], amt), sa(), aN(), Ve(), Xi(), kt(), qt(), Vi(), hu(), zp(), Yi(), wr(), ao(), Ht(class extends ln {
  constructor() {
    super({
      id: amt.ID,
      title: amt.TITLE,
      category: Zi.Developer,
      f1: !0
    });
  }
  run(t) {
    return t.get(_n).createInstance(amt, amt.ID, amt.TITLE.value).run();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.setDefaultLogLevel",
      title: xt(7543, "Set Default Log Level"),
      category: Zi.Developer
    });
  }
  run(t, e, n) {
    return t.get(Ljn).setDefaultLogLevel(e, n);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: FSb,
      title: xt(7544, "Show Window Log"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    e.get(KT).showChannel(NKs);
  }
});
var zKc = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.loggerService = t, this.contextKeyService = e, this.uriIdentityService = n, this.environmentService = i, this.workspaceContextService = r, this.contextKeys = new WPo(), this.outputChannelRegistry = Ui.as(cU.OutputChannels);
    const s = _gd.bindTo(e);
    s.set(_Ae(t.getLogLevel())), this._register(t.onDidChangeLogLevel(o => {
      Yyr(o) && s.set(_Ae(t.getLogLevel()));
    })), this.onDidAddLoggers(t.getRegisteredLoggers()), this._register(t.onDidChangeLoggers(({
      added: o,
      removed: a
    }) => {
      this.onDidAddLoggers(o), this.onDidRemoveLoggers(a);
    })), this._register(t.onDidChangeVisibility(([o, a]) => {
      const l = t.getRegisteredLogger(o);
      l && (a ? this.registerLogChannel(l) : this.deregisterLogChannel(l));
    })), this._register(sn.filter(e.onDidChangeContext, o => o.affectsSome(this.contextKeys))(() => this.onDidChangeContext()));
  }
  get shouldUseWorkspaceScopedChannelIds() {
    return this.environmentService.isGlass === !0;
  }
  getWorkspaceScopedChannelWorkspaceId() {
    return this.shouldUseWorkspaceScopedChannelIds ? this.workspaceContextService.getWorkspace().id : void 0;
  }
  getChannelWorkspaceId(t) {
    return t.workspaceId ?? this.getWorkspaceScopedChannelWorkspaceId();
  }
  getWorkspaceScopedChannelId(t, e) {
    return HPe(t, e);
  }
  onDidAddLoggers(t) {
    for (const e of t) {
      if (e.when) {
        const n = ft.deserialize(e.when);
        if (n) {
          for (const i of n.keys()) this.contextKeys.add(i);
          if (!this.contextKeyService.contextMatchesRules(n)) continue;
        }
      }
      e.hidden || this.registerLogChannel(e);
    }
  }
  onDidChangeContext() {
    for (const t of this.loggerService.getRegisteredLoggers()) t.when && (this.contextKeyService.contextMatchesRules(ft.deserialize(t.when)) ? this.registerLogChannel(t) : this.deregisterLogChannel(t));
  }
  onDidRemoveLoggers(t) {
    for (const e of t) {
      if (e.when) {
        const n = ft.deserialize(e.when);
        if (n) for (const i of n.keys()) this.contextKeys.delete(i);
      }
      this.deregisterLogChannel(e);
    }
  }
  registerLogChannel(t) {
    if (t.group) {
      this.registerCompoundLogChannel(t.group.id, t.group.name, t);
      return;
    }
    const e = this.getChannelWorkspaceId(t),
      n = this.getWorkspaceScopedChannelId(t.id, e),
      i = this.outputChannelRegistry.getChannel(n);
    if (i && Ube(i) && this.uriIdentityService.extUri.isEqual(i.source.resource, t.resource)) return;
    const r = this.outputChannelRegistry.getChannel(n),
      s = r && Ube(r) && r.source.resource.scheme === Mt.vscodeRemote ? this.loggerService.getRegisteredLogger(r.source.resource) : void 0;
    s && this.deregisterLogChannel(s);
    const o = r && t.resource.scheme === Mt.vscodeRemote,
      a = o ? this.getWorkspaceScopedChannelId(`${t.id}.remote`, e) : n,
      l = o ? D(7542, null, t.name ?? t.id) : t.name ?? t.id,
      c = {
        id: a,
        label: l,
        source: {
          resource: t.resource
        },
        log: !0,
        extensionId: t.extensionId,
        workspaceId: e
      };
    a === n ? this.outputChannelRegistry.replaceOrRegisterChannel(c) : this.outputChannelRegistry.registerChannel(c);
  }
  registerCompoundLogChannel(t, e, n) {
    const i = this.getChannelWorkspaceId(n),
      r = this.getWorkspaceScopedChannelId(t, i),
      s = this.outputChannelRegistry.getChannel(r),
      o = {
        resource: n.resource,
        name: n.name ?? n.id
      };
    if (s) {
      if (Tze(s) && !s.source.some(({
        resource: a
      }) => this.uriIdentityService.extUri.isEqual(a, n.resource))) this.outputChannelRegistry.updateChannelSources(r, [...s.source, o]);else if (!Tze(s)) {
        const a = Ube(s) && !this.uriIdentityService.extUri.isEqual(s.source.resource, n.resource) ? [s.source, o] : [o];
        this.outputChannelRegistry.replaceOrRegisterChannel({
          id: r,
          label: e,
          log: !0,
          source: a,
          workspaceId: i
        });
      }
    } else this.outputChannelRegistry.registerChannel({
      id: r,
      label: e,
      log: !0,
      source: [o],
      workspaceId: i
    });
  }
  deregisterLogChannel(t) {
    const e = this.getChannelWorkspaceId(t);
    if (t.group) {
      const n = this.getWorkspaceScopedChannelId(t.group.id, e),
        i = this.outputChannelRegistry.getChannel(n);
      i && Tze(i) && this.outputChannelRegistry.updateChannelSources(n, i.source.filter(({
        resource: r
      }) => !this.uriIdentityService.extUri.isEqual(r, t.resource)));
    } else this.outputChannelRegistry.removeChannel(this.getWorkspaceScopedChannelId(t.id, e)), this.outputChannelRegistry.removeChannel(this.getWorkspaceScopedChannelId(`${t.id}.remote`, e));
  }
};
zKc = Ae([F(0, gA), F(1, Dr), F(2, rh), F(3, cs), F(4, kr)], zKc), Ui.as(gf.Workbench).registerWorkbenchContribution(zKc, 3), E(), ss(), Sn(), fs(), wr(), Lt(), Wm(), za(), Gu(), Vi(), Ss(), JPi(), ds(), $o(), ao(), sh();
async function jgI(t) {
  const e = t.get(Dr),
    n = t.get(Zr),
    i = e.getContextKeyValue("inQuickInput");
  n.trackEvent("rules.create", {
    source: i ? "command_palette" : "settings"
  }), await t.get(eMn).openCreateRuleComposer("command_palette");
}
var $gI = class extends ln {
  constructor() {
    super({
      id: "workbench.action.newCursorRule",
      title: {
        value: D(7698, null),
        original: "New Cursor Rule"
      },
      category: Zi.File,
      f1: !0
    });
  }
  async run(t) {
    await jgI(t);
  }
};
Ht($gI);
async function LDb(t, e) {
  const n = e.get(Vr),
    i = e.get(kr),
    r = e.get(Pl),
    s = e.get(mr),
    o = e.get(yd),
    a = e.get(cs),
    l = e.get(sr);
  let c;
  if (t) {
    const p = await o.userHome({
      preferLocal: !0
    });
    c = st.joinPath(p, ".cursor", "commands");
  } else {
    const p = i.getWorkspace();
    if (!p.folders.length) return;
    c = st.joinPath(p.folders[0].uri, ".cursor", "commands");
  }
  const u = await r.input({
    title: D(7699, null),
    placeHolder: D(7700, null),
    prompt: D(7701, null),
    validateInput: async p => {
      if (!p) return D(7702, null);
      if (!/^[a-z0-9-]+$/.test(p)) return D(7703, null);
      const f = st.joinPath(c, `${p}.md`);
      return (await n.exists(f)) ? D(7704, null) : null;
    }
  });
  if (!u) return;
  (await n.exists(c)) || (await n.createFolder(c));
  const d = st.joinPath(c, `${u}.md`),
    h = `# ${u}

Write your command content here.

This command will be available in chat with /${u}
`;
  if (await n.writeFile(d, Ar.fromString(h)), a.isGlass) {
    await l.executeCommand("glass.openFileInStableTab", {
      uri: d.toJSON()
    });
    return;
  }
  await s.openEditor({
    resource: d
  });
}
var HgI = class extends ln {
    constructor() {
      super({
        id: "workbench.action.newProjectCursorCommand",
        title: {
          value: D(7705, null),
          original: "New Project Cursor Command"
        },
        category: Zi.File,
        f1: !0
      });
    }
    async run(t) {
      await LDb(!1, t);
    }
  },
  WgI = class extends ln {
    constructor() {
      super({
        id: "workbench.action.newUserCursorCommand",
        title: {
          value: D(7706, null),
          original: "New User Cursor Command"
        },
        category: Zi.File,
        f1: !0
      });
    }
    async run(t) {
      await LDb(!0, t);
    }
  };
Ht(HgI), Ht(WgI), E(), To(), Q4(), sMi(), ygv(), US(), cd(), LF(), kt(), Ve(), sa(), VAs(), E(), Ve(), ur(), jl(), jp(), B3(), vs(), v_(), EZ();
var VKc = class extends at {
  constructor(t, e, n) {
    super(), this._lifecycleService = t, this._configService = e, this._themeService = n, this._register(this._configService.onDidChangeConfiguration(i => {
      i.affectsConfiguration("workbench.iconTheme") && this.updateStyleSheet();
    })), this._register(this._themeService.onDidColorThemeChange(() => {
      this.updateStyleSheet();
    })), this.updateStyleSheet();
  }
  dispose() {
    super.dispose(), this._styleElement = void 0;
  }
  get styleElement() {
    return this._styleElement || (this._styleElement = mP(), this._styleElement.className = "plan-file-icons", this._register(On(() => this._styleElement?.remove()))), this._styleElement;
  }
  async updateStyleSheet() {
    await this._lifecycleService.when(1);
    const t = [];
    if (this._configService.getValue("workbench.iconTheme") !== null) {
      const n = x6e().getIcon(yt.library.id);
      if (n) {
        const r = this._themeService.getProductIconTheme().getIcon(n);
        r && t.push(`.monaco-workbench .show-file-icons .plan-file-icon.file-icon::before {
							content: ${NY(r.fontCharacter)} !important;
							font-family: ${NY(r.font?.id ?? "codicon")} !important;
							font-size: 14px !important;
							color: var(--cursor-bg-yellow-primary) !important;
							background-image: none !important;
							padding-left: 2px;
							padding-right: 4px;
						}`);
      }
    }
    this.styleElement.textContent = t.join(`
`);
  }
};
VKc = Ae([F(0, Cp), F(1, fi), F(2, Ul)], VKc), BB(), sh(), E(), Ve(), kt(), Nd(), nx(), E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), Rr(), f9e(), E(), ut(), Rt(), _i(), ba(), ym(), Ble(), R6l(), Xk(), c5(), Pw(), Vo(), sKe(), HNg(), j3n(), Kle(), _0s();
function GgI(t) {
  const e = as(),
    [n, i] = Yt(!1),
    {
      presentation: r
    } = $Ng({}),
    s = xC(e.experimentService.getFeatureGateProperty("model_picker_max_badge")),
    o = xMn("model_picker_hover_options", n),
    [a, l] = c7(e.storageService, "planExecUseChatModel"),
    {
      seenNewParameterValueKeys: c,
      onMarkNewParameterValueSeen: u,
      selectedDismissibleModelBadgeKeys: d,
      onMarkDismissibleModelBadgeSelected: h
    } = A6l(e.storageService);
  let p = [],
    f = [];
  const g = vt(() => {
      const K = t.composerDataHandle?.()?.data.modelConfig,
        G = Q => e.modelConfigService.fixupModelConfigForCurrentFlag(Q);
      if (K?.modelName || K?.selectedModels?.length) return G(K);
      const Y = e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelConfig.composer ?? {
        modelName: "default"
      };
      return G(Y);
    }),
    _ = vt(() => {
      const z = g(),
        K = e.modelConfigService.getAvailableDefaultModels();
      let G,
        Y = [];
      if (z?.selectedModels && z.selectedModels.length > 0) {
        const X = z.selectedModels[0];
        G = X.modelId, Y = X.parameters ?? [];
      } else G = z?.modelName ?? "default";
      if (G === "default" || G.toLowerCase() === "default") return {
        displayName: "Auto",
        triggerDisplayName: "Auto"
      };
      const Q = K.find(X => X.name === G);
      if (Q && Q.variants && Q.variants.length > 0 && Y.length > 0) {
        const X = I0n(Q, Y);
        return {
          displayName: X?.displayName ?? Q.clientDisplayName ?? G,
          triggerDisplayName: X?.displayNameOutsidePicker ?? X?.displayName ?? Q.inputboxShortModelName ?? Q.clientDisplayName ?? G
        };
      }
      return {
        displayName: Q?.clientDisplayName ?? G,
        triggerDisplayName: Q?.inputboxShortModelName ?? Q?.clientDisplayName ?? G
      };
    }),
    b = vt(() => {
      const z = e.modelConfigService.getAvailableDefaultModels(),
        K = e.reactiveStorageService.applicationUserPersistentStorage.aiSettings,
        G = K.modelOverrideEnabled ?? [],
        Y = K.modelOverrideDisabled ?? [];
      let Q = $3n(z, G, Y, !1);
      const {
          displayName: X,
          triggerDisplayName: ee
        } = _(),
        te = `<span style="display: flex; align-items: baseline; width: 100%; min-width: 0; gap: 8px;"><span style="flex: 1; overflow: hidden; white-space: nowrap; min-width: 0; mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 15px), transparent 100%);">${X}</span><span class="ui-model-picker__display-name-hidden" style="flex-shrink: 0; color: var(--cursor-text-primary)">Inherit</span></span>`,
        re = [{
          name: YJ,
          defaultOn: !0,
          clientDisplayName: te,
          inputboxShortModelName: "Inherit",
          parameterDefinitions: [],
          tooltipData: {
            markdownContent: `**Inherit Agent Model**

Use the existing agent model to build the plan.`
          },
          variants: [{
            displayName: te,
            suppressNameOverflowFade: !0,
            displayNameOutsidePicker: ee,
            parameterValues: [],
            isMaxMode: !1,
            isDefaultNonMaxConfig: !0
          }]
        }, ...Q];
      return tLg(re, p, !0) ? p : (p = re, re);
    }),
    y = vt(() => a() ?? !0 ? g()?.maxMode ?? !1 : e.modelConfigService.getModelConfig("plan-execution")?.maxMode ?? !1),
    S = (z, K) => nLg(z, K, G => e.modelConfigService.getModelParameterPreferences(G)?.parameters, new Set([YJ]), y()),
    k = vt(() => {
      const z = Y => eLg(Y, f) ? f : (f = Y, Y);
      if (a() ?? !0) return z([{
        modelId: YJ,
        count: 1,
        parameters: []
      }]);
      const G = e.modelConfigService.getModelConfig("plan-execution");
      if (G.selectedModels && G.selectedModels.length > 0) {
        const Y = jQt(G.selectedModels),
          Q = y(),
          X = b(),
          ee = Y.map(te => {
            if (te.parameters.length === 0) return {
              ...te,
              parameters: []
            };
            const ie = X.find(re => re.name === te.modelId);
            return ie ? {
              ...te,
              parameters: _we(ie, te.parameters, Q)
            } : te;
          });
        return z(ee);
      }
      if (G.modelName && G.modelName !== "default") {
        const Y = b();
        return z([{
          modelId: G.modelName,
          count: 1,
          parameters: S(G.modelName, Y)
        }]);
      }
      return z([{
        modelId: YJ,
        count: 1,
        parameters: []
      }]);
    }),
    w = vt(() => {
      if (a() ?? !0) return !1;
      const K = e.modelConfigService.getModelConfig("plan-execution");
      return b().find(Y => Y.name === "default") ? K?.modelName === "default" : !1;
    }),
    T = vt(() => s() && y()),
    I = (z, K) => {
      Am(() => {
        const G = z[0];
        if (!G || G.modelId === YJ) l(!0);else {
          l(!1);
          const Y = {
            maxMode: K,
            selectedModels: $Qt(z)
          };
          e.modelConfigService.setModelConfig("plan-execution", Y);
        }
      }), t.onSelectionChange?.();
    },
    A = z => {
      Am(() => {
        if (!z) {
          const K = e.modelConfigService.getModelConfig("plan-execution");
          if (K.modelName === "default" || K.selectedModels?.[0]?.modelId === "default") {
            const Y = b(),
              Q = Y.find(X => X.name !== "default" && X.name !== YJ);
            if (Q) {
              l(!1);
              const X = S(Q.name, Y),
                ee = y();
              e.modelConfigService.setModelConfig("plan-execution", {
                maxMode: ee,
                selectedModels: [{
                  modelId: Q.name,
                  parameters: X
                }]
              });
            } else l(!0);
          }
        }
      }), t.onSelectionChange?.();
    },
    P = z => {
      Am(() => {
        (a() ?? !0) || e.modelConfigService.setModelConfig("plan-execution", {
          maxMode: z
        });
      }), t.onSelectionChange?.();
    },
    M = z => {
      t.onHandleReady?.(z);
    },
    N = (z, K) => {
      z !== YJ && e.modelConfigService.setModelParameterPreferences(z, K);
    },
    O = vt(() => {
      const z = e.modelConfigService.getAllModelParameterPreferences(),
        K = {};
      for (const [G, Y] of Object.entries(z)) G !== YJ && (K[G] = Y?.parameters);
      return K;
    }),
    U = z => {
      z !== YJ && e.modelConfigService.clearModelParameterPreferences(z);
    },
    j = () => {
      e.commandService.executeCommand(hP, "models");
    },
    $ = vt(() => t.displayConfiguration ?? e.modelConfigService.getModelPickerDisplayConfiguration()),
    H = z => {
      U3n(e.analyticsService, "plan_execution", z);
    },
    W = vt(() => {
      const z = b(),
        K = k(),
        G = w(),
        Y = y();
      return {
        models: z,
        initialSelections: K,
        initialAutoMode: G,
        initialMaxMode: Y,
        onSelectionChange: I,
        onAutoModeChange: A,
        onMaxModeChange: P,
        onParameterPreferencesChange: N,
        savedModelParameters: O(),
        seenNewParameterValueKeys: c(),
        onMarkNewParameterValueSeen: u,
        selectedDismissibleModelBadgeKeys: d(),
        onMarkDismissibleModelBadgeSelected: h,
        onClearParameterPreferences: U,
        placement: t.placement ?? "top-end",
        onHandleReady: M,
        onOpenChange: i,
        onClose: t.onClose,
        onAddModels: j,
        showMaxBadgeInTrigger: T(),
        showModelOptionsOnHover: o(),
        enableMultiModel: t.enableMultiModel ?? !1,
        initialMultiModelMode: t.enableMultiModel ?? !1,
        maxModelCount: t.maxModelCount ?? (t.enableMultiModel ? 3 : 1),
        maxModeControlPolicy: UQt({
          hideMaxToggle: !1,
          isLocalMode: Rl.localMode,
          isMaxModeRequired: !1,
          shouldConfirmMaxMode: !1
        }),
        displayConfiguration: $(),
        onInteraction: H,
        presentation: r()
      };
    });
  return Ie(FV, {
    reactComponent: v0s,
    get reactProps() {
      return W();
    },
    get portalRoot() {
      return e.portalElement;
    }
  });
}
E(), _i(), Vo(), AF(), xgv();
function ODb(t) {
  return t.path.match(/\/([^/]+)\.plan\.md$/)?.[1];
}
function qgI(t) {
  const e = as(),
    [n, i] = Yt(JI.NONE),
    r = async () => {
      const s = t();
      if (!s) {
        i(JI.NONE);
        return;
      }
      try {
        const o = await e.composerPlanService.getPlanBuildStatus(s);
        i(o);
      } catch (o) {
        e.composerLogService.error("[usePlanBuildStatus] Failed to fetch status:", o), i(JI.NONE);
      }
    };
  return jn(q_(t, () => {
    r();
  }, {
    defer: !1
  })), jn(() => {
    const s = t();
    if (!s) return;
    const o = ODb(s),
      a = e.composerPlanService.onDidPlanUpdate(({
        planId: l,
        uri: c
      }) => {
        pYl({
          trackedUri: s,
          trackedPlanId: o,
          changedUri: c,
          changedPlanId: l
        }) && r();
      });
    Zn(() => a.dispose());
  }), n;
}
function zgI(t) {
  const e = as(),
    [n, i] = Yt(),
    r = async () => {
      const s = t();
      if (!s) {
        i(void 0);
        return;
      }
      try {
        const o = await e.composerPlanService.getRegistryEntry(s);
        i(o);
      } catch (o) {
        e.composerLogService.error("[usePlanRegistryEntry] Failed to fetch entry:", o), i(void 0);
      }
    };
  return jn(q_(t, () => {
    r();
  }, {
    defer: !1
  })), jn(() => {
    const s = t();
    if (!s) return;
    const o = ODb(s),
      a = e.composerPlanService.onDidPlanUpdate(({
        planId: l,
        uri: c
      }) => {
        pYl({
          trackedUri: s,
          trackedPlanId: o,
          changedUri: c,
          changedPlanId: l
        }) && r();
      });
    Zn(() => a.dispose());
  }), n;
}
BB(), IRt(), Vo(), BF(), E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), f9e(), AF(), LC(), Vo(), VAs(), ITe(), FF(), m9e(), nye(), W1();
var FDb = Ct('<div class="flex-1 text-right text-[9px] opacity-60 leading-[150%]">'),
  BDb = Ct("<span>"),
  VgI = Ct('<span class="flex items-center gap-1 cursor-pointer"><span class="codicon codicon-chevron-down">'),
  KgI = Ct('<span class="flex items-center gap-1"><span>Loading\u2026'),
  UDb = Ct('<span class="flex items-center plan-build-button">'),
  jDb = Ct("<span class=opacity-60>"),
  YgI = "Parallelize Build with Multitask Mode.",
  XgI = "Execute the plan across parallel subagents.",
  QgI = t => {
    const e = [{
      title: "Build Locally",
      subTitle: "Default",
      icon: yt.laptop,
      id: "build-local",
      showType: t.cloudModeActive ? void 0 : "check",
      onClick: () => {
        t.onCloudModeChange?.(!1), t.onClick("agent"), t.onClose();
      },
      rightMostJSX: (() => {
        var n = FDb();
        return n.style.setProperty("color", "var(--composer-unified-context-menu-stateful-color)"), n.style.setProperty("font-feature-settings", '"cv05" on'), je(n, () => t.shortcutLabel), n;
      })()
    }];
    return t.cloudBuildEnabled && e.push({
      title: "Build in Cloud",
      description: t.cloudDescription,
      icon: yt.cloud,
      id: "build-background",
      isDisabled: t.cloudBuildDisabled,
      showType: t.cloudModeActive ? "check" : void 0,
      onClick: () => {
        t.cloudBuildDisabled || (t.onCloudModeChange?.(!0), t.onClick("background"), t.onClose());
      },
      onBlur: t.cloudBuildDisabled ? t.onHideHover : void 0,
      onMouseEnter: t.cloudBuildDisabled ? n => {
        t.onShowHover({
          content: t.cloudDisabledReason,
          target: n.currentTarget
        });
      } : void 0,
      onMouseLeave: t.cloudBuildDisabled ? t.onHideHover : void 0,
      rightMostJSX: (() => {
        var n = FDb();
        return n.style.setProperty("color", "var(--composer-unified-context-menu-stateful-color)"), n.style.setProperty("font-feature-settings", '"cv05" on'), je(n, () => t.cloudBuildDisabled ? "" : t.backgroundShortcutLabel), n;
      })()
    }), t.showParallelBuild && e.push({
      title: "Build in Parallel",
      icon: yt.circles,
      id: "build-parallel",
      onClick: () => {
        t.onHideHover(), t.onCloudModeChange?.(!1), t.onClick("multitask"), t.onClose();
      },
      onBlur: t.onHideHover,
      onMouseEnter: n => {
        t.onShowHover({
          content: t.parallelBuildUsesMultitask === !1 ? XgI : YgI,
          target: n.currentTarget
        });
      },
      onMouseLeave: t.onHideHover
    }), e;
  };