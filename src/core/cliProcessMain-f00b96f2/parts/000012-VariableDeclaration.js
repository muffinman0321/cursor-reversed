var zu = ue("policy"),
  Gu = class extends Q {
    constructor() {
      super(...arguments), this.policyDefinitions = {}, this.policies = new Map(), this._onDidChange = this._register(new M()), this.onDidChange = this._onDidChange.event;
    }
    async updatePolicyDefinitions(e) {
      const t = Object.keys(this.policyDefinitions).length;
      return this.policyDefinitions = {
        ...e,
        ...this.policyDefinitions
      }, t !== Object.keys(this.policyDefinitions).length && (await this._updatePolicyDefinitions(this.policyDefinitions)), Ii.reduce(this.policies.entries(), (i, [r, s]) => ({
        ...i,
        [r]: s
      }), {});
    }
    getPolicyValue(e) {
      return this.policies.get(e);
    }
    serialize() {
      return Ii.reduce(Object.entries(this.policyDefinitions), (e, [t, i]) => ({
        ...e,
        [t]: {
          definition: i,
          value: this.policies.get(t)
        }
      }), {});
    }
  },
  Ku = class {
    constructor() {
      this.onDidChange = ne.None, this.policyDefinitions = {};
    }
    async updatePolicyDefinitions() {
      return {};
    }
    getPolicyValue() {}
    serialize() {}
  },
  v0 = class extends Q {
    constructor(e) {
      super(), this.logService = e, this._onDidChangeConfiguration = this._register(new M()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = Oe.createEmptyModel(this.logService);
    }
    get configurationModel() {
      return this._configurationModel;
    }
    async initialize() {
      return this.resetConfigurationModel(), this._register(Ft.as(di.Configuration).onDidUpdateConfiguration(({
        properties: e,
        defaultsOverrides: t
      }) => this.onDidUpdateConfiguration(Array.from(e), t))), this.configurationModel;
    }
    reload() {
      return this.resetConfigurationModel(), this.configurationModel;
    }
    onDidUpdateConfiguration(e, t) {
      this.updateConfigurationModel(e, Ft.as(di.Configuration).getConfigurationProperties()), this._onDidChangeConfiguration.fire({
        defaults: this.configurationModel,
        properties: e
      });
    }
    getConfigurationDefaultOverrides() {
      return {};
    }
    resetConfigurationModel() {
      this._configurationModel = Oe.createEmptyModel(this.logService);
      const e = Ft.as(di.Configuration).getConfigurationProperties();
      this.updateConfigurationModel(Object.keys(e), e);
    }
    updateConfigurationModel(e, t) {
      const i = this.getConfigurationDefaultOverrides();
      for (const r of e) {
        const s = i[r],
          n = t[r];
        s !== void 0 ? this._configurationModel.setValue(r, s) : n ? this._configurationModel.setValue(r, Yt(n.default)) : this._configurationModel.removeValue(r);
      }
    }
  },
  y0 = class {
    constructor() {
      this.onDidChangeConfiguration = ne.None, this.configurationModel = Oe.createEmptyModel(new d0());
    }
    async initialize() {
      return this.configurationModel;
    }
  },
  jo = class extends Q {
    constructor(e, t, i) {
      super(), this.defaultConfiguration = e, this.policyService = t, this.logService = i, this._onDidChangeConfiguration = this._register(new M()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._configurationModel = Oe.createEmptyModel(this.logService), this.configurationRegistry = Ft.as(di.Configuration);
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
        i = [],
        r = this.configurationRegistry.getConfigurationProperties(),
        s = this.configurationRegistry.getExcludedConfigurationProperties();
      for (const n of e) {
        const o = r[n] ?? s[n];
        if (!o) {
          i.push(n);
          continue;
        }
        if (o.policy) {
          if (o.type !== "string" && o.type !== "number" && o.type !== "array" && o.type !== "object" && o.type !== "boolean") {
            this.logService.warn(`Policy ${o.policy.name} has unsupported type ${o.type}`);
            continue;
          }
          const {
            defaultValue: a,
            previewFeature: l
          } = o.policy;
          i.push(n), t[o.policy.name] = {
            type: o.type === "number" ? "number" : o.type === "boolean" ? "boolean" : "string",
            previewFeature: l,
            defaultValue: a
          };
        }
      }
      return Zl(t) || (await this.policyService.updatePolicyDefinitions(t)), i;
    }
    onDidChangePolicies(e) {
      this.logService.trace("PolicyConfiguration#onDidChangePolicies", e);
      const t = this.configurationRegistry.getPolicyConfigurations(),
        i = Xi(e.map(r => t.get(r)));
      this.update(i, !0);
    }
    update(e, t) {
      this.logService.trace("PolicyConfiguration#update", e);
      const i = this.configurationRegistry.getConfigurationProperties(),
        r = this.configurationRegistry.getExcludedConfigurationProperties(),
        s = [],
        n = this._configurationModel.isEmpty();
      for (const o of e) {
        const a = i[o] ?? r[o],
          l = a?.policy?.name;
        if (l) {
          let c = this.policyService.getPolicyValue(l);
          if (Te(c) && a.type !== "string") try {
            c = this.parse(c);
          } catch (h) {
            this.logService.error(`Error parsing policy value ${l}:`, q(h));
            continue;
          }
          (n ? c !== void 0 : !Nt(this._configurationModel.getValue(o), c)) && s.push([o, c]);
        } else this._configurationModel.getValue(o) !== void 0 && s.push([o, void 0]);
      }
      if (s.length) {
        this.logService.trace("PolicyConfiguration#changed", s);
        const o = this._configurationModel;
        this._configurationModel = Oe.createEmptyModel(this.logService);
        for (const a of o.keys) this._configurationModel.setValue(a, o.getValue(a));
        for (const [a, l] of s) l === void 0 ? this._configurationModel.removeValue(a) : this._configurationModel.setValue(a, l);
        t && this._onDidChangeConfiguration.fire(this._configurationModel);
      }
    }
    parse(e) {
      let t = {},
        i = null,
        r = [];
      const s = [],
        n = [];
      function o(l) {
        if (Array.isArray(r)) r.push(l);else if (i !== null) {
          if (r[i] !== void 0) throw new Error(`Duplicate property found: ${i}`);
          r[i] = l;
        }
      }
      if (e && (Qs(e, {
        onObjectBegin: () => {
          const l = {};
          o(l), s.push(r), r = l, i = null;
        },
        onObjectProperty: l => {
          i = l;
        },
        onObjectEnd: () => {
          r = s.pop();
        },
        onArrayBegin: () => {
          const l = [];
          o(l), s.push(r), r = l, i = null;
        },
        onArrayEnd: () => {
          r = s.pop();
        },
        onLiteralValue: o,
        onError: (l, c, h) => {
          n.push({
            error: l,
            offset: c,
            length: h
          });
        }
      }), t = r[0] || {}), n.length > 0) throw new Error(n.map(l => q(l.error)).join(`
`));
      return t;
    }
  };
jo = N([x(1, zu), x(2, pe)], jo);
var w0 = class extends Q {
    constructor(e, t, i, r) {
      super(), this.settingsResource = e, this.logService = r, this._onDidChangeConfiguration = this._register(new M()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this.defaultConfiguration = this._register(new v0(r)), this.policyConfiguration = i instanceof Ku ? new y0() : this._register(new jo(this.defaultConfiguration, i, r)), this.userConfiguration = this._register(new Vg(this.settingsResource, {}, vo, t, r)), this.configuration = new ko(this.defaultConfiguration.configurationModel, this.policyConfiguration.configurationModel, Oe.createEmptyModel(r), Oe.createEmptyModel(r), Oe.createEmptyModel(r), Oe.createEmptyModel(r), new Ye(), Oe.createEmptyModel(r), new Ye(), r), this.configurationEditing = new _0(e, t, this), this.reloadConfigurationScheduler = this._register(new Gs(() => this.reloadConfiguration(), 50)), this._register(this.defaultConfiguration.onDidChangeConfiguration(({
        defaults: s,
        properties: n
      }) => this.onDidDefaultConfigurationChange(s, n))), this._register(this.policyConfiguration.onDidChangeConfiguration(s => this.onDidPolicyConfigurationChange(s))), this._register(this.userConfiguration.onDidChange(() => this.reloadConfigurationScheduler.schedule()));
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    async initialize() {
      const [e, t, i] = await Promise.all([this.defaultConfiguration.initialize(), this.policyConfiguration.initialize(), this.userConfiguration.loadConfiguration()]);
      this.configuration = new ko(e, t, Oe.createEmptyModel(this.logService), i, Oe.createEmptyModel(this.logService), Oe.createEmptyModel(this.logService), new Ye(), Oe.createEmptyModel(this.logService), new Ye(), this.logService);
    }
    getConfigurationData() {
      return this.configuration.toData();
    }
    getValue(e, t) {
      const i = typeof e == "string" ? e : void 0,
        r = _o(e) ? e : _o(t) ? t : {};
      return this.configuration.getValue(i, r, void 0);
    }
    async updateValue(e, t, i, r, s) {
      const n = ig(i) ? i : _o(i) ? {
          resource: i.resource,
          overrideIdentifiers: i.overrideIdentifier ? [i.overrideIdentifier] : void 0
        } : void 0,
        o = n ? r : i;
      if (o !== void 0 && o !== 3 && o !== 2) throw new Error(`Unable to write ${e} to target ${o}.`);
      n?.overrideIdentifiers && (n.overrideIdentifiers = $t(n.overrideIdentifiers), n.overrideIdentifiers = n.overrideIdentifiers.length ? n.overrideIdentifiers : void 0);
      const a = this.inspect(e, {
        resource: n?.resource,
        overrideIdentifier: n?.overrideIdentifiers ? n.overrideIdentifiers[0] : void 0
      });
      if (a.policyValue !== void 0) throw new Error(`Unable to write ${e} because it is configured in system policy.`);
      if (Nt(t, a.defaultValue) && (t = void 0), n?.overrideIdentifiers?.length && n.overrideIdentifiers.length > 1) {
        const c = n.overrideIdentifiers.sort(),
          h = this.configuration.localUserConfiguration.overrides.find(f => Hi([...f.identifiers].sort(), c));
        h && (n.overrideIdentifiers = h.identifiers);
      }
      const l = n?.overrideIdentifiers?.length ? [_g(n.overrideIdentifiers), e] : [e];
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
        i = this.configuration.compareAndUpdateLocalUserConfiguration(e);
      this.trigger(i, t, 2);
    }
    onDidDefaultConfigurationChange(e, t) {
      const i = this.configuration.toData(),
        r = this.configuration.compareAndUpdateDefaultConfiguration(e, t);
      this.trigger(r, i, 7);
    }
    onDidPolicyConfigurationChange(e) {
      const t = this.configuration.toData(),
        i = this.configuration.compareAndUpdatePolicyConfiguration(e);
      this.trigger(i, t, 7);
    }
    trigger(e, t, i) {
      const r = new $g(e, {
        data: t
      }, this.configuration, void 0, this.logService);
      r.source = i, this._onDidChangeConfiguration.fire(r);
    }
  },
  _0 = class {
    constructor(e, t, i) {
      this.settingsResource = e, this.fileService = t, this.configurationService = i, this.queue = new Mr();
    }
    write(e, t) {
      return this.queue.queue(() => this.doWriteConfiguration(e, t));
    }
    async doWriteConfiguration(e, t) {
      let i;
      try {
        i = (await this.fileService.readFile(this.settingsResource)).value.toString();
      } catch (n) {
        if (n.fileOperationResult === 1) i = "{}";else throw n;
      }
      const r = [];
      if (Wr(i, r, {
        allowTrailingComma: !0,
        allowEmptyContent: !0
      }), r.length > 0) throw new Error("Unable to write into the settings file. Please open the file to correct errors/warnings in the file and try again.");
      const s = this.getEdits(i, e, t);
      i = ug(i, s), await this.fileService.writeFile(this.settingsResource, $.fromString(i));
    }
    getEdits(e, t, i) {
      const {
        tabSize: r,
        insertSpaces: s,
        eol: n
      } = this.formattingOptions;
      if (!t.length) {
        const o = JSON.stringify(i, null, s ? " ".repeat(r) : "	");
        return [{
          content: o,
          length: o.length,
          offset: 0
        }];
      }
      return cg(e, t, i, {
        tabSize: r,
        insertSpaces: s,
        eol: n
      });
    }
    get formattingOptions() {
      if (!this._formattingOptions) {
        let e = so === Yi.Linux || so === Yi.Macintosh ? `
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
b();
var ju = ue("downloadService");
b(), b(), b();
var E0 = class {
    constructor() {
      this._value = "", this._pos = 0;
    }
    reset(e) {
      return this._value = e, this._pos = 0, this;
    }
    next() {
      return this._pos += 1, this;
    }
    hasNext() {
      return this._pos < this._value.length - 1;
    }
    cmp(e) {
      const t = e.charCodeAt(0),
        i = this._value.charCodeAt(this._pos);
      return t - i;
    }
    value() {
      return this._value[this._pos];
    }
  },
  S0 = class {
    constructor(e = !0) {
      this._caseSensitive = e;
    }
    reset(e) {
      return this._value = e, this._from = 0, this._to = 0, this.next();
    }
    hasNext() {
      return this._to < this._value.length;
    }
    next() {
      this._from = this._to;
      let e = !0;
      for (; this._to < this._value.length; this._to++) if (this._value.charCodeAt(this._to) === 46) {
        if (e) this._from++;else break;
      } else e = !1;
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? co(e, this._value, 0, e.length, this._from, this._to) : Di(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  Hu = class {
    constructor(e = !0, t = !0) {
      this._splitOnBackslash = e, this._caseSensitive = t;
    }
    reset(e) {
      this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
      for (let t = e.length - 1; t >= 0; t--, this._valueLen--) {
        const i = this._value.charCodeAt(t);
        if (!(i === 47 || this._splitOnBackslash && i === 92)) break;
      }
      return this.next();
    }
    hasNext() {
      return this._to < this._valueLen;
    }
    next() {
      this._from = this._to;
      let e = !0;
      for (; this._to < this._valueLen; this._to++) {
        const t = this._value.charCodeAt(this._to);
        if (t === 47 || this._splitOnBackslash && t === 92) {
          if (e) this._from++;else break;
        } else e = !1;
      }
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? co(e, this._value, 0, e.length, this._from, this._to) : Di(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  b0 = class {
    constructor(e, t) {
      this._ignorePathCasing = e, this._ignoreQueryAndFragment = t, this._states = [], this._stateIdx = 0;
    }
    reset(e) {
      return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new Hu(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
    }
    next() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
    }
    hasNext() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
    }
    cmp(e) {
      if (this._states[this._stateIdx] === 1) return Fs(e, this._value.scheme);
      if (this._states[this._stateIdx] === 2) return Fs(e, this._value.authority);
      if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
      if (this._states[this._stateIdx] === 4) return lo(e, this._value.query);
      if (this._states[this._stateIdx] === 5) return lo(e, this._value.fragment);
      throw new Error();
    }
    value() {
      if (this._states[this._stateIdx] === 1) return this._value.scheme;
      if (this._states[this._stateIdx] === 2) return this._value.authority;
      if (this._states[this._stateIdx] === 3) return this._pathIterator.value();
      if (this._states[this._stateIdx] === 4) return this._value.query;
      if (this._states[this._stateIdx] === 5) return this._value.fragment;
      throw new Error();
    }
  },
  Xu = class Ll {
    static wrap(t) {
      return t === void 0 ? Ll.Val : t;
    }
    static unwrap(t) {
      return t === Ll.Val ? void 0 : t;
    }
  };
Xu.Val = Symbol("undefined_placeholder");
var Fi = Xu,
  hn = class {
    constructor() {
      this.height = 1;
    }
    isEmpty() {
      return !this.left && !this.mid && !this.right && this.value === void 0;
    }
    rotateLeft() {
      const e = this.right;
      return this.right = e.left, e.left = this, this.updateHeight(), e.updateHeight(), e;
    }
    rotateRight() {
      const e = this.left;
      return this.left = e.right, e.right = this, this.updateHeight(), e.updateHeight(), e;
    }
    updateHeight() {
      this.height = 1 + Math.max(this.heightLeft, this.heightRight);
    }
    balanceFactor() {
      return this.heightRight - this.heightLeft;
    }
    get heightLeft() {
      return this.left?.height ?? 0;
    }
    get heightRight() {
      return this.right?.height ?? 0;
    }
  },
  hr = class xs {
    static forUris(t = () => !1, i = () => !1) {
      return new xs(new b0(t, i));
    }
    static forPaths(t = !1) {
      return new xs(new Hu(void 0, !t));
    }
    static forStrings() {
      return new xs(new E0());
    }
    static forConfigKeys() {
      return new xs(new S0());
    }
    constructor(t) {
      this._iter = t;
    }
    clear() {
      this._root = void 0;
    }
    fill(t, i) {
      if (i) {
        const r = i.slice(0);
        Kl(r);
        for (const s of r) this.set(s, t);
      } else {
        const r = t.slice(0);
        Kl(r);
        for (const s of r) this.set(s[0], s[1]);
      }
    }
    set(t, i) {
      const r = this._iter.reset(t);
      let s;
      this._root || (this._root = new hn(), this._root.segment = r.value());
      const n = [];
      for (s = this._root;;) {
        const a = r.cmp(s.segment);
        if (a > 0) s.left || (s.left = new hn(), s.left.segment = r.value()), n.push([-1, s]), s = s.left;else if (a < 0) s.right || (s.right = new hn(), s.right.segment = r.value()), n.push([1, s]), s = s.right;else if (r.hasNext()) r.next(), s.mid || (s.mid = new hn(), s.mid.segment = r.value()), n.push([0, s]), s = s.mid;else break;
      }
      const o = Fi.unwrap(s.value);
      s.value = Fi.wrap(i), s.key = t;
      for (let a = n.length - 1; a >= 0; a--) {
        const l = n[a][1];
        l.updateHeight();
        const c = l.balanceFactor();
        if (c < -1 || c > 1) {
          const h = n[a][0],
            f = n[a + 1][0];
          if (h === 1 && f === 1) n[a][1] = l.rotateLeft();else if (h === -1 && f === -1) n[a][1] = l.rotateRight();else if (h === 1 && f === -1) l.right = n[a + 1][1] = n[a + 1][1].rotateRight(), n[a][1] = l.rotateLeft();else if (h === -1 && f === 1) l.left = n[a + 1][1] = n[a + 1][1].rotateLeft(), n[a][1] = l.rotateRight();else throw new Error();
          if (a > 0) switch (n[a - 1][0]) {
            case -1:
              n[a - 1][1].left = n[a][1];
              break;
            case 1:
              n[a - 1][1].right = n[a][1];
              break;
            case 0:
              n[a - 1][1].mid = n[a][1];
              break;
          } else this._root = n[0][1];
        }
      }
      return o;
    }
    get(t) {
      return Fi.unwrap(this._getNode(t)?.value);
    }
    _getNode(t) {
      const i = this._iter.reset(t);
      let r = this._root;
      for (; r;) {
        const s = i.cmp(r.segment);
        if (s > 0) r = r.left;else if (s < 0) r = r.right;else if (i.hasNext()) i.next(), r = r.mid;else break;
      }
      return r;
    }
    has(t) {
      const i = this._getNode(t);
      return !(i?.value === void 0 && i?.mid === void 0);
    }
    delete(t) {
      return this._delete(t, !1);
    }
    deleteSuperstr(t) {
      return this._delete(t, !0);
    }
    _delete(t, i) {
      const r = this._iter.reset(t),
        s = [];
      let n = this._root;
      for (; n;) {
        const o = r.cmp(n.segment);
        if (o > 0) s.push([-1, n]), n = n.left;else if (o < 0) s.push([1, n]), n = n.right;else if (r.hasNext()) r.next(), s.push([0, n]), n = n.mid;else break;
      }
      if (n) {
        if (i ? (n.left = void 0, n.mid = void 0, n.right = void 0, n.height = 1) : (n.key = void 0, n.value = void 0), !n.mid && !n.value) if (n.left && n.right) {
          const o = this._min(n.right);
          if (o.key) {
            const {
              key: a,
              value: l,
              segment: c
            } = o;
            this._delete(o.key, !1), n.key = a, n.value = l, n.segment = c;
          }
        } else {
          const o = n.left ?? n.right;
          if (s.length > 0) {
            const [a, l] = s[s.length - 1];
            switch (a) {
              case -1:
                l.left = o;
                break;
              case 0:
                l.mid = o;
                break;
              case 1:
                l.right = o;
                break;
            }
          } else this._root = o;
        }
        for (let o = s.length - 1; o >= 0; o--) {
          const a = s[o][1];
          a.updateHeight();
          const l = a.balanceFactor();
          if (l > 1 ? (a.right.balanceFactor() >= 0 || (a.right = a.right.rotateRight()), s[o][1] = a.rotateLeft()) : l < -1 && (a.left.balanceFactor() <= 0 || (a.left = a.left.rotateLeft()), s[o][1] = a.rotateRight()), o > 0) switch (s[o - 1][0]) {
            case -1:
              s[o - 1][1].left = s[o][1];
              break;
            case 1:
              s[o - 1][1].right = s[o][1];
              break;
            case 0:
              s[o - 1][1].mid = s[o][1];
              break;
          } else this._root = s[0][1];
        }
      }
    }
    _min(t) {
      for (; t.left;) t = t.left;
      return t;
    }
    findSubstr(t) {
      const i = this._iter.reset(t);
      let r = this._root,
        s;
      for (; r;) {
        const n = i.cmp(r.segment);
        if (n > 0) r = r.left;else if (n < 0) r = r.right;else if (i.hasNext()) i.next(), s = Fi.unwrap(r.value) || s, r = r.mid;else break;
      }
      return r && Fi.unwrap(r.value) || s;
    }
    findSuperstr(t) {
      return this._findSuperstrOrElement(t, !1);
    }
    _findSuperstrOrElement(t, i) {
      const r = this._iter.reset(t);
      let s = this._root;
      for (; s;) {
        const n = r.cmp(s.segment);
        if (n > 0) s = s.left;else if (n < 0) s = s.right;else if (r.hasNext()) r.next(), s = s.mid;else return s.mid ? this._entries(s.mid) : i ? Fi.unwrap(s.value) : void 0;
      }
    }
    hasElementOrSubtree(t) {
      return this._findSuperstrOrElement(t, !0) !== void 0;
    }
    forEach(t) {
      for (const [i, r] of this) t(r, i);
    }
    *[Symbol.iterator]() {
      yield* this._entries(this._root);
    }
    _entries(t) {
      const i = [];
      return this._dfsEntries(t, i), i[Symbol.iterator]();
    }
    _dfsEntries(t, i) {
      t && (t.left && this._dfsEntries(t.left, i), t.value !== void 0 && i.push([t.key, Fi.unwrap(t.value)]), t.mid && this._dfsEntries(t.mid, i), t.right && this._dfsEntries(t.right, i));
    }
    _isBalanced() {
      const t = i => {
        if (!i) return !0;
        const r = i.balanceFactor();
        return r < -1 || r > 1 ? !1 : t(i.left) && t(i.right);
      };
      return t(this._root);
    }
  },
  ke = ue("fileService");
function fr(e) {
  return e.create === !0;
}
var wt = (e => (e[e.Unknown = 0] = "Unknown", e[e.File = 1] = "File", e[e.Directory = 2] = "Directory", e[e.SymbolicLink = 64] = "SymbolicLink", e))(wt || {}),
  Zr = (e => (e[e.Readonly = 1] = "Readonly", e[e.Locked = 2] = "Locked", e))(Zr || {});
function Et(e) {
  return !!(e.capabilities & 2);
}
function Ho(e) {
  return !!(e.capabilities & 262144) && typeof e.readdirWithMetadata == "function";
}
var x0 = 4,
  Xo = 2 * x0;
function Qo(e) {
  return !!(e.capabilities & 8);
}
function Qu(e) {
  return !!(e.capabilities & 131072);
}
function mi(e) {
  return !!(e.capabilities & 4);
}
function Jo(e) {
  return !!(e.capabilities & 16);
}
function Yo(e) {
  return Et(e) ? !!(e.capabilities & 16384) : !1;
}
function Ju(e) {
  return Et(e) ? !!(e.capabilities & 32768) : !1;
}
function I0(e) {
  return !!(e.capabilities & 65536);
}
var Fe = (e => (e.FileExists = "EntryExists", e.FileNotFound = "EntryNotFound", e.FileNotADirectory = "EntryNotADirectory", e.FileIsADirectory = "EntryIsADirectory", e.FileExceedsStorageQuota = "EntryExceedsStorageQuota", e.FileTooLarge = "EntryTooLarge", e.FileWriteLocked = "EntryWriteLocked", e.NoPermissions = "NoPermissions", e.Unavailable = "Unavailable", e.Unknown = "Unknown", e))(Fe || {}),
  Zo = class ud extends Error {
    constructor(t, i) {
      super(t), this.code = i;
    }
    static create(t, i) {
      const r = new ud(t.toString(), i);
      return P0(r, i), r;
    }
  };
function Vt(e, t) {
  return Zo.create(e, t);
}
function Mi(e) {
  return e || Vt(m(2023, null), "Unknown");
}
function P0(e, t) {
  return e.name = t ? `${t} (FileSystemError)` : "FileSystemError", e;
}
function fn(e) {
  if (!e) return "Unknown";
  if (e instanceof Zo) return e.code;
  const t = /^(.+) \(FileSystemError\)$/.exec(e.name);
  if (!t) return "Unknown";
  switch (t[1]) {
    case "EntryExists":
      return "EntryExists";
    case "EntryIsADirectory":
      return "EntryIsADirectory";
    case "EntryNotADirectory":
      return "EntryNotADirectory";
    case "EntryNotFound":
      return "EntryNotFound";
    case "EntryTooLarge":
      return "EntryTooLarge";
    case "EntryWriteLocked":
      return "EntryWriteLocked";
    case "NoPermissions":
      return "NoPermissions";
    case "Unavailable":
      return "Unavailable";
  }
  return "Unknown";
}
function Ge(e) {
  if (e instanceof nt) return e.fileOperationResult;
  if (xi(e)) return 11;
  switch (fn(e)) {
    case "EntryNotFound":
      return 1;
    case "EntryIsADirectory":
      return 0;
    case "EntryNotADirectory":
      return 9;
    case "EntryWriteLocked":
      return 5;
    case "NoPermissions":
      return 6;
    case "EntryExists":
      return 4;
    case "EntryTooLarge":
      return 7;
    default:
      return 10;
  }
}
var dr = class {
    constructor(e, t, i) {
      this.resource = e, this.operation = t, this.target = i;
    }
    isOperation(e) {
      return this.operation === e;
    }
  },
  Yu = class $n {
    constructor(t, i) {
      this.ignorePathCasing = i, this.correlationId = void 0, this.added = new hi(() => {
        const r = hr.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawAdded.map(s => [s, !0])), r;
      }), this.updated = new hi(() => {
        const r = hr.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawUpdated.map(s => [s, !0])), r;
      }), this.deleted = new hi(() => {
        const r = hr.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawDeleted.map(s => [s, !0])), r;
      }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
      for (const r of t) {
        switch (r.type) {
          case 1:
            this.rawAdded.push(r.resource);
            break;
          case 0:
            this.rawUpdated.push(r.resource);
            break;
          case 2:
            this.rawDeleted.push(r.resource);
            break;
        }
        this.correlationId !== $n.MIXED_CORRELATION && (typeof r.cId == "number" ? this.correlationId === void 0 ? this.correlationId = r.cId : this.correlationId !== r.cId && (this.correlationId = $n.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = $n.MIXED_CORRELATION));
      }
    }
    contains(t, ...i) {
      return this.doContains(t, {
        includeChildren: !1
      }, ...i);
    }
    affects(t, ...i) {
      return this.doContains(t, {
        includeChildren: !0
      }, ...i);
    }
    doContains(t, i, ...r) {
      if (!t) return !1;
      const s = r.length > 0;
      return !!((!s || r.includes(1)) && (this.added.value.get(t) || i.includeChildren && this.added.value.findSuperstr(t)) || (!s || r.includes(0)) && (this.updated.value.get(t) || i.includeChildren && this.updated.value.findSuperstr(t)) || (!s || r.includes(2)) && (this.deleted.value.findSubstr(t) || i.includeChildren && this.deleted.value.findSuperstr(t)));
    }
    gotAdded() {
      return this.rawAdded.length > 0;
    }
    gotDeleted() {
      return this.rawDeleted.length > 0;
    }
    gotUpdated() {
      return this.rawUpdated.length > 0;
    }
    correlates(t) {
      return this.correlationId === t;
    }
    hasCorrelation() {
      return typeof this.correlationId == "number";
    }
  };
Yu.MIXED_CORRELATION = null;
var R0 = Yu;
function A0(e, t, i) {
  return !e || !t || e === t || t.length > e.length ? !1 : (t.charAt(t.length - 1) !== it && (t += it), i ? Lc(e, t) : e.indexOf(t) === 0);
}
var nt = class extends Error {
    constructor(e, t, i) {
      super(e), this.fileOperationResult = t, this.options = i;
    }
  },
  ea = class extends nt {
    constructor(e, t, i, r) {
      super(e, t, r), this.fileOperationResult = t, this.size = i;
    }
  },
  ta = class extends nt {
    constructor(e, t, i) {
      super(e, 2, i), this.stat = t;
    }
  },
  ia = "";
function Zu(e) {
  if (!(typeof e.size != "number" || typeof e.mtime != "number")) return e.mtime.toString(29) + e.size.toString(31);
}
var kt = class si {
  static formatSize(t) {
    return Hn(t) || (t = 0), t < si.KB ? m(2024, null, t.toFixed(0)) : t < si.MB ? m(2025, null, (t / si.KB).toFixed(2)) : t < si.GB ? m(2026, null, (t / si.MB).toFixed(2)) : t < si.TB ? m(2027, null, (t / si.GB).toFixed(2)) : m(2028, null, (t / si.TB).toFixed(2));
  }
};
kt.KB = 1024, kt.MB = kt.KB * kt.KB, kt.GB = kt.MB * kt.KB, kt.TB = kt.GB * kt.KB;
var k0 = kt;
b();
var es = ue("requestService"),
  D0 = class {
    constructor(e) {
      this.original = e;
    }
    toJSON() {
      if (!this.headers) {
        const e = Object.create(null);
        for (const t in this.original) t.toLowerCase() === "authorization" || t.toLowerCase() === "proxy-authorization" ? e[t] = "*****" : e[t] = this.original[t];
        this.headers = e;
      }
      return this.headers;
    }
  },
  L0 = class extends Q {
    constructor(e) {
      super(), this.logService = e, this.counter = 0;
    }
    async logAndRequest(e, t) {
      const i = `#${++this.counter}: ${e.url}`;
      this.logService.trace(`${i} - begin`, e.type, new D0(e.headers ?? {}));
      try {
        const r = await t();
        return this.logService.trace(`${i} - end`, e.type, r.res.statusCode, r.res.headers), r;
      } catch (r) {
        throw this.logService.error(`${i} - error`, e.type, q(r)), r;
      }
    }
  };
function eh(e) {
  return e.res.statusCode && e.res.statusCode >= 200 && e.res.statusCode < 300 || e.res.statusCode === 1223;
}
function th(e) {
  return e.res.statusCode === 204;
}
async function T0(e, t) {
  if (th(e)) return null;
  const i = await rr(e.stream);
  return $c(t ?? {
    source: "http"
  }, () => i.toString());
}
async function pr(e, t) {
  if (!eh(e)) throw new Error("Server returned " + e.res.statusCode);
  return T0(e, t);
}
async function dn(e, t) {
  if (!eh(e)) throw new Error("Server returned " + e.res.statusCode);
  if (th(e)) return null;
  const i = await rr(e.stream),
    r = $c(t ?? {
      source: "http"
    }, () => i.toString());
  try {
    return JSON.parse(r);
  } catch (s) {
    throw s.message += `:
` + r, s;
  }
}
var ra = [],
  ih = void 0,
  rh = void 0;