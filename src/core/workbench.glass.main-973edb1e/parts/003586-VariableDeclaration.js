var QkI = class extends at {
  constructor(t) {
    super(), this._host = t, this._osc99PendingNotifications = new Map(), this._osc99ActiveNotifications = new Map();
  }
  handleSequence(t) {
    const {
        metadata: e,
        payload: n
      } = this._splitOsc99Data(t),
      i = this._parseOsc99Metadata(e),
      r = i.get("p"),
      s = r && r.length > 0 ? r[r.length - 1] : void 0,
      o = s && s.length > 0 ? s : "title",
      a = this._sanitizeOsc99Id(i.get("i")?.[0]);
    if (!this._host.isEnabled()) return !0;
    switch (o) {
      case "?":
        return this._sendOsc99QueryResponse(a), !0;
      case "alive":
        return this._sendOsc99AliveResponse(a), !0;
      case "close":
        return this._closeOsc99Notification(a), !0;
    }
    const l = this._getOrCreateOsc99State(a);
    this._updateOsc99StateFromMetadata(l, i);
    const c = i.get("e")?.[0] === "1",
      u = this._decodeOsc99Payload(n, c),
      d = i.get("d")?.[0] !== "0";
    switch (o) {
      case "title":
        l.title += u;
        break;
      case "body":
        l.body += u;
        break;
      case "buttons":
        l.buttonsPayload += u;
        break;
      default:
        return !0;
    }
    return d ? this._shouldHonorOsc99Occasion(l.occasion) ? this._host.shouldSuppressNotification?.() ? (this._clearOsc99PendingState(a), !0) : (this._showOsc99Notification(l) && this._clearOsc99PendingState(a), !0) : (this._clearOsc99PendingState(a), !0) : !0;
  }
  _splitOsc99Data(t) {
    const e = t.indexOf(";");
    return e === -1 ? {
      metadata: t,
      payload: ""
    } : {
      metadata: t.substring(0, e),
      payload: t.substring(e + 1)
    };
  }
  _parseOsc99Metadata(t) {
    const e = new Map();
    if (!t) return e;
    for (const n of t.split(":")) {
      if (!n) continue;
      const i = n.indexOf("=");
      if (i === -1) continue;
      const r = n.substring(0, i),
        s = n.substring(i + 1);
      if (!r) continue;
      let o = e.get(r);
      o || (o = [], e.set(r, o)), o.push(s);
    }
    return e;
  }
  _decodeOsc99Payload(t, e) {
    if (!e) return t;
    try {
      return P3(t).toString();
    } catch {
      return this._host.logWarn("Failed to decode OSC 99 payload"), "";
    }
  }
  _sanitizeOsc99Id(t) {
    if (!t) return;
    const e = t.replace(/[^a-zA-Z0-9_\-+.]/g, "");
    return e.length > 0 ? e : void 0;
  }
  _sanitizeOsc99MessageText(t) {
    return t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
  }
  _getOrCreateOsc99State(t) {
    if (!t) return this._osc99PendingAnonymous || (this._osc99PendingAnonymous = this._createOsc99State(void 0)), this._osc99PendingAnonymous;
    let e = this._osc99PendingNotifications.get(t);
    return e || (e = this._createOsc99State(t), this._osc99PendingNotifications.set(t, e)), e;
  }
  _createOsc99State(t) {
    return {
      id: t,
      title: "",
      body: "",
      buttonsPayload: "",
      focusOnActivate: !0,
      reportOnActivate: !1,
      reportOnClose: !1,
      urgency: void 0,
      autoCloseMs: void 0,
      occasion: void 0
    };
  }
  _clearOsc99PendingState(t) {
    if (!t) {
      this._osc99PendingAnonymous = void 0;
      return;
    }
    this._osc99PendingNotifications.delete(t);
  }
  _updateOsc99StateFromMetadata(t, e) {
    const n = e.get("a"),
      i = n && n.length > 0 ? n[n.length - 1] : void 0;
    if (i !== void 0) {
      const h = this._parseOsc99Actions(i);
      t.focusOnActivate = h.focusOnActivate, t.reportOnActivate = h.reportOnActivate;
    }
    const r = e.get("c"),
      s = r && r.length > 0 ? r[r.length - 1] : void 0;
    s !== void 0 && (t.reportOnClose = s === "1");
    const o = e.get("u"),
      a = o && o.length > 0 ? o[o.length - 1] : void 0;
    if (a !== void 0) {
      const h = Number.parseInt(a, 10);
      Number.isNaN(h) || (t.urgency = h);
    }
    const l = e.get("w"),
      c = l && l.length > 0 ? l[l.length - 1] : void 0;
    if (c !== void 0) {
      const h = Number.parseInt(c, 10);
      Number.isNaN(h) || (t.autoCloseMs = h);
    }
    const u = e.get("o"),
      d = u && u.length > 0 ? u[u.length - 1] : void 0;
    (d === "always" || d === "unfocused" || d === "invisible") && (t.occasion = d);
  }
  _parseOsc99Actions(t) {
    let e = !0,
      n = !1;
    for (const i of t.split(",")) switch (i) {
      case "focus":
        e = !0;
        break;
      case "-focus":
        e = !1;
        break;
      case "report":
        n = !0;
        break;
      case "-report":
        n = !1;
        break;
    }
    return {
      focusOnActivate: e,
      reportOnActivate: n
    };
  }
  _shouldHonorOsc99Occasion(t) {
    if (!t || t === "always") return !0;
    const e = this._host.isWindowFocused();
    switch (t) {
      case "unfocused":
        return !e;
      case "invisible":
        return !e && !this._host.isTerminalVisible();
      default:
        return !0;
    }
  }
  _showOsc99Notification(t) {
    const e = this._getOsc99NotificationMessage(t);
    if (!e) return !1;
    const n = t.urgency === 2 ? ii.Warning : ii.Info,
      i = this._getOsc99NotificationPriority(t.urgency),
      r = {
        id: "terminal",
        label: D(10793, null)
      },
      s = t.buttonsPayload.length > 0 ? t.buttonsPayload.split("\u2028") : [],
      o = this._register(new Pt()),
      a = {
        current: void 0
      },
      l = {
        current: void 0
      },
      c = (g, _) => {
        (_ || t.focusOnActivate) && this._host.focusTerminal(), t.reportOnActivate && this._sendOsc99ActivationReport(t.id, g);
      },
      u = [];
    for (let g = 0; g < s.length; g++) {
      const _ = s[g];
      if (!_) continue;
      const b = o.add(new rl(`terminal.osc99.button.${g}`, _, void 0, !0, () => {
        l.current && (l.current.closeReason = "button"), c(g + 1), a.current?.close();
      }));
      u.push(b);
    }
    const d = [];
    d.push(o.add(new rl("terminal.osc99.dismiss", D(10794, null), void 0, !0, () => {
      l.current && (l.current.closeReason = "secondary"), a.current?.close();
    }))), d.push(o.add(new rl("terminal.osc99.disable", D(10795, null), void 0, !0, async () => {
      await this._host.updateEnableNotifications(!1), l.current && (l.current.closeReason = "secondary"), a.current?.close();
    })));
    const h = {
      primary: u,
      secondary: d
    };
    if (t.id) {
      const g = this._osc99ActiveNotifications.get(t.id);
      if (g) return l.current = g, a.current = g.handle, g.handle.updateMessage(e), g.handle.updateSeverity(n), g.handle.updateActions(h), g.actionStore.dispose(), g.actionStore = o, g.focusOnActivate = t.focusOnActivate, g.reportOnActivate = t.reportOnActivate, g.reportOnClose = t.reportOnClose, g.autoCloseDisposable?.dispose(), g.autoCloseDisposable = this._scheduleOsc99AutoClose(g, t.autoCloseMs), !0;
    }
    const p = this._host.notify({
      id: t.id ? `terminal.osc99.${t.id}` : void 0,
      severity: n,
      message: e,
      source: r,
      actions: h,
      priority: i
    });
    a.current = p;
    const f = {
      id: t.id,
      handle: p,
      actionStore: o,
      autoCloseDisposable: void 0,
      reportOnActivate: t.reportOnActivate,
      reportOnClose: t.reportOnClose,
      focusOnActivate: t.focusOnActivate,
      closeReason: void 0
    };
    return l.current = f, f.autoCloseDisposable = this._scheduleOsc99AutoClose(f, t.autoCloseMs), this._register(p.onDidClose(() => {
      f.reportOnActivate && f.closeReason === void 0 && (f.focusOnActivate && this._host.focusTerminal(), this._sendOsc99ActivationReport(f.id)), f.reportOnClose && this._sendOsc99CloseReport(f.id), f.actionStore.dispose(), f.autoCloseDisposable?.dispose(), f.id && this._osc99ActiveNotifications.delete(f.id);
    })), f.id && this._osc99ActiveNotifications.set(f.id, f), !0;
  }
  _getOsc99NotificationMessage(t) {
    const e = this._sanitizeOsc99MessageText(t.title),
      n = this._sanitizeOsc99MessageText(t.body),
      i = e.trim().length > 0,
      r = n.trim().length > 0;
    if (i && r) return `${e}: ${n}`;
    if (i) return e;
    if (r) return n;
  }
  _getOsc99NotificationPriority(t) {
    switch (t) {
      case 0:
        return $S.SILENT;
      case 1:
        return $S.DEFAULT;
      case 2:
        return $S.URGENT;
      default:
        return;
    }
  }
  _scheduleOsc99AutoClose(t, e) {
    if (!(e === void 0 || e <= 0)) return $l(() => {
      t.closeReason = "auto", t.handle.close();
    }, e, this._store);
  }
  _closeOsc99Notification(t) {
    if (!t) return;
    const e = this._osc99ActiveNotifications.get(t);
    e && (e.closeReason = "protocol", e.handle.close()), this._osc99PendingNotifications.delete(t);
  }
  _sendOsc99QueryResponse(t) {
    const e = t ?? "0";
    this._sendOsc99Response([`i=${e}`, "p=?", "a=report,focus", "c=1", "o=always,unfocused,invisible", "p=title,body,buttons,close,alive,?", "u=0,1,2", "w=1"]);
  }
  _sendOsc99AliveResponse(t) {
    const e = t ?? "0",
      n = Array.from(this._osc99ActiveNotifications.keys()).join(",");
    this._sendOsc99Response([`i=${e}`, "p=alive"], n);
  }
  _sendOsc99ActivationReport(t, e) {
    const n = t ?? "0";
    this._sendOsc99Response([`i=${n}`], e !== void 0 ? String(e) : "");
  }
  _sendOsc99CloseReport(t) {
    const e = t ?? "0";
    this._sendOsc99Response([`i=${e}`, "p=close"]);
  }
  _sendOsc99Response(t, e = "") {
    const n = t.join(":");
    this._host.writeToProcess(`\x1B]99;${n};${e}\x1B\\`);
  }
};
E(), Ve();
var ZkI = class {
    constructor() {
      this._providers = new Map();
    }
    register(t, e) {
      if (this._providers.has(t)) throw new Error(`A terminal notification suppression provider with id '${t}' is already registered.`);
      return this._providers.set(t, e), On(() => {
        this._providers.get(t) === e && this._providers.delete(t);
      });
    }
    shouldSuppress() {
      for (const t of this._providers.values()) if (t()) return !0;
      return !1;
    }
  },
  u$n = class extends at {
    constructor(t, e, n, i) {
      super(), this._ctx = t, this._configurationService = e, this._notificationService = n, this._logService = i, this._suppressionRegistry = new ZkI(), this._handler = this._register(new QkI({
        isEnabled: () => this._configurationService.getValue("terminal.integrated.enableNotifications") === !0,
        isWindowFocused: () => al().document.hasFocus(),
        isTerminalVisible: () => this._ctx.instance.isVisible,
        shouldSuppressNotification: () => this._suppressionRegistry.shouldSuppress(),
        focusTerminal: () => this._ctx.instance.focus(!0),
        notify: r => this._notificationService.notify(r),
        updateEnableNotifications: r => this._configurationService.updateValue("terminal.integrated.enableNotifications", r),
        logWarn: r => this._logService.warn(r),
        writeToProcess: r => {
          this._ctx.instance.sendText(r, !1);
        }
      }));
    }
    registerSuppressionProvider(t, e) {
      return this._suppressionRegistry.register(t, e);
    }
    xtermReady(t) {
      this._register(t.raw.parser.registerOscHandler(99, e => this._handler.handleSequence(e)));
    }
  };
u$n.ID = "terminal.oscNotifications", u$n = Ae([F(1, fi), F(2, $r), F(3, K4)], u$n), RX(u$n.ID, u$n);
function JkI(t) {
  return t.getContribution(u$n.ID);
}
E(), qt(), aB(), Ve(), Ri(), PX(), ur(), jG(), Lt(), Eo(), qn();
var d$n = class extends at {
  constructor(t, e) {
    super(), this._configurationService = e, this._listener = this._register(new ei());
  }
  static get(t) {
    return t.getContribution(d$n.ID);
  }
  xtermOpen(t) {
    this._register(sn.runAndSubscribe(this._configurationService.onDidChangeConfiguration, e => {
      (!e || e.affectsConfiguration("terminal.integrated.mouseWheelZoom")) && (this._configurationService.getValue("terminal.integrated.mouseWheelZoom") ? this._setupMouseWheelZoomListener(t.raw) : this._listener.clear());
    }));
  }
  _getConfigFontSize() {
    return this._configurationService.getValue("terminal.integrated.fontSize");
  }
  _clampFontSize(t) {
    return vZc(t);
  }
  _setupMouseWheelZoomListener(t) {
    const e = K_n.INSTANCE;
    let n = 0,
      i = this._getConfigFontSize(),
      r = !1,
      s = 0;
    const o = a => {
      if (e.isPhysicalMouseWheel()) {
        if (this._hasMouseWheelZoomModifiers(a)) {
          const l = a.deltaY > 0 ? -1 : 1,
            c = this._clampFontSize(this._getConfigFontSize() + l);
          this._configurationService.updateValue("terminal.integrated.fontSize", c), a.preventDefault(), a.stopPropagation();
        }
      } else if (Date.now() - n > 50 && (i = this._getConfigFontSize(), r = this._hasMouseWheelZoomModifiers(a), s = 0), n = Date.now(), s += a.deltaY, r) {
        const l = Math.ceil(Math.abs(s / 5)),
          c = s > 0 ? -1 : 1,
          u = l * c,
          d = this._clampFontSize(i + u);
        this._configurationService.updateValue("terminal.integrated.fontSize", d), s += a.deltaY, a.preventDefault(), a.stopPropagation();
      }
    };
    this._listener.value = si(t.element, Mr.MOUSE_WHEEL, o, {
      capture: !0,
      passive: !1
    });
  }
  _hasMouseWheelZoomModifiers(t) {
    return vr ? (t.metaKey || t.ctrlKey) && !t.shiftKey && !t.altKey : t.ctrlKey && !t.metaKey && !t.shiftKey && !t.altKey;
  }
};
d$n.ID = "terminal.mouseWheelZoom", d$n = Ae([F(1, fi)], d$n), RX(d$n.ID, d$n, !0), k_({
  id: "workbench.action.terminal.fontZoomIn",
  title: xt(10912, "Increase Font Size"),
  run: async (t, e) => {
    const n = e.get(fi),
      i = n.getValue("terminal.integrated.fontSize");
    if (ZR(i)) {
      const r = vZc(i + 1);
      await n.updateValue("terminal.integrated.fontSize", r);
    }
  }
}), k_({
  id: "workbench.action.terminal.fontZoomOut",
  title: xt(10913, "Decrease Font Size"),
  run: async (t, e) => {
    const n = e.get(fi),
      i = n.getValue("terminal.integrated.fontSize");
    if (ZR(i)) {
      const r = vZc(i - 1);
      await n.updateValue("terminal.integrated.fontSize", r);
    }
  }
}), k_({
  id: "workbench.action.terminal.fontZoomReset",
  title: xt(10914, "Reset Font Size"),
  run: async (t, e) => {
    await e.get(fi).updateValue("terminal.integrated.fontSize", sLb);
  }
});
function vZc(t) {
  return Math.max(6, Math.min(100, t));
}
E(), Lt(), ss(), ur(), Vi(), jG(), PX(), E(), qt(), Ve(), ur(), Vi(), kt(), nu(), gDn(), E(), qn(), uM(), qt(), Ve(), Da(), Lt(), ss(), ur(), Vi(), wg(), nu(), RDi(), jl(), xv(), aDn(), wR(), cye(), E(), Lt(), iB();
var e0I = bn("terminalStickyScroll.background", null, D(10835, null)),
  t0I = bn("terminalStickyScrollHover.background", {
    dark: "#2A2D2E",
    light: "#F0F0F0",
    hcDark: "#E48B39",
    hcLight: "#0f4a85"
  }, D(10836, null));
bn("terminalStickyScroll.border", {
  dark: null,
  light: null,
  hcDark: "#6fc3df",
  hcLight: "#0f4a85"
}, D(10837, null)), Frg();
var h$n = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(), this._instance = t, this._xterm = e, this._xtermColorProvider = n, this._commandDetection = i, this._contextMenuService = a, this._keybindingService = l, this._terminalConfigurationService = u, this._themeService = d, this._xtermAddonLoader = new qAl(), this._webglAddon = this._register(new ei()), this._refreshListeners = this._register(new ei()), this._state = 0, this._isRefreshQueued = !1, this._rawMaxLineCount = 5, this._ignoredCommands = [], this._ignoredCommandIds = new Set(), this._pendingShowOperation = !1, this._contextMenu = this._register(c.createMenu(Nt.TerminalStickyScrollContext, o)), this._register(sn.runAndSubscribe(this._xterm.raw.buffer.onBufferChange, h => {
      this._setState((h ?? this._xterm.raw.buffer.active).type === "normal" ? 1 : 0);
    })), this._register(sn.runAndSubscribe(s.onDidChangeConfiguration, h => {
      (!h || h.affectsConfiguration("terminal.integrated.stickyScroll.maxLineCount")) && (this._rawMaxLineCount = s.getValue("terminal.integrated.stickyScroll.maxLineCount")), (!h || h.affectsConfiguration("terminal.integrated.stickyScroll.ignoredCommands")) && (this._ignoredCommands = s.getValue("terminal.integrated.stickyScroll.ignoredCommands"), this._ignoredCommandIds = n0I(this._ignoredCommands));
    })), this._register(this._instance.onDidChangeTarget(() => this._syncOptions())), r.then(h => {
      this._store.isDisposed || (this._stickyScrollOverlay = this._register(new h({
        rows: 1,
        cols: this._xterm.raw.cols,
        allowProposedApi: !0,
        ...this._getOptions()
      })), this._refreshGpuAcceleration(), this._register(s.onDidChangeConfiguration(p => {
        p.affectsConfiguration(Blt) && this._syncOptions();
      })), this._register(this._themeService.onDidColorThemeChange(() => {
        this._syncOptions();
      })), this._register(this._xterm.raw.onResize(() => {
        this._syncOptions(), this._refresh();
      })), this._register(this._instance.onDidChangeVisibility(p => {
        p && this._refresh();
      })), this._xtermAddonLoader.importAddon("serialize").then(p => {
        this._store.isDisposed || (this._serializeAddon = this._register(new p()), this._xterm.raw.loadAddon(this._serializeAddon), this._refresh());
      }));
    });
  }
  lockHide() {
    this._element?.classList.add("lock-hide");
  }
  unlockHide() {
    this._element?.classList.remove("lock-hide");
  }
  _setState(t) {
    if (this._state !== t) switch (t) {
      case 0:
        {
          this._setVisible(!1), this._uninstallRefreshListeners();
          break;
        }
      case 1:
        {
          this._refresh(), this._installRefreshListeners();
          break;
        }
    }
  }
  _installRefreshListeners() {
    this._refreshListeners.value || (this._refreshListeners.value = bS(sn.any(this._xterm.raw.onScroll, this._xterm.raw.onLineFeed, this._xterm.raw.onCursorMove)(() => this._refresh()), X0(this._xterm.raw.element.querySelector(".xterm-viewport"), "scroll", () => this._refresh())));
  }
  _uninstallRefreshListeners() {
    this._refreshListeners.clear();
  }
  _setVisible(t) {
    t ? (this._pendingShowOperation = !0, this._show()) : this._hide();
  }
  _show() {
    this._pendingShowOperation && (this._ensureElement(), this._element?.classList.toggle("visible", !0)), this._pendingShowOperation = !1;
  }
  _hide() {
    this._pendingShowOperation = !1, this._element?.classList.toggle("visible", !1);
  }
  _refresh() {
    this._isRefreshQueued || (this._isRefreshQueued = !0, queueMicrotask(() => {
      this._refreshNow(), this._isRefreshQueued = !1;
    }));
  }
  _refreshNow() {
    const t = this._commandDetection.getCommandForLine(this._xterm.raw.buffer.active.viewportY);
    if (this._currentStickyCommand = void 0, !t || this._isIgnoredCommand(t)) {
      this._setVisible(!1);
      return;
    }
    if (!wct(t)) {
      const n = this._commandDetection.currentCommand;
      if (n?.commandStartMarker && n.commandExecutedMarker) {
        this._updateContent(n, n.commandStartMarker);
        return;
      }
      this._setVisible(!1);
      return;
    }
    const e = t.marker;
    if (!e || e.line === -1) {
      this._setVisible(!1);
      return;
    }
    this._updateContent(t, e);
  }
  _updateContent(t, e) {
    const n = this._xterm.raw;
    if (!n.element?.parentElement || !this._stickyScrollOverlay || !this._serializeAddon) return;
    if (t.promptStartMarker?.line === -1) {
      this._setVisible(!1);
      return;
    }
    const i = n.buffer.active,
      r = t.getPromptRowCount(),
      s = t.getCommandRowCount(),
      o = e.line - (r - 1),
      a = !wct(t),
      l = !a && t.endMarker ? Math.max(i.viewportY - t.endMarker.line + 1, 0) : 0,
      c = Math.min(this._rawMaxLineCount, Math.floor(n.rows * .4)),
      u = Math.min(r + s - 1, c) - l,
      d = u < r + s - 1;
    if (i.viewportY <= o) {
      this._setVisible(!1);
      return;
    }
    if (a && i.viewportY === i.baseY && i.cursorY === n.rows - 1) {
      const p = i.getLine(i.baseY + n.rows - 1);
      if (i.cursorX === 1 && RLb(p, ":") || i.cursorX === 5 && RLb(p, "(END)")) {
        this._setVisible(!1);
        return;
      }
    }
    const h = this._serializeAddon.serialize({
      range: {
        start: o + l,
        end: o + l + Math.max(u - 1, 0)
      }
    }) + (d ? "\x1B[0m \u2026" : "");
    if (a && kei(h).length === 0) {
      this._setVisible(!1);
      return;
    }
    if ((h && this._currentContent !== h || this._stickyScrollOverlay.cols !== n.cols || this._stickyScrollOverlay.rows !== u) && (this._stickyScrollOverlay.resize(this._stickyScrollOverlay.cols, u), this._stickyScrollOverlay.write("\x1B[0m\x1B[H\x1B[2J"), this._stickyScrollOverlay.write(h), this._currentContent = h), h) {
      if (this._currentStickyCommand = t, this._setVisible(!0), this._element) {
        const p = n.element.getBoundingClientRect();
        if (p.height > 0) {
          const f = p.height / n.rows,
            g = u * f;
          let _ = 0;
          if (!a && t.endMarker && t.endMarker.line !== -1) {
            const b = Math.min(t.endMarker.line, i.baseY + i.cursorY);
            i.viewportY + u > b && (_ = (i.viewportY + u - b) * f);
          }
          this._element.style.bottom = `${p.height - g + 1 + _}px`;
        }
      }
    } else this._setVisible(!1);
  }
  _ensureElement() {
    if (this._element || !this._stickyScrollOverlay || !this._xterm?.raw.element?.parentElement) return;
    const t = this._stickyScrollOverlay,
      e = wi(".hover-overlay");
    this._element = wi(".terminal-sticky-scroll", void 0, e), this._xterm.raw.element.parentElement.append(this._element), this._register(On(() => this._element?.remove()));
    let n = D(10838, null);
    const i = this._keybindingService.lookupKeybinding("workbench.action.terminal.scrollToPreviousCommand");
    if (i) {
      const o = i.getLabel();
      o && (n += `
` + D(10839, null, jg.scrollToPreviousCommand.value, o));
    }
    const r = this._keybindingService.lookupKeybinding("workbench.action.terminal.scrollToNextCommand");
    if (r) {
      const o = r.getLabel();
      o && (n += `
` + D(10840, null, jg.scrollToNextCommand.value, o));
    }
    e.title = n;
    const s = this._xterm.raw._core.viewport?.scrollBarWidth;
    s !== void 0 && (this._element.style.right = `${s}px`), this._stickyScrollOverlay.open(this._element), this._stickyScrollOverlay.attachCustomKeyEventHandler(o => o.key !== "Tab"), this._xtermAddonLoader.importAddon("ligatures").then(o => {
      this._store.isDisposed || !this._stickyScrollOverlay || (this._ligaturesAddon = new o(), this._stickyScrollOverlay.loadAddon(this._ligaturesAddon));
    }), this._register(X0(e, "click", () => {
      this._xterm && this._currentStickyCommand && (this._xterm.markTracker.revealCommand(this._currentStickyCommand), this._instance.focus());
    })), this._register(X0(e, "wheel", o => this._xterm?.raw.element?.dispatchEvent(new WheelEvent(o.type, o)))), this._register(si(e, "mousedown", o => {
      o.stopImmediatePropagation(), o.preventDefault();
    })), this._register(si(e, "contextmenu", o => {
      o.stopImmediatePropagation(), o.preventDefault(), TAl(Qr(e), o, this._instance, this._contextMenu, this._contextMenuService);
    })), this._register(X0(e, "mouseover", () => t.options.theme = this._getTheme(!0))), this._register(X0(e, "mouseleave", () => t.options.theme = this._getTheme(!1)));
  }
  _syncOptions() {
    this._stickyScrollOverlay && (this._stickyScrollOverlay.resize(this._xterm.raw.cols, this._stickyScrollOverlay.rows), this._stickyScrollOverlay.options = this._getOptions(), this._refreshGpuAcceleration());
  }
  _getOptions() {
    const t = this._xterm.raw.options;
    return {
      cursorInactiveStyle: "none",
      scrollback: 0,
      logLevel: "off",
      theme: this._getTheme(!1),
      documentOverride: t.documentOverride,
      fontFamily: t.fontFamily,
      fontWeight: t.fontWeight,
      fontWeightBold: t.fontWeightBold,
      fontSize: t.fontSize,
      letterSpacing: t.letterSpacing,
      lineHeight: t.lineHeight,
      drawBoldTextInBrightColors: t.drawBoldTextInBrightColors,
      minimumContrastRatio: t.minimumContrastRatio,
      tabStopWidth: t.tabStopWidth
    };
  }
  async _refreshGpuAcceleration() {
    if (this._shouldLoadWebgl() && (!this._webglAddon.value || this._webglAddonCustomGlyphs !== this._terminalConfigurationService.config.customGlyphs)) {
      const t = await this._xtermAddonLoader.importAddon("webgl");
      if (this._store.isDisposed) return;
      this._webglAddon.value = new t({
        customGlyphs: this._terminalConfigurationService.config.customGlyphs
      }), this._webglAddonCustomGlyphs = this._terminalConfigurationService.config.customGlyphs, this._stickyScrollOverlay?.loadAddon(this._webglAddon.value);
    } else !this._shouldLoadWebgl() && this._webglAddon.value && this._webglAddon.clear();
  }
  _shouldLoadWebgl() {
    return this._terminalConfigurationService.config.gpuAcceleration === "auto" || this._terminalConfigurationService.config.gpuAcceleration === "on";
  }
  _getTheme(t) {
    const e = this._themeService.getColorTheme();
    return {
      ...this._xterm.getXtermTheme(),
      background: t ? e.getColor(t0I)?.toString() ?? this._xtermColorProvider.getBackgroundColor(e)?.toString() : e.getColor(e0I)?.toString() ?? this._xtermColorProvider.getBackgroundColor(e)?.toString(),
      selectionBackground: void 0,
      selectionInactiveBackground: void 0
    };
  }
  _isIgnoredCommand(t) {
    return t.command ? this._ignoredCommandIds.has(t.command.trim().toLowerCase()) : !1;
  }
};
Ae([CZ(100)], h$n.prototype, "_show", null), Ae([qli(0)], h$n.prototype, "_syncOptions", null), Ae([qli(0)], h$n.prototype, "_refreshGpuAcceleration", null), h$n = Ae([F(5, fi), F(6, Dr), F(7, Og), F(8, Nl), F(9, Db), F(10, IJ), F(11, Ul)], h$n);
function n0I(t) {
  const e = new Set();
  for (let n = 0; n < t.length; n++) e.add(t[n].toLowerCase());
  return e;
}
function RLb(t, e) {
  if (!t) return !1;
  for (let n = 0; n < e.length; n++) if (t.getCell(n)?.getChars() !== e[n]) return !1;
  return !0;
}
var p$n = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._ctx = t, this._configurationService = e, this._contextKeyService = n, this._instantiationService = i, this._keybindingService = r, this._overlay = this._register(new ei()), this._enableListeners = this._register(new ei()), this._disableListeners = this._register(new ei()), this._register(sn.runAndSubscribe(this._configurationService.onDidChangeConfiguration, s => {
      (!s || s.affectsConfiguration("terminal.integrated.stickyScroll.enabled")) && this._refreshState();
    }));
  }
  static get(t) {
    return t.getContribution(p$n.ID);
  }
  xtermReady(t) {
    this._xterm = t, this._refreshState();
  }
  xtermOpen(t) {
    this._refreshState();
  }
  hideLock() {
    this._overlay.value?.lockHide();
  }
  hideUnlock() {
    this._overlay.value?.unlockHide();
  }
  _refreshState() {
    this._overlay.value ? this._tryDisable() : this._tryEnable(), this._overlay.value ? (this._enableListeners.clear(), this._disableListeners.value || (this._disableListeners.value = this._ctx.instance.capabilities.onDidRemoveCapability(t => {
      t.id === 2 && this._refreshState();
    }))) : (this._disableListeners.clear(), this._enableListeners.value || (this._enableListeners.value = this._ctx.instance.capabilities.onDidAddCapability(t => {
      t.id === 2 && this._refreshState();
    })));
  }
  _tryEnable() {
    if (this._shouldBeEnabled()) {
      const t = gU.getXtermConstructor(this._keybindingService, this._contextKeyService);
      this._overlay.value = this._instantiationService.createInstance(h$n, this._ctx.instance, this._xterm, this._instantiationService.createInstance(ODi, this._ctx.instance.targetRef), this._ctx.instance.capabilities.get(2), t);
    }
  }
  _tryDisable() {
    this._shouldBeEnabled() || this._overlay.clear();
  }
  _shouldBeEnabled() {
    if (this._ctx.instance.shellLaunchConfig.hideFromUser) return !1;
    const t = this._ctx.instance.capabilities.get(2);
    return !!(this._configurationService.getValue("terminal.integrated.stickyScroll.enabled") && t && this._xterm?.raw?.element);
  }
};
p$n.ID = "terminal.stickyScroll", p$n = Ae([F(1, fi), F(2, Dr), F(3, _n), F(4, Nl)], p$n), RX(p$n.ID, p$n), k_({
  id: "workbench.action.terminal.toggleStickyScroll",
  title: xt(10834, "Toggle Sticky Scroll"),
  toggled: {
    condition: ft.equals("config.terminal.integrated.stickyScroll.enabled", !0),
    title: D(10832, null),
    mnemonicTitle: D(10833, null)
  },
  run: (t, e) => {
    const n = e.get(fi),
      i = !n.getValue("terminal.integrated.stickyScroll.enabled");
    return n.updateValue("terminal.integrated.stickyScroll.enabled", i);
  },
  menu: [{
    id: Nt.TerminalStickyScrollContext
  }]
}), E(), Ri(), Eo(), Lt(), Gu(), jG();
function i0I(t) {
  return Zo(t) ? t : void 0;
}
var PLb = xt(10831, "Send Signal");
k_({
  id: "workbench.action.terminal.sendSignal",
  title: PLb,
  f1: !La,
  metadata: {
    description: PLb.value,
    args: [{
      name: "args",
      schema: {
        type: "object",
        required: ["signal"],
        properties: {
          signal: {
            description: D(10817, null),
            type: "string"
          }
        }
      }
    }]
  },
  run: async (t, e, n) => {
    const i = e.get(Pl),
      r = t.service.activeInstance;
    if (!r) return;
    function s(a) {
      return Sg(a) && "signal" in a;
    }
    let o = s(n) ? i0I(n.signal) : void 0;
    if (!o) {
      const a = [{
          label: "SIGINT",
          description: D(10818, null)
        }, {
          label: "SIGTERM",
          description: D(10819, null)
        }, {
          label: "SIGKILL",
          description: D(10820, null)
        }, {
          label: "SIGSTOP",
          description: D(10821, null)
        }, {
          label: "SIGCONT",
          description: D(10822, null)
        }, {
          label: "SIGHUP",
          description: D(10823, null)
        }, {
          label: "SIGQUIT",
          description: D(10824, null)
        }, {
          label: "SIGUSR1",
          description: D(10825, null)
        }, {
          label: "SIGUSR2",
          description: D(10826, null)
        }, {
          type: "separator"
        }, {
          label: D(10827, null)
        }],
        l = await i.pick(a, {
          placeHolder: D(10828, null)
        });
      if (!l) return;
      if (l.label === D(10829, null)) {
        const c = await i.input({
          prompt: D(10830, null)
        });
        if (!c) return;
        o = c;
      } else o = l.label;
    }
    await r.sendSignal(o);
  }
}), E(), Lt(), ds(), Vi(), qqe(), Gu(), To(), _Kt(), jG(), ex(), E(), Lt(), cVt(), hF(), xv(), ds(), jl(), na(), kDi(), Ext(), cye(), UC(), $o(), kt();
var L8e = [],
  con = class extends lVt {
    constructor(t, e, n, i, r, s, o) {
      super(con.PREFIX, {
        canAcceptInBackground: !0
      }), this._commandService = t, this._editorService = e, this._instantiationService = n, this._terminalEditorService = i, this._terminalGroupService = r, this._terminalService = s, this._themeService = o;
    }
    _getPicks(t) {
      L8e = [], L8e.push({
        type: "separator",
        label: "panel"
      });
      const e = this._terminalGroupService.groups;
      for (let s = 0; s < e.length; s++) {
        const o = e[s];
        for (let a = 0; a < o.terminalInstances.length; a++) {
          const l = o.terminalInstances[a],
            c = this._createPick(l, a, t, {
              groupIndex: s,
              groupSize: o.terminalInstances.length
            });
          c && L8e.push(c);
        }
      }
      L8e.length > 0 && L8e.push({
        type: "separator",
        label: "editor"
      });
      const n = this._terminalEditorService.instances;
      for (let s = 0; s < n.length; s++) {
        const o = n[s];
        o.target = Jb.Editor;
        const a = this._createPick(o, s, t);
        a && L8e.push(a);
      }
      L8e.length > 0 && L8e.push({
        type: "separator"
      });
      const i = D(10800, null);
      L8e.push({
        label: `$(plus) ${i}`,
        ariaLabel: i,
        accept: () => this._commandService.executeCommand("workbench.action.terminal.new")
      });
      const r = D(10801, null);
      return L8e.push({
        label: `$(plus) ${r}`,
        ariaLabel: r,
        accept: () => this._commandService.executeCommand("workbench.action.terminal.newWithProfile")
      }), L8e;
    }
    _createPick(t, e, n, i) {
      const r = this._instantiationService.invokeFunction(RAl, t),
        s = i ? i.groupSize > 1 ? `${i.groupIndex + 1}.${e + 1}` : `${i.groupIndex + 1}` : `${e + 1}`,
        o = `$(${r}) ${s}: ${t.title}`,
        a = [],
        l = FVe(t);
      l && a.push(l);
      const c = cDn(t, this._themeService.getColorTheme().type);
      c && a.push(...c);
      const u = DRr(n, o, !0);
      if (u) return {
        label: o,
        description: t.description,
        highlights: {
          label: u
        },
        buttons: [{
          iconClass: ni.asClassName(yig),
          tooltip: D(10802, null)
        }, {
          iconClass: ni.asClassName(PAl),
          tooltip: jg.kill.value
        }],
        iconClasses: a,
        trigger: d => {
          switch (d) {
            case 0:
              return this._commandService.executeCommand("workbench.action.terminal.rename", t), Rpe.NO_ACTION;
            case 1:
              return this._terminalService.safeDisposeTerminal(t), Rpe.REMOVE_ITEM;
          }
          return Rpe.NO_ACTION;
        },
        accept: (d, h) => {
          if (t.target === Jb.Editor) {
            const p = this._editorService.findEditors(t.resource);
            this._terminalEditorService.openEditor(t, {
              viewColumn: p?.[0].groupId
            }), this._terminalEditorService.setActiveInstance(t);
          } else this._terminalGroupService.showPanel(!h.inBackground), this._terminalGroupService.setActiveInstance(t);
        }
      };
    }
  };
con.PREFIX = "term ", con = Ae([F(0, sr), F(1, mr), F(2, _n), F(3, alt), F(4, IV), F(5, uy), F(6, Ul)], con);
var r0I = Ui.as(r4e.Quickaccess),
  s0I = "inTerminalPicker";
r0I.registerQuickAccessProvider({
  ctor: con,
  prefix: con.PREFIX,
  contextKey: s0I,
  placeholder: D(10797, null),
  helpEntries: [{
    description: D(10798, null),
    commandId: "workbench.action.quickOpenTerm"
  }]
});
var MLb = "workbench.action.quickOpenNavigateNextInTerminalPicker";
us.registerCommand({
  id: MLb,
  handler: EEt(MLb, !0)
});
var DLb = "workbench.action.quickOpenNavigatePreviousInTerminalPicker";
us.registerCommand({
  id: DLb,
  handler: EEt(DLb, !1)
}), k_({
  id: "workbench.action.quickOpenTerm",
  title: xt(10799, "Switch Active Terminal"),
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
  run: (t, e) => e.get(Pl).quickAccess.show(con.PREFIX)
}), E(), Oa(), Ve(), Lt(), Un(), kt(), jG(), PX(), ex(), E(), qt(), Ve(), qn(), ho(), Lt(), ur(), kc(), Lrg(), zv(), fo(), id(), p2(), hta(), Irg(), Xf(), Yi(), vs(), na(), ds();