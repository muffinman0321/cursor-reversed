var cn = $(F => {
  "use strict";

  var Mw = F && F.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
  Object.defineProperty(F, "__esModule", {
    value: !0
  });
  F.ProgressType = F.ProgressToken = F.createMessageConnection = F.NullLogger = F.ConnectionOptions = F.ConnectionStrategy = F.AbstractMessageBuffer = F.WriteableStreamMessageWriter = F.AbstractMessageWriter = F.MessageWriter = F.ReadableStreamMessageReader = F.AbstractMessageReader = F.MessageReader = F.SharedArrayReceiverStrategy = F.SharedArraySenderStrategy = F.CancellationToken = F.CancellationTokenSource = F.Emitter = F.Event = F.Disposable = F.LRUCache = F.Touch = F.LinkedMap = F.ParameterStructures = F.NotificationType9 = F.NotificationType8 = F.NotificationType7 = F.NotificationType6 = F.NotificationType5 = F.NotificationType4 = F.NotificationType3 = F.NotificationType2 = F.NotificationType1 = F.NotificationType0 = F.NotificationType = F.ErrorCodes = F.ResponseError = F.RequestType9 = F.RequestType8 = F.RequestType7 = F.RequestType6 = F.RequestType5 = F.RequestType4 = F.RequestType3 = F.RequestType2 = F.RequestType1 = F.RequestType0 = F.RequestType = F.Message = F.RAL = void 0;
  F.MessageStrategy = F.CancellationStrategy = F.CancellationSenderStrategy = F.RequestCancellationReceiverStrategy = F.IdCancellationReceiverStrategy = F.CancellationReceiverStrategy = F.ConnectionError = F.ConnectionErrors = F.LogTraceNotification = F.SetTraceNotification = F.TraceFormat = F.TraceValues = F.TraceValue = F.Trace = void 0;
  var _e = Jl();
  Object.defineProperty(F, "Message", {
    enumerable: !0,
    get: function () {
      return _e.Message;
    }
  });
  Object.defineProperty(F, "RequestType", {
    enumerable: !0,
    get: function () {
      return _e.RequestType;
    }
  });
  Object.defineProperty(F, "RequestType0", {
    enumerable: !0,
    get: function () {
      return _e.RequestType0;
    }
  });
  Object.defineProperty(F, "RequestType1", {
    enumerable: !0,
    get: function () {
      return _e.RequestType1;
    }
  });
  Object.defineProperty(F, "RequestType2", {
    enumerable: !0,
    get: function () {
      return _e.RequestType2;
    }
  });
  Object.defineProperty(F, "RequestType3", {
    enumerable: !0,
    get: function () {
      return _e.RequestType3;
    }
  });
  Object.defineProperty(F, "RequestType4", {
    enumerable: !0,
    get: function () {
      return _e.RequestType4;
    }
  });
  Object.defineProperty(F, "RequestType5", {
    enumerable: !0,
    get: function () {
      return _e.RequestType5;
    }
  });
  Object.defineProperty(F, "RequestType6", {
    enumerable: !0,
    get: function () {
      return _e.RequestType6;
    }
  });
  Object.defineProperty(F, "RequestType7", {
    enumerable: !0,
    get: function () {
      return _e.RequestType7;
    }
  });
  Object.defineProperty(F, "RequestType8", {
    enumerable: !0,
    get: function () {
      return _e.RequestType8;
    }
  });
  Object.defineProperty(F, "RequestType9", {
    enumerable: !0,
    get: function () {
      return _e.RequestType9;
    }
  });
  Object.defineProperty(F, "ResponseError", {
    enumerable: !0,
    get: function () {
      return _e.ResponseError;
    }
  });
  Object.defineProperty(F, "ErrorCodes", {
    enumerable: !0,
    get: function () {
      return _e.ErrorCodes;
    }
  });
  Object.defineProperty(F, "NotificationType", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType;
    }
  });
  Object.defineProperty(F, "NotificationType0", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType0;
    }
  });
  Object.defineProperty(F, "NotificationType1", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType1;
    }
  });
  Object.defineProperty(F, "NotificationType2", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType2;
    }
  });
  Object.defineProperty(F, "NotificationType3", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType3;
    }
  });
  Object.defineProperty(F, "NotificationType4", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType4;
    }
  });
  Object.defineProperty(F, "NotificationType5", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType5;
    }
  });
  Object.defineProperty(F, "NotificationType6", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType6;
    }
  });
  Object.defineProperty(F, "NotificationType7", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType7;
    }
  });
  Object.defineProperty(F, "NotificationType8", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType8;
    }
  });
  Object.defineProperty(F, "NotificationType9", {
    enumerable: !0,
    get: function () {
      return _e.NotificationType9;
    }
  });
  Object.defineProperty(F, "ParameterStructures", {
    enumerable: !0,
    get: function () {
      return _e.ParameterStructures;
    }
  });
  var Ac = Xl();
  Object.defineProperty(F, "LinkedMap", {
    enumerable: !0,
    get: function () {
      return Ac.LinkedMap;
    }
  });
  Object.defineProperty(F, "LRUCache", {
    enumerable: !0,
    get: function () {
      return Ac.LRUCache;
    }
  });
  Object.defineProperty(F, "Touch", {
    enumerable: !0,
    get: function () {
      return Ac.Touch;
    }
  });
  var Rw = Lp();
  Object.defineProperty(F, "Disposable", {
    enumerable: !0,
    get: function () {
      return Rw.Disposable;
    }
  });
  var eu = xi();
  Object.defineProperty(F, "Event", {
    enumerable: !0,
    get: function () {
      return eu.Event;
    }
  });
  Object.defineProperty(F, "Emitter", {
    enumerable: !0,
    get: function () {
      return eu.Emitter;
    }
  });
  var tu = Ns();
  Object.defineProperty(F, "CancellationTokenSource", {
    enumerable: !0,
    get: function () {
      return tu.CancellationTokenSource;
    }
  });
  Object.defineProperty(F, "CancellationToken", {
    enumerable: !0,
    get: function () {
      return tu.CancellationToken;
    }
  });
  var nu = jp();
  Object.defineProperty(F, "SharedArraySenderStrategy", {
    enumerable: !0,
    get: function () {
      return nu.SharedArraySenderStrategy;
    }
  });
  Object.defineProperty(F, "SharedArrayReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return nu.SharedArrayReceiverStrategy;
    }
  });
  var Ec = Up();
  Object.defineProperty(F, "MessageReader", {
    enumerable: !0,
    get: function () {
      return Ec.MessageReader;
    }
  });
  Object.defineProperty(F, "AbstractMessageReader", {
    enumerable: !0,
    get: function () {
      return Ec.AbstractMessageReader;
    }
  });
  Object.defineProperty(F, "ReadableStreamMessageReader", {
    enumerable: !0,
    get: function () {
      return Ec.ReadableStreamMessageReader;
    }
  });
  var kc = Kp();
  Object.defineProperty(F, "MessageWriter", {
    enumerable: !0,
    get: function () {
      return kc.MessageWriter;
    }
  });
  Object.defineProperty(F, "AbstractMessageWriter", {
    enumerable: !0,
    get: function () {
      return kc.AbstractMessageWriter;
    }
  });
  Object.defineProperty(F, "WriteableStreamMessageWriter", {
    enumerable: !0,
    get: function () {
      return kc.WriteableStreamMessageWriter;
    }
  });
  var Dw = Jp();
  Object.defineProperty(F, "AbstractMessageBuffer", {
    enumerable: !0,
    get: function () {
      return Dw.AbstractMessageBuffer;
    }
  });
  var Te = Qp();
  Object.defineProperty(F, "ConnectionStrategy", {
    enumerable: !0,
    get: function () {
      return Te.ConnectionStrategy;
    }
  });
  Object.defineProperty(F, "ConnectionOptions", {
    enumerable: !0,
    get: function () {
      return Te.ConnectionOptions;
    }
  });
  Object.defineProperty(F, "NullLogger", {
    enumerable: !0,
    get: function () {
      return Te.NullLogger;
    }
  });
  Object.defineProperty(F, "createMessageConnection", {
    enumerable: !0,
    get: function () {
      return Te.createMessageConnection;
    }
  });
  Object.defineProperty(F, "ProgressToken", {
    enumerable: !0,
    get: function () {
      return Te.ProgressToken;
    }
  });
  Object.defineProperty(F, "ProgressType", {
    enumerable: !0,
    get: function () {
      return Te.ProgressType;
    }
  });
  Object.defineProperty(F, "Trace", {
    enumerable: !0,
    get: function () {
      return Te.Trace;
    }
  });
  Object.defineProperty(F, "TraceValue", {
    enumerable: !0,
    get: function () {
      return Te.TraceValue;
    }
  });
  Object.defineProperty(F, "TraceFormat", {
    enumerable: !0,
    get: function () {
      return Te.TraceFormat;
    }
  });
  Object.defineProperty(F, "SetTraceNotification", {
    enumerable: !0,
    get: function () {
      return Te.SetTraceNotification;
    }
  });
  Object.defineProperty(F, "LogTraceNotification", {
    enumerable: !0,
    get: function () {
      return Te.LogTraceNotification;
    }
  });
  Object.defineProperty(F, "ConnectionErrors", {
    enumerable: !0,
    get: function () {
      return Te.ConnectionErrors;
    }
  });
  Object.defineProperty(F, "ConnectionError", {
    enumerable: !0,
    get: function () {
      return Te.ConnectionError;
    }
  });
  Object.defineProperty(F, "CancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Te.CancellationReceiverStrategy;
    }
  });
  Object.defineProperty(F, "IdCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Te.IdCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(F, "RequestCancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Te.RequestCancellationReceiverStrategy;
    }
  });
  Object.defineProperty(F, "CancellationSenderStrategy", {
    enumerable: !0,
    get: function () {
      return Te.CancellationSenderStrategy;
    }
  });
  Object.defineProperty(F, "CancellationStrategy", {
    enumerable: !0,
    get: function () {
      return Te.CancellationStrategy;
    }
  });
  Object.defineProperty(F, "MessageStrategy", {
    enumerable: !0,
    get: function () {
      return Te.MessageStrategy;
    }
  });
  Object.defineProperty(F, "TraceValues", {
    enumerable: !0,
    get: function () {
      return Te.TraceValues;
    }
  });
  var Pw = Mw(Dn());
  F.RAL = Pw.default;
});
var ua = {};
x0(ua, {
  AnnotatedTextEdit: () => dn,
  ApplyKind: () => qc,
  ChangeAnnotation: () => On,
  ChangeAnnotationIdentifier: () => Le,
  CodeAction: () => Wi,
  CodeActionContext: () => oa,
  CodeActionKind: () => Ni,
  CodeActionTag: () => la,
  CodeActionTriggerKind: () => Gr,
  CodeDescription: () => Pc,
  CodeLens: () => Hc,
  Color: () => Br,
  ColorInformation: () => Js,
  ColorPresentation: () => Ys,
  Command: () => Kt,
  CompletionItem: () => ta,
  CompletionItemKind: () => J,
  CompletionItemLabelDetails: () => jc,
  CompletionItemTag: () => Lt,
  CompletionList: () => na,
  CreateFile: () => Pi,
  DeleteFile: () => Ii,
  Diagnostic: () => Di,
  DiagnosticRelatedInformation: () => Qs,
  DiagnosticSeverity: () => si,
  DiagnosticTag: () => Dc,
  DocumentHighlight: () => ra,
  DocumentHighlightKind: () => pn,
  DocumentLink: () => ca,
  DocumentSymbol: () => aa,
  DocumentUri: () => Gs,
  EOL: () => Ow,
  FoldingRange: () => Zs,
  FoldingRangeKind: () => Xs,
  FormattingOptions: () => Gc,
  Hover: () => ia,
  InlayHint: () => td,
  InlayHintKind: () => da,
  InlayHintLabelPart: () => ha,
  InlineCompletionContext: () => ad,
  InlineCompletionItem: () => nd,
  InlineCompletionList: () => id,
  InlineCompletionTriggerKind: () => rd,
  InlineValueContext: () => ed,
  InlineValueEvaluatableExpression: () => Qc,
  InlineValueText: () => Xc,
  InlineValueVariableLookup: () => Zc,
  InsertReplaceEdit: () => Wc,
  InsertTextFormat: () => qe,
  InsertTextMode: () => Lc,
  LanguageKind: () => zc,
  Location: () => In,
  LocationLink: () => Rc,
  MarkedString: () => zi,
  MarkupContent: () => hn,
  MarkupKind: () => at,
  OptionalVersionedTextDocumentIdentifier: () => Hr,
  ParameterInformation: () => $c,
  Position: () => Ee,
  Range: () => ee,
  RenameFile: () => Oi,
  SelectedCompletionInfo: () => sd,
  SelectionRange: () => ai,
  SemanticTokenModifiers: () => Jc,
  SemanticTokenTypes: () => Kc,
  SemanticTokens: () => Yc,
  SignatureInformation: () => Uc,
  SnippetTextEdit: () => Oc,
  StringValue: () => pa,
  SymbolInformation: () => sa,
  SymbolKind: () => _t,
  SymbolTag: () => Bc,
  TextDocument: () => ld,
  TextDocumentEdit: () => Tn,
  TextDocumentIdentifier: () => Tc,
  TextDocumentItem: () => Nc,
  TextEdit: () => V,
  URI: () => Ks,
  VersionedTextDocumentIdentifier: () => Ti,
  WorkspaceChange: () => Ic,
  WorkspaceEdit: () => Vr,
  WorkspaceFolder: () => od,
  WorkspaceSymbol: () => Vc,
  integer: () => Mc,
  uinteger: () => Ur
});