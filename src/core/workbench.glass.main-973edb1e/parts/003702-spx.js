function spx(t) {
  if (!t) return Fou;
  switch (t.kind) {
    case "resolving":
      return {
        message: kVb[t.phase]
      };
    case "installing":
      return {
        message: "Installing remote server\u2026",
        detail: t.detail || void 0
      };
    case "retrying":
      return {
        message: "Reconnecting\u2026",
        detail: t.detail || void 0
      };
  }
}
function opx(t) {
  if (t.isConnected()) return Fou;
  const e = t.getResolverActivity();
  if (e) return spx(e);
  const n = t.getProgress();
  return n && n.phase !== "connected" ? {
    message: kVb[n.phase]
  } : Fou;
}
function apx(t, e) {
  return t.message === e.message && t.detail === e.detail;
}
function lpx(t) {
  const e = rpx(6),
    n = ji(t, iQe);
  let i;
  e[0] !== n.onDidChange || e[1] !== n.onDidChangeResolverActivity ? (i = sn.any(n.onDidChangeResolverActivity, n.onDidChange), e[0] = n.onDidChange, e[1] = n.onDidChangeResolverActivity, e[2] = i) : i = e[2];
  const r = i;
  let s;
  e[3] !== n ? (s = () => opx(n), e[3] = n, e[4] = s) : s = e[4];
  const o = s;
  let a;
  return e[5] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    isEqual: apx
  }, e[5] = a) : a = e[5], Lp(r, o, a);
}
FBi(), Yn(), zf(), $Dc(), NSc(), ax(), E(), Ve(), Un(), kt(), KO(), E(), Ve(), Un(), kt(), Sd(), dEe(), KO();
var wVb = Qn("glassPortForwardingGateService");
function Bou(t) {
  return t.source?.source === Jrn.Auto;
}
var Uou = class extends at {
  constructor(t, e, n, i) {
    super(), this._remoteExplorerService = e, this._activeWorkspaceService = n, this._configurationService = i, this._desiredForwardsByKey = new Map(), this._processing = Promise.resolve(), this._suppressDesiredCleanup = !1, this._workspaceId = t.getWorkspace().id, this._replaceDesiredForwardsFromActual();
    const r = this._activeWorkspaceService.getActiveWorkspaceIdentifier()?.id === this._workspaceId;
    this._isActive = r, this._targetActive = r, this._register(this._remoteExplorerService.tunnelModel.onClosePort(({
      host: s,
      port: o
    }) => {
      this._suppressDesiredCleanup || this._desiredForwardsByKey.delete(WC(s, o));
    })), this._register(this._activeWorkspaceService.onDidChangeActiveWorkspace(s => {
      const o = s?.id === this._workspaceId;
      o !== this._targetActive && (this._targetActive = o, o ? this._enqueue(async () => this._activateWorkspace()) : this._enqueue(async () => this._deactivateWorkspace()));
    })), this._isActive || this._enqueue(async () => this._deactivateWorkspace());
  }
  hasDesiredForward(t, e) {
    return this._desiredForwardsByKey.has(WC(t, e));
  }
  async forwardOrStore(t, e) {
    return this._enqueue(async () => {
      const n = WC(t.remote.host, t.remote.port);
      return this._desiredForwardsByKey.set(n, {
        tunnelProperties: t,
        attributes: e
      }), !this._isActive || this._store.isDisposed ? "stored" : typeof (await this._remoteExplorerService.forward(t, e)) == "string" ? (this._desiredForwardsByKey.delete(n), "failed") : "forwarded";
    });
  }
  async closeOrForget(t, e) {
    await this._enqueue(async () => {
      const n = WC(t.host, t.port);
      this._desiredForwardsByKey.delete(n), this._isActive && (await this._remoteExplorerService.close(t, e));
    });
  }
  async closeAutoForwards() {
    await this._enqueue(async () => {
      for (const [e, n] of this._desiredForwardsByKey) Bou(n.tunnelProperties) && this._desiredForwardsByKey.delete(e);
      if (this._store.isDisposed) return;
      const t = this._listActualForwards().filter(Bou);
      await Promise.all(t.map(e => this._remoteExplorerService.close(e.remote, N1e.AutoForwardEnd)));
    });
  }
  _enqueue(t) {
    let e, n;
    const i = new Promise((r, s) => {
      e = r, n = s;
    });
    return this._processing = this._processing.then(async () => {
      try {
        e(await t());
      } catch (r) {
        n(r);
      }
    }).catch(() => {}), i;
  }
  _snapshotDesiredForwardsFromActual() {
    const t = new Map();
    for (const e of this._listActualForwards()) {
      if (!this._isTrackableActualForward(e)) continue;
      const n = WC(e.remote.host, e.remote.port);
      t.set(n, {
        tunnelProperties: e,
        attributes: null
      });
    }
    return t;
  }
  async _deactivateWorkspace() {
    if (!this._isActive || this._targetActive) return;
    this._isActive = !1;
    const t = this._listActualForwards();
    for (const i of t) {
      if (!this._isTrackableActualForward(i)) continue;
      const r = WC(i.remote.host, i.remote.port);
      this._desiredForwardsByKey.has(r) || this._desiredForwardsByKey.set(r, {
        tunnelProperties: i,
        attributes: null
      });
    }
    const e = new Map();
    for (const i of t) e.set(WC(i.remote.host, i.remote.port), i);
    const n = Array.from(this._desiredForwardsByKey.values()).filter(i => {
      const r = i.tunnelProperties.remote,
        s = e.get(WC(r.host, r.port));
      return s ? this._isActualForwardUsingPreferredPort(i.tunnelProperties, s) : !1;
    }).map(i => i.tunnelProperties.remote);
    this._suppressDesiredCleanup = !0;
    try {
      await Promise.all(n.map(i => this._remoteExplorerService.close({
        host: i.host,
        port: i.port
      }, N1e.User)));
    } finally {
      this._suppressDesiredCleanup = !1;
    }
  }
  async _activateWorkspace() {
    if (this._isActive || !this._targetActive || this._store.isDisposed) return;
    this._isActive = !0;
    const t = new Map();
    for (const e of this._listActualForwards()) t.set(WC(e.remote.host, e.remote.port), !0);
    for (const [e, n] of this._desiredForwardsByKey.entries()) {
      if (this._store.isDisposed) return;
      if (!t.has(e)) {
        if (Bou(n.tunnelProperties) && !this._configurationService.getValue(L1e)) {
          this._desiredForwardsByKey.delete(e);
          continue;
        }
        await this._remoteExplorerService.forward(n.tunnelProperties, n.attributes);
      }
    }
  }
  _listActualForwards() {
    return Array.from(this._remoteExplorerService.tunnelModel.forwarded.values()).map(t => ({
      remote: {
        host: t.remoteHost,
        port: t.remotePort
      },
      local: t.localPort,
      name: t.name,
      source: t.source,
      privacy: t.privacy
    }));
  }
  _replaceDesiredForwardsFromActual() {
    this._desiredForwardsByKey.clear();
    for (const [t, e] of this._snapshotDesiredForwardsFromActual()) this._desiredForwardsByKey.set(t, e);
  }
  _preferredLocalPort(t) {
    return t.local ?? t.remote.port;
  }
  _isTrackableActualForward(t) {
    return typeof t.local == "number" && t.local === t.remote.port;
  }
  _isActualForwardUsingPreferredPort(t, e) {
    const n = this._preferredLocalPort(t);
    return e.local === n;
  }
};
Uou = Ae([F(0, J_), F(1, l3), F(2, $me), F(3, bL)], Uou), Cn(wVb, Uou, 1), qHv();
var CVb = Qn("glassPortForwardingService"),
  jou = class extends at {
    constructor(t, e, n, i) {
      super(), this.remoteExplorerService = t, this.configurationService = e, this.gateService = n, this.localPortRouterService = i, this.autoForwardedByKey = new Map(), this.localPortByRemoteKey = new Map(), this.isProcessingCandidates = !1, this.shouldProcessCandidatesAgain = !1, this.wasAutoForwardEnabled = this.configurationService.getValue(L1e), this.cacheExistingForwardedLocalPorts(), this.remoteExplorerService.restore(), this.remoteExplorerService.enablePortsFeatures(!1), this._register(this.configurationService.onDidChangeConfiguration(r => {
        if (r.affectsConfiguration(L1e)) {
          const s = this.configurationService.getValue(L1e);
          s && !this.wasAutoForwardEnabled ? this.autoForwardedByKey.clear() : !s && this.wasAutoForwardEnabled && (this.autoForwardedByKey.clear(), this.gateService.closeAutoForwards()), this.wasAutoForwardEnabled = s;
        }
        r.affectsConfiguration(L1e) && this.scheduleProcessCandidates();
      })), this._register(this.remoteExplorerService.tunnelModel.onCandidatesChanged(r => {
        this.handleRemovedCandidates(r), this.scheduleProcessCandidates();
      })), this._register(this.remoteExplorerService.tunnelModel.onForwardPort(r => {
        this.handleForwardedPortChanged(r ?? void 0);
      })), this._register(this.remoteExplorerService.tunnelModel.onClosePort(({
        host: r,
        port: s
      }) => {
        this.handleForwardedPortClosed(r, s);
      })), this.scheduleProcessCandidates();
    }
    cacheExistingForwardedLocalPorts() {
      for (const t of this.remoteExplorerService.tunnelModel.forwarded.values()) {
        const e = this.getLocalPort(t);
        if (e === void 0) continue;
        const n = WC(t.remoteHost, t.remotePort);
        this.localPortByRemoteKey.set(n, e);
      }
    }
    handleForwardedPortChanged(t) {
      if (!t) return;
      const e = this.getLocalPort(t);
      if (e === void 0) return;
      const n = WC(t.remoteHost, t.remotePort),
        i = this.localPortByRemoteKey.get(n);
      this.localPortByRemoteKey.set(n, e), i !== void 0 && i !== e && this.localPortRouterService.notifyPortChanged(i), this.localPortRouterService.notifyPortChanged(e);
    }
    handleForwardedPortClosed(t, e) {
      const n = WC(t, e),
        i = this.localPortByRemoteKey.get(n);
      i !== void 0 && (this.localPortByRemoteKey.delete(n), this.localPortRouterService.notifyPortChanged(i));
    }
    getLocalPort(t) {
      if (typeof t.localPort == "number") return t.localPort;
      const e = vUn(t.localAddress);
      if (e) return e.port;
      try {
        const n = new URL(t.localAddress),
          i = Number(n.port);
        if (Number.isInteger(i) && i > 0) return i;
      } catch {}
    }
    scheduleProcessCandidates() {
      if (this.isProcessingCandidates) {
        this.shouldProcessCandidatesAgain = !0;
        return;
      }
      this.processCandidates();
    }
    async processCandidates() {
      this.isProcessingCandidates = !0;
      try {
        if (!this.configurationService.getValue(L1e)) return;
        const t = this.remoteExplorerService.tunnelModel.candidates;
        if (t.length === 0) return;
        const e = await this.remoteExplorerService.tunnelModel.getAttributes(t);
        for (const n of t) {
          if (!this.configurationService.getValue(L1e)) return;
          if (!n.detail) continue;
          const i = WC(n.host, n.port);
          if (this.autoForwardedByKey.has(i) || this.gateService.hasDesiredForward(n.host, n.port) || zU(this.remoteExplorerService.tunnelModel.forwarded, n.host, n.port) || zU(this.remoteExplorerService.tunnelModel.detected, n.host, n.port)) continue;
          const r = e?.get(n.port);
          if (r?.onAutoForward === g3t.Ignore) continue;
          (await this.gateService.forwardOrStore({
            remote: n,
            source: eKs
          }, r ?? null)) !== "failed" && this.autoForwardedByKey.set(i, {
            host: n.host,
            port: n.port
          });
        }
      } finally {
        this.isProcessingCandidates = !1, this.shouldProcessCandidatesAgain && (this.shouldProcessCandidatesAgain = !1, this.scheduleProcessCandidates());
      }
    }
    async handleRemovedCandidates(t) {
      if (t.size !== 0) for (const [e] of t.entries()) {
        const n = this.autoForwardedByKey.get(e);
        n && (this.autoForwardedByKey.delete(e), await this.gateService.closeOrForget({
          host: n.host,
          port: n.port
        }, N1e.AutoForwardEnd));
      }
    }
  };
jou = Ae([F(0, l3), F(1, bL), F(2, wVb), F(3, kLs)], jou), Cn(CVb, jou, 0), zX_(), xen(), rx(), a3(), l_(), oMt(), iBn(), RR(), mm(), Fdt(), fFn(), Jbe(), fK(), krn(), fYe(), y9s(), E(), eBi(), rx();
function cpx({
  manager: t,
  panes: e
}, n) {
  const {
    tilingManager: i
  } = e;
  return {
    getVisiblePaneIds: () => {
      const r = new Set(CFv({
        root: i.root,
        rootPaneId: Ds,
        getGroup: s => t.getGroup(s),
        isTabVisible: n
      }));
      return i.getPanelIds().filter(s => !r.has(s));
    },
    subscribe: r => {
      const s = t.subscribeAll(r),
        o = i.subscribe("layout-changed", r);
      return () => {
        s(), o();
      };
    }
  };
}
Xg(), E(), Rt(), Xx();
import { c as _to } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as Kmt, useState as TVb, useSyncExternalStore as upx } from "./react-runtime/react/esm-index-production.js";
E(), qt(), sp(), PO();
import { c as dpx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as hpx } from "./react-runtime/react/esm-index-production.js";
Yn(), w_();
function bto(t) {
  if (t.length < 2) return t;
  const e = t[0],
    n = t[t.length - 1];
  return e === '"' && n === '"' || e === "'" && n === "'" ? t.slice(1, -1) : t;
}
function ppx(t) {
  const e = bto(t),
    n = e.lastIndexOf("/");
  return n === -1 ? e : e.slice(n + 1);
}
function mJi(t, e) {
  const n = new Set(e);
  for (let i = 0; i < t.length; i++) {
    const r = bto(t[i]);
    if (n.has(r)) {
      const s = t[i + 1];
      return s === void 0 ? void 0 : bto(s);
    }
    for (const s of e) if (r.startsWith(`${s}=`)) return bto(r.slice(s.length + 1));
  }
}
function mpx(t) {
  const e = t.trim().split(/\s+/).filter(Boolean);
  if (e.length === 0) return;
  const n = e.findIndex(h => ppx(h) === "docker-proxy");
  if (n === -1) return;
  const i = e.slice(n + 1),
    r = mJi(i, ["-proto", "--proto"]),
    s = mJi(i, ["-host-ip", "--host-ip"]),
    o = mJi(i, ["-host-port", "--host-port"]),
    a = mJi(i, ["-container-ip", "--container-ip"]),
    l = mJi(i, ["-container-port", "--container-port"]);
  if (o === void 0 && l === void 0) return;
  const c = o ? `${s !== void 0 ? `${s}:` : ""}${o}` : s,
    u = l ? `${a !== void 0 ? `${a}:` : ""}${l}` : a;
  if (u !== void 0) return `docker-proxy ${u}`;
  const d = r !== void 0 ? `${r} ` : "";
  if (c !== void 0) return `docker-proxy ${d}${c}`;
}
function EVb(t) {
  if (t !== void 0) return mpx(t) ?? t;
}
function fpx(t, e) {
  return Array.from(t.values()).map(n => ({
    remoteHost: n.remoteHost,
    remotePort: n.remotePort,
    localPort: n.localPort ?? vUn(n.localAddress)?.port,
    localAddress: n.localAddress,
    name: n.name,
    detail: EVb(n.runningProcess),
    pid: n.pid,
    connectionError: e.getError(n.remoteHost, n.remotePort)
  }));
}
function gpx(t) {
  return t.map(e => ({
    host: e.host,
    port: e.port,
    detail: EVb(e.detail),
    pid: e.pid
  }));
}
function IVb(t) {
  return s4e(t) || TPe(t) ? "localhost" : t;
}
function vpx(t, e, n) {
  const i = new Set(Array.from(t.values()).map(o => `${IVb(o.remoteHost)}:${o.remotePort}`)),
    s = [...e.filter(o => !i.has(`${IVb(o.host)}:${o.port}`))].sort((o, a) => o.port !== a.port ? o.port - a.port : o.host.localeCompare(a.host));
  return {
    forwarded: fpx(t, n),
    candidates: gpx(s)
  };
}
function _px(t) {
  const e = dpx(23),
    n = ji(t, l3),
    i = ji(t, e5),
    r = ji(t, $Uc),
    s = n.tunnelModel;
  let o;
  e[0] !== n.onEnabledPortsFeatures || e[1] !== r.onDidChange || e[2] !== s.onCandidatesChanged || e[3] !== s.onClosePort || e[4] !== s.onForwardPort || e[5] !== i.onAddedTunnelProvider ? (o = sn.any(s.onForwardPort, s.onClosePort, s.onCandidatesChanged, i.onAddedTunnelProvider, n.onEnabledPortsFeatures, r.onDidChange), e[0] = n.onEnabledPortsFeatures, e[1] = r.onDidChange, e[2] = s.onCandidatesChanged, e[3] = s.onClosePort, e[4] = s.onForwardPort, e[5] = i.onAddedTunnelProvider, e[6] = o) : o = e[6];
  const a = o;
  let l;
  e[7] !== r || e[8] !== s.candidates || e[9] !== s.forwarded ? (l = () => vpx(s.forwarded, s.candidates, r), e[7] = r, e[8] = s.candidates, e[9] = s.forwarded, e[10] = l) : l = e[10];
  const c = l;
  let u;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    isEqual: Jh
  }, e[11] = u) : u = e[11];
  const d = Lp(a, c, u);
  let h;
  e[12] !== n ? (h = () => ({
    owner: n,
    request: Symbol(),
    message: void 0
  }), e[12] = n, e[13] = h) : h = e[13];
  const [p, f] = hpx(h);
  p.owner !== n && f({
    owner: n,
    request: Symbol(),
    message: void 0
  });
  const g = p.owner === n ? p.message : void 0;
  let _;
  e[14] !== n ? (_ = async (w, T) => {
    const I = Symbol();
    f({
      owner: n,
      request: I,
      message: void 0
    });
    const A = P => {
      f(M => M.owner === n && M.request === I ? {
        ...M,
        message: P
      } : M);
    };
    try {
      const P = await n.forward({
        remote: {
          host: "localhost",
          port: w
        },
        local: T,
        source: JVs
      });
      P === void 0 ? A(`Could not forward port ${w} \u2014 no tunnel provider available`) : typeof P == "string" && A(P);
    } catch (P) {
      const M = P;
      A(M instanceof Error ? M.message : String(M));
    }
  }, e[14] = n, e[15] = _) : _ = e[15];
  const b = _;
  let y;
  e[16] !== n ? (y = async (w, T) => {
    await n.close({
      host: w,
      port: T
    }, N1e.User);
  }, e[16] = n, e[17] = y) : y = e[17];
  const S = y;
  let k;
  return e[18] !== S || e[19] !== b || e[20] !== g || e[21] !== d ? (k = {
    ...d,
    lastError: g,
    forwardPort: b,
    closePort: S
  }, e[18] = S, e[19] = b, e[20] = g, e[21] = d, e[22] = k) : k = e[22], k;
}
Yn(), KO(), a3();
import { jsx as p6, jsxs as yto } from "./react-runtime/react/esm-jsx-runtime-production.js";
var bpx = 420;
function xVb(t) {
  const e = t.trim();
  if (!/^\d+$/.test(e)) return;
  const n = Number.parseInt(e, 10);
  if (!(!Number.isInteger(n) || n < 1 || n > 65535)) return n;
}
function AVb(t) {
  t.preventDefault(), t.stopPropagation();
}
function Sto(t) {
  const e = _to(7),
    {
      "aria-label": n,
      disabled: i,
      icon: r,
      onClick: s
    } = t;
  let o;
  e[0] !== s ? (o = l => {
    AVb(l), s();
  }, e[0] = s, e[1] = o) : o = e[1];
  let a;
  return e[2] !== n || e[3] !== i || e[4] !== r || e[5] !== o ? (a = p6(co, {
    "aria-label": n,
    disabled: i,
    icon: r,
    onClick: o,
    onMouseDown: AVb,
    size: "sm"
  }), e[2] = n, e[3] = i, e[4] = r, e[5] = o, e[6] = a) : a = e[6], a;
}
function RVb(t) {
  const e = _to(8),
    {
      label: n,
      subtitle: i,
      subtitleColor: r
    } = t,
    s = r === void 0 ? "tertiary" : r;
  let o;
  e[0] !== n ? (o = p6("span", {
    className: "glass-2lah0s",
    children: p6(Jt, {
      size: "md",
      weight: "regular",
      children: n
    })
  }), e[0] = n, e[1] = o) : o = e[1];
  let a;
  e[2] !== i || e[3] !== s ? (a = i !== void 0 ? p6("span", {
    className: "glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
    children: p6(Jt, {
      color: s,
      size: "sm",
      title: i,
      weight: "regular",
      children: i
    })
  }) : null, e[2] = i, e[3] = s, e[4] = a) : a = e[4];
  let l;
  return e[5] !== o || e[6] !== a ? (l = yto("div", {
    className: "glass-78zum5 glass-euugli glass-1pha0wt glass-11twubx",
    children: [o, a]
  }), e[5] = o, e[6] = a, e[7] = l) : l = e[7], l;
}
function ypx(t) {
  const e = _to(30),
    {
      onClose: n,
      onCloseMenu: i,
      onOpenInBrowser: r,
      port: s
    } = t;
  let o;
  e[0] !== i || e[1] !== r || e[2] !== s.localAddress ? (o = () => {
    r(s.localAddress), i();
  }, e[0] = i, e[1] = r, e[2] = s.localAddress, e[3] = o) : o = e[3];
  const a = o;
  let l;
  e[4] !== n || e[5] !== s.remoteHost || e[6] !== s.remotePort ? (l = () => {
    n(s.remoteHost, s.remotePort);
  }, e[4] = n, e[5] = s.remoteHost, e[6] = s.remotePort, e[7] = l) : l = e[7];
  const c = l,
    d = `Port ${s.localPort === void 0 ? `${s.remotePort} \u2192 ...` : s.localPort === s.remotePort ? `${s.remotePort}` : `${s.remotePort} \u2192 ${s.localPort}`}`;
  let h;
  e[8] !== s.detail || e[9] !== s.name || e[10] !== s.pid ? (h = [], s.name !== void 0 && h.push(s.name), s.detail !== void 0 ? h.push(s.detail) : s.pid !== void 0 && h.push(`PID ${s.pid}`), e[8] = s.detail, e[9] = s.name, e[10] = s.pid, e[11] = h) : h = e[11];
  const p = h.length > 0 ? h.join(" - ") : void 0,
    f = s.connectionError !== void 0;
  let g;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    0: {
      className: "glass-d5ft5l glass-1q8rfgd glass-1i4c3av glass-1h27yg5"
    },
    1: {
      className: "glass-d5ft5l glass-1q8rfgd glass-1i4c3av glass-eqke4s"
    }
  }, e[12] = g) : g = e[12];
  const _ = g[!!f << 0];
  let b;
  e[13] !== _ ? (b = p6("div", {
    "aria-hidden": !0,
    ..._
  }), e[13] = _, e[14] = b) : b = e[14];
  let y;
  e[15] !== a ? (y = p6(Sto, {
    "aria-label": "Open in internal browser",
    icon: "globe",
    onClick: a
  }), e[15] = a, e[16] = y) : y = e[16];
  let S;
  e[17] !== c ? (S = p6(Sto, {
    "aria-label": "Stop forwarding",
    icon: "x",
    onClick: c
  }), e[17] = c, e[18] = S) : S = e[18];
  let k;
  e[19] !== y || e[20] !== S ? (k = yto("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx",
    children: [y, S]
  }), e[19] = y, e[20] = S, e[21] = k) : k = e[21];
  const w = s.connectionError ?? p,
    T = f ? "red" : "tertiary";
  let I;
  e[22] !== d || e[23] !== T || e[24] !== w ? (I = p6(RVb, {
    label: d,
    subtitle: w,
    subtitleColor: T
  }), e[22] = d, e[23] = T, e[24] = w, e[25] = I) : I = e[25];
  let A;
  return e[26] !== I || e[27] !== b || e[28] !== k ? (A = p6(mn.Item, {
    closeOnSelect: !1,
    leading: b,
    trailing: k,
    children: I
  }), e[26] = I, e[27] = b, e[28] = k, e[29] = A) : A = e[29], A;
}
function Spx(t) {
  const e = _to(14),
    {
      onForward: n,
      port: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i.port ? (r = () => {
    n(i.port);
  }, e[0] = n, e[1] = i.port, e[2] = r) : r = e[2];
  const s = r,
    o = `Port ${i.port}`,
    a = i.detail ?? (i.pid !== void 0 ? `PID ${i.pid}` : void 0);
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = p6("div", {
    "aria-hidden": !0,
    className: "glass-d5ft5l glass-1q8rfgd glass-1i4c3av glass-12h2ipy"
  }), e[3] = l) : l = e[3];
  const c = `Add port ${i.port}`;
  let u;
  e[4] !== s || e[5] !== c ? (u = p6(Sto, {
    "aria-label": c,
    icon: "plus",
    onClick: s
  }), e[4] = s, e[5] = c, e[6] = u) : u = e[6];
  let d;
  e[7] !== o || e[8] !== a ? (d = p6(RVb, {
    label: o,
    subtitle: a
  }), e[7] = o, e[8] = a, e[9] = d) : d = e[9];
  let h;
  return e[10] !== s || e[11] !== u || e[12] !== d ? (h = p6(mn.Item, {
    closeOnSelect: !1,
    leading: l,
    onSelect: s,
    trailing: u,
    children: d
  }), e[10] = s, e[11] = u, e[12] = d, e[13] = h) : h = e[13], h;
}
function kpx({
  agentWorkspace: t
}) {
  const e = _px(t),
    n = ji(t, dh),
    i = ji(t, bL),
    [r, s] = TVb(!1),
    [o, a] = TVb(""),
    l = Kmt(k => {
      const w = i.onDidChangeConfiguration(T => {
        T.affectsConfiguration("remote.autoForwardPorts") && k();
      });
      return () => w.dispose();
    }, [i]),
    c = Kmt(() => i.getValue("remote.autoForwardPorts"), [i]),
    u = upx(l, c, c),
    d = xVb(o),
    h = Kmt((k = o) => {
      const w = xVb(k);
      w !== void 0 && (e.forwardPort(w), a(""));
    }, [o, e]),
    p = Kmt((k, w) => e.closePort(k, w), [e]),
    f = Kmt(k => e.forwardPort(k), [e]),
    g = Kmt(k => {
      let w;
      const T = !/^https?:\/\//i.test(k);
      try {
        w = new URL(T ? `http://${k}` : k);
      } catch {
        return;
      }
      n.openUrlInBrowser({
        url: w,
        target: "stable",
        focus: !0,
        source: "port-forward",
        focusOmnibar: !1
      });
    }, [n]),
    _ = Kmt(k => {
      s(k), k || a("");
    }, []),
    b = Kmt(() => {
      _(!1);
    }, [_]),
    y = Kmt(async k => {
      await i.updateValue("remote.autoForwardPorts", k, tBt.MEMORY), i.updateValue("remote.autoForwardPorts", k, tBt.USER_LOCAL).catch(() => {});
    }, [i]),
    S = e.forwarded.length === 0 && e.candidates.length === 0;
  return yto(mn, {
    onOpenChange: _,
    open: r,
    children: [p6(mn.Trigger, {
      children: p6(Cs, {
        content: p6(to, {
          title: "Forwarded Ports"
        }),
        placement: "bottom",
        children: p6(co, {
          "aria-label": "Forwarded Ports",
          icon: "plug",
          indicatorDot: e.forwarded.length > 0,
          size: "md",
          iconSize: "base"
        })
      })
    }), yto(mn.Content, {
      "aria-label": "Forwarded ports",
      footer: p6(mn.SwitchItem, {
        checked: u,
        leading: p6($t, {
          name: "zap"
        }),
        onChange: k => {
          y(k);
        },
        children: "Auto-Forward Ports"
      }),
      header: p6(mn.Input, {
        "aria-label": "Port number",
        autoFocus: !0,
        inputMode: "numeric",
        onChange: a,
        onSubmit: h,
        placeholder: "Port number",
        trailing: p6(Sto, {
          "aria-label": "Forward port",
          disabled: d === void 0,
          icon: "plus",
          onClick: () => h()
        }),
        value: o
      }),
      maxHeight: bpx,
      maxWidth: kI,
      children: [e.forwarded.length > 0 && p6(mn.Section, {
        title: "Forwarded",
        children: e.forwarded.map(k => p6(ypx, {
          onClose: p,
          onCloseMenu: b,
          onOpenInBrowser: g,
          port: k
        }, `fwd-${k.remoteHost}:${k.remotePort}`))
      }), e.candidates.length > 0 && p6(mn.Section, {
        title: "Detected",
        children: e.candidates.map(k => p6(Spx, {
          onForward: f,
          port: k
        }, `cand-${k.host}:${k.port}`))
      }), S && !o ? p6(mn.EmptyState, {
        children: "No Ports Detected"
      }) : null, e.lastError ? p6("div", {
        className: "glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-17t3aaf glass-1wm8ruf glass-spwq11",
        children: e.lastError
      }) : null]
    })]
  });
}
E(), Rt(), Tce(), F0();
import { c as PVb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useDeferredValue as wpx } from "./react-runtime/react/esm-index-production.js";
E();
import { c as Cpx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Tpx } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), O3n(), C$(), XQt(), ul(), zd(), o6(), Vjs(), Ltn(), F0(), IL(), kd(), Yn(), r6(), Dw(), xce(), a3(), ojs(), RB_(), RR(), Fb(), tXe(), h3c(), aPc(), n7n(), AXe(), v2c(), e2c(), n2c(), r7n(), B2c(), ePc(), nPc(), djs();
import { c as $ou } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Epx, useRef as Ipx, useState as kto } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), ju(), bi(), yXl(), LAs(), AYe();
import { c as MVb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as DVb, useRef as xpx, useState as Apx } from "./react-runtime/react/esm-index-production.js";
E();
import { c as Rpx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Ppx, useRef as wto, useState as Mpx } from "./react-runtime/react/esm-index-production.js";
function Dpx(t, e) {
  const n = Rpx(11);
  let i;
  n[0] !== t ? (i = () => t, n[0] = t, n[1] = i) : i = n[1];
  const [r, s] = Mpx(i),
    o = wto(t),
    a = wto(void 0),
    l = wto(0),
    c = wto(void 0);
  let u;
  n[2] === Symbol.for("react.memo_cache_sentinel") ? (u = S => {
    Object.is(o.current, S) || (l.current = Date.now(), o.current = S, s(S));
  }, n[2] = u) : u = n[2];
  const d = u;
  let h;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    c.current = void 0;
    const S = a.current;
    a.current = void 0, S && d(S.value);
  }, n[3] = h) : h = n[3];
  const p = h;
  let f;
  n[4] !== e ? (f = S => {
    if (c.current !== void 0) {
      a.current = {
        value: S
      };
      return;
    }
    const w = Date.now() - l.current;
    if (w < e) {
      if (Object.is(o.current, S)) return;
      a.current = {
        value: S
      }, c.current = setTimeout(p, e - w);
      return;
    }
    d(S);
  }, n[4] = e, n[5] = f) : f = n[5];
  const g = f;
  let _, b;
  n[6] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => () => {
    c.current !== void 0 && clearTimeout(c.current);
  }, b = [], n[6] = _, n[7] = b) : (_ = n[6], b = n[7]), Ppx(_, b);
  let y;
  return n[8] !== g || n[9] !== r ? (y = [r, g], n[8] = g, n[9] = r, n[10] = y) : y = n[10], y;
}
kd(), zf(), pV_(), E();
var NVb = "fullscreen-conversation";
function Npx({
  agentId: t,
  anchor: e,
  content: n,
  onOpenChange: i,
  open: r
}) {
  return {
    available: !0,
    content: n,
    eventKey: `fullscreen-conversation:${t}`,
    id: NVb,
    presentation: {
      anchor: e,
      autoOpen: !1,
      keepMountedWhileDisplaced: !0,
      openRequest: {
        onRequestChange: i,
        requested: r
      },
      trigger: "external",
      type: "anchored"
    }
  };
}
var fJi = "Working",
  Lpx = 1500;
function Opx(t) {
  if (!t.isAgentGenerating) return null;
  const e = t.agentPeekState.generationId === t.generationId ? t.agentPeekState : void 0;
  return e?.currentStep ?? t.durableCurrentStep ?? e?.label ?? fJi;
}
function Fpx(t) {
  return {
    agentPillLiveLabel: t.liveAgentPeekLabel,
    dynamicIslandLiveLabel: t.subagentTrayStatusLabel ?? t.liveAgentPeekLabel
  };
}
function LVb(t, e, n) {
  if (!t) return null;
  if (t.tool.case === "communicateUpdateToolCall") return t.tool.value.args?.currentStep?.trim() || (t.tool.value.result?.result.case === "success" ? t.tool.value.result.result.value.currentStep.trim() : "") || null;
  const i = DAs(t, {
    callId: e
  });
  return Fvi({
    loading: n,
    vm: i
  }) ?? null;
}
function Bpx(t) {
  switch (t.message.case) {
    case "thinkingDelta":
      return fJi;
    case "textDelta":
      return fJi;
    case "summaryStarted":
    case "summary":
      return "Summarizing";
    case "toolCallStarted":
    case "partialToolCall":
      return LVb(t.message.value.toolCall, t.message.value.callId, !0);
    case "toolCallCompleted":
      return LVb(t.message.value.toolCall, t.message.value.callId, !1);
    case "heartbeat":
    case "stepStarted":
    case "toolRequestsListed":
    case "toolCallDelta":
    case "stepCompleted":
    case "thinkingCompleted":
    case "summaryCompleted":
    case "turnEnded":
    case "tokenDelta":
    case "userMessageAppended":
    case "shellOutputDelta":
    case "postRequestPrompt":
    case "activeBranchChange":
    case "feedbackRequest":
    case "responseComparison":
    case "contextInjectionState":
    case "routedModel":
    case "grokBotNudge":
    case void 0:
      return null;
    default:
      return t.message;
  }
}
function Upx(t, e) {
  let n = t,
    i = null;
  for (const r of e) {
    const s = Bpx(r);
    s !== null && (r.message.case === "toolCallStarted" || r.message.case === "partialToolCall" || r.message.case === "toolCallCompleted") && r.message.value.toolCall?.tool.case === "communicateUpdateToolCall" && (n = s), i = s ?? i;
  }
  return {
    currentStep: n,
    label: n ?? i
  };
}
function jpx(t) {
  const e = MVb(36),
    {
      agentRepositoryService: n,
      composerAgentService: i,
      conversationOpen: r,
      resolvedAgentReference: s
    } = t,
    o = s.header.id,
    a = zu(s.header.status),
    l = zu(s.header.hasUnreadMessages);
  let c;
  e[0] !== s ? (c = {
    agentReference: s,
    statusReactive: s.header.status
  }, e[0] = s, e[1] = c) : c = e[1];
  const u = lFn(c),
    d = s.composerDataHandle.composerId,
    h = zl(s.composerDataHandle, Wpx),
    p = zl(s.composerDataHandle, Hpx);
  let f;
  e[2] !== o || e[3] !== u ? (f = {
    agentId: o,
    isGenerating: u
  }, e[2] = o, e[3] = u, e[4] = f) : f = e[4];
  const g = xpx(f);
  let _;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    generationId: void 0,
    currentStep: null,
    label: null
  }, e[5] = _) : _ = e[5];
  const [b, y] = Dpx(_, Lpx),
    S = zl(s.composerDataHandle, $px);
  let k, w;
  e[6] !== n || e[7] !== r || e[8] !== o || e[9] !== l || e[10] !== a || e[11] !== u ? (k = () => {
    const U = g.current;
    g.current = {
      agentId: o,
      isGenerating: u
    }, !(U.agentId !== o || !U.isGenerating || u || a !== "done" || l || r) && n.markAgentUnread(o).catch(Sr);
  }, w = [n, r, o, l, a, u], e[6] = n, e[7] = r, e[8] = o, e[9] = l, e[10] = a, e[11] = u, e[12] = k, e[13] = w) : (k = e[12], w = e[13]), DVb(k, w);
  let T, I;
  e[14] !== d || e[15] !== i || e[16] !== h || e[17] !== u || e[18] !== y ? (T = () => {
    if (!u) {
      y({
        generationId: h,
        currentStep: null,
        label: null
      });
      return;
    }
    if (y({
      generationId: h,
      currentStep: null,
      label: fJi
    }), !i) return;
    let U = null,
      j = fJi,
      $ = null;
    const H = i.getInteractionUpdatesEvent(d)(W => {
      const z = Upx(U, W);
      U = z.currentStep, z.label && (z.label !== j || z.currentStep !== $) && (j = z.label, $ = z.currentStep, y({
        generationId: h,
        currentStep: z.currentStep,
        label: z.label
      }));
    });
    return () => {
      H.dispose();
    };
  }, I = [d, i, h, u, y], e[14] = d, e[15] = i, e[16] = h, e[17] = u, e[18] = y, e[19] = T, e[20] = I) : (T = e[19], I = e[20]), DVb(T, I);
  let A;
  e[21] !== n || e[22] !== o ? (A = () => {
    n.markAgentRead(o).catch(Sr);
  }, e[21] = n, e[22] = o, e[23] = A) : A = e[23];
  const P = A;
  let M;
  e[24] !== b || e[25] !== p || e[26] !== h || e[27] !== u ? (M = Opx({
    isAgentGenerating: u,
    generationId: h,
    durableCurrentStep: p,
    agentPeekState: b
  }), e[24] = b, e[25] = p, e[26] = h, e[27] = u, e[28] = M) : M = e[28];
  const N = !u && a === "done" && l;
  let O;
  return e[29] !== l || e[30] !== u || e[31] !== S || e[32] !== P || e[33] !== N || e[34] !== M ? (O = {
    hasUnreadMessages: l,
    isAgentGenerating: u,
    lastAiTurnDurationMs: S,
    liveAgentPeekLabel: M,
    markAgentRead: P,
    showUnreadDoneStatusLabel: N
  }, e[29] = l, e[30] = u, e[31] = S, e[32] = P, e[33] = N, e[34] = M, e[35] = O) : O = e[35], O;
}
function $px(t) {
  const e = t?.data.fullConversationHeadersOnly;
  if (e) for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n];
    if (i?.type === qr.AI && i.grouping?.turnDurationMs !== void 0 && i.grouping.turnDurationMs > 0) return i.grouping.turnDurationMs;
  }
}
function Hpx(t) {
  return t?.data.isProject === !0 ? www(t.data.fullConversationHeadersOnly) : void 0;
}
function Wpx(t) {
  return t?.data.chatGenerationUUID;
}
function Gpx({
  conversationOpen: t,
  dynamicIslandActive: e,
  subagentPreviewVisible: n
}) {
  const i = t || n;
  return {
    conversationTrayRequested: i,
    conversationTraySlotVisible: i && e
  };
}
function qpx({
  isProjectRoot: t,
  followupTargetsPaneWorker: e
}) {
  return t && !e;
}
function zpx({
  activeTrayId: t,
  conversationTraySlotVisible: e,
  subagentPreviewVisible: n
}) {
  return e ? t === NVb || n && t === s3c : !1;
}
function Vpx({
  blockingTrayActive: t,
  dynamicIslandActive: e,
  voiceCallBarActive: n
}) {
  return e || t || n;
}
function Kpx({
  dynamicIslandActive: t,
  headerFocusWithin: e
}) {
  return t || e;
}
function Ypx() {
  const t = MVb(6),
    [e, n] = Apx(!1);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
    n(!0);
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = d => {
    d.currentTarget.contains(d.relatedTarget) || n(!1);
  }, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = d => {
    d === null && n(!1);
  }, t[2] = a) : a = t[2];
  const l = a;
  let c;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    onBlur: o,
    onFocus: r,
    ref: l
  }, t[3] = c) : c = t[3];
  let u;
  return t[4] !== e ? (u = {
    focusWithin: e,
    handlers: c
  }, t[4] = e, t[5] = u) : u = t[5], u;
}
E(), Ug(), pu(), kd(), Fb(), v2t(), X2c(), BNs(), Q2c();
import { c as Xpx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Qpx, useState as Zpx } from "./react-runtime/react/esm-index-production.js";
import { jsx as OVb, jsxs as Jpx } from "./react-runtime/react/esm-jsx-runtime-production.js";