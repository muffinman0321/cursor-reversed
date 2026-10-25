var HB,
  mrs = L({
    "cppUtils.js"() {
      "use strict";

      E(), HB = (t => (t[t.AcceptedWord = 0] = "AcceptedWord", t[t.NotAccepted = 1] = "NotAccepted", t[t.AcceptedAll = 2] = "AcceptedAll", t))(HB || {});
    }
  }),
  frs,
  Enl = L({
    "cpp_connectweb.js"() {
      "use strict";

      E(), _z(), hr(), frs = {
        typeName: "aiserver.v1.CppService",
        methods: {
          markCppForEval: {
            name: "MarkCppForEval",
            I: t9d,
            O: r9d,
            kind: Se.Unary
          },
          streamHoldCpp: {
            name: "StreamHoldCpp",
            I: Y4d,
            O: X4d,
            kind: Se.ServerStreaming
          },
          availableModels: {
            name: "AvailableModels",
            I: V4d,
            O: K4d,
            kind: Se.Unary
          },
          recordCppFate: {
            name: "RecordCppFate",
            I: OGo,
            O: z4d,
            kind: Se.Unary
          },
          addTabRequestToEval: {
            name: "AddTabRequestToEval",
            I: J4d,
            O: e9d,
            kind: Se.Unary
          }
        }
      };
    }
  }),
  kbe,
  grs,
  JFe = L({
    "cppEventLogger.js"() {
      "use strict";

      E(), Un(), kt(), Xzt(), mrs(), Ss(), Nxn(), zv(), wr(), _z(), Ve(), Enl(), cC(), Pm(), qt(), Ja(), kbe = Qn("cppEventLoggerService"), grs = class {
        constructor(t, e, n, i, r, s, o) {
          this._cppTelemetryService = t, this._telemetryService = e, this._workspaceContextService = n, this._instantiationService = i, this._textModelService = r, this._reactiveStorageService = s, this._aiCodeTrackingService = o, this._onDidAcceptAiContent = new Ze(), this.onDidAcceptAiContent = this._onDidAcceptAiContent.event, this._onDidSuggestCpp = new Ze(), this.onDidSuggestCpp = this._onDidSuggestCpp.event, this._onDidRejectCpp = new Ze(), this.onDidRejectCpp = this._onDidRejectCpp.event, this._onDidApplyCppEdits = new Ze(), this.onDidApplyCppEdits = this._onDidApplyCppEdits.event, this.editorChangedTimeoutMap = {}, this.recordDebouncedCursorPosition = Cnl((a, l) => {
            if (a.isDisposed()) return;
            const c = {
              case: "debouncedCursorPosition",
              position: l,
              modelVersion: a.getVersionId(),
              model: a
            };
            this._cppTelemetryService.recordCppSessionEvent(c);
          }, 150), this.cppServiceBackendClient = this._instantiationService.createInstance(gb, {
            service: frs
          }), this.recordCppSessionEvent = this._cppTelemetryService.recordCppSessionEvent.bind(this._cppTelemetryService);
        }
        cppClient() {
          return this.cppServiceBackendClient.get();
        }
        async forceFlushExtHostEventLogger() {
          await this.extHostEventLogger?.forceFlush();
        }
        getExtension(t) {
          const n = this._workspaceContextService.asRelativePath(t).split(".").pop();
          if (n !== void 0 && n.length > 0 && n.length < 8) return n.toLowerCase();
        }
        registerExtHostEventLogger(t) {
          return this.extHostEventLogger = t, {
            dispose: () => {
              this.extHostEventLogger = void 0;
            }
          };
        }
        recordExtHostEvent(t) {
          this._cppTelemetryService.canWeTrackTelem && this.extHostEventLogger?.recordExtHostEvent(t);
        }
        recordScrollEvent(t, e, n) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "scrollEvent",
            editorId: n,
            visibleRanges: e,
            modelVersion: t.getVersionId(),
            model: t
          });
        }
        recordEditorCloseEvent(t) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "editorClose",
            editorId: t
          });
        }
        recordAiEvent(t, e, n) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "aiEvent",
            requestId: t,
            startOrEnd: e,
            source: n
          });
        }
        recordCmdKEvent(t, e) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "cmdKEvent",
            event: e,
            model: t,
            modelVersion: t.getVersionId()
          });
        }
        recordChatEvent(t) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "chatEvent",
            event: t
          });
        }
        recordBugBotEvent(t) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "bugBotEvent",
            event: t
          });
        }
        recordLspSuggestionEvent(t, e, n, i) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "lspSuggestionEvent",
            editorId: e,
            model: t,
            modelVersion: t.getVersionId(),
            requestId: i,
            suggestions: n
          });
        }
        recordChangedEditor(t, e, n, i) {
          const r = {
            case: "editorChanged",
            modelVersion: t.getVersionId(),
            model: t,
            position: e,
            visibleRanges: n,
            editorId: i
          };
          this._cppTelemetryService.recordCppSessionEvent(r);
        }
        recordPartialAcceptSuggestionEvent(t, e, n) {
          const i = LTt(t, e),
            r = {
              case: "acceptCppPartial",
              currentlyShownCppSuggestion: {
                modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel: e.modelVersionWhenCreated,
                originalText: e.originalText ?? "",
                suggestionId: e.monotonicallyIncreasingSuggestionId,
                suggestionText: e.replaceText,
                rangeOfSuggestionInCurrentModel: i ? {
                  endColumn: i.endColumn,
                  endLineNumber: i.endLineNumber,
                  startColumn: i.startColumn,
                  startLineNumber: i.startLineNumber
                } : void 0,
                bindingId: e.bindingId
              },
              edit: n,
              modelVersion: t.getVersionId(),
              model: t
            };
          this._cppTelemetryService.recordCppSessionEvent(r), this._telemetryService.publicLogCapture("cursor.acceptcppsuggestionpartial");
          const s = e.uri.path.split("/").pop();
          this.recordCppFate(e.requestId, voi.PARTIAL_ACCEPT, s, performance.now());
          const o = this._workspaceContextService.asRelativePath(t.uri);
          this._aiCodeTrackingService.storeGeneratedContent(o, e.originalText ?? "", e.replaceText, {
            source: dG.TAB,
            fileExtension: this.getExtension(e.uri),
            fileName: o,
            requestId: e.requestId
          }).catch(a => console.error("[AiCodeTracking] Error storing partial accept:", a)), this._onDidAcceptAiContent.fire({
            file: this._workspaceContextService.asRelativePath(t.uri),
            previousContent: e.originalText ?? "",
            updatedContent: e.replaceText,
            source: dG.TAB,
            range: {
              ...e.range,
              endLineNumber: e.range.endLineNumberInclusive
            },
            requestId: e.requestId,
            cppSource: e.source
          });
        }
        recordAcceptSuggestionEvent(t, e) {
          const n = LTt(t, e),
            i = {
              case: "acceptCpp",
              currentlyShownCppSuggestion: {
                modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel: e.modelVersionWhenCreated,
                originalText: e.originalText ?? "",
                suggestionId: e.monotonicallyIncreasingSuggestionId,
                suggestionText: e.replaceText,
                rangeOfSuggestionInCurrentModel: n ? {
                  endColumn: n.endColumn,
                  endLineNumber: n.endLineNumber,
                  startColumn: n.startColumn,
                  startLineNumber: n.startLineNumber
                } : void 0,
                bindingId: e.bindingId
              },
              modelVersion: t.getVersionId(),
              model: t
            };
          this._cppTelemetryService.recordCppSessionEvent(i), this._telemetryService.publicLogCapture("cursor.acceptcppsuggestion");
          const r = this.getExtension(e.uri);
          this.recordCppFate(e.requestId, voi.ACCEPT, r, performance.now());
          const s = this._workspaceContextService.asRelativePath(t.uri);
          this._aiCodeTrackingService.storeGeneratedContent(s, e.originalText ?? "", e.replaceText, {
            source: dG.TAB,
            fileExtension: this.getExtension(e.uri),
            fileName: s,
            requestId: e.requestId
          }).catch(o => console.error("[AiCodeTracking] Error storing accept:", o)), this._onDidAcceptAiContent.fire({
            requestId: e.requestId,
            file: this._workspaceContextService.asRelativePath(t.uri),
            previousContent: e.originalText ?? "",
            updatedContent: e.replaceText,
            source: dG.TAB,
            range: {
              ...e.range,
              endLineNumber: e.range.endLineNumberInclusive
            },
            cppSource: e.source
          });
        }
        recordRejectSuggestionEvent(t, e) {
          const n = LTt(t, e),
            i = {
              case: "rejectCpp",
              currentlyShownCppSuggestion: {
                modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel: e.modelVersionWhenCreated,
                originalText: e.originalText ?? "",
                suggestionId: e.monotonicallyIncreasingSuggestionId,
                suggestionText: e.replaceText,
                rangeOfSuggestionInCurrentModel: n ? {
                  endColumn: n.endColumn,
                  endLineNumber: n.endLineNumber,
                  startColumn: n.startColumn,
                  startLineNumber: n.startLineNumber
                } : void 0,
                bindingId: e.bindingId
              },
              modelVersion: t.getVersionId(),
              model: t
            };
          this._cppTelemetryService.recordCppSessionEvent(i), this._telemetryService.publicLogCapture("cursor.rejectcppsuggestion");
          const r = this.getExtension(e.uri);
          this.recordCppFate(e.requestId, voi.REJECT, r, performance.now()), this._onDidRejectCpp.fire({
            requestId: e.requestId,
            file: this._workspaceContextService.asRelativePath(t.uri),
            previousContent: e.originalText ?? "",
            updatedContent: e.replaceText,
            source: dG.TAB,
            range: {
              ...e.range,
              endLineNumber: e.range.endLineNumberInclusive
            },
            cppSource: e.source
          });
        }
        recordFinishedCppGeneration(t, e) {
          const n = {
            case: "finishedCppGeneration",
            model: t,
            recoverableData: e,
            modelVersion: t.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(n), this._telemetryService.publicLogCapture("cursor.fullcppsuggestion");
        }
        recordCppSuggestionEvent(t, e, n) {
          const i = LTt(t, e),
            r = {
              case: "suggestCpp",
              currentlyShownCppSuggestion: {
                modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel: e.modelVersionWhenCreated,
                originalText: e.originalText ?? "",
                suggestionId: e.monotonicallyIncreasingSuggestionId,
                suggestionText: e.replaceText,
                rangeOfSuggestionInCurrentModel: i ? {
                  endColumn: i.endColumn,
                  endLineNumber: i.endLineNumber,
                  startColumn: i.startColumn,
                  startLineNumber: i.startLineNumber
                } : void 0,
                bindingId: e.bindingId
              },
              recoverableData: n,
              modelVersion: t.getVersionId(),
              model: t
            };
          this._cppTelemetryService.recordCppSessionEvent(r), this._telemetryService.publicLogCapture("cursor.suggestcpp"), this._onDidSuggestCpp.fire({
            requestId: e.requestId,
            file: this._workspaceContextService.asRelativePath(t.uri),
            previousContent: e.originalText ?? "",
            updatedContent: e.replaceText,
            source: dG.TAB,
            range: {
              ...e.range,
              endLineNumber: e.range.endLineNumberInclusive
            },
            cppSource: e.source
          });
        }
        recordCppTriggerEvent(t, e, n, i) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "cppTrigger",
            generationUUID: e,
            cursorPosition: n,
            modelVersion: t.getVersionId(),
            model: t,
            source: i
          });
        }
        recordAcceptCursorPredictionEvent(t, e) {
          const n = {
            case: "acceptCursorPredictionEvent",
            prediction: e,
            model: t,
            modelVersion: t.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(n);
        }
        recordRejectCursorPredictionEvent(t, e) {
          const n = {
            case: "rejectCursorPredictionEvent",
            prediction: e,
            model: t,
            modelVersion: t.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(n);
        }
        recordSuggestCursorPredictionEvent(t, e) {
          const n = {
            case: "suggestCursorPredictionEvent",
            prediction: e,
            model: t,
            modelVersion: t.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(n);
        }
        recordModelOpenedEvent(t) {
          const e = {
            case: "modelOpened",
            model: t,
            modelVersion: t.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(e), this._telemetryService.publicLogCapture("cursor.modelopened");
        }
        recordLinterChange(t) {
          const e = {
            case: "linterError",
            errors: t.errors,
            model: t.model,
            modelVersion: t.modelVersion
          };
          this._cppTelemetryService.recordCppSessionEvent(e);
        }
        recordClipboardChange(t) {
          const e = {
            case: "clipboardChange",
            text: t
          };
          this._cppTelemetryService.recordCppSessionEvent(e);
        }
        recordQuickActionsChange(t) {
          const e = {
            case: "quickActionsChange",
            ...t
          };
          this._cppTelemetryService.recordCppSessionEvent(e);
        }
        recordQuickActionFired(t) {
          const e = {
            case: "quickActionFired",
            ...t
          };
          this._cppTelemetryService.recordCppSessionEvent(e);
        }
        recordCppFate(t, e, n, i) {
          const r = new OGo({
              requestId: t,
              fate: e,
              performanceNowTime: i,
              extension: n
            }),
            s = new Promise((o, a) => {
              setTimeout(() => a(new Error("Timeout recording CPP fate event")), 2e3);
            });
          this.cppClient().then(o => {
            Promise.race([o.recordCppFate(r, {}), s]).then(() => {}).catch(a => {
              console.warn("Error recording CPP fate event:", a);
            });
          });
        }
        recordBugBotLinterEvent({
          model: t,
          requestId: e,
          eventType: n
        }) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "bugBotLinterEvent",
            requestId: e,
            eventType: n,
            model: t,
            modelVersion: t.getVersionId()
          });
        }
        recordAnythingQuickAccessSelectionEvent(t, e, n) {
          const i = new Pt(),
            r = new Set(),
            s = e.map(a => {
              if (a.type === "separator" || a.type === "section" || r.size > 16 && !r.has(a.resource.toString())) return a;
              r.add(a.resource.toString());
              const l = this._textModelService.createModelReference(a.resource);
              return i.add(On(async () => {
                (await l).dispose();
              })), {
                ...a,
                textModelPromise: l
              };
            }),
            o = {
              case: "anythingQuickAccessSelectionEvent",
              query: t,
              items: s,
              selectedIndices: n
            };
          this._cppTelemetryService.recordCppSessionEvent(o, i);
        }
        fireApplyCppEdits(t) {
          this._onDidApplyCppEdits.fire(t);
        }
      }, grs = Ae([F(0, Uae), F(1, Ov), F(2, kr), F(3, _n), F(4, zh), F(5, ia), F(6, sbe)], grs), Cn(kbe, grs, 1);
    }
  });
function Inl(t) {
  return t.scheme !== Mt.file && t.scheme !== Mt.vscodeRemote;
}
function Lxn(t) {
  if (t.folders.length) return t.folders.every(e => Inl(e.uri)) ? t.folders[0].uri : void 0;
  if (t.configuration && Inl(t.configuration)) return t.configuration;
}
function Crf(t) {
  return Lxn(t)?.scheme;
}
function w3k(t) {
  return Lxn(t)?.authority;
}
function xnl(t) {
  return Lxn(t) !== void 0;
}
var Hqe = L({
  "virtualWorkspace.js"() {
    "use strict";

    E(), Yi();
  }
});
function Trf(t) {
  _rs = t;
}
function Anl(t) {
  Mnl = t;
}
function Qzt(t) {
  switch (t) {
    case 100:
      return "req";
    case 101:
      return "cancel";
    case 102:
      return "subscribe";
    case 103:
      return "unsubscribe";
  }
}
function mEi(t) {
  switch (t) {
    case 200:
      return "init";
    case 201:
      return "reply:";
    case 202:
    case 203:
      return "replyErr:";
    case 204:
      return "event:";
  }
}
function Zzt(t) {
  let e = 0;
  for (let n = 0;; n += 7) {
    const i = t.readUInt8();
    if (e |= (i & 127) << n, !(i & 128)) return e;
  }
}
function Jzt(t, e) {
  if (e === 0) {
    t.writeUInt8(0);
    return;
  }
  do {
    let n = e & 127;
    e = e >>> 7, e > 0 && (n |= 128), t.writeUInt8(n);
  } while (e !== 0);
}
function C3k(t) {
  return !(t === null || typeof t != "object" || Array.isArray(t) || t instanceof Ar || t instanceof Uint8Array || Onl && Buffer.isBuffer(t));
}
function T3k(t) {
  if (t.length < Arf) return !1;
  for (let e = 0; e < t.length; e++) if (!C3k(t[e])) return !1;
  return !0;
}
function Rnl(t, e) {
  if (e.length >= xrf) {
    const n = Ar.fromString(e);
    Jzt(t, n.byteLength), t.writeReference(n);
    return;
  }
  Ar.withPooledString(e, n => {
    Jzt(t, n.byteLength), t.write(n);
  });
}
function Oxn(t, e) {
  if (typeof e > "u") t.writeUInt8(0);else if (typeof e == "string") t.writeUInt8(1), Rnl(t, e);else if (Onl && Buffer.isBuffer(e)) t.writeUInt8(2), Jzt(t, e.byteLength), t.writeReference(Ar.wrap(e));else if (e instanceof Ar) t.writeUInt8(3), Jzt(t, e.byteLength), t.writeReference(e);else if (Array.isArray(e)) {
    if (T3k(e)) {
      const n = JSON.stringify(e);
      t.writeUInt8(5), Rnl(t, n);
      return;
    }
    t.writeUInt8(4), Jzt(t, e.length);
    for (const n of e) Oxn(t, n);
  } else if (typeof e == "number" && (e | 0) === e) t.writeUInt8(6), Jzt(t, e);else if (e instanceof Uint8Array) t.writeUInt8(7), Jzt(t, e.length), t.writeReference(Ar.wrap(e));else {
    const n = JSON.stringify(e);
    t.writeUInt8(5), Rnl(t, n);
  }
}
function fEi(t) {
  switch (t.readUInt8()) {
    case 0:
      return;
    case 1:
      return t.read(Zzt(t)).toString();
    case 2:
      return t.read(Zzt(t)).buffer;
    case 3:
      return t.read(Zzt(t));
    case 7:
      return t.read(Zzt(t)).buffer;
    case 4:
      {
        const n = Zzt(t),
          i = [];
        for (let r = 0; r < n; r++) i.push(fEi(t));
        return i;
      }
    case 5:
      return JSON.parse(t.read(Zzt(t)).toString());
    case 6:
      return Zzt(t);
  }
}
function vrs(t) {
  return {
    call(e, n, i) {
      return t.then(r => r.call(e, n, i));
    },
    listen(e, n) {
      const i = new hY();
      return t.then(r => i.input = r.listen(e, n)), i.event;
    }
  };
}