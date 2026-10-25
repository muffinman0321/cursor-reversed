var i6b = class extends Ee {
  constructor(e, t) {
    super(), this.debugLabel = e, this.pausableDataEmitter = this._register(new _V()), this.onData = (...n) => (this.pausableDataEmitter.isPaused && queueMicrotask(() => this.pausableDataEmitter.resume()), this.pausableDataEmitter.event(...n)), this.didDisposeEmitter = this._register(new be()), this.onDidDispose = this.didDisposeEmitter.event, this.ended = !1, this._register(t.onData), this._register(t.onData.event(n => this.pausableDataEmitter.fire(n))), this.onClose = this._register(t.onClose).event, this.onEnd = this._register(t.onEnd).event;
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
  traceSocketEvent(e, t) {
    X3n.traceSocketEvent(this, this.debugLabel, e, t);
  }
  dispose() {
    this.ended || this.closeRemote(), this.didDisposeEmitter.fire(), super.dispose();
  }
};
qVt();
var t5p = class extends Ee {
  constructor(e, t) {
    super(), this._remoteSocketFactoryService = t, this._registrations = this._register(new fo()), this._remoteSockets = new Map(), this._proxy = e.getProxy(og.ExtHostManagedSockets);
  }
  dispose() {
    for (const e of this._remoteSockets.values()) e.onClose.fire({
      type: 0,
      error: void 0,
      hadError: !1
    });
    this._remoteSockets.clear(), super.dispose();
  }
  async $registerSocketFactory(e) {
    const t = this,
      n = new class {
        supports(i) {
          return i.id === e;
        }
        connect(i, r, s, o) {
          return new Promise((a, c) => {
            if (i.id !== e) return c(new Error("Invalid connectTo"));
            const l = i.id;
            t._proxy.$openRemoteSocket(l).then(({
              socketId: u,
              connectionOptions: h
            }) => {
              const p = {
                onClose: new be(),
                onData: new be(),
                onEnd: new be()
              };
              t._remoteSockets.set(u, p), r6b.connect(u, t._proxy, r, s, o, p, h).then(g => {
                It.once(g.onDidDispose)(() => t._remoteSockets.delete(u)), a(g);
              }, g => {
                t._remoteSockets.delete(u), c(g);
              });
            }).catch(c);
          });
        }
      }();
    this._registrations.set(e, this._remoteSocketFactoryService.register(1, n));
  }
  async $unregisterSocketFactory(e) {
    this._registrations.deleteAndDispose(e);
  }
  $onDidManagedSocketHaveData(e, t) {
    this._remoteSockets.get(e)?.onData.fire(t);
  }
  $onDidManagedSocketClose(e, t) {
    this._remoteSockets.get(e)?.onClose.fire({
      type: 0,
      error: t ? Object.assign(new Error(t.message), t.code ? {
        code: t.code
      } : void 0) : void 0,
      hadError: !!t
    }), this._remoteSockets.delete(e);
  }
  $onDidManagedSocketEnd(e) {
    this._remoteSockets.get(e)?.onEnd.fire();
  }
};
t5p = re([Wg(zp.MainThreadManagedSockets), C(1, VVt)], t5p);
var r6b = class GQm extends i6b {
  constructor(t, n, i, r, s) {
    super(i, r), this.socketId = t, this.proxy = n, this.connectionOptions = s;
  }
  static connect(t, n, i, r, s, o, a) {
    const c = new GQm(t, n, s, o, a);
    return n6b(c, i, r, s, o);
  }
  write(t) {
    this.proxy.$remoteSocketWrite(this.socketId, t);
  }
  closeRemote() {
    this.proxy.$remoteSocketEnd(this.socketId);
  }
  drain() {
    return this.proxy.$remoteSocketDrain(this.socketId);
  }
};
I(), pr(), OA(), Qt(), we(), Ct(), Op(), Ir(), Sn(), M1(), ut(), di(), jr();
var OWn = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.workspaceContextService = s, this.environmentService = o, this._outputStatusItem = this._register(new on()), this._outputService = t, this._viewsService = n, this._configurationService = i, this._statusbarService = r, this._proxy = e.getProxy(og.ExtHostOutputService);
    const a = () => {
      const c = this._viewsService.isViewVisible(LC) ? this._outputService.getActiveChannel() : void 0;
      this._proxy.$setVisibleChannel(c ? c.id : null), this._outputStatusItem.value = void 0;
    };
    this._register(It.any(this._outputService.onActiveOutputChannel, It.filter(this._viewsService.onDidChangeViewVisibility, ({
      id: c
    }) => c === LC))(() => a())), a();
  }
  async $register(e, t, n, i) {
    const r = (OWn._extensionIdPool.get(i) || 0) + 1;
    OWn._extensionIdPool.set(i, r);
    const s = this.workspaceContextService.getWorkspace().id,
      o = Jbe(`extension-output-${i}-#${r}-${e}`, s),
      a = Ae.revive(t);
    return yn.as(o9.OutputChannels).registerChannel({
      id: o,
      label: e,
      source: {
        resource: a
      },
      log: !1,
      languageId: n,
      extensionId: i,
      workspaceId: s
    }), this._register(en(() => this.$dispose(o))), o;
  }
  async $update(e, t, n) {
    const i = this._getChannel(e);
    i && (t === RZ.Append ? i.update(t) : R0(n) && i.update(t, n));
  }
  async $reveal(e, t) {
    const n = this._getChannel(e);
    if (!n) return;
    if (this.environmentService.isGlass) {
      await this._outputService.showChannel(n.id, !0);
      return;
    }
    const i = this._configurationService.getValue("workbench.view.showQuietly") ?? {};
    if (!this._viewsService.isViewVisible(LC) && i[LC]) {
      this._showChannelQuietly(n);
      return;
    }
    await this._outputService.showChannel(n.id, t);
  }
  _showChannelQuietly(e) {
    const t = {
      name: k(2780, null),
      text: "$(output)",
      ariaLabel: k(2781, null, e.label),
      command: `workbench.action.output.show.${e.id}`,
      tooltip: k(2782, null, e.label),
      kind: "prominent"
    };
    this._outputStatusItem.value ? this._outputStatusItem.value.update(t) : this._outputStatusItem.value = this._statusbarService.addEntry(t, "status.view.showQuietly", 1, {
      location: {
        id: "status.notifications",
        priority: Number.NEGATIVE_INFINITY
      },
      alignment: 0
    });
  }
  async $close(e) {
    if (this._viewsService.isViewVisible(LC)) {
      const t = this._outputService.getActiveChannel();
      t && e === t.id && this._viewsService.closeView(LC);
    }
  }
  async $dispose(e) {
    this._getChannel(e)?.dispose();
  }
  async $alertUrgentMessageOnDev(e) {}
  _getChannel(e) {
    const t = this._outputService.getChannel(e);
    if (t) return t;
    if (this.environmentService.isGlass) return this._outputService.getChannel(Jbe(e, this.workspaceContextService.getWorkspace().id));
  }
};
OWn._extensionIdPool = new Map(), OWn = re([Wg(zp.MainThreadOutputService), C(1, Vk), C(2, Oc), C(3, qt), C(4, CS), C(5, ei), C(6, nr)], OWn), I(), bp(), wi(), ut(), ii(), zo(), jr();
var n5p = class {
  constructor(e, t, n, i) {
    this._commandService = n, this._environmentService = i, this._progress = new Map(), this._proxy = e.getProxy(og.ExtHostProgress), this._progressService = t;
  }
  dispose() {
    this._progress.forEach(e => e.resolve()), this._progress.clear();
  }
  async $startProgress(e, t, n) {
    const i = this._createTask(e);
    t.location === 15 && n && !this._environmentService.isGlass && (t = {
      ...t,
      location: 15,
      secondaryActions: [uh({
        id: n,
        label: k(2783, null),
        run: () => this._commandService.executeCommand("_extensions.manage", n)
      })]
    });
    try {
      this._progressService.withProgress(t, i, () => this._proxy.$acceptProgressCanceled(e));
    } catch (r) {
      s1(r);
    }
  }
  $progressReport(e, t) {
    this._progress.get(e)?.progress.report(t);
  }
  $progressEnd(e) {
    const t = this._progress.get(e);
    t && (t.resolve(), this._progress.delete(e));
  }
  _createTask(e) {
    return t => new Promise(n => {
      this._progress.set(e, {
        resolve: n,
        progress: t
      });
    });
  }
};
n5p = re([Wg(zp.MainThreadProgress), C(1, Om), C(2, Wn), C(3, nr)], n5p), I(), Lr(), we(), Qt();
var i5p = class {
  constructor(e, t) {
    this.quickDiffService = t, this.providerDisposables = new fo(), this.proxy = e.getProxy(og.ExtHostQuickDiff);
  }
  async $registerQuickDiffProvider(e, t, n, i, r) {
    const s = {
        label: n,
        rootUri: Ae.revive(i),
        selector: t,
        isSCM: !1,
        visible: r,
        getOriginalResource: async a => Ae.revive(await this.proxy.$provideOriginalResource(e, a, ur.None))
      },
      o = this.quickDiffService.addQuickDiffProvider(s);
    this.providerDisposables.set(e, o);
  }
  async $unregisterQuickDiffProvider(e) {
    this.providerDisposables.has(e) && this.providerDisposables.deleteAndDispose(e);
  }
  dispose() {
    this.providerDisposables.dispose();
  }
};
i5p = re([Wg(zp.MainThreadQuickDiff), C(1, gWn)], i5p), I(), tc(), Qt(), Lr(), we(), Ui(), Ar();
function r5p(e) {
  e.dark = Ae.revive(e.dark), e.light && (e.light = Ae.revive(e.light));
}
var s6b = Ft.asClassName({
    id: "file"
  }),
  o6b = Ft.asClassName({
    id: "folder"
  });
function s5p(e) {
  if (!e.resourceUri) return;
  const t = Ae.revive(e.resourceUri);
  e.resourceUri = t, HFt(t) && e.iconClass === s6b && (e.iconClass = o6b);
}
var o5p = class {
  constructor(e, t) {
    this._items = {}, this._pendingCancellations = new Set(), this.sessions = new Map(), this._proxy = e.getProxy(og.ExtHostQuickOpen), this._quickInputService = t;
  }
  dispose() {
    for (const e of this._pendingCancellations) e.dispose(!0);
    this._pendingCancellations.clear();
    for (const [e, t] of this.sessions) t.store.dispose();
  }
  _trackPendingRequest(e, t) {
    const n = new So(e);
    this._pendingCancellations.add(n);
    const i = t(n.token),
      r = () => {
        this._pendingCancellations.delete(n), n.dispose();
      };
    return i.then(r, r), i;
  }
  $show(e, t, n) {
    const i = new Promise((r, s) => {
      this._items[e] = {
        resolve: r,
        reject: s
      };
    });
    return t = {
      ...t,
      onDidFocus: r => {
        r && this._proxy.$onItemSelected(r.handle);
      }
    }, t.canPickMany ? this._trackPendingRequest(n, r => this._quickInputService.pick(i, t, r)).then(r => {
      if (r) return r.map(s => s.handle);
    }) : this._trackPendingRequest(n, r => this._quickInputService.pick(i, t, r)).then(r => {
      if (r) return r.handle;
    });
  }
  $setItems(e, t) {
    if (this._items[e]) {
      for (const n of t) n.type !== "separator" && s5p(n);
      this._items[e].resolve(t), delete this._items[e];
    }
    return Promise.resolve();
  }
  $setError(e, t) {
    return this._items[e] && (this._items[e].reject(t), delete this._items[e]), Promise.resolve();
  }
  $input(e, t, n) {
    const i = Object.create(null);
    return e && (i.title = e.title, i.password = e.password, i.placeHolder = e.placeHolder, i.valueSelection = e.valueSelection, i.prompt = e.prompt, i.value = e.value, i.ignoreFocusLost = e.ignoreFocusOut), t && (i.validateInput = r => this._proxy.$validateInput(r)), this._trackPendingRequest(n, r => this._quickInputService.input(i, r));
  }
  $createOrUpdate(e) {
    const t = e.id;
    let n = this.sessions.get(t);
    if (!n) {
      const s = new We(),
        o = e.type === "quickPick" ? this._quickInputService.createQuickPick() : this._quickInputService.createInputBox();
      if (s.add(o), s.add(o.onDidAccept(() => {
        this._proxy.$onDidAccept(t);
      })), s.add(o.onDidTriggerButton(a => {
        this._proxy.$onDidTriggerButton(t, a.handle);
      })), s.add(o.onDidChangeValue(a => {
        this._proxy.$onDidChangeValue(t, a);
      })), s.add(o.onDidHide(() => {
        this._proxy.$onDidHide(t);
      })), e.type === "quickPick") {
        const a = o;
        s.add(a.onDidChangeActive(c => {
          this._proxy.$onDidChangeActive(t, c.map(l => l.handle));
        })), s.add(a.onDidChangeSelection(c => {
          this._proxy.$onDidChangeSelection(t, c.map(l => l.handle));
        })), s.add(a.onDidTriggerItemButton(c => {
          this._proxy.$onDidTriggerItemButton(t, c.item.handle, c.button.handle);
        }));
      }
      n = {
        input: o,
        handlesToItems: new Map(),
        store: s
      }, this.sessions.set(t, n);
    }
    const {
      input: i,
      handlesToItems: r
    } = n;
    for (const s in e) s === "id" || s === "type" || (s === "visible" ? e.visible ? i.show() : i.hide() : s === "items" ? (r.clear(), e[s].forEach(o => {
      o.type !== "separator" && (o.buttons && (o.buttons = o.buttons.map(a => (a.iconPath && r5p(a.iconPath), a))), s5p(o), r.set(o.handle, o));
    }), i[s] = e[s]) : s === "activeItems" || s === "selectedItems" ? i[s] = e[s].filter(o => r.has(o)).map(o => r.get(o)) : s === "buttons" ? i[s] = e.buttons.map(o => o.handle === -1 ? this._quickInputService.backButton : (o.iconPath && r5p(o.iconPath), o)) : i[s] = e[s]);
    return Promise.resolve(void 0);
  }
  $dispose(e) {
    const t = this.sessions.get(e);
    return t && (t.store.dispose(), this.sessions.delete(e)), Promise.resolve(void 0);
  }
};
o5p = re([Wg(zp.MainThreadQuickOpen), C(1, Vs)], o5p), I(), OR(), we(), jr();
var a5p = class extends Ee {
  constructor(e, t, n) {
    super(), this._environmentService = t, this._proxy = e.getProxy(og.ExtHostExtensionService);
    const i = this._environmentService.remoteAuthority;
    i && this._register(n.onDidChangeConnectionData(() => {
      const r = n.getConnectionData(i);
      r && this._proxy.$updateRemoteConnectionData(r);
    }));
  }
};
a5p = re([ZQt, C(1, nr), C(2, F2)], a5p), I(), Ab(), ut(), nt(), Dg(), gn();
var a6b = class {
    constructor(e) {
      this._proxy = e.getProxy(og.ExtHostDocumentSaveParticipant);
    }
    async participate(e, t, n, i) {
      if (!e.textEditorModel || !xMe(e.textEditorModel)) return;
      const r = new Promise((s, o) => {
        setTimeout(() => o(new Error(k(2784, null))), 1750), this._proxy.$participateInSave(e.resource, t.reason).then(a => {
          if (!a.every(c => c)) return Promise.reject(new Error("listener failed"));
        }).then(s, o);
      });
      return BP(r, i);
    }
  },
  c5p = class {
    constructor(e, t, n) {
      this._textFileService = n, this._saveParticipantDisposable = this._textFileService.files.addSaveParticipant(t.createInstance(a6b, e));
    }
    dispose() {
      this._saveParticipantDisposable.dispose();
    }
  };
c5p = re([ZQt, C(1, wt), C(2, tm)], c5p), I(), gn(), Ct(), we(), Xn(), D1t();
var l5p = class {
  constructor(e, t, n) {
    this.speechService = t, this.logService = n, this.providerRegistrations = new Map(), this.speechToTextSessions = new Map(), this.textToSpeechSessions = new Map(), this.keywordRecognitionSessions = new Map(), this.proxy = e.getProxy(og.ExtHostSpeech);
  }
  $registerProvider(e, t, n) {
    this.logService.trace("[Speech] extension registered provider", n.extension.value);
    const i = this.speechService.registerSpeechProvider(t, {
      metadata: n,
      createSpeechToTextSession: (r, s) => {
        if (r.isCancellationRequested) return {
          onDidChange: It.None
        };
        const o = new We(),
          a = Math.random();
        this.proxy.$createSpeechToTextSession(e, a, s?.language);
        const c = o.add(new be());
        return this.speechToTextSessions.set(a, {
          onDidChange: c
        }), o.add(r.onCancellationRequested(() => {
          this.proxy.$cancelSpeechToTextSession(a), this.speechToTextSessions.delete(a), o.dispose();
        })), {
          onDidChange: c.event
        };
      },
      createTextToSpeechSession: (r, s) => {
        if (r.isCancellationRequested) return {
          onDidChange: It.None,
          synthesize: async () => {}
        };
        const o = new We(),
          a = Math.random();
        this.proxy.$createTextToSpeechSession(e, a, s?.language);
        const c = o.add(new be());
        return this.textToSpeechSessions.set(a, {
          onDidChange: c
        }), o.add(r.onCancellationRequested(() => {
          this.proxy.$cancelTextToSpeechSession(a), this.textToSpeechSessions.delete(a), o.dispose();
        })), {
          onDidChange: c.event,
          synthesize: async l => {
            await this.proxy.$synthesizeSpeech(a, l);
            const u = new We();
            try {
              await Pk(It.toPromise(It.filter(c.event, h => h.status === Dzt.Stopped, u), u), r);
            } finally {
              u.dispose();
            }
          }
        };
      },
      createKeywordRecognitionSession: r => {
        if (r.isCancellationRequested) return {
          onDidChange: It.None
        };
        const s = new We(),
          o = Math.random();
        this.proxy.$createKeywordRecognitionSession(e, o);
        const a = s.add(new be());
        return this.keywordRecognitionSessions.set(o, {
          onDidChange: a
        }), s.add(r.onCancellationRequested(() => {
          this.proxy.$cancelKeywordRecognitionSession(o), this.keywordRecognitionSessions.delete(o), s.dispose();
        })), {
          onDidChange: a.event
        };
      }
    });
    this.providerRegistrations.set(e, {
      dispose: () => {
        i.dispose();
      }
    });
  }
  $unregisterProvider(e) {
    const t = this.providerRegistrations.get(e);
    t && (t.dispose(), this.providerRegistrations.delete(e));
  }
  $emitSpeechToTextEvent(e, t) {
    this.speechToTextSessions.get(e)?.onDidChange.fire(t);
  }
  $emitTextToSpeechEvent(e, t) {
    this.textToSpeechSessions.get(e)?.onDidChange.fire(t);
  }
  $emitKeywordRecognitionEvent(e, t) {
    this.keywordRecognitionSessions.get(e)?.onDidChange.fire(t);
  }
  dispose() {
    this.providerRegistrations.forEach(e => e.dispose()), this.providerRegistrations.clear(), this.speechToTextSessions.forEach(e => e.onDidChange.dispose()), this.speechToTextSessions.clear(), this.textToSpeechSessions.forEach(e => e.onDidChange.dispose()), this.textToSpeechSessions.clear(), this.keywordRecognitionSessions.forEach(e => e.onDidChange.dispose()), this.keywordRecognitionSessions.clear();
  }
};
l5p = re([Wg(zp.MainThreadSpeech), C(1, Mzt), C(2, Gn)], l5p), I(), gn(), Qt(), Ct(), Ya(), we(), cE(), Lr(), UF(), Ar(), I(), dw(), gee(), ga(), Ui(), Qt();
var h_r = class {
  constructor(e, t, n, i = void 0, r = void 0) {
    this.uri = e, this.relativePath = t, this.context = n, this.element = i, this.parent = r, this._children = new Map();
  }
  get childrenCount() {
    return this._children.size;
  }
  get children() {
    return this._children.values();
  }
  get name() {
    return su.basename(this.relativePath);
  }
  get(e) {
    return this._children.get(e);
  }
  set(e, t) {
    this._children.set(e, t);
  }
  delete(e) {
    this._children.delete(e);
  }
  clear() {
    this._children.clear();
  }
};
re([Po], h_r.prototype, "name", null);
function u5p(e, t) {
  typeof e.element < "u" && t.push(e.element);
  for (const n of e.children) u5p(n, t);
  return t;
}
var $z = class {
  constructor(e, t = Ae.file("/"), n = Sl) {
    this.extUri = n, this.root = new h_r(t, "", e);
  }
  static getRoot(e) {
    for (; e.parent;) e = e.parent;
    return e;
  }
  static collect(e) {
    return u5p(e, []);
  }
  static isResourceNode(e) {
    return e instanceof h_r;
  }
  add(e, t) {
    const n = this.extUri.relativePath(this.root.uri, e) || e.path,
      i = new uBt(!1).reset(n);
    let r = this.root,
      s = "";
    for (;;) {
      const o = i.value();
      s = s + "/" + o;
      let a = r.get(o);
      if (a ? i.hasNext() || (a.element = t) : (a = new h_r(this.extUri.joinPath(this.root.uri, s), s, this.root.context, i.hasNext() ? void 0 : t, r), r.set(o, a)), r = a, !i.hasNext()) return;
      i.next();
    }
  }
  delete(e) {
    const t = this.extUri.relativePath(this.root.uri, e) || e.path,
      n = new uBt(!1).reset(t);
    return this._delete(this.root, n);
  }
  _delete(e, t) {
    const n = t.value(),
      i = e.get(n);
    if (i) {
      if (t.hasNext()) {
        const r = this._delete(i, t.next());
        return typeof r < "u" && i.childrenCount === 0 && e.delete(n), r;
      }
      return e.delete(n), i.element;
    }
  }
  clear() {
    this.root.clear();
  }
  getNode(e) {
    const t = this.extUri.relativePath(this.root.uri, e) || e.path,
      n = new uBt(!1).reset(t);
    let i = this.root;
    for (;;) {
      const r = n.value(),
        s = i.get(r);
      if (!s || !n.hasNext()) return s;
      i = s, n.next();
    }
  }
};
ul(), di(), Ui(), B0(), El(), Gl(), jl(), hi(), Jre(), I(), Jt(), mA(), bu(), ut(), oc(), HP(), I(), ni(), zo(), mm(), br(), OE(), NE(), Jt();
function SQo(e) {
  return Array.isArray(e.repositories) && Array.isArray(e.visibleRepositories);
}
function n7(e) {
  return !!e.provider && !!e.input;
}
function wIe(e) {
  return !!e.validateInput && typeof e.value == "string";
}
function uOe(e) {
  return e.type === "actionButton";
}
function DH(e) {
  return !!e.provider && !!e.resources;
}
function lSe(e) {
  return !!e.sourceUri && DH(e.resourceGroup);
}
function vot(e) {
  return $z.isResourceNode(e) && DH(e.context);
}
function fJt(e) {
  return e.type === "historyItemViewModel";
}
function p_r(e) {
  return e.type === "historyItemLoadMore";
}
var d5p = (e, t) => e instanceof iv && t instanceof iv ? e.id === t.id && e.enabled === t.enabled && e.hideActions?.isHidden === t.hideActions?.isHidden : e.id === t.id && e.enabled === t.enabled;
function kQo(e, t, n) {
  let i = [],
    r = [];
  const s = () => {
    const {
      primary: o,
      secondary: a
    } = dN(e.getActions({
      shouldForwardArgs: !0
    }), n);
    nh(i, o, d5p) && nh(r, a, d5p) || (i = o, r = a, t(o, a));
  };
  return s(), e.onDidChange(s);
}
function vJt(e) {
  return Pue(e.getActions({
    shouldForwardArgs: !0
  }), "inline").secondary;
}
var h5p = class extends dr {
    constructor(e, t) {
      super(`statusbaraction{${e.id}}`, e.title, "", !0), this.command = e, this.commandService = t, this.tooltip = e.tooltip || "";
    }
    run() {
      return this.commandService.executeCommand(this.command.id, ...(this.command.arguments || []));
    }
  },
  c6b = class extends TM {
    constructor(e, t) {
      super(null, e, {
        ...t,
        icon: !1,
        label: !0
      });
    }
    updateLabel() {
      this.options.label && this.label && Cp(this.label, ...bS(this.action.label));
    }
  };
function m_r(e) {
  return (t, n) => t instanceof h5p ? new c6b(t, n) : ED(e, t, n);
}
function oxt(e) {
  return `${e.contextValue}:${e.label}${e.rootUri ? `:${e.rootUri.toString()}` : ""}`;
}
function p5p(e) {
  return e.groups.reduce((t, n) => t + n.resources.length, 0);
}
function m5p(e, t = 20) {
  const n = e.subject.length <= t ? e.subject : `${e.subject.substring(0, t)}\u2026`;
  return `${e.displayId ?? e.id} - ${n}`;
}
function l6b(e, t, n, i, r) {
  const s = c => c.id === n?.id ? 1 : c.id === i?.id ? 2 : c.id === r?.id ? 3 : c.color !== void 0 ? 4 : 99,
    o = s(e),
    a = s(t);
  return o - a;
}
var g_r = 22,
  qF = 11,
  axt = 5,
  FWn = 4,
  BWn = 2,
  wQo = Nt("scmGraph.historyItemRefColor", yGc, k(9265, null)),
  u6b = Nt("scmGraph.historyItemRemoteRefColor", kGc, k(9266, null)),
  d6b = Nt("scmGraph.historyItemBaseRefColor", "#EA5C00", k(9267, null)),
  h6b = Nt("scmGraph.historyItemHoverDefaultLabelForeground", pd, k(9268, null)),
  g5p = Nt("scmGraph.historyItemHoverDefaultLabelBackground", rse, k(9269, null)),
  f5p = Nt("scmGraph.historyItemHoverLabelForeground", vue, k(9270, null)),
  p6b = Nt("scmGraph.historyItemHoverAdditionsForeground", {
    light: "#587C0C",
    dark: "#81B88B",
    hcDark: "#A1E3AD",
    hcLight: "#374E06"
  }, k(9271, null)),
  m6b = Nt("scmGraph.historyItemHoverDeletionsForeground", {
    light: "#AD0707",
    dark: "#C74E39",
    hcDark: "#C74E39",
    hcLight: "#AD0707"
  }, k(9272, null)),
  v5p = [Nt("scmGraph.foreground1", "#FFB000", k(9273, null)), Nt("scmGraph.foreground2", "#DC267F", k(9274, null)), Nt("scmGraph.foreground3", "#994F00", k(9275, null)), Nt("scmGraph.foreground4", "#40B0A6", k(9276, null)), Nt("scmGraph.foreground5", "#B66DFF", k(9277, null))];
function CQo(e, t) {
  for (const n of e.references ?? []) {
    const i = t.get(n.id);
    if (i !== void 0) return i;
  }
}
function f_r(e) {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return t.setAttribute("fill", "none"), t.setAttribute("stroke-width", "1px"), t.setAttribute("stroke-linecap", "round"), t.style.stroke = Ps(e), t;
}
function UWn(e, t, n, i, r) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "circle"),
    o = r ?? g_r;
  return s.setAttribute("cx", `${qF * (e + 1)}`), s.setAttribute("cy", `${o / 2}`), s.setAttribute("r", `${t}`), s.style.strokeWidth = `${n}px`, i && (s.style.fill = Ps(i)), s;
}
function v_r(e, t, n, i) {
  const r = f_r(i);
  return r.setAttribute("d", `M ${e} ${t} V ${n}`), r;
}
function g6b(e, t) {
  for (let n = e.length - 1; n >= 0; n--) if (e[n].id === t) return n;
  return -1;
}
function f6b(e, t) {
  const n = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  n.classList.add("graph");
  const i = e.historyItem,
    r = e.inputSwimlanes,
    s = e.outputSwimlanes,
    o = t ?? g_r,
    a = r.findIndex(h => h.id === i.id),
    c = a !== -1 ? a : r.length,
    l = c < s.length ? s[c].color : c < r.length ? r[c].color : wQo;
  let u = 0;
  for (let h = 0; h < r.length; h++) {
    const p = r[h].color;
    if (r[h].id === i.id) {
      if (h !== c) {
        const g = [],
          f = f_r(p);
        g.push(`M ${qF * (h + 1)} 0`), g.push(`A ${qF} ${qF} 0 0 1 ${qF * h} ${qF}`), g.push(`H ${qF * (c + 1)}`), f.setAttribute("d", g.join(" ")), n.append(f);
      } else u++;
    } else if (u < s.length && r[h].id === s[u].id) {
      if (h === u) {
        const g = v_r(qF * (h + 1), 0, o, p);
        n.append(g);
      } else {
        const g = [],
          f = f_r(p);
        g.push(`M ${qF * (h + 1)} 0`), g.push("V 6"), g.push(`A ${axt} ${axt} 0 0 1 ${qF * (h + 1) - axt} ${o / 2}`), g.push(`H ${qF * (u + 1) + axt}`), g.push(`A ${axt} ${axt} 0 0 0 ${qF * (u + 1)} ${o / 2 + axt}`), g.push(`V ${o}`), f.setAttribute("d", g.join(" ")), n.append(f);
      }
      u++;
    }
  }
  for (let h = 1; h < i.parentIds.length; h++) {
    const p = g6b(s, i.parentIds[h]);
    if (p === -1) continue;
    const g = [],
      f = f_r(s[p].color);
    g.push(`M ${qF * p} ${o / 2}`), g.push(`A ${qF} ${qF} 0 0 1 ${qF * (p + 1)} ${o}`), g.push(`M ${qF * p} ${o / 2}`), g.push(`H ${qF * (c + 1)} `), f.setAttribute("d", g.join(" ")), n.append(f);
  }
  if (a !== -1) {
    const h = v_r(qF * (c + 1), 0, o / 2, r[a].color);
    n.append(h);
  }
  if (i.parentIds.length > 0) {
    const h = v_r(qF * (c + 1), o / 2, o, l);
    n.append(h);
  }
  if (e.isCurrent) {
    const h = UWn(c, FWn + 3, BWn, l, o);
    n.append(h);
    const p = UWn(c, BWn, FWn, void 0, o);
    p.setAttribute("fill", "var(--vscode-editor-background)"), n.append(p);
  } else if (i.parentIds.length > 1) {
    const h = UWn(c, FWn + 2, BWn, l, o);
    n.append(h);
    const p = UWn(c, FWn - 1, BWn, l, o);
    n.append(p);
  } else {
    const h = UWn(c, FWn + 1, BWn, l, o);
    n.append(h);
  }
  return n.style.height = `${o}px`, n.style.width = `${qF * (Math.max(r.length, s.length, 1) + 1)}px`, n;
}
function v6b(e) {
  const t = T7g("svg", {
    style: {
      height: `${g_r}px`,
      width: `${qF * (e.length + 1)}px`
    }
  });
  for (let n = 0; n < e.length; n++) {
    const i = v_r(qF * (n + 1), 0, g_r, e[n].color);
    t.root.append(i);
  }
  return t.root;
}
function _6b(e, t = new Map(), n, i, r) {
  let s = -1;
  const o = [];
  for (let a = 0; a < e.length; a++) {
    const c = e[a],
      l = c.id === n?.revision,
      h = (o.at(-1)?.outputSwimlanes ?? []).map(v => lu(v)),
      p = [];
    let g = !1;
    if (c.parentIds.length > 0) for (const v of h) {
      if (v.id === c.id) {
        g || (p.push({
          id: c.parentIds[0],
          color: CQo(c, t) ?? v.color
        }), g = !0);
        continue;
      }
      p.push(lu(v));
    }
    for (let v = g ? 1 : 0; v < c.parentIds.length; v++) {
      let b;
      if (v === 0) b = CQo(c, t);else {
        const y = e.find(w => w.id === c.parentIds[v]);
        b = y ? CQo(y, t) : void 0;
      }
      b || (s = vgt(s + 1, v5p.length), b = v5p[s]), p.push({
        id: c.parentIds[v],
        color: b
      });
    }
    const f = (c.references ?? []).map(v => {
      let b = t.get(v.id);
      if (t.has(v.id) && b === void 0) {
        const y = h.findIndex(E => E.id === c.id),
          w = y !== -1 ? y : h.length;
        b = w < p.length ? p[w].color : w < h.length ? h[w].color : wQo;
      }
      return {
        ...v,
        color: b
      };
    });
    f.sort((v, b) => l6b(v, b, n, i, r)), o.push({
      historyItem: {
        ...c,
        references: f
      },
      isCurrent: l,
      inputSwimlanes: h,
      outputSwimlanes: p
    });
  }
  return o;
}
Su();
function __r(e) {
  if (e !== void 0) {
    if (Ft.isThemeIcon(e)) return e;
    if (xyi(e)) return Ae.revive(e);
    {
      const t = e;
      return {
        light: Ae.revive(t.light),
        dark: Ae.revive(t.dark)
      };
    }
  }
}
function b6b(e) {
  const t = __r(e.authorIcon),
    n = e.references?.map(i => ({
      ...i,
      icon: __r(i.icon)
    }));
  return {
    ...e,
    authorIcon: t,
    references: n
  };
}
function TQo(e, t) {
  return e ? {
    ...e,
    icon: __r(e.icon),
    color: t
  } : void 0;
}