var tUo,
  nUo,
  K8n = W({
    "terminalCommand.js"() {
      "use strict";

      I(), tUo = class bZm {
        constructor(t, n) {
          this._xterm = t, this._properties = n;
        }
        get command() {
          return this._properties.command;
        }
        get commandLineConfidence() {
          return this._properties.commandLineConfidence;
        }
        get isTrusted() {
          return this._properties.isTrusted;
        }
        get timestamp() {
          return this._properties.timestamp;
        }
        get duration() {
          return this._properties.duration;
        }
        get promptStartMarker() {
          return this._properties.promptStartMarker;
        }
        get marker() {
          return this._properties.marker;
        }
        get endMarker() {
          return this._properties.endMarker;
        }
        set endMarker(t) {
          this._properties.endMarker = t;
        }
        get executedMarker() {
          return this._properties.executedMarker;
        }
        get aliases() {
          return this._properties.aliases;
        }
        get wasReplayed() {
          return this._properties.wasReplayed;
        }
        get cwd() {
          return this._properties.cwd;
        }
        get exitCode() {
          return this._properties.exitCode;
        }
        get commandStartLineContent() {
          return this._properties.commandStartLineContent;
        }
        get markProperties() {
          return this._properties.markProperties;
        }
        get executedX() {
          return this._properties.executedX;
        }
        get startX() {
          return this._properties.startX;
        }
        dispose() {
          this._properties.promptStartMarker?.dispose(), this._properties.marker?.dispose(), this._properties.endMarker?.dispose(), this._properties.executedMarker?.dispose();
        }
        static deserialize(t, n, i) {
          const r = t.buffer.normal,
            s = n.startLine !== void 0 ? t.registerMarker(n.startLine - (r.baseY + r.cursorY)) : void 0;
          if (!s) return;
          const o = n.promptStartLine !== void 0 ? t.registerMarker(n.promptStartLine - (r.baseY + r.cursorY)) : void 0,
            a = n.endLine !== void 0 ? t.registerMarker(n.endLine - (r.baseY + r.cursorY)) : void 0,
            c = n.executedLine !== void 0 ? t.registerMarker(n.executedLine - (r.baseY + r.cursorY)) : void 0;
          return new bZm(t, {
            command: i ? "" : n.command,
            commandLineConfidence: n.commandLineConfidence ?? "low",
            isTrusted: n.isTrusted,
            promptStartMarker: o,
            marker: s,
            startX: n.startX,
            endMarker: a,
            executedMarker: c,
            executedX: n.executedX,
            timestamp: n.timestamp,
            duration: n.duration,
            cwd: n.cwd,
            commandStartLineContent: n.commandStartLineContent,
            exitCode: n.exitCode,
            markProperties: n.markProperties,
            aliases: void 0,
            wasReplayed: !0
          });
        }
        serialize(t) {
          return {
            promptStartLine: this.promptStartMarker?.line,
            startLine: this.marker?.line,
            startX: void 0,
            endLine: this.endMarker?.line,
            executedLine: this.executedMarker?.line,
            executedX: this.executedX,
            command: t ? "" : this.command,
            commandLineConfidence: t ? "low" : this.commandLineConfidence,
            isTrusted: this.isTrusted,
            cwd: this.cwd,
            exitCode: this.exitCode,
            commandStartLineContent: this.commandStartLineContent,
            timestamp: this.timestamp,
            duration: this.duration,
            markProperties: this.markProperties
          };
        }
        extractCommandLine() {
          return Top(this._xterm.buffer.active, this._xterm.cols, this.marker, this.startX, this.executedMarker, this.executedX);
        }
        getOutput() {
          if (!this.executedMarker || !this.endMarker) return;
          const t = this.executedMarker.line,
            n = this.endMarker.line;
          if (t === n) return;
          let i = "",
            r;
          for (let s = t; s < n; s++) {
            if (r = this._xterm.buffer.active.getLine(s), !r) continue;
            const o = (r.isWrapped ? "" : `
`) + r.translateToString(!r.isWrapped);
            i += o;
          }
          return i === "" ? void 0 : i;
        }
        getOutputMatch(t) {
          if (!this.executedMarker || !this.endMarker) return;
          const n = this.endMarker.line;
          if (n === -1) return;
          const i = this._xterm.buffer.active,
            r = Math.max(this.executedMarker.line, 0),
            s = t.lineMatcher,
            o = typeof s == "string" ? 1 : t.length || Iz_(s),
            a = [];
          let c;
          if (t.anchor === "bottom") for (let l = n - (t.offset || 0); l >= r; l--) {
            let u = l;
            const h = l;
            for (; u >= r && i.getLine(u)?.isWrapped;) u--;
            if (l = u, a.unshift(Eop(i, u, h, this._xterm.cols)), c || (c = a[0].match(s)), a.length >= o) break;
          } else for (let l = r + (t.offset || 0); l < n; l++) {
            const u = l;
            let h = l;
            for (; h + 1 < n && i.getLine(h + 1)?.isWrapped;) h++;
            if (l = h, a.push(Eop(i, u, h, this._xterm.cols)), c || (c = a[a.length - 1].match(s)), a.length >= o) break;
          }
          return c ? {
            regexMatch: c,
            outputLines: a
          } : void 0;
        }
        hasOutput() {
          return !this.executedMarker?.isDisposed && !this.endMarker?.isDisposed && !!(this.executedMarker && this.endMarker && this.executedMarker.line < this.endMarker.line);
        }
        getPromptRowCount() {
          return Iop(this, this._xterm.buffer.active);
        }
        getCommandRowCount() {
          return xop(this);
        }
      }, nUo = class {
        constructor(e) {
          this._xterm = e;
        }
        dispose() {
          if (this.promptStartMarker?.dispose(), this.commandStartMarker?.dispose(), this.commandLines?.dispose(), this.commandExecutedMarker?.dispose(), this.commandFinishedMarker?.dispose(), this.currentContinuationMarker?.dispose(), this.continuations) for (const e of this.continuations) e.marker.dispose();
        }
        serialize(e) {
          if (this.commandStartMarker) return {
            promptStartLine: this.promptStartMarker?.line,
            startLine: this.commandStartMarker.line,
            startX: this.commandStartX,
            endLine: void 0,
            executedLine: void 0,
            executedX: void 0,
            command: "",
            commandLineConfidence: "low",
            isTrusted: !0,
            cwd: e,
            exitCode: void 0,
            commandStartLineContent: void 0,
            timestamp: 0,
            duration: 0,
            markProperties: void 0
          };
        }
        promoteToFullCommand(e, t, n, i) {
          if (t === void 0 && this.command === void 0 && (this.command = ""), this.command !== void 0 && !this.command.startsWith("\\") || n) return new tUo(this._xterm, {
            command: n ? "" : this.command || "",
            commandLineConfidence: n ? "low" : this.commandLineConfidence || "low",
            isTrusted: !!this.isTrusted,
            promptStartMarker: this.promptStartMarker,
            marker: this.commandStartMarker,
            startX: this.commandStartX,
            endMarker: this.commandFinishedMarker,
            executedMarker: this.commandExecutedMarker,
            executedX: this.commandExecutedX,
            timestamp: Date.now(),
            duration: this.commandDuration || 0,
            cwd: e,
            exitCode: t,
            commandStartLineContent: this.commandStartLineContent,
            markProperties: i
          });
        }
        markExecutedTime() {
          this.commandExecutedTimestamp === void 0 && (this.commandExecutedTimestamp = Date.now());
        }
        markFinishedTime() {
          this.commandDuration === void 0 && this.commandExecutedTimestamp !== void 0 && (this.commandDuration = Date.now() - this.commandExecutedTimestamp);
        }
        extractCommandLine() {
          return Top(this._xterm.buffer.active, this._xterm.cols, this.commandStartMarker, this.commandStartX, this.commandExecutedMarker, this.commandExecutedX);
        }
        getPromptRowCount() {
          return Iop(this, this._xterm.buffer.active);
        }
        getCommandRowCount() {
          return xop(this);
        }
      };
    }
  }),
  Y8n,
  xz_ = W({
    "promptInputModel.js"() {
      "use strict";

      I(), Ct(), we(), Xn(), dw(), Y8n = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this._xterm = e, this._logService = r, this._state = 0, this._commandStartX = 0, this._lastUserInput = "", this._value = "", this._cursorIndex = 0, this._ghostTextIndex = -1, this._onDidStartInput = this._register(new be()), this.onDidStartInput = this._onDidStartInput.event, this._onDidChangeInput = this._register(new be()), this.onDidChangeInput = this._onDidChangeInput.event, this._onDidFinishInput = this._register(new be()), this.onDidFinishInput = this._onDidFinishInput.event, this._onDidInterrupt = this._register(new be()), this.onDidInterrupt = this._onDidInterrupt.event, this._register(It.any(this._xterm.onCursorMove, this._xterm.onData, this._xterm.onWriteParsed)(() => this._sync())), this._register(this._xterm.onData(s => this._handleUserInput(s))), this._register(t(s => this._handleCommandStart(s))), this._register(n(() => this._handleCommandStartChanged())), this._register(i(() => this._handleCommandExecuted())), this._register(this.onDidStartInput(() => this._logCombinedStringIfTrace("PromptInputModel#onDidStartInput"))), this._register(this.onDidChangeInput(() => this._logCombinedStringIfTrace("PromptInputModel#onDidChangeInput"))), this._register(this.onDidFinishInput(() => this._logCombinedStringIfTrace("PromptInputModel#onDidFinishInput"))), this._register(this.onDidInterrupt(() => this._logCombinedStringIfTrace("PromptInputModel#onDidInterrupt")));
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
          this._logService.getLevel() === Nh.Trace && this._logService.trace(e, this.getCombinedString());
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
          let n = `${t.substring(0, this.cursorIndex)}|`;
          return this.ghostTextIndex !== -1 ? (n += `${t.substring(this.cursorIndex, this.ghostTextIndex)}[`, n += `${t.substring(this.ghostTextIndex)}]`) : n += t.substring(this.cursorIndex), n === "|" && e ? "" : n;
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
          let n = t.getLine(e);
          const i = t.baseY + t.cursorY;
          let r,
            s = n?.translateToString(!0, this._commandStartX);
          if (this._shellType === "fish" && (!n || !s) && (e += 1, n = t.getLine(e), n && (s = n.translateToString(!0), r = i === e ? t.cursorX : s?.trimEnd().length)), n === void 0 || s === void 0) {
            this._logService.trace("PromptInputModel#_sync: no line");
            return;
          }
          let o = s,
            a = -1;
          r === void 0 && (i === e ? r = this._getRelativeCursorIndex(this._commandStartX, t, n) : r = s.trimEnd().length);
          for (let c = e + 1; c <= i; c++) {
            const l = t.getLine(c),
              u = l?.translateToString(!0);
            if (u && l) {
              if (l.isWrapped || i === c && this._continuationPrompt && !this._lineContainsContinuationPrompt(u)) {
                o += `${u}`;
                const h = this._getRelativeCursorIndex(0, t, l);
                i === c ? r += h : r += u.length;
              } else if (this._shellType === "fish") o.endsWith("\\") ? (o = o.substring(0, o.length - 1), o += `${u.trim()}`, r += u.trim().length - 1) : /^ {6,}/.test(u) ? (o += `
${u.trim()}`, r += u.trim().length + 1) : (o += u, r += u.length);else if (this._continuationPrompt === void 0 || this._lineContainsContinuationPrompt(u)) {
                const h = this._trimContinuationPrompt(u);
                if (o += `
${h}`, i === c) {
                  const p = this._getContinuationPromptCellWidth(l, u),
                    g = this._getRelativeCursorIndex(p, t, l);
                  r += g + 1;
                } else r += h.length + 1;
              }
            }
          }
          for (let c = i + 1; c < t.baseY + this._xterm.rows; c++) {
            const l = t.getLine(c),
              u = l?.translateToString(!0);
            if (u && l) this._shellType === "fish" ? o += `${u}` : this._continuationPrompt === void 0 || this._lineContainsContinuationPrompt(u) ? o += `
${this._trimContinuationPrompt(u)}` : o += u;else break;
          }
          this._logService.getLevel() === Nh.Trace && this._logService.trace(`PromptInputModel#_sync: ${this.getCombinedString()}`);
          {
            let c = this._value.length - this._value.trimEnd().length;
            this._lastUserInput === "\x7F" && (this._lastUserInput = "", r === this._cursorIndex - 1 && (this._value.trimEnd().length > o.trimEnd().length && o.trimEnd().length <= r ? c = Math.max(this._value.length - 1 - o.trimEnd().length, 0) : c = Math.max(c - 1, 0))), this._lastUserInput === "\x1B[3~" && (this._lastUserInput = "", r === this._cursorIndex && (c = Math.max(c - 1, 0)));
            const l = o.split(`
`),
              u = l.length > 1,
              h = o.trimEnd();
            if (!u) {
              h.length < o.length && (this._lastUserInput === " " && (this._lastUserInput = "", r > h.length && r > this._cursorIndex && c++), c = Math.max(r - h.length, c, 0));
              const p = r === 0 ? "" : o[r - 1];
              c > 0 && r === this._cursorIndex + 1 && this._lastUserInput !== "" && p !== " " && (c = this._value.length - this._cursorIndex);
            }
            if (u) {
              l[l.length - 1] = l.at(-1)?.trimEnd() ?? "";
              const p = (l.length - 1) * (this._continuationPrompt?.length ?? 0);
              c = Math.max(0, r - o.length - p);
            }
            o = l.map(p => p.trimEnd()).join(`
`) + " ".repeat(c);
          }
          a = this._scanForGhostText(t, n, r), (this._value !== o || this._cursorIndex !== r || this._ghostTextIndex !== a) && (this._value = o, this._cursorIndex = r, this._ghostTextIndex = a, this._onDidChangeInput.fire(this._createStateObject()));
        }
        _handleUserInput(e) {
          this._lastUserInput = e;
        }
        _scanForGhostText(e, t, n) {
          if (!this.value.trim().length) return -1;
          let i = -1,
            r = !1,
            s = e.cursorX;
          for (; s > 0;) {
            const o = t.getCell(--s);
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
              const c = t.getCell(a++);
              if (!c || c.getCode() === 0) break;
              if (this._isCellStyledLikeGhostText(c)) {
                i = n + o;
                break;
              }
              o += c.getChars().length;
            }
          }
          return i === -1 && (i = this._scanForGhostTextAdvanced(e, t, n)), i > -1 && this.value.substring(i).endsWith(" ") && (this._value = this.value.trim(), this.value.substring(i) || (i = -1)), i;
        }
        _scanForGhostTextAdvanced(e, t, n) {
          let i = -1,
            r = e.cursorX;
          const s = new Map();
          let o = t.getCell(r),
            a = o;
          for (; a && r < t.length;) {
            const l = this._getCellStyleAsString(a);
            s.set(l, [...(s.get(l) ?? []), r]), a = t.getCell(++r), a?.getChars().trim().length && (o = a);
          }
          if (!o?.getChars().trim().length || this._cellStylesMatch(t.getCell(this._commandStartX), o)) return -1;
          const c = s.get(this._getCellStyleAsString(o));
          if (c) {
            for (let l = 1; l < c.length; l++) if (c[l] !== c[l - 1] + 1) return -1;
            e.baseY + e.cursorY === this._commandStartMarker?.line ? i = c[0] - this._commandStartX : i = c[0];
          }
          if (i !== -1) for (let l = e.cursorX; l >= this._commandStartX; l--) {
            const u = t.getCell(l);
            if (u?.getChars.length && u && u.getCode() !== 0 && this._cellStylesMatch(o, u)) return -1;
          }
          return i >= n ? i : -1;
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
          let n = "",
            i = 0,
            r;
          for (; n !== this._continuationPrompt && (r = e.getCell(i++), !!r);) n += r.getChars();
          return i;
        }
        _getRelativeCursorIndex(e, t, n) {
          return n?.translateToString(!0, e, t.cursorX).length ?? 0;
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
      }, re([Bft(0)], Y8n.prototype, "_sync", null), Y8n = re([C(4, Gn)], Y8n);
    }
  });
function Aop(e, t, n, i) {
  if (!i) return;
  const r = t.executedMarker,
    s = t.endMarker;
  if (!r || !s) return;
  const o = r.line,
    a = s.line,
    c = i.length,
    l = [];
  if (i.anchor === "bottom") for (let u = a - (i.offset || 0); u >= o; u--) {
    let h = u;
    const p = u;
    for (; h >= o && e.getLine(h)?.isWrapped;) h--;
    u = h, l.unshift(Rop(e, h, p, n)), l.length > c && l.pop();
  } else for (let u = o + (i.offset || 0); u < a; u++) {
    const h = u;
    let p = u;
    for (; p + 1 < a && e.getLine(p + 1)?.isWrapped;) p++;
    u = p, l.push(Rop(e, h, p, n)), l.length === c && l.shift();
  }
  return l;
}
function Rop(e, t, n, i) {
  const r = Math.max(2048 / i * 2);
  n = Math.min(n, t + r);
  let s = "";
  for (let o = t; o <= n; o++) {
    const a = e.getLine(o);
    a && (s += a.translateToString(!0, 0, i));
  }
  return s;
}
function X8n(e, t, n = 0) {
  return e.registerMarker(t.line - (e.buffer.active.baseY + e.buffer.active.cursorY) + n);
}