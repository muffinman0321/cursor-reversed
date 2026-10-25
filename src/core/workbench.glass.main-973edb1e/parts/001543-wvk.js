function wvk(t, e, n) {
  const i = [],
    r = [];
  function s(u, d) {
    if (r.length > 0) {
      const h = r[r.length - 1];
      d && h.decorations.push(new kZ(h.content.length + 1, h.content.length + 1 + u[0].line.length, d, 0)), h.content += u[0].line, u = u.slice(1);
    }
    for (const h of u) r.push({
      content: h.line,
      decorations: d ? [new kZ(1, h.line.length + 1, d, 0), ...h.lineDecorations] : [...h.lineDecorations]
    });
  }
  const o = e.getLineContent(t.lineNumber);
  let a,
    l = 0;
  for (const u of t.parts) {
    let d = u.lines;
    a === void 0 ? (i.push({
      column: u.column,
      text: d[0].line,
      preview: u.preview,
      lineDecorations: d[0].lineDecorations
    }), d = d.slice(1)) : s([{
      line: o.substring(l, u.column - 1),
      lineDecorations: []
    }], void 0), d.length > 0 && (s(d, n), a === void 0 && u.column <= o.length && (a = u.column)), l = u.column - 1;
  }
  a !== void 0 && s([{
    line: o.substring(l),
    lineDecorations: []
  }], void 0);
  const c = a !== void 0 ? new lJp(a, o.length + 1) : void 0;
  return {
    inlineTexts: i,
    additionalLines: r,
    hiddenRange: c
  };
}
function jJp(t) {
  return Vc(t) && t.classList.contains(XUa);
}
function Cvk(t, e, n, i, r) {
  const s = i.get(33),
    o = i.get(122),
    a = "none",
    l = i.get(99),
    c = i.get(53),
    u = i.get(52),
    d = i.get(68);
  let h = "suggest-preview-text";
  r && (h += " clickable");
  const p = new nHe(1e4);
  p.appendString(`<div class="${h}">`);
  for (let _ = 0, b = n.length; _ < b; _++) {
    const y = n[_],
      S = y.content;
    p.appendString('<div class="view-line'), p.appendString('" style="top:'), p.appendString(String(_ * d)), p.appendString('px;width:1000000px;">');
    const k = S.getLineContent(),
      w = J4t(k),
      T = Q_t(k);
    r8t(new I1t(u.isMonospace && !s, u.canUseHalfwidthRightwardsArrow, k, !1, w, T, 0, S, y.decorations.slice(), e, 0, u.spaceWidth, u.middotWidth, u.wsmiddotWidth, o, a, l, c !== _nt.OFF, null), p), p.appendString("</div>");
  }
  p.appendString("</div>"), oB(t, u);
  const f = p.build(),
    g = A0i ? A0i.createHTML(f) : f;
  t.innerHTML = g;
}
function Tvk(t, e, n, i, r = !1, s = "view-line") {
  const o = i.get(33),
    a = i.get(122),
    l = "none",
    c = i.get(99),
    u = i.get(53),
    d = i.get(52),
    h = i.get(68),
    p = new nHe(1e4);
  p.appendString('<div class="suggest-preview-text">');
  for (let _ = 0, b = n.length; _ < b; _++) {
    const y = n[_],
      S = y.content;
    if (r && S === "") {
      p.appendString("<br>");
      continue;
    }
    p.appendString('<div class="' + s), p.appendString('" style="top:'), p.appendString(String(_ * h)), r ? p.appendString('px;">') : p.appendString('px;width:1000000px;">');
    const k = J4t(S),
      w = Q_t(S);
    r8t(new I1t(d.isMonospace && !o, d.canUseHalfwidthRightwardsArrow, S, !1, k, w, 0, y.lineTokens, y.decorations, e, 0, d.spaceWidth, d.middotWidth, d.wsmiddotWidth, a, l, c, u !== _nt.OFF, null), p), p.appendString("</div>");
  }
  p.appendString("</div>"), oB(t, d);
  const f = p.build(),
    g = A0i ? A0i.createHTML(f) : f;
  t.innerHTML = g;
}
var YUa,
  XUa,
  fCt,
  eQr,
  $Jp,
  HJp,
  WJp,
  A0i,
  tQr = L({
    "ghostTextView.js"() {
      "use strict";

      E(), Nnt(), AW(), ho(), vs(), qt(), x8(), Fnt(), Ve(), Qc(), Da(), dhe(), AZ(), u2(), oqt(), qc(), Js(), iHe(), Vp(), Jw(), AY(), E1t(), s8t(), GXr(), T0i(), qn(), kvk(), l2(), boe(), YUa = !0, XUa = "ghost-text", fCt = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._editor = t, this._model = e, this._options = n, this._shouldKeepCursorStable = i, this._isClickable = r, this._languageService = s, this._isDisposed = Sc(this, !1), this._warningState = ea(o => {
            const a = this._model.ghostText.read(o);
            if (!a) return;
            const l = this._model.warning.read(o);
            if (l) return {
              lineNumber: a.lineNumber,
              position: new rr(a.lineNumber, a.parts[0].column),
              icon: l.icon
            };
          }), this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this._editorObs = G3(this._editor), this._useSyntaxHighlighting = this._options.map(o => o.syntaxHighlightingEnabled), this._extraClassNames = ea(this, o => {
            const a = [...(this._options.read(o).extraClasses ?? [])];
            return this._useSyntaxHighlighting.read(o) && a.push("syntax-highlighted"), YUa && this._warningState.read(o) && a.push("warning"), a.map(c => ` ${c}`).join("");
          }), this.uiState = ea(this, o => {
            if (this._isDisposed.read(o)) return;
            const a = this._editorObs.model.read(o);
            if (a !== this._model.targetTextModel.read(o)) return;
            const l = this._model.ghostText.read(o);
            if (!l) return;
            const c = l instanceof WXr ? l.columnRange : void 0,
              u = this._useSyntaxHighlighting.read(o),
              d = this._extraClassNames.read(o),
              {
                inlineTexts: h,
                additionalLines: p,
                hiddenRange: f
              } = wvk(l, a, XUa + d),
              g = a.getLineContent(l.lineNumber),
              _ = new bot(h.map(w => yF.insert(w.column - 1, w.text))),
              b = u ? a.tokenization.tokenizeLinesAt(l.lineNumber, [_.apply(g), ...p.map(w => w.content)]) : void 0,
              y = _.getNewTextRanges(),
              S = h.map((w, T) => ({
                ...w,
                tokens: b?.[0]?.getTokensInRange(y[T])
              })),
              k = p.map((w, T) => new WJp(b?.[T + 1] ?? _D.createEmpty(w.content, this._languageService.languageIdCodec), w.decorations));
            return {
              replacedRange: c,
              inlineTexts: S,
              additionalLines: k,
              hiddenRange: f,
              lineNumber: l.lineNumber,
              additionalReservedLineCount: this._model.minReservedLineCount.read(o),
              targetTextModel: a,
              syntaxHighlightingEnabled: u
            };
          }), this.decorations = ea(this, o => {
            const a = this.uiState.read(o);
            if (!a) return [];
            const l = [],
              c = this._extraClassNames.read(o);
            a.replacedRange && l.push({
              range: a.replacedRange.toRange(a.lineNumber),
              options: {
                inlineClassName: "inline-completion-text-to-replace" + c,
                description: "GhostTextReplacement"
              }
            }), a.hiddenRange && l.push({
              range: a.hiddenRange.toRange(a.lineNumber),
              options: {
                inlineClassName: "ghost-text-hidden",
                description: "ghost-text-hidden"
              }
            });
            for (const u of a.inlineTexts) l.push({
              range: zt.fromPositions(new rr(a.lineNumber, u.column)),
              options: {
                description: "ghost-text-decoration",
                after: {
                  content: u.text,
                  tokens: u.tokens,
                  inlineClassName: (u.preview ? "ghost-text-decoration-preview" : "ghost-text-decoration") + (this._isClickable ? " clickable" : "") + c + u.lineDecorations.map(d => " " + d.className).join(" "),
                  cursorStops: Lve.Left,
                  attachedData: new eQr(this)
                },
                showIfCollapsed: !0
              }
            });
            return l;
          }), this._isInlineTextHovered = this._editorObs.isTargetHovered(o => o.target.type === 6 && o.target.detail.injectedText?.options.attachedData instanceof eQr && o.target.detail.injectedText.options.attachedData.owner === this, this._store), this._additionalLinesWidget = this._register(new HJp(this._editor, A8({
            owner: this,
            equalsFn: xyt(CIr())
          }, o => {
            const a = this.uiState.read(o);
            return a ? new $Jp(a.targetTextModel, a.lineNumber, a.additionalLines, a.additionalReservedLineCount) : void 0;
          }), this._shouldKeepCursorStable, this._isClickable)), this.isHovered = ea(this, o => this._isDisposed.read(o) ? !1 : this._isInlineTextHovered.read(o) || this._additionalLinesWidget.isHovered.read(o)), this.height = ea(this, o => this._editorObs.getOption(68).read(o) + (this._additionalLinesWidget.viewZoneHeight.read(o) ?? 0)), this._register(On(() => {
            this._isDisposed.set(!0, void 0);
          })), this._register(this._editorObs.setDecorations(this.decorations)), this._isClickable && (this._register(this._additionalLinesWidget.onDidClick(o => this._onDidClick.fire(o))), this._register(this._editor.onMouseUp(o => {
            if (o.target.type !== 6) return;
            const a = o.target.detail.injectedText?.options.attachedData;
            a instanceof eQr && a.owner === this && this._onDidClick.fire(o.event);
          }))), this._register(BI((o, a) => {
            if (YUa) return;
            const l = this._warningState.read(o);
            if (!l) return;
            const c = this._editorObs.getOption(68);
            a.add(this._editorObs.createContentWidget({
              position: _E({
                position: new rr(l.lineNumber, Number.MAX_SAFE_INTEGER),
                preference: [0],
                positionAffinity: 1
              }),
              allowEditorOverflow: !1,
              domNode: P_.div({
                class: "ghost-text-view-warning-widget",
                style: {
                  width: c,
                  height: c,
                  marginLeft: 4,
                  color: "orange"
                },
                ref: u => {
                  u.ghostTextViewWarningWidgetData = {
                    range: zt.fromPositions(l.position)
                  };
                }
              }, [P_.div({
                class: "ghost-text-view-warning-widget-icon",
                style: {
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignContent: "center",
                  alignItems: "center"
                }
              }, [Hve(l.icon && "id" in l.icon ? l.icon : yt.warning)])]).keepUpdated(a).element
            }));
          }));
        }
        static getWarningWidgetContext(t) {
          const e = t.ghostTextViewWarningWidgetData;
          if (e) return e;
          if (t.parentElement) return this.getWarningWidgetContext(t.parentElement);
        }
        ownsViewZone(t) {
          return this._additionalLinesWidget.viewZoneId === t;
        }
      }, fCt.hot = nci(fCt), fCt = Ae([F(5, Dh)], fCt), eQr = class {
        constructor(t) {
          this.owner = t;
        }
      }, $Jp = class {
        constructor(t, e, n, i) {
          this.targetTextModel = t, this.lineNumber = e, this.additionalLines = n, this.minReservedLineCount = i;
        }
        equals(t) {
          return this.targetTextModel === t.targetTextModel && this.lineNumber === t.lineNumber && this.minReservedLineCount === t.minReservedLineCount && dm(this.additionalLines, t.additionalLines, CIr());
        }
      }, HJp = class extends at {
        constructor(t, e, n, i) {
          super(), this._editor = t, this._lines = e, this._shouldKeepCursorStable = n, this._isClickable = i, this._viewZoneHeight = Sc("viewZoneHeight", void 0), this._onDidClick = this._register(new Ze()), this.onDidClick = this._onDidClick.event, this._viewZoneListener = this._register(new ei()), this.hasBeenAccepted = !1, this.editorOptionsChanged = SW("editorOptionChanged", sn.filter(this._editor.onDidChangeConfiguration, r => r.hasChanged(33) || r.hasChanged(122) || r.hasChanged(104) || r.hasChanged(99) || r.hasChanged(53) || r.hasChanged(52) || r.hasChanged(68))), this.isHovered = G3(this._editor).isTargetHovered(r => jJp(r.target.element), this._store), this._editor instanceof k4 && this._shouldKeepCursorStable && this._register(this._editor.onBeforeExecuteEdit(r => this.hasBeenAccepted = r.source === "inlineSuggestion.accept")), this._register(eh(r => {
            const s = this._lines.read(r);
            this.editorOptionsChanged.read(r), s ? (this.hasBeenAccepted = !1, this.updateLines(s.lineNumber, s.additionalLines, s.minReservedLineCount)) : this.clear();
          }));
        }
        get viewZoneId() {
          return this._viewZoneInfo?.viewZoneId;
        }
        get viewZoneHeight() {
          return this._viewZoneHeight;
        }
        dispose() {
          super.dispose(), this.clear();
        }
        clear() {
          this._viewZoneListener.clear(), this._editor.changeViewZones(t => {
            this.removeActiveViewZone(t);
          });
        }
        updateLines(t, e, n) {
          const i = this._editor.getModel();
          if (!i) return;
          const {
            tabSize: r
          } = i.getOptions();
          G3(this._editor).transaction(() => {
            this._editor.changeViewZones(s => {
              const o = new Pt();
              this.removeActiveViewZone(s);
              const a = Math.max(e.length, n);
              if (a > 0) {
                const l = document.createElement("div");
                Cvk(l, r, e, this._editor.getOptions(), this._isClickable), this._isClickable && (o.add(si(l, "mousedown", c => {
                  c.preventDefault();
                })), o.add(si(l, "click", c => {
                  jJp(c.target) && this._onDidClick.fire(new rT(Qr(c), c));
                }))), this.addViewZone(s, t, a, l);
              }
              this._viewZoneListener.value = o;
            });
          });
        }
        addViewZone(t, e, n, i) {
          const r = t.addZone({
            afterLineNumber: e,
            heightInLines: n,
            domNode: i,
            afterColumnAffinity: 1,
            onComputedHeight: s => {
              this._viewZoneHeight.set(s, void 0);
            }
          });
          this.keepCursorStable(e, n), this._viewZoneInfo = {
            viewZoneId: r,
            heightInLines: n,
            lineNumber: e
          };
        }
        removeActiveViewZone(t) {
          this._viewZoneInfo && (t.removeZone(this._viewZoneInfo.viewZoneId), this.hasBeenAccepted || this.keepCursorStable(this._viewZoneInfo.lineNumber, -this._viewZoneInfo.heightInLines), this._viewZoneInfo = void 0, this._viewZoneHeight.set(void 0, void 0));
        }
        keepCursorStable(t, e) {
          if (!this._shouldKeepCursorStable) return;
          const n = this._editor.getSelection()?.getStartPosition()?.lineNumber;
          n !== void 0 && t < n && this._editor.setScrollTop(this._editor.getScrollTop() + e * this._editor.getOption(68));
        }
      }, WJp = class {
        constructor(t, e) {
          this.content = t, this.decorations = e;
        }
        equals(t) {
          return this.content.equals(t.content) && kZ.equalsArr(this.decorations, t.decorations);
        }
      }, A0i = Dnt("editorGhostText", {
        createHTML: t => t
      });
    }
  }),
  SF,
  gCt = L({
    "rect.js"() {
      "use strict";

      E(), bi(), xbn(), SF = class H7 {
        constructor(e, n, i, r) {
          if (this.left = e, this.top = n, this.right = i, this.bottom = r, e > i || n > r) throw new Ph("Invalid arguments");
        }
        static fromPoint(e) {
          return new H7(e.x, e.y, e.x, e.y);
        }
        static fromPoints(e, n) {
          return new H7(e.x, e.y, n.x, n.y);
        }
        static fromPointSize(e, n) {
          return new H7(e.x, e.y, e.x + n.x, e.y + n.y);
        }
        static fromLeftTopRightBottom(e, n, i, r) {
          return new H7(e, n, i, r);
        }
        static fromLeftTopWidthHeight(e, n, i, r) {
          return new H7(e, n, e + i, n + r);
        }
        static fromRanges(e, n) {
          return new H7(e.start, n.start, e.endExclusive, n.endExclusive);
        }
        static hull(e) {
          let n = Number.MAX_SAFE_INTEGER,
            i = Number.MAX_SAFE_INTEGER,
            r = Number.MIN_SAFE_INTEGER,
            s = Number.MIN_SAFE_INTEGER;
          for (const o of e) n = Math.min(n, o.left), i = Math.min(i, o.top), r = Math.max(r, o.right), s = Math.max(s, o.bottom);
          return new H7(n, i, r, s);
        }
        get width() {
          return this.right - this.left;
        }
        get height() {
          return this.bottom - this.top;
        }
        withMargin(e, n, i, r) {
          let s, o, a, l;
          return n === void 0 && i === void 0 && r === void 0 ? s = o = a = l = e : i === void 0 && r === void 0 ? (s = o = n, a = l = e) : (s = r, o = n, a = e, l = i), new H7(this.left - s, this.top - a, this.right + o, this.bottom + l);
        }
        intersectVertical(e) {
          const n = Math.max(this.top, e.start),
            i = Math.min(this.bottom, e.endExclusive);
          return new H7(this.left, n, this.right, Math.max(n, i));
        }
        intersectHorizontal(e) {
          const n = Math.max(this.left, e.start),
            i = Math.min(this.right, e.endExclusive);
          return new H7(n, this.top, Math.max(n, i), this.bottom);
        }
        toString() {
          return `Rect{(${this.left},${this.top}), (${this.right},${this.bottom})}`;
        }
        intersect(e) {
          const n = Math.max(this.left, e.left),
            i = Math.min(this.right, e.right),
            r = Math.max(this.top, e.top),
            s = Math.min(this.bottom, e.bottom);
          if (!(n > i || r > s)) return new H7(n, r, i, s);
        }
        union(e) {
          return new H7(Math.min(this.left, e.left), Math.min(this.top, e.top), Math.max(this.right, e.right), Math.max(this.bottom, e.bottom));
        }
        containsRect(e) {
          return this.left <= e.left && this.top <= e.top && this.right >= e.right && this.bottom >= e.bottom;
        }
        containsPoint(e) {
          return this.left <= e.x && this.top <= e.y && this.right >= e.x && this.bottom >= e.y;
        }
        moveToBeContainedIn(e) {
          const n = this.width,
            i = this.height;
          let r = this.left,
            s = this.top;
          return r < e.left ? r = e.left : r + n > e.right && (r = e.right - n), s < e.top ? s = e.top : s + i > e.bottom && (s = e.bottom - i), new H7(r, s, r + n, s + i);
        }
        withWidth(e) {
          return new H7(this.left, this.top, this.left + e, this.bottom);
        }
        withHeight(e) {
          return new H7(this.left, this.top, this.right, this.top + e);
        }
        withTop(e) {
          return new H7(this.left, e, this.right, this.bottom);
        }
        withLeft(e) {
          return new H7(e, this.top, this.right, this.bottom);
        }
        translateX(e) {
          return new H7(this.left + e, this.top, this.right + e, this.bottom);
        }
        translateY(e) {
          return new H7(this.left, this.top + e, this.right, this.bottom + e);
        }
        deltaRight(e) {
          return new H7(this.left, this.top, this.right + e, this.bottom);
        }
        deltaTop(e) {
          return new H7(this.left, this.top + e, this.right, this.bottom);
        }
        deltaLeft(e) {
          return new H7(this.left + e, this.top, this.right, this.bottom);
        }
        deltaBottom(e) {
          return new H7(this.left, this.top, this.right, this.bottom + e);
        }
        getLeftBottom() {
          return new qve(this.left, this.bottom);
        }
        getRightBottom() {
          return new qve(this.right, this.bottom);
        }
        getLeftTop() {
          return new qve(this.left, this.top);
        }
        getRightTop() {
          return new qve(this.right, this.top);
        }
        toStyles() {
          return {
            position: "absolute",
            left: `${this.left}px`,
            top: `${this.top}px`,
            width: `${this.width}px`,
            height: `${this.height}px`
          };
        }
      };
    }
  });
function Evk(t) {
  Ivk(t), xvk(t), Avk(t), Rvk(t), Pvk(t);
}
function Ivk(t) {
  let e;
  try {
    const n = t.get(yi),
      i = n.get("cursor/approvedProjectMcpServers", 1);
    if (!i) return;
    const r = JSON.parse(i);
    if (!Array.isArray(r)) return;
    e = tp(n, "approvedProjectMcpServers");
    const s = e.get() || [],
      o = [...new Set([...s, ...r])];
    e.set(o, void 0), n.remove("cursor/approvedProjectMcpServers", 1);
  } catch {} finally {
    e?.dispose();
  }
}
function xvk(t) {
  let e;
  try {
    const n = t.get(yi),
      i = n.get("cursor/defaultAppLayout", -1);
    if (!i) return;
    i === Mj.Agent && (e = tp(n, "unifiedAppLayout"), e.get() !== Mj.Agent && e.set(Mj.Agent, void 0)), n.remove("cursor/defaultAppLayout", -1), n.remove("cursor/hasSetInitialAppLayout", -1);
  } catch {} finally {
    e?.dispose();
  }
}
function Avk(t) {
  try {
    t.get(yi).remove("cursor/glassAgentsUiEnabled", -1);
  } catch {}
}
function Rvk(t) {
  try {
    t.get(yi).remove("cursor/hideAllBugbotFeatures", -1);
  } catch {}
}
function Pvk(t) {
  try {
    const e = t.get(yi);
    e.remove("aiCodeTrackingLines", 0), e.remove("aiCodeTrackingScoredCommits", 0), e.remove("aiCodeTrackingStartTime", 0);
  } catch {}
}
var Mvk = L({
  "migrations.js"() {
    "use strict";

    E(), ba(), er(), wu();
  }
});
function Dvk(t) {
  return (e, n, i) => new GJp(t, e, n, i);
}
var GJp,
  Nvk = L({
    "observable.js"() {
      "use strict";

      E(), x8(), Ve(), nnt(), tnt(), GJp = class extends Ayt {
        constructor(t, e, n, i) {
          super(new eB(void 0, `storage/${t.key}`, void 0), s(), $te), this.opts = t, this.storageScope = e, this.storageTarget = n, this.storageService = i, this._store = new Pt(), this._settingValue = !1, this._disposed = !1;
          const r = this._store.add(new Pt());
          this._store.add(i.onDidChangeValue(e, t.key, r)(o => {
            this._settingValue || this.set(s(), void 0);
          }));
          function s() {
            const o = i.get(t.key, e);
            if (o !== void 0) try {
              return t.fromStorage(o);
            } catch {}
            return t.defaultValue;
          }
        }
        set(t, e, n) {
          this._disposed || super.set(t, e, n);
        }
        _setValue(t) {
          try {
            this._settingValue = !0, super._setValue(t), this.storageService.store(this.opts.key, this.opts.toStorage(t), this.storageScope, this.storageTarget);
          } finally {
            this._settingValue = !1;
          }
        }
        dispose() {
          if (!this._disposed) {
            this._disposed = !0;
            for (const t of [...this._observers]) this.removeObserver(t);
            this._store.dispose();
          }
        }
      };
    }
  }),
  lqe,
  qJp = L({
    "canUseDOM.js"() {
      "use strict";

      E(), lqe = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
    }
  }),
  zJp,
  ibe,
  vCt,
  uqt,
  BEn,
  UEn,
  VJp,
  jEn,
  QUa = L({
    "environment.js"() {
      "use strict";

      E(), qJp(), zJp = lqe && "documentMode" in document ? document.documentMode : null, ibe = lqe && /Mac|iPod|iPhone|iPad/.test(navigator.platform), vCt = lqe && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent), uqt = lqe && "InputEvent" in window && !zJp ? "getTargetRanges" in new window.InputEvent("input") : !1, BEn = lqe && /Version\/[\d.]+.*Safari/.test(navigator.userAgent), UEn = lqe && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream, VJp = lqe && /^(?=.*Chrome).*/i.test(navigator.userAgent), jEn = lqe && /AppleWebKit\/[\d.]+/.test(navigator.userAgent) && !VJp;
    }
  });
function Tf(t, e, ...n) {
  if (!t) throw new Error("Internal Lexical error: invariant() is meant to be replaced at compile time. There is no runtime version. Error: " + e);
}
var KJp = L({
  "invariant.js"() {
    "use strict";

    E();
  }
});
function YJp(t, e, n, i) {
  const r = t._keyToDOMMap;
  r.clear(), t._editorState = ZUa(), t._pendingEditorState = i, t._compositionKey = null, t._dirtyType = MCt, t._cloneNotNeeded.clear(), t._dirtyLeaves = new Set(), t._dirtyElements.clear(), t._normalizedNodes = new Set(), t._updateTags = new Set(), t._updates = [], t._blockCursorElement = null;
  const s = t._observer;
  s !== null && (s.disconnect(), t._observer = null), e !== null && (e.textContent = ""), n !== null && (n.textContent = "", r.set("root", n));
}
function Lvk(t) {
  const e = new Map(),
    n = new Set();
  return t.forEach(i => {
    const r = i.klass.importDOM != null ? i.klass.importDOM.bind(i.klass) : null;
    if (r == null || n.has(r)) return;
    n.add(r);
    const s = r();
    s !== null && Object.keys(s).forEach(o => {
      let a = e.get(o);
      a === void 0 && (a = [], e.set(o, a)), a.push(s[o]);
    });
  }), e;
}
function XJp(t) {
  const e = t || {},
    n = Mem(),
    i = e.theme || {},
    r = t === void 0 ? n : e.parentEditor || null,
    s = e.disableEvents || !1,
    o = ZUa(),
    a = e.namespace || (r !== null ? r._config.namespace : Kem()),
    l = e.editorState,
    c = [zQr, _qe, iwi, nwi, Pot, ...(e.nodes || [])],
    u = e.onError,
    d = e.editable !== void 0 ? e.editable : !0;
  let h;
  if (t === void 0 && n !== null) h = n._nodes;else {
    h = new Map();
    for (let f = 0; f < c.length; f++) {
      let g = c[f],
        _ = null,
        b = null;
      if (typeof g != "function") {
        const w = g;
        g = w.replace, _ = w.with, b = w.withKlass ? w.withKlass : null;
      }
      const y = g.getType(),
        S = g.transform(),
        k = new Set();
      S !== null && k.add(S), h.set(y, {
        klass: g,
        replace: _,
        replaceWithKlass: b,
        transforms: k
      });
    }
  }
  const p = new atm(o, r, h, {
    disableEvents: s,
    namespace: a,
    theme: i
  }, u || console.error, Lvk(h), d);
  return l !== void 0 && (p._pendingEditorState = l, p._dirtyType = Cqt), p;
}
function Ovk(t, e) {
  const n = e.getEditorState()._selection,
    i = t._selection;
  if (i !== null) {
    if (i.dirty || !i.is(n)) return !0;
  } else if (n !== null) return !0;
  return !1;
}
function Fvk(t) {
  return new Pja(new Map(t._nodeMap));
}
function ZUa() {
  return new Pja(new Map([["root", Pbk()]]));
}
function QJp(t) {
  const e = t.exportJSON(),
    n = t.constructor;
  e.type !== n.getType() && Tf(!1, "LexicalNode: Node %s does not implement .exportJSON().", n.name);
  const i = e.children;
  if (Kc(t)) {
    Array.isArray(i) || Tf(!1, "LexicalNode: Node %s is an element but .exportJSON() does not have a children array.", n.name);
    const r = t.getChildren();
    for (let s = 0; s < r.length; s++) {
      const o = r[s],
        a = QJp(o);
      i.push(a);
    }
  }
  return e;
}
function ZJp(t, e, n, i, r) {
  const s = t.anchor,
    o = t.focus,
    a = s.getNode(),
    l = h$(),
    c = kot(l),
    u = c !== null ? c.anchorNode : null,
    d = s.key,
    h = l.getElementByKey(d),
    p = n.length;
  return d !== o.key || !Au(a) || (!r && (!uqt || Dja < i + 50) || a.isDirty() && p < 2 || Vem(n)) && s.offset !== o.offset && !a.isComposing() || mja(a) || a.isDirty() && p > 1 || (r || !uqt) && h !== null && !a.isComposing() && u !== cQr(h) || c !== null && e !== null && (!e.collapsed || e.startContainer !== c.anchorNode || e.startOffset !== c.anchorOffset) || a.getFormat() !== t.format || a.getStyle() !== t.style || H_k(t, a);
}
function JJp(t, e) {
  return t !== null && t.nodeValue !== null && t.nodeType === gqe && e !== 0 && e !== t.nodeValue.length;
}
function eem(t, e, n) {
  const {
    anchorNode: i,
    anchorOffset: r,
    focusNode: s,
    focusOffset: o
  } = t;
  _Qr && (_Qr = !1, JJp(i, r) && JJp(s, o)) || nCe(e, () => {
    if (!n) {
      rbe(null);
      return;
    }
    if (!M0i(e, i, s)) return;
    const a = ku();
    if (Pc(a)) {
      const l = a.anchor,
        c = l.getNode();
      if (a.isCollapsed()) {
        t.type === "Range" && t.anchorNode === t.focusNode && (a.dirty = !0);
        const u = B0i(e).event,
          d = u ? u.timeStamp : performance.now(),
          [h, p, f, g, _] = Nja;
        d < _ + 200 && l.offset === f && l.key === g ? (a.format = h, a.style = p) : l.type === "text" ? (a.format = c.getFormat(), a.style = c.getStyle()) : l.type === "element" && (a.format = 0, a.style = "");
      } else {
        let u = pnm,
          d = !1;
        const h = a.getNodes(),
          p = h.length;
        for (let f = 0; f < p; f++) {
          const g = h[f];
          if (Au(g) && (d = !0, u &= g.getFormat(), u === 0)) break;
        }
        a.format = d ? u : 0;
      }
    }
    Pu(e, q0i, void 0);
  });
}
function Bvk(t, e) {
  nCe(e, () => {
    const n = ku(),
      i = kot(e),
      r = oQr();
    if (i) {
      if (Pc(n)) {
        const s = n.anchor,
          o = s.getNode();
        if (s.type === "element" && s.offset === 0 && n.isCollapsed() && !Lae(o) && fg().getChildrenSize() === 1 && o.getTopLevelElementOrThrow().isEmpty() && r !== null && n.is(r)) i.removeAllRanges(), n.dirty = !0;else if (t.detail !== 2) {
          if (t.detail >= 3 && !n.isCollapsed()) {
            const l = n.focus.getNode();
            let c = o,
              u = o,
              d = o.getPreviousSibling();
            for (; d !== null && !iU(d);) c = d, d = d.getPreviousSibling();
            let h = o.getNextSibling();
            for (; h !== null && !iU(h);) u = h, h = h.getNextSibling();
            if (c !== o || u !== o) {
              const p = o.getParentOrThrow();
              if (Kc(p)) {
                const f = c.getIndexWithinParent(),
                  g = u.getIndexWithinParent();
                Au(u) ? (n.anchor.set(p.__key, f, "element"), n.focus.set(u.__key, u.getTextContentSize(), "text")) : (n.anchor.set(p.__key, f, "element"), n.focus.set(p.__key, g + 1, "element"));
              } else o.select(0);
            } else o !== l && (Kc(o) ? o.select(0) : o.getParentOrThrow().select(0));
          }
        }
      } else if (t.pointerType === "touch") {
        const s = i.anchorNode;
        if (s !== null) {
          const o = s.nodeType;
          if (o === QEn || o === gqe) {
            const a = dja(r, i, e);
            rbe(a);
          }
        }
      }
    }
    Pu(e, TQr, t);
  });
}
function Uvk(t, e) {
  const n = t.target,
    i = t.pointerType;
  n instanceof Node && i !== "touch" && nCe(e, () => {
    D_k(n) || (bQr = !0);
  });
}
function tem(t) {
  if (!t.getTargetRanges) return null;
  const e = t.getTargetRanges();
  return e.length === 0 ? null : e[0];
}
function jvk(t, e) {
  return t !== e || Kc(t) || Kc(e) || !t.isToken() || !e.isToken();
}
function $vk(t) {
  return Mja === 229 && t < GEn + fQr;
}
function Hvk(t, e) {
  const n = t.inputType,
    i = tem(t);
  n === "deleteCompositionText" || vCt && Jem(e) || n !== "insertCompositionText" && nCe(e, () => {
    const r = ku();
    if (n === "deleteContentBackward") {
      if (r === null) {
        const u = oQr();
        if (!Pc(u)) return;
        rbe(u.clone());
      }
      if (Pc(r)) {
        if ($vk(t.timeStamp) && e.isComposing() && r.anchor.key === r.focus.key) {
          if (Nae(null), GEn = 0, setTimeout(() => {
            nCe(e, () => {
              Nae(null);
            });
          }, fQr), Pc(r)) {
            const u = r.anchor.getNode();
            u.markDirty(), r.format = u.getFormat(), r.style = u.getStyle();
          }
        } else t.preventDefault(), Pu(e, rPe, !0);
        return;
      }
    }
    if (!Pc(r)) return;
    const s = t.data;
    gqt !== null && vja(!1, e, gqt), (!r.dirty || gqt !== null) && r.isCollapsed() && !Lae(r.anchor.getNode()) && i !== null && r.applyDOMRange(i), gqt = null;
    const o = r.anchor,
      a = r.focus,
      l = o.getNode(),
      c = a.getNode();
    if (n === "insertText" || n === "insertTranspose") {
      if (s === `
`) t.preventDefault(), Pu(e, Cot, !1);else if (s === vqe) t.preventDefault(), Pu(e, bqt, void 0);else if (s == null && t.dataTransfer) {
        const u = t.dataTransfer.getData("text/plain");
        t.preventDefault(), r.insertRawText(u);
      } else s != null && ZJp(r, i, s, t.timeStamp, !0) ? (t.preventDefault(), Pu(e, CCt, s)) : gqt = s;
      Dja = t.timeStamp;
      return;
    }
    switch (t.preventDefault(), n) {
      case "insertFromYank":
      case "insertFromDrop":
      case "insertReplacementText":
        {
          Pu(e, CCt, t);
          break;
        }
      case "insertFromComposition":
        {
          Nae(null), Pu(e, CCt, t);
          break;
        }
      case "insertLineBreak":
        {
          Nae(null), Pu(e, Cot, !1);
          break;
        }
      case "insertParagraph":
        {
          Nae(null), zEn ? (zEn = !1, Pu(e, Cot, !1)) : Pu(e, bqt, void 0);
          break;
        }
      case "insertFromPaste":
      case "insertFromPasteAsQuotation":
        {
          Pu(e, TCt, t);
          break;
        }
      case "deleteByComposition":
        {
          jvk(l, c) && Pu(e, z0i, void 0);
          break;
        }
      case "deleteByDrag":
      case "deleteByCut":
        {
          Pu(e, z0i, void 0);
          break;
        }
      case "deleteContent":
        {
          Pu(e, rPe, !1);
          break;
        }
      case "deleteWordBackward":
        {
          Pu(e, Tot, !0);
          break;
        }
      case "deleteWordForward":
        {
          Pu(e, Tot, !1);
          break;
        }
      case "deleteHardLineBackward":
      case "deleteSoftLineBackward":
        {
          Pu(e, ECt, !0);
          break;
        }
      case "deleteContentForward":
      case "deleteHardLineForward":
      case "deleteSoftLineForward":
        {
          Pu(e, ECt, !1);
          break;
        }
      case "formatStrikeThrough":
        {
          Pu(e, Eot, "strikethrough");
          break;
        }
      case "formatBold":
        {
          Pu(e, Eot, "bold");
          break;
        }
      case "formatItalic":
        {
          Pu(e, Eot, "italic");
          break;
        }
      case "formatUnderline":
        {
          Pu(e, Eot, "underline");
          break;
        }
      case "historyUndo":
        {
          Pu(e, ICt, void 0);
          break;
        }
      case "historyRedo":
        {
          Pu(e, xCt, void 0);
          break;
        }
      default:
    }
  });
}
function Wvk(t, e) {
  t.stopPropagation(), nCe(e, () => {
    const n = ku(),
      i = t.data,
      r = tem(t);
    if (i != null && Pc(n) && ZJp(n, r, i, t.timeStamp, !1)) {
      VEn && (JUa(e, i), VEn = !1);
      const s = n.anchor,
        o = s.getNode(),
        a = kot(e);
      if (a === null) return;
      const l = s.offset;
      (!uqt || n.isCollapsed() || !Au(o) || a.anchorNode === null || o.getTextContent().slice(0, l) + i + o.getTextContent().slice(l + n.focus.offset) !== Yem(a.anchorNode)) && Pu(e, CCt, i);
      const c = i.length;
      vCt && c > 1 && t.inputType === "insertCompositionText" && !e.isComposing() && (n.anchor.offset -= c), !BEn && !UEn && !jEn && e.isComposing() && (GEn = 0, Nae(null));
    } else vja(!1, e, i !== null ? i : void 0), VEn && (JUa(e, i || void 0), VEn = !1);
    U_k();
  }), gqt = null;
}
function Gvk(t, e) {
  nCe(e, () => {
    const n = ku();
    if (Pc(n) && !e.isComposing()) {
      const i = n.anchor,
        r = n.anchor.getNode();
      Nae(i.key), (t.timeStamp < GEn + fQr || i.type === "element" || !n.isCollapsed() || r.getFormat() !== n.format || r.getStyle() !== n.style) && Pu(e, CCt, fnm);
    }
  });
}
function JUa(t, e) {
  const n = t._compositionKey;
  if (Nae(null), n !== null && e != null) {
    if (e === "") {
      const i = wP(n),
        r = cQr(t.getElementByKey(n));
      r !== null && r.nodeValue !== null && Au(i) && _ja(i, r.nodeValue, null, null, !0);
      return;
    }
    if (e[e.length - 1] === `
`) {
      const i = ku();
      if (Pc(i)) {
        const r = i.focus;
        i.anchor.set(r.key, r.offset, r.type), Pu(t, mqe, null);
        return;
      }
    }
  }
  vja(!0, t, e);
}
function qvk(t, e) {
  vCt ? VEn = !0 : nCe(e, () => {
    JUa(e, t.data);
  });
}
function zvk(t, e) {
  const {
    keyCode: n,
    ctrlKey: i,
    metaKey: r,
    altKey: s
  } = t;
  n === 18 && !s ? (t.preventDefault(), Pu(e, Zja, t)) : (vr ? n === 91 && !r : n === 17 && !i) ? Pu(e, nnm, t) : n === 16 && Pu(e, cnm, t);
}