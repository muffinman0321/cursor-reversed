var IExtHostDocumentsAndEditors = createDecorator("IExtHostDocumentsAndEditors"),
  followupCounter = 0,
  testResultInternalIDs = new WeakMap(),
  IExtHostTesting = createDecorator("IExtHostTesting"),
  ExtHostTesting = class extends Disposable {
    constructor(e, a, n, t) {
      super(), this.logService = a, this.commands = n, this.editors = t, this.resultsChangedEmitter = this._register(new Emitter()), this.controllers = new Map(), this.defaultProfilesChangedEmitter = this._register(new Emitter()), this.followupProviders = new Set(), this.testFollowups = new Map(), this.onResultsChanged = this.resultsChangedEmitter.event, this.results = [], this.proxy = e.getProxy(MainContext.MainThreadTesting), this.observer = new TestObservers(this.proxy), this.runTracker = new TestRunCoordinator(this.proxy, a), n.registerArgumentProcessor({
        processArgument: s => {
          switch (s?.$mid) {
            case MarshalledId.TestItemContext:
              {
                const r = s,
                  o = r.tests[r.tests.length - 1].item.extId;
                return this.controllers.get(TestId.root(o))?.collection.tree.get(o)?.actual ?? toItemFromContext(s);
              }
            case MarshalledId.TestMessageMenuArgs:
              {
                const {
                    test: r,
                    message: o
                  } = s,
                  i = r.item.extId;
                return {
                  test: this.controllers.get(TestId.root(i))?.collection.tree.get(i)?.actual ?? toItemFromContext({
                    $mid: MarshalledId.TestItemContext,
                    tests: [r]
                  }),
                  message: TestMessage2.to(o)
                };
              }
            default:
              return s;
          }
        }
      }), n.registerCommand(!1, "testing.getExplorerSelection", async () => {
        const s = await n.executeCommand("_testing.getExplorerSelection"),
          r = o => {
            const i = this.controllers.get(TestId.root(o));
            if (i) return TestId.isRoot(o) ? i.controller : i.collection.tree.get(o)?.actual;
          };
        return {
          include: s?.include.map(r).filter(isDefined) || [],
          exclude: s?.exclude.map(r).filter(isDefined) || []
        };
      });
    }
    createTestController(e, a, n, t) {
      if (this.controllers.has(a)) throw new Error(`Attempt to insert a duplicate controller with ID "${a}"`);
      const s = new DisposableStore(),
        r = s.add(new ExtHostTestItemCollection(a, n, this.editors));
      r.root.label = n;
      const o = new Map(),
        i = new Set(),
        l = this.proxy,
        m = () => {
          let u = 0;
          t && (u |= 2);
          const _ = c.relatedCodeProvider;
          return _ && (_?.provideRelatedTests && (u |= 8), _?.provideRelatedCode && (u |= 4)), u;
        },
        d = {
          items: r.root.children,
          get label() {
            return n;
          },
          set label(u) {
            n = u, r.root.label = u, l.$updateController(a, {
              label: n
            });
          },
          get refreshHandler() {
            return t;
          },
          set refreshHandler(u) {
            t = u, l.$updateController(a, {
              capabilities: m()
            });
          },
          get id() {
            return a;
          },
          get relatedCodeProvider() {
            return c.relatedCodeProvider;
          },
          set relatedCodeProvider(u) {
            checkProposedApiEnabled(e, "testRelatedCode"), c.relatedCodeProvider = u, l.$updateController(a, {
              capabilities: m()
            });
          },
          createRunProfile: (u, _, T, v, g, h) => {
            let S = hash(u);
            for (; o.has(S);) S++;
            return new TestRunProfileImpl(this.proxy, o, i, this.defaultProfilesChangedEmitter.event, a, S, u, _, T, v, g, h);
          },
          createTestItem(u, _, T) {
            return new TestItemImpl(a, u, _, T);
          },
          createTestRun: (u, _, T = !0) => this.runTracker.createTestRun(e, a, r, u, _, T),
          invalidateTestResults: u => {
            if (u === void 0) this.proxy.$markTestRetired(void 0);else {
              const _ = u instanceof Array ? u : [u];
              this.proxy.$markTestRetired(_.map(T => TestId.fromExtHostTestItem(T, a).toString()));
            }
          },
          set resolveHandler(u) {
            r.resolveHandler = u;
          },
          get resolveHandler() {
            return r.resolveHandler;
          },
          dispose: () => {
            s.dispose();
          }
        },
        c = {
          controller: d,
          collection: r,
          profiles: o,
          extension: e,
          activeProfiles: i
        };
      return l.$registerTestController(a, n, m()), s.add(toDisposable(() => l.$unregisterTestController(a))), this.controllers.set(a, c), s.add(toDisposable(() => this.controllers.delete(a))), s.add(r.onDidGenerateDiff(u => l.$publishDiff(a, u.map(TestsDiffOp.serialize)))), d;
    }
    createTestObserver() {
      return this.observer.checkout();
    }
    async runTests(e, a = CancellationToken.None) {
      const n = tryGetProfileFromTestRunReq(e);
      if (!n) throw new Error("The request passed to `vscode.test.runTests` must include a profile");
      const t = this.controllers.get(n.controllerId);
      if (!t) throw new Error("Controller not found");
      await this.proxy.$runTests({
        preserveFocus: e.preserveFocus ?? !0,
        group: TestRunProfileKind2.from(n.kind),
        targets: [{
          testIds: e.include?.map(s => TestId.fromExtHostTestItem(s, t.collection.root.id).toString()) ?? [t.collection.root.id],
          profileId: n.profileId,
          controllerId: n.controllerId
        }],
        exclude: e.exclude?.map(s => s.id)
      }, a);
    }
    registerTestFollowupProvider(e) {
      return this.followupProviders.add(e), {
        dispose: () => {
          this.followupProviders.delete(e);
        }
      };
    }
    async $getTestsRelatedToCode(e, a, n) {
      const t = this.editors.getDocument(URI.revive(e));
      if (!t) return [];
      const s = Position3.to(a),
        r = [];
      return await Promise.all([...this.controllers.values()].map(async o => {
        let i;
        try {
          i = await o.relatedCodeProvider?.provideRelatedTests?.(t.document, s, n);
        } catch (l) {
          n.isCancellationRequested || this.logService.warn(`Error thrown while providing related tests for ${o.controller.label}`, l);
        }
        if (i) {
          for (const l of i) r.push(TestId.fromExtHostTestItem(l, o.controller.id).toString());
          o.collection.flushDiff();
        }
      })), r;
    }
    async $getCodeRelatedToTest(e, a) {
      const n = this.controllers.get(TestId.root(e));
      if (!n) return [];
      const t = n.collection.tree.get(e);
      return t ? (await n.relatedCodeProvider?.provideRelatedCode?.(t.actual, a))?.map(location.from) ?? [] : [];
    }
    $syncTests() {
      for (const {
        collection: e
      } of this.controllers.values()) e.flushDiff();
      return Promise.resolve();
    }
    async $getCoverageDetails(e, a, n) {
      return (await this.runTracker.getCoverageDetails(e, a, n))?.map(TestCoverage.fromDetails);
    }
    async $disposeRun(e) {
      this.runTracker.disposeTestRun(e);
    }
    $configureRunProfile(e, a) {
      this.controllers.get(e)?.profiles.get(a)?.configureHandler?.();
    }
    $setDefaultRunProfiles(e) {
      const a = new Map();
      for (const [n, t] of Object.entries(e)) {
        const s = this.controllers.get(n);
        if (!s) continue;
        const r = new Map(),
          o = t.filter(l => !s.activeProfiles.has(l)),
          i = [...s.activeProfiles].filter(l => !t.includes(l));
        for (const l of o) r.set(l, !0), s.activeProfiles.add(l);
        for (const l of i) r.set(l, !1), s.activeProfiles.delete(l);
        r.size && a.set(n, r);
      }
      this.defaultProfilesChangedEmitter.fire(a);
    }
    async $refreshTests(e, a) {
      await this.controllers.get(e)?.controller.refreshHandler?.(a);
    }
    $publishTestResults(e) {
      this.results = Object.freeze(e.map(a => {
        const n = TestResults.to(a),
          t = a.tasks.findIndex(s => s.hasCoverage);
        return t !== -1 && (n.getDetailedCoverage = (s, r = CancellationToken.None) => this.proxy.$getCoverageDetails(a.id, t, s, r).then(o => o.map(TestCoverage.to))), testResultInternalIDs.set(n, a.id), n;
      }).concat(this.results).sort((a, n) => n.completedAt - a.completedAt).slice(0, 32)), this.resultsChangedEmitter.fire();
    }
    async $expandTest(e, a) {
      const n = this.controllers.get(TestId.fromString(e).controllerId)?.collection;
      n && (await n.expand(e, a < 0 ? 1 / 0 : a), n.flushDiff());
    }
    $acceptDiff(e) {
      this.observer.applyDiff(e.map(a => TestsDiffOp.deserialize({
        asCanonicalUri: n => n
      }, a)));
    }
    async $runControllerTests(e, a) {
      return Promise.all(e.map(n => this.runControllerTestRequest(n, !1, a)));
    }
    async $startContinuousRun(e, a) {
      const n = new CancellationTokenSource(a),
        t = await Promise.all(e.map(s => this.runControllerTestRequest(s, !0, n.token)));
      return !a.isCancellationRequested && !t.some(s => s.error) && (await new Promise(s => a.onCancellationRequested(s))), n.dispose(!0), t;
    }
    async $provideTestFollowups(e, a) {
      const n = this.results.find(r => testResultInternalIDs.get(r) === e.resultId),
        t = n && findTestInResultSnapshot(TestId.fromString(e.extId), n?.results);
      if (!t) return [];
      let s = [];
      return await Promise.all([...this.followupProviders].map(async r => {
        try {
          const o = await r.provideFollowup(n, t, e.taskIndex, e.messageIndex, a);
          o && (s = s.concat(o));
        } catch (o) {
          this.logService.error("Error thrown while providing followup for test message", o);
        }
      })), a.isCancellationRequested ? [] : s.map(r => {
        const o = followupCounter++;
        return this.testFollowups.set(o, r), {
          title: r.title,
          id: o
        };
      });
    }
    $disposeTestFollowups(e) {
      for (const a of e) this.testFollowups.delete(a);
    }
    $executeTestFollowup(e) {
      const a = this.testFollowups.get(e);
      return a ? this.commands.executeCommand(a.command, ...(a.arguments || [])) : Promise.resolve();
    }
    $cancelExtensionTestRun(e, a) {
      e === void 0 ? this.runTracker.cancelAllRuns() : this.runTracker.cancelRunById(e, a);
    }
    getMetadataForRun(e) {
      for (const a of this.runTracker.trackers) {
        const n = a.getTaskIdForRun(e);
        if (n) return {
          taskId: n,
          runId: a.id
        };
      }
    }
    async runControllerTestRequest(e, a, n) {
      const t = this.controllers.get(e.controllerId);
      if (!t) return {};
      const {
          collection: s,
          profiles: r,
          extension: o
        } = t,
        i = r.get(e.profileId);
      if (!i) return {};
      const l = e.testIds.map(u => s.tree.get(u)).filter(isDefined),
        m = e.excludeExtIds.map(u => t.collection.tree.get(u)).filter(isDefined).filter(u => l.some(_ => _.fullId.compare(u.fullId) === 2));
      if (!l.length) return {};
      const d = new TestRunRequest(l.some(u => u.actual instanceof TestItemRootImpl) ? void 0 : l.map(u => u.actual), m.map(u => u.actual), i, a),
        c = isStartControllerTests(e) && this.runTracker.prepareForMainThreadTestRun(o, d, TestRunDto.fromInternal(e, t.collection), i, n);
      try {
        return await i.runHandler(d, n), {};
      } catch (u) {
        return {
          error: String(u)
        };
      } finally {
        c && c.hasRunningTasks && !n.isCancellationRequested && (await Event2.toPromise(c.onEnd));
      }
    }
  };
ExtHostTesting = __decorate([__param(0, IExtHostRpcService), __param(1, ILogService), __param(2, IExtHostCommands), __param(3, IExtHostDocumentsAndEditors)], ExtHostTesting);
var RUN_CANCEL_DEADLINE = 1e4,
  TestRunTracker = class extends Disposable {
    constructor(e, a, n, t, s, r) {
      super(), this.dto = e, this.proxy = a, this.logService = n, this.profile = t, this.extension = s, this.state = 0, this.running = 0, this.tasks = new Map(), this.sharedTestIds = new Set(), this.endEmitter = this._register(new Emitter()), this.publishedCoverage = new Map(), this.onEnd = this.endEmitter.event, this.cts = this._register(new CancellationTokenSource(r));
      const o = this._register(new RunOnceScheduler(() => this.forciblyEndTasks(), RUN_CANCEL_DEADLINE));
      this._register(this.cts.token.onCancellationRequested(() => o.schedule()));
      const i = new Emitter();
      this.onDidDispose = i.event, this._register(toDisposable(() => {
        i.fire(), i.dispose();
      }));
    }
    get hasRunningTasks() {
      return this.running > 0;
    }
    get id() {
      return this.dto.id;
    }
    getTaskIdForRun(e) {
      for (const [a, {
        run: n
      }] of this.tasks) if (n === e) return a;
    }
    cancel(e) {
      e ? this.tasks.get(e)?.cts.cancel() : this.state === 0 ? (this.cts.cancel(), this.state = 1) : this.state === 1 && this.forciblyEndTasks();
    }
    async getCoverageDetails(e, a, n) {
      const [, t] = TestId.fromString(e).path,
        s = this.publishedCoverage.get(e);
      if (!s) return [];
      const {
          report: r,
          extIds: o
        } = s,
        i = this.tasks.get(t);
      if (!i) throw new Error("unreachable: run task was not found");
      let l;
      if (a && r instanceof FileCoverage) {
        const d = o.indexOf(a);
        if (d === -1) return [];
        l = r.includesTests[d];
      }
      return (await (l ? this.profile?.loadDetailedCoverageForTest?.(i.run, r, l, n) : this.profile?.loadDetailedCoverage?.(i.run, r, n))) ?? [];
    }
    createRun(e) {
      const a = this.dto.id,
        n = this.dto.controllerId,
        t = generateUuid(),
        s = m => (d, ...c) => {
          if (o) {
            this.logService.warn(`Setting the state of test "${d.id}" is a no-op after the run ends.`);
            return;
          }
          this.ensureTestIsKnown(d), m(d, ...c);
        },
        r = (m, d) => {
          const c = d instanceof Array ? d.map(TestMessage2.from) : [TestMessage2.from(d)];
          if (m.uri && m.range) {
            const u = {
              range: Range3.from(m.range),
              uri: m.uri
            };
            for (const _ of c) _.location = _.location || u;
          }
          this.proxy.$appendTestMessagesInRun(a, t, TestId.fromExtHostTestItem(m, n).toString(), c);
        };
      let o = !1;
      const i = this._register(new CancellationTokenSource(this.cts.token)),
        l = {
          isPersisted: this.dto.isPersisted,
          token: i.token,
          name: e,
          onDidDispose: this.onDidDispose,
          addCoverage: m => {
            if (o) return;
            const d = m instanceof FileCoverage ? m.includesTests : [];
            if (d.length) for (const _ of d) this.ensureTestIsKnown(_);
            const c = m.uri.toString(),
              u = new TestId([a, t, c]).toString();
            this.publishedCoverage.set(u, {
              report: m,
              extIds: d.map(_ => TestId.fromExtHostTestItem(_, n).toString())
            }), this.proxy.$appendCoverage(a, t, TestCoverage.fromFile(n, u, m));
          },
          enqueued: s(m => {
            this.proxy.$updateTestStateInRun(a, t, TestId.fromExtHostTestItem(m, n).toString(), 1);
          }),
          skipped: s(m => {
            this.proxy.$updateTestStateInRun(a, t, TestId.fromExtHostTestItem(m, n).toString(), 5);
          }),
          started: s(m => {
            this.proxy.$updateTestStateInRun(a, t, TestId.fromExtHostTestItem(m, n).toString(), 2);
          }),
          errored: s((m, d, c) => {
            r(m, d), this.proxy.$updateTestStateInRun(a, t, TestId.fromExtHostTestItem(m, n).toString(), 6, c);
          }),
          failed: s((m, d, c) => {
            r(m, d), this.proxy.$updateTestStateInRun(a, t, TestId.fromExtHostTestItem(m, n).toString(), 4, c);
          }),
          passed: s((m, d) => {
            this.proxy.$updateTestStateInRun(a, t, TestId.fromExtHostTestItem(m, this.dto.controllerId).toString(), 3, d);
          }),
          appendOutput: (m, d, c) => {
            o || (c && this.ensureTestIsKnown(c), this.proxy.$appendOutputToRun(a, t, VSBuffer.fromString(m), d && location.from(d), c && TestId.fromExtHostTestItem(c, n).toString()));
          },
          end: () => {
            o || (o = !0, this.proxy.$finishedTestRunTask(a, t), --this.running || this.markEnded());
          }
        };
      return this.running++, this.tasks.set(t, {
        run: l,
        cts: i
      }), this.proxy.$startedTestRunTask(a, {
        id: t,
        ctrlId: this.dto.controllerId,
        name: e || this.extension.displayName || this.extension.identifier.value,
        running: !0
      }), l;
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
      if (!(e instanceof TestItemImpl)) throw new InvalidTestItemError(e.id);
      if (this.sharedTestIds.has(TestId.fromExtHostTestItem(e, this.dto.controllerId).toString())) return;
      const a = [],
        n = this.dto.colllection.root;
      for (;;) {
        const t = TestItem.from(e);
        if (a.unshift(t), this.sharedTestIds.has(t.extId) || (this.sharedTestIds.add(t.extId), e === n)) break;
        e = e.parent || n;
      }
      this.proxy.$addTestsToRun(this.dto.controllerId, this.dto.id, a);
    }
    dispose() {
      this.markEnded(), super.dispose();
    }
  },
  TestRunCoordinator = class {
    constructor(e, a) {
      this.proxy = e, this.logService = a, this.tracked = new Map(), this.trackedById = new Map();
    }
    get trackers() {
      return this.tracked.values();
    }
    getCoverageDetails(e, a, n) {
      const t = TestId.root(e);
      return this.trackedById.get(t)?.getCoverageDetails(e, a, n) || [];
    }
    disposeTestRun(e) {
      this.trackedById.get(e)?.dispose(), this.trackedById.delete(e);
      for (const [a, {
        id: n
      }] of this.tracked) n === e && this.tracked.delete(a);
    }
    prepareForMainThreadTestRun(e, a, n, t, s) {
      return this.getTracker(a, n, t, e, s);
    }
    cancelRunById(e, a) {
      this.trackedById.get(e)?.cancel(a);
    }
    cancelAllRuns() {
      for (const e of this.tracked.values()) e.cancel();
    }
    createTestRun(e, a, n, t, s, r) {
      const o = this.tracked.get(t);
      if (o) return o.createRun(s);
      const i = TestRunDto.fromPublic(a, n, t, r),
        l = tryGetProfileFromTestRunReq(t);
      this.proxy.$startedExtensionTestRun({
        controllerId: a,
        continuous: !!t.continuous,
        profile: l && {
          group: TestRunProfileKind2.from(l.kind),
          id: l.profileId
        },
        exclude: t.exclude?.map(d => TestId.fromExtHostTestItem(d, n.root.id).toString()) ?? [],
        id: i.id,
        include: t.include?.map(d => TestId.fromExtHostTestItem(d, n.root.id).toString()) ?? [n.root.id],
        preserveFocus: t.preserveFocus ?? !0,
        persist: r
      });
      const m = this.getTracker(t, i, t.profile, e);
      return Event2.once(m.onEnd)(() => {
        this.proxy.$finishedExtensionTestRun(i.id);
      }), m.createRun(s);
    }
    getTracker(e, a, n, t, s) {
      const r = new TestRunTracker(a, this.proxy, this.logService, n, t, s);
      return this.tracked.set(e, r), this.trackedById.set(r.id, r), r;
    }
  },
  tryGetProfileFromTestRunReq = e => {
    if (e.profile) {
      if (!(e.profile instanceof TestRunProfileImpl)) throw new Error("TestRunRequest.profile is not an instance created from TestController.createRunProfile");
      return e.profile;
    }
  },
  TestRunDto = class ht {
    constructor(a, n, t, s) {
      this.controllerId = a, this.id = n, this.isPersisted = t, this.colllection = s;
    }
    static fromPublic(a, n, t, s) {
      return new ht(a, generateUuid(), s, n);
    }
    static fromInternal(a, n) {
      return new ht(a.controllerId, a.runId, !0, n);
    }
  },
  MirroredChangeCollector = class {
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
      Object.assign(e.revived, TestItem.toPlain(e.item)), this.added.has(e) || this.updated.add(e);
    }
    remove(e) {
      if (this.added.has(e)) {
        this.added.delete(e);
        return;
      }
      this.updated.delete(e);
      const a = TestId.parentId(e.item.extId);
      if (a && this.alreadyRemoved.has(a.toString())) {
        this.alreadyRemoved.add(e.item.extId);
        return;
      }
      this.removed.add(e);
    }
    getChangeEvent() {
      const {
        added: e,
        updated: a,
        removed: n
      } = this;
      return {
        get added() {
          return [...e].map(t => t.revived);
        },
        get updated() {
          return [...a].map(t => t.revived);
        },
        get removed() {
          return [...n].map(t => t.revived);
        }
      };
    }
    complete() {
      this.isEmpty || this.emitter.fire(this.getChangeEvent());
    }
  },
  MirroredTestCollection = class extends AbstractIncrementalTestCollection {
    constructor() {
      super(...arguments), this.changeEmitter = new Emitter(), this.onDidChangeTests = this.changeEmitter.event;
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
    createItem(e, a) {
      return {
        ...e,
        revived: TestItem.toPlain(e.item),
        depth: a ? a.depth + 1 : 0,
        children: new Set()
      };
    }
    createChangeCollector() {
      return new MirroredChangeCollector(this.changeEmitter);
    }
  },
  TestObservers = class {
    constructor(e) {
      this.proxy = e;
    }
    checkout() {
      this.current || (this.current = this.createObserverData());
      const e = this.current;
      e.observers++;
      const a = new DisposableStore(),
        n = a.add(new Relay());
      return n.input = e.tests.onDidChangeTests, {
        onDidChangeTest: n.event,
        get tests() {
          return [...e.tests.rootTests].map(t => t.revived);
        },
        dispose: createSingleCallFunction(() => {
          a.dispose(), --e.observers === 0 && (this.proxy.$unsubscribeFromDiffs(), this.current = void 0);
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
      const e = new MirroredTestCollection({
        asCanonicalUri: a => a
      });
      return this.proxy.$subscribeToDiffs(), {
        observers: 0,
        tests: e
      };
    }
  },
  updateProfile = (e, a, n, t) => {
    n ? Object.assign(n, t) : a.$updateTestRunConfig(e.controllerId, e.profileId, t);
  },
  TestRunProfileImpl = class extends TestRunProfileBase {
    constructor(e, a, n, t, s, r, o, i, l, m = !1, d = void 0, c = !1) {
      super(s, r, i), this._label = o, this.runHandler = l, this._tag = d, this._supportsContinuousRun = c, this.#e = e, this.#r = a, this.#a = n, this.#n = t, a.set(r, this);
      const u = TestRunProfileKind2.from(i);
      m && n.add(r), this.#t = {
        profileId: r,
        controllerId: s,
        tag: d ? TestTag2.namespace(this.controllerId, d.id) : null,
        label: o,
        group: u,
        isDefault: m,
        hasConfigurationHandler: !1,
        supportsContinuousRun: c
      }, queueMicrotask(() => {
        this.#t && (this.#e.$publishTestRunProfile(this.#t), this.#t = void 0);
      });
    }
    #e;
    #a;
    #n;
    #t;
    #r;
    get label() {
      return this._label;
    }
    set label(e) {
      e !== this._label && (this._label = e, updateProfile(this, this.#e, this.#t, {
        label: e
      }));
    }
    get supportsContinuousRun() {
      return this._supportsContinuousRun;
    }
    set supportsContinuousRun(e) {
      e !== this._supportsContinuousRun && (this._supportsContinuousRun = e, updateProfile(this, this.#e, this.#t, {
        supportsContinuousRun: e
      }));
    }
    get isDefault() {
      return this.#a.has(this.profileId);
    }
    set isDefault(e) {
      e !== this.isDefault && (e ? this.#a.add(this.profileId) : this.#a.delete(this.profileId), updateProfile(this, this.#e, this.#t, {
        isDefault: e
      }));
    }
    get tag() {
      return this._tag;
    }
    set tag(e) {
      e?.id !== this._tag?.id && (this._tag = e, updateProfile(this, this.#e, this.#t, {
        tag: e ? TestTag2.namespace(this.controllerId, e.id) : null
      }));
    }
    get configureHandler() {
      return this._configureHandler;
    }
    set configureHandler(e) {
      e !== this._configureHandler && (this._configureHandler = e, updateProfile(this, this.#e, this.#t, {
        hasConfigurationHandler: !!e
      }));
    }
    get onDidChangeDefault() {
      return Event2.chain(this.#n, e => e.map(a => a.get(this.controllerId)?.get(this.profileId)).filter(isDefined));
    }
    dispose() {
      this.#r?.delete(this.profileId) && (this.#r = void 0, this.#e.$removeTestProfile(this.controllerId, this.profileId)), this.#t = void 0;
    }
  };
function findTestInResultSnapshot(e, a) {
  for (let n = 0; n < e.path.length; n++) {
    const t = a.find(s => s.id === e.path[n]);
    if (!t) return;
    if (n === e.path.length - 1) return t;
    a = t.children;
  }
}
var IConfigurationResolverService = createDecorator("configurationResolverService"),
  VariableKind = (e => (e.Unknown = "unknown", e.Env = "env", e.Config = "config", e.Command = "command", e.Input = "input", e.ExtensionInstallFolder = "extensionInstallFolder", e.WorkspaceFolder = "workspaceFolder", e.Cwd = "cwd", e.WorkspaceFolderBasename = "workspaceFolderBasename", e.UserHome = "userHome", e.LineNumber = "lineNumber", e.ColumnNumber = "columnNumber", e.SelectedText = "selectedText", e.File = "file", e.FileWorkspaceFolder = "fileWorkspaceFolder", e.FileWorkspaceFolderBasename = "fileWorkspaceFolderBasename", e.RelativeFile = "relativeFile", e.RelativeFileDirname = "relativeFileDirname", e.FileDirname = "fileDirname", e.FileExtname = "fileExtname", e.FileBasename = "fileBasename", e.FileBasenameNoExtension = "fileBasenameNoExtension", e.FileDirnameBasename = "fileDirnameBasename", e.ExecPath = "execPath", e.ExecInstallFolder = "execInstallFolder", e.PathSeparator = "pathSeparator", e.PathSeparatorAlias = "/", e))(VariableKind || {}),
  allVariableKinds = Object.values(VariableKind).filter(e => typeof e == "string"),
  VariableError = class extends ErrorNoTelemetry {
    constructor(e, a) {
      super(a), this.variable = e;
    }
  },
  _ConfigurationResolverExpression = class Et {
    constructor(a) {
      this.locations = new Map(), typeof a == "string" ? (this.stringRoot = !0, this.root = {
        value: a
      }) : (this.stringRoot = !1, this.root = structuredClone(a));
    }
    static parse(a) {
      if (a instanceof Et) return a;
      const n = new Et(a);
      return n.applyPlatformSpecificKeys(), n.parseObject(n.root), n;
    }
    applyPlatformSpecificKeys() {
      const a = this.root,
        n = isWindows ? "windows" : isMacintosh ? "osx" : isLinux ? "linux" : void 0;
      n === void 0 || !a || typeof a != "object" || !a.hasOwnProperty(n) || (Object.keys(a[n]).forEach(t => a[t] = a[n][t]), delete a.windows, delete a.osx, delete a.linux);
    }
    parseVariable(a, n) {
      if (a[n] !== "$" || a[n + 1] !== "{") return;
      let t = n + 2,
        s = 1;
      for (; t < a.length;) {
        if (a[t] === "{") s++;else if (a[t] === "}" && (s--, s === 0)) break;
        t++;
      }
      if (s !== 0) return;
      const r = a.slice(n, t + 1),
        o = a.substring(n + 2, t),
        i = o.indexOf(":");
      return i === -1 ? {
        replacement: {
          id: r,
          name: o,
          inner: o
        },
        end: t
      } : {
        replacement: {
          id: r,
          inner: o,
          name: o.slice(0, i),
          arg: o.slice(i + 1)
        },
        end: t
      };
    }
    parseObject(a) {
      if (!(typeof a != "object" || a === null)) {
        if (Array.isArray(a)) {
          for (let n = 0; n < a.length; n++) {
            const t = a[n];
            typeof t == "string" ? this.parseString(a, n, t) : this.parseObject(t);
          }
          return;
        }
        for (const [n, t] of Object.entries(a)) typeof t == "string" ? this.parseString(a, n, t) : this.parseObject(t);
      }
    }
    parseString(a, n, t) {
      let s = 0;
      for (; s < t.length;) {
        const r = t.indexOf("${", s);
        if (r === -1) break;
        const o = this.parseVariable(t, r);
        if (o) {
          const i = this.locations.get(o.replacement.id) || {
            locations: [],
            replacement: o.replacement
          };
          i.locations.push({
            object: a,
            propertyName: n
          }), this.locations.set(o.replacement.id, i), s = o.end + 1;
        } else s = r + 2;
      }
    }
    unresolved() {
      return Iterable.map(Iterable.filter(this.locations.values(), a => a.resolved === void 0), a => a.replacement);
    }
    resolved() {
      return Iterable.map(Iterable.filter(this.locations.values(), a => !!a.resolved), a => [a.replacement, a.resolved]);
    }
    resolve(a, n) {
      typeof n != "object" && (n = {
        value: String(n)
      });
      const t = this.locations.get(a.id);
      if (t) {
        if (n.value !== void 0) for (const {
          object: s,
          propertyName: r
        } of t.locations || []) {
          const o = s[r].replaceAll(a.id, n.value);
          s[r] = o;
        }
        t.resolved = n;
      }
    }
    toObject() {
      return this.stringRoot ? this.root.value : this.root;
    }
  };
_ConfigurationResolverExpression.VARIABLE_LHS = "${";