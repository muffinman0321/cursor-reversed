var EV = (e => (e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 4] = "Right", e[e.Full = 7] = "Full", e))(EV || {}),
  pD = class {
    constructor(e, n) {
      this._findMatchBrand = void 0, this.range = e, this.matches = n;
    }
  },
  vGe = class {
    constructor(e, n, a) {
      this.regex = e, this.wordSeparators = n, this.simpleSearch = a;
    }
  },
  hGe = class {
    constructor(e, n, a) {
      this.reverseEdits = e, this.changes = n, this.trimAutoWhitespaceLineNumbers = a;
    }
  },
  RV = class {
    constructor(e, n, a, r) {
      this.searchString = e, this.isRegex = n, this.matchCase = a, this.wordSeparators = r;
    }
    parseSearchRequest() {
      if (this.searchString === "") return null;
      let e;
      this.isRegex ? e = SV(this.searchString) : e = this.searchString.indexOf(`
`) >= 0;
      let n = null;
      try {
        n = BB(this.searchString, this.isRegex, {
          matchCase: this.matchCase,
          wholeWord: !1,
          multiline: e,
          global: !0,
          unicode: !0
        });
      } catch {
        return null;
      }
      if (!n) return null;
      let a = !this.isRegex && !e;
      return a && this.searchString.toLowerCase() !== this.searchString.toUpperCase() && (a = this.matchCase), new vGe(n, this.wordSeparators ? kGe(this.wordSeparators, []) : null, a ? this.searchString : null);
    }
  };
function SV(e) {
  if (!e || e.length === 0) return !1;
  for (let n = 0, a = e.length; n < a; n++) {
    const r = e.charCodeAt(n);
    if (r === te.LineFeed) return !0;
    if (r === te.Backslash) {
      if (n++, n >= a) break;
      const s = e.charCodeAt(n);
      if (s === te.n || s === te.r || s === te.W) return !0;
    }
    if (r === te.OpenSquareBracket && n + 5 < a && e.charCodeAt(n + 1) === te.Backslash) {
      const s = e.charCodeAt(n + 2);
      if ((s === te.s || s === te.S || s === te.d || s === te.D) && e.charCodeAt(n + 3) === te.Backslash) {
        const o = e.charCodeAt(n + 4);
        if ((s === te.s && o === te.S || s === te.S && o === te.s || s === te.d && o === te.D || s === te.D && o === te.d) && e.charCodeAt(n + 5) === te.CloseSquareBracket) return !0;
      }
    }
  }
  return !1;
}
function yV(e, n, a) {
  if (!a) return new pD(e, null);
  const r = [];
  for (let s = 0, o = n.length; s < o; s++) r[s] = n[s];
  return new pD(e, r);
}
function fGe(e, n, a, r, s) {
  if (r === 0) return !0;
  const o = n.charCodeAt(r - 1);
  if (e.get(o) !== 0 || o === te.CarriageReturn || o === te.LineFeed) return !0;
  if (s > 0) {
    const i = n.charCodeAt(r);
    if (e.get(i) !== 0) return !0;
  }
  return !1;
}
function EGe(e, n, a, r, s) {
  if (r + s === a) return !0;
  const o = n.charCodeAt(r + s);
  if (e.get(o) !== 0 || o === te.CarriageReturn || o === te.LineFeed) return !0;
  if (s > 0) {
    const i = n.charCodeAt(r + s - 1);
    if (e.get(i) !== 0) return !0;
  }
  return !1;
}
function CV(e, n, a, r, s) {
  return fGe(e, n, a, r, s) && EGe(e, n, a, r, s);
}
var RGe = class {
  constructor(e, n) {
    this._wordSeparators = e, this._searchRegex = n, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
  }
  reset(e) {
    this._searchRegex.lastIndex = e, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
  }
  next(e) {
    const n = e.length;
    let a;
    do {
      if (this._prevMatchStartIndex + this._prevMatchLength === n || (a = this._searchRegex.exec(e), !a)) return null;
      const r = a.index,
        s = a[0].length;
      if (r === this._prevMatchStartIndex && s === this._prevMatchLength) {
        if (s === 0) {
          WB(e, n, this._searchRegex.lastIndex) > 65535 ? this._searchRegex.lastIndex += 2 : this._searchRegex.lastIndex += 1;
          continue;
        }
        return null;
      }
      if (this._prevMatchStartIndex = r, this._prevMatchLength = s, !this._wordSeparators || CV(this._wordSeparators, e, n, r, s)) return a;
    } while (a);
    return null;
  }
};
T();
var IV = _e("IUriIdentityService");
T(), T();
function AV(e) {
  return e.scheme !== ue.file && e.scheme !== ue.vscodeRemote;
}
function SGe(e) {
  if (e.folders.length) return e.folders.every(n => AV(n.uri)) ? e.folders[0].uri : void 0;
  if (e.configuration && AV(e.configuration)) return e.configuration;
}
function yGe(e) {
  return SGe(e)?.scheme;
}
T(), T();
var _D = _e("environmentService"),
  CGe = _D,
  NV = _D;
T(), T(), T();
var TD = _e("remoteSocketFactoryService"),
  MV = "RemoteSocketFactoryMissing";
T();
function OV(e) {
  if (!e) return;
  const n = e.split("+");
  if (n.length < 2) return;
  const a = n[0];
  if (!a || a !== "background-composer") return;
  const r = n[1];
  if (r) return r;
}
T();
var PV = "CursorSocketTransient",
  IGe = 30 * 1e3,
  AGe = 30 * 1e3,
  NGe = 5 * 1e3,
  MGe = 2,
  OGe = 45 * 1e3,
  PGe = 300 * 1e3;
function ar(e) {
  if (e instanceof Error) return e.stack || e.message;
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
function gD(e) {
  switch (e) {
    case 1:
      return "Management";
    case 2:
      return "ExtensionHost";
    case 3:
      return "Tunnel";
  }
}
var bGe = "Unknown reconnection token (never seen)",
  DGe = "Unknown reconnection token (seen before)";
function kD(e) {
  return e instanceof Error && /^\[(internal|unknown)\](?:\s|$)/i.test(e.message);
}
var UGe = new Set(["ETIMEDOUT", "ENETUNREACH", "ENETDOWN", "EHOSTUNREACH", "ECONNREFUSED", "ECONNRESET", "ENOTFOUND", "EAI_AGAIN"]);
function wGe(e) {
  if (ws.isTemporarilyNotAvailable(e) || kD(e) || qt(e)) return !0;
  const {
    code: n,
    _code: a
  } = e ?? {};
  return a === ts.TemporarilyNotAvailable || n === ts.TemporarilyNotAvailable || n === MV || n === PV || typeof n == "string" && UGe.has(n);
}
function bV(e) {
  const n = fD(e);
  if (n?.startsWith("Unknown reconnection token (")) return n;
  const a = e?.message;
  if (typeof a == "string" && a.startsWith("No socket factory found for ")) return "Cursor could not initialize the connection to this workspace";
  if (ws.isNotAvailable(e)) return "The workspace is unavailable";
  if (ws.isTemporarilyNotAvailable(e) || kD(e)) return "The workspace is temporarily unavailable";
  if (ws.isNoResolverFound(e)) return "Cursor could not find a connection provider for this workspace";
  if (ws.isInvalidAuthority(e)) return "The workspace address is invalid";
  const r = e?.code;
  return r === "ETIMEDOUT" ? "The workspace did not respond in time" : r === "ENETUNREACH" ? "Cursor could not reach the workspace" : r === "ECONNREFUSED" ? "The workspace refused the connection" : r === "ECONNRESET" ? "The workspace connection was interrupted" : "Cursor could not connect to this workspace";
}
var vD = class {
  get didTimeout() {
    return this._state === "timedout";
  }
  constructor(e) {
    this._state = "pending", this._disposables = new ke(), {
      promise: this.promise,
      resolve: this._resolvePromise,
      reject: this._rejectPromise
    } = Dh(), e.isCancellationRequested ? this._timeout() : this._disposables.add(e.onCancellationRequested(() => this._timeout()));
  }
  registerDisposable(e) {
    this._state === "pending" ? this._disposables.add(e) : e.dispose();
  }
  _timeout() {
    this._state === "pending" && (this._disposables.dispose(), this._state = "timedout", this._rejectPromise(this._createTimeoutError()));
  }
  _createTimeoutError() {
    const e = new Error("Time limit reached");
    return e.code = "ETIMEDOUT", e.syscall = "connect", e;
  }
  resolve(e) {
    this._state === "pending" && (this._disposables.dispose(), this._state = "resolved", this._resolvePromise(e));
  }
  reject(e) {
    this._state === "pending" && (this._disposables.dispose(), this._state = "rejected", this._rejectPromise(e));
  }
};
function LGe(e, n) {
  const a = new vD(n);
  return a.registerDisposable(e.onControlMessage(r => {
    const s = JSON.parse(r.toString()),
      o = QGe(s);
    o ? a.reject(o) : a.resolve(s);
  })), a.promise;
}
async function GGe(e, n) {
  const a = new on(n),
    r = So(() => a.cancel(), 1e4);
  try {
    return await LGe(e, a.token);
  } finally {
    r.dispose(), a.dispose();
  }
}
function xGe(e, n) {
  const a = n ? `${e}/reconnect` : e;
  return n && (pN(`code/willCreateSocket/${a}`), pN(`code/didCreateSocketOK/${a}`), pN(`code/didCreateSocketError/${a}`)), ia(`code/willCreateSocket/${a}`), {
    ok: () => ia(`code/didCreateSocketOK/${a}`),
    error: () => ia(`code/didCreateSocketError/${a}`)
  };
}
function BGe(e, n, a, r, s, o, i, l, m) {
  const d = new vD(l),
    u = Rr.create(!1);
  e.info(`Creating a socket (${i})...`);
  const p = xGe(o, m);
  return n.connect(a, r, s, i).then(_ => {
    d.didTimeout ? (p.error(), e.info(`Creating a socket (${i}) finished after ${u.elapsed()} ms, but this is too late and has timed out already.`), _?.dispose()) : (p.ok(), e.info(`Creating a socket (${i}) was successful after ${u.elapsed()} ms.`), d.resolve(_));
  }, _ => {
    p.error(), e.info(`Creating a socket (${i}) returned an error after ${u.elapsed()} ms.`), e.error(`[createSocket] ${ar(_)}`), d.reject(_);
  }), d.promise;
}
function a1(e, n) {
  const a = new vD(n);
  return e.then(r => {
    a.didTimeout || a.resolve(r);
  }, r => {
    a.didTimeout || a.reject(r);
  }), a.promise;
}
async function FGe(e, n, a, r) {
  const s = BV(e, n);
  e.logService.trace(`${s} 1/6. invoking socketFactory.connect().`);
  let o;
  try {
    o = await BGe(e.logService, e.remoteSocketFactoryService, e.connectTo, Oh.getServerRootPath(), `reconnectionToken=${e.reconnectionToken}&reconnection=${e.reconnectionProtocol ? "true" : "false"}`, gD(n), `renderer-${gD(n)}-${e.reconnectionToken}`, r, !!e.reconnectionProtocol);
  } catch (u) {
    throw e.logService.error(`${s} socketFactory.connect() failed or timed out. Error: ${ar(u)}`), u;
  }
  e.logService.trace(`${s} 2/6. socketFactory.connect() was successful.`);
  let i, l;
  e.reconnectionProtocol ? (e.reconnectionProtocol.beginAcceptReconnection(o, null), i = e.reconnectionProtocol, l = !1) : (i = new IN({
    socket: o
  }), l = !0), e.logService.trace(`${s} 3/6. sending AuthRequest control message.`);
  const m = await a1(e.signService.createNewMessage(qn()), r),
    d = {
      type: "auth",
      auth: e.connectionToken || "00000000000000000000",
      data: m.data
    };
  i.sendControl($.fromString(JSON.stringify(d)));
  try {
    const u = await GGe(i, r);
    if (u.type !== "sign" || typeof u.data != "string") {
      const v = new Error("Unexpected handshake message");
      throw v.code = "VSCODE_CONNECTION_ERROR", v;
    }
    if (e.logService.trace(`${s} 4/6. received SignRequest control message.`), !(await a1(e.signService.validate(m, u.signedData), r))) {
      const v = new Error("Refused to connect to unsupported server");
      throw v.code = "VSCODE_CONNECTION_ERROR", v;
    }
    const _ = await a1(e.signService.sign(u.data), r),
      g = {
        type: "connectionType",
        commit: e.commit,
        signedData: _,
        desiredConnectionType: n
      };
    return a && (g.args = a), e.logService.trace(`${s} 5/6. sending ConnectionTypeRequest control message.`), i.sendControl($.fromString(JSON.stringify(g))), {
      protocol: i,
      ownsProtocol: l
    };
  } catch (u) {
    throw u && u.code === "ETIMEDOUT" && (e.logService.error(`${s} the handshake timed out. Error:`), e.logService.error(u)), u && u.code === "VSCODE_CONNECTION_ERROR" && (e.logService.error(`${s} received error control message when negotiating connection. Error:`), e.logService.error(u)), l && xV(i), u;
  }
}
async function qGe(e, n, a) {
  const r = Date.now(),
    s = BV(e, 3),
    {
      protocol: o
    } = await FGe(e, 3, n, a);
  return e.logService.trace(`${s} 6/6. handshake finished, connection is up and running after ${nxe(r)}!`), o;
}
async function DV(e, n, a, r = Cn.None) {
  const s = e.addressProvider.getAddress(),
    {
      connectTo: o,
      connectionToken: i
    } = r === Cn.None ? await s : await a1(s, r);
  return {
    commit: e.commit,
    quality: e.quality,
    connectTo: o,
    connectionToken: i,
    reconnectionToken: n,
    reconnectionProtocol: a,
    remoteSocketFactoryService: e.remoteSocketFactoryService,
    signService: e.signService,
    logService: e.logService
  };
}
function hD(e) {
  return ws.isNotAvailable(e);
}
function HGe(e) {
  if (hD(e)) return "authorityUnavailable";
  const n = fD(e);
  return n === bGe || n === DGe ? "serverStateLost" : "other";
}
var VGe = 8,
  WGe = VGe,
  KGe = 180 * 1e3;
function UV(e) {
  return e.attempts >= WGe || e.elapsedMs >= KGe;
}
var wV = 3;
function $Ge(e, n) {
  if (e !== 1) return !1;
  const a = fD(n);
  return a !== void 0 && a.startsWith("Unauthorized client refused");
}
async function LV(e, n, a) {
  const r = await DV(e, qn(), null);
  return await qGe(r, {
    host: n,
    port: a
  }, Cn.None);
}
function zGe(e) {
  return Ro(n => new Promise(a => {
    const r = setTimeout(() => {
      s?.dispose(), a();
    }, e * 1e3);
    let s;
    s = n.onCancellationRequested(() => {
      clearTimeout(r), s?.dispose(), a();
    });
  }));
}