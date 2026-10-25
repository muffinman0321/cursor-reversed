var CF,
  nZi = W({
    "cppUtils.js"() {
      "use strict";

      I(), CF = (e => (e[e.AcceptedWord = 0] = "AcceptedWord", e[e.NotAccepted = 1] = "NotAccepted", e[e.AcceptedAll = 2] = "AcceptedAll", e))(CF || {});
    }
  }),
  iZi,
  Fyo = W({
    "cpp_connectweb.js"() {
      "use strict";

      I(), J$(), yi(), iZi = {
        typeName: "aiserver.v1.CppService",
        methods: {
          markCppForEval: {
            name: "MarkCppForEval",
            I: BKu,
            O: HKu,
            kind: se.Unary
          },
          streamHoldCpp: {
            name: "StreamHoldCpp",
            I: DKu,
            O: PKu,
            kind: se.ServerStreaming
          },
          availableModels: {
            name: "AvailableModels",
            I: RKu,
            O: MKu,
            kind: se.Unary
          },
          recordCppFate: {
            name: "RecordCppFate",
            I: Cio,
            O: AKu,
            kind: se.Unary
          },
          addTabRequestToEval: {
            name: "AddTabRequestToEval",
            I: OKu,
            O: FKu,
            kind: se.Unary
          }
        }
      };
    }
  }),
  Uoe,
  rZi,
  OTe = W({
    "cppEventLogger.js"() {
      "use strict";

      I(), Mn(), nt(), w0t(), nZi(), ea(), HVt(), ap(), di(), J$(), we(), Fyo(), lT(), jl(), Ct(), Na(), Uoe = vn("cppEventLoggerService"), rZi = class {
        constructor(e, t, n, i, r, s, o) {
          this._cppTelemetryService = e, this._telemetryService = t, this._workspaceContextService = n, this._instantiationService = i, this._textModelService = r, this._reactiveStorageService = s, this._aiCodeTrackingService = o, this._onDidAcceptAiContent = new be(), this.onDidAcceptAiContent = this._onDidAcceptAiContent.event, this._onDidSuggestCpp = new be(), this.onDidSuggestCpp = this._onDidSuggestCpp.event, this._onDidRejectCpp = new be(), this.onDidRejectCpp = this._onDidRejectCpp.event, this._onDidApplyCppEdits = new be(), this.onDidApplyCppEdits = this._onDidApplyCppEdits.event, this.editorChangedTimeoutMap = {}, this.recordDebouncedCursorPosition = Nyo((a, c) => {
            if (a.isDisposed()) return;
            const l = {
              case: "debouncedCursorPosition",
              position: c,
              modelVersion: a.getVersionId(),
              model: a
            };
            this._cppTelemetryService.recordCppSessionEvent(l);
          }, 150), this.cppServiceBackendClient = this._instantiationService.createInstance(fb, {
            service: iZi
          }), this.recordCppSessionEvent = this._cppTelemetryService.recordCppSessionEvent.bind(this._cppTelemetryService);
        }
        cppClient() {
          return this.cppServiceBackendClient.get();
        }
        async forceFlushExtHostEventLogger() {
          await this.extHostEventLogger?.forceFlush();
        }
        getExtension(e) {
          const n = this._workspaceContextService.asRelativePath(e).split(".").pop();
          if (n !== void 0 && n.length > 0 && n.length < 8) return n.toLowerCase();
        }
        registerExtHostEventLogger(e) {
          return this.extHostEventLogger = e, {
            dispose: () => {
              this.extHostEventLogger = void 0;
            }
          };
        }
        recordExtHostEvent(e) {
          this._cppTelemetryService.canWeTrackTelem && this.extHostEventLogger?.recordExtHostEvent(e);
        }
        recordScrollEvent(e, t, n) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "scrollEvent",
            editorId: n,
            visibleRanges: t,
            modelVersion: e.getVersionId(),
            model: e
          });
        }
        recordEditorCloseEvent(e) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "editorClose",
            editorId: e
          });
        }
        recordAiEvent(e, t, n) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "aiEvent",
            requestId: e,
            startOrEnd: t,
            source: n
          });
        }
        recordCmdKEvent(e, t) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "cmdKEvent",
            event: t,
            model: e,
            modelVersion: e.getVersionId()
          });
        }
        recordChatEvent(e) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "chatEvent",
            event: e
          });
        }
        recordBugBotEvent(e) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "bugBotEvent",
            event: e
          });
        }
        recordLspSuggestionEvent(e, t, n, i) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "lspSuggestionEvent",
            editorId: t,
            model: e,
            modelVersion: e.getVersionId(),
            requestId: i,
            suggestions: n
          });
        }
        recordChangedEditor(e, t, n, i) {
          const r = {
            case: "editorChanged",
            modelVersion: e.getVersionId(),
            model: e,
            position: t,
            visibleRanges: n,
            editorId: i
          };
          this._cppTelemetryService.recordCppSessionEvent(r);
        }
        recordPartialAcceptSuggestionEvent(e, t, n) {
          const i = Cnt(e, t),
            r = {
              case: "acceptCppPartial",
              currentlyShownCppSuggestion: {
                modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel: t.modelVersionWhenCreated,
                originalText: t.originalText ?? "",
                suggestionId: t.monotonicallyIncreasingSuggestionId,
                suggestionText: t.replaceText,
                rangeOfSuggestionInCurrentModel: i ? {
                  endColumn: i.endColumn,
                  endLineNumber: i.endLineNumber,
                  startColumn: i.startColumn,
                  startLineNumber: i.startLineNumber
                } : void 0,
                bindingId: t.bindingId
              },
              edit: n,
              modelVersion: e.getVersionId(),
              model: e
            };
          this._cppTelemetryService.recordCppSessionEvent(r), this._telemetryService.publicLogCapture("cursor.acceptcppsuggestionpartial");
          const s = t.uri.path.split("/").pop();
          this.recordCppFate(t.requestId, C2n.PARTIAL_ACCEPT, s, performance.now());
          const o = this._workspaceContextService.asRelativePath(e.uri);
          this._aiCodeTrackingService.storeGeneratedContent(o, t.originalText ?? "", t.replaceText, {
            source: a4.TAB,
            fileExtension: this.getExtension(t.uri),
            fileName: o,
            requestId: t.requestId
          }).catch(a => console.error("[AiCodeTracking] Error storing partial accept:", a)), this._onDidAcceptAiContent.fire({
            file: this._workspaceContextService.asRelativePath(e.uri),
            previousContent: t.originalText ?? "",
            updatedContent: t.replaceText,
            source: a4.TAB,
            range: {
              ...t.range,
              endLineNumber: t.range.endLineNumberInclusive
            },
            requestId: t.requestId,
            cppSource: t.source
          });
        }
        recordAcceptSuggestionEvent(e, t) {
          const n = Cnt(e, t),
            i = {
              case: "acceptCpp",
              currentlyShownCppSuggestion: {
                modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel: t.modelVersionWhenCreated,
                originalText: t.originalText ?? "",
                suggestionId: t.monotonicallyIncreasingSuggestionId,
                suggestionText: t.replaceText,
                rangeOfSuggestionInCurrentModel: n ? {
                  endColumn: n.endColumn,
                  endLineNumber: n.endLineNumber,
                  startColumn: n.startColumn,
                  startLineNumber: n.startLineNumber
                } : void 0,
                bindingId: t.bindingId
              },
              modelVersion: e.getVersionId(),
              model: e
            };
          this._cppTelemetryService.recordCppSessionEvent(i), this._telemetryService.publicLogCapture("cursor.acceptcppsuggestion");
          const r = this.getExtension(t.uri);
          this.recordCppFate(t.requestId, C2n.ACCEPT, r, performance.now());
          const s = this._workspaceContextService.asRelativePath(e.uri);
          this._aiCodeTrackingService.storeGeneratedContent(s, t.originalText ?? "", t.replaceText, {
            source: a4.TAB,
            fileExtension: this.getExtension(t.uri),
            fileName: s,
            requestId: t.requestId
          }).catch(o => console.error("[AiCodeTracking] Error storing accept:", o)), this._onDidAcceptAiContent.fire({
            requestId: t.requestId,
            file: this._workspaceContextService.asRelativePath(e.uri),
            previousContent: t.originalText ?? "",
            updatedContent: t.replaceText,
            source: a4.TAB,
            range: {
              ...t.range,
              endLineNumber: t.range.endLineNumberInclusive
            },
            cppSource: t.source
          });
        }
        recordRejectSuggestionEvent(e, t) {
          const n = Cnt(e, t),
            i = {
              case: "rejectCpp",
              currentlyShownCppSuggestion: {
                modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel: t.modelVersionWhenCreated,
                originalText: t.originalText ?? "",
                suggestionId: t.monotonicallyIncreasingSuggestionId,
                suggestionText: t.replaceText,
                rangeOfSuggestionInCurrentModel: n ? {
                  endColumn: n.endColumn,
                  endLineNumber: n.endLineNumber,
                  startColumn: n.startColumn,
                  startLineNumber: n.startLineNumber
                } : void 0,
                bindingId: t.bindingId
              },
              modelVersion: e.getVersionId(),
              model: e
            };
          this._cppTelemetryService.recordCppSessionEvent(i), this._telemetryService.publicLogCapture("cursor.rejectcppsuggestion");
          const r = this.getExtension(t.uri);
          this.recordCppFate(t.requestId, C2n.REJECT, r, performance.now()), this._onDidRejectCpp.fire({
            requestId: t.requestId,
            file: this._workspaceContextService.asRelativePath(e.uri),
            previousContent: t.originalText ?? "",
            updatedContent: t.replaceText,
            source: a4.TAB,
            range: {
              ...t.range,
              endLineNumber: t.range.endLineNumberInclusive
            },
            cppSource: t.source
          });
        }
        recordFinishedCppGeneration(e, t) {
          const n = {
            case: "finishedCppGeneration",
            model: e,
            recoverableData: t,
            modelVersion: e.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(n), this._telemetryService.publicLogCapture("cursor.fullcppsuggestion");
        }
        recordCppSuggestionEvent(e, t, n) {
          const i = Cnt(e, t),
            r = {
              case: "suggestCpp",
              currentlyShownCppSuggestion: {
                modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel: t.modelVersionWhenCreated,
                originalText: t.originalText ?? "",
                suggestionId: t.monotonicallyIncreasingSuggestionId,
                suggestionText: t.replaceText,
                rangeOfSuggestionInCurrentModel: i ? {
                  endColumn: i.endColumn,
                  endLineNumber: i.endLineNumber,
                  startColumn: i.startColumn,
                  startLineNumber: i.startLineNumber
                } : void 0,
                bindingId: t.bindingId
              },
              recoverableData: n,
              modelVersion: e.getVersionId(),
              model: e
            };
          this._cppTelemetryService.recordCppSessionEvent(r), this._telemetryService.publicLogCapture("cursor.suggestcpp"), this._onDidSuggestCpp.fire({
            requestId: t.requestId,
            file: this._workspaceContextService.asRelativePath(e.uri),
            previousContent: t.originalText ?? "",
            updatedContent: t.replaceText,
            source: a4.TAB,
            range: {
              ...t.range,
              endLineNumber: t.range.endLineNumberInclusive
            },
            cppSource: t.source
          });
        }
        recordCppTriggerEvent(e, t, n, i) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "cppTrigger",
            generationUUID: t,
            cursorPosition: n,
            modelVersion: e.getVersionId(),
            model: e,
            source: i
          });
        }
        recordAcceptCursorPredictionEvent(e, t) {
          const n = {
            case: "acceptCursorPredictionEvent",
            prediction: t,
            model: e,
            modelVersion: e.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(n);
        }
        recordRejectCursorPredictionEvent(e, t) {
          const n = {
            case: "rejectCursorPredictionEvent",
            prediction: t,
            model: e,
            modelVersion: e.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(n);
        }
        recordSuggestCursorPredictionEvent(e, t) {
          const n = {
            case: "suggestCursorPredictionEvent",
            prediction: t,
            model: e,
            modelVersion: e.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(n);
        }
        recordModelOpenedEvent(e) {
          const t = {
            case: "modelOpened",
            model: e,
            modelVersion: e.getVersionId()
          };
          this._cppTelemetryService.recordCppSessionEvent(t), this._telemetryService.publicLogCapture("cursor.modelopened");
        }
        recordLinterChange(e) {
          const t = {
            case: "linterError",
            errors: e.errors,
            model: e.model,
            modelVersion: e.modelVersion
          };
          this._cppTelemetryService.recordCppSessionEvent(t);
        }
        recordClipboardChange(e) {
          const t = {
            case: "clipboardChange",
            text: e
          };
          this._cppTelemetryService.recordCppSessionEvent(t);
        }
        recordQuickActionsChange(e) {
          const t = {
            case: "quickActionsChange",
            ...e
          };
          this._cppTelemetryService.recordCppSessionEvent(t);
        }
        recordQuickActionFired(e) {
          const t = {
            case: "quickActionFired",
            ...e
          };
          this._cppTelemetryService.recordCppSessionEvent(t);
        }
        recordCppFate(e, t, n, i) {
          const r = new Cio({
              requestId: e,
              fate: t,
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
          model: e,
          requestId: t,
          eventType: n
        }) {
          this._cppTelemetryService.recordCppSessionEvent({
            case: "bugBotLinterEvent",
            requestId: t,
            eventType: n,
            model: e,
            modelVersion: e.getVersionId()
          });
        }
        recordAnythingQuickAccessSelectionEvent(e, t, n) {
          const i = new We(),
            r = new Set(),
            s = t.map(a => {
              if (a.type === "separator" || a.type === "section" || r.size > 16 && !r.has(a.resource.toString())) return a;
              r.add(a.resource.toString());
              const c = this._textModelService.createModelReference(a.resource);
              return i.add(en(async () => {
                (await c).dispose();
              })), {
                ...a,
                textModelPromise: c
              };
            }),
            o = {
              case: "anythingQuickAccessSelectionEvent",
              query: e,
              items: s,
              selectedIndices: n
            };
          this._cppTelemetryService.recordCppSessionEvent(o, i);
        }
        fireApplyCppEdits(e) {
          this._onDidApplyCppEdits.fire(e);
        }
      }, rZi = re([C(0, lZ), C(1, jh), C(2, ei), C(3, wt), C(4, wc), C(5, Co), C(6, Soe)], rZi), un(Uoe, rZi, 1);
    }
  });
function q3n(e) {
  return e.scheme !== ft.file && e.scheme !== ft.vscodeRemote;
}
function WVt(e) {
  if (e.folders.length) return e.folders.every(t => q3n(t.uri)) ? e.folders[0].uri : void 0;
  if (e.configuration && q3n(e.configuration)) return e.configuration;
}
function Mdh(e) {
  return WVt(e)?.scheme;
}
function Bs_(e) {
  return WVt(e)?.authority;
}
function GVt(e) {
  return WVt(e) !== void 0;
}
var Hhe = W({
  "virtualWorkspace.js"() {
    "use strict";

    I(), hi();
  }
});
function Ddh(e) {
  oZi = e;
}
function Byo(e) {
  Hyo = e;
}
function C0t(e) {
  switch (e) {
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
function z3n(e) {
  switch (e) {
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
function T0t(e) {
  let t = 0;
  for (let n = 0;; n += 7) {
    const i = e.readUInt8();
    if (t |= (i & 127) << n, !(i & 128)) return t;
  }
}
function E0t(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let n = t & 127;
    t = t >>> 7, t > 0 && (n |= 128), e.writeUInt8(n);
  } while (t !== 0);
}
function Us_(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof Ai || e instanceof Uint8Array || Vyo && Buffer.isBuffer(e));
}
function $s_(e) {
  if (e.length < Odh) return !1;
  for (let t = 0; t < e.length; t++) if (!Us_(e[t])) return !1;
  return !0;
}
function Uyo(e, t) {
  if (t.length >= Ndh) {
    const n = Ai.fromString(t);
    E0t(e, n.byteLength), e.writeReference(n);
    return;
  }
  Ai.withPooledString(t, n => {
    E0t(e, n.byteLength), e.write(n);
  });
}
function jVt(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), Uyo(e, t);else if (Vyo && Buffer.isBuffer(t)) e.writeUInt8(2), E0t(e, t.byteLength), e.writeReference(Ai.wrap(t));else if (t instanceof Ai) e.writeUInt8(3), E0t(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if ($s_(t)) {
      const n = JSON.stringify(t);
      e.writeUInt8(5), Uyo(e, n);
      return;
    }
    e.writeUInt8(4), E0t(e, t.length);
    for (const n of t) jVt(e, n);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), E0t(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), E0t(e, t.length), e.writeReference(Ai.wrap(t));else {
    const n = JSON.stringify(t);
    e.writeUInt8(5), Uyo(e, n);
  }
}
function K3n(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(T0t(e)).toString();
    case 2:
      return e.read(T0t(e)).buffer;
    case 3:
      return e.read(T0t(e));
    case 7:
      return e.read(T0t(e)).buffer;
    case 4:
      {
        const n = T0t(e),
          i = [];
        for (let r = 0; r < n; r++) i.push(K3n(e));
        return i;
      }
    case 5:
      return JSON.parse(e.read(T0t(e)).toString());
    case 6:
      return T0t(e);
  }
}
function sZi(e) {
  return {
    call(t, n, i) {
      return e.then(r => r.call(t, n, i));
    },
    listen(t, n) {
      const i = new v6();
      return e.then(r => i.input = r.listen(t, n)), i.event;
    }
  };
}