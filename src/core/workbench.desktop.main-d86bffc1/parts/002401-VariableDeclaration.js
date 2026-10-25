var $Xo = vn("IExtensionStatusBarItemService"),
  HXo = class {
    constructor(e) {
      this._statusbarService = e, this._entries = new Map(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
    }
    dispose() {
      this._entries.forEach(e => e.accessor.dispose()), this._entries.clear(), this._onDidChange.dispose();
    }
    setOrUpdateEntry(e, t, n, i, r, s, o, a, c, l, u, h) {
      let p, g;
      if (h) p = h.label, g = h.role;else if (p = Fus(r), typeof s == "string" || JT(s)) {
        const w = typeof s == "string" ? s : s.value;
        p += `, ${w}`;
      }
      let f;
      switch (c?.id) {
        case N6o:
        case rrp:
          f = c.id === N6o ? "error" : "warning", a = void 0, c = void 0;
      }
      const v = {
        name: i,
        text: r,
        tooltip: s,
        command: o,
        color: a,
        backgroundColor: c,
        ariaLabel: p,
        role: g,
        kind: f,
        extensionId: n
      };
      typeof u > "u" && (u = 0);
      let b = l ? 0 : 1;
      const y = this._entries.get(e);
      if (y && (b = y.alignment, u = y.priority), y) return y.accessor.update(v), y.entry = v, 1;
      {
        let w;
        typeof n == "string" ? w = {
          primary: u,
          secondary: vC(n)
        } : w = u;
        const E = this._statusbarService.addEntry(v, t, b, w);
        return this._entries.set(e, {
          accessor: E,
          entry: v,
          alignment: b,
          priority: u,
          disposable: en(() => {
            E.dispose(), this._entries.delete(e), this._onDidChange.fire({
              removed: e
            });
          })
        }), this._onDidChange.fire({
          added: [e, {
            entry: v,
            alignment: b,
            priority: u
          }]
        }), 0;
      }
    }
    unsetEntry(e) {
      this._entries.get(e)?.disposable.dispose(), this._entries.delete(e);
    }
    getEntries() {
      return this._entries.entries();
    }
  };
HXo = re([C(0, CS)], HXo), un($Xo, HXo, 1);
function l5b(e) {
  const t = e;
  return typeof t.id == "string" && t.id.length > 0 && typeof t.name == "string" && typeof t.text == "string" && (t.alignment === "left" || t.alignment === "right") && (t.command === void 0 || typeof t.command == "string") && (t.tooltip === void 0 || typeof t.tooltip == "string") && (t.priority === void 0 || typeof t.priority == "number") && (t.accessibilityInformation === void 0 || S$g(t.accessibilityInformation));
}
var HFp = {
    type: "object",
    required: ["id", "text", "alignment", "name"],
    properties: {
      id: {
        type: "string",
        markdownDescription: k(2796, null)
      },
      name: {
        type: "string",
        description: k(2797, null)
      },
      text: {
        type: "string",
        description: k(2798, null)
      },
      tooltip: {
        type: "string",
        description: k(2799, null)
      },
      command: {
        type: "string",
        description: k(2800, null)
      },
      alignment: {
        type: "string",
        enum: ["left", "right"],
        description: k(2801, null)
      },
      priority: {
        type: "number",
        description: k(2802, null)
      },
      accessibilityInformation: {
        type: "object",
        description: k(2803, null),
        properties: {
          role: {
            type: "string",
            description: k(2804, null)
          },
          label: {
            type: "string",
            description: k(2805, null)
          }
        }
      }
    }
  },
  u5b = {
    description: k(2806, null),
    oneOf: [HFp, {
      type: "array",
      items: HFp
    }]
  },
  WFp = Iw.registerExtensionPoint({
    extensionPoint: "statusBarItems",
    jsonSchema: u5b
  }),
  WXo = class extends Ee {
    constructor(e) {
      super();
      const t = this._register(new We());
      this._register(WFp.setHandler(n => {
        t.clear();
        for (const i of n) {
          if (!MNe(i.description, "contribStatusBarItems")) {
            i.collector.error(`The ${WFp.name} is proposed API`);
            continue;
          }
          const {
            value: r,
            collector: s
          } = i;
          for (const o of ba.wrap(r)) {
            if (!l5b(o)) {
              s.error(k(2807, null));
              continue;
            }
            const a = KBb(i.description.identifier, o.id);
            e.setOrUpdateEntry(a, a, Bu.toKey(i.description.identifier), o.name ?? i.description.displayName ?? i.description.name, o.text, o.tooltip, o.command ? {
              id: o.command,
              title: o.name
            } : void 0, void 0, void 0, o.alignment === "left", o.priority, o.accessibilityInformation) === 0 && t.add(en(() => e.unsetEntry(a)));
          }
        }
      }));
    }
  };
WXo = re([C(0, $Xo)], WXo), I(), I(), I();
var GFp = class LQm {
  constructor(t) {
    this._proxyIdentifierBrand = void 0, this.sid = t, this.nid = ++LQm.count;
  }
};
GFp.count = 0;
var jFp = GFp,
  VFp = [];
function fc(e) {
  const t = new jFp(e);
  return VFp[t.nid] = t, t;
}
function rWe(e) {
  return VFp[e]?.sid ?? "$unknown";
}
var xne = class {
    constructor(e) {
      this.value = e;
    }
  },
  d5b = "AGENT_EXEC_SESSION_NOT_FOUND",
  h5b = "AGENT_EXEC_STREAM_ABORTED_BEFORE_START",
  cWn = (e => (e[e.Default = 0] = "Default", e[e.InCenter = 1] = "InCenter", e[e.InCenterIfOutsideViewport = 2] = "InCenterIfOutsideViewport", e[e.AtTop = 3] = "AtTop", e))(cWn || {}),
  IB = (e => (e[e.Int8Array = 1] = "Int8Array", e[e.Uint8Array = 2] = "Uint8Array", e[e.Uint8ClampedArray = 3] = "Uint8ClampedArray", e[e.Int16Array = 4] = "Int16Array", e[e.Uint16Array = 5] = "Uint16Array", e[e.Int32Array = 6] = "Int32Array", e[e.Uint32Array = 7] = "Uint32Array", e[e.Float32Array = 8] = "Float32Array", e[e.Float64Array = 9] = "Float64Array", e[e.BigInt64Array = 10] = "BigInt64Array", e[e.BigUint64Array = 11] = "BigUint64Array", e))(IB || {}),
  lWn = (e => (e[e.Default = 0] = "Default", e[e.InCenter = 1] = "InCenter", e[e.InCenterIfOutsideViewport = 2] = "InCenterIfOutsideViewport", e[e.AtTop = 3] = "AtTop", e))(lWn || {}),
  bvr = (e => (e[e.None = 0] = "None", e[e.Process = 1] = "Process", e[e.Output = 2] = "Output", e[e.Hybrid = 3] = "Hybrid", e))(bvr || {}),
  p5b = class NQm {
    static mixin(t) {
      return t._id = NQm._n++, t;
    }
  };
p5b._n = 0;
var zp = {
    MainThreadAuthentication: fc("MainThreadAuthentication"),
    MainThreadBulkEdits: fc("MainThreadBulkEdits"),
    MainThreadClipboard: fc("MainThreadClipboard"),
    MainThreadCommands: fc("MainThreadCommands"),
    MainThreadComments: fc("MainThreadComments"),
    MainThreadConfiguration: fc("MainThreadConfiguration"),
    MainThreadConsole: fc("MainThreadConsole"),
    MainThreadDebugService: fc("MainThreadDebugService"),
    MainThreadDecorations: fc("MainThreadDecorations"),
    MainThreadDiagnostics: fc("MainThreadDiagnostics"),
    MainThreadDialogs: fc("MainThreadDiaglogs"),
    MainThreadDocuments: fc("MainThreadDocuments"),
    MainThreadDocumentContentProviders: fc("MainThreadDocumentContentProviders"),
    MainThreadTextEditors: fc("MainThreadTextEditors"),
    MainThreadEditorInsets: fc("MainThreadEditorInsets"),
    MainThreadEditorTabs: fc("MainThreadEditorTabs"),
    MainThreadErrors: fc("MainThreadErrors"),
    MainThreadTreeViews: fc("MainThreadTreeViews"),
    MainThreadDownloadService: fc("MainThreadDownloadService"),
    MainThreadLanguageFeatures: fc("MainThreadLanguageFeatures"),
    MainThreadLanguages: fc("MainThreadLanguages"),
    MainThreadLogger: fc("MainThreadLogger"),
    MainThreadMessageService: fc("MainThreadMessageService"),
    MainThreadOutputService: fc("MainThreadOutputService"),
    MainThreadProgress: fc("MainThreadProgress"),
    MainThreadQuickDiff: fc("MainThreadQuickDiff"),
    MainThreadQuickOpen: fc("MainThreadQuickOpen"),
    MainThreadStatusBar: fc("MainThreadStatusBar"),
    MainThreadSecretState: fc("MainThreadSecretState"),
    MainThreadStorage: fc("MainThreadStorage"),
    MainThreadSpeech: fc("MainThreadSpeechProvider"),
    MainThreadTelemetry: fc("MainThreadTelemetry"),
    MainThreadTerminalService: fc("MainThreadTerminalService"),
    MainThreadTerminalShellIntegration: fc("MainThreadTerminalShellIntegration"),
    MainThreadWebviews: fc("MainThreadWebviews"),
    MainThreadWebviewPanels: fc("MainThreadWebviewPanels"),
    MainThreadWebviewViews: fc("MainThreadWebviewViews"),
    MainThreadCustomEditors: fc("MainThreadCustomEditors"),
    MainThreadUrls: fc("MainThreadUrls"),
    MainThreadUriOpeners: fc("MainThreadUriOpeners"),
    MainThreadProfileContentHandlers: fc("MainThreadProfileContentHandlers"),
    MainThreadWorkspace: fc("MainThreadWorkspace"),
    MainThreadFileSystem: fc("MainThreadFileSystem"),
    MainThreadFileSystemEventService: fc("MainThreadFileSystemEventService"),
    MainThreadExtensionService: fc("MainThreadExtensionService"),
    MainThreadSCM: fc("MainThreadSCM"),
    MainThreadSearch: fc("MainThreadSearch"),
    MainThreadShare: fc("MainThreadShare"),
    MainThreadTask: fc("MainThreadTask"),
    MainThreadWindow: fc("MainThreadWindow"),
    MainThreadLabelService: fc("MainThreadLabelService"),
    MainThreadNotebook: fc("MainThreadNotebook"),
    MainThreadNotebookDocuments: fc("MainThreadNotebookDocumentsShape"),
    MainThreadNotebookEditors: fc("MainThreadNotebookEditorsShape"),
    MainThreadNotebookKernels: fc("MainThreadNotebookKernels"),
    MainThreadNotebookRenderers: fc("MainThreadNotebookRenderers"),
    MainThreadInteractive: fc("MainThreadInteractive"),
    MainThreadTheming: fc("MainThreadTheming"),
    MainThreadTunnelService: fc("MainThreadTunnelService"),
    MainThreadManagedSockets: fc("MainThreadManagedSockets"),
    MainThreadTimeline: fc("MainThreadTimeline"),
    MainThreadTesting: fc("MainThreadTesting"),
    MainThreadLocalization: fc("MainThreadLocalizationShape"),
    MainThreadMcp: fc("MainThreadMcpShape"),
    MainThreadAiRelatedInformation: fc("MainThreadAiRelatedInformation"),
    MainThreadAiEmbeddingVector: fc("MainThreadAiEmbeddingVector"),
    MainThreadCursor: fc("MainThreadCursor"),
    MainThreadCursorAgentHost: fc("MainThreadCursorAgentHost"),
    MainThreadAgentHostModule: fc("MainThreadAgentHostModule"),
    MainThreadAgentHostTurns: fc("MainThreadAgentHostTurns"),
    MainThreadShellExec: fc("MainThreadShellExec"),
    MainThreadCursorExplorerProviderService: fc("MainThreadCursorExplorerProviderService"),
    MainThreadSocketProvider: fc("MainThreadSocketProvider"),
    MainThreadSocketConsumer: fc("MainThreadSocketConsumer"),
    MainThreadCheckoutProvider: fc("MainThreadCheckoutProvider")
  },
  og = {
    ExtHostCommands: fc("ExtHostCommands"),
    ExtHostConfiguration: fc("ExtHostConfiguration"),
    ExtHostDiagnostics: fc("ExtHostDiagnostics"),
    ExtHostDebugService: fc("ExtHostDebugService"),
    ExtHostDecorations: fc("ExtHostDecorations"),
    ExtHostDocumentsAndEditors: fc("ExtHostDocumentsAndEditors"),
    ExtHostDocuments: fc("ExtHostDocuments"),
    ExtHostDocumentContentProviders: fc("ExtHostDocumentContentProviders"),
    ExtHostDocumentSaveParticipant: fc("ExtHostDocumentSaveParticipant"),
    ExtHostEditors: fc("ExtHostEditors"),
    ExtHostTreeViews: fc("ExtHostTreeViews"),
    ExtHostFileSystem: fc("ExtHostFileSystem"),
    ExtHostFileSystemInfo: fc("ExtHostFileSystemInfo"),
    ExtHostFileSystemEventService: fc("ExtHostFileSystemEventService"),
    ExtHostLanguages: fc("ExtHostLanguages"),
    ExtHostLanguageFeatures: fc("ExtHostLanguageFeatures"),
    ExtHostQuickOpen: fc("ExtHostQuickOpen"),
    ExtHostQuickDiff: fc("ExtHostQuickDiff"),
    ExtHostStatusBar: fc("ExtHostStatusBar"),
    ExtHostShare: fc("ExtHostShare"),
    ExtHostExtensionService: fc("ExtHostExtensionService"),
    ExtHostLogLevelServiceShape: fc("ExtHostLogLevelServiceShape"),
    ExtHostTerminalService: fc("ExtHostTerminalService"),
    ExtHostTerminalShellIntegration: fc("ExtHostTerminalShellIntegration"),
    ExtHostSCM: fc("ExtHostSCM"),
    ExtHostSearch: fc("ExtHostSearch"),
    ExtHostTask: fc("ExtHostTask"),
    ExtHostWorkspace: fc("ExtHostWorkspace"),
    ExtHostWindow: fc("ExtHostWindow"),
    ExtHostWebviews: fc("ExtHostWebviews"),
    ExtHostWebviewPanels: fc("ExtHostWebviewPanels"),
    ExtHostCustomEditors: fc("ExtHostCustomEditors"),
    ExtHostWebviewViews: fc("ExtHostWebviewViews"),
    ExtHostEditorInsets: fc("ExtHostEditorInsets"),
    ExtHostEditorTabs: fc("ExtHostEditorTabs"),
    ExtHostProgress: fc("ExtHostProgress"),
    ExtHostComments: fc("ExtHostComments"),
    ExtHostSecretState: fc("ExtHostSecretState"),
    ExtHostStorage: fc("ExtHostStorage"),
    ExtHostUrls: fc("ExtHostUrls"),
    ExtHostUriOpeners: fc("ExtHostUriOpeners"),
    ExtHostProfileContentHandlers: fc("ExtHostProfileContentHandlers"),
    ExtHostOutputService: fc("ExtHostOutputService"),
    ExtHostLabelService: fc("ExtHostLabelService"),
    ExtHostNotebook: fc("ExtHostNotebook"),
    ExtHostNotebookDocuments: fc("ExtHostNotebookDocuments"),
    ExtHostNotebookEditors: fc("ExtHostNotebookEditors"),
    ExtHostNotebookKernels: fc("ExtHostNotebookKernels"),
    ExtHostNotebookRenderers: fc("ExtHostNotebookRenderers"),
    ExtHostNotebookDocumentSaveParticipant: fc("ExtHostNotebookDocumentSaveParticipant"),
    ExtHostInteractive: fc("ExtHostInteractive"),
    ExtHostSpeech: fc("ExtHostSpeech"),
    ExtHostEmbeddings: fc("ExtHostEmbeddings"),
    ExtHostAiRelatedInformation: fc("ExtHostAiRelatedInformation"),
    ExtHostAiEmbeddingVector: fc("ExtHostAiEmbeddingVector"),
    ExtHostTheming: fc("ExtHostTheming"),
    ExtHostTunnelService: fc("ExtHostTunnelService"),
    ExtHostManagedSockets: fc("ExtHostManagedSockets"),
    ExtHostAuthentication: fc("ExtHostAuthentication"),
    ExtHostTimeline: fc("ExtHostTimeline"),
    ExtHostTesting: fc("ExtHostTesting"),
    ExtHostTelemetry: fc("ExtHostTelemetry"),
    ExtHostLocalization: fc("ExtHostLocalization"),
    ExtHostMcp: fc("ExtHostMcp"),
    ExtHostCursor: fc("ExtHostCursor"),
    ExtHostCursorAgentHost: fc("ExtHostCursorAgentHost"),
    ExtHostAgentHostTurns: fc("ExtHostAgentHostTurns"),
    ExtHostShellExec: fc("ExtHostShellExec"),
    ExtHostCursorExplorerProviderService: fc("ExtHostCursorExplorerProviderService"),
    ExtHostSocketProvider: fc("ExtHostSocketProvider"),
    ExtHostSocketConsumer: fc("ExtHostSocketConsumer"),
    ExtHostCheckoutProvider: fc("ExtHostCheckoutProvider")
  };
I();
function Wg(e) {
  return function (t) {
    Svr.INSTANCE.registerNamedCustomer(e, t);
  };
}
function ZQt(e) {
  Svr.INSTANCE.registerCustomer(e);
}
var yvr;
(e => {
  function t() {
    return Svr.INSTANCE.getNamedCustomers();
  }
  e.getNamedCustomers = t;
  function n() {
    return Svr.INSTANCE.getCustomers();
  }
  e.getCustomers = n;
})(yvr || (yvr = {}));
var GXo = class {
  constructor() {
    this._namedCustomers = [], this._customers = [];
  }
  registerNamedCustomer(t, n) {
    const i = [t, n];
    this._namedCustomers.push(i);
  }
  getNamedCustomers() {
    return this._namedCustomers;
  }
  registerCustomer(t) {
    this._customers.push(t);
  }
  getCustomers() {
    return this._customers;
  }
};
GXo.INSTANCE = new GXo();
var Svr = GXo;
Qt(), Wi(), we(), I(), Lr(), we(), qn(), ut(), Bg(), nt();
function QQt(e) {
  return e.tags.find(t => t.startsWith("lp-"))?.split("lp-")[1];
}
var uWn = vn("languagePackService"),
  qFp = class extends Ee {
    constructor(e) {
      super(), this.extensionGalleryService = e;
    }
    async getAvailableLanguages() {
      const e = new So();
      setTimeout(() => e.cancel(), 1e3);
      let t;
      try {
        t = await this.extensionGalleryService.query({
          text: 'category:"language packs"',
          pageSize: 20
        }, e.token);
      } catch {
        return [];
      }
      const i = t.firstPage.filter(r => r.properties.localizedLanguages?.length && r.tags.some(s => s.startsWith("lp-"))).map(r => {
        const s = r.properties.localizedLanguages?.[0],
          o = QQt(r);
        return {
          ...this.createQuickPickItem(o, s, r),
          extensionId: r.identifier.id,
          galleryExtension: r
        };
      });
      return i.push(this.createQuickPickItem("en", "English")), i;
    }
    createQuickPickItem(e, t, n) {
      const i = t ?? e;
      let r;
      if (i !== e && (r = `(${e})`), e.toLowerCase() === nw.toLowerCase() && (r ??= "", r += k(2075, null)), n?.installCount) {
        r ??= "";
        const s = n.installCount;
        let o;
        s > 1e6 ? o = `${Math.floor(s / 1e5) / 10}M` : s > 1e3 ? o = `${Math.floor(s / 1e3)}K` : o = String(s), r += ` $(cloud-download) ${o}`;
      }
      return {
        id: e,
        label: i,
        description: r
      };
    }
  };
qFp = re([C(0, l0)], qFp);
var zFp = class extends Ee {
  constructor(e, t, n) {
    super(), this.fileService = t, this.languagePackService = n;
  }
  async $fetchBuiltInBundleUri(e, t) {
    try {
      return await this.languagePackService.getBuiltInExtensionTranslationsUri(e, t);
    } catch {
      return;
    }
  }
  async $fetchBundleContents(e) {
    return (await this.fileService.readFile(Ae.revive(e))).value.toString();
  }
};
zFp = re([Wg(zp.MainThreadLocalization), C(1, Mi), C(2, uWn)], zFp), I(), Fo(), f2(), Xn(), ul(), I(), br(), Ls(), Ir(), Qt(), Kg(), dd(), aae(), $i();
var Ype = class XPr extends _gr {
    constructor(t, n, i = void 0, r) {
      super(r), this.resource = t, this.cellEdit = n, this.notebookVersionId = i;
    }
    static is(t) {
      return t instanceof XPr ? !0 : Ae.isUri(t.resource) && up(t.cellEdit);
    }
    static lift(t) {
      return t instanceof XPr ? t : new XPr(t.resource, t.cellEdit, t.notebookVersionId, t.metadata);
    }
  },
  jXo = class {
    constructor(e, t, n, i, r, s, o) {
      this._undoRedoGroup = e, this._progress = n, this._token = i, this._edits = r, this._editorService = s, this._notebookModelService = o, this._edits = this._edits.map(a => {
        if (a.resource.scheme === vm.scheme) {
          const c = vm.parse(a.resource)?.notebook;
          if (!c) throw new Error(`Invalid notebook URI: ${a.resource}`);
          return new Ype(c, a.cellEdit, a.notebookVersionId, a.metadata);
        } else return a;
      });
    }
    async apply() {
      const e = [],
        t = $re(this._edits, (n, i) => k5(n.resource.toString(), i.resource.toString()));
      for (const n of t) {
        if (this._token.isCancellationRequested) break;
        const [i] = n,
          r = await this._notebookModelService.resolve(i.resource);
        if (typeof i.notebookVersionId == "number" && r.object.notebook.versionId !== i.notebookVersionId) throw r.dispose(), new Error(`Notebook '${i.resource}' has changed in the meantime`);
        const s = n.map(l => l.cellEdit),
          o = !r.object.isReadonly(),
          a = zv(this._editorService.activeEditorPane),
          c = a?.textModel?.uri.toString() === r.object.notebook.uri.toString() ? {
            kind: s_.Index,
            focus: a.getFocus(),
            selections: a.getSelections()
          } : void 0;
        r.object.notebook.applyEdits(s, !0, c, () => {}, this._undoRedoGroup, o), r.dispose(), this._progress.report(void 0), e.push(i.resource);
      }
      return e;
    }
  };
jXo = re([C(5, hn), C(6, XG)], jXo), ea();
var KFp = class {
  constructor(e, t, n, i, r) {
    this._bulkEditService = t, this._logService = n, this._uriIdentService = i, this._importPredictionService = r;
  }
  dispose() {}
  $tryApplyWorkspaceEdit(e, t, n) {
    const i = sWe(e.value, this._uriIdentService);
    return this._importPredictionService?.isEnabled() === !0 && this._importPredictionService.maybeInterceptBulkEdit(i) ? Promise.resolve(!1) : this._bulkEditService.apply(i, {
      undoRedoGroupId: t,
      respectAutoSaveConfig: n
    }).then(r => r.isApplied, r => (this._logService.warn(`IGNORING workspace edit: ${r}`), !1));
  }
};
KFp = re([Wg(zp.MainThreadBulkEdits), C(1, wL), C(2, Gn), C(3, xa), C(4, itt)], KFp);
function sWe(e, t, n) {
  if (!e || !e.edits) return e;
  const i = d$(e);
  for (const r of i.edits) {
    if (zM.is(r) && (r.resource = t.asCanonicalUri(r.resource)), KM.is(r)) {
      if (r.options) {
        const s = r.options?.contents;
        if (s) if (s.type === "base64") r.options.contents = Promise.resolve(iN(s.value));else if (n) r.options.contents = n(s.id);else throw new Error("Could not revive data transfer file");
      }
      r.newResource = r.newResource && t.asCanonicalUri(r.newResource), r.oldResource = r.oldResource && t.asCanonicalUri(r.oldResource);
    }
    if (Ype.is(r)) {
      r.resource = t.asCanonicalUri(r.resource);
      const s = r.cellEdit;
      s.editType === 1 && (r.cellEdit = {
        ...s,
        cells: s.cells.map(o => ({
          ...o,
          outputs: o.outputs.map(a => ({
            ...a,
            outputs: a.items.map(c => ({
              mime: c.mime,
              data: c.valueBytes
            }))
          }))
        }))
      });
    }
  }
  return e;
}
I(), Jt(), we(), Ui(), Qt(), kd(), I(), Fo(), we(), hi(), qn(), Ls(), Qt(), ut(), lo(), Xa(), I(), Fo();
var m5b = class {
  constructor() {
    this.buffers = [];
  }
  add(e) {
    let t = this.buffers.indexOf(e);
    return t < 0 && (t = this.buffers.length, this.buffers.push(e)), t;
  }
};
function g5b(e, t) {
  if (t.serializeBuffersForPostMessage) {
    const n = new m5b(),
      r = JSON.stringify(e, (o, a) => {
        if (a instanceof ArrayBuffer) return {
          $$vscode_array_buffer_reference$$: !0,
          index: n.add(a)
        };
        if (ArrayBuffer.isView(a)) {
          const c = f5b(a);
          if (c) return {
            $$vscode_array_buffer_reference$$: !0,
            index: n.add(a.buffer),
            view: {
              type: c,
              byteLength: a.byteLength,
              byteOffset: a.byteOffset
            }
          };
        }
        return a;
      }),
      s = n.buffers.map(o => {
        const a = new Uint8Array(o);
        return Ai.wrap(a);
      });
    return {
      message: r,
      buffers: s
    };
  } else return {
    message: JSON.stringify(e),
    buffers: []
  };
}
function f5b(e) {
  switch (e.constructor.name) {
    case "Int8Array":
      return IB.Int8Array;
    case "Uint8Array":
      return IB.Uint8Array;
    case "Uint8ClampedArray":
      return IB.Uint8ClampedArray;
    case "Int16Array":
      return IB.Int16Array;
    case "Uint16Array":
      return IB.Uint16Array;
    case "Int32Array":
      return IB.Int32Array;
    case "Uint32Array":
      return IB.Uint32Array;
    case "Float32Array":
      return IB.Float32Array;
    case "Float64Array":
      return IB.Float64Array;
    case "BigInt64Array":
      return IB.BigInt64Array;
    case "BigUint64Array":
      return IB.BigUint64Array;
  }
}
function v5b(e, t) {
  const n = t.map(s => {
      const o = new ArrayBuffer(s.byteLength);
      return new Uint8Array(o).set(s.buffer), o;
    }),
    i = t.length ? (s, o) => {
      if (o && typeof o == "object" && o.$$vscode_array_buffer_reference$$) {
        const a = o,
          {
            index: c
          } = a,
          l = n[c];
        if (a.view) switch (a.view.type) {
          case IB.Int8Array:
            return new Int8Array(l, a.view.byteOffset, a.view.byteLength / Int8Array.BYTES_PER_ELEMENT);
          case IB.Uint8Array:
            return new Uint8Array(l, a.view.byteOffset, a.view.byteLength / Uint8Array.BYTES_PER_ELEMENT);
          case IB.Uint8ClampedArray:
            return new Uint8ClampedArray(l, a.view.byteOffset, a.view.byteLength / Uint8ClampedArray.BYTES_PER_ELEMENT);
          case IB.Int16Array:
            return new Int16Array(l, a.view.byteOffset, a.view.byteLength / Int16Array.BYTES_PER_ELEMENT);
          case IB.Uint16Array:
            return new Uint16Array(l, a.view.byteOffset, a.view.byteLength / Uint16Array.BYTES_PER_ELEMENT);
          case IB.Int32Array:
            return new Int32Array(l, a.view.byteOffset, a.view.byteLength / Int32Array.BYTES_PER_ELEMENT);
          case IB.Uint32Array:
            return new Uint32Array(l, a.view.byteOffset, a.view.byteLength / Uint32Array.BYTES_PER_ELEMENT);
          case IB.Float32Array:
            return new Float32Array(l, a.view.byteOffset, a.view.byteLength / Float32Array.BYTES_PER_ELEMENT);
          case IB.Float64Array:
            return new Float64Array(l, a.view.byteOffset, a.view.byteLength / Float64Array.BYTES_PER_ELEMENT);
          case IB.BigInt64Array:
            return new BigInt64Array(l, a.view.byteOffset, a.view.byteLength / BigInt64Array.BYTES_PER_ELEMENT);
          case IB.BigUint64Array:
            return new BigUint64Array(l, a.view.byteOffset, a.view.byteLength / BigUint64Array.BYTES_PER_ELEMENT);
          default:
            throw new Error("Unknown array buffer view type");
        }
        return l;
      }
      return o;
    } : void 0;
  return {
    message: JSON.parse(e, i),
    arrayBuffers: n
  };
}
var dWn = class extends Ee {
  constructor(e, t, n) {
    super(), this._openerService = t, this._productService = n, this._webviews = new Map(), this._proxy = e.getProxy(og.ExtHostWebviews);
  }
  addWebview(e, t, n) {
    if (this._webviews.has(e)) throw new Error("Webview already registered");
    this._webviews.set(e, t), this.hookupWebviewEventDelegate(e, t, n);
  }
  $setHtml(e, t) {
    this.tryGetWebview(e)?.setHtml(t);
  }
  $setOptions(e, t) {
    const n = this.tryGetWebview(e);
    n && (n.contentOptions = wvr(t));
  }
  async $postMessage(e, t, ...n) {
    const i = this.tryGetWebview(e);
    if (!i) return !1;
    const {
      message: r,
      arrayBuffers: s
    } = v5b(t, n);
    return i.postMessage(r, s);
  }
  hookupWebviewEventDelegate(e, t, n) {
    const i = new We();
    i.add(t.onDidClickLink(r => this.onDidClickLink(e, r))), i.add(t.onMessage(r => {
      const s = g5b(r.message, n);
      this._proxy.$onMessage(e, Ai.fromString(s.message), new xne(s.buffers));
    })), i.add(t.onMissingCsp(r => this._proxy.$onMissingCsp(e, r.value))), i.add(t.onDidDispose(() => {
      i.dispose(), this._webviews.delete(e);
    }));
  }
  onDidClickLink(e, t) {
    const n = this.getWebview(e);
    this.isSupportedLink(n, Ae.parse(t)) && this._openerService.open(t, {
      fromUserGesture: !0,
      allowContributedOpeners: !0,
      allowCommands: Array.isArray(n.contentOptions.enableCommandUris) || n.contentOptions.enableCommandUris === !0,
      fromWorkspace: !0
    });
  }
  isSupportedLink(e, t) {
    return dWn.standardSupportedLinkSchemes.has(t.scheme) || !Fl && this._productService.urlProtocol === t.scheme ? !0 : t.scheme === ft.command ? Array.isArray(e.contentOptions.enableCommandUris) ? e.contentOptions.enableCommandUris.includes(t.path) : e.contentOptions.enableCommandUris === !0 : !1;
  }
  tryGetWebview(e) {
    return this._webviews.get(e);
  }
  getWebview(e) {
    const t = this.tryGetWebview(e);
    if (!t) throw new Error(`Unknown webview handle:${e}`);
    return t;
  }
  getWebviewResolvedFailedContent(e) {
    return `<!DOCTYPE html>
		<html>
			<head>
				<meta http-equiv="Content-type" content="text/html;charset=UTF-8">
				<meta http-equiv="Content-Security-Policy" content="default-src 'none';">
			</head>
			<body>${k(2790, null, uY(e))}</body>
		</html>`;
  }
};
dWn.standardSupportedLinkSchemes = new Set([ft.http, ft.https, ft.mailto, ft.vscode, "vscode-insider"]), dWn = re([C(1, zs), C(2, Ko)], dWn);
function kvr(e) {
  return {
    id: e.id,
    location: Ae.revive(e.location)
  };
}
function wvr(e) {
  return {
    allowScripts: e.enableScripts,
    allowForms: e.enableForms,
    forwardUntrustedKeypressEvents: !0,
    enableCommandUris: e.enableCommandUris,
    localResourceRoots: Array.isArray(e.localResourceRoots) ? e.localResourceRoots.map(t => Ae.revive(t)) : void 0,
    portMapping: e.portMapping
  };
}
I(), br(), Ui(), eo(), dn(), nt(), Vn(), Iz();
var YFp = new Mt("webviewFindWidgetVisible", !1),
  hWn = new Mt("webviewFindWidgetFocused", !1),
  XFp = new Mt("webviewFindWidgetEnabled", !1),
  Hae = vn("webviewService");
function _5b(e, t) {
  return e.allowMultipleAPIAcquire === t.allowMultipleAPIAcquire && e.allowScripts === t.allowScripts && e.allowForms === t.allowForms && e.forwardUntrustedKeypressEvents === t.forwardUntrustedKeypressEvents && nh(e.localResourceRoots, t.localResourceRoots, xc) && nh(e.portMapping, t.portMapping, (n, i) => n.extensionHostPort === i.extensionHostPort && n.webviewPort === i.webviewPort) && b5b(e, t);
}
function b5b(e, t) {
  return e.enableCommandUris === t.enableCommandUris ? !0 : Array.isArray(e.enableCommandUris) && Array.isArray(t.enableCommandUris) ? nh(e.enableCommandUris, t.enableCommandUris) : !1;
}
var Cvr = class {
  constructor(e, t) {
    this._memento = new b9(e, t), this._state = this._memento.getMemento(-1, 1);
  }
  getOrigin(e, t) {
    const n = this._getKey(e, t),
      i = this._state[n];
    if (i && typeof i == "string") return i;
    const r = zn();
    return this._state[n] = r, this._memento.saveMemento(), r;
  }
  _getKey(e, t) {
    return JSON.stringify({
      viewType: e,
      key: t
    });
  }
};
Cvr = re([C(1, _n)], Cvr);
var pWn = class {
  constructor(e, t) {
    this._store = new Cvr(e, t);
  }
  getOrigin(e, t) {
    return this._store.getOrigin(e, t.value);
  }
};
pWn = re([C(1, _n)], pWn);
var y5b = class {
    constructor(e, t, n, i) {
      this.editor = e, this.line = t, this.height = n, this.webview = i, this.domNode = document.createElement("div"), this.domNode.style.zIndex = "10", this.afterLineNumber = t, this.afterColumn = 1, this.heightInLines = n, e.changeViewZones(r => this._id = r.addZone(this)), i.mountTo(this.domNode, Ii(e.getDomNode()));
    }
    dispose() {
      this.editor.changeViewZones(e => this._id && e.removeZone(this._id));
    }
  },
  ZFp = class {
    constructor(e, t, n) {
      this._editorService = t, this._webviewService = n, this._disposables = new We(), this._insets = new Map(), this._proxy = e.getProxy(og.ExtHostEditorInsets);
    }
    dispose() {
      this._disposables.dispose();
    }
    async $createEditorInset(e, t, n, i, r, s, o, a) {
      let c;
      t = t.substr(0, t.indexOf(","));
      for (const g of this._editorService.listCodeEditors()) if (g.getId() === t && g.hasModel() && xc(g.getModel().uri, Ae.revive(n))) {
        c = g;
        break;
      }
      if (!c) {
        setTimeout(() => this._proxy.$onDidDispose(e));
        return;
      }
      const l = new We(),
        u = this._webviewService.createWebviewElement({
          title: void 0,
          options: {
            enableFindWidget: !1
          },
          contentOptions: wvr(s),
          extension: {
            id: o,
            location: Ae.revive(a)
          }
        }),
        h = new y5b(c, i, r, u),
        p = () => {
          l.dispose(), this._proxy.$onDidDispose(e), this._insets.delete(e);
        };
      l.add(c.onDidChangeModel(p)), l.add(c.onDidDispose(p)), l.add(h), l.add(u), l.add(u.onMessage(g => this._proxy.$onDidReceiveMessage(e, g.message))), this._insets.set(e, h);
    }
    $disposeEditorInset(e) {
      const t = this.getInset(e);
      this._insets.delete(e), t.dispose();
    }
    $setHtml(e, t) {
      this.getInset(e).webview.setHtml(t);
    }
    $setOptions(e, t) {
      const n = this.getInset(e);
      n.webview.contentOptions = wvr(t);
    }
    async $postMessage(e, t) {
      return this.getInset(e).webview.postMessage(t), !0;
    }
    getInset(e) {
      const t = this._insets.get(e);
      if (!t) throw new Error("Unknown inset");
      return t;
    }
  };
ZFp = re([Wg(zp.MainThreadEditorInsets), C(1, ic), C(2, Hae)], ZFp), I(), hi(), qn(), Ir(), Qt(), ut(), wi(), Bg(), I(), Lr(), ii(), hi(), Ui(), I();
var Tvr = {},
  k0 = {
    exports: Tvr
  };