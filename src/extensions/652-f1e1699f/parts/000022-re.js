class re {
      #D = new AbortController();
      #P = null;
      #I = null;
      #R = new Map();
      #L = new Map();
      #B = null;
      #F = null;
      #O = null;
      #N = new ie();
      #U = null;
      #z = null;
      #H = null;
      #j = 0;
      #$ = new Set();
      #V = null;
      #G = null;
      #W = new Set();
      _editorUndoBar = null;
      #q = !1;
      #X = !1;
      #Y = !1;
      #K = null;
      #Q = null;
      #J = null;
      #Z = null;
      #tt = !1;
      #et = null;
      #it = new te();
      #st = !1;
      #nt = !1;
      #rt = !1;
      #at = null;
      #ot = null;
      #lt = null;
      #ht = null;
      #ct = null;
      #dt = w.NONE;
      #ut = new Set();
      #pt = null;
      #gt = null;
      #mt = null;
      #ft = null;
      #bt = null;
      #vt = {
        isEditing: !1,
        isEmpty: !0,
        hasSomethingToUndo: !1,
        hasSomethingToRedo: !1,
        hasSelectedEditor: !1,
        hasSelectedText: !1
      };
      #yt = [0, 0];
      #wt = null;
      #xt = null;
      #At = null;
      #_t = null;
      #St = null;
      static TRANSLATE_SMALL = 1;
      static TRANSLATE_BIG = 10;
      static get _keyboardManager() {
        const t = re.prototype,
          e = t => t.#xt.contains(document.activeElement) && "BUTTON" !== document.activeElement.tagName && t.hasSomethingToControl(),
          i = (t, {
            target: e
          }) => {
            if (e instanceof HTMLInputElement) {
              const {
                type: t
              } = e;
              return "text" !== t && "number" !== t;
            }
            return !0;
          },
          s = this.TRANSLATE_SMALL,
          n = this.TRANSLATE_BIG;
        return J(this, "_keyboardManager", new se([[["ctrl+a", "mac+meta+a"], t.selectAll, {
          checker: i
        }], [["ctrl+z", "mac+meta+z"], t.undo, {
          checker: i
        }], [["ctrl+y", "ctrl+shift+z", "mac+meta+shift+z", "ctrl+shift+Z", "mac+meta+shift+Z"], t.redo, {
          checker: i
        }], [["Backspace", "alt+Backspace", "ctrl+Backspace", "shift+Backspace", "mac+Backspace", "mac+alt+Backspace", "mac+ctrl+Backspace", "Delete", "ctrl+Delete", "shift+Delete", "mac+Delete"], t.delete, {
          checker: i
        }], [["Enter", "mac+Enter"], t.addNewEditorFromKeyboard, {
          checker: (t, {
            target: e
          }) => !(e instanceof HTMLButtonElement) && t.#xt.contains(e) && !t.isEnterHandled
        }], [[" ", "mac+ "], t.addNewEditorFromKeyboard, {
          checker: (t, {
            target: e
          }) => !(e instanceof HTMLButtonElement) && t.#xt.contains(document.activeElement)
        }], [["Escape", "mac+Escape"], t.unselectAll], [["ArrowLeft", "mac+ArrowLeft"], t.translateSelectedEditors, {
          args: [-s, 0],
          checker: e
        }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], t.translateSelectedEditors, {
          args: [-n, 0],
          checker: e
        }], [["ArrowRight", "mac+ArrowRight"], t.translateSelectedEditors, {
          args: [s, 0],
          checker: e
        }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], t.translateSelectedEditors, {
          args: [n, 0],
          checker: e
        }], [["ArrowUp", "mac+ArrowUp"], t.translateSelectedEditors, {
          args: [0, -s],
          checker: e
        }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], t.translateSelectedEditors, {
          args: [0, -n],
          checker: e
        }], [["ArrowDown", "mac+ArrowDown"], t.translateSelectedEditors, {
          args: [0, s],
          checker: e
        }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], t.translateSelectedEditors, {
          args: [0, n],
          checker: e
        }]]));
      }
      constructor(t, e, i, s, n, r, a, o, l, h, c, d, u, p, g, m) {
        const f = this._signal = this.#D.signal;
        this.#xt = t, this.#At = e, this.#_t = i, this.#B = s, this.#U = n, this.#gt = r, this.#bt = o, this._eventBus = a, a._on("editingaction", this.onEditingAction.bind(this), {
          signal: f
        }), a._on("pagechanging", this.onPageChanging.bind(this), {
          signal: f
        }), a._on("scalechanging", this.onScaleChanging.bind(this), {
          signal: f
        }), a._on("rotationchanging", this.onRotationChanging.bind(this), {
          signal: f
        }), a._on("setpreference", this.onSetPreference.bind(this), {
          signal: f
        }), a._on("switchannotationeditorparams", t => this.updateParams(t.type, t.value), {
          signal: f
        }), window.addEventListener("pointerdown", () => {
          this.#nt = !0;
        }, {
          capture: !0,
          signal: f
        }), window.addEventListener("pointerup", () => {
          this.#nt = !1;
        }, {
          capture: !0,
          signal: f
        }), this.#Et(), this.#Ct(), this.#Tt(), this.#F = o.annotationStorage, this.#K = o.filterFactory, this.#mt = l, this.#Z = h || null, this.#q = c, this.#X = d, this.#Y = u, this.#ct = p || null, this.viewParameters = {
          realScale: xt.PDF_TO_CSS_UNITS,
          rotation: 0
        }, this.isShiftKeyDown = !1, this._editorUndoBar = g || null, this._supportsPinchToZoom = !1 !== m, n?.setSidebarUiManager(this);
      }
      destroy() {
        this.#St?.resolve(), this.#St = null, this.#D?.abort(), this.#D = null, this._signal = null;
        for (const t of this.#L.values()) t.destroy();
        this.#L.clear(), this.#R.clear(), this.#W.clear(), this.#ht?.clear(), this.#P = null, this.#ut.clear(), this.#N.destroy(), this.#B?.destroy(), this.#U?.destroy(), this.#gt?.destroy(), this.#et?.hide(), this.#et = null, this.#lt?.destroy(), this.#lt = null, this.#I = null, this.#Q && (clearTimeout(this.#Q), this.#Q = null), this.#wt && (clearTimeout(this.#wt), this.#wt = null), this._editorUndoBar?.destroy(), this.#bt = null;
      }
      combinedSignal(t) {
        return AbortSignal.any([this._signal, t.signal]);
      }
      get mlManager() {
        return this.#ct;
      }
      get useNewAltTextFlow() {
        return this.#X;
      }
      get useNewAltTextWhenAddingImage() {
        return this.#Y;
      }
      get hcmFilter() {
        return J(this, "hcmFilter", this.#mt ? this.#K.addHCMFilter(this.#mt.foreground, this.#mt.background) : "none");
      }
      get direction() {
        return J(this, "direction", getComputedStyle(this.#xt).direction);
      }
      get _highlightColors() {
        return J(this, "_highlightColors", this.#Z ? new Map(this.#Z.split(",").map(t => ((t = t.split("=").map(t => t.trim()))[1] = t[1].toUpperCase(), t))) : null);
      }
      get highlightColors() {
        const {
          _highlightColors: t
        } = this;
        if (!t) return J(this, "highlightColors", null);
        const e = new Map(),
          i = !!this.#mt;
        for (const [s, n] of t) {
          const t = s.endsWith("_HCM");
          i && t ? e.set(s.replace("_HCM", ""), n) : i || t || e.set(s, n);
        }
        return J(this, "highlightColors", e);
      }
      get highlightColorNames() {
        return J(this, "highlightColorNames", this.highlightColors ? new Map(Array.from(this.highlightColors, t => t.reverse())) : null);
      }
      getNonHCMColor(t) {
        if (!this._highlightColors) return t;
        const e = this.highlightColorNames.get(t);
        return this._highlightColors.get(e) || t;
      }
      getNonHCMColorName(t) {
        return this.highlightColorNames.get(t) || t;
      }
      setCurrentDrawingSession(t) {
        t ? (this.unselectAll(), this.disableUserSelect(!0)) : this.disableUserSelect(!1), this.#H = t;
      }
      setMainHighlightColorPicker(t) {
        this.#lt = t;
      }
      editAltText(t, e = !1) {
        this.#B?.editAltText(this, t, e);
      }
      hasCommentManager() {
        return !!this.#U;
      }
      editComment(t, e, i, s) {
        this.#U?.showDialog(this, t, e, i, s);
      }
      selectComment(t, e) {
        const i = this.#L.get(t),
          s = i?.getEditorByUID(e);
        s?.toggleComment(!0, !0);
      }
      updateComment(t) {
        this.#U?.updateComment(t.getData());
      }
      updatePopupColor(t) {
        this.#U?.updatePopupColor(t);
      }
      removeComment(t) {
        this.#U?.removeComments([t.uid]);
      }
      toggleComment(t, e, i = void 0) {
        this.#U?.toggleCommentPopup(t, e, i);
      }
      makeCommentColor(t, e) {
        return t && this.#U?.makeCommentColor(t, e) || null;
      }
      getCommentDialogElement() {
        return this.#U?.dialogElement || null;
      }
      async waitForEditorsRendered(t) {
        if (this.#L.has(t - 1)) return;
        const {
            resolve: e,
            promise: i
          } = Promise.withResolvers(),
          s = i => {
            i.pageNumber === t && (this._eventBus._off("editorsrendered", s), e());
          };
        this._eventBus.on("editorsrendered", s), await i;
      }
      getSignature(t) {
        this.#gt?.getSignature({
          uiManager: this,
          editor: t
        });
      }
      get signatureManager() {
        return this.#gt;
      }
      switchToMode(t, e) {
        this._eventBus.on("annotationeditormodechanged", e, {
          once: !0,
          signal: this._signal
        }), this._eventBus.dispatch("showannotationeditorui", {
          source: this,
          mode: t
        });
      }
      setPreference(t, e) {
        this._eventBus.dispatch("setpreference", {
          source: this,
          name: t,
          value: e
        });
      }
      onSetPreference({
        name: t,
        value: e
      }) {
        if ("enableNewAltTextWhenAddingImage" === t) this.#Y = e;
      }
      onPageChanging({
        pageNumber: t
      }) {
        this.#j = t - 1;
      }
      focusMainContainer() {
        this.#xt.focus();
      }
      findParent(t, e) {
        for (const i of this.#L.values()) {
          const {
            x: s,
            y: n,
            width: r,
            height: a
          } = i.div.getBoundingClientRect();
          if (t >= s && t <= s + r && e >= n && e <= n + a) return i;
        }
        return null;
      }
      disableUserSelect(t = !1) {
        this.#At.classList.toggle("noUserSelect", t);
      }
      addShouldRescale(t) {
        this.#W.add(t);
      }
      removeShouldRescale(t) {
        this.#W.delete(t);
      }
      onScaleChanging({
        scale: t
      }) {
        this.commitOrRemove(), this.viewParameters.realScale = t * xt.PDF_TO_CSS_UNITS;
        for (const t of this.#W) t.onScaleChanging();
        this.#H?.onScaleChanging();
      }
      onRotationChanging({
        pagesRotation: t
      }) {
        this.commitOrRemove(), this.viewParameters.rotation = t;
      }
      #Mt({
        anchorNode: t
      }) {
        return t.nodeType === Node.TEXT_NODE ? t.parentElement : t;
      }
      #kt(t) {
        const {
          currentLayer: e
        } = this;
        if (e.hasTextLayer(t)) return e;
        for (const e of this.#L.values()) if (e.hasTextLayer(t)) return e;
        return null;
      }
      highlightSelection(t = "", e = !1) {
        const i = document.getSelection();
        if (!i || i.isCollapsed) return;
        const {
            anchorNode: s,
            anchorOffset: n,
            focusNode: r,
            focusOffset: a
          } = i,
          o = i.toString(),
          l = this.#Mt(i).closest(".textLayer"),
          h = this.getSelectionBoxes(l);
        if (!h) return;
        i.empty();
        const c = this.#kt(l),
          d = this.#dt === w.NONE,
          u = () => {
            const i = c?.createAndAddNewEditor({
              x: 0,
              y: 0
            }, !1, {
              methodOfCreation: t,
              boxes: h,
              anchorNode: s,
              anchorOffset: n,
              focusNode: r,
              focusOffset: a,
              text: o
            });
            d && this.showAllEditors("highlight", !0, !0), e && i?.editComment();
          };
        d ? this.switchToMode(w.HIGHLIGHT, u) : u();
      }
      commentSelection(t = "") {
        this.highlightSelection(t, !0);
      }
      #Dt() {
        const t = document.getSelection();
        if (!t || t.isCollapsed) return;
        const e = this.#Mt(t).closest(".textLayer"),
          i = this.getSelectionBoxes(e);
        i && (this.#et ||= new Jt(this), this.#et.show(e, i, "ltr" === this.direction));
      }
      getAndRemoveDataFromAnnotationStorage(t) {
        if (!this.#F) return null;
        const e = `${y}${t}`,
          i = this.#F.getRawValue(e);
        return i && this.#F.remove(e), i;
      }
      addToAnnotationStorage(t) {
        t.isEmpty() || !this.#F || this.#F.has(t.id) || this.#F.setValue(t.id, t);
      }
      a11yAlert(t, e = null) {
        const i = this.#_t;
        i && (i.setAttribute("data-l10n-id", t), e ? i.setAttribute("data-l10n-args", JSON.stringify(e)) : i.removeAttribute("data-l10n-args"));
      }
      #Pt() {
        const t = document.getSelection();
        if (!t || t.isCollapsed) return void (this.#pt && (this.#et?.hide(), this.#pt = null, this.#It({
          hasSelectedText: !1
        })));
        const {
          anchorNode: e
        } = t;
        if (e === this.#pt) return;
        const i = this.#Mt(t).closest(".textLayer");
        if (i) {
          if (this.#et?.hide(), this.#pt = e, this.#It({
            hasSelectedText: !0
          }), (this.#dt === w.HIGHLIGHT || this.#dt === w.NONE) && (this.#dt === w.HIGHLIGHT && this.showAllEditors("highlight", !0, !0), this.#tt = this.isShiftKeyDown, !this.isShiftKeyDown)) {
            const t = this.#dt === w.HIGHLIGHT ? this.#kt(i) : null;
            if (t?.toggleDrawing(), this.#nt) {
              const e = new AbortController(),
                i = this.combinedSignal(e),
                s = i => {
                  "pointerup" === i.type && 0 !== i.button || (e.abort(), t?.toggleDrawing(!0), "pointerup" === i.type && this.#Rt("main_toolbar"));
                };
              window.addEventListener("pointerup", s, {
                signal: i
              }), window.addEventListener("blur", s, {
                signal: i
              });
            } else t?.toggleDrawing(!0), this.#Rt("main_toolbar");
          }
        } else this.#pt && (this.#et?.hide(), this.#pt = null, this.#It({
          hasSelectedText: !1
        }));
      }
      #Rt(t = "") {
        this.#dt === w.HIGHLIGHT ? this.highlightSelection(t) : this.#q && this.#Dt();
      }
      #Et() {
        document.addEventListener("selectionchange", this.#Pt.bind(this), {
          signal: this._signal
        });
      }
      #Lt() {
        if (this.#J) return;
        this.#J = new AbortController();
        const t = this.combinedSignal(this.#J);
        window.addEventListener("focus", this.focus.bind(this), {
          signal: t
        }), window.addEventListener("blur", this.blur.bind(this), {
          signal: t
        });
      }
      #Bt() {
        this.#J?.abort(), this.#J = null;
      }
      blur() {
        if (this.isShiftKeyDown = !1, this.#tt && (this.#tt = !1, this.#Rt("main_toolbar")), !this.hasSelection) return;
        const {
          activeElement: t
        } = document;
        for (const e of this.#ut) if (e.div.contains(t)) {
          this.#ot = [e, t], e._focusEventsAllowed = !1;
          break;
        }
      }
      focus() {
        if (!this.#ot) return;
        const [t, e] = this.#ot;
        this.#ot = null, e.addEventListener("focusin", () => {
          t._focusEventsAllowed = !0;
        }, {
          once: !0,
          signal: this._signal
        }), e.focus();
      }
      #Tt() {
        if (this.#at) return;
        this.#at = new AbortController();
        const t = this.combinedSignal(this.#at);
        window.addEventListener("keydown", this.keydown.bind(this), {
          signal: t
        }), window.addEventListener("keyup", this.keyup.bind(this), {
          signal: t
        });
      }
      #Ft() {
        this.#at?.abort(), this.#at = null;
      }
      #Ot() {
        if (this.#z) return;
        this.#z = new AbortController();
        const t = this.combinedSignal(this.#z);
        document.addEventListener("copy", this.copy.bind(this), {
          signal: t
        }), document.addEventListener("cut", this.cut.bind(this), {
          signal: t
        }), document.addEventListener("paste", this.paste.bind(this), {
          signal: t
        });
      }
      #Nt() {
        this.#z?.abort(), this.#z = null;
      }
      #Ct() {
        const t = this._signal;
        document.addEventListener("dragover", this.dragOver.bind(this), {
          signal: t
        }), document.addEventListener("drop", this.drop.bind(this), {
          signal: t
        });
      }
      addEditListeners() {
        this.#Tt(), this.#Ot();
      }
      removeEditListeners() {
        this.#Ft(), this.#Nt();
      }
      dragOver(t) {
        for (const {
          type: e
        } of t.dataTransfer.items) for (const i of this.#G) if (i.isHandlingMimeForPasting(e)) return t.dataTransfer.dropEffect = "copy", void t.preventDefault();
      }
      drop(t) {
        for (const e of t.dataTransfer.items) for (const i of this.#G) if (i.isHandlingMimeForPasting(e.type)) return i.paste(e, this.currentLayer), void t.preventDefault();
      }
      copy(t) {
        if (t.preventDefault(), this.#P?.commitOrRemove(), !this.hasSelection) return;
        const e = [];
        for (const t of this.#ut) {
          const i = t.serialize(!0);
          i && e.push(i);
        }
        0 !== e.length && t.clipboardData.setData("application/pdfjs", JSON.stringify(e));
      }
      cut(t) {
        this.copy(t), this.delete();
      }
      async paste(t) {
        t.preventDefault();
        const {
          clipboardData: e
        } = t;
        for (const t of e.items) for (const e of this.#G) if (e.isHandlingMimeForPasting(t.type)) return void e.paste(t, this.currentLayer);
        let i = e.getData("application/pdfjs");
        if (!i) return;
        try {
          i = JSON.parse(i);
        } catch (t) {
          return void q(`paste: "${t.message}".`);
        }
        if (!Array.isArray(i)) return;
        this.unselectAll();
        const s = this.currentLayer;
        try {
          const t = [];
          for (const e of i) {
            const i = await s.deserialize(e);
            if (!i) return;
            t.push(i);
          }
          const e = () => {
              for (const e of t) this.#Ut(e);
              this.#zt(t);
            },
            n = () => {
              for (const e of t) e.remove();
            };
          this.addCommands({
            cmd: e,
            undo: n,
            mustExec: !0
          });
        } catch (t) {
          q(`paste: "${t.message}".`);
        }
      }
      keydown(t) {
        this.isShiftKeyDown || "Shift" !== t.key || (this.isShiftKeyDown = !0), this.#dt === w.NONE || this.isEditorHandlingKeyboard || re._keyboardManager.exec(this, t);
      }
      keyup(t) {
        this.isShiftKeyDown && "Shift" === t.key && (this.isShiftKeyDown = !1, this.#tt && (this.#tt = !1, this.#Rt("main_toolbar")));
      }
      onEditingAction({
        name: t
      }) {
        switch (t) {
          case "undo":
          case "redo":
          case "delete":
          case "selectAll":
            this[t]();
            break;
          case "highlightSelection":
            this.highlightSelection("context_menu");
            break;
          case "commentSelection":
            this.commentSelection("context_menu");
        }
      }
      #It(t) {
        Object.entries(t).some(([t, e]) => this.#vt[t] !== e) && (this._eventBus.dispatch("annotationeditorstateschanged", {
          source: this,
          details: Object.assign(this.#vt, t)
        }), this.#dt === w.HIGHLIGHT && !1 === t.hasSelectedEditor && this.#Ht([[x.HIGHLIGHT_FREE, !0]]));
      }
      #Ht(t) {
        this._eventBus.dispatch("annotationeditorparamschanged", {
          source: this,
          details: t
        });
      }
      setEditingState(t) {
        t ? (this.#Lt(), this.#Ot(), this.#It({
          isEditing: this.#dt !== w.NONE,
          isEmpty: this.#jt(),
          hasSomethingToUndo: this.#N.hasSomethingToUndo(),
          hasSomethingToRedo: this.#N.hasSomethingToRedo(),
          hasSelectedEditor: !1
        })) : (this.#Bt(), this.#Nt(), this.#It({
          isEditing: !1
        }), this.disableUserSelect(!1));
      }
      registerEditorTypes(t) {
        if (!this.#G) {
          this.#G = t;
          for (const t of this.#G) this.#Ht(t.defaultPropertiesToUpdate);
        }
      }
      getId() {
        return this.#it.id;
      }
      get currentLayer() {
        return this.#L.get(this.#j);
      }
      getLayer(t) {
        return this.#L.get(t);
      }
      get currentPageIndex() {
        return this.#j;
      }
      addLayer(t) {
        this.#L.set(t.pageIndex, t), this.#st ? t.enable() : t.disable();
      }
      removeLayer(t) {
        this.#L.delete(t.pageIndex);
      }
      async updateMode(t, e = null, i = !1, s = !1, n = !1) {
        if (this.#dt !== t && (!this.#St || (await this.#St.promise, this.#St))) {
          if (this.#St = Promise.withResolvers(), this.#H?.commitOrRemove(), this.#dt === w.POPUP && this.#U?.hideSidebar(), this.#U?.destroyPopup(), this.#dt = t, t === w.NONE) {
            this.setEditingState(!1), this.#$t();
            for (const t of this.#R.values()) t.hideStandaloneCommentButton();
            return this._editorUndoBar?.hide(), this.toggleComment(null), void this.#St.resolve();
          }
          for (const t of this.#R.values()) t.addStandaloneCommentButton();
          t === w.SIGNATURE && (await this.#gt?.loadSignatures()), this.setEditingState(!0), await this.#Vt(), this.unselectAll();
          for (const e of this.#L.values()) e.updateMode(t);
          if (t === w.POPUP) {
            this.#I ||= await this.#bt.getAnnotationsByType(new Set(this.#G.map(t => t._editorType)));
            const t = new Set(),
              e = [];
            for (const i of this.#R.values()) {
              const {
                annotationElementId: s,
                hasComment: n,
                deleted: r
              } = i;
              s && t.add(s), n && !r && e.push(i.getData());
            }
            for (const i of this.#I) {
              const {
                id: s,
                popupRef: n,
                contentsObj: r
              } = i;
              n && r?.str && !t.has(s) && !this.#$.has(s) && e.push(i);
            }
            this.#U?.showSidebar(e);
          }
          if (!e) return i && this.addNewEditorFromKeyboard(), void this.#St.resolve();
          for (const t of this.#R.values()) t.uid === e ? (this.setSelected(t), n ? t.editComment() : s ? t.enterInEditMode() : t.focus()) : t.unselect();
          this.#St.resolve();
        }
      }
      addNewEditorFromKeyboard() {
        this.currentLayer.canCreateNewEmptyEditor() && this.currentLayer.addNewEditor();
      }
      updateToolbar(t) {
        t.mode !== this.#dt && this._eventBus.dispatch("switchannotationeditormode", {
          source: this,
          ...t
        });
      }
      updateParams(t, e) {
        if (this.#G) {
          switch (t) {
            case x.CREATE:
              return void this.currentLayer.addNewEditor(e);
            case x.HIGHLIGHT_SHOW_ALL:
              this._eventBus.dispatch("reporttelemetry", {
                source: this,
                details: {
                  type: "editing",
                  data: {
                    type: "highlight",
                    action: "toggle_visibility"
                  }
                }
              }), (this.#ft ||= new Map()).set(t, e), this.showAllEditors("highlight", e);
          }
          if (this.hasSelection) for (const i of this.#ut) i.updateParams(t, e);else for (const i of this.#G) i.updateDefaultParams(t, e);
        }
      }
      showAllEditors(t, e, i = !1) {
        for (const i of this.#R.values()) i.editorType === t && i.show(e);
        (this.#ft?.get(x.HIGHLIGHT_SHOW_ALL) ?? !0) !== e && this.#Ht([[x.HIGHLIGHT_SHOW_ALL, e]]);
      }
      enableWaiting(t = !1) {
        if (this.#rt !== t) {
          this.#rt = t;
          for (const e of this.#L.values()) t ? e.disableClick() : e.enableClick(), e.div.classList.toggle("waiting", t);
        }
      }
      async #Vt() {
        if (!this.#st) {
          this.#st = !0;
          const t = [];
          for (const e of this.#L.values()) t.push(e.enable());
          await Promise.all(t);
          for (const t of this.#R.values()) t.enable();
        }
      }
      #$t() {
        if (this.unselectAll(), this.#st) {
          this.#st = !1;
          for (const t of this.#L.values()) t.disable();
          for (const t of this.#R.values()) t.disable();
        }
      }
      *getEditors(t) {
        for (const e of this.#R.values()) e.pageIndex === t && (yield e);
      }
      getEditor(t) {
        return this.#R.get(t);
      }
      addEditor(t) {
        this.#R.set(t.id, t);
      }
      removeEditor(t) {
        t.div.contains(document.activeElement) && (this.#Q && clearTimeout(this.#Q), this.#Q = setTimeout(() => {
          this.focusMainContainer(), this.#Q = null;
        }, 0)), this.#R.delete(t.id), t.annotationElementId && this.#ht?.delete(t.annotationElementId), this.unselect(t), t.annotationElementId && this.#$.has(t.annotationElementId) || this.#F?.remove(t.id);
      }
      addDeletedAnnotationElement(t) {
        this.#$.add(t.annotationElementId), this.addChangedExistingAnnotation(t), t.deleted = !0;
      }
      isDeletedAnnotationElement(t) {
        return this.#$.has(t);
      }
      removeDeletedAnnotationElement(t) {
        this.#$.delete(t.annotationElementId), this.removeChangedExistingAnnotation(t), t.deleted = !1;
      }
      #Ut(t) {
        const e = this.#L.get(t.pageIndex);
        e ? e.addOrRebuild(t) : (this.addEditor(t), this.addToAnnotationStorage(t));
      }
      setActiveEditor(t) {
        this.#P !== t && (this.#P = t, t && this.#Ht(t.propertiesToUpdate));
      }
      get #Gt() {
        let t = null;
        for (t of this.#ut);
        return t;
      }
      updateUI(t) {
        this.#Gt === t && this.#Ht(t.propertiesToUpdate);
      }
      updateUIForDefaultProperties(t) {
        this.#Ht(t.defaultPropertiesToUpdate);
      }
      toggleSelected(t) {
        if (this.#ut.has(t)) return this.#ut.delete(t), t.unselect(), void this.#It({
          hasSelectedEditor: this.hasSelection
        });
        this.#ut.add(t), t.select(), this.#Ht(t.propertiesToUpdate), this.#It({
          hasSelectedEditor: !0
        });
      }
      setSelected(t) {
        this.updateToolbar({
          mode: t.mode,
          editId: t.id
        }), this.#H?.commitOrRemove();
        for (const e of this.#ut) e !== t && e.unselect();
        this.#ut.clear(), this.#ut.add(t), t.select(), this.#Ht(t.propertiesToUpdate), this.#It({
          hasSelectedEditor: !0
        });
      }
      isSelected(t) {
        return this.#ut.has(t);
      }
      get firstSelectedEditor() {
        return this.#ut.values().next().value;
      }
      unselect(t) {
        t.unselect(), this.#ut.delete(t), this.#It({
          hasSelectedEditor: this.hasSelection
        });
      }
      get hasSelection() {
        return 0 !== this.#ut.size;
      }
      get isEnterHandled() {
        return 1 === this.#ut.size && this.firstSelectedEditor.isEnterHandled;
      }
      undo() {
        this.#N.undo(), this.#It({
          hasSomethingToUndo: this.#N.hasSomethingToUndo(),
          hasSomethingToRedo: !0,
          isEmpty: this.#jt()
        }), this._editorUndoBar?.hide();
      }
      redo() {
        this.#N.redo(), this.#It({
          hasSomethingToUndo: !0,
          hasSomethingToRedo: this.#N.hasSomethingToRedo(),
          isEmpty: this.#jt()
        });
      }
      addCommands(t) {
        this.#N.add(t), this.#It({
          hasSomethingToUndo: !0,
          hasSomethingToRedo: !1,
          isEmpty: this.#jt()
        });
      }
      cleanUndoStack(t) {
        this.#N.cleanType(t);
      }
      #jt() {
        if (0 === this.#R.size) return !0;
        if (1 === this.#R.size) for (const t of this.#R.values()) return t.isEmpty();
        return !1;
      }
      delete() {
        this.commitOrRemove();
        const t = this.currentLayer?.endDrawingSession(!0);
        if (!this.hasSelection && !t) return;
        const e = t ? [t] : [...this.#ut],
          i = () => {
            for (const t of e) this.#Ut(t);
          };
        this.addCommands({
          cmd: () => {
            this._editorUndoBar?.show(i, 1 === e.length ? e[0].editorType : e.length);
            for (const t of e) t.remove();
          },
          undo: i,
          mustExec: !0
        });
      }
      commitOrRemove() {
        this.#P?.commitOrRemove();
      }
      hasSomethingToControl() {
        return this.#P || this.hasSelection;
      }
      #zt(t) {
        for (const t of this.#ut) t.unselect();
        this.#ut.clear();
        for (const e of t) e.isEmpty() || (this.#ut.add(e), e.select());
        this.#It({
          hasSelectedEditor: this.hasSelection
        });
      }
      selectAll() {
        for (const t of this.#ut) t.commit();
        this.#zt(this.#R.values());
      }
      unselectAll() {
        if ((!this.#P || (this.#P.commitOrRemove(), this.#dt === w.NONE)) && !this.#H?.commitOrRemove() && this.hasSelection) {
          for (const t of this.#ut) t.unselect();
          this.#ut.clear(), this.#It({
            hasSelectedEditor: !1
          });
        }
      }
      translateSelectedEditors(t, e, i = !1) {
        if (i || this.commitOrRemove(), !this.hasSelection) return;
        this.#yt[0] += t, this.#yt[1] += e;
        const [s, n] = this.#yt,
          r = [...this.#ut];
        this.#wt && clearTimeout(this.#wt), this.#wt = setTimeout(() => {
          this.#wt = null, this.#yt[0] = this.#yt[1] = 0, this.addCommands({
            cmd: () => {
              for (const t of r) this.#R.has(t.id) && (t.translateInPage(s, n), t.translationDone());
            },
            undo: () => {
              for (const t of r) this.#R.has(t.id) && (t.translateInPage(-s, -n), t.translationDone());
            },
            mustExec: !1
          });
        }, 1e3);
        for (const i of r) i.translateInPage(t, e), i.translationDone();
      }
      setUpDragSession() {
        if (this.hasSelection) {
          this.disableUserSelect(!0), this.#V = new Map();
          for (const t of this.#ut) this.#V.set(t, {
            savedX: t.x,
            savedY: t.y,
            savedPageIndex: t.pageIndex,
            newX: 0,
            newY: 0,
            newPageIndex: -1
          });
        }
      }
      endDragSession() {
        if (!this.#V) return !1;
        this.disableUserSelect(!1);
        const t = this.#V;
        this.#V = null;
        let e = !1;
        for (const [{
          x: i,
          y: s,
          pageIndex: n
        }, r] of t) r.newX = i, r.newY = s, r.newPageIndex = n, e ||= i !== r.savedX || s !== r.savedY || n !== r.savedPageIndex;
        if (!e) return !1;
        const i = (t, e, i, s) => {
          if (this.#R.has(t.id)) {
            const n = this.#L.get(s);
            n ? t._setParentAndPosition(n, e, i) : (t.pageIndex = s, t.x = e, t.y = i);
          }
        };
        return this.addCommands({
          cmd: () => {
            for (const [e, {
              newX: s,
              newY: n,
              newPageIndex: r
            }] of t) i(e, s, n, r);
          },
          undo: () => {
            for (const [e, {
              savedX: s,
              savedY: n,
              savedPageIndex: r
            }] of t) i(e, s, n, r);
          },
          mustExec: !0
        }), !0;
      }
      dragSelectedEditors(t, e) {
        if (this.#V) for (const i of this.#V.keys()) i.drag(t, e);
      }
      rebuild(t) {
        if (null === t.parent) {
          const e = this.getLayer(t.pageIndex);
          e ? (e.changeParent(t), e.addOrRebuild(t)) : (this.addEditor(t), this.addToAnnotationStorage(t), t.rebuild());
        } else t.parent.addOrRebuild(t);
      }
      get isEditorHandlingKeyboard() {
        return this.getActive()?.shouldGetKeyboardEvents() || 1 === this.#ut.size && this.firstSelectedEditor.shouldGetKeyboardEvents();
      }
      isActive(t) {
        return this.#P === t;
      }
      getActive() {
        return this.#P;
      }
      getMode() {
        return this.#dt;
      }
      isEditingMode() {
        return this.#dt !== w.NONE;
      }
      get imageManager() {
        return J(this, "imageManager", new ee());
      }
      getSelectionBoxes(t) {
        if (!t) return null;
        const e = document.getSelection();
        for (let i = 0, s = e.rangeCount; i < s; i++) if (!t.contains(e.getRangeAt(i).commonAncestorContainer)) return null;
        const {
          x: i,
          y: s,
          width: n,
          height: r
        } = t.getBoundingClientRect();
        let a;
        switch (t.getAttribute("data-main-rotation")) {
          case "90":
            a = (t, e, a, o) => ({
              x: (e - s) / r,
              y: 1 - (t + a - i) / n,
              width: o / r,
              height: a / n
            });
            break;
          case "180":
            a = (t, e, a, o) => ({
              x: 1 - (t + a - i) / n,
              y: 1 - (e + o - s) / r,
              width: a / n,
              height: o / r
            });
            break;
          case "270":
            a = (t, e, a, o) => ({
              x: 1 - (e + o - s) / r,
              y: (t - i) / n,
              width: o / r,
              height: a / n
            });
            break;
          default:
            a = (t, e, a, o) => ({
              x: (t - i) / n,
              y: (e - s) / r,
              width: a / n,
              height: o / r
            });
        }
        const o = [];
        for (let t = 0, i = e.rangeCount; t < i; t++) {
          const i = e.getRangeAt(t);
          if (!i.collapsed) for (const {
            x: t,
            y: e,
            width: s,
            height: n
          } of i.getClientRects()) 0 !== s && 0 !== n && o.push(a(t, e, s, n));
        }
        return 0 === o.length ? null : o;
      }
      addChangedExistingAnnotation({
        annotationElementId: t,
        id: e
      }) {
        (this.#O ||= new Map()).set(t, e);
      }
      removeChangedExistingAnnotation({
        annotationElementId: t
      }) {
        this.#O?.delete(t);
      }
      renderAnnotationElement(t) {
        const e = this.#O?.get(t.data.id);
        if (!e) return;
        const i = this.#F.getRawValue(e);
        i && (this.#dt !== w.NONE || i.hasBeenModified) && i.renderAnnotationElement(t);
      }
      setMissingCanvas(t, e, i) {
        const s = this.#ht?.get(t);
        s && (s.setCanvas(e, i), this.#ht.delete(t));
      }
      addMissingCanvas(t, e) {
        (this.#ht ||= new Map()).set(t, e);
      }
    }