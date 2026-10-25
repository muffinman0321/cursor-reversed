var Am = _e("IExtHostDocumentsAndEditors"),
  qxe = 0,
  ZV = new WeakMap(),
  su = _e("IExtHostTesting"),
  UD = class extends pe {
    constructor(e, n, a, r) {
      super(), this.logService = n, this.commands = a, this.editors = r, this.resultsChangedEmitter = this._register(new w()), this.controllers = new Map(), this.defaultProfilesChangedEmitter = this._register(new w()), this.followupProviders = new Set(), this.testFollowups = new Map(), this.onResultsChanged = this.resultsChangedEmitter.event, this.results = [], this.proxy = e.getProxy(Te.MainThreadTesting), this.observer = new zxe(this.proxy), this.runTracker = new Wxe(this.proxy, n), a.registerArgumentProcessor({
        processArgument: s => {
          switch (s?.$mid) {
            case Vn.TestItemContext:
              {
                const o = s,
                  i = o.tests[o.tests.length - 1].item.extId;
                return this.controllers.get(mn.root(i))?.collection.tree.get(i)?.actual ?? Q6(s);
              }
            case Vn.TestMessageMenuArgs:
              {
                const {
                    test: o,
                    message: i
                  } = s,
                  l = o.item.extId;
                return {
                  test: this.controllers.get(mn.root(l))?.collection.tree.get(l)?.actual ?? Q6({
                    $mid: Vn.TestItemContext,
                    tests: [o]
                  }),
                  message: Ld.to(i)
                };
              }
            default:
              return s;
          }
        }
      }), a.registerCommand(!1, "testing.getExplorerSelection", async () => {
        const s = await a.executeCommand("_testing.getExplorerSelection"),
          o = i => {
            const l = this.controllers.get(mn.root(i));
            if (l) return mn.isRoot(i) ? l.controller : l.collection.tree.get(i)?.actual;
          };
        return {
          include: s?.include.map(o).filter(Ol) || [],
          exclude: s?.exclude.map(o).filter(Ol) || []
        };
      });
    }
    createTestController(e, n, a, r) {
      if (this.controllers.has(n)) throw new Error(`Attempt to insert a duplicate controller with ID "${n}"`);
      const s = new ke(),
        o = s.add(new IMe(n, a, this.editors));
      o.root.label = a;
      const i = new Map(),
        l = new Set(),
        m = this.proxy,
        d = () => {
          let _ = 0;
          r && (_ |= 2);
          const g = p.relatedCodeProvider;
          return g && (g?.provideRelatedTests && (_ |= 8), g?.provideRelatedCode && (_ |= 4)), _;
        },
        u = {
          items: o.root.children,
          get label() {
            return a;
          },
          set label(_) {
            a = _, o.root.label = _, m.$updateController(n, {
              label: a
            });
          },
          get refreshHandler() {
            return r;
          },
          set refreshHandler(_) {
            r = _, m.$updateController(n, {
              capabilities: d()
            });
          },
          get id() {
            return n;
          },
          get relatedCodeProvider() {
            return p.relatedCodeProvider;
          },
          set relatedCodeProvider(_) {
            Q(e, "testRelatedCode"), p.relatedCodeProvider = _, m.$updateController(n, {
              capabilities: d()
            });
          },
          createRunProfile: (_, g, v, R, E, S) => {
            let C = Mi(_);
            for (; i.has(C);) C++;
            return new aW(this.proxy, i, l, this.defaultProfilesChangedEmitter.event, n, C, _, g, v, R, E, S);
          },
          createTestItem(_, g, v) {
            return new V_(n, _, g, v);
          },
          createTestRun: (_, g, v = !0) => this.runTracker.createTestRun(e, n, o, _, g, v),
          invalidateTestResults: _ => {
            if (_ === void 0) this.proxy.$markTestRetired(void 0);else {
              const g = _ instanceof Array ? _ : [_];
              this.proxy.$markTestRetired(g.map(v => mn.fromExtHostTestItem(v, n).toString()));
            }
          },
          set resolveHandler(_) {
            o.resolveHandler = _;
          },
          get resolveHandler() {
            return o.resolveHandler;
          },
          dispose: () => {
            s.dispose();
          }
        },
        p = {
          controller: u,
          collection: o,
          profiles: i,
          extension: e,
          activeProfiles: l
        };
      return m.$registerTestController(n, a, d()), s.add(de(() => m.$unregisterTestController(n))), this.controllers.set(n, p), s.add(de(() => this.controllers.delete(n))), s.add(o.onDidGenerateDiff(_ => m.$publishDiff(n, _.map(Jf.serialize)))), u;
    }
    createTestObserver() {
      return this.observer.checkout();
    }
    async runTests(e, n = Cn.None) {
      const a = eW(e);
      if (!a) throw new Error("The request passed to `vscode.test.runTests` must include a profile");
      const r = this.controllers.get(a.controllerId);
      if (!r) throw new Error("Controller not found");
      await this.proxy.$runTests({
        preserveFocus: e.preserveFocus ?? !0,
        group: Gd.from(a.kind),
        targets: [{
          testIds: e.include?.map(s => mn.fromExtHostTestItem(s, r.collection.root.id).toString()) ?? [r.collection.root.id],
          profileId: a.profileId,
          controllerId: a.controllerId
        }],
        exclude: e.exclude?.map(s => s.id)
      }, n);
    }
    registerTestFollowupProvider(e) {
      return this.followupProviders.add(e), {
        dispose: () => {
          this.followupProviders.delete(e);
        }
      };
    }
    async $getTestsRelatedToCode(e, n, a) {
      const r = this.editors.getDocument(A.revive(e));
      if (!r) return [];
      const s = hn.to(n),
        o = [];
      return await Promise.all([...this.controllers.values()].map(async i => {
        let l;
        try {
          l = await i.relatedCodeProvider?.provideRelatedTests?.(r.document, s, a);
        } catch (m) {
          a.isCancellationRequested || this.logService.warn(`Error thrown while providing related tests for ${i.controller.label}`, m);
        }
        if (l) {
          for (const m of l) o.push(mn.fromExtHostTestItem(m, i.controller.id).toString());
          i.collection.flushDiff();
        }
      })), o;
    }
    async $getCodeRelatedToTest(e, n) {
      const a = this.controllers.get(mn.root(e));
      if (!a) return [];
      const r = a.collection.tree.get(e);
      return r ? (await a.relatedCodeProvider?.provideRelatedCode?.(r.actual, n))?.map(Nt.from) ?? [] : [];
    }
    $syncTests() {
      for (const {
        collection: e
      } of this.controllers.values()) e.flushDiff();
      return Promise.resolve();
    }
    async $getCoverageDetails(e, n, a) {
      return (await this.runTracker.getCoverageDetails(e, n, a))?.map(H_.fromDetails);
    }
    async $disposeRun(e) {
      this.runTracker.disposeTestRun(e);
    }
    $configureRunProfile(e, n) {
      this.controllers.get(e)?.profiles.get(n)?.configureHandler?.();
    }
    $setDefaultRunProfiles(e) {
      const n = new Map();
      for (const [a, r] of Object.entries(e)) {
        const s = this.controllers.get(a);
        if (!s) continue;
        const o = new Map(),
          i = r.filter(m => !s.activeProfiles.has(m)),
          l = [...s.activeProfiles].filter(m => !r.includes(m));
        for (const m of i) o.set(m, !0), s.activeProfiles.add(m);
        for (const m of l) o.set(m, !1), s.activeProfiles.delete(m);
        o.size && n.set(a, o);
      }
      this.defaultProfilesChangedEmitter.fire(n);
    }
    async $refreshTests(e, n) {
      await this.controllers.get(e)?.controller.refreshHandler?.(n);
    }
    $publishTestResults(e) {
      this.results = Object.freeze(e.map(n => {
        const a = pP.to(n),
          r = n.tasks.findIndex(s => s.hasCoverage);
        return r !== -1 && (a.getDetailedCoverage = (s, o = Cn.None) => this.proxy.$getCoverageDetails(n.id, r, s, o).then(i => i.map(H_.to))), ZV.set(a, n.id), a;
      }).concat(this.results).sort((n, a) => a.completedAt - n.completedAt).slice(0, 32)), this.resultsChangedEmitter.fire();
    }
    async $expandTest(e, n) {
      const a = this.controllers.get(mn.fromString(e).controllerId)?.collection;
      a && (await a.expand(e, n < 0 ? 1 / 0 : n), a.flushDiff());
    }
    $acceptDiff(e) {
      this.observer.applyDiff(e.map(n => Jf.deserialize({
        asCanonicalUri: a => a
      }, n)));
    }
    async $runControllerTests(e, n) {
      return Promise.all(e.map(a => this.runControllerTestRequest(a, !1, n)));
    }
    async $startContinuousRun(e, n) {
      const a = new on(n),
        r = await Promise.all(e.map(s => this.runControllerTestRequest(s, !0, a.token)));
      return !n.isCancellationRequested && !r.some(s => s.error) && (await new Promise(s => n.onCancellationRequested(s))), a.dispose(!0), r;
    }
    async $provideTestFollowups(e, n) {
      const a = this.results.find(o => ZV.get(o) === e.resultId),
        r = a && Yxe(mn.fromString(e.extId), a?.results);
      if (!r) return [];
      let s = [];
      return await Promise.all([...this.followupProviders].map(async o => {
        try {
          const i = await o.provideFollowup(a, r, e.taskIndex, e.messageIndex, n);
          i && (s = s.concat(i));
        } catch (i) {
          this.logService.error("Error thrown while providing followup for test message", i);
        }
      })), n.isCancellationRequested ? [] : s.map(o => {
        const i = qxe++;
        return this.testFollowups.set(i, o), {
          title: o.title,
          id: i
        };
      });
    }
    $disposeTestFollowups(e) {
      for (const n of e) this.testFollowups.delete(n);
    }
    $executeTestFollowup(e) {
      const n = this.testFollowups.get(e);
      return n ? this.commands.executeCommand(n.command, ...(n.arguments || [])) : Promise.resolve();
    }
    $cancelExtensionTestRun(e, n) {
      e === void 0 ? this.runTracker.cancelAllRuns() : this.runTracker.cancelRunById(e, n);
    }
    getMetadataForRun(e) {
      for (const n of this.runTracker.trackers) {
        const a = n.getTaskIdForRun(e);
        if (a) return {
          taskId: a,
          runId: n.id
        };
      }
    }
    async runControllerTestRequest(e, n, a) {
      const r = this.controllers.get(e.controllerId);
      if (!r) return {};
      const {
          collection: s,
          profiles: o,
          extension: i
        } = r,
        l = o.get(e.profileId);
      if (!l) return {};
      const m = e.testIds.map(_ => s.tree.get(_)).filter(Ol),
        d = e.excludeExtIds.map(_ => r.collection.tree.get(_)).filter(Ol).filter(_ => m.some(g => g.fullId.compare(_.fullId) === 2));
      if (!m.length) return {};
      const u = new qE(m.some(_ => _.actual instanceof RP) ? void 0 : m.map(_ => _.actual), d.map(_ => _.actual), l, n),
        p = wAe(e) && this.runTracker.prepareForMainThreadTestRun(i, u, nW.fromInternal(e, r.collection), l, a);
      try {
        return await l.runHandler(u, a), {};
      } catch (_) {
        return {
          error: String(_)
        };
      } finally {
        p && p.hasRunningTasks && !a.isCancellationRequested && (await De.toPromise(p.onEnd));
      }
    }
  };
UD = J([L(0, ze), L(1, en), L(2, Mr), L(3, Am)], UD);
var Hxe = 1e4,
  Vxe = class extends pe {
    constructor(e, n, a, r, s, o) {
      super(), this.dto = e, this.proxy = n, this.logService = a, this.profile = r, this.extension = s, this.state = 0, this.running = 0, this.tasks = new Map(), this.sharedTestIds = new Set(), this.endEmitter = this._register(new w()), this.publishedCoverage = new Map(), this.onEnd = this.endEmitter.event, this.cts = this._register(new on(o));
      const i = this._register(new yo(() => this.forciblyEndTasks(), Hxe));
      this._register(this.cts.token.onCancellationRequested(() => i.schedule()));
      const l = new w();
      this.onDidDispose = l.event, this._register(de(() => {
        l.fire(), l.dispose();
      }));
    }
    get hasRunningTasks() {
      return this.running > 0;
    }
    get id() {
      return this.dto.id;
    }
    getTaskIdForRun(e) {
      for (const [n, {
        run: a
      }] of this.tasks) if (a === e) return n;
    }
    cancel(e) {
      e ? this.tasks.get(e)?.cts.cancel() : this.state === 0 ? (this.cts.cancel(), this.state = 1) : this.state === 1 && this.forciblyEndTasks();
    }
    async getCoverageDetails(e, n, a) {
      const [, r] = mn.fromString(e).path,
        s = this.publishedCoverage.get(e);
      if (!s) return [];
      const {
          report: o,
          extIds: i
        } = s,
        l = this.tasks.get(r);
      if (!l) throw new Error("unreachable: run task was not found");
      let m;
      if (n && o instanceof WE) {
        const u = i.indexOf(n);
        if (u === -1) return [];
        m = o.includesTests[u];
      }
      return (await (m ? this.profile?.loadDetailedCoverageForTest?.(l.run, o, m, a) : this.profile?.loadDetailedCoverage?.(l.run, o, a))) ?? [];
    }
    createRun(e) {
      const n = this.dto.id,
        a = this.dto.controllerId,
        r = qn(),
        s = d => (u, ...p) => {
          if (i) {
            this.logService.warn(`Setting the state of test "${u.id}" is a no-op after the run ends.`);
            return;
          }
          this.ensureTestIsKnown(u), d(u, ...p);
        },
        o = (d, u) => {
          const p = u instanceof Array ? u.map(Ld.from) : [Ld.from(u)];
          if (d.uri && d.range) {
            const _ = {
              range: se.from(d.range),
              uri: d.uri
            };
            for (const g of p) g.location = g.location || _;
          }
          this.proxy.$appendTestMessagesInRun(n, r, mn.fromExtHostTestItem(d, a).toString(), p);
        };
      let i = !1;
      const l = this._register(new on(this.cts.token)),
        m = {
          isPersisted: this.dto.isPersisted,
          token: l.token,
          name: e,
          onDidDispose: this.onDidDispose,
          addCoverage: d => {
            if (i) return;
            const u = d instanceof WE ? d.includesTests : [];
            if (u.length) for (const g of u) this.ensureTestIsKnown(g);
            const p = d.uri.toString(),
              _ = new mn([n, r, p]).toString();
            this.publishedCoverage.set(_, {
              report: d,
              extIds: u.map(g => mn.fromExtHostTestItem(g, a).toString())
            }), this.proxy.$appendCoverage(n, r, H_.fromFile(a, _, d));
          },
          enqueued: s(d => {
            this.proxy.$updateTestStateInRun(n, r, mn.fromExtHostTestItem(d, a).toString(), 1);
          }),
          skipped: s(d => {
            this.proxy.$updateTestStateInRun(n, r, mn.fromExtHostTestItem(d, a).toString(), 5);
          }),
          started: s(d => {
            this.proxy.$updateTestStateInRun(n, r, mn.fromExtHostTestItem(d, a).toString(), 2);
          }),
          errored: s((d, u, p) => {
            o(d, u), this.proxy.$updateTestStateInRun(n, r, mn.fromExtHostTestItem(d, a).toString(), 6, p);
          }),
          failed: s((d, u, p) => {
            o(d, u), this.proxy.$updateTestStateInRun(n, r, mn.fromExtHostTestItem(d, a).toString(), 4, p);
          }),
          passed: s((d, u) => {
            this.proxy.$updateTestStateInRun(n, r, mn.fromExtHostTestItem(d, this.dto.controllerId).toString(), 3, u);
          }),
          appendOutput: (d, u, p) => {
            i || (p && this.ensureTestIsKnown(p), this.proxy.$appendOutputToRun(n, r, $.fromString(d), u && Nt.from(u), p && mn.fromExtHostTestItem(p, a).toString()));
          },
          end: () => {
            i || (i = !0, this.proxy.$finishedTestRunTask(n, r), --this.running || this.markEnded());
          }
        };
      return this.running++, this.tasks.set(r, {
        run: m,
        cts: l
      }), this.proxy.$startedTestRunTask(n, {
        id: r,
        ctrlId: this.dto.controllerId,
        name: e || this.extension.displayName || this.extension.identifier.value,
        running: !0
      }), m;
    }
    forciblyEndTasks() {
      for (const {
        run: e
      } of this.tasks.values()) e.end();
    }
    markEnded() {
      this.state !== 2 && (this.state = 2, this.endEmitter.fire());
    }
    ensureTestIsKnown(e) {
      if (!(e instanceof V_)) throw new Qf(e.id);
      if (this.sharedTestIds.has(mn.fromExtHostTestItem(e, this.dto.controllerId).toString())) return;
      const n = [],
        a = this.dto.colllection.root;
      for (;;) {
        const r = xi.from(e);
        if (n.unshift(r), this.sharedTestIds.has(r.extId) || (this.sharedTestIds.add(r.extId), e === a)) break;
        e = e.parent || a;
      }
      this.proxy.$addTestsToRun(this.dto.controllerId, this.dto.id, n);
    }
    dispose() {
      this.markEnded(), super.dispose();
    }
  },
  Wxe = class {
    constructor(e, n) {
      this.proxy = e, this.logService = n, this.tracked = new Map(), this.trackedById = new Map();
    }
    get trackers() {
      return this.tracked.values();
    }
    getCoverageDetails(e, n, a) {
      const r = mn.root(e);
      return this.trackedById.get(r)?.getCoverageDetails(e, n, a) || [];
    }
    disposeTestRun(e) {
      this.trackedById.get(e)?.dispose(), this.trackedById.delete(e);
      for (const [n, {
        id: a
      }] of this.tracked) a === e && this.tracked.delete(n);
    }
    prepareForMainThreadTestRun(e, n, a, r, s) {
      return this.getTracker(n, a, r, e, s);
    }
    cancelRunById(e, n) {
      this.trackedById.get(e)?.cancel(n);
    }
    cancelAllRuns() {
      for (const e of this.tracked.values()) e.cancel();
    }
    createTestRun(e, n, a, r, s, o) {
      const i = this.tracked.get(r);
      if (i) return i.createRun(s);
      const l = nW.fromPublic(n, a, r, o),
        m = eW(r);
      this.proxy.$startedExtensionTestRun({
        controllerId: n,
        continuous: !!r.continuous,
        profile: m && {
          group: Gd.from(m.kind),
          id: m.profileId
        },
        exclude: r.exclude?.map(u => mn.fromExtHostTestItem(u, a.root.id).toString()) ?? [],
        id: l.id,
        include: r.include?.map(u => mn.fromExtHostTestItem(u, a.root.id).toString()) ?? [a.root.id],
        preserveFocus: r.preserveFocus ?? !0,
        persist: o
      });
      const d = this.getTracker(r, l, r.profile, e);
      return De.once(d.onEnd)(() => {
        this.proxy.$finishedExtensionTestRun(l.id);
      }), d.createRun(s);
    }
    getTracker(e, n, a, r, s) {
      const o = new Vxe(n, this.proxy, this.logService, a, r, s);
      return this.tracked.set(e, o), this.trackedById.set(o.id, o), o;
    }
  },
  eW = e => {
    if (e.profile) {
      if (!(e.profile instanceof aW)) throw new Error("TestRunRequest.profile is not an instance created from TestController.createRunProfile");
      return e.profile;
    }
  },
  nW = class U2 {
    constructor(n, a, r, s) {
      this.controllerId = n, this.id = a, this.isPersisted = r, this.colllection = s;
    }
    static fromPublic(n, a, r, s) {
      return new U2(n, qn(), s, a);
    }
    static fromInternal(n, a) {
      return new U2(n.controllerId, n.runId, !0, a);
    }
  },
  Kxe = class {
    constructor(e) {
      this.emitter = e, this.added = new Set(), this.updated = new Set(), this.removed = new Set(), this.alreadyRemoved = new Set();
    }
    get isEmpty() {
      return this.added.size === 0 && this.removed.size === 0 && this.updated.size === 0;
    }
    add(e) {
      this.added.add(e);
    }
    update(e) {
      Object.assign(e.revived, xi.toPlain(e.item)), this.added.has(e) || this.updated.add(e);
    }
    remove(e) {
      if (this.added.has(e)) {
        this.added.delete(e);
        return;
      }
      this.updated.delete(e);
      const n = mn.parentId(e.item.extId);
      if (n && this.alreadyRemoved.has(n.toString())) {
        this.alreadyRemoved.add(e.item.extId);
        return;
      }
      this.removed.add(e);
    }
    getChangeEvent() {
      const {
        added: e,
        updated: n,
        removed: a
      } = this;
      return {
        get added() {
          return [...e].map(r => r.revived);
        },
        get updated() {
          return [...n].map(r => r.revived);
        },
        get removed() {
          return [...a].map(r => r.revived);
        }
      };
    }
    complete() {
      this.isEmpty || this.emitter.fire(this.getChangeEvent());
    }
  },
  $xe = class extends LAe {
    constructor() {
      super(...arguments), this.changeEmitter = new w(), this.onDidChangeTests = this.changeEmitter.event;
    }
    get rootTests() {
      return this.roots;
    }
    getMirroredTestDataById(e) {
      return this.items.get(e);
    }
    getMirroredTestDataByReference(e) {
      return this.items.get(e.id);
    }
    createItem(e, n) {
      return {
        ...e,
        revived: xi.toPlain(e.item),
        depth: n ? n.depth + 1 : 0,
        children: new Set()
      };
    }
    createChangeCollector() {
      return new Kxe(this.changeEmitter);
    }
  },
  zxe = class {
    constructor(e) {
      this.proxy = e;
    }
    checkout() {
      this.current || (this.current = this.createObserverData());
      const e = this.current;
      e.observers++;
      const n = new ke(),
        a = n.add(new DB());
      return a.input = e.tests.onDidChangeTests, {
        onDidChangeTest: a.event,
        get tests() {
          return [...e.tests.rootTests].map(r => r.revived);
        },
        dispose: ph(() => {
          n.dispose(), --e.observers === 0 && (this.proxy.$unsubscribeFromDiffs(), this.current = void 0);
        })
      };
    }
    getMirroredTestDataByReference(e) {
      return this.current?.tests.getMirroredTestDataByReference(e);
    }
    applyDiff(e) {
      this.current?.tests.apply(e);
    }
    createObserverData() {
      const e = new $xe({
        asCanonicalUri: n => n
      });
      return this.proxy.$subscribeToDiffs(), {
        observers: 0,
        tests: e
      };
    }
  },
  AT = (e, n, a, r) => {
    a ? Object.assign(a, r) : n.$updateTestRunConfig(e.controllerId, e.profileId, r);
  },
  aW = class extends c6 {
    constructor(e, n, a, r, s, o, i, l, m, d = !1, u = void 0, p = !1) {
      super(s, o, l), this._label = i, this.runHandler = m, this._tag = u, this._supportsContinuousRun = p, this.#e = e, this.#l = n, this.#a = a, this.#t = r, n.set(o, this);
      const _ = Gd.from(l);
      d && a.add(o), this.#i = {
        profileId: o,
        controllerId: s,
        tag: u ? rs.namespace(this.controllerId, u.id) : null,
        label: i,
        group: _,
        isDefault: d,
        hasConfigurationHandler: !1,
        supportsContinuousRun: p
      }, queueMicrotask(() => {
        this.#i && (this.#e.$publishTestRunProfile(this.#i), this.#i = void 0);
      });
    }
    #e;
    #a;
    #t;
    #i;
    #l;
    get label() {
      return this._label;
    }
    set label(e) {
      e !== this._label && (this._label = e, AT(this, this.#e, this.#i, {
        label: e
      }));
    }
    get supportsContinuousRun() {
      return this._supportsContinuousRun;
    }
    set supportsContinuousRun(e) {
      e !== this._supportsContinuousRun && (this._supportsContinuousRun = e, AT(this, this.#e, this.#i, {
        supportsContinuousRun: e
      }));
    }
    get isDefault() {
      return this.#a.has(this.profileId);
    }
    set isDefault(e) {
      e !== this.isDefault && (e ? this.#a.add(this.profileId) : this.#a.delete(this.profileId), AT(this, this.#e, this.#i, {
        isDefault: e
      }));
    }
    get tag() {
      return this._tag;
    }
    set tag(e) {
      e?.id !== this._tag?.id && (this._tag = e, AT(this, this.#e, this.#i, {
        tag: e ? rs.namespace(this.controllerId, e.id) : null
      }));
    }
    get configureHandler() {
      return this._configureHandler;
    }
    set configureHandler(e) {
      e !== this._configureHandler && (this._configureHandler = e, AT(this, this.#e, this.#i, {
        hasConfigurationHandler: !!e
      }));
    }
    get onDidChangeDefault() {
      return De.chain(this.#t, e => e.map(n => n.get(this.controllerId)?.get(this.profileId)).filter(Ol));
    }
    dispose() {
      this.#l?.delete(this.profileId) && (this.#l = void 0, this.#e.$removeTestProfile(this.controllerId, this.profileId)), this.#i = void 0;
    }
  };
function Yxe(e, n) {
  for (let a = 0; a < e.path.length; a++) {
    const r = n.find(s => s.id === e.path[a]);
    if (!r) return;
    if (a === e.path.length - 1) return r;
    n = r.children;
  }
}
T(), T(), T();
var Fkt = _e("configurationResolverService"),
  Bn = (e => (e.Unknown = "unknown", e.Env = "env", e.Config = "config", e.Command = "command", e.Input = "input", e.ExtensionInstallFolder = "extensionInstallFolder", e.WorkspaceFolder = "workspaceFolder", e.Cwd = "cwd", e.WorkspaceFolderBasename = "workspaceFolderBasename", e.UserHome = "userHome", e.LineNumber = "lineNumber", e.ColumnNumber = "columnNumber", e.SelectedText = "selectedText", e.File = "file", e.FileWorkspaceFolder = "fileWorkspaceFolder", e.FileWorkspaceFolderBasename = "fileWorkspaceFolderBasename", e.RelativeFile = "relativeFile", e.RelativeFileDirname = "relativeFileDirname", e.FileDirname = "fileDirname", e.FileExtname = "fileExtname", e.FileBasename = "fileBasename", e.FileBasenameNoExtension = "fileBasenameNoExtension", e.FileDirnameBasename = "fileDirnameBasename", e.ExecPath = "execPath", e.ExecInstallFolder = "execInstallFolder", e.PathSeparator = "pathSeparator", e.PathSeparatorAlias = "/", e))(Bn || {}),
  jxe = Object.values(Bn).filter(e => typeof e == "string"),
  Pt = class extends zr {
    constructor(e, n) {
      super(n), this.variable = e;
    }
  };
T();
var tW = class w2 {
  constructor(n) {
    this.locations = new Map(), typeof n == "string" ? (this.stringRoot = !0, this.root = {
      value: n
    }) : (this.stringRoot = !1, this.root = structuredClone(n));
  }
  static parse(n) {
    if (n instanceof w2) return n;
    const a = new w2(n);
    return a.applyPlatformSpecificKeys(), a.parseObject(a.root), a;
  }
  applyPlatformSpecificKeys() {
    const n = this.root,
      a = _n ? "windows" : Ia ? "osx" : oa ? "linux" : void 0;
    a === void 0 || !n || typeof n != "object" || !n.hasOwnProperty(a) || (Object.keys(n[a]).forEach(r => n[r] = n[a][r]), delete n.windows, delete n.osx, delete n.linux);
  }
  parseVariable(n, a) {
    if (n[a] !== "$" || n[a + 1] !== "{") return;
    let r = a + 2,
      s = 1;
    for (; r < n.length;) {
      if (n[r] === "{") s++;else if (n[r] === "}" && (s--, s === 0)) break;
      r++;
    }
    if (s !== 0) return;
    const o = n.slice(a, r + 1),
      i = n.substring(a + 2, r),
      l = i.indexOf(":");
    return l === -1 ? {
      replacement: {
        id: o,
        name: i,
        inner: i
      },
      end: r
    } : {
      replacement: {
        id: o,
        inner: i,
        name: i.slice(0, l),
        arg: i.slice(l + 1)
      },
      end: r
    };
  }
  parseObject(n) {
    if (!(typeof n != "object" || n === null)) {
      if (Array.isArray(n)) {
        for (let a = 0; a < n.length; a++) {
          const r = n[a];
          typeof r == "string" ? this.parseString(n, a, r) : this.parseObject(r);
        }
        return;
      }
      for (const [a, r] of Object.entries(n)) typeof r == "string" ? this.parseString(n, a, r) : this.parseObject(r);
    }
  }
  parseString(n, a, r) {
    let s = 0;
    for (; s < r.length;) {
      const o = r.indexOf("${", s);
      if (o === -1) break;
      const i = this.parseVariable(r, o);
      if (i) {
        const l = this.locations.get(i.replacement.id) || {
          locations: [],
          replacement: i.replacement
        };
        l.locations.push({
          object: n,
          propertyName: a
        }), this.locations.set(i.replacement.id, l), s = i.end + 1;
      } else s = o + 2;
    }
  }
  unresolved() {
    return Yr.map(Yr.filter(this.locations.values(), n => n.resolved === void 0), n => n.replacement);
  }
  resolved() {
    return Yr.map(Yr.filter(this.locations.values(), n => !!n.resolved), n => [n.replacement, n.resolved]);
  }
  resolve(n, a) {
    typeof a != "object" && (a = {
      value: String(a)
    });
    const r = this.locations.get(n.id);
    if (r) {
      if (a.value !== void 0) for (const {
        object: s,
        propertyName: o
      } of r.locations || []) {
        const i = s[o].replaceAll(n.id, a.value);
        s[o] = i;
      }
      r.resolved = a;
    }
  }
  toObject() {
    return this.stringRoot ? this.root.value : this.root;
  }
};
tW.VARIABLE_LHS = "${";