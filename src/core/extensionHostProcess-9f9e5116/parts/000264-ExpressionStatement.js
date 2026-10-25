cTt(), (function () {
  const e = c2("module"),
    n = e._load;
  let a = [],
    r = null,
    s = !1;
  global._cursor_onProcessSpawned = function (m) {
    hk.monitorExtensions && (r = m, s = !0, a.forEach(d => {
      try {
        r?.(d);
      } catch (u) {
        console.error("Failed to send queued process spawn event:", u);
      }
    }), a = []), delete global._cursor_onProcessSpawned;
  };
  function o(m) {
    if (s && r) try {
      r(m);
    } catch {} else a.push(m);
  }
  function i(m, d) {
    for (const u of Object.getOwnPropertyNames(m)) if (!(u === "length" || u === "name" || u === "prototype")) try {
      Object.defineProperty(d, u, Object.getOwnPropertyDescriptor(m, u));
    } catch {}
    for (const u of Object.getOwnPropertySymbols(m)) try {
      Object.defineProperty(d, u, Object.getOwnPropertyDescriptor(m, u));
    } catch {}
  }
  function l(m) {
    if (m._vscodePatchedSpawn) return;
    const d = process.pid,
      u = "__cursorSpawnedAtTimeMs",
      p = N => {
        const U = (...B) => {
          let q;
          try {
            const W = new Error().stack;
            if (W) {
              let ee = W.match(/\.cursor(?:-dev|-lab)?\/extensions\/([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+/);
              ee ? q = ee[1] : (ee = W.match(/\/vscode\/extensions\/([a-zA-Z0-9_-]+)\//), ee && (q = "vscode." + ee[1]));
            }
          } catch {}
          if (q && B.length >= 2) {
            let W = -1;
            for (let me = B.length - 1; me >= 0; me--) if (B[me] && typeof B[me] == "object" && !Array.isArray(B[me]) && typeof B[me] != "function") {
              W = me;
              break;
            }
            W === -1 && (W = B.length - (typeof B[B.length - 1] == "function" ? 1 : 0), B.splice(W, 0, {}));
            const ee = B[W],
              re = ee.env || process.env,
              Se = re.CURSOR_SPAWN_CHAIN;
            ee.env = {
              ...re,
              CURSOR_SPAWNED_BY_EXTENSION_ID: q,
              CURSOR_SPAWN_CHAIN: Se ? `${Se}|${q}` : q
            }, B[W] = ee;
          }
          const H = N.apply(m, B);
          if (H && typeof H == "object") try {
            Object.defineProperty(H, u, {
              value: Date.now(),
              enumerable: !1
            });
          } catch {}
          if (H.pid) {
            const W = new Error().stack;
            W && o({
              spawnedPid: H.pid,
              extHostPid: d,
              stackTrace: W
            });
          }
          return H;
        };
        return i(N, U), U;
      },
      _ = m.spawn,
      g = m.spawnSync,
      v = m.exec,
      R = m.execFile,
      E = m.fork;
    m.spawn = p(_), m.spawnSync = p(g), m.fork = p(E);
    const S = p(v),
      C = p(R),
      M = c2("node:util")?.promisify?.custom;
    M && !Object.hasOwn(S, M) && (Object.defineProperty(S, M, {
      value: (...N) => {
        let U, B;
        const q = new Promise((W, ee) => {
            U = W, B = ee;
          }),
          H = S(...N, (W, ee, re) => {
            W !== null ? (W.stdout = ee, W.stderr = re, B(W)) : U({
              stdout: ee,
              stderr: re
            });
          });
        return q.child = H, q;
      },
      enumerable: !1
    }), Object.defineProperty(C, M, {
      value: (...N) => {
        let U, B;
        const q = new Promise((W, ee) => {
            U = W, B = ee;
          }),
          H = C(...N, (W, ee, re) => {
            W !== null ? (W.stdout = ee, W.stderr = re, B(W)) : U({
              stdout: ee,
              stderr: re
            });
          });
        return q.child = H, q;
      },
      enumerable: !1
    })), m.exec = S, m.execFile = C, m._vscodePatchedSpawn = !0;
  }
  e._load = function (m) {
    if (m === "natives") throw new Error('Either the extension or an NPM dependency is using the [unsupported "natives" node module](https://go.microsoft.com/fwlink/?linkid=871887).');
    const d = n.apply(this, arguments);
    return (m === "child_process" || m === "node:child_process") && l(d), d;
  };
})();
var xI = process.exit.bind(process),
  dTt = process.on.bind(process);
function uTt(e) {
  process.exit = function (n) {
    if (e) xI(n);else {
      const a = new Error("An extension called process.exit() and this was prevented.");
      console.warn(a.stack);
    }
  }, process.crash = function () {
    const n = new Error("An extension called process.crash() and this was prevented.");
    console.warn(n.stack);
  }, process.env.ELECTRON_RUN_AS_NODE = "1", process.on = function (n, a) {
    if (n === "uncaughtException") {
      const r = a;
      a = function (...s) {
        try {
          return r.apply(void 0, s);
        } catch {}
      };
    }
    dTt(n, a);
  };
}
var io = function (e) {
  xI();
};
function pTt() {
  const e = d2e(process.env);
  if (e.type === 3) return new Promise((n, a) => {
    const r = s => {
      const o = s[0],
        i = new Fl();
      o.on("message", l => i.fire($.wrap(l.data))), o.on("close", () => {
        io("renderer closed the MessagePort");
      }), o.start(), n({
        onMessage: i.event,
        send: l => o.postMessage(l.buffer)
      });
    };
    process.parentPort.on("message", s => r(s.ports));
  });
  if (e.type === 2) return new Promise((n, a) => {
    let r = null;
    const s = setTimeout(() => {
        io("VSCODE_EXTHOST_IPC_SOCKET timeout");
      }, 6e4),
      o = 108e5,
      i = 3e5,
      l = new CF(() => io("renderer disconnected for too long (1)"), o),
      m = new CF(() => io("renderer disconnected for too long (2)"), i);
    process.on("message", (u, p) => {
      if (u && u.type === "VSCODE_EXTHOST_IPC_SOCKET") {
        p.setNoDelay(!0);
        const _ = $.wrap(Buffer.from(u.initialDataChunk, "base64"));
        let g;
        if (u.skipWebSocketFrames) g = new Pp(p, "extHost-socket");else {
          const v = $.wrap(Buffer.from(u.inflateBytes, "base64"));
          g = new _Ee(new Pp(p, "extHost-socket"), u.permessageDeflate, v, !1);
        }
        r ? (l.cancel(), m.cancel(), r.beginAcceptReconnection(g, _), r.endAcceptReconnection(), r.sendResume()) : (clearTimeout(s), r = new IN({
          socket: g,
          initialChunk: _
        }), r.sendResume(), r.onDidDispose(() => io("renderer disconnected")), n(r), r.onSocketClose(() => {
          l.schedule();
        }));
      }
      if (u && u.type === "VSCODE_EXTHOST_IPC_REDUCE_GRACE_TIME") {
        if (m.isScheduled()) return;
        l.isScheduled() && m.schedule();
      }
    });
    const d = {
      type: "VSCODE_EXTHOST_IPC_READY"
    };
    process.send?.(d);
  });
  {
    const n = e.pipeName;
    return new Promise((a, r) => {
      const s = nB.createConnection(n, () => {
        s.removeListener("error", r);
        const o = new IN({
          socket: new Pp(s, "extHost-renderer")
        });
        o.sendResume(), a(o);
      });
      s.once("error", r), s.on("close", () => {
        io("renderer closed the socket");
      });
    });
  }
}
async function _Tt() {
  const e = await pTt();
  return new class {
    constructor() {
      this._onMessage = new Fl(), this.onMessage = this._onMessage.event, this._terminating = !1, this._protocolListener = e.onMessage(n => {
        AMe(n, 2) ? (this._terminating = !0, this._protocolListener.dispose(), io("received terminate message from renderer")) : this._onMessage.fire(n);
      });
    }
    send(n) {
      this._terminating || e.send(n);
    }
    async drain() {
      if (e.drain) return e.drain();
    }
  }();
}
function TTt(e) {
  return new Promise(n => {
    const a = e.onMessage(r => {
      a.dispose();
      const s = JSON.parse(r.toString()),
        o = s.commit,
        i = Nl.commit;
      if (o && i && o !== i && xI(55), s.parentPid) {
        let l = 0;
        setInterval(function () {
          try {
            process.kill(s.parentPid, 0), l = 0;
          } catch (d) {
            d && d.code === "EPERM" ? (l++, l >= 3 && io(`parent process ${s.parentPid} does not exist anymore (3 x EPERM): ${d.message} (code: ${d.code}) (errno: ${d.errno})`)) : io(`parent process ${s.parentPid} does not exist anymore: ${d.message} (code: ${d.code}) (errno: ${d.errno})`);
          }
        }, 1e3);
        let m;
        try {
          m = c2("native-watchdog"), m.start(s.parentPid);
        } catch (d) {
          On(d);
        }
      }
      e.send(Z6(0)), n({
        protocol: e,
        initData: s
      });
    });
    e.send(Z6(1));
  });
}
async function gTt() {
  const e = [];
  process.on("unhandledRejection", (l, m) => {
    e.push(m), setTimeout(() => {
      const d = e.indexOf(m);
      d >= 0 && m.catch(u => {
        e.splice(d, 1), qt(u) || (console.warn(`rejected promise not handled within 1 second: ${u}`), u && u.stack && console.warn(`stack trace: ${u.stack}`), l && On(l));
      });
    }, 1e3);
  }), process.on("rejectionHandled", l => {
    const m = e.indexOf(l);
    m >= 0 && e.splice(m, 1);
  }), process.on("uncaughtException", function (l) {
    Yke(l) || On(l);
  }), ia("code/extHost/willConnectToRenderer");
  const n = await _Tt();
  ia("code/extHost/didConnectToRenderer");
  const a = await TTt(n);
  ia("code/extHost/didWaitForInitData");
  const {
    initData: r
  } = a;
  uTt(!!r.environment.extensionTestsLocationURI), r.environment.useHostProxy = hk.useHostProxy !== void 0 ? hk.useHostProxy !== "false" : void 0, r.environment.skipWorkspaceStorageLock = fe(hk.skipWorkspaceStorageLock, !1);
  const s = new class {
    constructor() {
      this.pid = process.pid;
    }
    exit(m) {
      xI(m);
    }
    fsExists(m) {
      return Pn.exists(m);
    }
    fsRealpath(m) {
      return vN(m);
    }
  }();
  let o = null;
  r.remote.authority && hk.transformURIs && (o = m2e(r.remote.authority));
  const i = new i2e(a.protocol, r, s, o);
  io = l => i.terminate(l);
}
gTt().catch(e => console.log(e));