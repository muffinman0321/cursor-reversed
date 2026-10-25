var Nrg,
  sI0 = L({
    "shellIntegrationAddon.js"() {
      "use strict";

      E(), Ve(), JMi(), Irg(), JE0(), eI0(), qt(), tI0(), Sn(), IDi(), Da(), nI0(), iI0(), Nrg = class extends at {
        constructor(t, e, n, i) {
          super(), this._nonce = t, this._disableShellIntegrationReporting = e, this._onDidExecuteText = n, this._logService = i, this.capabilities = this._register(new ZMi()), this._seenSequences = new Set(), this._status = 0, this._onDidChangeStatus = this._register(new Ze()), this.onDidChangeStatus = this._onDidChangeStatus.event, this._onDidChangeSeenSequences = this._register(new Ze()), this.onDidChangeSeenSequences = this._onDidChangeSeenSequences.event, this._register(On(() => {
            this._clearActivationTimeout();
          }));
        }
        get seenSequences() {
          return this._seenSequences;
        }
        get status() {
          return this._status;
        }
        activate(t) {
          this._terminal = t, this.capabilities.add(3, this._register(new Arg(this._terminal, this._onDidExecuteText))), this._register(t.parser.registerOscHandler(633, e => this._handleVSCodeSequence(e))), this._register(t.parser.registerOscHandler(1337, e => this._doHandleITermSequence(e))), this._register(t.parser.registerOscHandler(133, e => this._handleFinalTermSequence(e))), this._register(t.parser.registerOscHandler(7, e => this._doHandleSetCwd(e))), this._register(t.parser.registerOscHandler(9, e => this._doHandleSetWindowsFriendlyCwd(e))), this._ensureCapabilitiesOrLogFailure();
        }
        getMarkerId(t, e) {
          this._createOrGetBufferMarkDetection(t).getMark(e);
        }
        _markSequenceSeen(t) {
          this._seenSequences.has(t) || (this._seenSequences.add(t), this._onDidChangeSeenSequences.fire(this._seenSequences));
        }
        _handleFinalTermSequence(t) {
          const e = this._doHandleFinalTermSequence(t);
          return this._status === 0 && (this._status = 1, this._onDidChangeStatus.fire(this._status)), e;
        }
        _doHandleFinalTermSequence(t) {
          if (!this._terminal) return !1;
          const [e, ...n] = t.split(";");
          switch (this._markSequenceSeen(e), e) {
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
        _handleVSCodeSequence(t) {
          const e = this._doHandleVSCodeSequence(t);
          return e && this._clearActivationTimeout(), this._status !== 2 && (this._status = 2, this._onDidChangeStatus.fire(this._status)), e;
        }
        _ensureCapabilitiesOrLogFailure() {
          this._disableShellIntegrationReporting || (this._activationTimeout = setTimeout(() => {
            !this.capabilities.get(2) && !this.capabilities.get(0) && this._logService.warn("Shell integration failed to add capabilities within 10 seconds");
          }, 1e4));
        }
        _clearActivationTimeout() {
          this._activationTimeout !== void 0 && (clearTimeout(this._activationTimeout), this._activationTimeout = void 0);
        }
        _doHandleVSCodeSequence(t) {
          if (!this._terminal) return !1;
          const e = t.indexOf(";"),
            n = e === -1 ? t : t.substring(0, e);
          this._markSequenceSeen(n);
          const i = e === -1 ? [] : t.substring(e + 1).split(";");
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
                return r !== void 0 ? o = NDi(r) : o = "", this._createOrGetCommandDetection(this._terminal).setCommandLine(o, s === this._nonce), !0;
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
                  const o = JSON.parse(NDi(r));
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
                  const a = NDi(s);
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
                  const a = NDi(s);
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
                  s = r !== void 0 ? NDi(r) : "",
                  {
                    key: o,
                    value: a
                  } = Drg(s);
                if (a === void 0) return !0;
                switch (o) {
                  case "ContinuationPrompt":
                    return this._updateContinuationPrompt(bXy(a)), !0;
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
              return this._createOrGetBufferMarkDetection(this._terminal).addMark(rI0(i)), !0;
          }
          return !1;
        }
        _updateContinuationPrompt(t) {
          this._terminal && this._createOrGetCommandDetection(this._terminal).setContinuationPrompt(t);
        }
        _updatePromptTerminator(t) {
          if (!this._terminal) return;
          const e = t.substring(t.lastIndexOf(`
`) + 1),
            n = e.substring(e.lastIndexOf(" "));
          n && this._createOrGetCommandDetection(this._terminal).setPromptTerminator(n, e);
        }
        _updateCwd(t) {
          t = BAl(t), this._createOrGetCwdDetection().updateCwd(t), this.capabilities.get(2)?.setCwd(t);
        }
        _doHandleITermSequence(t) {
          if (!this._terminal) return !1;
          const [e] = t.split(";");
          switch (this._markSequenceSeen(`1337;${e}`), e) {
            case "SetMark":
              this._createOrGetBufferMarkDetection(this._terminal).addMark();
            default:
              {
                const {
                  key: n,
                  value: i
                } = Drg(e);
                if (i === void 0) return !0;
                switch (n) {
                  case "CurrentDir":
                    return this._updateCwd(i), !0;
                }
              }
          }
          return !1;
        }
        _doHandleSetWindowsFriendlyCwd(t) {
          if (!this._terminal) return !1;
          const [e, ...n] = t.split(";");
          switch (this._markSequenceSeen(`9;${e}`), e) {
            case "9":
              return n.length && this._updateCwd(n[0]), !0;
          }
          return !1;
        }
        _doHandleSetCwd(t) {
          if (!this._terminal) return !1;
          const [e] = t.split(";");
          if (this._markSequenceSeen(`7;${e}`), e.match(/^file:\/\/.*\//)) {
            const n = st.parse(e);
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
        deserialize(t) {
          if (!this._terminal) throw new Error("Cannot restore commands before addon is activated");
          const e = this._createOrGetCommandDetection(this._terminal);
          e.deserialize(t), e.cwd && this._updateCwd(e.cwd);
        }
        _createOrGetCwdDetection() {
          let t = this.capabilities.get(0);
          return t || (t = this._register(new xrg()), this.capabilities.add(0, t)), t;
        }
        _createOrGetCommandDetection(t) {
          let e = this.capabilities.get(2);
          return e || (e = this._register(new DDi(t, this._logService)), this.capabilities.add(2, e)), e;
        }
        _createOrGetBufferMarkDetection(t) {
          let e = this.capabilities.get(4);
          return e || (e = this._register(new Rrg(t)), this.capabilities.add(4, e)), e;
        }
        _createOrGetShellEnvDetection() {
          let t = this.capabilities.get(5);
          return t || (t = this._register(new Prg()), this.capabilities.add(5, t)), t;
        }
        _createOrGetPromptTypeDetection() {
          let t = this.capabilities.get(6);
          return t || (t = this._register(new Mrg()), this.capabilities.add(6, t)), t;
        }
      };
    }
  });
function oI0(t, e) {
  let n = `${D(10404, null)}`;
  if (n += `

---

`, t) {
    if (t.markProperties || e) {
      if (t.markProperties?.hoverMessage || e) n = t.markProperties?.hoverMessage || e || "";else return "";
    } else if (t.duration) {
      const i = uc1(t.duration);
      t.exitCode ? t.exitCode === -1 ? n += D(10405, null, IY(t.timestamp, !0), i) : n += D(10406, null, IY(t.timestamp, !0), i, t.exitCode) : n += D(10407, null, IY(t.timestamp, !0), i);
    } else t.exitCode ? t.exitCode === -1 ? n += D(10408, null, IY(t.timestamp, !0)) : n += D(10409, null, IY(t.timestamp, !0), t.exitCode) : n += D(10410, null, IY(t.timestamp, !0));
  } else if (e) n = e;else return "";
  return n;
}
function mys(t, e) {
  if (!e) return;
  const n = t.inspect("terminal.integrated.fontSize").value,
    i = t.inspect("terminal.integrated.fontSize").defaultValue,
    r = t.inspect("terminal.integrated.lineHeight").value;
  if (typeof n == "number" && typeof i == "number" && typeof r == "number") {
    const s = n / i <= 1 ? n / i : 1;
    e.style.width = `${s * 16}px`, e.style.height = `${s * 16 * r}px`, e.style.fontSize = `${s * 16}px`, e.style.marginLeft = `${s * -17}px`;
  }
}
var Lrg = L({
    "decorationStyles.js"() {
      "use strict";

      E(), xY(), Lt();
    }
  }),
  fys,
  aI0 = L({
    "decorationAddon.js"() {
      "use strict";

      E(), qn(), gu(), qt(), Ve(), na(), Lt(), p2(), M_(), ds(), ur(), wg(), Gs(), kc(), Gu(), jl(), kDi(), Lrg(), Txt(), f1(), Rk(), AJ(), g1(), Hl(), ao(), Flt(), fys = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
          super(), this._capabilities = t, this._terminalInstanceGetter = e, this._clipboardService = n, this._contextMenuService = i, this._configurationService = r, this._themeService = s, this._openerService = o, this._quickInputService = a, this._commandService = l, this._accessibilitySignalService = c, this._notificationService = u, this._hoverService = d, this._workbenchEnvironmentService = h, this._composerService = p, this._composerDataService = f, this._capabilityDisposables = this._register(new ua()), this._decorations = new Map(), this._attachDecorationsVisible = !0, this._attachHiddenDisplayValues = new WeakMap(), this._attachDecorationDisplayObserver = this._register(new ei()), this._toggleVisibilityQuickPick = this._register(new ei()), this._registeredMenuItems = new Map(), this._onDidRequestRunCommand = this._register(new Ze()), this.onDidRequestRunCommand = this._onDidRequestRunCommand.event, this._onDidRequestCopyAsHtml = this._register(new Ze()), this.onDidRequestCopyAsHtml = this._onDidRequestCopyAsHtml.event, this._register(On(() => this._dispose())), this._register(this._configurationService.onDidChangeConfiguration(g => {
            g.affectsConfiguration("terminal.integrated.fontSize") || g.affectsConfiguration("terminal.integrated.lineHeight") ? this.refreshLayouts() : g.affectsConfiguration("workbench.colorCustomizations") ? this._refreshStyles(!0) : g.affectsConfiguration("terminal.integrated.shellIntegration.decorationsEnabled") && (this._removeCapabilityDisposables(2), this._updateDecorationVisibility());
          })), this._register(this._themeService.onDidColorThemeChange(() => this._refreshStyles(!0))), this._updateDecorationVisibility(), this._register(this._capabilities.onDidAddCapabilityType(g => this._createCapabilityDisposables(g))), this._register(this._capabilities.onDidRemoveCapabilityType(g => this._removeCapabilityDisposables(g)));
        }
        _createCapabilityDisposables(t) {
          const e = this._capabilities.get(t);
          if (!e || this._capabilityDisposables.has(t)) return;
          const n = new Pt();
          switch (e.type) {
            case 4:
              n.add(e.onMarkAdded(i => this.registerMarkDecoration(i)));
              break;
            case 2:
              {
                const i = this._getCommandDetectionListeners(e);
                for (const r of i) n.add(r);
                break;
              }
          }
          this._capabilityDisposables.set(t, n);
        }
        _removeCapabilityDisposables(t) {
          this._capabilityDisposables.deleteAndDispose(t);
        }
        registerMarkDecoration(t) {
          if (!(!this._terminal || !this._showGutterDecorations && !this._showOverviewRulerDecorations) && !t.hidden) return this.registerCommandDecoration(void 0, void 0, t);
        }
        _updateDecorationVisibility() {
          const t = this._configurationService.getValue("terminal.integrated.shellIntegration.decorationsEnabled");
          this._showGutterDecorations = t === "both" || t === "gutter", this._showOverviewRulerDecorations = t === "both" || t === "overviewRuler", this._disposeAllDecorations(), (this._showGutterDecorations || this._showOverviewRulerDecorations) && (this._attachToCommandCapability(), this._updateGutterDecorationVisibility());
          const e = this._capabilities.get(2)?.executingCommandObject;
          e && this.registerCommandDecoration(e, !0);
        }
        _disposeAllDecorations() {
          this._placeholderDecoration?.dispose();
          for (const t of this._decorations.values()) t.decoration.dispose(), Bc(t.disposables);
        }
        _updateGutterDecorationVisibility() {
          const t = new Set(this._terminal?.element?.querySelectorAll("terminal-command-decoration") ?? []);
          this._placeholderDecoration?.element && t.add(this._placeholderDecoration.element);
          for (const {
            decoration: e
          } of this._decorations.values()) e.element && t.add(e.element);
          for (const e of t) this._updateCommandDecorationVisibility(e);
        }
        _ensureAttachDecorationDisplayObserver(t) {
          if (this._attachDecorationsVisible || this._attachDecorationDisplayObserver.value) return;
          const e = t.closest(".xterm-decoration-container") ?? t.parentElement ?? t,
            n = new Pt();
          n.add(aoe.observe(e, n, {
            attributes: !0,
            attributeFilter: ["style"],
            subtree: !0
          })(i => {
            for (const r of i) {
              const s = r.target;
              Vc(s) && s.classList.contains("terminal-command-decoration") && s.style.display !== "none" && this._updateCommandDecorationVisibility(s);
            }
          })), this._attachDecorationDisplayObserver.value = n;
        }
        setAttachDecorationsVisible(t) {
          this._attachDecorationsVisible !== t && (this._attachDecorationsVisible = t, t && this._attachDecorationDisplayObserver.clear(), this._updateGutterDecorationVisibility());
        }
        _updateCommandDecorationVisibility(t) {
          if (Vc(t)) {
            if (!this._attachDecorationsVisible) this._ensureAttachDecorationDisplayObserver(t), this._attachHiddenDisplayValues.has(t) || this._attachHiddenDisplayValues.set(t, t.style.display), t.style.display = "none";else if (this._attachHiddenDisplayValues.has(t)) {
              const e = this._attachHiddenDisplayValues.get(t);
              e ? t.style.display = e : t.style.removeProperty("display"), this._attachHiddenDisplayValues.delete(t);
            }
          }
          this._showGutterDecorations ? t.classList.remove("hide") : t.classList.add("hide");
        }
        refreshLayouts() {
          mys(this._configurationService, this._placeholderDecoration?.element);
          for (const t of this._decorations) mys(this._configurationService, t[1].decoration.element);
        }
        _refreshStyles(t) {
          if (t) for (const e of this._decorations.values()) {
            const n = this._getDecorationCssColor(e)?.toString() ?? "";
            e.decoration.options?.overviewRulerOptions ? e.decoration.options.overviewRulerOptions.color = n : e.decoration.options && (e.decoration.options.overviewRulerOptions = {
              color: n
            });
          }
          this._updateClasses(this._placeholderDecoration?.element);
          for (const e of this._decorations.values()) this._updateClasses(e.decoration.element, e.exitCode, e.markProperties);
        }
        _dispose() {
          for (const t of this._capabilityDisposables.values()) Bc(t);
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
            const t = this._capabilities.get(2),
              e = this._getCommandDetectionListeners(t),
              n = new Pt();
            for (const i of e) n.add(i);
            this._capabilityDisposables.set(2, n);
          }
        }
        _getCommandDetectionListeners(t) {
          this._removeCapabilityDisposables(2);
          const e = [];
          t.executingCommandObject?.marker && this.registerCommandDecoration(t.executingCommandObject, !0), e.push(t.onCommandStarted(n => this.registerCommandDecoration(n, !0)));
          for (const n of t.commands) this.registerCommandDecoration(n);
          return e.push(t.onCommandFinished(n => {
            const i = this._terminal?.buffer?.active,
              r = n.promptStartMarker;
            (n.exitCode === void 0 || i && r && i.baseY + i.cursorY >= r.line) && this.registerCommandDecoration(n), n.exitCode ? this._accessibilitySignalService.playSignal(Nb.terminalCommandFailed) : this._accessibilitySignalService.playSignal(Nb.terminalCommandSucceeded);
          })), e.push(t.onCommandInvalidated(n => {
            for (const i of n) {
              const r = i.marker?.id;
              if (r) {
                const s = this._decorations.get(r);
                s && (s.decoration.dispose(), Bc(s.disposables));
              }
            }
          })), e.push(t.onCurrentCommandInvalidated(n => {
            n.reason === "noProblemsReported" ? Array.from(this._decorations.entries())[this._decorations.size - 1]?.[1].decoration.dispose() : n.reason === "windows" && this._clearPlaceholder();
          })), e;
        }
        activate(t) {
          this._terminal = t, this._attachToCommandCapability();
        }
        registerCommandDecoration(t, e, n) {
          if (!this._terminal || e && !t || !this._showGutterDecorations && !this._showOverviewRulerDecorations) return;
          const i = t?.marker || n?.marker;
          if (!i) throw new Error(`cannot add a decoration for a command ${JSON.stringify(t)} with no marker`);
          this._clearPlaceholder();
          const r = this._getDecorationCssColor(t)?.toString() ?? "",
            s = this._terminal.registerDecoration({
              marker: i,
              overviewRulerOptions: this._showOverviewRulerDecorations ? e ? {
                color: r,
                position: "left"
              } : {
                color: r,
                position: t?.exitCode ? "right" : "left"
              } : void 0
            });
          if (s) return e && (this._placeholderDecoration = s), s.onRender(o => {
            o.classList.contains(".xterm-decoration-overview-ruler") || (this._decorations.get(s.marker.id) || (s.onDispose(() => {
              const a = this._decorations.get(s.marker.id);
              a && (Bc(a.disposables), this._decorations.delete(s.marker.id));
            }), this._decorations.set(s.marker.id, {
              decoration: s,
              disposables: this._createDisposables(o, t, n),
              exitCode: t?.exitCode,
              markProperties: t?.markProperties
            })), (!o.classList.contains("codicon") || t?.marker?.line === 0) && (mys(this._configurationService, o), this._updateClasses(o, t?.exitCode, t?.markProperties || n)));
          }), s;
        }
        registerMenuItems(t, e) {
          const n = this._registeredMenuItems.get(t);
          return n ? n.push(...e) : this._registeredMenuItems.set(t, [...e]), On(() => {
            const i = this._registeredMenuItems.get(t);
            if (i) for (const r of e.values()) {
              const s = i.indexOf(r);
              s !== -1 && i.splice(s, 1);
            }
          });
        }
        _createDisposables(t, e, n) {
          return e?.exitCode === void 0 && !e?.markProperties ? [] : e?.markProperties || n ? [this._createHover(t, e || n, n?.hoverMessage)] : [...this._createContextMenu(t, e), this._createHover(t, e)];
        }
        _createHover(t, e, n) {
          return this._hoverService.setupDelayedHover(t, () => ({
            content: new zg(oI0(e, n))
          }));
        }
        _updateClasses(t, e, n) {
          if (t) {
            for (const i of t.classList) t.classList.remove(i);
            t.classList.add("terminal-command-decoration", "codicon", "xterm-decoration"), n ? (t.classList.add("default-color", ...ni.asClassNameArray(wig)), n.hoverMessage || t.classList.add("default")) : e === void 0 ? (t.classList.add("default-color", "default"), t.classList.add(...ni.asClassNameArray(Cig))) : e ? (t.classList.add("error"), t.classList.add(...ni.asClassNameArray(Tig))) : t.classList.add(...ni.asClassNameArray(Eig)), this._updateCommandDecorationVisibility(t);
          }
        }
        _createContextMenu(t, e) {
          return [si(t, Mr.MOUSE_DOWN, async n => {
            n.stopImmediatePropagation();
          }), si(t, Mr.CLICK, async n => {
            n.stopImmediatePropagation();
            const i = await this._getCommandActions(e);
            this._contextMenuService.showContextMenu({
              getAnchor: () => t,
              getActions: () => i
            });
          }), si(t, Mr.CONTEXT_MENU, async n => {
            n.stopImmediatePropagation();
            const i = this._getContextMenuActions();
            this._contextMenuService.showContextMenu({
              getAnchor: () => t,
              getActions: () => i
            });
          })];
        }
        _getContextMenuActions() {
          const t = D(10388, null);
          return [{
            class: void 0,
            tooltip: t,
            id: "terminal.toggleVisibility",
            label: t,
            enabled: !0,
            run: async () => {
              this._showToggleVisibilityQuickPick();
            }
          }];
        }
        async _getCommandActions(t) {
          const e = [],
            n = D(10389, null);
          e.push({
            class: void 0,
            tooltip: n,
            id: "terminal.addToCurrentChat",
            label: n,
            enabled: !0,
            run: async () => {
              const a = this._terminalInstanceGetter();
              if (!a) return;
              const l = t.marker?.id;
              l !== void 0 && a.getContribution(GYt)?.setSelectedBlock(l);
              try {
                if (this._workbenchEnvironmentService.isGlass) await this._commandService.executeCommand(mle, {
                  terminalInstanceId: a.instanceId
                });else {
                  const c = this._composerDataService.selectedComposerId;
                  await this._composerService.insertSelectionIntoComposer(c, {
                    origin: "terminal"
                  });
                }
              } finally {
                l !== void 0 && a.getContribution(GYt)?.clearSelectedBlock();
              }
            }
          }), e.push(new Qh());
          const i = this._registeredMenuItems.get(t);
          if (i?.length && e.push(...i, new Qh()), t.command !== "") {
            const a = D(10390, null);
            e.push({
              class: void 0,
              tooltip: a,
              id: "terminal.rerunCommand",
              label: a,
              enabled: !0,
              run: async () => {
                t.command !== "" && (!t.isTrusted && !(await new Promise(u => {
                  this._notificationService.prompt(ii.Info, D(10391, null, t.command), [{
                    label: D(10392, null),
                    run: () => u(!0)
                  }, {
                    label: D(10393, null),
                    run: () => u(!1)
                  }]);
                })) || this._onDidRequestRunCommand.fire({
                  command: t
                }));
              }
            }), e.push(new Qh());
            const l = D(10394, null);
            e.push({
              class: void 0,
              tooltip: l,
              id: "terminal.copyCommand",
              label: l,
              enabled: !0,
              run: () => this._clipboardService.writeText(t.command)
            });
          }
          if (t.hasOutput()) {
            const a = D(10395, null);
            e.push({
              class: void 0,
              tooltip: a,
              id: "terminal.copyCommandAndOutput",
              label: a,
              enabled: !0,
              run: () => {
                const u = t.getOutput();
                typeof u == "string" && this._clipboardService.writeText(`${t.command !== "" ? t.command + `
` : ""}${u}`);
              }
            });
            const l = D(10396, null);
            e.push({
              class: void 0,
              tooltip: l,
              id: "terminal.copyOutput",
              label: l,
              enabled: !0,
              run: () => {
                const u = t.getOutput();
                typeof u == "string" && this._clipboardService.writeText(u);
              }
            });
            const c = D(10397, null);
            e.push({
              class: void 0,
              tooltip: c,
              id: "terminal.copyOutputAsHtml",
              label: c,
              enabled: !0,
              run: () => this._onDidRequestCopyAsHtml.fire({
                command: t
              })
            });
          }
          e.length > 0 && e.push(new Qh());
          const r = D(10398, null);
          e.push({
            class: void 0,
            tooltip: r,
            id: "workbench.action.terminal.runRecentCommand",
            label: r,
            enabled: !0,
            run: () => this._commandService.executeCommand("workbench.action.terminal.runRecentCommand")
          });
          const s = D(10399, null);
          e.push({
            class: void 0,
            tooltip: r,
            id: "workbench.action.terminal.goToRecentDirectory",
            label: s,
            enabled: !0,
            run: () => this._commandService.executeCommand("workbench.action.terminal.goToRecentDirectory")
          }), e.push(new Qh());
          const o = D(10400, null);
          return e.push({
            class: void 0,
            tooltip: o,
            id: "terminal.learnShellIntegration",
            label: o,
            enabled: !0,
            run: () => this._openerService.open("https://code.visualstudio.com/docs/terminal/shell-integration")
          }), e;
        }
        _showToggleVisibilityQuickPick() {
          const t = new Pt();
          this._toggleVisibilityQuickPick.value = t;
          const e = t.add(this._quickInputService.createQuickPick());
          e.hideInput = !0, e.hideCheckAll = !0, e.canSelectMany = !0, e.title = D(10401, null);
          const n = this._configurationService.getValue("terminal.integrated.shellIntegration.decorationsEnabled"),
            i = {
              label: D(10402, null),
              picked: n !== "never" && n !== "overviewRuler"
            },
            r = {
              label: D(10403, null),
              picked: n !== "never" && n !== "gutter"
            };
          e.items = [i, r];
          const s = [];
          n !== "never" && (n !== "gutter" && s.push(i), n !== "overviewRuler" && s.push(r)), e.selectedItems = s, t.add(e.onDidChangeSelection(async o => {
            let a = "never";
            o.includes(i) ? o.includes(r) ? a = "both" : a = "gutter" : o.includes(r) && (a = "overviewRuler"), await this._configurationService.updateValue("terminal.integrated.shellIntegration.decorationsEnabled", a);
          })), t.add(e.onDidHide(() => this._toggleVisibilityQuickPick.clear())), e.ok = !1, e.show();
        }
        _getDecorationCssColor(t) {
          let e;
          return t?.exitCode === void 0 ? e = dig : e = t.exitCode ? pig : hig, this._themeService.getColorTheme().getColor(e)?.toString();
        }
      }, fys = Ae([F(2, Wf), F(3, Og), F(4, fi), F(5, Ul), F(6, oc), F(7, Pl), F(8, sr), F(9, Fx), F(10, $r), F(11, iv), F(12, cs), F(13, ep), F(14, no)], fys);
    }
  });
function LDi(t, e) {
  return e === 1 ? t.buffer.active.baseY + t.rows - 1 : e === 0 ? 0 : e.line;
}
function gys(t, e, n) {
  n === null && (n = 1);
  let i = LDi(t, e),
    r = LDi(t, n);
  if (i > r) {
    const s = i;
    i = r, r = s;
  }
  r -= 1, t.selectLines(i, r);
}
function Org(t) {
  return typeof t != "number";
}
function xxt(t) {
  return Org(t) ? t.line : t;
}