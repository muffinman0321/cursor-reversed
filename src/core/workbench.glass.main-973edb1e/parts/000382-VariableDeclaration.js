var cta,
  uta,
  Zdh,
  lPr,
  Jdh,
  dta,
  cPr,
  Fv1 = L({
    "actionList.js"() {
      "use strict";

      E(), qn(), P8t(), mRe(), fo(), vs(), Ve(), Ri(), na(), Xdh(), Lt(), wg(), nu(), pM(), Ip(), ED(), cta = "acceptSelectedCodeAction", uta = "previewSelectedCodeAction", Zdh = class {
        get templateId() {
          return "header";
        }
        renderTemplate(t) {
          t.classList.add("group-header");
          const e = document.createElement("span");
          return t.append(e), {
            container: t,
            text: e
          };
        }
        renderElement(t, e, n) {
          n.text.textContent = t.group?.title ?? "";
        }
        disposeTemplate(t) {}
      }, lPr = class {
        constructor(t, e) {
          this._supportsPreview = t, this._keybindingService = e;
        }
        get templateId() {
          return "action";
        }
        renderTemplate(t) {
          t.classList.add(this.templateId);
          const e = document.createElement("div");
          e.className = "icon", t.append(e);
          const n = document.createElement("span");
          n.className = "title", t.append(n);
          const i = new eSt(t, Hf);
          return {
            container: t,
            icon: e,
            text: n,
            keybinding: i
          };
        }
        renderElement(t, e, n) {
          if (t.group?.icon ? (n.icon.className = ni.asClassName(t.group.icon), t.group.icon.color && (n.icon.style.color = tl(t.group.icon.color.id))) : (n.icon.className = ni.asClassName(yt.lightBulb), n.icon.style.color = "var(--vscode-editorLightBulb-foreground)"), !t.item || !t.label) return;
          HXd(!t.hideIcon, n.icon), n.text.textContent = Qdh(t.label), n.keybinding.set(t.keybinding), HXd(!!t.keybinding, n.keybinding.element);
          const i = this._keybindingService.lookupKeybinding(cta)?.getLabel(),
            r = this._keybindingService.lookupKeybinding(uta)?.getLabel();
          n.container.classList.toggle("option-disabled", t.disabled), t.disabled ? n.container.title = t.label : i && r ? this._supportsPreview && t.canPreview ? n.container.title = D(1786, null, i, r) : n.container.title = D(1787, null, i) : n.container.title = "";
        }
        disposeTemplate(t) {
          t.keybinding.dispose();
        }
      }, lPr = Ae([F(1, Nl)], lPr), Jdh = class extends UIEvent {
        constructor() {
          super("acceptSelectedAction");
        }
      }, dta = class extends UIEvent {
        constructor() {
          super("previewSelectedAction");
        }
      }, cPr = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this._delegate = i, this._contextViewService = r, this._keybindingService = s, this._layoutService = o, this._actionLineHeight = 24, this._headerLineHeight = 26, this.cts = this._register(new Al()), this.domNode = document.createElement("div"), this.domNode.classList.add("actionList");
          const a = {
            getHeight: l => l.kind === "header" ? this._headerLineHeight : this._actionLineHeight,
            getTemplateId: l => l.kind
          };
          this._list = this._register(new F6(t, this.domNode, a, [new lPr(e, this._keybindingService), new Zdh()], {
            keyboardSupport: !1,
            typeNavigationEnabled: !0,
            keyboardNavigationLabelProvider: {
              getKeyboardNavigationLabel: Ov1
            },
            accessibilityProvider: {
              getAriaLabel: l => {
                if (l.kind === "action") {
                  let c = l.label ? Qdh(l?.label) : "";
                  return l.disabled && (c = D(1788, null, c, l.disabled)), c;
                }
                return null;
              },
              getWidgetAriaLabel: () => D(1789, null),
              getRole: l => l.kind === "action" ? "option" : "separator",
              getWidgetRole: () => "listbox"
            }
          })), this._list.style(E8t), this._register(this._list.onMouseClick(l => this.onListClick(l))), this._register(this._list.onMouseOver(l => this.onListHover(l))), this._register(this._list.onDidChangeFocus(() => this.onFocus())), this._register(this._list.onDidChangeSelection(l => this.onListSelection(l))), this._allMenuItems = n, this._list.splice(0, this._list.length, this._allMenuItems), this._list.length && this.focusNext();
        }
        focusCondition(t) {
          return !t.disabled && t.kind === "action";
        }
        hide(t) {
          this._delegate.onHide(t), this.cts.cancel(), this._contextViewService.hideContextView();
        }
        layout(t) {
          const e = this._allMenuItems.filter(a => a.kind === "header").length,
            i = this._allMenuItems.length * this._actionLineHeight + e * this._headerLineHeight - e * this._actionLineHeight;
          this._list.layout(i);
          let r = t;
          if (this._allMenuItems.length >= 50) r = 380;else {
            const a = [];
            for (let l = 0; l < this._allMenuItems.length; l++) {
              const c = this.domNode.ownerDocument.getElementById(this._list.getElementID(l));
              c && (c.style.width = "auto", a.push(c));
            }
            try {
              const l = a.map(c => c.getBoundingClientRect().width);
              r = Math.max(...l, t);
            } finally {
              for (const l of a) l.style.width = "";
            }
          }
          const o = Math.min(i, this._layoutService.getContainer(Qr(this.domNode)).clientHeight * .7);
          return this._list.layout(o, r), this.domNode.style.height = `${o}px`, this._list.domFocus(), r;
        }
        focusPrevious() {
          this._list.focusPrevious(1, !0, void 0, this.focusCondition);
          const t = this._list.getFocus();
          t.length > 0 && this._list.reveal(t[0]);
        }
        focusNext() {
          this._list.focusNext(1, !0, void 0, this.focusCondition);
          const t = this._list.getFocus();
          t.length > 0 && this._list.reveal(t[0]);
        }
        acceptSelected(t) {
          const e = this._list.getFocus();
          if (e.length === 0) return;
          const n = e[0],
            i = this._list.element(n);
          if (!this.focusCondition(i)) return;
          const r = t ? new dta() : new Jdh();
          this._list.setSelection([n], r);
        }
        onListSelection(t) {
          if (!t.elements.length) return;
          const e = t.elements[0];
          e.item && this.focusCondition(e) ? this._delegate.onSelect(e.item, t.browserEvent instanceof dta) : this._list.setSelection([]);
        }
        onFocus() {
          const t = this._list.getFocus();
          if (t.length === 0) return;
          const e = t[0],
            n = this._list.element(e);
          this._delegate.onFocus?.(n.item);
        }
        async onListHover(t) {
          const e = t.element;
          if (e && e.item && this.focusCondition(e)) {
            if (this._delegate.onHover && !e.disabled && e.kind === "action") {
              const n = await this._delegate.onHover(e.item, this.cts.token);
              e.canPreview = n ? n.canPreview : void 0;
            }
            t.index && this._list.splice(t.index, 1, [e]);
          }
          this._list.setFocus(typeof t.index == "number" ? [t.index] : []);
        }
        onListClick(t) {
          t.element && this.focusCondition(t.element) && this._list.setFocus([]);
        }
      }, cPr = Ae([F(4, XN), F(5, Nl), F(6, WI)], cPr);
    }
  }),
  tSt,
  PHe,
  nSt,
  Fbn,
  hta = L({
    "actionWidget.js"() {
      "use strict";

      E(), qn(), FT(), Oa(), Ve(), Xdh(), Lt(), Fv1(), ss(), Vi(), wg(), Un(), kt(), Ip(), bn("actionBar.toggledBackground", U7t, D(1790, null)), tSt = {
        Visible: new pn("codeActionMenuVisible", !1, D(1791, null))
      }, PHe = Qn("actionWidgetService"), nSt = class extends at {
        constructor(t, e, n) {
          super(), this._contextViewService = t, this._contextKeyService = e, this._instantiationService = n, this._list = this._register(new ei());
        }
        get isVisible() {
          return tSt.Visible.getValue(this._contextKeyService) || !1;
        }
        show(t, e, n, i, r, s, o) {
          const a = tSt.Visible.bindTo(this._contextKeyService),
            l = this._instantiationService.createInstance(cPr, t, e, n, i);
          this._contextViewService.showContextView({
            getAnchor: () => r,
            render: c => (a.set(!0), this._renderWidget(c, l, o ?? [])),
            onHide: c => {
              a.reset(), this._onWidgetClosed(c);
            }
          }, s, !1);
        }
        acceptSelected(t) {
          this._list.value?.acceptSelected(t);
        }
        focusPrevious() {
          this._list?.value?.focusPrevious();
        }
        focusNext() {
          this._list?.value?.focusNext();
        }
        hide(t) {
          this._list.value?.hide(t), this._list.clear();
        }
        clear() {
          this._list.clear();
        }
        _renderWidget(t, e, n) {
          const i = document.createElement("div");
          if (i.classList.add("action-widget"), t.appendChild(i), this._list.value = e, this._list.value) i.appendChild(this._list.value.domNode);else throw new Error("List has no value");
          const r = new Pt(),
            s = document.createElement("div"),
            o = t.appendChild(s);
          o.classList.add("context-view-block"), r.add(si(o, Mr.MOUSE_DOWN, h => h.stopPropagation()));
          const a = document.createElement("div"),
            l = t.appendChild(a);
          l.classList.add("context-view-pointerBlock"), r.add(si(l, Mr.POINTER_MOVE, () => l.remove())), r.add(si(l, Mr.MOUSE_DOWN, () => l.remove()));
          let c = 0;
          if (n.length) {
            const h = this._createActionBar(".action-widget-action-bar", n);
            h && (i.appendChild(h.getContainer().parentElement), r.add(h), c = h.getContainer().offsetWidth);
          }
          const u = this._list.value?.layout(c);
          i.style.width = `${u}px`;
          const d = r.add(U3(t));
          return r.add(d.onDidBlur(() => this.hide(!0))), r;
        }
        _createActionBar(t, e) {
          if (!e.length) return;
          const n = wi(t),
            i = new cR(n);
          return i.push(e, {
            icon: !1,
            label: !0
          }), i;
        }
        _onWidgetClosed(t) {
          this._list.value?.hide(t);
        }
      }, nSt = Ae([F(0, XN), F(1, Dr), F(2, _n)], nSt), Cn(PHe, nSt, 1), Fbn = 1100, Ht(class extends ln {
        constructor() {
          super({
            id: "hideCodeActionWidget",
            title: xt(1792, "Hide action widget"),
            precondition: tSt.Visible,
            keybinding: {
              weight: Fbn,
              primary: Xe.Escape,
              secondary: [dt.Shift | Xe.Escape]
            }
          });
        }
        run(t) {
          t.get(PHe).hide(!0);
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "selectPrevCodeAction",
            title: xt(1793, "Select previous action"),
            precondition: tSt.Visible,
            keybinding: {
              weight: Fbn,
              primary: Xe.UpArrow,
              secondary: [dt.CtrlCmd | Xe.UpArrow],
              mac: {
                primary: Xe.UpArrow,
                secondary: [dt.CtrlCmd | Xe.UpArrow, dt.WinCtrl | Xe.KeyP]
              }
            }
          });
        }
        run(t) {
          const e = t.get(PHe);
          e instanceof nSt && e.focusPrevious();
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "selectNextCodeAction",
            title: xt(1794, "Select next action"),
            precondition: tSt.Visible,
            keybinding: {
              weight: Fbn,
              primary: Xe.DownArrow,
              secondary: [dt.CtrlCmd | Xe.DownArrow],
              mac: {
                primary: Xe.DownArrow,
                secondary: [dt.CtrlCmd | Xe.DownArrow, dt.WinCtrl | Xe.KeyN]
              }
            }
          });
        }
        run(t) {
          const e = t.get(PHe);
          e instanceof nSt && e.focusNext();
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: cta,
            title: xt(1795, "Accept selected action"),
            precondition: tSt.Visible,
            keybinding: {
              weight: Fbn,
              primary: Xe.Enter,
              secondary: [dt.CtrlCmd | Xe.Period]
            }
          });
        }
        run(t) {
          const e = t.get(PHe);
          e instanceof nSt && e.acceptSelected();
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: uta,
            title: xt(1796, "Preview selected action"),
            precondition: tSt.Visible,
            keybinding: {
              weight: Fbn,
              primary: dt.CtrlCmd | Xe.Enter
            }
          });
        }
        run(t) {
          const e = t.get(PHe);
          e instanceof nSt && e.acceptSelected(!0);
        }
      });
    }
  }),
  Bv1 = L({
    "postEditWidget.css"() {}
  }),
  Bbn,
  nui,
  ehh = L({
    "postEditWidget.js"() {
      "use strict";

      E(), qn(), Xnt(), Xn(), vs(), nT(), bi(), qt(), Ve(), na(), Lt(), hta(), Vi(), kt(), nu(), Gs(), Wj(), M6e(), tta(), Bv1(), Bbn = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(), this.typeId = t, this.editor = e, this.showCommand = i, this.range = r, this.edits = s, this.onSelectNewEdit = o, this.additionalActions = a, this._keybindingService = u, this._actionWidgetService = d, this.allowEditorOverflow = !0, this.suppressMouseDown = !0, this._editSession = l ? this._register(l.take()) : void 0, this.create(), this.visibleContext = n.bindTo(c), this.visibleContext.set(!0), this._register(On(() => this.visibleContext.reset())), this.editor.addContentWidget(this), this.editor.layoutContentWidget(this), this._register(On(() => this.editor.removeContentWidget(this))), this._register(this.editor.onDidChangeCursorPosition(h => {
            this.dispose();
          })), this._register(sn.runAndSubscribe(u.onDidUpdateKeybindings, () => {
            this._updateButtonTitle();
          }));
        }
        _updateButtonTitle() {
          const t = this._keybindingService.lookupKeybinding(this.showCommand.id)?.getLabel();
          this.button.element.title = this.showCommand.label + (t ? ` (${t})` : "");
        }
        create() {
          this.domNode = wi(".post-edit-widget"), this.button = this._register(new yRe(this.domNode, {
            supportIcons: !0
          })), this.button.label = "$(insert)", this._register(si(this.domNode, Mr.CLICK, () => this.showSelector()));
        }
        getId() {
          return Bbn.baseId + "." + this.typeId;
        }
        getDomNode() {
          return this.domNode;
        }
        getPosition() {
          return {
            position: this.range.getEndPosition(),
            preference: [2]
          };
        }
        showSelector() {
          const t = Ox(this.button.element),
            e = {
              x: t.left + t.width,
              y: t.top + t.height
            };
          this._actionWidgetService.show("postEditWidget", !1, this.edits.allEdits.map((n, i) => ({
            kind: "action",
            item: n,
            label: n.title,
            disabled: !1,
            canPreview: !1,
            group: {
              title: "",
              icon: ni.fromId(i === this.edits.activeEditIndex ? yt.check.id : yt.blank.id)
            }
          })), {
            onHide: () => {
              this.editor.focus();
            },
            onSelect: n => {
              this._actionWidgetService.hide(!1);
              const i = this.edits.allEdits.findIndex(r => r === n);
              if (i !== this.edits.activeEditIndex) return this.onSelectNewEdit(i, this._editSession?.take());
            }
          }, e, this.editor.getDomNode() ?? void 0, this.additionalActions);
        }
      }, Bbn.baseId = "editor.widget.postEditWidget", Bbn = Ae([F(9, Dr), F(10, Nl), F(11, PHe)], Bbn), nui = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this._id = t, this._editor = e, this._visibleContext = n, this._showCommand = i, this._getAdditionalActions = r, this._instantiationService = s, this._bulkEditService = o, this._notificationService = a, this._currentWidget = this._register(new ei()), this._register(sn.any(e.onDidChangeModel, e.onDidChangeModelContent)(() => this.clear()));
        }
        async applyEditAndShowIfNeeded(t, e, n, i, r, s) {
          if (!t.length || !this._editor.hasModel()) return;
          const o = this._editor.getModel(),
            a = e.allEdits.at(e.activeEditIndex);
          if (!a) return;
          const l = async (b, y) => {
              try {
                this.clear();
                const S = this._editor.getModel();
                if (!S) return;
                await S.undo(), await this.applyEditAndShowIfNeeded(t, {
                  activeEditIndex: b,
                  allEdits: e.allEdits
                }, n, i, r, y);
              } finally {
                y?.dispose();
              }
            },
            c = (b, y) => {
              Ra(b) || (this._notificationService.error(y), n && this.show(t[0], e, l, s));
            },
            u = new RHe(this._editor, 3, void 0, r);
          let d;
          try {
            d = await zN(i(a, u.token), u.token);
          } catch (b) {
            return c(b, D(1073, null, a.title, Gg(b)));
          } finally {
            u.dispose();
          }
          if (r.isCancellationRequested) return;
          const h = Wdh(o.uri, t, d),
            p = t[0],
            f = o.deltaDecorations([], [{
              range: p,
              options: {
                description: "paste-line-suffix",
                stickiness: 0
              }
            }]);
          this._editor.focus();
          let g, _;
          try {
            g = await this._bulkEditService.apply(h, {
              editor: this._editor,
              token: r
            }), _ = o.getDecorationRange(f[0]);
          } catch (b) {
            return c(b, D(1074, null, a.title, Gg(b)));
          } finally {
            o.deltaDecorations(f, []);
          }
          r.isCancellationRequested || n && g.isApplied && e.allEdits.length > 1 && this.show(_ ?? p, e, l, s);
        }
        show(t, e, n, i) {
          this.clear(), this._editor.hasModel() && (this._currentWidget.value = this._instantiationService.createInstance(Bbn, this._id, this._editor, this._visibleContext, this._showCommand, t, e, n, this._getAdditionalActions(), i));
        }
        clear() {
          this._currentWidget.clear();
        }
        tryShowSelector() {
          this._currentWidget.value?.showSelector();
        }
      }, nui = Ae([F(5, _n), F(6, R6e), F(7, $r)], nui);
    }
  }),
  pta,
  uPr,
  dPr,
  hPr,
  w4,
  Ubn = L({
    "copyPasteController.js"() {
      "use strict";

      E(), qn(), ho(), Xn(), fo(), Ynt(), bi(), zve(), Ve(), tB(), Ri(), ta(), Eo(), Lt(), M_(), Yy(), ds(), ur(), Vi(), kt(), sb(), Gu(), Kli(), Kea(), Wj(), Js(), Ey(), Bf(), Zea(), tta(), Iv1(), M6e(), rta(), eui(), ehh(), d0e(), pta = "editor.changePasteType", uPr = "editor.pasteAs.preferences", dPr = new pn("pasteWidgetVisible", !1, D(1053, null)), hPr = "application/vnd.code.copymetadata", w4 = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u) {
          super(), this._bulkEditService = n, this._clipboardService = i, this._commandService = r, this._configService = s, this._languageFeaturesService = o, this._quickInputService = a, this._progressService = l, this._tooltipService = c, this._uiOverlayService = u, this._editor = t;
          const d = t.getContainerDomNode();
          this._register(si(d, "copy", h => this.handleCopy(h))), this._register(si(d, "cut", h => this.handleCopy(h))), this._register(si(d, "paste", h => this.handlePaste(h), !0)), this._pasteProgressManager = this._register(new Jci("pasteIntoEditor", t, e)), this._postPasteWidgetManager = this._register(e.createInstance(nui, "pasteIntoEditor", t, dPr, {
            id: pta,
            label: D(1054, null)
          }, () => w4._configureDefaultAction ? [w4._configureDefaultAction] : []));
        }
        static get(t) {
          return t.getContribution(w4.ID);
        }
        static setConfigureDefaultAction(t) {
          w4._configureDefaultAction = t;
        }
        changePasteType() {
          this._postPasteWidgetManager.tryShowSelector();
        }
        pasteAs(t) {
          this._editor.focus();
          try {
            this._pasteAsActionContext = {
              preferred: t
            }, this._commandService.executeCommand("editor.action.clipboardPasteAction");
          } finally {
            this._pasteAsActionContext = void 0;
          }
        }
        clearWidgets() {
          this._postPasteWidgetManager.clear();
        }
        isPasteAsEnabled() {
          return this._editor.getOption(89).enabled;
        }
        async finishedPaste() {
          await this._currentPasteOperation;
        }
        handleCopy(t) {
          if (this._editor.isChatCodeblock === !0 ? this._tooltipService.registerEvent("chat.copy.codeblock.manual") : this._editor.isSimpleWidget === !1 && this._tooltipService.registerEvent("editor.copy.non_vim_mode"), !this._editor.hasTextFocus() || (this._clipboardService.clearInternalState?.(), !t.clipboardData)) return;
          const e = this._editor.getModel(),
            n = this._editor.getSelections();
          if (!e || !n?.length) return;
          const i = this._editor.getOption(38);
          let r = n;
          const s = n.length === 1 && n[0].isEmpty();
          if (s) {
            if (!i) return;
            r = [new zt(r[0].startLineNumber, 1, r[0].startLineNumber, 1 + e.getLineLength(r[0].startLineNumber))];
          }
          const o = this._editor._getViewModel()?.getPlainTextToCopy(n, i, La),
            a = Array.isArray(o) ? o : null;
          if (this._uiOverlayService.lastCopyData = {
            text: Array.isArray(o) ? o.join(`
`) : o ?? "",
            range: {
              selectionStartLineNumber: r[0].startLineNumber,
              selectionStartColumn: r[0].startColumn,
              positionLineNumber: r[0].endLineNumber,
              positionColumn: r[0].endColumn
            },
            languageId: e?.getLanguageIdAtPosition(r[0].startLineNumber, r[0].startColumn) ?? "",
            uri: e.uri
          }, !this.isPasteAsEnabled()) return;
          const l = {
              multicursorText: a,
              pasteOnNewLine: s,
              mode: null
            },
            c = this._languageFeaturesService.documentPasteEditProvider.ordered(e).filter(f => !!f.prepareDocumentPaste);
          if (!c.length) {
            this.setCopyMetadata(t.clipboardData, {
              defaultPastePayload: l
            });
            return;
          }
          const u = Odh(t.clipboardData),
            d = c.flatMap(f => f.copyMimeTypes ?? []),
            h = xi();
          this.setCopyMetadata(t.clipboardData, {
            id: h,
            providerCopyMimeTypes: d,
            defaultPastePayload: l
          });
          const p = c.map(f => ({
            providerMimeTypes: f.copyMimeTypes,
            operation: XE(g => f.prepareDocumentPaste(e, r, u, g).catch(_ => {
              console.error(_);
            }))
          }));
          w4._currentCopyOperation?.operations.forEach(f => f.operation.cancel()), w4._currentCopyOperation = {
            handle: h,
            operations: p
          };
        }
        async handlePaste(t) {
          if (!t.clipboardData || !this._editor.hasTextFocus()) return;
          Rz.get(this._editor)?.closeMessage(), this._currentPasteOperation?.cancel(), this._currentPasteOperation = void 0;
          const e = this._editor.getModel(),
            n = this._editor.getSelections();
          if (!n?.length || !e || this._editor.getOption(96) || !this.isPasteAsEnabled() && !this._pasteAsActionContext) return;
          const i = this.fetchCopyMetadata(t),
            r = ePr(t.clipboardData);
          r.delete(hPr);
          const s = Array.from(t.clipboardData.files).map(l => l.type),
            o = [...t.clipboardData.types, ...s, ...(i?.providerCopyMimeTypes ?? []), Zk.uriList],
            a = this._languageFeaturesService.documentPasteEditProvider.ordered(e).filter(l => {
              const c = this._pasteAsActionContext?.preferred;
              return c && !this.providerMatchesPreference(l, c) ? !1 : l.pasteMimeTypes?.some(u => Rdh(u, o));
            });
          if (!a.length) {
            this._pasteAsActionContext?.preferred && (this.showPasteAsNoEditMessage(n, this._pasteAsActionContext.preferred), t.preventDefault(), t.stopImmediatePropagation());
            return;
          }
          t.preventDefault(), t.stopImmediatePropagation(), !this._editor.isSimpleWidget && !this._editor.isChatCodeblock && this._tooltipService.registerEvent("editor.paste"), this._pasteAsActionContext ? this.showPasteAsPick(this._pasteAsActionContext.preferred, a, n, r, i) : this.doPasteInline(a, n, r, i, t);
        }
        showPasteAsNoEditMessage(t, e) {
          const n = "only" in e ? e.only.value : "preferences" in e ? e.preferences.length ? e.preferences.map(i => i.value).join(", ") : D(1055, null) : e.providerId;
          Rz.get(this._editor)?.showMessage(D(1056, null, n), t[0].getStartPosition());
        }
        doPasteInline(t, e, n, i, r) {
          const s = this._editor;
          if (!s.hasModel()) return;
          const o = new RHe(s, 3, void 0),
            a = XE(async l => {
              const c = this._editor;
              if (!c.hasModel()) return;
              const u = c.getModel(),
                d = new Pt(),
                h = d.add(new Al(l)),
                p = d.add(o.token.onCancellationRequested(() => h.cancel())),
                f = h.token;
              try {
                if (await this.mergeInDataFromCopy(t, n, i, f), f.isCancellationRequested) return;
                const g = t.filter(y => this.isSupportedPasteProvider(y, n));
                if (!g.length || g.length === 1 && g[0] instanceof Obn) return this.applyDefaultPasteHandler(n, i, f, r);
                const _ = {
                    triggerKind: vli.Automatic
                  },
                  b = await sve(this.getPasteEdits(g, n, u, e, _, f), d);
                if (f.isCancellationRequested) return;
                if (b.edits.length === 1 && b.edits[0].provider instanceof Obn) return this.applyDefaultPasteHandler(n, i, f, r);
                if (b.edits.length) {
                  const y = c.getOption(89).showPasteSelector === "afterPaste";
                  return d.delete(p), await this._postPasteWidgetManager.applyEditAndShowIfNeeded(e, {
                    activeEditIndex: this.getInitialActiveEditIndex(u, b.edits),
                    allEdits: b.edits
                  }, y, async (S, k) => {
                    if (!S.provider.resolveDocumentPasteEdit) return S;
                    const w = S.provider.resolveDocumentPasteEdit(S, k),
                      T = new df(),
                      I = await this._pasteProgressManager.showWhile(e[0].getEndPosition(), D(1057, null, S.title), QE(Promise.race([T.p, w]), k), {
                        cancel: () => T.cancel()
                      }, 0);
                    return I && (S.insertText = I.insertText, S.additionalEdit = I.additionalEdit), S;
                  }, f, b);
                }
                await this.applyDefaultPasteHandler(n, i, f, r);
              } finally {
                d.dispose(), this._currentPasteOperation === a && (this._currentPasteOperation = void 0);
              }
            });
          this._pasteProgressManager.showWhile(e[0].getEndPosition(), D(1058, null), a, {
            cancel: async () => {
              try {
                if (a.cancel(), o.token.isCancellationRequested) return;
                await this.applyDefaultPasteHandler(n, i, o.token, r);
              } finally {
                o.dispose();
              }
            }
          }).then(() => {
            o.dispose();
          }), this._currentPasteOperation = a;
        }
        showPasteAsPick(t, e, n, i, r) {
          const s = XE(async o => {
            const a = this._editor;
            if (!a.hasModel()) return;
            const l = a.getModel(),
              c = new Pt(),
              u = c.add(new RHe(a, 3, void 0, o));
            try {
              if (await this.mergeInDataFromCopy(e, i, r, u.token), u.token.isCancellationRequested) return;
              let d = e.filter(b => this.isSupportedPasteProvider(b, i, t));
              t && (d = d.filter(b => this.providerMatchesPreference(b, t)));
              const h = {
                  triggerKind: vli.PasteAs,
                  only: t && "only" in t ? t.only : void 0
                },
                p = await sve(this.getPasteEdits(d, i, l, n, h, u.token), c);
              if (u.token.isCancellationRequested) return;
              let f = p.edits;
              if (t && (f = f.filter(b => "only" in t ? t.only.contains(b.kind) : "preferences" in t ? t.preferences.some(y => y.contains(b.kind)) : t.providerId === b.provider.id)), !f.length) {
                t && this.showPasteAsNoEditMessage(n, t);
                return;
              }
              let g;
              if (t) g = f.at(0);else {
                const b = {
                    id: "editor.pasteAs.default",
                    label: D(1059, null),
                    edit: void 0
                  },
                  y = await this._quickInputService.pick([...f.map(S => ({
                    label: S.title,
                    description: S.kind?.value,
                    edit: S
                  })), ...(w4._configureDefaultAction ? [{
                    type: "separator"
                  }, {
                    label: w4._configureDefaultAction.label,
                    edit: void 0
                  }] : [])], {
                    placeHolder: D(1060, null)
                  });
                if (y === b) {
                  w4._configureDefaultAction?.run();
                  return;
                }
                g = y?.edit;
              }
              if (!g) return;
              const _ = Wdh(l.uri, n, g);
              await this._bulkEditService.apply(_, {
                editor: this._editor
              });
            } finally {
              c.dispose(), this._currentPasteOperation === s && (this._currentPasteOperation = void 0);
            }
          });
          this._progressService.withProgress({
            location: 10,
            title: D(1061, null)
          }, () => s);
        }
        setCopyMetadata(t, e) {
          t.setData(hPr, JSON.stringify(e));
        }
        fetchCopyMetadata(t) {
          if (!t.clipboardData) return;
          const e = t.clipboardData.getData(hPr);
          if (e) try {
            return JSON.parse(e);
          } catch {
            return;
          }
          const [n, i] = X_n.getTextData(t.clipboardData);
          if (i) return {
            defaultPastePayload: {
              mode: i.mode,
              multicursorText: i.multicursorText ?? null,
              pasteOnNewLine: !!i.isFromEmptySelection
            }
          };
        }
        async mergeInDataFromCopy(t, e, n, i) {
          if (n?.id && w4._currentCopyOperation?.handle === n.id) {
            const r = w4._currentCopyOperation.operations.filter(o => t.some(a => a.pasteMimeTypes.some(l => Rdh(l, o.providerMimeTypes)))).map(o => o.operation),
              s = await Promise.all(r);
            if (i.isCancellationRequested) return;
            for (const o of s.reverse()) if (o) for (const [a, l] of o) e.replace(a, l);
          }
          if (!e.has(Zk.uriList)) {
            const r = await this._clipboardService.readResources();
            if (i.isCancellationRequested) return;
            r.length && e.append(Zk.uriList, zci(IHe.create(r)));
          }
        }
        async getPasteEdits(t, e, n, i, r, s) {
          const o = new Pt(),
            a = await QE(Promise.all(t.map(async c => {
              try {
                const u = await c.provideDocumentPasteEdits?.(n, i, e, r, s);
                if (o.isDisposed) {
                  u?.dispose();
                  return;
                }
                return u && o.add(u), u?.edits?.map(d => ({
                  ...d,
                  provider: c
                }));
              } catch (u) {
                Ra(u) || console.error(u);
                return;
              }
            })), s),
            l = xm(a ?? []).flat().filter(c => !r.only || r.only.contains(c.kind));
          return new qdh(Gdh(l), o);
        }
        async applyDefaultPasteHandler(t, e, n, i) {
          const s = (await (t.get(Zk.text) ?? t.get("text"))?.asString()) ?? "";
          if (n.isCancellationRequested) return;
          const o = {
            clipboardEvent: i,
            text: s,
            pasteOnNewLine: e?.defaultPastePayload.pasteOnNewLine ?? !1,
            multicursorText: e?.defaultPastePayload.multicursorText ?? null,
            mode: null
          };
          this._editor.trigger("keyboard", "paste", o);
        }
        isSupportedPasteProvider(t, e, n) {
          return t.pasteMimeTypes?.some(i => e.matches(i)) ? !n || this.providerMatchesPreference(t, n) : !1;
        }
        providerMatchesPreference(t, e) {
          return "only" in e ? t.providedPasteEditKinds.some(n => e.only.contains(n)) : "preferences" in e ? e.preferences.some(n => e.preferences.some(i => i.contains(n))) : t.id === e.providerId;
        }
        getInitialActiveEditIndex(t, e) {
          const n = this._configService.getValue(uPr, {
            resource: t.uri
          });
          for (const i of Array.isArray(n) ? n : []) {
            const r = new PC(i),
              s = e.findIndex(o => r.contains(o.kind));
            if (s >= 0) return s;
          }
          return 0;
        }
      }, w4.ID = "editor.contrib.copyPasteActionController", w4 = Ae([F(1, _n), F(2, R6e), F(3, Wf), F(4, sr), F(5, fi), F(6, Dd), F(7, Pl), F(8, HS), F(9, ohe), F(10, Y_)], w4);
    }
  }),
  Qu,
  M8t,
  q3,
  oT = L({
    "markers.js"() {
      "use strict";

      E(), rb(), Lt(), kt(), Qu = (t => (t[t.Hint = 1] = "Hint", t[t.Info = 2] = "Info", t[t.AI = 3] = "AI", t[t.Warning = 4] = "Warning", t[t.Error = 8] = "Error", t))(Qu || {}), (t => {
        function e(l, c) {
          return c - l;
        }
        t.compare = e;
        const n = Object.create(null);
        n[8] = D(2112, null), n[4] = D(2113, null), n[2] = D(2114, null), n[3] = "AI Hint";
        function i(l) {
          return n[l] || "";
        }
        t.toString = i;
        const r = Object.create(null);
        r[8] = D(2115, null), r[4] = D(2116, null), r[2] = D(2117, null);
        function s(l) {
          return r[l] || "";
        }
        t.toStringPlural = s;
        function o(l) {
          switch (l) {
            case Wa.Error:
              return 8;
            case Wa.Warning:
              return 4;
            case Wa.Info:
              return 2;
            case Wa.Ignore:
              return 1;
            case Wa.AI:
              return 3;
            case Wa.Success:
              return 2;
          }
        }
        t.fromSeverity = o;
        function a(l) {
          switch (l) {
            case 8:
              return Wa.Error;
            case 4:
              return Wa.Warning;
            case 2:
              return Wa.Info;
            case 1:
              return Wa.Ignore;
            case 3:
              return Wa.AI;
          }
        }
        t.toSeverity = a;
      })(Qu || (Qu = {})), (t => {
        function n(r) {
          return i(r, !0);
        }
        t.makeKey = n;
        function i(r, s) {
          const o = [""];
          return r.source ? o.push(r.source.replace("\xA6", "\\\xA6")) : o.push(""), r.code ? typeof r.code == "string" ? o.push(r.code.replace("\xA6", "\\\xA6")) : o.push(r.code.value.replace("\xA6", "\\\xA6")) : o.push(""), r.severity !== void 0 && r.severity !== null ? o.push(Qu.toString(r.severity)) : o.push(""), r.message && s ? o.push(r.message.replace("\xA6", "\\\xA6")) : o.push(""), r.startLineNumber !== void 0 && r.startLineNumber !== null ? o.push(r.startLineNumber.toString()) : o.push(""), r.startColumn !== void 0 && r.startColumn !== null ? o.push(r.startColumn.toString()) : o.push(""), r.endLineNumber !== void 0 && r.endLineNumber !== null ? o.push(r.endLineNumber.toString()) : o.push(""), r.endColumn !== void 0 && r.endColumn !== null ? o.push(r.endColumn.toString()) : o.push(""), o.push(""), o.join("\xA6");
        }
        t.makeKeyOptionalMessage = i;
      })(M8t || (M8t = {})), q3 = Qn("markerService");
    }
  }),
  Uv1 = L({
    "codicon.css"() {}
  }),
  jv1 = L({
    "codicon-modifiers.css"() {}
  }),
  mta = L({
    "codiconStyles.js"() {
      "use strict";

      E(), Uv1(), jv1();
    }
  }),
  $v1 = L({
    "symbolIcons.css"() {}
  }),
  Hv1,
  Wv1,
  Gv1,
  qv1,
  zv1,
  Vv1,
  fta,
  thh,
  Kv1,
  Yv1,
  nhh,
  ihh,
  Xv1,
  Qv1,
  Zv1,
  Jv1,
  gta,
  e_1,
  t_1,
  n_1,
  i_1,
  r_1,
  s_1,
  o_1,
  a_1,
  l_1,
  c_1,
  u_1,
  d_1,
  h_1,
  p_1,
  m_1,
  rhh,
  pPr = L({
    "symbolIcons.js"() {
      "use strict";

      E(), $v1(), Lt(), Ip(), Hv1 = bn("symbolIcon.arrayForeground", V_, D(1629, null)), Wv1 = bn("symbolIcon.booleanForeground", V_, D(1630, null)), Gv1 = bn("symbolIcon.classForeground", {
        dark: "#EE9D28",
        light: "#D67E00",
        hcDark: "#EE9D28",
        hcLight: "#D67E00"
      }, D(1631, null)), qv1 = bn("symbolIcon.colorForeground", V_, D(1632, null)), zv1 = bn("symbolIcon.constantForeground", V_, D(1633, null)), Vv1 = bn("symbolIcon.constructorForeground", {
        dark: "#B180D7",
        light: "#652D90",
        hcDark: "#B180D7",
        hcLight: "#652D90"
      }, D(1634, null)), fta = bn("symbolIcon.enumeratorForeground", {
        dark: "#EE9D28",
        light: "#D67E00",
        hcDark: "#EE9D28",
        hcLight: "#D67E00"
      }, D(1635, null)), thh = bn("symbolIcon.enumeratorMemberForeground", {
        dark: "#75BEFF",
        light: "#007ACC",
        hcDark: "#75BEFF",
        hcLight: "#007ACC"
      }, D(1636, null)), Kv1 = bn("symbolIcon.eventForeground", {
        dark: "#EE9D28",
        light: "#D67E00",
        hcDark: "#EE9D28",
        hcLight: "#D67E00"
      }, D(1637, null)), Yv1 = bn("symbolIcon.fieldForeground", {
        dark: "#75BEFF",
        light: "#007ACC",
        hcDark: "#75BEFF",
        hcLight: "#007ACC"
      }, D(1638, null)), nhh = bn("symbolIcon.fileForeground", V_, D(1639, null)), ihh = bn("symbolIcon.folderForeground", V_, D(1640, null)), Xv1 = bn("symbolIcon.functionForeground", {
        dark: "#B180D7",
        light: "#652D90",
        hcDark: "#B180D7",
        hcLight: "#652D90"
      }, D(1641, null)), Qv1 = bn("symbolIcon.interfaceForeground", {
        dark: "#75BEFF",
        light: "#007ACC",
        hcDark: "#75BEFF",
        hcLight: "#007ACC"
      }, D(1642, null)), Zv1 = bn("symbolIcon.keyForeground", V_, D(1643, null)), Jv1 = bn("symbolIcon.keywordForeground", V_, D(1644, null)), gta = bn("symbolIcon.methodForeground", {
        dark: "#B180D7",
        light: "#652D90",
        hcDark: "#B180D7",
        hcLight: "#652D90"
      }, D(1645, null)), e_1 = bn("symbolIcon.moduleForeground", V_, D(1646, null)), t_1 = bn("symbolIcon.namespaceForeground", V_, D(1647, null)), n_1 = bn("symbolIcon.nullForeground", V_, D(1648, null)), i_1 = bn("symbolIcon.numberForeground", V_, D(1649, null)), r_1 = bn("symbolIcon.objectForeground", V_, D(1650, null)), s_1 = bn("symbolIcon.operatorForeground", V_, D(1651, null)), o_1 = bn("symbolIcon.packageForeground", V_, D(1652, null)), a_1 = bn("symbolIcon.propertyForeground", V_, D(1653, null)), l_1 = bn("symbolIcon.referenceForeground", V_, D(1654, null)), c_1 = bn("symbolIcon.snippetForeground", V_, D(1655, null)), u_1 = bn("symbolIcon.stringForeground", V_, D(1656, null)), d_1 = bn("symbolIcon.structForeground", V_, D(1657, null)), h_1 = bn("symbolIcon.textForeground", V_, D(1658, null)), p_1 = bn("symbolIcon.typeParameterForeground", V_, D(1659, null)), m_1 = bn("symbolIcon.unitForeground", V_, D(1660, null)), rhh = bn("symbolIcon.variableForeground", {
        dark: "#75BEFF",
        light: "#007ACC",
        hcDark: "#75BEFF",
        hcLight: "#007ACC"
      }, D(1661, null));
    }
  }),
  E0e,
  mPr,
  shh,
  ohh,
  fPr,
  MHe = L({
    "languageFeatureDebounce.js"() {
      "use strict";

      E(), yy(), hu(), aF(), hb(), Un(), kt(), Xi(), Yi(), E0e = Qn("ILanguageFeatureDebounceService"), (t => {
        const e = new WeakMap();
        let n = 0;
        function i(r) {
          let s = e.get(r);
          return s === void 0 && (s = ++n, e.set(r, s)), s;
        }
        t.of = i;
      })(mPr || (mPr = {})), shh = class {
        constructor(t) {
          this._default = t;
        }
        get(t) {
          return this._default;
        }
        update(t, e) {
          return this._default;
        }
        default() {
          return this._default;
        }
      }, ohh = class {
        constructor(t, e, n, i, r, s) {
          this._logService = t, this._name = e, this._registry = n, this._default = i, this._min = r, this._max = s, this._cache = new Mv(50, .7);
        }
        _key(t) {
          return t.id + this._registry.all(t).reduce((e, n) => Fyr(mPr.of(n), e), 0);
        }
        get(t) {
          const e = this._key(t),
            n = this._cache.get(e);
          return n ? R1(n.value, this._min, this._max) : this.default();
        }
        update(t, e) {
          const n = this._key(t);
          let i = this._cache.get(n);
          i || (i = new BYd(6), this._cache.set(n, i));
          const r = R1(i.update(e), this._min, this._max);
          return Ake(t.uri, "output") || this._logService.trace(`[DEBOUNCE: ${this._name}] for ${t.uri.toString()} is ${r}ms`), r;
        }
        _overall() {
          const t = new yVo();
          for (const [, e] of this._cache) t.update(e.value);
          return t.value;
        }
        default() {
          const t = this._overall() | 0 || this._default;
          return R1(t, this._min, this._max);
        }
      }, fPr = class {
        constructor(t, e) {
          this._logService = t, this._data = new Map(), this._isDev = e.isExtensionDevelopment || !e.isBuilt;
        }
        for(t, e, n) {
          const i = n?.min ?? 50,
            r = n?.max ?? i ** 2,
            s = n?.key ?? void 0,
            o = `${mPr.of(t)},${i}${s ? "," + s : ""}`;
          let a = this._data.get(o);
          return a || (this._isDev ? (this._logService.debug(`[DEBOUNCE: ${e}] is disabled in developed mode`), a = new shh(i * 1.5)) : a = new ohh(this._logService, e, t, this._overallAverage() | 0 || i * 1.5, i, r), this._data.set(o, a)), a;
        }
        _overallAverage() {
          const t = new yVo();
          for (const e of this._data.values()) t.update(e.default());
          return t.value;
        }
      }, fPr = Ae([F(0, Ni), F(1, oy)], fPr), Cn(E0e, fPr, 1);
    }
  }),
  gPr,
  jbn,
  iSt,
  rSt,
  SRe = L({
    "hoverTypes.js"() {
      "use strict";

      E(), gPr = class {
        constructor(t, e, n, i) {
          this.priority = t, this.range = e, this.initialMousePosX = n, this.initialMousePosY = i, this.type = 1;
        }
        equals(t) {
          return t.type === 1 && this.range.equalsRange(t.range);
        }
        canAdoptVisibleHover(t, e) {
          return t.type === 1 && e.lineNumber === this.range.startLineNumber;
        }
      }, jbn = class {
        constructor(t, e, n, i, r, s) {
          this.priority = t, this.owner = e, this.range = n, this.initialMousePosX = i, this.initialMousePosY = r, this.supportsMarkerHover = s, this.type = 2;
        }
        equals(t) {
          return t.type === 2 && this.owner === t.owner;
        }
        canAdoptVisibleHover(t, e) {
          return t.type === 2 && this.owner === t.owner;
        }
      }, iSt = class {
        constructor(t, e) {
          this.renderedHoverParts = t, this.disposables = e;
        }
        dispose() {
          for (const t of this.renderedHoverParts) t.dispose();
          this.disposables?.dispose();
        }
      }, rSt = new class {
        constructor() {
          this._participants = [];
        }
        register(e) {
          this._participants.push(e);
        }
        getAll() {
          return this._participants;
        }
      }();
    }
  }),
  $bn,
  vPr,
  vta = L({
    "defaultDocumentColorProvider.js"() {
      "use strict";

      E(), pb(), Ve(), Bf(), PW(), $bn = class {
        constructor(t) {
          this._editorWorkerService = t;
        }
        async provideDocumentColors(t, e) {
          return this._editorWorkerService.computeDefaultDocumentColors(t.uri);
        }
        provideColorPresentations(t, e, n) {
          const i = e.range,
            r = e.color,
            s = r.alpha,
            o = new hs(new ca(Math.round(255 * r.red), Math.round(255 * r.green), Math.round(255 * r.blue), s)),
            a = s ? hs.Format.CSS.formatRGB(o) : hs.Format.CSS.formatRGBA(o),
            l = s ? hs.Format.CSS.formatHSL(o) : hs.Format.CSS.formatHSLA(o),
            c = s ? hs.Format.CSS.formatHex(o) : hs.Format.CSS.formatHexA(o),
            u = [];
          return u.push({
            label: a,
            textEdit: {
              range: i,
              text: a
            }
          }), u.push({
            label: l,
            textEdit: {
              range: i,
              text: l
            }
          }), u.push({
            label: c,
            textEdit: {
              range: i,
              text: c
            }
          }), u;
        }
      }, $bn = Ae([F(0, CD)], $bn), vPr = class extends at {
        constructor(t, e) {
          super(), this._register(t.colorProvider.register("*", new $bn(e)));
        }
      }, vPr = Ae([F(0, Dd), F(1, CD)], vPr);
    }
  });