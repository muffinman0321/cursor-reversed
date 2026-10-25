var _o = di({
    "index.ts"() {
      T(), e3(), l3(), TA(), M3(), g3();
    }
  }),
  Jge = J2({
    "index.js"(e, n) {
      T();
      function a(V) {
        return Array.isArray(V) ? V : [V];
      }
      var r = void 0,
        s = "",
        o = " ",
        i = "\\",
        l = /^\s+$/,
        m = /(?:[^\\]|^)\\$/,
        d = /^\\!/,
        u = /^\\#/,
        p = /\r?\n/g,
        _ = /^\.{0,2}\/|^\.{1,2}$/,
        g = /\/$/,
        v = "/",
        R = "node-ignore";
      typeof Symbol < "u" && (R = Symbol.for("node-ignore"));
      var E = R,
        S = (V, oe, Ee) => (Object.defineProperty(V, oe, {
          value: Ee
        }), Ee),
        C = /([0-z])-([0-z])/g,
        I = () => !1,
        M = V => V.replace(C, (oe, Ee, Ue) => Ee.charCodeAt(0) <= Ue.charCodeAt(0) ? oe : s),
        N = V => {
          const {
            length: oe
          } = V;
          return V.slice(0, oe - oe % 2);
        },
        U = [[/^\uFEFF/, () => s], [/((?:\\\\)*?)(\\?\s+)$/, (V, oe, Ee) => oe + (Ee.indexOf("\\") === 0 ? o : s)], [/(\\+?)\s/g, (V, oe) => {
          const {
            length: Ee
          } = oe;
          return oe.slice(0, Ee - Ee % 2) + o;
        }], [/[\\$.|*+(){^]/g, V => `\\${V}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function () {
          return /\/(?!$)/.test(this) ? "^" : "(?:^|\\/)";
        }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (V, oe, Ee) => oe + 6 < Ee.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (V, oe, Ee) => {
          const Ue = Ee.replace(/\\\*/g, "[^\\/]*");
          return oe + Ue;
        }], [/\\\\\\(?=[$.|*+(){^])/g, () => i], [/\\\\/g, () => i], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (V, oe, Ee, Ue, we) => oe === i ? `\\[${Ee}${N(Ue)}${we}` : we === "]" && Ue.length % 2 === 0 ? `[${M(Ee)}${Ue}]` : "[]"], [/(?:[^*])$/, V => /\/$/.test(V) ? `${V}$` : `${V}(?=$|\\/$)`]],
        B = /(^|\\\/)?\\\*$/,
        q = "regex",
        H = "checkRegex",
        W = "_",
        ee = {
          [q](V, oe) {
            return `${oe ? `${oe}[^/]+` : "[^/]*"}(?=$|\\/$)`;
          },
          [H](V, oe) {
            return `${oe ? `${oe}[^/]*` : "[^/]*"}(?=$|\\/$)`;
          }
        },
        re = V => U.reduce((oe, [Ee, Ue]) => oe.replace(Ee, Ue.bind(V)), V),
        Se = V => typeof V == "string",
        me = V => V && Se(V) && !l.test(V) && !m.test(V) && V.indexOf("#") !== 0,
        Y = V => V.split(p).filter(Boolean),
        j = class {
          constructor(V, oe, Ee, Ue, we, Ca) {
            this.pattern = V, this.mark = oe, this.negative = we, S(this, "body", Ee), S(this, "ignoreCase", Ue), S(this, "regexPrefix", Ca);
          }
          get regex() {
            const V = W + q;
            return this[V] ? this[V] : this._make(q, V);
          }
          get checkRegex() {
            const V = W + H;
            return this[V] ? this[V] : this._make(H, V);
          }
          _make(V, oe) {
            const Ee = this.regexPrefix.replace(B, ee[V]),
              Ue = this.ignoreCase ? new RegExp(Ee, "i") : new RegExp(Ee);
            return S(this, oe, Ue);
          }
        },
        ie = ({
          pattern: V,
          mark: oe
        }, Ee) => {
          let Ue = !1,
            we = V;
          we.indexOf("!") === 0 && (Ue = !0, we = we.substr(1)), we = we.replace(d, "!").replace(u, "#");
          const Ca = re(we);
          return new j(V, oe, we, Ee, Ue, Ca);
        },
        ce = class {
          constructor(V) {
            this._ignoreCase = V, this._rules = [];
          }
          _add(V) {
            if (V && V[E]) {
              this._rules = this._rules.concat(V._rules._rules), this._added = !0;
              return;
            }
            if (Se(V) && (V = {
              pattern: V
            }), me(V.pattern)) {
              const oe = ie(V, this._ignoreCase);
              this._added = !0, this._rules.push(oe);
            }
          }
          add(V) {
            return this._added = !1, a(Se(V) ? Y(V) : V).forEach(this._add, this), this._added;
          }
          test(V, oe, Ee) {
            let Ue = !1,
              we = !1,
              Ca;
            this._rules.forEach(zn => {
              const {
                negative: ta
              } = zn;
              we === ta && Ue !== we || ta && !Ue && !we && !oe || !zn[Ee].test(V) || (Ue = !ta, we = ta, Ca = ta ? r : zn);
            });
            const Jn = {
              ignored: Ue,
              unignored: we
            };
            return Ca && (Jn.rule = Ca), Jn;
          }
        },
        he = (V, oe) => {
          throw new oe(V);
        },
        Ce = (V, oe, Ee) => Se(V) ? V ? Ce.isNotRelative(V) ? Ee(`path should be a \`path.relative()\`d string, but got "${oe}"`, RangeError) : !0 : Ee("path must not be empty", TypeError) : Ee(`path must be a string, but got \`${oe}\``, TypeError),
        O = V => _.test(V);
      Ce.isNotRelative = O, Ce.convert = V => V;
      var G = class {
          constructor({
            ignorecase: V = !0,
            ignoreCase: oe = V,
            allowRelativePaths: Ee = !1
          } = {}) {
            S(this, E, !0), this._rules = new ce(oe), this._strictPathCheck = !Ee, this._initCache();
          }
          _initCache() {
            this._ignoreCache = Object.create(null), this._testCache = Object.create(null);
          }
          add(V) {
            return this._rules.add(V) && this._initCache(), this;
          }
          addPattern(V) {
            return this.add(V);
          }
          _test(V, oe, Ee, Ue) {
            const we = V && Ce.convert(V);
            return Ce(we, V, this._strictPathCheck ? he : I), this._t(we, oe, Ee, Ue);
          }
          checkIgnore(V) {
            if (!g.test(V)) return this.test(V);
            const oe = V.split(v).filter(Boolean);
            if (oe.pop(), oe.length) {
              const Ee = this._t(oe.join(v) + v, this._testCache, !0, oe);
              if (Ee.ignored) return Ee;
            }
            return this._rules.test(V, !1, H);
          }
          _t(V, oe, Ee, Ue) {
            if (V in oe) return oe[V];
            if (Ue || (Ue = V.split(v).filter(Boolean)), Ue.pop(), !Ue.length) return oe[V] = this._rules.test(V, Ee, q);
            const we = this._t(Ue.join(v) + v, oe, Ee, Ue);
            return oe[V] = we.ignored ? we : this._rules.test(V, Ee, q);
          }
          ignores(V) {
            return this._test(V, this._ignoreCache, !1).ignored;
          }
          createFilter() {
            return V => !this.ignores(V);
          }
          filter(V) {
            return a(V).filter(this.createFilter());
          }
          test(V) {
            return this._test(V, this._testCache, !0);
          }
        },
        x = V => new G(V),
        X = V => Ce(V && Ce.convert(V), V, I),
        Re = () => {
          const V = Ee => /^\\\\\?\\/.test(Ee) || /["<>|\u0000-\u001F]+/u.test(Ee) ? Ee : Ee.replace(/\\/g, "/");
          Ce.convert = V;
          const oe = /^[a-z]:\//i;
          Ce.isNotRelative = Ee => oe.test(Ee) || O(Ee);
        };
      typeof process < "u" && process.platform === "win32" && Re(), n.exports = x, x.default = x, n.exports.isPathValid = X, S(n.exports, Symbol.for("setupWindows"), Re);
    }
  });
T(), T();
import * as Ti from "@sentry/node";
import { diag as Qge, DiagLogLevel as Zge, trace as eke, isSpanContextValid as P3, TraceFlags as b3 } from "@opentelemetry/api";
import { SamplingDecision as Nc } from "@opentelemetry/sdk-trace-base";
import { ExportResultCode as D3 } from "@opentelemetry/core";
import { resourceFromAttributes as nke } from "@opentelemetry/resources";
import { BatchSpanProcessor as ake, NodeTracerProvider as tke } from "@opentelemetry/sdk-trace-node";
import { OTLPTraceExporter as rke } from "@opentelemetry/exporter-trace-otlp-proto";
import * as rh from "os";
T(), T(), T(), T(), T();
function ske() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function U3() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var oke = U3() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function sh(e, n) {
  let a;
  return n.length === 0 ? a = e : a = e.replace(/\{(\d+)\}/g, (r, s) => {
    const o = parseInt(s, 10),
      i = n[o];
    let l = r;
    return typeof i == "string" ? l = i : (typeof i == "number" || typeof i == "boolean" || i === void 0 || i === null) && (l = String(i)), l;
  }), oke && (a = "\uFF3B" + a.replace(/[aouei]/g, "$&$&") + "\uFF3D"), a;
}
function h(e, n, ...a) {
  return sh(typeof e == "number" ? w3(e, n) : n, a);
}
function w3(e, n) {
  const a = ske()?.[e];
  if (typeof a != "string") {
    if (typeof n == "string") return n;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return a;
}
function EA(e, n, ...a) {
  let r;
  typeof e == "number" ? r = w3(e, n) : r = n;
  const s = sh(r, a);
  return {
    value: s,
    original: n === r ? s : sh(n, a)
  };
}
var gi = "en",
  gp = !1,
  kp = !1,
  vp = !1,
  ike = !1,
  L3 = !1,
  RA = !1,
  lke = !1,
  G3 = !1,
  x3 = !1,
  mke = !1,
  oh = void 0,
  ih = gi,
  B3 = gi,
  cke = void 0,
  To = void 0,
  go = globalThis,
  lt = void 0;
typeof go.vscode < "u" && typeof go.vscode.process < "u" ? lt = go.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (lt = process);
var F3 = typeof lt?.versions?.electron == "string",
  dke = F3 && lt?.type === "renderer";
if (typeof lt == "object") {
  gp = lt.platform === "win32", kp = lt.platform === "darwin", vp = lt.platform === "linux", ike = vp && !!lt.env.SNAP && !!lt.env.SNAP_REVISION, lke = F3, x3 = !!lt.env.CI || !!lt.env.BUILD_ARTIFACTSTAGINGDIRECTORY, oh = gi, ih = gi;
  const e = lt.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const n = JSON.parse(e);
    oh = n.userLocale, B3 = n.osLocale, ih = n.resolvedLanguage || gi, cke = n.languagePack?.translationsConfigFile;
  } catch {}
  L3 = !0;
} else typeof navigator == "object" && !dke ? (To = navigator.userAgent, gp = To.indexOf("Windows") >= 0, kp = To.indexOf("Macintosh") >= 0, G3 = (To.indexOf("Macintosh") >= 0 || To.indexOf("iPad") >= 0 || To.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, vp = To.indexOf("Linux") >= 0, mke = To?.indexOf("Mobi") >= 0, RA = !0, ih = U3() || gi, oh = navigator.language.toLowerCase(), B3 = oh) : console.error("Unable to resolve platform.");
var lh = (e => (e[e.Web = 0] = "Web", e[e.Mac = 1] = "Mac", e[e.Linux = 2] = "Linux", e[e.Windows = 3] = "Windows", e))(lh || {});
function uke(e) {
  switch (e) {
    case 0:
      return "Web";
    case 1:
      return "Mac";
    case 2:
      return "Linux";
    case 3:
      return "Windows";
  }
}
var mh = 0;
kp ? mh = 1 : gp ? mh = 3 : vp && (mh = 2);
var _n = gp,
  Ia = kp,
  oa = vp,
  q3 = L3,
  ch = RA,
  pke = RA && typeof go.importScripts == "function",
  _ke = pke ? go.origin : void 0,
  yl = x3,
  Tke = mh,
  Cs = To,
  ki = ih,
  H3;
(e => {
  function n() {
    return ki;
  }
  e.value = n;
  function a() {
    return ki.length === 2 ? ki === "en" : ki.length >= 3 ? ki[0] === "e" && ki[1] === "n" && ki[2] === "-" : !1;
  }
  e.isDefaultVariant = a;
  function r() {
    return ki === "en";
  }
  e.isDefault = r;
})(H3 || (H3 = {}));
var gke = typeof go.postMessage == "function" && !go.importScripts,
  SA = (() => {
    if (gke) {
      const e = [];
      go.addEventListener("message", a => {
        if (a.data && a.data.vscodeScheduleAsyncWork) for (let r = 0, s = e.length; r < s; r++) {
          const o = e[r];
          if (o.id === a.data.vscodeScheduleAsyncWork) {
            e.splice(r, 1), o.callback();
            return;
          }
        }
      });
      let n = 0;
      return a => {
        const r = ++n;
        e.push({
          id: r,
          callback: a
        }), go.postMessage({
          vscodeScheduleAsyncWork: r
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  Is = (e => (e[e.Windows = 1] = "Windows", e[e.Macintosh = 2] = "Macintosh", e[e.Linux = 3] = "Linux", e))(Is || {}),
  yA = kp || G3 ? 2 : gp ? 1 : 3,
  V3 = !0,
  W3 = !1;
function K3() {
  if (!W3) {
    W3 = !0;
    const e = new Uint8Array(2);
    e[0] = 1, e[1] = 2, V3 = new Uint16Array(e.buffer)[0] === 513;
  }
  return V3;
}
var CA = !!(Cs && Cs.indexOf("Chrome") >= 0),
  kke = !!(Cs && Cs.indexOf("Firefox") >= 0),
  vke = !!(!CA && Cs && Cs.indexOf("Safari") >= 0),
  $3 = !!(Cs && Cs.indexOf("Edg/") >= 0),
  CTt = !!(Cs && Cs.indexOf("Android") >= 0),
  hke = lt?.arch,
  fke = lt?.platform,
  ITt = lt?.versions?.node,
  Cl,
  IA = globalThis.vscode;
if (typeof IA < "u" && typeof IA.process < "u") {
  const e = IA.process;
  Cl = {
    get platform() {
      return e.platform;
    },
    get arch() {
      return e.arch;
    },
    get env() {
      return e.env;
    },
    cwd() {
      return e.cwd();
    }
  };
} else typeof process < "u" && typeof process?.versions?.node == "string" ? Cl = {
  get platform() {
    return process.platform;
  },
  get arch() {
    return process.arch;
  },
  get env() {
    return process.env;
  },
  cwd() {
    return process.env.VSCODE_CWD || process.cwd();
  }
} : Cl = {
  get platform() {
    return _n ? "win32" : Ia ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var Il = Cl.cwd,
  Al = Cl.env,
  Eke = Cl.platform,
  ATt = Cl.arch,
  Ft,
  AA = globalThis.vscode;
if (typeof AA < "u" && typeof AA.context < "u") {
  const e = AA.context.configuration();
  if (e) Ft = e.product;else throw new Error("Sandbox: unable to resolve product configuration from preload script.");
} else if (globalThis._VSCODE_PRODUCT_JSON && globalThis._VSCODE_PACKAGE_JSON) {
  if (Ft = globalThis._VSCODE_PRODUCT_JSON, Al.VSCODE_DEV, Al.VSCODE_DEV_ONBOARDING && Object.assign(Ft, {
    nameShort: `${Ft.nameShort} Onboarding`,
    nameLong: `${Ft.nameLong} Onboarding`,
    dataFolderName: `${Ft.dataFolderName}-onboarding`,
    serverDataFolderName: Ft.serverDataFolderName ? `${Ft.serverDataFolderName}-onboarding` : void 0
  }), !Ft.version) {
    const e = globalThis._VSCODE_PACKAGE_JSON;
    Object.assign(Ft, {
      version: e.version
    });
  }
} else Ft = {}, Object.keys(Ft).length === 0 && Object.assign(Ft, {
  version: "1.94.0-dev",
  nameShort: "Cursor Dev",
  nameLong: "Cursor Dev",
  applicationName: "cursor",
  dataFolderName: ".cursor",
  urlProtocol: "cursor",
  reportIssueUrl: "https://github.com/getcursor/cursor/issues/new",
  licenseName: "MIT",
  licenseUrl: "https://github.com/getcursor/cursor/",
  serverLicenseUrl: "https://github.com/getcursor/cursor/"
});
var Nl = Ft;
T();
function Rke(e) {
  return e.urlProtocol === "cursor-dev" ? "debug" : e.version.includes("nightly") || e.version.includes("-pre") ? "nightly" : "stable";
}
T(), T();
var NA = {
    extensionIsDev: !1,
    developmentTooling: !1,
    enableTraceSpanCollection: !0,
    enableEmbeddingsModelToggle: !1,
    enableCPPControlTokenToggle: !1,
    cursorPredictionOptions: !1,
    localMode: !1
  },
  Ske = "https://80ec2259ebfad12d8aa2afe6eb4f6dd5@metrics.cursor.sh/4508016051945472",
  yke = "https://0a7b82d23ca5f4635708bc8e9957e4bd@o4504648565915648.ingest.us.sentry.io/4509635758522369";
function ua() {
  return globalThis._CURSOR_SENTRY;
}
function Cke() {
  return {
    send: function (n) {
      const a = ua().buffer;
      return a.length < 64 && a.push(n), Promise.resolve({
        statusCode: 200
      });
    },
    flush: function (n) {
      return Promise.resolve(!0);
    }
  };
}
function Ike() {
  return {
    send: function (e) {
      return ua().transport.send(e);
    },
    flush: function (e) {
      return ua().transport.flush(e);
    }
  };
}
function Ake() {
  return {
    defaultIntegrations: [],
    dsn: NA.developmentTooling ? yke : Ske,
    maxBreadcrumbs: 200,
    transport: Ike
  };
}
globalThis._CURSOR_SENTRY === void 0 && (globalThis._CURSOR_SENTRY = {
  buffer: [],
  enabled: !0,
  allowCrashReportsWhenDisabled: !1,
  loggerSampleRate: 1,
  sentry: void 0,
  trace2SampleRate: NA.developmentTooling ? 1 : .01,
  internalSampleRate: 1,
  profilesSampleRate: 0,
  jsonStringifySampleRate: 0,
  replaysSessionSampleRate: 0,
  isInternalUser: !1,
  transport: Cke()
}), T();
var Nke = /[/\\]\.cursor(?:-dev|-lab|-nightly)?[/\\]extensions[/\\]([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+[/\\]/,
  Mke = /[/\\]\.cursor-server(?:-dev|-lab|-nightly)?[/\\]extensions[/\\]([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+(?:-universal)?[/\\]/,
  Oke = /[/\\]vscode[/\\]extensions[/\\]([a-zA-Z0-9_-]+)[/\\]/,
  Pke = /[/\\]\.cursor-server(?:-dev|-lab|-nightly)?[/\\]bin[/\\][a-zA-Z0-9_-]+[/\\][a-f0-9]+[/\\]extensions[/\\]([a-zA-Z0-9_-]+)[/\\]/;
function bke(e) {
  if (!e) return null;
  const n = e.match(Nke);
  if (n) return n[1];
  const a = e.match(Mke);
  if (a) return a[1];
  const r = e.match(Oke);
  if (r) return `vscode.${r[1]}`;
  const s = e.match(Pke);
  return s ? `vscode.${s[1]}` : null;
}
function Dke(e) {
  return e.startsWith("anysphere.") || e.startsWith("vscode.");
}
function Uke(e) {
  return !(e.exception?.values?.some(a => a.stacktrace?.frames?.some(r => {
    const s = bke(r.filename);
    return s && !Dke(s);
  })) ?? !1);
}
T();
var wke = ["renderer.debuggingData.", "renderer.memoryMonitor.", "client.ttft", "client.network_ttft"];
function MA(e) {
  for (const n of wke) if (e.startsWith(n)) return !0;
  return !1;
}
function z3() {
  const e = ua();
  return e.isInternalUser ? e.internalSampleRate : e.trace2SampleRate;
}
function Lke(e) {
  return MA(e) ? 1 : z3();
}
var Y3 = !1,
  hp = void 0,
  $r = void 0,
  j3 = void 0,
  X3 = void 0,
  J3 = void 0,
  Q3 = void 0;
function Z3(e) {
  return e[0] * 1e3 + e[1] / 1e6;
}
function Gke(e) {
  const n = {};
  for (const [a, r] of Object.entries(e)) r !== void 0 && (n[a] = typeof r == "string" ? r : String(r));
  return n["cursor.process"] = "extension_host", n;
}
function eB(e, n) {
  const a = e.spanContext();
  return {
    traceId: a.traceId,
    spanId: a.spanId,
    parentSpanId: e.parentSpanContext?.spanId,
    name: e.name,
    startTime: Z3(e.startTime),
    endTime: n ? Z3(e.endTime) : void 0,
    attributes: Gke(e.attributes),
    error: e.status?.code === 2
  };
}
var xke = class {
  onStart(e) {
    const n = globalThis._CURSOR_OTEL_LIVE_SPAN_SINK;
    if (n) try {
      n({
        kind: "started",
        span: eB(e, !1)
      });
    } catch {}
  }
  onEnd(e) {
    const n = globalThis._CURSOR_OTEL_LIVE_SPAN_SINK;
    if (n) try {
      n({
        kind: "ended",
        span: eB(e, !0)
      });
    } catch {}
  }
  async forceFlush() {}
  async shutdown() {}
};
async function Bke(e, n, a) {
  const r = X3 !== e || J3 !== n || Q3 !== a;
  if (!($r && !r)) {
    if ($r && r) {
      try {
        await $r.shutdown(), console.info("[initializeExtension] Shut down old OTLP exporter due to credential or ghost mode change");
      } catch (s) {
        console.error("[initializeExtension] Error shutting down old OTLP exporter", s);
      }
      $r = void 0;
    }
    try {
      const s = process.env.CURSOR_EXTENSION_HOST_ROLE ? `extension-host-${process.env.CURSOR_EXTENSION_HOST_ROLE}` : "extension-host",
        o = {
          authorization: `Bearer ${n}`,
          "x-ghost-mode": a ? "true" : "false",
          "x-cursor-client-version": s
        },
        i = `${e}/v1/traces`;
      $r = new rke({
        url: i,
        headers: o
      }), X3 = e, J3 = n, Q3 = a, console.info("[initializeExtension] OTLP exporter initialized/updated with direct backend connection");
    } catch (s) {
      throw console.error("[initializeExtension] Failed to initialize OTLP exporter", s), s;
    }
  }
}
globalThis._CURSOR_OTEL_INIT_EXPORTER = async (e, n, a) => {
  j3 = Bke(e, n, a).catch(r => {
    console.error("[initializeExtension] Error initializing OTLP exporter", r);
  }), await j3;
};
function Fke(e) {
  const n = eke.getSpan(e);
  return n && P3(n.spanContext()) ? n : void 0;
}
var qke = class {
  shouldSample(e, n, a, r, s, o) {
    return {
      decision: this._shouldSample(e, n, a, r, s, o)
    };
  }
  _shouldSample(e, n, a, r, s, o) {
    const i = Fke(e),
      l = i?.spanContext(),
      m = !i || l?.isRemote;
    if (l && P3(l) && l.traceId === n && l.isRemote) return Nc.RECORD_AND_SAMPLED;
    if (!m && l && l.traceId === n) return (l.traceFlags & b3.SAMPLED) === b3.SAMPLED ? Nc.RECORD_AND_SAMPLED : Nc.NOT_RECORD;
    if (MA(a)) return Nc.RECORD_AND_SAMPLED;
    const d = globalThis._CURSOR_OTEL_GET_SAMPLE_RATE,
      u = ua(),
      p = u.isInternalUser ? u.internalSampleRate : d ? d() : u.trace2SampleRate;
    return Math.random() < p ? Nc.RECORD_AND_SAMPLED : Nc.NOT_RECORD;
  }
  toString() {
    return "ExtensionHostSampler";
  }
};
function Hke(e) {
  const n = rh.platform(),
    a = rh.arch(),
    r = rh.release(),
    s = process.version,
    o = rh.hostname(),
    i = Nl.version || "0.0.1",
    l = Rke(Nl),
    m = process.env.CURSOR_LAYOUT,
    d = {
      "service.name": e,
      "service.version": i,
      "host.name": o,
      "os.type": n,
      "os.version": r,
      "process.runtime.name": "node",
      "process.runtime.version": s,
      "client.os.platform": n,
      "client.os.release": r,
      "client.arch": a,
      "client.node.version": s,
      "client.type": "extension-host",
      "os.platform": n,
      "os.arch": a,
      "os.release": r,
      "vscode.version": i,
      "vscode.channel": l,
      "github.client_commit.sha": Nl.commit ?? "unknown",
      "github.client_dev_commit.sha": Nl.devCommit ?? "unknown"
    };
  return m !== void 0 && m.length > 0 && (d.layout = m), nke(d);
}
function Vke() {
  if (!Y3) {
    Y3 = !0;
    try {
      const e = Ti.init({
        ...Ake(),
        integrations: [Ti.inboundFiltersIntegration(), Ti.functionToStringIntegration(), Ti.linkedErrorsIntegration(), Ti.dedupeIntegration()],
        beforeSend(l) {
          return Uke(l) ? l : null;
        },
        skipOpenTelemetrySetup: !0
      });
      ua().sentry = Ti, process.env.CURSOR_EXTENSION_HOST_ROLE && Ti.setTag("extension_host_role", process.env.CURSOR_EXTENSION_HOST_ROLE), process.env.CURSOR_LAYOUT && Ti.setTag("layout", process.env.CURSOR_LAYOUT);
      const n = {
        verbose: (...l) => {
          console.debug("[otel.verbose]", ...l);
        },
        debug: (...l) => {
          console.debug("[otel.debug]", ...l);
        },
        info: (...l) => {
          console.info("[otel.info]", ...l);
        },
        warn: (...l) => {
          console.warn("[otel.warn]", ...l);
        },
        error: (...l) => {
          console.error("[otel.error]", ...l);
        }
      };
      Qge.setLogger(n, Zge.ERROR);
      const a = process.env.CURSOR_EXTENSION_HOST_ROLE ? `extension-host-${process.env.CURSOR_EXTENSION_HOST_ROLE}` : "extension-host",
        r = Hke(a),
        s = {
          export: (l, m) => {
            if (!ua().enabled) {
              m({
                code: D3.SUCCESS
              });
              return;
            }
            if ($r) {
              const d = $r;
              setImmediate(() => d.export(l, m));
            } else m({
              code: D3.SUCCESS
            });
          },
          shutdown: async () => {
            $r && (await $r.shutdown());
          },
          forceFlush: async () => {
            $r && (await $r.forceFlush());
          }
        },
        o = new ake(s, {
          maxExportBatchSize: 64,
          maxQueueSize: 512,
          scheduledDelayMillis: 1e3,
          exportTimeoutMillis: 1e4
        });
      hp = new tke({
        resource: r,
        sampler: new qke(),
        spanProcessors: [o, new xke()]
      }), hp.register();
      const i = async () => {
        if (hp) try {
          await hp.shutdown(), console.info("[initializeExtension] OpenTelemetry tracing shut down");
        } catch (l) {
          console.error("Error shutting down OpenTelemetry TracerProvider", l);
        }
        hp = void 0;
      };
      process.on("exit", () => {
        i().catch(l => console.error("Error during cleanup", l));
      });
    } catch (e) {
      console.error("Failed to initialize tracing in extension process", e);
    }
  }
}
Vke();
var Wke = uA(Z2(), 1);
import * as nB from "net";
import { rmSync as Kke } from "fs";
T(), T(), T(), T();
var aB, tB;
function OA(e, n) {
  const a = Object.create(null);
  for (const r of e) {
    const s = n(r);
    let o = a[s];
    o || (o = a[s] = []), o.push(r);
  }
  return a;
}
function $ke(e, n) {
  const a = [],
    r = [];
  for (const s of e) n.has(s) || a.push(s);
  for (const s of n) e.has(s) || r.push(s);
  return {
    removed: a,
    added: r
  };
}
var MTt = class {
  constructor(e, n) {
    this.toKey = n, this._map = new Map(), this[aB] = "SetWithKey";
    for (const a of e) this.add(a);
  }
  get size() {
    return this._map.size;
  }
  add(e) {
    const n = this.toKey(e);
    return this._map.set(n, e), this;
  }
  delete(e) {
    return this._map.delete(this.toKey(e));
  }
  has(e) {
    return this._map.has(this.toKey(e));
  }
  *entries() {
    for (const e of this._map.values()) yield [e, e];
  }
  keys() {
    return this.values();
  }
  *values() {
    for (const e of this._map.values()) yield e;
  }
  clear() {
    this._map.clear();
  }
  forEach(e, n) {
    this._map.forEach(a => e.call(n, a, a, this));
  }
  [(tB = Symbol.iterator, aB = Symbol.toStringTag, tB)]() {
    return this.values();
  }
};
T();
var zke = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? zr.isErrorNoTelemetry(e) ? new zr(e.message + `

` + e.stack) : new Error(e.message + `

` + e.stack) : e;
        }, 0);
      };
    }
    addListener(e) {
      return this.listeners.push(e), () => {
        this._removeListener(e);
      };
    }
    emit(e) {
      this.listeners.forEach(n => {
        n(e);
      });
    }
    _removeListener(e) {
      this.listeners.splice(this.listeners.indexOf(e), 1);
    }
    setUnexpectedErrorHandler(e) {
      this.unexpectedErrorHandler = e;
    }
    getUnexpectedErrorHandler() {
      return this.unexpectedErrorHandler;
    }
    onUnexpectedError(e) {
      this.unexpectedErrorHandler(e), this.emit(e);
    }
    onUnexpectedExternalError(e) {
      this.unexpectedErrorHandler(e);
    }
  },
  dh = new zke();
function PA(e) {
  dh.setUnexpectedErrorHandler(e);
}
function Yke(e) {
  if (!e || typeof e != "object") return !1;
  const n = e;
  return n.code === "EPIPE" && n.syscall?.toUpperCase() === "WRITE";
}
function On(e) {
  qt(e) || dh.onUnexpectedError(e);
}
function rB(e) {
  qt(e) || dh.onUnexpectedExternalError(e);
}
function vi(e) {
  if (e instanceof Error) {
    const {
        name: n,
        message: a,
        cause: r
      } = e,
      s = e.stacktrace || e.stack;
    return {
      $isError: !0,
      name: n,
      message: a,
      stack: s,
      noTelemetry: zr.isErrorNoTelemetry(e),
      cause: r ? vi(r) : void 0,
      code: e.code
    };
  }
  return e;
}
var uh = "Canceled";
function qt(e) {
  return e instanceof Fa ? !0 : e instanceof Error && e.name === uh && e.message === uh;
}
var Fa = class extends Error {
  constructor() {
    if (super(uh), this.name = this.message, mB && typeof console < "u" && lB()) {
      const e = new Error().stack ?? "";
      oB.some(n => e.includes(n)) && console.trace("[DebugCancellation] CancellationError created");
    }
  }
};
function fp() {
  const e = new Error(uh);
  return e.name = e.message, e;
}
function Ze(e) {
  return e ? new Error(`Illegal argument: ${e}`) : new Error("Illegal argument");
}
function bA(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
var Ml = class extends TypeError {
  constructor(e) {
    super(e ? `${e} is read-only and cannot be changed` : "Cannot change read-only property");
  }
};
function DA(e) {
  return e ? e.message ? e.message : e.stack ? e.stack.split(`
`)[0] : String(e) : "Error";
}
var jke = class extends Error {
    constructor(e) {
      super("NotImplemented"), e && (this.message = e);
    }
  },
  UA = class extends Error {
    constructor(e) {
      super("NotSupported"), e && (this.message = e);
    }
  },
  zr = class d2 extends Error {
    constructor(n) {
      super(n), this.name = "CodeExpectedError";
    }
    static fromError(n) {
      if (n instanceof d2) return n;
      const a = new d2();
      return a.message = n.message, a.stack = n.stack, a;
    }
    static isErrorNoTelemetry(n) {
      return n.name === "CodeExpectedError";
    }
  },
  sB = class Jpe extends Error {
    constructor(n) {
      super(n || "An unexpected bug occurred."), Object.setPrototypeOf(this, Jpe.prototype);
    }
  },
  oB = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  Xke = 5e3,
  iB = 0;
function lB() {
  const e = Date.now();
  return e < iB ? !1 : (iB = e + Xke, !0);
}
var mB = !1;
function Jke() {
  return mB;
}
T();
function ph(e, n) {
  const a = this;
  let r = !1,
    s;
  return function () {
    if (r) return s;
    if (r = !0, n) try {
      s = e.apply(a, arguments);
    } finally {
      n();
    } else s = e.apply(a, arguments);
    return s;
  };
}
T(), T(), T();
function Qke(e, n, a = 0, r = e.length) {
  let s = a,
    o = r;
  for (; s < o;) {
    const i = Math.floor((s + o) / 2);
    n(e[i]) ? s = i + 1 : o = i;
  }
  return s - 1;
}
function Zke(e, n, a = 0, r = e.length) {
  let s = a,
    o = r;
  for (; s < o;) {
    const i = Math.floor((s + o) / 2);
    n(e[i]) ? o = i : s = i + 1;
  }
  return s;
}
var eve = class Qpe {
  constructor(n) {
    this._array = n, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(n) {
    if (Qpe.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const r of this._array) if (this._prevFindLastPredicate(r) && !n(r)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = n;
    }
    const a = Qke(this._array, n, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = a + 1, a === -1 ? void 0 : this._array[a];
  }
};
eve.assertInvariants = !1;
function fr(e, n, a = (r, s) => r === s) {
  if (e === n) return !0;
  if (!e || !n || e.length !== n.length) return !1;
  for (let r = 0, s = e.length; r < s; r++) if (!a(e[r], n[r])) return !1;
  return !0;
}
function nve(e, n) {
  const a = [];
  let r;
  for (const s of e.slice(0).sort(n)) !r || n(r[0], s) !== 0 ? (r = [s], a.push(r)) : r.push(s);
  return a;
}
function cB(e, n, a) {
  const r = [];
  function s(l, m, d) {
    if (m === 0 && d.length === 0) return;
    const u = r[r.length - 1];
    u && u.start + u.deleteCount === l ? (u.deleteCount += m, u.toInsert.push(...d)) : r.push({
      start: l,
      deleteCount: m,
      toInsert: d
    });
  }
  let o = 0,
    i = 0;
  for (;;) {
    if (o === e.length) {
      s(o, 0, n.slice(i));
      break;
    }
    if (i === n.length) {
      s(o, e.length - o, []);
      break;
    }
    const l = e[o],
      m = n[i],
      d = a(l, m);
    d === 0 ? (o += 1, i += 1) : d < 0 ? (s(o, 1, []), o += 1) : d > 0 && (s(o, 0, [m]), i += 1);
  }
  return r;
}
function ave(e, n, a) {
  const r = cB(e, n, a),
    s = [],
    o = [];
  for (const i of r) s.push(...e.slice(i.start, i.start + i.deleteCount)), o.push(...i.toInsert);
  return {
    removed: s,
    added: o
  };
}
function tve(e, n, a, r, s) {
  return a === 0 ? Promise.resolve([]) : new Promise((o, i) => {
    (async () => {
      const l = e.length,
        m = e.slice(0, a).sort(n);
      for (let d = a, u = Math.min(a + r, l); d < l; d = u, u = Math.min(u + r, l)) {
        if (d > a && (await new Promise(p => setTimeout(p))), s && s.isCancellationRequested) throw new Fa();
        rve(e, n, m, d, u);
      }
      return m;
    })().then(o, i);
  });
}
function rve(e, n, a, r, s) {
  for (const o = a.length; r < s; r++) {
    const i = e[r];
    if (n(i, a[o - 1]) < 0) {
      a.pop();
      const l = Zke(a, m => n(i, m) < 0);
      a.splice(l, 0, i);
    }
  }
}
function ka(e) {
  return e.filter(n => !!n);
}
function sve(e) {
  let n = 0;
  for (let a = 0; a < e.length; a++) e[a] && (e[n] = e[a], n += 1);
  e.length = n;
}
function wA(e) {
  return !Array.isArray(e) || e.length === 0;
}
function Ep(e) {
  return Array.isArray(e) && e.length > 0;
}
function Mc(e, n = a => a) {
  const a = new Set();
  return e.filter(r => {
    const s = n(r);
    return a.has(s) ? !1 : (a.add(s), !0);
  });
}
function dB(e, n) {
  let a;
  if (typeof n == "number") {
    let r = n;
    a = () => {
      const s = Math.sin(r++) * 179426549;
      return s - Math.floor(s);
    };
  } else a = Math.random;
  for (let r = e.length - 1; r > 0; r -= 1) {
    const s = Math.floor(a() * (r + 1)),
      o = e[r];
    e[r] = e[s], e[s] = o;
  }
}
function _h(e, n) {
  return Array.isArray(e) ? e.map(n) : n(e);
}
function As(e) {
  return Array.isArray(e) ? e : [e];
}
var LA;
(e => {
  function n(o) {
    return o < 0;
  }
  e.isLessThan = n;
  function a(o) {
    return o <= 0;
  }
  e.isLessThanOrEqual = a;
  function r(o) {
    return o > 0;
  }
  e.isGreaterThan = r;
  function s(o) {
    return o === 0;
  }
  e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(LA || (LA = {}));
function ove(e, n) {
  return (a, r) => n(e(a), e(r));
}
var ive = (e, n) => e - n,
  uB = class u2 {
    constructor(n) {
      this.iterate = n;
    }
    forEach(n) {
      this.iterate(a => (n(a), !0));
    }
    toArray() {
      const n = [];
      return this.iterate(a => (n.push(a), !0)), n;
    }
    filter(n) {
      return new u2(a => this.iterate(r => n(r) ? a(r) : !0));
    }
    map(n) {
      return new u2(a => this.iterate(r => a(n(r))));
    }
    some(n) {
      let a = !1;
      return this.iterate(r => (a = n(r), !a)), a;
    }
    findFirst(n) {
      let a;
      return this.iterate(r => n(r) ? (a = r, !1) : !0), a;
    }
    findLast(n) {
      let a;
      return this.iterate(r => (n(r) && (a = r), !0)), a;
    }
    findLastMaxBy(n) {
      let a,
        r = !0;
      return this.iterate(s => ((r || LA.isGreaterThan(n(s, a))) && (r = !1, a = s), !0)), a;
    }
  };
uB.empty = new uB(e => {}), T();
var pB, _B, TB;
function lve(e, n, a) {
  let r = e.get(n);
  return r === void 0 && (r = a, e.set(n, r)), r;
}
var mve = class {
  constructor(e, n) {
    this.uri = e, this.value = n;
  }
};
function cve(e) {
  return Array.isArray(e);
}
var gB = class fk {
  constructor(n, a) {
    if (this[pB] = "ResourceMap", n instanceof fk) this.map = new Map(n.map), this.toKey = a ?? fk.defaultToKey;else if (cve(n)) {
      this.map = new Map(), this.toKey = a ?? fk.defaultToKey;
      for (const [r, s] of n) this.set(r, s);
    } else this.map = new Map(), this.toKey = n ?? fk.defaultToKey;
  }
  set(n, a) {
    return this.map.set(this.toKey(n), new mve(n, a)), this;
  }
  get(n) {
    return this.map.get(this.toKey(n))?.value;
  }
  has(n) {
    return this.map.has(this.toKey(n));
  }
  get size() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  delete(n) {
    return this.map.delete(this.toKey(n));
  }
  forEach(n, a) {
    typeof a < "u" && (n = n.bind(a));
    for (const [r, s] of this.map) n(s.value, s.uri, this);
  }
  *values() {
    for (const n of this.map.values()) yield n.value;
  }
  *keys() {
    for (const n of this.map.values()) yield n.uri;
  }
  *entries() {
    for (const n of this.map.values()) yield [n.uri, n.value];
  }
  *[(pB = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, n] of this.map) yield [n.uri, n.value];
  }
};
gB.defaultToKey = e => e.toString();