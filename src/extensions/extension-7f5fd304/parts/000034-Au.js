class Au {
    constructor(e, n) {
      this.socketPath = e, this.shadowServer = n;
    }
    async start() {
      o.info("Starting shadow server", {
        socketPath: this.socketPath
      });
      if (!("win32" === process.platform)) {
        const e = Mu.dirname(this.socketPath);
        Fu.existsSync(e) || (Fu.mkdirSync(e, {
          recursive: !0
        }), o.info("Created directory for socket path", {
          directory: e
        })), Fu.existsSync(this.socketPath) && (Fu.unlinkSync(this.socketPath), o.info("Deleted existing socket file", {
          socketPath: this.socketPath
        }));
      }
      const e = Fn({
        routes: e => e.service(Du, this.shadowServer)
      });
      this.server = An.createServer(e), this.server.listen(this.socketPath), o.info("Listening on socket path", {
        socketPath: this.socketPath
      });
    }
    dispose() {
      this.server?.close();
    }
  }
  class Lu {
    async start(e, n) {
      void 0 === this.server ? (this.server = new Au(e, n), await this.server.start()) : o.warn("Shadow server already started; not starting again.");
    }
    dispose() {
      void 0 !== this.server && this.server.dispose();
    }
  }
  function Cu(e) {
    const n = new Lu();
    e.subscriptions.push(n), e.subscriptions.push(r.cursor.registerShadowServerProvider(n));
  }
  const Uu = exports;
  for (var Ju in a) Uu[Ju] = a[Ju];
  a.__esModule && Object.defineProperty(Uu, "__esModule", {
    value: !0
  });