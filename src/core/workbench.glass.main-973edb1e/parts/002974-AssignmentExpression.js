bnn = class zvu {
        #e = new AbortController();
        #t = null;
        #i = null;
        #n = new Map();
        #r = new Map();
        #s = null;
        #o = null;
        #a = null;
        #c = new qS_();
        #l = null;
        #h = null;
        #d = null;
        #p = 0;
        #g = new Set();
        #m = null;
        #u = null;
        #f = new Set();
        _editorUndoBar = null;
        #v = !1;
        #b = !1;
        #_ = !1;
        #C = null;
        #k = null;
        #y = null;
        #E = null;
        #w = !1;
        #T = null;
        #R = new WS_();
        #x = !1;
        #A = !1;
        #F = !1;
        #M = null;
        #N = null;
        #B = null;
        #L = null;
        #G = null;
        #I = Fw.NONE;
        #S = new Set();
        #D = null;
        #U = null;
        #$ = null;
        #V = null;
        #z = null;
        #K = {
          isEditing: !1,
          isEmpty: !0,
          hasSomethingToUndo: !1,
          hasSomethingToRedo: !1,
          hasSelectedEditor: !1,
          hasSelectedText: !1
        };
        #H = [0, 0];
        #O = null;
        #q = null;
        #Z = null;
        #J = null;
        #j = null;
        static TRANSLATE_SMALL = 1;
        static TRANSLATE_BIG = 10;
        static get _keyboardManager() {
          const e = zvu.prototype,
            n = o => o.#q.contains(document.activeElement) && document.activeElement.tagName !== "BUTTON" && o.hasSomethingToControl(),
            i = (o, {
              target: a
            }) => {
              if (a instanceof HTMLInputElement) {
                const {
                  type: l
                } = a;
                return l !== "text" && l !== "number";
              }
              return !0;
            },
            r = this.TRANSLATE_SMALL,
            s = this.TRANSLATE_BIG;
          return nE(this, "_keyboardManager", new I9n([[["ctrl+a", "mac+meta+a"], e.selectAll, {
            checker: i
          }], [["ctrl+z", "mac+meta+z"], e.undo, {
            checker: i
          }], [["ctrl+y", "ctrl+shift+z", "mac+meta+shift+z", "ctrl+shift+Z", "mac+meta+shift+Z"], e.redo, {
            checker: i
          }], [["Backspace", "alt+Backspace", "ctrl+Backspace", "shift+Backspace", "mac+Backspace", "mac+alt+Backspace", "mac+ctrl+Backspace", "Delete", "ctrl+Delete", "shift+Delete", "mac+Delete"], e.delete, {
            checker: i
          }], [["Enter", "mac+Enter"], e.addNewEditorFromKeyboard, {
            checker: (o, {
              target: a
            }) => !(a instanceof HTMLButtonElement) && o.#q.contains(a) && !o.isEnterHandled
          }], [[" ", "mac+ "], e.addNewEditorFromKeyboard, {
            checker: (o, {
              target: a
            }) => !(a instanceof HTMLButtonElement) && o.#q.contains(document.activeElement)
          }], [["Escape", "mac+Escape"], e.unselectAll], [["ArrowLeft", "mac+ArrowLeft"], e.translateSelectedEditors, {
            args: [-r, 0],
            checker: n
          }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], e.translateSelectedEditors, {
            args: [-s, 0],
            checker: n
          }], [["ArrowRight", "mac+ArrowRight"], e.translateSelectedEditors, {
            args: [r, 0],
            checker: n
          }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], e.translateSelectedEditors, {
            args: [s, 0],
            checker: n
          }], [["ArrowUp", "mac+ArrowUp"], e.translateSelectedEditors, {
            args: [0, -r],
            checker: n
          }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], e.translateSelectedEditors, {
            args: [0, -s],
            checker: n
          }], [["ArrowDown", "mac+ArrowDown"], e.translateSelectedEditors, {
            args: [0, r],
            checker: n
          }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], e.translateSelectedEditors, {
            args: [0, s],
            checker: n
          }]]));
        }
        constructor(e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
          const b = this._signal = this.#e.signal;
          this.#q = e, this.#Z = n, this.#J = i, this.#s = r, this.#l = s, this.#U = o, this.#z = l, this._eventBus = a, a._on("editingaction", this.onEditingAction.bind(this), {
            signal: b
          }), a._on("pagechanging", this.onPageChanging.bind(this), {
            signal: b
          }), a._on("scalechanging", this.onScaleChanging.bind(this), {
            signal: b
          }), a._on("rotationchanging", this.onRotationChanging.bind(this), {
            signal: b
          }), a._on("setpreference", this.onSetPreference.bind(this), {
            signal: b
          }), a._on("switchannotationeditorparams", y => this.updateParams(y.type, y.value), {
            signal: b
          }), window.addEventListener("pointerdown", () => {
            this.#A = !0;
          }, {
            capture: !0,
            signal: b
          }), window.addEventListener("pointerup", () => {
            this.#A = !1;
          }, {
            capture: !0,
            signal: b
          }), this.#le(), this.#he(), this.#te(), this.#o = l.annotationStorage, this.#C = l.filterFactory, this.#$ = c, this.#E = u || null, this.#v = d, this.#b = h, this.#_ = p, this.#G = f || null, this.viewParameters = {
            realScale: wMt.PDF_TO_CSS_UNITS,
            rotation: 0
          }, this.isShiftKeyDown = !1, this._editorUndoBar = g || null, this._supportsPinchToZoom = _ !== !1, s?.setSidebarUiManager(this);
        }
        destroy() {
          this.#j?.resolve(), this.#j = null, this.#e?.abort(), this.#e = null, this._signal = null;
          for (const e of this.#r.values()) e.destroy();
          this.#r.clear(), this.#n.clear(), this.#f.clear(), this.#L?.clear(), this.#t = null, this.#S.clear(), this.#c.destroy(), this.#s?.destroy(), this.#l?.destroy(), this.#U?.destroy(), this.#T?.hide(), this.#T = null, this.#B?.destroy(), this.#B = null, this.#i = null, this.#k && (clearTimeout(this.#k), this.#k = null), this.#O && (clearTimeout(this.#O), this.#O = null), this._editorUndoBar?.destroy(), this.#z = null;
        }
        combinedSignal(e) {
          return AbortSignal.any([this._signal, e.signal]);
        }
        get mlManager() {
          return this.#G;
        }
        get useNewAltTextFlow() {
          return this.#b;
        }
        get useNewAltTextWhenAddingImage() {
          return this.#_;
        }
        get hcmFilter() {
          return nE(this, "hcmFilter", this.#$ ? this.#C.addHCMFilter(this.#$.foreground, this.#$.background) : "none");
        }
        get direction() {
          return nE(this, "direction", getComputedStyle(this.#q).direction);
        }
        get _highlightColors() {
          return nE(this, "_highlightColors", this.#E ? new Map(this.#E.split(",").map(e => ((e = e.split("=").map(n => n.trim()))[1] = e[1].toUpperCase(), e))) : null);
        }
        get highlightColors() {
          const {
            _highlightColors: e
          } = this;
          if (!e) return nE(this, "highlightColors", null);
          const n = new Map(),
            i = !!this.#$;
          for (const [r, s] of e) {
            const o = r.endsWith("_HCM");
            i && o ? n.set(r.replace("_HCM", ""), s) : i || o || n.set(r, s);
          }
          return nE(this, "highlightColors", n);
        }
        get highlightColorNames() {
          return nE(this, "highlightColorNames", this.highlightColors ? new Map(Array.from(this.highlightColors, e => e.reverse())) : null);
        }
        getNonHCMColor(e) {
          if (!this._highlightColors) return e;
          const n = this.highlightColorNames.get(e);
          return this._highlightColors.get(n) || e;
        }
        getNonHCMColorName(e) {
          return this.highlightColorNames.get(e) || e;
        }
        setCurrentDrawingSession(e) {
          e ? (this.unselectAll(), this.disableUserSelect(!0)) : this.disableUserSelect(!1), this.#d = e;
        }
        setMainHighlightColorPicker(e) {
          this.#B = e;
        }
        editAltText(e, n = !1) {
          this.#s?.editAltText(this, e, n);
        }
        hasCommentManager() {
          return !!this.#l;
        }
        editComment(e, n, i, r) {
          this.#l?.showDialog(this, e, n, i, r);
        }
        selectComment(e, n) {
          this.#r.get(e)?.getEditorByUID(n)?.toggleComment(!0, !0);
        }
        updateComment(e) {
          this.#l?.updateComment(e.getData());
        }
        updatePopupColor(e) {
          this.#l?.updatePopupColor(e);
        }
        removeComment(e) {
          this.#l?.removeComments([e.uid]);
        }
        toggleComment(e, n, i = void 0) {
          this.#l?.toggleCommentPopup(e, n, i);
        }
        makeCommentColor(e, n) {
          return e && this.#l?.makeCommentColor(e, n) || null;
        }
        getCommentDialogElement() {
          return this.#l?.dialogElement || null;
        }
        async waitForEditorsRendered(e) {
          if (this.#r.has(e - 1)) return;
          const {
              resolve: n,
              promise: i
            } = Promise.withResolvers(),
            r = s => {
              s.pageNumber === e && (this._eventBus._off("editorsrendered", r), n());
            };
          this._eventBus.on("editorsrendered", r), await i;
        }
        getSignature(e) {
          this.#U?.getSignature({
            uiManager: this,
            editor: e
          });
        }
        get signatureManager() {
          return this.#U;
        }
        switchToMode(e, n) {
          this._eventBus.on("annotationeditormodechanged", n, {
            once: !0,
            signal: this._signal
          }), this._eventBus.dispatch("showannotationeditorui", {
            source: this,
            mode: e
          });
        }
        setPreference(e, n) {
          this._eventBus.dispatch("setpreference", {
            source: this,
            name: e,
            value: n
          });
        }
        onSetPreference({
          name: e,
          value: n
        }) {
          e === "enableNewAltTextWhenAddingImage" && (this.#_ = n);
        }
        onPageChanging({
          pageNumber: e
        }) {
          this.#p = e - 1;
        }
        focusMainContainer() {
          this.#q.focus();
        }
        findParent(e, n) {
          for (const i of this.#r.values()) {
            const {
              x: r,
              y: s,
              width: o,
              height: a
            } = i.div.getBoundingClientRect();
            if (e >= r && e <= r + o && n >= s && n <= s + a) return i;
          }
          return null;
        }
        disableUserSelect(e = !1) {
          this.#Z.classList.toggle("noUserSelect", e);
        }
        addShouldRescale(e) {
          this.#f.add(e);
        }
        removeShouldRescale(e) {
          this.#f.delete(e);
        }
        onScaleChanging({
          scale: e
        }) {
          this.commitOrRemove(), this.viewParameters.realScale = e * wMt.PDF_TO_CSS_UNITS;
          for (const n of this.#f) n.onScaleChanging();
          this.#d?.onScaleChanging();
        }
        onRotationChanging({
          pagesRotation: e
        }) {
          this.commitOrRemove(), this.viewParameters.rotation = e;
        }
        #Q({
          anchorNode: e
        }) {
          return e.nodeType === Node.TEXT_NODE ? e.parentElement : e;
        }
        #ee(e) {
          const {
            currentLayer: n
          } = this;
          if (n.hasTextLayer(e)) return n;
          for (const i of this.#r.values()) if (i.hasTextLayer(e)) return i;
          return null;
        }
        highlightSelection(e = "", n = !1) {
          const i = document.getSelection();
          if (!i || i.isCollapsed) return;
          const {
              anchorNode: r,
              anchorOffset: s,
              focusNode: o,
              focusOffset: a
            } = i,
            l = i.toString(),
            c = this.#Q(i).closest(".textLayer"),
            u = this.getSelectionBoxes(c);
          if (!u) return;
          i.empty();
          const d = this.#ee(c),
            h = this.#I === Fw.NONE,
            p = () => {
              const f = d?.createAndAddNewEditor({
                x: 0,
                y: 0
              }, !1, {
                methodOfCreation: e,
                boxes: u,
                anchorNode: r,
                anchorOffset: s,
                focusNode: o,
                focusOffset: a,
                text: l
              });
              h && this.showAllEditors("highlight", !0, !0), n && f?.editComment();
            };
          h ? this.switchToMode(Fw.HIGHLIGHT, p) : p();
        }
        commentSelection(e = "") {
          this.highlightSelection(e, !0);
        }
        #oe() {
          const e = document.getSelection();
          if (!e || e.isCollapsed) return;
          const n = this.#Q(e).closest(".textLayer"),
            i = this.getSelectionBoxes(n);
          i && (this.#T ||= new HS_(this), this.#T.show(n, i, this.direction === "ltr"));
        }
        getAndRemoveDataFromAnnotationStorage(e) {
          if (!this.#o) return null;
          const n = `${k9n}${e}`,
            i = this.#o.getRawValue(n);
          return i && this.#o.remove(n), i;
        }
        addToAnnotationStorage(e) {
          e.isEmpty() || !this.#o || this.#o.has(e.id) || this.#o.setValue(e.id, e);
        }
        a11yAlert(e, n = null) {
          const i = this.#J;
          i && (i.setAttribute("data-l10n-id", e), n ? i.setAttribute("data-l10n-args", JSON.stringify(n)) : i.removeAttribute("data-l10n-args"));
        }
        #ae() {
          const e = document.getSelection();
          if (!e || e.isCollapsed) {
            this.#D && (this.#T?.hide(), this.#D = null, this.#P({
              hasSelectedText: !1
            }));
            return;
          }
          const {
            anchorNode: n
          } = e;
          if (n === this.#D) return;
          const i = this.#Q(e).closest(".textLayer");
          if (i) {
            if (this.#T?.hide(), this.#D = n, this.#P({
              hasSelectedText: !0
            }), (this.#I === Fw.HIGHLIGHT || this.#I === Fw.NONE) && (this.#I === Fw.HIGHLIGHT && this.showAllEditors("highlight", !0, !0), this.#w = this.isShiftKeyDown, !this.isShiftKeyDown)) {
              const r = this.#I === Fw.HIGHLIGHT ? this.#ee(i) : null;
              if (r?.toggleDrawing(), this.#A) {
                const s = new AbortController(),
                  o = this.combinedSignal(s),
                  a = l => {
                    (l.type !== "pointerup" || l.button === 0) && (s.abort(), r?.toggleDrawing(!0), l.type === "pointerup" && this.#Y("main_toolbar"));
                  };
                window.addEventListener("pointerup", a, {
                  signal: o
                }), window.addEventListener("blur", a, {
                  signal: o
                });
              } else r?.toggleDrawing(!0), this.#Y("main_toolbar");
            }
          } else this.#D && (this.#T?.hide(), this.#D = null, this.#P({
            hasSelectedText: !1
          }));
        }
        #Y(e = "") {
          this.#I === Fw.HIGHLIGHT ? this.highlightSelection(e) : this.#v && this.#oe();
        }
        #le() {
          document.addEventListener("selectionchange", this.#ae.bind(this), {
            signal: this._signal
          });
        }
        #ce() {
          if (this.#y) return;
          this.#y = new AbortController();
          const e = this.combinedSignal(this.#y);
          window.addEventListener("focus", this.focus.bind(this), {
            signal: e
          }), window.addEventListener("blur", this.blur.bind(this), {
            signal: e
          });
        }
        #ue() {
          this.#y?.abort(), this.#y = null;
        }
        blur() {
          if (this.isShiftKeyDown = !1, this.#w && (this.#w = !1, this.#Y("main_toolbar")), !this.hasSelection) return;
          const {
            activeElement: e
          } = document;
          for (const n of this.#S) if (n.div.contains(e)) {
            this.#N = [n, e], n._focusEventsAllowed = !1;
            break;
          }
        }
        focus() {
          if (!this.#N) return;
          const [e, n] = this.#N;
          this.#N = null, n.addEventListener("focusin", () => {
            e._focusEventsAllowed = !0;
          }, {
            once: !0,
            signal: this._signal
          }), n.focus();
        }
        #te() {
          if (this.#M) return;
          this.#M = new AbortController();
          const e = this.combinedSignal(this.#M);
          window.addEventListener("keydown", this.keydown.bind(this), {
            signal: e
          }), window.addEventListener("keyup", this.keyup.bind(this), {
            signal: e
          });
        }
        #de() {
          this.#M?.abort(), this.#M = null;
        }
        #ne() {
          if (this.#h) return;
          this.#h = new AbortController();
          const e = this.combinedSignal(this.#h);
          document.addEventListener("copy", this.copy.bind(this), {
            signal: e
          }), document.addEventListener("cut", this.cut.bind(this), {
            signal: e
          }), document.addEventListener("paste", this.paste.bind(this), {
            signal: e
          });
        }
        #ie() {
          this.#h?.abort(), this.#h = null;
        }
        #he() {
          const e = this._signal;
          document.addEventListener("dragover", this.dragOver.bind(this), {
            signal: e
          }), document.addEventListener("drop", this.drop.bind(this), {
            signal: e
          });
        }
        addEditListeners() {
          this.#te(), this.#ne();
        }
        removeEditListeners() {
          this.#de(), this.#ie();
        }
        dragOver(e) {
          for (const {
            type: n
          } of e.dataTransfer.items) for (const i of this.#u) if (i.isHandlingMimeForPasting(n)) {
            e.dataTransfer.dropEffect = "copy", e.preventDefault();
            return;
          }
        }
        drop(e) {
          for (const n of e.dataTransfer.items) for (const i of this.#u) if (i.isHandlingMimeForPasting(n.type)) {
            i.paste(n, this.currentLayer), e.preventDefault();
            return;
          }
        }
        copy(e) {
          if (e.preventDefault(), this.#t?.commitOrRemove(), !this.hasSelection) return;
          const n = [];
          for (const i of this.#S) {
            const r = i.serialize(!0);
            r && n.push(r);
          }
          n.length !== 0 && e.clipboardData.setData("application/pdfjs", JSON.stringify(n));
        }
        cut(e) {
          this.copy(e), this.delete();
        }
        async paste(e) {
          e.preventDefault();
          const {
            clipboardData: n
          } = e;
          for (const s of n.items) for (const o of this.#u) if (o.isHandlingMimeForPasting(s.type)) {
            o.paste(s, this.currentLayer);
            return;
          }
          let i = n.getData("application/pdfjs");
          if (!i) return;
          try {
            i = JSON.parse(i);
          } catch (s) {
            SC(`paste: "${s.message}".`);
            return;
          }
          if (!Array.isArray(i)) return;
          this.unselectAll();
          const r = this.currentLayer;
          try {
            const s = [];
            for (const l of i) {
              const c = await r.deserialize(l);
              if (!c) return;
              s.push(c);
            }
            const o = () => {
                for (const l of s) this.#re(l);
                this.#se(s);
              },
              a = () => {
                for (const l of s) l.remove();
              };
            this.addCommands({
              cmd: o,
              undo: a,
              mustExec: !0
            });
          } catch (s) {
            SC(`paste: "${s.message}".`);
          }
        }
        keydown(e) {
          this.isShiftKeyDown || e.key !== "Shift" || (this.isShiftKeyDown = !0), this.#I === Fw.NONE || this.isEditorHandlingKeyboard || zvu._keyboardManager.exec(this, e);
        }
        keyup(e) {
          this.isShiftKeyDown && e.key === "Shift" && (this.isShiftKeyDown = !1, this.#w && (this.#w = !1, this.#Y("main_toolbar")));
        }
        onEditingAction({
          name: e
        }) {
          switch (e) {
            case "undo":
            case "redo":
            case "delete":
            case "selectAll":
              this[e]();
              break;
            case "highlightSelection":
              this.highlightSelection("context_menu");
              break;
            case "commentSelection":
              this.commentSelection("context_menu");
          }
        }
        #P(e) {
          Object.entries(e).some(([n, i]) => this.#K[n] !== i) && (this._eventBus.dispatch("annotationeditorstateschanged", {
            source: this,
            details: Object.assign(this.#K, e)
          }), this.#I === Fw.HIGHLIGHT && e.hasSelectedEditor === !1 && this.#W([[Jx.HIGHLIGHT_FREE, !0]]));
        }
        #W(e) {
          this._eventBus.dispatch("annotationeditorparamschanged", {
            source: this,
            details: e
          });
        }
        setEditingState(e) {
          e ? (this.#ce(), this.#ne(), this.#P({
            isEditing: this.#I !== Fw.NONE,
            isEmpty: this.#X(),
            hasSomethingToUndo: this.#c.hasSomethingToUndo(),
            hasSomethingToRedo: this.#c.hasSomethingToRedo(),
            hasSelectedEditor: !1
          })) : (this.#ue(), this.#ie(), this.#P({
            isEditing: !1
          }), this.disableUserSelect(!1));
        }
        registerEditorTypes(e) {
          if (!this.#u) {
            this.#u = e;
            for (const n of this.#u) this.#W(n.defaultPropertiesToUpdate);
          }
        }
        getId() {
          return this.#R.id;
        }
        get currentLayer() {
          return this.#r.get(this.#p);
        }
        getLayer(e) {
          return this.#r.get(e);
        }
        get currentPageIndex() {
          return this.#p;
        }
        addLayer(e) {
          this.#r.set(e.pageIndex, e), this.#x ? e.enable() : e.disable();
        }
        removeLayer(e) {
          this.#r.delete(e.pageIndex);
        }
        async updateMode(e, n = null, i = !1, r = !1, s = !1) {
          if (this.#I !== e) {
            if (this.#j && (await this.#j.promise, !this.#j)) return;
            if (this.#j = Promise.withResolvers(), this.#d?.commitOrRemove(), this.#I === Fw.POPUP && this.#l?.hideSidebar(), this.#l?.destroyPopup(), this.#I = e, e !== Fw.NONE) {
              for (const o of this.#n.values()) o.addStandaloneCommentButton();
              e === Fw.SIGNATURE && (await this.#U?.loadSignatures()), this.setEditingState(!0), await this.#pe(), this.unselectAll();
              for (const o of this.#r.values()) o.updateMode(e);
              if (e === Fw.POPUP) {
                this.#i ||= await this.#z.getAnnotationsByType(new Set(this.#u.map(l => l._editorType)));
                const o = new Set(),
                  a = [];
                for (const l of this.#n.values()) {
                  const {
                    annotationElementId: c,
                    hasComment: u,
                    deleted: d
                  } = l;
                  c && o.add(c), u && !d && a.push(l.getData());
                }
                for (const l of this.#i) {
                  const {
                    id: c,
                    popupRef: u,
                    contentsObj: d
                  } = l;
                  u && d?.str && !o.has(c) && !this.#g.has(c) && a.push(l);
                }
                this.#l?.showSidebar(a);
              }
              if (n) {
                for (const o of this.#n.values()) o.uid === n ? (this.setSelected(o), s ? o.editComment() : r ? o.enterInEditMode() : o.focus()) : o.unselect();
                this.#j.resolve();
              } else i && this.addNewEditorFromKeyboard(), this.#j.resolve();
            } else {
              this.setEditingState(!1), this.#me();
              for (const o of this.#n.values()) o.hideStandaloneCommentButton();
              this._editorUndoBar?.hide(), this.toggleComment(null), this.#j.resolve();
            }
          }
        }
        addNewEditorFromKeyboard() {
          this.currentLayer.canCreateNewEmptyEditor() && this.currentLayer.addNewEditor();
        }
        updateToolbar(e) {
          e.mode !== this.#I && this._eventBus.dispatch("switchannotationeditormode", {
            source: this,
            ...e
          });
        }
        updateParams(e, n) {
          if (this.#u) {
            switch (e) {
              case Jx.CREATE:
                this.currentLayer.addNewEditor(n);
                return;
              case Jx.HIGHLIGHT_SHOW_ALL:
                this._eventBus.dispatch("reporttelemetry", {
                  source: this,
                  details: {
                    type: "editing",
                    data: {
                      type: "highlight",
                      action: "toggle_visibility"
                    }
                  }
                }), (this.#V ||= new Map()).set(e, n), this.showAllEditors("highlight", n);
            }
            if (this.hasSelection) for (const i of this.#S) i.updateParams(e, n);else for (const i of this.#u) i.updateDefaultParams(e, n);
          }
        }
        showAllEditors(e, n, i = !1) {
          for (const r of this.#n.values()) r.editorType === e && r.show(n);
          (this.#V?.get(Jx.HIGHLIGHT_SHOW_ALL) ?? !0) !== n && this.#W([[Jx.HIGHLIGHT_SHOW_ALL, n]]);
        }
        enableWaiting(e = !1) {
          if (this.#F !== e) {
            this.#F = e;
            for (const n of this.#r.values()) e ? n.disableClick() : n.enableClick(), n.div.classList.toggle("waiting", e);
          }
        }
        async #pe() {
          if (!this.#x) {
            this.#x = !0;
            const e = [];
            for (const n of this.#r.values()) e.push(n.enable());
            await Promise.all(e);
            for (const n of this.#n.values()) n.enable();
          }
        }
        #me() {
          if (this.unselectAll(), this.#x) {
            this.#x = !1;
            for (const e of this.#r.values()) e.disable();
            for (const e of this.#n.values()) e.disable();
          }
        }
        *getEditors(e) {
          for (const n of this.#n.values()) n.pageIndex === e && (yield n);
        }
        getEditor(e) {
          return this.#n.get(e);
        }
        addEditor(e) {
          this.#n.set(e.id, e);
        }
        removeEditor(e) {
          e.div.contains(document.activeElement) && (this.#k && clearTimeout(this.#k), this.#k = setTimeout(() => {
            this.focusMainContainer(), this.#k = null;
          }, 0)), this.#n.delete(e.id), e.annotationElementId && this.#L?.delete(e.annotationElementId), this.unselect(e), e.annotationElementId && this.#g.has(e.annotationElementId) || this.#o?.remove(e.id);
        }
        addDeletedAnnotationElement(e) {
          this.#g.add(e.annotationElementId), this.addChangedExistingAnnotation(e), e.deleted = !0;
        }
        isDeletedAnnotationElement(e) {
          return this.#g.has(e);
        }
        removeDeletedAnnotationElement(e) {
          this.#g.delete(e.annotationElementId), this.removeChangedExistingAnnotation(e), e.deleted = !1;
        }
        #re(e) {
          const n = this.#r.get(e.pageIndex);
          n ? n.addOrRebuild(e) : (this.addEditor(e), this.addToAnnotationStorage(e));
        }
        setActiveEditor(e) {
          this.#t !== e && (this.#t = e, e && this.#W(e.propertiesToUpdate));
        }
        get #fe() {
          let e = null;
          for (e of this.#S);
          return e;
        }
        updateUI(e) {
          this.#fe === e && this.#W(e.propertiesToUpdate);
        }
        updateUIForDefaultProperties(e) {
          this.#W(e.defaultPropertiesToUpdate);
        }
        toggleSelected(e) {
          this.#S.has(e) ? (this.#S.delete(e), e.unselect(), this.#P({
            hasSelectedEditor: this.hasSelection
          })) : (this.#S.add(e), e.select(), this.#W(e.propertiesToUpdate), this.#P({
            hasSelectedEditor: !0
          }));
        }
        setSelected(e) {
          this.updateToolbar({
            mode: e.mode,
            editId: e.id
          }), this.#d?.commitOrRemove();
          for (const n of this.#S) n !== e && n.unselect();
          this.#S.clear(), this.#S.add(e), e.select(), this.#W(e.propertiesToUpdate), this.#P({
            hasSelectedEditor: !0
          });
        }
        isSelected(e) {
          return this.#S.has(e);
        }
        get firstSelectedEditor() {
          return this.#S.values().next().value;
        }
        unselect(e) {
          e.unselect(), this.#S.delete(e), this.#P({
            hasSelectedEditor: this.hasSelection
          });
        }
        get hasSelection() {
          return this.#S.size !== 0;
        }
        get isEnterHandled() {
          return this.#S.size === 1 && this.firstSelectedEditor.isEnterHandled;
        }
        undo() {
          this.#c.undo(), this.#P({
            hasSomethingToUndo: this.#c.hasSomethingToUndo(),
            hasSomethingToRedo: !0,
            isEmpty: this.#X()
          }), this._editorUndoBar?.hide();
        }
        redo() {
          this.#c.redo(), this.#P({
            hasSomethingToUndo: !0,
            hasSomethingToRedo: this.#c.hasSomethingToRedo(),
            isEmpty: this.#X()
          });
        }
        addCommands(e) {
          this.#c.add(e), this.#P({
            hasSomethingToUndo: !0,
            hasSomethingToRedo: !1,
            isEmpty: this.#X()
          });
        }
        cleanUndoStack(e) {
          this.#c.cleanType(e);
        }
        #X() {
          if (this.#n.size === 0) return !0;
          if (this.#n.size === 1) for (const e of this.#n.values()) return e.isEmpty();
          return !1;
        }
        delete() {
          this.commitOrRemove();
          const e = this.currentLayer?.endDrawingSession(!0);
          if (!this.hasSelection && !e) return;
          const n = e ? [e] : [...this.#S],
            i = () => {
              for (const r of n) this.#re(r);
            };
          this.addCommands({
            cmd: () => {
              this._editorUndoBar?.show(i, n.length === 1 ? n[0].editorType : n.length);
              for (const r of n) r.remove();
            },
            undo: i,
            mustExec: !0
          });
        }
        commitOrRemove() {
          this.#t?.commitOrRemove();
        }
        hasSomethingToControl() {
          return this.#t || this.hasSelection;
        }
        #se(e) {
          for (const n of this.#S) n.unselect();
          this.#S.clear();
          for (const n of e) n.isEmpty() || (this.#S.add(n), n.select());
          this.#P({
            hasSelectedEditor: this.hasSelection
          });
        }
        selectAll() {
          for (const e of this.#S) e.commit();
          this.#se(this.#n.values());
        }
        unselectAll() {
          if (!(this.#t && (this.#t.commitOrRemove(), this.#I !== Fw.NONE)) && !this.#d?.commitOrRemove() && this.hasSelection) {
            for (const e of this.#S) e.unselect();
            this.#S.clear(), this.#P({
              hasSelectedEditor: !1
            });
          }
        }
        translateSelectedEditors(e, n, i = !1) {
          if (i || this.commitOrRemove(), !this.hasSelection) return;
          this.#H[0] += e, this.#H[1] += n;
          const [r, s] = this.#H,
            o = [...this.#S];
          this.#O && clearTimeout(this.#O), this.#O = setTimeout(() => {
            this.#O = null, this.#H[0] = this.#H[1] = 0, this.addCommands({
              cmd: () => {
                for (const a of o) this.#n.has(a.id) && (a.translateInPage(r, s), a.translationDone());
              },
              undo: () => {
                for (const a of o) this.#n.has(a.id) && (a.translateInPage(-r, -s), a.translationDone());
              },
              mustExec: !1
            });
          }, 1e3);
          for (const a of o) a.translateInPage(e, n), a.translationDone();
        }
        setUpDragSession() {
          if (this.hasSelection) {
            this.disableUserSelect(!0), this.#m = new Map();
            for (const e of this.#S) this.#m.set(e, {
              savedX: e.x,
              savedY: e.y,
              savedPageIndex: e.pageIndex,
              newX: 0,
              newY: 0,
              newPageIndex: -1
            });
          }
        }
        endDragSession() {
          if (!this.#m) return !1;
          this.disableUserSelect(!1);
          const e = this.#m;
          this.#m = null;
          let n = !1;
          for (const [{
            x: r,
            y: s,
            pageIndex: o
          }, a] of e) a.newX = r, a.newY = s, a.newPageIndex = o, n ||= r !== a.savedX || s !== a.savedY || o !== a.savedPageIndex;
          if (!n) return !1;
          const i = (r, s, o, a) => {
            if (this.#n.has(r.id)) {
              const l = this.#r.get(a);
              l ? r._setParentAndPosition(l, s, o) : (r.pageIndex = a, r.x = s, r.y = o);
            }
          };
          return this.addCommands({
            cmd: () => {
              for (const [r, {
                newX: s,
                newY: o,
                newPageIndex: a
              }] of e) i(r, s, o, a);
            },
            undo: () => {
              for (const [r, {
                savedX: s,
                savedY: o,
                savedPageIndex: a
              }] of e) i(r, s, o, a);
            },
            mustExec: !0
          }), !0;
        }
        dragSelectedEditors(e, n) {
          if (this.#m) for (const i of this.#m.keys()) i.drag(e, n);
        }
        rebuild(e) {
          if (e.parent === null) {
            const n = this.getLayer(e.pageIndex);
            n ? (n.changeParent(e), n.addOrRebuild(e)) : (this.addEditor(e), this.addToAnnotationStorage(e), e.rebuild());
          } else e.parent.addOrRebuild(e);
        }
        get isEditorHandlingKeyboard() {
          return this.getActive()?.shouldGetKeyboardEvents() || this.#S.size === 1 && this.firstSelectedEditor.shouldGetKeyboardEvents();
        }
        isActive(e) {
          return this.#t === e;
        }
        getActive() {
          return this.#t;
        }
        getMode() {
          return this.#I;
        }
        isEditingMode() {
          return this.#I !== Fw.NONE;
        }
        get imageManager() {
          return nE(this, "imageManager", new GS_());
        }
        getSelectionBoxes(e) {
          if (!e) return null;
          const n = document.getSelection();
          for (let c = 0, u = n.rangeCount; c < u; c++) if (!e.contains(n.getRangeAt(c).commonAncestorContainer)) return null;
          const {
            x: i,
            y: r,
            width: s,
            height: o
          } = e.getBoundingClientRect();
          let a;
          switch (e.getAttribute("data-main-rotation")) {
            case "90":
              a = (c, u, d, h) => ({
                x: (u - r) / o,
                y: 1 - (c + d - i) / s,
                width: h / o,
                height: d / s
              });
              break;
            case "180":
              a = (c, u, d, h) => ({
                x: 1 - (c + d - i) / s,
                y: 1 - (u + h - r) / o,
                width: d / s,
                height: h / o
              });
              break;
            case "270":
              a = (c, u, d, h) => ({
                x: 1 - (u + h - r) / o,
                y: (c - i) / s,
                width: h / o,
                height: d / s
              });
              break;
            default:
              a = (c, u, d, h) => ({
                x: (c - i) / s,
                y: (u - r) / o,
                width: d / s,
                height: h / o
              });
          }
          const l = [];
          for (let c = 0, u = n.rangeCount; c < u; c++) {
            const d = n.getRangeAt(c);
            if (!d.collapsed) for (const {
              x: h,
              y: p,
              width: f,
              height: g
            } of d.getClientRects()) f !== 0 && g !== 0 && l.push(a(h, p, f, g));
          }
          return l.length === 0 ? null : l;
        }
        addChangedExistingAnnotation({
          annotationElementId: e,
          id: n
        }) {
          (this.#a ||= new Map()).set(e, n);
        }
        removeChangedExistingAnnotation({
          annotationElementId: e
        }) {
          this.#a?.delete(e);
        }
        renderAnnotationElement(e) {
          const n = this.#a?.get(e.data.id);
          if (!n) return;
          const i = this.#o.getRawValue(n);
          i && (this.#I !== Fw.NONE || i.hasBeenModified) && i.renderAnnotationElement(e);
        }
        setMissingCanvas(e, n, i) {
          const r = this.#L?.get(e);
          r && (r.setCanvas(n, i), this.#L.delete(e));
        }
        addMissingCanvas(e, n) {
          (this.#L ||= new Map()).set(e, n);
        }
      }