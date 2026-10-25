var Zta = class u8a extends Ee {
  constructor(t, n) {
    super(), this.container = null, this.useFixedPosition = !1, this.useShadowDOM = !1, this.delegate = null, this.toDisposeOnClean = this._register(new on()), this.toDisposeOnSetContainer = this._register(new on()), this.shadowRoot = null, this.shadowRootHostElement = null, this.view = ze(".context-view"), xp(this.view), this.setContainer(t, n), this._register(en(() => this.setContainer(null, 1)));
  }
  setContainer(t, n) {
    this.useFixedPosition = n !== 1;
    const i = this.useShadowDOM;
    if (this.useShadowDOM = n === 3, !(t === this.container && i === this.useShadowDOM) && (this.container && (this.toDisposeOnSetContainer.clear(), this.view.remove(), this.shadowRoot && (this.shadowRoot = null, this.shadowRootHostElement?.remove(), this.shadowRootHostElement = null), this.container = null), t)) {
      if (this.container = t, this.useShadowDOM) {
        this.shadowRootHostElement = ze(".shadow-root-host"), this.container.appendChild(this.shadowRootHostElement), this.shadowRoot = this.shadowRootHostElement.attachShadow({
          mode: "open"
        });
        const s = document.createElement("style");
        s.textContent = SAy, this.shadowRoot.appendChild(s), this.shadowRoot.appendChild(this.view), this.shadowRoot.appendChild(ze("slot"));
      } else this.container.appendChild(this.view);
      const r = new We();
      u8a.BUBBLE_UP_EVENTS.forEach(s => {
        r.add(Xp(this.container, s, o => {
          this.onDOMEvent(o, !1);
        }));
      }), u8a.BUBBLE_DOWN_EVENTS.forEach(s => {
        r.add(Xp(this.container, s, o => {
          this.onDOMEvent(o, !0);
        }, !0));
      }), this.toDisposeOnSetContainer.value = r;
    }
  }
  show(t) {
    this.isVisible() && this.hide(), Hd(this.view), this.view.className = "context-view monaco-component", this.view.style.top = "0px", this.view.style.left = "0px", this.view.style.zIndex = `${2575 + (t.layer ?? 0)}`, this.view.style.position = this.useFixedPosition ? "fixed" : "absolute", Jg(this.view), this.toDisposeOnClean.value = t.render(this.view) || void 0, this.delegate = t, this.doLayout(), this.delegate.focus?.();
  }
  getViewElement() {
    return this.view;
  }
  layout() {
    if (this.isVisible()) {
      if (this.delegate.canRelayout === !1 && !(tN && l$.pointerEvents)) {
        this.hide();
        return;
      }
      this.delegate?.layout?.(), this.doLayout();
    }
  }
  doLayout() {
    if (!this.isVisible()) return;
    const t = this.delegate.getAnchor();
    let n;
    if (cu(t)) {
      const p = Nk(t),
        g = NSi(t);
      n = {
        top: p.top * g,
        left: p.left * g,
        width: p.width * g,
        height: p.height * g
      };
    } else nGp(t) ? n = {
      top: t.y,
      left: t.x,
      width: t.width || 1,
      height: t.height || 2
    } : n = {
      top: t.posy,
      left: t.posx,
      width: 2,
      height: 2
    };
    const i = $P(this.view),
      r = uee(this.view),
      s = this.delegate.anchorPosition ?? 0,
      o = this.delegate.anchorAlignment ?? 0,
      a = this.delegate.anchorAxisAlignment ?? 0;
    let c, l;
    const u = ua();
    if (a === 0) {
      const p = {
          offset: n.top - u.pageYOffset,
          size: n.height,
          position: s === 0 ? 0 : 1
        },
        g = {
          offset: n.left,
          size: n.width,
          position: o === 0 ? 0 : 1,
          mode: 1
        };
      c = WJt(u.innerHeight, r, p) + u.pageYOffset, k$.intersects({
        start: c,
        end: c + r
      }, {
        start: p.offset,
        end: p.offset + p.size
      }) && (g.mode = 0), l = WJt(u.innerWidth, i, g);
    } else {
      const p = {
          offset: n.left,
          size: n.width,
          position: o === 0 ? 0 : 1
        },
        g = {
          offset: n.top,
          size: n.height,
          position: s === 0 ? 0 : 1,
          mode: 1
        };
      l = WJt(u.innerWidth, i, p), k$.intersects({
        start: l,
        end: l + i
      }, {
        start: p.offset,
        end: p.offset + p.size
      }) && (g.mode = 0), c = WJt(u.innerHeight, r, g) + u.pageYOffset;
    }
    this.view.classList.remove("top", "bottom", "left", "right"), this.view.classList.add(s === 0 ? "bottom" : "top"), this.view.classList.add(o === 0 ? "left" : "right"), this.view.classList.toggle("fixed", this.useFixedPosition);
    const h = Nk(this.container);
    this.view.style.top = `${c - (this.useFixedPosition ? Nk(this.view).top : h.top)}px`, this.view.style.left = `${l - (this.useFixedPosition ? Nk(this.view).left : h.left)}px`, this.view.style.width = "initial";
  }
  hide(t) {
    const n = this.delegate;
    this.delegate = null, n?.onHide && n.onHide(t), this.toDisposeOnClean.clear(), xp(this.view);
  }
  isVisible() {
    return !!this.delegate;
  }
  onDOMEvent(t, n) {
    this.delegate && (this.delegate.onDOMEvent ? this.delegate.onDOMEvent(t, Ii(t).document.activeElement) : n && !lw(t.target, this.container) && this.hide());
  }
  dispose() {
    this.hide(), super.dispose();
  }
};
Zta.BUBBLE_UP_EVENTS = ["click", "keydown", "focus", "blur"], Zta.BUBBLE_DOWN_EVENTS = ["click"];
var yAy = Zta,
  SAy = `
	:host {
		all: initial; /* 1st rule so subsequent properties are reset. */
	}

	.codicon[class*='codicon-'] {
		font: normal normal normal 16px/1 codicon;
		display: inline-block;
		text-decoration: none;
		text-rendering: auto;
		text-align: center;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
		user-select: none;
		-webkit-user-select: none;
		-ms-user-select: none;
	}

	:host {
		font-family: -apple-system, BlinkMacSystemFont, "Segoe WPC", "Segoe UI", "HelveticaNeue-Light", system-ui, "Ubuntu", "Droid Sans", sans-serif;
	}

	:host-context(.mac) { font-family: -apple-system, BlinkMacSystemFont, sans-serif; }
	:host-context(.mac:lang(zh-Hans)) { font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif; }
	:host-context(.mac:lang(zh-Hant)) { font-family: -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif; }
	:host-context(.mac:lang(ja)) { font-family: -apple-system, BlinkMacSystemFont, "Hiragino Kaku Gothic Pro", sans-serif; }
	:host-context(.mac:lang(ko)) { font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Nanum Gothic", "AppleGothic", sans-serif; }

	:host-context(.windows) { font-family: "Segoe WPC", "Segoe UI", sans-serif; }
	:host-context(.windows:lang(zh-Hans)) { font-family: "Segoe WPC", "Segoe UI", "Microsoft YaHei", sans-serif; }
	:host-context(.windows:lang(zh-Hant)) { font-family: "Segoe WPC", "Segoe UI", "Microsoft Jhenghei", sans-serif; }
	:host-context(.windows:lang(ja)) { font-family: "Segoe WPC", "Segoe UI", "Yu Gothic UI", "Meiryo UI", sans-serif; }
	:host-context(.windows:lang(ko)) { font-family: "Segoe WPC", "Segoe UI", "Malgun Gothic", "Dotom", sans-serif; }

	:host-context(.linux) { font-family: system-ui, "Ubuntu", "Droid Sans", sans-serif; }
	:host-context(.linux:lang(zh-Hans)) { font-family: system-ui, "Ubuntu", "Droid Sans", "Source Han Sans SC", "Source Han Sans CN", "Source Han Sans", sans-serif; }
	:host-context(.linux:lang(zh-Hant)) { font-family: system-ui, "Ubuntu", "Droid Sans", "Source Han Sans TC", "Source Han Sans TW", "Source Han Sans", sans-serif; }
	:host-context(.linux:lang(ja)) { font-family: system-ui, "Ubuntu", "Droid Sans", "Source Han Sans J", "Source Han Sans JP", "Source Han Sans", sans-serif; }
	:host-context(.linux:lang(ko)) { font-family: system-ui, "Ubuntu", "Droid Sans", "Source Han Sans K", "Source Han Sans JR", "Source Han Sans", "UnDotum", "FBaekmuk Gulim", sans-serif; }
`;
I(), ut(), Jt(), eF(), zo(), Qt(), OE();
var iGp = class ZQm extends dr {
  constructor(t, n) {
    super(ZQm.ID, n || k(5225, null), "toggle-reactions", !0), this._menuActions = [], this.toggleDropdownMenu = t;
  }
  run() {
    return this.toggleDropdownMenu(), Promise.resolve(!0);
  }
  get menuActions() {
    return this._menuActions;
  }
  set menuActions(t) {
    this._menuActions = t;
  }
};
iGp.ID = "toolbar.toggle.pickReactions";
var $Gn = iGp,
  kAy = class extends TM {
    constructor(e) {
      super(null, e, {});
    }
    updateLabel() {
      if (!this.label) return;
      const e = this.action;
      if (e.class && this.label.classList.add(e.class), e.icon) {
        const t = Ze(this.label, ze(".reaction-icon")),
          n = Ae.revive(e.icon);
        t.style.backgroundImage = PE(n);
      } else {
        const t = Ze(this.label, ze("span.reaction-label"));
        t.innerText = e.label;
      }
      if (e.count) {
        const t = Ze(this.label, ze("span.reaction-count"));
        t.innerText = `${e.count}`;
      }
    }
    getTooltip() {
      const e = this.action,
        t = e.enabled ? k(5226, null) : "";
      if (e.count === void 0) return k(5227, null, t, e.label);
      if (e.reactors === void 0 || e.reactors.length === 0) {
        if (e.count === 1) return k(5228, null, t, e.label);
        if (e.count > 1) return k(5229, null, t, e.count, e.label);
      } else {
        if (e.reactors.length <= 10 && e.reactors.length === e.count) return k(5230, null, t, e.reactors.join(", "), e.label);
        if (e.count > 1) {
          const n = e.reactors.slice(0, 10);
          return k(5231, null, t, n.join(", "), e.count - n.length, e.label);
        }
      }
    }
  },
  rGp = class QQm extends dr {
    constructor(t, n = "", i = "", r = !0, s, o, a, c) {
      super(QQm.ID, n, i, r, s), this.reactors = o, this.icon = a, this.count = c;
    }
  };
rGp.ID = "toolbar.toggle.reaction";
var sGp = rGp;
ni(), mm(), dn(), p5t(), OE(), d0e(), Si(), Ar(), UF(), I(), Jt(), Ff(), C6(), we(), qn();
var Qta = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.configurationService = e, this._date = Ze(n, ze("span.timestamp")), this._date.style.display = "none", this._useRelativeTime = this.useRelativeTimeSetting, this.hover = this._register(t.setupManagedHover(dh("mouse"), this._date, "")), this.setTimestamp(i);
  }
  get useRelativeTimeSetting() {
    return this.configurationService.getValue(NGn).useRelativeTime;
  }
  async setTimestamp(e) {
    (e !== this._timestamp || this.useRelativeTimeSetting !== this._useRelativeTime) && this.updateDate(e), this._timestamp = e, this._useRelativeTime = this.useRelativeTimeSetting;
  }
  updateDate(e) {
    if (!e) this._date.textContent = "", this._date.style.display = "none";else if (e !== this._timestamp || this.useRelativeTimeSetting !== this._useRelativeTime) {
      this._date.style.display = "";
      let t, n;
      this.useRelativeTimeSetting ? (t = this.getRelative(e), n = this.getDateString(e)) : t = this.getDateString(e), this._date.textContent = t, this.hover.update(n ?? "");
    }
  }
  getRelative(e) {
    return E5(e, !0, !0);
  }
  getDateString(e) {
    return e.toLocaleString(nw);
  }
};
Sn(), A5(), kx(), f$(), hi(), ow(), Hp(), ao(), yu(), jl(), ya();
var wAy = class extends fA {
    async runAction(e, t) {
      await e.run(...t);
    }
  },
  Jta = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
      super(), this.parentEditor = e, this.commentThread = t, this.comment = n, this.pendingEdit = i, this.owner = r, this.resource = s, this.parentThread = o, this.markdownRenderer = a, this.instantiationService = c, this.commentService = l, this.notificationService = u, this.contextMenuService = h, this.configurationService = g, this.hoverService = f, this.accessibilityService = v, this.keybindingService = b, this.textModelService = y, this._md = this._register(new on()), this._editAction = null, this._commentEditContainer = null, this._reactionsActionBar = this._register(new on()), this._reactionActions = this._register(new We()), this._commentEditor = null, this._commentEditorDisposables = this._register(new We()), this._commentEditorModel = null, this._editorHeight = UGn, this._actionRunner = this._register(new wAy()), this.toolbar = this._register(new on()), this._commentFormActions = null, this._commentEditorActions = null, this._onDidClick = this._register(new be()), this.isEditing = !1, this._domNode = ze("div.review-comment"), this._contextKeyService = this._register(p.createScoped(this._domNode)), this._commentContextValue = zI.commentContext.bindTo(this._contextKeyService), this.comment.contextValue && this._commentContextValue.set(this.comment.contextValue), this._commentMenus = this.commentService.getCommentMenus(this.owner), this._domNode.tabIndex = -1, this._avatar = Ze(this._domNode, ze("div.avatar-container")), this.updateCommentUserIcon(this.comment.userIconPath), this._commentDetailsContainer = Ze(this._domNode, ze(".review-comment-contents")), this.createHeader(this._commentDetailsContainer), this._body = document.createElement("div"), this._body.classList.add("comment-body", s0e), g.getValue(NGn)?.maxHeight !== !1 && this._body.classList.add("comment-body-max-height"), this.createScroll(this._commentDetailsContainer, this._body), this.updateCommentBody(this.comment.body), this.createReactionsContainer(this._commentDetailsContainer), this._domNode.setAttribute("aria-label", `${n.userName}, ${this.commentBodyValue}`), this._domNode.setAttribute("role", "treeitem"), this._clearTimeout = null, this._register(Yt(this._domNode, On.CLICK, () => this.isEditing || this._onDidClick.fire(this))), this._register(Yt(this._domNode, On.CONTEXT_MENU, w => this.onContextMenu(w))), i && this.switchToEditMode(), this._register(this.accessibilityService.onDidChangeScreenReaderOptimized(() => {
        this.toggleToolbarHidden(!0);
      })), this.activeCommentListeners();
    }
    get domNode() {
      return this._domNode;
    }
    activeCommentListeners() {
      this._register(Yt(this._domNode, On.FOCUS_IN, () => {
        this.commentService.setActiveCommentAndThread(this.owner, {
          thread: this.commentThread,
          comment: this.comment
        });
      }, !0));
    }
    createScroll(e, t) {
      this._scrollable = this._register(new cve({
        forceIntegerValues: !0,
        smoothScrollDuration: 125,
        scheduleAtNextAnimationFrame: i => E_(Ii(e), i)
      })), this._scrollableElement = this._register(new a5t(t, {
        horizontal: u1.Visible,
        vertical: u1.Visible
      }, this._scrollable)), this._register(this._scrollableElement.onScroll(i => {
        i.scrollLeftChanged && (t.scrollLeft = i.scrollLeft), i.scrollTopChanged && (t.scrollTop = i.scrollTop);
      }));
      const n = this._register(new _p(t, "scroll")).event;
      this._register(n(i => {
        const r = this._scrollableElement.getScrollPosition(),
          s = Math.abs(t.scrollLeft - r.scrollLeft) <= 1 ? void 0 : t.scrollLeft,
          o = Math.abs(t.scrollTop - r.scrollTop) <= 1 ? void 0 : t.scrollTop;
        (s !== void 0 || o !== void 0) && this._scrollableElement.setScrollPosition({
          scrollLeft: s,
          scrollTop: o
        });
      })), e.appendChild(this._scrollableElement.getDomNode());
    }
    updateCommentBody(e) {
      this._body.innerText = "", this._md.clear(), this._plainText = void 0, typeof e == "string" ? (this._plainText = Ze(this._body, ze(".comment-body-plainstring")), this._plainText.innerText = e) : (this._md.value = this.markdownRenderer.render(e), this._body.appendChild(this._md.value.element));
    }
    updateCommentUserIcon(e) {
      if (this._avatar.textContent = "", e) {
        const t = Ze(this._avatar, ze("img.avatar"));
        t.src = $d.uriToBrowserUri(Ae.revive(e)).toString(!0), t.onerror = n => t.remove();
      }
    }
    get onDidClick() {
      return this._onDidClick.event;
    }
    createTimestamp(e) {
      this._timestamp = Ze(e, ze("span.timestamp-container")), this.updateTimestamp(this.comment.timestamp);
    }
    updateTimestamp(e) {
      if (!this._timestamp) return;
      const t = e !== void 0 ? new Date(e) : void 0;
      t ? this._timestampWidget ? this._timestampWidget.setTimestamp(t) : (this._timestampWidget = new Qta(this.configurationService, this.hoverService, this._timestamp, t), this._register(this._timestampWidget)) : this._timestampWidget?.dispose();
    }
    createHeader(e) {
      const t = Ze(e, ze(`div.comment-title.${s0e}`)),
        n = Ze(t, ze("comment-header-info")),
        i = Ze(n, ze("strong.author"));
      i.innerText = this.comment.userName, this.createTimestamp(n), this._isPendingLabel = Ze(n, ze("span.isPending")), this.comment.label ? this._isPendingLabel.innerText = this.comment.label : this._isPendingLabel.innerText = "", this._actionsToolbarContainer = Ze(t, ze(".comment-actions")), this.toggleToolbarHidden(!0), this.createActionsToolbar();
    }
    toggleToolbarHidden(e) {
      e && !this.accessibilityService.isScreenReaderOptimized() ? this._actionsToolbarContainer.classList.add("hidden") : this._actionsToolbarContainer.classList.remove("hidden");
    }
    getToolbarActions(e) {
      const t = e.getActions({
          shouldForwardArgs: !0
        }),
        r = {
          primary: [],
          secondary: []
        };
      return CAy(t, r, !1, s => /^inline/.test(s)), r;
    }
    get commentNodeContext() {
      return [{
        thread: this.commentThread,
        commentUniqueId: this.comment.uniqueIdInThread,
        $mid: G0.CommentNode
      }, {
        commentControlHandle: this.commentThread.controllerHandle,
        commentThreadHandle: this.commentThread.commentThreadHandle,
        $mid: G0.CommentThread
      }];
    }
    createToolbar() {
      this.toolbar.value = new yve(this._actionsToolbarContainer, this.contextMenuService, {
        actionViewItemProvider: (e, t) => e.id === $Gn.ID ? new BV(e, e.menuActions, this.contextMenuService, {
          ...t,
          actionViewItemProvider: (n, i) => this.actionViewItemProvider(n, i),
          classNames: ["toolbar-toggle-pickReactions", ...Ft.asClassNameArray(Oe.reactions)],
          anchorAlignmentProvider: () => i7.RIGHT
        }) : this.actionViewItemProvider(e, t),
        orientation: p1.HORIZONTAL
      }), this.toolbar.value.context = this.commentNodeContext, this.toolbar.value.actionRunner = this._actionRunner, this.registerActionBarListeners(this._actionsToolbarContainer);
    }
    createActionsToolbar() {
      const e = [],
        n = this.commentService.hasReactionHandler(this.owner) ? this.createReactionPicker(this.comment.commentReactions || []) : void 0;
      n && e.push(n);
      const i = this._commentMenus.getCommentTitleActions(this.comment, this._contextKeyService);
      this._register(i), this._register(i.onDidChange(o => {
        const {
          primary: a,
          secondary: c
        } = this.getToolbarActions(i);
        !this.toolbar && (a.length || c.length) && this.createToolbar(), n && a.unshift(n), this.toolbar.value.setActions(a, c);
      }));
      const {
        primary: r,
        secondary: s
      } = this.getToolbarActions(i);
      e.push(...r), (e.length || s.length) && (this.createToolbar(), this.toolbar.value.setActions(e, s));
    }
    actionViewItemProvider(e, t) {
      return e.id === $Gn.ID ? t = {
        label: !1,
        icon: !0
      } : t = {
        label: !1,
        icon: !0
      }, e.id === sGp.ID ? new kAy(e) : e instanceof iv ? this.instantiationService.createInstance(V3, e, {
        hoverDelegate: t.hoverDelegate
      }) : e instanceof d2 ? this.instantiationService.createInstance(qMe, e, t) : new TM({}, e, t);
    }
    async submitComment() {
      this._commentEditor && this._commentFormActions && (await this._commentFormActions.triggerDefaultAction(), this.pendingEdit = void 0);
    }
    createReactionPicker(e) {
      const t = this._reactionActions.add(new $Gn(() => {
        i?.show();
      }, k(5099, null)));
      let n = [];
      e && e.length && (n = e.map(r => this._reactionActions.add(new dr(`reaction.command.${r.label}`, `${r.label}`, "", !0, async () => {
        try {
          await this.commentService.toggleReaction(this.owner, this.resource, this.commentThread, this.comment, r);
        } catch (s) {
          const o = s.message ? k(5100, null, s.message) : k(5101, null);
          this.notificationService.error(o);
        }
      })))), t.menuActions = n;
      const i = this._reactionActions.add(new BV(t, t.menuActions, this.contextMenuService, {
        actionViewItemProvider: (r, s) => r.id === $Gn.ID ? i : this.actionViewItemProvider(r, s),
        classNames: "toolbar-toggle-pickReactions",
        anchorAlignmentProvider: () => i7.RIGHT
      }));
      return t;
    }
    createReactionsContainer(e) {
      this._reactionActionsContainer?.remove(), this._reactionsActionBar.clear(), this._reactionActions.clear(), this._reactionActionsContainer = Ze(e, ze("div.comment-reactions")), this._reactionsActionBar.value = new pm(this._reactionActionsContainer, {
        actionViewItemProvider: (n, i) => n.id === $Gn.ID ? new BV(n, n.menuActions, this.contextMenuService, {
          actionViewItemProvider: (r, s) => this.actionViewItemProvider(r, s),
          classNames: ["toolbar-toggle-pickReactions", ...Ft.asClassNameArray(Oe.reactions)],
          anchorAlignmentProvider: () => i7.RIGHT
        }) : this.actionViewItemProvider(n, i)
      });
      const t = this.commentService.hasReactionHandler(this.owner);
      if (this.comment.commentReactions?.filter(n => !!n.count).map(n => {
        const i = this._reactionActions.add(new sGp(`reaction.${n.label}`, `${n.label}`, n.hasReacted && (n.canEdit || t) ? "active" : "", n.canEdit || t, async () => {
          try {
            await this.commentService.toggleReaction(this.owner, this.resource, this.commentThread, this.comment, n);
          } catch (r) {
            let s;
            n.hasReacted ? s = r.message ? k(5102, null, r.message) : k(5103, null) : s = r.message ? k(5104, null, r.message) : k(5105, null), this.notificationService.error(s);
          }
        }, n.reactors, n.iconPath, n.count));
        this._reactionsActionBar.value?.push(i, {
          label: !0,
          icon: !0
        });
      }), t) {
        const n = this.createReactionPicker(this.comment.commentReactions || []);
        this._reactionsActionBar.value?.push(n, {
          label: !1,
          icon: !0
        });
      }
    }
    get commentBodyValue() {
      return typeof this.comment.body == "string" ? this.comment.body : this.comment.body.value;
    }
    async createCommentEditor(e) {
      const t = Ze(e, ze(".edit-textarea"));
      this._commentEditor = this.instantiationService.createInstance(yWe, t, yWe.getEditorOptions(this.configurationService), this._contextKeyService, this.parentThread);
      const n = Ae.from({
          scheme: ft.commentsInput,
          path: `/commentinput-${this.comment.uniqueIdInThread}-${Date.now()}.md`
        }),
        i = await this.textModelService.createModelReference(n);
      if (this._commentEditorModel = i, this._commentEditor.setModel(this._commentEditorModel.object.textEditorModel), this._commentEditor.setValue(this.pendingEdit?.body ?? this.commentBodyValue), this.pendingEdit) this._commentEditor.setPosition(this.pendingEdit.cursor);else {
        const s = this._commentEditorModel.object.textEditorModel.getLineCount(),
          o = this._commentEditorModel.object.textEditorModel.getLineLength(s) + 1;
        this._commentEditor.setPosition(new Yn(s, o));
      }
      this.pendingEdit = void 0, this._commentEditor.layout({
        width: t.clientWidth - 14,
        height: this._editorHeight
      }), this._commentEditor.focus(), E_(Ii(e), () => {
        this._commentEditor.layout({
          width: t.clientWidth - 14,
          height: this._editorHeight
        }), this._commentEditor.focus();
      });
      const r = this.commentThread;
      r.input = {
        uri: this._commentEditor.getModel().uri,
        value: this.commentBodyValue
      }, this.commentService.setActiveEditingCommentThread(r), this.commentService.setActiveCommentAndThread(this.owner, {
        thread: r,
        comment: this.comment
      }), this._commentEditorDisposables.add(this._commentEditor.onDidFocusEditorWidget(() => {
        r.input = {
          uri: this._commentEditor.getModel().uri,
          value: this.commentBodyValue
        }, this.commentService.setActiveEditingCommentThread(r), this.commentService.setActiveCommentAndThread(this.owner, {
          thread: r,
          comment: this.comment
        });
      })), this._commentEditorDisposables.add(this._commentEditor.onDidChangeModelContent(s => {
        if (r.input && this._commentEditor && this._commentEditor.getModel().uri === r.input.uri) {
          const o = this._commentEditor.getValue();
          if (o !== r.input.value) {
            const a = r.input;
            a.value = o, r.input = a, this.commentService.setActiveEditingCommentThread(r), this.commentService.setActiveCommentAndThread(this.owner, {
              thread: r,
              comment: this.comment
            });
          }
        }
      })), this.calculateEditorHeight(), this._register(this._commentEditorModel.object.textEditorModel.onDidChangeContent(() => {
        this._commentEditor && this.calculateEditorHeight() && (this._commentEditor.layout({
          height: this._editorHeight,
          width: this._commentEditor.getLayoutInfo().width
        }), this._commentEditor.render(!0));
      })), this._register(this._commentEditor), this._register(this._commentEditorModel);
    }
    calculateEditorHeight() {
      if (this._commentEditor) {
        const e = tGp(this.parentEditor, this._commentEditor, this._editorHeight);
        if (e !== this._editorHeight) return this._editorHeight = e, !0;
      }
      return !1;
    }
    getPendingEdit() {
      const e = this._commentEditor?.getModel();
      if (this._commentEditor && e && e.getValueLength() > 0) return {
        body: e.getValue(),
        cursor: this._commentEditor.getPosition()
      };
    }
    removeCommentEditor() {
      this.isEditing = !1, this._editAction && (this._editAction.enabled = !0), this._body.classList.remove("hidden"), this._commentEditorModel?.dispose(), this._commentEditorDisposables.clear(), this._commentEditor?.dispose(), this._commentEditor = null, this._commentEditContainer.remove();
    }
    layout(e) {
      const t = e !== void 0 ? e - 72 : this._commentEditor?.getLayoutInfo().width ?? 0;
      this._commentEditor?.layout({
        width: t,
        height: this._editorHeight
      });
      const n = this._body.scrollWidth,
        i = y9e(this._body),
        r = this._body.scrollHeight,
        s = Pgt(this._body) + 4;
      this._scrollableElement.setScrollDimensions({
        width: i,
        scrollWidth: n,
        height: s,
        scrollHeight: r
      });
    }
    async switchToEditMode() {
      if (this.isEditing) return;
      this.isEditing = !0, this._body.classList.add("hidden"), this._commentEditContainer = Ze(this._commentDetailsContainer, ze(".edit-container")), await this.createCommentEditor(this._commentEditContainer);
      const e = Ze(this._commentEditContainer, ze(".form-actions")),
        t = Ze(e, ze(".other-actions"));
      this.createCommentWidgetFormActions(t);
      const n = Ze(e, ze(".editor-actions"));
      this.createCommentWidgetEditorActions(n);
    }
    createCommentWidgetFormActions(e) {
      const n = this.commentService.getCommentMenus(this.owner).getCommentActions(this.comment, this._contextKeyService);
      this._register(n), this._register(n.onDidChange(() => {
        this._commentFormActions?.setActions(n);
      })), this._commentFormActions = new FGn(this.keybindingService, this._contextKeyService, this.contextMenuService, e, i => {
        const r = this._commentEditor.getValue();
        i.run({
          thread: this.commentThread,
          commentUniqueId: this.comment.uniqueIdInThread,
          text: r,
          $mid: G0.CommentThreadNode
        }), this.removeCommentEditor();
      }), this._register(this._commentFormActions), this._commentFormActions.setActions(n);
    }
    createCommentWidgetEditorActions(e) {
      const n = this.commentService.getCommentMenus(this.owner).getCommentEditorActions(this._contextKeyService);
      this._register(n), this._register(n.onDidChange(() => {
        this._commentEditorActions?.setActions(n, !0);
      })), this._commentEditorActions = new FGn(this.keybindingService, this._contextKeyService, this.contextMenuService, e, i => {
        const r = this._commentEditor.getValue();
        i.run({
          thread: this.commentThread,
          commentUniqueId: this.comment.uniqueIdInThread,
          text: r,
          $mid: G0.CommentThreadNode
        }), this._commentEditor?.focus();
      }), this._register(this._commentEditorActions), this._commentEditorActions.setActions(n, !0);
    }
    setFocus(e, t = !1) {
      e ? (this._domNode.focus(), this.toggleToolbarHidden(!1), this._actionsToolbarContainer.classList.add("tabfocused"), this._domNode.tabIndex = 0, this.comment.mode === PBt.Editing && this._commentEditor?.focus()) : (this._actionsToolbarContainer.classList.contains("tabfocused") && !this._actionsToolbarContainer.classList.contains("mouseover") && (this.toggleToolbarHidden(!0), this._domNode.tabIndex = -1), this._actionsToolbarContainer.classList.remove("tabfocused"));
    }
    registerActionBarListeners(e) {
      this._register(Yt(this._domNode, "mouseenter", () => {
        this.toggleToolbarHidden(!1), e.classList.add("mouseover");
      })), this._register(Yt(this._domNode, "mouseleave", () => {
        e.classList.contains("mouseover") && !e.classList.contains("tabfocused") && this.toggleToolbarHidden(!0), e.classList.remove("mouseover");
      }));
    }
    async update(e) {
      e.body !== this.comment.body && this.updateCommentBody(e.body), this.comment.userIconPath && e.userIconPath && Ae.from(this.comment.userIconPath).toString() !== Ae.from(e.userIconPath).toString() && this.updateCommentUserIcon(e.userIconPath);
      const t = e.mode !== void 0 && e.mode !== this.comment.mode;
      this.comment = e, t && (e.mode === PBt.Editing ? await this.switchToEditMode() : this.removeCommentEditor()), e.label ? this._isPendingLabel.innerText = e.label : this._isPendingLabel.innerText = "", this.createReactionsContainer(this._commentDetailsContainer), this.comment.contextValue ? this._commentContextValue.set(this.comment.contextValue) : this._commentContextValue.reset(), this.comment.timestamp && this.updateTimestamp(this.comment.timestamp);
    }
    onContextMenu(e) {
      const t = new sb(Ii(this._domNode), e);
      this.contextMenuService.showContextMenu({
        getAnchor: () => t,
        menuId: Le.CommentThreadCommentContext,
        menuActionOptions: {
          shouldForwardArgs: !0
        },
        contextKeyService: this._contextKeyService,
        actionRunner: this._actionRunner,
        getActionsContext: () => this.commentNodeContext
      });
    }
    focus() {
      this.domNode.focus(), this._clearTimeout || (this.domNode.classList.add("focus"), this._clearTimeout = setTimeout(() => {
        this.domNode.classList.remove("focus");
      }, 3e3));
    }
  };
Jta = re([C(8, wt), C(9, yQ), C(10, pi), C(11, Jo), C(12, Tn), C(13, qt), C(14, _a), C(15, Cm), C(16, Yr), C(17, wc)], Jta);
function CAy(e, t, n, i = r => r === "navigation") {
  for (const r of e) {
    let [s, o] = r;
    if (n && (o = o.map(a => a instanceof iv && a.alt ? a.alt : a)), i(s)) (Array.isArray(t) ? t : t.primary).unshift(...o);else {
      const a = Array.isArray(t) ? t : t.secondary;
      a.length > 0 && a.push(new Jc()), a.push(...o);
    }
  }
}
P5(), lo(), El();