kgt = g({
    "configurations.js"() {
      "use strict";

      p(), $n(), re(), j(), ss(), tt(), p4e(), _a(), te(), Js(), ci(), Ge(), ei(), h4e = class extends Y {
        constructor(e) {
          super(), this.logService = e, this._onDidChangeConfiguration = this._register(new N()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = yn.createEmptyModel(this.logService);
        }
        get configurationModel() {
          return this._configurationModel;
        }
        async initialize() {
          return this.resetConfigurationModel(), this._register(hr.as(Qr.Configuration).onDidUpdateConfiguration(({
            properties: e,
            defaultsOverrides: t
          }) => this.onDidUpdateConfiguration(Array.from(e), t))), this.configurationModel;
        }
        reload() {
          return this.resetConfigurationModel(), this.configurationModel;
        }
        onDidUpdateConfiguration(e, t) {
          this.updateConfigurationModel(e, hr.as(Qr.Configuration).getConfigurationProperties()), this._onDidChangeConfiguration.fire({
            defaults: this.configurationModel,
            properties: e
          });
        }
        getConfigurationDefaultOverrides() {
          return {};
        }
        resetConfigurationModel() {
          this._configurationModel = yn.createEmptyModel(this.logService);
          const e = hr.as(Qr.Configuration).getConfigurationProperties();
          this.updateConfigurationModel(Object.keys(e), e);
        }
        updateConfigurationModel(e, t) {
          const n = this.getConfigurationDefaultOverrides();
          for (const r of e) {
            const s = n[r],
              i = t[r];
            s !== void 0 ? this._configurationModel.setValue(r, s) : i ? this._configurationModel.setValue(r, Vs(i.default)) : this._configurationModel.removeValue(r);
          }
        }
      }, g4e = class {
        constructor() {
          this.onDidChangeConfiguration = O.None, this.configurationModel = yn.createEmptyModel(new b8());
        }
        async initialize() {
          return this.configurationModel;
        }
      }, Fb = class extends Y {
        constructor(e, t, n) {
          super(), this.defaultConfiguration = e, this.policyService = t, this.logService = n, this._onDidChangeConfiguration = this._register(new N()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = yn.createEmptyModel(this.logService), this.configurationRegistry = hr.as(Qr.Configuration);
        }
        get configurationModel() {
          return this._configurationModel;
        }
        async initialize() {
          return this.logService.trace("PolicyConfiguration#initialize"), this.update(await this.updatePolicyDefinitions(this.defaultConfiguration.configurationModel.keys), !1), this.update(await this.updatePolicyDefinitions(Object.keys(this.configurationRegistry.getExcludedConfigurationProperties())), !1), this._register(this.policyService.onDidChange(e => this.onDidChangePolicies(e))), this._register(this.defaultConfiguration.onDidChangeConfiguration(async ({
            properties: e
          }) => this.update(await this.updatePolicyDefinitions(e), !0))), this._configurationModel;
        }
        async updatePolicyDefinitions(e) {
          this.logService.trace("PolicyConfiguration#updatePolicyDefinitions", e);
          const t = {},
            n = [],
            r = this.configurationRegistry.getConfigurationProperties(),
            s = this.configurationRegistry.getExcludedConfigurationProperties();
          for (const i of e) {
            const a = r[i] ?? s[i];
            if (!a) {
              n.push(i);
              continue;
            }
            if (a.policy) {
              if (a.type !== "string" && a.type !== "number" && a.type !== "array" && a.type !== "object" && a.type !== "boolean") {
                this.logService.warn(`Policy ${a.policy.name} has unsupported type ${a.type}`);
                continue;
              }
              const {
                defaultValue: o,
                previewFeature: l
              } = a.policy;
              n.push(i), t[a.policy.name] = {
                type: a.type === "number" ? "number" : a.type === "boolean" ? "boolean" : "string",
                previewFeature: l,
                defaultValue: o
              };
            }
          }
          return sF(t) || (await this.policyService.updatePolicyDefinitions(t)), n;
        }
        onDidChangePolicies(e) {
          this.logService.trace("PolicyConfiguration#onDidChangePolicies", e);
          const t = this.configurationRegistry.getPolicyConfigurations(),
            n = bn(e.map(r => t.get(r)));
          this.update(n, !0);
        }
        update(e, t) {
          this.logService.trace("PolicyConfiguration#update", e);
          const n = this.configurationRegistry.getConfigurationProperties(),
            r = this.configurationRegistry.getExcludedConfigurationProperties(),
            s = [],
            i = this._configurationModel.isEmpty();
          for (const a of e) {
            const o = n[a] ?? r[a],
              l = o?.policy?.name;
            if (l) {
              let d = this.policyService.getPolicyValue(l);
              if (Ln(d) && o.type !== "string") try {
                d = this.parse(d);
              } catch (u) {
                this.logService.error(`Error parsing policy value ${l}:`, Ie(u));
                continue;
              }
              (i ? d !== void 0 : !$s(this._configurationModel.getValue(a), d)) && s.push([a, d]);
            } else this._configurationModel.getValue(a) !== void 0 && s.push([a, void 0]);
          }
          if (s.length) {
            this.logService.trace("PolicyConfiguration#changed", s);
            const a = this._configurationModel;
            this._configurationModel = yn.createEmptyModel(this.logService);
            for (const o of a.keys) this._configurationModel.setValue(o, a.getValue(o));
            for (const [o, l] of s) l === void 0 ? this._configurationModel.removeValue(o) : this._configurationModel.setValue(o, l);
            t && this._onDidChangeConfiguration.fire(this._configurationModel);
          }
        }
        parse(e) {
          let t = {},
            n = null,
            r = [];
          const s = [],
            i = [];
          function a(l) {
            if (Array.isArray(r)) r.push(l);else if (n !== null) {
              if (r[n] !== void 0) throw new Error(`Duplicate property found: ${n}`);
              r[n] = l;
            }
          }
          if (e && (Yv(e, {
            onObjectBegin: () => {
              const l = {};
              a(l), s.push(r), r = l, n = null;
            },
            onObjectProperty: l => {
              n = l;
            },
            onObjectEnd: () => {
              r = s.pop();
            },
            onArrayBegin: () => {
              const l = [];
              a(l), s.push(r), r = l, n = null;
            },
            onArrayEnd: () => {
              r = s.pop();
            },
            onLiteralValue: a,
            onError: (l, d, u) => {
              i.push({
                error: l,
                offset: d,
                length: u
              });
            }
          }), t = r[0] || {}), i.length > 0) throw new Error(i.map(l => Ie(l.error)).join(`
`));
          return t;
        }
      }, Fb = W([w(1, Da), w(2, Z)], Fb);
    }
  }),
  f4e,
  _4e,
  Sgt = g({
    "configurationService.js"() {
      "use strict";

      p(), $n(), le(), at(), re(), ei(), GG(), j(), mr(), ss(), oe(), Ft(), ot(), p4e(), _a(), kgt(), Js(), f4e = class extends Y {
        constructor(e, t, n, r) {
          super(), this.settingsResource = e, this.logService = r, this._onDidChangeConfiguration = this._register(new N()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this.defaultConfiguration = this._register(new h4e(r)), this.policyConfiguration = n instanceof QO ? new g4e() : this._register(new Fb(this.defaultConfiguration, n, r)), this.userConfiguration = this._register(new d4e(this.settingsResource, {}, yt, t, r)), this.configuration = new xb(this.defaultConfiguration.configurationModel, this.policyConfiguration.configurationModel, yn.createEmptyModel(r), yn.createEmptyModel(r), yn.createEmptyModel(r), yn.createEmptyModel(r), new Xn(), yn.createEmptyModel(r), new Xn(), r), this.configurationEditing = new _4e(e, t, this), this.reloadConfigurationScheduler = this._register(new Br(() => this.reloadConfiguration(), 50)), this._register(this.defaultConfiguration.onDidChangeConfiguration(({
            defaults: s,
            properties: i
          }) => this.onDidDefaultConfigurationChange(s, i))), this._register(this.policyConfiguration.onDidChangeConfiguration(s => this.onDidPolicyConfigurationChange(s))), this._register(this.userConfiguration.onDidChange(() => this.reloadConfigurationScheduler.schedule()));
        }
        get isDisposed() {
          return this._store.isDisposed;
        }
        async initialize() {
          const [e, t, n] = await Promise.all([this.defaultConfiguration.initialize(), this.policyConfiguration.initialize(), this.userConfiguration.loadConfiguration()]);
          this.configuration = new xb(e, t, yn.createEmptyModel(this.logService), n, yn.createEmptyModel(this.logService), yn.createEmptyModel(this.logService), new Xn(), yn.createEmptyModel(this.logService), new Xn(), this.logService);
        }
        getConfigurationData() {
          return this.configuration.toData();
        }
        getValue(e, t) {
          const n = typeof e == "string" ? e : void 0,
            r = o0(e) ? e : o0(t) ? t : {};
          return this.configuration.getValue(n, r, void 0);
        }
        async updateValue(e, t, n, r, s) {
          const i = j3e(n) ? n : o0(n) ? {
              resource: n.resource,
              overrideIdentifiers: n.overrideIdentifier ? [n.overrideIdentifier] : void 0
            } : void 0,
            a = i ? r : n;
          if (a !== void 0 && a !== 3 && a !== 2) throw new Error(`Unable to write ${e} to target ${a}.`);
          i?.overrideIdentifiers && (i.overrideIdentifiers = si(i.overrideIdentifiers), i.overrideIdentifiers = i.overrideIdentifiers.length ? i.overrideIdentifiers : void 0);
          const o = this.inspect(e, {
            resource: i?.resource,
            overrideIdentifier: i?.overrideIdentifiers ? i.overrideIdentifiers[0] : void 0
          });
          if (o.policyValue !== void 0) throw new Error(`Unable to write ${e} because it is configured in system policy.`);
          if ($s(t, o.defaultValue) && (t = void 0), i?.overrideIdentifiers?.length && i.overrideIdentifiers.length > 1) {
            const d = i.overrideIdentifiers.sort(),
              u = this.configuration.localUserConfiguration.overrides.find(m => jm([...m.identifiers].sort(), d));
            u && (i.overrideIdentifiers = u.identifiers);
          }
          const l = i?.overrideIdentifiers?.length ? [Z3e(i.overrideIdentifiers), e] : [e];
          await this.configurationEditing.write(l, t), await this.reloadConfiguration();
        }
        inspect(e, t = {}) {
          return this.configuration.inspect(e, t, void 0);
        }
        keys() {
          return this.configuration.keys(void 0);
        }
        async reloadConfiguration() {
          const e = await this.userConfiguration.loadConfiguration();
          this.onDidChangeUserConfiguration(e);
        }
        onDidChangeUserConfiguration(e) {
          const t = this.configuration.toData(),
            n = this.configuration.compareAndUpdateLocalUserConfiguration(e);
          this.trigger(n, t, 2);
        }
        onDidDefaultConfigurationChange(e, t) {
          const n = this.configuration.toData(),
            r = this.configuration.compareAndUpdateDefaultConfiguration(e, t);
          this.trigger(r, n, 7);
        }
        onDidPolicyConfigurationChange(e) {
          const t = this.configuration.toData(),
            n = this.configuration.compareAndUpdatePolicyConfiguration(e);
          this.trigger(n, t, 7);
        }
        trigger(e, t, n) {
          const r = new m4e(e, {
            data: t
          }, this.configuration, void 0, this.logService);
          r.source = n, this._onDidChangeConfiguration.fire(r);
        }
      }, _4e = class {
        constructor(e, t, n) {
          this.settingsResource = e, this.fileService = t, this.configurationService = n, this.queue = new td();
        }
        write(e, t) {
          return this.queue.queue(() => this.doWriteConfiguration(e, t));
        }
        async doWriteConfiguration(e, t) {
          let n;
          try {
            n = (await this.fileService.readFile(this.settingsResource)).value.toString();
          } catch (i) {
            if (i.fileOperationResult === 1) n = "{}";else throw i;
          }
          const r = [];
          if (ma(n, r, {
            allowTrailingComma: !0,
            allowEmptyContent: !0
          }), r.length > 0) throw new Error("Unable to write into the settings file. Please open the file to correct errors/warnings in the file and try again.");
          const s = this.getEdits(n, e, t);
          n = R$e(n, s), await this.fileService.writeFile(this.settingsResource, ie.fromString(n));
        }
        getEdits(e, t, n) {
          const {
            tabSize: r,
            insertSpaces: s,
            eol: i
          } = this.formattingOptions;
          if (!t.length) {
            const a = JSON.stringify(n, null, s ? " ".repeat(r) : "	");
            return [{
              content: a,
              length: a.length,
              offset: 0
            }];
          }
          return b$e(e, t, n, {
            tabSize: r,
            insertSpaces: s,
            eol: i
          });
        }
        get formattingOptions() {
          if (!this._formattingOptions) {
            let e = ds === Ur.Linux || ds === Ur.Macintosh ? `
` : `\r
`;
            const t = this.configurationService.getValue("files.eol", {
              overrideIdentifier: "jsonc"
            });
            t && typeof t == "string" && t !== "auto" && (e = t), this._formattingOptions = {
              eol: e,
              insertSpaces: !!this.configurationService.getValue("editor.insertSpaces", {
                overrideIdentifier: "jsonc"
              }),
              tabSize: this.configurationService.getValue("editor.tabSize", {
                overrideIdentifier: "jsonc"
              })
            };
          }
          return this._formattingOptions;
        }
      };
    }
  })