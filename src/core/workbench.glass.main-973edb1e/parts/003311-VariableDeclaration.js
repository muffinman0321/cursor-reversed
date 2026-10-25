var p3t = class extends jVs {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(p3t.toWorkingCopyResource(e, n), l), this._proxy = t, this._viewType = e, this._editorResource = n, this._editable = r, this._getEditors = o, this._fileDialogService = a, this._labelService = c, this._undoService = u, this._environmentService = d, this._pathService = p, this._fromBackup = !1, this._hotExitState = Yrn.Allowed, this._currentEditIndex = -1, this._savePoint = -1, this._edits = [], this._isDirtyFromContentChange = !1, this.typeId = _xt, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this.onDidChangeReadonly = sn.None, this._fromBackup = i, r && (this._register(h.registerWorkingCopy(this)), this._register(f.onWillStop(g => {
      g.veto(!0, D(2742, null, this.name));
    }))), s && (this._isDirtyFromContentChange = !0);
  }
  static async create(t, e, n, i, r, s, o) {
    const a = s();
    let l;
    a.length !== 0 && (l = a[0].untitledDocumentData);
    const {
      editable: c
    } = await e.$createCustomDocument(i, n, r.backupId, l, o);
    return t.createInstance(p3t, e, n, i, !!r.backupId, c, !!l, s);
  }
  get editorResource() {
    return this._editorResource;
  }
  dispose() {
    this._editable && this._undoService.removeElements(this._editorResource), this._proxy.$disposeCustomDocument(this._editorResource, this._viewType), super.dispose();
  }
  static toWorkingCopyResource(t, e) {
    const n = t.replace(/[^a-z0-9\-_]/gi, "-"),
      i = `/${Joi(e.with({
        query: null,
        fragment: null
      }).toString(!0))}`;
    return st.from({
      scheme: Mt.vscodeCustomEditor,
      authority: n,
      path: i,
      query: JSON.stringify(e.toJSON())
    });
  }
  get name() {
    return Yu(this._labelService.getUriLabel(this._editorResource));
  }
  get capabilities() {
    return this.isUntitled() ? 2 : 0;
  }
  isDirty() {
    return this._isDirtyFromContentChange ? !0 : this._edits.length > 0 ? this._savePoint !== this._currentEditIndex : this._fromBackup;
  }
  isUntitled() {
    return this._editorResource.scheme === Mt.untitled;
  }
  isReadonly() {
    return !this._editable;
  }
  get viewType() {
    return this._viewType;
  }
  get backupId() {
    return this._backupId;
  }
  pushEdit(t, e) {
    if (!this._editable) throw new Error("Document is not editable");
    this.change(() => {
      this.spliceEdits(t), this._currentEditIndex = this._edits.length - 1;
    }), this._undoService.pushElement({
      type: 0,
      resource: this._editorResource,
      label: e ?? D(2743, null),
      code: "undoredo.customEditorEdit",
      undo: () => this.undo(),
      redo: () => this.redo(),
      rebase: () => {}
    });
  }
  changeContent() {
    this.change(() => {
      this._isDirtyFromContentChange = !0;
    });
  }
  async undo() {
    if (!this._editable || this._currentEditIndex < 0) return;
    const t = this._edits[this._currentEditIndex];
    this.change(() => {
      --this._currentEditIndex;
    }), await this._proxy.$undo(this._editorResource, this.viewType, t, this.isDirty());
  }
  async redo() {
    if (!this._editable || this._currentEditIndex >= this._edits.length - 1) return;
    const t = this._edits[this._currentEditIndex + 1];
    this.change(() => {
      ++this._currentEditIndex;
    }), await this._proxy.$redo(this._editorResource, this.viewType, t, this.isDirty());
  }
  spliceEdits(t) {
    const e = this._currentEditIndex + 1,
      n = this._edits.length - this._currentEditIndex,
      i = typeof t == "number" ? this._edits.splice(e, n, t) : this._edits.splice(e, n);
    i.length && this._proxy.$disposeEdits(this._editorResource, this._viewType, i);
  }
  change(t) {
    const e = this.isDirty();
    t(), this._onDidChangeContent.fire(), this.isDirty() !== e && this._onDidChangeDirty.fire();
  }
  async revert(t) {
    this._editable && (this._currentEditIndex === this._savePoint && !this._isDirtyFromContentChange && !this._fromBackup || (t?.soft || this._proxy.$revert(this._editorResource, this.viewType, Qs.None), this.change(() => {
      this._isDirtyFromContentChange = !1, this._fromBackup = !1, this._currentEditIndex = this._savePoint, this.spliceEdits();
    })));
  }
  async save(t) {
    const e = !!(await this.saveCustomEditor(t));
    return e && this._onDidSave.fire({
      reason: t?.reason,
      source: t?.source
    }), e;
  }
  async saveCustomEditor(t) {
    if (!this._editable) return;
    if (this.isUntitled()) {
      const n = await this.suggestUntitledSavePath(t);
      return n ? (await this.saveCustomEditorAs(this._editorResource, n, t), n) : void 0;
    }
    const e = XE(n => this._proxy.$onSave(this._editorResource, this.viewType, n));
    this._ongoingSave?.cancel(), this._ongoingSave = e;
    try {
      await e, this._ongoingSave === e && this.change(() => {
        this._isDirtyFromContentChange = !1, this._savePoint = this._currentEditIndex, this._fromBackup = !1;
      });
    } finally {
      this._ongoingSave === e && (this._ongoingSave = void 0);
    }
    return this._editorResource;
  }
  suggestUntitledSavePath(t) {
    if (!this.isUntitled()) throw new Error("Resource is not untitled");
    const e = this._environmentService.remoteAuthority,
      n = A6(this._editorResource, e, this._pathService.defaultUriScheme);
    return this._fileDialogService.pickFileToSave(n, t?.availableFileSystems);
  }
  async saveCustomEditorAs(t, e, n) {
    return this._editable ? (await XE(i => this._proxy.$onSaveAs(this._editorResource, this.viewType, e, i)), this.change(() => {
      this._savePoint = this._currentEditIndex;
    }), !0) : (await this.fileService.copy(t, e, !1), !0);
  }
  get canHotExit() {
    return typeof this._backupId == "string" && this._hotExitState.type === 0;
  }
  async backup(t) {
    const e = this._getEditors();
    if (!e.length) throw new Error("No editors found for resource, cannot back up");
    const n = e[0],
      r = {
        meta: {
          viewType: this.viewType,
          editorResource: this._editorResource,
          iconPath: n.iconPath,
          backupId: "",
          extension: n.extension ? {
            id: n.extension.id.value,
            location: n.extension.location
          } : void 0,
          webview: {
            origin: n.webview.origin,
            options: n.webview.options,
            state: n.webview.state
          }
        }
      };
    if (!this._editable) return r;
    this._hotExitState.type === 2 && this._hotExitState.operation.cancel();
    const s = new Yrn.Pending(XE(a => this._proxy.$backup(this._editorResource.toJSON(), this.viewType, a)));
    this._hotExitState = s, t.onCancellationRequested(() => {
      s.operation.cancel();
    });
    let o = "";
    try {
      const a = await s.operation;
      this._hotExitState === s && (this._hotExitState = Yrn.Allowed, r.meta.backupId = a, this._backupId = a);
    } catch (a) {
      if (Ra(a)) throw a;
      this._hotExitState === s && (this._hotExitState = Yrn.NotAllowed), a.message && (o = a.message);
    }
    if (this._hotExitState === Yrn.Allowed) return r;
    throw new Error(`Cannot backup in this state: ${o}`);
  }
};
p3t = Ae([F(7, Zy), F(8, Vr), F(9, Kp), F(10, N8), F(11, cs), F(12, i5), F(13, yd), F(14, nd)], p3t), E(), bi(), qt(), Ve(), Sn(), ta(), ur(), er(), Fle(), fye(), oxt(), Nd(), $o(), id(), Yy(), na();
var WwE = class {
    constructor() {
      this._handlesToInputs = new Map(), this._inputsToHandles = new Map();
    }
    add(t, e) {
      this._handlesToInputs.set(t, e), this._inputsToHandles.set(e, t);
    }
    getHandleForInput(t) {
      return this._inputsToHandles.get(t);
    }
    getInputForHandle(t) {
      return this._handlesToInputs.get(t);
    }
    delete(t) {
      const e = this.getInputForHandle(t);
      this._handlesToInputs.delete(t), e && this._inputsToHandles.delete(e);
    }
    get size() {
      return this._handlesToInputs.size;
    }
    [Symbol.iterator]() {
      return this._handlesToInputs.values();
    }
  },
  GwE = class {
    constructor(t) {
      this.prefix = t;
    }
    fromExternal(t) {
      return this.prefix + t;
    }
    toExternal(t) {
      return t.startsWith(this.prefix) ? t.substr(this.prefix.length) : void 0;
    }
  },
  d8c = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this._mainThreadWebviews = e, this._configurationService = n, this._editorGroupService = i, this._editorService = r, this._webviewWorkbenchService = a, this._uiOverlayService = l, this.webviewPanelViewType = new GwE("mainThreadWebview-"), this._webviewInputs = new WwE(), this._revivers = this._register(new ua()), this.webviewOriginStore = new LDn("mainThreadWebviewPanel.origins", o), this._proxy = t.getProxy(kb.ExtHostWebviewPanels), this._register(sn.any(r.onDidActiveEditorChange, r.onDidVisibleEditorsChange, i.onDidAddGroup, i.onDidRemoveGroup, i.onDidMoveGroup)(() => {
        this.updateWebviewViewStates(this._editorService.activeEditor);
      })), this._register(a.onDidChangeActiveWebviewEditor(c => {
        this.updateWebviewViewStates(c);
      })), this._register(a.registerResolver({
        canResolve: c => {
          const u = this.webviewPanelViewType.toExternal(c.viewType);
          return typeof u == "string" && s.activateByEvent(`onWebviewPanel:${u}`), !1;
        },
        resolveWebview: () => {
          throw new Error("not implemented");
        }
      }));
    }
    get webviewInputs() {
      return this._webviewInputs;
    }
    addWebviewInput(t, e, n) {
      this._webviewInputs.add(t, e), this._mainThreadWebviews.addWebview(t, e.webview, n);
      const i = e.webview.onDidDispose(() => {
        i.dispose(), this._proxy.$onDidDisposeWebviewPanel(t).finally(() => {
          this._webviewInputs.delete(t);
        });
      });
    }
    $createWebviewPanel(t, e, n, i, r) {
      const s = this._uiOverlayService.shouldBlockNewPanelsFromPoppingUpIfTimeIsLessThan;
      if (s !== void 0 && Date.now() < s) return;
      const o = this.getTargetGroupFromShowOptions(r),
        a = r ? {
          preserveFocus: !!r.preserveFocus,
          group: o
        } : {},
        l = Vzs(t),
        c = this.webviewOriginStore.getOrigin(n, l.id),
        u = this._webviewWorkbenchService.openWebview({
          origin: c,
          providedViewType: n,
          title: i.title,
          options: zwE(i.panelOptions),
          contentOptions: Kzs(i.webviewOptions),
          extension: l
        }, this.webviewPanelViewType.fromExternal(n), i.title, void 0, a);
      this.addWebviewInput(e, u, {
        serializeBuffersForPostMessage: i.serializeBuffersForPostMessage
      });
    }
    $disposeWebview(t) {
      const e = this.tryGetWebviewInput(t);
      e && e.dispose();
    }
    $setTitle(t, e) {
      this.tryGetWebviewInput(t)?.setName(e);
    }
    $setIconPath(t, e) {
      const n = this.tryGetWebviewInput(t);
      n && (n.iconPath = qwE(e));
    }
    $reveal(t, e) {
      const n = this.tryGetWebviewInput(t);
      if (!n || n.isDisposed()) return;
      const i = this.getTargetGroupFromShowOptions(e);
      this._webviewWorkbenchService.revealWebview(n, i, !!e.preserveFocus);
    }
    getTargetGroupFromShowOptions(t) {
      if (typeof t.viewColumn > "u" || t.viewColumn === hB || this._editorGroupService.count === 1 && this._editorGroupService.activeGroup.isEmpty) return hB;
      if (t.viewColumn === _2) return _2;
      if (t.viewColumn >= 0) {
        const e = this._editorGroupService.getGroups(2)[t.viewColumn];
        if (e) return e.id;
        const n = this._editorGroupService.findGroup({
          location: 1
        });
        if (n) {
          const i = BHe(this._configurationService);
          return this._editorGroupService.addGroup(n, i);
        }
      }
      return hB;
    }
    $registerSerializer(t, e) {
      if (this._revivers.has(t)) throw new Error(`Reviver for ${t} already registered`);
      this._revivers.set(t, this._webviewWorkbenchService.registerResolver({
        canResolve: n => n.viewType === this.webviewPanelViewType.fromExternal(t),
        resolveWebview: async n => {
          const i = this.webviewPanelViewType.toExternal(n.viewType);
          if (!i) {
            n.webview.setHtml(this._mainThreadWebviews.getWebviewResolvedFailedContent(n.viewType));
            return;
          }
          const r = xi();
          this.addWebviewInput(r, n, e);
          let s;
          if (n.webview.state) try {
            s = JSON.parse(n.webview.state);
          } catch (o) {
            console.error("Could not load webview state", o, n.webview.state);
          }
          try {
            await this._proxy.$deserializeWebviewPanel(r, i, {
              title: n.getTitle(),
              state: s,
              panelOptions: n.webview.options,
              webviewOptions: n.webview.contentOptions,
              active: n === this._editorService.activeEditor
            }, EXt(this._editorGroupService, n.group || 0));
          } catch (o) {
            Sr(o), n.webview.setHtml(this._mainThreadWebviews.getWebviewResolvedFailedContent(i));
          }
        }
      }));
    }
    $unregisterSerializer(t) {
      if (!this._revivers.has(t)) throw new Error(`No reviver for ${t} registered`);
      this._revivers.deleteAndDispose(t);
    }
    updateWebviewViewStates(t) {
      if (!this._webviewInputs.size) return;
      const e = {},
        n = (i, r, s) => {
          if (!(s instanceof M7)) return;
          s.updateGroup(i.id);
          const o = this._webviewInputs.getHandleForInput(s);
          o && (e[o] = {
            visible: r === i.activeEditor,
            active: s === t,
            position: EXt(this._editorGroupService, i.id)
          });
        };
      for (const i of this._editorGroupService.groups) for (const r of i.editors) r instanceof DP ? (n(i, r, r.primary), n(i, r, r.secondary)) : n(i, r, r);
      Object.keys(e).length && this._proxy.$onDidChangeWebviewPanelViewStates(e);
    }
    tryGetWebviewInput(t) {
      return this._webviewInputs.getInputForHandle(t);
    }
  };
d8c = Ae([F(2, fi), F(3, wa), F(4, mr), F(5, nd), F(6, yi), F(7, qrn), F(8, Y_)], d8c);
function qwE(t) {
  if (t) return ni.isThemeIcon(t) ? t : {
    light: st.revive(t.light),
    dark: st.revive(t.dark)
  };
}
function zwE(t) {
  return {
    enableFindWidget: t.enableFindWidget,
    retainContextWhenHidden: t.retainContextWhenHidden
  };
}
E(), bi(), Ve(), ta(), E(), Xn(), fo(), qt(), Ve(), kt();
var h8c = Qn("webviewViewService"),
  p8c = class extends at {
    constructor(t, e, n) {
      super(), this.mainThreadWebviews = e, this._webviewViewService = n, this._webviewViews = this._register(new ua()), this._webviewViewProviders = this._register(new ua()), this._proxy = t.getProxy(kb.ExtHostWebviewViews);
    }
    $setWebviewViewTitle(t, e) {
      const n = this.getWebviewView(t);
      n.title = e;
    }
    $setWebviewViewDescription(t, e) {
      const n = this.getWebviewView(t);
      n.description = e;
    }
    $setWebviewViewBadge(t, e) {
      const n = this.getWebviewView(t);
      n.badge = e;
    }
    $show(t, e) {
      this.getWebviewView(t).show(e);
    }
    $registerWebviewViewProvider(t, e, n) {
      if (this._webviewViewProviders.has(e)) throw new Error(`View provider for ${e} already registered`);
      const i = Vzs(t),
        r = this._webviewViewService.register(e, {
          resolve: async (s, o) => {
            const a = xi();
            this._webviewViews.set(a, s), this.mainThreadWebviews.addWebview(a, s.webview, {
              serializeBuffersForPostMessage: n.serializeBuffersForPostMessage
            });
            let l;
            if (s.webview.state) try {
              l = JSON.parse(s.webview.state);
            } catch (u) {
              console.error("Could not load webview state", u, s.webview.state);
            }
            s.webview.extension = i, n && (s.webview.options = n);
            const c = new Pt();
            c.add(s.onDidChangeVisibility(u => {
              this._proxy.$onDidChangeWebviewViewVisibility(a, u);
            })), c.add(s.onDispose(() => {
              this._proxy.$disposeWebviewView(a), this._webviewViews.deleteAndDispose(a), c.dispose();
            }));
            try {
              await this._proxy.$resolveWebviewView(a, e, s.title, l, o);
            } catch (u) {
              Sr(u), s.webview.setHtml(this.mainThreadWebviews.getWebviewResolvedFailedContent(e));
            }
          }
        });
      this._webviewViewProviders.set(e, r);
    }
    $unregisterWebviewViewProvider(t) {
      if (!this._webviewViewProviders.has(t)) throw new Error(`No view provider for ${t} registered`);
      this._webviewViewProviders.deleteAndDispose(t);
    }
    getWebviewView(t) {
      const e = this._webviewViews.get(t);
      if (!e) throw new Error("unknown webview view");
      return e;
    }
  };
p8c = Ae([F(2, h8c)], p8c);
var s_b = class extends at {
  constructor(t, e) {
    super();
    const n = this._register(e.createInstance(szi, t));
    t.set(hg.MainThreadWebviews, n);
    const i = this._register(e.createInstance(d8c, t, n));
    t.set(hg.MainThreadWebviewPanels, i);
    const r = this._register(e.createInstance(u8c, t, n, i));
    t.set(hg.MainThreadCustomEditors, r);
    const s = this._register(e.createInstance(p8c, t, n));
    t.set(hg.MainThreadWebviewViews, s);
  }
};
s_b = Ae([Gzs, F(1, _n)], s_b), E(), bi(), Ve(), Ri(), Sn(), Lt(), hb(), fs(), kt(), Xf(), Gs(), jc(), Gpe(), E(), za(), bi(), Ve(), Lt(), Jf(), kt(), To();
var D1e = Qn("requestService"),
  VwE = class {
    constructor(t) {
      this.original = t;
    }
    toJSON() {
      if (!this.headers) {
        const t = Object.create(null);
        for (const e in this.original) e.toLowerCase() === "authorization" || e.toLowerCase() === "proxy-authorization" ? t[e] = "*****" : t[e] = this.original[e];
        this.headers = t;
      }
      return this.headers;
    }
  },
  KwE = class extends at {
    constructor(t) {
      super(), this.logService = t, this.counter = 0;
    }
    async logAndRequest(t, e) {
      const n = `#${++this.counter}: ${t.url}`;
      this.logService.trace(`${n} - begin`, t.type, new VwE(t.headers ?? {}));
      try {
        const i = await e();
        return this.logService.trace(`${n} - end`, t.type, i.res.statusCode, i.res.headers), i;
      } catch (i) {
        throw this.logService.error(`${n} - error`, t.type, sg(i)), i;
      }
    }
  };
function o_b(t) {
  return t.res.statusCode && t.res.statusCode >= 200 && t.res.statusCode < 300 || t.res.statusCode === 1223;
}
function a_b(t) {
  return t.res.statusCode === 204;
}
async function $Vs(t, e) {
  if (a_b(t)) return null;
  const n = await aW(t.stream);
  return tbt(e ?? {
    source: "http"
  }, () => n.toString());
}
async function Xrn(t, e) {
  if (!o_b(t)) throw new Error("Server returned " + t.res.statusCode);
  return $Vs(t, e);
}
async function m3t(t, e) {
  if (!o_b(t)) throw new Error("Server returned " + t.res.statusCode);
  if (a_b(t)) return null;
  const n = await aW(t.stream),
    i = tbt(e ?? {
      source: "http"
    }, () => n.toString());
  try {
    return JSON.parse(i);
  } catch (r) {
    throw r.message += `:
` + i, r;
  }
}
function l_b(t, e) {
  d_b(t, e);
}
var m8c = [],
  c_b = void 0,
  u_b = void 0;
function d_b(t = !0, e = !0) {
  if (c_b === t && u_b === e) return;
  c_b = t, u_b = e;
  const n = Ui.as(_p.Configuration),
    i = m8c;
  m8c = [{
    id: "http",
    order: 15,
    title: D(2221, null),
    type: "object",
    scope: 2,
    properties: {
      "http.useLocalProxyConfiguration": {
        type: "boolean",
        default: e,
        markdownDescription: D(2222, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: D(2223, null),
    type: "object",
    scope: 1,
    properties: {
      "http.electronFetch": {
        type: "boolean",
        default: !1,
        description: D(2224, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: D(2225, null),
    type: "object",
    scope: t ? 1 : 2,
    properties: {
      "http.proxy": {
        type: "string",
        pattern: "^(https?|socks|socks4a?|socks5h?)://([^:]*(:[^@]*)?@)?([^:]+|\\[[:0-9a-fA-F]+\\])(:\\d+)?/?$|^$",
        markdownDescription: D(2226, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyStrictSSL": {
        type: "boolean",
        default: !0,
        markdownDescription: D(2227, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyKerberosServicePrincipal": {
        type: "string",
        markdownDescription: D(2228, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.noProxy": {
        type: "array",
        items: {
          type: "string"
        },
        markdownDescription: D(2229, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyAuthorization": {
        type: ["null", "string"],
        default: null,
        markdownDescription: D(2230, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxySupport": {
        type: "string",
        enum: ["off", "on", "fallback", "override"],
        enumDescriptions: [D(2231, null), D(2232, null), D(2233, null), D(2234, null)],
        default: "override",
        markdownDescription: D(2235, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.systemCertificates": {
        type: "boolean",
        default: !0,
        markdownDescription: D(2236, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.experimental.systemCertificatesV2": {
        type: "boolean",
        tags: ["experimental"],
        default: !1,
        markdownDescription: D(2237, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.fetchAdditionalSupport": {
        type: "boolean",
        default: !0,
        markdownDescription: D(2238, null, "`#http.useLocalProxyConfiguration#`", "`#http.proxySupport#`", "`#http.systemCertificates#`"),
        restricted: !0
      }
    }
  }], n.updateConfigurations({
    add: m8c,
    remove: i
  });
}
d_b(), qx(), wr(), E(), Rr(), Sn(), fo(), bi(), kt(), w4e(), oN(), wr(), Xn();
var YwE = 7e3;
function XwE(t, e) {
  const n = e.activationEvents;
  if (!n) return Promise.resolve(void 0);
  const i = [],
    r = [];
  for (const u of n) if (/^workspaceContains:/.test(u)) {
    const d = u.substr(18);
    d.indexOf("*") >= 0 || d.indexOf("?") >= 0 || t.forceUsingSearch ? r.push(d) : i.push(d);
  }
  if (i.length === 0 && r.length === 0) return Promise.resolve(void 0);
  const {
      promise: s,
      resolve: o
    } = $Oe(),
    a = u => o({
      activationEvent: u
    }),
    l = Promise.all(i.map(u => QwE(t, u, a))).then(() => {}),
    c = ZwE(t, e.identifier, r, a);
  return Promise.all([l, c]).then(() => {
    o(void 0);
  }), s;
}
async function QwE(t, e, n) {
  for (const i of t.folders) if (await t.exists(js(st.revive(i), e))) {
    n(`workspaceContains:${e}`);
    return;
  }
}
async function ZwE(t, e, n, i) {
  if (n.length === 0) return Promise.resolve(void 0);
  const r = new Al(),
    s = t.checkExists(t.folders, n, r.token),
    o = setTimeout(async () => {
      r.cancel(), t.logService.info(`Not activating extension '${e.value}': Timed out while searching for 'workspaceContains' pattern ${n.join(",")}`);
    }, YwE);
  let a = !1;
  try {
    a = await s;
  } catch (l) {
    Ra(l) || Sr(l);
  }
  r.dispose(), clearTimeout(o), a && i(`workspaceContains:${n.join(",")}`);
}
function f8c(t, e, n, i) {
  const r = t.get(_n),
    s = t.get(WCe),
    a = r.createInstance(GCe).file(e.map(l => I1r(st.revive(l))), {
      _reason: "checkExists",
      includePattern: n,
      exists: !0
    });
  return s.fileSearch(a, i).then(l => !!l.limitHit, l => Ra(l) ? !1 : Promise.reject(l));
}
w4e(), $o(), oN(), Hlt(), cd(), ho(), E(), kt();
var h_b = Qn("canonicalUriIdentityService");
Ss(), E(), Ve(), Un(), kt();
var g8c = gl("cppDiffingProviderBridgeService"),
  JwE = class extends at {
    constructor() {
      super(...arguments), this._providers = new Map(), this._nextToken = 0;
    }
    registerDiffingProvider(t) {
      const e = this._nextToken++;
      return this._providers.set(e, t), On(() => {
        this._providers.delete(e);
      });
    }
    getDiffingProvider() {
      return this._providers.values().next().value;
    }
  };
Cn(g8c, JwE, 1, 1), Rs(), uz(), y_();
var p_b = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S) {
    super(), this._searchService = e, this._contextService = n, this._canonicalUriService = i, this._editorService = r, this._workspaceEditingService = s, this._notificationService = o, this._requestService = a, this._instantiationService = l, this._labelService = c, this._environmentService = u, this._workspaceTrustManagementService = h, this._workspaceTrustRequestService = p, this._textFileService = f, this._aiService = g, this._repositoryService = _, this._telemService = b, this._cppDiffingProviderBridgeService = y, this._cursorAuthenticationService = S, this._activeCancelTokens = Object.create(null), this.registeredControlProviders = this._register(new ua()), this.registeredCanonicalUriProviders = this._register(new ua()), this._queryBuilder = this._instantiationService.createInstance(GCe), this._proxy = t.getProxy(kb.ExtHostWorkspace);
    const k = this._contextService.getWorkspace();
    k.configuration && !vw && !d.hasProvider(k.configuration) ? this._proxy.$initializeWorkspace(this.getWorkspaceData(k), this.isWorkspaceTrusted()) : this._contextService.getCompleteWorkspace().then(w => this._proxy.$initializeWorkspace(this.getWorkspaceData(w), this.isWorkspaceTrusted())), this._register(this._contextService.onDidChangeWorkspaceFolders(this._onDidChangeWorkspace, this)), this._register(this._contextService.onDidChangeWorkbenchState(this._onDidChangeWorkspace, this)), this._register(this._workspaceTrustManagementService.onDidChangeTrust(this._onDidGrantWorkspaceTrust, this));
  }
  dispose() {
    super.dispose();
    for (const t in this._activeCancelTokens) this._activeCancelTokens[t].cancel();
  }
  $updateWorkspaceFolders(t, e, n, i) {
    const r = i.map(s => ({
      uri: st.revive(s.uri),
      name: s.name
    }));
    return this._notificationService.status(this.getStatusMessage(t, r.length, n), {
      hideAfter: 10 * 1e3
    }), this._workspaceEditingService.updateFolders(e, n, r, !0);
  }
  getStatusMessage(t, e, n) {
    let i;
    const r = e > 0,
      s = n > 0;
    return r && !s ? e === 1 ? i = D(2791, null, t) : i = D(2792, null, t, e) : s && !r ? n === 1 ? i = D(2793, null, t) : i = D(2794, null, t, n) : i = D(2795, null, t), i;
  }
  _onDidChangeWorkspace() {
    this._proxy.$acceptWorkspaceData(this.getWorkspaceData(this._contextService.getWorkspace()));
  }
  getWorkspaceData(t) {
    return this._contextService.getWorkbenchState() === 1 ? null : {
      configuration: t.configuration || void 0,
      isUntitled: t.configuration ? f$e(t.configuration, this._environmentService) : !1,
      folders: t.folders,
      id: t.id,
      name: this._labelService.getWorkspaceLabel(t),
      transient: t.transient
    };
  }
  $startFileSearch(t, e, n) {
    const i = st.revive(t),
      r = this._contextService.getWorkspace(),
      s = _Y(e);
    typeof s.maxResults != "number" && (s.maxResults = oRn);
    const o = this._queryBuilder.file(i ? [i] : r.folders, s);
    return this._searchService.fileSearch(o, n).then(a => a.results.map(l => l.resource), a => Ra(a) ? null : Promise.reject(a));
  }
  $startTextSearch(t, e, n, i, r) {
    const s = st.revive(e),
      o = this._contextService.getWorkspace(),
      a = s ? [s] : o.folders.map(d => d.uri),
      l = this._queryBuilder.text(t, a, _Y(n));
    l._reason = "startTextSearch";
    const c = d => {
      d.results && this._proxy.$handleTextSearchResult(d, i);
    };
    return this._searchService.textSearch(l, r, c).then(d => ({
      limitHit: d.limitHit
    }), d => Ra(d) ? null : Promise.reject(d));
  }
  $checkExists(t, e, n) {
    return this._instantiationService.invokeFunction(i => f8c(i, t, e, n));
  }
  async $save(t, e) {
    const n = st.revive(t),
      i = [...this._editorService.findEditors(n, {
        supportSideBySide: Mm.PRIMARY
      })],
      r = await this._editorService.save(i, {
        reason: 1,
        saveAs: e.saveAs,
        force: !e.saveAs
      });
    return this._saveResultToUris(r).at(0);
  }
  _saveResultToUris(t) {
    return t.success ? xm(t.editors.map(e => $m.getCanonicalUri(e, {
      supportSideBySide: Mm.PRIMARY
    }))) : [];
  }
  $saveAll(t) {
    return this._editorService.saveAll({
      includeUntitled: t
    }).then(e => e.success);
  }
  $resolveProxy(t) {
    return this._requestService.resolveProxy(t);
  }
  $lookupAuthorization(t) {
    return this._requestService.lookupAuthorization(t);
  }
  $lookupKerberosAuthorization(t) {
    return this._requestService.lookupKerberosAuthorization(t);
  }
  $loadCertificates() {
    return this._requestService.loadCertificates();
  }
  $requestWorkspaceTrust(t) {
    return this._workspaceTrustRequestService.requestWorkspaceTrust(t);
  }
  isWorkspaceTrusted() {
    return this._workspaceTrustManagementService.isWorkspaceTrusted();
  }
  _onDidGrantWorkspaceTrust() {
    this._proxy.$onDidGrantWorkspaceTrust();
  }
  $registerControlProvider(t, e) {
    const n = i => this._proxy.$controlGetDataframeSummary(i);
    if (e === "vscode-jupyter") {
      const i = this._aiService.registerControlProvider(e, {
        getDataframeSummary: n
      });
      this.registeredControlProviders.set(t, i);
    } else if (e === "git") {
      const i = async (r, s) => await this._proxy.$controlGetFullDiff(r, s).then(o => o ? {
        changes: o.changes.map(a => ({
          ...a,
          change: {
            ...a.change,
            status: a.change.status
          }
        })),
        fullDiffText: o.fullDiffText
      } : void 0);
      this.registeredControlProviders.set(t, this._repositoryService.registerDiffProvider({
        getFullDiff: i
      }));
    } else if (e === "cursor-retrieval") {
      const i = new Pt();
      i.add(this._telemService.registerCppTelemProvider({
        appendCppTelem: async s => await this._proxy.$controlAppendCppTelem(s, this._cursorAuthenticationService.privacyMode()),
        appendCppTelemChunk: async (s, o) => await this._proxy.$controlAppendCppTelemChunk(s, o, this._cursorAuthenticationService.privacyMode()),
        redact: async s => await this._proxy.$controlRedact(s)
      }));
      const r = async (s, o) => {
        await this._proxy.$controlStreamCpp(s, o);
      };
      i.add(this._cppDiffingProviderBridgeService.registerDiffingProvider({
        streamCpp: r,
        cancelCpp: this._proxy.$controlCancelCpp,
        flushCpp: this._proxy.$controlFlushCpp,
        getCppReport: this._proxy.$controlGetCppReport
      })), this.registeredControlProviders.set(t, i);
    }
  }
  $unregisterControlProvider(t) {
    this.registeredControlProviders.deleteAndDispose(t);
  }
  $registerCanonicalUriProvider(t, e) {
    const n = this._canonicalUriService.registerCanonicalUriProvider({
      scheme: e,
      provideCanonicalUri: async (i, r, s) => {
        const o = await this._proxy.$provideCanonicalUri(i, r, s);
        return o && st.revive(o);
      }
    });
    this.registeredCanonicalUriProviders.set(t, n);
  }
  $unregisterCanonicalUriProvider(t) {
    this.registeredCanonicalUriProviders.deleteAndDispose(t);
  }
  $resolveDecoding(t, e) {
    return this._textFileService.resolveDecoding(st.revive(t), e);
  }
  $validateDetectedEncoding(t, e, n) {
    return this._textFileService.validateDetectedEncoding(st.revive(t), e, n);
  }
  $resolveEncoding(t, e) {
    return this._textFileService.resolveEncoding(st.revive(t), e);
  }
};
p_b = Ae([Uv(hg.MainThreadWorkspace), F(1, WCe), F(2, kr), F(3, h_b), F(4, mr), F(5, pTe), F(6, $r), F(7, D1e), F(8, _n), F(9, Kp), F(10, oy), F(11, Vr), F(12, NM), F(13, zCe), F(14, lv), F(15, Ql), F(16, bie), F(17, Uae), F(18, g8c), F(19, ts)], p_b), E(), za(), fo(), qt(), Ve(), GN(), Eo(), Sn(), ds(), Xi(), E(), oU(), E(), kt();
var b8e = (t => (t[t.Output = 1] = "Output", t[t.OutputItems = 2] = "OutputItems", t[t.ExecutionState = 3] = "ExecutionState", t))(b8e || {}),
  eCE = Qn("INotebookExecutionService"),
  Qrn;
(t => {
  function e(p) {
    return {
      mime: p.mime,
      valueBytes: p.data
    };
  }
  t.toNotebookOutputItemDto = e;
  function n(p) {
    return {
      outputId: p.outputId,
      metadata: p.metadata,
      items: p.outputs.map(e)
    };
  }
  t.toNotebookOutputDto = n;
  function i(p) {
    return {
      cellKind: p.cellKind,
      language: p.language,
      mime: p.mime,
      source: p.source,
      internalMetadata: p.internalMetadata,
      metadata: p.metadata,
      outputs: p.outputs.map(n)
    };
  }
  t.toNotebookCellDataDto = i;
  function r(p) {
    return {
      metadata: p.metadata,
      cells: p.cells.map(i)
    };
  }
  t.toNotebookDataDto = r;
  function s(p) {
    return {
      mime: p.mime,
      data: p.valueBytes
    };
  }
  t.fromNotebookOutputItemDto = s;
  function o(p) {
    return {
      outputId: p.outputId,
      metadata: p.metadata,
      outputs: p.items.map(s)
    };
  }
  t.fromNotebookOutputDto = o;
  function a(p) {
    return {
      cellKind: p.cellKind,
      language: p.language,
      mime: p.mime,
      source: p.source,
      outputs: p.outputs.map(o),
      metadata: p.metadata,
      internalMetadata: p.internalMetadata
    };
  }
  t.fromNotebookCellDataDto = a;
  function l(p) {
    return {
      metadata: p.metadata,
      cells: p.cells.map(a)
    };
  }
  t.fromNotebookDataDto = l;
  function c(p) {
    return {
      handle: p.handle,
      uri: p.uri,
      source: p.textBuffer.getLinesContent(),
      eol: p.textBuffer.getEOL(),
      language: p.language,
      cellKind: p.cellKind,
      outputs: p.outputs.map(n),
      metadata: p.metadata,
      internalMetadata: p.internalMetadata
    };
  }
  t.toNotebookCellDto = c;
  function u(p) {
    return p.editType === b8e.Output ? {
      editType: p.editType,
      cellHandle: p.cellHandle,
      append: p.append,
      outputs: p.outputs.map(o)
    } : p.editType === b8e.OutputItems ? {
      editType: p.editType,
      append: p.append,
      outputId: p.outputId,
      items: p.items.map(s)
    } : p;
  }
  t.fromCellExecuteUpdateDto = u;
  function d(p) {
    return p;
  }
  t.fromCellExecuteCompleteDto = d;
  function h(p) {
    return p.editType === Ors.Replace ? {
      editType: p.editType,
      index: p.index,
      count: p.count,
      cells: p.cells.map(a)
    } : p;
  }
  t.fromCellEditOperationDto = h;
})(Qrn || (Qrn = {})), E(), kt();
var m_b = Qn("notebookCellStatusBarService");
Gqe(), uz(), ho();