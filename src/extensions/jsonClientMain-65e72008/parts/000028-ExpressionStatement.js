Te.BaseLanguageClient = Ta;
  var fh = class extends Ta {
    serverOptions;
    constructor(e, t, r, i) {
      super(e, t, i), this.serverOptions = r;
    }
    async createMessageTransports(e) {
      return this.serverOptions();
    }
  };
  Te.LanguageClient = fh;
  var hh = class {
    error(e) {
      (0, k.RAL)().console.error(e);
    }
    warn(e) {
      (0, k.RAL)().console.warn(e);
    }
    info(e) {
      (0, k.RAL)().console.info(e);
    }
    log(e) {
      (0, k.RAL)().console.log(e);
    }
  };
  function hO(n, e, t, r, i) {
    let s = new hh(),
      o = (0, k.createProtocolConnection)(n, e, s, i);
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
      trace: (c, l, d) => {
        let h = {
          sendNotification: !1,
          traceFormat: k.TraceFormat.Text
        };
        return d === void 0 ? o.trace(c, l, h) : (hn.boolean(d), o.trace(c, l, d));
      },
      initialize: c => o.sendRequest(k.InitializeRequest.type, c),
      shutdown: () => o.sendRequest(k.ShutdownRequest.type, void 0),
      exit: () => o.sendNotification(k.ExitNotification.type),
      end: () => o.end(),
      dispose: () => o.dispose()
    };
  }
  var ph;
  (function (n) {
    function e(t) {
      return [];
    }
    n.createAll = e;
  })(ph || (Te.ProposedFeatures = ph = {}));