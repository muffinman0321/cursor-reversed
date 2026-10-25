Ee.BaseLanguageClient = Da;
  var sh = class extends Da {
    serverOptions;
    constructor(e, t, r, i) {
      super(e, t, i), this.serverOptions = r;
    }
    async createMessageTransports(e) {
      return this.serverOptions();
    }
  };
  Ee.LanguageClient = sh;
  var oh = class {
    error(e) {
      (0, L.RAL)().console.error(e);
    }
    warn(e) {
      (0, L.RAL)().console.warn(e);
    }
    info(e) {
      (0, L.RAL)().console.info(e);
    }
    log(e) {
      (0, L.RAL)().console.log(e);
    }
  };
  function iO(n, e, t, r, i) {
    let s = new oh(),
      o = (0, L.createProtocolConnection)(n, e, s, i);
    return o.onError(c => {
      t(c[0], c[1], c[2]);
    }), o.onClose(r), {
      listen: () => o.listen(),
      sendRequest: o.sendRequest,
      onRequest: o.onRequest,
      hasPendingResponse: o.hasPendingResponse,
      sendNotification: o.sendNotification,
      onNotification: o.onNotification,
      onProgress: o.onProgress,
      sendProgress: o.sendProgress,
      trace: (c, u, f) => {
        let p = {
          sendNotification: !1,
          traceFormat: L.TraceFormat.Text
        };
        return f === void 0 ? o.trace(c, u, p) : (yn.boolean(f), o.trace(c, u, f));
      },
      initialize: c => o.sendRequest(L.InitializeRequest.type, c),
      shutdown: () => o.sendRequest(L.ShutdownRequest.type, void 0),
      exit: () => o.sendNotification(L.ExitNotification.type),
      end: () => o.end(),
      dispose: () => o.dispose()
    };
  }
  var ah;
  (function (n) {
    function e(t) {
      return [];
    }
    n.createAll = e;
  })(ah || (Ee.ProposedFeatures = ah = {}));