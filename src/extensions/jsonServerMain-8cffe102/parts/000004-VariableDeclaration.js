var jt = B(A => {
  "use strict";

  var Hg = A && A.__importDefault || function (e) {
    return e && e.__esModule ? e : {
      default: e
    };
  };
  Object.defineProperty(A, "__esModule", {
    value: !0
  });
  A.ProgressType = A.ProgressToken = A.createMessageConnection = A.NullLogger = A.ConnectionOptions = A.ConnectionStrategy = A.AbstractMessageBuffer = A.WriteableStreamMessageWriter = A.AbstractMessageWriter = A.MessageWriter = A.ReadableStreamMessageReader = A.AbstractMessageReader = A.MessageReader = A.SharedArrayReceiverStrategy = A.SharedArraySenderStrategy = A.CancellationToken = A.CancellationTokenSource = A.Emitter = A.Event = A.Disposable = A.LRUCache = A.Touch = A.LinkedMap = A.ParameterStructures = A.NotificationType9 = A.NotificationType8 = A.NotificationType7 = A.NotificationType6 = A.NotificationType5 = A.NotificationType4 = A.NotificationType3 = A.NotificationType2 = A.NotificationType1 = A.NotificationType0 = A.NotificationType = A.ErrorCodes = A.ResponseError = A.RequestType9 = A.RequestType8 = A.RequestType7 = A.RequestType6 = A.RequestType5 = A.RequestType4 = A.RequestType3 = A.RequestType2 = A.RequestType1 = A.RequestType0 = A.RequestType = A.Message = A.RAL = void 0;
  A.MessageStrategy = A.CancellationStrategy = A.CancellationSenderStrategy = A.RequestCancellationReceiverStrategy = A.IdCancellationReceiverStrategy = A.CancellationReceiverStrategy = A.ConnectionError = A.ConnectionErrors = A.LogTraceNotification = A.SetTraceNotification = A.TraceFormat = A.TraceValues = A.TraceValue = A.Trace = void 0;
  var de = Ds();
  Object.defineProperty(A, "Message", {
    enumerable: !0,
    get: function () {
      return de.Message;
    }
  });
  Object.defineProperty(A, "RequestType", {
    enumerable: !0,
    get: function () {
      return de.RequestType;
    }
  });
  Object.defineProperty(A, "RequestType0", {
    enumerable: !0,
    get: function () {
      return de.RequestType0;
    }
  });
  Object.defineProperty(A, "RequestType1", {
    enumerable: !0,
    get: function () {
      return de.RequestType1;
    }
  });
  Object.defineProperty(A, "RequestType2", {
    enumerable: !0,
    get: function () {
      return de.RequestType2;
    }
  });
  Object.defineProperty(A, "RequestType3", {
    enumerable: !0,
    get: function () {
      return de.RequestType3;
    }
  });
  Object.defineProperty(A, "RequestType4", {
    enumerable: !0,
    get: function () {
      return de.RequestType4;
    }
  });
  Object.defineProperty(A, "RequestType5", {
    enumerable: !0,
    get: function () {
      return de.RequestType5;
    }
  });
  Object.defineProperty(A, "RequestType6", {
    enumerable: !0,
    get: function () {
      return de.RequestType6;
    }
  });
  Object.defineProperty(A, "RequestType7", {
    enumerable: !0,
    get: function () {
      return de.RequestType7;
    }
  });
  Object.defineProperty(A, "RequestType8", {
    enumerable: !0,
    get: function () {
      return de.RequestType8;
    }
  });
  Object.defineProperty(A, "RequestType9", {
    enumerable: !0,
    get: function () {
      return de.RequestType9;
    }
  });
  Object.defineProperty(A, "ResponseError", {
    enumerable: !0,
    get: function () {
      return de.ResponseError;
    }
  });
  Object.defineProperty(A, "ErrorCodes", {
    enumerable: !0,
    get: function () {
      return de.ErrorCodes;
    }
  });
  Object.defineProperty(A, "NotificationType", {
    enumerable: !0,
    get: function () {
      return de.NotificationType;
    }
  });
  Object.defineProperty(A, "NotificationType0", {
    enumerable: !0,
    get: function () {
      return de.NotificationType0;
    }
  });
  Object.defineProperty(A, "NotificationType1", {
    enumerable: !0,
    get: function () {
      return de.NotificationType1;
    }
  });
  Object.defineProperty(A, "NotificationType2", {
    enumerable: !0,
    get: function () {
      return de.NotificationType2;
    }
  });
  Object.defineProperty(A, "NotificationType3", {
    enumerable: !0,
    get: function () {
      return de.NotificationType3;
    }
  });
  Object.defineProperty(A, "NotificationType4", {
    enumerable: !0,
    get: function () {
      return de.NotificationType4;
    }
  });
  Object.defineProperty(A, "NotificationType5", {
    enumerable: !0,
    get: function () {
      return de.NotificationType5;
    }
  });
  Object.defineProperty(A, "NotificationType6", {
    enumerable: !0,
    get: function () {
      return de.NotificationType6;
    }
  });
  Object.defineProperty(A, "NotificationType7", {
    enumerable: !0,
    get: function () {
      return de.NotificationType7;
    }
  });
  Object.defineProperty(A, "NotificationType8", {
    enumerable: !0,
    get: function () {
      return de.NotificationType8;
    }
  });
  Object.defineProperty(A, "NotificationType9", {
    enumerable: !0,
    get: function () {
      return de.NotificationType9;
    }
  });
  Object.defineProperty(A, "ParameterStructures", {
    enumerable: !0,
    get: function () {
      return de.ParameterStructures;
    }
  });
  var Ks = Ps();
  Object.defineProperty(A, "LinkedMap", {
    enumerable: !0,
    get: function () {
      return Ks.LinkedMap;
    }
  });
  Object.defineProperty(A, "LRUCache", {
    enumerable: !0,
    get: function () {
      return Ks.LRUCache;
    }
  });
  Object.defineProperty(A, "Touch", {
    enumerable: !0,
    get: function () {
      return Ks.Touch;
    }
  });
  var Bg = $u();
  Object.defineProperty(A, "Disposable", {
    enumerable: !0,
    get: function () {
      return Bg.Disposable;
    }
  });
  var tl = On();
  Object.defineProperty(A, "Event", {
    enumerable: !0,
    get: function () {
      return tl.Event;
    }
  });
  Object.defineProperty(A, "Emitter", {
    enumerable: !0,
    get: function () {
      return tl.Emitter;
    }
  });
  var nl = ni();
  Object.defineProperty(A, "CancellationTokenSource", {
    enumerable: !0,
    get: function () {
      return nl.CancellationTokenSource;
    }
  });
  Object.defineProperty(A, "CancellationToken", {
    enumerable: !0,
    get: function () {
      return nl.CancellationToken;
    }
  });
  var rl = Wu();
  Object.defineProperty(A, "SharedArraySenderStrategy", {
    enumerable: !0,
    get: function () {
      return rl.SharedArraySenderStrategy;
    }
  });
  Object.defineProperty(A, "SharedArrayReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return rl.SharedArrayReceiverStrategy;
    }
  });
  var ea = Hu();
  Object.defineProperty(A, "MessageReader", {
    enumerable: !0,
    get: function () {
      return ea.MessageReader;
    }
  });
  Object.defineProperty(A, "AbstractMessageReader", {
    enumerable: !0,
    get: function () {
      return ea.AbstractMessageReader;
    }
  });
  Object.defineProperty(A, "ReadableStreamMessageReader", {
    enumerable: !0,
    get: function () {
      return ea.ReadableStreamMessageReader;
    }
  });
  var ta = Xu();
  Object.defineProperty(A, "MessageWriter", {
    enumerable: !0,
    get: function () {
      return ta.MessageWriter;
    }
  });
  Object.defineProperty(A, "AbstractMessageWriter", {
    enumerable: !0,
    get: function () {
      return ta.AbstractMessageWriter;
    }
  });
  Object.defineProperty(A, "WriteableStreamMessageWriter", {
    enumerable: !0,
    get: function () {
      return ta.WriteableStreamMessageWriter;
    }
  });
  var zg = Zu();
  Object.defineProperty(A, "AbstractMessageBuffer", {
    enumerable: !0,
    get: function () {
      return zg.AbstractMessageBuffer;
    }
  });
  var Te = el();
  Object.defineProperty(A, "ConnectionStrategy", {
    enumerable: !0,
    get: function () {
      return Te.ConnectionStrategy;
    }
  });
  Object.defineProperty(A, "ConnectionOptions", {
    enumerable: !0,
    get: function () {
      return Te.ConnectionOptions;
    }
  });
  Object.defineProperty(A, "NullLogger", {
    enumerable: !0,
    get: function () {
      return Te.NullLogger;
    }
  });
  Object.defineProperty(A, "createMessageConnection", {
    enumerable: !0,
    get: function () {
      return Te.createMessageConnection;
    }
  });
  Object.defineProperty(A, "ProgressToken", {
    enumerable: !0,
    get: function () {
      return Te.ProgressToken;
    }
  });
  Object.defineProperty(A, "ProgressType", {
    enumerable: !0,
    get: function () {
      return Te.ProgressType;
    }
  });
  Object.defineProperty(A, "Trace", {
    enumerable: !0,
    get: function () {
      return Te.Trace;
    }
  });
  Object.defineProperty(A, "TraceValue", {
    enumerable: !0,
    get: function () {
      return Te.TraceValue;
    }
  });
  Object.defineProperty(A, "TraceFormat", {
    enumerable: !0,
    get: function () {
      return Te.TraceFormat;
    }
  });
  Object.defineProperty(A, "SetTraceNotification", {
    enumerable: !0,
    get: function () {
      return Te.SetTraceNotification;
    }
  });
  Object.defineProperty(A, "LogTraceNotification", {
    enumerable: !0,
    get: function () {
      return Te.LogTraceNotification;
    }
  });
  Object.defineProperty(A, "ConnectionErrors", {
    enumerable: !0,
    get: function () {
      return Te.ConnectionErrors;
    }
  });
  Object.defineProperty(A, "ConnectionError", {
    enumerable: !0,
    get: function () {
      return Te.ConnectionError;
    }
  });
  Object.defineProperty(A, "CancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Te.CancellationReceiverStrategy;
    }
  });
  Object.defineProperty(A, "IdCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Te.IdCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(A, "RequestCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Te.RequestCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(A, "CancellationSenderStrategy", {
    enumerable: !0,
    get: function () {
      return Te.CancellationSenderStrategy;
    }
  });
  Object.defineProperty(A, "CancellationStrategy", {
    enumerable: !0,
    get: function () {
      return Te.CancellationStrategy;
    }
  });
  Object.defineProperty(A, "MessageStrategy", {
    enumerable: !0,
    get: function () {
      return Te.MessageStrategy;
    }
  });
  Object.defineProperty(A, "TraceValues", {
    enumerable: !0,
    get: function () {
      return Te.TraceValues;
    }
  });
  var Jg = Hg(Jt());
  A.RAL = Jg.default;
});
var Ai = {};
$m(Ai, {
  AnnotatedTextEdit: () => Et,
  ApplyKind: () => pa,
  ChangeAnnotation: () => Xt,
  ChangeAnnotationIdentifier: () => Re,
  CodeAction: () => Mi,
  CodeActionContext: () => Oi,
  CodeActionKind: () => ki,
  CodeActionTag: () => Ri,
  CodeActionTriggerKind: () => kr,
  CodeDescription: () => oa,
  CodeLens: () => va,
  Color: () => Pr,
  ColorInformation: () => hi,
  ColorPresentation: () => mi,
  Command: () => Qt,
  CompletionItem: () => Ln,
  CompletionItemKind: () => qe,
  CompletionItemLabelDetails: () => ha,
  CompletionItemTag: () => _i,
  CompletionList: () => wi,
  CreateFile: () => An,
  DeleteFile: () => In,
  Diagnostic: () => tt,
  DiagnosticRelatedInformation: () => yi,
  DiagnosticSeverity: () => Ae,
  DiagnosticTag: () => ia,
  DocumentHighlight: () => Pi,
  DocumentHighlightKind: () => Si,
  DocumentLink: () => Ni,
  DocumentSymbol: () => Ti,
  DocumentUri: () => di,
  EOL: () => Gg,
  FoldingRange: () => gi,
  FoldingRangeKind: () => Zt,
  FormattingOptions: () => _a,
  Hover: () => Di,
  InlayHint: () => Oa,
  InlayHintKind: () => Ci,
  InlayHintLabelPart: () => ji,
  InlineCompletionContext: () => ja,
  InlineCompletionItem: () => Ra,
  InlineCompletionList: () => Ma,
  InlineCompletionTriggerKind: () => Na,
  InlineValueContext: () => ka,
  InlineValueEvaluatableExpression: () => Ta,
  InlineValueText: () => Pa,
  InlineValueVariableLookup: () => xa,
  InsertReplaceEdit: () => fa,
  InsertTextFormat: () => be,
  InsertTextMode: () => da,
  LanguageKind: () => ua,
  Location: () => At,
  LocationLink: () => ra,
  MarkedString: () => Fn,
  MarkupContent: () => qt,
  MarkupKind: () => Dt,
  OptionalVersionedTextDocumentIdentifier: () => Tr,
  ParameterInformation: () => ma,
  Position: () => ce,
  Range: () => X,
  RenameFile: () => qn,
  SelectedCompletionInfo: () => Ca,
  SelectionRange: () => hn,
  SemanticTokenModifiers: () => Da,
  SemanticTokenTypes: () => wa,
  SemanticTokens: () => Sa,
  SignatureInformation: () => ga,
  SnippetTextEdit: () => sa,
  StringValue: () => Ei,
  SymbolInformation: () => xi,
  SymbolKind: () => nt,
  SymbolTag: () => ya,
  TextDocument: () => Aa,
  TextDocumentEdit: () => En,
  TextDocumentIdentifier: () => ca,
  TextDocumentItem: () => la,
  TextEdit: () => ke,
  URI: () => pi,
  VersionedTextDocumentIdentifier: () => vi,
  WorkspaceChange: () => aa,
  WorkspaceEdit: () => xr,
  WorkspaceFolder: () => Ea,
  WorkspaceSymbol: () => ba,
  integer: () => na,
  uinteger: () => Sr
});