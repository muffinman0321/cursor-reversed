"use strict";

  var mT = Oe && Oe.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    _T = Oe && Oe.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Ra = Oe && Oe.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && mT(t, e, r[i]);
        return _T(t, e), t;
      };
    })();
  Object.defineProperty(Oe, "__esModule", {
    value: !0
  });
  Oe.ProposedFeatures = Oe.LanguageClient = Oe.BaseLanguageClient = Oe.ShutdownMode = Oe.MessageTransports = Oe.SuspendMode = Oe.State = Oe.CloseAction = Oe.ErrorAction = Oe.RevealOutputChannelOn = void 0;
  var se = require("vscode"),
    L = oe(),
    yT = Ra(T_()),
    vT = Ra(q_()),
    gn = Ra(Zt()),
    Sa = Lo(),
    hv = Ra(Le()),
    bT = td(),
    Rt = me(),
    CT = Dd(),
    oh = ly(),
    pv = hy(),
    Wi = vy(),
    wT = by(),
    DT = Cy(),
    ST = wy(),
    PT = Sy(),
    RT = Py(),
    TT = Qd(),
    OT = Ty(),
    ET = Oy(),
    qT = Ey(),
    xT = qy(),
    MT = xy(),
    IT = My(),
    NT = Ny(),
    sh = jy(),
    jT = Ay(),
    FT = ky(),
    LT = Hy(),
    AT = Wy(),
    kT = zy(),
    $T = Ky(),
    HT = By(),
    UT = Gy(),
    WT = Jy(),
    zT = Qy(),
    KT = Zy(),
    BT = tv(),
    VT = nv(),
    zi = sv(),
    GT = ov(),
    XT = uv(),
    JT = lv(),
    QT = fv(),
    ii;
  (function (n) {
    n[n.Debug = 0] = "Debug", n[n.Info = 1] = "Info", n[n.Warn = 2] = "Warn", n[n.Error = 3] = "Error", n[n.Never = 4] = "Never";
  })(ii || (Oe.RevealOutputChannelOn = ii = {}));
  var $s;
  (function (n) {
    n[n.Continue = 1] = "Continue", n[n.Shutdown = 2] = "Shutdown";
  })($s || (Oe.ErrorAction = $s = {}));
  var kr;
  (function (n) {
    n[n.DoNotRestart = 1] = "DoNotRestart", n[n.Restart = 2] = "Restart";
  })(kr || (Oe.CloseAction = kr = {}));
  var Ki;
  (function (n) {
    n[n.Stopped = 1] = "Stopped", n[n.Starting = 3] = "Starting", n[n.StartFailed = 4] = "StartFailed", n[n.Running = 2] = "Running";
  })(Ki || (Oe.State = Ki = {}));
  var gv;
  (function (n) {
    n.off = "off", n.on = "on";
  })(gv || (Oe.SuspendMode = gv = {}));
  var ah;
  (function (n) {
    function e(t) {
      return t == null ? !1 : typeof t == "boolean" || typeof t == "object" && t !== null && gn.stringArray(t.enabledCommands) ? t : !1;
    }
    n.sanitizeIsTrusted = e;
  })(ah || (ah = {}));
  var ch = class {
      client;
      maxRestartCount;
      restarts;
      constructor(e, t) {
        this.client = e, this.maxRestartCount = t, this.restarts = [];
      }
      error(e, t, r) {
        return r && r <= 3 ? {
          action: $s.Continue
        } : {
          action: $s.Shutdown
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
    fe;
  (function (n) {
    n.Initial = "initial", n.Starting = "starting", n.StartFailed = "startFailed", n.Running = "running", n.Stopping = "stopping", n.Stopped = "stopped";
  })(fe || (fe = {}));
  var mv;
  (function (n) {
    function e(t) {
      return t && L.MessageReader.is(t.reader) && L.MessageWriter.is(t.writer);
    }
    n.is = e;
  })(mv || (Oe.MessageTransports = mv = {}));
  var Ar;
  (function (n) {
    n.Restart = "restart", n.Stop = "stop";
  })(Ar || (Oe.ShutdownMode = Ar = {}));