var J0,
  z6,
  _8e = g({
    "ipc.electron.js"() {
      "use strict";

      p(), gr(), at(), re(), j(), es(), f8e(), J0 = class Im extends W0 {
        static getOnDidClientConnect() {
          const t = O.fromNodeEventEmitter(ke, "vscode:hello", ({
            sender: n
          }) => n);
          return O.map(t, n => {
            const r = n.id;
            Im.Clients.get(r)?.dispose();
            const i = new N(),
              a = ge(() => {
                i.fire();
              });
            Im.Clients.set(r, a);
            const o = K6(r, "vscode:message"),
              l = O.any(O.signal(K6(r, "vscode:disconnect")), i.event);
            return O.once(l)(() => {
              Im.Clients.get(r) === a && Im.Clients.delete(r), queueMicrotask(() => i.dispose());
            }), {
              protocol: new q6(n, o),
              onDidClientDisconnect: l
            };
          });
        }
        constructor() {
          super(Im.getOnDidClientConnect());
        }
      }, J0.Clients = new Map(), z6 = J0;
    }
  }),
  Y6,
  J6,
  v8e = g({
    "ipc.mp.js"() {
      "use strict";

      p(), at(), re(), es(), Y6 = class {
        constructor(e) {
          this.port = e;
          const t = O.fromDOMEventEmitter(this.port, "message", n => n.data ? ie.wrap(n.data) : ie.alloc(0));
          this.onMessage = O.filter(t, n => n.byteLength > 0), e.start();
        }
        send(e) {
          this.port.postMessage(e.buffer);
        }
        disconnect() {
          this.port.close();
        }
      }, J6 = class extends B0 {
        constructor(e, t) {
          const n = new Y6(e);
          super(n, t), this.protocol = n;
        }
        dispose() {
          this.protocol.disconnect(), super.dispose();
        }
      };
    }
  }),
  jT,
  X6 = g({
    "ipc.mp.js"() {
      "use strict";

      p(), gr(), re(), Bn(), v8e(), jT = class extends J6 {
        constructor(e, t) {
          super({
            addEventListener: (n, r) => e.addListener(n, r),
            removeEventListener: (n, r) => e.removeListener(n, r),
            postMessage: n => e.postMessage(n),
            start: () => e.start(),
            close: () => e.close()
          }, t);
        }
      };
    }
  });
function ro(e) {
  return X0(e, 0);
}
function X0(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? ka(349, t) : Array.isArray(e) ? k8e(e, t) : S8e(e, t);
    case "string":
      return Q6(e, t);
    case "boolean":
      return T8e(e, t);
    case "number":
      return ka(e, t);
    case "undefined":
      return ka(937, t);
    default:
      return ka(617, t);
  }
}
function ka(e, t) {
  return (t << 5) - t + e | 0;
}
function T8e(e, t) {
  return ka(e ? 433 : 863, t);
}
function Q6(e, t) {
  t = ka(149417, t);
  for (let n = 0, r = e.length; n < r; n++) t = ka(e.charCodeAt(n), t);
  return t;
}
function k8e(e, t) {
  return t = ka(104579, t), e.reduce((n, r) => X0(r, n), t);
}
function S8e(e, t) {
  return t = ka(181387, t), Object.keys(e).sort().reduce((n, r) => (n = Q6(r, n), X0(e[r], n)), t);
}
function Q0(e, t, n = 32) {
  const r = n - t,
    s = ~((1 << r) - 1);
  return (e << t | (s & e) >>> r) >>> 0;
}
function ld(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(n => n.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}
async function y8e(e) {
  const n = new TextEncoder().encode(e),
    r = await crypto.subtle.digest("SHA-256", n);
  return ld(r);
}
var Z6,
  so = g({
    "hash.js"() {
      "use strict";

      p(), at(), Hn(), Z6 = class A5e {
        constructor() {
          this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
        }
        update(t) {
          const n = t.length;
          if (n === 0) return;
          const r = this._buff;
          let s = this._buffLen,
            i = this._leftoverHighSurrogate,
            a,
            o;
          for (i !== 0 ? (a = i, o = -1, i = 0) : (a = t.charCodeAt(0), o = 0);;) {
            let l = a;
            if (m3e(a)) {
              if (o + 1 < n) {
                const d = t.charCodeAt(o + 1);
                LF(d) ? (o++, l = p3e(a, d)) : l = 65533;
              } else {
                i = a;
                break;
              }
            } else LF(a) && (l = 65533);
            if (s = this._push(r, s, l), o++, o < n) a = t.charCodeAt(o);else break;
          }
          this._buffLen = s, this._leftoverHighSurrogate = i;
        }
        _push(t, n, r) {
          return r < 128 ? t[n++] = r : r < 2048 ? (t[n++] = 192 | (r & 1984) >>> 6, t[n++] = 128 | (r & 63) >>> 0) : r < 65536 ? (t[n++] = 224 | (r & 61440) >>> 12, t[n++] = 128 | (r & 4032) >>> 6, t[n++] = 128 | (r & 63) >>> 0) : (t[n++] = 240 | (r & 1835008) >>> 18, t[n++] = 128 | (r & 258048) >>> 12, t[n++] = 128 | (r & 4032) >>> 6, t[n++] = 128 | (r & 63) >>> 0), n >= 64 && (this._step(), n -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), n;
        }
        digest() {
          return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), ld(this._h0) + ld(this._h1) + ld(this._h2) + ld(this._h3) + ld(this._h4);
        }
        _wrapUp() {
          this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
          const t = 8 * this._totalLen;
          this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
        }
        _step() {
          const t = A5e._bigBlock32,
            n = this._buffDV;
          for (let m = 0; m < 64; m += 4) t.setUint32(m, n.getUint32(m, !1), !1);
          for (let m = 64; m < 320; m += 4) t.setUint32(m, Q0(t.getUint32(m - 12, !1) ^ t.getUint32(m - 32, !1) ^ t.getUint32(m - 56, !1) ^ t.getUint32(m - 64, !1), 1), !1);
          let r = this._h0,
            s = this._h1,
            i = this._h2,
            a = this._h3,
            o = this._h4,
            l,
            d,
            u;
          for (let m = 0; m < 80; m++) m < 20 ? (l = s & i | ~s & a, d = 1518500249) : m < 40 ? (l = s ^ i ^ a, d = 1859775393) : m < 60 ? (l = s & i | s & a | i & a, d = 2400959708) : (l = s ^ i ^ a, d = 3395469782), u = Q0(r, 5) + l + o + d + t.getUint32(m * 4, !1) & 4294967295, o = a, a = i, i = Q0(s, 30), s = r, r = u;
          this._h0 = this._h0 + r & 4294967295, this._h1 = this._h1 + s & 4294967295, this._h2 = this._h2 + i & 4294967295, this._h3 = this._h3 + a & 4294967295, this._h4 = this._h4 + o & 4294967295;
        }
      }, Z6._bigBlock32 = new DataView(new ArrayBuffer(320));
    }
  });
function w8e(e) {
  return e === "kwallet" || e === "kwallet5" || e === "kwallet6";
}
function E8e(e) {
  return e === "gnome_any" || e === "gnome_libsecret" || e === "gnome_keyring";
}
var b8e,
  gc,
  dd = g({
    "encryptionService.js"() {
      "use strict";

      p(), ne(), b8e = Q("encryptionService"), gc = Q("encryptionMainService");
    }
  }),
  Li,
  Ds,
  Gr = g({
    "environment.js"() {
      "use strict";

      p(), ne(), Li = Q("environmentService"), Ds = Li;
    }
  });
function R8e(e) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0") + "T" + String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0") + ":" + String(e.getSeconds()).padStart(2, "0") + "." + (e.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
var e8,
  t8,
  HT,
  C8e,
  I8e,
  A8e,
  M8e = g({
    "date.js"() {
      "use strict";

      p(), Le(), oe(), e8 = 60, t8 = e8 * 60, HT = t8 * 24, C8e = HT * 7, I8e = HT * 30, A8e = HT * 365;
    }
  });
function P8e(e, t) {
  return Z0(e["inspect-extensions"], e["inspect-brk-extensions"], 5870, t, e.debugId, e.extensionEnvironment);
}
function Z0(e, t, n, r, s, i) {
  const a = t || e,
    o = a !== void 0 && a !== "" ? Number(a) : NaN,
    l = Number.isNaN(o) ? r ? null : n : o,
    d = l !== null ? !!t : !1;
  let u;
  if (i) try {
    u = JSON.parse(i);
  } catch {}
  return {
    port: l,
    break: d,
    debugId: s,
    env: u
  };
}
var eC,
  wt,
  N8e = g({
    "environmentService.js"() {
      "use strict";

      p(), M8e(), uc(), $e(), be(), Ii(), Ft(), Se(), oe(), eC = /^([^.]+\..+)[:=](.+)$/, wt = class {
        constructor(e, t, n) {
          this._args = e, this.paths = t, this.productService = n;
        }
        get appRoot() {
          return it(Yt.asFileUri("").fsPath);
        }
        get userHome() {
          return F.file(this.paths.homeDir);
        }
        get userDataPath() {
          return this.paths.userDataDir;
        }
        get appSettingsHome() {
          return F.file(L(this.userDataPath, "User"));
        }
        get tmpDir() {
          return F.file(this.paths.tmpDir);
        }
        get cacheHome() {
          return F.file(this.userDataPath);
        }
        get stateResource() {
          return De(this.appSettingsHome, "globalStorage", "storage.json");
        }
        get userRoamingDataHome() {
          return this.appSettingsHome.with({
            scheme: $.vscodeUserData
          });
        }
        get userDataSyncHome() {
          return De(this.appSettingsHome, "sync");
        }
        get logsHome() {
          if (!this.args.logsPath) {
            const e = R8e(new Date()).replace(/-|:|\.\d+Z$/g, "");
            this.args.logsPath = L(this.userDataPath, "logs", e);
          }
          return F.file(this.args.logsPath);
        }
        get sync() {
          return this.args.sync;
        }
        get machineSettingsResource() {
          return De(F.file(L(this.userDataPath, "Machine")), "settings.json");
        }
        get workspaceStorageHome() {
          return De(this.appSettingsHome, "workspaceStorage");
        }
        get localHistoryHome() {
          return De(this.appSettingsHome, "History");
        }
        get keyboardLayoutResource() {
          return De(this.userRoamingDataHome, "keyboardLayout.json");
        }
        get argvResource() {
          const e = Ms.VSCODE_PORTABLE;
          return e ? F.file(L(e, "argv.json")) : De(this.userHome, this.productService.dataFolderName, "argv.json");
        }
        get isExtensionDevelopment() {
          return !!this.args.extensionDevelopmentPath;
        }
        get untitledWorkspacesHome() {
          return F.file(L(this.userDataPath, "Workspaces"));
        }
        get builtinExtensionsPath() {
          const e = this.args["builtin-extensions-dir"];
          return e ? xn(e) : ln(L(Yt.asFileUri("").fsPath, "..", "extensions"));
        }
        get extensionsDownloadLocation() {
          const e = this.args["extensions-download-dir"];
          return e ? F.file(xn(e)) : F.file(L(this.userDataPath, "CachedExtensionVSIXs"));
        }
        get extensionsPath() {
          const e = this.args["extensions-dir"];
          if (e) return xn(e);
          const t = Ms.VSCODE_EXTENSIONS;
          if (t) return t;
          const n = Ms.VSCODE_PORTABLE;
          return n ? L(n, "extensions") : De(this.userHome, this.productService.dataFolderName, "extensions").fsPath;
        }
        get extensionDevelopmentLocationURI() {
          const e = this.args.extensionDevelopmentPath;
          if (Array.isArray(e)) return e.map(t => /^[^:/?#]+?:\/\//.test(t) ? F.parse(t) : F.file(ln(t)));
        }
        get extensionDevelopmentKind() {
          return this.args.extensionDevelopmentKind?.map(e => e === "ui" || e === "workspace" || e === "web" ? e : "workspace");
        }
        get extensionTestsLocationURI() {
          const e = this.args.extensionTestsPath;
          if (e) return /^[^:/?#]+?:\/\//.test(e) ? F.parse(e) : F.file(ln(e));
        }
        get disableExtensions() {
          if (this.args["disable-extensions"]) return !0;
          const e = this.args["disable-extension"];
          if (e) {
            if (typeof e == "string") return [e];
            if (Array.isArray(e) && e.length > 0) return e;
          }
          return !1;
        }
        get debugExtensionHost() {
          return P8e(this.args, this.isBuilt);
        }
        get debugRenderer() {
          return !!this.args.debugRenderer;
        }
        get isBuilt() {
          return !Ms.VSCODE_DEV;
        }
        get verbose() {
          return !!this.args.verbose;
        }
        get logLevel() {
          return this.args.log?.find(e => !eC.test(e));
        }
        get extensionLogLevel() {
          const e = [];
          for (const t of this.args.log || []) {
            const n = eC.exec(t);
            n && n[1] && n[2] && e.push([n[1], n[2]]);
          }
          return e.length ? e : void 0;
        }
        get serviceMachineIdResource() {
          return De(F.file(this.userDataPath), "machineid");
        }
        get crashReporterId() {
          return this.args["crash-reporter-id"];
        }
        get crashReporterDirectory() {
          return this.args["crash-reporter-directory"];
        }
        get disableTelemetry() {
          return !!this.args["disable-telemetry"];
        }
        get disableWorkspaceTrust() {
          return !!this.args["disable-workspace-trust"];
        }
        get useInMemorySecretStorage() {
          return !!this.args["use-inmemory-secretstorage"];
        }
        get policyFile() {
          if (this.args["__enable-file-policy"] || Be) {
            const e = Ms.VSCODE_PORTABLE;
            return e ? F.file(L(e, "policy.json")) : De(this.userHome, this.productService.dataFolderName, "policy.json");
          }
        }
        get continueOn() {
          return this.args.continueOn;
        }
        set continueOn(e) {
          this.args.continueOn = e;
        }
        get args() {
          return this._args;
        }
      }, W([Fe], wt.prototype, "appRoot", null), W([Fe], wt.prototype, "userHome", null), W([Fe], wt.prototype, "userDataPath", null), W([Fe], wt.prototype, "appSettingsHome", null), W([Fe], wt.prototype, "tmpDir", null), W([Fe], wt.prototype, "cacheHome", null), W([Fe], wt.prototype, "stateResource", null), W([Fe], wt.prototype, "userRoamingDataHome", null), W([Fe], wt.prototype, "userDataSyncHome", null), W([Fe], wt.prototype, "sync", null), W([Fe], wt.prototype, "machineSettingsResource", null), W([Fe], wt.prototype, "workspaceStorageHome", null), W([Fe], wt.prototype, "localHistoryHome", null), W([Fe], wt.prototype, "keyboardLayoutResource", null), W([Fe], wt.prototype, "argvResource", null), W([Fe], wt.prototype, "isExtensionDevelopment", null), W([Fe], wt.prototype, "untitledWorkspacesHome", null), W([Fe], wt.prototype, "builtinExtensionsPath", null), W([Fe], wt.prototype, "extensionsPath", null), W([Fe], wt.prototype, "extensionDevelopmentLocationURI", null), W([Fe], wt.prototype, "extensionDevelopmentKind", null), W([Fe], wt.prototype, "extensionTestsLocationURI", null), W([Fe], wt.prototype, "debugExtensionHost", null), W([Fe], wt.prototype, "logLevel", null), W([Fe], wt.prototype, "extensionLogLevel", null), W([Fe], wt.prototype, "serviceMachineIdResource", null), W([Fe], wt.prototype, "disableTelemetry", null), W([Fe], wt.prototype, "disableWorkspaceTrust", null), W([Fe], wt.prototype, "useInMemorySecretStorage", null), W([Fe], wt.prototype, "policyFile", null);
    }
  });
import { homedir as D8e, tmpdir as O8e } from "os";
function L8e(e, t) {
  return Z0(e["inspect-ptyhost"], e["inspect-brk-ptyhost"], 5877, t, e.extensionEnvironment);
}
function U8e(e, t) {
  return Z0(e["inspect-sharedprocess"], e["inspect-brk-sharedprocess"], 5879, t, e.extensionEnvironment);
}
var n8,
  tC = g({
    "environmentService.js"() {
      "use strict";

      p(), N8e(), cR(), n8 = class extends wt {
        constructor(e, t) {
          super(e, {
            homeDir: D8e(),
            tmpDir: O8e(),
            userDataDir: oR(e, t.nameShort)
          }, t);
        }
      };
    }
  }),
  je,
  Ui,
  ze = g({
    "environmentMainService.js"() {
      "use strict";

      p(), uc(), be(), oe(), $T(), Gr(), tC(), ne(), je = Li, Ui = class extends n8 {
        constructor() {
          super(...arguments), this._snapEnv = {}, this._snapEnvUnsetDepth = 0;
        }
        get backupHome() {
          return L(this.userDataPath, "Backups");
        }
        get mainIPCHandle() {
          return Z6e(this.userDataPath, "main", this.productService.version);
        }
        get mainLockfile() {
          return L(this.userDataPath, "code.lock");
        }
        get disableUpdates() {
          return !!this.args["disable-updates"];
        }
        get isGlass() {
          return !!this.args.glass;
        }
        get crossOriginIsolated() {
          return !!this.args["enable-coi"];
        }
        get codeCachePath() {
          return process.env.VSCODE_CODE_CACHE_PATH || void 0;
        }
        get useCodeCache() {
          return !!this.codeCachePath;
        }
        unsetSnapExportedVariables() {
          if (Be && !(++this._snapEnvUnsetDepth > 1)) {
            for (const e in process.env) if (e.endsWith("_VSCODE_SNAP_ORIG")) {
              const t = e.slice(0, -17);
              if (this._snapEnv[t]) continue;
              process.env[t] && (this._snapEnv[t] = process.env[t]), process.env[e] ? process.env[t] = process.env[e] : delete process.env[t];
            }
          }
        }
        restoreSnapExportedVariables() {
          if (Be && !(this._snapEnvUnsetDepth === 0 || --this._snapEnvUnsetDepth > 0)) for (const e in this._snapEnv) process.env[e] = this._snapEnv[e], delete this._snapEnv[e];
        }
      }, W([Fe], Ui.prototype, "backupHome", null), W([Fe], Ui.prototype, "mainIPCHandle", null), W([Fe], Ui.prototype, "mainLockfile", null), W([Fe], Ui.prototype, "disableUpdates", null), W([Fe], Ui.prototype, "isGlass", null), W([Fe], Ui.prototype, "crossOriginIsolated", null), W([Fe], Ui.prototype, "codeCachePath", null), W([Fe], Ui.prototype, "useCodeCache", null);
    }
  }),
  Xe,
  nC = g({
    "charCode.js"() {
      "use strict";

      p(), Xe = (e => (e[e.Null = 0] = "Null", e[e.Backspace = 8] = "Backspace", e[e.Tab = 9] = "Tab", e[e.LineFeed = 10] = "LineFeed", e[e.CarriageReturn = 13] = "CarriageReturn", e[e.Space = 32] = "Space", e[e.ExclamationMark = 33] = "ExclamationMark", e[e.DoubleQuote = 34] = "DoubleQuote", e[e.Hash = 35] = "Hash", e[e.DollarSign = 36] = "DollarSign", e[e.PercentSign = 37] = "PercentSign", e[e.Ampersand = 38] = "Ampersand", e[e.SingleQuote = 39] = "SingleQuote", e[e.OpenParen = 40] = "OpenParen", e[e.CloseParen = 41] = "CloseParen", e[e.Asterisk = 42] = "Asterisk", e[e.Plus = 43] = "Plus", e[e.Comma = 44] = "Comma", e[e.Dash = 45] = "Dash", e[e.Period = 46] = "Period", e[e.Slash = 47] = "Slash", e[e.Digit0 = 48] = "Digit0", e[e.Digit1 = 49] = "Digit1", e[e.Digit2 = 50] = "Digit2", e[e.Digit3 = 51] = "Digit3", e[e.Digit4 = 52] = "Digit4", e[e.Digit5 = 53] = "Digit5", e[e.Digit6 = 54] = "Digit6", e[e.Digit7 = 55] = "Digit7", e[e.Digit8 = 56] = "Digit8", e[e.Digit9 = 57] = "Digit9", e[e.Colon = 58] = "Colon", e[e.Semicolon = 59] = "Semicolon", e[e.LessThan = 60] = "LessThan", e[e.Equals = 61] = "Equals", e[e.GreaterThan = 62] = "GreaterThan", e[e.QuestionMark = 63] = "QuestionMark", e[e.AtSign = 64] = "AtSign", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.OpenSquareBracket = 91] = "OpenSquareBracket", e[e.Backslash = 92] = "Backslash", e[e.CloseSquareBracket = 93] = "CloseSquareBracket", e[e.Caret = 94] = "Caret", e[e.Underline = 95] = "Underline", e[e.BackTick = 96] = "BackTick", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.OpenCurlyBrace = 123] = "OpenCurlyBrace", e[e.Pipe = 124] = "Pipe", e[e.CloseCurlyBrace = 125] = "CloseCurlyBrace", e[e.Tilde = 126] = "Tilde", e[e.NoBreakSpace = 160] = "NoBreakSpace", e[e.U_Combining_Grave_Accent = 768] = "U_Combining_Grave_Accent", e[e.U_Combining_Acute_Accent = 769] = "U_Combining_Acute_Accent", e[e.U_Combining_Circumflex_Accent = 770] = "U_Combining_Circumflex_Accent", e[e.U_Combining_Tilde = 771] = "U_Combining_Tilde", e[e.U_Combining_Macron = 772] = "U_Combining_Macron", e[e.U_Combining_Overline = 773] = "U_Combining_Overline", e[e.U_Combining_Breve = 774] = "U_Combining_Breve", e[e.U_Combining_Dot_Above = 775] = "U_Combining_Dot_Above", e[e.U_Combining_Diaeresis = 776] = "U_Combining_Diaeresis", e[e.U_Combining_Hook_Above = 777] = "U_Combining_Hook_Above", e[e.U_Combining_Ring_Above = 778] = "U_Combining_Ring_Above", e[e.U_Combining_Double_Acute_Accent = 779] = "U_Combining_Double_Acute_Accent", e[e.U_Combining_Caron = 780] = "U_Combining_Caron", e[e.U_Combining_Vertical_Line_Above = 781] = "U_Combining_Vertical_Line_Above", e[e.U_Combining_Double_Vertical_Line_Above = 782] = "U_Combining_Double_Vertical_Line_Above", e[e.U_Combining_Double_Grave_Accent = 783] = "U_Combining_Double_Grave_Accent", e[e.U_Combining_Candrabindu = 784] = "U_Combining_Candrabindu", e[e.U_Combining_Inverted_Breve = 785] = "U_Combining_Inverted_Breve", e[e.U_Combining_Turned_Comma_Above = 786] = "U_Combining_Turned_Comma_Above", e[e.U_Combining_Comma_Above = 787] = "U_Combining_Comma_Above", e[e.U_Combining_Reversed_Comma_Above = 788] = "U_Combining_Reversed_Comma_Above", e[e.U_Combining_Comma_Above_Right = 789] = "U_Combining_Comma_Above_Right", e[e.U_Combining_Grave_Accent_Below = 790] = "U_Combining_Grave_Accent_Below", e[e.U_Combining_Acute_Accent_Below = 791] = "U_Combining_Acute_Accent_Below", e[e.U_Combining_Left_Tack_Below = 792] = "U_Combining_Left_Tack_Below", e[e.U_Combining_Right_Tack_Below = 793] = "U_Combining_Right_Tack_Below", e[e.U_Combining_Left_Angle_Above = 794] = "U_Combining_Left_Angle_Above", e[e.U_Combining_Horn = 795] = "U_Combining_Horn", e[e.U_Combining_Left_Half_Ring_Below = 796] = "U_Combining_Left_Half_Ring_Below", e[e.U_Combining_Up_Tack_Below = 797] = "U_Combining_Up_Tack_Below", e[e.U_Combining_Down_Tack_Below = 798] = "U_Combining_Down_Tack_Below", e[e.U_Combining_Plus_Sign_Below = 799] = "U_Combining_Plus_Sign_Below", e[e.U_Combining_Minus_Sign_Below = 800] = "U_Combining_Minus_Sign_Below", e[e.U_Combining_Palatalized_Hook_Below = 801] = "U_Combining_Palatalized_Hook_Below", e[e.U_Combining_Retroflex_Hook_Below = 802] = "U_Combining_Retroflex_Hook_Below", e[e.U_Combining_Dot_Below = 803] = "U_Combining_Dot_Below", e[e.U_Combining_Diaeresis_Below = 804] = "U_Combining_Diaeresis_Below", e[e.U_Combining_Ring_Below = 805] = "U_Combining_Ring_Below", e[e.U_Combining_Comma_Below = 806] = "U_Combining_Comma_Below", e[e.U_Combining_Cedilla = 807] = "U_Combining_Cedilla", e[e.U_Combining_Ogonek = 808] = "U_Combining_Ogonek", e[e.U_Combining_Vertical_Line_Below = 809] = "U_Combining_Vertical_Line_Below", e[e.U_Combining_Bridge_Below = 810] = "U_Combining_Bridge_Below", e[e.U_Combining_Inverted_Double_Arch_Below = 811] = "U_Combining_Inverted_Double_Arch_Below", e[e.U_Combining_Caron_Below = 812] = "U_Combining_Caron_Below", e[e.U_Combining_Circumflex_Accent_Below = 813] = "U_Combining_Circumflex_Accent_Below", e[e.U_Combining_Breve_Below = 814] = "U_Combining_Breve_Below", e[e.U_Combining_Inverted_Breve_Below = 815] = "U_Combining_Inverted_Breve_Below", e[e.U_Combining_Tilde_Below = 816] = "U_Combining_Tilde_Below", e[e.U_Combining_Macron_Below = 817] = "U_Combining_Macron_Below", e[e.U_Combining_Low_Line = 818] = "U_Combining_Low_Line", e[e.U_Combining_Double_Low_Line = 819] = "U_Combining_Double_Low_Line", e[e.U_Combining_Tilde_Overlay = 820] = "U_Combining_Tilde_Overlay", e[e.U_Combining_Short_Stroke_Overlay = 821] = "U_Combining_Short_Stroke_Overlay", e[e.U_Combining_Long_Stroke_Overlay = 822] = "U_Combining_Long_Stroke_Overlay", e[e.U_Combining_Short_Solidus_Overlay = 823] = "U_Combining_Short_Solidus_Overlay", e[e.U_Combining_Long_Solidus_Overlay = 824] = "U_Combining_Long_Solidus_Overlay", e[e.U_Combining_Right_Half_Ring_Below = 825] = "U_Combining_Right_Half_Ring_Below", e[e.U_Combining_Inverted_Bridge_Below = 826] = "U_Combining_Inverted_Bridge_Below", e[e.U_Combining_Square_Below = 827] = "U_Combining_Square_Below", e[e.U_Combining_Seagull_Below = 828] = "U_Combining_Seagull_Below", e[e.U_Combining_X_Above = 829] = "U_Combining_X_Above", e[e.U_Combining_Vertical_Tilde = 830] = "U_Combining_Vertical_Tilde", e[e.U_Combining_Double_Overline = 831] = "U_Combining_Double_Overline", e[e.U_Combining_Grave_Tone_Mark = 832] = "U_Combining_Grave_Tone_Mark", e[e.U_Combining_Acute_Tone_Mark = 833] = "U_Combining_Acute_Tone_Mark", e[e.U_Combining_Greek_Perispomeni = 834] = "U_Combining_Greek_Perispomeni", e[e.U_Combining_Greek_Koronis = 835] = "U_Combining_Greek_Koronis", e[e.U_Combining_Greek_Dialytika_Tonos = 836] = "U_Combining_Greek_Dialytika_Tonos", e[e.U_Combining_Greek_Ypogegrammeni = 837] = "U_Combining_Greek_Ypogegrammeni", e[e.U_Combining_Bridge_Above = 838] = "U_Combining_Bridge_Above", e[e.U_Combining_Equals_Sign_Below = 839] = "U_Combining_Equals_Sign_Below", e[e.U_Combining_Double_Vertical_Line_Below = 840] = "U_Combining_Double_Vertical_Line_Below", e[e.U_Combining_Left_Angle_Below = 841] = "U_Combining_Left_Angle_Below", e[e.U_Combining_Not_Tilde_Above = 842] = "U_Combining_Not_Tilde_Above", e[e.U_Combining_Homothetic_Above = 843] = "U_Combining_Homothetic_Above", e[e.U_Combining_Almost_Equal_To_Above = 844] = "U_Combining_Almost_Equal_To_Above", e[e.U_Combining_Left_Right_Arrow_Below = 845] = "U_Combining_Left_Right_Arrow_Below", e[e.U_Combining_Upwards_Arrow_Below = 846] = "U_Combining_Upwards_Arrow_Below", e[e.U_Combining_Grapheme_Joiner = 847] = "U_Combining_Grapheme_Joiner", e[e.U_Combining_Right_Arrowhead_Above = 848] = "U_Combining_Right_Arrowhead_Above", e[e.U_Combining_Left_Half_Ring_Above = 849] = "U_Combining_Left_Half_Ring_Above", e[e.U_Combining_Fermata = 850] = "U_Combining_Fermata", e[e.U_Combining_X_Below = 851] = "U_Combining_X_Below", e[e.U_Combining_Left_Arrowhead_Below = 852] = "U_Combining_Left_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_Below = 853] = "U_Combining_Right_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below = 854] = "U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below", e[e.U_Combining_Right_Half_Ring_Above = 855] = "U_Combining_Right_Half_Ring_Above", e[e.U_Combining_Dot_Above_Right = 856] = "U_Combining_Dot_Above_Right", e[e.U_Combining_Asterisk_Below = 857] = "U_Combining_Asterisk_Below", e[e.U_Combining_Double_Ring_Below = 858] = "U_Combining_Double_Ring_Below", e[e.U_Combining_Zigzag_Above = 859] = "U_Combining_Zigzag_Above", e[e.U_Combining_Double_Breve_Below = 860] = "U_Combining_Double_Breve_Below", e[e.U_Combining_Double_Breve = 861] = "U_Combining_Double_Breve", e[e.U_Combining_Double_Macron = 862] = "U_Combining_Double_Macron", e[e.U_Combining_Double_Macron_Below = 863] = "U_Combining_Double_Macron_Below", e[e.U_Combining_Double_Tilde = 864] = "U_Combining_Double_Tilde", e[e.U_Combining_Double_Inverted_Breve = 865] = "U_Combining_Double_Inverted_Breve", e[e.U_Combining_Double_Rightwards_Arrow_Below = 866] = "U_Combining_Double_Rightwards_Arrow_Below", e[e.U_Combining_Latin_Small_Letter_A = 867] = "U_Combining_Latin_Small_Letter_A", e[e.U_Combining_Latin_Small_Letter_E = 868] = "U_Combining_Latin_Small_Letter_E", e[e.U_Combining_Latin_Small_Letter_I = 869] = "U_Combining_Latin_Small_Letter_I", e[e.U_Combining_Latin_Small_Letter_O = 870] = "U_Combining_Latin_Small_Letter_O", e[e.U_Combining_Latin_Small_Letter_U = 871] = "U_Combining_Latin_Small_Letter_U", e[e.U_Combining_Latin_Small_Letter_C = 872] = "U_Combining_Latin_Small_Letter_C", e[e.U_Combining_Latin_Small_Letter_D = 873] = "U_Combining_Latin_Small_Letter_D", e[e.U_Combining_Latin_Small_Letter_H = 874] = "U_Combining_Latin_Small_Letter_H", e[e.U_Combining_Latin_Small_Letter_M = 875] = "U_Combining_Latin_Small_Letter_M", e[e.U_Combining_Latin_Small_Letter_R = 876] = "U_Combining_Latin_Small_Letter_R", e[e.U_Combining_Latin_Small_Letter_T = 877] = "U_Combining_Latin_Small_Letter_T", e[e.U_Combining_Latin_Small_Letter_V = 878] = "U_Combining_Latin_Small_Letter_V", e[e.U_Combining_Latin_Small_Letter_X = 879] = "U_Combining_Latin_Small_Letter_X", e[e.LINE_SEPARATOR = 8232] = "LINE_SEPARATOR", e[e.PARAGRAPH_SEPARATOR = 8233] = "PARAGRAPH_SEPARATOR", e[e.NEXT_LINE = 133] = "NEXT_LINE", e[e.U_CIRCUMFLEX = 94] = "U_CIRCUMFLEX", e[e.U_GRAVE_ACCENT = 96] = "U_GRAVE_ACCENT", e[e.U_DIAERESIS = 168] = "U_DIAERESIS", e[e.U_MACRON = 175] = "U_MACRON", e[e.U_ACUTE_ACCENT = 180] = "U_ACUTE_ACCENT", e[e.U_CEDILLA = 184] = "U_CEDILLA", e[e.U_MODIFIER_LETTER_LEFT_ARROWHEAD = 706] = "U_MODIFIER_LETTER_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_RIGHT_ARROWHEAD = 707] = "U_MODIFIER_LETTER_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_UP_ARROWHEAD = 708] = "U_MODIFIER_LETTER_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_DOWN_ARROWHEAD = 709] = "U_MODIFIER_LETTER_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING = 722] = "U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING", e[e.U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING = 723] = "U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING", e[e.U_MODIFIER_LETTER_UP_TACK = 724] = "U_MODIFIER_LETTER_UP_TACK", e[e.U_MODIFIER_LETTER_DOWN_TACK = 725] = "U_MODIFIER_LETTER_DOWN_TACK", e[e.U_MODIFIER_LETTER_PLUS_SIGN = 726] = "U_MODIFIER_LETTER_PLUS_SIGN", e[e.U_MODIFIER_LETTER_MINUS_SIGN = 727] = "U_MODIFIER_LETTER_MINUS_SIGN", e[e.U_BREVE = 728] = "U_BREVE", e[e.U_DOT_ABOVE = 729] = "U_DOT_ABOVE", e[e.U_RING_ABOVE = 730] = "U_RING_ABOVE", e[e.U_OGONEK = 731] = "U_OGONEK", e[e.U_SMALL_TILDE = 732] = "U_SMALL_TILDE", e[e.U_DOUBLE_ACUTE_ACCENT = 733] = "U_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_RHOTIC_HOOK = 734] = "U_MODIFIER_LETTER_RHOTIC_HOOK", e[e.U_MODIFIER_LETTER_CROSS_ACCENT = 735] = "U_MODIFIER_LETTER_CROSS_ACCENT", e[e.U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR = 741] = "U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_HIGH_TONE_BAR = 742] = "U_MODIFIER_LETTER_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_MID_TONE_BAR = 743] = "U_MODIFIER_LETTER_MID_TONE_BAR", e[e.U_MODIFIER_LETTER_LOW_TONE_BAR = 744] = "U_MODIFIER_LETTER_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR = 745] = "U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK = 746] = "U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK = 747] = "U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_UNASPIRATED = 749] = "U_MODIFIER_LETTER_UNASPIRATED", e[e.U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD = 751] = "U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_UP_ARROWHEAD = 752] = "U_MODIFIER_LETTER_LOW_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD = 753] = "U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD = 754] = "U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RING = 755] = "U_MODIFIER_LETTER_LOW_RING", e[e.U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT = 756] = "U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT = 757] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT = 758] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_LOW_TILDE = 759] = "U_MODIFIER_LETTER_LOW_TILDE", e[e.U_MODIFIER_LETTER_RAISED_COLON = 760] = "U_MODIFIER_LETTER_RAISED_COLON", e[e.U_MODIFIER_LETTER_BEGIN_HIGH_TONE = 761] = "U_MODIFIER_LETTER_BEGIN_HIGH_TONE", e[e.U_MODIFIER_LETTER_END_HIGH_TONE = 762] = "U_MODIFIER_LETTER_END_HIGH_TONE", e[e.U_MODIFIER_LETTER_BEGIN_LOW_TONE = 763] = "U_MODIFIER_LETTER_BEGIN_LOW_TONE", e[e.U_MODIFIER_LETTER_END_LOW_TONE = 764] = "U_MODIFIER_LETTER_END_LOW_TONE", e[e.U_MODIFIER_LETTER_SHELF = 765] = "U_MODIFIER_LETTER_SHELF", e[e.U_MODIFIER_LETTER_OPEN_SHELF = 766] = "U_MODIFIER_LETTER_OPEN_SHELF", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROW = 767] = "U_MODIFIER_LETTER_LOW_LEFT_ARROW", e[e.U_GREEK_LOWER_NUMERAL_SIGN = 885] = "U_GREEK_LOWER_NUMERAL_SIGN", e[e.U_GREEK_TONOS = 900] = "U_GREEK_TONOS", e[e.U_GREEK_DIALYTIKA_TONOS = 901] = "U_GREEK_DIALYTIKA_TONOS", e[e.U_GREEK_KORONIS = 8125] = "U_GREEK_KORONIS", e[e.U_GREEK_PSILI = 8127] = "U_GREEK_PSILI", e[e.U_GREEK_PERISPOMENI = 8128] = "U_GREEK_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_PERISPOMENI = 8129] = "U_GREEK_DIALYTIKA_AND_PERISPOMENI", e[e.U_GREEK_PSILI_AND_VARIA = 8141] = "U_GREEK_PSILI_AND_VARIA", e[e.U_GREEK_PSILI_AND_OXIA = 8142] = "U_GREEK_PSILI_AND_OXIA", e[e.U_GREEK_PSILI_AND_PERISPOMENI = 8143] = "U_GREEK_PSILI_AND_PERISPOMENI", e[e.U_GREEK_DASIA_AND_VARIA = 8157] = "U_GREEK_DASIA_AND_VARIA", e[e.U_GREEK_DASIA_AND_OXIA = 8158] = "U_GREEK_DASIA_AND_OXIA", e[e.U_GREEK_DASIA_AND_PERISPOMENI = 8159] = "U_GREEK_DASIA_AND_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_VARIA = 8173] = "U_GREEK_DIALYTIKA_AND_VARIA", e[e.U_GREEK_DIALYTIKA_AND_OXIA = 8174] = "U_GREEK_DIALYTIKA_AND_OXIA", e[e.U_GREEK_VARIA = 8175] = "U_GREEK_VARIA", e[e.U_GREEK_OXIA = 8189] = "U_GREEK_OXIA", e[e.U_GREEK_DASIA = 8190] = "U_GREEK_DASIA", e[e.U_IDEOGRAPHIC_FULL_STOP = 12290] = "U_IDEOGRAPHIC_FULL_STOP", e[e.U_LEFT_CORNER_BRACKET = 12300] = "U_LEFT_CORNER_BRACKET", e[e.U_RIGHT_CORNER_BRACKET = 12301] = "U_RIGHT_CORNER_BRACKET", e[e.U_LEFT_BLACK_LENTICULAR_BRACKET = 12304] = "U_LEFT_BLACK_LENTICULAR_BRACKET", e[e.U_RIGHT_BLACK_LENTICULAR_BRACKET = 12305] = "U_RIGHT_BLACK_LENTICULAR_BRACKET", e[e.U_OVERLINE = 8254] = "U_OVERLINE", e[e.UTF8_BOM = 65279] = "UTF8_BOM", e[e.U_FULLWIDTH_SEMICOLON = 65307] = "U_FULLWIDTH_SEMICOLON", e[e.U_FULLWIDTH_COMMA = 65292] = "U_FULLWIDTH_COMMA", e))(Xe || {});
    }
  });
function rC(...e) {
  switch (e.length) {
    case 1:
      return E(1839, null, e[0]);
    case 2:
      return E(1840, null, e[0], e[1]);
    case 3:
      return E(1841, null, e[0], e[1], e[2]);
    default:
      return;
  }
}