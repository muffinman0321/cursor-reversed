Oe.BaseLanguageClient = Pa;
  var lh = class extends Pa {
    serverOptions;
    constructor(e, t, r, i) {
      super(e, t, i), this.serverOptions = r;
    }
    async createMessageTransports(e) {
      return this.serverOptions();
    }
  };
  Oe.LanguageClient = lh;
  var dh = class {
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
  function YT(n, e, t, r, i) {
    let s = new dh(),
      o = (0, L.createProtocolConnection)(n, e, s, i);
    return o.onError(u => {
      t(u[0], u[1], u[2]);
    }), o.onClose(r), {
      listen: () => o.listen(),
      sendRequest: o.sendRequest,
      onRequest: o.onRequest,
      hasPendingResponse: o.hasPendingResponse,
      sendNotification: o.sendNotification,
      onNotification: o.onNotification,
      onProgress: o.onProgress,
      sendProgress: o.sendProgress,
      trace: (u, l, f) => {
        let h = {
          sendNotification: !1,
          traceFormat: L.TraceFormat.Text
        };
        return f === void 0 ? o.trace(u, l, h) : (gn.boolean(f), o.trace(u, l, f));
      },
      initialize: u => o.sendRequest(L.InitializeRequest.type, u),
      shutdown: () => o.sendRequest(L.ShutdownRequest.type, void 0),
      exit: () => o.sendNotification(L.ExitNotification.type),
      end: () => o.end(),
      dispose: () => o.dispose()
    };
  }
  var fh;
  (function (n) {
    function e(t) {
      return [];
    }
    n.createAll = e;
  })(fh || (Oe.ProposedFeatures = fh = {}));