var wVi = class extends fKE {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(t, e, n, l), this.contextKeyService = t, this.hostService = r, this.keyboardLayoutService = c, this.workbenchCommandRegistry = u, this.environmentService = d, this.workspaceContextService = h, this.keybindingResolveFilter = p, this._schemaContributions = [], this._schemaContributionListeners = this._register(new ua()), this._agentLayoutActionIdServerAllowlist = new Set(), this._agentLayoutActionIdServerDenylist = new Set(), this.isComposingGlobalContextKey = t.createKey("isComposing", !1), this.kbsJsonSchema = IKE ??= new xKE(), this.updateKeybindingsJsonSchema(), this._keyboardMapper = this.keyboardLayoutService.getKeyboardMapper(), this._register(this.keyboardLayoutService.onDidChangeKeyboardLayout(() => {
      this._keyboardMapper = this.keyboardLayoutService.getKeyboardMapper(), this.updateResolver();
    })), this._keybindingHoldMode = null, this._cachedResolver = null, this._extensionKeybindingsRegistryVersion = Ga.getVersion(), this.userKeybindings = this._register(new EKE(i, a, o, l)), this.userKeybindings.initialize().then(() => {
      this.userKeybindings.keybindings.length && this.updateResolver();
    }), this._register(this.userKeybindings.onDidChange(() => {
      l.debug("User keybindings changed"), this.updateResolver();
    })), this._register(kCb.setHandler(f => {
      const g = [];
      for (const b of f) this._handleKeybindingsExtensionPointUser(b.description.identifier, b.description.isBuiltin, b.value, b.collector, g);
      Ga.setExtensionKeybindings(g);
      const _ = Ga.getVersion();
      this._extensionKeybindingsRegistryVersion !== _ && (this._extensionKeybindingsRegistryVersion = _, this.updateResolver());
    })), this.updateKeybindingsJsonSchema(), this._register(s.onDidRegisterExtensions(() => this.updateKeybindingsJsonSchema())), this._register(sn.runAndSubscribe(kW, ({
      window: f,
      disposables: g
    }) => g.add(this._registerKeyListeners(f)), {
      window: Ut,
      disposables: this._store
    })), this._register(Zde(f => {
      if (f !== Ut.vscodeWindowId) return;
      const g = navigator.keyboard;
      jte.keyboard !== kvn.None && (TY(Ut) ? g?.lock(["Escape"]) : g?.unlock(), this._cachedResolver = null, this._onDidUpdateKeybindings.fire());
    }));
  }
  dispose() {
    this._schemaContributions.length = 0, super.dispose();
  }
  _registerKeyListeners(t) {
    return this.environmentService.isGlass ? at.None : this._registerKeyListenersOnTarget(t);
  }
  registerKeyListenersOn(t) {
    return this._registerKeyListenersOnTarget(t, !0);
  }
  _registerKeyListenersOnTarget(t, e = !1) {
    const n = new Pt();
    return n.add(si(t, Mr.FOCUS_IN, i => MKo(i.target), !0)), n.add(si(t, Mr.KEY_DOWN, i => {
      if (kKE(i) || this._keybindingHoldMode) return;
      this.isComposingGlobalContextKey.set(i.isComposing);
      const r = new tv(i);
      this._log(`/ Received  keydown event - ${$a1(i)}`), this._log(`| Converted keydown event - ${Ha1(r)}`), this._dispatch(r, r.target) && (r.preventDefault(), e && i.stopPropagation()), this.isComposingGlobalContextKey.set(!1);
    })), n.add(si(t, Mr.KEY_UP, i => {
      this._resetKeybindingHoldMode(), this.isComposingGlobalContextKey.set(i.isComposing);
      const r = new tv(i);
      this._singleModifierDispatch(r, r.target) && (r.preventDefault(), e && i.stopPropagation()), this.isComposingGlobalContextKey.set(!1);
    })), n;
  }
  registerSchemaContribution(t) {
    const e = t.onDidChange?.(() => this.updateKeybindingsJsonSchema());
    return e && this._schemaContributionListeners.set(t, e), this._schemaContributions.push(t), this.updateKeybindingsJsonSchema(), On(() => {
      this._schemaContributionListeners.deleteAndDispose(t), OPo(this._schemaContributions, t), this.updateKeybindingsJsonSchema();
    });
  }
  updateKeybindingsJsonSchema() {
    this.kbsJsonSchema.updateSchema(this.workbenchCommandRegistry, this._schemaContributions.flatMap(t => t.getSchemaAdditions()));
  }
  _printKeybinding(t) {
    return j2r.toLabel(Hf, t.chords, e => e instanceof eoe ? D6.toString(e.keyCode) : Ute.toString(e.scanCode)) || "[null]";
  }
  _printResolvedKeybinding(t) {
    return t.getDispatchChords().map(e => e || "[null]").join(" ");
  }
  _printResolvedKeybindings(t, e, n) {
    const r = `${e.padStart(35, " ")} => `;
    if (n.length === 0) {
      t.push(`${r}${"[NO BINDING]".padStart(35, " ")}`);
      return;
    }
    const s = r.length,
      o = !0;
    for (const a of n) o ? t.push(`${r}${this._printResolvedKeybinding(a).padStart(35, " ")}`) : t.push(`${" ".repeat(s)}${this._printResolvedKeybinding(a).padStart(35, " ")}`);
  }
  _dumpResolveKeybindingDebugInfo() {
    const t = new Set(),
      e = [];
    e.push("Default Resolved Keybindings (unique only):");
    for (const n of Ga.getDefaultKeybindings()) {
      if (!n.keybinding) continue;
      const i = this._printKeybinding(n.keybinding);
      if (t.has(i)) continue;
      t.add(i);
      const r = this._keyboardMapper.resolveKeybinding(n.keybinding);
      this._printResolvedKeybindings(e, i, r);
    }
    e.push("User Resolved Keybindings (unique only):");
    for (const n of this.userKeybindings.keybindings) {
      if (!n.keybinding) continue;
      const i = n._sourceKey ?? "Impossible: missing source key, but has keybinding";
      if (t.has(i)) continue;
      t.add(i);
      const r = this._keyboardMapper.resolveKeybinding(n.keybinding);
      this._printResolvedKeybindings(e, i, r);
    }
    return e.join(`
`);
  }
  _dumpDebugInfo() {
    const t = JSON.stringify(this.keyboardLayoutService.getCurrentKeyboardLayout(), null, "	"),
      e = this._keyboardMapper.dumpDebugInfo(),
      n = this._dumpResolveKeybindingDebugInfo(),
      i = JSON.stringify(this.keyboardLayoutService.getRawKeyboardMapping(), null, "	");
    return `Layout info:
${t}

${n}

${e}

Raw mapping:
${i}`;
  }
  _dumpDebugInfoJSON() {
    const t = {
      layout: this.keyboardLayoutService.getCurrentKeyboardLayout(),
      rawMapping: this.keyboardLayoutService.getRawKeyboardMapping()
    };
    return JSON.stringify(t, null, "	");
  }
  enableKeybindingHoldMode(t) {
    if (this._currentlyDispatchingCommandId !== t) return;
    this._keybindingHoldMode = new df();
    const e = U3(Qr(void 0)),
      n = e.onDidBlur(() => this._resetKeybindingHoldMode());
    return this._keybindingHoldMode.p.finally(() => {
      n.dispose(), e.dispose();
    }), this._log(`+ Enabled hold-mode for ${t}.`), this._keybindingHoldMode.p;
  }
  get inKeybindingHoldMode() {
    return this._keybindingHoldMode !== null;
  }
  resetKeybindingHoldMode() {
    this._resetKeybindingHoldMode();
  }
  _resetKeybindingHoldMode() {
    this._keybindingHoldMode && (this._keybindingHoldMode?.complete(), this._keybindingHoldMode = null);
  }
  customKeybindingsCount() {
    return this.userKeybindings.keybindings.length;
  }
  updateResolver() {
    this._cachedResolver = null, this._onDidUpdateKeybindings.fire();
  }
  _getResolver() {
    if (!this._cachedResolver) {
      const t = jte.keyboard === kvn.Always ? TKE(this._keyboardMapper, Ga.getVersion(), () => this._resolveKeybindingItems(Ga.getDefaultKeybindings(), !0)) : this._resolveKeybindingItems(Ga.getDefaultKeybindings(), !0),
        e = this._resolveUserKeybindingItems(this.userKeybindings.keybindings, !1);
      this._cachedResolver = new pKE(t, e, n => this._log(n), this.keybindingResolveFilter);
    }
    return this._cachedResolver;
  }
  _documentHasFocus() {
    return this.hostService.hasFocus;
  }
  _resolveKeybindingItems(t, e) {
    const n = [];
    let i = 0;
    for (const r of t) {
      const s = r.when || void 0,
        o = r.keybinding;
      if (!o) n[i++] = new WUn(void 0, r.command, r.commandArgs, s, e, r.extensionId, r.isBuiltinExtension);else {
        if (this._assertBrowserConflicts(o)) continue;
        const a = this._keyboardMapper.resolveKeybinding(o);
        for (let l = a.length - 1; l >= 0; l--) {
          const c = a[l];
          n[i++] = new WUn(c, r.command, r.commandArgs, s, e, r.extensionId, r.isBuiltinExtension);
        }
      }
    }
    return n;
  }
  _resolveUserKeybindingItems(t, e) {
    const n = [];
    let i = 0;
    for (const r of t) {
      const s = r.when || void 0;
      if (!r.keybinding) n[i++] = new WUn(void 0, r.command, r.commandArgs, s, e, null, !1);else {
        const o = this._keyboardMapper.resolveKeybinding(r.keybinding);
        for (const a of o) n[i++] = new WUn(a, r.command, r.commandArgs, s, e, null, !1);
      }
    }
    return n;
  }
  _assertBrowserConflicts(t) {
    if (jte.keyboard === kvn.Always || jte.keyboard === kvn.FullScreen && TY(Ut)) return !1;
    for (const e of t.chords) {
      if (!e.metaKey && !e.altKey && !e.ctrlKey && !e.shiftKey) continue;
      const n = dt.CtrlCmd | dt.Alt | dt.Shift;
      let i = 0;
      if (e.metaKey && (i |= dt.CtrlCmd), e.shiftKey && (i |= dt.Shift), e.altKey && (i |= dt.Alt), e.ctrlKey && Hf === Ju.Macintosh && (i |= dt.WinCtrl), (i & n) === (dt.CtrlCmd | dt.Alt) && (e instanceof Jtt && (e.scanCode === pl.ArrowLeft || e.scanCode === pl.ArrowRight) || e instanceof eoe && (e.keyCode === Xe.LeftArrow || e.keyCode === Xe.RightArrow)) || (i & n) === dt.CtrlCmd && (e instanceof Jtt && e.scanCode >= pl.Digit1 && e.scanCode <= pl.Digit0 || e instanceof eoe && e.keyCode >= Xe.Digit0 && e.keyCode <= Xe.Digit9)) return !0;
    }
    return !1;
  }
  resolveKeybinding(t) {
    return this._keyboardMapper.resolveKeybinding(t);
  }
  resolveKeyboardEvent(t) {
    return this.keyboardLayoutService.validateCurrentKeyboardMapping(t), this._keyboardMapper.resolveKeyboardEvent(t);
  }
  resolveUserBinding(t) {
    const e = SVi.parseKeybinding(t);
    return e ? this._keyboardMapper.resolveKeybinding(e) : [];
  }
  _handleKeybindingsExtensionPointUser(t, e, n, i, r) {
    if (Array.isArray(n)) for (let s = 0, o = n.length; s < o; s++) this._handleKeybinding(t, e, s + 1, n[s], i, r);else this._handleKeybinding(t, e, 1, n, i, r);
  }
  _handleKeybinding(t, e, n, i, r, s) {
    const o = [];
    if (wKE(i, o)) {
      const a = this._asCommandRule(t, e, n++, i);
      a && s.push(a);
    }
    o.length > 0 && r.error(D(12866, null, kCb.name, o.join(`
`)));
  }
  static bindToCurrentPlatform(t, e, n, i) {
    if (Hf === Ju.Windows && i) {
      if (i) return i;
    } else if (Hf === Ju.Macintosh) {
      if (e) return e;
    } else if (n) return n;
    return t;
  }
  _asCommandRule(t, e, n, i) {
    const {
        command: r,
        args: s,
        when: o,
        key: a,
        mac: l,
        linux: c,
        win: u
      } = i,
      d = wVi.bindToCurrentPlatform(a, l, c, u);
    if (!d) return;
    let h;
    e ? h = 300 + n : h = 400 + n;
    const p = Gi.getCommand(r),
      f = p && p.precondition;
    let g;
    return o && f ? g = ft.and(f, ft.deserialize(o)) : o ? g = ft.deserialize(o) : f && (g = f), {
      id: r,
      args: s,
      when: g,
      weight: h,
      keybinding: SVi.parseKeybinding(d),
      extensionId: t.value,
      isBuiltinExtension: e
    };
  }
  getDefaultKeybindingsContent() {
    const t = this._getResolver(),
      e = t.getDefaultKeybindings(),
      n = t.getDefaultBoundCommands();
    return wVi._getDefaultKeybindings(e) + `

` + this._getAllCommandsAsComment(n);
  }
  static _getDefaultKeybindings(t) {
    const e = new SKE();
    e.writeLine("[");
    const n = t.length - 1;
    return t.forEach((i, r) => {
      yCb.writeKeybindingItem(e, i), r !== n ? e.writeLine(",") : e.writeLine();
    }), e.writeLine("]"), e.toString();
  }
  _getAllCommandsAsComment(t) {
    const n = lCb(t, this.workbenchCommandRegistry).sort().join(`
// - `);
    return "// " + D(12867, null) + `
// - ` + n;
  }
  mightProducePrintableCharacter(t) {
    if (t.ctrlKey || t.metaKey || t.altKey) return !1;
    const e = Ute.toEnum(t.code);
    if (CKE.indexOf(e) !== -1) return !!(t.keyCode === Jse[e] || vr && t.keyCode === T8e.get(e));
    if (Jse[e] !== -1) return !1;
    const i = this.keyboardLayoutService.getRawKeyboardMapping();
    if (!i) return !1;
    const r = i[t.code];
    return !(!r || !r.value || /\s/.test(r.value));
  }
};
wVi = Ae([F(0, Dr), F(1, sr), F(2, $r), F(3, O0), F(4, Ec), F(5, nd), F(6, Vr), F(7, rh), F(8, Ni), F(9, bCb), F(10, yV), F(11, cs), F(12, kr), F(13, gzs)], wVi);
var EKE = class extends at {
    constructor(t, e, n, i) {
      super(), this.userDataProfileService = t, this.uriIdentityService = e, this.fileService = n, this._rawKeybindings = [], this._keybindings = [], this.watchDisposables = this._register(new Pt()), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.watch(), this.reloadConfigurationScheduler = this._register(new Wu(() => this.reload().then(r => {
        r && this._onDidChange.fire();
      }), 50)), this._register(sn.filter(this.fileService.onDidFilesChange, r => r.contains(this.userDataProfileService.currentProfile.keybindingsResource))(() => {
        i.debug("Keybindings file changed"), this.reloadConfigurationScheduler.schedule();
      })), this._register(this.fileService.onDidRunOperation(r => {
        r.operation === 4 && r.resource.toString() === this.userDataProfileService.currentProfile.keybindingsResource.toString() && (i.debug("Keybindings file written"), this.reloadConfigurationScheduler.schedule());
      })), this._register(t.onDidChangeCurrentProfile(r => {
        this.uriIdentityService.extUri.isEqual(r.previous.keybindingsResource, r.profile.keybindingsResource) || r.join(this.whenCurrentProfileChanged());
      }));
    }
    get keybindings() {
      return this._keybindings;
    }
    async whenCurrentProfileChanged() {
      this.watch(), this.reloadConfigurationScheduler.schedule();
    }
    watch() {
      this.watchDisposables.clear(), this.watchDisposables.add(this.fileService.watch(Dc(this.userDataProfileService.currentProfile.keybindingsResource))), this.watchDisposables.add(this.fileService.watch(this.userDataProfileService.currentProfile.keybindingsResource));
    }
    async initialize() {
      await this.reload();
    }
    async reload() {
      const t = await this.readUserKeybindings();
      return Jh(this._rawKeybindings, t) ? !1 : (this._rawKeybindings = t, this._keybindings = this._rawKeybindings.map(e => yCb.readUserKeybindingItem(e)), !0);
    }
    async readUserKeybindings() {
      try {
        const t = await this.fileService.readFile(this.userDataProfileService.currentProfile.keybindingsResource),
          e = VT(t.value.toString());
        return Array.isArray(e) ? e.filter(n => n && typeof n == "object") : [];
      } catch {
        return [];
      }
    }
  },
  IKE,
  CCb = class coo {
    constructor() {
      this.commandsSchemas = [], this.commandsEnum = [], this.removalCommandsEnum = [], this.commandsEnumDescriptions = [], this.schema = {
        id: coo.schemaId,
        type: "array",
        title: D(12868, null),
        allowTrailingCommas: !0,
        allowComments: !0,
        definitions: {
          editorGroupsSchema: {
            type: "array",
            items: {
              type: "object",
              properties: {
                groups: {
                  $ref: "#/definitions/editorGroupsSchema",
                  default: [{}, {}]
                },
                size: {
                  type: "number",
                  default: .5
                }
              }
            }
          },
          commandNames: {
            type: "string",
            enum: this.commandsEnum,
            enumDescriptions: this.commandsEnumDescriptions,
            description: D(12869, null)
          },
          commandType: {
            anyOf: [{
              $ref: "#/definitions/commandNames"
            }, {
              type: "string",
              enum: this.removalCommandsEnum,
              enumDescriptions: this.commandsEnumDescriptions,
              description: D(12870, null)
            }, {
              type: "string"
            }]
          },
          commandsSchemas: {
            allOf: this.commandsSchemas
          }
        },
        items: {
          required: ["key"],
          type: "object",
          defaultSnippets: [{
            body: {
              key: "$1",
              command: "$2",
              when: "$3"
            }
          }],
          properties: {
            key: {
              type: "string",
              description: D(12871, null)
            },
            command: {
              anyOf: [{
                if: {
                  type: "array"
                },
                then: {
                  not: {
                    type: "array"
                  },
                  errorMessage: D(12872, null, "string")
                },
                else: {
                  $ref: "#/definitions/commandType"
                }
              }, {
                $ref: "#/definitions/commandType"
              }]
            },
            when: {
              type: "string",
              description: D(12873, null)
            },
            args: {
              description: D(12874, null)
            }
          },
          $ref: "#/definitions/commandsSchemas"
        }
      }, this.schemaRegistry = Ui.as(w8.JSONContribution), this.schemaRegistry.registerSchema(coo.schemaId, this.schema);
    }
    updateSchema(e, n) {
      this.commandsSchemas.length = 0, this.commandsEnum.length = 0, this.removalCommandsEnum.length = 0, this.commandsEnumDescriptions.length = 0;
      const i = new Set(),
        r = (a, l) => {
          /^_/.test(a) || i.has(a) || (i.add(a), this.commandsEnum.push(a), this.commandsEnumDescriptions.push($ci(l) ? l.value : l), this.removalCommandsEnum.push(`-${a}`));
        },
        s = e.getCommands();
      for (const [a, l] of s) {
        const c = l.metadata;
        if (r(a, c?.description ?? Gi.getCommand(a)?.title), !c || !c.args || c.args.length !== 1 || !c.args[0].schema) continue;
        const u = c.args[0].schema,
          d = typeof c.args[0].isOptional < "u" ? !c.args[0].isOptional : Array.isArray(u.required) && u.required.length > 0,
          h = {
            if: {
              required: ["command"],
              properties: {
                command: {
                  const: a
                }
              }
            },
            then: {
              required: [].concat(d ? ["args"] : []),
              properties: {
                args: u
              }
            }
          };
        this.commandsSchemas.push(h);
      }
      const o = Gi.getCommands();
      for (const a of o.keys()) r(a);
      this.commandsSchemas.push(...n), this.schemaRegistry.notifySchemaChanged(coo.schemaId);
    }
  };
CCb.schemaId = "vscode://schemas/keybindings";
var xKE = CCb;
Cn(gzs, Y1E, 1), Cn(Nl, wVi, 0), E(), nu(), Xi(), er(), Ss(), bs(), sa(), jPn(), E(), Oa(), Jke(), Ve(), Ri(), nu(), Vi(), er(), zv(), jPn(), Xi(), Ss();
function CVi(t) {
  return t ? ft.deserialize(t)?.serialize() ?? t : void 0;
}
function TCb(t) {
  return `keybinding.migration.${t}.state`;
}
function ECb(t) {
  return `keybinding.migration.${t}.migratedAt`;
}
var AKE = [{
    id: "toggle-unified-sidebar-cmd-alt-u-2026-02",
    commandIds: ["workbench.action.toggleUnifiedSidebarFromKeyboard"],
    legacyKeybinding: dt.CtrlCmd | dt.Alt | Xe.KeyS,
    sunsetAfterDays: 30,
    introducedAt: Date.UTC(2026, 1, 18),
    when: "!isAuxiliaryWindowFocusedContext",
    originalWhen: "cursor.agentIdeUnification.enabled == true && !isAuxiliaryWindowFocusedContext"
  }],
  W$c = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.migrations = t, this.keybindingService = e, this.keybindingEditingService = n, this.storageService = i, this.logService = r, this.analyticsService = s, this._processMigrations(), this._registerUsageTracking();
    }
    _resolveLegacyBindingLabel(t) {
      const e = wvn(t.legacyKeybinding, Hf);
      if (!e) {
        this.logService.warn(`[KeybindingMigration] Failed to decode legacyKeybinding for '${t.id}'`);
        return;
      }
      return this.keybindingService.resolveKeybinding(e)[0]?.getUserSettingsLabel() ?? void 0;
    }
    getState(t) {
      return this.storageService.get(TCb(t), -1);
    }
    getMigratedAt(t) {
      return this.storageService.getNumber(ECb(t), -1);
    }
    _processMigrations() {
      const t = this._getFirstSessionDate();
      for (const e of this.migrations) try {
        this._processMigration(e, t);
      } catch (n) {
        this.logService.error(`[KeybindingMigration] Failed to process migration '${e.id}':`, n);
      }
    }
    _processMigration(t, e) {
      const n = this.getState(t.id);
      switch (n) {
        case "kept":
        case "custom":
        case "applied":
          return;
        case "active":
          this._reconcileLegacyBindings(t), this._checkSunset(t);
          return;
        case void 0:
          this._initMigration(t, e);
          return;
        default:
          {
            const i = n;
            this.logService.warn(`[KeybindingMigration] Unknown state '${i}' for migration '${t.id}'`);
          }
      }
    }
    _initMigration(t, e) {
      if (!(e !== void 0 && e > t.introducedAt)) {
        if (this._hasCustomBinding(t)) {
          this._setState(t.id, "custom"), this._trackStatus(t.id, "custom");
          return;
        }
        this._writeLegacyBindings(t), this._setState(t.id, "active"), this.storageService.store(ECb(t.id), Date.now(), -1, 1), this._trackStatus(t.id, "active");
      }
    }
    _checkSunset(t) {
      const e = this.getMigratedAt(t.id);
      if (e === void 0) {
        this.logService.warn(`[KeybindingMigration] Missing migratedAt for '${t.id}', marking applied`), this._setState(t.id, "applied");
        return;
      }
      const n = Date.now() - e,
        i = t.sunsetAfterDays * 24 * 60 * 60 * 1e3;
      n >= i && (this._removeLegacyBindings(t), this._setState(t.id, "applied"), this._trackStatus(t.id, "applied"), this.logService.info(`[KeybindingMigration] Sunset reached for '${t.id}', legacy binding removed`));
    }
    _registerUsageTracking() {
      const t = new Map();
      for (const e of this.migrations) if (this.getState(e.id) === "active") {
        const n = this._resolveLegacyBindingLabel(e);
        if (!n) continue;
        const i = n.toLowerCase();
        for (const r of e.commandIds) t.set(`${r}:${i}`, e);
      }
      t.size !== 0 && this._register(this.keybindingService.onDidDispatchKeybinding(({
        commandId: e,
        userSettingsLabel: n
      }) => {
        const i = `${e}:${n.toLowerCase()}`,
          r = t.get(i);
        if (r && this.getState(r.id) === "active") {
          this._setState(r.id, "kept"), this._trackStatus(r.id, "kept"), this._trackLegacyUsed(r.id, e, n), this.logService.info(`[KeybindingMigration] User used legacy binding for '${r.id}', marking kept`);
          for (const s of r.commandIds) t.delete(`${s}:${n.toLowerCase()}`);
        }
      }));
    }
    _hasCustomBinding(t) {
      const e = this.keybindingService.getKeybindings();
      for (const n of t.commandIds) {
        if (e.some(o => o.command === n && !o.isDefault)) return !0;
        const r = this.keybindingService.getDefaultKeybindings().some(o => o.command === n && o.resolvedKeybinding),
          s = e.some(o => o.command === n);
        if (r && !s) return !0;
      }
      return !1;
    }
    _writeLegacyBindings(t) {
      const e = this._resolveLegacyBindingLabel(t);
      if (e) for (const n of t.commandIds) this.keybindingEditingService.addKeybindingRule(n, e, t.when).then(void 0, i => this.logService.error(`[KeybindingMigration] Failed to write legacy binding for '${t.id}' command '${n}':`, i));
    }
    _removeLegacyBindings(t) {
      for (const e of t.commandIds) {
        const n = this._findManagedLegacyBinding(t, e);
        n && this.keybindingEditingService.removeKeybinding(n).then(void 0, i => this.logService.error(`[KeybindingMigration] Failed to remove legacy binding for '${t.id}' command '${e}':`, i));
      }
    }
    _reconcileLegacyBindings(t) {
      for (const e of t.commandIds) {
        const n = this._findManagedLegacyBinding(t, e);
        if (!n) continue;
        const i = CVi(n.when?.serialize()),
          r = CVi(t.when);
        if (i === r) continue;
        const s = n.resolvedKeybinding?.getUserSettingsLabel() ?? this._resolveLegacyBindingLabel(t);
        if (!s) {
          this.logService.warn(`[KeybindingMigration] Failed to resolve legacy binding label while reconciling '${t.id}' command '${e}'`);
          continue;
        }
        this.keybindingEditingService.editKeybinding(n, s, t.when).then(void 0, o => this.logService.error(`[KeybindingMigration] Failed to reconcile legacy binding for '${t.id}' command '${e}':`, o));
      }
    }
    _findManagedLegacyBinding(t, e) {
      const n = this._resolveLegacyBindingLabel(t);
      if (!n) return;
      const i = n.toLowerCase(),
        r = this.keybindingService.getKeybindings().filter(l => l.command === e && !l.isDefault && l.resolvedKeybinding?.getUserSettingsLabel()?.toLowerCase() === i),
        s = CVi(t.when)?.toLowerCase() ?? "",
        o = CVi(t.originalWhen)?.toLowerCase() ?? "",
        a = r.find(l => {
          const c = CVi(l.when?.serialize())?.toLowerCase() ?? "";
          return c === s || t.originalWhen !== void 0 && c === o;
        });
      if (a) return a;
      if (t.originalWhen === void 0) {
        if (r.length > 1) {
          this.logService.warn(`[KeybindingMigration] Found multiple legacy binding candidates for '${t.id}' command '${e}', skipping migration-owned update`);
          return;
        }
        return r[0];
      }
    }
    _setState(t, e) {
      this.storageService.store(TCb(t), e, -1, 1);
    }
    _getFirstSessionDate() {
      const t = this.storageService.get(B2r, -1);
      if (!t) return;
      const e = Date.parse(t);
      return isNaN(e) ? void 0 : e;
    }
    _trackStatus(t, e) {
      this.analyticsService.trackEvent("keybinding_migration.status", {
        migrationId: t,
        state: e
      });
    }
    _trackLegacyUsed(t, e, n) {
      this.analyticsService.trackEvent("keybinding_migration.legacy_used", {
        migrationId: t,
        commandId: e,
        legacyBinding: n
      });
    }
  };
W$c = Ae([F(1, Nl), F(2, VYt), F(3, yi), F(4, Ni), F(5, Zr)], W$c), Ve();
var G$c = class extends at {
  constructor(t, e, n, i, r, s) {
    if (super(), s.checkFeatureGate("keybinding_migration_killswitch", {
      disableExposureLog: !1
    })) {
      i.info("[KeybindingMigration] Killswitch is active, skipping all migrations");
      return;
    }
    this._register(new W$c(AKE, t, e, n, i, r));
  }
};
G$c = Ae([F(0, Nl), F(1, VYt), F(2, yi), F(3, Ni), F(4, Zr), F(5, Pr)], G$c), Wo("keybindingMigration", G$c, Ho.AfterRestored), I9e(), E(), ur(), mT(), Ri(), Yi(), er(), ao(), Un(), If();
var q$c = class {
  constructor(t, e, n, i) {
    this.configurationService = t, this.environmentService = n, this.storageService = i, this.remoteEnvironment = null, e.getEnvironment().then(r => this.remoteEnvironment = r);
  }
  getEOL(t, e) {
    const n = this.configurationService.getValue("files.eol", {
      overrideIdentifier: e,
      resource: t
    });
    if (n && typeof n == "string" && n !== "auto") return n;
    const i = this.getOS(t);
    return i === Ju.Linux || i === Ju.Macintosh ? `
` : `\r
`;
  }
  getOS(t) {
    let e = Hf;
    const n = this.environmentService.remoteAuthority;
    if (n && t && t.scheme !== Mt.file) {
      const i = `resource.authority.os.${n}`;
      e = this.remoteEnvironment ? this.remoteEnvironment.os : this.storageService.getNumber(i, 1, Hf), this.storageService.store(i, e, 1, 1);
    }
    return e;
  }
};
q$c = Ae([F(0, fi), F(1, Fh), F(2, cs), F(3, yi)], q$c), Cn(AEi, q$c, 1), E(), Lt(), E(), WB(), tB(), Yi(), Gl(), Rr(), Da(), b4();
var B3t = [],
  z$c = [],
  V$c = [];
function bYs(t, e = !1) {
  ICb(t, !1, e);
}
function RKE(t) {
  ICb(t, !0, !1);
}
function ICb(t, e, n) {
  const i = PKE(t, e);
  B3t.push(i), i.userConfigured ? V$c.push(i) : z$c.push(i), n && !i.userConfigured && B3t.forEach(r => {
    r.mime === i.mime || r.userConfigured || (i.extension && r.extension === i.extension && console.warn(`Overwriting extension <<${i.extension}>> to now point to mime <<${i.mime}>>`), i.filename && r.filename === i.filename && console.warn(`Overwriting filename <<${i.filename}>> to now point to mime <<${i.mime}>>`), i.filepattern && r.filepattern === i.filepattern && console.warn(`Overwriting filepattern <<${i.filepattern}>> to now point to mime <<${i.mime}>>`), i.firstline && r.firstline === i.firstline && console.warn(`Overwriting firstline <<${i.firstline}>> to now point to mime <<${i.mime}>>`));
  });
}
function PKE(t, e) {
  return {
    id: t.id,
    mime: t.mime,
    filename: t.filename,
    extension: t.extension,
    filepattern: t.filepattern,
    firstline: t.firstline,
    userConfigured: e,
    filenameLowercase: t.filename ? t.filename.toLowerCase() : void 0,
    extensionLowercase: t.extension ? t.extension.toLowerCase() : void 0,
    filepatternLowercase: t.filepattern ? ACe(t.filepattern.toLowerCase()) : void 0,
    filepatternOnPath: t.filepattern ? t.filepattern.indexOf(Cd.sep) >= 0 : !1
  };
}
function MKE() {
  B3t = B3t.filter(t => t.userConfigured), z$c = [];
}
function DKE() {
  B3t = B3t.filter(t => !t.userConfigured), V$c = [];
}
function NKE(t, e) {
  return LKE(t, e).map(n => n.id);
}
function LKE(t, e) {
  let n;
  if (t) switch (t.scheme) {
    case Mt.file:
      n = t.fsPath;
      break;
    case Mt.data:
      {
        n = lbt.parseMetaData(t).get(lbt.META_DATA_LABEL);
        break;
      }
    case Mt.vscodeNotebookCell:
      n = void 0;
      break;
    default:
      n = t.path;
  }
  if (!n) return [{
    id: "unknown",
    mime: Zk.unknown
  }];
  n = n.toLowerCase();
  const i = Yu(n),
    r = xCb(n, i, V$c);
  if (r) return [r, {
    id: oR,
    mime: Zk.text
  }];
  const s = xCb(n, i, z$c);
  if (s) return [s, {
    id: oR,
    mime: Zk.text
  }];
  if (e) {
    const o = OKE(e);
    if (o) return [o, {
      id: oR,
      mime: Zk.text
    }];
  }
  return [{
    id: "unknown",
    mime: Zk.unknown
  }];
}
function xCb(t, e, n) {
  let i, r, s;
  for (let o = n.length - 1; o >= 0; o--) {
    const a = n[o];
    if (e === a.filenameLowercase) {
      i = a;
      break;
    }
    if (a.filepattern && (!r || a.filepattern.length > r.filepattern.length)) {
      const l = a.filepatternOnPath ? t : e;
      a.filepatternLowercase?.(l) && (r = a);
    }
    a.extension && (!s || a.extension.length > s.extension.length) && e.endsWith(a.extensionLowercase) && (s = a);
  }
  if (i) return i;
  if (r) return r;
  if (s) return s;
}
function OKE(t) {
  if (fmd(t) && (t = t.substr(1)), t.length > 0) for (let e = B3t.length - 1; e >= 0; e--) {
    const n = B3t[e];
    if (!n.firstline) continue;
    const i = t.match(n.firstline);
    if (i && i.length > 0) return n;
  }
}
Rr(), Vp(), E(), qt(), Ve(), E(), qt(), Ve(), Da(), b4(), Jf(), To();