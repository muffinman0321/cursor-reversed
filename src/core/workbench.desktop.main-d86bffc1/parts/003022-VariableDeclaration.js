var hxa = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(e, i, t, o, a, s, r, c, l, u), this.options = e, this.debugService = n, this.menuService = h, this.needsRefresh = !1, this.ignoreSelectionChangedEvent = !1, this.ignoreFocusStackFrameEvent = !1, this.autoExpandedSessions = new Set(), this.selectionNeedsUpdate = !1, this.bodyListeners = this._register(new We()), this.onCallStackChangeScheduler = this._register(new sc(async () => {
      const p = this.debugService.getModel().getSessions();
      p.length === 0 && this.autoExpandedSessions.clear();
      const g = p.length === 1 && p[0].getAllThreads().length === 1 ? p[0].getAllThreads()[0] : void 0,
        f = p.length === 1 ? p[0].getStoppedDetails() : void 0;
      f && (g || typeof f.threadId != "number") ? (this.stateMessageLabel.textContent = kxr(f), this.stateMessageLabelHover.update(mxa(f)), this.stateMessageLabel.classList.toggle("exception", f.reason === "exception"), this.stateMessage.hidden = !1) : p.length === 1 && p[0].state === 3 ? (this.stateMessageLabel.textContent = k(5529, null), this.stateMessageLabelHover.update(p[0].getLabel()), this.stateMessageLabel.classList.remove("exception"), this.stateMessage.hidden = !1) : this.stateMessage.hidden = !0, this.needsRefresh = !1, await this.tree.updateChildren();
      try {
        const v = new Set();
        p.forEach(b => {
          b.parentSession && !this.autoExpandedSessions.has(b.parentSession) && v.add(b.parentSession);
        });
        for (const b of v) await dxa(b, this.tree), this.autoExpandedSessions.add(b);
      } catch {}
      this.selectionNeedsUpdate && (this.selectionNeedsUpdate = !1, await this.updateTreeSelection());
    }, 50));
  }
  renderHeaderTitle(e) {
    super.renderHeaderTitle(e, this.options.title), this.stateMessage = Ze(e, Lj("span.call-stack-state-message")), this.stateMessage.hidden = !0, this.stateMessageLabel = Ze(this.stateMessage, Lj("span.label")), this.stateMessageLabelHover = this._register(this.hoverService.setupManagedHover(dh("mouse"), this.stateMessage, ""));
  }
  renderBody(e) {
    super.renderBody(e), this.element.classList.add("debug-pane"), e.classList.add("debug-call-stack");
    const t = rEr(e);
    this.dataSource = new $wk(this.debugService), this.tree = this.instantiationService.createInstance(_vt, "CallStackView", t, new Uwk(), new Wwk(this.debugService), [this.instantiationService.createInstance(Grn), this.instantiationService.createInstance(jrn), this.instantiationService.createInstance(Vrn), this.instantiationService.createInstance(qrn), new Sxr(), new W2m()], this.dataSource, {
      accessibilityProvider: new Hwk(),
      compressionEnabled: !0,
      autoExpandSingleChildren: !0,
      identityProvider: {
        getId: i => typeof i == "string" ? i : i instanceof Array ? `showMore ${i[0].getId()}` : i.getId()
      },
      keyboardNavigationLabelProvider: {
        getKeyboardNavigationLabel: i => Txe(i) ? i.getLabel() : i instanceof _We ? `${i.name} ${i.stateLabel}` : i instanceof vSe || typeof i == "string" ? i : i instanceof LGn ? Sxr.LABEL : k(5530, null),
        getCompressedNodeKeyboardNavigationLabel: i => {
          const r = i[0];
          return Txe(r) ? r.getLabel() : "";
        }
      },
      expandOnlyOnTwistieClick: !0,
      overrideStyles: this.getLocationBasedColors().listOverrideStyles
    }), kxy.bindTo(this.tree.contextKeyService), this.tree.setInput(this.debugService.getModel()), this._register(this.tree), this.bodyListeners.clear(), this.bodyListeners.add(this.tree.onDidOpen(async i => {
      if (this.ignoreSelectionChangedEvent) return;
      const r = (o, a, c, l = {}) => {
          this.ignoreFocusStackFrameEvent = !0;
          try {
            this.debugService.focusStackFrame(o, a, c, {
              ...l,
              explicit: !0
            });
          } finally {
            this.ignoreFocusStackFrameEvent = !1;
          }
        },
        s = i.element;
      if (s instanceof vSe) {
        const o = {
          preserveFocus: i.editorOptions.preserveFocus,
          sideBySide: i.sideBySide,
          pinned: i.editorOptions.pinned
        };
        r(s, s.thread, s.thread.session, o);
      }
      if (s instanceof _We && r(void 0, s, s.session), Txe(s) && r(void 0, void 0, s), s instanceof LGn) {
        const o = this.debugService.getModel().getSession(s.sessionId),
          a = o && o.getThread(s.threadId);
        if (a) {
          const c = a.stoppedDetails?.totalFrames,
            l = typeof c == "number" ? c - a.getCallStack().length : void 0;
          await a.fetchCallStack(l), await this.tree.updateChildren();
        }
      }
      s instanceof Array && (s.forEach(o => this.dataSource.deemphasizedStackFramesToShow.add(o)), this.tree.updateChildren());
    })), this.bodyListeners.add(this.debugService.getModel().onDidChangeCallStack(() => {
      if (!this.isBodyVisible()) {
        this.needsRefresh = !0;
        return;
      }
      this.onCallStackChangeScheduler.isScheduled() || this.onCallStackChangeScheduler.schedule();
    }));
    const n = It.any(this.debugService.getViewModel().onDidFocusStackFrame, this.debugService.getViewModel().onDidFocusSession);
    this._register(n(async () => {
      if (!this.ignoreFocusStackFrameEvent) {
        if (!this.isBodyVisible()) {
          this.needsRefresh = !0, this.selectionNeedsUpdate = !0;
          return;
        }
        if (this.onCallStackChangeScheduler.isScheduled()) {
          this.selectionNeedsUpdate = !0;
          return;
        }
        await this.updateTreeSelection();
      }
    })), this._register(this.tree.onContextMenu(i => this.onContextMenu(i))), this.debugService.state === 2 && this.onCallStackChangeScheduler.schedule(0), this.bodyListeners.add(this.onDidChangeBodyVisibility(i => {
      i && this.needsRefresh && this.onCallStackChangeScheduler.schedule();
    })), this.bodyListeners.add(this.debugService.onDidNewSession(i => {
      const r = [];
      r.push(i.onDidChangeName(() => {
        this.tree.hasNode(i) && this.tree.rerender(i);
      })), r.push(i.onDidEndAdapter(() => Oo(r))), i.parentSession && this.autoExpandedSessions.delete(i.parentSession);
    }));
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this.tree.layout(e, t);
  }
  focus() {
    super.focus(), this.tree.domFocus();
  }
  collapseAll() {
    this.tree.collapseAll();
  }
  async updateTreeSelection() {
    if (!this.tree || !this.tree.getInput()) return;
    const e = r => {
        this.ignoreSelectionChangedEvent = !0;
        try {
          this.tree.setSelection([r]), this.tree.getRelativeTop(r) === null ? this.tree.reveal(r, .5) : this.tree.reveal(r);
        } catch {} finally {
          this.ignoreSelectionChangedEvent = !1;
        }
      },
      t = this.debugService.getViewModel().focusedThread,
      n = this.debugService.getViewModel().focusedSession,
      i = this.debugService.getViewModel().focusedStackFrame;
    if (!t) n ? e(n) : this.tree.setSelection([]);else {
      try {
        await dxa(t.session, this.tree);
      } catch {}
      try {
        await this.tree.expand(t);
      } catch {}
      const r = i || n;
      r && e(r);
    }
  }
  onContextMenu(e) {
    const t = e.element;
    let n = [];
    Txe(t) ? n = U2m(t) : t instanceof _We ? n = $2m(t) : t instanceof vSe && (n = Bwk(t));
    const i = this.contextKeyService.createOverlay(n),
      r = this.menuService.getMenuActions(Le.DebugCallStackContext, i, {
        arg: uxa(t),
        shouldForwardArgs: !0
      }),
      s = Pue(r, "inline");
    this.contextMenuService.showContextMenu({
      getAnchor: () => e.anchor,
      getActions: () => s.secondary,
      getActionsContext: () => lxa(t)
    });
  }
};
hxa = re([C(1, Jo), C(2, nu), C(3, Yr), C(4, wt), C(5, ah), C(6, qt), C(7, Tn), C(8, zs), C(9, Gr), C(10, _a), C(11, hu)], hxa);
function U2m(e) {
  return [[$4.key, "session"], [gta.key, Qbr(e)], [Lxt.key, e.state === 2], [lWp.key, e.getAllThreads().length === 1]];
}
var Grn = class {
  constructor(e, t, n, i) {
    this.instantiationService = e, this.contextKeyService = t, this.hoverService = n, this.menuService = i;
  }
  get templateId() {
    return Grn.ID;
  }
  renderTemplate(e) {
    const t = Ze(e, Lj(".session"));
    Ze(t, Lj(Ft.asCSSSelector(FQS)));
    const n = Ze(t, Lj(".name")),
      i = Ze(t, Lj("span.state.label.monaco-count-badge.long")),
      r = new We(),
      s = r.add(new nT(n)),
      o = r.add(new We()),
      a = r.add(new pm(t, {
        actionViewItemProvider: (l, u) => {
          if ((l.id === QSe || l.id === fFe) && l instanceof iv) {
            o.clear();
            const h = this.instantiationService.invokeFunction(p => axa(l, o, p, {
              ...u,
              menuAsChild: !1
            }));
            if (h) return h;
          }
          if (l instanceof iv) return this.instantiationService.createInstance(V3, l, {
            hoverDelegate: u.hoverDelegate
          });
          if (l instanceof d2) return this.instantiationService.createInstance(qMe, l, {
            hoverDelegate: u.hoverDelegate
          });
        }
      })),
      c = r.add(new We());
    return {
      session: t,
      name: n,
      stateLabel: i,
      label: s,
      actionBar: a,
      elementDisposable: c,
      templateDisposable: r
    };
  }
  renderElement(e, t, n) {
    this.doRenderElement(e.element, LE(e.filterData), n);
  }
  renderCompressedElements(e, t, n) {
    const i = e.element.elements[e.element.elements.length - 1],
      r = LE(e.filterData);
    this.doRenderElement(i, r, n);
  }
  doRenderElement(e, t, n) {
    const i = n.elementDisposable.add(this.hoverService.setupManagedHover(dh("mouse"), n.session, k(5531, null)));
    n.label.set(e.getLabel(), t);
    const r = e.getStoppedDetails(),
      s = e.getAllThreads().find(l => l.stopped),
      o = this.contextKeyService.createOverlay(U2m(e)),
      a = n.elementDisposable.add(this.menuService.createMenu(Le.DebugCallStackContext, o)),
      c = () => {
        n.actionBar.clear();
        const {
          primary: l
        } = dN(a.getActions({
          arg: uxa(e),
          shouldForwardArgs: !0
        }), "inline");
        n.actionBar.push(l, {
          icon: !0,
          label: !1
        }), n.actionBar.context = lxa(e);
      };
    n.elementDisposable.add(a.onDidChange(() => c())), c(), n.stateLabel.style.display = "", r ? (n.stateLabel.textContent = kxr(r), i.update(`${e.getLabel()}: ${mxa(r)}`), n.stateLabel.classList.toggle("exception", r.reason === "exception")) : s && s.stoppedDetails ? (n.stateLabel.textContent = kxr(s.stoppedDetails), i.update(`${e.getLabel()}: ${mxa(s.stoppedDetails)}`), n.stateLabel.classList.toggle("exception", s.stoppedDetails.reason === "exception")) : (n.stateLabel.textContent = k(5532, null), n.stateLabel.classList.remove("exception"));
  }
  disposeTemplate(e) {
    e.templateDisposable.dispose();
  }
  disposeElement(e, t, n) {
    n.elementDisposable.clear();
  }
  disposeCompressedElements(e, t, n, i) {
    n.elementDisposable.clear();
  }
};
Grn.ID = "session", Grn = re([C(0, wt), C(1, Tn), C(2, _a), C(3, hu)], Grn);
function $2m(e) {
  return [[$4.key, "thread"], [Lxt.key, e.stopped]];
}
var jrn = class {
  constructor(e, t, n) {
    this.contextKeyService = e, this.hoverService = t, this.menuService = n;
  }
  get templateId() {
    return jrn.ID;
  }
  renderTemplate(e) {
    const t = Ze(e, Lj(".thread")),
      n = Ze(t, Lj(".name")),
      i = Ze(t, Lj("span.state.label.monaco-count-badge.long")),
      r = new We(),
      s = r.add(new nT(n)),
      o = r.add(new pm(t)),
      a = r.add(new We());
    return {
      thread: t,
      name: n,
      stateLabel: i,
      label: s,
      actionBar: o,
      elementDisposable: a,
      templateDisposable: r
    };
  }
  renderElement(e, t, n) {
    const i = e.element;
    n.elementDisposable.add(this.hoverService.setupManagedHover(dh("mouse"), n.thread, i.name)), n.label.set(i.name, LE(e.filterData)), n.stateLabel.textContent = i.stateLabel, n.stateLabel.classList.toggle("exception", i.stoppedDetails?.reason === "exception");
    const r = this.contextKeyService.createOverlay($2m(i)),
      s = n.elementDisposable.add(this.menuService.createMenu(Le.DebugCallStackContext, r)),
      o = () => {
        n.actionBar.clear();
        const {
          primary: a
        } = dN(s.getActions({
          arg: uxa(i),
          shouldForwardArgs: !0
        }), "inline");
        n.actionBar.push(a, {
          icon: !0,
          label: !1
        }), n.actionBar.context = lxa(i);
      };
    n.elementDisposable.add(s.onDidChange(() => o())), o();
  }
  renderCompressedElements(e, t, n, i) {
    throw new Error("Method not implemented.");
  }
  disposeElement(e, t, n) {
    n.elementDisposable.clear();
  }
  disposeTemplate(e) {
    e.templateDisposable.dispose();
  }
};
jrn.ID = "thread", jrn = re([C(0, Tn), C(1, _a), C(2, hu)], jrn);
function Bwk(e) {
  return [[$4.key, "stackFrame"], [mWp.key, e.canRestart]];
}
var Vrn = class {
  constructor(e, t, n) {
    this.hoverService = e, this.labelService = t, this.notificationService = n;
  }
  get templateId() {
    return Vrn.ID;
  }
  renderTemplate(e) {
    const t = Ze(e, Lj(".stack-frame")),
      n = Ze(t, Lj("span.label.expression")),
      i = Ze(t, Lj(".file")),
      r = Ze(i, Lj("span.file-name")),
      s = Ze(i, Lj("span.line-number-wrapper")),
      o = Ze(s, Lj("span.line-number.monaco-count-badge")),
      a = new We(),
      c = new We();
    a.add(c);
    const l = a.add(new nT(n)),
      u = a.add(new pm(t));
    return {
      file: i,
      fileName: r,
      label: l,
      lineNumber: o,
      stackFrame: t,
      actionBar: u,
      templateDisposable: a,
      elementDisposables: c
    };
  }
  renderElement(e, t, n) {
    const i = e.element;
    n.stackFrame.classList.toggle("disabled", !i.source || !i.source.available || FJt(i)), n.stackFrame.classList.toggle("label", i.presentationHint === "label");
    const r = !!i.thread.session.capabilities.supportsRestartFrame && i.presentationHint !== "label" && i.presentationHint !== "subtle" && i.canRestart;
    n.stackFrame.classList.toggle("has-actions", r);
    let s = i.source.inMemory ? i.source.uri.path : this.labelService.getUriLabel(i.source.uri);
    if (i.source.raw.origin && (s += `
${i.source.raw.origin}`), n.elementDisposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.file, s)), n.label.set(i.name, LE(e.filterData), i.name), n.fileName.textContent = B2m(i), i.range.startLineNumber !== void 0 ? (n.lineNumber.textContent = `${i.range.startLineNumber}`, i.range.startColumn && (n.lineNumber.textContent += `:${i.range.startColumn}`), n.lineNumber.classList.remove("unavailable")) : n.lineNumber.classList.add("unavailable"), n.actionBar.clear(), r) {
      const o = n.elementDisposables.add(new dr("debug.callStack.restartFrame", k(5533, null), Ft.asClassName(HSa), !0, async () => {
        try {
          await i.restart();
        } catch (a) {
          this.notificationService.error(a);
        }
      }));
      n.actionBar.push(o, {
        icon: !0,
        label: !1
      });
    }
  }
  renderCompressedElements(e, t, n, i) {
    throw new Error("Method not implemented.");
  }
  disposeElement(e, t, n, i) {
    n.elementDisposables.clear();
  }
  disposeTemplate(e) {
    e.templateDisposable.dispose();
  }
};
Vrn.ID = "stackFrame", Vrn = re([C(0, _a), C(1, pc), C(2, pi)], Vrn);
var qrn = class {
  constructor(e) {
    this.hoverService = e;
  }
  get templateId() {
    return qrn.ID;
  }
  renderTemplate(e) {
    return {
      label: Ze(e, Lj(".error")),
      templateDisposable: new We()
    };
  }
  renderElement(e, t, n) {
    const i = e.element;
    n.label.textContent = i, n.templateDisposable.add(this.hoverService.setupManagedHover(dh("mouse"), n.label, i));
  }
  renderCompressedElements(e, t, n, i) {
    throw new Error("Method not implemented.");
  }
  disposeTemplate(e) {}
};
qrn.ID = "error", qrn = re([C(0, _a)], qrn);
var pxa = class o7a {
  constructor() {}
  get templateId() {
    return o7a.ID;
  }
  renderTemplate(t) {
    const n = Ze(t, Lj(".load-all"));
    return n.style.color = Ps(ise), {
      label: n
    };
  }
  renderElement(t, n, i) {
    i.label.textContent = o7a.LABEL;
  }
  renderCompressedElements(t, n, i, r) {
    throw new Error("Method not implemented.");
  }
  disposeTemplate(t) {}
};
pxa.ID = "loadMore", pxa.LABEL = k(5534, null);
var Sxr = pxa,
  H2m = class hng {
    constructor() {}
    get templateId() {
      return hng.ID;
    }
    renderTemplate(t) {
      const n = Ze(t, Lj(".show-more"));
      return n.style.color = Ps(ise), {
        label: n
      };
    }
    renderElement(t, n, i) {
      const r = t.element;
      r.every(s => !!(s.source && s.source.origin && s.source.origin === r[0].source.origin)) ? i.label.textContent = k(5535, null, r.length, r[0].source.origin) : i.label.textContent = k(5536, null, r.length);
    }
    renderCompressedElements(t, n, i, r) {
      throw new Error("Method not implemented.");
    }
    disposeTemplate(t) {}
  };
H2m.ID = "showMore";
var W2m = H2m,
  Uwk = class {
    getHeight(e) {
      return e instanceof vSe && e.presentationHint === "label" || e instanceof LGn || e instanceof Array ? 16 : 22;
    }
    getTemplateId(e) {
      return Txe(e) ? Grn.ID : e instanceof _We ? jrn.ID : e instanceof vSe ? Vrn.ID : typeof e == "string" ? qrn.ID : e instanceof LGn ? Sxr.ID : W2m.ID;
    }
  };
function mxa(e) {
  return e.text ?? kxr(e);
}
function kxr(e) {
  return e.description || (e.reason ? k(5537, null, e.reason) : k(5538, null));
}
function G2m(e) {
  return typeof e.getSessions == "function";
}
function Txe(e) {
  return e && typeof e.getAllThreads == "function";
}
var $wk = class {
    constructor(e) {
      this.debugService = e, this.deemphasizedStackFramesToShow = new WeakSet();
    }
    hasChildren(e) {
      if (Txe(e)) {
        const t = e.getAllThreads();
        return t.length > 1 || t.length === 1 && t[0].stopped || !!this.debugService.getModel().getSessions().find(n => n.parentSession === e);
      }
      return G2m(e) || e instanceof _We && e.stopped;
    }
    async getChildren(e) {
      if (G2m(e)) {
        const t = e.getSessions();
        if (t.length === 0) return Promise.resolve([]);
        if (t.length > 1 || this.debugService.getViewModel().isMultiSessionView()) return Promise.resolve(t.filter(i => !i.parentSession));
        const n = t[0].getAllThreads();
        return n.length === 1 ? this.getThreadChildren(n[0]) : Promise.resolve(n);
      } else if (Txe(e)) {
        const t = this.debugService.getModel().getSessions().filter(i => i.parentSession === e),
          n = e.getAllThreads();
        return n.length === 1 ? (await this.getThreadChildren(n[0])).concat(t) : Promise.resolve(n.concat(t));
      } else return this.getThreadChildren(e);
    }
    getThreadChildren(e) {
      return this.getThreadCallstack(e).then(t => {
        const n = [];
        return t.forEach((i, r) => {
          if (i instanceof vSe && i.source && FJt(i) && !this.deemphasizedStackFramesToShow.has(i)) {
            if (n.length) {
              const o = n[n.length - 1];
              if (o instanceof Array) {
                o.push(i);
                return;
              }
            }
            const s = r < t.length - 1 ? t[r + 1] : void 0;
            if (s instanceof vSe && s.source && FJt(s)) {
              n.push([i]);
              return;
            }
          }
          n.push(i);
        }), n;
      });
    }
    async getThreadCallstack(e) {
      let t = e.getCallStack();
      return (!t || !t.length) && (await e.fetchCallStack(), t = e.getCallStack()), t.length === 1 && e.session.capabilities.supportsDelayedStackTraceLoading && e.stoppedDetails && e.stoppedDetails.totalFrames && e.stoppedDetails.totalFrames > 1 && (t = t.concat(e.getStaleCallStack().slice(1))), e.stoppedDetails && e.stoppedDetails.framesErrorMessage && (t = t.concat([e.stoppedDetails.framesErrorMessage])), !e.reachedEndOfCallStack && e.stoppedDetails && (t = t.concat([new LGn(e.session.getId(), e.threadId)])), t;
    }
  },
  Hwk = class {
    getWidgetAriaLabel() {
      return k(5539, null);
    }
    getWidgetRole() {
      return "treegrid";
    }
    getRole(e) {
      return "row";
    }
    getAriaLabel(e) {
      if (e instanceof _We) return k(5540, null, e.name, e.stateLabel);
      if (e instanceof vSe) return k(5541, null, e.name, e.range.startLineNumber, B2m(e));
      if (Txe(e)) {
        const t = e.getAllThreads().find(i => i.stopped),
          n = t ? t.stateLabel : k(5542, null);
        return k(5543, null, e.getLabel(), n);
      }
      return typeof e == "string" ? e : e instanceof Array ? k(5544, null, e.length) : Sxr.LABEL;
    }
  },
  Wwk = class {
    constructor(e) {
      this.debugService = e;
    }
    isIncompressible(e) {
      return Txe(e) ? !(e.compact || this.debugService.getModel().getSessions().some(n => n.parentSession === e && n.compact)) : !0;
    }
  };
Ye(class extends Rm {
  constructor() {
    super({
      id: "callStack.collapse",
      viewId: TGn,
      title: k(5545, null),
      f1: !1,
      icon: Oe.collapseAll,
      precondition: O_.isEqualTo(Oot(2)),
      menu: {
        id: Le.ViewTitle,
        order: 10,
        group: "navigation",
        when: he.equals("view", TGn)
      }
    });
  }
  runInView(t, n) {
    n.collapseAll();
  }
});
function qct(e, t, n, i, r, s) {
  Fn.appendMenuItem(Le.DebugCallStackContext, {
    group: "inline",
    order: r,
    when: i,
    command: {
      id: e,
      title: t,
      icon: n,
      precondition: s
    }
  });
}
var nQn = he.or($4.isEqualTo("thread"), he.and($4.isEqualTo("session"), lWp));
qct(uin, VYn, xTr, he.and(nQn, Lxt.toNegated()), 10, PJt.toNegated()), qct(eMt, qYn, ATr, he.and(nQn, Lxt), 10), qct(ZRt, WYn, ITr, nQn, 20, Lxt), qct(QRt, GYn, TYn, nQn, 30, Lxt), qct(JRt, jYn, EYn, nQn, 40, Lxt), qct(XRt, HYn, ETr, $4.isEqualTo("session"), 50), qct(QSe, tMt, Onn, he.and(gta.toNegated(), $4.isEqualTo("session")), 60), qct(fFe, pin, WGe, he.and(gta, $4.isEqualTo("session")), 60), I(), Ky(), ut(), wi(), Vhe(), Op();
var gxa = class extends Ote {
  constructor(e, t, n) {
    super(hwa, {
      canAcceptInBackground: !0
    }), this._debugService = e, this._viewsService = t, this._commandService = n;
  }
  _getPicks(e, t, n) {
    const i = [];
    this._debugService.getModel().getSessions(!0).filter(s => s.hasSeparateRepl()).forEach((s, o) => {
      const a = this._createPick(s, o, e);
      a && i.push(a);
    }), i.length > 0 && i.push({
      type: "separator"
    });
    const r = k(5675, null);
    return i.push({
      label: `$(plus) ${r}`,
      ariaLabel: r,
      accept: () => this._commandService.executeCommand(din)
    }), i;
  }
  _createPick(e, t, n) {
    const i = e.name,
      r = kee(n, i, !0);
    if (r) return {
      label: i,
      highlights: {
        label: r
      },
      accept: (s, o) => {
        this._debugService.focusStackFrame(void 0, void 0, e, {
          explicit: !0
        }), this._viewsService.isViewVisible(zR) || this._viewsService.openView(zR, !0);
      }
    };
  }
};
gxa = re([C(0, nu), C(1, Oc), C(2, Wn)], gxa), I(), Jt(), zo(), Hr(), Cc(), kd(), ya(), wd(), Ih(), IXe(), ut(), ni(), Sn(), dn(), ka(), ul(), Id(), I(), yee(), Jt(), br(), Ct(), we(), ga(), aN(), Qt(), NY(), Dv(), e0e(), rr(), HCe(), jl(), ut(), Sn(), dn(), nt(), Em(), Xn(), Vn(), oc(), us(), ul(), BA(), $i();