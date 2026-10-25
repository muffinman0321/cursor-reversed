var PGn = class extends Gxy {
    constructor(e, t) {
      super(t.enabled ?? !0, e), this.sessionData = new Map(), this.condition = t.condition, this.hitCondition = t.hitCondition, this.logMessage = t.logMessage, this.mode = t.mode, this.modeLabel = t.modeLabel;
    }
    setSessionData(e, t) {
      t ? (t.sessionId = e, this.sessionData.set(e, t)) : this.sessionData.delete(e);
      const n = Array.from(this.sessionData.values()),
        i = eg(n.filter(r => r.verified), r => `${r.line}:${r.column}`);
      i.length ? this.data = i.length === 1 ? i[0] : void 0 : this.data = n.length ? n[0] : void 0;
    }
    get message() {
      if (this.data) return this.data.message;
    }
    get verified() {
      return this.data ? this.data.verified : !0;
    }
    get sessionsThatVerified() {
      const e = [];
      for (const [t, n] of this.sessionData) n.verified && e.push(t);
      return e;
    }
    getIdFromAdapter(e) {
      const t = this.sessionData.get(e);
      return t ? t.id : void 0;
    }
    getDebugProtocolBreakpoint(e) {
      const t = this.sessionData.get(e);
      if (t) return {
        id: t.id,
        verified: t.verified,
        message: t.message,
        source: t.source,
        line: t.line,
        column: t.column,
        endLine: t.endLine,
        endColumn: t.endColumn,
        instructionReference: t.instructionReference,
        offset: t.offset
      };
    }
    toJSON() {
      return {
        id: this.getId(),
        enabled: this.enabled,
        condition: this.condition,
        hitCondition: this.hitCondition,
        logMessage: this.logMessage,
        mode: this.mode,
        modeLabel: this.modeLabel
      };
    }
  },
  Hz = class extends PGn {
    constructor(e, t, n, i, r = zn()) {
      super(r, e), this.textFileService = t, this.uriIdentityService = n, this.logService = i, this._uri = e.uri, this._lineNumber = e.lineNumber, this._column = e.column, this._adapterData = e.adapterData, this.triggeredBy = e.triggeredBy;
    }
    toDAP() {
      return {
        line: this.sessionAgnosticData.lineNumber,
        column: this.sessionAgnosticData.column,
        condition: this.condition,
        hitCondition: this.hitCondition,
        logMessage: this.logMessage,
        mode: this.mode
      };
    }
    get originalUri() {
      return this._uri;
    }
    get lineNumber() {
      return this.verified && this.data && typeof this.data.line == "number" ? this.data.line : this._lineNumber;
    }
    get verified() {
      return this.data ? this.data.verified && !this.textFileService.isDirty(this._uri) : !0;
    }
    get pending() {
      return this.data ? !1 : this.triggeredBy !== void 0;
    }
    get uri() {
      return this.verified && this.data && this.data.source ? Ita(this.data.source, this.data.source.path, this.data.sessionId, this.uriIdentityService, this.logService) : this._uri;
    }
    get column() {
      return this.verified && this.data && typeof this.data.column == "number" ? this.data.column : this._column;
    }
    get message() {
      return this.textFileService.isDirty(this.uri) ? k(6124, null) : super.message;
    }
    get adapterData() {
      return this.data && this.data.source && this.data.source.adapterData ? this.data.source.adapterData : this._adapterData;
    }
    get endLineNumber() {
      return this.verified && this.data ? this.data.endLine : void 0;
    }
    get endColumn() {
      return this.verified && this.data ? this.data.endColumn : void 0;
    }
    get sessionAgnosticData() {
      return {
        lineNumber: this._lineNumber,
        column: this._column
      };
    }
    get supported() {
      return this.data ? !(this.logMessage && !this.data.supportsLogPoints || this.condition && !this.data.supportsConditionalBreakpoints || this.hitCondition && !this.data.supportsHitConditionalBreakpoints) : !0;
    }
    setSessionData(e, t) {
      super.setSessionData(e, t), this._adapterData || (this._adapterData = this.adapterData);
    }
    toJSON() {
      return {
        ...super.toJSON(),
        uri: this._uri,
        lineNumber: this._lineNumber,
        column: this._column,
        adapterData: this.adapterData,
        triggeredBy: this.triggeredBy
      };
    }
    toString() {
      return `${_D(this.uri)} ${this.lineNumber}`;
    }
    setSessionDidTrigger(e, t = !0) {
      t ? (this.sessionsDidTrigger ??= new Set(), this.sessionsDidTrigger.add(e)) : this.sessionsDidTrigger?.delete(e);
    }
    getSessionDidTrigger(e) {
      return !!this.sessionsDidTrigger?.has(e);
    }
    update(e) {
      e.hasOwnProperty("lineNumber") && !wf(e.lineNumber) && (this._lineNumber = e.lineNumber), e.hasOwnProperty("column") && (this._column = e.column), e.hasOwnProperty("condition") && (this.condition = e.condition), e.hasOwnProperty("hitCondition") && (this.hitCondition = e.hitCondition), e.hasOwnProperty("logMessage") && (this.logMessage = e.logMessage), e.hasOwnProperty("mode") && (this.mode = e.mode, this.modeLabel = e.modeLabel), e.hasOwnProperty("triggeredBy") && (this.triggeredBy = e.triggeredBy, this.sessionsDidTrigger = void 0);
    }
  },
  Kae = class extends PGn {
    constructor(e, t = zn()) {
      super(t, e), this.name = e.name;
    }
    toDAP() {
      return {
        name: this.name,
        condition: this.condition,
        hitCondition: this.hitCondition
      };
    }
    toJSON() {
      return {
        ...super.toJSON(),
        name: this.name
      };
    }
    get supported() {
      return this.data ? this.data.supportsFunctionBreakpoints : !0;
    }
    toString() {
      return this.name;
    }
  },
  nme = class extends PGn {
    constructor(e, t = zn()) {
      super(t, e), this.sessionDataIdForAddr = new WeakMap(), this.description = e.description, "dataId" in e && (e.src = {
        type: 0,
        dataId: e.dataId
      }), this.src = e.src, this.canPersist = e.canPersist, this.accessTypes = e.accessTypes, this.accessType = e.accessType, e.initialSessionData && this.sessionDataIdForAddr.set(e.initialSessionData.session, e.initialSessionData.dataId);
    }
    async toDAP(e) {
      let t;
      if (this.src.type === 0) t = this.src.dataId;else {
        let n = this.sessionDataIdForAddr.get(e);
        if (!n) {
          if (n = (await e.dataBytesBreakpointInfo(this.src.address, this.src.bytes))?.dataId, !n) return;
          this.sessionDataIdForAddr.set(e, n);
        }
        t = n;
      }
      return {
        dataId: t,
        accessType: this.accessType,
        condition: this.condition,
        hitCondition: this.hitCondition
      };
    }
    toJSON() {
      return {
        ...super.toJSON(),
        description: this.description,
        src: this.src,
        accessTypes: this.accessTypes,
        accessType: this.accessType,
        canPersist: this.canPersist
      };
    }
    get supported() {
      return this.data ? this.data.supportsDataBreakpoints : !0;
    }
    toString() {
      return this.description;
    }
  },
  Uot = class extends PGn {
    constructor(e, t = zn()) {
      super(t, e), this.supportedSessions = new Set(), this.fallback = !1, this.filter = e.filter, this.label = e.label, this.supportsCondition = e.supportsCondition, this.description = e.description, this.conditionDescription = e.conditionDescription, this.fallback = e.fallback || !1;
    }
    toJSON() {
      return {
        ...super.toJSON(),
        filter: this.filter,
        label: this.label,
        enabled: this.enabled,
        supportsCondition: this.supportsCondition,
        conditionDescription: this.conditionDescription,
        condition: this.condition,
        fallback: this.fallback,
        description: this.description
      };
    }
    setSupportedSession(e, t) {
      t ? this.supportedSessions.add(e) : this.supportedSessions.delete(e);
    }
    setFallback(e) {
      this.fallback = e;
    }
    get supported() {
      return !0;
    }
    isSupportedSession(e) {
      return e ? this.supportedSessions.has(e) : this.fallback;
    }
    matches(e) {
      return this.filter === e.filter && this.label === e.label && this.supportsCondition === !!e.supportsCondition && this.conditionDescription === e.conditionDescription && this.description === e.description;
    }
    toString() {
      return this.label;
    }
  },
  Lne = class extends PGn {
    constructor(e, t = zn()) {
      super(t, e), this.instructionReference = e.instructionReference, this.offset = e.offset, this.canPersist = e.canPersist, this.address = e.address;
    }
    toDAP() {
      return {
        instructionReference: this.instructionReference,
        condition: this.condition,
        hitCondition: this.hitCondition,
        mode: this.mode,
        offset: this.offset
      };
    }
    toJSON() {
      return {
        ...super.toJSON(),
        instructionReference: this.instructionReference,
        offset: this.offset,
        canPersist: this.canPersist,
        address: this.address
      };
    }
    get supported() {
      return this.data ? this.data.supportsInstructionBreakpoints : !0;
    }
    toString() {
      return this.instructionReference;
    }
  },
  LGn = class {
    constructor(e, t) {
      this.sessionId = e, this.threadId = t;
    }
    getId() {
      return `${this.sessionId}:${this.threadId}`;
    }
  },
  Ata = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.textFileService = t, this.uriIdentityService = n, this.logService = i, this.schedulers = new Map(), this.breakpointsActivated = !0, this._onDidChangeBreakpoints = this._register(new be()), this._onDidChangeCallStack = this._register(new be()), this._onDidChangeWatchExpressions = this._register(new be()), this._onDidChangeWatchExpressionValue = this._register(new be()), this._breakpointModes = new Map(), this._register(Kc(r => {
        this.breakpoints = e.breakpoints.read(r), this.functionBreakpoints = e.functionBreakpoints.read(r), this.exceptionBreakpoints = e.exceptionBreakpoints.read(r), this.dataBreakpoints = e.dataBreakpoints.read(r), this._onDidChangeBreakpoints.fire(void 0);
      })), this._register(Kc(r => {
        this.watchExpressions = e.watchExpressions.read(r), this._onDidChangeWatchExpressions.fire(void 0);
      })), this._register(A4g(() => new Set(this.watchExpressions), this.onDidChangeWatchExpressions, r => r.onDidChangeValue(s => this._onDidChangeWatchExpressionValue.fire(s)))), this.instructionBreakpoints = [], this.sessions = [];
    }
    getId() {
      return "root";
    }
    getSession(e, t = !1) {
      if (e) return this.getSessions(t).find(n => n.getId() === e);
    }
    getSessions(e = !1) {
      return this.sessions.filter(t => e || t.state !== 0);
    }
    shouldDisposeSession(e, t) {
      if (e.state !== 0) return !1;
      if (e.configuration.name === t.configuration.name) return !0;
      if (t.parentSession) return !1;
      let n = e;
      for (; n.parentSession;) n = n.parentSession;
      return n.state === 0 && n.configuration.name === t.configuration.name;
    }
    addSession(e) {
      this.sessions = this.sessions.filter(i => i.getId() === e.getId() ? !1 : this.shouldDisposeSession(i, e) ? (i.dispose(), !1) : !0);
      let t = 1;
      for (; this.sessions.some(i => i.getLabel() === e.getLabel());) e.setName(`${e.configuration.name} ${++t}`);
      let n = -1;
      e.parentSession && (n = pFt(this.sessions, i => i.parentSession === e.parentSession || i === e.parentSession)), n >= 0 ? this.sessions.splice(n + 1, 0, e) : this.sessions.push(e), this._onDidChangeCallStack.fire(void 0);
    }
    get onDidChangeBreakpoints() {
      return this._onDidChangeBreakpoints.event;
    }
    get onDidChangeCallStack() {
      return this._onDidChangeCallStack.event;
    }
    get onDidChangeWatchExpressions() {
      return this._onDidChangeWatchExpressions.event;
    }
    get onDidChangeWatchExpressionValue() {
      return this._onDidChangeWatchExpressionValue.event;
    }
    rawUpdate(e) {
      const t = this.sessions.find(n => n.getId() === e.sessionId);
      t && (t.rawUpdate(e), this._onDidChangeCallStack.fire(void 0));
    }
    clearThreads(e, t, n = void 0) {
      const i = this.sessions.find(r => r.getId() === e);
      this.schedulers.forEach(r => {
        r.scheduler.dispose(), r.completeDeferred.complete();
      }), this.schedulers.clear(), i && (i.clearThreads(t, n), this._onDidChangeCallStack.fire(void 0));
    }
    async fetchCallstack(e, t) {
      if (e.reachedEndOfCallStack) return;
      const n = e.stoppedDetails?.totalFrames,
        i = typeof n == "number" ? n - e.getCallStack().length : void 0;
      (!t || i && t > i) && (t = i), t && t > 0 && (await e.fetchCallStack(t), this._onDidChangeCallStack.fire());
    }
    refreshTopOfCallstack(e, t = !0) {
      if (e.session.capabilities.supportsDelayedStackTraceLoading) {
        let i = Promise.resolve();
        const r = new Promise((s, o) => {
          i = e.fetchCallStack(1).then(() => {
            if (!t) {
              s(), this._onDidChangeCallStack.fire();
              return;
            }
            if (!this.schedulers.has(e.getId())) {
              const c = new $p();
              this.schedulers.set(e.getId(), {
                completeDeferred: c,
                scheduler: new sc(() => {
                  e.fetchCallStack(19).then(() => {
                    const l = e.getStaleCallStack(),
                      u = e.getCallStack();
                    let h = l.length !== u.length;
                    for (let p = 1; p < l.length && !h; p++) h = !l[p].equals(u[p]);
                    h && this._onDidChangeCallStack.fire();
                  }).finally(() => {
                    c.complete(), this.schedulers.delete(e.getId());
                  });
                }, 420)
              });
            }
            const a = this.schedulers.get(e.getId());
            a.scheduler.schedule(), a.completeDeferred.p.then(s, o), this._onDidChangeCallStack.fire();
          });
        });
        return {
          topCallStack: i,
          wholeCallStack: r
        };
      }
      const n = e.fetchCallStack();
      return {
        wholeCallStack: n,
        topCallStack: n
      };
    }
    getBreakpoints(e) {
      if (e) {
        const t = e.uri?.toString(),
          n = e.originalUri?.toString();
        return this.breakpoints.filter(i => !(t && i.uri.toString() !== t || n && i.originalUri.toString() !== n || e.lineNumber && i.lineNumber !== e.lineNumber || e.column && i.column !== e.column || e.enabledOnly && (!this.breakpointsActivated || !i.enabled) || e.triggeredOnly && i.triggeredBy === void 0));
      }
      return this.breakpoints;
    }
    getFunctionBreakpoints() {
      return this.functionBreakpoints;
    }
    getDataBreakpoints() {
      return this.dataBreakpoints;
    }
    getExceptionBreakpoints() {
      return this.exceptionBreakpoints;
    }
    getExceptionBreakpointsForSession(e) {
      return this.exceptionBreakpoints.filter(t => t.isSupportedSession(e));
    }
    getInstructionBreakpoints() {
      return this.instructionBreakpoints;
    }
    setExceptionBreakpointsForSession(e, t) {
      if (!t) return;
      let n = !1;
      t.forEach(i => {
        let r = this.exceptionBreakpoints.filter(s => s.matches(i)).pop();
        r || (n = !0, r = new Uot({
          filter: i.filter,
          label: i.label,
          enabled: !!i.default,
          supportsCondition: !!i.supportsCondition,
          description: i.description,
          conditionDescription: i.conditionDescription
        }), this.exceptionBreakpoints.push(r)), r.setSupportedSession(e, !0);
      }), n && this._onDidChangeBreakpoints.fire(void 0);
    }
    removeExceptionBreakpointsForSession(e) {
      this.exceptionBreakpoints.forEach(t => t.setSupportedSession(e, !1));
    }
    setExceptionBreakpointFallbackSession(e) {
      this.exceptionBreakpoints.forEach(t => t.setFallback(t.isSupportedSession(e)));
    }
    setExceptionBreakpointCondition(e, t) {
      e.condition = t, this._onDidChangeBreakpoints.fire(void 0);
    }
    areBreakpointsActivated() {
      return this.breakpointsActivated;
    }
    setBreakpointsActivated(e) {
      this.breakpointsActivated = e, this._onDidChangeBreakpoints.fire(void 0);
    }
    addBreakpoints(e, t, n = !0) {
      const i = t.map(r => new Hz({
        uri: e,
        lineNumber: r.lineNumber,
        column: r.column,
        enabled: r.enabled ?? !0,
        condition: r.condition,
        hitCondition: r.hitCondition,
        logMessage: r.logMessage,
        triggeredBy: r.triggeredBy,
        adapterData: void 0,
        mode: r.mode,
        modeLabel: r.modeLabel
      }, this.textFileService, this.uriIdentityService, this.logService, r.id));
      return this.breakpoints = this.breakpoints.concat(i), this.breakpointsActivated = !0, this.sortAndDeDup(), n && this._onDidChangeBreakpoints.fire({
        added: i,
        sessionOnly: !1
      }), i;
    }
    removeBreakpoints(e) {
      this.breakpoints = this.breakpoints.filter(t => !e.some(n => n.getId() === t.getId())), this._onDidChangeBreakpoints.fire({
        removed: e,
        sessionOnly: !1
      });
    }
    updateBreakpoints(e) {
      const t = [];
      this.breakpoints.forEach(n => {
        const i = e.get(n.getId());
        i && (n.update(i), t.push(n));
      }), this.sortAndDeDup(), this._onDidChangeBreakpoints.fire({
        changed: t,
        sessionOnly: !1
      });
    }
    setBreakpointSessionData(e, t, n) {
      this.breakpoints.forEach(i => {
        if (!n) i.setSessionData(e, void 0);else {
          const r = n.get(i.getId());
          r && i.setSessionData(e, DGn(r, t));
        }
      }), this.functionBreakpoints.forEach(i => {
        if (!n) i.setSessionData(e, void 0);else {
          const r = n.get(i.getId());
          r && i.setSessionData(e, DGn(r, t));
        }
      }), this.dataBreakpoints.forEach(i => {
        if (!n) i.setSessionData(e, void 0);else {
          const r = n.get(i.getId());
          r && i.setSessionData(e, DGn(r, t));
        }
      }), this.exceptionBreakpoints.forEach(i => {
        if (!n) i.setSessionData(e, void 0);else {
          const r = n.get(i.getId());
          r && i.setSessionData(e, DGn(r, t));
        }
      }), this.instructionBreakpoints.forEach(i => {
        if (!n) i.setSessionData(e, void 0);else {
          const r = n.get(i.getId());
          r && i.setSessionData(e, DGn(r, t));
        }
      }), this._onDidChangeBreakpoints.fire({
        sessionOnly: !0
      });
    }
    getDebugProtocolBreakpoint(e, t) {
      const n = this.breakpoints.find(i => i.getId() === e);
      if (n) return n.getDebugProtocolBreakpoint(t);
    }
    getBreakpointModes(e) {
      return [...this._breakpointModes.values()].filter(t => t.appliesTo.includes(e));
    }
    registerBreakpointModes(e, t) {
      for (const n of t) {
        const i = `${n.mode}/${n.label}`,
          r = this._breakpointModes.get(i);
        if (r) for (const s of n.appliesTo) r.appliesTo.includes(s) || r.appliesTo.push(s);else {
          const s = [...this._breakpointModes.values()].find(o => o !== r && o.label === n.label);
          s && (s.label = `${s.label} (${s.firstFromDebugType})`), this._breakpointModes.set(i, {
            mode: n.mode,
            label: s ? `${n.label} (${e})` : n.label,
            firstFromDebugType: e,
            description: n.description,
            appliesTo: n.appliesTo.slice()
          });
        }
      }
    }
    sortAndDeDup() {
      this.breakpoints = this.breakpoints.sort((e, t) => e.uri.toString() !== t.uri.toString() ? _D(e.uri).localeCompare(_D(t.uri)) : e.lineNumber === t.lineNumber ? e.column && t.column ? e.column - t.column : 1 : e.lineNumber - t.lineNumber), this.breakpoints = eg(this.breakpoints, e => `${e.uri.toString()}:${e.lineNumber}:${e.column}`);
    }
    setEnablement(e, t) {
      if (e instanceof Hz || e instanceof Kae || e instanceof Uot || e instanceof nme || e instanceof Lne) {
        const n = [];
        e.enabled !== t && (e instanceof Hz || e instanceof Kae || e instanceof nme || e instanceof Lne) && n.push(e), e.enabled = t, t && (this.breakpointsActivated = !0), this._onDidChangeBreakpoints.fire({
          changed: n,
          sessionOnly: !1
        });
      }
    }
    enableOrDisableAllBreakpoints(e) {
      const t = [];
      this.breakpoints.forEach(n => {
        n.enabled !== e && t.push(n), n.enabled = e;
      }), this.functionBreakpoints.forEach(n => {
        n.enabled !== e && t.push(n), n.enabled = e;
      }), this.dataBreakpoints.forEach(n => {
        n.enabled !== e && t.push(n), n.enabled = e;
      }), this.instructionBreakpoints.forEach(n => {
        n.enabled !== e && t.push(n), n.enabled = e;
      }), e && (this.breakpointsActivated = !0), this._onDidChangeBreakpoints.fire({
        changed: t,
        sessionOnly: !1
      });
    }
    addFunctionBreakpoint(e, t) {
      const n = new Kae(e, t);
      return this.functionBreakpoints.push(n), this._onDidChangeBreakpoints.fire({
        added: [n],
        sessionOnly: !1
      }), n;
    }
    updateFunctionBreakpoint(e, t) {
      const n = this.functionBreakpoints.find(i => i.getId() === e);
      n && (typeof t.name == "string" && (n.name = t.name), typeof t.condition == "string" && (n.condition = t.condition), typeof t.hitCondition == "string" && (n.hitCondition = t.hitCondition), this._onDidChangeBreakpoints.fire({
        changed: [n],
        sessionOnly: !1
      }));
    }
    removeFunctionBreakpoints(e) {
      let t;
      e ? (t = this.functionBreakpoints.filter(n => n.getId() === e), this.functionBreakpoints = this.functionBreakpoints.filter(n => n.getId() !== e)) : (t = this.functionBreakpoints, this.functionBreakpoints = []), this._onDidChangeBreakpoints.fire({
        removed: t,
        sessionOnly: !1
      });
    }
    addDataBreakpoint(e, t) {
      const n = new nme(e, t);
      this.dataBreakpoints.push(n), this._onDidChangeBreakpoints.fire({
        added: [n],
        sessionOnly: !1
      });
    }
    updateDataBreakpoint(e, t) {
      const n = this.dataBreakpoints.find(i => i.getId() === e);
      n && (typeof t.condition == "string" && (n.condition = t.condition), typeof t.hitCondition == "string" && (n.hitCondition = t.hitCondition), this._onDidChangeBreakpoints.fire({
        changed: [n],
        sessionOnly: !1
      }));
    }
    removeDataBreakpoints(e) {
      let t;
      e ? (t = this.dataBreakpoints.filter(n => n.getId() === e), this.dataBreakpoints = this.dataBreakpoints.filter(n => n.getId() !== e)) : (t = this.dataBreakpoints, this.dataBreakpoints = []), this._onDidChangeBreakpoints.fire({
        removed: t,
        sessionOnly: !1
      });
    }
    addInstructionBreakpoint(e) {
      const t = new Lne(e);
      this.instructionBreakpoints.push(t), this._onDidChangeBreakpoints.fire({
        added: [t],
        sessionOnly: !0
      });
    }
    removeInstructionBreakpoints(e, t) {
      let n = [];
      if (e) for (let i = 0; i < this.instructionBreakpoints.length; i++) {
        const r = this.instructionBreakpoints[i];
        r.instructionReference === e && (t === void 0 || r.offset === t) && (n.push(r), this.instructionBreakpoints.splice(i--, 1));
      } else n = this.instructionBreakpoints, this.instructionBreakpoints = [];
      this._onDidChangeBreakpoints.fire({
        removed: n,
        sessionOnly: !1
      });
    }
    getWatchExpressions() {
      return this.watchExpressions;
    }
    addWatchExpression(e) {
      const t = new KR(e || "");
      return this.watchExpressions.push(t), this._onDidChangeWatchExpressions.fire(t), t;
    }
    renameWatchExpression(e, t) {
      const n = this.watchExpressions.filter(i => i.getId() === e);
      n.length === 1 && (n[0].name = t, this._onDidChangeWatchExpressions.fire(n[0]));
    }
    removeWatchExpressions(e = null) {
      this.watchExpressions = e ? this.watchExpressions.filter(t => t.getId() !== e) : [], this._onDidChangeWatchExpressions.fire(void 0);
    }
    moveWatchExpression(e, t) {
      const n = this.watchExpressions.find(i => i.getId() === e);
      n && (this.watchExpressions = this.watchExpressions.filter(i => i.getId() !== e), this.watchExpressions = this.watchExpressions.slice(0, t).concat(n, this.watchExpressions.slice(t)), this._onDidChangeWatchExpressions.fire(void 0));
    }
    sourceIsNotAvailable(e) {
      this.sessions.forEach(t => {
        const n = t.getSourceForUri(e);
        n && (n.available = !1);
      }), this._onDidChangeCallStack.fire(void 0);
    }
  };
Ata = re([C(1, tm), C(2, xa), C(3, Gn)], Ata), mc();
var eyr = vn("debugVisualizerService"),
  jxy = class {
    constructor(e, t) {
      this.handle = e, this.viz = t;
    }
    get name() {
      return this.viz.name;
    }
    get iconPath() {
      return this.viz.iconPath;
    }
    get iconClass() {
      return this.viz.iconClass;
    }
    async resolve(e) {
      return this.viz.visualization ??= await this.handle.resolveDebugVisualizer(this.viz, e);
    }
    async execute() {
      await this.handle.executeDebugVisualizerCommand(this.viz.id);
    }
  },
  OWp = () => {},
  FWp = {
    object: [],
    dispose: OWp,
    [Symbol.dispose]: OWp
  },
  Rta = class extends Ee {
    constructor(e, t, n) {
      super(), this.contextKeyService = e, this.extensionService = t, this.logService = n, this.handles = new Map(), this.trees = new Map(), this.didActivate = new Map(), this.registrations = [], this._register(Vxy.setHandler((i, {
        added: r,
        removed: s
      }) => {
        this.registrations = this.registrations.filter(o => !s.some(a => Bu.equals(a.description.identifier, o.extensionId))), r.forEach(o => this.processExtensionRegistration(o.description));
      }));
    }
    async getApplicableFor(e, t) {
      if (!(e instanceof Yx)) return FWp;
      const n = e.getThreadId();
      if (n === void 0) return FWp;
      const i = this.getVariableContext(n, e),
        r = DWp(this.contextKeyService, e, [[vWp.key, e.name], [kta.key, e.value], [fWp.key, e.type]]),
        s = await Promise.all(this.registrations.map(async c => {
          if (!r.contextMatchesRules(c.expr)) return;
          let l = this.didActivate.get(c.id);
          if (l || (l = this.extensionService.activateByEvent(`onDebugVisualizer:${c.id}`), this.didActivate.set(c.id, l)), await l, t.isCancellationRequested) return;
          const u = this.handles.get(BWp(c.extensionId, c.id));
          return u && {
            handle: u,
            result: await u.provideDebugVisualizers(i, t)
          };
        })),
        o = () => {
          for (const c of s) c?.handle.disposeDebugVisualizers(c.result.map(l => l.id));
        },
        a = {
          object: s.filter(Pl).flatMap(c => c.result.map(l => new jxy(c.handle, l))),
          dispose: o,
          [Symbol.dispose]: o
        };
      return t.isCancellationRequested && a.dispose(), a;
    }
    register(e) {
      const t = BWp(e.extensionId, e.id);
      return this.handles.set(t, e), en(() => this.handles.delete(t));
    }
    registerTree(e, t) {
      return this.trees.set(e, t), en(() => this.trees.delete(e));
    }
    async getVisualizedNodeFor(e, t) {
      if (!(t instanceof Yx)) return;
      const n = t.getThreadId();
      if (n === void 0) return;
      const i = this.trees.get(e);
      if (i) try {
        const r = await i.getTreeItem(this.getVariableContext(n, t));
        return r ? new Bot(t.getSession(), this, e, r, t) : void 0;
      } catch (r) {
        this.logService.warn("Failed to get visualized node", r);
        return;
      }
    }
    async getVisualizedChildren(e, t, n) {
      return ((await this.trees.get(t)?.getChildren(n)) || []).map(s => new Bot(e, this, t, s, void 0));
    }
    async editTreeItem(e, t, n) {
      const i = await this.trees.get(e)?.editItem?.(t.id, n);
      i && Object.assign(t, i);
    }
    getVariableContext(e, t) {
      const n = {
        sessionId: t.getSession()?.getId() || "",
        containerId: t.parent instanceof Yx ? t.reference : void 0,
        threadId: e,
        variable: {
          name: t.name,
          value: t.value,
          type: t.type,
          evaluateName: t.evaluateName,
          variablesReference: t.reference || 0,
          indexedVariables: t.indexedVariables,
          memoryReference: t.memoryReference,
          namedVariables: t.namedVariables,
          presentationHint: t.presentationHint
        }
      };
      for (let i = t; i instanceof Yx; i = i.parent) i.parent instanceof MGn && (n.frameId = i.parent.stackFrame.frameId);
      return n;
    }
    processExtensionRegistration(e) {
      const t = e.contributes?.debugVisualizers;
      if (t instanceof Array) for (const {
        when: n,
        id: i
      } of t) try {
        const r = he.deserialize(n);
        r && this.registrations.push({
          expr: r,
          id: i,
          extensionId: e.identifier
        });
      } catch (r) {
        this.logService.error(`Error processing debug visualizer registration from extension '${e.identifier.value}'`, r);
      }
    }
  };
Rta = re([C(0, Tn), C(1, Ua), C(2, Gn)], Rta);
var BWp = (e, t) => `${Bu.toKey(e)}\0${t}`,
  Vxy = Iw.registerExtensionPoint({
    extensionPoint: "debugVisualizers",
    jsonSchema: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: "Name of the debug visualizer"
          },
          when: {
            type: "string",
            description: "Condition when the debug visualizer is applicable"
          }
        },
        required: ["id", "when"]
      }
    },
    activationEventsGenerator: (e, t) => {
      for (const n of e) n.id && t.push(`onDebugVisualizer:${n.id}`);
    }
  });
V_(), Ct(), Ir();