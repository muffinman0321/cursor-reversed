var YHc = class extends eRe {
  constructor(t, e, n, i, r, s) {
    super(n), this.instantiationService = t, this.contextKeyService = e, this.layoutService = i, this.configurationService = r, this.commandService = s, this._onShow = this._register(new Ze()), this.onShow = this._onShow.event, this._onHide = this._register(new Ze()), this.onHide = this._onHide.event, this.contexts = new Map();
  }
  get backButton() {
    return this.controller.backButton;
  }
  get controller() {
    return this._controller || (this._controller = this._register(this.createController())), this._controller;
  }
  get hasController() {
    return !!this._controller;
  }
  get currentQuickInput() {
    return this.controller.currentQuickInput;
  }
  get quickAccess() {
    return this._quickAccess || (this._quickAccess = this._register(this.instantiationService.createInstance(LEi))), this._quickAccess;
  }
  createController(t = this.layoutService, e) {
    const n = {
        idPrefix: "quickInput_",
        container: t.activeContainer,
        ignoreFocusOut: () => !1,
        backKeybindingLabel: () => {},
        setContextKey: r => this.setContextKey(r),
        linkOpenerDelegate: r => {
          this.instantiationService.invokeFunction(s => {
            s.get(oc).open(r, {
              allowCommands: !0,
              fromUserGesture: !0
            });
          });
        },
        returnFocus: () => t.focus(),
        styles: this.computeStyles(),
        hoverDelegate: this._register(this.instantiationService.createInstance(YSs))
      },
      i = this._register(this.instantiationService.createInstance(x8e, {
        ...n,
        ...e
      }));
    return i.layout(t.activeContainerDimension, t.activeContainerOffset.quickPickTop), this._register(t.onDidLayoutActiveContainer(r => {
      Qr(t.activeContainer) === Qr(i.container) && i.layout(r, t.activeContainerOffset.quickPickTop);
    })), this._register(t.onDidChangeActiveContainer(() => {
      i.isVisible() || i.layout(t.activeContainerDimension, t.activeContainerOffset.quickPickTop);
    })), this._register(i.onShow(() => {
      this.resetContextKeys(), this._onShow.fire();
    })), this._register(i.onHide(() => {
      this.resetContextKeys(), this._onHide.fire();
    })), i;
  }
  setContextKey(t) {
    let e;
    t && (e = this.contexts.get(t), e || (e = new pn(t, !1).bindTo(this.contextKeyService), this.contexts.set(t, e))), !(e && e.get()) && (this.resetContextKeys(), e?.set(!0));
  }
  resetContextKeys() {
    this.contexts.forEach(t => {
      t.get() && t.reset();
    });
  }
  pick(t, e, n = Qs.None) {
    return this.controller.pick(t, e, n);
  }
  input(t = {}, e = Qs.None) {
    if (t.prompt?.startsWith(g4o) === !0) {
      const n = t.prompt.slice(g4o.length);
      return new Promise(i => {
        if (e.isCancellationRequested) {
          i(void 0);
          return;
        }
        this.commandService.executeCommand(sEd, n).then(r => {
          i(r);
        }).catch(r => {
          console.error(r), i(void 0);
        });
      });
    }
    return this.controller.input(t, e);
  }
  createQuickPick(t = {
    useSeparators: !1
  }) {
    return this.controller.createQuickPick(t);
  }
  createInputBox() {
    return this.controller.createInputBox();
  }
  createQuickWidget() {
    return this.controller.createQuickWidget();
  }
  focus() {
    this.controller.focus();
  }
  toggle() {
    this.controller.toggle();
  }
  navigate(t, e) {
    this.controller.navigate(t, e);
  }
  accept(t) {
    return this.controller.accept(t);
  }
  back() {
    return this.controller.back();
  }
  cancel() {
    return this.controller.cancel();
  }
  setAlignment(t) {
    this.controller.setAlignment(t);
  }
  toggleHover() {
    this.hasController && this.controller.toggleHover();
  }
  updateStyles() {
    this._controller instanceof x8e && this._controller.applyStyles(this.computeStyles());
  }
  computeStyles() {
    return {
      widget: {
        quickInputBackground: tl(lYo),
        quickInputForeground: tl(eeh),
        quickInputTitleBackground: tl(teh),
        widgetBorder: tl(Yyt),
        widgetShadow: tl(ZAe)
      },
      inputBox: gRe,
      toggle: CHe,
      countBadge: Pea,
      button: X1t,
      progressBar: Rbn,
      keybindingLabel: Hci,
      list: Y1t({
        listBackground: lYo,
        listFocusBackground: m_n,
        listFocusForeground: p_n,
        listInactiveFocusForeground: p_n,
        listInactiveSelectionIconForeground: Bxr,
        listInactiveFocusBackground: m_n,
        listFocusOutline: xk,
        listInactiveFocusOutline: xk
      }),
      pickerGroup: {
        pickerGroupBorder: tl(neh),
        pickerGroupForeground: tl(cYo)
      }
    };
  }
};
YHc = Ae([F(0, _n), F(1, Dr), F(2, Ul), F(3, WI), F(4, fi), F(5, sr)], YHc), Un(), Gu(), _Kt(), ds();
var GYs = class extends YHc {
  constructor(t, e, n, i, r, s, o) {
    super(e, i, r, s, t, o), this.keybindingService = n, this.inQuickInputContext = PCf.bindTo(this.contextKeyService), this.registerListeners();
  }
  registerListeners() {
    this._register(this.onShow(() => this.inQuickInputContext.set(!0))), this._register(this.onHide(() => this.inQuickInputContext.set(!1)));
  }
  createController() {
    return super.createController(this.layoutService, {
      ignoreFocusOut: () => !this.configurationService.getValue("workbench.quickOpen.closeOnFocusLost"),
      backKeybindingLabel: () => this.keybindingService.lookupKeybinding("workbench.action.quickInputBack")?.getLabel() || void 0
    });
  }
};
GYs = Ae([F(0, fi), F(1, _n), F(2, Nl), F(3, Dr), F(4, Ul), F(5, WI), F(6, sr)], GYs), Cn(Pl, GYs, 1), E(), Ve(), Lt(), ss(), ds(), _d(), Un(), Gs(), Gu(), er(), SMe(), qt(), au(), M0();
var UVi = " ",
  XHc = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this.activityService = t, this.storageService = e, this.dialogService = n, this.quickInputService = i, this._productService = r, this._authenticationService = s, this._authenticationUsageService = o, this._authenticationAccessService = a, this._signInRequestItems = new Map(), this._sessionAccessRequestItems = new Map(), this._accountBadgeDisposable = this._register(new ei()), this._onDidAccountPreferenceChange = this._register(new Ze()), this.onDidChangeAccountPreference = this._onDidAccountPreferenceChange.event, this._inheritAuthAccountPreferenceParentToChildren = this._productService.inheritAuthAccountPreference || {}, this._inheritAuthAccountPreferenceChildToParent = Object.entries(this._inheritAuthAccountPreferenceParentToChildren).reduce((l, [c, u]) => (u.forEach(d => {
        l[d] = c;
      }), l), {}), this.registerListeners();
    }
    registerListeners() {
      this._register(this._authenticationService.onDidChangeSessions(async t => {
        t.event.added?.length && (await this.updateNewSessionRequests(t.providerId, t.event.added)), t.event.removed?.length && (await this.updateAccessRequests(t.providerId, t.event.removed)), this.updateBadgeCount();
      })), this._register(this._authenticationService.onDidUnregisterAuthenticationProvider(t => {
        const e = this._sessionAccessRequestItems.get(t.id) || {};
        Object.keys(e).forEach(n => {
          this.removeAccessRequest(t.id, n);
        });
      }));
    }
    async updateNewSessionRequests(t, e) {
      const n = this._signInRequestItems.get(t);
      n && Object.keys(n).forEach(i => {
        e.some(r => r.scopes.slice().join(UVi) === i) && (n[i]?.disposables.forEach(s => s.dispose()), delete n[i], Object.keys(n).length === 0 ? this._signInRequestItems.delete(t) : this._signInRequestItems.set(t, n));
      });
    }
    async updateAccessRequests(t, e) {
      const n = this._sessionAccessRequestItems.get(t);
      n && Object.keys(n).forEach(i => {
        e.forEach(r => {
          const s = n[i].possibleSessions.findIndex(o => o.id === r.id);
          s && n[i].possibleSessions.splice(s, 1);
        }), n[i].possibleSessions.length || this.removeAccessRequest(t, i);
      });
    }
    updateBadgeCount() {
      this._accountBadgeDisposable.clear();
      let t = 0;
      if (this._signInRequestItems.forEach(e => {
        Object.keys(e).forEach(n => {
          t += e[n].requestingExtensionIds.length;
        });
      }), this._sessionAccessRequestItems.forEach(e => {
        t += Object.keys(e).length;
      }), t > 0) {
        const e = new g8e(t, () => D(12228, null));
        this._accountBadgeDisposable.value = this.activityService.showAccountsActivity({
          badge: e
        });
      }
    }
    removeAccessRequest(t, e) {
      const n = this._sessionAccessRequestItems.get(t) || {};
      n[e] && (Bc(n[e].disposables), delete n[e], this.updateBadgeCount());
    }
    updateAccountPreference(t, e, n) {
      const i = am.toKey(t),
        r = this._inheritAuthAccountPreferenceChildToParent[i] ?? i,
        s = this._getKey(r, e);
      this.storageService.store(s, n.label, 1, 1), this.storageService.store(s, n.label, -1, 1);
      const o = this._inheritAuthAccountPreferenceParentToChildren[r],
        a = o ? [r, ...o] : [r];
      this._onDidAccountPreferenceChange.fire({
        extensionIds: a,
        providerId: e
      });
    }
    getAccountPreference(t, e) {
      const n = am.toKey(t),
        i = this._getKey(this._inheritAuthAccountPreferenceChildToParent[n] ?? n, e);
      return this.storageService.get(i, 1) ?? this.storageService.get(i, -1);
    }
    removeAccountPreference(t, e) {
      const n = am.toKey(t),
        i = this._getKey(this._inheritAuthAccountPreferenceChildToParent[n] ?? n, e);
      this.storageService.remove(i, 1), this.storageService.remove(i, -1);
    }
    _getKey(t, e) {
      return `${t}-${e}`;
    }
    updateSessionPreference(t, e, n) {
      const r = `${am.toKey(e)}-${t}-${n.scopes.join(UVi)}`;
      this.storageService.store(r, n.id, 1, 1), this.storageService.store(r, n.id, -1, 1);
    }
    getSessionPreference(t, e, n) {
      const r = `${am.toKey(e)}-${t}-${n.join(UVi)}`;
      return this.storageService.get(r, 1) ?? this.storageService.get(r, -1);
    }
    removeSessionPreference(t, e, n) {
      const r = `${am.toKey(e)}-${t}-${n.join(UVi)}`;
      this.storageService.remove(r, 1), this.storageService.remove(r, -1);
    }
    _updateAccountAndSessionPreferences(t, e, n) {
      this.updateAccountPreference(e, t, n.account), this.updateSessionPreference(t, e, n);
    }
    async showGetSessionPrompt(t, e, n, i) {
      let r;
      (o => {
        o[o.Allow = 0] = "Allow", o[o.Deny = 1] = "Deny", o[o.Cancel = 2] = "Cancel";
      })(r || (r = {}));
      const {
        result: s
      } = await this.dialogService.prompt({
        type: ii.Info,
        message: D(12229, null, i, t.label, e),
        buttons: [{
          label: D(12230, null),
          run: () => 0
        }, {
          label: D(12231, null),
          run: () => 1
        }],
        cancelButton: {
          run: () => 2
        }
      });
      return s !== 2 && (this._authenticationAccessService.updateAllowedExtensions(t.id, e, [{
        id: n,
        name: i,
        allowed: s === 0
      }]), this.removeAccessRequest(t.id, n)), s === 0;
    }
    async selectSession(t, e, n, i, r) {
      const s = await this._authenticationService.getAccounts(t);
      if (!s.length) throw new Error("No accounts available");
      const o = new Pt(),
        a = o.add(this.quickInputService.createQuickPick());
      a.ignoreFocusOut = !0;
      const l = new Set(),
        c = r.filter(u => !l.has(u.account.label) && l.add(u.account.label)).map(u => ({
          label: u.account.label,
          session: u
        }));
      return s.forEach(u => {
        l.has(u.label) || c.push({
          label: u.label,
          account: u
        });
      }), c.push({
        label: D(12232, null)
      }), a.items = c, a.title = D(12233, null, n, this._authenticationService.getProvider(t).label), a.placeholder = D(12234, null, n), await new Promise((u, d) => {
        o.add(a.onDidAccept(async h => {
          a.dispose();
          let p = a.selectedItems[0].session;
          if (!p) {
            const g = a.selectedItems[0].account;
            try {
              p = await this._authenticationService.createSession(t, i, {
                account: g
              });
            } catch (_) {
              d(_);
              return;
            }
          }
          const f = p.account.label;
          this._authenticationAccessService.updateAllowedExtensions(t, f, [{
            id: e,
            name: n,
            allowed: !0
          }]), this._updateAccountAndSessionPreferences(t, e, p), this.removeAccessRequest(t, e), u(p);
        })), o.add(a.onDidHide(h => {
          a.selectedItems[0] || d("User did not consent to account access"), o.dispose();
        })), a.show();
      });
    }
    async completeSessionAccessRequest(t, e, n, i) {
      const s = (this._sessionAccessRequestItems.get(t.id) || {})[e];
      if (!s || !t) return;
      const o = s.possibleSessions;
      let a;
      if (t.supportsMultipleAccounts) try {
        a = await this.selectSession(t.id, e, n, i, o);
      } catch {} else (await this.showGetSessionPrompt(t, o[0].account.label, e, n)) && (a = o[0]);
      a && this._authenticationUsageService.addAccountUsage(t.id, a.account.label, a.scopes, e, n);
    }
    requestSessionAccess(t, e, n, i, r) {
      const s = this._sessionAccessRequestItems.get(t) || {};
      if (s[e]) return;
      const a = this._authenticationService.getProvider(t),
        l = Gi.appendMenuItem(Nt.AccountsContext, {
          group: "3_accessRequests",
          command: {
            id: `${t}${e}Access`,
            title: D(12235, null, a.label, n)
          }
        }),
        c = us.registerCommand({
          id: `${t}${e}Access`,
          handler: async u => {
            this.completeSessionAccessRequest(a, e, n, i);
          }
        });
      s[e] = {
        possibleSessions: r,
        disposables: [l, c]
      }, this._sessionAccessRequestItems.set(t, s), this.updateBadgeCount();
    }
    async requestNewSession(t, e, n, i) {
      this._authenticationService.isAuthenticationProviderRegistered(t) || (await new Promise((d, h) => {
        const p = this._authenticationService.onDidRegisterAuthenticationProvider(f => {
          f.id === t && (p.dispose(), d());
        });
      }));
      let r;
      try {
        r = this._authenticationService.getProvider(t);
      } catch {
        return;
      }
      const s = this._signInRequestItems.get(t),
        o = e.join(UVi);
      if (s && s[o] && s[o].requestingExtensionIds.includes(n)) return;
      const l = `${t}:${n}:signIn${Object.keys(s || []).length}`,
        c = Gi.appendMenuItem(Nt.AccountsContext, {
          group: "2_signInRequests",
          command: {
            id: l,
            title: D(12236, null, r.label, i)
          }
        }),
        u = us.registerCommand({
          id: l,
          handler: async d => {
            const p = await d.get(Ple).createSession(t, e);
            this._authenticationAccessService.updateAllowedExtensions(t, p.account.label, [{
              id: n,
              name: i,
              allowed: !0
            }]), this._updateAccountAndSessionPreferences(t, n, p);
          }
        });
      if (s) {
        const d = s[o] || {
          disposables: [],
          requestingExtensionIds: []
        };
        s[o] = {
          disposables: [...d.disposables, c, u],
          requestingExtensionIds: [...d.requestingExtensionIds, n]
        }, this._signInRequestItems.set(t, s);
      } else this._signInRequestItems.set(t, {
        [o]: {
          disposables: [c, u],
          requestingExtensionIds: [n]
        }
      });
      this.updateBadgeCount();
    }
  };
XHc = Ae([F(0, Ere), F(1, yi), F(2, ud), F(3, Pl), F(4, _c), F(5, Ple), F(6, esn), F(7, bUn)], XHc), Cn(igs, XHc, 1), E(), Un(), jl(), Ip(), f1(), wg(), kt(), E(), Ve(), qt(), qn(), nu(), Oa(), ur(), u2(), x0(), MY(), kc(), kt(), Coe(), Rk(), Lt(), Ri(), Cy(), gD(), Xn(), Eo();
var bQe = wi,
  QHc = class extends S4 {
    constructor(t, e, n, i, r, s) {
      super(), this._keybindingService = e, this._configurationService = n, this._openerService = i, this._instantiationService = r, this._accessibilityService = s, this._messageListeners = new Pt(), this._isDisposed = !1, this._forcePosition = !1, this._x = 0, this._y = 0, this._isLocked = !1, this._enableFocusTraps = !1, this._addedFocusTrap = !1, this._onDispose = this._register(new Ze()), this._onRequestLayout = this._register(new Ze()), this._linkHandler = t.linkHandler || (d => oPr(this._openerService, d, cO(t.content) ? t.content.isTrusted : void 0)), this._target = "targetElements" in t.target ? t.target : new nQE(t.target), this._hoverPointer = t.appearance?.showPointer ? bQe("div.workbench-hover-pointer") : void 0, this._hover = this._register(new O2r(!t.appearance?.skipFadeInAnimation)), this._hover.containerDomNode.classList.add("workbench-hover"), t.appearance?.compact && this._hover.containerDomNode.classList.add("workbench-hover", "compact"), t.additionalClasses && this._hover.containerDomNode.classList.add(...t.additionalClasses), t.position?.forcePosition && (this._forcePosition = !0), t.trapFocus && (this._enableFocusTraps = !0), this._hoverPosition = t.position?.hoverPosition === void 0 ? $u.ABOVE : ZR(t.position.hoverPosition) ? t.position.hoverPosition : $u.BELOW, this.onmousedown(this._hover.containerDomNode, d => d.stopPropagation()), this.onkeydown(this._hover.containerDomNode, d => {
        d.equals(Xe.Escape) && this.dispose();
      }), this._register(si(this._targetWindow, "blur", () => this.dispose()));
      const o = bQe("div.hover-row.markdown-hover"),
        a = bQe("div.hover-contents");
      if (typeof t.content == "string") a.textContent = t.content, a.style.whiteSpace = "pre-wrap";else if (Vc(t.content)) a.appendChild(t.content), a.classList.add("html-hover-contents");else {
        const d = t.content,
          h = this._instantiationService.createInstance(FY, {
            codeBlockFontFamily: this._configurationService.getValue("editor").fontFamily || W3.fontFamily
          }),
          {
            element: p,
            dispose: f
          } = h.render(d, {
            actionHandler: {
              callback: g => this._linkHandler(g),
              disposables: this._messageListeners
            },
            asyncRenderCallback: () => {
              a.classList.add("code-hover-contents"), this.layout(), this._onRequestLayout.fire();
            }
          });
        a.appendChild(p), this._register(On(f));
      }
      if (o.appendChild(a), this._hover.contentsDomNode.appendChild(o), t.actions && t.actions.length > 0) {
        const d = bQe("div.hover-row.status-bar"),
          h = bQe("div.actions");
        t.actions.forEach(p => {
          const f = this._keybindingService.lookupKeybinding(p.commandId),
            g = f ? f.getLabel() : null;
          this._register(_ea.render(h, {
            label: p.label,
            commandId: p.commandId,
            run: _ => {
              p.run(_), this.dispose();
            },
            iconClass: p.iconClass
          }, g));
        }), d.appendChild(h), this._hover.containerDomNode.appendChild(d);
      }
      this._hoverContainer = bQe("div.workbench-hover-container"), this._hoverPointer && this._hoverContainer.appendChild(this._hoverPointer), this._hoverContainer.appendChild(this._hover.containerDomNode);
      let l;
      if (t.actions && t.actions.length > 0 ? l = !1 : t.persistence?.hideOnHover === void 0 ? l = typeof t.content == "string" || cO(t.content) && !t.content.value.includes("](") && !t.content.value.includes("</a>") : l = t.persistence.hideOnHover, t.appearance?.showHoverHint) {
        const d = bQe("div.hover-row.status-bar"),
          h = bQe("div.info");
        h.textContent = D(200, null, vr ? "Option" : "Alt"), d.appendChild(h), this._hover.containerDomNode.appendChild(d);
      }
      const c = [...this._target.targetElements];
      l || c.push(this._hoverContainer);
      const u = this._register(new BTb(c));
      if (this._register(u.onMouseOut(() => {
        this._isLocked || this.dispose();
      })), l) {
        const d = [...this._target.targetElements, this._hoverContainer];
        this._lockMouseTracker = this._register(new BTb(d)), this._register(this._lockMouseTracker.onMouseOut(() => {
          this._isLocked || this.dispose();
        }));
      } else this._lockMouseTracker = u;
    }
    get _targetWindow() {
      return Qr(this._target.targetElements[0]);
    }
    get _targetDocumentElement() {
      return Qr(this._target.targetElements[0]).document.documentElement;
    }
    get _targetWorkbenchElement() {
      return Qr(this._target.targetElements[0]).document.body.getElementsByClassName("monaco-workbench")[0];
    }
    getEffectiveHorizontalBounds() {
      const t = {
        left: this._targetDocumentElement.clientLeft,
        right: this._targetDocumentElement.clientWidth
      };
      if (this._hoverContainer.closest(".cursor-solid-portal")) return t;
      const e = this._targetWorkbenchElement;
      if (!e) return t;
      const n = e.clientWidth;
      if (n <= 0) return t;
      const i = {
          left: e.offsetLeft,
          right: e.offsetLeft + n
        },
        r = {
          left: Math.max(t.left, i.left),
          right: Math.min(t.right, i.right)
        };
      return r.right <= r.left ? t : r;
    }
    get isDisposed() {
      return this._isDisposed;
    }
    get isMouseIn() {
      return this._lockMouseTracker.isMouseIn;
    }
    get domNode() {
      return this._hover.containerDomNode;
    }
    get onDispose() {
      return this._onDispose.event;
    }
    get onRequestLayout() {
      return this._onRequestLayout.event;
    }
    get anchor() {
      return this._hoverPosition === $u.BELOW ? h$c.BELOW : h$c.ABOVE;
    }
    get x() {
      return this._x;
    }
    get y() {
      return this._y;
    }
    get isLocked() {
      return this._isLocked;
    }
    set isLocked(t) {
      this._isLocked !== t && (this._isLocked = t, this._hoverContainer.classList.toggle("locked", this._isLocked));
    }
    addFocusTrap() {
      if (!this._enableFocusTraps || this._addedFocusTrap) return;
      this._addedFocusTrap = !0;
      const t = this._hover.containerDomNode,
        e = this.findLastFocusableChild(this._hover.containerDomNode);
      if (e) {
        const n = eHe(this._hoverContainer, bQe("div")),
          i = gr(this._hoverContainer, bQe("div"));
        n.tabIndex = 0, i.tabIndex = 0, this._register(si(i, "focus", r => {
          t.focus(), r.preventDefault();
        })), this._register(si(n, "focus", r => {
          e.focus(), r.preventDefault();
        }));
      }
    }
    findLastFocusableChild(t) {
      if (t.hasChildNodes()) for (let e = 0; e < t.childNodes.length; e++) {
        const n = t.childNodes.item(t.childNodes.length - e - 1);
        if (n.nodeType === n.ELEMENT_NODE) {
          const r = n;
          if (typeof r.tabIndex == "number" && r.tabIndex >= 0) return r;
        }
        const i = this.findLastFocusableChild(n);
        if (i) return i;
      }
    }
    render(t) {
      t.appendChild(this._hoverContainer);
      const n = this._hoverContainer.contains(this._hoverContainer.ownerDocument.activeElement) && rdh(this._configurationService.getValue("accessibility.verbosity.hover") === !0 && this._accessibilityService.isScreenReaderOptimized(), this._keybindingService.lookupKeybinding("editor.action.accessibleView")?.getAriaLabel());
      n && nhe(n), this.layout(), this.addFocusTrap();
    }
    layout() {
      this._hover.containerDomNode.classList.remove("right-aligned"), this._hover.contentsDomNode.style.maxHeight = "";
      const t = c => {
          const u = RIr(c),
            d = c.getBoundingClientRect();
          return {
            top: d.top * u,
            bottom: d.bottom * u,
            right: d.right * u,
            left: d.left * u
          };
        },
        e = this._target.targetElements.map(c => t(c)),
        {
          top: n,
          right: i,
          bottom: r,
          left: s
        } = e[0],
        o = i - s,
        a = r - n,
        l = {
          top: n,
          right: i,
          bottom: r,
          left: s,
          width: o,
          height: a,
          center: {
            x: s + o / 2,
            y: n + a / 2
          }
        };
      if (this.adjustHorizontalHoverPosition(l), this.adjustVerticalHoverPosition(l), this.adjustHoverMaxHeight(l), this._hoverContainer.style.padding = "", this._hoverContainer.style.margin = "", this._hoverPointer) {
        switch (this._hoverPosition) {
          case $u.RIGHT:
            l.left += 3, l.right += 3, this._hoverContainer.style.paddingLeft = "3px", this._hoverContainer.style.marginLeft = "-3px";
            break;
          case $u.LEFT:
            l.left -= 3, l.right -= 3, this._hoverContainer.style.paddingRight = "3px", this._hoverContainer.style.marginRight = "-3px";
            break;
          case $u.BELOW:
            l.top += 3, l.bottom += 3, this._hoverContainer.style.paddingTop = "3px", this._hoverContainer.style.marginTop = "-3px";
            break;
          case $u.ABOVE:
            l.top -= 3, l.bottom -= 3, this._hoverContainer.style.paddingBottom = "3px", this._hoverContainer.style.marginBottom = "-3px";
            break;
        }
        l.center.x = l.left + o / 2, l.center.y = l.top + a / 2;
      }
      this.computeXCordinate(l), this.computeYCordinate(l), this._hoverPointer && (this._hoverPointer.classList.remove("top"), this._hoverPointer.classList.remove("left"), this._hoverPointer.classList.remove("right"), this._hoverPointer.classList.remove("bottom"), this.setHoverPointerPosition(l)), this._hover.onContentsChanged();
    }
    computeXCordinate(t) {
      const e = this._hover.containerDomNode.clientWidth + 2,
        n = this.getEffectiveHorizontalBounds(),
        i = n.right,
        r = n.left;
      this._target.x !== void 0 ? this._x = this._target.x : this._hoverPosition === $u.RIGHT ? this._x = t.right : this._hoverPosition === $u.LEFT ? this._x = t.left - e : (this._hoverPointer ? this._x = t.center.x - this._hover.containerDomNode.clientWidth / 2 : this._x = t.left, this._x + e >= i && (this._hover.containerDomNode.classList.add("right-aligned"), this._x = Math.max(i - e - 2, r))), this._x < r && (this._x = t.left + 2);
    }
    computeYCordinate(t) {
      this._target.y !== void 0 ? this._y = this._target.y : this._hoverPosition === $u.ABOVE ? this._y = t.top : this._hoverPosition === $u.BELOW ? this._y = t.bottom - 2 : this._hoverPointer ? this._y = t.center.y + this._hover.containerDomNode.clientHeight / 2 : this._y = t.bottom, this._y > this._targetWindow.innerHeight && (this._y = t.bottom);
    }
    adjustHorizontalHoverPosition(t) {
      if (this._target.x !== void 0) return;
      const e = this._hoverPointer ? 3 : 0,
        n = this.getEffectiveHorizontalBounds(),
        i = n.right,
        r = n.left;
      if (this._forcePosition) {
        const s = e + 2;
        this._hoverPosition === $u.RIGHT ? this._hover.containerDomNode.style.maxWidth = `${i - t.right - s}px` : this._hoverPosition === $u.LEFT && (this._hover.containerDomNode.style.maxWidth = `${t.left - r - s}px`);
        return;
      }
      this._hoverPosition === $u.RIGHT ? i - t.right < this._hover.containerDomNode.clientWidth + e && (t.left - r >= this._hover.containerDomNode.clientWidth + e ? this._hoverPosition = $u.LEFT : this._hoverPosition = $u.BELOW) : this._hoverPosition === $u.LEFT && (t.left - r < this._hover.containerDomNode.clientWidth + e && (i - t.right >= this._hover.containerDomNode.clientWidth + e ? this._hoverPosition = $u.RIGHT : this._hoverPosition = $u.BELOW), t.left - this._hover.containerDomNode.clientWidth - e <= r && (this._hoverPosition = $u.RIGHT));
    }
    adjustVerticalHoverPosition(t) {
      if (this._target.y !== void 0 || this._forcePosition) return;
      const e = this._hoverPointer ? 3 : 0;
      this._hoverPosition === $u.ABOVE ? t.top - this._hover.containerDomNode.clientHeight - e < 0 && (this._hoverPosition = $u.BELOW) : this._hoverPosition === $u.BELOW && t.bottom + this._hover.containerDomNode.clientHeight + e > this._targetWindow.innerHeight && (this._hoverPosition = $u.ABOVE);
    }
    adjustHoverMaxHeight(t) {
      let e = this._targetWindow.innerHeight / 2;
      if (this._forcePosition) {
        const n = (this._hoverPointer ? 3 : 0) + 2;
        this._hoverPosition === $u.ABOVE ? e = Math.min(e, t.top - n) : this._hoverPosition === $u.BELOW && (e = Math.min(e, this._targetWindow.innerHeight - t.bottom - n));
      }
      if (this._hover.containerDomNode.style.maxHeight = `${e}px`, this._hover.contentsDomNode.clientHeight < this._hover.contentsDomNode.scrollHeight) {
        const n = `${this._hover.scrollbar.options.verticalScrollbarSize}px`;
        this._hover.contentsDomNode.style.paddingRight !== n && (this._hover.contentsDomNode.style.paddingRight = n);
      }
    }
    setHoverPointerPosition(t) {
      if (this._hoverPointer) switch (this._hoverPosition) {
        case $u.LEFT:
        case $u.RIGHT:
          {
            this._hoverPointer.classList.add(this._hoverPosition === $u.LEFT ? "right" : "left");
            const e = this._hover.containerDomNode.clientHeight;
            e > t.height ? this._hoverPointer.style.top = `${t.center.y - (this._y - e) - 3}px` : this._hoverPointer.style.top = `${Math.round(e / 2) - 3}px`;
            break;
          }
        case $u.ABOVE:
        case $u.BELOW:
          {
            this._hoverPointer.classList.add(this._hoverPosition === $u.ABOVE ? "bottom" : "top");
            const e = this._hover.containerDomNode.clientWidth;
            let n = Math.round(e / 2) - 3;
            const i = this._x + n;
            (i < t.left || i > t.right) && (n = t.center.x - this._x - 3), this._hoverPointer.style.left = `${n}px`;
            break;
          }
      }
    }
    focus() {
      this._hover.containerDomNode.focus();
    }
    hide() {
      this.dispose();
    }
    dispose() {
      this._isDisposed || (this._onDispose.fire(), this._target.dispose?.(), this._hoverContainer.remove(), this._messageListeners.dispose(), super.dispose()), this._isDisposed = !0;
    }
  };
QHc = Ae([F(1, Nl), F(2, fi), F(3, oc), F(4, _n), F(5, Q1)], QHc);
var BTb = class extends S4 {
    constructor(t, e = 200) {
      super(), this._elements = t, this._eventDebounceDelay = e, this._isMouseIn = !0, this._mouseTimer = this._register(new ei()), this._onMouseOut = this._register(new Ze());
      for (const n of this._elements) this.onmouseover(n, () => this._onTargetMouseOver()), this.onmouseleave(n, () => this._onTargetMouseLeave());
    }
    get onMouseOut() {
      return this._onMouseOut.event;
    }
    get isMouseIn() {
      return this._isMouseIn;
    }
    _onTargetMouseOver() {
      this._isMouseIn = !0, this._mouseTimer.clear();
    }
    _onTargetMouseLeave() {
      this._isMouseIn = !1, this._mouseTimer.value = new ZE(() => this._fireIfMouseOutside(), this._eventDebounceDelay);
    }
    _fireIfMouseOutside() {
      this._isMouseIn || this._onMouseOut.fire();
    }
  },
  nQE = class {
    constructor(t) {
      this._element = t, this.targetElements = [this._element];
    }
    dispose() {}
  };
Ve(), qn(), nu(), iT(), ur(), Cy(), ED(), Ns(), E(), Ve(), ED(), qn();
var qYs = class extends at {
  constructor(t) {
    super(), this.layoutService = t, this.contextView = this._register(new PVE(this.layoutService.mainContainer, OUn.ABSOLUTE)), this.layout(), this._register(t.onDidLayoutContainer(() => this.layout()));
  }
  showContextView(t, e, n) {
    let i;
    e ? e === this.layoutService.getContainer(Qr(e)) ? i = OUn.ABSOLUTE : n ? i = OUn.FIXED_SHADOW : i = OUn.FIXED : i = OUn.ABSOLUTE, this.contextView.setContainer(e ?? this.layoutService.activeContainer, i), this.contextView.show(t);
    const r = {
      close: () => {
        this.openContextView === r && this.hideContextView();
      }
    };
    return this.openContextView = r, r;
  }
  layout() {
    this.contextView.layout();
  }
  hideContextView(t) {
    this.contextView.hide(t), this.openContextView = void 0;
  }
};
qYs = Ae([F(0, WI)], qYs);
var iQE = class extends qYs {
  getContextViewElement() {
    return this.contextView.getViewElement();
  }
};
E(), qn(), E();
function rQE(t) {
  const e = t;
  return typeof e == "object" && "markdown" in e && "markdownNotSupportedFallback" in e;
}
x0(), fo(), Rk(), Eo(), Lt();
var sQE = class {
  constructor(t, e, n) {
    this.hoverDelegate = t, this.target = e, this.fadeInAnimation = n;
  }
  async update(t, e, n) {
    if (this._cancellationTokenSource && (this._cancellationTokenSource.dispose(!0), this._cancellationTokenSource = void 0), this.isDisposed) return;
    let i;
    if (Zo(t) || Vc(t) || t === void 0) i = t;else {
      this._cancellationTokenSource = new Al();
      const r = this._cancellationTokenSource.token;
      let s;
      if (rQE(t) ? z_t(t.markdown) ? s = t.markdown(r).then(o => o ?? t.markdownNotSupportedFallback) : s = t.markdown ?? t.markdownNotSupportedFallback : s = t.element(r), s instanceof Promise ? (this._hoverWidget || this.show(D(201, null), e, n), i = await s) : i = s, this.isDisposed || r.isCancellationRequested) return;
    }
    this.show(i, e, n);
  }
  show(t, e, n) {
    const i = this._hoverWidget;
    if (this.hasContent(t)) {
      const r = {
        content: t,
        target: this.target,
        actions: n?.actions,
        linkHandler: n?.linkHandler,
        trapFocus: n?.trapFocus,
        appearance: {
          showPointer: this.hoverDelegate.placement === "element",
          skipFadeInAnimation: !this.fadeInAnimation || !!i,
          showHoverHint: n?.appearance?.showHoverHint
        },
        position: {
          hoverPosition: $u.BELOW
        }
      };
      this._hoverWidget = this.hoverDelegate.showHover(r, e);
    }
    i?.dispose();
  }
  hasContent(t) {
    return t ? cO(t) ? !!t.value : !0 : !1;
  }
  get isDisposed() {
    return this._hoverWidget?.isDisposed;
  }
  dispose() {
    this._hoverWidget?.dispose(), this._cancellationTokenSource?.dispose(!0), this._cancellationTokenSource = void 0;
  }
};
Xn(), Eo(), Oa(), NT(), hf();