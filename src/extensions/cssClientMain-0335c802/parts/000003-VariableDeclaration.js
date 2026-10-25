var Gn = T(P => {
  "use strict";

  var $C = P && P.__importDefault || function (n) {
    return n && n.__esModule ? n : {
      default: n
    };
  };
  Object.defineProperty(P, "__esModule", {
    value: !0
  });
  P.ProgressType = P.ProgressToken = P.createMessageConnection = P.NullLogger = P.ConnectionOptions = P.ConnectionStrategy = P.AbstractMessageBuffer = P.WriteableStreamMessageWriter = P.AbstractMessageWriter = P.MessageWriter = P.ReadableStreamMessageReader = P.AbstractMessageReader = P.MessageReader = P.SharedArrayReceiverStrategy = P.SharedArraySenderStrategy = P.CancellationToken = P.CancellationTokenSource = P.Emitter = P.Event = P.Disposable = P.LRUCache = P.Touch = P.LinkedMap = P.ParameterStructures = P.NotificationType9 = P.NotificationType8 = P.NotificationType7 = P.NotificationType6 = P.NotificationType5 = P.NotificationType4 = P.NotificationType3 = P.NotificationType2 = P.NotificationType1 = P.NotificationType0 = P.NotificationType = P.ErrorCodes = P.ResponseError = P.RequestType9 = P.RequestType8 = P.RequestType7 = P.RequestType6 = P.RequestType5 = P.RequestType4 = P.RequestType3 = P.RequestType2 = P.RequestType1 = P.RequestType0 = P.RequestType = P.Message = P.RAL = void 0;
  P.MessageStrategy = P.CancellationStrategy = P.CancellationSenderStrategy = P.RequestCancellationReceiverStrategy = P.IdCancellationReceiverStrategy = P.CancellationReceiverStrategy = P.ConnectionError = P.ConnectionErrors = P.LogTraceNotification = P.SetTraceNotification = P.TraceFormat = P.TraceValues = P.TraceValue = P.Trace = void 0;
  var Ne = yc();
  Object.defineProperty(P, "Message", {
    enumerable: !0,
    get: function () {
      return Ne.Message;
    }
  });
  Object.defineProperty(P, "RequestType", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType;
    }
  });
  Object.defineProperty(P, "RequestType0", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType0;
    }
  });
  Object.defineProperty(P, "RequestType1", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType1;
    }
  });
  Object.defineProperty(P, "RequestType2", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType2;
    }
  });
  Object.defineProperty(P, "RequestType3", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType3;
    }
  });
  Object.defineProperty(P, "RequestType4", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType4;
    }
  });
  Object.defineProperty(P, "RequestType5", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType5;
    }
  });
  Object.defineProperty(P, "RequestType6", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType6;
    }
  });
  Object.defineProperty(P, "RequestType7", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType7;
    }
  });
  Object.defineProperty(P, "RequestType8", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType8;
    }
  });
  Object.defineProperty(P, "RequestType9", {
    enumerable: !0,
    get: function () {
      return Ne.RequestType9;
    }
  });
  Object.defineProperty(P, "ResponseError", {
    enumerable: !0,
    get: function () {
      return Ne.ResponseError;
    }
  });
  Object.defineProperty(P, "ErrorCodes", {
    enumerable: !0,
    get: function () {
      return Ne.ErrorCodes;
    }
  });
  Object.defineProperty(P, "NotificationType", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType;
    }
  });
  Object.defineProperty(P, "NotificationType0", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType0;
    }
  });
  Object.defineProperty(P, "NotificationType1", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType1;
    }
  });
  Object.defineProperty(P, "NotificationType2", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType2;
    }
  });
  Object.defineProperty(P, "NotificationType3", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType3;
    }
  });
  Object.defineProperty(P, "NotificationType4", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType4;
    }
  });
  Object.defineProperty(P, "NotificationType5", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType5;
    }
  });
  Object.defineProperty(P, "NotificationType6", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType6;
    }
  });
  Object.defineProperty(P, "NotificationType7", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType7;
    }
  });
  Object.defineProperty(P, "NotificationType8", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType8;
    }
  });
  Object.defineProperty(P, "NotificationType9", {
    enumerable: !0,
    get: function () {
      return Ne.NotificationType9;
    }
  });
  Object.defineProperty(P, "ParameterStructures", {
    enumerable: !0,
    get: function () {
      return Ne.ParameterStructures;
    }
  });
  var Xc = bc();
  Object.defineProperty(P, "LinkedMap", {
    enumerable: !0,
    get: function () {
      return Xc.LinkedMap;
    }
  });
  Object.defineProperty(P, "LRUCache", {
    enumerable: !0,
    get: function () {
      return Xc.LRUCache;
    }
  });
  Object.defineProperty(P, "Touch", {
    enumerable: !0,
    get: function () {
      return Xc.Touch;
    }
  });
  var HC = dp();
  Object.defineProperty(P, "Disposable", {
    enumerable: !0,
    get: function () {
      return HC.Disposable;
    }
  });
  var Rp = pi();
  Object.defineProperty(P, "Event", {
    enumerable: !0,
    get: function () {
      return Rp.Event;
    }
  });
  Object.defineProperty(P, "Emitter", {
    enumerable: !0,
    get: function () {
      return Rp.Emitter;
    }
  });
  var Tp = ro();
  Object.defineProperty(P, "CancellationTokenSource", {
    enumerable: !0,
    get: function () {
      return Tp.CancellationTokenSource;
    }
  });
  Object.defineProperty(P, "CancellationToken", {
    enumerable: !0,
    get: function () {
      return Tp.CancellationToken;
    }
  });
  var Op = hp();
  Object.defineProperty(P, "SharedArraySenderStrategy", {
    enumerable: !0,
    get: function () {
      return Op.SharedArraySenderStrategy;
    }
  });
  Object.defineProperty(P, "SharedArrayReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Op.SharedArrayReceiverStrategy;
    }
  });
  var Jc = gp();
  Object.defineProperty(P, "MessageReader", {
    enumerable: !0,
    get: function () {
      return Jc.MessageReader;
    }
  });
  Object.defineProperty(P, "AbstractMessageReader", {
    enumerable: !0,
    get: function () {
      return Jc.AbstractMessageReader;
    }
  });
  Object.defineProperty(P, "ReadableStreamMessageReader", {
    enumerable: !0,
    get: function () {
      return Jc.ReadableStreamMessageReader;
    }
  });
  var Qc = bp();
  Object.defineProperty(P, "MessageWriter", {
    enumerable: !0,
    get: function () {
      return Qc.MessageWriter;
    }
  });
  Object.defineProperty(P, "AbstractMessageWriter", {
    enumerable: !0,
    get: function () {
      return Qc.AbstractMessageWriter;
    }
  });
  Object.defineProperty(P, "WriteableStreamMessageWriter", {
    enumerable: !0,
    get: function () {
      return Qc.WriteableStreamMessageWriter;
    }
  });
  var UC = Cp();
  Object.defineProperty(P, "AbstractMessageBuffer", {
    enumerable: !0,
    get: function () {
      return UC.AbstractMessageBuffer;
    }
  });
  var tt = Pp();
  Object.defineProperty(P, "ConnectionStrategy", {
    enumerable: !0,
    get: function () {
      return tt.ConnectionStrategy;
    }
  });
  Object.defineProperty(P, "ConnectionOptions", {
    enumerable: !0,
    get: function () {
      return tt.ConnectionOptions;
    }
  });
  Object.defineProperty(P, "NullLogger", {
    enumerable: !0,
    get: function () {
      return tt.NullLogger;
    }
  });
  Object.defineProperty(P, "createMessageConnection", {
    enumerable: !0,
    get: function () {
      return tt.createMessageConnection;
    }
  });
  Object.defineProperty(P, "ProgressToken", {
    enumerable: !0,
    get: function () {
      return tt.ProgressToken;
    }
  });
  Object.defineProperty(P, "ProgressType", {
    enumerable: !0,
    get: function () {
      return tt.ProgressType;
    }
  });
  Object.defineProperty(P, "Trace", {
    enumerable: !0,
    get: function () {
      return tt.Trace;
    }
  });
  Object.defineProperty(P, "TraceValue", {
    enumerable: !0,
    get: function () {
      return tt.TraceValue;
    }
  });
  Object.defineProperty(P, "TraceFormat", {
    enumerable: !0,
    get: function () {
      return tt.TraceFormat;
    }
  });
  Object.defineProperty(P, "SetTraceNotification", {
    enumerable: !0,
    get: function () {
      return tt.SetTraceNotification;
    }
  });
  Object.defineProperty(P, "LogTraceNotification", {
    enumerable: !0,
    get: function () {
      return tt.LogTraceNotification;
    }
  });
  Object.defineProperty(P, "ConnectionErrors", {
    enumerable: !0,
    get: function () {
      return tt.ConnectionErrors;
    }
  });
  Object.defineProperty(P, "ConnectionError", {
    enumerable: !0,
    get: function () {
      return tt.ConnectionError;
    }
  });
  Object.defineProperty(P, "CancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return tt.CancellationReceiverStrategy;
    }
  });
  Object.defineProperty(P, "IdCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return tt.IdCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(P, "RequestCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return tt.RequestCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(P, "CancellationSenderStrategy", {
    enumerable: !0,
    get: function () {
      return tt.CancellationSenderStrategy;
    }
  });
  Object.defineProperty(P, "CancellationStrategy", {
    enumerable: !0,
    get: function () {
      return tt.CancellationStrategy;
    }
  });
  Object.defineProperty(P, "MessageStrategy", {
    enumerable: !0,
    get: function () {
      return tt.MessageStrategy;
    }
  });
  Object.defineProperty(P, "TraceValues", {
    enumerable: !0,
    get: function () {
      return tt.TraceValues;
    }
  });
  var WC = $C(Pr());
  P.RAL = WC.default;
});
var So = {};
Va(So, {
  AnnotatedTextEdit: () => Xn,
  ApplyKind: () => vu,
  ChangeAnnotation: () => Tr,
  ChangeAnnotationIdentifier: () => at,
  CodeAction: () => ju,
  CodeActionContext: () => Nu,
  CodeActionKind: () => Iu,
  CodeActionTag: () => bo,
  CodeActionTriggerKind: () => ds,
  CodeDescription: () => au,
  CodeLens: () => Fu,
  Color: () => go,
  ColorInformation: () => tu,
  ColorPresentation: () => nu,
  Command: () => Br,
  CompletionItem: () => Cu,
  CompletionItemKind: () => pu,
  CompletionItemLabelDetails: () => bu,
  CompletionItemTag: () => mu,
  CompletionList: () => wu,
  CreateFile: () => bi,
  DeleteFile: () => wi,
  Diagnostic: () => as,
  DiagnosticRelatedInformation: () => mo,
  DiagnosticSeverity: () => su,
  DiagnosticTag: () => ou,
  DocumentHighlight: () => Tu,
  DocumentHighlightKind: () => Ru,
  DocumentLink: () => Au,
  DocumentSymbol: () => Mu,
  DocumentUri: () => Yc,
  EOL: () => zC,
  FoldingRange: () => iu,
  FoldingRangeKind: () => ru,
  FormattingOptions: () => Lu,
  Hover: () => Du,
  InlayHint: () => Vu,
  InlayHintKind: () => Co,
  InlayHintLabelPart: () => wo,
  InlineCompletionContext: () => Yu,
  InlineCompletionItem: () => Gu,
  InlineCompletionList: () => Xu,
  InlineCompletionTriggerKind: () => Ju,
  InlineValueContext: () => Bu,
  InlineValueEvaluatableExpression: () => Ku,
  InlineValueText: () => Wu,
  InlineValueVariableLookup: () => zu,
  InsertReplaceEdit: () => _u,
  InsertTextFormat: () => gu,
  InsertTextMode: () => yu,
  LanguageKind: () => fu,
  Location: () => os,
  LocationLink: () => eu,
  MarkedString: () => ls,
  MarkupContent: () => Or,
  MarkupKind: () => vo,
  OptionalVersionedTextDocumentIdentifier: () => us,
  ParameterInformation: () => Su,
  Position: () => en,
  Range: () => Be,
  RenameFile: () => Ci,
  SelectedCompletionInfo: () => Qu,
  SelectionRange: () => ku,
  SemanticTokenModifiers: () => Hu,
  SemanticTokenTypes: () => $u,
  SemanticTokens: () => Uu,
  SignatureInformation: () => Pu,
  SnippetTextEdit: () => cu,
  StringValue: () => Do,
  SymbolInformation: () => qu,
  SymbolKind: () => Ou,
  SymbolTag: () => Eu,
  TextDocument: () => el,
  TextDocumentEdit: () => cs,
  TextDocumentIdentifier: () => lu,
  TextDocumentItem: () => hu,
  TextEdit: () => vn,
  URI: () => po,
  VersionedTextDocumentIdentifier: () => du,
  WorkspaceChange: () => uu,
  WorkspaceEdit: () => _o,
  WorkspaceFolder: () => Zu,
  WorkspaceSymbol: () => xu,
  integer: () => Zc,
  uinteger: () => ss
});