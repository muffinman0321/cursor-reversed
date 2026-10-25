var Bi = class extends X {
  constructor(e, t, i, s, r) {
    super(), this._xterm = e, this._logService = r, this._state = 0, this._commandStartX = 0, this._lastUserInput = "", this._value = "", this._cursorIndex = 0, this._ghostTextIndex = -1, this._onDidStartInput = this._register(new k()), this.onDidStartInput = this._onDidStartInput.event, this._onDidChangeInput = this._register(new k()), this.onDidChangeInput = this._onDidChangeInput.event, this._onDidFinishInput = this._register(new k()), this.onDidFinishInput = this._onDidFinishInput.event, this._onDidInterrupt = this._register(new k()), this.onDidInterrupt = this._onDidInterrupt.event, this._register(Z.any(this._xterm.onCursorMove, this._xterm.onData, this._xterm.onWriteParsed)(() => this._sync())), this._register(this._xterm.onData(n => this._handleUserInput(n))), this._register(t(n => this._handleCommandStart(n))), this._register(i(() => this._handleCommandStartChanged())), this._register(s(() => this._handleCommandExecuted())), this._register(this.onDidStartInput(() => this._logCombinedStringIfTrace("PromptInputModel#onDidStartInput"))), this._register(this.onDidChangeInput(() => this._logCombinedStringIfTrace("PromptInputModel#onDidChangeInput"))), this._register(this.onDidFinishInput(() => this._logCombinedStringIfTrace("PromptInputModel#onDidFinishInput"))), this._register(this.onDidInterrupt(() => this._logCombinedStringIfTrace("PromptInputModel#onDidInterrupt")));
  }
  get value() {
    return this._value;
  }
  get prefix() {
    return this._value.substring(0, this._cursorIndex);
  }
  get suffix() {
    return this._value.substring(this._cursorIndex, this._ghostTextIndex === -1 ? void 0 : this._ghostTextIndex);
  }
  get cursorIndex() {
    return this._cursorIndex;
  }
  get ghostTextIndex() {
    return this._ghostTextIndex;
  }
  _logCombinedStringIfTrace(e) {
    this._logService.getLevel() === ie.Trace && this._logService.trace(e, this.getCombinedString());
  }
  setShellType(e) {
    this._shellType = e;
  }
  setContinuationPrompt(e) {
    this._continuationPrompt = e, this._sync();
  }
  setLastPromptLine(e) {
    this._lastPromptLine = e, this._sync();
  }
  setConfidentCommandLine(e) {
    this._value !== e && (this._value = e, this._cursorIndex = -1, this._ghostTextIndex = -1, this._onDidChangeInput.fire(this._createStateObject()));
  }
  getCombinedString(e) {
    const t = this._value.replaceAll(`
`, "\u23CE");
    if (this._cursorIndex === -1) return t;
    let i = `${t.substring(0, this.cursorIndex)}|`;
    return this.ghostTextIndex !== -1 ? (i += `${t.substring(this.cursorIndex, this.ghostTextIndex)}[`, i += `${t.substring(this.ghostTextIndex)}]`) : i += t.substring(this.cursorIndex), i === "|" && e ? "" : i;
  }
  serialize() {
    return {
      modelState: this._createStateObject(),
      commandStartX: this._commandStartX,
      lastPromptLine: this._lastPromptLine,
      continuationPrompt: this._continuationPrompt,
      lastUserInput: this._lastUserInput
    };
  }
  deserialize(e) {
    this._value = e.modelState.value, this._cursorIndex = e.modelState.cursorIndex, this._ghostTextIndex = e.modelState.ghostTextIndex, this._commandStartX = e.commandStartX, this._lastPromptLine = e.lastPromptLine, this._continuationPrompt = e.continuationPrompt, this._lastUserInput = e.lastUserInput;
  }
  _handleCommandStart(e) {
    this._state !== 1 && (this._state = 1, this._commandStartMarker = e.marker, this._commandStartX = this._xterm.buffer.active.cursorX, this._value = "", this._cursorIndex = 0, this._onDidStartInput.fire(this._createStateObject()), this._onDidChangeInput.fire(this._createStateObject()), this._lastPromptLine && this._commandStartX !== this._lastPromptLine.length && this._xterm.buffer.active.getLine(this._commandStartMarker.line)?.translateToString(!0).startsWith(this._lastPromptLine) && (this._commandStartX = this._lastPromptLine.length, this._sync()));
  }
  _handleCommandStartChanged() {
    this._state === 1 && (this._commandStartX = this._xterm.buffer.active.cursorX, this._onDidChangeInput.fire(this._createStateObject()), this._sync());
  }
  _handleCommandExecuted() {
    if (this._state === 2) return;
    this._cursorIndex = -1, this._ghostTextIndex !== -1 && (this._value = this._value.substring(0, this._ghostTextIndex), this._ghostTextIndex = -1);
    const e = this._createStateObject();
    this._lastUserInput === "" && (this._lastUserInput = "", this._onDidInterrupt.fire(e)), this._state = 2, this._onDidFinishInput.fire(e), this._onDidChangeInput.fire(e);
  }
  _sync() {
    try {
      this._doSync();
    } catch (e) {
      this._logService.error("Error while syncing prompt input model", e);
    }
  }
  _doSync() {
    if (this._state !== 1) return;
    let e = this._commandStartMarker?.line;
    if (e === void 0) return;
    const t = this._xterm.buffer.active;
    let i = t.getLine(e);
    const s = t.baseY + t.cursorY;
    let r,
      n = i?.translateToString(!0, this._commandStartX);
    if (this._shellType === "fish" && (!i || !n) && (e += 1, i = t.getLine(e), i && (n = i.translateToString(!0), r = s === e ? t.cursorX : n?.trimEnd().length)), i === void 0 || n === void 0) {
      this._logService.trace("PromptInputModel#_sync: no line");
      return;
    }
    let o = n,
      a = -1;
    r === void 0 && (s === e ? r = this._getRelativeCursorIndex(this._commandStartX, t, i) : r = n.trimEnd().length);
    for (let l = e + 1; l <= s; l++) {
      const c = t.getLine(l),
        h = c?.translateToString(!0);
      if (h && c) {
        if (c.isWrapped || s === l && this._continuationPrompt && !this._lineContainsContinuationPrompt(h)) {
          o += `${h}`;
          const u = this._getRelativeCursorIndex(0, t, c);
          s === l ? r += u : r += h.length;
        } else if (this._shellType === "fish") o.endsWith("\\") ? (o = o.substring(0, o.length - 1), o += `${h.trim()}`, r += h.trim().length - 1) : /^ {6,}/.test(h) ? (o += `
${h.trim()}`, r += h.trim().length + 1) : (o += h, r += h.length);else if (this._continuationPrompt === void 0 || this._lineContainsContinuationPrompt(h)) {
          const u = this._trimContinuationPrompt(h);
          if (o += `
${u}`, s === l) {
            const d = this._getContinuationPromptCellWidth(c, h),
              f = this._getRelativeCursorIndex(d, t, c);
            r += f + 1;
          } else r += u.length + 1;
        }
      }
    }
    for (let l = s + 1; l < t.baseY + this._xterm.rows; l++) {
      const c = t.getLine(l),
        h = c?.translateToString(!0);
      if (h && c) this._shellType === "fish" ? o += `${h}` : this._continuationPrompt === void 0 || this._lineContainsContinuationPrompt(h) ? o += `
${this._trimContinuationPrompt(h)}` : o += h;else break;
    }
    this._logService.getLevel() === ie.Trace && this._logService.trace(`PromptInputModel#_sync: ${this.getCombinedString()}`);
    {
      let l = this._value.length - this._value.trimEnd().length;
      this._lastUserInput === "\x7F" && (this._lastUserInput = "", r === this._cursorIndex - 1 && (this._value.trimEnd().length > o.trimEnd().length && o.trimEnd().length <= r ? l = Math.max(this._value.length - 1 - o.trimEnd().length, 0) : l = Math.max(l - 1, 0))), this._lastUserInput === "\x1B[3~" && (this._lastUserInput = "", r === this._cursorIndex && (l = Math.max(l - 1, 0)));
      const c = o.split(`
`),
        h = c.length > 1,
        u = o.trimEnd();
      if (!h) {
        u.length < o.length && (this._lastUserInput === " " && (this._lastUserInput = "", r > u.length && r > this._cursorIndex && l++), l = Math.max(r - u.length, l, 0));
        const d = r === 0 ? "" : o[r - 1];
        l > 0 && r === this._cursorIndex + 1 && this._lastUserInput !== "" && d !== " " && (l = this._value.length - this._cursorIndex);
      }
      if (h) {
        c[c.length - 1] = c.at(-1)?.trimEnd() ?? "";
        const d = (c.length - 1) * (this._continuationPrompt?.length ?? 0);
        l = Math.max(0, r - o.length - d);
      }
      o = c.map(d => d.trimEnd()).join(`
`) + " ".repeat(l);
    }
    a = this._scanForGhostText(t, i, r), (this._value !== o || this._cursorIndex !== r || this._ghostTextIndex !== a) && (this._value = o, this._cursorIndex = r, this._ghostTextIndex = a, this._onDidChangeInput.fire(this._createStateObject()));
  }
  _handleUserInput(e) {
    this._lastUserInput = e;
  }
  _scanForGhostText(e, t, i) {
    if (!this.value.trim().length) return -1;
    let s = -1,
      r = !1,
      n = e.cursorX;
    for (; n > 0;) {
      const o = t.getCell(--n);
      if (!o) break;
      if (o.getChars().trim().length > 0) {
        r = !this._isCellStyledLikeGhostText(o);
        break;
      }
    }
    if (r) {
      let o = 0,
        a = e.cursorX;
      for (; a < t.length;) {
        const l = t.getCell(a++);
        if (!l || l.getCode() === 0) break;
        if (this._isCellStyledLikeGhostText(l)) {
          s = i + o;
          break;
        }
        o += l.getChars().length;
      }
    }
    return s === -1 && (s = this._scanForGhostTextAdvanced(e, t, i)), s > -1 && this.value.substring(s).endsWith(" ") && (this._value = this.value.trim(), this.value.substring(s) || (s = -1)), s;
  }
  _scanForGhostTextAdvanced(e, t, i) {
    let s = -1,
      r = e.cursorX;
    const n = new Map();
    let o = t.getCell(r),
      a = o;
    for (; a && r < t.length;) {
      const c = this._getCellStyleAsString(a);
      n.set(c, [...(n.get(c) ?? []), r]), a = t.getCell(++r), a?.getChars().trim().length && (o = a);
    }
    if (!o?.getChars().trim().length || this._cellStylesMatch(t.getCell(this._commandStartX), o)) return -1;
    const l = n.get(this._getCellStyleAsString(o));
    if (l) {
      for (let c = 1; c < l.length; c++) if (l[c] !== l[c - 1] + 1) return -1;
      e.baseY + e.cursorY === this._commandStartMarker?.line ? s = l[0] - this._commandStartX : s = l[0];
    }
    if (s !== -1) for (let c = e.cursorX; c >= this._commandStartX; c--) {
      const h = t.getCell(c);
      if (h?.getChars.length && h && h.getCode() !== 0 && this._cellStylesMatch(o, h)) return -1;
    }
    return s >= i ? s : -1;
  }
  _getCellStyleAsString(e) {
    return `${e.getFgColor()}${e.getBgColor()}${e.isBold()}${e.isItalic()}${e.isDim()}${e.isUnderline()}${e.isBlink()}${e.isInverse()}${e.isInvisible()}${e.isStrikethrough()}${e.isOverline()}${e.getFgColorMode()}${e.getBgColorMode()}`;
  }
  _cellStylesMatch(e, t) {
    return !e || !t ? !1 : e.getFgColor() === t.getFgColor() && e.getBgColor() === t.getBgColor() && e.isBold() === t.isBold() && e.isItalic() === t.isItalic() && e.isDim() === t.isDim() && e.isUnderline() === t.isUnderline() && e.isBlink() === t.isBlink() && e.isInverse() === t.isInverse() && e.isInvisible() === t.isInvisible() && e.isStrikethrough() === t.isStrikethrough() && e.isOverline() === t.isOverline() && e?.getBgColorMode() === t?.getBgColorMode() && e?.getFgColorMode() === t?.getFgColorMode();
  }
  _trimContinuationPrompt(e) {
    return this._lineContainsContinuationPrompt(e) && (e = e.substring(this._continuationPrompt.length)), e;
  }
  _lineContainsContinuationPrompt(e) {
    return !!(this._continuationPrompt && e.startsWith(this._continuationPrompt.trimEnd()));
  }
  _getContinuationPromptCellWidth(e, t) {
    if (!this._continuationPrompt || !t.startsWith(this._continuationPrompt.trimEnd())) return 0;
    let i = "",
      s = 0,
      r;
    for (; i !== this._continuationPrompt && (r = e.getCell(s++), !!r);) i += r.getChars();
    return s;
  }
  _getRelativeCursorIndex(e, t, i) {
    return i?.translateToString(!0, e, t.cursorX).length ?? 0;
  }
  _isCellStyledLikeGhostText(e) {
    return !!(e.isItalic() || e.isDim());
  }
  _createStateObject() {
    return Object.freeze({
      value: this._value,
      prefix: this.prefix,
      suffix: this.suffix,
      cursorIndex: this._cursorIndex,
      ghostTextIndex: this._ghostTextIndex
    });
  }
};
v([Hl(0)], Bi.prototype, "_sync", null), Bi = v([Be(4, st)], Bi);
var $i = class extends X {
  constructor(e, t) {
    super(), this._terminal = e, this._logService = t, this.type = 2, this._commands = [], this._commandMarkers = [], this.__isCommandStorageDisabled = !1, this._hasRichCommandDetection = !1, this._onCommandStarted = this._register(new k()), this.onCommandStarted = this._onCommandStarted.event, this._onCommandStartChanged = this._register(new k()), this.onCommandStartChanged = this._onCommandStartChanged.event, this._onBeforeCommandFinished = this._register(new k()), this.onBeforeCommandFinished = this._onBeforeCommandFinished.event, this._onCommandFinished = this._register(new k()), this.onCommandFinished = this._onCommandFinished.event, this._onCommandExecuted = this._register(new k()), this.onCommandExecuted = this._onCommandExecuted.event, this._onCommandInvalidated = this._register(new k()), this.onCommandInvalidated = this._onCommandInvalidated.event, this._onCurrentCommandInvalidated = this._register(new k()), this.onCurrentCommandInvalidated = this._onCurrentCommandInvalidated.event, this._onSetRichCommandDetection = this._register(new k()), this.onSetRichCommandDetection = this._onSetRichCommandDetection.event, this._currentCommand = new Po(this._terminal), this._promptInputModel = this._register(new Bi(this._terminal, this.onCommandStarted, this.onCommandStartChanged, this.onCommandExecuted, this._logService)), this._register(this.onCommandExecuted(s => {
      if (s.commandLineConfidence !== "high") {
        const r = s;
        s.command = r.extractCommandLine(), s.commandLineConfidence = "low", "getOutput" in r ? r.promptStartMarker && r.marker && r.executedMarker && s.command.indexOf(`
`) === -1 && r.startX !== void 0 && r.startX > 0 && (s.commandLineConfidence = "medium") : r.promptStartMarker && r.commandStartMarker && r.commandExecutedMarker && s.command.indexOf(`
`) === -1 && r.commandStartX !== void 0 && r.commandStartX > 0 && (s.commandLineConfidence = "medium");
      }
    }));
    const i = this;
    this._ptyHeuristicsHooks = new class {
      get onCurrentCommandInvalidatedEmitter() {
        return i._onCurrentCommandInvalidated;
      }
      get onCommandStartedEmitter() {
        return i._onCommandStarted;
      }
      get onCommandExecutedEmitter() {
        return i._onCommandExecuted;
      }
      get dimensions() {
        return i._dimensions;
      }
      get isCommandStorageDisabled() {
        return i.__isCommandStorageDisabled;
      }
      get commandMarkers() {
        return i._commandMarkers;
      }
      set commandMarkers(s) {
        i._commandMarkers = s;
      }
      get clearCommandsInViewport() {
        return i._clearCommandsInViewport.bind(i);
      }
    }(), this._ptyHeuristics = this._register(new ja(new Ys(this._terminal, this, this._ptyHeuristicsHooks, this._logService))), this._dimensions = {
      cols: this._terminal.cols,
      rows: this._terminal.rows
    }, this._register(this._terminal.onResize(s => this._handleResize(s))), this._register(this._terminal.onCursorMove(() => this._handleCursorMove()));
  }
  get promptInputModel() {
    return this._promptInputModel;
  }
  get hasRichCommandDetection() {
    return this._hasRichCommandDetection;
  }
  get commands() {
    return this._commands;
  }
  get executingCommand() {
    return this._currentCommand.command;
  }
  get executingCommandObject() {
    if (this._currentCommand.commandStartMarker) return this._currentCommand.promoteToFullCommand(this._cwd, void 0, this._handleCommandStartOptions?.ignoreCommandLine ?? !1, void 0);
  }
  get executingCommandConfidence() {
    const e = this._currentCommand;
    return "commandLineConfidence" in e ? e.commandLineConfidence : void 0;
  }
  get currentCommand() {
    return this._currentCommand;
  }
  get cwd() {
    return this._cwd;
  }
  get promptTerminator() {
    return this._promptTerminator;
  }
  dispose() {
    for (const e of this._commands) e.dispose();
    this._commands.length = 0, this._currentCommand.dispose();
    for (const e of this._commandMarkers) e.dispose();
    this._commandMarkers.length = 0, super.dispose();
  }
  _handleResize(e) {
    this._ptyHeuristics.value.preHandleResize?.(e), this._dimensions.cols = e.cols, this._dimensions.rows = e.rows;
  }
  _handleCursorMove() {
    this._store.isDisposed || this._terminal.buffer.active === this._terminal.buffer.normal && this._currentCommand.commandStartMarker && this._terminal.buffer.active.baseY + this._terminal.buffer.active.cursorY < this._currentCommand.commandStartMarker.line && (this._clearCommandsInViewport(), this._currentCommand.isInvalid = !0, this._onCurrentCommandInvalidated.fire({
      reason: "windows"
    }));
  }
  _clearCommandsInViewport() {
    let e = 0;
    for (let t = this._commands.length - 1; t >= 0; t--) {
      const i = this._commands[t].marker?.line;
      if (i && i < this._terminal.buffer.active.baseY) break;
      e++;
    }
    e > 0 && this._onCommandInvalidated.fire(this._commands.splice(this._commands.length - e, e));
  }
  clearCommands() {
    this._commands.length > 0 && this._onCommandInvalidated.fire(this._commands.splice(0));
  }
  setContinuationPrompt(e) {
    this._promptInputModel.setContinuationPrompt(e);
  }
  setPromptTerminator(e, t) {
    this._logService.debug("CommandDetectionCapability#setPromptTerminator", e), this._promptTerminator = e, this._promptInputModel.setLastPromptLine(t);
  }
  setCwd(e) {
    this._cwd = e;
  }
  setIsWindowsPty(e) {
    if (e && !(this._ptyHeuristics.value instanceof ei)) {
      const t = this;
      this._ptyHeuristics.value = new ei(this._terminal, this, new class {
        get onCurrentCommandInvalidatedEmitter() {
          return t._onCurrentCommandInvalidated;
        }
        get onCommandStartedEmitter() {
          return t._onCommandStarted;
        }
        get onCommandExecutedEmitter() {
          return t._onCommandExecuted;
        }
        get dimensions() {
          return t._dimensions;
        }
        get isCommandStorageDisabled() {
          return t.__isCommandStorageDisabled;
        }
        get commandMarkers() {
          return t._commandMarkers;
        }
        set commandMarkers(i) {
          t._commandMarkers = i;
        }
        get clearCommandsInViewport() {
          return t._clearCommandsInViewport.bind(t);
        }
      }(), this._logService);
    } else !e && !(this._ptyHeuristics.value instanceof Ys) && (this._ptyHeuristics.value = new Ys(this._terminal, this, this._ptyHeuristicsHooks, this._logService));
  }
  setHasRichCommandDetection(e) {
    this._hasRichCommandDetection = e, this._onSetRichCommandDetection.fire(e);
  }
  setIsCommandStorageDisabled() {
    this.__isCommandStorageDisabled = !0;
  }
  getCommandForLine(e) {
    if (this._currentCommand.promptStartMarker && e >= this._currentCommand.promptStartMarker?.line) return this._currentCommand;
    if (this._commands.length !== 0 && !((this._commands[0].promptStartMarker ?? this._commands[0].marker).line > e)) {
      for (let t = this.commands.length - 1; t >= 0; t--) if ((this.commands[t].promptStartMarker ?? this.commands[t].marker).line <= e) return this.commands[t];
    }
  }
  getCwdForLine(e) {
    if (this._currentCommand.promptStartMarker && e >= this._currentCommand.promptStartMarker?.line) return this._cwd;
    const t = this.getCommandForLine(e);
    if (t && "cwd" in t) return t.cwd;
  }
  handlePromptStart(e) {
    const t = this.commands.at(-1);
    t?.endMarker && t?.executedMarker && t.endMarker.line === t.executedMarker.line && (this._logService.debug("CommandDetectionCapability#handlePromptStart adjusted commandFinished", `${t.endMarker.line} -> ${t.executedMarker.line + 1}`), t.endMarker = ti(this._terminal, t.executedMarker, 1)), this._currentCommand.promptStartMarker = e?.marker || (t?.endMarker ? ti(this._terminal, t.endMarker) : this._terminal.registerMarker(0)), this._logService.debug("CommandDetectionCapability#handlePromptStart", this._terminal.buffer.active.cursorX, this._currentCommand.promptStartMarker?.line);
  }
  handleContinuationStart() {
    this._currentCommand.currentContinuationMarker = this._terminal.registerMarker(0), this._logService.debug("CommandDetectionCapability#handleContinuationStart", this._currentCommand.currentContinuationMarker);
  }
  handleContinuationEnd() {
    if (!this._currentCommand.currentContinuationMarker) {
      this._logService.warn("CommandDetectionCapability#handleContinuationEnd Received continuation end without start");
      return;
    }
    this._currentCommand.continuations || (this._currentCommand.continuations = []), this._currentCommand.continuations.push({
      marker: this._currentCommand.currentContinuationMarker,
      end: this._terminal.buffer.active.cursorX
    }), this._currentCommand.currentContinuationMarker = void 0, this._logService.debug("CommandDetectionCapability#handleContinuationEnd", this._currentCommand.continuations[this._currentCommand.continuations.length - 1]);
  }
  handleRightPromptStart() {
    this._currentCommand.commandRightPromptStartX = this._terminal.buffer.active.cursorX, this._logService.debug("CommandDetectionCapability#handleRightPromptStart", this._currentCommand.commandRightPromptStartX);
  }
  handleRightPromptEnd() {
    this._currentCommand.commandRightPromptEndX = this._terminal.buffer.active.cursorX, this._logService.debug("CommandDetectionCapability#handleRightPromptEnd", this._currentCommand.commandRightPromptEndX);
  }
  handleCommandStart(e) {
    if (this._handleCommandStartOptions = e, this._currentCommand.cwd = this._cwd, this._currentCommand.commandStartMarker = e?.marker || this._currentCommand.commandStartMarker, this._currentCommand.commandStartMarker?.line === this._terminal.buffer.active.cursorY) {
      this._currentCommand.commandStartX = this._terminal.buffer.active.cursorX, this._onCommandStartChanged.fire(), this._logService.debug("CommandDetectionCapability#handleCommandStart", this._currentCommand.commandStartX, this._currentCommand.commandStartMarker?.line);
      return;
    }
    this._ptyHeuristics.value.handleCommandStart(e);
  }
  handleCommandExecuted(e) {
    this._ptyHeuristics.value.handleCommandExecuted(e), this._currentCommand.markExecutedTime();
  }
  handleCommandFinished(e, t) {
    if (this._currentCommand.commandExecutedMarker || this.handleCommandExecuted(), this._currentCommand.markFinishedTime(), this._ptyHeuristics.value.preHandleCommandFinished?.(), this._logService.debug("CommandDetectionCapability#handleCommandFinished", this._terminal.buffer.active.cursorX, t?.marker?.line, this._currentCommand.command, this._currentCommand), e === void 0) {
      const s = this.commands.length > 0 ? this.commands[this.commands.length - 1] : void 0;
      this._currentCommand.command && this._currentCommand.command.length > 0 && s?.command === this._currentCommand.command && (e = s.exitCode);
    }
    if (this._currentCommand.commandStartMarker === void 0 || !this._terminal.buffer.active) return;
    this._currentCommand.commandFinishedMarker = t?.marker || this._terminal.registerMarker(0), this._ptyHeuristics.value.postHandleCommandFinished?.();
    const i = this._currentCommand.promoteToFullCommand(this._cwd, e, this._handleCommandStartOptions?.ignoreCommandLine ?? !1, t?.markProperties);
    i && (this._commands.push(i), this._onBeforeCommandFinished.fire(i), this._logService.debug("CommandDetectionCapability#onCommandFinished", i), this._onCommandFinished.fire(i)), this._currentCommand = new Po(this._terminal), this._handleCommandStartOptions = void 0;
  }
  setCommandLine(e, t) {
    this._logService.debug("CommandDetectionCapability#setCommandLine", e, t), this._currentCommand.command = e, this._currentCommand.commandLineConfidence = "high", this._currentCommand.isTrusted = t, t && this._promptInputModel.setConfidentCommandLine(e);
  }
  serialize() {
    const e = this.commands.map(i => i.serialize(this.__isCommandStorageDisabled)),
      t = this._currentCommand.serialize(this._cwd);
    return t && e.push(t), {
      isWindowsPty: this._ptyHeuristics.value instanceof ei,
      hasRichCommandDetection: this._hasRichCommandDetection,
      commands: e,
      promptInputModel: this._promptInputModel.serialize()
    };
  }
  deserialize(e) {
    e.isWindowsPty && this.setIsWindowsPty(e.isWindowsPty), e.hasRichCommandDetection && this.setHasRichCommandDetection(e.hasRichCommandDetection);
    const t = this._terminal.buffer.normal;
    for (const i of e.commands) {
      if (!i.endLine) {
        const r = i.startLine !== void 0 ? this._terminal.registerMarker(i.startLine - (t.baseY + t.cursorY)) : void 0;
        if (!r) continue;
        this._currentCommand.commandStartMarker = i.startLine !== void 0 ? this._terminal.registerMarker(i.startLine - (t.baseY + t.cursorY)) : void 0, this._currentCommand.commandStartX = i.startX, this._currentCommand.promptStartMarker = i.promptStartLine !== void 0 ? this._terminal.registerMarker(i.promptStartLine - (t.baseY + t.cursorY)) : void 0, this._cwd = i.cwd, this._onCommandStarted.fire({
          marker: r
        });
        continue;
      }
      const s = Ao.deserialize(this._terminal, i, this.__isCommandStorageDisabled);
      s && (this._commands.push(s), this._logService.debug("CommandDetectionCapability#onCommandFinished", s), this._onCommandFinished.fire(s));
    }
    e.promptInputModel && this._promptInputModel.deserialize(e.promptInputModel);
  }
};
v([bn(500)], $i.prototype, "_handleCursorMove", null), $i = v([Be(1, st)], $i);