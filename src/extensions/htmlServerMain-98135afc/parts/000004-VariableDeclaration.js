var bn = ne(O => {
  "use strict";

  var I2 = O && O.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
  Object.defineProperty(O, "__esModule", {
    value: !0
  });
  O.ProgressType = O.ProgressToken = O.createMessageConnection = O.NullLogger = O.ConnectionOptions = O.ConnectionStrategy = O.AbstractMessageBuffer = O.WriteableStreamMessageWriter = O.AbstractMessageWriter = O.MessageWriter = O.ReadableStreamMessageReader = O.AbstractMessageReader = O.MessageReader = O.SharedArrayReceiverStrategy = O.SharedArraySenderStrategy = O.CancellationToken = O.CancellationTokenSource = O.Emitter = O.Event = O.Disposable = O.LRUCache = O.Touch = O.LinkedMap = O.ParameterStructures = O.NotificationType9 = O.NotificationType8 = O.NotificationType7 = O.NotificationType6 = O.NotificationType5 = O.NotificationType4 = O.NotificationType3 = O.NotificationType2 = O.NotificationType1 = O.NotificationType0 = O.NotificationType = O.ErrorCodes = O.ResponseError = O.RequestType9 = O.RequestType8 = O.RequestType7 = O.RequestType6 = O.RequestType5 = O.RequestType4 = O.RequestType3 = O.RequestType2 = O.RequestType1 = O.RequestType0 = O.RequestType = O.Message = O.RAL = void 0;
  O.MessageStrategy = O.CancellationStrategy = O.CancellationSenderStrategy = O.RequestCancellationReceiverStrategy = O.IdCancellationReceiverStrategy = O.CancellationReceiverStrategy = O.ConnectionError = O.ConnectionErrors = O.LogTraceNotification = O.SetTraceNotification = O.TraceFormat = O.TraceValues = O.TraceValue = O.Trace = void 0;
  var ke = wc();
  Object.defineProperty(O, "Message", {
    enumerable: !0,
    get: function () {
      return ke.Message;
    }
  });
  Object.defineProperty(O, "RequestType", {
    enumerable: !0,
    get: function () {
      return ke.RequestType;
    }
  });
  Object.defineProperty(O, "RequestType0", {
    enumerable: !0,
    get: function () {
      return ke.RequestType0;
    }
  });
  Object.defineProperty(O, "RequestType1", {
    enumerable: !0,
    get: function () {
      return ke.RequestType1;
    }
  });
  Object.defineProperty(O, "RequestType2", {
    enumerable: !0,
    get: function () {
      return ke.RequestType2;
    }
  });
  Object.defineProperty(O, "RequestType3", {
    enumerable: !0,
    get: function () {
      return ke.RequestType3;
    }
  });
  Object.defineProperty(O, "RequestType4", {
    enumerable: !0,
    get: function () {
      return ke.RequestType4;
    }
  });
  Object.defineProperty(O, "RequestType5", {
    enumerable: !0,
    get: function () {
      return ke.RequestType5;
    }
  });
  Object.defineProperty(O, "RequestType6", {
    enumerable: !0,
    get: function () {
      return ke.RequestType6;
    }
  });
  Object.defineProperty(O, "RequestType7", {
    enumerable: !0,
    get: function () {
      return ke.RequestType7;
    }
  });
  Object.defineProperty(O, "RequestType8", {
    enumerable: !0,
    get: function () {
      return ke.RequestType8;
    }
  });
  Object.defineProperty(O, "RequestType9", {
    enumerable: !0,
    get: function () {
      return ke.RequestType9;
    }
  });
  Object.defineProperty(O, "ResponseError", {
    enumerable: !0,
    get: function () {
      return ke.ResponseError;
    }
  });
  Object.defineProperty(O, "ErrorCodes", {
    enumerable: !0,
    get: function () {
      return ke.ErrorCodes;
    }
  });
  Object.defineProperty(O, "NotificationType", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType;
    }
  });
  Object.defineProperty(O, "NotificationType0", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType0;
    }
  });
  Object.defineProperty(O, "NotificationType1", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType1;
    }
  });
  Object.defineProperty(O, "NotificationType2", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType2;
    }
  });
  Object.defineProperty(O, "NotificationType3", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType3;
    }
  });
  Object.defineProperty(O, "NotificationType4", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType4;
    }
  });
  Object.defineProperty(O, "NotificationType5", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType5;
    }
  });
  Object.defineProperty(O, "NotificationType6", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType6;
    }
  });
  Object.defineProperty(O, "NotificationType7", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType7;
    }
  });
  Object.defineProperty(O, "NotificationType8", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType8;
    }
  });
  Object.defineProperty(O, "NotificationType9", {
    enumerable: !0,
    get: function () {
      return ke.NotificationType9;
    }
  });
  Object.defineProperty(O, "ParameterStructures", {
    enumerable: !0,
    get: function () {
      return ke.ParameterStructures;
    }
  });
  var Jc = vc();
  Object.defineProperty(O, "LinkedMap", {
    enumerable: !0,
    get: function () {
      return Jc.LinkedMap;
    }
  });
  Object.defineProperty(O, "LRUCache", {
    enumerable: !0,
    get: function () {
      return Jc.LRUCache;
    }
  });
  Object.defineProperty(O, "Touch", {
    enumerable: !0,
    get: function () {
      return Jc.Touch;
    }
  });
  var P2 = Ap();
  Object.defineProperty(O, "Disposable", {
    enumerable: !0,
    get: function () {
      return P2.Disposable;
    }
  });
  var Up = Gi();
  Object.defineProperty(O, "Event", {
    enumerable: !0,
    get: function () {
      return Up.Event;
    }
  });
  Object.defineProperty(O, "Emitter", {
    enumerable: !0,
    get: function () {
      return Up.Emitter;
    }
  });
  var qp = fa();
  Object.defineProperty(O, "CancellationTokenSource", {
    enumerable: !0,
    get: function () {
      return qp.CancellationTokenSource;
    }
  });
  Object.defineProperty(O, "CancellationToken", {
    enumerable: !0,
    get: function () {
      return qp.CancellationToken;
    }
  });
  var Hp = kp();
  Object.defineProperty(O, "SharedArraySenderStrategy", {
    enumerable: !0,
    get: function () {
      return Hp.SharedArraySenderStrategy;
    }
  });
  Object.defineProperty(O, "SharedArrayReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Hp.SharedArrayReceiverStrategy;
    }
  });
  var Yc = Mp();
  Object.defineProperty(O, "MessageReader", {
    enumerable: !0,
    get: function () {
      return Yc.MessageReader;
    }
  });
  Object.defineProperty(O, "AbstractMessageReader", {
    enumerable: !0,
    get: function () {
      return Yc.AbstractMessageReader;
    }
  });
  Object.defineProperty(O, "ReadableStreamMessageReader", {
    enumerable: !0,
    get: function () {
      return Yc.ReadableStreamMessageReader;
    }
  });
  var Xc = Pp();
  Object.defineProperty(O, "MessageWriter", {
    enumerable: !0,
    get: function () {
      return Xc.MessageWriter;
    }
  });
  Object.defineProperty(O, "AbstractMessageWriter", {
    enumerable: !0,
    get: function () {
      return Xc.AbstractMessageWriter;
    }
  });
  Object.defineProperty(O, "WriteableStreamMessageWriter", {
    enumerable: !0,
    get: function () {
      return Xc.WriteableStreamMessageWriter;
    }
  });
  var O2 = Op();
  Object.defineProperty(O, "AbstractMessageBuffer", {
    enumerable: !0,
    get: function () {
      return O2.AbstractMessageBuffer;
    }
  });
  var Ge = Wp();
  Object.defineProperty(O, "ConnectionStrategy", {
    enumerable: !0,
    get: function () {
      return Ge.ConnectionStrategy;
    }
  });
  Object.defineProperty(O, "ConnectionOptions", {
    enumerable: !0,
    get: function () {
      return Ge.ConnectionOptions;
    }
  });
  Object.defineProperty(O, "NullLogger", {
    enumerable: !0,
    get: function () {
      return Ge.NullLogger;
    }
  });
  Object.defineProperty(O, "createMessageConnection", {
    enumerable: !0,
    get: function () {
      return Ge.createMessageConnection;
    }
  });
  Object.defineProperty(O, "ProgressToken", {
    enumerable: !0,
    get: function () {
      return Ge.ProgressToken;
    }
  });
  Object.defineProperty(O, "ProgressType", {
    enumerable: !0,
    get: function () {
      return Ge.ProgressType;
    }
  });
  Object.defineProperty(O, "Trace", {
    enumerable: !0,
    get: function () {
      return Ge.Trace;
    }
  });
  Object.defineProperty(O, "TraceValue", {
    enumerable: !0,
    get: function () {
      return Ge.TraceValue;
    }
  });
  Object.defineProperty(O, "TraceFormat", {
    enumerable: !0,
    get: function () {
      return Ge.TraceFormat;
    }
  });
  Object.defineProperty(O, "SetTraceNotification", {
    enumerable: !0,
    get: function () {
      return Ge.SetTraceNotification;
    }
  });
  Object.defineProperty(O, "LogTraceNotification", {
    enumerable: !0,
    get: function () {
      return Ge.LogTraceNotification;
    }
  });
  Object.defineProperty(O, "ConnectionErrors", {
    enumerable: !0,
    get: function () {
      return Ge.ConnectionErrors;
    }
  });
  Object.defineProperty(O, "ConnectionError", {
    enumerable: !0,
    get: function () {
      return Ge.ConnectionError;
    }
  });
  Object.defineProperty(O, "CancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Ge.CancellationReceiverStrategy;
    }
  });
  Object.defineProperty(O, "IdCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Ge.IdCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(O, "RequestCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Ge.RequestCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(O, "CancellationSenderStrategy", {
    enumerable: !0,
    get: function () {
      return Ge.CancellationSenderStrategy;
    }
  });
  Object.defineProperty(O, "CancellationStrategy", {
    enumerable: !0,
    get: function () {
      return Ge.CancellationStrategy;
    }
  });
  Object.defineProperty(O, "MessageStrategy", {
    enumerable: !0,
    get: function () {
      return Ge.MessageStrategy;
    }
  });
  Object.defineProperty(O, "TraceValues", {
    enumerable: !0,
    get: function () {
      return Ge.TraceValues;
    }
  });
  var z2 = I2(Hn());
  O.RAL = z2.default;
});
var za = {};
up(za, {
  AnnotatedTextEdit: () => wn,
  ApplyKind: () => oh,
  ChangeAnnotation: () => jn,
  ChangeAnnotationIdentifier: () => Ye,
  CodeAction: () => ar,
  CodeActionContext: () => Ta,
  CodeActionKind: () => sr,
  CodeActionTag: () => Da,
  CodeActionTriggerKind: () => ws,
  CodeDescription: () => th,
  CodeLens: () => ph,
  Color: () => Qi,
  ColorInformation: () => hs,
  ColorPresentation: () => ds,
  Command: () => $t,
  CompletionItem: () => ms,
  CompletionItemKind: () => ee,
  CompletionItemLabelDetails: () => lh,
  CompletionItemTag: () => Pt,
  CompletionList: () => fs,
  CreateFile: () => er,
  DeleteFile: () => nr,
  Diagnostic: () => yi,
  DiagnosticRelatedInformation: () => xa,
  DiagnosticSeverity: () => Si,
  DiagnosticTag: () => eh,
  DocumentHighlight: () => bs,
  DocumentHighlightKind: () => Et,
  DocumentLink: () => _s,
  DocumentSymbol: () => Ai,
  DocumentUri: () => ls,
  EOL: () => N2,
  FoldingRange: () => us,
  FoldingRangeKind: () => $n,
  FormattingOptions: () => Ra,
  Hover: () => gs,
  InlayHint: () => Sh,
  InlayHintKind: () => Ia,
  InlayHintLabelPart: () => Pa,
  InlineCompletionContext: () => xh,
  InlineCompletionItem: () => yh,
  InlineCompletionList: () => Fh,
  InlineCompletionTriggerKind: () => Ch,
  InlineValueContext: () => vh,
  InlineValueEvaluatableExpression: () => _h,
  InlineValueText: () => bh,
  InlineValueVariableLookup: () => wh,
  InsertReplaceEdit: () => Ea,
  InsertTextFormat: () => ye,
  InsertTextMode: () => Ma,
  LanguageKind: () => sh,
  Location: () => _n,
  LocationLink: () => Qc,
  MarkedString: () => Fi,
  MarkupContent: () => sn,
  MarkupKind: () => Ie,
  OptionalVersionedTextDocumentIdentifier: () => ps,
  ParameterInformation: () => ch,
  Position: () => be,
  Range: () => te,
  RenameFile: () => tr,
  SelectedCompletionInfo: () => Ah,
  SelectionRange: () => Vt,
  SemanticTokenModifiers: () => fh,
  SemanticTokenTypes: () => mh,
  SemanticTokens: () => gh,
  SignatureInformation: () => hh,
  SnippetTextEdit: () => nh,
  StringValue: () => Oa,
  SymbolInformation: () => Ci,
  SymbolKind: () => dt,
  SymbolTag: () => dh,
  TextDocument: () => Eh,
  TextDocumentEdit: () => Vn,
  TextDocumentIdentifier: () => rh,
  TextDocumentItem: () => ah,
  TextEdit: () => Z,
  URI: () => Aa,
  VersionedTextDocumentIdentifier: () => rr,
  WorkspaceChange: () => ih,
  WorkspaceEdit: () => ir,
  WorkspaceFolder: () => kh,
  WorkspaceSymbol: () => uh,
  integer: () => Zc,
  uinteger: () => cs
});