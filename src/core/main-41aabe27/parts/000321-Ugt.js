function Ugt(e) {
  const t = ql(e);
  return R4e[t.toLowerCase()];
}
var xgt,
  R4e,
  Fgt = g({
    "mime.js"() {
      "use strict";

      p(), be(), xgt = Object.freeze({
        text: "text/plain",
        binary: "application/octet-stream",
        unknown: "application/unknown",
        markdown: "text/markdown",
        latex: "text/latex",
        uriList: "text/uri-list",
        html: "text/html"
      }), R4e = {
        ".aac": "audio/x-aac",
        ".avi": "video/x-msvideo",
        ".bmp": "image/bmp",
        ".flv": "video/x-flv",
        ".gif": "image/gif",
        ".ico": "image/x-icon",
        ".jpe": "image/jpg",
        ".jpeg": "image/jpg",
        ".jpg": "image/jpg",
        ".m1v": "video/mpeg",
        ".m2a": "audio/mpeg",
        ".m2v": "video/mpeg",
        ".m3a": "audio/mpeg",
        ".mid": "audio/midi",
        ".midi": "audio/midi",
        ".mk3d": "video/x-matroska",
        ".mks": "video/x-matroska",
        ".mkv": "video/x-matroska",
        ".mov": "video/quicktime",
        ".movie": "video/x-sgi-movie",
        ".mp2": "audio/mpeg",
        ".mp2a": "audio/mpeg",
        ".mp3": "audio/mpeg",
        ".mp4": "video/mp4",
        ".mp4a": "audio/mp4",
        ".mp4v": "video/mp4",
        ".mpe": "video/mpeg",
        ".mpeg": "video/mpeg",
        ".mpg": "video/mpeg",
        ".mpg4": "video/mp4",
        ".mpga": "audio/mpeg",
        ".oga": "audio/ogg",
        ".ogg": "audio/ogg",
        ".opus": "audio/opus",
        ".ogv": "video/ogg",
        ".pdf": "application/pdf",
        ".png": "image/png",
        ".psd": "image/vnd.adobe.photoshop",
        ".qt": "video/quicktime",
        ".spx": "audio/ogg",
        ".tga": "image/x-tga",
        ".tif": "image/tiff",
        ".tiff": "image/tiff",
        ".wav": "audio/x-wav",
        ".webm": "video/webm",
        ".webp": "image/webp",
        ".wma": "audio/x-ms-wma",
        ".wmv": "video/x-ms-wmv",
        ".woff": "application/font-woff"
      };
    }
  });
function Wgt(e, t) {
  const n = {
      status: 200,
      headers: {
        "Accept-Ranges": "bytes",
        "Content-Length": String(t)
      },
      span: t > 0 ? {
        start: 0,
        end: t - 1
      } : void 0
    },
    r = e ? /^bytes=(\d*)-(\d*)$/i.exec(e.trim()) : null;
  if (!r || r[1] === "" && r[2] === "") return n;
  let s, i;
  if (r[1] === "") {
    const a = Number(r[2]);
    if (a === 0) return C4e(t);
    s = Math.max(0, t - a), i = t - 1;
  } else {
    s = Number(r[1]);
    const a = r[2] === "" ? 1 / 0 : Number(r[2]);
    if (a < s) return n;
    i = Math.min(a, t - 1);
  }
  return s >= t ? C4e(t) : {
    status: 206,
    headers: {
      "Accept-Ranges": "bytes",
      "Content-Length": String(i - s + 1),
      "Content-Range": `bytes ${s}-${i}/${t}`
    },
    span: {
      start: s,
      end: i
    }
  };
}
function C4e(e) {
  return {
    status: 416,
    headers: {
      "Accept-Ranges": "bytes",
      "Content-Range": `bytes */${e}`
    },
    span: void 0
  };
}
var Bgt = g({
    "protocolMainRange.js"() {
      "use strict";

      p();
    }
  }),
  I4e,
  Ggt = g({
    "protocolMainRoots.js"() {
      "use strict";

      p(), Er(), j(), be(), _c(), I4e = class {
        constructor(e, t) {
          this.ignorePathCasing = e, this.realpath = t, this.realRoots = new Map(), this.roots = Sa.forPaths(e);
        }
        add(e) {
          const t = ln(e);
          return this.roots.get(t) ? Y.None : (this.roots.set(t, !0), ge(() => {
            this.roots.delete(t), this.realRoots.delete(t);
          }));
        }
        contains(e) {
          if (this.roots.findSubstr(e)) return !0;
          for (const [t] of this.roots) {
            const n = this.realRootOf(t);
            if (n !== void 0 && Di(e, n, this.ignorePathCasing)) return !0;
          }
          return !1;
        }
        realRootOf(e) {
          let t = this.realRoots.get(e);
          if (t === void 0) {
            try {
              t = this.realpath(e);
            } catch {
              return;
            }
            this.realRoots.set(e, t);
          }
          return t;
        }
      };
    }
  });
import { session as Vgt } from "electron";
import { existsSync as $gt, realpathSync as A4e } from "fs";
import { open as jgt } from "fs/promises";
import { Readable as Hgt } from "stream";
function qgt(e) {
  return M4e[ql(e).toLowerCase()] || Ugt(e) || "application/octet-stream";
}
async function Kgt(e, t) {
  const n = await jgt(e, "r");
  let r = !1;
  try {
    const s = Wgt(t, (await n.stat()).size);
    if (!s.span) return {
      reply: s,
      body: null
    };
    const i = s.span.end - s.span.start + 1;
    if (i > m4) {
      const l = n.createReadStream({
        start: s.span.start,
        end: s.span.end,
        highWaterMark: m4
      });
      return r = !0, {
        reply: s,
        body: Hgt.toWeb(l)
      };
    }
    const a = Buffer.allocUnsafe(i),
      {
        bytesRead: o
      } = await n.read(a, 0, i, s.span.start);
    if (o !== i) throw new Error(`Short read: ${o} of ${i} bytes`);
    return {
      reply: s,
      body: a
    };
  } finally {
    r || (await n.close());
  }
}
var M4e,
  m4,
  Gb,
  zgt = g({
    "protocolMainService.js"() {
      "use strict";

      p(), j(), Fgt(), $e(), be(), oe(), Se(), Bn(), gr(), ot(), Gr(), te(), __e(), Bgt(), Ggt(), Ws(), M4e = {
        ".js": "text/javascript; charset=utf-8",
        ".mjs": "text/javascript; charset=utf-8",
        ".cjs": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".htm": "text/html; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".map": "application/json; charset=utf-8",
        ".wasm": "application/wasm",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".gif": "image/gif",
        ".webp": "image/webp",
        ".avif": "image/avif",
        ".bmp": "image/bmp",
        ".woff": "font/woff",
        ".woff2": "font/woff2",
        ".ttf": "font/ttf",
        ".otf": "font/otf",
        ".mp4": "video/mp4",
        ".m4v": "video/mp4",
        ".txt": "text/plain; charset=utf-8"
      }, m4 = 1024 * 1024, Gb = class extends Y {
        constructor(e, t, n, r) {
          super(), this.environmentService = e, this.logService = n, this.configurationService = r, this.validRoots = new I4e(!Be, A4e), this.validExtensions = new Set([".svg", ".png", ".jpg", ".jpeg", ".gif", ".bmp", ".webp", ".mp4", ".otf", ".ttf", ".avif", ".ico", ".webm", ".m4v", ".aac", ".mp3", ".oga", ".ogg", ".opus", ".wav"]), this.addValidFileRoot(e.appRoot), this.addValidFileRoot(e.extensionsPath), this.addValidFileRoot(t.defaultProfile.globalStorageHome.with({
            scheme: $.file
          }).fsPath), this.addValidFileRoot(e.workspaceStorageHome.with({
            scheme: $.file
          }).fsPath), this.environmentService.isBuilt || (this._register(this.addValidFileRoot(L(e.appRoot, "..", "packages"))), this._register(this.addValidFileRoot(L(e.appRoot, "..", "node_modules")))), this.handleProtocols();
        }
        handleProtocols() {
          const {
            defaultSession: e
          } = Vgt;
          e.protocol.handle($.vscodeFileResource, t => this.handleResourceRequest(t)), this._register(ytt(this.configurationService, this.logService)), e.protocol.registerBufferProtocol($.cursorRpcDevtools, (t, n) => this.handleRpcDevtoolsRequest(t, n)), e.protocol.interceptFileProtocol($.file, (t, n) => this.handleFileRequest(t, n)), this._register(ge(() => {
            e.protocol.unhandle($.vscodeFileResource), e.protocol.unregisterProtocol($.cursorRpcDevtools), e.protocol.uninterceptProtocol($.file);
          }));
        }
        addValidFileRoot(e) {
          return this.validRoots.add(e);
        }
        handleRpcDevtoolsRequest(e, t) {
          wtt(e, t);
        }
        handleFileRequest(e, t) {
          const n = F.parse(e.url);
          return this.logService.error(`Refused to load resource ${n.fsPath} from ${$.file}: protocol (original URL: ${e.url})`), t({
            error: -3
          });
        }
        async handleResourceRequest(e) {
          const t = this.requestToNormalizedFilePath(e.url);
          let n = t;
          try {
            $gt(t) && (n = A4e(t));
          } catch {
            n = t;
          }
          const r = kt(n);
          let s;
          if (this.environmentService.crossOriginIsolated && (r === "workbench.html" || r === "workbench-dev.html" ? s = tp.CoopAndCoep : s = tp.getHeadersFromQuery(e.url)), this.environmentService.isBuilt || (s = {
            ...s,
            ...HF
          }), (r === "workbench.html" || r === "workbench-dev.html") && (s = {
            ...s,
            ...qF
          }), !this.validExtensions.has(ql(n).toLowerCase()) && !this.validRoots.contains(n)) return this.logService.error(`${$.vscodeFileResource}: Refused to load resource ${n} from ${$.vscodeFileResource}: protocol (original URL: ${e.url})`), new Response(null, {
            status: 403
          });
          try {
            const {
              reply: i,
              body: a
            } = await Kgt(n, e.headers.get("range"));
            return new Response(a, {
              status: i.status,
              headers: {
                "Content-Type": qgt(n),
                ...s,
                ...i.headers
              }
            });
          } catch {
            return this.logService.error(`${$.vscodeFileResource}: Failed to read ${n} from ${$.vscodeFileResource}: protocol (original URL: ${e.url})`), new Response(null, {
              status: 404
            });
          }
        }
        requestToNormalizedFilePath(e) {
          const t = F.parse(e),
            n = Yt.uriToFileUri(t);
          return ln(n.fsPath);
        }
        createIPCObjectUrl() {
          let e;
          const t = F.from({
              scheme: "vscode",
              path: St()
            }),
            n = t.toString(),
            r = async () => e;
          return ke.handle(n, r), this.logService.trace(`IPC Object URL: Registered new channel ${n}.`), {
            resource: t,
            update: s => e = s,
            dispose: () => {
              this.logService.trace(`IPC Object URL: Removed channel ${n}.`), ke.removeHandler(n);
            }
          };
        }
      }, Gb = W([w(0, Ds), w(1, Fs), w(2, Z), w(3, lt)], Gb);
    }
  }),
  Ygt,
  y_,
  yi,
  Jgt = g({
    "remoteAuthorityResolver.js"() {
      "use strict";

      p(), Ge(), ne(), Ygt = Q("remoteAuthorityResolverService"), y_ = (e => (e.Unknown = "Unknown", e.NotAvailable = "NotAvailable", e.TemporarilyNotAvailable = "TemporarilyNotAvailable", e.NoResolverFound = "NoResolverFound", e.InvalidAuthority = "InvalidAuthority", e))(y_ || {}), yi = class Ll extends bi {
        static isNotAvailable(t) {
          return t instanceof Ll && t._code === "NotAvailable";
        }
        static isTemporarilyNotAvailable(t) {
          return t instanceof Ll && t._code === "TemporarilyNotAvailable";
        }
        static isNoResolverFound(t) {
          return t instanceof Ll && t._code === "NoResolverFound";
        }
        static isInvalidAuthority(t) {
          return t instanceof Ll && t._code === "InvalidAuthority";
        }
        static isHandled(t) {
          return t instanceof Ll && t.isHandled;
        }
        constructor(t, n = "Unknown", r) {
          super(t), this._message = t, this._code = n, this._detail = r, this.isHandled = n === "NotAvailable" && r === !0, Object.setPrototypeOf(this, Ll.prototype);
        }
      };
    }
  }),
  Vb,
  p4,
  P4e = g({
    "remoteSocketFactoryService.js"() {
      "use strict";

      p(), j(), ne(), Vb = Q("remoteSocketFactoryService"), p4 = "RemoteSocketFactoryMissing";
    }
  }),
  h4,
  Xgt = g({
    "cursorSocketCloseError.js"() {
      "use strict";

      p(), h4 = "CursorSocketTransient";
    }
  });
function cs(e) {
  if (e instanceof Error) return e.stack || e.message;
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
function g4(e) {
  switch (e) {
    case 1:
      return "Management";
    case 2:
      return "ExtensionHost";
    case 3:
      return "Tunnel";
  }
}
function f4(e) {
  return e instanceof Error && /^\[(internal|unknown)\](?:\s|$)/i.test(e.message);
}
function Qgt(e) {
  if (yi.isTemporarilyNotAvailable(e) || f4(e) || us(e)) return !0;
  const {
    code: t,
    _code: n
  } = e ?? {};
  return n === y_.TemporarilyNotAvailable || t === y_.TemporarilyNotAvailable || t === p4 || t === h4 || typeof t == "string" && H4e.has(t);
}
function N4e(e) {
  const t = v4(e);
  if (t?.startsWith("Unknown reconnection token (")) return t;
  const n = e?.message;
  if (typeof n == "string" && n.startsWith("No socket factory found for ")) return "Cursor could not initialize the connection to this workspace";
  if (yi.isNotAvailable(e)) return "The workspace is unavailable";
  if (yi.isTemporarilyNotAvailable(e) || f4(e)) return "The workspace is temporarily unavailable";
  if (yi.isNoResolverFound(e)) return "Cursor could not find a connection provider for this workspace";
  if (yi.isInvalidAuthority(e)) return "The workspace address is invalid";
  const r = e?.code;
  return r === "ETIMEDOUT" ? "The workspace did not respond in time" : r === "ENETUNREACH" ? "Cursor could not reach the workspace" : r === "ECONNREFUSED" ? "The workspace refused the connection" : r === "ECONNRESET" ? "The workspace connection was interrupted" : "Cursor could not connect to this workspace";
}
function Zgt(e, t) {
  const n = new jb(t);
  return n.registerDisposable(e.onControlMessage(r => {
    const s = JSON.parse(r.toString()),
      i = lft(s);
    i ? n.reject(i) : n.resolve(s);
  })), n.promise;
}
async function eft(e, t) {
  const n = new pr(t),
    r = Wn(() => n.cancel(), 1e4);
  try {
    return await Zgt(e, n.token);
  } finally {
    r.dispose(), n.dispose();
  }
}
function tft(e, t) {
  const n = t ? `${e}/reconnect` : e;
  return t && (Kv(`code/willCreateSocket/${n}`), Kv(`code/didCreateSocketOK/${n}`), Kv(`code/didCreateSocketError/${n}`)), Pt(`code/willCreateSocket/${n}`), {
    ok: () => Pt(`code/didCreateSocketOK/${n}`),
    error: () => Pt(`code/didCreateSocketError/${n}`)
  };
}
function nft(e, t, n, r, s, i, a, o, l) {
  const d = new jb(o),
    u = Ri.create(!1);
  e.info(`Creating a socket (${a})...`);
  const m = tft(i, l);
  return t.connect(n, r, s, a).then(f => {
    d.didTimeout ? (m.error(), e.info(`Creating a socket (${a}) finished after ${u.elapsed()} ms, but this is too late and has timed out already.`), f?.dispose()) : (m.ok(), e.info(`Creating a socket (${a}) was successful after ${u.elapsed()} ms.`), d.resolve(f));
  }, f => {
    m.error(), e.info(`Creating a socket (${a}) returned an error after ${u.elapsed()} ms.`), e.error(`[createSocket] ${cs(f)}`), d.reject(f);
  }), d.promise;
}
function $b(e, t) {
  const n = new jb(t);
  return e.then(r => {
    n.didTimeout || n.resolve(r);
  }, r => {
    n.didTimeout || n.reject(r);
  }), n.promise;
}
async function rft(e, t, n, r) {
  const s = U4e(e, t);
  e.logService.trace(`${s} 1/6. invoking socketFactory.connect().`);
  let i;
  try {
    i = await nft(e.logService, e.remoteSocketFactoryService, e.connectTo, XR.getServerRootPath(), `reconnectionToken=${e.reconnectionToken}&reconnection=${e.reconnectionProtocol ? "true" : "false"}`, g4(t), `renderer-${g4(t)}-${e.reconnectionToken}`, r, !!e.reconnectionProtocol);
  } catch (u) {
    throw e.logService.error(`${s} socketFactory.connect() failed or timed out. Error: ${cs(u)}`), u;
  }
  e.logService.trace(`${s} 2/6. socketFactory.connect() was successful.`);
  let a, o;
  e.reconnectionProtocol ? (e.reconnectionProtocol.beginAcceptReconnection(i, null), a = e.reconnectionProtocol, o = !1) : (a = new k6({
    socket: i
  }), o = !0), e.logService.trace(`${s} 3/6. sending AuthRequest control message.`);
  const l = await $b(e.signService.createNewMessage(St()), r),
    d = {
      type: "auth",
      auth: e.connectionToken || "00000000000000000000",
      data: l.data
    };
  a.sendControl(ie.fromString(JSON.stringify(d)));
  try {
    const u = await eft(a, r);
    if (u.type !== "sign" || typeof u.data != "string") {
      const T = new Error("Unexpected handshake message");
      throw T.code = "VSCODE_CONNECTION_ERROR", T;
    }
    if (e.logService.trace(`${s} 4/6. received SignRequest control message.`), !(await $b(e.signService.validate(l, u.signedData), r))) {
      const T = new Error("Refused to connect to unsupported server");
      throw T.code = "VSCODE_CONNECTION_ERROR", T;
    }
    const f = await $b(e.signService.sign(u.data), r),
      v = {
        type: "connectionType",
        commit: e.commit,
        signedData: f,
        desiredConnectionType: t
      };
    return n && (v.args = n), e.logService.trace(`${s} 5/6. sending ConnectionTypeRequest control message.`), a.sendControl(ie.fromString(JSON.stringify(v))), {
      protocol: a,
      ownsProtocol: o
    };
  } catch (u) {
    throw u && u.code === "ETIMEDOUT" && (e.logService.error(`${s} the handshake timed out. Error:`), e.logService.error(u)), u && u.code === "VSCODE_CONNECTION_ERROR" && (e.logService.error(`${s} received error control message when negotiating connection. Error:`), e.logService.error(u)), o && L4e(a), u;
  }
}
async function sft(e, t, n) {
  const r = Date.now(),
    s = U4e(e, 3),
    {
      protocol: i
    } = await rft(e, 3, t, n);
  return e.logService.trace(`${s} 6/6. handshake finished, connection is up and running after ${mft(r)}!`), i;
}
async function D4e(e, t, n, r = Ae.None) {
  const s = e.addressProvider.getAddress(),
    {
      connectTo: i,
      connectionToken: a
    } = r === Ae.None ? await s : await $b(s, r);
  return {
    commit: e.commit,
    quality: e.quality,
    connectTo: i,
    connectionToken: a,
    reconnectionToken: t,
    reconnectionProtocol: n,
    remoteSocketFactoryService: e.remoteSocketFactoryService,
    signService: e.signService,
    logService: e.logService
  };
}
function _4(e) {
  return yi.isNotAvailable(e);
}
function ift(e) {
  if (_4(e)) return "authorityUnavailable";
  const t = v4(e);
  return t === $4e || t === j4e ? "serverStateLost" : "other";
}
function O4e(e) {
  return e.attempts >= K4e || e.elapsedMs >= z4e;
}
function aft(e, t) {
  if (e !== 1) return !1;
  const n = v4(t);
  return n !== void 0 && n.startsWith("Unauthorized client refused");
}
async function oft(e, t, n) {
  const r = await D4e(e, St(), null);
  return await sft(r, {
    host: t,
    port: n
  }, Ae.None);
}
function cft(e) {
  return Zl(t => new Promise(n => {
    const r = setTimeout(() => {
      s?.dispose(), n();
    }, e * 1e3);
    let s;
    s = t.onCancellationRequested(() => {
      clearTimeout(r), s?.dispose(), n();
    });
  }));
}
function L4e(e) {
  try {
    e.acceptDisconnect();
    const t = e.getSocket();
    e.dispose(), t.dispose();
  } catch (t) {
    En(t);
  }
}
function lft(e) {
  if (e && e.type === "error") {
    const t = new Error(`Connection error: ${e.reason}`);
    return t.code = "VSCODE_CONNECTION_ERROR", t.remoteConnectionErrorReason = e.reason, t;
  }
  return null;
}
function v4(e) {
  const t = e?.remoteConnectionErrorReason;
  return typeof t == "string" ? t : void 0;
}
function dft(e, t) {
  for (; e.length < t;) e += " ";
  return e;
}
function uft(e, t) {
  return `[remote-connection][${dft(g4(e), 13)}][${t.substr(0, 5)}\u2026]`;
}
function wm(e, t, n) {
  return `${uft(e, t)}[${n ? "reconnect" : "initial"}]`;
}
function U4e(e, t) {
  return `${wm(t, e.reconnectionToken, !!e.reconnectionProtocol)}[${e.connectTo}]`;
}
function mft(e) {
  return `${Date.now() - e} ms`;
}