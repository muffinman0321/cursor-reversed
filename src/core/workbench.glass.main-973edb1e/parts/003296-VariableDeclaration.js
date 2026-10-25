var vkE = "vscode://schemas/language-configuration",
  _kE = {
    allowComments: !0,
    allowTrailingCommas: !0,
    default: {
      comments: {
        blockComment: ["/*", "*/"],
        lineComment: "//"
      },
      brackets: [["(", ")"], ["[", "]"], ["{", "}"]],
      autoClosingPairs: [["(", ")"], ["[", "]"], ["{", "}"]],
      surroundingPairs: [["(", ")"], ["[", "]"], ["{", "}"]]
    },
    definitions: {
      openBracket: {
        type: "string",
        description: D(5017, null)
      },
      closeBracket: {
        type: "string",
        description: D(5018, null)
      },
      bracketPair: {
        type: "array",
        items: [{
          $ref: "#/definitions/openBracket"
        }, {
          $ref: "#/definitions/closeBracket"
        }]
      }
    },
    properties: {
      comments: {
        default: {
          blockComment: ["/*", "*/"],
          lineComment: {
            comment: "//",
            noIndent: !1
          }
        },
        description: D(5019, null),
        type: "object",
        properties: {
          blockComment: {
            type: "array",
            description: D(5020, null),
            items: [{
              type: "string",
              description: D(5021, null)
            }, {
              type: "string",
              description: D(5022, null)
            }]
          },
          lineComment: {
            type: "object",
            description: D(5023, null),
            properties: {
              comment: {
                type: "string",
                description: D(5024, null)
              },
              noIndent: {
                type: "boolean",
                description: D(5025, null),
                default: !1
              }
            },
            required: ["comment"],
            additionalProperties: !1
          }
        }
      },
      brackets: {
        default: [["(", ")"], ["[", "]"], ["{", "}"]],
        markdownDescription: D(5026, null, "`colorizedBracketPairs`"),
        type: "array",
        items: {
          $ref: "#/definitions/bracketPair"
        }
      },
      colorizedBracketPairs: {
        default: [["(", ")"], ["[", "]"], ["{", "}"]],
        markdownDescription: D(5027, null, "`brackets`"),
        type: "array",
        items: {
          $ref: "#/definitions/bracketPair"
        }
      },
      autoClosingPairs: {
        default: [["(", ")"], ["[", "]"], ["{", "}"]],
        description: D(5028, null),
        type: "array",
        items: {
          oneOf: [{
            $ref: "#/definitions/bracketPair"
          }, {
            type: "object",
            properties: {
              open: {
                $ref: "#/definitions/openBracket"
              },
              close: {
                $ref: "#/definitions/closeBracket"
              },
              notIn: {
                type: "array",
                description: D(5029, null),
                items: {
                  enum: ["string", "comment"]
                }
              }
            }
          }]
        }
      },
      autoCloseBefore: {
        default: `;:.,=}])> 
	`,
        description: D(5030, null),
        type: "string"
      },
      surroundingPairs: {
        default: [["(", ")"], ["[", "]"], ["{", "}"]],
        description: D(5031, null),
        type: "array",
        items: {
          oneOf: [{
            $ref: "#/definitions/bracketPair"
          }, {
            type: "object",
            properties: {
              open: {
                $ref: "#/definitions/openBracket"
              },
              close: {
                $ref: "#/definitions/closeBracket"
              }
            }
          }]
        }
      },
      wordPattern: {
        default: "",
        description: D(5032, null),
        type: ["string", "object"],
        properties: {
          pattern: {
            type: "string",
            description: D(5033, null),
            default: ""
          },
          flags: {
            type: "string",
            description: D(5034, null),
            default: "g",
            pattern: "^([gimuy]+)$",
            patternErrorMessage: D(5035, null)
          }
        }
      },
      indentationRules: {
        default: {
          increaseIndentPattern: "",
          decreaseIndentPattern: ""
        },
        description: D(5036, null),
        type: "object",
        properties: {
          increaseIndentPattern: {
            type: ["string", "object"],
            description: D(5037, null),
            properties: {
              pattern: {
                type: "string",
                description: D(5038, null),
                default: ""
              },
              flags: {
                type: "string",
                description: D(5039, null),
                default: "",
                pattern: "^([gimuy]+)$",
                patternErrorMessage: D(5040, null)
              }
            }
          },
          decreaseIndentPattern: {
            type: ["string", "object"],
            description: D(5041, null),
            properties: {
              pattern: {
                type: "string",
                description: D(5042, null),
                default: ""
              },
              flags: {
                type: "string",
                description: D(5043, null),
                default: "",
                pattern: "^([gimuy]+)$",
                patternErrorMessage: D(5044, null)
              }
            }
          },
          indentNextLinePattern: {
            type: ["string", "object"],
            description: D(5045, null),
            properties: {
              pattern: {
                type: "string",
                description: D(5046, null),
                default: ""
              },
              flags: {
                type: "string",
                description: D(5047, null),
                default: "",
                pattern: "^([gimuy]+)$",
                patternErrorMessage: D(5048, null)
              }
            }
          },
          unIndentedLinePattern: {
            type: ["string", "object"],
            description: D(5049, null),
            properties: {
              pattern: {
                type: "string",
                description: D(5050, null),
                default: ""
              },
              flags: {
                type: "string",
                description: D(5051, null),
                default: "",
                pattern: "^([gimuy]+)$",
                patternErrorMessage: D(5052, null)
              }
            }
          }
        }
      },
      folding: {
        type: "object",
        description: D(5053, null),
        properties: {
          offSide: {
            type: "boolean",
            description: D(5054, null)
          },
          markers: {
            type: "object",
            description: D(5055, null),
            properties: {
              start: {
                type: "string",
                description: D(5056, null)
              },
              end: {
                type: "string",
                description: D(5057, null)
              }
            }
          }
        }
      },
      onEnterRules: {
        type: "array",
        description: D(5058, null),
        items: {
          type: "object",
          description: D(5059, null),
          required: ["beforeText", "action"],
          properties: {
            beforeText: {
              type: ["string", "object"],
              description: D(5060, null),
              properties: {
                pattern: {
                  type: "string",
                  description: D(5061, null),
                  default: ""
                },
                flags: {
                  type: "string",
                  description: D(5062, null),
                  default: "",
                  pattern: "^([gimuy]+)$",
                  patternErrorMessage: D(5063, null)
                }
              }
            },
            afterText: {
              type: ["string", "object"],
              description: D(5064, null),
              properties: {
                pattern: {
                  type: "string",
                  description: D(5065, null),
                  default: ""
                },
                flags: {
                  type: "string",
                  description: D(5066, null),
                  default: "",
                  pattern: "^([gimuy]+)$",
                  patternErrorMessage: D(5067, null)
                }
              }
            },
            previousLineText: {
              type: ["string", "object"],
              description: D(5068, null),
              properties: {
                pattern: {
                  type: "string",
                  description: D(5069, null),
                  default: ""
                },
                flags: {
                  type: "string",
                  description: D(5070, null),
                  default: "",
                  pattern: "^([gimuy]+)$",
                  patternErrorMessage: D(5071, null)
                }
              }
            },
            action: {
              type: ["string", "object"],
              description: D(5072, null),
              required: ["indent"],
              default: {
                indent: "indent"
              },
              properties: {
                indent: {
                  type: "string",
                  description: D(5073, null),
                  default: "indent",
                  enum: ["none", "indent", "indentOutdent", "outdent"],
                  markdownEnumDescriptions: [D(5074, null), D(5075, null), D(5076, null), D(5077, null)]
                },
                appendText: {
                  type: "string",
                  description: D(5078, null),
                  default: ""
                },
                removeText: {
                  type: "number",
                  description: D(5079, null),
                  default: 0
                }
              }
            }
          }
        }
      }
    }
  },
  bkE = Ui.as(w8.JSONContribution);
bkE.registerSchema(vkE, _kE), E(), E(), E();
var wfb = class smy {
  constructor(e) {
    this._proxyIdentifierBrand = void 0, this.sid = e, this.nid = ++smy.count;
  }
};
wfb.count = 0;
var Cfb = wfb,
  Tfb = [];
function Ac(t) {
  const e = new Cfb(t);
  return Tfb[e.nid] = e, e;
}
function Tpt(t) {
  return Tfb[t]?.sid ?? "$unknown";
}
var eIe = class {
    constructor(t) {
      this.value = t;
    }
  },
  ykE = "AGENT_EXEC_SESSION_NOT_FOUND",
  SkE = "AGENT_EXEC_STREAM_ABORTED_BEFORE_START",
  nzi = (t => (t[t.Default = 0] = "Default", t[t.InCenter = 1] = "InCenter", t[t.InCenterIfOutsideViewport = 2] = "InCenterIfOutsideViewport", t[t.AtTop = 3] = "AtTop", t))(nzi || {}),
  GU = (t => (t[t.Int8Array = 1] = "Int8Array", t[t.Uint8Array = 2] = "Uint8Array", t[t.Uint8ClampedArray = 3] = "Uint8ClampedArray", t[t.Int16Array = 4] = "Int16Array", t[t.Uint16Array = 5] = "Uint16Array", t[t.Int32Array = 6] = "Int32Array", t[t.Uint32Array = 7] = "Uint32Array", t[t.Float32Array = 8] = "Float32Array", t[t.Float64Array = 9] = "Float64Array", t[t.BigInt64Array = 10] = "BigInt64Array", t[t.BigUint64Array = 11] = "BigUint64Array", t))(GU || {}),
  Wzs = (t => (t[t.None = 0] = "None", t[t.Process = 1] = "Process", t[t.Output = 2] = "Output", t[t.Hybrid = 3] = "Hybrid", t))(Wzs || {}),
  kkE = class omy {
    static mixin(e) {
      return e._id = omy._n++, e;
    }
  };
kkE._n = 0;
var hg = {
    MainThreadAuthentication: Ac("MainThreadAuthentication"),
    MainThreadBulkEdits: Ac("MainThreadBulkEdits"),
    MainThreadClipboard: Ac("MainThreadClipboard"),
    MainThreadCommands: Ac("MainThreadCommands"),
    MainThreadComments: Ac("MainThreadComments"),
    MainThreadConfiguration: Ac("MainThreadConfiguration"),
    MainThreadConsole: Ac("MainThreadConsole"),
    MainThreadDebugService: Ac("MainThreadDebugService"),
    MainThreadDecorations: Ac("MainThreadDecorations"),
    MainThreadDiagnostics: Ac("MainThreadDiagnostics"),
    MainThreadDialogs: Ac("MainThreadDiaglogs"),
    MainThreadDocuments: Ac("MainThreadDocuments"),
    MainThreadDocumentContentProviders: Ac("MainThreadDocumentContentProviders"),
    MainThreadTextEditors: Ac("MainThreadTextEditors"),
    MainThreadEditorInsets: Ac("MainThreadEditorInsets"),
    MainThreadEditorTabs: Ac("MainThreadEditorTabs"),
    MainThreadErrors: Ac("MainThreadErrors"),
    MainThreadTreeViews: Ac("MainThreadTreeViews"),
    MainThreadDownloadService: Ac("MainThreadDownloadService"),
    MainThreadLanguageFeatures: Ac("MainThreadLanguageFeatures"),
    MainThreadLanguages: Ac("MainThreadLanguages"),
    MainThreadLogger: Ac("MainThreadLogger"),
    MainThreadMessageService: Ac("MainThreadMessageService"),
    MainThreadOutputService: Ac("MainThreadOutputService"),
    MainThreadProgress: Ac("MainThreadProgress"),
    MainThreadQuickDiff: Ac("MainThreadQuickDiff"),
    MainThreadQuickOpen: Ac("MainThreadQuickOpen"),
    MainThreadStatusBar: Ac("MainThreadStatusBar"),
    MainThreadSecretState: Ac("MainThreadSecretState"),
    MainThreadStorage: Ac("MainThreadStorage"),
    MainThreadSpeech: Ac("MainThreadSpeechProvider"),
    MainThreadTelemetry: Ac("MainThreadTelemetry"),
    MainThreadTerminalService: Ac("MainThreadTerminalService"),
    MainThreadTerminalShellIntegration: Ac("MainThreadTerminalShellIntegration"),
    MainThreadWebviews: Ac("MainThreadWebviews"),
    MainThreadWebviewPanels: Ac("MainThreadWebviewPanels"),
    MainThreadWebviewViews: Ac("MainThreadWebviewViews"),
    MainThreadCustomEditors: Ac("MainThreadCustomEditors"),
    MainThreadUrls: Ac("MainThreadUrls"),
    MainThreadUriOpeners: Ac("MainThreadUriOpeners"),
    MainThreadProfileContentHandlers: Ac("MainThreadProfileContentHandlers"),
    MainThreadWorkspace: Ac("MainThreadWorkspace"),
    MainThreadFileSystem: Ac("MainThreadFileSystem"),
    MainThreadFileSystemEventService: Ac("MainThreadFileSystemEventService"),
    MainThreadExtensionService: Ac("MainThreadExtensionService"),
    MainThreadSCM: Ac("MainThreadSCM"),
    MainThreadSearch: Ac("MainThreadSearch"),
    MainThreadShare: Ac("MainThreadShare"),
    MainThreadTask: Ac("MainThreadTask"),
    MainThreadWindow: Ac("MainThreadWindow"),
    MainThreadLabelService: Ac("MainThreadLabelService"),
    MainThreadNotebook: Ac("MainThreadNotebook"),
    MainThreadNotebookDocuments: Ac("MainThreadNotebookDocumentsShape"),
    MainThreadNotebookEditors: Ac("MainThreadNotebookEditorsShape"),
    MainThreadNotebookKernels: Ac("MainThreadNotebookKernels"),
    MainThreadNotebookRenderers: Ac("MainThreadNotebookRenderers"),
    MainThreadInteractive: Ac("MainThreadInteractive"),
    MainThreadTheming: Ac("MainThreadTheming"),
    MainThreadTunnelService: Ac("MainThreadTunnelService"),
    MainThreadManagedSockets: Ac("MainThreadManagedSockets"),
    MainThreadTimeline: Ac("MainThreadTimeline"),
    MainThreadTesting: Ac("MainThreadTesting"),
    MainThreadLocalization: Ac("MainThreadLocalizationShape"),
    MainThreadMcp: Ac("MainThreadMcpShape"),
    MainThreadAiRelatedInformation: Ac("MainThreadAiRelatedInformation"),
    MainThreadAiEmbeddingVector: Ac("MainThreadAiEmbeddingVector"),
    MainThreadCursor: Ac("MainThreadCursor"),
    MainThreadCursorAgentHost: Ac("MainThreadCursorAgentHost"),
    MainThreadAgentHostModule: Ac("MainThreadAgentHostModule"),
    MainThreadAgentHostTurns: Ac("MainThreadAgentHostTurns"),
    MainThreadShellExec: Ac("MainThreadShellExec"),
    MainThreadCursorExplorerProviderService: Ac("MainThreadCursorExplorerProviderService"),
    MainThreadSocketProvider: Ac("MainThreadSocketProvider"),
    MainThreadSocketConsumer: Ac("MainThreadSocketConsumer"),
    MainThreadCheckoutProvider: Ac("MainThreadCheckoutProvider")
  },
  kb = {
    ExtHostCommands: Ac("ExtHostCommands"),
    ExtHostConfiguration: Ac("ExtHostConfiguration"),
    ExtHostDiagnostics: Ac("ExtHostDiagnostics"),
    ExtHostDebugService: Ac("ExtHostDebugService"),
    ExtHostDecorations: Ac("ExtHostDecorations"),
    ExtHostDocumentsAndEditors: Ac("ExtHostDocumentsAndEditors"),
    ExtHostDocuments: Ac("ExtHostDocuments"),
    ExtHostDocumentContentProviders: Ac("ExtHostDocumentContentProviders"),
    ExtHostDocumentSaveParticipant: Ac("ExtHostDocumentSaveParticipant"),
    ExtHostEditors: Ac("ExtHostEditors"),
    ExtHostTreeViews: Ac("ExtHostTreeViews"),
    ExtHostFileSystem: Ac("ExtHostFileSystem"),
    ExtHostFileSystemInfo: Ac("ExtHostFileSystemInfo"),
    ExtHostFileSystemEventService: Ac("ExtHostFileSystemEventService"),
    ExtHostLanguages: Ac("ExtHostLanguages"),
    ExtHostLanguageFeatures: Ac("ExtHostLanguageFeatures"),
    ExtHostQuickOpen: Ac("ExtHostQuickOpen"),
    ExtHostQuickDiff: Ac("ExtHostQuickDiff"),
    ExtHostStatusBar: Ac("ExtHostStatusBar"),
    ExtHostShare: Ac("ExtHostShare"),
    ExtHostExtensionService: Ac("ExtHostExtensionService"),
    ExtHostLogLevelServiceShape: Ac("ExtHostLogLevelServiceShape"),
    ExtHostTerminalService: Ac("ExtHostTerminalService"),
    ExtHostTerminalShellIntegration: Ac("ExtHostTerminalShellIntegration"),
    ExtHostSCM: Ac("ExtHostSCM"),
    ExtHostSearch: Ac("ExtHostSearch"),
    ExtHostTask: Ac("ExtHostTask"),
    ExtHostWorkspace: Ac("ExtHostWorkspace"),
    ExtHostWindow: Ac("ExtHostWindow"),
    ExtHostWebviews: Ac("ExtHostWebviews"),
    ExtHostWebviewPanels: Ac("ExtHostWebviewPanels"),
    ExtHostCustomEditors: Ac("ExtHostCustomEditors"),
    ExtHostWebviewViews: Ac("ExtHostWebviewViews"),
    ExtHostEditorInsets: Ac("ExtHostEditorInsets"),
    ExtHostEditorTabs: Ac("ExtHostEditorTabs"),
    ExtHostProgress: Ac("ExtHostProgress"),
    ExtHostComments: Ac("ExtHostComments"),
    ExtHostSecretState: Ac("ExtHostSecretState"),
    ExtHostStorage: Ac("ExtHostStorage"),
    ExtHostUrls: Ac("ExtHostUrls"),
    ExtHostUriOpeners: Ac("ExtHostUriOpeners"),
    ExtHostProfileContentHandlers: Ac("ExtHostProfileContentHandlers"),
    ExtHostOutputService: Ac("ExtHostOutputService"),
    ExtHostLabelService: Ac("ExtHostLabelService"),
    ExtHostNotebook: Ac("ExtHostNotebook"),
    ExtHostNotebookDocuments: Ac("ExtHostNotebookDocuments"),
    ExtHostNotebookEditors: Ac("ExtHostNotebookEditors"),
    ExtHostNotebookKernels: Ac("ExtHostNotebookKernels"),
    ExtHostNotebookRenderers: Ac("ExtHostNotebookRenderers"),
    ExtHostNotebookDocumentSaveParticipant: Ac("ExtHostNotebookDocumentSaveParticipant"),
    ExtHostInteractive: Ac("ExtHostInteractive"),
    ExtHostSpeech: Ac("ExtHostSpeech"),
    ExtHostEmbeddings: Ac("ExtHostEmbeddings"),
    ExtHostAiRelatedInformation: Ac("ExtHostAiRelatedInformation"),
    ExtHostAiEmbeddingVector: Ac("ExtHostAiEmbeddingVector"),
    ExtHostTheming: Ac("ExtHostTheming"),
    ExtHostTunnelService: Ac("ExtHostTunnelService"),
    ExtHostManagedSockets: Ac("ExtHostManagedSockets"),
    ExtHostAuthentication: Ac("ExtHostAuthentication"),
    ExtHostTimeline: Ac("ExtHostTimeline"),
    ExtHostTesting: Ac("ExtHostTesting"),
    ExtHostTelemetry: Ac("ExtHostTelemetry"),
    ExtHostLocalization: Ac("ExtHostLocalization"),
    ExtHostMcp: Ac("ExtHostMcp"),
    ExtHostCursor: Ac("ExtHostCursor"),
    ExtHostCursorAgentHost: Ac("ExtHostCursorAgentHost"),
    ExtHostAgentHostTurns: Ac("ExtHostAgentHostTurns"),
    ExtHostShellExec: Ac("ExtHostShellExec"),
    ExtHostCursorExplorerProviderService: Ac("ExtHostCursorExplorerProviderService"),
    ExtHostSocketProvider: Ac("ExtHostSocketProvider"),
    ExtHostSocketConsumer: Ac("ExtHostSocketConsumer"),
    ExtHostCheckoutProvider: Ac("ExtHostCheckoutProvider")
  };
E();
function Uv(t) {
  return function (e) {
    zzs.INSTANCE.registerNamedCustomer(t, e);
  };
}
function Gzs(t) {
  zzs.INSTANCE.registerCustomer(t);
}
var qzs;
(t => {
  function e() {
    return zzs.INSTANCE.getNamedCustomers();
  }
  t.getNamedCustomers = e;
  function n() {
    return zzs.INSTANCE.getCustomers();
  }
  t.getCustomers = n;
})(qzs || (qzs = {}));
var GBc = class {
  constructor() {
    this._namedCustomers = [], this._customers = [];
  }
  registerNamedCustomer(e, n) {
    const i = [e, n];
    this._namedCustomers.push(i);
  }
  getNamedCustomers() {
    return this._namedCustomers;
  }
  registerCustomer(e) {
    this._customers.push(e);
  }
  getCustomers() {
    return this._customers;
  }
};
GBc.INSTANCE = new GBc();
var zzs = GBc;
Sn(), fs(), Ve(), E(), fo(), Ve(), Ri(), Lt(), By(), kt();
function qBc(t) {
  return t.tags.find(e => e.startsWith("lp-"))?.split("lp-")[1];
}
var izi = Qn("languagePackService"),
  Efb = class extends at {
    constructor(t) {
      super(), this.extensionGalleryService = t;
    }
    async getAvailableLanguages() {
      const t = new Al();
      setTimeout(() => t.cancel(), 1e3);
      let e;
      try {
        e = await this.extensionGalleryService.query({
          text: 'category:"language packs"',
          pageSize: 20
        }, t.token);
      } catch {
        return [];
      }
      const i = e.firstPage.filter(r => r.properties.localizedLanguages?.length && r.tags.some(s => s.startsWith("lp-"))).map(r => {
        const s = r.properties.localizedLanguages?.[0],
          o = qBc(r);
        return {
          ...this.createQuickPickItem(o, s, r),
          extensionId: r.identifier.id,
          galleryExtension: r
        };
      });
      return i.push(this.createQuickPickItem("en", "English")), i;
    }
    createQuickPickItem(t, e, n) {
      const i = e ?? t;
      let r;
      if (i !== t && (r = `(${t})`), t.toLowerCase() === oM.toLowerCase() && (r ??= "", r += D(2075, null)), n?.installCount) {
        r ??= "";
        const s = n.installCount;
        let o;
        s > 1e6 ? o = `${Math.floor(s / 1e5) / 10}M` : s > 1e3 ? o = `${Math.floor(s / 1e3)}K` : o = String(s), r += ` $(cloud-download) ${o}`;
      }
      return {
        id: t,
        label: i,
        description: r
      };
    }
  };
Efb = Ae([F(0, $D)], Efb);
var Ifb = class extends at {
  constructor(t, e, n) {
    super(), this.fileService = e, this.languagePackService = n;
  }
  async $fetchBuiltInBundleUri(t, e) {
    try {
      return await this.languagePackService.getBuiltInExtensionTranslationsUri(t, e);
    } catch {
      return;
    }
  }
  async $fetchBundleContents(t) {
    return (await this.fileService.readFile(st.revive(t))).value.toString();
  }
};
Ifb = Ae([Uv(hg.MainThreadLocalization), F(1, Vr), F(2, izi)], Ifb), E(), za(), uz(), Wj(), Xi(), zp(), E(), ho(), Da(), Eo(), Sn(), Wj(), Llt(), oU(), WEt(), $o();
var rzi = class roo extends Kci {
    constructor(e, n, i = void 0, r) {
      super(r), this.resource = e, this.cellEdit = n, this.notebookVersionId = i;
    }
    static is(e) {
      return e instanceof roo ? !0 : st.isUri(e.resource) && Sg(e.cellEdit);
    }
    static lift(e) {
      return e instanceof roo ? e : new roo(e.resource, e.cellEdit, e.notebookVersionId, e.metadata);
    }
  },
  zBc = class {
    constructor(t, e, n, i, r, s, o) {
      this._undoRedoGroup = t, this._progress = n, this._token = i, this._edits = r, this._editorService = s, this._notebookModelService = o, this._edits = this._edits.map(a => {
        if (a.resource.scheme === RM.scheme) {
          const l = RM.parse(a.resource)?.notebook;
          if (!l) throw new Error(`Invalid notebook URI: ${a.resource}`);
          return new rzi(l, a.cellEdit, a.notebookVersionId, a.metadata);
        } else return a;
      });
    }
    async apply() {
      const t = [],
        e = lei(this._edits, (n, i) => cZ(n.resource.toString(), i.resource.toString()));
      for (const n of e) {
        if (this._token.isCancellationRequested) break;
        const [i] = n,
          r = await this._notebookModelService.resolve(i.resource);
        if (typeof i.notebookVersionId == "number" && r.object.notebook.versionId !== i.notebookVersionId) throw r.dispose(), new Error(`Notebook '${i.resource}' has changed in the meantime`);
        const s = n.map(c => c.cellEdit),
          o = !r.object.isReadonly(),
          a = WYt(this._editorService.activeEditorPane),
          l = a?.textModel?.uri.toString() === r.object.notebook.uri.toString() ? {
            kind: ril.Index,
            focus: a.getFocus(),
            selections: a.getSelections()
          } : void 0;
        r.object.notebook.applyEdits(s, !0, l, () => {}, this._undoRedoGroup, o), r.dispose(), this._progress.report(void 0), t.push(i.resource);
      }
      return t;
    }
  };
zBc = Ae([F(5, mr), F(6, nMe)], zBc), Ss();
var xfb = class {
  constructor(t, e, n, i, r) {
    this._bulkEditService = e, this._logService = n, this._uriIdentService = i, this._importPredictionService = r;
  }
  dispose() {}
  $tryApplyWorkspaceEdit(t, e, n) {
    const i = Ept(t.value, this._uriIdentService);
    return this._importPredictionService?.isEnabled() === !0 && this._importPredictionService.maybeInterceptBulkEdit(i) ? Promise.resolve(!1) : this._bulkEditService.apply(i, {
      undoRedoGroupId: e,
      respectAutoSaveConfig: n
    }).then(r => r.isApplied, r => (this._logService.warn(`IGNORING workspace edit: ${r}`), !1));
  }
};
xfb = Ae([Uv(hg.MainThreadBulkEdits), F(1, R6e), F(2, Ni), F(3, rh), F(4, BCt)], xfb);
function Ept(t, e, n) {
  if (!t || !t.edits) return t;
  const i = _Y(t);
  for (const r of i.edits) {
    if (bRe.is(r) && (r.resource = e.asCanonicalUri(r.resource)), uB.is(r)) {
      if (r.options) {
        const s = r.options?.contents;
        if (s) if (s.type === "base64") r.options.contents = Promise.resolve(P3(s.value));else if (n) r.options.contents = n(s.id);else throw new Error("Could not revive data transfer file");
      }
      r.newResource = r.newResource && e.asCanonicalUri(r.newResource), r.oldResource = r.oldResource && e.asCanonicalUri(r.oldResource);
    }
    if (rzi.is(r)) {
      r.resource = e.asCanonicalUri(r.resource);
      const s = r.cellEdit;
      s.editType === 1 && (r.cellEdit = {
        ...s,
        cells: s.cells.map(o => ({
          ...o,
          outputs: o.outputs.map(a => ({
            ...a,
            outputs: a.items.map(l => ({
              mime: l.mime,
              data: l.valueBytes
            }))
          }))
        }))
      });
    }
  }
  return t;
}
E(), qn(), Ve(), Rr(), Sn(), lf(), E(), za(), Ve(), Yi(), Ri(), Da(), Sn(), Lt(), kc(), au(), E(), za();
var wkE = class {
  constructor() {
    this.buffers = [];
  }
  add(t) {
    let e = this.buffers.indexOf(t);
    return e < 0 && (e = this.buffers.length, this.buffers.push(t)), e;
  }
};
function CkE(t, e) {
  if (e.serializeBuffersForPostMessage) {
    const n = new wkE(),
      r = JSON.stringify(t, (o, a) => {
        if (a instanceof ArrayBuffer) return {
          $$vscode_array_buffer_reference$$: !0,
          index: n.add(a)
        };
        if (ArrayBuffer.isView(a)) {
          const l = TkE(a);
          if (l) return {
            $$vscode_array_buffer_reference$$: !0,
            index: n.add(a.buffer),
            view: {
              type: l,
              byteLength: a.byteLength,
              byteOffset: a.byteOffset
            }
          };
        }
        return a;
      }),
      s = n.buffers.map(o => {
        const a = new Uint8Array(o);
        return Ar.wrap(a);
      });
    return {
      message: r,
      buffers: s
    };
  } else return {
    message: JSON.stringify(t),
    buffers: []
  };
}
function TkE(t) {
  switch (t.constructor.name) {
    case "Int8Array":
      return GU.Int8Array;
    case "Uint8Array":
      return GU.Uint8Array;
    case "Uint8ClampedArray":
      return GU.Uint8ClampedArray;
    case "Int16Array":
      return GU.Int16Array;
    case "Uint16Array":
      return GU.Uint16Array;
    case "Int32Array":
      return GU.Int32Array;
    case "Uint32Array":
      return GU.Uint32Array;
    case "Float32Array":
      return GU.Float32Array;
    case "Float64Array":
      return GU.Float64Array;
    case "BigInt64Array":
      return GU.BigInt64Array;
    case "BigUint64Array":
      return GU.BigUint64Array;
  }
}
function EkE(t, e) {
  const n = e.map(s => {
      const o = new ArrayBuffer(s.byteLength);
      return new Uint8Array(o).set(s.buffer), o;
    }),
    i = e.length ? (s, o) => {
      if (o && typeof o == "object" && o.$$vscode_array_buffer_reference$$) {
        const a = o,
          {
            index: l
          } = a,
          c = n[l];
        if (a.view) switch (a.view.type) {
          case GU.Int8Array:
            return new Int8Array(c, a.view.byteOffset, a.view.byteLength / Int8Array.BYTES_PER_ELEMENT);
          case GU.Uint8Array:
            return new Uint8Array(c, a.view.byteOffset, a.view.byteLength / Uint8Array.BYTES_PER_ELEMENT);
          case GU.Uint8ClampedArray:
            return new Uint8ClampedArray(c, a.view.byteOffset, a.view.byteLength / Uint8ClampedArray.BYTES_PER_ELEMENT);
          case GU.Int16Array:
            return new Int16Array(c, a.view.byteOffset, a.view.byteLength / Int16Array.BYTES_PER_ELEMENT);
          case GU.Uint16Array:
            return new Uint16Array(c, a.view.byteOffset, a.view.byteLength / Uint16Array.BYTES_PER_ELEMENT);
          case GU.Int32Array:
            return new Int32Array(c, a.view.byteOffset, a.view.byteLength / Int32Array.BYTES_PER_ELEMENT);
          case GU.Uint32Array:
            return new Uint32Array(c, a.view.byteOffset, a.view.byteLength / Uint32Array.BYTES_PER_ELEMENT);
          case GU.Float32Array:
            return new Float32Array(c, a.view.byteOffset, a.view.byteLength / Float32Array.BYTES_PER_ELEMENT);
          case GU.Float64Array:
            return new Float64Array(c, a.view.byteOffset, a.view.byteLength / Float64Array.BYTES_PER_ELEMENT);
          case GU.BigInt64Array:
            return new BigInt64Array(c, a.view.byteOffset, a.view.byteLength / BigInt64Array.BYTES_PER_ELEMENT);
          case GU.BigUint64Array:
            return new BigUint64Array(c, a.view.byteOffset, a.view.byteLength / BigUint64Array.BYTES_PER_ELEMENT);
          default:
            throw new Error("Unknown array buffer view type");
        }
        return c;
      }
      return o;
    } : void 0;
  return {
    message: JSON.parse(t, i),
    arrayBuffers: n
  };
}
var szi = class extends at {
  constructor(t, e, n) {
    super(), this._openerService = e, this._productService = n, this._webviews = new Map(), this._proxy = t.getProxy(kb.ExtHostWebviews);
  }
  addWebview(t, e, n) {
    if (this._webviews.has(t)) throw new Error("Webview already registered");
    this._webviews.set(t, e), this.hookupWebviewEventDelegate(t, e, n);
  }
  $setHtml(t, e) {
    this.tryGetWebview(t)?.setHtml(e);
  }
  $setOptions(t, e) {
    const n = this.tryGetWebview(t);
    n && (n.contentOptions = Kzs(e));
  }
  async $postMessage(t, e, ...n) {
    const i = this.tryGetWebview(t);
    if (!i) return !1;
    const {
      message: r,
      arrayBuffers: s
    } = EkE(e, n);
    return i.postMessage(r, s);
  }
  hookupWebviewEventDelegate(t, e, n) {
    const i = new Pt();
    i.add(e.onDidClickLink(r => this.onDidClickLink(t, r))), i.add(e.onMessage(r => {
      const s = CkE(r.message, n);
      this._proxy.$onMessage(t, Ar.fromString(s.message), new eIe(s.buffers));
    })), i.add(e.onMissingCsp(r => this._proxy.$onMissingCsp(t, r.value))), i.add(e.onDidDispose(() => {
      i.dispose(), this._webviews.delete(t);
    }));
  }
  onDidClickLink(t, e) {
    const n = this.getWebview(t);
    this.isSupportedLink(n, st.parse(e)) && this._openerService.open(e, {
      fromUserGesture: !0,
      allowContributedOpeners: !0,
      allowCommands: Array.isArray(n.contentOptions.enableCommandUris) || n.contentOptions.enableCommandUris === !0,
      fromWorkspace: !0
    });
  }
  isSupportedLink(t, e) {
    return szi.standardSupportedLinkSchemes.has(e.scheme) || !ih && this._productService.urlProtocol === e.scheme ? !0 : e.scheme === Mt.command ? Array.isArray(t.contentOptions.enableCommandUris) ? t.contentOptions.enableCommandUris.includes(e.path) : t.contentOptions.enableCommandUris === !0 : !1;
  }
  tryGetWebview(t) {
    return this._webviews.get(t);
  }
  getWebview(t) {
    const e = this.tryGetWebview(t);
    if (!e) throw new Error(`Unknown webview handle:${t}`);
    return e;
  }
  getWebviewResolvedFailedContent(t) {
    return `<!DOCTYPE html>
		<html>
			<head>
				<meta http-equiv="Content-type" content="text/html;charset=UTF-8">
				<meta http-equiv="Content-Security-Policy" content="default-src 'none';">
			</head>
			<body>${D(2790, null, oW(t))}</body>
		</html>`;
  }
};
szi.standardSupportedLinkSchemes = new Set([Mt.http, Mt.https, Mt.mailto, Mt.vscode, "vscode-insider"]), szi = Ae([F(1, oc), F(2, _c)], szi);
function Vzs(t) {
  return {
    id: t.id,
    location: st.revive(t.location)
  };
}
function Kzs(t) {
  return {
    allowScripts: t.enableScripts,
    allowForms: t.enableForms,
    forwardUntrustedKeypressEvents: !0,
    enableCommandUris: t.enableCommandUris,
    localResourceRoots: Array.isArray(t.localResourceRoots) ? t.localResourceRoots.map(e => st.revive(e)) : void 0,
    portMapping: t.portMapping
  };
}
fye();
var IkE = class {
    constructor(t, e, n, i) {
      this.editor = t, this.line = e, this.height = n, this.webview = i, this.domNode = document.createElement("div"), this.domNode.style.zIndex = "10", this.afterLineNumber = e, this.afterColumn = 1, this.heightInLines = n, t.changeViewZones(r => this._id = r.addZone(this)), i.mountTo(this.domNode, Qr(t.getDomNode()));
    }
    dispose() {
      this.editor.changeViewZones(t => this._id && t.removeZone(this._id));
    }
  },
  Afb = class {
    constructor(t, e, n) {
      this._editorService = e, this._webviewService = n, this._disposables = new Pt(), this._insets = new Map(), this._proxy = t.getProxy(kb.ExtHostEditorInsets);
    }
    dispose() {
      this._disposables.dispose();
    }
    async $createEditorInset(t, e, n, i, r, s, o, a) {
      let l;
      e = e.substr(0, e.indexOf(","));
      for (const p of this._editorService.listCodeEditors()) if (p.getId() === e && p.hasModel() && Xc(p.getModel().uri, st.revive(n))) {
        l = p;
        break;
      }
      if (!l) {
        setTimeout(() => this._proxy.$onDidDispose(t));
        return;
      }
      const c = new Pt(),
        u = this._webviewService.createWebviewElement({
          title: void 0,
          options: {
            enableFindWidget: !1
          },
          contentOptions: Kzs(s),
          extension: {
            id: o,
            location: st.revive(a)
          }
        }),
        d = new IkE(l, i, r, u),
        h = () => {
          c.dispose(), this._proxy.$onDidDispose(t), this._insets.delete(t);
        };
      c.add(l.onDidChangeModel(h)), c.add(l.onDidDispose(h)), c.add(d), c.add(u), c.add(u.onMessage(p => this._proxy.$onDidReceiveMessage(t, p.message))), this._insets.set(t, d);
    }
    $disposeEditorInset(t) {
      const e = this.getInset(t);
      this._insets.delete(t), e.dispose();
    }
    $setHtml(t, e) {
      this.getInset(t).webview.setHtml(e);
    }
    $setOptions(t, e) {
      const n = this.getInset(t);
      n.webview.contentOptions = Kzs(e);
    }
    async $postMessage(t, e) {
      return this.getInset(t).webview.postMessage(e), !0;
    }
    getInset(t) {
      const e = this._insets.get(t);
      if (!e) throw new Error("Unknown inset");
      return e;
    }
  };
Afb = Ae([Uv(hg.MainThreadEditorInsets), F(1, Xu), F(2, qMe)], Afb), E(), Yi(), Ri(), Eo(), Sn(), Lt(), ds(), By(), E(), fo(), bi(), Yi(), Rr(), F9e(), Sn(), Lt(), By(), n5(), M0();