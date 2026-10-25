function CBm(e, t, n, i, r, s, o, a = !1) {
  const c = a ? AAk : xAk;
  let l = c.get(s);
  l || (c.set(s, new Map()), l = c.get(s));
  let u = l.get(e.uri.toString());
  u || (u = new EAk(), l.set(e.uri.toString(), u));
  try {
    return u.start(), new IAk(e, t, n, r, u).run(i, s, o);
  } finally {
    u.finish();
  }
}
function YQn(e, t) {
  return rlt.createCustomTask(e, t);
}
I(), br(), HT(), gn(), Ct(), wI(), we(), lc(), bu(), ga(), qn(), Ui(), Zp(), Ir(), ut(), W_(), Si(), hi(), Ar(), Qt(), b8n(), I(), ut(), Si(), we(), Zp(), I(), Qt(), Ct(), we(), W_(), eo(), qn();
var $sn;
(e => {
  function t(n) {
    return Object.freeze({
      kind: n
    });
  }
  e.create = t;
})($sn || ($sn = {}));
var TBm = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.problemMatchers = e, this.markerService = t, this.modelService = n, this.modelListeners = new We(), this._onDidFindFirstMatch = this._register(new be()), this.onDidFindFirstMatch = this._onDidFindFirstMatch.event, this._onDidFindErrors = this._register(new be()), this.onDidFindErrors = this._onDidFindErrors.event, this._onDidRequestInvalidateLastMarker = this._register(new be()), this.onDidRequestInvalidateLastMarker = this._onDidRequestInvalidateLastMarker.event, this.matchers = Object.create(null), this.bufferLength = 1, e.map(r => cAk(r, i)).forEach(r => {
        const s = r.matchLength;
        s > this.bufferLength && (this.bufferLength = s);
        let o = this.matchers[s];
        o || (o = [], this.matchers[s] = o), o.push(r);
      }), this.buffer = [], this.activeMatcher = null, this._numberOfMatches = 0, this._maxMarkerSeverity = void 0, this.openModels = Object.create(null), this.applyToByOwner = new Map();
      for (const r of e) {
        const s = this.applyToByOwner.get(r.owner);
        s === void 0 ? this.applyToByOwner.set(r.owner, r.applyTo) : this.applyToByOwner.set(r.owner, this.mergeApplyTo(s, r.applyTo));
      }
      this.resourcesToClean = new Map(), this.markers = new Map(), this.deliveredMarkers = new Map(), this._register(this.modelService.onModelAdded(r => {
        this.openModels[r.uri.toString()] = !0;
      }, this, this.modelListeners)), this._register(this.modelService.onModelRemoved(r => {
        delete this.openModels[r.uri.toString()];
      }, this, this.modelListeners)), this.modelService.getModels().forEach(r => this.openModels[r.uri.toString()] = !0), this._onDidStateChange = this._register(new be());
    }
    get onDidStateChange() {
      return this._onDidStateChange.event;
    }
    processLine(e) {
      if (this.tail) {
        const t = this.tail;
        this.tail = t.then(() => this.processLineInternal(e));
      } else this.tail = this.processLineInternal(e);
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
    tryFindMarker(e) {
      let t = null;
      if (this.activeMatcher) {
        if (t = this.activeMatcher.next(e), t) return this.captureMatch(t), t;
        this.clearBuffer(), this.activeMatcher = null;
      }
      if (this.buffer.length < this.bufferLength) this.buffer.push(e);else {
        const n = this.buffer.length - 1;
        for (let i = 0; i < n; i++) this.buffer[i] = this.buffer[i + 1];
        this.buffer[n] = e;
      }
      return t = this.tryMatchers(), t && this.clearBuffer(), t;
    }
    async shouldApplyMatch(e) {
      switch (e.description.applyTo) {
        case ske.allDocuments:
          return !0;
        case ske.openDocuments:
          return !!this.openModels[(await e.resource).toString()];
        case ske.closedDocuments:
          return !this.openModels[(await e.resource).toString()];
        default:
          return !0;
      }
    }
    mergeApplyTo(e, t) {
      return e === t || e === ske.allDocuments ? e : ske.allDocuments;
    }
    tryMatchers() {
      this.activeMatcher = null;
      const e = this.buffer.length;
      for (let t = 0; t < e; t++) {
        const n = this.matchers[e - t];
        if (n) for (const i of n) {
          const r = i.handle(this.buffer, t);
          if (r.match) return this.captureMatch(r.match), r.continue && (this.activeMatcher = i), r.match;
        }
      }
      return null;
    }
    captureMatch(e) {
      this._numberOfMatches++, (this._maxMarkerSeverity === void 0 || e.marker.severity > this._maxMarkerSeverity) && (this._maxMarkerSeverity = e.marker.severity);
    }
    clearBuffer() {
      this.buffer.length > 0 && (this.buffer = []);
    }
    recordResourcesToClean(e) {
      const t = this.getResourceSetToClean(e);
      this.markerService.read({
        owner: e
      }).forEach(n => t.set(n.resource.toString(), n.resource));
    }
    recordResourceToClean(e, t) {
      this.getResourceSetToClean(e).set(t.toString(), t);
    }
    removeResourceToClean(e, t) {
      this.resourcesToClean.get(e)?.delete(t);
    }
    getResourceSetToClean(e) {
      let t = this.resourcesToClean.get(e);
      return t || (t = new Map(), this.resourcesToClean.set(e, t)), t;
    }
    cleanAllMarkers() {
      this.resourcesToClean.forEach((e, t) => {
        this._cleanMarkers(t, e);
      }), this.resourcesToClean = new Map();
    }
    cleanMarkers(e) {
      const t = this.resourcesToClean.get(e);
      t && (this._cleanMarkers(e, t), this.resourcesToClean.delete(e));
    }
    _cleanMarkers(e, t) {
      const n = [],
        i = this.applyToByOwner.get(e);
      t.forEach((r, s) => {
        (i === ske.allDocuments || i === ske.openDocuments && this.openModels[s] || i === ske.closedDocuments && !this.openModels[s]) && n.push(r);
      }), this.markerService.remove(e, n);
    }
    recordMarker(e, t, n) {
      let i = this.markers.get(t);
      i || (i = new Map(), this.markers.set(t, i));
      let r = i.get(n);
      r || (r = new Map(), i.set(n, r));
      const s = xXe.makeKeyOptionalMessage(e, !1);
      let o;
      r.has(s) ? (o = r.get(s)) !== void 0 && o.message.length < e.message.length && Ho && r.set(s, e) : r.set(s, e);
    }
    reportMarkers() {
      this.markers.forEach((e, t) => {
        const n = this.getDeliveredMarkersPerOwner(t);
        e.forEach((i, r) => {
          this.deliverMarkersPerOwnerAndResourceResolved(t, r, i, n);
        });
      });
    }
    deliverMarkersPerOwnerAndResource(e, t) {
      const n = this.markers.get(e);
      if (!n) return;
      const i = this.getDeliveredMarkersPerOwner(e),
        r = n.get(t);
      r && this.deliverMarkersPerOwnerAndResourceResolved(e, t, r, i);
    }
    deliverMarkersPerOwnerAndResourceResolved(e, t, n, i) {
      if (n.size !== i.get(t)) {
        const r = [];
        n.forEach(s => r.push(s)), this.markerService.changeOne(e, Ae.parse(t), r), i.set(t, n.size);
      }
    }
    getDeliveredMarkersPerOwner(e) {
      let t = this.deliveredMarkers.get(e);
      return t || (t = new Map(), this.deliveredMarkers.set(e, t)), t;
    }
    cleanMarkerCaches() {
      this._numberOfMatches = 0, this._maxMarkerSeverity = void 0, this.markers.clear(), this.deliveredMarkers.clear();
    }
    done() {
      this.reportMarkers(), this.cleanAllMarkers();
    }
  },
  EBm = class extends TBm {
    constructor(e, t, n, i = 0, r) {
      super(e, t, n, r), this._hasStarted = !1;
      const s = Object.create(null);
      e.forEach(o => s[o.owner] = !0), this.owners = Object.keys(s), this.owners.forEach(o => {
        this.recordResourcesToClean(o);
      });
    }
    async processLineInternal(e) {
      this._hasStarted || (this._hasStarted = !0, this._onDidStateChange.fire($sn.create("backgroundProcessingBegins")));
      const t = this.tryFindMarker(e);
      if (!t) return;
      const n = t.description.owner,
        r = (await t.resource).toString();
      this.removeResourceToClean(n, r), (await this.shouldApplyMatch(t)) && (this.recordMarker(t.marker, n, r), (this.currentOwner !== n || this.currentResource !== r) && (this.currentOwner && this.currentResource && this.deliverMarkersPerOwnerAndResource(this.currentOwner, this.currentResource), this.currentOwner = n, this.currentResource = r));
    }
  },
  RAk = class extends TBm {
    constructor(e, t, n, i) {
      super(e, t, n, i), this.lines = [], this.beginPatterns = [], this.resetCurrentResource(), this.backgroundPatterns = [], this._activeBackgroundMatchers = new Set(), this.problemMatchers.forEach(r => {
        if (r.watching) {
          const s = zn();
          this.backgroundPatterns.push({
            key: s,
            matcher: r,
            begin: r.watching.beginsPattern,
            end: r.watching.endsPattern
          }), this.beginPatterns.push(r.watching.beginsPattern.regexp);
        }
      }), this.modelListeners.add(this.modelService.onModelRemoved(r => {
        let s = It.debounce(this.markerService.onMarkerChanged, (o, a) => (o ?? []).concat(a), 500, !1, !0)(async o => {
          if (!o || !o.includes(r.uri) || this.markerService.read({
            resource: r.uri
          }).length !== 0) return;
          const a = Array.from(this.lines);
          for (const c of a) await this.processLineInternal(c, !1);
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
      for (const e of this.backgroundPatterns) e.matcher.watching && e.matcher.watching.activeOnStart && (this._activeBackgroundMatchers.add(e.key), this._onDidStateChange.fire($sn.create("backgroundProcessingBegins")), this.recordResourcesToClean(e.matcher.owner));
    }
    async processLineInternal(e, t = !0) {
      if ((await this.tryBegin(e, t)) || this.tryFinish(e, t)) return;
      t && this.lines.push(e);
      const n = this.tryFindMarker(e);
      if (!n) return;
      const i = await n.resource,
        r = n.description.owner,
        s = i.toString();
      this.removeResourceToClean(r, s), (await this.shouldApplyMatch(n)) && (this.recordMarker(n.marker, r, s), (this.currentOwner !== r || this.currentResource !== s) && (this.reportMarkersForCurrentResource(), this.currentOwner = r, this.currentResource = s));
    }
    forceDelivery() {
      this.reportMarkersForCurrentResource();
    }
    async tryBegin(e, t) {
      let n = !1;
      for (const i of this.backgroundPatterns) {
        const r = i.begin.regexp.exec(e);
        if (r) {
          if (this._activeBackgroundMatchers.has(i.key)) continue;
          this._activeBackgroundMatchers.add(i.key), n = !0, this._onDidFindFirstMatch.fire(), t && (this.lines = [], this.lines.push(e)), this._onDidStateChange.fire($sn.create("backgroundProcessingBegins")), this.cleanMarkerCaches(), this.resetCurrentResource();
          const s = i.matcher.owner,
            o = r[i.begin.file];
          if (o) {
            const a = VQn(o, i.matcher);
            this.recordResourceToClean(s, await a);
          } else this.recordResourcesToClean(s);
        }
      }
      return n;
    }
    tryFinish(e, t) {
      let n = !1;
      for (const i of this.backgroundPatterns) if (i.end.regexp.exec(e) && (this._numberOfMatches > 0 ? this._onDidFindErrors.fire() : this._onDidRequestInvalidateLastMarker.fire(), this._activeBackgroundMatchers.has(i.key))) {
        this._activeBackgroundMatchers.delete(i.key), this.resetCurrentResource(), this._onDidStateChange.fire($sn.create("backgroundProcessingEnds")), n = !0, t && this.lines.push(e);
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
      [...this.applyToByOwner.keys()].forEach(e => {
        this.recordResourcesToClean(e);
      }), super.done();
    }
    isWatching() {
      return this.backgroundPatterns.length > 0;
    }
  };
W_(), hh(), QT();
var BFe = "task_terminal_status",
  MAk = {
    id: BFe,
    icon: B5t,
    severity: Ws.Info,
    tooltip: k(9931, null)
  },
  DAk = {
    id: BFe,
    icon: Oe.check,
    severity: Ws.Info,
    tooltip: k(9932, null)
  },
  PAk = {
    id: BFe,
    icon: Oe.check,
    severity: Ws.Info,
    tooltip: k(9933, null)
  },
  LAk = {
    id: BFe,
    icon: Oe.error,
    severity: Ws.Error,
    tooltip: k(9934, null)
  },
  NAk = {
    id: BFe,
    icon: Oe.error,
    severity: Ws.Error,
    tooltip: k(9935, null)
  },
  OAk = {
    id: BFe,
    icon: Oe.warning,
    severity: Ws.Warning,
    tooltip: k(9936, null)
  },
  FAk = {
    id: BFe,
    icon: Oe.warning,
    severity: Ws.Warning,
    tooltip: k(9937, null)
  },
  BAk = {
    id: BFe,
    icon: Oe.info,
    severity: Ws.Info,
    tooltip: k(9938, null)
  },
  UAk = {
    id: BFe,
    icon: Oe.info,
    severity: Ws.Info,
    tooltip: k(9939, null)
  },
  DDa = class extends Ee {
    constructor(e, t) {
      super(), this._accessibilitySignalService = t, this.terminalMap = this._register(new fo()), this._register(e.onDidStateChange(n => {
        switch (n.kind) {
          case xw.ProcessStarted:
          case xw.Active:
            this.eventActive(n);
            break;
          case xw.Inactive:
            this.eventInactive(n);
            break;
          case xw.ProcessEnded:
            this.eventEnd(n);
            break;
        }
      }));
    }
    addTerminal(e, t, n) {
      const i = {
        id: BFe,
        severity: Ws.Info
      };
      t.statusList.add(i);
      const r = new We();
      r.add(n.onDidFindFirstMatch(() => {
        this._marker = t.registerMarker(), this._marker && r.add(this._marker);
      })), r.add(n.onDidFindErrors(() => {
        this._marker && t.addBufferMarker({
          marker: this._marker,
          hoverMessage: k(9940, null),
          disableCommandStorage: !0
        });
      })), r.add(n.onDidRequestInvalidateLastMarker(() => {
        this._marker?.dispose(), this._marker = void 0;
      })), r.add(t.onDisposed(() => {
        this.terminalMap.deleteAndDispose(t.instanceId);
      })), this.terminalMap.set(t.instanceId, {
        terminal: t,
        task: e,
        status: i,
        problemMatcher: n,
        taskRunEnded: !1,
        dispose() {
          r.dispose();
        }
      });
    }
    terminalFromEvent(e) {
      if (!(!("terminalId" in e) || !e.terminalId)) return this.terminalMap.get(e.terminalId);
    }
    eventEnd(e) {
      const t = this.terminalFromEvent(e);
      if (t) if (t.taskRunEnded = !0, t.terminal.statusList.remove(t.status), e.exitCode === 0 && (!t.problemMatcher.maxMarkerSeverity || t.problemMatcher.maxMarkerSeverity < ac.Warning)) {
        if (this._accessibilitySignalService.playSignal(Of.taskCompleted), t.task.configurationProperties.isBackground) for (const n of t.terminal.statusList.statuses) t.terminal.statusList.remove(n);else t.terminal.statusList.add(DAk);
      } else e.exitCode || t.problemMatcher.maxMarkerSeverity !== void 0 && t.problemMatcher.maxMarkerSeverity >= ac.Warning ? (this._accessibilitySignalService.playSignal(Of.taskFailed), t.terminal.statusList.add(LAk)) : t.problemMatcher.maxMarkerSeverity === ac.Warning ? t.terminal.statusList.add(OAk) : t.problemMatcher.maxMarkerSeverity === ac.Info && t.terminal.statusList.add(BAk);
    }
    eventInactive(e) {
      const t = this.terminalFromEvent(e);
      !t || !t.problemMatcher || t.taskRunEnded || (t.terminal.statusList.remove(t.status), t.problemMatcher.numberOfMatches === 0 ? (this._accessibilitySignalService.playSignal(Of.taskCompleted), t.terminal.statusList.add(PAk)) : t.problemMatcher.maxMarkerSeverity === ac.Error ? (this._accessibilitySignalService.playSignal(Of.taskFailed), t.terminal.statusList.add(NAk)) : t.problemMatcher.maxMarkerSeverity === ac.Warning ? t.terminal.statusList.add(FAk) : t.problemMatcher.maxMarkerSeverity === ac.Info && t.terminal.statusList.add(UAk));
    }
    eventActive(e) {
      const t = this.terminalFromEvent(e);
      t && (t.taskRunEnded = !1, t.terminal.statusList.remove(t.status), (t.problemMatcher instanceof EBm || t.problemMatcher?.problemMatchers.length > 0 || e.runType === "singleRun") && t.terminal.statusList.add(MAk));
    }
  };
DDa = re([C(0, dOe), C(1, P0)], DDa), I();
function Hsn(e, t) {
  return $Ak(633, e, t);
}
function $Ak(e, t, n) {
  let i = `\x1B]${e};${t}`;
  return n && (i += `;${n}`), i += "\x07", i;
}
fT();
var SAr = "Task",
  IBm = class k7a {
    constructor(t, n, i, r) {
      this.workspaceFolder = t, this.taskSystemInfo = n, this.values = i, this._service = r;
    }
    async resolve(t) {
      const n = [];
      t.replace(k7a._regex, (r, ...s) => (n.push(this._replacer(r, s)), r));
      const i = await Promise.all(n);
      return t.replace(k7a._regex, () => i.shift());
    }
    async _replacer(t, n) {
      const i = this.values.get(t.substring(2, t.length - 1));
      return i ?? (this._service ? this._service.resolveAsync(this.workspaceFolder, t) : t);
    }
  };
IBm._regex = /\$\{(.*?)\}/g;