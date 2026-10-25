function n5S(e, t, n = {}) {
  return n.withAltMod && t.push(Me.Alt + e), n.withCtrlMod && (t.push(mzn + e), n.withAltMod && t.push(Me.Alt + mzn + e)), n.withCmdMod && Di && (t.push(Me.CtrlCmd + e), n.withCtrlMod && t.push(Me.CtrlCmd + Me.WinCtrl + e), n.withAltMod && (t.push(Me.CtrlCmd + Me.Alt + e), n.withCtrlMod && t.push(Me.CtrlCmd + Me.Alt + Me.WinCtrl + e))), t;
}
function hce(e, t) {
  return n => {
    const i = n.get(Vs).currentQuickInput;
    if (i) return t && i.quickNavigate ? i.focus(t) : i.focus(e);
  };
}
PQ({
  id: "quickInput.pageNext",
  primary: ve.PageDown,
  handler: hce(g1.NextPage)
}, {
  withAltMod: !0,
  withCtrlMod: !0,
  withCmdMod: !0
}), PQ({
  id: "quickInput.pagePrevious",
  primary: ve.PageUp,
  handler: hce(g1.PreviousPage)
}, {
  withAltMod: !0,
  withCtrlMod: !0,
  withCmdMod: !0
}), PQ({
  id: "quickInput.first",
  primary: mzn + ve.Home,
  handler: hce(g1.First)
}, {
  withAltMod: !0,
  withCmdMod: !0
}), PQ({
  id: "quickInput.last",
  primary: mzn + ve.End,
  handler: hce(g1.Last)
}, {
  withAltMod: !0,
  withCmdMod: !0
}), PQ({
  id: "quickInput.next",
  primary: ve.DownArrow,
  secondary: Di ? [Me.WinCtrl + ve.KeyJ] : [],
  handler: hce(g1.Next)
}, {
  withCtrlMod: !0
}), PQ({
  id: "quickInput.previous",
  primary: ve.UpArrow,
  secondary: Di ? [Me.WinCtrl + ve.KeyK] : [],
  handler: hce(g1.Previous)
}, {
  withCtrlMod: !0
});
var S_m = k(2201, null),
  k_m = k(2202, null);
Di ? (PQ({
  id: "quickInput.nextSeparatorWithQuickAccessFallback",
  primary: Me.CtrlCmd + ve.DownArrow,
  handler: hce(g1.NextSeparator, g1.Next),
  metadata: {
    description: S_m
  }
}), PQ({
  id: "quickInput.nextSeparator",
  primary: Me.CtrlCmd + Me.Alt + ve.DownArrow,
  secondary: [Me.CtrlCmd + Me.WinCtrl + ve.DownArrow],
  handler: hce(g1.NextSeparator)
}, {
  withCtrlMod: !0
}), PQ({
  id: "quickInput.previousSeparatorWithQuickAccessFallback",
  primary: Me.CtrlCmd + ve.UpArrow,
  handler: hce(g1.PreviousSeparator, g1.Previous),
  metadata: {
    description: k_m
  }
}), PQ({
  id: "quickInput.previousSeparator",
  primary: Me.CtrlCmd + Me.Alt + ve.UpArrow,
  secondary: [Me.CtrlCmd + Me.WinCtrl + ve.UpArrow],
  handler: hce(g1.PreviousSeparator)
}, {
  withCtrlMod: !0
})) : (PQ({
  id: "quickInput.nextSeparatorWithQuickAccessFallback",
  primary: Me.Alt + ve.DownArrow,
  handler: hce(g1.NextSeparator, g1.Next),
  metadata: {
    description: S_m
  }
}), PQ({
  id: "quickInput.nextSeparator",
  primary: Me.CtrlCmd + Me.Alt + ve.DownArrow,
  handler: hce(g1.NextSeparator)
}), PQ({
  id: "quickInput.previousSeparatorWithQuickAccessFallback",
  primary: Me.Alt + ve.UpArrow,
  handler: hce(g1.PreviousSeparator, g1.Previous),
  metadata: {
    description: k_m
  }
}), PQ({
  id: "quickInput.previousSeparator",
  primary: Me.CtrlCmd + Me.Alt + ve.UpArrow,
  handler: hce(g1.PreviousSeparator)
})), PQ({
  id: "quickInput.acceptInBackground",
  when: he.and(y_m.when, he.or(VU.negate(), zRy)),
  primary: ve.RightArrow,
  weight: 250,
  handler: e => {
    e.get(Vs).currentQuickInput?.accept(!0);
  }
}, {
  withAltMod: !0,
  withCtrlMod: !0,
  withCmdMod: !0
}), PQ({
  id: "quickInput.toggleHover",
  primary: mzn | ve.Space,
  handler: e => {
    e.get(Vs).toggleHover();
  }
}), I(), Ve(), Ve(), Nbe(), ro(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), e_(), Jt(), xo();
var i5S = Et("<div>"),
  r5S = e => {
    const [t, n] = $t(!1),
      [i, r] = $t(null),
      [s, o] = $t();
    sn(() => {
      const l = e.container,
        u = ua(),
        h = () => {
          const g = _C().querySelector(".quick-input-widget");
          if (g) {
            const f = g.getBoundingClientRect(),
              v = u.innerWidth;
            r(f), o(l.getBoundingClientRect()), n(f.right + Gns > v && !e.item.customPreview);
          } else {
            const f = l.getBoundingClientRect();
            r(f), o(f);
          }
        };
      h(), u.addEventListener("resize", h);
      const p = tYe(() => {
        setTimeout(h, 0);
      });
      Rn(() => {
        u.removeEventListener("resize", h), p.dispose();
      });
    });
    const a = He(() => !!e.item && (e.item.cppReportEvent || e.item.customPreview));
    let c;
    return il(() => {
      const l = e.item.customPreview;
      if (!l || !c) return;
      const u = l(e.item, c);
      Rn(() => u?.dispose());
    }), sn(() => {
      if (!c) return;
      const l = e.renderPreviewBox(c, e.item);
      Rn(() => l?.dispose());
    }), _e(Dt, {
      get when() {
        return a();
      },
      get children() {
        var l = i5S(),
          u = c;
        return typeof u == "function" ? ou(u, l) : c = l, Dn(h => Oa(l, {
          position: "fixed",
          ...(t() ? {
            ...(i() && {
              top: `${i().bottom + 5}px`,
              left: `${i().left}px`,
              width: `${i().width}px`,
              height: `min(32vh, ${jns}px)`
            })
          } : {
            ...(s() && {
              left: `${s().right + 10}px`,
              top: `${s().top - (e.item.customPreview ? 0 : 11)}px`,
              height: `${jns}px`,
              width: e.item.customPreview ? "fit-content" : `${Gns}px`
            })
          }),
          "z-index": 1e3
        }, h)), l;
      }
    });
  };
function s5S(e, t, n, i) {
  const r = rn.document.createElement("div");
  r.classList.add("quick-input-preview-box-content");
  const s = e;
  s.appendChild(r);
  const o = qXi(() => {
    const a = HG.get(rn);
    return _e(y0t, {
      mount: a,
      get children() {
        return _e(r5S, {
          item: t,
          container: s,
          reactiveStorageService: n,
          renderPreviewBox: i
        });
      }
    });
  }, r);
  return {
    dispose: () => {
      o(), r.remove();
    }
  };
}
Na(), Ya(), ow(), Vn(), Sn(), qn(), AF(), e_(), I(), nt();
var w_m = vn("quickInputService2"),
  Yne = ze,
  Iga = "workbench.quickInput.viewState",
  C_m = "workbench.quickOpen.width",
  sxe = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this.options = e, this.layoutService = t, this.instantiationService = n, this.storageService = r, this.reactiveStorageService = s, this.quickInputService2 = o, this.configurationService = a, this.enabled = !0, this.onDidAcceptEmitter = this._register(new be()), this.onDidCustomEmitter = this._register(new be()), this.onDidTriggerButtonEmitter = this._register(new be()), this.keyMods = {
        ctrlCmd: !1,
        alt: !1,
        shift: !1
      }, this.controller = null, this.onShowEmitter = this._register(new be()), this.onShow = this.onShowEmitter.event, this.onHideEmitter = this._register(new be()), this.onHide = this.onHideEmitter.event, this._solidDisposable = this._register(new on()), this.uiListeners = this._register(new We()), this.backButton = zGn, this.inQuickInputContext = WRy.bindTo(i), this.quickInputTypeContext = VRy.bindTo(i), this.endOfQuickInputBoxContext = qRy.bindTo(i), this.idPrefix = e.idPrefix, this._container = e.container, this.styles = e.styles, this._register(It.runAndSubscribe(TU, ({
        window: c,
        disposables: l
      }) => this.registerKeyModsListeners(c, l), {
        window: rn,
        disposables: this._store
      })), this._register(h$c(c => {
        this.ui && Ii(this.ui.container) === c && (this.reparentUI(this.layoutService.mainContainer), this.layout(this.layoutService.mainContainerDimension, this.layoutService.mainContainerOffset.quickPickTop));
      })), this._register(this.configurationService.onDidChangeConfiguration(c => {
        c.affectsConfiguration(C_m) && this.updateLayout();
      })), this.viewState = this.loadViewState();
    }
    get currentQuickInput() {
      return this.controller ?? void 0;
    }
    get container() {
      return this._container;
    }
    registerKeyModsListeners(e, t) {
      const n = i => {
        this.keyMods.ctrlCmd = i.ctrlKey || i.metaKey, this.keyMods.alt = i.altKey, this.keyMods.shift = i.shiftKey;
      };
      for (const i of [On.KEY_DOWN, On.KEY_UP, On.MOUSE_DOWN]) t.add(Yt(e, i, n, !0));
    }
    showPreview(e) {
      const t = this.getUI().list.getItemElement(e);
      t && (this._solidDisposable.value = s5S(t, e, this.reactiveStorageService, this.quickInputService2.renderPreviewBox.bind(this.quickInputService2)));
    }
    hidePreview() {
      this._solidDisposable.clear();
    }
    getUI(e) {
      if (this.ui) return e && Ii(this._container) !== Ii(this.layoutService.activeContainer) && (this.reparentUI(this.layoutService.activeContainer), this.layout(this.layoutService.activeContainerDimension, this.layoutService.activeContainerOffset.quickPickTop)), this.ui;
      this.uiListeners.clear();
      const t = Ze(this._container, Yne(".quick-input-widget.show-file-icons"));
      t.tabIndex = -1, t.style.display = "none";
      const n = pS(t),
        i = Ze(t, Yne(".quick-input-titlebar")),
        r = this._register(new pm(i, {
          hoverDelegate: this.options.hoverDelegate
        }));
      r.domNode.classList.add("quick-input-left-action-bar");
      const s = Ze(i, Yne(".quick-input-title")),
        o = this._register(new pm(i, {
          hoverDelegate: this.options.hoverDelegate
        }));
      o.domNode.classList.add("quick-input-right-action-bar");
      const a = Ze(t, Yne(".quick-input-header")),
        c = Ze(a, Yne("input.quick-input-check-all"));
      c.type = "checkbox", c.setAttribute("aria-label", k(2203, null)), this._register(Xp(c, On.CHANGE, j => {
        const q = c.checked;
        B.setAllVisibleChecked(q);
      })), this.uiListeners.add(Yt(c, On.CLICK, j => {
        (j.x || j.y) && g.setFocus();
      }));
      const l = Ze(a, Yne(".quick-input-description")),
        u = Ze(a, Yne(".quick-input-and-message")),
        h = Ze(u, Yne(".quick-input-filter")),
        p = this._register(new pm(h, {
          hoverDelegate: this.options.hoverDelegate
        }));
      p.domNode.classList.add("quick-input-left-action-bar-input"), p.domNode.style.display = "none";
      const g = this._register(new ZBS(h, this.styles.inputBox, this.styles.toggle));
      g.setAttribute("aria-describedby", `${this.idPrefix}message`);
      const f = Ze(h, Yne(".quick-input-visible-count"));
      f.setAttribute("aria-live", "polite"), f.setAttribute("aria-atomic", "true");
      const v = this._register(new $ue(f, {
          countFormat: k(2204, null)
        }, this.styles.countBadge)),
        b = Ze(h, Yne(".quick-input-count"));
      b.setAttribute("aria-live", "polite");
      const y = this._register(new $ue(b, {
          countFormat: k(2205, null)
        }, this.styles.countBadge)),
        w = this._register(new pm(a, {
          hoverDelegate: this.options.hoverDelegate
        }));
      w.domNode.classList.add("quick-input-inline-action-bar");
      const E = Ze(a, Yne(".quick-input-action")),
        x = this._register(new Kx(E, this.styles.button));
      x.label = k(2206, null), this.uiListeners.add(x.onDidClick(j => {
        this.onDidAcceptEmitter.fire();
      }));
      const A = Ze(a, Yne(".quick-input-action")),
        M = this._register(new Kx(A, {
          ...this.styles.button,
          supportIcons: !0
        }));
      M.label = k(2207, null), this.uiListeners.add(M.onDidClick(j => {
        this.onDidCustomEmitter.fire();
      }));
      const D = Ze(u, Yne(`#${this.idPrefix}message.quick-input-message`)),
        L = this._register(new vIe(t, this.styles.progressBar));
      L.getContainer().classList.add("quick-input-progress");
      const O = Ze(t, Yne(".quick-input-html-widget"));
      O.tabIndex = -1;
      const F = Ze(t, Yne(".quick-input-description")),
        H = this.idPrefix + "list",
        B = this._register(this.instantiationService.createInstance(DQ, t, this.options.hoverDelegate, this.options.linkOpenerDelegate, H));
      g.setAttribute("aria-controls", H), this.uiListeners.add(B.onDidChangeFocus(() => {
        g.setAttribute("aria-activedescendant", B.getActiveDescendant() ?? "");
      })), this._register(B.onChangedAllVisibleChecked(j => {
        c.checked = j;
      })), this._register(B.onChangedVisibleCount(j => {
        v.setCount(j);
      })), this._register(B.onChangedCheckedCount(j => {
        y.setCount(j);
      })), this._register(B.onLeave(() => {
        setTimeout(() => {
          this.controller && (g.setFocus(), this.controller instanceof KGn && this.controller.canSelectMany && B.clearFocus());
        }, 0);
      }));
      const G = uw(t);
      return this._register(G), this.uiListeners.add(Yt(t, On.FOCUS, j => {
        const q = this.getUI();
        if (lw(j.relatedTarget, q.inputContainer)) {
          const z = q.inputBox.isSelectionAtEnd();
          this.endOfQuickInputBoxContext.get() !== z && this.endOfQuickInputBoxContext.set(z);
        }
        lw(j.relatedTarget, q.container) || (this.inQuickInputContext.set(!0), this.previousFocusElement = cu(j.relatedTarget) ? j.relatedTarget : void 0);
      }, !0)), this.uiListeners.add(G.onDidBlur(() => {
        !this.getUI().ignoreFocusOut && !this.options.ignoreFocusOut() && this.hide(b6e.Blur), this.inQuickInputContext.set(!1), this.endOfQuickInputBoxContext.set(!1), this.previousFocusElement = void 0;
      })), this._register(g.onKeyDown(j => {
        const q = this.getUI().inputBox.isSelectionAtEnd();
        this.endOfQuickInputBoxContext.get() !== q && this.endOfQuickInputBoxContext.set(q), g.removeAttribute("aria-activedescendant");
      })), this.uiListeners.add(Yt(t, On.FOCUS, j => {
        g.setFocus();
      })), this._register(Xp(t, On.KEY_DOWN, j => {
        if (!lw(j.target, O)) switch (j.keyCode) {
          case ve.Enter:
            Xc.stop(j, !0), this.enabled && this.onDidAcceptEmitter.fire();
            break;
          case ve.Escape:
            Xc.stop(j, !0), this.hide(b6e.Gesture);
            break;
          case ve.Tab:
            if (!j.altKey && !j.ctrlKey && !j.metaKey) {
              const q = [".quick-input-list .monaco-action-bar .always-visible", ".quick-input-list-entry:hover .monaco-action-bar", ".monaco-list-row.focused .monaco-action-bar"];
              if (t.classList.contains("show-checkboxes") ? q.push("input") : q.push("input[type=text]"), this.getUI().list.displayed && q.push(".monaco-list"), this.getUI().message && q.push(".quick-input-message a"), this.getUI().widget) {
                if (lw(j.target, this.getUI().widget)) break;
                q.push(".quick-input-html-widget");
              }
              const z = t.querySelectorAll(q.join(", "));
              !j.shiftKey && lw(j.target, z[z.length - 1]) && (Xc.stop(j, !0), z[0].focus()), j.shiftKey && lw(j.target, z[0]) && (Xc.stop(j, !0), z[z.length - 1].focus());
            }
            break;
        }
      })), this.dndController = this._register(this.instantiationService.createInstance(xga, this._container, t, [{
        node: i,
        includeChildren: !0
      }, {
        node: a,
        includeChildren: !1
      }], this.viewState)), this._register(Kc(j => {
        const q = this.dndController?.dndViewState.read(j);
        q && (q.top !== void 0 && q.left !== void 0 ? this.viewState = {
          ...this.viewState,
          top: q.top,
          left: q.left
        } : this.viewState = void 0, this.updateLayout(), q.done && this.saveViewState(this.viewState));
      })), this.ui = {
        container: t,
        styleSheet: n,
        leftActionBar: r,
        titleBar: i,
        title: s,
        description1: F,
        description2: l,
        widget: O,
        rightActionBar: o,
        inlineActionBar: w,
        inputLeftActionBar: p,
        checkAll: c,
        inputContainer: u,
        filterContainer: h,
        inputBox: g,
        visibleCountContainer: f,
        visibleCount: v,
        countContainer: b,
        count: y,
        okContainer: E,
        ok: x,
        message: D,
        customButtonContainer: A,
        customButton: M,
        list: B,
        progressBar: L,
        onDidAccept: this.onDidAcceptEmitter.event,
        onDidCustom: this.onDidCustomEmitter.event,
        onDidTriggerButton: this.onDidTriggerButtonEmitter.event,
        ignoreFocusOut: !1,
        keyMods: this.keyMods,
        show: j => this.show(j),
        hide: () => this.hide(),
        setVisibilities: j => this.setVisibilities(j),
        setEnabled: j => this.setEnabled(j),
        setContextKey: j => this.options.setContextKey(j),
        linkOpenerDelegate: j => this.options.linkOpenerDelegate(j)
      }, this.updateStyles(), this.ui;
    }
    reparentUI(e) {
      this.ui && (this._container = e, Ze(this._container, this.ui.container), this.dndController?.reparentUI(this._container));
    }
    pick(e, t = {}, n = ur.None) {
      return new Promise((i, r) => {
        let s = u => {
          s = i, t.onKeyMods?.(o.keyMods), i(u);
        };
        if (n.isCancellationRequested) {
          s(void 0);
          return;
        }
        const o = this.createQuickPick({
          useSeparators: !0
        });
        let a;
        const c = {
          iconClass: zGn.iconClass,
          tooltip: zGn.tooltip,
          location: ovt.Input
        };
        t.goBack && (o.buttons = [c, ...o.buttons]);
        const l = [o, o.onDidAccept(() => {
          if (o.canSelectMany) s(o.selectedItems.slice()), o.hide();else {
            const u = o.activeItems[0];
            u && (s(u), o.hide());
          }
        }), o.onDidChangeActive(u => {
          const h = u[0];
          h && t.onDidFocus && t.onDidFocus(h);
        }), o.onDidChangeSelection(u => {
          if (!o.canSelectMany) {
            const h = u[0];
            h && (s(h), o.hide());
          }
        }), o.onDidTriggerItemButton(u => t.onDidTriggerItemButton && t.onDidTriggerItemButton({
          ...u,
          removeItem: () => {
            const h = o.items.indexOf(u.item);
            if (h !== -1) {
              const p = o.items.slice(),
                g = p.splice(h, 1),
                f = o.activeItems.filter(b => b !== g[0]),
                v = o.keepScrollPosition;
              o.keepScrollPosition = !0, o.items = p, f && (o.activeItems = f), o.keepScrollPosition = v;
            }
          }
        })), o.onDidTriggerSeparatorButton(u => t.onDidTriggerSeparatorButton?.(u)), o.onDidChangeValue(u => {
          a && !u && (o.activeItems.length !== 1 || o.activeItems[0] !== a) && (o.activeItems = [a]);
        }), n.onCancellationRequested(() => {
          o.hide();
        }), o.onDidHide(() => {
          Oo(l), s(void 0);
        }), ...(t.goBack ? [o.onKeyDown(u => {
          o.value === "" && u.code === "Backspace" && (o.hide(), t.goBack?.());
        }), o.onDidTriggerButton(u => {
          (u === c || u.iconClass === c.iconClass) && (o.hide(), t.goBack?.());
        })] : [])];
        o.title = t.title, t.value && (o.value = t.value), o.canSelectMany = !!t.canPickMany, o.placeholder = t.placeHolder, o.ignoreFocusOut = !!t.ignoreFocusLost, o.matchOnDescription = !!t.matchOnDescription, o.matchOnDetail = !!t.matchOnDetail, o.matchOnLabel = t.matchOnLabel === void 0 || t.matchOnLabel, o.sortByLabel = t.sortByLabel ?? !0, o.quickNavigate = t.quickNavigate, o.hideInput = !!t.hideInput, o.contextKey = t.contextKey, o.busy = !0, Promise.all([e, t.activeItem]).then(([u, h]) => {
          a = h, o.busy = !1, o.items = u, o.canSelectMany && (o.selectedItems = u.filter(p => p.type !== "separator" && p.picked)), a && (o.activeItems = [a]);
        }), o.show(), Promise.resolve(e).then(void 0, u => {
          r(u), o.hide();
        });
      });
    }
    setValidationOnInput(e, t) {
      t && ns(t) ? (e.severity = Ws.Error, e.validationMessage = t) : t && !ns(t) ? (e.severity = t.severity, e.validationMessage = t.content) : (e.severity = Ws.Ignore, e.validationMessage = void 0);
    }
    input(e = {}, t = ur.None) {
      return new Promise(n => {
        if (t.isCancellationRequested) {
          n(void 0);
          return;
        }
        const i = this.createInputBox(),
          r = e.validateInput || (() => Promise.resolve(void 0)),
          s = It.debounce(i.onDidChangeValue, (l, u) => u, 100);
        let o = e.value || "",
          a = Promise.resolve(r(o));
        const c = [i, s(l => {
          l !== o && (a = Promise.resolve(r(l)), o = l), a.then(u => {
            l === o && this.setValidationOnInput(i, u);
          });
        }), i.onDidAccept(() => {
          const l = i.value;
          l !== o && (a = Promise.resolve(r(l)), o = l), a.then(u => {
            !u || !ns(u) && u.severity !== Ws.Error ? (n(l), i.hide()) : l === o && this.setValidationOnInput(i, u);
          });
        }), t.onCancellationRequested(() => {
          i.hide();
        }), i.onDidHide(() => {
          Oo(c), n(void 0);
        })];
        i.title = e.title, i.value = e.value || "", i.valueSelection = e.valueSelection, i.prompt = e.prompt, i.placeholder = e.placeHolder, i.password = !!e.password, i.ignoreFocusOut = !!e.ignoreFocusLost, i.show();
      });
    }
    createQuickPick(e = {
      useSeparators: !1
    }) {
      const t = this.getUI(!0),
        n = new KGn(t);
      return this._register(n.onDidChangeActive(i => {
        this.hidePreview();
        const r = i[0];
        r && (r.cppReportEvent || r.customPreview) && this.showPreview(r);
      })), this._register(n.onDidHide(() => {
        this.hidePreview();
      })), this._register(t.list.onDidHoverItem(i => {
        this.hidePreview(), i && i.customPreview && this.showPreview(i);
      })), n;
    }
    createInputBox() {
      const e = this.getUI(!0);
      return new KRy(e);
    }
    setAlignment(e) {
      this.dndController?.setAlignment(e);
    }
    createQuickWidget() {
      const e = this.getUI(!0);
      return new YRy(e);
    }
    show(e) {
      const t = this.getUI(!0);
      this.onShowEmitter.fire();
      const n = this.controller;
      this.controller = e, n?.didHide(), this.setEnabled(!0), t.leftActionBar.clear(), t.title.textContent = "", t.description1.textContent = "", t.description2.textContent = "", Cp(t.widget), t.rightActionBar.clear(), t.inlineActionBar.clear(), t.inputLeftActionBar.clear(), t.inputLeftActionBar.domNode.style.display = "none", t.checkAll.checked = !1, t.inputBox.placeholder = "", t.inputBox.password = !1, t.inputBox.showDecoration(Ws.Ignore), t.visibleCount.setCount(0), t.count.setCount(0), Cp(t.message), t.progressBar.stop(), t.list.setElements([]), t.list.matchOnDescription = !1, t.list.matchOnDetail = !1, t.list.matchOnLabel = !0, t.list.sortByLabel = !0, t.ignoreFocusOut = !1, t.inputBox.toggles = void 0;
      const i = this.options.backKeybindingLabel();
      zGn.tooltip = i ? k(2208, null, i) : k(2209, null), t.container.style.display = "", this.updateLayout(), this.dndController?.layoutContainer(), t.inputBox.setFocus(), this.quickInputTypeContext.set(e.type);
    }
    isVisible() {
      return !!this.ui && this.ui.container.style.display !== "none";
    }
    setVisibilities(e) {
      const t = this.getUI();
      t.title.style.display = e.title ? "" : "none", t.description1.style.display = e.description && (e.inputBox || e.checkAll) ? "" : "none", t.description2.style.display = e.description && !(e.inputBox || e.checkAll) ? "" : "none", t.checkAll.style.display = e.checkAll ? "" : "none", t.inputContainer.style.display = e.inputBox ? "" : "none", t.filterContainer.style.display = e.inputBox ? "" : "none", t.visibleCountContainer.style.display = e.visibleCount ? "" : "none", t.countContainer.style.display = e.count ? "" : "none", t.okContainer.style.display = e.ok ? "" : "none", t.customButtonContainer.style.display = e.customButton ? "" : "none", t.message.style.display = e.message ? "" : "none", t.progressBar.getContainer().style.display = e.progressBar ? "" : "none", t.inputLeftActionBar.domNode.style.display = e.inputLeftActionBar ? "" : "none", t.list.displayed = !!e.list, t.container.classList.toggle("show-checkboxes", !!e.checkBox), t.container.classList.toggle("hidden-input", !e.inputBox && !e.description), this.updateLayout();
    }
    setEnabled(e) {
      if (e !== this.enabled) {
        this.enabled = e;
        for (const t of this.getUI().leftActionBar.viewItems) t.action.enabled = e;
        for (const t of this.getUI().rightActionBar.viewItems) t.action.enabled = e;
        this.getUI().checkAll.disabled = !e, this.getUI().inputBox.enabled = e, this.getUI().ok.enabled = e, this.getUI().list.enabled = e;
      }
    }
    hide(e) {
      this.hidePreview();
      const t = this.controller;
      if (!t) return;
      t.willHide(e);
      const n = this.ui?.container,
        i = n && !SM(n);
      if (this.controller = null, this.onHideEmitter.fire(), n && (n.style.display = "none"), !i) {
        let r = this.previousFocusElement;
        for (; r && !r.offsetParent;) r = r.parentElement ?? void 0;
        r?.offsetParent ? (r.focus(), this.previousFocusElement = void 0) : this.options.returnFocus();
      }
      t.didHide(e);
    }
    focus() {
      if (this.isVisible()) {
        const e = this.getUI();
        e.inputBox.enabled ? e.inputBox.setFocus() : e.list.domFocus();
      }
    }
    toggle() {
      this.isVisible() && this.controller instanceof KGn && this.controller.canSelectMany && this.getUI().list.toggleCheckbox();
    }
    toggleHover() {
      this.isVisible() && this.controller instanceof KGn && this.getUI().list.toggleHover();
    }
    navigate(e, t) {
      this.isVisible() && this.getUI().list.displayed && (this.getUI().list.focus(e ? g1.Next : g1.Previous), t && this.controller instanceof KGn && (this.controller.quickNavigate = t));
    }
    async accept(e = {
      alt: !1,
      ctrlCmd: !1,
      shift: !1
    }) {
      this.keyMods.alt = e.alt, this.keyMods.ctrlCmd = e.ctrlCmd, this.keyMods.shift = e.shift, this.onDidAcceptEmitter.fire();
    }
    async back() {
      this.onDidTriggerButtonEmitter.fire(this.backButton);
    }
    async cancel() {
      this.hide();
    }
    layout(e, t) {
      this.dimension = e, this.titleBarOffset = t, this.updateLayout();
    }
    updateLayout() {
      if (this.ui && this.isVisible()) {
        const e = this.ui.container.style,
          t = this.getConfiguredWidth(),
          n = Math.min(this.dimension.width * .62, t);
        e.setProperty("width", `${n}px`, "important");
        const i = this.viewState?.top ? Math.round(this.dimension.height * this.viewState.top) : this.titleBarOffset,
          r = Math.max(i ?? 0, this.titleBarOffset ?? 0);
        e.top = `${r}px`, e.left = `${Math.round(this.dimension.width * (this.viewState?.left ?? .5) - n / 2)}px`, this.ui.inputBox.layout(), this.ui.list.layout(this.dimension && this.dimension.height * .4);
      }
    }
    getConfiguredWidth() {
      const e = this.configurationService.inspect(C_m);
      return e.applicationValue !== void 0 || e.userValue !== void 0 || e.userLocalValue !== void 0 || e.userRemoteValue !== void 0 || e.workspaceValue !== void 0 || e.workspaceFolderValue !== void 0 || e.memoryValue !== void 0 ? this.clampConfiguredWidth(e.value) : sxe.DEFAULT_WIDTH;
    }
    clampConfiguredWidth(e) {
      return typeof e == "number" && Number.isFinite(e) ? Math.min(Math.max(e, sxe.MINIMUM_WIDTH), sxe.MAX_CONFIGURED_WIDTH) : sxe.DEFAULT_WIDTH;
    }
    applyStyles(e) {
      this.styles = e, this.updateStyles();
    }
    updateStyles() {
      if (this.ui) {
        const {
          quickInputTitleBackground: e,
          quickInputBackground: t,
          quickInputForeground: n,
          widgetBorder: i,
          widgetShadow: r
        } = this.styles.widget;
        this.ui.titleBar.style.backgroundColor = e ?? "", this.ui.container.style.backgroundColor = t ?? "", this.ui.container.style.color = n ?? "", this.ui.container.style.border = i ? `1px solid ${i}` : "", this.ui.container.style.boxShadow = r ? `0 0 8px 2px ${r}` : "", this.ui.list.style(this.styles.list);
        const s = [];
        this.styles.pickerGroup.pickerGroupBorder && s.push(`.quick-input-list .quick-input-list-entry { border-top-color:  ${this.styles.pickerGroup.pickerGroupBorder}; }`), this.styles.pickerGroup.pickerGroupForeground && s.push(`.quick-input-list .quick-input-list-separator { color:  ${this.styles.pickerGroup.pickerGroupForeground}; }`), this.styles.pickerGroup.pickerGroupForeground && s.push(".quick-input-list .quick-input-list-separator-as-item { color: var(--vscode-descriptionForeground); }"), (this.styles.keybindingLabel.keybindingLabelBackground || this.styles.keybindingLabel.keybindingLabelBorder || this.styles.keybindingLabel.keybindingLabelBottomBorder || this.styles.keybindingLabel.keybindingLabelShadow || this.styles.keybindingLabel.keybindingLabelForeground) && (s.push(".quick-input-list .monaco-keybinding > .monaco-keybinding-key {"), this.styles.keybindingLabel.keybindingLabelBackground && s.push(`background-color: ${this.styles.keybindingLabel.keybindingLabelBackground};`), this.styles.keybindingLabel.keybindingLabelBorder && s.push(`border-color: ${this.styles.keybindingLabel.keybindingLabelBorder};`), this.styles.keybindingLabel.keybindingLabelBottomBorder && s.push(`border-bottom-color: ${this.styles.keybindingLabel.keybindingLabelBottomBorder};`), this.styles.keybindingLabel.keybindingLabelShadow && s.push(`box-shadow: inset 0 -1px 0 ${this.styles.keybindingLabel.keybindingLabelShadow};`), this.styles.keybindingLabel.keybindingLabelForeground && s.push(`color: ${this.styles.keybindingLabel.keybindingLabelForeground};`), s.push("}"));
        const o = s.join(`
`);
        o !== this.ui.styleSheet.textContent && (this.ui.styleSheet.textContent = o);
      }
    }
    loadViewState() {
      try {
        const e = JSON.parse(this.storageService.get(Iga, -1, "{}"));
        if (e.top !== void 0 || e.left !== void 0) return e;
      } catch {}
    }
    saveViewState(e) {
      this.layoutService.activeContainer === this.layoutService.mainContainer && (e !== void 0 ? this.storageService.store(Iga, JSON.stringify(e), -1, 1) : this.storageService.remove(Iga, -1));
    }
  };
sxe.MINIMUM_WIDTH = 580, sxe.DEFAULT_WIDTH = 820, sxe.MAX_CONFIGURED_WIDTH = 1e3, sxe = re([C(1, kC), C(2, wt), C(3, Tn), C(4, _n), C(5, Co), C(6, w_m), C(7, qt)], sxe);
var xga = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._container = e, this._quickInputContainer = t, this._quickInputDragAreas = n, this._layoutService = r, this.configurationService = o, this.dndViewState = Qo(this, void 0), this._snapThreshold = 20, this._snapLineHorizontalRatio = .25, this._quickInputAlignmentContext = Rna.bindTo(s);
    const a = rQi(this.configurationService) === "custom";
    this._controlsOnLeft = a && DW === dS.Mac, this._controlsOnRight = a && (DW === dS.Windows || DW === dS.Linux), this._registerLayoutListener(), this.registerMouseListeners(), this.dndViewState.set({
      ...i,
      done: !0
    }, void 0);
  }
  reparentUI(e) {
    this._container = e;
  }
  layoutContainer(e = this._layoutService.activeContainerDimension) {
    const t = this.dndViewState.get(),
      n = this._quickInputContainer.getBoundingClientRect();
    if (t?.top && t?.left) {
      const i = Math.round(t.left * 100) / 100,
        r = e.width,
        s = n.width,
        o = i * r - s / 2;
      this._layout(t.top * e.height, o);
    }
  }
  setAlignment(e, t = !0) {
    e === "top" ? (this.dndViewState.set({
      top: this._getTopSnapValue() / this._container.clientHeight,
      left: (this._getCenterXSnapValue() + this._quickInputContainer.clientWidth / 2) / this._container.clientWidth,
      done: t
    }, void 0), this._quickInputAlignmentContext.set("top")) : e === "center" ? (this.dndViewState.set({
      top: this._getCenterYSnapValue() / this._container.clientHeight,
      left: (this._getCenterXSnapValue() + this._quickInputContainer.clientWidth / 2) / this._container.clientWidth,
      done: t
    }, void 0), this._quickInputAlignmentContext.set("center")) : (this.dndViewState.set({
      top: e.top,
      left: e.left,
      done: t
    }, void 0), this._quickInputAlignmentContext.set(void 0));
  }
  _registerLayoutListener() {
    this._register(It.filter(this._layoutService.onDidLayoutContainer, e => e.container === this._container)(e => this.layoutContainer(e.dimension)));
  }
  registerMouseListeners() {
    const e = this._quickInputContainer;
    this._register(j_n(e, t => {
      const n = new sb(Ii(e), t);
      n.detail === 2 && this._quickInputDragAreas.some(({
        node: i,
        includeChildren: r
      }) => r ? lw(n.target, i) : n.target === i) && this.dndViewState.set({
        top: void 0,
        left: void 0,
        done: !0
      }, void 0);
    })), this._register(G_n(e, t => {
      const n = Ii(this._layoutService.activeContainer),
        i = new sb(n, t);
      if (!this._quickInputDragAreas.some(({
        node: u,
        includeChildren: h
      }) => h ? lw(i.target, u) : i.target === u)) return;
      const r = this._quickInputContainer.getBoundingClientRect(),
        s = i.browserEvent.clientX - r.left,
        o = i.browserEvent.clientY - r.top;
      let a = !1;
      const c = X7c(n, u => {
          new sb(n, u).preventDefault(), a || (a = !0), this._layout(u.clientY - o, u.clientX - s);
        }),
        l = j_n(n, u => {
          if (a) {
            const h = this.dndViewState.get();
            this.dndViewState.set({
              top: h?.top,
              left: h?.left,
              done: !0
            }, void 0);
          }
          c.dispose(), l.dispose();
        });
    }));
  }
  _layout(e, t) {
    const n = this._getTopSnapValue(),
      i = this._getCenterYSnapValue(),
      r = this._getCenterXSnapValue();
    e = Math.max(0, Math.min(e, this._container.clientHeight - this._quickInputContainer.clientHeight)), e < this._layoutService.activeContainerOffset.top && (this._controlsOnLeft ? t = Math.max(t, 80 / aee(ua())) : this._controlsOnRight && (t = Math.min(t, this._container.clientWidth - this._quickInputContainer.clientWidth - 140 / aee(ua()))));
    const s = Math.abs(e - n) < this._snapThreshold;
    e = s ? n : e;
    const o = Math.abs(e - i) < this._snapThreshold;
    e = o ? i : e;
    const a = e / this._container.clientHeight;
    t = Math.max(0, Math.min(t, this._container.clientWidth - this._quickInputContainer.clientWidth));
    const c = Math.abs(t - r) < this._snapThreshold;
    t = c ? r : t;
    const l = this._container.clientWidth,
      u = this._quickInputContainer.clientWidth,
      p = (t + u / 2) / l;
    if (this.dndViewState.set({
      top: a,
      left: p,
      done: !1
    }, void 0), c) {
      if (s) {
        this._quickInputAlignmentContext.set("top");
        return;
      } else if (o) {
        this._quickInputAlignmentContext.set("center");
        return;
      }
    }
    this._quickInputAlignmentContext.set(void 0);
  }
  _getTopSnapValue() {
    return this._layoutService.activeContainerOffset.quickPickTop;
  }
  _getCenterYSnapValue() {
    return Math.round(this._container.clientHeight * this._snapLineHorizontalRatio);
  }
  _getCenterXSnapValue() {
    return Math.round(this._container.clientWidth / 2) - Math.round(this._quickInputContainer.clientWidth / 2);
  }
};
xga = re([C(4, kC), C(5, Tn), C(6, qt)], xga), wi(), xo(), Sn(), Jt();