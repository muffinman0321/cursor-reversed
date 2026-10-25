"use strict";

  var qT = Te && Te.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    MT = Te && Te.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Oa = Te && Te.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && qT(t, e, r[i]);
        return MT(t, e), t;
      };
    })();
  Object.defineProperty(Te, "__esModule", {
    value: !0
  });
  Te.ProposedFeatures = Te.LanguageClient = Te.BaseLanguageClient = Te.ShutdownMode = Te.MessageTransports = Te.SuspendMode = Te.State = Te.CloseAction = Te.ErrorAction = Te.RevealOutputChannelOn = void 0;
  var oe = require("vscode"),
    k = ae(),
    IT = Oa(s_()),
    jT = Oa(c_()),
    hn = Oa(Yt()),
    Ra = Jo(),
    yv = Oa(Fe()),
    NT = Pd(),
    Tt = ye(),
    FT = ed(),
    ch = p_(),
    _v = y_(),
    Wi = S_(),
    LT = D_(),
    AT = P_(),
    kT = R_(),
    $T = O_(),
    HT = E_(),
    UT = Zd(),
    WT = q_(),
    zT = M_(),
    KT = I_(),
    BT = j_(),
    GT = N_(),
    VT = F_(),
    XT = A_(),
    ah = k_(),
    JT = U_(),
    QT = W_(),
    YT = K_(),
    ZT = G_(),
    eO = V_(),
    tO = X_(),
    nO = J_(),
    rO = Y_(),
    iO = ev(),
    sO = tv(),
    oO = rv(),
    aO = sv(),
    cO = ov(),
    zi = uv(),
    uO = lv(),
    lO = hv(),
    dO = pv(),
    fO = mv(),
    ii;
  (function (n) {
    n[n.Debug = 0] = "Debug", n[n.Info = 1] = "Info", n[n.Warn = 2] = "Warn", n[n.Error = 3] = "Error", n[n.Never = 4] = "Never";
  })(ii || (Te.RevealOutputChannelOn = ii = {}));
  var Hs;
  (function (n) {
    n[n.Continue = 1] = "Continue", n[n.Shutdown = 2] = "Shutdown";
  })(Hs || (Te.ErrorAction = Hs = {}));
  var kr;
  (function (n) {
    n[n.DoNotRestart = 1] = "DoNotRestart", n[n.Restart = 2] = "Restart";
  })(kr || (Te.CloseAction = kr = {}));
  var Ki;
  (function (n) {
    n[n.Stopped = 1] = "Stopped", n[n.Starting = 3] = "Starting", n[n.StartFailed = 4] = "StartFailed", n[n.Running = 2] = "Running";
  })(Ki || (Te.State = Ki = {}));
  var vv;
  (function (n) {
    n.off = "off", n.on = "on";
  })(vv || (Te.SuspendMode = vv = {}));
  var uh;
  (function (n) {
    function e(t) {
      return t == null ? !1 : typeof t == "boolean" || typeof t == "object" && t !== null && hn.stringArray(t.enabledCommands) ? t : !1;
    }
    n.sanitizeIsTrusted = e;
  })(uh || (uh = {}));
  var lh = class {
      client;
      maxRestartCount;
      restarts;
      constructor(e, t) {
        this.client = e, this.maxRestartCount = t, this.restarts = [];
      }
      error(e, t, r) {
        return r && r <= 3 ? {
          action: Hs.Continue
        } : {
          action: Hs.Shutdown
        };
      }
      closed() {
        return this.restarts.push(Date.now()), this.restarts.length <= this.maxRestartCount ? {
          action: kr.Restart
        } : this.restarts[this.restarts.length - 1] - this.restarts[0] <= 180 * 1e3 ? {
          action: kr.DoNotRestart,
          message: `The ${this.client.name} server crashed ${this.maxRestartCount + 1} times in the last 3 minutes. The server will not be restarted. See the output for more information.`
        } : (this.restarts.shift(), {
          action: kr.Restart
        });
      }
    },
    he;
  (function (n) {
    n.Initial = "initial", n.Starting = "starting", n.StartFailed = "startFailed", n.Running = "running", n.Stopping = "stopping", n.Stopped = "stopped";
  })(he || (he = {}));
  var bv;
  (function (n) {
    function e(t) {
      return t && k.MessageReader.is(t.reader) && k.MessageWriter.is(t.writer);
    }
    n.is = e;
  })(bv || (Te.MessageTransports = bv = {}));
  var Ar;
  (function (n) {
    n.Restart = "restart", n.Stop = "stop";
  })(Ar || (Te.ShutdownMode = Ar = {}));