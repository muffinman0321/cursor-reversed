var Bop,
  Nz_ = W({
    "shellIntegrationAddon.js"() {
      "use strict";

      I(), we(), AXt(), Mop(), Az_(), Rz_(), Ct(), Mz_(), Qt(), V8n(), Ls(), Dz_(), Pz_(), Bop = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._nonce = e, this._disableShellIntegrationReporting = t, this._onDidExecuteText = n, this._logService = i, this.capabilities = this._register(new wEt()), this._seenSequences = new Set(), this._status = 0, this._onDidChangeStatus = this._register(new be()), this.onDidChangeStatus = this._onDidChangeStatus.event, this._onDidChangeSeenSequences = this._register(new be()), this.onDidChangeSeenSequences = this._onDidChangeSeenSequences.event, this._register(en(() => {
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
          this._terminal = e, this.capabilities.add(3, this._register(new Pop(this._terminal, this._onDidExecuteText))), this._register(e.parser.registerOscHandler(633, t => this._handleVSCodeSequence(t))), this._register(e.parser.registerOscHandler(1337, t => this._doHandleITermSequence(t))), this._register(e.parser.registerOscHandler(133, t => this._handleFinalTermSequence(t))), this._register(e.parser.registerOscHandler(7, t => this._doHandleSetCwd(t))), this._register(e.parser.registerOscHandler(9, t => this._doHandleSetWindowsFriendlyCwd(t))), this._ensureCapabilitiesOrLogFailure();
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
          const [t, ...n] = e.split(";");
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
                let i;
                if (n.length === 1) {
                  const r = parseInt(n[0]);
                  i = Number.isNaN(r) ? void 0 : r;
                }
                return this._createOrGetCommandDetection(this._terminal).handleCommandFinished(i), !0;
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
            n = t === -1 ? e : e.substring(0, t);
          this._markSequenceSeen(n);
          const i = t === -1 ? [] : e.substring(t + 1).split(";");
          switch (n) {
            case "A":
              return this._createOrGetCommandDetection(this._terminal).handlePromptStart(), !0;
            case "B":
              return this._createOrGetCommandDetection(this._terminal).handleCommandStart(), !0;
            case "C":
              return this._createOrGetCommandDetection(this._terminal).handleCommandExecuted(), !0;
            case "D":
              {
                const r = i[0];
                let s;
                if (r !== void 0) {
                  const o = parseInt(r);
                  s = Number.isNaN(o) ? void 0 : o;
                }
                return this._createOrGetCommandDetection(this._terminal).handleCommandFinished(s), !0;
              }
            case "E":
              {
                const r = i[0],
                  s = i[1];
                let o;
                return r !== void 0 ? o = Q8n(r) : o = "", this._createOrGetCommandDetection(this._terminal).setCommandLine(o, s === this._nonce), !0;
              }
            case "F":
              return this._createOrGetCommandDetection(this._terminal).handleContinuationStart(), !0;
            case "G":
              return this._createOrGetCommandDetection(this._terminal).handleContinuationEnd(), !0;
            case "EnvJson":
              {
                const r = i[0],
                  s = i[1];
                if (r !== void 0) try {
                  const o = JSON.parse(Q8n(r));
                  this._createOrGetShellEnvDetection().setEnvironment(o, s === this._nonce);
                } catch {
                  this._logService.warn("Failed to parse environment from shell integration sequence", r);
                }
                return !0;
              }
            case "EnvSingleStart":
              return this._createOrGetShellEnvDetection().startEnvironmentSingleVar(i[0] === "1", i[1] === this._nonce), !0;
            case "EnvSingleDelete":
              {
                const r = i[0],
                  s = i[1],
                  o = i[2];
                if (r !== void 0 && s !== void 0) {
                  const a = Q8n(s);
                  this._createOrGetShellEnvDetection().deleteEnvironmentSingleVar(r, a, o === this._nonce);
                }
                return !0;
              }
            case "EnvSingleEntry":
              {
                const r = i[0],
                  s = i[1],
                  o = i[2];
                if (r !== void 0 && s !== void 0) {
                  const a = Q8n(s);
                  this._createOrGetShellEnvDetection().setEnvironmentSingleVar(r, a, o === this._nonce);
                }
                return !0;
              }
            case "EnvSingleEnd":
              return this._createOrGetShellEnvDetection().endEnvironmentSingleVar(i[0] === this._nonce), !0;
            case "H":
              return this._createOrGetCommandDetection(this._terminal).handleRightPromptStart(), !0;
            case "I":
              return this._createOrGetCommandDetection(this._terminal).handleRightPromptEnd(), !0;
            case "P":
              {
                const r = i[0],
                  s = r !== void 0 ? Q8n(r) : "",
                  {
                    key: o,
                    value: a
                  } = Fop(s);
                if (a === void 0) return !0;
                switch (o) {
                  case "ContinuationPrompt":
                    return this._updateContinuationPrompt(K4g(a)), !0;
                  case "Cwd":
                    return this._updateCwd(a), !0;
                  case "IsWindows":
                    return this._createOrGetCommandDetection(this._terminal).setIsWindowsPty(a === "True"), !0;
                  case "HasRichCommandDetection":
                    return this._createOrGetCommandDetection(this._terminal).setHasRichCommandDetection(a === "True"), !0;
                  case "Prompt":
                    {
                      const c = a.replace(/\x1b\[[0-9;]*m/g, "");
                      return this._updatePromptTerminator(c), !0;
                    }
                  case "PromptType":
                    return this._createOrGetPromptTypeDetection().setPromptType(a), !0;
                  case "Task":
                    return this._createOrGetBufferMarkDetection(this._terminal), this.capabilities.get(2)?.setIsCommandStorageDisabled(), !0;
                }
              }
            case "SetMark":
              return this._createOrGetBufferMarkDetection(this._terminal).addMark(Lz_(i)), !0;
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
            n = t.substring(t.lastIndexOf(" "));
          n && this._createOrGetCommandDetection(this._terminal).setPromptTerminator(n, t);
        }
        _updateCwd(e) {
          e = Z4o(e), this._createOrGetCwdDetection().updateCwd(e), this.capabilities.get(2)?.setCwd(e);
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
                  key: n,
                  value: i
                } = Fop(t);
                if (i === void 0) return !0;
                switch (n) {
                  case "CurrentDir":
                    return this._updateCwd(i), !0;
                }
              }
          }
          return !1;
        }
        _doHandleSetWindowsFriendlyCwd(e) {
          if (!this._terminal) return !1;
          const [t, ...n] = e.split(";");
          switch (this._markSequenceSeen(`9;${t}`), t) {
            case "9":
              return n.length && this._updateCwd(n[0]), !0;
          }
          return !1;
        }
        _doHandleSetCwd(e) {
          if (!this._terminal) return !1;
          const [t] = e.split(";");
          if (this._markSequenceSeen(`7;${t}`), t.match(/^file:\/\/.*\//)) {
            const n = Ae.parse(t);
            if (n.path && n.path.length > 0) return this._updateCwd(n.path), !0;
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
          return e || (e = this._register(new Dop()), this.capabilities.add(0, e)), e;
        }
        _createOrGetCommandDetection(e) {
          let t = this.capabilities.get(2);
          return t || (t = this._register(new Z8n(e, this._logService)), this.capabilities.add(2, t)), t;
        }
        _createOrGetBufferMarkDetection(e) {
          let t = this.capabilities.get(4);
          return t || (t = this._register(new Lop(e)), this.capabilities.add(4, t)), t;
        }
        _createOrGetShellEnvDetection() {
          let e = this.capabilities.get(5);
          return e || (e = this._register(new Nop()), this.capabilities.add(5, e)), e;
        }
        _createOrGetPromptTypeDetection() {
          let e = this.capabilities.get(6);
          return e || (e = this._register(new Oop()), this.capabilities.add(6, e)), e;
        }
      };
    }
  });
function Oz_(e, t) {
  let n = `${k(10404, null)}`;
  if (n += `

---

`, e) {
    if (e.markProperties || t) {
      if (e.markProperties?.hoverMessage || t) n = e.markProperties?.hoverMessage || t || "";else return "";
    } else if (e.duration) {
      const i = H7g(e.duration);
      e.exitCode ? e.exitCode === -1 ? n += k(10405, null, E5(e.timestamp, !0), i) : n += k(10406, null, E5(e.timestamp, !0), i, e.exitCode) : n += k(10407, null, E5(e.timestamp, !0), i);
    } else e.exitCode ? e.exitCode === -1 ? n += k(10408, null, E5(e.timestamp, !0)) : n += k(10409, null, E5(e.timestamp, !0), e.exitCode) : n += k(10410, null, E5(e.timestamp, !0));
  } else if (t) n = t;else return "";
  return n;
}
function Tdr(e, t) {
  if (!t) return;
  const n = e.inspect("terminal.integrated.fontSize").value,
    i = e.inspect("terminal.integrated.fontSize").defaultValue,
    r = e.inspect("terminal.integrated.lineHeight").value;
  if (typeof n == "number" && typeof i == "number" && typeof r == "number") {
    const s = n / i <= 1 ? n / i : 1;
    t.style.width = `${s * 16}px`, t.style.height = `${s * 16 * r}px`, t.style.fontSize = `${s * 16}px`, t.style.marginLeft = `${s * -17}px`;
  }
}
var Uop = W({
    "decorationStyles.js"() {
      "use strict";

      I(), C6(), ut();
    }
  }),
  Edr,
  Fz_ = W({
    "decorationAddon.js"() {
      "use strict";

      I(), Jt(), zo(), Ct(), we(), Ar(), ut(), QT(), Lp(), wi(), Sn(), ka(), tr(), lo(), tc(), us(), ZXt(), Uop(), fHe(), yu(), kg(), YG(), Ty(), rl(), jr(), L$e(), Edr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
          super(), this._capabilities = e, this._terminalInstanceGetter = t, this._clipboardService = n, this._contextMenuService = i, this._configurationService = r, this._themeService = s, this._openerService = o, this._quickInputService = a, this._commandService = c, this._accessibilitySignalService = l, this._notificationService = u, this._hoverService = h, this._workbenchEnvironmentService = p, this._composerService = g, this._composerDataService = f, this._capabilityDisposables = this._register(new fo()), this._decorations = new Map(), this._attachDecorationsVisible = !0, this._attachHiddenDisplayValues = new WeakMap(), this._attachDecorationDisplayObserver = this._register(new on()), this._toggleVisibilityQuickPick = this._register(new on()), this._registeredMenuItems = new Map(), this._onDidRequestRunCommand = this._register(new be()), this.onDidRequestRunCommand = this._onDidRequestRunCommand.event, this._onDidRequestCopyAsHtml = this._register(new be()), this.onDidRequestCopyAsHtml = this._onDidRequestCopyAsHtml.event, this._register(en(() => this._dispose())), this._register(this._configurationService.onDidChangeConfiguration(v => {
            v.affectsConfiguration("terminal.integrated.fontSize") || v.affectsConfiguration("terminal.integrated.lineHeight") ? this.refreshLayouts() : v.affectsConfiguration("workbench.colorCustomizations") ? this._refreshStyles(!0) : v.affectsConfiguration("terminal.integrated.shellIntegration.decorationsEnabled") && (this._removeCapabilityDisposables(2), this._updateDecorationVisibility());
          })), this._register(this._themeService.onDidColorThemeChange(() => this._refreshStyles(!0))), this._updateDecorationVisibility(), this._register(this._capabilities.onDidAddCapabilityType(v => this._createCapabilityDisposables(v))), this._register(this._capabilities.onDidRemoveCapabilityType(v => this._removeCapabilityDisposables(v)));
        }
        _createCapabilityDisposables(e) {
          const t = this._capabilities.get(e);
          if (!t || this._capabilityDisposables.has(e)) return;
          const n = new We();
          switch (t.type) {
            case 4:
              n.add(t.onMarkAdded(i => this.registerMarkDecoration(i)));
              break;
            case 2:
              {
                const i = this._getCommandDetectionListeners(t);
                for (const r of i) n.add(r);
                break;
              }
          }
          this._capabilityDisposables.set(e, n);
        }
        _removeCapabilityDisposables(e) {
          this._capabilityDisposables.deleteAndDispose(e);
        }
        registerMarkDecoration(e) {
          if (!(!this._terminal || !this._showGutterDecorations && !this._showOverviewRulerDecorations) && !e.hidden) return this.registerCommandDecoration(void 0, void 0, e);
        }
        _updateDecorationVisibility() {
          const e = this._configurationService.getValue("terminal.integrated.shellIntegration.decorationsEnabled");
          this._showGutterDecorations = e === "both" || e === "gutter", this._showOverviewRulerDecorations = e === "both" || e === "overviewRuler", this._disposeAllDecorations(), (this._showGutterDecorations || this._showOverviewRulerDecorations) && (this._attachToCommandCapability(), this._updateGutterDecorationVisibility());
          const t = this._capabilities.get(2)?.executingCommandObject;
          t && this.registerCommandDecoration(t, !0);
        }
        _disposeAllDecorations() {
          this._placeholderDecoration?.dispose();
          for (const e of this._decorations.values()) e.decoration.dispose(), Oo(e.disposables);
        }
        _updateGutterDecorationVisibility() {
          const e = new Set(this._terminal?.element?.querySelectorAll("terminal-command-decoration") ?? []);
          this._placeholderDecoration?.element && e.add(this._placeholderDecoration.element);
          for (const {
            decoration: t
          } of this._decorations.values()) t.element && e.add(t.element);
          for (const t of e) this._updateCommandDecorationVisibility(t);
        }
        _ensureAttachDecorationDisplayObserver(e) {
          if (this._attachDecorationsVisible || this._attachDecorationDisplayObserver.value) return;
          const t = e.closest(".xterm-decoration-container") ?? e.parentElement ?? e,
            n = new We();
          n.add(EU.observe(t, n, {
            attributes: !0,
            attributeFilter: ["style"],
            subtree: !0
          })(i => {
            for (const r of i) {
              const s = r.target;
              cu(s) && s.classList.contains("terminal-command-decoration") && s.style.display !== "none" && this._updateCommandDecorationVisibility(s);
            }
          })), this._attachDecorationDisplayObserver.value = n;
        }
        setAttachDecorationsVisible(e) {
          this._attachDecorationsVisible !== e && (this._attachDecorationsVisible = e, e && this._attachDecorationDisplayObserver.clear(), this._updateGutterDecorationVisibility());
        }
        _updateCommandDecorationVisibility(e) {
          if (cu(e)) {
            if (!this._attachDecorationsVisible) this._ensureAttachDecorationDisplayObserver(e), this._attachHiddenDisplayValues.has(e) || this._attachHiddenDisplayValues.set(e, e.style.display), e.style.display = "none";else if (this._attachHiddenDisplayValues.has(e)) {
              const t = this._attachHiddenDisplayValues.get(e);
              t ? e.style.display = t : e.style.removeProperty("display"), this._attachHiddenDisplayValues.delete(e);
            }
          }
          this._showGutterDecorations ? e.classList.remove("hide") : e.classList.add("hide");
        }
        refreshLayouts() {
          Tdr(this._configurationService, this._placeholderDecoration?.element);
          for (const e of this._decorations) Tdr(this._configurationService, e[1].decoration.element);
        }
        _refreshStyles(e) {
          if (e) for (const t of this._decorations.values()) {
            const n = this._getDecorationCssColor(t)?.toString() ?? "";
            t.decoration.options?.overviewRulerOptions ? t.decoration.options.overviewRulerOptions.color = n : t.decoration.options && (t.decoration.options.overviewRulerOptions = {
              color: n
            });
          }
          this._updateClasses(this._placeholderDecoration?.element);
          for (const t of this._decorations.values()) this._updateClasses(t.decoration.element, t.exitCode, t.markProperties);
        }
        _dispose() {
          for (const e of this._capabilityDisposables.values()) Oo(e);
          this.clearDecorations();
        }
        _clearPlaceholder() {
          this._placeholderDecoration?.dispose(), this._placeholderDecoration = void 0;
        }
        clearDecorations() {
          this._placeholderDecoration?.marker.dispose(), this._clearPlaceholder(), this._disposeAllDecorations(), this._decorations.clear();
        }
        _attachToCommandCapability() {
          if (this._capabilities.has(2)) {
            const e = this._capabilities.get(2),
              t = this._getCommandDetectionListeners(e),
              n = new We();
            for (const i of t) n.add(i);
            this._capabilityDisposables.set(2, n);
          }
        }
        _getCommandDetectionListeners(e) {
          this._removeCapabilityDisposables(2);
          const t = [];
          e.executingCommandObject?.marker && this.registerCommandDecoration(e.executingCommandObject, !0), t.push(e.onCommandStarted(n => this.registerCommandDecoration(n, !0)));
          for (const n of e.commands) this.registerCommandDecoration(n);
          return t.push(e.onCommandFinished(n => {
            const i = this._terminal?.buffer?.active,
              r = n.promptStartMarker;
            (n.exitCode === void 0 || i && r && i.baseY + i.cursorY >= r.line) && this.registerCommandDecoration(n), n.exitCode ? this._accessibilitySignalService.playSignal(Of.terminalCommandFailed) : this._accessibilitySignalService.playSignal(Of.terminalCommandSucceeded);
          })), t.push(e.onCommandInvalidated(n => {
            for (const i of n) {
              const r = i.marker?.id;
              if (r) {
                const s = this._decorations.get(r);
                s && (s.decoration.dispose(), Oo(s.disposables));
              }
            }
          })), t.push(e.onCurrentCommandInvalidated(n => {
            n.reason === "noProblemsReported" ? Array.from(this._decorations.entries())[this._decorations.size - 1]?.[1].decoration.dispose() : n.reason === "windows" && this._clearPlaceholder();
          })), t;
        }
        activate(e) {
          this._terminal = e, this._attachToCommandCapability();
        }
        registerCommandDecoration(e, t, n) {
          if (!this._terminal || t && !e || !this._showGutterDecorations && !this._showOverviewRulerDecorations) return;
          const i = e?.marker || n?.marker;
          if (!i) throw new Error(`cannot add a decoration for a command ${JSON.stringify(e)} with no marker`);
          this._clearPlaceholder();
          const r = this._getDecorationCssColor(e)?.toString() ?? "",
            s = this._terminal.registerDecoration({
              marker: i,
              overviewRulerOptions: this._showOverviewRulerDecorations ? t ? {
                color: r,
                position: "left"
              } : {
                color: r,
                position: e?.exitCode ? "right" : "left"
              } : void 0
            });
          if (s) return t && (this._placeholderDecoration = s), s.onRender(o => {
            o.classList.contains(".xterm-decoration-overview-ruler") || (this._decorations.get(s.marker.id) || (s.onDispose(() => {
              const a = this._decorations.get(s.marker.id);
              a && (Oo(a.disposables), this._decorations.delete(s.marker.id));
            }), this._decorations.set(s.marker.id, {
              decoration: s,
              disposables: this._createDisposables(o, e, n),
              exitCode: e?.exitCode,
              markProperties: e?.markProperties
            })), (!o.classList.contains("codicon") || e?.marker?.line === 0) && (Tdr(this._configurationService, o), this._updateClasses(o, e?.exitCode, e?.markProperties || n)));
          }), s;
        }
        registerMenuItems(e, t) {
          const n = this._registeredMenuItems.get(e);
          return n ? n.push(...t) : this._registeredMenuItems.set(e, [...t]), en(() => {
            const i = this._registeredMenuItems.get(e);
            if (i) for (const r of t.values()) {
              const s = i.indexOf(r);
              s !== -1 && i.splice(s, 1);
            }
          });
        }
        _createDisposables(e, t, n) {
          return t?.exitCode === void 0 && !t?.markProperties ? [] : t?.markProperties || n ? [this._createHover(e, t || n, n?.hoverMessage)] : [...this._createContextMenu(e, t), this._createHover(e, t)];
        }
        _createHover(e, t, n) {
          return this._hoverService.setupDelayedHover(e, () => ({
            content: new Lc(Oz_(t, n))
          }));
        }
        _updateClasses(e, t, n) {
          if (e) {
            for (const i of e.classList) e.classList.remove(i);
            e.classList.add("terminal-command-decoration", "codicon", "xterm-decoration"), n ? (e.classList.add("default-color", ...Ft.asClassNameArray(Asp)), n.hoverMessage || e.classList.add("default")) : t === void 0 ? (e.classList.add("default-color", "default"), e.classList.add(...Ft.asClassNameArray(Rsp))) : t ? (e.classList.add("error"), e.classList.add(...Ft.asClassNameArray(Msp))) : e.classList.add(...Ft.asClassNameArray(Dsp)), this._updateCommandDecorationVisibility(e);
          }
        }
        _createContextMenu(e, t) {
          return [Yt(e, On.MOUSE_DOWN, async n => {
            n.stopImmediatePropagation();
          }), Yt(e, On.CLICK, async n => {
            n.stopImmediatePropagation();
            const i = await this._getCommandActions(t);
            this._contextMenuService.showContextMenu({
              getAnchor: () => e,
              getActions: () => i
            });
          }), Yt(e, On.CONTEXT_MENU, async n => {
            n.stopImmediatePropagation();
            const i = this._getContextMenuActions();
            this._contextMenuService.showContextMenu({
              getAnchor: () => e,
              getActions: () => i
            });
          })];
        }
        _getContextMenuActions() {
          const e = k(10388, null);
          return [{
            class: void 0,
            tooltip: e,
            id: "terminal.toggleVisibility",
            label: e,
            enabled: !0,
            run: async () => {
              this._showToggleVisibilityQuickPick();
            }
          }];
        }
        async _getCommandActions(e) {
          const t = [],
            n = k(10389, null);
          t.push({
            class: void 0,
            tooltip: n,
            id: "terminal.addToCurrentChat",
            label: n,
            enabled: !0,
            run: async () => {
              const a = this._terminalInstanceGetter();
              if (!a) return;
              const c = e.marker?.id;
              c !== void 0 && a.getContribution(zTt)?.setSelectedBlock(c);
              try {
                if (this._workbenchEnvironmentService.isGlass) await this._commandService.executeCommand(h6n, {
                  terminalInstanceId: a.instanceId
                });else {
                  const l = this._composerDataService.selectedComposerId;
                  await this._composerService.insertSelectionIntoComposer(l, {
                    origin: "terminal"
                  });
                }
              } finally {
                c !== void 0 && a.getContribution(zTt)?.clearSelectedBlock();
              }
            }
          }), t.push(new Jc());
          const i = this._registeredMenuItems.get(e);
          if (i?.length && t.push(...i, new Jc()), e.command !== "") {
            const a = k(10390, null);
            t.push({
              class: void 0,
              tooltip: a,
              id: "terminal.rerunCommand",
              label: a,
              enabled: !0,
              run: async () => {
                e.command !== "" && (!e.isTrusted && !(await new Promise(u => {
                  this._notificationService.prompt(_i.Info, k(10391, null, e.command), [{
                    label: k(10392, null),
                    run: () => u(!0)
                  }, {
                    label: k(10393, null),
                    run: () => u(!1)
                  }]);
                })) || this._onDidRequestRunCommand.fire({
                  command: e
                }));
              }
            }), t.push(new Jc());
            const c = k(10394, null);
            t.push({
              class: void 0,
              tooltip: c,
              id: "terminal.copyCommand",
              label: c,
              enabled: !0,
              run: () => this._clipboardService.writeText(e.command)
            });
          }
          if (e.hasOutput()) {
            const a = k(10395, null);
            t.push({
              class: void 0,
              tooltip: a,
              id: "terminal.copyCommandAndOutput",
              label: a,
              enabled: !0,
              run: () => {
                const u = e.getOutput();
                typeof u == "string" && this._clipboardService.writeText(`${e.command !== "" ? e.command + `
` : ""}${u}`);
              }
            });
            const c = k(10396, null);
            t.push({
              class: void 0,
              tooltip: c,
              id: "terminal.copyOutput",
              label: c,
              enabled: !0,
              run: () => {
                const u = e.getOutput();
                typeof u == "string" && this._clipboardService.writeText(u);
              }
            });
            const l = k(10397, null);
            t.push({
              class: void 0,
              tooltip: l,
              id: "terminal.copyOutputAsHtml",
              label: l,
              enabled: !0,
              run: () => this._onDidRequestCopyAsHtml.fire({
                command: e
              })
            });
          }
          t.length > 0 && t.push(new Jc());
          const r = k(10398, null);
          t.push({
            class: void 0,
            tooltip: r,
            id: "workbench.action.terminal.runRecentCommand",
            label: r,
            enabled: !0,
            run: () => this._commandService.executeCommand("workbench.action.terminal.runRecentCommand")
          });
          const s = k(10399, null);
          t.push({
            class: void 0,
            tooltip: r,
            id: "workbench.action.terminal.goToRecentDirectory",
            label: s,
            enabled: !0,
            run: () => this._commandService.executeCommand("workbench.action.terminal.goToRecentDirectory")
          }), t.push(new Jc());
          const o = k(10400, null);
          return t.push({
            class: void 0,
            tooltip: o,
            id: "terminal.learnShellIntegration",
            label: o,
            enabled: !0,
            run: () => this._openerService.open("https://code.visualstudio.com/docs/terminal/shell-integration")
          }), t;
        }
        _showToggleVisibilityQuickPick() {
          const e = new We();
          this._toggleVisibilityQuickPick.value = e;
          const t = e.add(this._quickInputService.createQuickPick());
          t.hideInput = !0, t.hideCheckAll = !0, t.canSelectMany = !0, t.title = k(10401, null);
          const n = this._configurationService.getValue("terminal.integrated.shellIntegration.decorationsEnabled"),
            i = {
              label: k(10402, null),
              picked: n !== "never" && n !== "overviewRuler"
            },
            r = {
              label: k(10403, null),
              picked: n !== "never" && n !== "gutter"
            };
          t.items = [i, r];
          const s = [];
          n !== "never" && (n !== "gutter" && s.push(i), n !== "overviewRuler" && s.push(r)), t.selectedItems = s, e.add(t.onDidChangeSelection(async o => {
            let a = "never";
            o.includes(i) ? o.includes(r) ? a = "both" : a = "gutter" : o.includes(r) && (a = "overviewRuler"), await this._configurationService.updateValue("terminal.integrated.shellIntegration.decorationsEnabled", a);
          })), e.add(t.onDidHide(() => this._toggleVisibilityQuickPick.clear())), t.ok = !1, t.show();
        }
        _getDecorationCssColor(e) {
          let t;
          return e?.exitCode === void 0 ? t = vsp : t = e.exitCode ? bsp : _sp, this._themeService.getColorTheme().getColor(t)?.toString();
        }
      }, Edr = re([C(2, Fu), C(3, Jo), C(4, qt), C(5, Gr), C(6, zs), C(7, Vs), C(8, Wn), C(9, P0), C(10, pi), C(11, _a), C(12, nr), C(13, Hh), C(14, Qs)], Edr);
    }
  });
function J8n(e, t) {
  return t === 1 ? e.buffer.active.baseY + e.rows - 1 : t === 0 ? 0 : t.line;
}
function Idr(e, t, n) {
  n === null && (n = 1);
  let i = J8n(e, t),
    r = J8n(e, n);
  if (i > r) {
    const s = i;
    i = r, r = s;
  }
  r -= 1, e.selectLines(i, r);
}
function $op(e) {
  return typeof e != "number";
}
function sst(e) {
  return $op(e) ? e.line : e;
}