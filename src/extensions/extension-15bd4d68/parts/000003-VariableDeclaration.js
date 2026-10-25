var bE = f(ru => {
  "use strict";

  Object.defineProperty(ru, "__esModule", {
    value: !0
  });
  var hE = require("util"),
    Er = Qa(),
    Xa = class t extends Er.AbstractMessageBuffer {
      constructor(e = "utf-8") {
        super(e);
      }
      emptyBuffer() {
        return t.emptyBuffer;
      }
      fromString(e, n) {
        return Buffer.from(e, n);
      }
      toString(e, n) {
        return e instanceof Buffer ? e.toString(n) : new hE.TextDecoder(n).decode(e);
      }
      asNative(e, n) {
        return n === void 0 ? e instanceof Buffer ? e : Buffer.from(e) : e instanceof Buffer ? e.slice(0, n) : Buffer.from(e, 0, n);
      }
      allocNative(e) {
        return Buffer.allocUnsafe(e);
      }
    };
  Xa.emptyBuffer = Buffer.allocUnsafe(0);
  var eu = class {
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), Er.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), Er.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), Er.Disposable.create(() => this.stream.off("end", e));
      }
      onData(e) {
        return this.stream.on("data", e), Er.Disposable.create(() => this.stream.off("data", e));
      }
    },
    tu = class {
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), Er.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), Er.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), Er.Disposable.create(() => this.stream.off("end", e));
      }
      write(e, n) {
        return new Promise((r, i) => {
          let o = a => {
            a == null ? r() : i(a);
          };
          typeof e == "string" ? this.stream.write(e, n, o) : this.stream.write(e, o);
        });
      }
      end() {
        this.stream.end();
      }
    },
    TE = Object.freeze({
      messageBuffer: Object.freeze({
        create: t => new Xa(t)
      }),
      applicationJson: Object.freeze({
        encoder: Object.freeze({
          name: "application/json",
          encode: (t, e) => {
            try {
              return Promise.resolve(Buffer.from(JSON.stringify(t, void 0, 0), e.charset));
            } catch (n) {
              return Promise.reject(n);
            }
          }
        }),
        decoder: Object.freeze({
          name: "application/json",
          decode: (t, e) => {
            try {
              return t instanceof Buffer ? Promise.resolve(JSON.parse(t.toString(e.charset))) : Promise.resolve(JSON.parse(new hE.TextDecoder(e.charset).decode(t)));
            } catch (n) {
              return Promise.reject(n);
            }
          }
        })
      }),
      stream: Object.freeze({
        asReadableStream: t => new eu(t),
        asWritableStream: t => new tu(t)
      }),
      console,
      timer: Object.freeze({
        setTimeout(t, e, ...n) {
          let r = setTimeout(t, e, ...n);
          return {
            dispose: () => clearTimeout(r)
          };
        },
        setImmediate(t, ...e) {
          let n = setImmediate(t, ...e);
          return {
            dispose: () => clearImmediate(n)
          };
        },
        setInterval(t, e, ...n) {
          let r = setInterval(t, e, ...n);
          return {
            dispose: () => clearInterval(r)
          };
        }
      })
    });
  function nu() {
    return TE;
  }
  (function (t) {
    function e() {
      Er.RAL.install(TE);
    }
    t.install = e;
  })(nu || (nu = {}));
  ru.default = nu;
});
var Kr = f(Pe => {
  "use strict";

  var aP = Pe && Pe.__createBinding || (Object.create ? (function (t, e, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(e, n);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, r, i);
    }) : (function (t, e, n, r) {
      r === void 0 && (r = n), t[r] = e[n];
    })),
    sP = Pe && Pe.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && aP(e, t, n);
    };
  Object.defineProperty(Pe, "__esModule", {
    value: !0
  });
  Pe.createMessageConnection = Pe.createServerSocketTransport = Pe.createClientSocketTransport = Pe.createServerPipeTransport = Pe.createClientPipeTransport = Pe.generateRandomPipeName = Pe.StreamMessageWriter = Pe.StreamMessageReader = Pe.SocketMessageWriter = Pe.SocketMessageReader = Pe.PortMessageWriter = Pe.PortMessageReader = Pe.IPCMessageWriter = Pe.IPCMessageReader = void 0;
  var vi = bE();
  vi.default.install();
  var CE = require("path"),
    cP = require("os"),
    lP = require("crypto"),
    Ja = require("net"),
    Cn = Qa();
  sP(Qa(), Pe);
  var iu = class extends Cn.AbstractMessageReader {
    constructor(e) {
      super(), this.process = e;
      let n = this.process;
      n.on("error", r => this.fireError(r)), n.on("close", () => this.fireClose());
    }
    listen(e) {
      return this.process.on("message", e), Cn.Disposable.create(() => this.process.off("message", e));
    }
  };
  Pe.IPCMessageReader = iu;
  var ou = class extends Cn.AbstractMessageWriter {
    constructor(e) {
      super(), this.process = e, this.errorCount = 0;
      let n = this.process;
      n.on("error", r => this.fireError(r)), n.on("close", () => this.fireClose);
    }
    write(e) {
      try {
        return typeof this.process.send == "function" && this.process.send(e, void 0, void 0, n => {
          n ? (this.errorCount++, this.handleError(n, e)) : this.errorCount = 0;
        }), Promise.resolve();
      } catch (n) {
        return this.handleError(n, e), Promise.reject(n);
      }
    }
    handleError(e, n) {
      this.errorCount++, this.fireError(e, n, this.errorCount);
    }
    end() {}
  };
  Pe.IPCMessageWriter = ou;
  var au = class extends Cn.AbstractMessageReader {
    constructor(e) {
      super(), this.onData = new Cn.Emitter(), e.on("close", () => this.fireClose), e.on("error", n => this.fireError(n)), e.on("message", n => {
        this.onData.fire(n);
      });
    }
    listen(e) {
      return this.onData.event(e);
    }
  };
  Pe.PortMessageReader = au;
  var su = class extends Cn.AbstractMessageWriter {
    constructor(e) {
      super(), this.port = e, this.errorCount = 0, e.on("close", () => this.fireClose()), e.on("error", n => this.fireError(n));
    }
    write(e) {
      try {
        return this.port.postMessage(e), Promise.resolve();
      } catch (n) {
        return this.handleError(n, e), Promise.reject(n);
      }
    }
    handleError(e, n) {
      this.errorCount++, this.fireError(e, n, this.errorCount);
    }
    end() {}
  };
  Pe.PortMessageWriter = su;
  var Wr = class extends Cn.ReadableStreamMessageReader {
    constructor(e, n = "utf-8") {
      super((0, vi.default)().stream.asReadableStream(e), n);
    }
  };
  Pe.SocketMessageReader = Wr;
  var zr = class extends Cn.WriteableStreamMessageWriter {
    constructor(e, n) {
      super((0, vi.default)().stream.asWritableStream(e), n), this.socket = e;
    }
    dispose() {
      super.dispose(), this.socket.destroy();
    }
  };
  Pe.SocketMessageWriter = zr;
  var Za = class extends Cn.ReadableStreamMessageReader {
    constructor(e, n) {
      super((0, vi.default)().stream.asReadableStream(e), n);
    }
  };
  Pe.StreamMessageReader = Za;
  var ja = class extends Cn.WriteableStreamMessageWriter {
    constructor(e, n) {
      super((0, vi.default)().stream.asWritableStream(e), n);
    }
  };
  Pe.StreamMessageWriter = ja;
  var vE = process.env.XDG_RUNTIME_DIR,
    dP = new Map([["linux", 107], ["darwin", 103]]);
  function uP() {
    let t = (0, lP.randomBytes)(21).toString("hex");
    if (process.platform === "win32") return `\\\\.\\pipe\\vscode-jsonrpc-${t}-sock`;
    let e;
    vE ? e = CE.join(vE, `vscode-ipc-${t}.sock`) : e = CE.join(cP.tmpdir(), `vscode-${t}.sock`);
    let n = dP.get(process.platform);
    return n !== void 0 && e.length > n && (0, vi.default)().console.warn(`WARNING: IPC handle "${e}" is longer than ${n} characters.`), e;
  }
  Pe.generateRandomPipeName = uP;
  function _P(t, e = "utf-8") {
    let n,
      r = new Promise((i, o) => {
        n = i;
      });
    return new Promise((i, o) => {
      let a = (0, Ja.createServer)(s => {
        a.close(), n([new Wr(s, e), new zr(s, e)]);
      });
      a.on("error", o), a.listen(t, () => {
        a.removeListener("error", o), i({
          onConnected: () => r
        });
      });
    });
  }
  Pe.createClientPipeTransport = _P;
  function pP(t, e = "utf-8") {
    let n = (0, Ja.createConnection)(t);
    return [new Wr(n, e), new zr(n, e)];
  }
  Pe.createServerPipeTransport = pP;
  function mP(t, e = "utf-8") {
    let n,
      r = new Promise((i, o) => {
        n = i;
      });
    return new Promise((i, o) => {
      let a = (0, Ja.createServer)(s => {
        a.close(), n([new Wr(s, e), new zr(s, e)]);
      });
      a.on("error", o), a.listen(t, "127.0.0.1", () => {
        a.removeListener("error", o), i({
          onConnected: () => r
        });
      });
    });
  }
  Pe.createClientSocketTransport = mP;
  function gP(t, e = "utf-8") {
    let n = (0, Ja.createConnection)(t, "127.0.0.1");
    return [new Wr(n, e), new zr(n, e)];
  }
  Pe.createServerSocketTransport = gP;
  function fP(t) {
    let e = t;
    return e.read !== void 0 && e.addListener !== void 0;
  }
  function EP(t) {
    let e = t;
    return e.write !== void 0 && e.addListener !== void 0;
  }
  function SP(t, e, n, r) {
    n || (n = Cn.NullLogger);
    let i = fP(t) ? new Za(t) : t,
      o = EP(e) ? new ja(e) : e;
    return Cn.ConnectionStrategy.is(r) && (r = {
      connectionStrategy: r
    }), (0, Cn.createMessageConnection)(i, o, n, r);
  }
  Pe.createMessageConnection = SP;
});
var cu = f((C2, RE) => {
  "use strict";

  RE.exports = Kr();
});
var cs = {};
Ql(cs, {
  AnnotatedTextEdit: () => Sr,
  ChangeAnnotation: () => Qr,
  ChangeAnnotationIdentifier: () => Ht,
  CodeAction: () => Yu,
  CodeActionContext: () => Gu,
  CodeActionKind: () => qu,
  CodeActionTriggerKind: () => Do,
  CodeDescription: () => Su,
  CodeLens: () => Hu,
  Color: () => ns,
  ColorInformation: () => _u,
  ColorPresentation: () => pu,
  Command: () => Xr,
  CompletionItem: () => Iu,
  CompletionItemKind: () => Cu,
  CompletionItemLabelDetails: () => Nu,
  CompletionItemTag: () => Ru,
  CompletionList: () => Au,
  CreateFile: () => Ri,
  DeleteFile: () => Oi,
  Diagnostic: () => Oo,
  DiagnosticRelatedInformation: () => rs,
  DiagnosticSeverity: () => fu,
  DiagnosticTag: () => Eu,
  DocumentHighlight: () => Pu,
  DocumentHighlightKind: () => Mu,
  DocumentLink: () => $u,
  DocumentSymbol: () => Bu,
  DocumentUri: () => lu,
  EOL: () => TP,
  FoldingRange: () => gu,
  FoldingRangeKind: () => mu,
  FormattingOptions: () => Vu,
  Hover: () => Du,
  InlayHint: () => e_,
  InlayHintKind: () => as,
  InlayHintLabelPart: () => ss,
  InlineValueContext: () => Ju,
  InlineValueEvaluatableExpression: () => ju,
  InlineValueText: () => Xu,
  InlineValueVariableLookup: () => Zu,
  InsertReplaceEdit: () => yu,
  InsertTextFormat: () => vu,
  InsertTextMode: () => Ou,
  Location: () => yo,
  LocationLink: () => uu,
  MarkedString: () => Ao,
  MarkupContent: () => Ni,
  MarkupKind: () => os,
  OptionalVersionedTextDocumentIdentifier: () => Io,
  ParameterInformation: () => wu,
  Position: () => Dn,
  Range: () => vt,
  RenameFile: () => yi,
  SelectionRange: () => Wu,
  SemanticTokenModifiers: () => Ku,
  SemanticTokenTypes: () => zu,
  SemanticTokens: () => Qu,
  SignatureInformation: () => xu,
  SymbolInformation: () => Fu,
  SymbolKind: () => Lu,
  SymbolTag: () => ku,
  TextDocument: () => n_,
  TextDocumentEdit: () => No,
  TextDocumentIdentifier: () => hu,
  TextDocumentItem: () => bu,
  TextEdit: () => er,
  URI: () => ts,
  VersionedTextDocumentIdentifier: () => Tu,
  WorkspaceChange: () => hP,
  WorkspaceEdit: () => is,
  WorkspaceFolder: () => t_,
  WorkspaceSymbol: () => Uu,
  integer: () => du,
  uinteger: () => Ro
});