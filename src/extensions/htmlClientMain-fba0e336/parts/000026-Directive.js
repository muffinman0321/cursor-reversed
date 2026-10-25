"use strict";

  var wT = Ee && Ee.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    DT = Ee && Ee.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Sa = Ee && Ee.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && wT(t, e, r[i]);
        return DT(t, e), t;
      };
    })();
  Object.defineProperty(Ee, "__esModule", {
    value: !0
  });
  Ee.ProposedFeatures = Ee.LanguageClient = Ee.BaseLanguageClient = Ee.ShutdownMode = Ee.MessageTransports = Ee.SuspendMode = Ee.State = Ee.CloseAction = Ee.ErrorAction = Ee.RevealOutputChannelOn = void 0;
  var ce = require("vscode"),
    L = ue(),
    ST = Sa(Qy()),
    PT = Sa(e_()),
    yn = Sa(nn()),
    wa = Bo(),
    uv = Sa(Ae()),
    RT = _d(),
    xt = ye(),
    TT = Vl(),
    th = o_(),
    lv = u_(),
    Ui = g_(),
    OT = m_(),
    ET = y_(),
    xT = __(),
    qT = b_(),
    MT = C_(),
    IT = Bd(),
    NT = D_(),
    jT = S_(),
    FT = P_(),
    LT = R_(),
    AT = T_(),
    kT = O_(),
    $T = x_(),
    eh = q_(),
    HT = N_(),
    UT = j_(),
    WT = L_(),
    zT = k_(),
    KT = $_(),
    BT = H_(),
    VT = U_(),
    GT = z_(),
    XT = B_(),
    JT = V_(),
    QT = X_(),
    YT = Q_(),
    ZT = Y_(),
    Wi = tv(),
    eO = nv(),
    tO = sv(),
    nO = ov(),
    rO = cv(),
    ri;
  (function (n) {
    n[n.Debug = 0] = "Debug", n[n.Info = 1] = "Info", n[n.Warn = 2] = "Warn", n[n.Error = 3] = "Error", n[n.Never = 4] = "Never";
  })(ri || (Ee.RevealOutputChannelOn = ri = {}));
  var ks;
  (function (n) {
    n[n.Continue = 1] = "Continue", n[n.Shutdown = 2] = "Shutdown";
  })(ks || (Ee.ErrorAction = ks = {}));
  var kr;
  (function (n) {
    n[n.DoNotRestart = 1] = "DoNotRestart", n[n.Restart = 2] = "Restart";
  })(kr || (Ee.CloseAction = kr = {}));
  var zi;
  (function (n) {
    n[n.Stopped = 1] = "Stopped", n[n.Starting = 3] = "Starting", n[n.StartFailed = 4] = "StartFailed", n[n.Running = 2] = "Running";
  })(zi || (Ee.State = zi = {}));
  var dv;
  (function (n) {
    n.off = "off", n.on = "on";
  })(dv || (Ee.SuspendMode = dv = {}));
  var nh;
  (function (n) {
    function e(t) {
      return t == null ? !1 : typeof t == "boolean" || typeof t == "object" && t !== null && yn.stringArray(t.enabledCommands) ? t : !1;
    }
    n.sanitizeIsTrusted = e;
  })(nh || (nh = {}));
  var rh = class {
      client;
      maxRestartCount;
      restarts;
      constructor(e, t) {
        this.client = e, this.maxRestartCount = t, this.restarts = [];
      }
      error(e, t, r) {
        return r && r <= 3 ? {
          action: ks.Continue
        } : {
          action: ks.Shutdown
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
    pe;
  (function (n) {
    n.Initial = "initial", n.Starting = "starting", n.StartFailed = "startFailed", n.Running = "running", n.Stopping = "stopping", n.Stopped = "stopped";
  })(pe || (pe = {}));
  var fv;
  (function (n) {
    function e(t) {
      return t && L.MessageReader.is(t.reader) && L.MessageWriter.is(t.writer);
    }
    n.is = e;
  })(fv || (Ee.MessageTransports = fv = {}));
  var Ar;
  (function (n) {
    n.Restart = "restart", n.Stop = "stop";
  })(Ar || (Ee.ShutdownMode = Ar = {}));