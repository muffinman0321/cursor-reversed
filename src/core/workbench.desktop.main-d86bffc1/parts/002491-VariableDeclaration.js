var Uxy = !1,
  RGn = class iJ {
    constructor(t, n, i, r, s = 0, o = 0, a = void 0, c = 0, l = void 0, u = void 0, h = void 0) {
      this.session = t, this.threadId = n, this._reference = i, this.id = r, this.namedVariables = s, this.indexedVariables = o, this.memoryReference = a, this.startOfVariables = c, this.presentationHint = l, this.valueLocationReference = u, this.stackFrameForAiDebugger = h, this.valueChanged = !1, this._value = "";
    }
    get reference() {
      return this._reference;
    }
    set reference(t) {
      this._reference = t, this.children = void 0;
    }
    async evaluateLazy() {
      if (typeof this.reference > "u") return;
      const t = await this.session.variables(this.reference, this.threadId, void 0, void 0, void 0);
      if (!t || !t.body || !t.body.variables || t.body.variables.length !== 1) return;
      const n = t.body.variables[0];
      this.reference = n.variablesReference, this._value = n.value, this.namedVariables = n.namedVariables, this.indexedVariables = n.indexedVariables, this.memoryReference = n.memoryReference, this.presentationHint = n.presentationHint, this.valueLocationReference = n.valueLocationReference, this.adoptLazyResponse(n);
    }
    adoptLazyResponse(t) {}
    getChildren() {
      return this.children || (this.children = this.doGetChildren()), this.children;
    }
    async doGetChildren() {
      if (!this.hasChildren) return [];
      if (!this.getChildrenInChunks) return this.fetchVariables(void 0, void 0, void 0);
      const t = this.namedVariables ? await this.fetchVariables(void 0, void 0, "named") : [];
      let n = iJ.BASE_CHUNK_SIZE;
      for (; this.indexedVariables && this.indexedVariables > n * iJ.BASE_CHUNK_SIZE;) n *= iJ.BASE_CHUNK_SIZE;
      if (this.indexedVariables && this.indexedVariables > n) {
        const r = Math.ceil(this.indexedVariables / n);
        for (let s = 0; s < r; s++) {
          const o = (this.startOfVariables || 0) + s * n,
            a = Math.min(n, this.indexedVariables - s * n);
          t.push(new Yx(this.session, this.threadId, this, this.reference, `[${o}..${o + a - 1}]`, "", "", void 0, a, void 0, {
            kind: "virtual"
          }, void 0, void 0, !0, o));
        }
        return t;
      }
      const i = await this.fetchVariables(this.startOfVariables, this.indexedVariables, "indexed");
      return t.concat(i);
    }
    getId() {
      return this.id;
    }
    getSession() {
      return this.session;
    }
    get value() {
      return this._value;
    }
    get hasChildren() {
      return !!this.reference && this.reference > 0 && !this.presentationHint?.lazy;
    }
    async fetchVariables(t, n, i) {
      try {
        const r = await this.session.variables(this.reference || 0, this.threadId, i, t, n);
        if (!r || !r.body || !r.body.variables) return [];
        const s = new Map(),
          o = r.body.variables.filter(a => !!a).map(a => {
            if (ns(a.value) && ns(a.name) && typeof a.variablesReference == "number") {
              const c = s.get(a.name) || 0,
                l = c > 0 ? c.toString() : "";
              return s.set(a.name, c + 1), new Yx(this.session, this.threadId, this, a.variablesReference, a.name, a.evaluateName, a.value, a.namedVariables, a.indexedVariables, a.memoryReference, a.presentationHint, a.type, a.__vscodeVariableMenuContext, !0, 0, l, a.declarationLocationReference, a.valueLocationReference);
            }
            return new Yx(this.session, this.threadId, this, 0, "", void 0, k(6118, null), 0, 0, void 0, {
              kind: "virtual"
            }, void 0, void 0, !1);
          });
        return this.session.autoExpandLazyVariables && (await Promise.all(o.map(a => a.presentationHint?.lazy && a.evaluateLazy()))), o;
      } catch (r) {
        return [new Yx(this.session, this.threadId, this, 0, "", void 0, r.message, 0, 0, void 0, {
          kind: "virtual"
        }, void 0, void 0, !1)];
      }
    }
    get getChildrenInChunks() {
      return !!this.indexedVariables;
    }
    set value(t) {
      if (this._value = t, this.valueChanged = !!iJ.allValues.get(this.getId()) && iJ.allValues.get(this.getId()) !== KR.DEFAULT_VALUE && iJ.allValues.get(this.getId()) !== t, Uxy && (this.valueChanged || !iJ.allValuesWithHistory.has(this.getId())) && iJ.watchExpressions.has(this.getId()) && t !== "not available") {
        let n;
        if (this.stackFrameForAiDebugger !== void 0 && (n = {
          uri: this.stackFrameForAiDebugger.source.uri,
          line: this.stackFrameForAiDebugger.range.startLineNumber,
          column: this.stackFrameForAiDebugger.range.startColumn
        }), iJ.allValuesWithHistory.has(this.getId())) {
          const i = iJ.allValuesWithHistory.get(this.getId());
          i.push({
            value: t,
            source: n
          }), i.length > 200 && i.shift();
        } else iJ.allValuesWithHistory.set(this.getId(), [{
          value: t,
          source: n
        }]);
        for (const [i, r] of iJ.allValuesWithHistory) iJ.watchExpressions.has(i) || iJ.allValuesWithHistory.delete(i);
      }
      iJ.allValues.set(this.getId(), t);
    }
    toString() {
      return this.value;
    }
    async evaluateExpression(t, n, i, r, s = !1, o) {
      if (!n || !i && r !== "repl") return this.value = r === "repl" ? k(6119, null) : KR.DEFAULT_VALUE, this.reference = 0, !1;
      this.session = n, this.stackFrameForAiDebugger = i;
      try {
        const a = await n.evaluate(t, i ? i.frameId : void 0, r, o);
        return a && a.body ? (this.value = a.body.result || "", this.reference = a.body.variablesReference, this.namedVariables = a.body.namedVariables, this.indexedVariables = a.body.indexedVariables, this.memoryReference = a.body.memoryReference, this.type = a.body.type || this.type, this.presentationHint = a.body.presentationHint, this.valueLocationReference = a.body.valueLocationReference, !s && a.body.presentationHint?.lazy && (await this.evaluateLazy()), !0) : !1;
      } catch (a) {
        return this.value = a.message || "", this.reference = 0, !1;
      } finally {
        this.stackFrameForAiDebugger = void 0;
      }
    }
  };
RGn.allValues = new Map(), RGn.allValuesWithHistory = new Map(), RGn.watchExpressions = new Map(), RGn.BASE_CHUNK_SIZE = 100;
var Fot = RGn;
function xta(e, t) {
  t && t.body && (e.value = t.body.value || "", e.type = t.body.type || e.type, e.reference = t.body.variablesReference, e.namedVariables = t.body.namedVariables, e.indexedVariables = t.body.indexedVariables);
}
var Bot = class {
    constructor(e, t, n, i, r) {
      this.session = e, this.visualizer = t, this.treeId = n, this.treeItem = i, this.original = r, this.id = zn();
    }
    evaluateLazy() {
      return Promise.resolve();
    }
    getChildren() {
      return this.visualizer.getVisualizedChildren(this.session, this.treeId, this.treeItem.id);
    }
    getId() {
      return this.id;
    }
    get name() {
      return this.treeItem.label;
    }
    get value() {
      return this.treeItem.description || "";
    }
    get hasChildren() {
      return this.treeItem.collapsibleState !== 0;
    }
    getSession() {
      return this.session;
    }
    async edit(e) {
      try {
        return await this.visualizer.editTreeItem(this.treeId, this.treeItem, e), !0;
      } catch (t) {
        return this.errorMessage = t.message, !1;
      }
    }
  },
  LWp = class a8a extends Fot {
    constructor(t, n = zn()) {
      super(void 0, void 0, 0, n), this.name = t, this._onDidChangeValue = new be(), this.onDidChangeValue = this._onDidChangeValue.event, this.available = !1, t && (this.value = a8a.DEFAULT_VALUE);
    }
    async evaluate(t, n, i, r, s) {
      const o = this.value === a8a.DEFAULT_VALUE;
      this.available = await this.evaluateExpression(this.name, t, n, i, r, s), (o || this.valueChanged) && this._onDidChangeValue.fire(this);
    }
    toString() {
      return `${this.name}
${this.value}`;
    }
    async setExpression(t, n) {
      if (!this.session) return;
      const i = await this.session.setExpression(n.frameId, this.name, t);
      xta(this, i);
    }
  };
LWp.DEFAULT_VALUE = k(6120, null);
var KR = LWp,
  Yx = class extends Fot {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h = void 0, p = void 0, g = !0, f = 0, v = "", b = void 0, y = void 0) {
      super(e, t, i, `variable:${n.getId()}:${r}:${v}`, a, c, l, f, u, y), this.parent = n, this.name = r, this.evaluateName = s, this.variableMenuContext = p, this.available = g, this.declarationLocationReference = b, this.value = o || "", this.type = h;
    }
    getThreadId() {
      return this.threadId;
    }
    async setVariable(e, t) {
      if (this.session) try {
        if (this.session.capabilities.supportsSetExpression && !this.session.capabilities.supportsSetVariable && this.evaluateName) return this.setExpression(e, t);
        const n = await this.session.setVariable(this.parent.reference, this.name, e);
        xta(this, n);
      } catch (n) {
        this.errorMessage = n.message;
      }
    }
    async setExpression(e, t) {
      if (!this.session || !this.evaluateName) return;
      const n = await this.session.setExpression(t.frameId, this.evaluateName, e);
      xta(this, n);
    }
    toString() {
      return this.name ? `${this.name}: ${this.value}` : this.value;
    }
    adoptLazyResponse(e) {
      this.evaluateName = e.evaluateName;
    }
    toDebugProtocolObject() {
      return {
        name: this.name,
        variablesReference: this.reference || 0,
        memoryReference: this.memoryReference,
        value: this.value,
        evaluateName: this.evaluateName
      };
    }
  },
  MGn = class extends Fot {
    constructor(e, t, n, i, r, s, o, a) {
      super(e.thread.session, e.thread.threadId, i, `scope:${n}:${t}`, s, o), this.stackFrame = e, this.name = n, this.expensive = r, this.range = a;
    }
    toString() {
      return this.name;
    }
    toDebugProtocolObject() {
      return {
        name: this.name,
        variablesReference: this.reference || 0,
        expensive: this.expensive
      };
    }
  },
  NWp = class extends MGn {
    constructor(e, t, n) {
      super(e, t, n, 0, !1);
    }
    toString() {
      return this.name;
    }
  },
  vSe = class {
    constructor(e, t, n, i, r, s, o, a, c) {
      this.thread = e, this.frameId = t, this.source = n, this.name = i, this.presentationHint = r, this.range = s, this.index = o, this.canRestart = a, this.instructionPointerReference = c;
    }
    getId() {
      return `stackframe:${this.thread.getId()}:${this.index}:${this.source.name}`;
    }
    getScopes() {
      return this.scopes || (this.scopes = this.thread.session.scopes(this.frameId, this.thread.threadId).then(e => {
        if (!e || !e.body || !e.body.scopes) return [];
        const t = new Set();
        return e.body.scopes.map(n => {
          let i = 0;
          do i = cee(`${n.name}:${n.line}:${n.column}`, i); while (t.has(i));
          return t.add(i), new MGn(this, i, n.name, n.variablesReference, n.expensive, n.namedVariables, n.indexedVariables, n.line && n.column && n.endLine && n.endColumn ? new _t(n.line, n.column, n.endLine, n.endColumn) : void 0);
        });
      }, e => [new NWp(this, 0, e.message)])), this.scopes;
    }
    async getMostSpecificScopes(e) {
      const n = (await this.getScopes()).filter(s => !s.expensive);
      if (!n.some(s => !!s.range)) return n;
      const r = n.filter(s => s.range && _t.containsRange(s.range, e)).sort((s, o) => s.range.endLineNumber - s.range.startLineNumber - (o.range.endLineNumber - o.range.startLineNumber));
      return r.length ? r : n;
    }
    restart() {
      return this.thread.session.restartFrame(this.frameId, this.thread.threadId);
    }
    forgetScopes() {
      this.scopes = void 0;
    }
    toString() {
      const e = typeof this.range.startLineNumber == "number" ? `:${this.range.startLineNumber}` : "",
        t = `${this.source.inMemory ? this.source.name : this.source.uri.fsPath}${e}`;
      return t === Eta ? this.name : `${this.name} (${t})`;
    }
    async openInEditor(e, t, n, i) {
      const r = this.thread.stoppedDetails?.reason;
      if (this.instructionPointerReference && (r === "instruction breakpoint" || r === "step" && this.thread.lastSteppingGranularity === "instruction" || e.activeEditor instanceof Fxt)) return e.openEditor(Fxt.instance, {
        pinned: !0,
        revealIfOpened: !0
      });
      if (this.source.available) return this.source.openInEditor(e, this.range, t, n, i);
    }
    equals(e) {
      return this.name === e.name && e.thread === this.thread && this.frameId === e.frameId && e.source === this.source && _t.equalsRange(this.range, e.range);
    }
  },
  $xy = ["breakpoint", "step", "function breakpoint"],
  _We = class {
    constructor(e, t, n) {
      this.session = e, this.name = t, this.threadId = n, this.callStackCancellationTokens = [], this.reachedEndOfCallStack = !1, this.lastRecordingCallStackHistory = [], this.callStack = [], this.staleCallStack = [], this.stopped = !1;
    }
    getId() {
      return `thread:${this.session.getId()}:${this.threadId}`;
    }
    clearCallStack() {
      this.callStack.length && (this.staleCallStack = this.callStack), this.callStack = [], this.callStackCancellationTokens.forEach(e => e.dispose(!0)), this.callStackCancellationTokens = [];
    }
    getCallStack() {
      return this.callStack;
    }
    getStaleCallStack() {
      return this.staleCallStack;
    }
    getTopStackFrame() {
      const e = this.getCallStack(),
        t = this.stoppedDetails?.reason;
      return e.find(i => !!((t === "instruction breakpoint" || t === "step" && this.lastSteppingGranularity === "instruction") && i.instructionPointerReference || i.source && i.source.available && ($xy.includes(t) || !FJt(i))));
    }
    get stateLabel() {
      return this.stoppedDetails ? this.stoppedDetails.description || (this.stoppedDetails.reason ? k(6121, null, this.stoppedDetails.reason) : k(6122, null)) : k(6123, null);
    }
    async fetchCallStack(e = 20) {
      if (this.stopped) {
        const t = this.callStack.length,
          n = await this.getCallStackImpl(t, e);
        this.reachedEndOfCallStack = n.length < e, t < this.callStack.length && this.callStack.splice(t, this.callStack.length - t), this.callStack = this.callStack.concat(n || []), typeof this.stoppedDetails?.totalFrames == "number" && this.stoppedDetails.totalFrames === this.callStack.length && (this.reachedEndOfCallStack = !0);
      }
    }
    async getCallStackImpl(e, t) {
      try {
        const n = new So();
        this.callStackCancellationTokens.push(n);
        const i = await this.session.stackTrace(this.threadId, e, t, n.token);
        return !i || !i.body || n.token.isCancellationRequested ? [] : (this.stoppedDetails && (this.stoppedDetails.totalFrames = i.body.totalFrames), i.body.stackFrames.map((r, s) => {
          const o = this.session.getSource(r.source);
          return new vSe(this, r.id, o, r.name, r.presentationHint, new _t(r.line, r.column, r.endLine || r.line, r.endColumn || r.column), e + s, typeof r.canRestart == "boolean" ? r.canRestart : !0, r.instructionPointerReference);
        }));
      } catch (n) {
        return this.stoppedDetails && (this.stoppedDetails.framesErrorMessage = n.message), [];
      }
    }
    get exceptionInfo() {
      return this.stoppedDetails && this.stoppedDetails.reason === "exception" ? this.session.capabilities.supportsExceptionInfoRequest ? this.session.exceptionInfo(this.threadId) : Promise.resolve({
        description: this.stoppedDetails.text,
        breakMode: null
      }) : Promise.resolve(void 0);
    }
    next(e) {
      return this.session.next(this.threadId, e);
    }
    stepIn(e) {
      return this.session.stepIn(this.threadId, void 0, e);
    }
    stepOut(e) {
      return this.session.stepOut(this.threadId, e);
    }
    stepBack(e) {
      return this.session.stepBack(this.threadId, e);
    }
    continue() {
      return this.session.continue(this.threadId);
    }
    pause() {
      return this.session.pause(this.threadId);
    }
    terminate() {
      return this.session.terminateThreads([this.threadId]);
    }
    reverseContinue() {
      return this.session.reverseContinue(this.threadId);
    }
    async recordStepByStep(e, t) {
      this.lastRecordingCallStackHistory = [];
      const n = new Set();
      let i = 0;
      for (e.setIsRecording(!0); e.getIsRecording();) {
        if (!this.stopped) await this.pause();else {
          this.callStack.length === 0 && (await this.fetchCallStack(1));
          const o = this.callStack.at(0);
          if (o === void 0) continue;
          const a = `${o.source.uri.path}::${o.range.startLineNumber}:${o.range.startColumn}-${o.range.endLineNumber}:${o.range.endColumn}`;
          o.source.uri.path.includes("/node_modules/") ? await this.session.stepOut(this.threadId, "instruction") : await this.session.stepIn(this.threadId, void 0, "instruction"), n.add(a);
        }
        let r = 0;
        for (; !this.stopped && r < 1e5 && e.getIsRecording();) await new Promise(o => setTimeout(o, 0)), r++;
        if (!e.getIsRecording()) break;
        await this.fetchCallStack(1);
        const s = this.callStack.at(0);
        if (s !== void 0 && !s.source.uri.path.includes("/node_modules/")) {
          const o = {
            ...this.callStack[0]
          };
          this.lastRecordingCallStackHistory.push(o);
        }
        i++;
      }
      return this.session.continue(this.threadId);
    }
  },
  Hxy = (e, t, n, i = "memory") => Ae.from({
    scheme: Zbr,
    authority: e,
    path: "/" + encodeURIComponent(t) + `/${encodeURIComponent(i)}.bin`,
    query: n ? `?range=${n.fromOffset}:${n.toOffset}` : void 0
  }),
  Wxy = class extends Ee {
    constructor(e, t) {
      super(), this.memoryReference = e, this.session = t, this.invalidateEmitter = this._register(new be()), this.onDidInvalidate = this.invalidateEmitter.event, this.writable = !!this.session.capabilities.supportsWriteMemoryRequest, this._register(t.onDidInvalidateMemory(n => {
        n.body.memoryReference === e && this.invalidate(n.body.offset, n.body.count - n.body.offset);
      }));
    }
    async read(e, t) {
      const n = t - e,
        i = e,
        r = await this.session.readMemory(this.memoryReference, i, n);
      if (r === void 0 || !r.body?.data) return [{
        type: 1,
        offset: i,
        length: n
      }];
      let s;
      try {
        s = iN(r.body.data);
      } catch {
        return [{
          type: 2,
          offset: i,
          length: n,
          error: "Invalid base64 data from debug adapter"
        }];
      }
      const o = r.body.unreadableBytes || 0,
        a = n - o;
      if (s.byteLength < a) {
        const c = Ai.alloc(a - s.byteLength);
        c.buffer.fill(0), s = Ai.concat([s, c], a);
      } else s.byteLength > a && (s = s.slice(0, a));
      return o ? [{
        type: 0,
        offset: i,
        length: a,
        data: s
      }, {
        type: 1,
        offset: i + a,
        length: o
      }] : [{
        type: 0,
        offset: i,
        length: n,
        data: s
      }];
    }
    async write(e, t) {
      const i = (await this.session.writeMemory(this.memoryReference, e, vx(t), !0))?.body?.bytesWritten ?? t.byteLength;
      return this.invalidate(e, e + i), i;
    }
    dispose() {
      super.dispose();
    }
    invalidate(e, t) {
      this.invalidateEmitter.fire({
        fromOffset: e,
        toOffset: t
      });
    }
  },
  Gxy = class {
    constructor(e, t) {
      this.enabled = e, this.id = t;
    }
    getId() {
      return this.id;
    }
  };
function DGn(e, t) {
  return $3({
    supportsConditionalBreakpoints: !!t.supportsConditionalBreakpoints,
    supportsHitConditionalBreakpoints: !!t.supportsHitConditionalBreakpoints,
    supportsLogPoints: !!t.supportsLogPoints,
    supportsFunctionBreakpoints: !!t.supportsFunctionBreakpoints,
    supportsDataBreakpoints: !!t.supportsDataBreakpoints,
    supportsInstructionBreakpoints: !!t.supportsInstructionBreakpoints
  }, e);
}