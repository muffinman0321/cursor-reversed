var Vn = I(M => {
  "use strict";

  var XC = M && M.__importDefault || function (n) {
    return n && n.__esModule ? n : {
      default: n
    };
  };
  Object.defineProperty(M, "__esModule", {
    value: !0
  });
  M.ProgressType = M.ProgressToken = M.createMessageConnection = M.NullLogger = M.ConnectionOptions = M.ConnectionStrategy = M.AbstractMessageBuffer = M.WriteableStreamMessageWriter = M.AbstractMessageWriter = M.MessageWriter = M.ReadableStreamMessageReader = M.AbstractMessageReader = M.MessageReader = M.SharedArrayReceiverStrategy = M.SharedArraySenderStrategy = M.CancellationToken = M.CancellationTokenSource = M.Emitter = M.Event = M.Disposable = M.LRUCache = M.Touch = M.LinkedMap = M.ParameterStructures = M.NotificationType9 = M.NotificationType8 = M.NotificationType7 = M.NotificationType6 = M.NotificationType5 = M.NotificationType4 = M.NotificationType3 = M.NotificationType2 = M.NotificationType1 = M.NotificationType0 = M.NotificationType = M.ErrorCodes = M.ResponseError = M.RequestType9 = M.RequestType8 = M.RequestType7 = M.RequestType6 = M.RequestType5 = M.RequestType4 = M.RequestType3 = M.RequestType2 = M.RequestType1 = M.RequestType0 = M.RequestType = M.Message = M.RAL = void 0;
  M.MessageStrategy = M.CancellationStrategy = M.CancellationSenderStrategy = M.RequestCancellationReceiverStrategy = M.IdCancellationReceiverStrategy = M.CancellationReceiverStrategy = M.ConnectionError = M.ConnectionErrors = M.LogTraceNotification = M.SetTraceNotification = M.TraceFormat = M.TraceValues = M.TraceValue = M.Trace = void 0;
  var Ie = bc();
  Object.defineProperty(M, "Message", {
    enumerable: !0,
    get: function () {
      return Ie.Message;
    }
  });
  Object.defineProperty(M, "RequestType", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType;
    }
  });
  Object.defineProperty(M, "RequestType0", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType0;
    }
  });
  Object.defineProperty(M, "RequestType1", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType1;
    }
  });
  Object.defineProperty(M, "RequestType2", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType2;
    }
  });
  Object.defineProperty(M, "RequestType3", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType3;
    }
  });
  Object.defineProperty(M, "RequestType4", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType4;
    }
  });
  Object.defineProperty(M, "RequestType5", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType5;
    }
  });
  Object.defineProperty(M, "RequestType6", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType6;
    }
  });
  Object.defineProperty(M, "RequestType7", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType7;
    }
  });
  Object.defineProperty(M, "RequestType8", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType8;
    }
  });
  Object.defineProperty(M, "RequestType9", {
    enumerable: !0,
    get: function () {
      return Ie.RequestType9;
    }
  });
  Object.defineProperty(M, "ResponseError", {
    enumerable: !0,
    get: function () {
      return Ie.ResponseError;
    }
  });
  Object.defineProperty(M, "ErrorCodes", {
    enumerable: !0,
    get: function () {
      return Ie.ErrorCodes;
    }
  });
  Object.defineProperty(M, "NotificationType", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType;
    }
  });
  Object.defineProperty(M, "NotificationType0", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType0;
    }
  });
  Object.defineProperty(M, "NotificationType1", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType1;
    }
  });
  Object.defineProperty(M, "NotificationType2", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType2;
    }
  });
  Object.defineProperty(M, "NotificationType3", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType3;
    }
  });
  Object.defineProperty(M, "NotificationType4", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType4;
    }
  });
  Object.defineProperty(M, "NotificationType5", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType5;
    }
  });
  Object.defineProperty(M, "NotificationType6", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType6;
    }
  });
  Object.defineProperty(M, "NotificationType7", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType7;
    }
  });
  Object.defineProperty(M, "NotificationType8", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType8;
    }
  });
  Object.defineProperty(M, "NotificationType9", {
    enumerable: !0,
    get: function () {
      return Ie.NotificationType9;
    }
  });
  Object.defineProperty(M, "ParameterStructures", {
    enumerable: !0,
    get: function () {
      return Ie.ParameterStructures;
    }
  });
  var Qc = wc();
  Object.defineProperty(M, "LinkedMap", {
    enumerable: !0,
    get: function () {
      return Qc.LinkedMap;
    }
  });
  Object.defineProperty(M, "LRUCache", {
    enumerable: !0,
    get: function () {
      return Qc.LRUCache;
    }
  });
  Object.defineProperty(M, "Touch", {
    enumerable: !0,
    get: function () {
      return Qc.Touch;
    }
  });
  var JC = dp();
  Object.defineProperty(M, "Disposable", {
    enumerable: !0,
    get: function () {
      return JC.Disposable;
    }
  });
  var Rp = pi();
  Object.defineProperty(M, "Event", {
    enumerable: !0,
    get: function () {
      return Rp.Event;
    }
  });
  Object.defineProperty(M, "Emitter", {
    enumerable: !0,
    get: function () {
      return Rp.Emitter;
    }
  });
  var Tp = so();
  Object.defineProperty(M, "CancellationTokenSource", {
    enumerable: !0,
    get: function () {
      return Tp.CancellationTokenSource;
    }
  });
  Object.defineProperty(M, "CancellationToken", {
    enumerable: !0,
    get: function () {
      return Tp.CancellationToken;
    }
  });
  var Op = hp();
  Object.defineProperty(M, "SharedArraySenderStrategy", {
    enumerable: !0,
    get: function () {
      return Op.SharedArraySenderStrategy;
    }
  });
  Object.defineProperty(M, "SharedArrayReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Op.SharedArrayReceiverStrategy;
    }
  });
  var Yc = gp();
  Object.defineProperty(M, "MessageReader", {
    enumerable: !0,
    get: function () {
      return Yc.MessageReader;
    }
  });
  Object.defineProperty(M, "AbstractMessageReader", {
    enumerable: !0,
    get: function () {
      return Yc.AbstractMessageReader;
    }
  });
  Object.defineProperty(M, "ReadableStreamMessageReader", {
    enumerable: !0,
    get: function () {
      return Yc.ReadableStreamMessageReader;
    }
  });
  var Zc = bp();
  Object.defineProperty(M, "MessageWriter", {
    enumerable: !0,
    get: function () {
      return Zc.MessageWriter;
    }
  });
  Object.defineProperty(M, "AbstractMessageWriter", {
    enumerable: !0,
    get: function () {
      return Zc.AbstractMessageWriter;
    }
  });
  Object.defineProperty(M, "WriteableStreamMessageWriter", {
    enumerable: !0,
    get: function () {
      return Zc.WriteableStreamMessageWriter;
    }
  });
  var QC = Cp();
  Object.defineProperty(M, "AbstractMessageBuffer", {
    enumerable: !0,
    get: function () {
      return QC.AbstractMessageBuffer;
    }
  });
  var et = Pp();
  Object.defineProperty(M, "ConnectionStrategy", {
    enumerable: !0,
    get: function () {
      return et.ConnectionStrategy;
    }
  });
  Object.defineProperty(M, "ConnectionOptions", {
    enumerable: !0,
    get: function () {
      return et.ConnectionOptions;
    }
  });
  Object.defineProperty(M, "NullLogger", {
    enumerable: !0,
    get: function () {
      return et.NullLogger;
    }
  });
  Object.defineProperty(M, "createMessageConnection", {
    enumerable: !0,
    get: function () {
      return et.createMessageConnection;
    }
  });
  Object.defineProperty(M, "ProgressToken", {
    enumerable: !0,
    get: function () {
      return et.ProgressToken;
    }
  });
  Object.defineProperty(M, "ProgressType", {
    enumerable: !0,
    get: function () {
      return et.ProgressType;
    }
  });
  Object.defineProperty(M, "Trace", {
    enumerable: !0,
    get: function () {
      return et.Trace;
    }
  });
  Object.defineProperty(M, "TraceValue", {
    enumerable: !0,
    get: function () {
      return et.TraceValue;
    }
  });
  Object.defineProperty(M, "TraceFormat", {
    enumerable: !0,
    get: function () {
      return et.TraceFormat;
    }
  });
  Object.defineProperty(M, "SetTraceNotification", {
    enumerable: !0,
    get: function () {
      return et.SetTraceNotification;
    }
  });
  Object.defineProperty(M, "LogTraceNotification", {
    enumerable: !0,
    get: function () {
      return et.LogTraceNotification;
    }
  });
  Object.defineProperty(M, "ConnectionErrors", {
    enumerable: !0,
    get: function () {
      return et.ConnectionErrors;
    }
  });
  Object.defineProperty(M, "ConnectionError", {
    enumerable: !0,
    get: function () {
      return et.ConnectionError;
    }
  });
  Object.defineProperty(M, "CancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return et.CancellationReceiverStrategy;
    }
  });
  Object.defineProperty(M, "IdCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return et.IdCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(M, "RequestCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return et.RequestCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(M, "CancellationSenderStrategy", {
    enumerable: !0,
    get: function () {
      return et.CancellationSenderStrategy;
    }
  });
  Object.defineProperty(M, "CancellationStrategy", {
    enumerable: !0,
    get: function () {
      return et.CancellationStrategy;
    }
  });
  Object.defineProperty(M, "MessageStrategy", {
    enumerable: !0,
    get: function () {
      return et.MessageStrategy;
    }
  });
  Object.defineProperty(M, "TraceValues", {
    enumerable: !0,
    get: function () {
      return et.TraceValues;
    }
  });
  var YC = XC(Pr());
  M.RAL = YC.default;
});
var Ro = {};
Xa(Ro, {
  AnnotatedTextEdit: () => Xn,
  ApplyKind: () => Cu,
  ChangeAnnotation: () => Tr,
  ChangeAnnotationIdentifier: () => ot,
  CodeAction: () => Lu,
  CodeActionContext: () => Fu,
  CodeActionKind: () => Nu,
  CodeActionTag: () => wo,
  CodeActionTriggerKind: () => fs,
  CodeDescription: () => uu,
  CodeLens: () => Au,
  Color: () => yo,
  ColorInformation: () => ru,
  ColorPresentation: () => iu,
  Command: () => Br,
  CompletionItem: () => Su,
  CompletionItemKind: () => mu,
  CompletionItemLabelDetails: () => wu,
  CompletionItemTag: () => _u,
  CompletionList: () => Du,
  CreateFile: () => bi,
  DeleteFile: () => wi,
  Diagnostic: () => cs,
  DiagnosticRelatedInformation: () => _o,
  DiagnosticSeverity: () => au,
  DiagnosticTag: () => cu,
  DocumentHighlight: () => Eu,
  DocumentHighlightKind: () => Ou,
  DocumentLink: () => $u,
  DocumentSymbol: () => ju,
  DocumentUri: () => eu,
  EOL: () => ZC,
  FoldingRange: () => ou,
  FoldingRangeKind: () => su,
  FormattingOptions: () => ku,
  Hover: () => Pu,
  InlayHint: () => Xu,
  InlayHintKind: () => So,
  InlayHintLabelPart: () => Do,
  InlineCompletionContext: () => el,
  InlineCompletionItem: () => Ju,
  InlineCompletionList: () => Qu,
  InlineCompletionTriggerKind: () => Yu,
  InlineValueContext: () => Vu,
  InlineValueEvaluatableExpression: () => Gu,
  InlineValueText: () => Ku,
  InlineValueVariableLookup: () => Bu,
  InsertReplaceEdit: () => vu,
  InsertTextFormat: () => yu,
  InsertTextMode: () => bu,
  LanguageKind: () => pu,
  Location: () => as,
  LocationLink: () => nu,
  MarkedString: () => ds,
  MarkupContent: () => Or,
  MarkupKind: () => Co,
  OptionalVersionedTextDocumentIdentifier: () => ls,
  ParameterInformation: () => Ru,
  Position: () => Jt,
  Range: () => ze,
  RenameFile: () => Ci,
  SelectedCompletionInfo: () => Zu,
  SelectionRange: () => Hu,
  SemanticTokenModifiers: () => Wu,
  SemanticTokenTypes: () => Uu,
  SemanticTokens: () => zu,
  SignatureInformation: () => Tu,
  SnippetTextEdit: () => lu,
  StringValue: () => Po,
  SymbolInformation: () => Mu,
  SymbolKind: () => xu,
  SymbolTag: () => qu,
  TextDocument: () => nl,
  TextDocumentEdit: () => us,
  TextDocumentIdentifier: () => fu,
  TextDocumentItem: () => gu,
  TextEdit: () => _n,
  URI: () => mo,
  VersionedTextDocumentIdentifier: () => hu,
  WorkspaceChange: () => du,
  WorkspaceEdit: () => vo,
  WorkspaceFolder: () => tl,
  WorkspaceSymbol: () => Iu,
  integer: () => tu,
  uinteger: () => os
});