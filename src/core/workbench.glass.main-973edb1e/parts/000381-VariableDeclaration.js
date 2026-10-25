var tta = L({
    "edit.js"() {
      "use strict";

      E(), Wj(), P6e();
    }
  }),
  qdh,
  Iv1 = L({
    "pasteEditSession.js"() {
      "use strict";

      E(), Ve(), qdh = class tuy extends at {
        constructor(e, n) {
          super(), this.edits = e, this._disposables = this._register(new ei()), this._disposables.value = n;
        }
        take() {
          return new tuy(this.edits, this._disposables.clearAndLeak());
        }
      };
    }
  }),
  rPr,
  nta,
  zdh,
  xv1 = L({
    "keybindingCancellation.js"() {
      "use strict";

      E(), Oa(), Fd(), Vi(), fo(), v8(), kt(), Un(), Lt(), rPr = Qn("IEditorCancelService"), nta = new pn("cancellableOperation", !1, D(1075, null)), Cn(rPr, class {
        constructor() {
          this._tokens = new WeakMap();
        }
        add(t, e) {
          let n = this._tokens.get(t);
          n || (n = t.invokeWithinContext(r => {
            const s = nta.bindTo(r.get(Dr)),
              o = new WN();
            return {
              key: s,
              tokens: o
            };
          }), this._tokens.set(t, n));
          let i;
          return n.key.set(!0), i = n.tokens.push(e), () => {
            i && (i(), n.key.set(!n.tokens.isEmpty()), i = void 0);
          };
        }
        cancel(t) {
          const e = this._tokens.get(t);
          if (!e) return;
          const n = e.tokens.pop();
          n && (n.cancel(), e.key.set(!e.tokens.isEmpty()));
        }
      }, 1), zdh = class extends Al {
        constructor(t, e) {
          super(e), this.editor = t, this._unregister = t.invokeWithinContext(n => n.get(rPr).add(t, this));
        }
        dispose() {
          this._unregister(), super.dispose();
        }
      }, Zc(new class extends Uj {
        constructor() {
          super({
            id: "editor.cancelOperation",
            kbOpts: {
              weight: 100,
              primary: Xe.Escape
            },
            precondition: nta
          });
        }
        runEditorCommand(t, e) {
          t.get(rPr).cancel(e);
        }
      }());
    }
  }),
  sPr,
  RHe,
  Zci,
  M6e = L({
    "editorState.js"() {
      "use strict";

      E(), Da(), Js(), fo(), Ve(), xv1(), sPr = class tvu {
        constructor(e, n) {
          if (this.flags = n, (this.flags & 1) !== 0) {
            const i = e.getModel();
            this.modelVersionId = i ? gY("{0}#{1}", i.uri.toString(), i.getVersionId()) : null;
          } else this.modelVersionId = null;
          (this.flags & 4) !== 0 ? this.position = e.getPosition() : this.position = null, (this.flags & 2) !== 0 ? this.selection = e.getSelection() : this.selection = null, (this.flags & 8) !== 0 ? (this.scrollLeft = e.getScrollLeft(), this.scrollTop = e.getScrollTop()) : (this.scrollLeft = -1, this.scrollTop = -1);
        }
        _equals(e) {
          if (!(e instanceof tvu)) return !1;
          const n = e;
          return !(this.modelVersionId !== n.modelVersionId || this.scrollLeft !== n.scrollLeft || this.scrollTop !== n.scrollTop || !this.position && n.position || this.position && !n.position || this.position && n.position && !this.position.equals(n.position) || !this.selection && n.selection || this.selection && !n.selection || this.selection && n.selection && !this.selection.equalsRange(n.selection));
        }
        validate(e) {
          return this._equals(new tvu(e, this.flags));
        }
      }, RHe = class extends zdh {
        constructor(t, e, n, i) {
          super(t, i), this._listener = new Pt(), e & 4 && this._listener.add(t.onDidChangeCursorPosition(r => {
            (!n || !zt.containsPosition(n, r.position)) && this.cancel();
          })), e & 2 && this._listener.add(t.onDidChangeCursorSelection(r => {
            (!n || !zt.containsRange(n, r.selection)) && this.cancel();
          })), e & 8 && this._listener.add(t.onDidScrollChange(r => this.cancel())), e & 1 && (this._listener.add(t.onDidChangeModel(r => this.cancel())), this._listener.add(t.onDidChangeModelContent(r => this.cancel())));
        }
        dispose() {
          this._listener.dispose(), super.dispose();
        }
      }, Zci = class extends Al {
        constructor(t, e) {
          super(e), this._listener = t.onDidChangeContent(() => this.cancel());
        }
        dispose() {
          this._listener.dispose(), super.dispose();
        }
      };
    }
  }),
  Av1 = L({
    "inlineProgressWidget.css"() {}
  }),
  Vdh,
  ita,
  Kdh,
  Jci,
  rta = L({
    "inlineProgress.js"() {
      "use strict";

      E(), qn(), Xn(), vs(), Ve(), Da(), na(), Av1(), Js(), AC(), kt(), Vdh = eg.register({
        description: "inline-progress-widget",
        stickiness: 1,
        showIfCollapsed: !0,
        after: {
          content: lyr,
          inlineClassName: "inline-editor-progress-decoration",
          inlineClassNameAffectsLetterSpacing: !0
        }
      }), ita = class nuy extends at {
        constructor(e, n, i, r, s) {
          super(), this.typeId = e, this.editor = n, this.range = i, this.delegate = s, this.allowEditorOverflow = !1, this.suppressMouseDown = !0, this.create(r), this.editor.addContentWidget(this), this.editor.layoutContentWidget(this);
        }
        create(e) {
          this.domNode = wi(".inline-progress-widget"), this.domNode.role = "button", this.domNode.title = e;
          const n = wi("span.icon");
          this.domNode.append(n), n.classList.add(...ni.asClassNameArray(yt.loading), "codicon-modifier-spin");
          const i = () => {
            const r = this.editor.getOption(68);
            this.domNode.style.height = `${r}px`, this.domNode.style.width = `${Math.ceil(.8 * r)}px`;
          };
          i(), this._register(this.editor.onDidChangeConfiguration(r => {
            (r.hasChanged(54) || r.hasChanged(68)) && i();
          })), this._register(si(this.domNode, Mr.CLICK, r => {
            this.delegate.cancel();
          }));
        }
        getId() {
          return nuy.baseId + "." + this.typeId;
        }
        getDomNode() {
          return this.domNode;
        }
        getPosition() {
          return {
            position: {
              lineNumber: this.range.startLineNumber,
              column: this.range.startColumn
            },
            preference: [0]
          };
        }
        dispose() {
          super.dispose(), this.editor.removeContentWidget(this);
        }
      }, ita.baseId = "editor.widget.inlineProgressWidget", Kdh = ita, Jci = class extends at {
        constructor(t, e, n) {
          super(), this.id = t, this._editor = e, this._instantiationService = n, this._showDelay = 500, this._showPromise = this._register(new ei()), this._currentWidget = this._register(new ei()), this._operationIdPool = 0, this._currentDecorations = e.createDecorationsCollection();
        }
        dispose() {
          super.dispose(), this._currentDecorations.clear();
        }
        async showWhile(t, e, n, i, r) {
          const s = this._operationIdPool++;
          this._currentOperation = s, this.clear(), this._showPromise.value = $l(() => {
            const o = zt.fromPositions(t);
            this._currentDecorations.set([{
              range: o,
              options: Vdh
            }]).length > 0 && (this._currentWidget.value = this._instantiationService.createInstance(Kdh, this.id, this._editor, o, e, i));
          }, r ?? this._showDelay);
          try {
            return await n;
          } finally {
            this._currentOperation === s && (this.clear(), this._currentOperation = void 0);
          }
        }
        clear() {
          this._showPromise.clear(), this._currentDecorations.clear(), this._currentWidget.clear();
        }
      }, Jci = Ae([F(2, _n)], Jci);
    }
  }),
  Rv1 = L({
    "messageController.css"() {}
  }),
  Pv1 = L({
    "renderedMarkdown.css"() {}
  });
async function oPr(t, e, n, i) {
  try {
    return await t.open(e, {
      fromUserGesture: !0,
      allowContributedOpeners: !0,
      allowCommands: Mv1(n),
      skipValidation: i
    });
  } catch (r) {
    return Sr(r), !1;
  }
}
function Mv1(t) {
  return t === !0 ? !0 : t && Array.isArray(t.enabledCommands) ? t.enabledCommands : !1;
}
var FY,
  Coe = L({
    "markdownRenderer.js"() {
      "use strict";

      E(), g8t(), Nnt(), bi(), Ve(), kc(), Vp(), b4(), drh(), dhe(), Pv1(), FY = class {
        constructor(t, e, n) {
          this._options = t, this._languageService = e, this._openerService = n;
        }
        render(t, e, n) {
          if (!t) return {
            element: document.createElement("span"),
            dispose: () => {}
          };
          const i = new Pt(),
            r = i.add(pci(t, {
              ...this._getRenderOptions(t, i),
              ...e
            }, n));
          return r.element.classList.add("rendered-markdown"), {
            element: r.element,
            dispose: () => i.dispose()
          };
        }
        _getRenderOptions(t, e) {
          return {
            codeBlockRenderer: async (n, i) => {
              let r;
              n ? r = this._languageService.getLanguageIdByLanguageName(n) : this._options.editor && (r = this._options.editor.getModel()?.getLanguageId()), r || (r = oR);
              const s = await Lh1(this._languageService, i, r),
                o = document.createElement("span");
              if (o.innerHTML = FY._ttpTokenizer?.createHTML(s) ?? s, this._options.editor) {
                const a = this._options.editor.getOption(52);
                oB(o, a);
              } else this._options.codeBlockFontFamily && (o.style.fontFamily = this._options.codeBlockFontFamily);
              return this._options.codeBlockFontSize !== void 0 && (o.style.fontSize = this._options.codeBlockFontSize), o;
            },
            actionHandler: {
              callback: n => this.openMarkdownLink(n, t),
              disposables: e
            }
          };
        }
        async openMarkdownLink(t, e) {
          await oPr(this._openerService, t, e.isTrusted);
        }
      }, FY._ttpTokenizer = Dnt("tokenizeToString", {
        createHTML(t) {
          return t;
        }
      }), FY = Ae([F(1, Dh), F(2, oc)], FY);
    }
  }),
  Rz,
  Ydh,
  sta,
  eui = L({
    "messageController.js"() {
      "use strict";

      E(), g8t(), gD(), qt(), Rk(), Oa(), Ve(), Rv1(), Fd(), Js(), Coe(), Lt(), Vi(), kc(), qn(), Rz = class {
        constructor(t, e, n) {
          this._openerService = n, this._messageWidget = new ei(), this._messageListeners = new Pt(), this._mouseOverMessage = !1, this._editor = t, this._visible = Rz.MESSAGE_VISIBLE.bindTo(e);
        }
        static get(t) {
          return t.getContribution(Rz.ID);
        }
        dispose() {
          this._message?.dispose(), this._messageListeners.dispose(), this._messageWidget.dispose(), this._visible.reset();
        }
        isVisible() {
          return this._visible.get();
        }
        showMessage(t, e) {
          R8(cO(t) ? t.value : t), this._visible.set(!0), this._messageWidget.clear(), this._messageListeners.clear(), this._message = cO(t) ? pci(t, {
            actionHandler: {
              callback: i => {
                this.closeMessage(), oPr(this._openerService, i, cO(t) ? t.isTrusted : void 0);
              },
              disposables: this._messageListeners
            }
          }) : void 0, this._messageWidget.value = new sta(this._editor, e, typeof t == "string" ? t : this._message.element), this._messageListeners.add(sn.debounce(this._editor.onDidBlurEditorText, (i, r) => r, 0)(() => {
            this._mouseOverMessage || this._messageWidget.value && iI(Y0(), this._messageWidget.value.getDomNode()) || this.closeMessage();
          })), this._messageListeners.add(this._editor.onDidChangeCursorPosition(() => this.closeMessage())), this._messageListeners.add(this._editor.onDidDispose(() => this.closeMessage())), this._messageListeners.add(this._editor.onDidChangeModel(() => this.closeMessage())), this._messageListeners.add(si(this._messageWidget.value.getDomNode(), Mr.MOUSE_ENTER, () => this._mouseOverMessage = !0, !0)), this._messageListeners.add(si(this._messageWidget.value.getDomNode(), Mr.MOUSE_LEAVE, () => this._mouseOverMessage = !1, !0));
          let n;
          this._messageListeners.add(this._editor.onMouseMove(i => {
            i.target.position && (n ? n.containsPosition(i.target.position) || this.closeMessage() : n = new zt(e.lineNumber - 3, 1, i.target.position.lineNumber + 3, 1));
          }));
        }
        closeMessage() {
          this._visible.reset(), this._messageListeners.clear();
          const t = this._messageWidget.clearAndLeak();
          t && this._messageListeners.add(sta.fadeOut(t));
        }
      }, Rz.ID = "editor.contrib.messageController", Rz.MESSAGE_VISIBLE = new pn("messageVisible", !1, D(1429, null)), Rz = Ae([F(1, Dr), F(2, oc)], Rz), Ydh = Uj.bindToContribution(Rz.get), Zc(new Ydh({
        id: "leaveEditorMessage",
        precondition: Rz.MESSAGE_VISIBLE,
        handler: t => t.closeMessage(),
        kbOpts: {
          weight: 130,
          primary: Xe.Escape
        }
      })), sta = class {
        constructor(t, {
          lineNumber: e,
          column: n
        }, i) {
          this.allowEditorOverflow = !0, this.suppressMouseDown = !1, this._editor = t, this._editor.revealLinesInCenterIfOutsideViewport(e, e, 0), this._position = {
            lineNumber: e,
            column: n
          }, this._domNode = document.createElement("div"), this._domNode.classList.add("monaco-editor-overlaymessage"), this._domNode.style.marginLeft = "-6px";
          const r = document.createElement("div");
          r.classList.add("anchor", "top"), this._domNode.appendChild(r);
          const s = document.createElement("div");
          typeof i == "string" ? (s.classList.add("message"), s.textContent = i) : (i.classList.add("message"), s.appendChild(i)), this._domNode.appendChild(s);
          const o = document.createElement("div");
          o.classList.add("anchor", "below"), this._domNode.appendChild(o), this._editor.addContentWidget(this), this._domNode.classList.add("fadeIn");
        }
        static fadeOut(t) {
          const e = new Pt();
          e.add(On(() => t.dispose())), e.add(si(t.getDomNode(), "animationend", () => e.dispose()));
          const n = setTimeout(() => e.dispose(), 110);
          return e.add(On(() => clearTimeout(n))), t.getDomNode().classList.add("fadeOut"), e;
        }
        dispose() {
          this._editor.removeContentWidget(this);
        }
        getId() {
          return "messageoverlay";
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return {
            position: this._position,
            preference: [1, 2],
            positionAffinity: 1
          };
        }
        afterRender(t) {
          this._domNode.classList.toggle("below", t === 2);
        }
      }, nv(Rz.ID, Rz, 4);
    }
  }),
  Dv1 = L({
    "button.css"() {}
  }),
  Nv1,
  yRe,
  ota,
  ata,
  aPr,
  Xnt = L({
    "button.js"() {
      "use strict";

      E(), qn(), Iyt(), iT(), g8t(), lO(), lR(), AW(), gu(), vs(), pb(), qt(), Rk(), Ve(), na(), Dv1(), Lt(), RW(), Nv1 = {
        buttonBackground: "#0E639C",
        buttonHoverBackground: "#006BB3",
        buttonSeparator: hs.white.toString(),
        buttonForeground: hs.white.toString(),
        buttonBorder: void 0,
        buttonSecondaryBackground: void 0,
        buttonSecondaryForeground: void 0,
        buttonSecondaryHoverBackground: void 0
      }, yRe = class extends at {
        constructor(t, e) {
          super(), this._label = "", this._onDidClick = this._register(new Ze()), this._onDidEscape = this._register(new Ze()), this.options = e, this._element = document.createElement("a"), this._element.classList.add("monaco-button"), this._element.tabIndex = 0, this._element.setAttribute("role", "button"), this._element.classList.toggle("secondary", !!e.secondary);
          const n = e.secondary ? e.buttonSecondaryBackground : e.buttonBackground,
            i = e.secondary ? e.buttonSecondaryForeground : e.buttonForeground;
          this._element.style.color = i || "", this._element.style.backgroundColor = n || "", e.supportShortLabel && (this._labelShortElement = document.createElement("div"), this._labelShortElement.classList.add("monaco-button-label-short"), this._element.appendChild(this._labelShortElement), this._labelElement = document.createElement("div"), this._labelElement.classList.add("monaco-button-label"), this._element.appendChild(this._labelElement), this._element.classList.add("monaco-text-button-with-short-label")), typeof e.title == "string" && this.setTitle(e.title), typeof e.ariaLabel == "string" && this._element.setAttribute("aria-label", e.ariaLabel), t.appendChild(this._element), this._register(dM.addTarget(this._element)), [Mr.CLICK, m1.Tap].forEach(r => {
            this._register(si(this._element, r, s => {
              if (!this.enabled) {
                Md.stop(s);
                return;
              }
              this._onDidClick.fire(s);
            }));
          }), this._register(si(this._element, Mr.KEY_DOWN, r => {
            const s = new tv(r);
            let o = !1;
            this.enabled && (s.equals(3) || s.equals(10)) ? (this._onDidClick.fire(r), o = !0) : s.equals(9) && (this._onDidEscape.fire(r), this._element.blur(), o = !0), o && Md.stop(s, !0);
          })), this._register(si(this._element, Mr.MOUSE_OVER, r => {
            this._element.classList.contains("disabled") || this.updateBackground(!0);
          })), this._register(si(this._element, Mr.MOUSE_OUT, r => {
            this.updateBackground(!1);
          })), this.focusTracker = this._register(U3(this._element)), this._register(this.focusTracker.onDidFocus(() => {
            this.enabled && this.updateBackground(!0);
          })), this._register(this.focusTracker.onDidBlur(() => {
            this.enabled && this.updateBackground(!1);
          }));
        }
        get onDidClick() {
          return this._onDidClick.event;
        }
        get onDidEscape() {
          return this._onDidEscape.event;
        }
        dispose() {
          super.dispose(), this._element.remove();
        }
        getContentElements(t) {
          const e = [];
          for (let n of O6(t)) if (typeof n == "string") {
            if (n = n.trim(), n === "") continue;
            const i = document.createElement("span");
            i.textContent = n, e.push(i);
          } else e.push(n);
          return e;
        }
        updateBackground(t) {
          let e;
          this.options.secondary ? e = t ? this.options.buttonSecondaryHoverBackground : this.options.buttonSecondaryBackground : e = t ? this.options.buttonHoverBackground : this.options.buttonBackground, e && (this._element.style.backgroundColor = e);
        }
        get element() {
          return this._element;
        }
        set label(t) {
          if (this._label === t || cO(this._label) && cO(t) && Cf1(this._label, t)) return;
          this._element.classList.add("monaco-text-button");
          const e = this.options.supportShortLabel ? this._labelElement : this._element;
          if (cO(t)) {
            const i = pci(t, {
              inline: !0
            });
            i.dispose();
            const r = i.element.querySelector("p")?.innerHTML;
            if (r) {
              const s = ioe.sanitize(r, {
                ADD_TAGS: ["b", "i", "u", "code", "span"],
                ALLOWED_ATTR: ["class"],
                RETURN_TRUSTED_TYPE: !0
              });
              e.innerHTML = s;
            } else yE(e);
          } else this.options.supportIcons ? yE(e, ...this.getContentElements(t)) : e.textContent = t;
          let n = "";
          typeof this.options.title == "string" ? n = this.options.title : this.options.title && (n = gch(t)), this.setTitle(n), this._setAriaLabel(), this._label = t;
        }
        get label() {
          return this._label;
        }
        set labelShort(t) {
          !this.options.supportShortLabel || !this._labelShortElement || (this.options.supportIcons ? yE(this._labelShortElement, ...this.getContentElements(t)) : this._labelShortElement.textContent = t);
        }
        _setAriaLabel() {
          typeof this.options.ariaLabel == "string" ? this._element.setAttribute("aria-label", this.options.ariaLabel) : typeof this.options.title == "string" && this._element.setAttribute("aria-label", this.options.title);
        }
        set icon(t) {
          this._setAriaLabel();
          const e = Array.from(this._element.classList).filter(n => n.startsWith("codicon-"));
          this._element.classList.remove(...e), this._element.classList.add(...ni.asClassNameArray(t));
        }
        set enabled(t) {
          t ? (this._element.classList.remove("disabled"), this._element.setAttribute("aria-disabled", String(!1)), this._element.tabIndex = 0) : (this._element.classList.add("disabled"), this._element.setAttribute("aria-disabled", String(!0)));
        }
        get enabled() {
          return !this._element.classList.contains("disabled");
        }
        set checked(t) {
          t ? (this._element.classList.add("checked"), this._element.setAttribute("aria-checked", "true")) : (this._element.classList.remove("checked"), this._element.setAttribute("aria-checked", "false"));
        }
        get checked() {
          return this._element.classList.contains("checked");
        }
        setTitle(t) {
          !this._hover && t !== "" ? this._hover = this._register(lB().setupManagedHover(this.options.hoverDelegate ?? m2("element"), this._element, t)) : this._hover && this._hover.update(t);
        }
        focus() {
          this._element.focus();
        }
        hasFocus() {
          return Hte(this._element);
        }
      }, ota = class extends at {
        constructor(t, e) {
          super(), this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this.element = document.createElement("div"), this.element.classList.add("monaco-button-dropdown"), t.appendChild(this.element), e.hoverDelegate || (e = {
            ...e,
            hoverDelegate: this._register(yHe())
          }), this.primaryButton = this._register(new yRe(this.element, e)), this._register(this.primaryButton.onDidClick(r => this._onDidClick.fire(r))), this.action = this._register(new rl("primaryAction", gch(this.primaryButton.label), void 0, !0, async () => this._onDidClick.fire(void 0))), this.separatorContainer = document.createElement("div"), this.separatorContainer.classList.add("monaco-button-dropdown-separator"), this.separator = document.createElement("div"), this.separatorContainer.appendChild(this.separator), this.element.appendChild(this.separatorContainer);
          const n = e.buttonBorder;
          n && (this.separatorContainer.style.borderTop = "1px solid " + n, this.separatorContainer.style.borderBottom = "1px solid " + n);
          const i = e.secondary ? e.buttonSecondaryBackground : e.buttonBackground;
          this.separatorContainer.style.backgroundColor = i ?? "", this.separator.style.backgroundColor = e.buttonSeparator ?? "", this.dropdownButton = this._register(new yRe(this.element, {
            ...e,
            title: D(1, null),
            supportIcons: !0
          })), this.dropdownButton.element.setAttribute("aria-haspopup", "true"), this.dropdownButton.element.setAttribute("aria-expanded", "false"), this.dropdownButton.element.classList.add("monaco-dropdown-button"), this.dropdownButton.icon = yt.dropDownButton, this._register(this.dropdownButton.onDidClick(r => {
            const s = Array.isArray(e.actions) ? e.actions : e.actions.getActions();
            e.contextMenuProvider.showContextMenu({
              getAnchor: () => this.dropdownButton.element,
              getActions: () => e.addPrimaryActionToDropdown === !1 ? [...s] : [this.action, ...s],
              actionRunner: e.actionRunner,
              onHide: () => this.dropdownButton.element.setAttribute("aria-expanded", "false"),
              layer: e.dropdownLayer
            }), this.dropdownButton.element.setAttribute("aria-expanded", "true");
          }));
        }
        dispose() {
          super.dispose(), this.element.remove();
        }
        set label(t) {
          this.primaryButton.label = t, this.action.label = t;
        }
        set icon(t) {
          this.primaryButton.icon = t;
        }
        set enabled(t) {
          this.primaryButton.enabled = t, this.dropdownButton.enabled = t, this.element.classList.toggle("disabled", !t);
        }
        get enabled() {
          return this.primaryButton.enabled;
        }
        set checked(t) {
          this.primaryButton.checked = t;
        }
        get checked() {
          return this.primaryButton.checked;
        }
        focus() {
          this.primaryButton.focus();
        }
        hasFocus() {
          return this.primaryButton.hasFocus() || this.dropdownButton.hasFocus();
        }
      }, ata = class {
        constructor(t, e) {
          this.options = e, this._element = document.createElement("div"), this._element.classList.add("monaco-description-button"), this._button = new yRe(this._element, e), this._descriptionElement = document.createElement("div"), this._descriptionElement.classList.add("monaco-button-description"), this._element.appendChild(this._descriptionElement), t.appendChild(this._element);
        }
        get onDidClick() {
          return this._button.onDidClick;
        }
        get element() {
          return this._element;
        }
        set label(t) {
          this._button.label = t;
        }
        set icon(t) {
          this._button.icon = t;
        }
        get enabled() {
          return this._button.enabled;
        }
        set enabled(t) {
          this._button.enabled = t;
        }
        set checked(t) {
          this._button.checked = t;
        }
        get checked() {
          return this._button.checked;
        }
        focus() {
          this._button.focus();
        }
        hasFocus() {
          return this._button.hasFocus();
        }
        dispose() {
          this._button.dispose();
        }
        set description(t) {
          this.options.supportIcons ? yE(this._descriptionElement, ...O6(t)) : this._descriptionElement.textContent = t;
        }
      }, aPr = class {
        constructor(t) {
          this.container = t, this._buttons = [], this._buttonStore = new Pt();
        }
        dispose() {
          this._buttonStore.dispose();
        }
        get buttons() {
          return this._buttons;
        }
        clear() {
          this._buttonStore.clear(), this._buttons.length = 0;
        }
        addButton(t) {
          const e = this._buttonStore.add(new yRe(this.container, t));
          return this.pushButton(e), e;
        }
        addButtonWithDescription(t) {
          const e = this._buttonStore.add(new ata(this.container, t));
          return this.pushButton(e), e;
        }
        addButtonWithDropdown(t) {
          const e = this._buttonStore.add(new ota(this.container, t));
          return this.pushButton(e), e;
        }
        pushButton(t) {
          this._buttons.push(t);
          const e = this._buttons.length - 1;
          this._buttonStore.add(si(t.element, Mr.KEY_DOWN, n => {
            const i = new tv(n);
            let r = !0,
              s;
            i.equals(15) ? s = e > 0 ? e - 1 : this._buttons.length - 1 : i.equals(17) ? s = e === this._buttons.length - 1 ? 0 : e + 1 : r = !1, r && typeof s == "number" && (this._buttons[s].focus(), Md.stop(n, !0));
          }));
        }
      };
    }
  }),
  Xdh = L({
    "actionWidget.css"() {}
  }),
  Lv1 = L({
    "keybindingLabel.css"() {}
  }),
  tui,
  lta,
  eSt,
  P8t = L({
    "keybindingLabel.js"() {
      "use strict";

      E(), qn(), RW(), lR(), w8t(), Ve(), sp(), Lv1(), Lt(), tui = wi, lta = {
        keybindingLabelBackground: void 0,
        keybindingLabelForeground: void 0,
        keybindingLabelBorder: void 0,
        keybindingLabelBottomBorder: void 0,
        keybindingLabelShadow: void 0
      }, eSt = class iuy extends at {
        constructor(e, n, i) {
          super(), this.os = n, this.keyElements = new Set(), this.options = i || Object.create(null);
          const r = this.options.keybindingLabelForeground;
          this.domNode = gr(e, tui(".monaco-keybinding")), r && (this.domNode.style.color = r), this.hover = this._register(lB().setupManagedHover(m2("mouse"), this.domNode, "")), this.didEverRender = !1, e.appendChild(this.domNode);
        }
        get element() {
          return this.domNode;
        }
        set(e, n) {
          this.didEverRender && this.keybinding === e && iuy.areSame(this.matches, n) || (this.keybinding = e, this.matches = n, this.render());
        }
        render() {
          if (this.clear(), this.keybinding) {
            const e = this.keybinding.getChords();
            e[0] && this.renderChord(this.domNode, e[0], this.matches ? this.matches.firstPart : null);
            for (let i = 1; i < e.length; i++) gr(this.domNode, tui("span.monaco-keybinding-key-chord-separator", void 0, " ")), this.renderChord(this.domNode, e[i], this.matches ? this.matches.chordPart : null);
            const n = this.options.disableTitle ?? !1 ? void 0 : this.keybinding.getAriaLabel() || void 0;
            this.hover.update(n), this.domNode.setAttribute("aria-label", n || "");
          } else this.options && this.options.renderUnboundKeybindings && this.renderUnbound(this.domNode);
          this.didEverRender = !0;
        }
        clear() {
          ay(this.domNode), this.keyElements.clear();
        }
        renderChord(e, n, i) {
          const r = k8t.modifierLabels[this.os];
          n.ctrlKey && this.renderKey(e, r.ctrlKey, !!i?.ctrlKey, r.separator), n.shiftKey && this.renderKey(e, r.shiftKey, !!i?.shiftKey, r.separator), n.altKey && this.renderKey(e, r.altKey, !!i?.altKey, r.separator), n.metaKey && this.renderKey(e, r.metaKey, !!i?.metaKey, r.separator);
          const s = n.keyLabel;
          s && this.renderKey(e, s, !!i?.keyCode, "");
        }
        renderKey(e, n, i, r) {
          gr(e, this.createKeyElement(n, i ? ".highlight" : "")), r && gr(e, tui("span.monaco-keybinding-key-separator", void 0, r));
        }
        renderUnbound(e) {
          gr(e, this.createKeyElement(D(25, null)));
        }
        createKeyElement(e, n = "") {
          const i = tui("span.monaco-keybinding-key" + n, void 0, e);
          return this.keyElements.add(i), this.options.keybindingLabelBackground && (i.style.backgroundColor = this.options.keybindingLabelBackground), this.options.keybindingLabelBorder && (i.style.borderColor = this.options.keybindingLabelBorder), this.options.keybindingLabelBottomBorder && (i.style.borderBottomColor = this.options.keybindingLabelBottomBorder), this.options.keybindingLabelShadow && (i.style.boxShadow = `inset 0 -1px 0 ${this.options.keybindingLabelShadow}`), i;
        }
        static areSame(e, n) {
          return e === n || !e && !n ? !0 : !!e && !!n && Jh(e.firstPart, n.firstPart) && Jh(e.chordPart, n.chordPart);
        }
      };
    }
  }),
  WI,
  ED = L({
    "layoutService.js"() {
      "use strict";

      E(), kt(), WI = Qn("layoutService");
    }
  });
function Ov1(t) {
  if (t.kind === "action") return t.label;
}
function Qdh(t) {
  return t.replace(/\r\n|\r|\n/g, " ");
}