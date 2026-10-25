var Ys = class extends X {
    constructor(e, t, i, s) {
      super(), this._terminal = e, this._capability = t, this._hooks = i, this._logService = s, this._register(e.parser.registerCsiHandler({
        final: "J"
      }, r => (r.length >= 1 && (r[0] === 2 || r[0] === 3) && i.clearCommandsInViewport(), !1)));
    }
    handleCommandStart(e) {
      const t = this._capability.currentCommand;
      t.commandStartX = this._terminal.buffer.active.cursorX, t.commandStartMarker = e?.marker || this._terminal.registerMarker(0), t.commandExecutedMarker?.dispose(), t.commandExecutedMarker = void 0, t.commandExecutedX = void 0;
      for (const i of this._hooks.commandMarkers) i.dispose();
      this._hooks.commandMarkers.length = 0, this._hooks.onCommandStartedEmitter.fire({
        marker: e?.marker || t.commandStartMarker,
        markProperties: e?.markProperties
      }), this._logService.debug("CommandDetectionCapability#handleCommandStart", t.commandStartX, t.commandStartMarker?.line);
    }
    handleCommandExecuted(e) {
      const t = this._capability.currentCommand;
      t.commandExecutedMarker = e?.marker || this._terminal.registerMarker(0), t.commandExecutedX = this._terminal.buffer.active.cursorX, this._logService.debug("CommandDetectionCapability#handleCommandExecuted", t.commandExecutedX, t.commandExecutedMarker?.line), !(!t.commandStartMarker || !t.commandExecutedMarker || t.commandStartX === void 0) && (t.command = this._capability.promptInputModel.ghostTextIndex > -1 ? this._capability.promptInputModel.value.substring(0, this._capability.promptInputModel.ghostTextIndex) : this._capability.promptInputModel.value, this._hooks.onCommandExecutedEmitter.fire(t));
    }
  },
  ei = class extends X {
    constructor(e, t, i, s) {
      super(), this._terminal = e, this._capability = t, this._hooks = i, this._logService = s, this._onCursorMoveListener = this._register(new Xe()), this._tryAdjustCommandStartMarkerScannedLineCount = 0, this._tryAdjustCommandStartMarkerPollCount = 0, this._register(e.parser.registerCsiHandler({
        final: "J"
      }, r => (r.length >= 1 && (r[0] === 2 || r[0] === 3) && this._hooks.clearCommandsInViewport(), !1))), this._register(this._capability.onBeforeCommandFinished(r => {
        (r.command.trim().toLowerCase() === "clear" || r.command.trim().toLowerCase() === "cls") && (this._tryAdjustCommandStartMarkerScheduler?.cancel(), this._tryAdjustCommandStartMarkerScheduler = void 0, this._hooks.clearCommandsInViewport(), this._capability.currentCommand.isInvalid = !0, this._hooks.onCurrentCommandInvalidatedEmitter.fire({
          reason: "windows"
        }));
      }));
    }
    preHandleResize(e) {
      const t = this._terminal.buffer.active.baseY,
        i = e.rows - this._hooks.dimensions.rows;
      i > 0 && this._waitForCursorMove().then(() => {
        const s = Math.min(i, t);
        for (let r = this._capability.commands.length - 1; r >= 0; r--) {
          const n = this._capability.commands[r];
          if (!n.marker || n.marker.line < t || n.commandStartLineContent === void 0) break;
          const o = this._terminal.buffer.active.getLine(n.marker.line);
          if (!o || o.translateToString(!0) === n.commandStartLineContent) continue;
          const a = n.marker.line - s;
          this._terminal.buffer.active.getLine(a)?.translateToString(!0) === n.commandStartLineContent && this._terminal._core._bufferService.buffer.lines.onDeleteEmitter.fire({
            index: this._terminal.buffer.active.baseY,
            amount: s
          });
        }
      });
    }
    handleCommandStart() {
      this._capability.currentCommand.commandStartX = this._terminal.buffer.active.cursorX, this._hooks.commandMarkers.length = 0;
      const e = this._capability.currentCommand.commandStartMarker = this._capability.currentCommand.promptStartMarker ? ti(this._terminal, this._capability.currentCommand.promptStartMarker) : this._terminal.registerMarker(0);
      this._capability.currentCommand.commandStartX = 0, this._tryAdjustCommandStartMarkerScannedLineCount = 0, this._tryAdjustCommandStartMarkerPollCount = 0, this._tryAdjustCommandStartMarkerScheduler = new gs(() => this._tryAdjustCommandStartMarker(e), 20), this._tryAdjustCommandStartMarkerScheduler.schedule();
    }
    _tryAdjustCommandStartMarker(e) {
      if (this._store.isDisposed) return;
      const t = this._terminal.buffer.active;
      let i = this._tryAdjustCommandStartMarkerScannedLineCount;
      for (; i < 10 && e.line + i < t.baseY + this._terminal.rows;) {
        if (this._cursorOnNextLine()) {
          const s = this._getWindowsPrompt(e.line + i);
          if (s) {
            const r = typeof s == "string" ? s : s.prompt;
            if (this._capability.currentCommand.commandStartMarker = this._terminal.registerMarker(0), typeof s == "object" && s.likelySingleLine) {
              this._logService.debug("CommandDetectionCapability#_tryAdjustCommandStartMarker adjusted promptStart", `${this._capability.currentCommand.promptStartMarker?.line} -> ${this._capability.currentCommand.commandStartMarker.line}`), this._capability.currentCommand.promptStartMarker?.dispose(), this._capability.currentCommand.promptStartMarker = ti(this._terminal, this._capability.currentCommand.commandStartMarker);
              const n = this._capability.commands.at(-1);
              n && this._capability.currentCommand.commandStartMarker.line !== n.endMarker?.line && (n.endMarker?.dispose(), n.endMarker = ti(this._terminal, this._capability.currentCommand.commandStartMarker));
            }
            this._capability.currentCommand.commandStartX = r.length, this._logService.debug("CommandDetectionCapability#_tryAdjustCommandStartMarker adjusted commandStart", `${e.line} -> ${this._capability.currentCommand.commandStartMarker.line}:${this._capability.currentCommand.commandStartX}`), this._flushPendingHandleCommandStartTask();
            return;
          }
        }
        i++;
      }
      i < 10 ? (this._tryAdjustCommandStartMarkerScannedLineCount = i, ++this._tryAdjustCommandStartMarkerPollCount < 10 ? this._tryAdjustCommandStartMarkerScheduler?.schedule() : this._flushPendingHandleCommandStartTask()) : this._flushPendingHandleCommandStartTask();
    }
    _flushPendingHandleCommandStartTask() {
      if (this._tryAdjustCommandStartMarkerScheduler && (this._tryAdjustCommandStartMarkerPollCount = 10, this._tryAdjustCommandStartMarkerScheduler.flush(), this._tryAdjustCommandStartMarkerScheduler = void 0), this._capability.currentCommand.commandExecutedMarker || (this._onCursorMoveListener.value = this._terminal.onCursorMove(() => {
        if (this._hooks.commandMarkers.length === 0 || this._hooks.commandMarkers[this._hooks.commandMarkers.length - 1].line !== this._terminal.buffer.active.cursorY) {
          const e = this._terminal.registerMarker(0);
          e && this._hooks.commandMarkers.push(e);
        }
      })), this._capability.currentCommand.commandStartMarker) {
        const e = this._terminal.buffer.active.getLine(this._capability.currentCommand.commandStartMarker.line);
        e && (this._capability.currentCommand.commandStartLineContent = e.translateToString(!0));
      }
      this._hooks.onCommandStartedEmitter.fire({
        marker: this._capability.currentCommand.commandStartMarker
      }), this._logService.debug("CommandDetectionCapability#_handleCommandStartWindows", this._capability.currentCommand.commandStartX, this._capability.currentCommand.commandStartMarker?.line);
    }
    handleCommandExecuted(e) {
      this._tryAdjustCommandStartMarkerScheduler && this._flushPendingHandleCommandStartTask(), this._onCursorMoveListener.clear(), this._evaluateCommandMarkers(), this._capability.currentCommand.commandExecutedX = this._terminal.buffer.active.cursorX, this._hooks.onCommandExecutedEmitter.fire(this._capability.currentCommand), this._logService.debug("CommandDetectionCapability#handleCommandExecuted", this._capability.currentCommand.commandExecutedX, this._capability.currentCommand.commandExecutedMarker?.line);
    }
    preHandleCommandFinished() {
      this._capability.currentCommand.commandExecutedMarker || (this._hooks.commandMarkers.length === 0 && (this._capability.currentCommand.commandStartMarker || (this._capability.currentCommand.commandStartMarker = this._terminal.registerMarker(0)), this._capability.currentCommand.commandStartMarker && this._hooks.commandMarkers.push(this._capability.currentCommand.commandStartMarker)), this._evaluateCommandMarkers());
    }
    postHandleCommandFinished() {
      const e = this._capability.currentCommand,
        t = e.command,
        i = e.commandStartMarker?.line,
        s = e.commandExecutedMarker?.line;
      if (!t || t.length === 0 || i === void 0 || i === -1 || s === void 0 || s === -1) return;
      let r = 0,
        n = !1;
      for (let o = i; o <= s; o++) {
        const a = this._terminal.buffer.active.getLine(o);
        if (!a) break;
        const l = a.translateToString(!0);
        for (let c = 0; c < l.length; c++) {
          for (; t.length < r && t[r] === " ";) r++;
          if (l[c] === t[r] && r++, r === t.length) {
            const h = c >= this._terminal.cols - 1;
            e.commandExecutedMarker = this._terminal.registerMarker(o - (this._terminal.buffer.active.baseY + this._terminal.buffer.active.cursorY) + (h ? 1 : 0)), e.commandExecutedX = h ? 0 : c + 1, n = !0;
            break;
          }
        }
        if (n) break;
      }
    }
    _evaluateCommandMarkers() {
      if (this._hooks.commandMarkers.length !== 0) {
        if (this._hooks.commandMarkers = this._hooks.commandMarkers.sort((e, t) => e.line - t.line), this._capability.currentCommand.commandStartMarker = this._hooks.commandMarkers[0], this._capability.currentCommand.commandStartMarker) {
          const e = this._terminal.buffer.active.getLine(this._capability.currentCommand.commandStartMarker.line);
          e && (this._capability.currentCommand.commandStartLineContent = e.translateToString(!0));
        }
        this._capability.currentCommand.commandExecutedMarker = this._hooks.commandMarkers[this._hooks.commandMarkers.length - 1], this._hooks.onCommandExecutedEmitter.fire(this._capability.currentCommand);
      }
    }
    _cursorOnNextLine() {
      const e = this._capability.commands.at(-1);
      if (!e) return !0;
      const t = this._terminal.buffer.active.baseY + this._terminal.buffer.active.cursorY,
        i = (e.endMarker ? e.endMarker.line : e.marker?.line) ?? -1;
      return t > i;
    }
    _waitForCursorMove() {
      const e = this._terminal.buffer.active.cursorX,
        t = this._terminal.buffer.active.cursorY;
      let i = 0;
      return new Promise((s, r) => {
        const n = setInterval(() => {
          if (e !== this._terminal.buffer.active.cursorX || t !== this._terminal.buffer.active.cursorY) {
            s(), clearInterval(n);
            return;
          }
          i += 10, i > 1e3 && (clearInterval(n), s());
        }, 10);
      });
    }
    _getWindowsPrompt(e = this._terminal.buffer.active.baseY + this._terminal.buffer.active.cursorY) {
      const t = this._terminal.buffer.active.getLine(e);
      if (!t) return;
      const i = t.translateToString(!0);
      if (!i) return;
      const s = i.match(/(?<prompt>(\(.+\)\s)?(?:PS.+>\s?))/)?.groups?.prompt;
      if (s) {
        const l = this._adjustPrompt(s, i, ">");
        if (l) return {
          prompt: l,
          likelySingleLine: !0
        };
      }
      const r = i.match(/.*\u276f(?=[^\u276f]*$)/g)?.[0];
      if (r) {
        const l = this._adjustPrompt(r, i, "\u276F");
        if (l) return l;
      }
      const n = i.match(/^(?<prompt>\$)/)?.groups?.prompt;
      if (n) {
        const l = this._adjustPrompt(n, i, "$");
        if (l) return l;
      }
      const o = i.match(/^(?<prompt>>>> )/g)?.groups?.prompt;
      if (o) return {
        prompt: o,
        likelySingleLine: !0
      };
      if (this._capability.promptTerminator && i.trim().endsWith(this._capability.promptTerminator)) {
        const l = this._adjustPrompt(i, i, this._capability.promptTerminator);
        if (l) return l;
      }
      const a = i.match(/^(?<prompt>(\(.+\)\s)?(?:[A-Z]:\\.*>))/);
      return a?.groups?.prompt ? {
        prompt: a.groups.prompt,
        likelySingleLine: !0
      } : void 0;
    }
    _adjustPrompt(e, t, i) {
      if (e) return t === e && e.endsWith(i) && (e += " "), e;
    }
  };
ei = v([Be(3, st)], ei);
function ti(e, t, i = 0) {
  return e.registerMarker(t.line - (e.buffer.active.baseY + e.buffer.active.cursorY) + i);
}
p();
var cu = class extends X {
  constructor() {
    super(...arguments), this.type = 0, this._cwd = "", this._cwds = new Map(), this._onDidChangeCwd = this._register(new k()), this.onDidChangeCwd = this._onDidChangeCwd.event;
  }
  get cwds() {
    return Array.from(this._cwds.keys());
  }
  getCwd() {
    return this._cwd;
  }
  updateCwd(e) {
    const t = this._cwd !== e;
    this._cwd = e;
    const i = this._cwds.get(this._cwd) || 0;
    this._cwds.delete(this._cwd), this._cwds.set(this._cwd, i + 1), t && this._onDidChangeCwd.fire(e);
  }
};
p();
var hu = class extends Ee {
  constructor(e, t) {
    super(), this._terminal = e, this._onDidExecuteText = t, this.type = 3, this._commands = [], this._onCommandFinished = this.add(new k()), this.onCommandFinished = this._onCommandFinished.event, this.add(this._terminal.onData(i => this._onData(i))), this.add(this._terminal.parser.registerCsiHandler({
      final: "J"
    }, i => (i.length >= 1 && (i[0] === 2 || i[0] === 3) && this._clearCommandsInViewport(), !1))), this._onDidExecuteText && this.add(this._onDidExecuteText(() => this._onEnter()));
  }
  get commands() {
    return this._commands;
  }
  _onData(e) {
    e === "\r" && this._onEnter();
  }
  _onEnter() {
    if (this._terminal && this._terminal.buffer.active.cursorX >= 2) {
      const e = this._terminal.registerMarker(0);
      e && (this._commands.push(e), this._onCommandFinished.fire(e));
    }
  }
  _clearCommandsInViewport() {
    let e = 0;
    for (let t = this._commands.length - 1; t >= 0 && !(this._commands[t].line < this._terminal.buffer.active.baseY); t--) e++;
    this._commands.splice(this._commands.length - e, e);
  }
  clearCommands() {
    this._commands.length = 0;
  }
};
p();
var uu = class extends X {
  constructor(e) {
    super(), this._terminal = e, this.type = 4, this._idToMarkerMap = new Map(), this._anonymousMarkers = new Map(), this._onMarkAdded = this._register(new k()), this.onMarkAdded = this._onMarkAdded.event;
  }
  *markers() {
    for (const e of this._idToMarkerMap.values()) yield e;
    for (const e of this._anonymousMarkers.values()) yield e;
  }
  addMark(e) {
    const t = e?.marker || this._terminal.registerMarker(),
      i = e?.id;
    t && (i ? (this._idToMarkerMap.set(i, t), t.onDispose(() => this._idToMarkerMap.delete(i))) : (this._anonymousMarkers.set(t.id, t), t.onDispose(() => this._anonymousMarkers.delete(t.id))), this._onMarkAdded.fire({
      marker: t,
      id: i,
      hidden: e?.hidden,
      hoverMessage: e?.hoverMessage
    }));
  }
  getMark(e) {
    return this._idToMarkerMap.get(e);
  }
};
p();
var du = class extends X {
  constructor() {
    super(...arguments), this.type = 5, this._env = {
      value: new Map(),
      isTrusted: !0
    }, this._onDidChangeEnv = this._register(new k()), this.onDidChangeEnv = this._onDidChangeEnv.event;
  }
  get env() {
    return this._createStateObject();
  }
  setEnvironment(e, t) {
    if (!xi(this.env.value, e)) {
      this._env.value.clear();
      for (const [i, s] of Object.entries(e)) s !== void 0 && this._env.value.set(i, s);
      this._env.isTrusted = t, this._fireEnvChange();
    }
  }
  startEnvironmentSingleVar(e, t) {
    e ? this._pendingEnv = {
      value: new Map(),
      isTrusted: t
    } : this._pendingEnv = {
      value: new Map(this._env.value),
      isTrusted: this._env.isTrusted && t
    };
  }
  setEnvironmentSingleVar(e, t, i) {
    this._pendingEnv && e !== void 0 && t !== void 0 && (this._pendingEnv.value.set(e, t), this._pendingEnv.isTrusted &&= i);
  }
  endEnvironmentSingleVar(e) {
    if (!this._pendingEnv) return;
    this._pendingEnv.isTrusted &&= e, !Oa(this._env.value, this._pendingEnv.value) && (this._env = this._pendingEnv, this._fireEnvChange()), this._pendingEnv = void 0;
  }
  deleteEnvironmentSingleVar(e, t, i) {
    this._pendingEnv && e !== void 0 && t !== void 0 && (this._pendingEnv.value.delete(e), this._pendingEnv.isTrusted &&= i);
  }
  _fireEnvChange() {
    this._onDidChangeEnv.fire(this._createStateObject());
  }
  _createStateObject() {
    return {
      value: Object.fromEntries(this._env.value),
      isTrusted: this._env.isTrusted
    };
  }
};
p();
var fu = class extends X {
    constructor() {
      super(...arguments), this.type = 6, this._onPromptTypeChanged = this._register(new k()), this.onPromptTypeChanged = this._onPromptTypeChanged.event;
    }
    get promptType() {
      return this._promptType;
    }
    setPromptType(e) {
      this._promptType = e, this._onPromptTypeChanged.fire(e);
    }
  },
  _u = class extends X {
    constructor(e, t, i, s) {
      super(), this._nonce = e, this._disableShellIntegrationReporting = t, this._onDidExecuteText = i, this._logService = s, this.capabilities = this._register(new au()), this._seenSequences = new Set(), this._status = 0, this._onDidChangeStatus = this._register(new k()), this.onDidChangeStatus = this._onDidChangeStatus.event, this._onDidChangeSeenSequences = this._register(new k()), this.onDidChangeSeenSequences = this._onDidChangeSeenSequences.event, this._register(_e(() => {
        this._clearActivationTimeout();
      }));
    }
    get seenSequences() {
      return this._seenSequences;
    }
    get status() {
      return this._status;
    }
    activate(e) {
      this._terminal = e, this.capabilities.add(3, this._register(new hu(this._terminal, this._onDidExecuteText))), this._register(e.parser.registerOscHandler(633, t => this._handleVSCodeSequence(t))), this._register(e.parser.registerOscHandler(1337, t => this._doHandleITermSequence(t))), this._register(e.parser.registerOscHandler(133, t => this._handleFinalTermSequence(t))), this._register(e.parser.registerOscHandler(7, t => this._doHandleSetCwd(t))), this._register(e.parser.registerOscHandler(9, t => this._doHandleSetWindowsFriendlyCwd(t))), this._ensureCapabilitiesOrLogFailure();
    }
    getMarkerId(e, t) {
      this._createOrGetBufferMarkDetection(e).getMark(t);
    }
    _markSequenceSeen(e) {
      this._seenSequences.has(e) || (this._seenSequences.add(e), this._onDidChangeSeenSequences.fire(this._seenSequences));
    }
    _handleFinalTermSequence(e) {
      const t = this._doHandleFinalTermSequence(e);
      return this._status === 0 && (this._status = 1, this._onDidChangeStatus.fire(this._status)), t;
    }
    _doHandleFinalTermSequence(e) {
      if (!this._terminal) return !1;
      const [t, ...i] = e.split(";");
      switch (this._markSequenceSeen(t), t) {
        case "A":
          return this._createOrGetCommandDetection(this._terminal).handlePromptStart(), !0;
        case "B":
          return this._createOrGetCommandDetection(this._terminal).handleCommandStart({
            ignoreCommandLine: !0
          }), !0;
        case "C":
          return this._createOrGetCommandDetection(this._terminal).handleCommandExecuted(), !0;
        case "D":
          {
            let s;
            if (i.length === 1) {
              const r = parseInt(i[0]);
              s = Number.isNaN(r) ? void 0 : r;
            }
            return this._createOrGetCommandDetection(this._terminal).handleCommandFinished(s), !0;
          }
      }
      return !1;
    }
    _handleVSCodeSequence(e) {
      const t = this._doHandleVSCodeSequence(e);
      return t && this._clearActivationTimeout(), this._status !== 2 && (this._status = 2, this._onDidChangeStatus.fire(this._status)), t;
    }
    _ensureCapabilitiesOrLogFailure() {
      this._disableShellIntegrationReporting || (this._activationTimeout = setTimeout(() => {
        !this.capabilities.get(2) && !this.capabilities.get(0) && this._logService.warn("Shell integration failed to add capabilities within 10 seconds");
      }, 1e4));
    }
    _clearActivationTimeout() {
      this._activationTimeout !== void 0 && (clearTimeout(this._activationTimeout), this._activationTimeout = void 0);
    }
    _doHandleVSCodeSequence(e) {
      if (!this._terminal) return !1;
      const t = e.indexOf(";"),
        i = t === -1 ? e : e.substring(0, t);
      this._markSequenceSeen(i);
      const s = t === -1 ? [] : e.substring(t + 1).split(";");
      switch (i) {
        case "A":
          return this._createOrGetCommandDetection(this._terminal).handlePromptStart(), !0;
        case "B":
          return this._createOrGetCommandDetection(this._terminal).handleCommandStart(), !0;
        case "C":
          return this._createOrGetCommandDetection(this._terminal).handleCommandExecuted(), !0;
        case "D":
          {
            const r = s[0];
            let n;
            if (r !== void 0) {
              const o = parseInt(r);
              n = Number.isNaN(o) ? void 0 : o;
            }
            return this._createOrGetCommandDetection(this._terminal).handleCommandFinished(n), !0;
          }
        case "E":
          {
            const r = s[0],
              n = s[1];
            let o;
            return r !== void 0 ? o = ii(r) : o = "", this._createOrGetCommandDetection(this._terminal).setCommandLine(o, n === this._nonce), !0;
          }
        case "F":
          return this._createOrGetCommandDetection(this._terminal).handleContinuationStart(), !0;
        case "G":
          return this._createOrGetCommandDetection(this._terminal).handleContinuationEnd(), !0;
        case "EnvJson":
          {
            const r = s[0],
              n = s[1];
            if (r !== void 0) try {
              const o = JSON.parse(ii(r));
              this._createOrGetShellEnvDetection().setEnvironment(o, n === this._nonce);
            } catch {
              this._logService.warn("Failed to parse environment from shell integration sequence", r);
            }
            return !0;
          }
        case "EnvSingleStart":
          return this._createOrGetShellEnvDetection().startEnvironmentSingleVar(s[0] === "1", s[1] === this._nonce), !0;
        case "EnvSingleDelete":
          {
            const r = s[0],
              n = s[1],
              o = s[2];
            if (r !== void 0 && n !== void 0) {
              const a = ii(n);
              this._createOrGetShellEnvDetection().deleteEnvironmentSingleVar(r, a, o === this._nonce);
            }
            return !0;
          }
        case "EnvSingleEntry":
          {
            const r = s[0],
              n = s[1],
              o = s[2];
            if (r !== void 0 && n !== void 0) {
              const a = ii(n);
              this._createOrGetShellEnvDetection().setEnvironmentSingleVar(r, a, o === this._nonce);
            }
            return !0;
          }
        case "EnvSingleEnd":
          return this._createOrGetShellEnvDetection().endEnvironmentSingleVar(s[0] === this._nonce), !0;
        case "H":
          return this._createOrGetCommandDetection(this._terminal).handleRightPromptStart(), !0;
        case "I":
          return this._createOrGetCommandDetection(this._terminal).handleRightPromptEnd(), !0;
        case "P":
          {
            const r = s[0],
              n = r !== void 0 ? ii(r) : "",
              {
                key: o,
                value: a
              } = No(n);
            if (a === void 0) return !0;
            switch (o) {
              case "ContinuationPrompt":
                return this._updateContinuationPrompt(ol(a)), !0;
              case "Cwd":
                return this._updateCwd(a), !0;
              case "IsWindows":
                return this._createOrGetCommandDetection(this._terminal).setIsWindowsPty(a === "True"), !0;
              case "HasRichCommandDetection":
                return this._createOrGetCommandDetection(this._terminal).setHasRichCommandDetection(a === "True"), !0;
              case "Prompt":
                {
                  const l = a.replace(/\x1b\[[0-9;]*m/g, "");
                  return this._updatePromptTerminator(l), !0;
                }
              case "PromptType":
                return this._createOrGetPromptTypeDetection().setPromptType(a), !0;
              case "Task":
                return this._createOrGetBufferMarkDetection(this._terminal), this.capabilities.get(2)?.setIsCommandStorageDisabled(), !0;
            }
          }
        case "SetMark":
          return this._createOrGetBufferMarkDetection(this._terminal).addMark(pu(s)), !0;
      }
      return !1;
    }
    _updateContinuationPrompt(e) {
      this._terminal && this._createOrGetCommandDetection(this._terminal).setContinuationPrompt(e);
    }
    _updatePromptTerminator(e) {
      if (!this._terminal) return;
      const t = e.substring(e.lastIndexOf(`
`) + 1),
        i = t.substring(t.lastIndexOf(" "));
      i && this._createOrGetCommandDetection(this._terminal).setPromptTerminator(i, t);
    }
    _updateCwd(e) {
      e = Wh(e), this._createOrGetCwdDetection().updateCwd(e), this.capabilities.get(2)?.setCwd(e);
    }
    _doHandleITermSequence(e) {
      if (!this._terminal) return !1;
      const [t] = e.split(";");
      switch (this._markSequenceSeen(`1337;${t}`), t) {
        case "SetMark":
          this._createOrGetBufferMarkDetection(this._terminal).addMark();
        default:
          {
            const {
              key: i,
              value: s
            } = No(t);
            if (s === void 0) return !0;
            switch (i) {
              case "CurrentDir":
                return this._updateCwd(s), !0;
            }
          }
      }
      return !1;
    }
    _doHandleSetWindowsFriendlyCwd(e) {
      if (!this._terminal) return !1;
      const [t, ...i] = e.split(";");
      switch (this._markSequenceSeen(`9;${t}`), t) {
        case "9":
          return i.length && this._updateCwd(i[0]), !0;
      }
      return !1;
    }
    _doHandleSetCwd(e) {
      if (!this._terminal) return !1;
      const [t] = e.split(";");
      if (this._markSequenceSeen(`7;${t}`), t.match(/^file:\/\/.*\//)) {
        const i = H.parse(t);
        if (i.path && i.path.length > 0) return this._updateCwd(i.path), !0;
      }
      return !1;
    }
    serialize() {
      return !this._terminal || !this.capabilities.has(2) ? {
        isWindowsPty: !1,
        hasRichCommandDetection: !1,
        commands: [],
        promptInputModel: void 0
      } : this._createOrGetCommandDetection(this._terminal).serialize();
    }
    deserialize(e) {
      if (!this._terminal) throw new Error("Cannot restore commands before addon is activated");
      const t = this._createOrGetCommandDetection(this._terminal);
      t.deserialize(e), t.cwd && this._updateCwd(t.cwd);
    }
    _createOrGetCwdDetection() {
      let e = this.capabilities.get(0);
      return e || (e = this._register(new cu()), this.capabilities.add(0, e)), e;
    }
    _createOrGetCommandDetection(e) {
      let t = this.capabilities.get(2);
      return t || (t = this._register(new $i(e, this._logService)), this.capabilities.add(2, t)), t;
    }
    _createOrGetBufferMarkDetection(e) {
      let t = this.capabilities.get(4);
      return t || (t = this._register(new uu(e)), this.capabilities.add(4, t)), t;
    }
    _createOrGetShellEnvDetection() {
      let e = this.capabilities.get(5);
      return e || (e = this._register(new du()), this.capabilities.add(5, e)), e;
    }
    _createOrGetPromptTypeDetection() {
      let e = this.capabilities.get(6);
      return e || (e = this._register(new fu()), this.capabilities.add(6, e)), e;
    }
  };
function ii(e) {
  return e.replaceAll(/\\(\\|x([0-9a-f]{2}))/gi, (t, i, s) => s ? String.fromCharCode(parseInt(s, 16)) : i);
}
function No(e) {
  const t = e.indexOf("=");
  return t === -1 ? {
    key: e,
    value: void 0
  } : {
    key: e.substring(0, t),
    value: e.substring(1 + t)
  };
}
function pu(e) {
  let t,
    i = !1;
  for (const s of e) s !== void 0 && (s === "Hidden" && (i = !0), s.startsWith("Id=") && (t = s.substring(3)));
  return {
    id: t,
    hidden: i
  };
}
p();
function mu(e, t = {}) {
  let i = "";
  return t.excludeLeadingNewLine || (i += `\r
`), i += "\x1B[0m\x1B[7m * ", t.loudFormatting ? i += "\x1B[0;104m" : i += "\x1B[0m", i += ` ${e} \x1B[0m
\r`, i;
}
p();
function Qs(e) {
  const t = [];
  typeof e == "number" && t.push("code/timeOrigin", e);
  function i(n, o) {
    t.push(n, o?.startTime ?? Date.now());
  }
  function s() {
    const n = [];
    for (let o = 0; o < t.length; o += 2) n.push({
      name: t[o],
      startTime: t[o + 1]
    });
    return n;
  }
  function r(n) {
    for (let o = t.length - 2; o >= 0; o -= 2) t[o] === n && t.splice(o, 2);
  }
  return {
    mark: i,
    getMarks: s,
    clearMarks: r
  };
}
function gu() {
  if (typeof performance == "object" && typeof performance.mark == "function" && !performance.nodeTiming) {
    if (typeof performance.timeOrigin != "number" && !performance.timing) return Qs();
    {
      const e = new Map();
      return {
        mark(t, i) {
          if (!e.has(t)) {
            const [s] = performance.getEntriesByName(t, "mark");
            s && e.set(t, s.startTime);
          }
          e.has(t) && performance.clearMarks(t), performance.mark(t, i);
        },
        clearMarks(t) {
          e.delete(t), performance.clearMarks(t);
        },
        getMarks() {
          let t = performance.timeOrigin;
          typeof t != "number" && (t = performance.timing.navigationStart || performance.timing.redirectStart || performance.timing.fetchStart);
          const i = [];
          for (const [r, n] of e) i.push({
            name: r,
            startTime: n
          });
          for (const r of performance.getEntriesByType("mark")) i.push({
            name: r.name,
            startTime: r.startTime
          });
          i.sort((r, n) => r.startTime - n.startTime);
          const s = [{
            name: "code/timeOrigin",
            startTime: Math.round(t)
          }];
          for (const r of i) s.push({
            name: r.name,
            startTime: Math.round(t + r.startTime)
          });
          return s;
        }
      };
    }
  } else if (typeof process == "object") {
    const e = performance?.timeOrigin;
    return Qs(e);
  } else return console.trace("perf-util loaded in UNKNOWN environment"), Qs();
}
function vu(e) {
  return e.MonacoPerformanceMarks || (e.MonacoPerformanceMarks = gu()), e.MonacoPerformanceMarks;
}
var Js = vu(globalThis),
  si = Js.mark,
  yu = Js.getMarks,
  P0 = Js.clearMarks;
import wu from "@xterm/headless";
p(), p();
var bu = class extends X {
    constructor(e, t, i, s) {
      super(), this._pointer = 0, this._paused = !1, this._throttled = !1, this._register(e.onProcessData(r => {
        if (this._paused || this._throttled) return;
        const n = typeof r == "string" ? r : r.data;
        for (let o = 0; o < n.length; o++) n[o] === t[this._pointer] ? this._pointer++ : this._reset(), this._pointer === t.length && (s.debug(`Auto reply match: "${t}", response: "${i}"`), e.input(i), this._throttled = !0, ze(1e3).then(() => this._throttled = !1), this._reset());
      }));
    }
    _reset() {
      this._pointer = 0;
    }
    handleResize() {
      N && (this._paused = !0);
    }
    handleInput() {
      this._paused = !1;
    }
  },
  Zs = class {
    constructor(e) {
      this._logService = e, this._autoReplies = new Map(), this._terminalProcesses = new Map(), this._autoResponders = new Map();
    }
    async installAutoReply(e, t) {
      this._autoReplies.set(e, t);
      for (const i of this._autoResponders.keys()) {
        const s = this._terminalProcesses.get(i);
        if (!s) {
          this._logService.error("Could not find terminal process to install auto reply");
          continue;
        }
        this._processInstallAutoReply(i, s, e, t);
      }
    }
    async uninstallAllAutoReplies() {
      for (const e of this._autoReplies.keys()) for (const t of this._autoResponders.values()) t.get(e)?.dispose(), t.delete(e);
    }
    handleProcessReady(e, t) {
      const i = this._autoResponders.get(e);
      if (i) for (const s of i.values()) s.dispose();
      this._terminalProcesses.set(e, t), this._autoResponders.set(e, new Map());
      for (const [s, r] of this._autoReplies.entries()) this._processInstallAutoReply(e, t, s, r);
    }
    handleProcessDispose(e) {
      const t = this._autoResponders.get(e);
      if (t) {
        for (const i of t.values()) i.dispose();
        t.clear();
      }
      this._autoResponders.delete(e), this._terminalProcesses.delete(e);
    }
    handleProcessInput(e, t) {
      const i = this._autoResponders.get(e);
      if (i) for (const s of i.values()) s.handleInput();
    }
    handleProcessResize(e, t, i) {
      const s = this._autoResponders.get(e);
      if (s) for (const r of s.values()) r.handleResize();
    }
    _processInstallAutoReply(e, t, i, s) {
      const r = this._autoResponders.get(e);
      r && (r.get(i)?.dispose(), r.set(i, new bu(t, i, s, this._logService)));
    }
  };
Zs = v([Be(0, st)], Zs);
var {
  Terminal: Eu
} = wu;
function M(e, t, i) {
  if (typeof i.value != "function") throw new Error("not supported");
  const s = "value",
    r = i.value;
  i[s] = async function (...n) {
    this.traceRpcArgs.logService.getLevel() === ie.Trace && this.traceRpcArgs.logService.trace(`[RPC Request] PtyService#${r.name}(${n.map(a => JSON.stringify(a)).join(", ")})`), this.traceRpcArgs.simulatedLatency && (await ze(this.traceRpcArgs.simulatedLatency));
    let o;
    try {
      o = await r.apply(this, n);
    } catch (a) {
      throw this.traceRpcArgs.logService.error(`[RPC Response] PtyService#${r.name}`, a), a;
    }
    return this.traceRpcArgs.logService.getLevel() === ie.Trace && this.traceRpcArgs.logService.trace(`[RPC Response] PtyService#${r.name}`, o), o;
  };
}