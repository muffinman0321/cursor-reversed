var Ndw = class extends Ee {
  constructor(e, t) {
    super(), this._hostId = e, this._processTitle = t, this._enabled = !1, this._ring = new Array(1024), this._ringHead = 0, this._inflight = new Map(), this._completedByRequestId = new Map(), this._earlyHostByRequestId = new Map(), this._disableHooks = [], this._onDidComplete = this._register(new be()), this.onDidComplete = this._onDidComplete.event;
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(e) {
    const t = this._enabled;
    if (this._enabled = e, !e && (this._inflight.clear(), this._completedByRequestId.clear(), this._earlyHostByRequestId.clear(), t)) for (const n of this._disableHooks) n();
  }
  get hostId() {
    return this._hostId;
  }
  getTraces() {
    const e = [],
      t = Math.min(this._ringHead, 1024),
      n = this._ringHead <= 1024 ? 0 : this._ringHead % 1024;
    for (let i = 0; i < t; i++) {
      const r = this._ring[(n + i) % 1024];
      r && e.push(r);
    }
    return e;
  }
  releaseConnection(e) {
    const t = `${e}:`;
    for (const n of [...this._inflight.keys()]) n.startsWith(t) && this._inflight.delete(n);
    for (const n of [...this._completedByRequestId.keys()]) n.startsWith(t) && this._completedByRequestId.delete(n);
    for (const n of [...this._earlyHostByRequestId.keys()]) n.startsWith(t) && this._earlyHostByRequestId.delete(n);
  }
  createCallbacks(e) {
    return {
      isEnabled: () => this._enabled,
      registerDisableHook: t => {
        this._disableHooks.push(t);
        let n = !1;
        return () => {
          if (n) return;
          n = !0;
          const i = this._disableHooks.indexOf(t);
          i >= 0 && this._disableHooks.splice(i, 1);
        };
      },
      onRequest: ({
        requestId: t,
        path: n,
        streaming: i,
        bodyByteLength: r
      }) => {
        if (!this._enabled) return;
        const s = San(e, t);
        this._earlyHostByRequestId.delete(s);
        const o = n.slice(n.lastIndexOf("/") + 1),
          a = {
            hostId: this._hostId,
            connectionId: e,
            processTitle: this._processTitle,
            method: n,
            methodName: o,
            kind: i ? "server-streaming" : "unary",
            requestId: t,
            startTime: performance.now(),
            responseCount: 0,
            requestBytes: r
          };
        this._inflight.set(s, a);
      },
      onRequestBodySize: ({
        requestId: t,
        bodyByteLength: n,
        serializeMs: i
      }) => {
        if (!this._enabled) return;
        const r = this._inflight.get(San(e, t));
        r && (r.requestBytes = n, r.serializeMs = i);
      },
      onResponse: ({
        requestId: t,
        bodyByteLength: n
      }) => {
        if (!this._enabled) return;
        const i = this._inflight.get(San(e, t));
        i && (i.responseCount++, typeof n == "number" && (i.responseBytes = (i.responseBytes ?? 0) + n));
      },
      onResponseDeserialize: ({
        requestId: t,
        deserializeMs: n
      }) => {
        if (!this._enabled) return;
        const i = San(e, t),
          r = this._inflight.get(i) ?? this._completedByRequestId.get(i);
        r && (r.deserializeMs = n);
      },
      onResponseEnd: t => {
        this._enabled && this._settle(e, t, "ok");
      },
      onError: (t, n) => {
        this._enabled && this._settle(e, t, "error", n);
      },
      onCancel: t => {
        this._enabled && this._settle(e, t, "canceled");
      }
    };
  }
  _settle(e, t, n, i) {
    const r = San(e, t),
      s = this._inflight.get(r);
    if (!s) return;
    this._inflight.delete(r), s.endTime = performance.now(), s.durationMs = s.endTime - s.startTime, s.outcome = n, s.errorCode = i;
    const o = this._earlyHostByRequestId.get(r);
    o && (this._earlyHostByRequestId.delete(r), this._applyHostFields(s, o)), this._ring[this._ringHead % 1024] = s, this._ringHead++, this._rememberCompleted(r, s), this._onDidComplete.fire(s);
  }
  _rememberCompleted(e, t) {
    if (this._completedByRequestId.set(e, t), this._completedByRequestId.size > 1024) {
      const n = this._completedByRequestId.keys().next().value;
      n !== void 0 && this._completedByRequestId.delete(n);
    }
  }
  _applyHostFields(e, t) {
    e.hostDurationMs = t.hostDurationMs, e.decodeMs = t.decodeMs, e.implMs = t.implMs, e.encodeMs = t.encodeMs, e.durationMs !== void 0 && (e.wireLatencyMs = Math.max(0, e.durationMs - t.hostDurationMs));
  }
  applyHostTrace(e) {
    const t = San(e.connectionId, e.requestId),
      n = this._completedByRequestId.get(t);
    if (n) return this._applyHostFields(n, e), n;
    if (this._earlyHostByRequestId.set(t, e), this._earlyHostByRequestId.size > 1024) {
      const i = this._earlyHostByRequestId.keys().next().value;
      i !== void 0 && this._earlyHostByRequestId.delete(i);
    }
    return {
      hostId: this._hostId,
      connectionId: e.connectionId,
      processTitle: this._processTitle,
      method: e.method,
      methodName: e.methodName,
      kind: e.kind,
      requestId: e.requestId,
      startTime: 0,
      hostDurationMs: e.hostDurationMs,
      decodeMs: e.decodeMs,
      implMs: e.implMs,
      encodeMs: e.encodeMs,
      outcome: e.outcome,
      errorCode: e.errorCode,
      responseCount: e.responseCount,
      hostOnly: !0
    };
  }
};
function Odw(e = new Date()) {
  const t = String(e.getHours()).padStart(2, "0"),
    n = String(e.getMinutes()).padStart(2, "0"),
    i = String(e.getSeconds()).padStart(2, "0"),
    r = String(e.getMilliseconds()).padStart(3, "0");
  return `${t}:${n}:${i}.${r}`;
}
function kan(e) {
  const t = Odw(),
    n = Bdw(e),
    i = e.outcome ?? "?",
    r = e.kind === "server-streaming" ? ` (${e.kind})` : "",
    s = e.kind === "server-streaming" && e.responseCount > 0 ? ` \u2502 ${e.responseCount} chunks` : "",
    o = Fdw(e),
    a = e.errorCode ? ` (${e.errorCode})` : "";
  return `[${t}] ${e.hostId}#${e.methodName}${r} \u2502 ${n} \u2502 ${i}${a}${s}${o} \u2502 rid=${e.requestId}`;
}
function kDr(e) {
  return !Number.isFinite(e) || e < 0 ? "?B" : e < 1024 ? `${Math.round(e)}B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)}KB` : `${(e / (1024 * 1024)).toFixed(1)}MB`;
}
function Fdw(e) {
  const t = [];
  return typeof e.requestBytes == "number" && t.push(`req ${kDr(e.requestBytes)}`), typeof e.responseBytes == "number" && t.push(`resp ${kDr(e.responseBytes)}`), t.length > 0 ? ` \u2502 ${t.join(" \u2502 ")}` : "";
}
function Bdw(e) {
  if (e.durationMs !== void 0) {
    const n = `${e.durationMs.toFixed(1)}ms`;
    if (e.hostDurationMs !== void 0 && e.wireLatencyMs !== void 0) {
      const r = c6a({
          hostMs: e.hostDurationMs,
          decodeMs: e.decodeMs,
          implMs: e.implMs,
          encodeMs: e.encodeMs
        }),
        s = Udw({
          offHostMs: e.wireLatencyMs,
          serializeMs: e.serializeMs,
          deserializeMs: e.deserializeMs
        });
      return `${n} (${r} + ${s})`;
    }
    if (e.hostDurationMs !== void 0) {
      const r = c6a({
          hostMs: e.hostDurationMs,
          decodeMs: e.decodeMs,
          implMs: e.implMs,
          encodeMs: e.encodeMs
        }),
        s = wDr(e);
      return s ? `${n} (${r} \xB7 ${s})` : `${n} (${r})`;
    }
    const i = wDr(e);
    return i ? `${n} (${i})` : n;
  }
  if (e.hostDurationMs !== void 0) {
    const n = c6a({
        hostMs: e.hostDurationMs,
        decodeMs: e.decodeMs,
        implMs: e.implMs,
        encodeMs: e.encodeMs
      }).replace(/^(host [\d.]+)(\s*\[|$)/, "$1ms$2"),
      i = wDr(e);
    return i ? `${n} (${i})` : n;
  }
  const t = wDr(e);
  return t || "?";
}
function c6a(e) {
  const {
      hostMs: t,
      decodeMs: n,
      implMs: i,
      encodeMs: r
    } = e,
    s = [];
  return typeof n == "number" && s.push(`decode ${n.toFixed(1)}`), typeof i == "number" && s.push(`impl ${i.toFixed(1)}`), typeof r == "number" && s.push(`encode ${r.toFixed(1)}`), s.length === 0 ? `host ${t.toFixed(1)}` : `host ${t.toFixed(1)} [${s.join(" \xB7 ")}]`;
}
function Udw(e) {
  const {
      offHostMs: t,
      serializeMs: n,
      deserializeMs: i
    } = e,
    r = typeof n == "number",
    s = typeof i == "number";
  if (!r && !s) return `off-host ${t.toFixed(1)}`;
  const o = r ? n : 0,
    a = s ? i : 0,
    c = Math.max(0, t - o - a),
    l = [];
  return r && l.push(`encode ${n.toFixed(1)}`), l.push(`xfer ${c.toFixed(1)}`), s && l.push(`decode ${i.toFixed(1)}`), `off-host ${t.toFixed(1)} [${l.join(" \xB7 ")}]`;
}
function wDr(e) {
  const t = [];
  return typeof e.serializeMs == "number" && t.push(`encode ${e.serializeMs.toFixed(1)}`), typeof e.deserializeMs == "number" && t.push(`decode ${e.deserializeMs.toFixed(1)}`), t.join(" \xB7 ");
}
function $dw(e, t, n) {
  return e.length === 0 ? [] : t ? (t(e.join(`
`) + `
`), []) : e.length > n ? e.slice(e.length - n) : e.slice();
}
var Hdw = class extends Ee {
  constructor() {
    super(...arguments), this._enabled = !1, this._recorders = new Map(), this._onDidCompleteTrace = this._register(new be()), this.onDidCompleteTrace = this._onDidCompleteTrace.event, this._onDidCompleteHostTrace = this._register(new be()), this.onDidCompleteHostTrace = this._onDidCompleteHostTrace.event, this._onDidChangeMode = this._register(new be());
  }
  get enabled() {
    return this._enabled;
  }
  _ensureRecorder(e, t) {
    let n = this._recorders.get(e);
    return n || (n = this._register(new Ndw(e, t)), n.enabled = this._enabled, this._register(n.onDidComplete(i => this._onDidCompleteTrace.fire(i))), this._recorders.set(e, n)), n;
  }
  openConnection(e, t) {
    const n = this._ensureRecorder(e, t),
      i = zn(),
      r = this;
    let s = !1;
    const o = {
      get enabled() {
        return r._enabled;
      },
      onDidChange: this._onDidChangeMode.event,
      report: a => {
        s || r.recordHostTrace(e, {
          ...a,
          connectionId: i
        });
      }
    };
    return {
      connectionId: i,
      callbacks: n.createCallbacks(i),
      backhaul: o,
      dispose: () => {
        s || (s = !0, n.releaseConnection(i));
      }
    };
  }
  recordHostTrace(e, t) {
    const n = this._ensureRecorder(e);
    this._onDidCompleteHostTrace.fire(n.applyHostTrace(t));
  }
  setEnabled(e) {
    if (this._enabled !== e) {
      this._enabled = e;
      for (const t of this._recorders.values()) t.enabled = e;
      this._onDidChangeMode.fire();
    }
  }
};
I(), gn(), we();
var Wdw = class extends Ee {
  constructor(e, t) {
    super(), this._emit = e, this._holdMs = t, this._pending = new Map(), this._amended = new Map(), this._register(en(() => this._clearPending()));
  }
  onClientComplete(e) {
    const t = JVm(e),
      n = this._pending.get(t);
    if (n?.hostFirst) {
      n.timer.dispose(), this._pending.delete(t), this._rememberAmended(t), this._emit(kan(e));
      return;
    }
    n?.timer.dispose();
    const i = new We();
    nl(() => {
      this._pending.delete(t), this._emit(kan(e)), i.dispose();
    }, this._holdMs(), i), this._pending.set(t, {
      trace: e,
      timer: i,
      hostFirst: !1
    });
  }
  onHostComplete(e) {
    const t = JVm(e),
      n = this._pending.get(t);
    if (n && !n.hostFirst) {
      n.timer.dispose(), this._pending.delete(t), this._rememberAmended(t), this._emit(kan(n.trace));
      return;
    }
    if (n?.hostFirst) n.timer.dispose();else if (!e.hostOnly) {
      if (this._amended.has(t)) return;
      this._rememberAmended(t), this._emit(kan(e));
      return;
    }
    if (!e.hostOnly) return;
    const i = new We();
    nl(() => {
      this._pending.delete(t), this._emit(kan(e)), i.dispose();
    }, this._holdMs(), i), this._pending.set(t, {
      trace: e,
      timer: i,
      hostFirst: !0
    });
  }
  flushPending() {
    for (const [e, t] of [...this._pending]) t.timer.dispose(), this._pending.delete(e), this._emit(kan(t.trace));
  }
  _rememberAmended(e) {
    if (this._amended.set(e, !0), this._amended.size > 1024) {
      const t = this._amended.keys().next().value;
      t !== void 0 && this._amended.delete(t);
    }
  }
  _clearPending() {
    for (const e of this._pending.values()) e.timer.dispose();
    this._pending.clear(), this._amended.clear();
  }
};
function JVm(e) {
  return `${e.hostId}:${e.connectionId}:${e.requestId}`;
}
I();
var Gdw = "Utility Host RPC";
function jdw(e) {
  return e.processTitle ?? e.hostId;
}
function Vdw(e) {
  const t = e.outcome ?? "?",
    n = e.errorCode ? ` ${e.errorCode}` : "",
    i = [];
  typeof e.decodeMs == "number" && i.push(`host decode ${e.decodeMs.toFixed(1)}ms`), typeof e.implMs == "number" && i.push(`host impl ${e.implMs.toFixed(1)}ms`), typeof e.encodeMs == "number" && i.push(`host encode ${e.encodeMs.toFixed(1)}ms`), typeof e.serializeMs == "number" && i.push(`encode ${e.serializeMs.toFixed(1)}ms`), typeof e.deserializeMs == "number" && i.push(`decode ${e.deserializeMs.toFixed(1)}ms`);
  const r = i.length > 0 ? ` \xB7 ${i.join(" \xB7 ")}` : "",
    s = [];
  typeof e.requestBytes == "number" && s.push(`req ${kDr(e.requestBytes)}`), typeof e.responseBytes == "number" && s.push(`resp ${kDr(e.responseBytes)}`);
  const o = s.length > 0 ? ` \xB7 ${s.join(" \xB7 ")}` : "";
  return `${e.method} \xB7 ${t}${n}${r}${o} \xB7 rid=${e.requestId}`;
}
function eqm(e) {
  if (e.endTime === void 0) return;
  const t = console.timeStamp;
  if (typeof t == "function") try {
    t(Vdw(e), e.startTime, e.endTime, jdw(e), Gdw, e.outcome === "error" ? "error" : "primary");
  } catch {}
}
ms(), OA(), pr(), un(o6a, Hdw, 1);
var l6a = "utilityHostRpcTrace",
  qdw = k(11594, null),
  lni = class extends Ee {
    constructor(e, t, n) {
      super(), this._configurationService = e, this._traceService = t, this._outputService = n, this._listenerDisposable = this._register(new on()), this._outputCoalescer = this._register(new on()), this._buffer = [], this._flushScheduler = this._register(new sc(() => this._flush(), 100)), this._sync(), this._register(this._configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration(rct) && this._sync();
      }));
    }
    _sync() {
      const e = SCm(this._configurationService);
      if (this._traceService.setEnabled(e), e) {
        this._ensureOutputChannel(), this._outputCoalescer.value || (this._outputCoalescer.value = new Wdw(i => {
          this._buffer.push(i), this._scheduleFlush();
        }, () => 75));
        const t = this._outputCoalescer.value,
          n = new We();
        n.add(this._traceService.onDidCompleteTrace(i => {
          eqm(i), t.onClientComplete(i);
        })), n.add(this._traceService.onDidCompleteHostTrace(i => {
          t.onHostComplete(i), (typeof i.decodeMs == "number" || typeof i.implMs == "number" || typeof i.encodeMs == "number") && eqm(i);
        })), this._listenerDisposable.value = n;
      } else this._outputCoalescer.value?.flushPending(), this._outputCoalescer.clear(), this._flush(), this._buffer = [], this._listenerDisposable.clear(), this._flushScheduler.cancel();
    }
    _ensureOutputChannel() {
      const e = yn.as(o9.OutputChannels);
      e.getChannel(l6a) || e.registerChannel({
        id: l6a,
        label: qdw,
        log: !1
      });
    }
    _scheduleFlush() {
      this._flushScheduler.isScheduled() || (this._flush(), this._flushScheduler.schedule());
    }
    _flush() {
      if (this._buffer.length === 0) return;
      const e = this._outputService.getChannel(l6a);
      this._buffer = $dw(this._buffer, e ? t => e.append(t) : void 0, 1024), this._buffer.length > 0 && !this._flushScheduler.isScheduled() && this._flushScheduler.schedule();
    }
    dispose() {
      this._outputCoalescer.value?.flushPending(), this._outputCoalescer.clear(), this._flush(), this._buffer = [], this._flushScheduler.cancel(), super.dispose();
    }
  };
lni.ID = "workbench.contrib.utilityHostRpcTrace", lni = re([C(0, qt), C(1, o6a), C(2, Vk)], lni), ls(lni.ID, lni, ds.AfterRestored), I(), Qt(), El(), wi(), nt(), w4(), $i(), Nc(), Vp(), x9e(), Tm(), Wi(), Ui(), hi(), Ls(), Gl(), Ct(), rr();
var tqm = class {
    constructor(e) {
      this._theme = e, this._cache = Object.create(null), this._defaultColor = "#000000";
      for (let t = 0, n = this._theme.tokenColors.length; t < n; t++) {
        const i = this._theme.tokenColors[t];
        i.scope || (this._defaultColor = i.settings.foreground);
      }
    }
    _generateExplanation(e, t) {
      return `${e}: ${Ri.Format.CSS.formatHexA(t, !0).toUpperCase()}`;
    }
    explainTokenColor(e, t) {
      const n = this._findMatchingThemeRule(e);
      if (!n) {
        const r = Ri.fromHex(this._defaultColor);
        if (!t.equals(r)) throw new Error(`[${this._theme.label}]: Unexpected color ${Ri.Format.CSS.formatHexA(t)} for ${e}. Expected default ${Ri.Format.CSS.formatHexA(r)}`);
        return this._generateExplanation("default", t);
      }
      const i = Ri.fromHex(n.settings.foreground);
      if (!t.equals(i)) throw new Error(`[${this._theme.label}]: Unexpected color ${Ri.Format.CSS.formatHexA(t)} for ${e}. Expected ${Ri.Format.CSS.formatHexA(i)} coming in from ${n.rawSelector}`);
      return this._generateExplanation(n.rawSelector, t);
    }
    _findMatchingThemeRule(e) {
      return this._cache[e] || (this._cache[e] = KBm(this._theme, e.split(" "))), this._cache[e];
    }
  },
  u6a = class {
    constructor(e, t, n, i, r) {
      this.languageService = e, this.themeService = t, this.textMateService = n, this.treeSitterParserService = i, this.modelService = r;
    }
    _themedTokenize(e, t) {
      const n = qy.getColorMap();
      let i = null;
      const r = [];
      let s = 0;
      for (let o = 0, a = t.length; o < a; o++) {
        const c = t[o],
          l = e.tokenizeLine2(c, i);
        for (let u = 0, h = l.tokens.length >>> 1; u < h; u++) {
          const p = l.tokens[u << 1],
            g = l.tokens[(u << 1) + 1],
            f = u + 1 < h ? l.tokens[u + 1 << 1] : c.length,
            v = c.substring(p, f),
            b = m2.getForeground(g);
          r[s++] = {
            text: v,
            color: n[b]
          };
        }
        i = l.ruleStack;
      }
      return r;
    }
    _themedTokenizeTreeSitter(e, t) {
      const n = qy.getColorMap(),
        i = Array(e.length),
        r = this.themeService.getColorTheme();
      for (let s = 0, o = e.length; s < o; s++) {
        const a = e[s],
          c = a.t.split(" "),
          l = Tma(r, c, this.languageService.languageIdCodec.encodeLanguageId(t), !1),
          u = m2.getForeground(l);
        i[s] = {
          text: a.c,
          color: n[u]
        };
      }
      return i;
    }
    _tokenize(e, t) {
      let n = null;
      const i = [];
      let r = 0;
      for (let s = 0, o = t.length; s < o; s++) {
        const a = t[s],
          c = e.tokenizeLine(a, n);
        let l = null;
        for (let u = 0, h = c.tokens.length; u < h; u++) {
          const p = c.tokens[u],
            g = a.substring(p.startIndex, p.endIndex),
            f = p.scopes.join(" ");
          l === f ? i[r - 1].c += g : (l = f, i[r++] = {
            c: g,
            t: f,
            r: {
              dark_plus: void 0,
              light_plus: void 0,
              dark_vs: void 0,
              light_vs: void 0,
              hc_black: void 0
            }
          });
        }
        n = c.ruleStack;
      }
      return i;
    }
    async _getThemesResult(e, t) {
      const n = this.themeService.getColorTheme(),
        i = a => {
          const c = "vscode-theme-defaults-themes-",
            l = a.indexOf(c);
          if (l !== -1) return a.substring(l + c.length, a.length - 5);
        },
        r = {},
        o = (await this.themeService.getColorThemes()).filter(a => !!i(a.id));
      for (const a of o) {
        const c = a.id;
        if (await this.themeService.setColorTheme(c, void 0)) {
          const u = i(c);
          r[u] = {
            document: new tqm(this.themeService.getColorTheme()),
            tokens: this._themedTokenize(e, t)
          };
        }
      }
      return await this.themeService.setColorTheme(n.id, void 0), r;
    }
    async _getTreeSitterThemesResult(e, t) {
      const n = this.themeService.getColorTheme(),
        i = a => {
          const c = "vscode-theme-defaults-themes-",
            l = a.indexOf(c);
          if (l !== -1) return a.substring(l + c.length, a.length - 5);
        },
        r = {},
        o = (await this.themeService.getColorThemes()).filter(a => !!i(a.id));
      for (const a of o) {
        const c = a.id;
        if (await this.themeService.setColorTheme(c, void 0)) {
          const u = i(c);
          r[u] = {
            document: new tqm(this.themeService.getColorTheme()),
            tokens: this._themedTokenizeTreeSitter(e, t)
          };
        }
      }
      return await this.themeService.setColorTheme(n.id, void 0), r;
    }
    _enrichResult(e, t) {
      const n = {},
        i = Object.keys(t);
      for (const r of i) n[r] = 0;
      for (let r = 0, s = e.length; r < s; r++) {
        const o = e[r];
        for (const a of i) {
          const c = t[a].tokens[n[a]];
          c.text = c.text.substr(o.c.length), c.color && (o.r[a] = t[a].document.explainTokenColor(o.t, c.color)), c.text.length === 0 && n[a]++;
        }
      }
    }
    _moveInjectionCursorToRange(e, t) {
      let n = e.gotoFirstChild();
      for (; (e.startIndex < t.startIndex || e.endIndex > t.endIndex) && n;) e.endIndex < t.startIndex ? n = e.gotoNextSibling() : n = e.gotoFirstChild();
    }
    _treeSitterTokenize(e, t, n) {
      const i = t.walk();
      i.gotoFirstChild();
      let r = !0;
      const s = [],
        o = ZCe.get(n),
        a = [{
          cursor: i,
          languageId: n,
          startOffset: 0,
          endOffset: e.textModel.getValueLength()
        }];
      do {
        const c = a[a.length - 1],
          l = c.cursor,
          u = c.languageId,
          h = l.currentNode.endIndex > c.endOffset;
        if (!h && l.currentNode.childCount === 0) {
          const p = new _t(l.currentNode.startPosition.row + 1, l.currentNode.startPosition.column + 1, l.currentNode.endPosition.row + 1, l.currentNode.endPosition.column + 1),
            g = e.getInjection(l.currentNode.startIndex, u),
            f = g?.ranges.find(v => v.startIndex <= l.currentNode.startIndex && v.endIndex >= l.currentNode.endIndex);
          if (g?.tree && f && f.startIndex === l.currentNode.startIndex) {
            const v = g.languageId,
              y = g.tree.walk();
            for (this._moveInjectionCursorToRange(y, f), a.push({
              cursor: y,
              languageId: v,
              startOffset: f.startIndex,
              endOffset: f.endIndex
            }); l.endIndex <= f.endIndex && (l.gotoNextSibling() || l.gotoParent()););
          } else {
            const v = o?.captureAtRangeTree(p, t, e);
            for (s.push({
              c: l.currentNode.text.replace(/\r/g, ""),
              t: v?.map(b => b.name).join(" ") ?? "",
              r: {
                dark_plus: void 0,
                light_plus: void 0,
                dark_vs: void 0,
                light_vs: void 0,
                hc_black: void 0
              }
            }); !(r = l.gotoNextSibling()) && (r = l.gotoParent()););
          }
        } else r = l.gotoFirstChild();
        a.length > 1 && (!r && l === a[a.length - 1].cursor || h) && (a.pop(), r = !0);
      } while (r);
      return s;
    }
    captureSyntaxTokens(e, t) {
      const n = this.languageService.guessLanguageIdByFilepathOrFirstLine(Ae.file(e));
      return this.textMateService.createTokenizer(n).then(i => {
        if (!i) return [];
        const r = ry(t),
          s = this._tokenize(i, r);
        return this._getThemesResult(i, r).then(o => (this._enrichResult(s, o), s.filter(a => a.c.length > 0)));
      });
    }
    async captureTreeSitterSyntaxTokens(e, t) {
      const n = this.languageService.guessLanguageIdByFilepathOrFirstLine(e);
      if (n) {
        if (!ZCe.get(n)) return [];
        const r = this.modelService.getModel(e) ?? this.modelService.createModel(t, {
          languageId: n,
          onDidChange: It.None
        }, e);
        let s = this.treeSitterParserService.getParseResult(r),
          o = s?.parseResult?.tree;
        if (!s) return [];
        if (!o) {
          let l = await It.toPromise(this.treeSitterParserService.onDidUpdateTree);
          l.hasInjections && (l = await It.toPromise(this.treeSitterParserService.onDidUpdateTree)), s = l.tree, o = s.parseResult?.tree;
        }
        if (!o) return [];
        const a = (await this._treeSitterTokenize(s, o, n)).filter(l => l.c.length > 0),
          c = await this._getTreeSitterThemesResult(a, n);
        return this._enrichResult(a, c), a;
      }
      return [];
    }
  };
u6a = re([C(0, gc), C(1, OF), C(2, Jtn), C(3, bRt), C(4, yc)], u6a);
async function nqm(e, t, n = !1) {
  const i = r => {
    const s = e.get(Mi),
      o = _o(r),
      a = e.get(wt).createInstance(u6a);
    return s.readFile(r).then(c => n ? a.captureTreeSitterSyntaxTokens(r, c.value.toString()) : a.captureSyntaxTokens(o, c.value.toString()));
  };
  if (t) return await i(t);
  {
    const r = e.get(hn),
      s = r.activeEditor ? Cd.getCanonicalUri(r.activeEditor, {
        filterByScheme: ft.file
      }) : null;
    s ? i(s).then(o => {
      console.log(o);
    }) : console.log("No file editor active");
  }
}
xi.registerCommand("_workbench.captureSyntaxTokens", function (e, t) {
  return nqm(e, t);
}), xi.registerCommand("_workbench.captureTreeSitterSyntaxTokens", function (e, t) {
  return t || (t = e.get(hn).activeEditor?.resource), nqm(e, t, !0);
}), I(), ut(), pr(), _h(), w4(), qn();
var zdw = yn.as(gu.Configuration);
zdw.registerConfiguration({
  properties: {
    [Fp.SYSTEM_COLOR_THEME]: {
      type: "string",
      enum: ["default", "auto", "light", "dark"],
      enumDescriptions: [k(13258, null), k(13259, null), k(13260, null), k(13261, null)],
      markdownDescription: k(13262, null, HSe(Fp.COLOR_THEME), HSe(Fp.DETECT_COLOR_SCHEME)),
      default: "default",
      included: !ff,
      scope: 1,
      tags: [jat]
    }
  }
}), I(), Mn(), I(), nt(), I(), Qt();
var Kdw = vn("workspaceTagsService"),
  Ydw = class {
    getTags() {
      return Promise.resolve({});
    }
    async getTelemetryWorkspaceId(e, t) {}
    getHashedRemotesFromUri(e, t) {
      return Promise.resolve([]);
    }
  };
un(Kdw, Ydw, 1), I(), pr(), ms(), I(), ut(), Ui(), jl(), jc(), Nd(), mc(), Lp(), Qt(), lo(), Xa(), Wi(), xu();
var d6a = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    this._dialogService = e, this._environmentService = t, this._textModelResolverService = n, this._clipboardService = i, this._openerService = o, this._nativeHostService = a, this._productService = c, this._fileService = l, this._labelService = u, Promise.all([r.when(4), s.whenInstalledExtensionsRegistered()]).then(() => {
      this._stopProfiling();
    });
  }
  _stopProfiling() {
    if (!this._environmentService.args["prof-startup-prefix"]) return;
    const e = Ae.file(this._environmentService.args["prof-startup-prefix"]),
      t = fl(e),
      n = _o(e),
      i = ["--prof-startup"];
    this._fileService.readFile(e).then(s => i.push(...s.toString().split("|"))).then(() => this._fileService.del(e, {
      recursive: !0
    })).then(() => new Promise(s => {
      const o = () => {
        this._fileService.exists(e).then(a => {
          a ? s() : setTimeout(o, 500);
        });
      };
      o();
    })).then(() => this._fileService.del(e, {
      recursive: !0
    })).then(() => this._fileService.resolve(t).then(s => (s.children ? s.children.filter(o => o.resource.path.includes(n)) : []).map(o => o.resource))).then(s => {
      const o = s.reduce((a, c) => `${a}${this._labelService.getUriLabel(c)}
`, `
`);
      return this._dialogService.confirm({
        type: "info",
        message: k(8485, null),
        detail: k(8486, null, o),
        primaryButton: k(8487, null),
        cancelButton: k(8488, null)
      }).then(a => {
        a.confirmed ? Promise.all([this._nativeHostService.showItemInFolder(s[0].fsPath), this._createPerfIssue(s.map(c => _o(c)))]).then(() => this._dialogService.confirm({
          type: "info",
          message: k(8489, null),
          detail: k(8490, null, this._productService.nameLong),
          primaryButton: k(8491, null)
        }).then(c => {
          c.confirmed && this._nativeHostService.relaunch({
            removeArgs: i
          });
        })) : this._nativeHostService.relaunch({
          removeArgs: i
        });
      });
    });
  }
  async _createPerfIssue(e) {
    const t = this._productService.reportIssueUrl;
    if (!t) return;
    const n = NGe.get(),
      i = await this._textModelResolverService.createModelReference(n.getInputUri());
    try {
      await this._clipboardService.writeText(i.object.textEditorModel.getValue());
    } finally {
      i.dispose();
    }
    const r = `
1. :warning: We have copied additional data to your clipboard. Make sure to **paste** here. :warning:
1. :warning: Make sure to **attach** these files from your *home*-directory: :warning:
${e.map(a => `-\`${a}\``).join(`
`)}
`,
      s = t,
      o = s.indexOf("?") === -1 ? "?" : "&";
    this._openerService.open(Ae.parse(`${s}${o}body=${encodeURIComponent(r)}`));
  }
};
d6a = re([C(0, Mc), C(1, yv), C(2, wc), C(3, Fu), C(4, Ed), C(5, Ua), C(6, zs), C(7, yd), C(8, Ko), C(9, Mi), C(10, pc)], d6a), I(), gn(), ii(), Nd(), Xa(), ap(), l4(), $i(), iHe(), Wi(), Qt(), Fo(), OC(), Gx(), I(), Dv(), Nd(), l4(), UA(), $i(), OC(), Gx();
var h6a = class {
  constructor(e, t, n, i, r) {
    this._editorService = e, this._paneCompositeService = t, this._lifecycleService = n, this._updateService = i, this._workspaceTrustService = r;
  }
  async _isStandardStartup() {
    if (this._lifecycleService.startupKind !== 1) return Lrh(this._lifecycleService.startupKind);
    if (!this._workspaceTrustService.isWorkspaceTrusted()) return "Workspace not trusted";
    const e = this._paneCompositeService.getActivePaneComposite(0);
    if (!e || e.getId() !== lj) return "Explorer viewlet not visible";
    const t = this._editorService.visibleEditorPanes;
    if (t.length !== 1) return `Expected text editor count : 1, Actual : ${t.length}`;
    if (!Wp(t[0].getControl())) return "Active editor is not a text editor";
    const n = this._paneCompositeService.getActivePaneComposite(1);
    if (n) return `Current active panel : ${this._paneCompositeService.getPaneComposite(n.getId(), 1)?.name}`;
    if ((await this._updateService.isLatestVersion()) === !1) return "Not on latest version, updates available";
  }
};
h6a = re([C(0, hn), C(1, UC), C(2, Ed), C(3, GM), C(4, oE)], h6a), br(), ea(), vB(), di(), HZ(), UTe(), g9(), kTt(), DA(), irt(), Ks(), Mp(), Na(), sd(), Vn();