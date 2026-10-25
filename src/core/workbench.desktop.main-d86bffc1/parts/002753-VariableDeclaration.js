var Aga = class extends GW {
  constructor(e, t, n, i, r, s) {
    super(n), this.instantiationService = e, this.contextKeyService = t, this.layoutService = i, this.configurationService = r, this.commandService = s, this._onShow = this._register(new be()), this.onShow = this._onShow.event, this._onHide = this._register(new be()), this.onHide = this._onHide.event, this.contexts = new Map();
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
    return this._quickAccess || (this._quickAccess = this._register(this.instantiationService.createInstance(dBn))), this._quickAccess;
  }
  createController(e = this.layoutService, t) {
    const n = {
        idPrefix: "quickInput_",
        container: e.activeContainer,
        ignoreFocusOut: () => !1,
        backKeybindingLabel: () => {},
        setContextKey: r => this.setContextKey(r),
        linkOpenerDelegate: r => {
          this.instantiationService.invokeFunction(s => {
            s.get(zs).open(r, {
              allowCommands: !0,
              fromUserGesture: !0
            });
          });
        },
        returnFocus: () => e.focus(),
        styles: this.computeStyles(),
        hoverDelegate: this._register(this.instantiationService.createInstance(Mna))
      },
      i = this._register(this.instantiationService.createInstance(sxe, {
        ...n,
        ...t
      }));
    return i.layout(e.activeContainerDimension, e.activeContainerOffset.quickPickTop), this._register(e.onDidLayoutActiveContainer(r => {
      Ii(e.activeContainer) === Ii(i.container) && i.layout(r, e.activeContainerOffset.quickPickTop);
    })), this._register(e.onDidChangeActiveContainer(() => {
      i.isVisible() || i.layout(e.activeContainerDimension, e.activeContainerOffset.quickPickTop);
    })), this._register(i.onShow(() => {
      this.resetContextKeys(), this._onShow.fire();
    })), this._register(i.onHide(() => {
      this.resetContextKeys(), this._onHide.fire();
    })), i;
  }
  setContextKey(e) {
    let t;
    e && (t = this.contexts.get(e), t || (t = new Mt(e, !1).bindTo(this.contextKeyService), this.contexts.set(e, t))), !(t && t.get()) && (this.resetContextKeys(), t?.set(!0));
  }
  resetContextKeys() {
    this.contexts.forEach(e => {
      e.get() && e.reset();
    });
  }
  pick(e, t, n = ur.None) {
    return this.controller.pick(e, t, n);
  }
  input(e = {}, t = ur.None) {
    if (e.prompt?.startsWith(vis) === !0) {
      const n = e.prompt.slice(vis.length);
      return new Promise(i => {
        if (t.isCancellationRequested) {
          i(void 0);
          return;
        }
        this.commandService.executeCommand(W8c, n).then(r => {
          i(r);
        }).catch(r => {
          console.error(r), i(void 0);
        });
      });
    }
    return this.controller.input(e, t);
  }
  createQuickPick(e = {
    useSeparators: !1
  }) {
    return this.controller.createQuickPick(e);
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
  navigate(e, t) {
    this.controller.navigate(e, t);
  }
  accept(e) {
    return this.controller.accept(e);
  }
  back() {
    return this.controller.back();
  }
  cancel() {
    return this.controller.cancel();
  }
  setAlignment(e) {
    this.controller.setAlignment(e);
  }
  toggleHover() {
    this.hasController && this.controller.toggleHover();
  }
  updateStyles() {
    this._controller instanceof sxe && this._controller.applyStyles(this.computeStyles());
  }
  computeStyles() {
    return {
      widget: {
        quickInputBackground: Ps(uos),
        quickInputForeground: Ps(pjc),
        quickInputTitleBackground: Ps(mjc),
        widgetBorder: Ps(D9e),
        widgetShadow: Ps(ive)
      },
      inputBox: uN,
      toggle: C$,
      countBadge: kve,
      button: RI,
      progressBar: p0e,
      keybindingLabel: CXe,
      list: h0e({
        listBackground: uos,
        listFocusBackground: cBt,
        listFocusForeground: aBt,
        listInactiveFocusForeground: aBt,
        listInactiveSelectionIconForeground: Jki,
        listInactiveFocusBackground: cBt,
        listFocusOutline: qb,
        listInactiveFocusOutline: qb
      }),
      pickerGroup: {
        pickerGroupBorder: Ps(gjc),
        pickerGroupForeground: Ps(dos)
      }
    };
  }
};
Aga = re([C(0, wt), C(1, Tn), C(2, Gr), C(3, kC), C(4, qt), C(5, Wn)], Aga), Mn(), tc(), aEe(), wi();
var Rga = class extends Aga {
  constructor(e, t, n, i, r, s, o) {
    super(t, i, r, s, e, o), this.keybindingService = n, this.inQuickInputContext = LRh.bindTo(this.contextKeyService), this.registerListeners();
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
Rga = re([C(0, qt), C(1, wt), C(2, Yr), C(3, Tn), C(4, Gr), C(5, kC), C(6, Wn)], Rga), un(Vs, Rga, 1), I(), Mn(), mcr(), un(xUn, pcr, 0), I(), we(), ut(), ni(), wi(), jc(), Mn(), tr(), tc(), Vn(), vpe(), Ct(), Xa(), V_();
var gzn = " ",
  Mga = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this.activityService = e, this.storageService = t, this.dialogService = n, this.quickInputService = i, this._productService = r, this._authenticationService = s, this._authenticationUsageService = o, this._authenticationAccessService = a, this._signInRequestItems = new Map(), this._sessionAccessRequestItems = new Map(), this._accountBadgeDisposable = this._register(new on()), this._onDidAccountPreferenceChange = this._register(new be()), this.onDidChangeAccountPreference = this._onDidAccountPreferenceChange.event, this._inheritAuthAccountPreferenceParentToChildren = this._productService.inheritAuthAccountPreference || {}, this._inheritAuthAccountPreferenceChildToParent = Object.entries(this._inheritAuthAccountPreferenceParentToChildren).reduce((c, [l, u]) => (u.forEach(h => {
        c[h] = l;
      }), c), {}), this.registerListeners();
    }
    registerListeners() {
      this._register(this._authenticationService.onDidChangeSessions(async e => {
        e.event.added?.length && (await this.updateNewSessionRequests(e.providerId, e.event.added)), e.event.removed?.length && (await this.updateAccessRequests(e.providerId, e.event.removed)), this.updateBadgeCount();
      })), this._register(this._authenticationService.onDidUnregisterAuthenticationProvider(e => {
        const t = this._sessionAccessRequestItems.get(e.id) || {};
        Object.keys(t).forEach(n => {
          this.removeAccessRequest(e.id, n);
        });
      }));
    }
    async updateNewSessionRequests(e, t) {
      const n = this._signInRequestItems.get(e);
      n && Object.keys(n).forEach(i => {
        t.some(r => r.scopes.slice().join(gzn) === i) && (n[i]?.disposables.forEach(s => s.dispose()), delete n[i], Object.keys(n).length === 0 ? this._signInRequestItems.delete(e) : this._signInRequestItems.set(e, n));
      });
    }
    async updateAccessRequests(e, t) {
      const n = this._sessionAccessRequestItems.get(e);
      n && Object.keys(n).forEach(i => {
        t.forEach(r => {
          const s = n[i].possibleSessions.findIndex(o => o.id === r.id);
          s && n[i].possibleSessions.splice(s, 1);
        }), n[i].possibleSessions.length || this.removeAccessRequest(e, i);
      });
    }
    updateBadgeCount() {
      this._accountBadgeDisposable.clear();
      let e = 0;
      if (this._signInRequestItems.forEach(t => {
        Object.keys(t).forEach(n => {
          e += t[n].requestingExtensionIds.length;
        });
      }), this._sessionAccessRequestItems.forEach(t => {
        e += Object.keys(t).length;
      }), e > 0) {
        const t = new SQ(e, () => k(12228, null));
        this._accountBadgeDisposable.value = this.activityService.showAccountsActivity({
          badge: t
        });
      }
    }
    removeAccessRequest(e, t) {
      const n = this._sessionAccessRequestItems.get(e) || {};
      n[t] && (Oo(n[t].disposables), delete n[t], this.updateBadgeCount());
    }
    updateAccountPreference(e, t, n) {
      const i = Bu.toKey(e),
        r = this._inheritAuthAccountPreferenceChildToParent[i] ?? i,
        s = this._getKey(r, t);
      this.storageService.store(s, n.label, 1, 1), this.storageService.store(s, n.label, -1, 1);
      const o = this._inheritAuthAccountPreferenceParentToChildren[r],
        a = o ? [r, ...o] : [r];
      this._onDidAccountPreferenceChange.fire({
        extensionIds: a,
        providerId: t
      });
    }
    getAccountPreference(e, t) {
      const n = Bu.toKey(e),
        i = this._getKey(this._inheritAuthAccountPreferenceChildToParent[n] ?? n, t);
      return this.storageService.get(i, 1) ?? this.storageService.get(i, -1);
    }
    removeAccountPreference(e, t) {
      const n = Bu.toKey(e),
        i = this._getKey(this._inheritAuthAccountPreferenceChildToParent[n] ?? n, t);
      this.storageService.remove(i, 1), this.storageService.remove(i, -1);
    }
    _getKey(e, t) {
      return `${e}-${t}`;
    }
    updateSessionPreference(e, t, n) {
      const r = `${Bu.toKey(t)}-${e}-${n.scopes.join(gzn)}`;
      this.storageService.store(r, n.id, 1, 1), this.storageService.store(r, n.id, -1, 1);
    }
    getSessionPreference(e, t, n) {
      const r = `${Bu.toKey(t)}-${e}-${n.join(gzn)}`;
      return this.storageService.get(r, 1) ?? this.storageService.get(r, -1);
    }
    removeSessionPreference(e, t, n) {
      const r = `${Bu.toKey(t)}-${e}-${n.join(gzn)}`;
      this.storageService.remove(r, 1), this.storageService.remove(r, -1);
    }
    _updateAccountAndSessionPreferences(e, t, n) {
      this.updateAccountPreference(t, e, n.account), this.updateSessionPreference(e, t, n);
    }
    async showGetSessionPrompt(e, t, n, i) {
      let r;
      (o => {
        o[o.Allow = 0] = "Allow", o[o.Deny = 1] = "Deny", o[o.Cancel = 2] = "Cancel";
      })(r || (r = {}));
      const {
        result: s
      } = await this.dialogService.prompt({
        type: _i.Info,
        message: k(12229, null, i, e.label, t),
        buttons: [{
          label: k(12230, null),
          run: () => 0
        }, {
          label: k(12231, null),
          run: () => 1
        }],
        cancelButton: {
          run: () => 2
        }
      });
      return s !== 2 && (this._authenticationAccessService.updateAllowedExtensions(e.id, t, [{
        id: n,
        name: i,
        allowed: s === 0
      }]), this.removeAccessRequest(e.id, n)), s === 0;
    }
    async selectSession(e, t, n, i, r) {
      const s = await this._authenticationService.getAccounts(e);
      if (!s.length) throw new Error("No accounts available");
      const o = new We(),
        a = o.add(this.quickInputService.createQuickPick());
      a.ignoreFocusOut = !0;
      const c = new Set(),
        l = r.filter(u => !c.has(u.account.label) && c.add(u.account.label)).map(u => ({
          label: u.account.label,
          session: u
        }));
      return s.forEach(u => {
        c.has(u.label) || l.push({
          label: u.label,
          account: u
        });
      }), l.push({
        label: k(12232, null)
      }), a.items = l, a.title = k(12233, null, n, this._authenticationService.getProvider(e).label), a.placeholder = k(12234, null, n), await new Promise((u, h) => {
        o.add(a.onDidAccept(async p => {
          a.dispose();
          let g = a.selectedItems[0].session;
          if (!g) {
            const v = a.selectedItems[0].account;
            try {
              g = await this._authenticationService.createSession(e, i, {
                account: v
              });
            } catch (b) {
              h(b);
              return;
            }
          }
          const f = g.account.label;
          this._authenticationAccessService.updateAllowedExtensions(e, f, [{
            id: t,
            name: n,
            allowed: !0
          }]), this._updateAccountAndSessionPreferences(e, t, g), this.removeAccessRequest(e, t), u(g);
        })), o.add(a.onDidHide(p => {
          a.selectedItems[0] || h("User did not consent to account access"), o.dispose();
        })), a.show();
      });
    }
    async completeSessionAccessRequest(e, t, n, i) {
      const s = (this._sessionAccessRequestItems.get(e.id) || {})[t];
      if (!s || !e) return;
      const o = s.possibleSessions;
      let a;
      if (e.supportsMultipleAccounts) try {
        a = await this.selectSession(e.id, t, n, i, o);
      } catch {} else (await this.showGetSessionPrompt(e, o[0].account.label, t, n)) && (a = o[0]);
      a && this._authenticationUsageService.addAccountUsage(e.id, a.account.label, a.scopes, t, n);
    }
    requestSessionAccess(e, t, n, i, r) {
      const s = this._sessionAccessRequestItems.get(e) || {};
      if (s[t]) return;
      const a = this._authenticationService.getProvider(e),
        c = Fn.appendMenuItem(Le.AccountsContext, {
          group: "3_accessRequests",
          command: {
            id: `${e}${t}Access`,
            title: k(12235, null, a.label, n)
          }
        }),
        l = xi.registerCommand({
          id: `${e}${t}Access`,
          handler: async u => {
            this.completeSessionAccessRequest(a, t, n, i);
          }
        });
      s[t] = {
        possibleSessions: r,
        disposables: [c, l]
      }, this._sessionAccessRequestItems.set(e, s), this.updateBadgeCount();
    }
    async requestNewSession(e, t, n, i) {
      this._authenticationService.isAuthenticationProviderRegistered(e) || (await new Promise((h, p) => {
        const g = this._authenticationService.onDidRegisterAuthenticationProvider(f => {
          f.id === e && (g.dispose(), h());
        });
      }));
      let r;
      try {
        r = this._authenticationService.getProvider(e);
      } catch {
        return;
      }
      const s = this._signInRequestItems.get(e),
        o = t.join(gzn);
      if (s && s[o] && s[o].requestingExtensionIds.includes(n)) return;
      const c = `${e}:${n}:signIn${Object.keys(s || []).length}`,
        l = Fn.appendMenuItem(Le.AccountsContext, {
          group: "2_signInRequests",
          command: {
            id: c,
            title: k(12236, null, r.label, i)
          }
        }),
        u = xi.registerCommand({
          id: c,
          handler: async h => {
            const g = await h.get(Cz).createSession(e, t);
            this._authenticationAccessService.updateAllowedExtensions(e, g.account.label, [{
              id: n,
              name: i,
              allowed: !0
            }]), this._updateAccountAndSessionPreferences(e, n, g);
          }
        });
      if (s) {
        const h = s[o] || {
          disposables: [],
          requestingExtensionIds: []
        };
        s[o] = {
          disposables: [...h.disposables, l, u],
          requestingExtensionIds: [...h.requestingExtensionIds, n]
        }, this._signInRequestItems.set(e, s);
      } else this._signInRequestItems.set(e, {
        [o]: {
          disposables: [l, u],
          requestingExtensionIds: [n]
        }
      });
      this.updateBadgeCount();
    }
  };
Mga = re([C(0, MB), C(1, _n), C(2, Mc), C(3, Vs), C(4, Ko), C(5, Cz), C(6, Eot), C(7, kJt)], Mga), un(Kar, Mga, 1), I(), Mn(), us(), oc(), yu(), ka(), nt(), I(), we(), Ct(), Jt(), ao(), Hr(), Sn(), d1(), Rb(), QO(), lo(), nt(), P5(), kg(), ut(), qn(), Hp(), gS(), gn(), Ir();
var ZOe = ze,
  Dga = class extends mR {
    constructor(e, t, n, i, r, s) {
      super(), this._keybindingService = t, this._configurationService = n, this._openerService = i, this._instantiationService = r, this._accessibilityService = s, this._messageListeners = new We(), this._isDisposed = !1, this._forcePosition = !1, this._x = 0, this._y = 0, this._isLocked = !1, this._enableFocusTraps = !1, this._addedFocusTrap = !1, this._onDispose = this._register(new be()), this._onRequestLayout = this._register(new be()), this._linkHandler = e.linkHandler || (h => Z5t(this._openerService, h, JT(e.content) ? e.content.isTrusted : void 0)), this._target = "targetElements" in e.target ? e.target : new o5S(e.target), this._hoverPointer = e.appearance?.showPointer ? ZOe("div.workbench-hover-pointer") : void 0, this._hover = this._register(new g1i(!e.appearance?.skipFadeInAnimation)), this._hover.containerDomNode.classList.add("workbench-hover"), e.appearance?.compact && this._hover.containerDomNode.classList.add("workbench-hover", "compact"), e.additionalClasses && this._hover.containerDomNode.classList.add(...e.additionalClasses), e.position?.forcePosition && (this._forcePosition = !0), e.trapFocus && (this._enableFocusTraps = !0), this._hoverPosition = e.position?.hoverPosition === void 0 ? Al.ABOVE : R0(e.position.hoverPosition) ? e.position.hoverPosition : Al.BELOW, this.onmousedown(this._hover.containerDomNode, h => h.stopPropagation()), this.onkeydown(this._hover.containerDomNode, h => {
        h.equals(ve.Escape) && this.dispose();
      }), this._register(Yt(this._targetWindow, "blur", () => this.dispose()));
      const o = ZOe("div.hover-row.markdown-hover"),
        a = ZOe("div.hover-contents");
      if (typeof e.content == "string") a.textContent = e.content, a.style.whiteSpace = "pre-wrap";else if (cu(e.content)) a.appendChild(e.content), a.classList.add("html-hover-contents");else {
        const h = e.content,
          p = this._instantiationService.createInstance(b2, {
            codeBlockFontFamily: this._configurationService.getValue("editor").fontFamily || _A.fontFamily
          }),
          {
            element: g,
            dispose: f
          } = p.render(h, {
            actionHandler: {
              callback: v => this._linkHandler(v),
              disposables: this._messageListeners
            },
            asyncRenderCallback: () => {
              a.classList.add("code-hover-contents"), this.layout(), this._onRequestLayout.fire();
            }
          });
        a.appendChild(g), this._register(en(f));
      }
      if (o.appendChild(a), this._hover.contentsDomNode.appendChild(o), e.actions && e.actions.length > 0) {
        const h = ZOe("div.hover-row.status-bar"),
          p = ZOe("div.actions");
        e.actions.forEach(g => {
          const f = this._keybindingService.lookupKeybinding(g.commandId),
            v = f ? f.getLabel() : null;
          this._register(qds.render(p, {
            label: g.label,
            commandId: g.commandId,
            run: b => {
              g.run(b), this.dispose();
            },
            iconClass: g.iconClass
          }, v));
        }), h.appendChild(p), this._hover.containerDomNode.appendChild(h);
      }
      this._hoverContainer = ZOe("div.workbench-hover-container"), this._hoverPointer && this._hoverContainer.appendChild(this._hoverPointer), this._hoverContainer.appendChild(this._hover.containerDomNode);
      let c;
      if (e.actions && e.actions.length > 0 ? c = !1 : e.persistence?.hideOnHover === void 0 ? c = typeof e.content == "string" || JT(e.content) && !e.content.value.includes("](") && !e.content.value.includes("</a>") : c = e.persistence.hideOnHover, e.appearance?.showHoverHint) {
        const h = ZOe("div.hover-row.status-bar"),
          p = ZOe("div.info");
        p.textContent = k(200, null, Di ? "Option" : "Alt"), h.appendChild(p), this._hover.containerDomNode.appendChild(h);
      }
      const l = [...this._target.targetElements];
      c || l.push(this._hoverContainer);
      const u = this._register(new T_m(l));
      if (this._register(u.onMouseOut(() => {
        this._isLocked || this.dispose();
      })), c) {
        const h = [...this._target.targetElements, this._hoverContainer];
        this._lockMouseTracker = this._register(new T_m(h)), this._register(this._lockMouseTracker.onMouseOut(() => {
          this._isLocked || this.dispose();
        }));
      } else this._lockMouseTracker = u;
    }
    get _targetWindow() {
      return Ii(this._target.targetElements[0]);
    }
    get _targetDocumentElement() {
      return Ii(this._target.targetElements[0]).document.documentElement;
    }
    get _targetWorkbenchElement() {
      return Ii(this._target.targetElements[0]).document.body.getElementsByClassName("monaco-workbench")[0];
    }
    getEffectiveHorizontalBounds() {
      const e = {
        left: this._targetDocumentElement.clientLeft,
        right: this._targetDocumentElement.clientWidth
      };
      if (this._hoverContainer.closest(".cursor-solid-portal")) return e;
      const t = this._targetWorkbenchElement;
      if (!t) return e;
      const n = t.clientWidth;
      if (n <= 0) return e;
      const i = {
          left: t.offsetLeft,
          right: t.offsetLeft + n
        },
        r = {
          left: Math.max(e.left, i.left),
          right: Math.min(e.right, i.right)
        };
      return r.right <= r.left ? e : r;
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
      return this._hoverPosition === Al.BELOW ? Yta.BELOW : Yta.ABOVE;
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
    set isLocked(e) {
      this._isLocked !== e && (this._isLocked = e, this._hoverContainer.classList.toggle("locked", this._isLocked));
    }
    addFocusTrap() {
      if (!this._enableFocusTraps || this._addedFocusTrap) return;
      this._addedFocusTrap = !0;
      const e = this._hover.containerDomNode,
        t = this.findLastFocusableChild(this._hover.containerDomNode);
      if (t) {
        const n = BCe(this._hoverContainer, ZOe("div")),
          i = Ze(this._hoverContainer, ZOe("div"));
        n.tabIndex = 0, i.tabIndex = 0, this._register(Yt(i, "focus", r => {
          e.focus(), r.preventDefault();
        })), this._register(Yt(n, "focus", r => {
          t.focus(), r.preventDefault();
        }));
      }
    }
    findLastFocusableChild(e) {
      if (e.hasChildNodes()) for (let t = 0; t < e.childNodes.length; t++) {
        const n = e.childNodes.item(e.childNodes.length - t - 1);
        if (n.nodeType === n.ELEMENT_NODE) {
          const r = n;
          if (typeof r.tabIndex == "number" && r.tabIndex >= 0) return r;
        }
        const i = this.findLastFocusableChild(n);
        if (i) return i;
      }
    }
    render(e) {
      e.appendChild(this._hoverContainer);
      const n = this._hoverContainer.contains(this._hoverContainer.ownerDocument.activeElement) && qtl(this._configurationService.getValue("accessibility.verbosity.hover") === !0 && this._accessibilityService.isScreenReaderOptimized(), this._keybindingService.lookupKeybinding("editor.action.accessibleView")?.getAriaLabel());
      n && _x(n), this.layout(), this.addFocusTrap();
    }
    layout() {
      this._hover.containerDomNode.classList.remove("right-aligned"), this._hover.contentsDomNode.style.maxHeight = "";
      const e = l => {
          const u = NSi(l),
            h = l.getBoundingClientRect();
          return {
            top: h.top * u,
            bottom: h.bottom * u,
            right: h.right * u,
            left: h.left * u
          };
        },
        t = this._target.targetElements.map(l => e(l)),
        {
          top: n,
          right: i,
          bottom: r,
          left: s
        } = t[0],
        o = i - s,
        a = r - n,
        c = {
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
      if (this.adjustHorizontalHoverPosition(c), this.adjustVerticalHoverPosition(c), this.adjustHoverMaxHeight(c), this._hoverContainer.style.padding = "", this._hoverContainer.style.margin = "", this._hoverPointer) {
        switch (this._hoverPosition) {
          case Al.RIGHT:
            c.left += 3, c.right += 3, this._hoverContainer.style.paddingLeft = "3px", this._hoverContainer.style.marginLeft = "-3px";
            break;
          case Al.LEFT:
            c.left -= 3, c.right -= 3, this._hoverContainer.style.paddingRight = "3px", this._hoverContainer.style.marginRight = "-3px";
            break;
          case Al.BELOW:
            c.top += 3, c.bottom += 3, this._hoverContainer.style.paddingTop = "3px", this._hoverContainer.style.marginTop = "-3px";
            break;
          case Al.ABOVE:
            c.top -= 3, c.bottom -= 3, this._hoverContainer.style.paddingBottom = "3px", this._hoverContainer.style.marginBottom = "-3px";
            break;
        }
        c.center.x = c.left + o / 2, c.center.y = c.top + a / 2;
      }
      this.computeXCordinate(c), this.computeYCordinate(c), this._hoverPointer && (this._hoverPointer.classList.remove("top"), this._hoverPointer.classList.remove("left"), this._hoverPointer.classList.remove("right"), this._hoverPointer.classList.remove("bottom"), this.setHoverPointerPosition(c)), this._hover.onContentsChanged();
    }
    computeXCordinate(e) {
      const t = this._hover.containerDomNode.clientWidth + 2,
        n = this.getEffectiveHorizontalBounds(),
        i = n.right,
        r = n.left;
      this._target.x !== void 0 ? this._x = this._target.x : this._hoverPosition === Al.RIGHT ? this._x = e.right : this._hoverPosition === Al.LEFT ? this._x = e.left - t : (this._hoverPointer ? this._x = e.center.x - this._hover.containerDomNode.clientWidth / 2 : this._x = e.left, this._x + t >= i && (this._hover.containerDomNode.classList.add("right-aligned"), this._x = Math.max(i - t - 2, r))), this._x < r && (this._x = e.left + 2);
    }
    computeYCordinate(e) {
      this._target.y !== void 0 ? this._y = this._target.y : this._hoverPosition === Al.ABOVE ? this._y = e.top : this._hoverPosition === Al.BELOW ? this._y = e.bottom - 2 : this._hoverPointer ? this._y = e.center.y + this._hover.containerDomNode.clientHeight / 2 : this._y = e.bottom, this._y > this._targetWindow.innerHeight && (this._y = e.bottom);
    }
    adjustHorizontalHoverPosition(e) {
      if (this._target.x !== void 0) return;
      const t = this._hoverPointer ? 3 : 0,
        n = this.getEffectiveHorizontalBounds(),
        i = n.right,
        r = n.left;
      if (this._forcePosition) {
        const s = t + 2;
        this._hoverPosition === Al.RIGHT ? this._hover.containerDomNode.style.maxWidth = `${i - e.right - s}px` : this._hoverPosition === Al.LEFT && (this._hover.containerDomNode.style.maxWidth = `${e.left - r - s}px`);
        return;
      }
      this._hoverPosition === Al.RIGHT ? i - e.right < this._hover.containerDomNode.clientWidth + t && (e.left - r >= this._hover.containerDomNode.clientWidth + t ? this._hoverPosition = Al.LEFT : this._hoverPosition = Al.BELOW) : this._hoverPosition === Al.LEFT && (e.left - r < this._hover.containerDomNode.clientWidth + t && (i - e.right >= this._hover.containerDomNode.clientWidth + t ? this._hoverPosition = Al.RIGHT : this._hoverPosition = Al.BELOW), e.left - this._hover.containerDomNode.clientWidth - t <= r && (this._hoverPosition = Al.RIGHT));
    }
    adjustVerticalHoverPosition(e) {
      if (this._target.y !== void 0 || this._forcePosition) return;
      const t = this._hoverPointer ? 3 : 0;
      this._hoverPosition === Al.ABOVE ? e.top - this._hover.containerDomNode.clientHeight - t < 0 && (this._hoverPosition = Al.BELOW) : this._hoverPosition === Al.BELOW && e.bottom + this._hover.containerDomNode.clientHeight + t > this._targetWindow.innerHeight && (this._hoverPosition = Al.ABOVE);
    }
    adjustHoverMaxHeight(e) {
      let t = this._targetWindow.innerHeight / 2;
      if (this._forcePosition) {
        const n = (this._hoverPointer ? 3 : 0) + 2;
        this._hoverPosition === Al.ABOVE ? t = Math.min(t, e.top - n) : this._hoverPosition === Al.BELOW && (t = Math.min(t, this._targetWindow.innerHeight - e.bottom - n));
      }
      if (this._hover.containerDomNode.style.maxHeight = `${t}px`, this._hover.contentsDomNode.clientHeight < this._hover.contentsDomNode.scrollHeight) {
        const n = `${this._hover.scrollbar.options.verticalScrollbarSize}px`;
        this._hover.contentsDomNode.style.paddingRight !== n && (this._hover.contentsDomNode.style.paddingRight = n);
      }
    }
    setHoverPointerPosition(e) {
      if (this._hoverPointer) switch (this._hoverPosition) {
        case Al.LEFT:
        case Al.RIGHT:
          {
            this._hoverPointer.classList.add(this._hoverPosition === Al.LEFT ? "right" : "left");
            const t = this._hover.containerDomNode.clientHeight;
            t > e.height ? this._hoverPointer.style.top = `${e.center.y - (this._y - t) - 3}px` : this._hoverPointer.style.top = `${Math.round(t / 2) - 3}px`;
            break;
          }
        case Al.ABOVE:
        case Al.BELOW:
          {
            this._hoverPointer.classList.add(this._hoverPosition === Al.ABOVE ? "bottom" : "top");
            const t = this._hover.containerDomNode.clientWidth;
            let n = Math.round(t / 2) - 3;
            const i = this._x + n;
            (i < e.left || i > e.right) && (n = e.center.x - this._x - 3), this._hoverPointer.style.left = `${n}px`;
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
Dga = re([C(1, Yr), C(2, qt), C(3, zs), C(4, wt), C(5, Cm)], Dga);
var T_m = class extends mR {
    constructor(e, t = 200) {
      super(), this._elements = e, this._eventDebounceDelay = t, this._isMouseIn = !0, this._mouseTimer = this._register(new on()), this._onMouseOut = this._register(new be());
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
      this._isMouseIn = !1, this._mouseTimer.value = new IE(() => this._fireIfMouseOutside(), this._eventDebounceDelay);
    }
    _fireIfMouseOutside() {
      this._isMouseIn || this._onMouseOut.fire();
    }
  },
  o5S = class {
    constructor(e) {
      this._element = e, this.targetElements = [this._element];
    }
    dispose() {}
  };
we(), Jt(), ao(), jg(), Sn(), Hp(), DI(), ro(), I(), we(), DI(), Jt();
var H0r = class extends Ee {
  constructor(e) {
    super(), this.layoutService = e, this.contextView = this._register(new yAy(this.layoutService.mainContainer, HJt.ABSOLUTE)), this.layout(), this._register(e.onDidLayoutContainer(() => this.layout()));
  }
  showContextView(e, t, n) {
    let i;
    t ? t === this.layoutService.getContainer(Ii(t)) ? i = HJt.ABSOLUTE : n ? i = HJt.FIXED_SHADOW : i = HJt.FIXED : i = HJt.ABSOLUTE, this.contextView.setContainer(t ?? this.layoutService.activeContainer, i), this.contextView.show(e);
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
  hideContextView(e) {
    this.contextView.hide(e), this.openContextView = void 0;
  }
};
H0r = re([C(0, kC)], H0r);
var a5S = class extends H0r {
  getContextViewElement() {
    return this.contextView.getViewElement();
  }
};
I(), Jt(), Rb(), Lr(), kg(), Ir(), ut();
var c5S = class {
  constructor(e, t, n) {
    this.hoverDelegate = e, this.target = t, this.fadeInAnimation = n;
  }
  async update(e, t, n) {
    if (this._cancellationTokenSource && (this._cancellationTokenSource.dispose(!0), this._cancellationTokenSource = void 0), this.isDisposed) return;
    let i;
    if (ns(e) || cu(e) || e === void 0) i = e;else {
      this._cancellationTokenSource = new So();
      const r = this._cancellationTokenSource.token;
      let s;
      if (kfm(e) ? FKe(e.markdown) ? s = e.markdown(r).then(o => o ?? e.markdownNotSupportedFallback) : s = e.markdown ?? e.markdownNotSupportedFallback : s = e.element(r), s instanceof Promise ? (this._hoverWidget || this.show(k(201, null), t, n), i = await s) : i = s, this.isDisposed || r.isCancellationRequested) return;
    }
    this.show(i, t, n);
  }
  show(e, t, n) {
    const i = this._hoverWidget;
    if (this.hasContent(e)) {
      const r = {
        content: e,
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
          hoverPosition: Al.BELOW
        }
      };
      this._hoverWidget = this.hoverDelegate.showHover(r, t);
    }
    i?.dispose();
  }
  hasContent(e) {
    return e ? JT(e) ? !!e.value : !0 : !1;
  }
  get isDisposed() {
    return this._hoverWidget?.isDisposed;
  }
  dispose() {
    this._hoverWidget?.dispose(), this._cancellationTokenSource?.dispose(!0), this._cancellationTokenSource = void 0;
  }
};
gn(), Ir(), Hr(), ob(), wd();