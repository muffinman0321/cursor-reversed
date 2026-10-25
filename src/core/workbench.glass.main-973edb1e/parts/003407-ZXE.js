function ZXE(t, e, n = {}) {
  return n.withAltMod && e.push(dt.Alt + t), n.withCtrlMod && (e.push(BVi + t), n.withAltMod && e.push(dt.Alt + BVi + t)), n.withCmdMod && vr && (e.push(dt.CtrlCmd + t), n.withCtrlMod && e.push(dt.CtrlCmd + dt.WinCtrl + t), n.withAltMod && (e.push(dt.CtrlCmd + dt.Alt + t), n.withCtrlMod && e.push(dt.CtrlCmd + dt.Alt + dt.WinCtrl + t))), e;
}
function U1e(t, e) {
  return n => {
    const i = n.get(Pl).currentQuickInput;
    if (i) return e && i.quickNavigate ? i.focus(e) : i.focus(t);
  };
}
aue({
  id: "quickInput.pageNext",
  primary: Xe.PageDown,
  handler: U1e(Q0.NextPage)
}, {
  withAltMod: !0,
  withCtrlMod: !0,
  withCmdMod: !0
}), aue({
  id: "quickInput.pagePrevious",
  primary: Xe.PageUp,
  handler: U1e(Q0.PreviousPage)
}, {
  withAltMod: !0,
  withCtrlMod: !0,
  withCmdMod: !0
}), aue({
  id: "quickInput.first",
  primary: BVi + Xe.Home,
  handler: U1e(Q0.First)
}, {
  withAltMod: !0,
  withCmdMod: !0
}), aue({
  id: "quickInput.last",
  primary: BVi + Xe.End,
  handler: U1e(Q0.Last)
}, {
  withAltMod: !0,
  withCmdMod: !0
}), aue({
  id: "quickInput.next",
  primary: Xe.DownArrow,
  secondary: vr ? [dt.WinCtrl + Xe.KeyJ] : [],
  handler: U1e(Q0.Next)
}, {
  withCtrlMod: !0
}), aue({
  id: "quickInput.previous",
  primary: Xe.UpArrow,
  secondary: vr ? [dt.WinCtrl + Xe.KeyK] : [],
  handler: U1e(Q0.Previous)
}, {
  withCtrlMod: !0
});
var NTb = D(2201, null),
  LTb = D(2202, null);
vr ? (aue({
  id: "quickInput.nextSeparatorWithQuickAccessFallback",
  primary: dt.CtrlCmd + Xe.DownArrow,
  handler: U1e(Q0.NextSeparator, Q0.Next),
  metadata: {
    description: NTb
  }
}), aue({
  id: "quickInput.nextSeparator",
  primary: dt.CtrlCmd + dt.Alt + Xe.DownArrow,
  secondary: [dt.CtrlCmd + dt.WinCtrl + Xe.DownArrow],
  handler: U1e(Q0.NextSeparator)
}, {
  withCtrlMod: !0
}), aue({
  id: "quickInput.previousSeparatorWithQuickAccessFallback",
  primary: dt.CtrlCmd + Xe.UpArrow,
  handler: U1e(Q0.PreviousSeparator, Q0.Previous),
  metadata: {
    description: LTb
  }
}), aue({
  id: "quickInput.previousSeparator",
  primary: dt.CtrlCmd + dt.Alt + Xe.UpArrow,
  secondary: [dt.CtrlCmd + dt.WinCtrl + Xe.UpArrow],
  handler: U1e(Q0.PreviousSeparator)
}, {
  withCtrlMod: !0
})) : (aue({
  id: "quickInput.nextSeparatorWithQuickAccessFallback",
  primary: dt.Alt + Xe.DownArrow,
  handler: U1e(Q0.NextSeparator, Q0.Next),
  metadata: {
    description: NTb
  }
}), aue({
  id: "quickInput.nextSeparator",
  primary: dt.CtrlCmd + dt.Alt + Xe.DownArrow,
  handler: U1e(Q0.NextSeparator)
}), aue({
  id: "quickInput.previousSeparatorWithQuickAccessFallback",
  primary: dt.Alt + Xe.UpArrow,
  handler: U1e(Q0.PreviousSeparator, Q0.Previous),
  metadata: {
    description: LTb
  }
}), aue({
  id: "quickInput.previousSeparator",
  primary: dt.CtrlCmd + dt.Alt + Xe.UpArrow,
  handler: U1e(Q0.PreviousSeparator)
})), aue({
  id: "quickInput.acceptInBackground",
  when: ft.and(DTb.when, ft.or(uW.negate(), IRg)),
  primary: Xe.RightArrow,
  weight: 250,
  handler: t => {
    t.get(Pl).currentQuickInput?.accept(!0);
  }
}, {
  withAltMod: !0,
  withCtrlMod: !0,
  withCmdMod: !0
}), aue({
  id: "quickInput.toggleHover",
  primary: BVi | Xe.Space,
  handler: t => {
    t.get(Pl).toggleHover();
  }
}), E(), ut(), ut(), Cbe(), Ns(), E(), ut(), ut(), ut(), ut(), ut(), _i(), R_(), qn(), ba();
var JXE = Ct("<div>"),
  eQE = t => {
    const [e, n] = Yt(!1),
      [i, r] = Yt(null),
      [s, o] = Yt();
    jn(() => {
      const c = t.container,
        u = al(),
        d = () => {
          const p = bE().querySelector(".quick-input-widget");
          if (p) {
            const f = p.getBoundingClientRect(),
              g = u.innerWidth;
            r(f), o(c.getBoundingClientRect()), n(f.right + $Fo > g && !t.item.customPreview);
          } else {
            const f = c.getBoundingClientRect();
            r(f), o(f);
          }
        };
      d(), u.addEventListener("resize", d);
      const h = GAe(() => {
        setTimeout(d, 0);
      });
      Zn(() => {
        u.removeEventListener("resize", d), h.dispose();
      });
    });
    const a = vt(() => !!t.item && (t.item.cppReportEvent || t.item.customPreview));
    let l;
    return tu(() => {
      const c = t.item.customPreview;
      if (!c || !l) return;
      const u = c(t.item, l);
      Zn(() => u?.dispose());
    }), jn(() => {
      if (!l) return;
      const c = t.renderPreviewBox(l, t.item);
      Zn(() => c?.dispose());
    }), Ie(Bt, {
      get when() {
        return a();
      },
      get children() {
        var c = JXE(),
          u = l;
        return typeof u == "function" ? td(u, c) : l = c, Wn(d => Ka(c, {
          position: "fixed",
          ...(e() ? {
            ...(i() && {
              top: `${i().bottom + 5}px`,
              left: `${i().left}px`,
              width: `${i().width}px`,
              height: `min(32vh, ${HFo}px)`
            })
          } : {
            ...(s() && {
              left: `${s().right + 10}px`,
              top: `${s().top - (t.item.customPreview ? 0 : 11)}px`,
              height: `${HFo}px`,
              width: t.item.customPreview ? "fit-content" : `${$Fo}px`
            })
          }),
          "z-index": 1e3
        }, d)), c;
      }
    });
  };
function tQE(t, e, n, i) {
  const r = Ut.document.createElement("div");
  r.classList.add("quick-input-preview-box-content");
  const s = t;
  s.appendChild(r);
  const o = rrs(() => {
    const a = pV.get(Ut);
    return Ie(Rxn, {
      mount: a,
      get children() {
        return Ie(eQE, {
          item: e,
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
Ja(), Qc(), l2(), er(), ur(), Ri(), zB(), R_(), E(), kt();
var OTb = Qn("quickInputService2"),
  yfe = wi,
  VHc = "workbench.quickInput.viewState",
  FTb = "workbench.quickOpen.width",
  x8e = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this.options = t, this.layoutService = e, this.instantiationService = n, this.storageService = r, this.reactiveStorageService = s, this.quickInputService2 = o, this.configurationService = a, this.enabled = !0, this.onDidAcceptEmitter = this._register(new Ze()), this.onDidCustomEmitter = this._register(new Ze()), this.onDidTriggerButtonEmitter = this._register(new Ze()), this.keyMods = {
        ctrlCmd: !1,
        alt: !1,
        shift: !1
      }, this.controller = null, this.onShowEmitter = this._register(new Ze()), this.onShow = this.onShowEmitter.event, this.onHideEmitter = this._register(new Ze()), this.onHide = this.onHideEmitter.event, this._solidDisposable = this._register(new ei()), this.uiListeners = this._register(new Pt()), this.backButton = gQt, this.inQuickInputContext = kRg.bindTo(i), this.quickInputTypeContext = TRg.bindTo(i), this.endOfQuickInputBoxContext = ERg.bindTo(i), this.idPrefix = t.idPrefix, this._container = t.container, this.styles = t.styles, this._register(sn.runAndSubscribe(kW, ({
        window: l,
        disposables: c
      }) => this.registerKeyModsListeners(l, c), {
        window: Ut,
        disposables: this._store
      })), this._register(zXd(l => {
        this.ui && Qr(this.ui.container) === l && (this.reparentUI(this.layoutService.mainContainer), this.layout(this.layoutService.mainContainerDimension, this.layoutService.mainContainerOffset.quickPickTop));
      })), this._register(this.configurationService.onDidChangeConfiguration(l => {
        l.affectsConfiguration(FTb) && this.updateLayout();
      })), this.viewState = this.loadViewState();
    }
    get currentQuickInput() {
      return this.controller ?? void 0;
    }
    get container() {
      return this._container;
    }
    registerKeyModsListeners(t, e) {
      const n = i => {
        this.keyMods.ctrlCmd = i.ctrlKey || i.metaKey, this.keyMods.alt = i.altKey, this.keyMods.shift = i.shiftKey;
      };
      for (const i of [Mr.KEY_DOWN, Mr.KEY_UP, Mr.MOUSE_DOWN]) e.add(si(t, i, n, !0));
    }
    showPreview(t) {
      const e = this.getUI().list.getItemElement(t);
      e && (this._solidDisposable.value = tQE(e, t, this.reactiveStorageService, this.quickInputService2.renderPreviewBox.bind(this.quickInputService2)));
    }
    hidePreview() {
      this._solidDisposable.clear();
    }
    getUI(t) {
      if (this.ui) return t && Qr(this._container) !== Qr(this.layoutService.activeContainer) && (this.reparentUI(this.layoutService.activeContainer), this.layout(this.layoutService.activeContainerDimension, this.layoutService.activeContainerOffset.quickPickTop)), this.ui;
      this.uiListeners.clear();
      const e = gr(this._container, yfe(".quick-input-widget.show-file-icons"));
      e.tabIndex = -1, e.style.display = "none";
      const n = mP(e),
        i = gr(e, yfe(".quick-input-titlebar")),
        r = this._register(new cR(i, {
          hoverDelegate: this.options.hoverDelegate
        }));
      r.domNode.classList.add("quick-input-left-action-bar");
      const s = gr(i, yfe(".quick-input-title")),
        o = this._register(new cR(i, {
          hoverDelegate: this.options.hoverDelegate
        }));
      o.domNode.classList.add("quick-input-right-action-bar");
      const a = gr(e, yfe(".quick-input-header")),
        l = gr(a, yfe("input.quick-input-check-all"));
      l.type = "checkbox", l.setAttribute("aria-label", D(2203, null)), this._register(X0(l, Mr.CHANGE, j => {
        const $ = l.checked;
        O.setAllVisibleChecked($);
      })), this.uiListeners.add(si(l, Mr.CLICK, j => {
        (j.x || j.y) && p.setFocus();
      }));
      const c = gr(a, yfe(".quick-input-description")),
        u = gr(a, yfe(".quick-input-and-message")),
        d = gr(u, yfe(".quick-input-filter")),
        h = this._register(new cR(d, {
          hoverDelegate: this.options.hoverDelegate
        }));
      h.domNode.classList.add("quick-input-left-action-bar-input"), h.domNode.style.display = "none";
      const p = this._register(new VXE(d, this.styles.inputBox, this.styles.toggle));
      p.setAttribute("aria-describedby", `${this.idPrefix}message`);
      const f = gr(d, yfe(".quick-input-visible-count"));
      f.setAttribute("aria-live", "polite"), f.setAttribute("aria-atomic", "true");
      const g = this._register(new eMr(f, {
          countFormat: D(2204, null)
        }, this.styles.countBadge)),
        _ = gr(d, yfe(".quick-input-count"));
      _.setAttribute("aria-live", "polite");
      const b = this._register(new eMr(_, {
          countFormat: D(2205, null)
        }, this.styles.countBadge)),
        y = this._register(new cR(a, {
          hoverDelegate: this.options.hoverDelegate
        }));
      y.domNode.classList.add("quick-input-inline-action-bar");
      const S = gr(a, yfe(".quick-input-action")),
        k = this._register(new yRe(S, this.styles.button));
      k.label = D(2206, null), this.uiListeners.add(k.onDidClick(j => {
        this.onDidAcceptEmitter.fire();
      }));
      const w = gr(a, yfe(".quick-input-action")),
        T = this._register(new yRe(w, {
          ...this.styles.button,
          supportIcons: !0
        }));
      T.label = D(2207, null), this.uiListeners.add(T.onDidClick(j => {
        this.onDidCustomEmitter.fire();
      }));
      const I = gr(u, yfe(`#${this.idPrefix}message.quick-input-message`)),
        A = this._register(new yXt(e, this.styles.progressBar));
      A.getContainer().classList.add("quick-input-progress");
      const P = gr(e, yfe(".quick-input-html-widget"));
      P.tabIndex = -1;
      const M = gr(e, yfe(".quick-input-description")),
        N = this.idPrefix + "list",
        O = this._register(this.instantiationService.createInstance(oue, e, this.options.hoverDelegate, this.options.linkOpenerDelegate, N));
      p.setAttribute("aria-controls", N), this.uiListeners.add(O.onDidChangeFocus(() => {
        p.setAttribute("aria-activedescendant", O.getActiveDescendant() ?? "");
      })), this._register(O.onChangedAllVisibleChecked(j => {
        l.checked = j;
      })), this._register(O.onChangedVisibleCount(j => {
        g.setCount(j);
      })), this._register(O.onChangedCheckedCount(j => {
        b.setCount(j);
      })), this._register(O.onLeave(() => {
        setTimeout(() => {
          this.controller && (p.setFocus(), this.controller instanceof a3n && this.controller.canSelectMany && O.clearFocus());
        }, 0);
      }));
      const U = U3(e);
      return this._register(U), this.uiListeners.add(si(e, Mr.FOCUS, j => {
        const $ = this.getUI();
        if (iI(j.relatedTarget, $.inputContainer)) {
          const H = $.inputBox.isSelectionAtEnd();
          this.endOfQuickInputBoxContext.get() !== H && this.endOfQuickInputBoxContext.set(H);
        }
        iI(j.relatedTarget, $.container) || (this.inQuickInputContext.set(!0), this.previousFocusElement = Vc(j.relatedTarget) ? j.relatedTarget : void 0);
      }, !0)), this.uiListeners.add(U.onDidBlur(() => {
        !this.getUI().ignoreFocusOut && !this.options.ignoreFocusOut() && this.hide(Az.Blur), this.inQuickInputContext.set(!1), this.endOfQuickInputBoxContext.set(!1), this.previousFocusElement = void 0;
      })), this._register(p.onKeyDown(j => {
        const $ = this.getUI().inputBox.isSelectionAtEnd();
        this.endOfQuickInputBoxContext.get() !== $ && this.endOfQuickInputBoxContext.set($), p.removeAttribute("aria-activedescendant");
      })), this.uiListeners.add(si(e, Mr.FOCUS, j => {
        p.setFocus();
      })), this._register(X0(e, Mr.KEY_DOWN, j => {
        if (!iI(j.target, P)) switch (j.keyCode) {
          case Xe.Enter:
            Md.stop(j, !0), this.enabled && this.onDidAcceptEmitter.fire();
            break;
          case Xe.Escape:
            Md.stop(j, !0), this.hide(Az.Gesture);
            break;
          case Xe.Tab:
            if (!j.altKey && !j.ctrlKey && !j.metaKey) {
              const $ = [".quick-input-list .monaco-action-bar .always-visible", ".quick-input-list-entry:hover .monaco-action-bar", ".monaco-list-row.focused .monaco-action-bar"];
              if (e.classList.contains("show-checkboxes") ? $.push("input") : $.push("input[type=text]"), this.getUI().list.displayed && $.push(".monaco-list"), this.getUI().message && $.push(".quick-input-message a"), this.getUI().widget) {
                if (iI(j.target, this.getUI().widget)) break;
                $.push(".quick-input-html-widget");
              }
              const H = e.querySelectorAll($.join(", "));
              !j.shiftKey && iI(j.target, H[H.length - 1]) && (Md.stop(j, !0), H[0].focus()), j.shiftKey && iI(j.target, H[0]) && (Md.stop(j, !0), H[H.length - 1].focus());
            }
            break;
        }
      })), this.dndController = this._register(this.instantiationService.createInstance(KHc, this._container, e, [{
        node: i,
        includeChildren: !0
      }, {
        node: a,
        includeChildren: !1
      }], this.viewState)), this._register(eh(j => {
        const $ = this.dndController?.dndViewState.read(j);
        $ && ($.top !== void 0 && $.left !== void 0 ? this.viewState = {
          ...this.viewState,
          top: $.top,
          left: $.left
        } : this.viewState = void 0, this.updateLayout(), $.done && this.saveViewState(this.viewState));
      })), this.ui = {
        container: e,
        styleSheet: n,
        leftActionBar: r,
        titleBar: i,
        title: s,
        description1: M,
        description2: c,
        widget: P,
        rightActionBar: o,
        inlineActionBar: y,
        inputLeftActionBar: h,
        checkAll: l,
        inputContainer: u,
        filterContainer: d,
        inputBox: p,
        visibleCountContainer: f,
        visibleCount: g,
        countContainer: _,
        count: b,
        okContainer: S,
        ok: k,
        message: I,
        customButtonContainer: w,
        customButton: T,
        list: O,
        progressBar: A,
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
    reparentUI(t) {
      this.ui && (this._container = t, gr(this._container, this.ui.container), this.dndController?.reparentUI(this._container));
    }
    pick(t, e = {}, n = Qs.None) {
      return new Promise((i, r) => {
        let s = u => {
          s = i, e.onKeyMods?.(o.keyMods), i(u);
        };
        if (n.isCancellationRequested) {
          s(void 0);
          return;
        }
        const o = this.createQuickPick({
          useSeparators: !0
        });
        let a;
        const l = {
          iconClass: gQt.iconClass,
          tooltip: gQt.tooltip,
          location: Dbn.Input
        };
        e.goBack && (o.buttons = [l, ...o.buttons]);
        const c = [o, o.onDidAccept(() => {
          if (o.canSelectMany) s(o.selectedItems.slice()), o.hide();else {
            const u = o.activeItems[0];
            u && (s(u), o.hide());
          }
        }), o.onDidChangeActive(u => {
          const d = u[0];
          d && e.onDidFocus && e.onDidFocus(d);
        }), o.onDidChangeSelection(u => {
          if (!o.canSelectMany) {
            const d = u[0];
            d && (s(d), o.hide());
          }
        }), o.onDidTriggerItemButton(u => e.onDidTriggerItemButton && e.onDidTriggerItemButton({
          ...u,
          removeItem: () => {
            const d = o.items.indexOf(u.item);
            if (d !== -1) {
              const h = o.items.slice(),
                p = h.splice(d, 1),
                f = o.activeItems.filter(_ => _ !== p[0]),
                g = o.keepScrollPosition;
              o.keepScrollPosition = !0, o.items = h, f && (o.activeItems = f), o.keepScrollPosition = g;
            }
          }
        })), o.onDidTriggerSeparatorButton(u => e.onDidTriggerSeparatorButton?.(u)), o.onDidChangeValue(u => {
          a && !u && (o.activeItems.length !== 1 || o.activeItems[0] !== a) && (o.activeItems = [a]);
        }), n.onCancellationRequested(() => {
          o.hide();
        }), o.onDidHide(() => {
          Bc(c), s(void 0);
        }), ...(e.goBack ? [o.onKeyDown(u => {
          o.value === "" && u.code === "Backspace" && (o.hide(), e.goBack?.());
        }), o.onDidTriggerButton(u => {
          (u === l || u.iconClass === l.iconClass) && (o.hide(), e.goBack?.());
        })] : [])];
        o.title = e.title, e.value && (o.value = e.value), o.canSelectMany = !!e.canPickMany, o.placeholder = e.placeHolder, o.ignoreFocusOut = !!e.ignoreFocusLost, o.matchOnDescription = !!e.matchOnDescription, o.matchOnDetail = !!e.matchOnDetail, o.matchOnLabel = e.matchOnLabel === void 0 || e.matchOnLabel, o.sortByLabel = e.sortByLabel ?? !0, o.quickNavigate = e.quickNavigate, o.hideInput = !!e.hideInput, o.contextKey = e.contextKey, o.busy = !0, Promise.all([t, e.activeItem]).then(([u, d]) => {
          a = d, o.busy = !1, o.items = u, o.canSelectMany && (o.selectedItems = u.filter(h => h.type !== "separator" && h.picked)), a && (o.activeItems = [a]);
        }), o.show(), Promise.resolve(t).then(void 0, u => {
          r(u), o.hide();
        });
      });
    }
    setValidationOnInput(t, e) {
      e && Zo(e) ? (t.severity = Wa.Error, t.validationMessage = e) : e && !Zo(e) ? (t.severity = e.severity, t.validationMessage = e.content) : (t.severity = Wa.Ignore, t.validationMessage = void 0);
    }
    input(t = {}, e = Qs.None) {
      return new Promise(n => {
        if (e.isCancellationRequested) {
          n(void 0);
          return;
        }
        const i = this.createInputBox(),
          r = t.validateInput || (() => Promise.resolve(void 0)),
          s = sn.debounce(i.onDidChangeValue, (c, u) => u, 100);
        let o = t.value || "",
          a = Promise.resolve(r(o));
        const l = [i, s(c => {
          c !== o && (a = Promise.resolve(r(c)), o = c), a.then(u => {
            c === o && this.setValidationOnInput(i, u);
          });
        }), i.onDidAccept(() => {
          const c = i.value;
          c !== o && (a = Promise.resolve(r(c)), o = c), a.then(u => {
            !u || !Zo(u) && u.severity !== Wa.Error ? (n(c), i.hide()) : c === o && this.setValidationOnInput(i, u);
          });
        }), e.onCancellationRequested(() => {
          i.hide();
        }), i.onDidHide(() => {
          Bc(l), n(void 0);
        })];
        i.title = t.title, i.value = t.value || "", i.valueSelection = t.valueSelection, i.prompt = t.prompt, i.placeholder = t.placeHolder, i.password = !!t.password, i.ignoreFocusOut = !!t.ignoreFocusLost, i.show();
      });
    }
    createQuickPick(t = {
      useSeparators: !1
    }) {
      const e = this.getUI(!0),
        n = new a3n(e);
      return this._register(n.onDidChangeActive(i => {
        this.hidePreview();
        const r = i[0];
        r && (r.cppReportEvent || r.customPreview) && this.showPreview(r);
      })), this._register(n.onDidHide(() => {
        this.hidePreview();
      })), this._register(e.list.onDidHoverItem(i => {
        this.hidePreview(), i && i.customPreview && this.showPreview(i);
      })), n;
    }
    createInputBox() {
      const t = this.getUI(!0);
      return new xRg(t);
    }
    setAlignment(t) {
      this.dndController?.setAlignment(t);
    }
    createQuickWidget() {
      const t = this.getUI(!0);
      return new ARg(t);
    }
    show(t) {
      const e = this.getUI(!0);
      this.onShowEmitter.fire();
      const n = this.controller;
      this.controller = t, n?.didHide(), this.setEnabled(!0), e.leftActionBar.clear(), e.title.textContent = "", e.description1.textContent = "", e.description2.textContent = "", yE(e.widget), e.rightActionBar.clear(), e.inlineActionBar.clear(), e.inputLeftActionBar.clear(), e.inputLeftActionBar.domNode.style.display = "none", e.checkAll.checked = !1, e.inputBox.placeholder = "", e.inputBox.password = !1, e.inputBox.showDecoration(Wa.Ignore), e.visibleCount.setCount(0), e.count.setCount(0), yE(e.message), e.progressBar.stop(), e.list.setElements([]), e.list.matchOnDescription = !1, e.list.matchOnDetail = !1, e.list.matchOnLabel = !0, e.list.sortByLabel = !0, e.ignoreFocusOut = !1, e.inputBox.toggles = void 0;
      const i = this.options.backKeybindingLabel();
      gQt.tooltip = i ? D(2208, null, i) : D(2209, null), e.container.style.display = "", this.updateLayout(), this.dndController?.layoutContainer(), e.inputBox.setFocus(), this.quickInputTypeContext.set(t.type);
    }
    isVisible() {
      return !!this.ui && this.ui.container.style.display !== "none";
    }
    setVisibilities(t) {
      const e = this.getUI();
      e.title.style.display = t.title ? "" : "none", e.description1.style.display = t.description && (t.inputBox || t.checkAll) ? "" : "none", e.description2.style.display = t.description && !(t.inputBox || t.checkAll) ? "" : "none", e.checkAll.style.display = t.checkAll ? "" : "none", e.inputContainer.style.display = t.inputBox ? "" : "none", e.filterContainer.style.display = t.inputBox ? "" : "none", e.visibleCountContainer.style.display = t.visibleCount ? "" : "none", e.countContainer.style.display = t.count ? "" : "none", e.okContainer.style.display = t.ok ? "" : "none", e.customButtonContainer.style.display = t.customButton ? "" : "none", e.message.style.display = t.message ? "" : "none", e.progressBar.getContainer().style.display = t.progressBar ? "" : "none", e.inputLeftActionBar.domNode.style.display = t.inputLeftActionBar ? "" : "none", e.list.displayed = !!t.list, e.container.classList.toggle("show-checkboxes", !!t.checkBox), e.container.classList.toggle("hidden-input", !t.inputBox && !t.description), this.updateLayout();
    }
    setEnabled(t) {
      if (t !== this.enabled) {
        this.enabled = t;
        for (const e of this.getUI().leftActionBar.viewItems) e.action.enabled = t;
        for (const e of this.getUI().rightActionBar.viewItems) e.action.enabled = t;
        this.getUI().checkAll.disabled = !t, this.getUI().inputBox.enabled = t, this.getUI().ok.enabled = t, this.getUI().list.enabled = t;
      }
    }
    hide(t) {
      this.hidePreview();
      const e = this.controller;
      if (!e) return;
      e.willHide(t);
      const n = this.ui?.container,
        i = n && !ooe(n);
      if (this.controller = null, this.onHideEmitter.fire(), n && (n.style.display = "none"), !i) {
        let r = this.previousFocusElement;
        for (; r && !r.offsetParent;) r = r.parentElement ?? void 0;
        r?.offsetParent ? (r.focus(), this.previousFocusElement = void 0) : this.options.returnFocus();
      }
      e.didHide(t);
    }
    focus() {
      if (this.isVisible()) {
        const t = this.getUI();
        t.inputBox.enabled ? t.inputBox.setFocus() : t.list.domFocus();
      }
    }
    toggle() {
      this.isVisible() && this.controller instanceof a3n && this.controller.canSelectMany && this.getUI().list.toggleCheckbox();
    }
    toggleHover() {
      this.isVisible() && this.controller instanceof a3n && this.getUI().list.toggleHover();
    }
    navigate(t, e) {
      this.isVisible() && this.getUI().list.displayed && (this.getUI().list.focus(t ? Q0.Next : Q0.Previous), e && this.controller instanceof a3n && (this.controller.quickNavigate = e));
    }
    async accept(t = {
      alt: !1,
      ctrlCmd: !1,
      shift: !1
    }) {
      this.keyMods.alt = t.alt, this.keyMods.ctrlCmd = t.ctrlCmd, this.keyMods.shift = t.shift, this.onDidAcceptEmitter.fire();
    }
    async back() {
      this.onDidTriggerButtonEmitter.fire(this.backButton);
    }
    async cancel() {
      this.hide();
    }
    layout(t, e) {
      this.dimension = t, this.titleBarOffset = e, this.updateLayout();
    }
    updateLayout() {
      if (this.ui && this.isVisible()) {
        const t = this.ui.container.style,
          e = this.getConfiguredWidth(),
          n = Math.min(this.dimension.width * .62, e);
        t.setProperty("width", `${n}px`, "important");
        const i = this.viewState?.top ? Math.round(this.dimension.height * this.viewState.top) : this.titleBarOffset,
          r = Math.max(i ?? 0, this.titleBarOffset ?? 0);
        t.top = `${r}px`, t.left = `${Math.round(this.dimension.width * (this.viewState?.left ?? .5) - n / 2)}px`, this.ui.inputBox.layout(), this.ui.list.layout(this.dimension && this.dimension.height * .4);
      }
    }
    getConfiguredWidth() {
      const t = this.configurationService.inspect(FTb);
      return t.applicationValue !== void 0 || t.userValue !== void 0 || t.userLocalValue !== void 0 || t.userRemoteValue !== void 0 || t.workspaceValue !== void 0 || t.workspaceFolderValue !== void 0 || t.memoryValue !== void 0 ? this.clampConfiguredWidth(t.value) : x8e.DEFAULT_WIDTH;
    }
    clampConfiguredWidth(t) {
      return typeof t == "number" && Number.isFinite(t) ? Math.min(Math.max(t, x8e.MINIMUM_WIDTH), x8e.MAX_CONFIGURED_WIDTH) : x8e.DEFAULT_WIDTH;
    }
    applyStyles(t) {
      this.styles = t, this.updateStyles();
    }
    updateStyles() {
      if (this.ui) {
        const {
          quickInputTitleBackground: t,
          quickInputBackground: e,
          quickInputForeground: n,
          widgetBorder: i,
          widgetShadow: r
        } = this.styles.widget;
        this.ui.titleBar.style.backgroundColor = t ?? "", this.ui.container.style.backgroundColor = e ?? "", this.ui.container.style.color = n ?? "", this.ui.container.style.border = i ? `1px solid ${i}` : "", this.ui.container.style.boxShadow = r ? `0 0 8px 2px ${r}` : "", this.ui.list.style(this.styles.list);
        const s = [];
        this.styles.pickerGroup.pickerGroupBorder && s.push(`.quick-input-list .quick-input-list-entry { border-top-color:  ${this.styles.pickerGroup.pickerGroupBorder}; }`), this.styles.pickerGroup.pickerGroupForeground && s.push(`.quick-input-list .quick-input-list-separator { color:  ${this.styles.pickerGroup.pickerGroupForeground}; }`), this.styles.pickerGroup.pickerGroupForeground && s.push(".quick-input-list .quick-input-list-separator-as-item { color: var(--vscode-descriptionForeground); }"), (this.styles.keybindingLabel.keybindingLabelBackground || this.styles.keybindingLabel.keybindingLabelBorder || this.styles.keybindingLabel.keybindingLabelBottomBorder || this.styles.keybindingLabel.keybindingLabelShadow || this.styles.keybindingLabel.keybindingLabelForeground) && (s.push(".quick-input-list .monaco-keybinding > .monaco-keybinding-key {"), this.styles.keybindingLabel.keybindingLabelBackground && s.push(`background-color: ${this.styles.keybindingLabel.keybindingLabelBackground};`), this.styles.keybindingLabel.keybindingLabelBorder && s.push(`border-color: ${this.styles.keybindingLabel.keybindingLabelBorder};`), this.styles.keybindingLabel.keybindingLabelBottomBorder && s.push(`border-bottom-color: ${this.styles.keybindingLabel.keybindingLabelBottomBorder};`), this.styles.keybindingLabel.keybindingLabelShadow && s.push(`box-shadow: inset 0 -1px 0 ${this.styles.keybindingLabel.keybindingLabelShadow};`), this.styles.keybindingLabel.keybindingLabelForeground && s.push(`color: ${this.styles.keybindingLabel.keybindingLabelForeground};`), s.push("}"));
        const o = s.join(`
`);
        o !== this.ui.styleSheet.textContent && (this.ui.styleSheet.textContent = o);
      }
    }
    loadViewState() {
      try {
        const t = JSON.parse(this.storageService.get(VHc, -1, "{}"));
        if (t.top !== void 0 || t.left !== void 0) return t;
      } catch {}
    }
    saveViewState(t) {
      this.layoutService.activeContainer === this.layoutService.mainContainer && (t !== void 0 ? this.storageService.store(VHc, JSON.stringify(t), -1, 1) : this.storageService.remove(VHc, -1));
    }
  };
x8e.MINIMUM_WIDTH = 580, x8e.DEFAULT_WIDTH = 820, x8e.MAX_CONFIGURED_WIDTH = 1e3, x8e = Ae([F(1, WI), F(2, _n), F(3, Dr), F(4, yi), F(5, ia), F(6, OTb), F(7, fi)], x8e);
var KHc = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._container = t, this._quickInputContainer = e, this._quickInputDragAreas = n, this._layoutService = r, this.configurationService = o, this.dndViewState = Sc(this, void 0), this._snapThreshold = 20, this._snapLineHorizontalRatio = .25, this._quickInputAlignmentContext = KSs.bindTo(s);
    const a = pss(this.configurationService) === "custom";
    this._controlsOnLeft = a && ove === EC.Mac, this._controlsOnRight = a && (ove === EC.Windows || ove === EC.Linux), this._registerLayoutListener(), this.registerMouseListeners(), this.dndViewState.set({
      ...i,
      done: !0
    }, void 0);
  }
  reparentUI(t) {
    this._container = t;
  }
  layoutContainer(t = this._layoutService.activeContainerDimension) {
    const e = this.dndViewState.get(),
      n = this._quickInputContainer.getBoundingClientRect();
    if (e?.top && e?.left) {
      const i = Math.round(e.left * 100) / 100,
        r = t.width,
        s = n.width,
        o = i * r - s / 2;
      this._layout(e.top * t.height, o);
    }
  }
  setAlignment(t, e = !0) {
    t === "top" ? (this.dndViewState.set({
      top: this._getTopSnapValue() / this._container.clientHeight,
      left: (this._getCenterXSnapValue() + this._quickInputContainer.clientWidth / 2) / this._container.clientWidth,
      done: e
    }, void 0), this._quickInputAlignmentContext.set("top")) : t === "center" ? (this.dndViewState.set({
      top: this._getCenterYSnapValue() / this._container.clientHeight,
      left: (this._getCenterXSnapValue() + this._quickInputContainer.clientWidth / 2) / this._container.clientWidth,
      done: e
    }, void 0), this._quickInputAlignmentContext.set("center")) : (this.dndViewState.set({
      top: t.top,
      left: t.left,
      done: e
    }, void 0), this._quickInputAlignmentContext.set(void 0));
  }
  _registerLayoutListener() {
    this._register(sn.filter(this._layoutService.onDidLayoutContainer, t => t.container === this._container)(t => this.layoutContainer(t.dimension)));
  }
  registerMouseListeners() {
    const t = this._quickInputContainer;
    this._register(EXd(t, e => {
      const n = new rT(Qr(t), e);
      n.detail === 2 && this._quickInputDragAreas.some(({
        node: i,
        includeChildren: r
      }) => r ? iI(n.target, i) : n.target === i) && this.dndViewState.set({
        top: void 0,
        left: void 0,
        done: !0
      }, void 0);
    })), this._register(AIr(t, e => {
      const n = Qr(this._layoutService.activeContainer),
        i = new rT(n, e);
      if (!this._quickInputDragAreas.some(({
        node: u,
        includeChildren: d
      }) => d ? iI(i.target, u) : i.target === u)) return;
      const r = this._quickInputContainer.getBoundingClientRect(),
        s = i.browserEvent.clientX - r.left,
        o = i.browserEvent.clientY - r.top;
      let a = !1;
      const l = Ol1(n, u => {
          new rT(n, u).preventDefault(), a || (a = !0), this._layout(u.clientY - o, u.clientX - s);
        }),
        c = EXd(n, u => {
          if (a) {
            const d = this.dndViewState.get();
            this.dndViewState.set({
              top: d?.top,
              left: d?.left,
              done: !0
            }, void 0);
          }
          l.dispose(), c.dispose();
        });
    }));
  }
  _layout(t, e) {
    const n = this._getTopSnapValue(),
      i = this._getCenterYSnapValue(),
      r = this._getCenterXSnapValue();
    t = Math.max(0, Math.min(t, this._container.clientHeight - this._quickInputContainer.clientHeight)), t < this._layoutService.activeContainerOffset.top && (this._controlsOnLeft ? e = Math.max(e, 80 / E8(al())) : this._controlsOnRight && (e = Math.min(e, this._container.clientWidth - this._quickInputContainer.clientWidth - 140 / E8(al()))));
    const s = Math.abs(t - n) < this._snapThreshold;
    t = s ? n : t;
    const o = Math.abs(t - i) < this._snapThreshold;
    t = o ? i : t;
    const a = t / this._container.clientHeight;
    e = Math.max(0, Math.min(e, this._container.clientWidth - this._quickInputContainer.clientWidth));
    const l = Math.abs(e - r) < this._snapThreshold;
    e = l ? r : e;
    const c = this._container.clientWidth,
      u = this._quickInputContainer.clientWidth,
      h = (e + u / 2) / c;
    if (this.dndViewState.set({
      top: a,
      left: h,
      done: !1
    }, void 0), l) {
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
KHc = Ae([F(4, WI), F(5, Dr), F(6, fi)], KHc), ds(), ba(), ur(), qn();