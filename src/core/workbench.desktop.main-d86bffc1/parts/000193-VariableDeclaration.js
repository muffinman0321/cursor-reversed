var jhs,
  Fil,
  Vhs,
  qhs,
  zhs = W({
    "inlayHints.js"() {
      "use strict";

      I(), ii(), we(), ya(), rr(), hi(), Qt(), jhs = class {
        constructor(e, t) {
          this.range = e, this.direction = t;
        }
      }, Fil = class NYm {
        constructor(t, n, i) {
          this.hint = t, this.anchor = n, this.provider = i, this._isResolved = !1;
        }
        with(t) {
          const n = new NYm(this.hint, t.anchor, this.provider);
          return n._isResolved = this._isResolved, n._currentResolve = this._currentResolve, n;
        }
        async resolve(t) {
          if (typeof this.provider.resolveInlayHint == "function") {
            if (this._currentResolve) return await this._currentResolve, t.isCancellationRequested ? void 0 : this.resolve(t);
            this._isResolved || (this._currentResolve = this._doResolve(t).finally(() => this._currentResolve = void 0)), await this._currentResolve;
          }
        }
        async _doResolve(t) {
          try {
            const n = await Promise.resolve(this.provider.resolveInlayHint(this.hint, t));
            this.hint.tooltip = n?.tooltip ?? this.hint.tooltip, this.hint.label = n?.label ?? this.hint.label, this.hint.textEdits = n?.textEdits ?? this.hint.textEdits, this._isResolved = !0;
          } catch (n) {
            s1(n), this._isResolved = !1;
          }
        }
      }, Vhs = class fPr {
        constructor(t, n, i) {
          this._disposables = new We(), this.ranges = t, this.provider = new Set();
          const r = [];
          for (const [s, o] of n) {
            this._disposables.add(s), this.provider.add(o);
            for (const a of s.hints) {
              const c = i.validatePosition(a.position);
              let l = "before";
              const u = fPr._getRangeAtPosition(i, c);
              let h;
              u.getStartPosition().isBefore(c) ? (h = _t.fromPositions(u.getStartPosition(), c), l = "after") : (h = _t.fromPositions(c, u.getEndPosition()), l = "before"), r.push(new Fil(a, new jhs(h, l), o));
            }
          }
          this.items = r.sort((s, o) => Yn.compare(s.hint.position, o.hint.position));
        }
        static async create(t, n, i, r) {
          const s = [],
            o = t.ordered(n).reverse().map(a => i.map(async c => {
              try {
                const l = await a.provideInlayHints(n, c, r);
                (l?.hints.length || a.onDidChangeInlayHints) && s.push([l ?? fPr._emptyInlayHintList, a]);
              } catch (l) {
                s1(l);
              }
            }));
          if (await Promise.all(o.flat()), r.isCancellationRequested || n.isDisposed()) throw new Ml();
          return new fPr(i, s, n);
        }
        dispose() {
          this._disposables.dispose();
        }
        static _getRangeAtPosition(t, n) {
          const i = n.lineNumber,
            r = t.getWordAtPosition(n);
          if (r) return new _t(i, r.startColumn, i, r.endColumn);
          t.tokenization.tokenizeIfCheap(i);
          const s = t.tokenization.getLineTokens(i),
            o = n.column - 1,
            a = s.findTokenIndexAtOffset(o);
          let c = s.getStartOffset(a),
            l = s.getEndOffset(a);
          return l - c === 1 && (c === o && a > 1 ? (c = s.getStartOffset(a - 1), l = s.getEndOffset(a - 1)) : l === o && a < s.getCount() - 1 && (c = s.getStartOffset(a + 1), l = s.getEndOffset(a + 1))), new _t(i, c + 1, i, l + 1);
        }
      }, Vhs._emptyInlayHintList = Object.freeze({
        dispose() {},
        hints: []
      }), qhs = Vhs;
    }
  });
function Wp(e) {
  return e && typeof e.getEditorType == "function" ? e.getEditorType() === DYe.ICodeEditor : !1;
}
function XP(e) {
  return e && typeof e.getEditorType == "function" ? e.getEditorType() === DYe.IDiffEditor : !1;
}
function NKg(e) {
  return e && typeof e.getEditorType == "function" ? e.getEditorType() === DYe.InlineMultiDiffEditor : !1;
}
function a9t(e) {
  return !!e && typeof e == "object" && typeof e.onDidChangeActiveEditor == "function";
}
function iF(e) {
  return Wp(e) ? e : XP(e) ? e.getModifiedEditor() : a9t(e) && Wp(e.activeCodeEditor) ? e.activeCodeEditor : null;
}
function OKg(e) {
  return Wp(e) || XP(e) ? e : null;
}
var Dv = W({
  "editorBrowser.js"() {
    "use strict";

    I(), zCe();
  }
});
function Khs(e) {
  const t = e.get(ic).getFocusedCodeEditor();
  return t instanceof M6 ? t.getParentEditor() : t;
}
var M6,
  E$ = W({
    "embeddedCodeEditorWidget.js"() {
      "use strict";

      I(), bu(), kd(), KP(), VT(), Ih(), Hp(), wi(), dn(), nt(), tr(), us(), lse(), M6 = class extends Ow {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
          super(e, {
            ...i.getRawOptions(),
            overflowWidgetsDomNode: i.getOverflowWidgetsDomNode()
          }, n, r, s, o, a, c, l, u, h, p, g), this._parentEditor = i, this._overwriteOptions = t, super.updateOptions(this._overwriteOptions), this._register(i.onDidChangeConfiguration(f => this._onParentConfigurationChanged(f)));
        }
        getParentEditor() {
          return this._parentEditor;
        }
        _onParentConfigurationChanged(e) {
          super.updateOptions(this._parentEditor.getRawOptions()), super.updateOptions(this._overwriteOptions);
        }
        updateOptions(e) {
          $3(this._overwriteOptions, e, !0), super.updateOptions(this._overwriteOptions);
        }
      }, M6 = re([C(4, wt), C(5, ic), C(6, Wn), C(7, Tn), C(8, Gr), C(9, pi), C(10, Cm), C(11, bC), C(12, sl), C(13, EY)], M6);
    }
  }),
  FKg = W({
    "peekViewWidget.css"() {}
  }),
  BKg = W({
    "zoneWidget.css"() {}
  }),
  Yhs,
  Bil,
  Uil,
  $il,
  Hil,
  Xhs,
  Wil,
  c9t,
  mkn = W({
    "zoneWidget.js"() {
      "use strict";

      I(), Jt(), cw(), UY(), Tm(), I5t(), we(), bu(), BKg(), rr(), Av(), Yhs = new Ri(new Gs(0, 122, 204)), Bil = {
        showArrow: !0,
        showFrame: !0,
        className: "",
        frameColor: Yhs,
        arrowColor: Yhs,
        keepEditorSelection: !1,
        moveToLineWhenShown: !0
      }, Uil = "vs.editor.contrib.zoneWidget", $il = class {
        constructor(e, t, n, i, r, s, o, a) {
          this.id = "", this.domNode = e, this.afterLineNumber = t, this.afterColumn = n, this.heightInLines = i, this.showInHiddenAreas = o, this.ordinal = a, this._onDomNodeTop = r, this._onComputedHeight = s;
        }
        onDomNodeTop(e) {
          this._onDomNodeTop(e);
        }
        onComputedHeight(e) {
          this._onComputedHeight(e);
        }
      }, Hil = class {
        constructor(e, t) {
          this._id = e, this._domNode = t;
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
      }, Xhs = class OYm {
        constructor(t) {
          this._editor = t, this._ruleName = OYm._IdGenerator.nextId(), this._color = null, this._height = -1, this._decorations = this._editor.createDecorationsCollection();
        }
        dispose() {
          this.hide(), b9e(this._ruleName);
        }
        set color(t) {
          this._color !== t && (this._color = t, this._updateStyle());
        }
        set height(t) {
          this._height !== t && (this._height = t, this._updateStyle());
        }
        _updateStyle() {
          b9e(this._ruleName), FW(`.monaco-editor ${this._ruleName}`, `border-style: solid; border-color: transparent; border-bottom-color: ${this._color}; border-width: ${this._height}px; bottom: -${this._height}px !important; margin-left: -${this._height}px; `);
        }
        show(t) {
          t.column === 1 && (t = {
            lineNumber: t.lineNumber,
            column: 2
          }), this._decorations.set([{
            range: _t.fromPositions(t),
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
      }, Xhs._IdGenerator = new w0i(".arrow-decoration-"), Wil = Xhs, c9t = class {
        constructor(e, t = {}) {
          this._arrow = null, this._overlayWidget = null, this._resizeSash = null, this._isSashResizeHeight = !1, this._viewZone = null, this._disposables = new We(), this.container = null, this._isShowing = !1, this.editor = e, this._positionMarkerId = this.editor.createDecorationsCollection(), this.options = lu(t), $3(this.options, Bil, !1), this.domNode = document.createElement("div"), this.options.isAccessible || (this.domNode.setAttribute("aria-hidden", "true"), this.domNode.setAttribute("role", "presentation")), this._disposables.add(this.editor.onDidLayoutChange(n => {
            const i = this._getWidth(n);
            this.domNode.style.width = i + "px", this.domNode.style.left = this._getLeft(n) + "px", this._onWidth(i);
          }));
        }
        dispose() {
          this._overlayWidget && (this.editor.removeOverlayWidget(this._overlayWidget), this._overlayWidget = null), this._viewZone && this.editor.changeViewZones(e => {
            this._viewZone && e.removeZone(this._viewZone.id), this._viewZone = null;
          }), this._positionMarkerId.clear(), this._disposables.dispose();
        }
        create() {
          this.domNode.classList.add("zone-widget"), this.options.className && this.domNode.classList.add(this.options.className), this.container = document.createElement("div"), this.container.classList.add("zone-widget-container"), this.domNode.appendChild(this.container), this.options.showArrow && (this._arrow = new Wil(this.editor), this._disposables.add(this._arrow)), this._fillContainer(this.container), this._initSash(), this._applyStyles();
        }
        style(e) {
          e.frameColor && (this.options.frameColor = e.frameColor), e.arrowColor && (this.options.arrowColor = e.arrowColor), this._applyStyles();
        }
        _applyStyles() {
          if (this.container && this.options.frameColor) {
            const e = this.options.frameColor.toString();
            this.container.style.borderTopColor = e, this.container.style.borderBottomColor = e;
          }
          if (this._arrow && this.options.arrowColor) {
            const e = this.options.arrowColor.toString();
            this._arrow.color = e;
          }
        }
        _getWidth(e) {
          return e.width - e.minimap.minimapWidth - e.verticalScrollbarWidth;
        }
        _getLeft(e) {
          return e.minimap.minimapWidth > 0 && e.minimap.minimapLeft === 0 ? e.minimap.minimapWidth : 0;
        }
        _onViewZoneTop(e) {
          this.domNode.style.top = e + "px";
        }
        _onViewZoneHeight(e) {
          if (this.domNode.style.height = `${e}px`, this.container) {
            const t = e - this._decoratingElementsHeight();
            this.container.style.height = `${t}px`;
            const n = this.editor.getLayoutInfo();
            this._doLayout(t, this._getWidth(n));
          }
          this._resizeSash?.layout();
        }
        get position() {
          const e = this._positionMarkerId.getRange(0);
          if (e) return e.getStartPosition();
        }
        hasFocus() {
          return this.domNode.contains(mS());
        }
        show(e, t) {
          const n = _t.isIRange(e) ? _t.lift(e) : _t.fromPositions(e);
          this._isShowing = !0, this._showImpl(n, t), this._isShowing = !1, this._positionMarkerId.set([{
            range: n,
            options: Zd.EMPTY
          }]);
        }
        updatePositionAndHeight(e, t) {
          this._viewZone && (e = _t.isIRange(e) ? _t.getStartPosition(e) : e, this._viewZone.afterLineNumber = e.lineNumber, this._viewZone.afterColumn = e.column, this._viewZone.heightInLines = t ?? this._viewZone.heightInLines, this.editor.changeViewZones(n => {
            n.layoutZone(this._viewZone.id);
          }), this._positionMarkerId.set([{
            range: _t.isIRange(e) ? e : _t.fromPositions(e),
            options: Zd.EMPTY
          }]), this._updateSashEnablement());
        }
        hide() {
          this._viewZone && (this.editor.changeViewZones(e => {
            this._viewZone && e.removeZone(this._viewZone.id);
          }), this._viewZone = null), this._overlayWidget && (this.editor.removeOverlayWidget(this._overlayWidget), this._overlayWidget = null), this._arrow?.hide(), this._positionMarkerId.clear(), this._isSashResizeHeight = !1;
        }
        _decoratingElementsHeight() {
          const e = this.editor.getOption(68);
          let t = 0;
          if (this.options.showArrow) {
            const n = Math.round(e / 3);
            t += 2 * n;
          }
          if (this.options.showFrame) {
            const n = Math.round(e / 9);
            t += 2 * n;
          }
          return t;
        }
        _getMaximumHeightInLines() {
          return Math.max(12, this.editor.getLayoutInfo().height / this.editor.getOption(68) * .8);
        }
        _showImpl(e, t) {
          const n = e.getStartPosition(),
            i = this.editor.getLayoutInfo(),
            r = this._getWidth(i);
          this.domNode.style.width = `${r}px`, this.domNode.style.left = this._getLeft(i) + "px";
          const s = document.createElement("div");
          s.style.overflow = "hidden";
          const o = this.editor.getOption(68),
            a = this._getMaximumHeightInLines();
          a !== void 0 && (t = Math.min(t, a));
          let c = 0,
            l = 0;
          if (this._arrow && this.options.showArrow && (c = Math.round(o / 3), this._arrow.height = c, this._arrow.show(n)), this.options.showFrame && (l = Math.round(o / 9)), this.editor.changeViewZones(p => {
            this._viewZone && p.removeZone(this._viewZone.id), this._overlayWidget && (this.editor.removeOverlayWidget(this._overlayWidget), this._overlayWidget = null), this.domNode.style.top = "-1000px", this._viewZone = new $il(s, n.lineNumber, n.column, t, g => this._onViewZoneTop(g), g => this._onViewZoneHeight(g), this.options.showInHiddenAreas, this.options.ordinal), this._viewZone.id = p.addZone(this._viewZone), this._overlayWidget = new Hil(Uil + this._viewZone.id, this.domNode), this.editor.addOverlayWidget(this._overlayWidget);
          }), this._updateSashEnablement(), this.container && this.options.showFrame) {
            const p = this.options.frameWidth ? this.options.frameWidth : l;
            this.container.style.borderTopWidth = p + "px", this.container.style.borderBottomWidth = p + "px";
          }
          const u = t * o - this._decoratingElementsHeight();
          this.container && (this.container.style.top = c + "px", this.container.style.height = u + "px", this.container.style.overflow = "hidden"), this._doLayout(u, r), this.options.keepEditorSelection || this.editor.setSelection(e);
          const h = this.editor.getModel();
          if (h && this.options.moveToLineWhenShown) {
            const p = h.validateRange(new _t(e.startLineNumber, 1, e.endLineNumber + 1, 1));
            this.revealRange(p, p.startLineNumber === h.getLineCount());
          }
        }
        revealRange(e, t) {
          t ? this.editor.revealLineNearTop(e.endLineNumber, 0) : this.editor.revealRange(e, 0);
        }
        setCssClass(e, t) {
          this.container && (t && this.container.classList.remove(t), this.container.classList.add(e));
        }
        _onWidth(e) {}
        _doLayout(e, t) {}
        _relayout(e, t) {
          const n = this._getMaximumHeightInLines(),
            i = t && n !== void 0 ? Math.min(n, e) : e;
          this._viewZone && this._viewZone.heightInLines !== i && (this.editor.changeViewZones(r => {
            this._viewZone && (this._viewZone.heightInLines = i, r.layoutZone(this._viewZone.id));
          }), this._updateSashEnablement());
        }
        _initSash() {
          if (this._resizeSash) return;
          this._resizeSash = this._disposables.add(new bve(this.domNode, this, {
            orientation: Ap.HORIZONTAL
          })), this.options.isResizeable || (this._resizeSash.state = Qft.Disabled);
          let e;
          this._disposables.add(this._resizeSash.onDidStart(t => {
            this._viewZone && (e = {
              startY: t.startY,
              heightInLines: this._viewZone.heightInLines,
              ...this._getResizeBounds()
            });
          })), this._disposables.add(this._resizeSash.onDidEnd(() => {
            e = void 0;
          })), this._disposables.add(this._resizeSash.onDidChange(t => {
            if (e) {
              const n = (t.currentY - e.startY) / this.editor.getOption(68),
                i = n < 0 ? Math.ceil(n) : Math.floor(n),
                r = e.heightInLines + i;
              r > e.minLines && r < e.maxLines && (this._isSashResizeHeight = !0, this._relayout(r));
            }
          }));
        }
        _updateSashEnablement() {
          if (this._resizeSash) {
            const {
              minLines: e,
              maxLines: t
            } = this._getResizeBounds();
            this._resizeSash.state = e === t ? Qft.Disabled : Qft.Enabled;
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
          const e = this.editor.getLayoutInfo();
          return e.width - e.minimap.minimapWidth;
        }
      };
    }
  }),
  l9t,
  rF,
  u9t,
  Gil,
  KMe,
  DXe,
  PXe,
  LXe,
  f0e,
  gkn,
  UKg,
  $Kg,
  HKg,
  WKg,
  Zhs,
  GKg,
  jKg,
  VKg,
  Qhs,
  qKg,
  UU = W({
    "peekView.js"() {
      "use strict";

      I(), Jt(), tg(), zo(), Si(), Ar(), Tm(), Ct(), bu(), FKg(), Cc(), E$(), mkn(), ut(), mm(), dn(), Mn(), nt(), oc(), iG(), l9t = vn("IPeekViewService"), un(l9t, class {
        constructor() {
          this._widgets = new Map();
        }
        addExclusiveWidget(e, t) {
          const n = this._widgets.get(e);
          n && (n.listener.dispose(), n.widget.dispose());
          const i = () => {
            const r = this._widgets.get(e);
            r && r.widget === t && (r.listener.dispose(), this._widgets.delete(e));
          };
          this._widgets.set(e, {
            widget: t,
            listener: t.onDidClose(i)
          });
        }
      }, 1), (e => {
        e.inPeekEditor = new Mt("inReferenceSearchEditor", !0, k(1458, null)), e.notInPeekEditor = e.inPeekEditor.toNegated();
      })(rF || (rF = {})), u9t = class {
        constructor(e, t) {
          e instanceof M6 && rF.inPeekEditor.bindTo(t);
        }
        dispose() {}
      }, u9t.ID = "editor.contrib.referenceController", u9t = re([C(1, Tn)], u9t), vp(u9t.ID, u9t, 0), Gil = {
        headerBackgroundColor: Ri.white,
        primaryHeadingColor: Ri.fromHex("#333333"),
        secondaryHeadingColor: Ri.fromHex("#6c6c6cb3")
      }, KMe = class extends c9t {
        constructor(e, t, n) {
          super(e, t), this.instantiationService = n, this._onDidClose = new be(), this.onDidClose = this._onDidClose.event, $3(this.options, Gil, !1);
          const i = fR(this.editor);
          i.openedPeekWidgets.set(i.openedPeekWidgets.get() + 1, void 0);
        }
        dispose() {
          if (!this.disposed) {
            this.disposed = !0, super.dispose(), this._onDidClose.fire(this);
            const e = fR(this.editor);
            e.openedPeekWidgets.set(e.openedPeekWidgets.get() - 1, void 0);
          }
        }
        style(e) {
          const t = this.options;
          e.headerBackgroundColor && (t.headerBackgroundColor = e.headerBackgroundColor), e.primaryHeadingColor && (t.primaryHeadingColor = e.primaryHeadingColor), e.secondaryHeadingColor && (t.secondaryHeadingColor = e.secondaryHeadingColor), super.style(e);
        }
        _applyStyles() {
          super._applyStyles();
          const e = this.options;
          this._headElement && e.headerBackgroundColor && (this._headElement.style.backgroundColor = e.headerBackgroundColor.toString()), this._primaryHeading && e.primaryHeadingColor && (this._primaryHeading.style.color = e.primaryHeadingColor.toString()), this._secondaryHeading && e.secondaryHeadingColor && (this._secondaryHeading.style.color = e.secondaryHeadingColor.toString()), this._bodyElement && e.frameColor && (this._bodyElement.style.borderColor = e.frameColor.toString());
        }
        _fillContainer(e) {
          this.setCssClass("peekview-widget"), this._headElement = ze(".head"), this._bodyElement = ze(".body"), this._fillHead(this._headElement), this._fillBody(this._bodyElement), e.appendChild(this._headElement), e.appendChild(this._bodyElement);
        }
        _fillHead(e, t) {
          this._titleElement = ze(".peekview-title"), this.options.supportOnTitleClick && (this._titleElement.classList.add("clickable"), Xp(this._titleElement, "click", r => this._onTitleClick(r))), Ze(this._headElement, this._titleElement), this._fillTitleIcon(this._titleElement), this._primaryHeading = ze("span.filename"), this._secondaryHeading = ze("span.dirname"), this._metaHeading = ze("span.meta"), Ze(this._titleElement, this._primaryHeading, this._secondaryHeading, this._metaHeading);
          const n = ze(".peekview-actions");
          Ze(this._headElement, n);
          const i = this._getActionBarOptions();
          this._actionbarWidget = new pm(n, i), this._disposables.add(this._actionbarWidget), t || this._actionbarWidget.push(this._disposables.add(new dr("peekview.close", k(1459, null), Ft.asClassName(Oe.close), !0, () => (this.dispose(), Promise.resolve()))), {
            label: !1,
            icon: !0
          });
        }
        _fillTitleIcon(e) {}
        _getActionBarOptions() {
          return {
            actionViewItemProvider: ED.bind(void 0, this.instantiationService),
            orientation: p1.HORIZONTAL
          };
        }
        _onTitleClick(e) {}
        setTitle(e, t) {
          this._primaryHeading && this._secondaryHeading && (this._primaryHeading.innerText = e, this._primaryHeading.setAttribute("title", e), t ? this._secondaryHeading.innerText = t : Hd(this._secondaryHeading));
        }
        setMetaTitle(e) {
          this._metaHeading && (e ? (this._metaHeading.innerText = e, Jg(this._metaHeading)) : xp(this._metaHeading));
        }
        _doLayout(e, t) {
          if (!this._isShowing && e < 0) {
            this.dispose();
            return;
          }
          const n = Math.ceil(this.editor.getOption(68) * 1.2),
            i = Math.round(e - (n + 2));
          this._doLayoutHead(n, t), this._doLayoutBody(i, t);
        }
        _doLayoutHead(e, t) {
          this._headElement && (this._headElement.style.height = `${e}px`, this._headElement.style.lineHeight = this._headElement.style.height);
        }
        _doLayoutBody(e, t) {
          this._bodyElement && (this._bodyElement.style.height = `${e}px`);
        }
      }, KMe = re([C(2, wt)], KMe), DXe = Nt("peekViewTitle.background", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(1460, null)), PXe = Nt("peekViewTitleLabel.foreground", {
        dark: Ri.white,
        light: Ri.black,
        hcDark: Ri.white,
        hcLight: l1
      }, k(1461, null)), LXe = Nt("peekViewTitleDescription.foreground", {
        dark: "#ccccccb3",
        light: "#616161",
        hcDark: "#FFFFFF99",
        hcLight: "#292929"
      }, k(1462, null)), f0e = Nt("peekView.border", {
        dark: AU,
        light: AU,
        hcDark: hc,
        hcLight: hc
      }, k(1463, null)), gkn = Nt("peekViewResult.background", {
        dark: "#252526",
        light: "#F3F3F3",
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(1464, null)), UKg = Nt("peekViewResult.lineForeground", {
        dark: "#bbbbbb",
        light: "#646465",
        hcDark: Ri.white,
        hcLight: l1
      }, k(1465, null)), $Kg = Nt("peekViewResult.fileForeground", {
        dark: Ri.white,
        light: "#1E1E1E",
        hcDark: Ri.white,
        hcLight: l1
      }, k(1466, null)), HKg = Nt("peekViewResult.selectionBackground", {
        dark: "#3399ff33",
        light: "#3399ff33",
        hcDark: null,
        hcLight: null
      }, k(1467, null)), WKg = Nt("peekViewResult.selectionForeground", {
        dark: Ri.white,
        light: "#6C6C6C",
        hcDark: Ri.white,
        hcLight: l1
      }, k(1468, null)), Zhs = Nt("peekViewEditor.background", {
        dark: "#001F33",
        light: "#F2F8FC",
        hcDark: Ri.black,
        hcLight: Ri.white
      }, k(1469, null)), GKg = Nt("peekViewEditorGutter.background", Zhs, k(1470, null)), jKg = Nt("peekViewEditorStickyScroll.background", Zhs, k(1471, null)), VKg = Nt("peekViewResult.matchHighlightBackground", {
        dark: "#ea5c004d",
        light: "#ea5c004d",
        hcDark: null,
        hcLight: null
      }, k(1472, null)), Qhs = Nt("peekViewEditor.matchHighlightBackground", {
        dark: "#ff8f0099",
        light: "#f5d802de",
        hcDark: null,
        hcLight: null
      }, k(1473, null)), qKg = Nt("peekViewEditor.matchHighlightBorder", {
        dark: null,
        light: null,
        hcDark: qb,
        hcLight: qb
      }, k(1474, null));
    }
  });
function zKg(e, t) {
  return {
    ...t,
    accessibilityProvider: t.accessibilityProvider && new Vil(e, t.accessibilityProvider)
  };
}