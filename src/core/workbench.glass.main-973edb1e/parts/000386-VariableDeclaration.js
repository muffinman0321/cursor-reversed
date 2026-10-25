var Bta,
  pph,
  Uta,
  jta,
  $ta = L({
    "inlayHints.js"() {
      "use strict";

      E(), bi(), Ve(), qc(), Js(), Yi(), Sn(), Bta = class {
        constructor(t, e) {
          this.range = t, this.direction = e;
        }
      }, pph = class ouy {
        constructor(e, n, i) {
          this.hint = e, this.anchor = n, this.provider = i, this._isResolved = !1;
        }
        with(e) {
          const n = new ouy(this.hint, e.anchor, this.provider);
          return n._isResolved = this._isResolved, n._currentResolve = this._currentResolve, n;
        }
        async resolve(e) {
          if (typeof this.provider.resolveInlayHint == "function") {
            if (this._currentResolve) return await this._currentResolve, e.isCancellationRequested ? void 0 : this.resolve(e);
            this._isResolved || (this._currentResolve = this._doResolve(e).finally(() => this._currentResolve = void 0)), await this._currentResolve;
          }
        }
        async _doResolve(e) {
          try {
            const n = await Promise.resolve(this.provider.resolveInlayHint(this.hint, e));
            this.hint.tooltip = n?.tooltip ?? this.hint.tooltip, this.hint.label = n?.label ?? this.hint.label, this.hint.textEdits = n?.textEdits ?? this.hint.textEdits, this._isResolved = !0;
          } catch (n) {
            aP(n), this._isResolved = !1;
          }
        }
      }, Uta = class uso {
        constructor(e, n, i) {
          this._disposables = new Pt(), this.ranges = e, this.provider = new Set();
          const r = [];
          for (const [s, o] of n) {
            this._disposables.add(s), this.provider.add(o);
            for (const a of s.hints) {
              const l = i.validatePosition(a.position);
              let c = "before";
              const u = uso._getRangeAtPosition(i, l);
              let d;
              u.getStartPosition().isBefore(l) ? (d = zt.fromPositions(u.getStartPosition(), l), c = "after") : (d = zt.fromPositions(l, u.getEndPosition()), c = "before"), r.push(new pph(a, new Bta(d, c), o));
            }
          }
          this.items = r.sort((s, o) => rr.compare(s.hint.position, o.hint.position));
        }
        static async create(e, n, i, r) {
          const s = [],
            o = e.ordered(n).reverse().map(a => i.map(async l => {
              try {
                const c = await a.provideInlayHints(n, l, r);
                (c?.hints.length || a.onDidChangeInlayHints) && s.push([c ?? uso._emptyInlayHintList, a]);
              } catch (c) {
                aP(c);
              }
            }));
          if (await Promise.all(o.flat()), r.isCancellationRequested || n.isDisposed()) throw new Mc();
          return new uso(i, s, n);
        }
        dispose() {
          this._disposables.dispose();
        }
        static _getRangeAtPosition(e, n) {
          const i = n.lineNumber,
            r = e.getWordAtPosition(n);
          if (r) return new zt(i, r.startColumn, i, r.endColumn);
          e.tokenization.tokenizeIfCheap(i);
          const s = e.tokenization.getLineTokens(i),
            o = n.column - 1,
            a = s.findTokenIndexAtOffset(o);
          let l = s.getStartOffset(a),
            c = s.getEndOffset(a);
          return c - l === 1 && (l === o && a > 1 ? (l = s.getStartOffset(a - 1), c = s.getEndOffset(a - 1)) : c === o && a < s.getCount() - 1 && (l = s.getStartOffset(a + 1), c = s.getEndOffset(a + 1))), new zt(i, l + 1, i, c + 1);
        }
      }, Uta._emptyInlayHintList = Object.freeze({
        dispose() {},
        hints: []
      }), jta = Uta;
    }
  });
function Z1(t) {
  return t && typeof t.getEditorType == "function" ? t.getEditorType() === G7t.ICodeEditor : !1;
}
function Gj(t) {
  return t && typeof t.getEditorType == "function" ? t.getEditorType() === G7t.IDiffEditor : !1;
}
function R_1(t) {
  return t && typeof t.getEditorType == "function" ? t.getEditorType() === G7t.InlineMultiDiffEditor : !1;
}
function Vbn(t) {
  return !!t && typeof t == "object" && typeof t.onDidChangeActiveEditor == "function";
}
function hO(t) {
  return Z1(t) ? t : Gj(t) ? t.getModifiedEditor() : Vbn(t) && Z1(t.activeCodeEditor) ? t.activeCodeEditor : null;
}
function P_1(t) {
  return Z1(t) || Gj(t) ? t : null;
}
var A0 = L({
  "editorBrowser.js"() {
    "use strict";

    E(), n1t();
  }
});
function Hta(t) {
  const e = t.get(Xu).getFocusedCodeEditor();
  return e instanceof Kve ? e.getParentEditor() : e;
}
var Kve,
  A0e = L({
    "embeddedCodeEditorWidget.js"() {
      "use strict";

      E(), sp(), lf(), boe(), vD(), Bf(), Cy(), ds(), Vi(), kt(), Gs(), jl(), d0e(), Kve = class extends k4 {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          super(t, {
            ...i.getRawOptions(),
            overflowWidgetsDomNode: i.getOverflowWidgetsDomNode()
          }, n, r, s, o, a, l, c, u, d, h, p), this._parentEditor = i, this._overwriteOptions = e, super.updateOptions(this._overwriteOptions), this._register(i.onDidChangeConfiguration(f => this._onParentConfigurationChanged(f)));
        }
        getParentEditor() {
          return this._parentEditor;
        }
        _onParentConfigurationChanged(t) {
          super.updateOptions(this._parentEditor.getRawOptions()), super.updateOptions(this._overwriteOptions);
        }
        updateOptions(t) {
          RY(this._overwriteOptions, t, !0), super.updateOptions(this._overwriteOptions);
        }
      }, Kve = Ae([F(4, _n), F(5, Xu), F(6, sr), F(7, Dr), F(8, Ul), F(9, $r), F(10, Q1), F(11, yA), F(12, Dd), F(13, ohe)], Kve);
    }
  }),
  M_1 = L({
    "peekViewWidget.css"() {}
  }),
  D_1 = L({
    "zoneWidget.css"() {}
  }),
  Wta,
  mph,
  fph,
  gph,
  vph,
  Gta,
  _ph,
  qta,
  bph = L({
    "zoneWidget.js"() {
      "use strict";

      E(), qn(), B3(), w0e(), pb(), pbn(), Ve(), sp(), D_1(), Js(), AC(), Wta = new hs(new ca(0, 122, 204)), mph = {
        showArrow: !0,
        showFrame: !0,
        className: "",
        frameColor: Wta,
        arrowColor: Wta,
        keepEditorSelection: !1,
        moveToLineWhenShown: !0
      }, fph = "vs.editor.contrib.zoneWidget", gph = class {
        constructor(t, e, n, i, r, s, o, a) {
          this.id = "", this.domNode = t, this.afterLineNumber = e, this.afterColumn = n, this.heightInLines = i, this.showInHiddenAreas = o, this.ordinal = a, this._onDomNodeTop = r, this._onComputedHeight = s;
        }
        onDomNodeTop(t) {
          this._onDomNodeTop(t);
        }
        onComputedHeight(t) {
          this._onComputedHeight(t);
        }
      }, vph = class {
        constructor(t, e) {
          this._id = t, this._domNode = e;
        }
        getId() {
          return this._id;
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return null;
        }
      }, Gta = class auy {
        constructor(e) {
          this._editor = e, this._ruleName = auy._IdGenerator.nextId(), this._color = null, this._height = -1, this._decorations = this._editor.createDecorationsCollection();
        }
        dispose() {
          this.hide(), snt(this._ruleName);
        }
        set color(e) {
          this._color !== e && (this._color = e, this._updateStyle());
        }
        set height(e) {
          this._height !== e && (this._height = e, this._updateStyle());
        }
        _updateStyle() {
          snt(this._ruleName), soe(`.monaco-editor ${this._ruleName}`, `border-style: solid; border-color: transparent; border-bottom-color: ${this._color}; border-width: ${this._height}px; bottom: -${this._height}px !important; margin-left: -${this._height}px; `);
        }
        show(e) {
          e.column === 1 && (e = {
            lineNumber: e.lineNumber,
            column: 2
          }), this._decorations.set([{
            range: zt.fromPositions(e),
            options: {
              description: "zone-widget-arrow",
              className: this._ruleName,
              stickiness: 1
            }
          }]);
        }
        hide() {
          this._decorations.clear();
        }
      }, Gta._IdGenerator = new HRr(".arrow-decoration-"), _ph = Gta, qta = class {
        constructor(t, e = {}) {
          this._arrow = null, this._overlayWidget = null, this._resizeSash = null, this._isSashResizeHeight = !1, this._viewZone = null, this._disposables = new Pt(), this.container = null, this._isShowing = !1, this.editor = t, this._positionMarkerId = this.editor.createDecorationsCollection(), this.options = Zh(e), RY(this.options, mph, !1), this.domNode = document.createElement("div"), this.options.isAccessible || (this.domNode.setAttribute("aria-hidden", "true"), this.domNode.setAttribute("role", "presentation")), this._disposables.add(this.editor.onDidLayoutChange(n => {
            const i = this._getWidth(n);
            this.domNode.style.width = i + "px", this.domNode.style.left = this._getLeft(n) + "px", this._onWidth(i);
          }));
        }
        dispose() {
          this._overlayWidget && (this.editor.removeOverlayWidget(this._overlayWidget), this._overlayWidget = null), this._viewZone && this.editor.changeViewZones(t => {
            this._viewZone && t.removeZone(this._viewZone.id), this._viewZone = null;
          }), this._positionMarkerId.clear(), this._disposables.dispose();
        }
        create() {
          this.domNode.classList.add("zone-widget"), this.options.className && this.domNode.classList.add(this.options.className), this.container = document.createElement("div"), this.container.classList.add("zone-widget-container"), this.domNode.appendChild(this.container), this.options.showArrow && (this._arrow = new _ph(this.editor), this._disposables.add(this._arrow)), this._fillContainer(this.container), this._initSash(), this._applyStyles();
        }
        style(t) {
          t.frameColor && (this.options.frameColor = t.frameColor), t.arrowColor && (this.options.arrowColor = t.arrowColor), this._applyStyles();
        }
        _applyStyles() {
          if (this.container && this.options.frameColor) {
            const t = this.options.frameColor.toString();
            this.container.style.borderTopColor = t, this.container.style.borderBottomColor = t;
          }
          if (this._arrow && this.options.arrowColor) {
            const t = this.options.arrowColor.toString();
            this._arrow.color = t;
          }
        }
        _getWidth(t) {
          return t.width - t.minimap.minimapWidth - t.verticalScrollbarWidth;
        }
        _getLeft(t) {
          return t.minimap.minimapWidth > 0 && t.minimap.minimapLeft === 0 ? t.minimap.minimapWidth : 0;
        }
        _onViewZoneTop(t) {
          this.domNode.style.top = t + "px";
        }
        _onViewZoneHeight(t) {
          if (this.domNode.style.height = `${t}px`, this.container) {
            const e = t - this._decoratingElementsHeight();
            this.container.style.height = `${e}px`;
            const n = this.editor.getLayoutInfo();
            this._doLayout(e, this._getWidth(n));
          }
          this._resizeSash?.layout();
        }
        get position() {
          const t = this._positionMarkerId.getRange(0);
          if (t) return t.getStartPosition();
        }
        hasFocus() {
          return this.domNode.contains(Y0());
        }
        show(t, e) {
          const n = zt.isIRange(t) ? zt.lift(t) : zt.fromPositions(t);
          this._isShowing = !0, this._showImpl(n, e), this._isShowing = !1, this._positionMarkerId.set([{
            range: n,
            options: eg.EMPTY
          }]);
        }
        updatePositionAndHeight(t, e) {
          this._viewZone && (t = zt.isIRange(t) ? zt.getStartPosition(t) : t, this._viewZone.afterLineNumber = t.lineNumber, this._viewZone.afterColumn = t.column, this._viewZone.heightInLines = e ?? this._viewZone.heightInLines, this.editor.changeViewZones(n => {
            n.layoutZone(this._viewZone.id);
          }), this._positionMarkerId.set([{
            range: zt.isIRange(t) ? t : zt.fromPositions(t),
            options: eg.EMPTY
          }]), this._updateSashEnablement());
        }
        hide() {
          this._viewZone && (this.editor.changeViewZones(t => {
            this._viewZone && t.removeZone(this._viewZone.id);
          }), this._viewZone = null), this._overlayWidget && (this.editor.removeOverlayWidget(this._overlayWidget), this._overlayWidget = null), this._arrow?.hide(), this._positionMarkerId.clear(), this._isSashResizeHeight = !1;
        }
        _decoratingElementsHeight() {
          const t = this.editor.getOption(68);
          let e = 0;
          if (this.options.showArrow) {
            const n = Math.round(t / 3);
            e += 2 * n;
          }
          if (this.options.showFrame) {
            const n = Math.round(t / 9);
            e += 2 * n;
          }
          return e;
        }
        _getMaximumHeightInLines() {
          return Math.max(12, this.editor.getLayoutInfo().height / this.editor.getOption(68) * .8);
        }
        _showImpl(t, e) {
          const n = t.getStartPosition(),
            i = this.editor.getLayoutInfo(),
            r = this._getWidth(i);
          this.domNode.style.width = `${r}px`, this.domNode.style.left = this._getLeft(i) + "px";
          const s = document.createElement("div");
          s.style.overflow = "hidden";
          const o = this.editor.getOption(68),
            a = this._getMaximumHeightInLines();
          a !== void 0 && (e = Math.min(e, a));
          let l = 0,
            c = 0;
          if (this._arrow && this.options.showArrow && (l = Math.round(o / 3), this._arrow.height = l, this._arrow.show(n)), this.options.showFrame && (c = Math.round(o / 9)), this.editor.changeViewZones(h => {
            this._viewZone && h.removeZone(this._viewZone.id), this._overlayWidget && (this.editor.removeOverlayWidget(this._overlayWidget), this._overlayWidget = null), this.domNode.style.top = "-1000px", this._viewZone = new gph(s, n.lineNumber, n.column, e, p => this._onViewZoneTop(p), p => this._onViewZoneHeight(p), this.options.showInHiddenAreas, this.options.ordinal), this._viewZone.id = h.addZone(this._viewZone), this._overlayWidget = new vph(fph + this._viewZone.id, this.domNode), this.editor.addOverlayWidget(this._overlayWidget);
          }), this._updateSashEnablement(), this.container && this.options.showFrame) {
            const h = this.options.frameWidth ? this.options.frameWidth : c;
            this.container.style.borderTopWidth = h + "px", this.container.style.borderBottomWidth = h + "px";
          }
          const u = e * o - this._decoratingElementsHeight();
          this.container && (this.container.style.top = l + "px", this.container.style.height = u + "px", this.container.style.overflow = "hidden"), this._doLayout(u, r), this.options.keepEditorSelection || this.editor.setSelection(t);
          const d = this.editor.getModel();
          if (d && this.options.moveToLineWhenShown) {
            const h = d.validateRange(new zt(t.startLineNumber, 1, t.endLineNumber + 1, 1));
            this.revealRange(h, h.startLineNumber === d.getLineCount());
          }
        }
        revealRange(t, e) {
          e ? this.editor.revealLineNearTop(t.endLineNumber, 0) : this.editor.revealRange(t, 0);
        }
        setCssClass(t, e) {
          this.container && (e && this.container.classList.remove(e), this.container.classList.add(t));
        }
        _onWidth(t) {}
        _doLayout(t, e) {}
        _relayout(t, e) {
          const n = this._getMaximumHeightInLines(),
            i = e && n !== void 0 ? Math.min(n, t) : t;
          this._viewZone && this._viewZone.heightInLines !== i && (this.editor.changeViewZones(r => {
            this._viewZone && (this._viewZone.heightInLines = i, r.layoutZone(this._viewZone.id));
          }), this._updateSashEnablement());
        }
        _initSash() {
          if (this._resizeSash) return;
          this._resizeSash = this._disposables.add(new A6e(this.domNode, this, {
            orientation: D_.HORIZONTAL
          })), this.options.isResizeable || (this._resizeSash.state = y8t.Disabled);
          let t;
          this._disposables.add(this._resizeSash.onDidStart(e => {
            this._viewZone && (t = {
              startY: e.startY,
              heightInLines: this._viewZone.heightInLines,
              ...this._getResizeBounds()
            });
          })), this._disposables.add(this._resizeSash.onDidEnd(() => {
            t = void 0;
          })), this._disposables.add(this._resizeSash.onDidChange(e => {
            if (t) {
              const n = (e.currentY - t.startY) / this.editor.getOption(68),
                i = n < 0 ? Math.ceil(n) : Math.floor(n),
                r = t.heightInLines + i;
              r > t.minLines && r < t.maxLines && (this._isSashResizeHeight = !0, this._relayout(r));
            }
          }));
        }
        _updateSashEnablement() {
          if (this._resizeSash) {
            const {
              minLines: t,
              maxLines: e
            } = this._getResizeBounds();
            this._resizeSash.state = t === e ? y8t.Disabled : y8t.Enabled;
          }
        }
        get _usesResizeHeight() {
          return this._isSashResizeHeight;
        }
        _getResizeBounds() {
          return {
            minLines: 5,
            maxLines: 35
          };
        }
        getHorizontalSashLeft() {
          return 0;
        }
        getHorizontalSashTop() {
          return (this.domNode.style.height === null ? 0 : parseInt(this.domNode.style.height)) - this._decoratingElementsHeight() / 2;
        }
        getHorizontalSashWidth() {
          const t = this.editor.getLayoutInfo();
          return t.width - t.minimap.minimapWidth;
        }
      };
    }
  }),
  hui,
  qj,
  Kbn,
  yph,
  Znt,
  L8t,
  O8t,
  F8t,
  Ybn,
  RPr,
  N_1,
  L_1,
  O_1,
  F_1,
  zta,
  B_1,
  U_1,
  j_1,
  Vta,
  $_1,
  Yve = L({
    "peekView.js"() {
      "use strict";

      E(), qn(), FT(), gu(), vs(), na(), pb(), qt(), sp(), M_1(), Fd(), A0e(), bph(), Lt(), RC(), Vi(), Un(), kt(), Ip(), AZ(), hui = Qn("IPeekViewService"), Cn(hui, class {
        constructor() {
          this._widgets = new Map();
        }
        addExclusiveWidget(t, e) {
          const n = this._widgets.get(t);
          n && (n.listener.dispose(), n.widget.dispose());
          const i = () => {
            const r = this._widgets.get(t);
            r && r.widget === e && (r.listener.dispose(), this._widgets.delete(t));
          };
          this._widgets.set(t, {
            widget: e,
            listener: e.onDidClose(i)
          });
        }
      }, 1), (t => {
        t.inPeekEditor = new pn("inReferenceSearchEditor", !0, D(1458, null)), t.notInPeekEditor = t.inPeekEditor.toNegated();
      })(qj || (qj = {})), Kbn = class {
        constructor(t, e) {
          t instanceof Kve && qj.inPeekEditor.bindTo(e);
        }
        dispose() {}
      }, Kbn.ID = "editor.contrib.referenceController", Kbn = Ae([F(1, Dr)], Kbn), nv(Kbn.ID, Kbn, 0), yph = {
        headerBackgroundColor: hs.white,
        primaryHeadingColor: hs.fromHex("#333333"),
        secondaryHeadingColor: hs.fromHex("#6c6c6cb3")
      }, Znt = class extends qta {
        constructor(t, e, n) {
          super(t, e), this.instantiationService = n, this._onDidClose = new Ze(), this.onDidClose = this._onDidClose.event, RY(this.options, yph, !1);
          const i = G3(this.editor);
          i.openedPeekWidgets.set(i.openedPeekWidgets.get() + 1, void 0);
        }
        dispose() {
          if (!this.disposed) {
            this.disposed = !0, super.dispose(), this._onDidClose.fire(this);
            const t = G3(this.editor);
            t.openedPeekWidgets.set(t.openedPeekWidgets.get() - 1, void 0);
          }
        }
        style(t) {
          const e = this.options;
          t.headerBackgroundColor && (e.headerBackgroundColor = t.headerBackgroundColor), t.primaryHeadingColor && (e.primaryHeadingColor = t.primaryHeadingColor), t.secondaryHeadingColor && (e.secondaryHeadingColor = t.secondaryHeadingColor), super.style(t);
        }
        _applyStyles() {
          super._applyStyles();
          const t = this.options;
          this._headElement && t.headerBackgroundColor && (this._headElement.style.backgroundColor = t.headerBackgroundColor.toString()), this._primaryHeading && t.primaryHeadingColor && (this._primaryHeading.style.color = t.primaryHeadingColor.toString()), this._secondaryHeading && t.secondaryHeadingColor && (this._secondaryHeading.style.color = t.secondaryHeadingColor.toString()), this._bodyElement && t.frameColor && (this._bodyElement.style.borderColor = t.frameColor.toString());
        }
        _fillContainer(t) {
          this.setCssClass("peekview-widget"), this._headElement = wi(".head"), this._bodyElement = wi(".body"), this._fillHead(this._headElement), this._fillBody(this._bodyElement), t.appendChild(this._headElement), t.appendChild(this._bodyElement);
        }
        _fillHead(t, e) {
          this._titleElement = wi(".peekview-title"), this.options.supportOnTitleClick && (this._titleElement.classList.add("clickable"), X0(this._titleElement, "click", r => this._onTitleClick(r))), gr(this._headElement, this._titleElement), this._fillTitleIcon(this._titleElement), this._primaryHeading = wi("span.filename"), this._secondaryHeading = wi("span.dirname"), this._metaHeading = wi("span.meta"), gr(this._titleElement, this._primaryHeading, this._secondaryHeading, this._metaHeading);
          const n = wi(".peekview-actions");
          gr(this._headElement, n);
          const i = this._getActionBarOptions();
          this._actionbarWidget = new cR(n, i), this._disposables.add(this._actionbarWidget), e || this._actionbarWidget.push(this._disposables.add(new rl("peekview.close", D(1459, null), ni.asClassName(yt.close), !0, () => (this.dispose(), Promise.resolve()))), {
            label: !1,
            icon: !0
          });
        }
        _fillTitleIcon(t) {}
        _getActionBarOptions() {
          return {
            actionViewItemProvider: vRe.bind(void 0, this.instantiationService),
            orientation: hM.HORIZONTAL
          };
        }
        _onTitleClick(t) {}
        setTitle(t, e) {
          this._primaryHeading && this._secondaryHeading && (this._primaryHeading.innerText = t, this._primaryHeading.setAttribute("title", t), e ? this._secondaryHeading.innerText = e : ay(this._secondaryHeading));
        }
        setMetaTitle(t) {
          this._metaHeading && (t ? (this._metaHeading.innerText = t, bw(this._metaHeading)) : P1(this._metaHeading));
        }
        _doLayout(t, e) {
          if (!this._isShowing && t < 0) {
            this.dispose();
            return;
          }
          const n = Math.ceil(this.editor.getOption(68) * 1.2),
            i = Math.round(t - (n + 2));
          this._doLayoutHead(n, e), this._doLayoutBody(i, e);
        }
        _doLayoutHead(t, e) {
          this._headElement && (this._headElement.style.height = `${t}px`, this._headElement.style.lineHeight = this._headElement.style.height);
        }
        _doLayoutBody(t, e) {
          this._bodyElement && (this._bodyElement.style.height = `${t}px`);
        }
      }, Znt = Ae([F(2, _n)], Znt), L8t = bn("peekViewTitle.background", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: hs.black,
        hcLight: hs.white
      }, D(1460, null)), O8t = bn("peekViewTitleLabel.foreground", {
        dark: hs.white,
        light: hs.black,
        hcDark: hs.white,
        hcLight: bD
      }, D(1461, null)), F8t = bn("peekViewTitleDescription.foreground", {
        dark: "#ccccccb3",
        light: "#616161",
        hcDark: "#FFFFFF99",
        hcLight: "#292929"
      }, D(1462, null)), Ybn = bn("peekView.border", {
        dark: c0e,
        light: c0e,
        hcDark: Id,
        hcLight: Id
      }, D(1463, null)), RPr = bn("peekViewResult.background", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: hs.black,
        hcLight: hs.white
      }, D(1464, null)), N_1 = bn("peekViewResult.lineForeground", {
        dark: "#bbbbbb",
        light: "#646465",
        hcDark: hs.white,
        hcLight: bD
      }, D(1465, null)), L_1 = bn("peekViewResult.fileForeground", {
        dark: hs.white,
        light: "#1E1E1E",
        hcDark: hs.white,
        hcLight: bD
      }, D(1466, null)), O_1 = bn("peekViewResult.selectionBackground", {
        dark: "#3399ff33",
        light: "#3399ff33",
        hcDark: null,
        hcLight: null
      }, D(1467, null)), F_1 = bn("peekViewResult.selectionForeground", {
        dark: hs.white,
        light: "#6C6C6C",
        hcDark: hs.white,
        hcLight: bD
      }, D(1468, null)), zta = bn("peekViewEditor.background", {
        dark: "#001F33",
        light: "#F2F8FC",
        hcDark: hs.black,
        hcLight: hs.white
      }, D(1469, null)), B_1 = bn("peekViewEditorGutter.background", zta, D(1470, null)), U_1 = bn("peekViewEditorStickyScroll.background", zta, D(1471, null)), j_1 = bn("peekViewResult.matchHighlightBackground", {
        dark: "#ea5c004d",
        light: "#ea5c004d",
        hcDark: null,
        hcLight: null
      }, D(1472, null)), Vta = bn("peekViewEditor.matchHighlightBackground", {
        dark: "#ff8f0099",
        light: "#f5d802de",
        hcDark: null,
        hcLight: null
      }, D(1473, null)), $_1 = bn("peekViewEditor.matchHighlightBorder", {
        dark: null,
        light: null,
        hcDark: xk,
        hcLight: xk
      }, D(1474, null));
    }
  });
function H_1(t, e) {
  return {
    ...e,
    accessibilityProvider: e.accessibilityProvider && new kph(t, e.accessibilityProvider)
  };
}