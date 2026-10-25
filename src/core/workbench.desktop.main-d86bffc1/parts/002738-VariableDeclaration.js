var zqn = class extends hFS {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(e, t, n, c), this.contextKeyService = e, this.hostService = r, this.keyboardLayoutService = l, this.workbenchCommandRegistry = u, this.environmentService = h, this.workspaceContextService = p, this.keybindingResolveFilter = g, this._schemaContributions = [], this._schemaContributionListeners = this._register(new fo()), this._agentLayoutActionIdServerAllowlist = new Set(), this._agentLayoutActionIdServerDenylist = new Set(), this.isComposingGlobalContextKey = e.createKey("isComposing", !1), this.kbsJsonSchema = TFS ??= new EFS(), this.updateKeybindingsJsonSchema(), this._keyboardMapper = this.keyboardLayoutService.getKeyboardMapper(), this._register(this.keyboardLayoutService.onDidChangeKeyboardLayout(() => {
      this._keyboardMapper = this.keyboardLayoutService.getKeyboardMapper(), this.updateResolver();
    })), this._keybindingHoldMode = null, this._cachedResolver = null, this._extensionKeybindingsRegistryVersion = rs.getVersion(), this.userKeybindings = this._register(new CFS(i, a, o, c)), this.userKeybindings.initialize().then(() => {
      this.userKeybindings.keybindings.length && this.updateResolver();
    }), this._register(this.userKeybindings.onDidChange(() => {
      c.debug("User keybindings changed"), this.updateResolver();
    })), this._register(nvm.setHandler(f => {
      const v = [];
      for (const y of f) this._handleKeybindingsExtensionPointUser(y.description.identifier, y.description.isBuiltin, y.value, y.collector, v);
      rs.setExtensionKeybindings(v);
      const b = rs.getVersion();
      this._extensionKeybindingsRegistryVersion !== b && (this._extensionKeybindingsRegistryVersion = b, this.updateResolver());
    })), this.updateKeybindingsJsonSchema(), this._register(s.onDidRegisterExtensions(() => this.updateKeybindingsJsonSchema())), this._register(It.runAndSubscribe(TU, ({
      window: f,
      disposables: v
    }) => v.add(this._registerKeyListeners(f)), {
      window: rn,
      disposables: this._store
    })), this._register(iue(f => {
      if (f !== rn.vscodeWindowId) return;
      const v = navigator.keyboard;
      l$.keyboard !== YFt.None && (yV(rn) ? v?.lock(["Escape"]) : v?.unlock(), this._cachedResolver = null, this._onDidUpdateKeybindings.fire());
    }));
  }
  dispose() {
    this._schemaContributions.length = 0, super.dispose();
  }
  _registerKeyListeners(e) {
    return this.environmentService.isGlass ? Ee.None : this._registerKeyListenersOnTarget(e);
  }
  registerKeyListenersOn(e) {
    return this._registerKeyListenersOnTarget(e, !0);
  }
  _registerKeyListenersOnTarget(e, t = !1) {
    const n = new We();
    return n.add(Yt(e, On.FOCUS_IN, i => Ass(i.target), !0)), n.add(Yt(e, On.KEY_DOWN, i => {
      if (yFS(i) || this._keybindingHoldMode) return;
      this.isComposingGlobalContextKey.set(i.isComposing);
      const r = new Cu(i);
      this._log(`/ Received  keydown event - ${s8g(i)}`), this._log(`| Converted keydown event - ${o8g(r)}`), this._dispatch(r, r.target) && (r.preventDefault(), t && i.stopPropagation()), this.isComposingGlobalContextKey.set(!1);
    })), n.add(Yt(e, On.KEY_UP, i => {
      this._resetKeybindingHoldMode(), this.isComposingGlobalContextKey.set(i.isComposing);
      const r = new Cu(i);
      this._singleModifierDispatch(r, r.target) && (r.preventDefault(), t && i.stopPropagation()), this.isComposingGlobalContextKey.set(!1);
    })), n;
  }
  registerSchemaContribution(e) {
    const t = e.onDidChange?.(() => this.updateKeybindingsJsonSchema());
    return t && this._schemaContributionListeners.set(e, t), this._schemaContributions.push(e), this.updateKeybindingsJsonSchema(), en(() => {
      this._schemaContributionListeners.deleteAndDispose(e), Ves(this._schemaContributions, e), this.updateKeybindingsJsonSchema();
    });
  }
  updateKeybindingsJsonSchema() {
    this.kbsJsonSchema.updateSchema(this.workbenchCommandRegistry, this._schemaContributions.flatMap(e => e.getSchemaAdditions()));
  }
  _printKeybinding(e) {
    return _1i.toLabel(dp, e.chords, t => t instanceof mY ? UP.toString(t.keyCode) : SV.toString(t.scanCode)) || "[null]";
  }
  _printResolvedKeybinding(e) {
    return e.getDispatchChords().map(t => t || "[null]").join(" ");
  }
  _printResolvedKeybindings(e, t, n) {
    const r = `${t.padStart(35, " ")} => `;
    if (n.length === 0) {
      e.push(`${r}${"[NO BINDING]".padStart(35, " ")}`);
      return;
    }
    const s = r.length,
      o = !0;
    for (const a of n) o ? e.push(`${r}${this._printResolvedKeybinding(a).padStart(35, " ")}`) : e.push(`${" ".repeat(s)}${this._printResolvedKeybinding(a).padStart(35, " ")}`);
  }
  _dumpResolveKeybindingDebugInfo() {
    const e = new Set(),
      t = [];
    t.push("Default Resolved Keybindings (unique only):");
    for (const n of rs.getDefaultKeybindings()) {
      if (!n.keybinding) continue;
      const i = this._printKeybinding(n.keybinding);
      if (e.has(i)) continue;
      e.add(i);
      const r = this._keyboardMapper.resolveKeybinding(n.keybinding);
      this._printResolvedKeybindings(t, i, r);
    }
    t.push("User Resolved Keybindings (unique only):");
    for (const n of this.userKeybindings.keybindings) {
      if (!n.keybinding) continue;
      const i = n._sourceKey ?? "Impossible: missing source key, but has keybinding";
      if (e.has(i)) continue;
      e.add(i);
      const r = this._keyboardMapper.resolveKeybinding(n.keybinding);
      this._printResolvedKeybindings(t, i, r);
    }
    return t.join(`
`);
  }
  _dumpDebugInfo() {
    const e = JSON.stringify(this.keyboardLayoutService.getCurrentKeyboardLayout(), null, "	"),
      t = this._keyboardMapper.dumpDebugInfo(),
      n = this._dumpResolveKeybindingDebugInfo(),
      i = JSON.stringify(this.keyboardLayoutService.getRawKeyboardMapping(), null, "	");
    return `Layout info:
${e}

${n}

${t}

Raw mapping:
${i}`;
  }
  _dumpDebugInfoJSON() {
    const e = {
      layout: this.keyboardLayoutService.getCurrentKeyboardLayout(),
      rawMapping: this.keyboardLayoutService.getRawKeyboardMapping()
    };
    return JSON.stringify(e, null, "	");
  }
  enableKeybindingHoldMode(e) {
    if (this._currentlyDispatchingCommandId !== e) return;
    this._keybindingHoldMode = new $p();
    const t = uw(Ii(void 0)),
      n = t.onDidBlur(() => this._resetKeybindingHoldMode());
    return this._keybindingHoldMode.p.finally(() => {
      n.dispose(), t.dispose();
    }), this._log(`+ Enabled hold-mode for ${e}.`), this._keybindingHoldMode.p;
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
      const e = l$.keyboard === YFt.Always ? wFS(this._keyboardMapper, rs.getVersion(), () => this._resolveKeybindingItems(rs.getDefaultKeybindings(), !0)) : this._resolveKeybindingItems(rs.getDefaultKeybindings(), !0),
        t = this._resolveUserKeybindingItems(this.userKeybindings.keybindings, !1);
      this._cachedResolver = new uFS(e, t, n => this._log(n), this.keybindingResolveFilter);
    }
    return this._cachedResolver;
  }
  _documentHasFocus() {
    return this.hostService.hasFocus;
  }
  _resolveKeybindingItems(e, t) {
    const n = [];
    let i = 0;
    for (const r of e) {
      const s = r.when || void 0,
        o = r.keybinding;
      if (!o) n[i++] = new Wtn(void 0, r.command, r.commandArgs, s, t, r.extensionId, r.isBuiltinExtension);else {
        if (this._assertBrowserConflicts(o)) continue;
        const a = this._keyboardMapper.resolveKeybinding(o);
        for (let c = a.length - 1; c >= 0; c--) {
          const l = a[c];
          n[i++] = new Wtn(l, r.command, r.commandArgs, s, t, r.extensionId, r.isBuiltinExtension);
        }
      }
    }
    return n;
  }
  _resolveUserKeybindingItems(e, t) {
    const n = [];
    let i = 0;
    for (const r of e) {
      const s = r.when || void 0;
      if (!r.keybinding) n[i++] = new Wtn(void 0, r.command, r.commandArgs, s, t, null, !1);else {
        const o = this._keyboardMapper.resolveKeybinding(r.keybinding);
        for (const a of o) n[i++] = new Wtn(a, r.command, r.commandArgs, s, t, null, !1);
      }
    }
    return n;
  }
  _assertBrowserConflicts(e) {
    if (l$.keyboard === YFt.Always || l$.keyboard === YFt.FullScreen && yV(rn)) return !1;
    for (const t of e.chords) {
      if (!t.metaKey && !t.altKey && !t.ctrlKey && !t.shiftKey) continue;
      const n = Me.CtrlCmd | Me.Alt | Me.Shift;
      let i = 0;
      if (t.metaKey && (i |= Me.CtrlCmd), t.shiftKey && (i |= Me.Shift), t.altKey && (i |= Me.Alt), t.ctrlKey && dp === Wl.Macintosh && (i |= Me.WinCtrl), (i & n) === (Me.CtrlCmd | Me.Alt) && (t instanceof s9e && (t.scanCode === Go.ArrowLeft || t.scanCode === Go.ArrowRight) || t instanceof mY && (t.keyCode === ve.LeftArrow || t.keyCode === ve.RightArrow)) || (i & n) === Me.CtrlCmd && (t instanceof s9e && t.scanCode >= Go.Digit1 && t.scanCode <= Go.Digit0 || t instanceof mY && t.keyCode >= ve.Digit0 && t.keyCode <= ve.Digit9)) return !0;
    }
    return !1;
  }
  resolveKeybinding(e) {
    return this._keyboardMapper.resolveKeybinding(e);
  }
  resolveKeyboardEvent(e) {
    return this.keyboardLayoutService.validateCurrentKeyboardMapping(e), this._keyboardMapper.resolveKeyboardEvent(e);
  }
  resolveUserBinding(e) {
    const t = Vqn.parseKeybinding(e);
    return t ? this._keyboardMapper.resolveKeybinding(t) : [];
  }
  _handleKeybindingsExtensionPointUser(e, t, n, i, r) {
    if (Array.isArray(n)) for (let s = 0, o = n.length; s < o; s++) this._handleKeybinding(e, t, s + 1, n[s], i, r);else this._handleKeybinding(e, t, 1, n, i, r);
  }
  _handleKeybinding(e, t, n, i, r, s) {
    const o = [];
    if (SFS(i, o)) {
      const a = this._asCommandRule(e, t, n++, i);
      a && s.push(a);
    }
    o.length > 0 && r.error(k(12866, null, nvm.name, o.join(`
`)));
  }
  static bindToCurrentPlatform(e, t, n, i) {
    if (dp === Wl.Windows && i) {
      if (i) return i;
    } else if (dp === Wl.Macintosh) {
      if (t) return t;
    } else if (n) return n;
    return e;
  }
  _asCommandRule(e, t, n, i) {
    const {
        command: r,
        args: s,
        when: o,
        key: a,
        mac: c,
        linux: l,
        win: u
      } = i,
      h = zqn.bindToCurrentPlatform(a, c, l, u);
    if (!h) return;
    let p;
    t ? p = 300 + n : p = 400 + n;
    const g = Fn.getCommand(r),
      f = g && g.precondition;
    let v;
    return o && f ? v = he.and(f, he.deserialize(o)) : o ? v = he.deserialize(o) : f && (v = f), {
      id: r,
      args: s,
      when: v,
      weight: p,
      keybinding: Vqn.parseKeybinding(h),
      extensionId: e.value,
      isBuiltinExtension: t
    };
  }
  getDefaultKeybindingsContent() {
    const e = this._getResolver(),
      t = e.getDefaultKeybindings(),
      n = e.getDefaultBoundCommands();
    return zqn._getDefaultKeybindings(t) + `

` + this._getAllCommandsAsComment(n);
  }
  static _getDefaultKeybindings(e) {
    const t = new bFS();
    t.writeLine("[");
    const n = e.length - 1;
    return e.forEach((i, r) => {
      evm.writeKeybindingItem(t, i), r !== n ? t.writeLine(",") : t.writeLine();
    }), t.writeLine("]"), t.toString();
  }
  _getAllCommandsAsComment(e) {
    const n = Ufm(e, this.workbenchCommandRegistry).sort().join(`
// - `);
    return "// " + k(12867, null) + `
// - ` + n;
  }
  mightProducePrintableCharacter(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return !1;
    const t = SV.toEnum(e.code);
    if (kFS.indexOf(t) !== -1) return !!(e.keyCode === pY[t] || Di && e.keyCode === rxe.get(t));
    if (pY[t] !== -1) return !1;
    const i = this.keyboardLayoutService.getRawKeyboardMapping();
    if (!i) return !1;
    const r = i[e.code];
    return !(!r || !r.value || /\s/.test(r.value));
  }
};
zqn = re([C(0, Tn), C(1, Wn), C(2, pi), C(3, Z_), C(4, ec), C(5, Ua), C(6, Mi), C(7, xa), C(8, Gn), C(9, Jfm), C(10, f4), C(11, nr), C(12, ei), C(13, Qfm)], zqn);
var CFS = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.userDataProfileService = e, this.uriIdentityService = t, this.fileService = n, this._rawKeybindings = [], this._keybindings = [], this.watchDisposables = this._register(new We()), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.watch(), this.reloadConfigurationScheduler = this._register(new sc(() => this.reload().then(r => {
        r && this._onDidChange.fire();
      }), 50)), this._register(It.filter(this.fileService.onDidFilesChange, r => r.contains(this.userDataProfileService.currentProfile.keybindingsResource))(() => {
        i.debug("Keybindings file changed"), this.reloadConfigurationScheduler.schedule();
      })), this._register(this.fileService.onDidRunOperation(r => {
        r.operation === 4 && r.resource.toString() === this.userDataProfileService.currentProfile.keybindingsResource.toString() && (i.debug("Keybindings file written"), this.reloadConfigurationScheduler.schedule());
      })), this._register(e.onDidChangeCurrentProfile(r => {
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
      this.watchDisposables.clear(), this.watchDisposables.add(this.fileService.watch(fl(this.userDataProfileService.currentProfile.keybindingsResource))), this.watchDisposables.add(this.fileService.watch(this.userDataProfileService.currentProfile.keybindingsResource));
    }
    async initialize() {
      await this.reload();
    }
    async reload() {
      const e = await this.readUserKeybindings();
      return Wd(this._rawKeybindings, e) ? !1 : (this._rawKeybindings = e, this._keybindings = this._rawKeybindings.map(t => evm.readUserKeybindingItem(t)), !0);
    }
    async readUserKeybindings() {
      try {
        const e = await this.fileService.readFile(this.userDataProfileService.currentProfile.keybindingsResource),
          t = jk(e.value.toString());
        return Array.isArray(t) ? t.filter(n => n && typeof n == "object") : [];
      } catch {
        return [];
      }
    }
  },
  TFS,
  rvm = class _Lr {
    constructor() {
      this.commandsSchemas = [], this.commandsEnum = [], this.removalCommandsEnum = [], this.commandsEnumDescriptions = [], this.schema = {
        id: _Lr.schemaId,
        type: "array",
        title: k(12868, null),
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
            description: k(12869, null)
          },
          commandType: {
            anyOf: [{
              $ref: "#/definitions/commandNames"
            }, {
              type: "string",
              enum: this.removalCommandsEnum,
              enumDescriptions: this.commandsEnumDescriptions,
              description: k(12870, null)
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
              description: k(12871, null)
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
                  errorMessage: k(12872, null, "string")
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
              description: k(12873, null)
            },
            args: {
              description: k(12874, null)
            }
          },
          $ref: "#/definitions/commandsSchemas"
        }
      }, this.schemaRegistry = yn.as(p2.JSONContribution), this.schemaRegistry.registerSchema(_Lr.schemaId, this.schema);
    }
    updateSchema(t, n) {
      this.commandsSchemas.length = 0, this.commandsEnum.length = 0, this.removalCommandsEnum.length = 0, this.commandsEnumDescriptions.length = 0;
      const i = new Set(),
        r = (a, c) => {
          /^_/.test(a) || i.has(a) || (i.add(a), this.commandsEnum.push(a), this.commandsEnumDescriptions.push(ekn(c) ? c.value : c), this.removalCommandsEnum.push(`-${a}`));
        },
        s = t.getCommands();
      for (const [a, c] of s) {
        const l = c.metadata;
        if (r(a, l?.description ?? Fn.getCommand(a)?.title), !l || !l.args || l.args.length !== 1 || !l.args[0].schema) continue;
        const u = l.args[0].schema,
          h = typeof l.args[0].isOptional < "u" ? !l.args[0].isOptional : Array.isArray(u.required) && u.required.length > 0,
          p = {
            if: {
              required: ["command"],
              properties: {
                command: {
                  const: a
                }
              }
            },
            then: {
              required: [].concat(h ? ["args"] : []),
              properties: {
                args: u
              }
            }
          };
        this.commandsSchemas.push(p);
      }
      const o = Fn.getCommands();
      for (const a of o.keys()) r(a);
      this.commandsSchemas.push(...n), this.schemaRegistry.notifySchemaChanged(_Lr.schemaId);
    }
  };
rvm.schemaId = "vscode://schemas/keybindings";
var EFS = rvm;
un(Qfm, pFS, 1), un(Yr, zqn, 0), I(), ao(), Xn(), Vn(), ea(), Ks(), ms(), ZTt(), I(), Hr(), Xre(), we(), qn(), ao(), dn(), Vn(), ap(), ZTt(), Xn(), ea();
function Kqn(e) {
  return e ? he.deserialize(e)?.serialize() ?? e : void 0;
}
function svm(e) {
  return `keybinding.migration.${e}.state`;
}
function ovm(e) {
  return `keybinding.migration.${e}.migratedAt`;
}
var IFS = [{
    id: "toggle-unified-sidebar-cmd-alt-u-2026-02",
    commandIds: ["workbench.action.toggleUnifiedSidebarFromKeyboard"],
    legacyKeybinding: Me.CtrlCmd | Me.Alt | ve.KeyS,
    sunsetAfterDays: 30,
    introducedAt: Date.UTC(2026, 1, 18),
    when: "!isAuxiliaryWindowFocusedContext",
    originalWhen: "cursor.agentIdeUnification.enabled == true && !isAuxiliaryWindowFocusedContext"
  }],
  bma = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.migrations = e, this.keybindingService = t, this.keybindingEditingService = n, this.storageService = i, this.logService = r, this.analyticsService = s, this._processMigrations(), this._registerUsageTracking();
    }
    _resolveLegacyBindingLabel(e) {
      const t = XFt(e.legacyKeybinding, dp);
      if (!t) {
        this.logService.warn(`[KeybindingMigration] Failed to decode legacyKeybinding for '${e.id}'`);
        return;
      }
      return this.keybindingService.resolveKeybinding(t)[0]?.getUserSettingsLabel() ?? void 0;
    }
    getState(e) {
      return this.storageService.get(svm(e), -1);
    }
    getMigratedAt(e) {
      return this.storageService.getNumber(ovm(e), -1);
    }
    _processMigrations() {
      const e = this._getFirstSessionDate();
      for (const t of this.migrations) try {
        this._processMigration(t, e);
      } catch (n) {
        this.logService.error(`[KeybindingMigration] Failed to process migration '${t.id}':`, n);
      }
    }
    _processMigration(e, t) {
      const n = this.getState(e.id);
      switch (n) {
        case "kept":
        case "custom":
        case "applied":
          return;
        case "active":
          this._reconcileLegacyBindings(e), this._checkSunset(e);
          return;
        case void 0:
          this._initMigration(e, t);
          return;
        default:
          {
            const i = n;
            this.logService.warn(`[KeybindingMigration] Unknown state '${i}' for migration '${e.id}'`);
          }
      }
    }
    _initMigration(e, t) {
      if (!(t !== void 0 && t > e.introducedAt)) {
        if (this._hasCustomBinding(e)) {
          this._setState(e.id, "custom"), this._trackStatus(e.id, "custom");
          return;
        }
        this._writeLegacyBindings(e), this._setState(e.id, "active"), this.storageService.store(ovm(e.id), Date.now(), -1, 1), this._trackStatus(e.id, "active");
      }
    }
    _checkSunset(e) {
      const t = this.getMigratedAt(e.id);
      if (t === void 0) {
        this.logService.warn(`[KeybindingMigration] Missing migratedAt for '${e.id}', marking applied`), this._setState(e.id, "applied");
        return;
      }
      const n = Date.now() - t,
        i = e.sunsetAfterDays * 24 * 60 * 60 * 1e3;
      n >= i && (this._removeLegacyBindings(e), this._setState(e.id, "applied"), this._trackStatus(e.id, "applied"), this.logService.info(`[KeybindingMigration] Sunset reached for '${e.id}', legacy binding removed`));
    }
    _registerUsageTracking() {
      const e = new Map();
      for (const t of this.migrations) if (this.getState(t.id) === "active") {
        const n = this._resolveLegacyBindingLabel(t);
        if (!n) continue;
        const i = n.toLowerCase();
        for (const r of t.commandIds) e.set(`${r}:${i}`, t);
      }
      e.size !== 0 && this._register(this.keybindingService.onDidDispatchKeybinding(({
        commandId: t,
        userSettingsLabel: n
      }) => {
        const i = `${t}:${n.toLowerCase()}`,
          r = e.get(i);
        if (r && this.getState(r.id) === "active") {
          this._setState(r.id, "kept"), this._trackStatus(r.id, "kept"), this._trackLegacyUsed(r.id, t, n), this.logService.info(`[KeybindingMigration] User used legacy binding for '${r.id}', marking kept`);
          for (const s of r.commandIds) e.delete(`${s}:${n.toLowerCase()}`);
        }
      }));
    }
    _hasCustomBinding(e) {
      const t = this.keybindingService.getKeybindings();
      for (const n of e.commandIds) {
        if (t.some(o => o.command === n && !o.isDefault)) return !0;
        const r = this.keybindingService.getDefaultKeybindings().some(o => o.command === n && o.resolvedKeybinding),
          s = t.some(o => o.command === n);
        if (r && !s) return !0;
      }
      return !1;
    }
    _writeLegacyBindings(e) {
      const t = this._resolveLegacyBindingLabel(e);
      if (t) for (const n of e.commandIds) this.keybindingEditingService.addKeybindingRule(n, t, e.when).then(void 0, i => this.logService.error(`[KeybindingMigration] Failed to write legacy binding for '${e.id}' command '${n}':`, i));
    }
    _removeLegacyBindings(e) {
      for (const t of e.commandIds) {
        const n = this._findManagedLegacyBinding(e, t);
        n && this.keybindingEditingService.removeKeybinding(n).then(void 0, i => this.logService.error(`[KeybindingMigration] Failed to remove legacy binding for '${e.id}' command '${t}':`, i));
      }
    }
    _reconcileLegacyBindings(e) {
      for (const t of e.commandIds) {
        const n = this._findManagedLegacyBinding(e, t);
        if (!n) continue;
        const i = Kqn(n.when?.serialize()),
          r = Kqn(e.when);
        if (i === r) continue;
        const s = n.resolvedKeybinding?.getUserSettingsLabel() ?? this._resolveLegacyBindingLabel(e);
        if (!s) {
          this.logService.warn(`[KeybindingMigration] Failed to resolve legacy binding label while reconciling '${e.id}' command '${t}'`);
          continue;
        }
        this.keybindingEditingService.editKeybinding(n, s, e.when).then(void 0, o => this.logService.error(`[KeybindingMigration] Failed to reconcile legacy binding for '${e.id}' command '${t}':`, o));
      }
    }
    _findManagedLegacyBinding(e, t) {
      const n = this._resolveLegacyBindingLabel(e);
      if (!n) return;
      const i = n.toLowerCase(),
        r = this.keybindingService.getKeybindings().filter(c => c.command === t && !c.isDefault && c.resolvedKeybinding?.getUserSettingsLabel()?.toLowerCase() === i),
        s = Kqn(e.when)?.toLowerCase() ?? "",
        o = Kqn(e.originalWhen)?.toLowerCase() ?? "",
        a = r.find(c => {
          const l = Kqn(c.when?.serialize())?.toLowerCase() ?? "";
          return l === s || e.originalWhen !== void 0 && l === o;
        });
      if (a) return a;
      if (e.originalWhen === void 0) {
        if (r.length > 1) {
          this.logService.warn(`[KeybindingMigration] Found multiple legacy binding candidates for '${e.id}' command '${t}', skipping migration-owned update`);
          return;
        }
        return r[0];
      }
    }
    _setState(e, t) {
      this.storageService.store(svm(e), t, -1, 1);
    }
    _getFirstSessionDate() {
      const e = this.storageService.get(XSn, -1);
      if (!e) return;
      const t = Date.parse(e);
      return isNaN(t) ? void 0 : t;
    }
    _trackStatus(e, t) {
      this.analyticsService.trackEvent("keybinding_migration.status", {
        migrationId: e,
        state: t
      });
    }
    _trackLegacyUsed(e, t, n) {
      this.analyticsService.trackEvent("keybinding_migration.legacy_used", {
        migrationId: e,
        commandId: t,
        legacyBinding: n
      });
    }
  };
bma = re([C(1, Yr), C(2, vrt), C(3, _n), C(4, Gn), C(5, Yo)], bma), we();
var yma = class extends Ee {
  constructor(e, t, n, i, r, s) {
    if (super(), s.checkFeatureGate("keybinding_migration_killswitch", {
      disableExposureLog: !1
    })) {
      i.info("[KeybindingMigration] Killswitch is active, skipping all migrations");
      return;
    }
    this._register(new bma(IFS, e, t, n, i, r));
  }
};
yma = re([C(0, Yr), C(1, vrt), C(2, _n), C(3, Gn), C(4, Yo), C(5, zr)], yma), ls("keybindingMigration", yma, ds.AfterRestored), OEt(), I(), Sn(), L_(), qn(), hi(), Vn(), jr(), Mn(), Mp();
var Sma = class {
  constructor(e, t, n, i) {
    this.configurationService = e, this.environmentService = n, this.storageService = i, this.remoteEnvironment = null, t.getEnvironment().then(r => this.remoteEnvironment = r);
  }
  getEOL(e, t) {
    const n = this.configurationService.getValue("files.eol", {
      overrideIdentifier: t,
      resource: e
    });
    if (n && typeof n == "string" && n !== "auto") return n;
    const i = this.getOS(e);
    return i === Wl.Linux || i === Wl.Macintosh ? `
` : `\r
`;
  }
  getOS(e) {
    let t = dp;
    const n = this.environmentService.remoteAuthority;
    if (n && e && e.scheme !== ft.file) {
      const i = `resource.authority.os.${n}`;
      t = this.remoteEnvironment ? this.remoteEnvironment.os : this.storageService.getNumber(i, 1, dp), this.storageService.store(i, t, 1, 1);
    }
    return t;
  }
};
Sma = re([C(0, qt), C(1, Jd), C(2, nr), C(3, _n)], Sma), un(Mnt, Sma, 1), I(), Gl(), I(), Ct(), we(), qn(), hR(), rr(), Av(), gwi(), jT(), El(), L_(), Sn(), zP(), t_(), pyn(), hi(), bu(), nt(), Xn();
function Wat(e) {
  return e.toString();
}