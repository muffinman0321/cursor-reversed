var Xn = E(T => {
  "use strict";

  var $C = T && T.__importDefault || function (n) {
    return n && n.__esModule ? n : {
      default: n
    };
  };
  Object.defineProperty(T, "__esModule", {
    value: !0
  });
  T.ProgressType = T.ProgressToken = T.createMessageConnection = T.NullLogger = T.ConnectionOptions = T.ConnectionStrategy = T.AbstractMessageBuffer = T.WriteableStreamMessageWriter = T.AbstractMessageWriter = T.MessageWriter = T.ReadableStreamMessageReader = T.AbstractMessageReader = T.MessageReader = T.SharedArrayReceiverStrategy = T.SharedArraySenderStrategy = T.CancellationToken = T.CancellationTokenSource = T.Emitter = T.Event = T.Disposable = T.LRUCache = T.Touch = T.LinkedMap = T.ParameterStructures = T.NotificationType9 = T.NotificationType8 = T.NotificationType7 = T.NotificationType6 = T.NotificationType5 = T.NotificationType4 = T.NotificationType3 = T.NotificationType2 = T.NotificationType1 = T.NotificationType0 = T.NotificationType = T.ErrorCodes = T.ResponseError = T.RequestType9 = T.RequestType8 = T.RequestType7 = T.RequestType6 = T.RequestType5 = T.RequestType4 = T.RequestType3 = T.RequestType2 = T.RequestType1 = T.RequestType0 = T.RequestType = T.Message = T.RAL = void 0;
  T.MessageStrategy = T.CancellationStrategy = T.CancellationSenderStrategy = T.RequestCancellationReceiverStrategy = T.IdCancellationReceiverStrategy = T.CancellationReceiverStrategy = T.ConnectionError = T.ConnectionErrors = T.LogTraceNotification = T.SetTraceNotification = T.TraceFormat = T.TraceValues = T.TraceValue = T.Trace = void 0;
  var je = hc();
  Object.defineProperty(T, "Message", {
    enumerable: !0,
    get: function () {
      return je.Message;
    }
  });
  Object.defineProperty(T, "RequestType", {
    enumerable: !0,
    get: function () {
      return je.RequestType;
    }
  });
  Object.defineProperty(T, "RequestType0", {
    enumerable: !0,
    get: function () {
      return je.RequestType0;
    }
  });
  Object.defineProperty(T, "RequestType1", {
    enumerable: !0,
    get: function () {
      return je.RequestType1;
    }
  });
  Object.defineProperty(T, "RequestType2", {
    enumerable: !0,
    get: function () {
      return je.RequestType2;
    }
  });
  Object.defineProperty(T, "RequestType3", {
    enumerable: !0,
    get: function () {
      return je.RequestType3;
    }
  });
  Object.defineProperty(T, "RequestType4", {
    enumerable: !0,
    get: function () {
      return je.RequestType4;
    }
  });
  Object.defineProperty(T, "RequestType5", {
    enumerable: !0,
    get: function () {
      return je.RequestType5;
    }
  });
  Object.defineProperty(T, "RequestType6", {
    enumerable: !0,
    get: function () {
      return je.RequestType6;
    }
  });
  Object.defineProperty(T, "RequestType7", {
    enumerable: !0,
    get: function () {
      return je.RequestType7;
    }
  });
  Object.defineProperty(T, "RequestType8", {
    enumerable: !0,
    get: function () {
      return je.RequestType8;
    }
  });
  Object.defineProperty(T, "RequestType9", {
    enumerable: !0,
    get: function () {
      return je.RequestType9;
    }
  });
  Object.defineProperty(T, "ResponseError", {
    enumerable: !0,
    get: function () {
      return je.ResponseError;
    }
  });
  Object.defineProperty(T, "ErrorCodes", {
    enumerable: !0,
    get: function () {
      return je.ErrorCodes;
    }
  });
  Object.defineProperty(T, "NotificationType", {
    enumerable: !0,
    get: function () {
      return je.NotificationType;
    }
  });
  Object.defineProperty(T, "NotificationType0", {
    enumerable: !0,
    get: function () {
      return je.NotificationType0;
    }
  });
  Object.defineProperty(T, "NotificationType1", {
    enumerable: !0,
    get: function () {
      return je.NotificationType1;
    }
  });
  Object.defineProperty(T, "NotificationType2", {
    enumerable: !0,
    get: function () {
      return je.NotificationType2;
    }
  });
  Object.defineProperty(T, "NotificationType3", {
    enumerable: !0,
    get: function () {
      return je.NotificationType3;
    }
  });
  Object.defineProperty(T, "NotificationType4", {
    enumerable: !0,
    get: function () {
      return je.NotificationType4;
    }
  });
  Object.defineProperty(T, "NotificationType5", {
    enumerable: !0,
    get: function () {
      return je.NotificationType5;
    }
  });
  Object.defineProperty(T, "NotificationType6", {
    enumerable: !0,
    get: function () {
      return je.NotificationType6;
    }
  });
  Object.defineProperty(T, "NotificationType7", {
    enumerable: !0,
    get: function () {
      return je.NotificationType7;
    }
  });
  Object.defineProperty(T, "NotificationType8", {
    enumerable: !0,
    get: function () {
      return je.NotificationType8;
    }
  });
  Object.defineProperty(T, "NotificationType9", {
    enumerable: !0,
    get: function () {
      return je.NotificationType9;
    }
  });
  Object.defineProperty(T, "ParameterStructures", {
    enumerable: !0,
    get: function () {
      return je.ParameterStructures;
    }
  });
  var zc = gc();
  Object.defineProperty(T, "LinkedMap", {
    enumerable: !0,
    get: function () {
      return zc.LinkedMap;
    }
  });
  Object.defineProperty(T, "LRUCache", {
    enumerable: !0,
    get: function () {
      return zc.LRUCache;
    }
  });
  Object.defineProperty(T, "Touch", {
    enumerable: !0,
    get: function () {
      return zc.Touch;
    }
  });
  var HC = rp();
  Object.defineProperty(T, "Disposable", {
    enumerable: !0,
    get: function () {
      return HC.Disposable;
    }
  });
  var _p = hi();
  Object.defineProperty(T, "Event", {
    enumerable: !0,
    get: function () {
      return _p.Event;
    }
  });
  Object.defineProperty(T, "Emitter", {
    enumerable: !0,
    get: function () {
      return _p.Emitter;
    }
  });
  var vp = to();
  Object.defineProperty(T, "CancellationTokenSource", {
    enumerable: !0,
    get: function () {
      return vp.CancellationTokenSource;
    }
  });
  Object.defineProperty(T, "CancellationToken", {
    enumerable: !0,
    get: function () {
      return vp.CancellationToken;
    }
  });
  var bp = sp();
  Object.defineProperty(T, "SharedArraySenderStrategy", {
    enumerable: !0,
    get: function () {
      return bp.SharedArraySenderStrategy;
    }
  });
  Object.defineProperty(T, "SharedArrayReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return bp.SharedArrayReceiverStrategy;
    }
  });
  var Kc = ap();
  Object.defineProperty(T, "MessageReader", {
    enumerable: !0,
    get: function () {
      return Kc.MessageReader;
    }
  });
  Object.defineProperty(T, "AbstractMessageReader", {
    enumerable: !0,
    get: function () {
      return Kc.AbstractMessageReader;
    }
  });
  Object.defineProperty(T, "ReadableStreamMessageReader", {
    enumerable: !0,
    get: function () {
      return Kc.ReadableStreamMessageReader;
    }
  });
  var Bc = fp();
  Object.defineProperty(T, "MessageWriter", {
    enumerable: !0,
    get: function () {
      return Bc.MessageWriter;
    }
  });
  Object.defineProperty(T, "AbstractMessageWriter", {
    enumerable: !0,
    get: function () {
      return Bc.AbstractMessageWriter;
    }
  });
  Object.defineProperty(T, "WriteableStreamMessageWriter", {
    enumerable: !0,
    get: function () {
      return Bc.WriteableStreamMessageWriter;
    }
  });
  var UC = hp();
  Object.defineProperty(T, "AbstractMessageBuffer", {
    enumerable: !0,
    get: function () {
      return UC.AbstractMessageBuffer;
    }
  });
  var rt = yp();
  Object.defineProperty(T, "ConnectionStrategy", {
    enumerable: !0,
    get: function () {
      return rt.ConnectionStrategy;
    }
  });
  Object.defineProperty(T, "ConnectionOptions", {
    enumerable: !0,
    get: function () {
      return rt.ConnectionOptions;
    }
  });
  Object.defineProperty(T, "NullLogger", {
    enumerable: !0,
    get: function () {
      return rt.NullLogger;
    }
  });
  Object.defineProperty(T, "createMessageConnection", {
    enumerable: !0,
    get: function () {
      return rt.createMessageConnection;
    }
  });
  Object.defineProperty(T, "ProgressToken", {
    enumerable: !0,
    get: function () {
      return rt.ProgressToken;
    }
  });
  Object.defineProperty(T, "ProgressType", {
    enumerable: !0,
    get: function () {
      return rt.ProgressType;
    }
  });
  Object.defineProperty(T, "Trace", {
    enumerable: !0,
    get: function () {
      return rt.Trace;
    }
  });
  Object.defineProperty(T, "TraceValue", {
    enumerable: !0,
    get: function () {
      return rt.TraceValue;
    }
  });
  Object.defineProperty(T, "TraceFormat", {
    enumerable: !0,
    get: function () {
      return rt.TraceFormat;
    }
  });
  Object.defineProperty(T, "SetTraceNotification", {
    enumerable: !0,
    get: function () {
      return rt.SetTraceNotification;
    }
  });
  Object.defineProperty(T, "LogTraceNotification", {
    enumerable: !0,
    get: function () {
      return rt.LogTraceNotification;
    }
  });
  Object.defineProperty(T, "ConnectionErrors", {
    enumerable: !0,
    get: function () {
      return rt.ConnectionErrors;
    }
  });
  Object.defineProperty(T, "ConnectionError", {
    enumerable: !0,
    get: function () {
      return rt.ConnectionError;
    }
  });
  Object.defineProperty(T, "CancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return rt.CancellationReceiverStrategy;
    }
  });
  Object.defineProperty(T, "IdCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return rt.IdCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(T, "RequestCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return rt.RequestCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(T, "CancellationSenderStrategy", {
    enumerable: !0,
    get: function () {
      return rt.CancellationSenderStrategy;
    }
  });
  Object.defineProperty(T, "CancellationStrategy", {
    enumerable: !0,
    get: function () {
      return rt.CancellationStrategy;
    }
  });
  Object.defineProperty(T, "MessageStrategy", {
    enumerable: !0,
    get: function () {
      return rt.MessageStrategy;
    }
  });
  Object.defineProperty(T, "TraceValues", {
    enumerable: !0,
    get: function () {
      return rt.TraceValues;
    }
  });
  var WC = $C(Pr());
  T.RAL = WC.default;
});
var wo = {};
Ua(wo, {
  AnnotatedTextEdit: () => Jn,
  ApplyKind: () => pu,
  ChangeAnnotation: () => Tr,
  ChangeAnnotationIdentifier: () => lt,
  CodeAction: () => xu,
  CodeActionContext: () => Eu,
  CodeActionKind: () => Ou,
  CodeActionTag: () => _o,
  CodeActionTriggerKind: () => ls,
  CodeDescription: () => nu,
  CodeLens: () => qu,
  Color: () => ho,
  ColorInformation: () => Jc,
  ColorPresentation: () => Qc,
  Command: () => Kr,
  CompletionItem: () => mu,
  CompletionItemKind: () => uu,
  CompletionItemLabelDetails: () => gu,
  CompletionItemTag: () => du,
  CompletionList: () => yu,
  CreateFile: () => vi,
  DeleteFile: () => Ci,
  Diagnostic: () => os,
  DiagnosticRelatedInformation: () => po,
  DiagnosticSeverity: () => eu,
  DiagnosticTag: () => tu,
  DocumentHighlight: () => wu,
  DocumentHighlightKind: () => Cu,
  DocumentLink: () => Iu,
  DocumentSymbol: () => Tu,
  DocumentUri: () => Vc,
  EOL: () => zC,
  FoldingRange: () => Zc,
  FoldingRangeKind: () => Yc,
  FormattingOptions: () => Mu,
  Hover: () => _u,
  InlayHint: () => Uu,
  InlayHintKind: () => vo,
  InlayHintLabelPart: () => bo,
  InlineCompletionContext: () => Vu,
  InlineCompletionItem: () => Wu,
  InlineCompletionList: () => zu,
  InlineCompletionTriggerKind: () => Ku,
  InlineValueContext: () => Hu,
  InlineValueEvaluatableExpression: () => $u,
  InlineValueText: () => Au,
  InlineValueVariableLookup: () => ku,
  InsertReplaceEdit: () => fu,
  InsertTextFormat: () => lu,
  InsertTextMode: () => hu,
  LanguageKind: () => au,
  Location: () => ss,
  LocationLink: () => Xc,
  MarkedString: () => us,
  MarkupContent: () => Or,
  MarkupKind: () => yo,
  OptionalVersionedTextDocumentIdentifier: () => cs,
  ParameterInformation: () => vu,
  Position: () => en,
  Range: () => Ve,
  RenameFile: () => bi,
  SelectedCompletionInfo: () => Bu,
  SelectionRange: () => Nu,
  SemanticTokenModifiers: () => Fu,
  SemanticTokenTypes: () => ju,
  SemanticTokens: () => Lu,
  SignatureInformation: () => bu,
  SnippetTextEdit: () => ru,
  StringValue: () => Co,
  SymbolInformation: () => Pu,
  SymbolKind: () => Du,
  SymbolTag: () => Su,
  TextDocument: () => Xu,
  TextDocumentEdit: () => as,
  TextDocumentIdentifier: () => su,
  TextDocumentItem: () => cu,
  TextEdit: () => bn,
  URI: () => fo,
  VersionedTextDocumentIdentifier: () => ou,
  WorkspaceChange: () => iu,
  WorkspaceEdit: () => go,
  WorkspaceFolder: () => Gu,
  WorkspaceSymbol: () => Ru,
  integer: () => Gc,
  uinteger: () => is
});