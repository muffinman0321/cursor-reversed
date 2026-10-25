var ewE = class extends at {
  constructor(t, e) {
    super(), this.debugLabel = t, this.pausableDataEmitter = this._register(new Lse()), this.onData = (...n) => (this.pausableDataEmitter.isPaused && queueMicrotask(() => this.pausableDataEmitter.resume()), this.pausableDataEmitter.event(...n)), this.didDisposeEmitter = this._register(new Ze()), this.onDidDispose = this.didDisposeEmitter.event, this.ended = !1, this._register(e.onData), this._register(e.onData.event(n => this.pausableDataEmitter.fire(n))), this.onClose = this._register(e.onClose).event, this.onEnd = this._register(e.onEnd).event;
  }
  pauseData() {
    this.pausableDataEmitter.pause();
  }
  drain() {
    return Promise.resolve();
  }
  end() {
    this.ended = !0, this.closeRemote();
  }
  traceSocketEvent(t, e) {
    vEi.traceSocketEvent(this, this.debugLabel, t, e);
  }
  dispose() {
    this.ended || this.closeRemote(), this.didDisposeEmitter.fire(), super.dispose();
  }
};
Bxn();
var yvb = class extends at {
  constructor(t, e) {
    super(), this._remoteSocketFactoryService = e, this._registrations = this._register(new ua()), this._remoteSockets = new Map(), this._proxy = t.getProxy(kb.ExtHostManagedSockets);
  }
  dispose() {
    for (const t of this._remoteSockets.values()) t.onClose.fire({
      type: 0,
      error: void 0,
      hadError: !1
    });
    this._remoteSockets.clear(), super.dispose();
  }
  async $registerSocketFactory(t) {
    const e = this,
      n = new class {
        supports(i) {
          return i.id === t;
        }
        connect(i, r, s, o) {
          return new Promise((a, l) => {
            if (i.id !== t) return l(new Error("Invalid connectTo"));
            const c = i.id;
            e._proxy.$openRemoteSocket(c).then(({
              socketId: u,
              connectionOptions: d
            }) => {
              const h = {
                onClose: new Ze(),
                onData: new Ze(),
                onEnd: new Ze()
              };
              e._remoteSockets.set(u, h), twE.connect(u, e._proxy, r, s, o, h, d).then(p => {
                sn.once(p.onDidDispose)(() => e._remoteSockets.delete(u)), a(p);
              }, p => {
                e._remoteSockets.delete(u), l(p);
              });
            }).catch(l);
          });
        }
      }();
    this._registrations.set(t, this._remoteSocketFactoryService.register(1, n));
  }
  async $unregisterSocketFactory(t) {
    this._registrations.deleteAndDispose(t);
  }
  $onDidManagedSocketHaveData(t, e) {
    this._remoteSockets.get(t)?.onData.fire(e);
  }
  $onDidManagedSocketClose(t, e) {
    this._remoteSockets.get(t)?.onClose.fire({
      type: 0,
      error: e ? Object.assign(new Error(e.message), e.code ? {
        code: e.code
      } : void 0) : void 0,
      hadError: !!e
    }), this._remoteSockets.delete(t);
  }
  $onDidManagedSocketEnd(t) {
    this._remoteSockets.get(t)?.onEnd.fire();
  }
};
yvb = Ae([Uv(hg.MainThreadManagedSockets), F(1, Fxn)], yvb);
var twE = class mmy extends ewE {
  constructor(e, n, i, r, s) {
    super(i, r), this.socketId = e, this.proxy = n, this.connectionOptions = s;
  }
  static connect(e, n, i, r, s, o, a) {
    const l = new mmy(e, n, s, o, a);
    return J0E(l, i, r, s, o);
  }
  write(e) {
    this.proxy.$remoteSocketWrite(this.socketId, e);
  }
  closeRemote() {
    this.proxy.$remoteSocketEnd(this.socketId);
  }
  drain() {
    return this.proxy.$remoteSocketDrain(this.socketId);
  }
};
E(), To(), aN(), Sn(), Ve(), qt(), YT(), Eo(), ur(), fL(), Lt(), wr(), ao();
var wzi = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.workspaceContextService = s, this.environmentService = o, this._outputStatusItem = this._register(new ei()), this._outputService = e, this._viewsService = n, this._configurationService = i, this._statusbarService = r, this._proxy = t.getProxy(kb.ExtHostOutputService);
    const a = () => {
      const l = this._viewsService.isViewVisible(DM) ? this._outputService.getActiveChannel() : void 0;
      this._proxy.$setVisibleChannel(l ? l.id : null), this._outputStatusItem.value = void 0;
    };
    this._register(sn.any(this._outputService.onActiveOutputChannel, sn.filter(this._viewsService.onDidChangeViewVisibility, ({
      id: l
    }) => l === DM))(() => a())), a();
  }
  async $register(t, e, n, i) {
    const r = (wzi._extensionIdPool.get(i) || 0) + 1;
    wzi._extensionIdPool.set(i, r);
    const s = this.workspaceContextService.getWorkspace().id,
      o = HPe(`extension-output-${i}-#${r}-${t}`, s),
      a = st.revive(e);
    return Ui.as(cU.OutputChannels).registerChannel({
      id: o,
      label: t,
      source: {
        resource: a
      },
      log: !1,
      languageId: n,
      extensionId: i,
      workspaceId: s
    }), this._register(On(() => this.$dispose(o))), o;
  }
  async $update(t, e, n) {
    const i = this._getChannel(t);
    i && (e === sle.Append ? i.update(e) : ZR(n) && i.update(e, n));
  }
  async $reveal(t, e) {
    const n = this._getChannel(t);
    if (!n) return;
    if (this.environmentService.isGlass) {
      await this._outputService.showChannel(n.id, !0);
      return;
    }
    const i = this._configurationService.getValue("workbench.view.showQuietly") ?? {};
    if (!this._viewsService.isViewVisible(DM) && i[DM]) {
      this._showChannelQuietly(n);
      return;
    }
    await this._outputService.showChannel(n.id, e);
  }
  _showChannelQuietly(t) {
    const e = {
      name: D(2780, null),
      text: "$(output)",
      ariaLabel: D(2781, null, t.label),
      command: `workbench.action.output.show.${t.id}`,
      tooltip: D(2782, null, t.label),
      kind: "prominent"
    };
    this._outputStatusItem.value ? this._outputStatusItem.value.update(e) : this._outputStatusItem.value = this._statusbarService.addEntry(e, "status.view.showQuietly", 1, {
      location: {
        id: "status.notifications",
        priority: Number.NEGATIVE_INFINITY
      },
      alignment: 0
    });
  }
  async $close(t) {
    if (this._viewsService.isViewVisible(DM)) {
      const e = this._outputService.getActiveChannel();
      e && t === e.id && this._viewsService.closeView(DM);
    }
  }
  async $dispose(t) {
    this._getChannel(t)?.dispose();
  }
  async $alertUrgentMessageOnDev(t) {}
  _getChannel(t) {
    const e = this._outputService.getChannel(t);
    if (e) return e;
    if (this.environmentService.isGlass) return this._outputService.getChannel(HPe(t, this.workspaceContextService.getWorkspace().id));
  }
};
wzi._extensionIdPool = new Map(), wzi = Ae([Uv(hg.MainThreadOutputService), F(1, KT), F(2, bb), F(3, fi), F(4, zD), F(5, kr), F(6, cs)], wzi), E(), sb(), ds(), Lt(), bi(), gu(), ao();
var Svb = class {
  constructor(t, e, n, i) {
    this._commandService = n, this._environmentService = i, this._progress = new Map(), this._proxy = t.getProxy(kb.ExtHostProgress), this._progressService = e;
  }
  dispose() {
    this._progress.forEach(t => t.resolve()), this._progress.clear();
  }
  async $startProgress(t, e, n) {
    const i = this._createTask(t);
    e.location === 15 && n && !this._environmentService.isGlass && (e = {
      ...e,
      location: 15,
      secondaryActions: [Cf({
        id: n,
        label: D(2783, null),
        run: () => this._commandService.executeCommand("_extensions.manage", n)
      })]
    });
    try {
      this._progressService.withProgress(e, i, () => this._proxy.$acceptProgressCanceled(t));
    } catch (r) {
      aP(r);
    }
  }
  $progressReport(t, e) {
    this._progress.get(t)?.progress.report(e);
  }
  $progressEnd(t) {
    const e = this._progress.get(t);
    e && (e.resolve(), this._progress.delete(t));
  }
  _createTask(t) {
    return e => new Promise(n => {
      this._progress.set(t, {
        resolve: n,
        progress: e
      });
    });
  }
};
Svb = Ae([Uv(hg.MainThreadProgress), F(1, HS), F(2, sr), F(3, cs)], Svb), E(), fo(), Ve(), Sn(), nQt();
var kvb = class {
  constructor(t, e) {
    this.quickDiffService = e, this.providerDisposables = new ua(), this.proxy = t.getProxy(kb.ExtHostQuickDiff);
  }
  async $registerQuickDiffProvider(t, e, n, i, r) {
    const s = {
        label: n,
        rootUri: st.revive(i),
        selector: e,
        isSCM: !1,
        visible: r,
        getOriginalResource: async a => st.revive(await this.proxy.$provideOriginalResource(t, a, Qs.None))
      },
      o = this.quickDiffService.addQuickDiffProvider(s);
    this.providerDisposables.set(t, o);
  }
  async $unregisterQuickDiffProvider(t) {
    this.providerDisposables.has(t) && this.providerDisposables.deleteAndDispose(t);
  }
  dispose() {
    this.providerDisposables.dispose();
  }
};
kvb = Ae([Uv(hg.MainThreadQuickDiff), F(1, ODn)], kvb), E(), Gu(), Sn(), fo(), Ve(), Rr(), na();
function wvb(t) {
  t.dark = st.revive(t.dark), t.light && (t.light = st.revive(t.light));
}
var nwE = ni.asClassName({
    id: "file"
  }),
  iwE = ni.asClassName({
    id: "folder"
  });
function Cvb(t) {
  if (!t.resourceUri) return;
  const e = st.revive(t.resourceUri);
  t.resourceUri = e, Kpn(e) && t.iconClass === nwE && (t.iconClass = iwE);
}
var Tvb = class {
  constructor(t, e) {
    this._items = {}, this._pendingCancellations = new Set(), this.sessions = new Map(), this._proxy = t.getProxy(kb.ExtHostQuickOpen), this._quickInputService = e;
  }
  dispose() {
    for (const t of this._pendingCancellations) t.dispose(!0);
    this._pendingCancellations.clear();
    for (const [t, e] of this.sessions) e.store.dispose();
  }
  _trackPendingRequest(t, e) {
    const n = new Al(t);
    this._pendingCancellations.add(n);
    const i = e(n.token),
      r = () => {
        this._pendingCancellations.delete(n), n.dispose();
      };
    return i.then(r, r), i;
  }
  $show(t, e, n) {
    const i = new Promise((r, s) => {
      this._items[t] = {
        resolve: r,
        reject: s
      };
    });
    return e = {
      ...e,
      onDidFocus: r => {
        r && this._proxy.$onItemSelected(r.handle);
      }
    }, e.canPickMany ? this._trackPendingRequest(n, r => this._quickInputService.pick(i, e, r)).then(r => {
      if (r) return r.map(s => s.handle);
    }) : this._trackPendingRequest(n, r => this._quickInputService.pick(i, e, r)).then(r => {
      if (r) return r.handle;
    });
  }
  $setItems(t, e) {
    if (this._items[t]) {
      for (const n of e) n.type !== "separator" && Cvb(n);
      this._items[t].resolve(e), delete this._items[t];
    }
    return Promise.resolve();
  }
  $setError(t, e) {
    return this._items[t] && (this._items[t].reject(e), delete this._items[t]), Promise.resolve();
  }
  $input(t, e, n) {
    const i = Object.create(null);
    return t && (i.title = t.title, i.password = t.password, i.placeHolder = t.placeHolder, i.valueSelection = t.valueSelection, i.prompt = t.prompt, i.value = t.value, i.ignoreFocusLost = t.ignoreFocusOut), e && (i.validateInput = r => this._proxy.$validateInput(r)), this._trackPendingRequest(n, r => this._quickInputService.input(i, r));
  }
  $createOrUpdate(t) {
    const e = t.id;
    let n = this.sessions.get(e);
    if (!n) {
      const s = new Pt(),
        o = t.type === "quickPick" ? this._quickInputService.createQuickPick() : this._quickInputService.createInputBox();
      if (s.add(o), s.add(o.onDidAccept(() => {
        this._proxy.$onDidAccept(e);
      })), s.add(o.onDidTriggerButton(a => {
        this._proxy.$onDidTriggerButton(e, a.handle);
      })), s.add(o.onDidChangeValue(a => {
        this._proxy.$onDidChangeValue(e, a);
      })), s.add(o.onDidHide(() => {
        this._proxy.$onDidHide(e);
      })), t.type === "quickPick") {
        const a = o;
        s.add(a.onDidChangeActive(l => {
          this._proxy.$onDidChangeActive(e, l.map(c => c.handle));
        })), s.add(a.onDidChangeSelection(l => {
          this._proxy.$onDidChangeSelection(e, l.map(c => c.handle));
        })), s.add(a.onDidTriggerItemButton(l => {
          this._proxy.$onDidTriggerItemButton(e, l.item.handle, l.button.handle);
        }));
      }
      n = {
        input: o,
        handlesToItems: new Map(),
        store: s
      }, this.sessions.set(e, n);
    }
    const {
      input: i,
      handlesToItems: r
    } = n;
    for (const s in t) s === "id" || s === "type" || (s === "visible" ? t.visible ? i.show() : i.hide() : s === "items" ? (r.clear(), t[s].forEach(o => {
      o.type !== "separator" && (o.buttons && (o.buttons = o.buttons.map(a => (a.iconPath && wvb(a.iconPath), a))), Cvb(o), r.set(o.handle, o));
    }), i[s] = t[s]) : s === "activeItems" || s === "selectedItems" ? i[s] = t[s].filter(o => r.has(o)).map(o => r.get(o)) : s === "buttons" ? i[s] = t.buttons.map(o => o.handle === -1 ? this._quickInputService.backButton : (o.iconPath && wvb(o.iconPath), o)) : i[s] = t[s]);
    return Promise.resolve(void 0);
  }
  $dispose(t) {
    const e = this.sessions.get(t);
    return e && (e.store.dispose(), this.sessions.delete(t)), Promise.resolve(void 0);
  }
};
Tvb = Ae([Uv(hg.MainThreadQuickOpen), F(1, Pl)], Tvb), E(), AM(), Ve(), ao();
var Evb = class extends at {
  constructor(t, e, n) {
    super(), this._environmentService = e, this._proxy = t.getProxy(kb.ExtHostExtensionService);
    const i = this._environmentService.remoteAuthority;
    i && this._register(n.onDidChangeConnectionData(() => {
      const r = n.getConnectionData(i);
      r && this._proxy.$updateRemoteConnectionData(r);
    }));
  }
};
Evb = Ae([Gzs, F(1, cs), F(2, EF)], Evb), E(), Jw(), Lt(), kt(), y_(), Xn();
var rwE = class {
    constructor(t) {
      this._proxy = t.getProxy(kb.ExtHostDocumentSaveParticipant);
    }
    async participate(t, e, n, i) {
      if (!t.textEditorModel || !cHe(t.textEditorModel)) return;
      const r = new Promise((s, o) => {
        setTimeout(() => o(new Error(D(2784, null))), 1750), this._proxy.$participateInSave(t.resource, e.reason).then(a => {
          if (!a.every(l => l)) return Promise.reject(new Error("listener failed"));
        }).then(s, o);
      });
      return zN(r, i);
    }
  },
  Ivb = class {
    constructor(t, e, n) {
      this._textFileService = n, this._saveParticipantDisposable = this._textFileService.files.addSaveParticipant(e.createInstance(rwE, t));
    }
    dispose() {
      this._saveParticipantDisposable.dispose();
    }
  };
Ivb = Ae([Gzs, F(1, _n), F(2, lv)], Ivb), E(), Xn(), qt(), Ve(), Xi(), DRn();
var xvb = class {
  constructor(t, e, n) {
    this.speechService = e, this.logService = n, this.providerRegistrations = new Map(), this.speechToTextSessions = new Map(), this.textToSpeechSessions = new Map(), this.keywordRecognitionSessions = new Map(), this.proxy = t.getProxy(kb.ExtHostSpeech);
  }
  $registerProvider(t, e, n) {
    this.logService.trace("[Speech] extension registered provider", n.extension.value);
    const i = this.speechService.registerSpeechProvider(e, {
      metadata: n,
      createSpeechToTextSession: (r, s) => {
        if (r.isCancellationRequested) return {
          onDidChange: sn.None
        };
        const o = new Pt(),
          a = Math.random();
        this.proxy.$createSpeechToTextSession(t, a, s?.language);
        const l = o.add(new Ze());
        return this.speechToTextSessions.set(a, {
          onDidChange: l
        }), o.add(r.onCancellationRequested(() => {
          this.proxy.$cancelSpeechToTextSession(a), this.speechToTextSessions.delete(a), o.dispose();
        })), {
          onDidChange: l.event
        };
      },
      createTextToSpeechSession: (r, s) => {
        if (r.isCancellationRequested) return {
          onDidChange: sn.None,
          synthesize: async () => {}
        };
        const o = new Pt(),
          a = Math.random();
        this.proxy.$createTextToSpeechSession(t, a, s?.language);
        const l = o.add(new Ze());
        return this.textToSpeechSessions.set(a, {
          onDidChange: l
        }), o.add(r.onCancellationRequested(() => {
          this.proxy.$cancelTextToSpeechSession(a), this.textToSpeechSessions.delete(a), o.dispose();
        })), {
          onDidChange: l.event,
          synthesize: async c => {
            await this.proxy.$synthesizeSpeech(a, c);
            const u = new Pt();
            try {
              await QE(sn.toPromise(sn.filter(l.event, d => d.status === zpl.Stopped, u), u), r);
            } finally {
              u.dispose();
            }
          }
        };
      },
      createKeywordRecognitionSession: r => {
        if (r.isCancellationRequested) return {
          onDidChange: sn.None
        };
        const s = new Pt(),
          o = Math.random();
        this.proxy.$createKeywordRecognitionSession(t, o);
        const a = s.add(new Ze());
        return this.keywordRecognitionSessions.set(o, {
          onDidChange: a
        }), s.add(r.onCancellationRequested(() => {
          this.proxy.$cancelKeywordRecognitionSession(o), this.keywordRecognitionSessions.delete(o), s.dispose();
        })), {
          onDidChange: a.event
        };
      }
    });
    this.providerRegistrations.set(t, {
      dispose: () => {
        i.dispose();
      }
    });
  }
  $unregisterProvider(t) {
    const e = this.providerRegistrations.get(t);
    e && (e.dispose(), this.providerRegistrations.delete(t));
  }
  $emitSpeechToTextEvent(t, e) {
    this.speechToTextSessions.get(t)?.onDidChange.fire(e);
  }
  $emitTextToSpeechEvent(t, e) {
    this.textToSpeechSessions.get(t)?.onDidChange.fire(e);
  }
  $emitKeywordRecognitionEvent(t, e) {
    this.keywordRecognitionSessions.get(t)?.onDidChange.fire(e);
  }
  dispose() {
    this.providerRegistrations.forEach(t => t.dispose()), this.providerRegistrations.clear(), this.speechToTextSessions.forEach(t => t.onDidChange.dispose()), this.speechToTextSessions.clear(), this.textToSpeechSessions.forEach(t => t.onDidChange.dispose()), this.textToSpeechSessions.clear(), this.keywordRecognitionSessions.forEach(t => t.onDidChange.dispose()), this.keywordRecognitionSessions.clear();
  }
};
xvb = Ae([Uv(hg.MainThreadSpeech), F(1, PRn), F(2, Ni)], xvb), E(), Xn(), Sn(), qt(), Qc(), Ve(), gL(), fo(), SDi(), na(), nQt(), E(), uM(), cve(), Gl(), Rr(), Sn();
var MVs = class {
  constructor(t, e, n, i = void 0, r = void 0) {
    this.uri = t, this.relativePath = e, this.context = n, this.element = i, this.parent = r, this._children = new Map();
  }
  get childrenCount() {
    return this._children.size;
  }
  get children() {
    return this._children.values();
  }
  get name() {
    return Cd.basename(this.relativePath);
  }
  get(t) {
    return this._children.get(t);
  }
  set(t, e) {
    this._children.set(t, e);
  }
  delete(t) {
    this._children.delete(t);
  }
  clear() {
    this._children.clear();
  }
};
Ae([cl], MVs.prototype, "name", null);
function Avb(t, e) {
  typeof t.element < "u" && e.push(t.element);
  for (const n of t.children) Avb(n, e);
  return e;
}
var swE = class {
  constructor(t, e = st.file("/"), n = Iu) {
    this.extUri = n, this.root = new MVs(e, "", t);
  }
  static getRoot(t) {
    for (; t.parent;) t = t.parent;
    return t;
  }
  static collect(t) {
    return Avb(t, []);
  }
  static isResourceNode(t) {
    return t instanceof MVs;
  }
  add(t, e) {
    const n = this.extUri.relativePath(this.root.uri, t) || t.path,
      i = new wmn(!1).reset(n);
    let r = this.root,
      s = "";
    for (;;) {
      const o = i.value();
      s = s + "/" + o;
      let a = r.get(o);
      if (a ? i.hasNext() || (a.element = e) : (a = new MVs(this.extUri.joinPath(this.root.uri, s), s, this.root.context, i.hasNext() ? void 0 : e, r), r.set(o, a)), r = a, !i.hasNext()) return;
      i.next();
    }
  }
  delete(t) {
    const e = this.extUri.relativePath(this.root.uri, t) || t.path,
      n = new wmn(!1).reset(e);
    return this._delete(this.root, n);
  }
  _delete(t, e) {
    const n = e.value(),
      i = t.get(n);
    if (i) {
      if (e.hasNext()) {
        const r = this._delete(i, e.next());
        return typeof r < "u" && i.childrenCount === 0 && t.delete(n), r;
      }
      return t.delete(n), i.element;
    }
  }
  clear() {
    this.root.clear();
  }
  getNode(t) {
    const e = this.extUri.relativePath(this.root.uri, t) || t.path,
      n = new wmn(!1).reset(e);
    let i = this.root;
    for (;;) {
      const r = n.value(),
        s = i.get(r);
      if (!s || !n.hasNext()) return s;
      i = s, n.next();
    }
  }
};
zp(), wr(), Rr(), j1(), Vp(), Ep(), Pm(), Yi(), x8(), E(), qn(), aF(), sp(), Lt(), Ip(), iB(), E(), ss(), gu(), RC(), ho(), xz(), AW(), qn();
function owE(t) {
  return !!t.provider && !!t.input;
}
function awE(t) {
  return `${t.contextValue}:${t.label}${t.rootUri ? `:${t.rootUri.toString()}` : ""}`;
}
function lwE(t) {
  return t.groups.reduce((e, n) => e + n.resources.length, 0);
}
var cwE = bn("scmGraph.historyItemRefColor", cJd, D(9265, null)),
  uwE = bn("scmGraph.historyItemRemoteRefColor", uJd, D(9266, null)),
  dwE = bn("scmGraph.historyItemBaseRefColor", "#EA5C00", D(9267, null)),
  NjR = bn("scmGraph.historyItemHoverDefaultLabelForeground", V_, D(9268, null)),
  LjR = bn("scmGraph.historyItemHoverDefaultLabelBackground", hnt, D(9269, null)),
  OjR = bn("scmGraph.historyItemHoverLabelForeground", Zyt, D(9270, null)),
  FjR = bn("scmGraph.historyItemHoverAdditionsForeground", {
    light: "#587C0C",
    dark: "#81B88B",
    hcDark: "#A1E3AD",
    hcLight: "#374E06"
  }, D(9271, null)),
  BjR = bn("scmGraph.historyItemHoverDeletionsForeground", {
    light: "#AD0707",
    dark: "#C74E39",
    hcDark: "#C74E39",
    hcLight: "#AD0707"
  }, D(9272, null)),
  UjR = [bn("scmGraph.foreground1", "#FFB000", D(9273, null)), bn("scmGraph.foreground2", "#DC267F", D(9274, null)), bn("scmGraph.foreground3", "#994F00", D(9275, null)), bn("scmGraph.foreground4", "#40B0A6", D(9276, null)), bn("scmGraph.foreground5", "#B66DFF", D(9277, null))];
qu();
function DVs(t) {
  if (t !== void 0) {
    if (ni.isThemeIcon(t)) return t;
    if (fyr(t)) return st.revive(t);
    {
      const e = t;
      return {
        light: st.revive(e.light),
        dark: st.revive(e.dark)
      };
    }
  }
}
function hwE(t) {
  const e = DVs(t.authorIcon),
    n = t.references?.map(i => ({
      ...i,
      icon: DVs(i.icon)
    }));
  return {
    ...t,
    authorIcon: e,
    references: n
  };
}
function G7c(t, e) {
  return t ? {
    ...t,
    icon: DVs(t.icon),
    color: e
  } : void 0;
}
var pwE = class extends at {
    constructor(t, e, n) {
      super(), this.modelService = e, this.languageService = n, this._register(t.registerTextModelContentProvider(Mt.vscodeSourceControl, this));
    }
    async provideTextContent(t) {
      const e = this.modelService.getModel(t);
      return e || this.modelService.createModel("", this.languageService.createById("scminput"), t);
    }
  },
  mwE = class {
    constructor(t, e, n, i, r, s, o, a) {
      this.sourceControlHandle = t, this.handle = e, this.provider = n, this.features = i, this.label = r, this.id = s, this.multiDiffEditorEnableViewChanges = o, this._uriIdentService = a, this.resources = [], this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._onDidChangeResources = new Ze(), this.onDidChangeResources = this._onDidChangeResources.event;
    }
    get resourceTree() {
      if (!this._resourceTree) {
        const t = this.provider.rootUri ?? st.file("/");
        this._resourceTree = new swE(this, t, this._uriIdentService.extUri);
        for (const e of this.resources) this._resourceTree.add(e.sourceUri, e);
      }
      return this._resourceTree;
    }
    get hideWhenEmpty() {
      return !!this.features.hideWhenEmpty;
    }
    get contextValue() {
      return this.features.contextValue;
    }
    toJSON() {
      return {
        $mid: $Me.ScmResourceGroup,
        sourceControlHandle: this.sourceControlHandle,
        groupHandle: this.handle
      };
    }
    splice(t, e, n) {
      this.resources.splice(t, e, ...n), this._resourceTree = void 0, this._onDidChangeResources.fire();
    }
    $updateGroup(t) {
      this.features = {
        ...this.features,
        ...t
      }, this._onDidChange.fire();
    }
    $updateGroupLabel(t) {
      this.label = t, this._onDidChange.fire();
    }
  },
  fwE = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      this.proxy = t, this.sourceControlHandle = e, this.groupHandle = n, this.handle = i, this.sourceUri = r, this.resourceGroup = s, this.decorations = o, this.contextValue = a, this.command = l, this.multiDiffEditorOriginalUri = c, this.multiDiffEditorModifiedUri = u;
    }
    open(t) {
      return this.proxy.$executeResourceCommand(this.sourceControlHandle, this.groupHandle, this.handle, t);
    }
    toJSON() {
      return {
        $mid: $Me.ScmResource,
        sourceControlHandle: this.sourceControlHandle,
        groupHandle: this.groupHandle,
        handle: this.handle
      };
    }
  },
  gwE = class {
    constructor(t, e) {
      this.proxy = t, this.handle = e, this._historyItemRef = Ryt({
        owner: this,
        equalsFn: bW
      }, void 0), this._historyItemRemoteRef = Ryt({
        owner: this,
        equalsFn: bW
      }, void 0), this._historyItemBaseRef = Ryt({
        owner: this,
        equalsFn: bW
      }, void 0), this._historyItemRefChanges = Sc(this, {
        silent: !1
      });
    }
    get historyItemRef() {
      return this._historyItemRef;
    }
    get historyItemRemoteRef() {
      return this._historyItemRemoteRef;
    }
    get historyItemBaseRef() {
      return this._historyItemBaseRef;
    }
    get historyItemRefChanges() {
      return this._historyItemRefChanges;
    }
    async resolveHistoryItemRefsCommonAncestor(t) {
      return this.proxy.$resolveHistoryItemRefsCommonAncestor(this.handle, t, Qs.None);
    }
    async provideHistoryItemRefs(t) {
      return (await this.proxy.$provideHistoryItemRefs(this.handle, t, Qs.None))?.map(n => ({
        ...n,
        icon: DVs(n.icon)
      }));
    }
    async provideHistoryItems(t) {
      return (await this.proxy.$provideHistoryItems(this.handle, t, Qs.None))?.map(n => hwE(n));
    }
    async provideHistoryItemChanges(t, e) {
      return (await this.proxy.$provideHistoryItemChanges(this.handle, t, e, Qs.None))?.map(i => ({
        uri: st.revive(i.uri),
        originalUri: i.originalUri && st.revive(i.originalUri),
        modifiedUri: i.modifiedUri && st.revive(i.modifiedUri)
      }));
    }
    $onDidChangeCurrentHistoryItemRefs(t, e, n) {
      vf(i => {
        this._historyItemRef.set(G7c(t, cwE), i), this._historyItemRemoteRef.set(G7c(e, uwE), i), this._historyItemBaseRef.set(G7c(n, dwE), i);
      });
    }
    $onDidChangeHistoryItemRefs(t) {
      this._historyItemRefChanges.set({
        silent: t.silent
      }, void 0);
    }
  },
  Rvb = class fmy extends at {
    constructor(e, n, i, r, s, o, a, l, c) {
      if (super(), this.proxy = e, this._handle = n, this._providerId = i, this._label = r, this._rootUri = s, this._inputBoxTextModel = o, this._quickDiffService = a, this._uriIdentService = l, this._workspaceContextService = c, this._id = `scm${fmy.ID_HANDLE++}`, this.groups = [], this._onDidChangeResourceGroups = this._register(new Ze()), this.onDidChangeResourceGroups = this._onDidChangeResourceGroups.event, this._onDidChangeResources = this._register(new Ze()), this.onDidChangeResources = this._onDidChangeResources.event, this._onDidChangeHistoryProvider = this._register(new Ze()), this.onDidChangeHistoryProvider = this._onDidChangeHistoryProvider.event, this._groupsByHandle = Object.create(null), this.features = {}, this._count = Sc(this, void 0), this._statusBarCommands = Sc(this, void 0), this._onDidChangeRemotes = this._register(new Ze()), this.onDidChangeRemotes = this._onDidChangeRemotes.event, this._commitTemplate = Sc(this, ""), this._actionButton = Sc(this, void 0), this._quickDiff = this._register(new ei()), this.isSCM = !0, this.visible = !0, this._historyProvider = Sc(this, void 0), s) {
        const u = this._workspaceContextService.getWorkspaceFolder(s);
        u?.uri.toString() === s.toString() ? this._name = u.name : s.path !== "/" && (this._name = Ta(s));
      }
    }
    get id() {
      return this._id;
    }
    get handle() {
      return this._handle;
    }
    get label() {
      return this._label;
    }
    get rootUri() {
      return this._rootUri;
    }
    get inputBoxTextModel() {
      return this._inputBoxTextModel;
    }
    get contextValue() {
      return this._providerId;
    }
    get acceptInputCommand() {
      return this.features.acceptInputCommand;
    }
    get remotes() {
      return this.features.remotes;
    }
    get count() {
      return this._count;
    }
    get statusBarCommands() {
      return this._statusBarCommands;
    }
    get name() {
      return this._name ?? this._label;
    }
    get commitTemplate() {
      return this._commitTemplate;
    }
    get actionButton() {
      return this._actionButton;
    }
    get historyProvider() {
      return this._historyProvider;
    }
    $updateSourceControl(e) {
      if (this.features = {
        ...this.features,
        ...e
      }, typeof e.commitTemplate < "u" && this._commitTemplate.set(e.commitTemplate, void 0), typeof e.actionButton < "u" && this._actionButton.set(e.actionButton ?? void 0, void 0), typeof e.count < "u" && this._count.set(e.count, void 0), typeof e.statusBarCommands < "u" && this._statusBarCommands.set(e.statusBarCommands, void 0), e.hasQuickDiffProvider && !this._quickDiff.value ? this._quickDiff.value = this._quickDiffService.addQuickDiffProvider({
        label: e.quickDiffLabel ?? this.label,
        rootUri: this.rootUri,
        isSCM: this.isSCM,
        visible: this.visible,
        getOriginalResource: n => this.getOriginalResource(n)
      }) : e.hasQuickDiffProvider === !1 && this._quickDiff.value && this._quickDiff.clear(), typeof e.remotes < "u" && this._onDidChangeRemotes.fire(this.remotes), e.hasHistoryProvider && !this.historyProvider.get()) {
        const n = new gwE(this.proxy, this.handle);
        this._historyProvider.set(n, void 0);
      } else e.hasHistoryProvider === !1 && this.historyProvider.get() && this._historyProvider.set(void 0, void 0);
    }
    $registerGroups(e) {
      const n = e.map(([i, r, s, o, a]) => {
        const l = new mwE(this.handle, i, this, o, s, r, a, this._uriIdentService);
        return this._groupsByHandle[i] = l, l;
      });
      this.groups.splice(this.groups.length, 0, ...n), this._onDidChangeResourceGroups.fire();
    }
    $updateGroup(e, n) {
      const i = this._groupsByHandle[e];
      i && i.$updateGroup(n);
    }
    $updateGroupLabel(e, n) {
      const i = this._groupsByHandle[e];
      i && i.$updateGroupLabel(n);
    }
    $spliceGroupResourceStates(e) {
      for (const [n, i] of e) {
        const r = this._groupsByHandle[n];
        if (!r) {
          console.warn(`SCM group ${n} not found in provider ${this.label}`);
          continue;
        }
        i.reverse();
        for (const [s, o, a] of i) {
          const l = a.map(c => {
            const [u, d, h, p, f, g, _, b, y, S] = c,
              [k, w] = h,
              T = ni.isThemeIcon(k) ? k : st.revive(k),
              I = (ni.isThemeIcon(w) ? w : st.revive(w)) || T,
              A = {
                icon: T,
                iconDark: I,
                tooltip: p,
                strikeThrough: f,
                faded: g
              };
            return new fwE(this.proxy, this.handle, n, u, st.revive(d), r, A, _ || void 0, b, st.revive(y), st.revive(S));
          });
          r.splice(s, o, l);
        }
      }
      this._onDidChangeResources.fire();
    }
    $unregisterGroup(e) {
      const n = this._groupsByHandle[e];
      n && (delete this._groupsByHandle[e], this.groups.splice(this.groups.indexOf(n), 1), this._onDidChangeResourceGroups.fire());
    }
    async getOriginalResource(e) {
      if (!this.features.hasQuickDiffProvider) return null;
      const n = await this.proxy.$provideOriginalResource(this.handle, e, Qs.None);
      return n && st.revive(n);
    }
    $onDidChangeHistoryProviderCurrentHistoryItemRefs(e, n, i) {
      this.historyProvider.get() && this._historyProvider.get()?.$onDidChangeCurrentHistoryItemRefs(e, n, i);
    }
    $onDidChangeHistoryProviderHistoryItemRefs(e) {
      this.historyProvider.get() && this._historyProvider.get()?.$onDidChangeHistoryItemRefs(e);
    }
    toJSON() {
      return {
        $mid: $Me.ScmProvider,
        handle: this.handle
      };
    }
  };
Rvb.ID_HANDLE = 0;