var pCI = class {
    constructor(t) {
      if (this.current = Object.create(null), t) for (const e of Object.keys(t.current)) {
        const n = t.current[e];
        Array.isArray(n) ? this.current[e] = n.slice() : this.current[e] = n;
      }
    }
    start() {
      this.last = this.current, this.current = Object.create(null);
    }
    getUUID(t) {
      const e = this.last ? this.last[t] : void 0;
      let n;
      e !== void 0 && (Array.isArray(e) ? (n = e.shift(), e.length === 0 && delete this.last[t]) : (n = e, delete this.last[t])), n === void 0 && (n = xi());
      const i = this.current[t];
      if (i === void 0) this.current[t] = n;else if (Array.isArray(i)) i.push(n);else {
        const r = [i];
        r.push(n), this.current[t] = r;
      }
      return n;
    }
    finish() {
      this.last = void 0;
    }
  },
  kmt = (t => (t[t.TasksJson = 0] = "TasksJson", t[t.WorkspaceFile = 1] = "WorkspaceFile", t[t.User = 2] = "User", t))(kmt || {}),
  mCI = class {
    constructor(t, e, n, i, r) {
      this.workspaceFolder = t, this.workspace = e, this.platform = n, this.problemReporter = i, this.uuidMap = r;
    }
    run(t, e, n) {
      const i = C$n.from(t),
        r = jXi.from(t),
        s = {
          workspaceFolder: this.workspaceFolder,
          workspace: this.workspace,
          problemReporter: this.problemReporter,
          uuidMap: this.uuidMap,
          namedProblemMatchers: {},
          engine: i,
          schemaVersion: r,
          platform: this.platform,
          taskLoadIssues: [],
          contextKeyService: n
        },
        o = this.createTaskRunnerConfiguration(t, s, e);
      return {
        validationStatus: this.problemReporter.status,
        custom: o.custom,
        configured: o.configured,
        engine: i
      };
    }
    createTaskRunnerConfiguration(t, e, n) {
      const i = JZc.from(t, e);
      if (this.problemReporter.status.isFatal()) return {
        custom: [],
        configured: []
      };
      e.namedProblemMatchers = S$n.namedFrom(t.declares, e);
      let r, s;
      if (t.windows && e.platform === EC.Windows ? (r = hon.from(t.windows.tasks, i, e, n).custom, s = t.windows.tasks) : t.osx && e.platform === EC.Mac ? (r = hon.from(t.osx.tasks, i, e, n).custom, s = t.osx.tasks) : t.linux && e.platform === EC.Linux && (r = hon.from(t.linux.tasks, i, e, n).custom, s = t.linux.tasks), e.schemaVersion === vye.V2_0_0 && r && r.length > 0 && s && s.length > 0) {
        const a = [];
        for (const l of s) a.push(JSON.stringify(l, null, 4));
        e.problemReporter.error(D(10171, null, a.join(`
`)));
      }
      let o = {
        custom: [],
        configured: []
      };
      if (t.tasks && (o = hon.from(t.tasks, i, e, n)), r && (o.custom = hon.assignTasks(o.custom, r)), (!o.custom || o.custom.length === 0) && i.command && i.command.name) {
        const a = S$n.from(t.problemMatcher, e).value ?? [],
          l = t.isBackground ? !!t.isBackground : t.isWatching ? !!t.isWatching : void 0,
          c = VVe.value(i.command.name),
          u = new sx(e.uuidMap.getUUID(c), Object.assign({}, n, "workspace", {
            config: {
              index: -1,
              element: t,
              workspaceFolder: e.workspaceFolder
            }
          }), c, Nct, {
            name: void 0,
            runtime: void 0,
            presentation: void 0,
            suppressTaskName: !0
          }, !1, {
            reevaluateOnRerun: !0
          }, {
            name: c,
            identifier: c,
            group: GO.Build,
            isBackground: l,
            problemMatchers: a
          }),
          d = k$n.from(t.group);
        d !== void 0 ? u.configurationProperties.group = d : t.group === "none" && (u.configurationProperties.group = void 0), cNt.fillGlobals(u, i), cNt.fillDefaults(u, e), o.custom = [u];
      }
      return o.custom = o.custom || [], o.configured = o.configured || [], o;
    }
  },
  fCI = new Map(),
  gCI = new Map();
function qOb(t, e, n, i, r, s, o, a = !1) {
  const l = a ? gCI : fCI;
  let c = l.get(s);
  c || (l.set(s, new Map()), c = l.get(s));
  let u = c.get(t.uri.toString());
  u || (u = new pCI(), c.set(t.uri.toString(), u));
  try {
    return u.start(), new mCI(t, e, n, r, u).run(i, s, o);
  } finally {
    u.finish();
  }
}
function $Xi(t, e) {
  return cNt.createCustomTask(t, e);
}
E(), ho(), p4(), Xn(), qt(), JR(), Ve(), hu(), sp(), Gl(), Ri(), Rr(), rb(), Eo(), Lt(), oT(), vs(), Yi(), na(), Sn(), rbs(), E(), Lt(), vs(), Ve(), rb(), E(), Sn(), qt(), Ve(), oT(), ta(), Ri();
var T$n;
(t => {
  function e(n) {
    return Object.freeze({
      kind: n
    });
  }
  t.create = e;
})(T$n || (T$n = {}));
var zOb = class extends at {
    constructor(t, e, n, i) {
      super(), this.problemMatchers = t, this.markerService = e, this.modelService = n, this.modelListeners = new Pt(), this._onDidFindFirstMatch = this._register(new Ze()), this.onDidFindFirstMatch = this._onDidFindFirstMatch.event, this._onDidFindErrors = this._register(new Ze()), this.onDidFindErrors = this._onDidFindErrors.event, this._onDidRequestInvalidateLastMarker = this._register(new Ze()), this.onDidRequestInvalidateLastMarker = this._onDidRequestInvalidateLastMarker.event, this.matchers = Object.create(null), this.bufferLength = 1, t.map(r => VwI(r, i)).forEach(r => {
        const s = r.matchLength;
        s > this.bufferLength && (this.bufferLength = s);
        let o = this.matchers[s];
        o || (o = [], this.matchers[s] = o), o.push(r);
      }), this.buffer = [], this.activeMatcher = null, this._numberOfMatches = 0, this._maxMarkerSeverity = void 0, this.openModels = Object.create(null), this.applyToByOwner = new Map();
      for (const r of t) {
        const s = this.applyToByOwner.get(r.owner);
        s === void 0 ? this.applyToByOwner.set(r.owner, r.applyTo) : this.applyToByOwner.set(r.owner, this.mergeApplyTo(s, r.applyTo));
      }
      this.resourcesToClean = new Map(), this.markers = new Map(), this.deliveredMarkers = new Map(), this._register(this.modelService.onModelAdded(r => {
        this.openModels[r.uri.toString()] = !0;
      }, this, this.modelListeners)), this._register(this.modelService.onModelRemoved(r => {
        delete this.openModels[r.uri.toString()];
      }, this, this.modelListeners)), this.modelService.getModels().forEach(r => this.openModels[r.uri.toString()] = !0), this._onDidStateChange = this._register(new Ze());
    }
    get onDidStateChange() {
      return this._onDidStateChange.event;
    }
    processLine(t) {
      if (this.tail) {
        const e = this.tail;
        this.tail = e.then(() => this.processLineInternal(t));
      } else this.tail = this.processLineInternal(t);
    }
    dispose() {
      super.dispose(), this.modelListeners.dispose();
    }
    get numberOfMatches() {
      return this._numberOfMatches;
    }
    get maxMarkerSeverity() {
      return this._maxMarkerSeverity;
    }
    tryFindMarker(t) {
      let e = null;
      if (this.activeMatcher) {
        if (e = this.activeMatcher.next(t), e) return this.captureMatch(e), e;
        this.clearBuffer(), this.activeMatcher = null;
      }
      if (this.buffer.length < this.bufferLength) this.buffer.push(t);else {
        const n = this.buffer.length - 1;
        for (let i = 0; i < n; i++) this.buffer[i] = this.buffer[i + 1];
        this.buffer[n] = t;
      }
      return e = this.tryMatchers(), e && this.clearBuffer(), e;
    }
    async shouldApplyMatch(t) {
      switch (t.description.applyTo) {
        case sNe.allDocuments:
          return !0;
        case sNe.openDocuments:
          return !!this.openModels[(await t.resource).toString()];
        case sNe.closedDocuments:
          return !this.openModels[(await t.resource).toString()];
        default:
          return !0;
      }
    }
    mergeApplyTo(t, e) {
      return t === e || t === sNe.allDocuments ? t : sNe.allDocuments;
    }
    tryMatchers() {
      this.activeMatcher = null;
      const t = this.buffer.length;
      for (let e = 0; e < t; e++) {
        const n = this.matchers[t - e];
        if (n) for (const i of n) {
          const r = i.handle(this.buffer, e);
          if (r.match) return this.captureMatch(r.match), r.continue && (this.activeMatcher = i), r.match;
        }
      }
      return null;
    }
    captureMatch(t) {
      this._numberOfMatches++, (this._maxMarkerSeverity === void 0 || t.marker.severity > this._maxMarkerSeverity) && (this._maxMarkerSeverity = t.marker.severity);
    }
    clearBuffer() {
      this.buffer.length > 0 && (this.buffer = []);
    }
    recordResourcesToClean(t) {
      const e = this.getResourceSetToClean(t);
      this.markerService.read({
        owner: t
      }).forEach(n => e.set(n.resource.toString(), n.resource));
    }
    recordResourceToClean(t, e) {
      this.getResourceSetToClean(t).set(e.toString(), e);
    }
    removeResourceToClean(t, e) {
      this.resourcesToClean.get(t)?.delete(e);
    }
    getResourceSetToClean(t) {
      let e = this.resourcesToClean.get(t);
      return e || (e = new Map(), this.resourcesToClean.set(t, e)), e;
    }
    cleanAllMarkers() {
      this.resourcesToClean.forEach((t, e) => {
        this._cleanMarkers(e, t);
      }), this.resourcesToClean = new Map();
    }
    cleanMarkers(t) {
      const e = this.resourcesToClean.get(t);
      e && (this._cleanMarkers(t, e), this.resourcesToClean.delete(t));
    }
    _cleanMarkers(t, e) {
      const n = [],
        i = this.applyToByOwner.get(t);
      e.forEach((r, s) => {
        (i === sNe.allDocuments || i === sNe.openDocuments && this.openModels[s] || i === sNe.closedDocuments && !this.openModels[s]) && n.push(r);
      }), this.markerService.remove(t, n);
    }
    recordMarker(t, e, n) {
      let i = this.markers.get(e);
      i || (i = new Map(), this.markers.set(e, i));
      let r = i.get(n);
      r || (r = new Map(), i.set(n, r));
      const s = M8t.makeKeyOptionalMessage(t, !1);
      let o;
      r.has(s) ? (o = r.get(s)) !== void 0 && o.message.length < t.message.length && La && r.set(s, t) : r.set(s, t);
    }
    reportMarkers() {
      this.markers.forEach((t, e) => {
        const n = this.getDeliveredMarkersPerOwner(e);
        t.forEach((i, r) => {
          this.deliverMarkersPerOwnerAndResourceResolved(e, r, i, n);
        });
      });
    }
    deliverMarkersPerOwnerAndResource(t, e) {
      const n = this.markers.get(t);
      if (!n) return;
      const i = this.getDeliveredMarkersPerOwner(t),
        r = n.get(e);
      r && this.deliverMarkersPerOwnerAndResourceResolved(t, e, r, i);
    }
    deliverMarkersPerOwnerAndResourceResolved(t, e, n, i) {
      if (n.size !== i.get(e)) {
        const r = [];
        n.forEach(s => r.push(s)), this.markerService.changeOne(t, st.parse(e), r), i.set(e, n.size);
      }
    }
    getDeliveredMarkersPerOwner(t) {
      let e = this.deliveredMarkers.get(t);
      return e || (e = new Map(), this.deliveredMarkers.set(t, e)), e;
    }
    cleanMarkerCaches() {
      this._numberOfMatches = 0, this._maxMarkerSeverity = void 0, this.markers.clear(), this.deliveredMarkers.clear();
    }
    done() {
      this.reportMarkers(), this.cleanAllMarkers();
    }
  },
  VOb = class extends zOb {
    constructor(t, e, n, i = 0, r) {
      super(t, e, n, r), this._hasStarted = !1;
      const s = Object.create(null);
      t.forEach(o => s[o.owner] = !0), this.owners = Object.keys(s), this.owners.forEach(o => {
        this.recordResourcesToClean(o);
      });
    }
    async processLineInternal(t) {
      this._hasStarted || (this._hasStarted = !0, this._onDidStateChange.fire(T$n.create("backgroundProcessingBegins")));
      const e = this.tryFindMarker(t);
      if (!e) return;
      const n = e.description.owner,
        r = (await e.resource).toString();
      this.removeResourceToClean(n, r), (await this.shouldApplyMatch(e)) && (this.recordMarker(e.marker, n, r), (this.currentOwner !== n || this.currentResource !== r) && (this.currentOwner && this.currentResource && this.deliverMarkersPerOwnerAndResource(this.currentOwner, this.currentResource), this.currentOwner = n, this.currentResource = r));
    }
  },
  vCI = class extends zOb {
    constructor(t, e, n, i) {
      super(t, e, n, i), this.lines = [], this.beginPatterns = [], this.resetCurrentResource(), this.backgroundPatterns = [], this._activeBackgroundMatchers = new Set(), this.problemMatchers.forEach(r => {
        if (r.watching) {
          const s = xi();
          this.backgroundPatterns.push({
            key: s,
            matcher: r,
            begin: r.watching.beginsPattern,
            end: r.watching.endsPattern
          }), this.beginPatterns.push(r.watching.beginsPattern.regexp);
        }
      }), this.modelListeners.add(this.modelService.onModelRemoved(r => {
        let s = sn.debounce(this.markerService.onMarkerChanged, (o, a) => (o ?? []).concat(a), 500, !1, !0)(async o => {
          if (!o || !o.includes(r.uri) || this.markerService.read({
            resource: r.uri
          }).length !== 0) return;
          const a = Array.from(this.lines);
          for (const l of a) await this.processLineInternal(l, !1);
        });
        this._register(s), setTimeout(() => {
          if (s) {
            const o = s;
            s = void 0, o.dispose();
          }
        }, 600);
      }));
    }
    aboutToStart() {
      for (const t of this.backgroundPatterns) t.matcher.watching && t.matcher.watching.activeOnStart && (this._activeBackgroundMatchers.add(t.key), this._onDidStateChange.fire(T$n.create("backgroundProcessingBegins")), this.recordResourcesToClean(t.matcher.owner));
    }
    async processLineInternal(t, e = !0) {
      if ((await this.tryBegin(t, e)) || this.tryFinish(t, e)) return;
      e && this.lines.push(t);
      const n = this.tryFindMarker(t);
      if (!n) return;
      const i = await n.resource,
        r = n.description.owner,
        s = i.toString();
      this.removeResourceToClean(r, s), (await this.shouldApplyMatch(n)) && (this.recordMarker(n.marker, r, s), (this.currentOwner !== r || this.currentResource !== s) && (this.reportMarkersForCurrentResource(), this.currentOwner = r, this.currentResource = s));
    }
    forceDelivery() {
      this.reportMarkersForCurrentResource();
    }
    async tryBegin(t, e) {
      let n = !1;
      for (const i of this.backgroundPatterns) {
        const r = i.begin.regexp.exec(t);
        if (r) {
          if (this._activeBackgroundMatchers.has(i.key)) continue;
          this._activeBackgroundMatchers.add(i.key), n = !0, this._onDidFindFirstMatch.fire(), e && (this.lines = [], this.lines.push(t)), this._onDidStateChange.fire(T$n.create("backgroundProcessingBegins")), this.cleanMarkerCaches(), this.resetCurrentResource();
          const s = i.matcher.owner,
            o = r[i.begin.file];
          if (o) {
            const a = FXi(o, i.matcher);
            this.recordResourceToClean(s, await a);
          } else this.recordResourcesToClean(s);
        }
      }
      return n;
    }
    tryFinish(t, e) {
      let n = !1;
      for (const i of this.backgroundPatterns) if (i.end.regexp.exec(t) && (this._numberOfMatches > 0 ? this._onDidFindErrors.fire() : this._onDidRequestInvalidateLastMarker.fire(), this._activeBackgroundMatchers.has(i.key))) {
        this._activeBackgroundMatchers.delete(i.key), this.resetCurrentResource(), this._onDidStateChange.fire(T$n.create("backgroundProcessingEnds")), n = !0, e && this.lines.push(t);
        const s = i.matcher.owner;
        this.cleanMarkers(s), this.cleanMarkerCaches();
      }
      return n;
    }
    resetCurrentResource() {
      this.reportMarkersForCurrentResource(), this.currentOwner = void 0, this.currentResource = void 0;
    }
    reportMarkersForCurrentResource() {
      this.currentOwner && this.currentResource && this.deliverMarkersPerOwnerAndResource(this.currentOwner, this.currentResource);
    }
    done() {
      [...this.applyToByOwner.keys()].forEach(t => {
        this.recordResourcesToClean(t);
      }), super.done();
    }
    isWatching() {
      return this.backgroundPatterns.length > 0;
    }
  };
U9e(), $9e(), oT(), v_(), p2();
var OQe = "task_terminal_status",
  _CI = {
    id: OQe,
    icon: GJo,
    severity: Wa.Info,
    tooltip: D(9931, null)
  },
  bCI = {
    id: OQe,
    icon: yt.check,
    severity: Wa.Info,
    tooltip: D(9932, null)
  },
  yCI = {
    id: OQe,
    icon: yt.check,
    severity: Wa.Info,
    tooltip: D(9933, null)
  },
  SCI = {
    id: OQe,
    icon: yt.error,
    severity: Wa.Error,
    tooltip: D(9934, null)
  },
  kCI = {
    id: OQe,
    icon: yt.error,
    severity: Wa.Error,
    tooltip: D(9935, null)
  },
  wCI = {
    id: OQe,
    icon: yt.warning,
    severity: Wa.Warning,
    tooltip: D(9936, null)
  },
  CCI = {
    id: OQe,
    icon: yt.warning,
    severity: Wa.Warning,
    tooltip: D(9937, null)
  },
  TCI = {
    id: OQe,
    icon: yt.info,
    severity: Wa.Info,
    tooltip: D(9938, null)
  },
  ECI = {
    id: OQe,
    icon: yt.info,
    severity: Wa.Info,
    tooltip: D(9939, null)
  },
  eJc = class extends at {
    constructor(t, e) {
      super(), this._accessibilitySignalService = e, this.terminalMap = this._register(new ua()), this._register(t.onDidStateChange(n => {
        switch (n.kind) {
          case Kx.ProcessStarted:
          case Kx.Active:
            this.eventActive(n);
            break;
          case Kx.Inactive:
            this.eventInactive(n);
            break;
          case Kx.ProcessEnded:
            this.eventEnd(n);
            break;
        }
      }));
    }
    addTerminal(t, e, n) {
      const i = {
        id: OQe,
        severity: Wa.Info
      };
      e.statusList.add(i);
      const r = new Pt();
      r.add(n.onDidFindFirstMatch(() => {
        this._marker = e.registerMarker(), this._marker && r.add(this._marker);
      })), r.add(n.onDidFindErrors(() => {
        this._marker && e.addBufferMarker({
          marker: this._marker,
          hoverMessage: D(9940, null),
          disableCommandStorage: !0
        });
      })), r.add(n.onDidRequestInvalidateLastMarker(() => {
        this._marker?.dispose(), this._marker = void 0;
      })), r.add(e.onDisposed(() => {
        this.terminalMap.deleteAndDispose(e.instanceId);
      })), this.terminalMap.set(e.instanceId, {
        terminal: e,
        task: t,
        status: i,
        problemMatcher: n,
        taskRunEnded: !1,
        dispose() {
          r.dispose();
        }
      });
    }
    terminalFromEvent(t) {
      if (!(!("terminalId" in t) || !t.terminalId)) return this.terminalMap.get(t.terminalId);
    }
    eventEnd(t) {
      const e = this.terminalFromEvent(t);
      if (e) if (e.taskRunEnded = !0, e.terminal.statusList.remove(e.status), t.exitCode === 0 && (!e.problemMatcher.maxMarkerSeverity || e.problemMatcher.maxMarkerSeverity < Qu.Warning)) {
        if (this._accessibilitySignalService.playSignal(Nb.taskCompleted), e.task.configurationProperties.isBackground) for (const n of e.terminal.statusList.statuses) e.terminal.statusList.remove(n);else e.terminal.statusList.add(bCI);
      } else t.exitCode || e.problemMatcher.maxMarkerSeverity !== void 0 && e.problemMatcher.maxMarkerSeverity >= Qu.Warning ? (this._accessibilitySignalService.playSignal(Nb.taskFailed), e.terminal.statusList.add(SCI)) : e.problemMatcher.maxMarkerSeverity === Qu.Warning ? e.terminal.statusList.add(wCI) : e.problemMatcher.maxMarkerSeverity === Qu.Info && e.terminal.statusList.add(TCI);
    }
    eventInactive(t) {
      const e = this.terminalFromEvent(t);
      !e || !e.problemMatcher || e.taskRunEnded || (e.terminal.statusList.remove(e.status), e.problemMatcher.numberOfMatches === 0 ? (this._accessibilitySignalService.playSignal(Nb.taskCompleted), e.terminal.statusList.add(yCI)) : e.problemMatcher.maxMarkerSeverity === Qu.Error ? (this._accessibilitySignalService.playSignal(Nb.taskFailed), e.terminal.statusList.add(kCI)) : e.problemMatcher.maxMarkerSeverity === Qu.Warning ? e.terminal.statusList.add(CCI) : e.problemMatcher.maxMarkerSeverity === Qu.Info && e.terminal.statusList.add(ECI));
    }
    eventActive(t) {
      const e = this.terminalFromEvent(t);
      e && (e.taskRunEnded = !1, e.terminal.statusList.remove(e.status), (e.problemMatcher instanceof VOb || e.problemMatcher?.problemMatchers.length > 0 || t.runType === "singleRun") && e.terminal.statusList.add(_CI));
    }
  };
eJc = Ae([F(0, j9e), F(1, Fx)], eJc), U9e(), E();
function E$n(t, e) {
  return ICI(633, t, e);
}
function ICI(t, e, n) {
  let i = `\x1B]${t};${e}`;
  return n && (i += `;${n}`), i += "\x07", i;
}
wR();
var dZs = "Task",
  KOb = class K_u {
    constructor(e, n, i, r) {
      this.workspaceFolder = e, this.taskSystemInfo = n, this.values = i, this._service = r;
    }
    async resolve(e) {
      const n = [];
      e.replace(K_u._regex, (r, ...s) => (n.push(this._replacer(r, s)), r));
      const i = await Promise.all(n);
      return e.replace(K_u._regex, () => i.shift());
    }
    async _replacer(e, n) {
      const i = this.values.get(e.substring(2, e.length - 1));
      return i ?? (this._service ? this._service.resolveAsync(this.workspaceFolder, e) : e);
    }
  };
KOb._regex = /\$\{(.*?)\}/g;