var MIe = {
    2: 6,
    6: 5,
    4: 4,
    1: 3,
    3: 2,
    0: 0,
    5: 1
  },
  GJt = e => e === 6 || e === 4,
  HAy = e => e === 6 || e === 4 || e === 3,
  pna = (e, t) => MIe[t] - MIe[e],
  mna = (...e) => {
    switch (e.length) {
      case 0:
        return 0;
      case 1:
        return e[0];
      case 2:
        return MIe[e[0]] > MIe[e[1]] ? e[0] : e[1];
      default:
        {
          let t = e[0];
          for (let n = 1; n < e.length; n++) MIe[t] < MIe[e[n]] && (t = e[n]);
          return t;
        }
    }
  },
  gna = Object.keys(MIe).map(e => Number(e)).sort(pna),
  TGp = {
    3: 0,
    5: 1,
    4: 2,
    6: 3
  },
  fna = () => new Uint32Array(gna.length),
  WAy = e => "getOwnDuration" in e,
  vna = (e, t, n = !1) => {
    let i = e.getCurrentComputedState(t);
    if (i === void 0 || n) {
      i = e.getOwnState(t) ?? 0;
      let r = 0;
      const s = fna();
      for (const o of e.getChildren(t)) {
        const a = vna(e, o);
        r++, s[a]++, i = a === 5 && i === 0 ? 5 : mna(i, a);
      }
      r > GAy && IGp.set(t, s), e.setComputedState(t, i);
    }
    return i;
  },
  EGp = (e, t, n = !1) => {
    let i = e.getCurrentComputedDuration(t);
    if (i === void 0 || n) {
      const r = e.getOwnDuration(t);
      if (r !== void 0) i = r;else {
        i = void 0;
        for (const s of e.getChildren(t)) {
          const o = EGp(e, s);
          o !== void 0 && (i = (i || 0) + o);
        }
      }
      e.setComputedDuration(t, i);
    }
    return i;
  },
  GAy = 64,
  IGp = new WeakMap(),
  WGn = (e, t, n, i = !0) => {
    const r = e.getCurrentComputedState(t),
      s = MIe[r],
      o = n ?? vna(e, t, !0),
      a = MIe[o],
      c = new Set();
    if (a !== s) {
      e.setComputedState(t, o), c.add(t);
      let l = r,
        u = o;
      for (const h of e.getParents(t)) {
        const p = IGp.get(h);
        p && (p[l]--, p[u]++);
        const g = e.getCurrentComputedState(h);
        if (a > s) {
          if (g !== void 0 && MIe[g] >= a || p && p[u] > 1) break;
          e.setComputedState(h, o), c.add(h);
        } else {
          if (g === void 0 || MIe[g] > s || p && p[l] > 0) break;
          u = vna(e, h, !0), e.setComputedState(h, u), c.add(h);
        }
        l = g;
      }
    }
    if (WAy(e) && i) for (const l of ba.concat(ba.single(t), e.getParents(t))) {
      const u = e.getCurrentComputedDuration(l),
        h = EGp(e, l, !0);
      if (u === h) break;
      e.setComputedDuration(l, h), c.add(l);
    }
    return c;
  },
  jAy = {
    buffers: [],
    length: 0,
    onDidWriteData: It.None,
    endPromise: Promise.resolve(),
    getRange: () => Ai.alloc(0),
    getRangeIter: () => []
  },
  VAy = class {
    constructor() {
      this.writeDataEmitter = new be(), this.endDeferred = new $p(), this.offset = 0, this.onDidWriteData = this.writeDataEmitter.event, this.endPromise = this.endDeferred.p, this.buffers = [];
    }
    get length() {
      return this.offset;
    }
    getRange(e, t) {
      const n = Ai.alloc(t);
      let i = 0;
      for (const r of this.getRangeIter(e, t)) n.buffer.set(r.buffer, i), i += r.byteLength;
      return i < t ? n.slice(0, i) : n;
    }
    *getRangeIter(e, t) {
      let n = 0,
        i = 0;
      for (const r of this.buffers) {
        if (i + r.byteLength <= e) {
          i += r.byteLength;
          continue;
        }
        const s = Math.max(0, e - i),
          o = Math.min(r.byteLength, s + t - n);
        if (yield r.slice(s, o), n += o - s, i += r.byteLength, n === t) break;
      }
    }
    append(e, t) {
      const n = this.offset;
      let i = e.byteLength;
      if (t === void 0) return this.push(e), {
        offset: n,
        length: i
      };
      let r;
      (c => {
        c[c.CR = 13] = "CR", c[c.LF = 10] = "LF";
      })(r || (r = {}));
      const s = Ai.fromString(xGp(t, !0)),
        o = Ai.fromString(xGp(t, !1));
      i += s.byteLength + o.byteLength, this.push(s);
      let a = e.byteLength;
      for (; a > 0; a--) {
        const c = e.buffer[a - 1];
        if (c !== 13 && c !== 10) break;
      }
      return this.push(e.slice(0, a)), this.push(o), this.push(e.slice(a)), {
        offset: n,
        length: i
      };
    }
    push(e) {
      e.byteLength !== 0 && (this.buffers.push(e), this.writeDataEmitter.fire(e), this.offset += e.byteLength);
    }
    end() {
      this.endDeferred.complete();
    }
  },
  qAy = function* (e, t) {
    for (const n of RS.fromString(t.item.extId).idsToRoot()) yield e.getStateById(n.toString());
  },
  zAy = e => {
    for (const t of gna) if (e[t] > 0) return t;
    return 0;
  },
  xGp = (e, t) => `\x1B]633;SetMark;Id=${KZo(e, t)};Hidden\x07`,
  KAy = (e, t, n) => ({
    controllerId: e,
    expand: 0,
    item: {
      ...t
    },
    children: [],
    tasks: [],
    ownComputedState: 0,
    computedState: 0
  }),
  H4 = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.id = e, this.persist = t, this.request = n, this.insertOrder = i, this.telemetry = r, this.completeEmitter = this._register(new be()), this.newTaskEmitter = this._register(new be()), this.endTaskEmitter = this._register(new be()), this.changeEmitter = this._register(new be()), this.testById = new Map(), this.testMarkerCounter = 0, this.startedAt = Date.now(), this.onChange = this.changeEmitter.event, this.onComplete = this.completeEmitter.event, this.onNewTask = this.newTaskEmitter.event, this.onEndTask = this.endTaskEmitter.event, this.tasks = [], this.name = k(11257, null, new Date().toLocaleString(nw)), this.counts = fna(), this.computedStateAccessor = {
        getOwnState: s => s.ownComputedState,
        getCurrentComputedState: s => s.computedState,
        setComputedState: (s, o) => s.computedState = o,
        getChildren: s => s.children,
        getParents: s => {
          const {
            testById: o
          } = this;
          return (function* () {
            const a = RS.fromString(s.item.extId).parentId;
            if (a) for (const c of a.idsToRoot()) yield o.get(c.toString());
          })();
        }
      }, this.doSerialize = new zf(() => ({
        id: this.id,
        completedAt: this.completedAt,
        tasks: this.tasks.map(s => ({
          id: s.id,
          name: s.name,
          ctrlId: s.ctrlId,
          hasCoverage: !!s.coverage.get()
        })),
        name: this.name,
        request: this.request,
        items: [...this.testById.values()].map(xWn.serializeWithoutMessages)
      })), this.doSerializeWithMessages = new zf(() => ({
        id: this.id,
        completedAt: this.completedAt,
        tasks: this.tasks.map(s => ({
          id: s.id,
          name: s.name,
          ctrlId: s.ctrlId,
          hasCoverage: !!s.coverage.get()
        })),
        name: this.name,
        request: this.request,
        items: [...this.testById.values()].map(xWn.serialize)
      }));
    }
    get completedAt() {
      return this._completedAt;
    }
    get tests() {
      return this.testById.values();
    }
    getTestById(e) {
      return this.testById.get(e)?.item;
    }
    getStateById(e) {
      return this.testById.get(e);
    }
    appendOutput(e, t, n, i) {
      const r = e.byteLength > 100 ? e.slice(0, 100).toString() + "\u2026" : e.toString();
      let s;
      (i || n) && (s = this.testMarkerCounter++);
      const o = this.mustGetTaskIndex(t),
        a = this.tasks[o],
        {
          offset: c,
          length: l
        } = a.output.append(e, s),
        u = {
          location: n,
          message: r,
          offset: c,
          length: l,
          marker: s,
          type: 1
        },
        h = i && this.testById.get(i);
      h ? (h.tasks[o].messages.push(u), this.changeEmitter.fire({
        item: h,
        result: this,
        reason: 2,
        message: u
      })) : a.otherMessages.push(u);
    }
    addTask(e) {
      this.tasks.push({
        ...e,
        coverage: Qo(this, void 0),
        otherMessages: [],
        output: new VAy()
      });
      for (const t of this.tests) t.tasks.push({
        duration: void 0,
        messages: [],
        state: 0
      });
      this.newTaskEmitter.fire(this.tasks.length - 1);
    }
    addTestChainToRun(e, t) {
      let n = this.testById.get(t[0].extId);
      n || (n = this.addTestToRun(e, t[0], null));
      for (let i = 1; i < t.length; i++) n = this.addTestToRun(e, t[i], n.item.extId);
    }
    updateState(e, t, n, i) {
      const r = this.testById.get(e);
      if (!r) return;
      const s = this.mustGetTaskIndex(t),
        o = TGp[r.tasks[s].state],
        a = TGp[n];
      o !== void 0 && (a === void 0 || a < o) || this.fireUpdateAndRefresh(r, s, n, i);
    }
    appendMessage(e, t, n) {
      const i = this.testById.get(e);
      i && (i.tasks[this.mustGetTaskIndex(t)].messages.push(n), this.changeEmitter.fire({
        item: i,
        result: this,
        reason: 2,
        message: n
      }));
    }
    markTaskComplete(e) {
      const t = this.mustGetTaskIndex(e),
        n = this.tasks[t];
      n.running = !1, n.output.end(), this.setAllToState(0, e, i => i.state === 1 || i.state === 2), this.endTaskEmitter.fire(t);
    }
    markComplete() {
      if (this._completedAt !== void 0) throw new Error("cannot complete a test result multiple times");
      for (const e of this.tasks) e.running && this.markTaskComplete(e.id);
      this._completedAt = Date.now(), this.completeEmitter.fire();
    }
    markRetired(e) {
      for (const [t, n] of this.testById) !n.retired && (!e || e.hasKeyOrParent(RS.fromString(t).path)) && (n.retired = !0, this.changeEmitter.fire({
        reason: 0,
        item: n,
        result: this
      }));
    }
    toJSON() {
      return this.completedAt && this.persist ? this.doSerialize.value : void 0;
    }
    toJSONWithMessages() {
      return this.completedAt && this.persist ? this.doSerializeWithMessages.value : void 0;
    }
    setAllToState(e, t, n) {
      const i = this.mustGetTaskIndex(t);
      for (const r of this.testById.values()) n(r.tasks[i], r) && this.fireUpdateAndRefresh(r, i, e);
    }
    fireUpdateAndRefresh(e, t, n, i) {
      const r = e.ownComputedState,
        s = e.ownDuration,
        o = {
          item: e,
          result: this,
          reason: 1,
          previousState: r,
          previousOwnDuration: s
        };
      e.tasks[t].state = n, i !== void 0 && (e.tasks[t].duration = i, e.ownDuration = Math.max(e.ownDuration || 0, i));
      const a = mna(...e.tasks.map(c => c.state));
      if (a === r) {
        i !== s && this.changeEmitter.fire(o);
        return;
      }
      e.ownComputedState = a, this.counts[r]--, this.counts[a]++, WGn(this.computedStateAccessor, e).forEach(c => this.changeEmitter.fire(c === e ? o : {
        item: c,
        result: this,
        reason: 0
      }));
    }
    addTestToRun(e, t, n) {
      const i = KAy(e, t, n);
      if (this.testById.set(t.extId, i), this.counts[0]++, n && this.testById.get(n)?.children.push(i), this.tasks.length) for (let r = 0; r < this.tasks.length; r++) i.tasks.push({
        duration: void 0,
        messages: [],
        state: 0
      });
      return i;
    }
    mustGetTaskIndex(e) {
      const t = this.tasks.findIndex(n => n.id === e);
      if (t === -1) throw new Error(`Unknown task ${e} in updateState`);
      return t;
    }
  };
H4 = re([C(4, jh)], H4);
var YAy = class {
  constructor(e, t, n = !0) {
    this.serialized = t, this.persist = n, this.counts = fna(), this.testById = new Map(), this.id = t.id, this.completedAt = t.completedAt, this.tasks = t.tasks.map((i, r) => ({
      id: i.id,
      name: i.name || k(11258, null),
      ctrlId: i.ctrlId,
      running: !1,
      coverage: Qo(this, void 0),
      output: jAy,
      otherMessages: []
    })), this.name = t.name, this.request = t.request;
    for (const i of t.items) {
      const r = xWn.deserialize(e, i);
      this.counts[r.ownComputedState]++, this.testById.set(i.item.extId, r);
    }
  }
  get tests() {
    return this.testById.values();
  }
  getStateById(e) {
    return this.testById.get(e);
  }
  toJSON() {
    return this.persist ? this.serialized : void 0;
  }
  toJSONWithMessages() {
    return this.toJSON();
  }
};
I(), HT(), gn(), Ct(), r$(), we(), eo(), dn(), nt(), ap(), I(), Fo(), we(), Ir(), Qt(), tf(), Wi(), nt(), Xn(), Vn(), ul(), di();
var AGp = 128,
  XAy = 16,
  ZAy = 1024 * 128,
  QAy = .2,
  RGp = vn("ITestResultStorage"),
  lyr = 1,
  _na = class extends Ee {
    constructor(e, t, n) {
      super(), this.uriIdentityService = e, this.storageService = t, this.logService = n, this.stored = this._register(new RIe({
        key: "storedTestResults",
        scope: 1,
        target: 1
      }, this.storageService));
    }
    async read() {
      const e = await Promise.all(this.stored.get([]).map(async n => {
          if (n.rev === lyr) try {
            const i = await this.readForResultId(n.id);
            return i ? {
              rec: n,
              result: new YAy(this.uriIdentityService, i)
            } : void 0;
          } catch (i) {
            this.logService.warn(`Error deserializing stored test result ${n.id}`, i);
            return;
          }
        })),
        t = e.filter(Pl);
      return t.length !== e.length && this.stored.store(t.map(({
        rec: n
      }) => n)), t.map(({
        result: n
      }) => n);
    }
    getResultOutputWriter(e) {
      const t = Tyi();
      return this.storeOutputForResultId(e, t), t;
    }
    async persist(e) {
      const t = new Map(this.stored.get([]).map(({
          id: s,
          bytes: o
        }) => [s, o])),
        n = [],
        i = [];
      let r = ZAy;
      for (let s = 0; s < e.length && s < AGp && (r > 0 || n.length < XAy); s++) {
        const o = e[s],
          a = t.get(o.id);
        if (a !== void 0) {
          t.delete(o.id), n.push({
            id: o.id,
            rev: lyr,
            bytes: a
          }), r -= a;
          continue;
        }
        const c = o.toJSON();
        if (!c) continue;
        const l = Ai.fromString(JSON.stringify(c));
        i.push(this.storeForResultId(o.id, c)), n.push({
          id: o.id,
          rev: lyr,
          bytes: l.byteLength
        }), r -= l.byteLength;
      }
      for (const s of t.keys()) i.push(this.deleteForResultId(s).catch(() => {}));
      this.stored.store(n), await Promise.all(i);
    }
  };
_na = re([C(0, xa), C(1, _n), C(2, Gn)], _na);
var bna = class extends _na {
  constructor(e, t, n, i, r, s) {
    super(e, t, n), this.fileService = r, this.directory = Ae.joinPath(s.workspaceStorageHome, i.getWorkspace().id, "testResults");
  }
  async readForResultId(e) {
    const t = await this.fileService.readFile(this.getResultJsonPath(e));
    return JSON.parse(t.value.toString());
  }
  storeForResultId(e, t) {
    return this.fileService.writeFile(this.getResultJsonPath(e), Ai.fromString(JSON.stringify(t)));
  }
  deleteForResultId(e) {
    return this.fileService.del(this.getResultJsonPath(e)).catch(() => {});
  }
  async readOutputRangeForResultId(e, t, n) {
    try {
      const {
        value: i
      } = await this.fileService.readFile(this.getResultOutputPath(e), {
        position: t,
        length: n
      });
      return i;
    } catch {
      return Ai.alloc(0);
    }
  }
  async readOutputForResultId(e) {
    try {
      const {
        value: t
      } = await this.fileService.readFileStream(this.getResultOutputPath(e));
      return t;
    } catch {
      return nMe(Ai.alloc(0));
    }
  }
  async storeOutputForResultId(e, t) {
    await this.fileService.createFile(this.getResultOutputPath(e), t);
  }
  async persist(e) {
    await super.persist(e), Math.random() < QAy && (await this.cleanupDereferenced());
  }
  async cleanupDereferenced() {
    const {
      children: e
    } = await this.fileService.resolve(this.directory);
    if (!e) return;
    const t = new Set(this.stored.get([]).filter(n => n.rev === lyr).map(n => n.id));
    await Promise.all(e.filter(n => !t.has(n.name.replace(/\.[a-z]+$/, ""))).map(n => this.fileService.del(n.resource).catch(() => {})));
  }
  getResultJsonPath(e) {
    return Ae.joinPath(this.directory, `${e}.json`);
  }
  getResultOutputPath(e) {
    return Ae.joinPath(this.directory, `${e}.output`);
  }
};
bna = re([C(0, xa), C(1, _n), C(2, Gn), C(3, ei), C(4, Mi), C(5, rv)], bna);
var JAy = e => e.results.length > 0 && e.results[0].completedAt === void 0,
  XF = vn("testResultService"),
  yna = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.storage = t, this.testProfiles = n, this.telemetryService = i, this.changeResultEmitter = this._register(new be()), this._results = [], this._resultsDisposables = this._register(new fo()), this.testChangeEmitter = this._register(new be()), this.insertOrderCounter = 0, this.onResultsChanged = this.changeResultEmitter.event, this.onTestChanged = this.testChangeEmitter.event, this.loadResults = f6(() => this.storage.read().then(r => {
        for (let s = r.length - 1; s >= 0; s--) this.push(r[s]);
      })), this.persistScheduler = new sc(() => this.persistImmediately(), 500), this.isRunning = yl.isRunning.bindTo(e), this.hasAnyResults = yl.hasAnyResults.bindTo(e);
    }
    get results() {
      return this.loadResults(), this._results;
    }
    getStateById(e) {
      for (const t of this.results) {
        const n = t.getStateById(e);
        if (n && n.computedState !== 0) return [t, n];
      }
    }
    createLiveResult(e) {
      if ("targets" in e) {
        const i = zn();
        return this.push(new H4(i, !0, e, this.insertOrderCounter++, this.telemetryService));
      }
      let t;
      e.profile && (t = this.testProfiles.getControllerProfiles(e.controllerId).find(r => r.profileId === e.profile.id));
      const n = {
        preserveFocus: e.preserveFocus,
        targets: [],
        exclude: e.exclude,
        continuous: e.continuous,
        group: t?.group ?? 2
      };
      return t && n.targets.push({
        profileId: t.profileId,
        controllerId: e.controllerId,
        testIds: e.include
      }), this.push(new H4(e.id, e.persist, n, this.insertOrderCounter++, this.telemetryService));
    }
    push(e) {
      if (e.completedAt === void 0) this.results.unshift(e);else {
        const i = Lfe(this.results, r => r.completedAt !== void 0 && r.completedAt <= e.completedAt);
        this.results.splice(i, 0, e), this.persistScheduler.schedule();
      }
      this.hasAnyResults.set(!0);
      let t;
      this.results.length > AGp && (t = this.results.pop());
      const n = new We();
      if (this._resultsDisposables.set(e, n), e instanceof H4 && (n.add(e), n.add(e.onComplete(() => this.onComplete(e))), n.add(e.onChange(this.testChangeEmitter.fire, this.testChangeEmitter))), t && this._resultsDisposables.deleteAndDispose(t), e instanceof H4) this.isRunning.set(!0), this.changeResultEmitter.fire({
        started: e
      });else {
        this.changeResultEmitter.fire({
          inserted: e
        });
        for (const i of e.tests) for (const r of this.results) if (r === e) {
          this.testChangeEmitter.fire({
            item: i,
            result: e,
            reason: 0
          });
          break;
        } else if (r.getStateById(i.item.extId) !== void 0) break;
      }
      return e;
    }
    getResult(e) {
      return this.results.find(t => t.id === e);
    }
    clear() {
      const e = [],
        t = [];
      for (const n of this.results) n.completedAt !== void 0 ? t.push(n) : e.push(n);
      this._results = e, this.persistScheduler.schedule(), e.length === 0 && this.hasAnyResults.set(!1), this.changeResultEmitter.fire({
        removed: t
      });
      for (const n of t) this._resultsDisposables.deleteAndDispose(n);
    }
    onComplete(e) {
      this.resort(), this.updateIsRunning(), this.persistScheduler.schedule(), this.changeResultEmitter.fire({
        completed: e
      });
    }
    resort() {
      this.results.sort((e, t) => {
        if (!!e.completedAt != !!t.completedAt) return e.completedAt === void 0 ? -1 : 1;
        const n = e instanceof H4 ? e.insertOrder : -1;
        return (t instanceof H4 ? t.insertOrder : -1) - n;
      });
    }
    updateIsRunning() {
      this.isRunning.set(JAy(this));
    }
    async persistImmediately() {
      await this.loadResults(), this.storage.persist(this.results);
    }
  };
yna = re([C(0, Tn), C(1, RGp), C(2, J2), C(3, jh)], yna), I(), qC(), gn(), Lr(), Ag(), l2(), UF(), nt();
var LS = vn("testService"),
  eRy = e => !ba.some(e.rootItems, t => t.children.size > 0),
  tRy = (e, t) => {
    if (typeof t == "string" && (t = RS.fromString(t)), t.isRoot) return {
      controller: t.toString()
    };
    const n = {
      $mid: G0.TestItemContext,
      tests: []
    };
    for (const i of t.idsFromRoot()) if (!i.isRoot) {
      const r = e.getNodeById(i.toString());
      r && n.tests.push(r);
    }
    return n;
  },
  nRy = async (e, t, n = ur.None) => {
    const i = [...RS.fromString(t).idsFromRoot()];
    let r = 0;
    for (let s = i.length - 1; !n.isCancellationRequested && s >= r;) {
      const o = i[s].toString(),
        a = e.getNodeById(o);
      if (!a) {
        s--;
        continue;
      }
      if (s === i.length - 1) return a;
      a.children.has(i[s + 1].toString()) || (await e.expand(o, 0)), r = s + 1, s = i.length - 1;
    }
  },
  Sna = (e, t) => {
    if (t.item.busy) return new Promise(n => {
      const i = e.onDidProcessDiff(() => {
        e.collection.getNodeById(t.item.extId)?.item.busy !== !0 && (n(), i.dispose());
      });
    });
  },
  MGp = async function* (e, t, n, i = !0) {
    const r = new hA(),
      s = [...e.collection.getNodeByUrl(n)];
    r.push(s.length ? s.map(c => c.item.extId) : e.collection.rootIds);
    let o = 0,
      a = [];
    for (; r.size > 0;) {
      const c = r.pop();
      let l;
      c instanceof $p ? c.isSettled ? l = c.value || ba.empty() : (a.length && (yield a, a = []), l = await c.p) : l = c;
      for (const u of l) {
        o++;
        const h = e.collection.getNodeById(u);
        if (h) {
          if (!h.item.uri) {
            r.push(h.children);
            continue;
          }
          if (t.extUri.isEqual(n, h.item.uri) && a.push(h), t.extUri.isEqualOrParent(n, h.item.uri)) {
            let p;
            h.expand === 1 && (p = e.collection.expand(h.item.extId, 1)), i && (p ? p = p.then(() => Sna(e, h)) : h.item.busy && (p = Sna(e, h))), p ? r.push($p.fromPromise(p.then(() => h.children))) : h.children.size && r.push(h.children);
          }
        }
      }
    }
    a.length && (yield a);
  },
  iRy = async function* (e, t, n, i = !0) {
    const r = [e.collection.rootIds];
    for (; r.length;) for (const s of r.pop()) {
      const o = e.collection.getNodeById(s);
      o && (o.item.uri && t.extUri.isEqualOrParent(o.item.uri, n) ? yield o : (!o.item.uri || t.extUri.isEqualOrParent(n, o.item.uri)) && (o.expand === 1 && (await e.collection.expand(o.item.extId, 1)), i && (await Sna(e, o)), r.push(o.children.values())));
    }
  },
  rRy = (e, t) => {
    if (t.length < 2) return t;
    const n = new aJt();
    for (const s of t) n.insert(RS.fromString(s.item.extId).path, s);
    const i = [],
      r = (s, o) => {
        if (o.value) return o.value;
        Uvn(!!o.children, "expect to have children");
        const a = [];
        for (const [u, h] of o.children) {
          s.push(u);
          const p = r(s, h);
          p && a.push(p), s.pop();
        }
        if (!a.length) return;
        const c = new RS(s),
          l = e.getNodeById(c.toString());
        if (l?.children.size === a.length) return l;
        i.push(...a);
      };
    for (const [s, o] of n.entries) {
      const a = r([s], o);
      a && i.push(a);
    }
    return i;
  },
  DGp = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.uriIdentityService = t, this.testService = n, this.testProfiles = i, this.resultService = r, this.diffListener = this._register(new on()), this.testProviderRegistrations = new Map(), this.proxy = e.getProxy(og.ExtHostTesting), this._register(this.testService.registerExtHost({
        provideTestFollowups: (s, o) => this.proxy.$provideTestFollowups(s, o),
        executeTestFollowup: s => this.proxy.$executeTestFollowup(s),
        disposeTestFollowups: s => this.proxy.$disposeTestFollowups(s),
        getTestsRelatedToCode: (s, o, a) => this.proxy.$getTestsRelatedToCode(s, o, a)
      })), this._register(this.testService.onDidCancelTestRun(({
        runId: s,
        taskId: o
      }) => {
        this.proxy.$cancelExtensionTestRun(s, o);
      })), this._register(It.debounce(i.onDidChange, (s, o) => o)(() => {
        const s = {};
        for (const o of [2, 4, 8]) for (const a of this.testProfiles.getGroupDefaultProfiles(o)) s[a.controllerId] ??= [], s[a.controllerId].push(a.profileId);
        this.proxy.$setDefaultRunProfiles(s);
      })), this._register(r.onResultsChanged(s => {
        if ("completed" in s) {
          const o = s.completed.toJSONWithMessages();
          o && this.proxy.$publishTestResults([o]);
        } else "removed" in s && s.removed.forEach(o => {
          o instanceof H4 && this.proxy.$disposeRun(o.id);
        });
      }));
    }
    $markTestRetired(e) {
      let t;
      if (e) {
        t = new aJt();
        for (const n of e) t.insert(RS.fromString(n).path, void 0);
      }
      for (const n of this.resultService.results) n instanceof H4 && n.markRetired(t);
    }
    $publishTestRunProfile(e) {
      const t = this.testProviderRegistrations.get(e.controllerId);
      t && this.testProfiles.addProfile(t.instance, e);
    }
    $updateTestRunConfig(e, t, n) {
      this.testProfiles.updateProfile(e, t, n);
    }
    $removeTestProfile(e, t) {
      this.testProfiles.removeProfile(e, t);
    }
    $addTestsToRun(e, t, n) {
      this.withLiveRun(t, i => i.addTestChainToRun(e, n.map(r => EWn.deserialize(this.uriIdentityService, r))));
    }
    $appendCoverage(e, t, n) {
      this.withLiveRun(e, i => {
        const r = i.tasks.find(o => o.id === t);
        if (!r) return;
        const s = QZo.deserialize(this.uriIdentityService, n);
        Gh(o => {
          let a = r.coverage.read(void 0);
          a ? a.append(s, o) : (a = new UAy(i, t, this.uriIdentityService, {
            getCoverageDetails: (c, l, u) => this.proxy.$getCoverageDetails(c, l, u).then(h => h.map(tQo.deserialize))
          }), a.append(s, o), r.coverage.set(a, o));
        });
      });
    }
    $startedExtensionTestRun(e) {
      this.resultService.createLiveResult(e);
    }
    $startedTestRunTask(e, t) {
      this.withLiveRun(e, n => n.addTask(t));
    }
    $finishedTestRunTask(e, t) {
      this.withLiveRun(e, n => n.markTaskComplete(t));
    }
    $finishedExtensionTestRun(e) {
      this.withLiveRun(e, t => t.markComplete());
    }
    $updateTestStateInRun(e, t, n, i, r) {
      this.withLiveRun(e, s => s.updateState(n, t, i, r));
    }
    $appendOutputToRun(e, t, n, i, r) {
      const s = i && {
        uri: Ae.revive(i.uri),
        range: _t.lift(i.range)
      };
      this.withLiveRun(e, o => o.appendOutput(n, t, s, r));
    }
    $appendTestMessagesInRun(e, t, n, i) {
      const r = this.resultService.getResult(e);
      if (r && r instanceof H4) for (const s of i) r.appendMessage(n, t, aOe.deserialize(this.uriIdentityService, s));
    }
    $registerTestController(e, t, n) {
      const i = new We(),
        r = Qo(`${e}.label`, t),
        s = Qo(`${e}.cap`, n),
        o = {
          id: e,
          label: r,
          capabilities: s,
          syncTests: () => this.proxy.$syncTests(),
          refreshTests: a => this.proxy.$refreshTests(e, a),
          configureRunProfile: a => this.proxy.$configureRunProfile(e, a),
          runTests: (a, c) => this.proxy.$runControllerTests(a, c),
          startContinuousRun: (a, c) => this.proxy.$startContinuousRun(a, c),
          expandTest: (a, c) => this.proxy.$expandTest(a, isFinite(c) ? c : -1),
          getRelatedCode: (a, c) => this.proxy.$getCodeRelatedToTest(a, c).then(l => l.map(u => ({
            uri: Ae.revive(u.uri),
            range: _t.lift(u.range)
          })))
        };
      i.add(en(() => this.testProfiles.removeProfile(e))), i.add(this.testService.registerTestController(e, o)), this.testProviderRegistrations.set(e, {
        instance: o,
        label: r,
        capabilities: s,
        disposable: i
      });
    }
    $updateController(e, t) {
      const n = this.testProviderRegistrations.get(e);
      n && Gh(i => {
        t.label !== void 0 && n.label.set(t.label, i), t.capabilities !== void 0 && n.capabilities.set(t.capabilities, i);
      });
    }
    $unregisterTestController(e) {
      this.testProviderRegistrations.get(e)?.disposable.dispose(), this.testProviderRegistrations.delete(e);
    }
    $subscribeToDiffs() {
      this.proxy.$acceptDiff(this.testService.collection.getReviverDiff().map(Xvr.serialize)), this.diffListener.value = this.testService.onDidProcessDiff(this.proxy.$acceptDiff, this.proxy);
    }
    $unsubscribeFromDiffs() {
      this.diffListener.clear();
    }
    $publishDiff(e, t) {
      this.testService.publishDiff(e, t.map(n => Xvr.deserialize(this.uriIdentityService, n)));
    }
    async $runTests(e, t) {
      return (await this.testService.runResolvedTests(e, t)).id;
    }
    async $getCoverageDetails(e, t, n, i) {
      return (await this.resultService.getResult(e)?.tasks[t]?.coverage.get()?.getUri(Ae.from(n))?.details(i)) || [];
    }
    dispose() {
      super.dispose();
      for (const e of this.testProviderRegistrations.values()) e.disposable.dispose();
      this.testProviderRegistrations.clear();
    }
    withLiveRun(e, t) {
      const n = this.resultService.getResult(e);
      return n && n instanceof H4 ? t(n) : void 0;
    }
  };
DGp = re([Wg(zp.MainThreadTesting), C(1, xa), C(2, LS), C(3, J2), C(4, XF)], DGp), I(), I(), br(), Lr(), ii(), Ct(), we(), Qt(), El(), I(), nt();
var LH = vn("INotebookEditorWidgetService");
I(), nt();
var Wz = (e => (e[e.cell = 0] = "cell", e[e.notebook = 1] = "notebook", e))(Wz || {}),
  ET = vn("INotebookExecutionStateService");
I(), nt();
var kna = 100,
  ZF = vn("INotebookKernelService"),
  Got = vn("INotebookKernelHistoryService");
zw(), gn();