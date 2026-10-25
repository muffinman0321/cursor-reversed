var zXs,
  KXs,
  Oet,
  jHi,
  I9u,
  x9u,
  A9u,
  PLn,
  VHi = W({
    "ghostTextView.js"() {
      "use strict";

      I(), r0e(), NE(), br(), Si(), Ct(), Jre(), a6e(), we(), Ya(), Ls(), NY(), iG(), d1(), iwt(), ya(), rr(), HCe(), El(), Ab(), u$(), tXe(), Nft(), HHi(), RLn(), Jt(), C7v(), ow(), KP(), zXs = !0, KXs = "ghost-text", Oet = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._editor = e, this._model = t, this._options = n, this._shouldKeepCursorStable = i, this._isClickable = r, this._languageService = s, this._isDisposed = Qo(this, !1), this._warningState = Os(o => {
            const a = this._model.ghostText.read(o);
            if (!a) return;
            const c = this._model.warning.read(o);
            if (c) return {
              lineNumber: a.lineNumber,
              position: new Yn(a.lineNumber, a.parts[0].column),
              icon: c.icon
            };
          }), this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this._editorObs = fR(this._editor), this._useSyntaxHighlighting = this._options.map(o => o.syntaxHighlightingEnabled), this._extraClassNames = Os(this, o => {
            const a = [...(this._options.read(o).extraClasses ?? [])];
            return this._useSyntaxHighlighting.read(o) && a.push("syntax-highlighted"), zXs && this._warningState.read(o) && a.push("warning"), a.map(l => ` ${l}`).join("");
          }), this.uiState = Os(this, o => {
            if (this._isDisposed.read(o)) return;
            const a = this._editorObs.model.read(o);
            if (a !== this._model.targetTextModel.read(o)) return;
            const c = this._model.ghostText.read(o);
            if (!c) return;
            const l = c instanceof $Hi ? c.columnRange : void 0,
              u = this._useSyntaxHighlighting.read(o),
              h = this._extraClassNames.read(o),
              {
                inlineTexts: p,
                additionalLines: g,
                hiddenRange: f
              } = T7v(c, a, KXs + h),
              v = a.getLineContent(c.lineNumber),
              b = new c8e(p.map(A => TN.insert(A.column - 1, A.text))),
              y = u ? a.tokenization.tokenizeLinesAt(c.lineNumber, [b.apply(v), ...g.map(A => A.content)]) : void 0,
              w = b.getNewTextRanges(),
              E = p.map((A, M) => ({
                ...A,
                tokens: y?.[0]?.getTokensInRange(w[M])
              })),
              x = g.map((A, M) => new A9u(y?.[M + 1] ?? vA.createEmpty(A.content, this._languageService.languageIdCodec), A.decorations));
            return {
              replacedRange: l,
              inlineTexts: E,
              additionalLines: x,
              hiddenRange: f,
              lineNumber: c.lineNumber,
              additionalReservedLineCount: this._model.minReservedLineCount.read(o),
              targetTextModel: a,
              syntaxHighlightingEnabled: u
            };
          }), this.decorations = Os(this, o => {
            const a = this.uiState.read(o);
            if (!a) return [];
            const c = [],
              l = this._extraClassNames.read(o);
            a.replacedRange && c.push({
              range: a.replacedRange.toRange(a.lineNumber),
              options: {
                inlineClassName: "inline-completion-text-to-replace" + l,
                description: "GhostTextReplacement"
              }
            }), a.hiddenRange && c.push({
              range: a.hiddenRange.toRange(a.lineNumber),
              options: {
                inlineClassName: "ghost-text-hidden",
                description: "ghost-text-hidden"
              }
            });
            for (const u of a.inlineTexts) c.push({
              range: _t.fromPositions(new Yn(a.lineNumber, u.column)),
              options: {
                description: "ghost-text-decoration",
                after: {
                  content: u.text,
                  tokens: u.tokens,
                  inlineClassName: (u.preview ? "ghost-text-decoration-preview" : "ghost-text-decoration") + (this._isClickable ? " clickable" : "") + l + u.lineDecorations.map(h => " " + h.className).join(" "),
                  cursorStops: jW.Left,
                  attachedData: new jHi(this)
                },
                showIfCollapsed: !0
              }
            });
            return c;
          }), this._isInlineTextHovered = this._editorObs.isTargetHovered(o => o.target.type === 6 && o.target.detail.injectedText?.options.attachedData instanceof jHi && o.target.detail.injectedText.options.attachedData.owner === this, this._store), this._additionalLinesWidget = this._register(new x9u(this._editor, O3({
            owner: this,
            equalsFn: oYe(MSi())
          }, o => {
            const a = this.uiState.read(o);
            return a ? new I9u(a.targetTextModel, a.lineNumber, a.additionalLines, a.additionalReservedLineCount) : void 0;
          }), this._shouldKeepCursorStable, this._isClickable)), this.isHovered = Os(this, o => this._isDisposed.read(o) ? !1 : this._isInlineTextHovered.read(o) || this._additionalLinesWidget.isHovered.read(o)), this.height = Os(this, o => this._editorObs.getOption(68).read(o) + (this._additionalLinesWidget.viewZoneHeight.read(o) ?? 0)), this._register(en(() => {
            this._isDisposed.set(!0, void 0);
          })), this._register(this._editorObs.setDecorations(this.decorations)), this._isClickable && (this._register(this._additionalLinesWidget.onDidClick(o => this._onDidClick.fire(o))), this._register(this._editor.onMouseUp(o => {
            if (o.target.type !== 6) return;
            const a = o.target.detail.injectedText?.options.attachedData;
            a instanceof jHi && a.owner === this && this._onDidClick.fire(o.event);
          }))), this._register(aw((o, a) => {
            if (zXs) return;
            const c = this._warningState.read(o);
            if (!c) return;
            const l = this._editorObs.getOption(68);
            a.add(this._editorObs.createContentWidget({
              position: Nw({
                position: new Yn(c.lineNumber, Number.MAX_SAFE_INTEGER),
                preference: [0],
                positionAffinity: 1
              }),
              allowEditorOverflow: !1,
              domNode: Qg.div({
                class: "ghost-text-view-warning-widget",
                style: {
                  width: l,
                  height: l,
                  marginLeft: 4,
                  color: "orange"
                },
                ref: u => {
                  u.ghostTextViewWarningWidgetData = {
                    range: _t.fromPositions(c.position)
                  };
                }
              }, [Qg.div({
                class: "ghost-text-view-warning-widget-icon",
                style: {
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignContent: "center",
                  alignItems: "center"
                }
              }, [D5(c.icon && "id" in c.icon ? c.icon : Oe.warning)])]).keepUpdated(a).element
            }));
          }));
        }
        static getWarningWidgetContext(e) {
          const t = e.ghostTextViewWarningWidgetData;
          if (t) return t;
          if (e.parentElement) return this.getWarningWidgetContext(e.parentElement);
        }
        ownsViewZone(e) {
          return this._additionalLinesWidget.viewZoneId === e;
        }
      }, Oet.hot = pSn(Oet), Oet = re([C(5, gc)], Oet), jHi = class {
        constructor(e) {
          this.owner = e;
        }
      }, I9u = class {
        constructor(e, t, n, i) {
          this.targetTextModel = e, this.lineNumber = t, this.additionalLines = n, this.minReservedLineCount = i;
        }
        equals(e) {
          return this.targetTextModel === e.targetTextModel && this.lineNumber === e.lineNumber && this.minReservedLineCount === e.minReservedLineCount && nh(this.additionalLines, e.additionalLines, MSi());
        }
      }, x9u = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._editor = e, this._lines = t, this._shouldKeepCursorStable = n, this._isClickable = i, this._viewZoneHeight = Qo("viewZoneHeight", void 0), this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this._viewZoneListener = this._register(new on()), this.hasBeenAccepted = !1, this.editorOptionsChanged = S6("editorOptionChanged", It.filter(this._editor.onDidChangeConfiguration, r => r.hasChanged(33) || r.hasChanged(122) || r.hasChanged(104) || r.hasChanged(99) || r.hasChanged(53) || r.hasChanged(52) || r.hasChanged(68))), this.isHovered = fR(this._editor).isTargetHovered(r => E9u(r.target.element), this._store), this._editor instanceof Ow && this._shouldKeepCursorStable && this._register(this._editor.onBeforeExecuteEdit(r => this.hasBeenAccepted = r.source === "inlineSuggestion.accept")), this._register(Kc(r => {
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
          this._viewZoneListener.clear(), this._editor.changeViewZones(e => {
            this.removeActiveViewZone(e);
          });
        }
        updateLines(e, t, n) {
          const i = this._editor.getModel();
          if (!i) return;
          const {
            tabSize: r
          } = i.getOptions();
          fR(this._editor).transaction(() => {
            this._editor.changeViewZones(s => {
              const o = new We();
              this.removeActiveViewZone(s);
              const a = Math.max(t.length, n);
              if (a > 0) {
                const c = document.createElement("div");
                E7v(c, r, t, this._editor.getOptions(), this._isClickable), this._isClickable && (o.add(Yt(c, "mousedown", l => {
                  l.preventDefault();
                })), o.add(Yt(c, "click", l => {
                  E9u(l.target) && this._onDidClick.fire(new sb(Ii(l), l));
                }))), this.addViewZone(s, e, a, c);
              }
              this._viewZoneListener.value = o;
            });
          });
        }
        addViewZone(e, t, n, i) {
          const r = e.addZone({
            afterLineNumber: t,
            heightInLines: n,
            domNode: i,
            afterColumnAffinity: 1,
            onComputedHeight: s => {
              this._viewZoneHeight.set(s, void 0);
            }
          });
          this.keepCursorStable(t, n), this._viewZoneInfo = {
            viewZoneId: r,
            heightInLines: n,
            lineNumber: t
          };
        }
        removeActiveViewZone(e) {
          this._viewZoneInfo && (e.removeZone(this._viewZoneInfo.viewZoneId), this.hasBeenAccepted || this.keepCursorStable(this._viewZoneInfo.lineNumber, -this._viewZoneInfo.heightInLines), this._viewZoneInfo = void 0, this._viewZoneHeight.set(void 0, void 0));
        }
        keepCursorStable(e, t) {
          if (!this._shouldKeepCursorStable) return;
          const n = this._editor.getSelection()?.getStartPosition()?.lineNumber;
          n !== void 0 && e < n && this._editor.setScrollTop(this._editor.getScrollTop() + t * this._editor.getOption(68));
        }
      }, A9u = class {
        constructor(e, t) {
          this.content = e, this.decorations = t;
        }
        equals(e) {
          return this.content.equals(e.content) && XW.equalsArr(this.decorations, e.decorations);
        }
      }, PLn = i0e("editorGhostText", {
        createHTML: e => e
      });
    }
  }),
  EN,
  Fet = W({
    "rect.js"() {
      "use strict";

      I(), ii(), z5t(), EN = class o3 {
        constructor(t, n, i, r) {
          if (this.left = t, this.top = n, this.right = i, this.bottom = r, t > i || n > r) throw new ld("Invalid arguments");
        }
        static fromPoint(t) {
          return new o3(t.x, t.y, t.x, t.y);
        }
        static fromPoints(t, n) {
          return new o3(t.x, t.y, n.x, n.y);
        }
        static fromPointSize(t, n) {
          return new o3(t.x, t.y, t.x + n.x, t.y + n.y);
        }
        static fromLeftTopRightBottom(t, n, i, r) {
          return new o3(t, n, i, r);
        }
        static fromLeftTopWidthHeight(t, n, i, r) {
          return new o3(t, n, t + i, n + r);
        }
        static fromRanges(t, n) {
          return new o3(t.start, n.start, t.endExclusive, n.endExclusive);
        }
        static hull(t) {
          let n = Number.MAX_SAFE_INTEGER,
            i = Number.MAX_SAFE_INTEGER,
            r = Number.MIN_SAFE_INTEGER,
            s = Number.MIN_SAFE_INTEGER;
          for (const o of t) n = Math.min(n, o.left), i = Math.min(i, o.top), r = Math.max(r, o.right), s = Math.max(s, o.bottom);
          return new o3(n, i, r, s);
        }
        get width() {
          return this.right - this.left;
        }
        get height() {
          return this.bottom - this.top;
        }
        withMargin(t, n, i, r) {
          let s, o, a, c;
          return n === void 0 && i === void 0 && r === void 0 ? s = o = a = c = t : i === void 0 && r === void 0 ? (s = o = n, a = c = t) : (s = r, o = n, a = t, c = i), new o3(this.left - s, this.top - a, this.right + o, this.bottom + c);
        }
        intersectVertical(t) {
          const n = Math.max(this.top, t.start),
            i = Math.min(this.bottom, t.endExclusive);
          return new o3(this.left, n, this.right, Math.max(n, i));
        }
        intersectHorizontal(t) {
          const n = Math.max(this.left, t.start),
            i = Math.min(this.right, t.endExclusive);
          return new o3(n, this.top, Math.max(n, i), this.bottom);
        }
        toString() {
          return `Rect{(${this.left},${this.top}), (${this.right},${this.bottom})}`;
        }
        intersect(t) {
          const n = Math.max(this.left, t.left),
            i = Math.min(this.right, t.right),
            r = Math.max(this.top, t.top),
            s = Math.min(this.bottom, t.bottom);
          if (!(n > i || r > s)) return new o3(n, r, i, s);
        }
        union(t) {
          return new o3(Math.min(this.left, t.left), Math.min(this.top, t.top), Math.max(this.right, t.right), Math.max(this.bottom, t.bottom));
        }
        containsRect(t) {
          return this.left <= t.left && this.top <= t.top && this.right >= t.right && this.bottom >= t.bottom;
        }
        containsPoint(t) {
          return this.left <= t.x && this.top <= t.y && this.right >= t.x && this.bottom >= t.y;
        }
        moveToBeContainedIn(t) {
          const n = this.width,
            i = this.height;
          let r = this.left,
            s = this.top;
          return r < t.left ? r = t.left : r + n > t.right && (r = t.right - n), s < t.top ? s = t.top : s + i > t.bottom && (s = t.bottom - i), new o3(r, s, r + n, s + i);
        }
        withWidth(t) {
          return new o3(this.left, this.top, this.left + t, this.bottom);
        }
        withHeight(t) {
          return new o3(this.left, this.top, this.right, this.top + t);
        }
        withTop(t) {
          return new o3(this.left, t, this.right, this.bottom);
        }
        withLeft(t) {
          return new o3(t, this.top, this.right, this.bottom);
        }
        translateX(t) {
          return new o3(this.left + t, this.top, this.right + t, this.bottom);
        }
        translateY(t) {
          return new o3(this.left, this.top + t, this.right, this.bottom + t);
        }
        deltaRight(t) {
          return new o3(this.left, this.top, this.right + t, this.bottom);
        }
        deltaTop(t) {
          return new o3(this.left, this.top + t, this.right, this.bottom);
        }
        deltaLeft(t) {
          return new o3(this.left + t, this.top, this.right, this.bottom);
        }
        deltaBottom(t) {
          return new o3(this.left, this.top, this.right, this.bottom + t);
        }
        getLeftBottom() {
          return new bse(this.left, this.bottom);
        }
        getRightBottom() {
          return new bse(this.right, this.bottom);
        }
        getLeftTop() {
          return new bse(this.left, this.top);
        }
        getRightTop() {
          return new bse(this.right, this.top);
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
function x7v(e) {
  A7v(e), R7v(e), M7v(e), D7v(e), P7v(e);
}
function A7v(e) {
  let t;
  try {
    const n = e.get(_n),
      i = n.get("cursor/approvedProjectMcpServers", 1);
    if (!i) return;
    const r = JSON.parse(i);
    if (!Array.isArray(r)) return;
    t = Rh(n, "approvedProjectMcpServers");
    const s = t.get() || [],
      o = [...new Set([...s, ...r])];
    t.set(o, void 0), n.remove("cursor/approvedProjectMcpServers", 1);
  } catch {} finally {
    t?.dispose();
  }
}
function R7v(e) {
  let t;
  try {
    const n = e.get(_n),
      i = n.get("cursor/defaultAppLayout", -1);
    if (!i) return;
    i === N3.Agent && (t = Rh(n, "unifiedAppLayout"), t.get() !== N3.Agent && t.set(N3.Agent, void 0)), n.remove("cursor/defaultAppLayout", -1), n.remove("cursor/hasSetInitialAppLayout", -1);
  } catch {} finally {
    t?.dispose();
  }
}
function M7v(e) {
  try {
    e.get(_n).remove("cursor/glassAgentsUiEnabled", -1);
  } catch {}
}
function D7v(e) {
  try {
    e.get(_n).remove("cursor/hideAllBugbotFeatures", -1);
  } catch {}
}
function P7v(e) {
  try {
    const t = e.get(_n);
    t.remove("aiCodeTrackingLines", 0), t.remove("aiCodeTrackingScoredCommits", 0), t.remove("aiCodeTrackingStartTime", 0);
  } catch {}
}
var L7v = W({
  "migrations.js"() {
    "use strict";

    I(), xo(), Vn(), sd();
  }
});
function N7v(e) {
  return (t, n, i) => new R9u(e, t, n, i);
}
var R9u,
  O7v = W({
    "observable.js"() {
      "use strict";

      I(), Jre(), we(), p9e(), d9e(), R9u = class extends aYe {
        constructor(e, t, n, i) {
          super(new zO(void 0, `storage/${e.key}`, void 0), s(), kV), this.opts = e, this.storageScope = t, this.storageTarget = n, this.storageService = i, this._store = new We(), this._settingValue = !1, this._disposed = !1;
          const r = this._store.add(new We());
          this._store.add(i.onDidChangeValue(t, e.key, r)(o => {
            this._settingValue || this.set(s(), void 0);
          }));
          function s() {
            const o = i.get(e.key, t);
            if (o !== void 0) try {
              return e.fromStorage(o);
            } catch {}
            return e.defaultValue;
          }
        }
        set(e, t, n) {
          this._disposed || super.set(e, t, n);
        }
        _setValue(e) {
          try {
            this._settingValue = !0, super._setValue(e), this.storageService.store(this.opts.key, this.opts.toStorage(e), this.storageScope, this.storageTarget);
          } finally {
            this._settingValue = !1;
          }
        }
        dispose() {
          if (!this._disposed) {
            this._disposed = !0;
            for (const e of [...this._observers]) this.removeObserver(e);
            this._store.dispose();
          }
        }
      };
    }
  }),
  aLe,
  M9u = W({
    "canUseDOM.js"() {
      "use strict";

      I(), aLe = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
    }
  }),
  D9u,
  boe,
  Bet,
  swt,
  KWt,
  YWt,
  P9u,
  XWt,
  YXs = W({
    "environment.js"() {
      "use strict";

      I(), M9u(), D9u = aLe && "documentMode" in document ? document.documentMode : null, boe = aLe && /Mac|iPod|iPhone|iPad/.test(navigator.platform), Bet = aLe && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent), swt = aLe && "InputEvent" in window && !D9u ? "getTargetRanges" in new window.InputEvent("input") : !1, KWt = aLe && /Version\/[\d.]+.*Safari/.test(navigator.userAgent), YWt = aLe && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream, P9u = aLe && /^(?=.*Chrome).*/i.test(navigator.userAgent), XWt = aLe && /AppleWebKit\/[\d.]+/.test(navigator.userAgent) && !P9u;
    }
  });
function Sp(e, t, ...n) {
  if (!e) throw new Error("Internal Lexical error: invariant() is meant to be replaced at compile time. There is no runtime version. Error: " + t);
}
var L9u = W({
  "invariant.js"() {
    "use strict";

    I();
  }
});
function N9u(e, t, n, i) {
  const r = e._keyToDOMMap;
  r.clear(), e._editorState = XXs(), e._pendingEditorState = i, e._compositionKey = null, e._dirtyType = Zet, e._cloneNotNeeded.clear(), e._dirtyLeaves = new Set(), e._dirtyElements.clear(), e._normalizedNodes = new Set(), e._updateTags = new Set(), e._updates = [], e._blockCursorElement = null;
  const s = e._observer;
  s !== null && (s.disconnect(), e._observer = null), t !== null && (t.textContent = ""), n !== null && (n.textContent = "", r.set("root", n));
}
function F7v(e) {
  const t = new Map(),
    n = new Set();
  return e.forEach(i => {
    const r = i.klass.importDOM != null ? i.klass.importDOM.bind(i.klass) : null;
    if (r == null || n.has(r)) return;
    n.add(r);
    const s = r();
    s !== null && Object.keys(s).forEach(o => {
      let a = t.get(o);
      a === void 0 && (a = [], t.set(o, a)), a.push(s[o]);
    });
  }), t;
}
function O9u(e) {
  const t = e || {},
    n = _6u(),
    i = t.theme || {},
    r = e === void 0 ? n : t.parentEditor || null,
    s = t.disableEvents || !1,
    o = XXs(),
    a = t.namespace || (r !== null ? r._config.namespace : L6u()),
    c = t.editorState,
    l = [FWi, fLe, aNn, oNn, S8e, ...(t.nodes || [])],
    u = t.onError,
    h = t.editable !== void 0 ? t.editable : !0;
  let p;
  if (e === void 0 && n !== null) p = n._nodes;else {
    p = new Map();
    for (let f = 0; f < l.length; f++) {
      let v = l[f],
        b = null,
        y = null;
      if (typeof v != "function") {
        const A = v;
        v = A.replace, b = A.with, y = A.withKlass ? A.withKlass : null;
      }
      const w = v.getType(),
        E = v.transform(),
        x = new Set();
      E !== null && x.add(E), p.set(w, {
        klass: v,
        replace: b,
        replaceWithKlass: y,
        transforms: x
      });
    }
  }
  const g = new z6u(o, r, p, {
    disableEvents: s,
    namespace: a,
    theme: i
  }, u || console.error, F7v(p), h);
  return c !== void 0 && (g._pendingEditorState = c, g._dirtyType = bwt), g;
}
function B7v(e, t) {
  const n = t.getEditorState()._selection,
    i = e._selection;
  if (i !== null) {
    if (i.dirty || !i.is(n)) return !0;
  } else if (n !== null) return !0;
  return !1;
}
function U7v(e) {
  return new AZs(new Map(e._nodeMap));
}
function XXs() {
  return new AZs(new Map([["root", PHv()]]));
}
function F9u(e) {
  const t = e.exportJSON(),
    n = e.constructor;
  t.type !== n.getType() && Sp(!1, "LexicalNode: Node %s does not implement .exportJSON().", n.name);
  const i = t.children;
  if (Yc(e)) {
    Array.isArray(i) || Sp(!1, "LexicalNode: Node %s is an element but .exportJSON() does not have a children array.", n.name);
    const r = e.getChildren();
    for (let s = 0; s < r.length; s++) {
      const o = r[s],
        a = F9u(o);
      i.push(a);
    }
  }
  return t;
}
function B9u(e, t, n, i, r) {
  const s = e.anchor,
    o = e.focus,
    a = s.getNode(),
    c = X5(),
    l = u8e(c),
    u = l !== null ? l.anchorNode : null,
    h = s.key,
    p = c.getElementByKey(h),
    g = n.length;
  return h !== o.key || !_l(a) || (!r && (!swt || MZs < i + 50) || a.isDirty() && g < 2 || P6u(n)) && s.offset !== o.offset && !a.isComposing() || hZs(a) || a.isDirty() && g > 1 || (r || !swt) && p !== null && !a.isComposing() && u !== JHi(p) || l !== null && t !== null && (!t.collapsed || t.startContainer !== l.anchorNode || t.startOffset !== l.anchorOffset) || a.getFormat() !== e.format || a.getStyle() !== e.style || j$v(e, a);
}
function U9u(e, t) {
  return e !== null && e.nodeValue !== null && e.nodeType === mLe && t !== 0 && t !== e.nodeValue.length;
}
function $9u(e, t, n) {
  const {
    anchorNode: i,
    anchorOffset: r,
    focusNode: s,
    focusOffset: o
  } = e;
  cWi && (cWi = !1, U9u(i, r) && U9u(s, o)) || dhe(t, () => {
    if (!n) {
      yoe(null);
      return;
    }
    if (!OLn(t, i, s)) return;
    const a = dl();
    if (kc(a)) {
      const c = a.anchor,
        l = c.getNode();
      if (a.isCollapsed()) {
        e.type === "Range" && e.anchorNode === e.focusNode && (a.dirty = !0);
        const u = WLn(t).event,
          h = u ? u.timeStamp : performance.now(),
          [p, g, f, v, b] = DZs;
        h < b + 200 && c.offset === f && c.key === v ? (a.format = p, a.style = g) : c.type === "text" ? (a.format = l.getFormat(), a.style = l.getStyle()) : c.type === "element" && (a.format = 0, a.style = "");
      } else {
        let u = J4u,
          h = !1;
        const p = a.getNodes(),
          g = p.length;
        for (let f = 0; f < g; f++) {
          const v = p[f];
          if (_l(v) && (h = !0, u &= v.getFormat(), u === 0)) break;
        }
        a.format = h ? u : 0;
      }
    }
    kl(t, YLn, void 0);
  });
}
function $7v(e, t) {
  dhe(t, () => {
    const n = dl(),
      i = u8e(t),
      r = XHi();
    if (i) {
      if (kc(n)) {
        const s = n.anchor,
          o = s.getNode();
        if (s.type === "element" && s.offset === 0 && n.isCollapsed() && !sZ(o) && Qp().getChildrenSize() === 1 && o.getTopLevelElementOrThrow().isEmpty() && r !== null && n.is(r)) i.removeAllRanges(), n.dirty = !0;else if (e.detail !== 2) {
          if (e.detail >= 3 && !n.isCollapsed()) {
            const c = n.focus.getNode();
            let l = o,
              u = o,
              h = o.getPreviousSibling();
            for (; h !== null && !oB(h);) l = h, h = h.getPreviousSibling();
            let p = o.getNextSibling();
            for (; p !== null && !oB(p);) u = p, p = p.getNextSibling();
            if (l !== o || u !== o) {
              const g = o.getParentOrThrow();
              if (Yc(g)) {
                const f = l.getIndexWithinParent(),
                  v = u.getIndexWithinParent();
                _l(u) ? (n.anchor.set(g.__key, f, "element"), n.focus.set(u.__key, u.getTextContentSize(), "text")) : (n.anchor.set(g.__key, f, "element"), n.focus.set(g.__key, v + 1, "element"));
              } else o.select(0);
            } else o !== c && (Yc(o) ? o.select(0) : o.getParentOrThrow().select(0));
          }
        }
      } else if (e.pointerType === "touch") {
        const s = i.anchorNode;
        if (s !== null) {
          const o = s.nodeType;
          if (o === aGt || o === mLe) {
            const a = lZs(r, i, t);
            yoe(a);
          }
        }
      }
    }
    kl(t, gWi, e);
  });
}
function H7v(e, t) {
  const n = e.target,
    i = e.pointerType;
  n instanceof Node && i !== "touch" && dhe(t, () => {
    N$v(n) || (lWi = !0);
  });
}
function H9u(e) {
  if (!e.getTargetRanges) return null;
  const t = e.getTargetRanges();
  return t.length === 0 ? null : t[0];
}
function W7v(e, t) {
  return e !== t || Yc(e) || Yc(t) || !e.isToken() || !t.isToken();
}
function G7v(e) {
  return RZs === 229 && e < eGt + sWi;
}
function j7v(e, t) {
  const n = e.inputType,
    i = H9u(e);
  n === "deleteCompositionText" || Bet && U6u(t) || n !== "insertCompositionText" && dhe(t, () => {
    const r = dl();
    if (n === "deleteContentBackward") {
      if (r === null) {
        const u = XHi();
        if (!kc(u)) return;
        yoe(u.clone());
      }
      if (kc(r)) {
        if (G7v(e.timeStamp) && t.isComposing() && r.anchor.key === r.focus.key) {
          if (rZ(null), eGt = 0, setTimeout(() => {
            dhe(t, () => {
              rZ(null);
            });
          }, sWi), kc(r)) {
            const u = r.anchor.getNode();
            u.markDirty(), r.format = u.getFormat(), r.style = u.getStyle();
          }
        } else e.preventDefault(), kl(t, ube, !0);
        return;
      }
    }
    if (!kc(r)) return;
    const s = e.data;
    dwt !== null && gZs(!1, t, dwt), (!r.dirty || dwt !== null) && r.isCollapsed() && !sZ(r.anchor.getNode()) && i !== null && r.applyDOMRange(i), dwt = null;
    const o = r.anchor,
      a = r.focus,
      c = o.getNode(),
      l = a.getNode();
    if (n === "insertText" || n === "insertTranspose") {
      if (s === `
`) e.preventDefault(), kl(t, h8e, !1);else if (s === gLe) e.preventDefault(), kl(t, mwt, void 0);else if (s == null && e.dataTransfer) {
        const u = e.dataTransfer.getData("text/plain");
        e.preventDefault(), r.insertRawText(u);
      } else s != null && B9u(r, i, s, e.timeStamp, !0) ? (e.preventDefault(), kl(t, Vet, s)) : dwt = s;
      MZs = e.timeStamp;
      return;
    }
    switch (e.preventDefault(), n) {
      case "insertFromYank":
      case "insertFromDrop":
      case "insertReplacementText":
        {
          kl(t, Vet, e);
          break;
        }
      case "insertFromComposition":
        {
          rZ(null), kl(t, Vet, e);
          break;
        }
      case "insertLineBreak":
        {
          rZ(null), kl(t, h8e, !1);
          break;
        }
      case "insertParagraph":
        {
          rZ(null), nGt ? (nGt = !1, kl(t, h8e, !1)) : kl(t, mwt, void 0);
          break;
        }
      case "insertFromPaste":
      case "insertFromPasteAsQuotation":
        {
          kl(t, qet, e);
          break;
        }
      case "deleteByComposition":
        {
          W7v(c, l) && kl(t, XLn, void 0);
          break;
        }
      case "deleteByDrag":
      case "deleteByCut":
        {
          kl(t, XLn, void 0);
          break;
        }
      case "deleteContent":
        {
          kl(t, ube, !1);
          break;
        }
      case "deleteWordBackward":
        {
          kl(t, p8e, !0);
          break;
        }
      case "deleteWordForward":
        {
          kl(t, p8e, !1);
          break;
        }
      case "deleteHardLineBackward":
      case "deleteSoftLineBackward":
        {
          kl(t, zet, !0);
          break;
        }
      case "deleteContentForward":
      case "deleteHardLineForward":
      case "deleteSoftLineForward":
        {
          kl(t, zet, !1);
          break;
        }
      case "formatStrikeThrough":
        {
          kl(t, m8e, "strikethrough");
          break;
        }
      case "formatBold":
        {
          kl(t, m8e, "bold");
          break;
        }
      case "formatItalic":
        {
          kl(t, m8e, "italic");
          break;
        }
      case "formatUnderline":
        {
          kl(t, m8e, "underline");
          break;
        }
      case "historyUndo":
        {
          kl(t, Ket, void 0);
          break;
        }
      case "historyRedo":
        {
          kl(t, Yet, void 0);
          break;
        }
      default:
    }
  });
}
function V7v(e, t) {
  e.stopPropagation(), dhe(t, () => {
    const n = dl(),
      i = e.data,
      r = H9u(e);
    if (i != null && kc(n) && B9u(n, r, i, e.timeStamp, !1)) {
      iGt && (ZXs(t, i), iGt = !1);
      const s = n.anchor,
        o = s.getNode(),
        a = u8e(t);
      if (a === null) return;
      const c = s.offset;
      (!swt || n.isCollapsed() || !_l(o) || a.anchorNode === null || o.getTextContent().slice(0, c) + i + o.getTextContent().slice(c + n.focus.offset) !== N6u(a.anchorNode)) && kl(t, Vet, i);
      const l = i.length;
      Bet && l > 1 && e.inputType === "insertCompositionText" && !t.isComposing() && (n.anchor.offset -= l), !KWt && !YWt && !XWt && t.isComposing() && (eGt = 0, rZ(null));
    } else gZs(!1, t, i !== null ? i : void 0), iGt && (ZXs(t, i || void 0), iGt = !1);
    H$v();
  }), dwt = null;
}
function q7v(e, t) {
  dhe(t, () => {
    const n = dl();
    if (kc(n) && !t.isComposing()) {
      const i = n.anchor,
        r = n.anchor.getNode();
      rZ(i.key), (e.timeStamp < eGt + sWi || i.type === "element" || !n.isCollapsed() || r.getFormat() !== n.format || r.getStyle() !== n.style) && kl(t, Vet, tUu);
    }
  });
}
function ZXs(e, t) {
  const n = e._compositionKey;
  if (rZ(null), n !== null && t != null) {
    if (t === "") {
      const i = BI(n),
        r = JHi(e.getElementByKey(n));
      r !== null && r.nodeValue !== null && _l(i) && fZs(i, r.nodeValue, null, null, !0);
      return;
    }
    if (t[t.length - 1] === `
`) {
      const i = dl();
      if (kc(i)) {
        const r = i.focus;
        i.anchor.set(r.key, r.offset, r.type), kl(e, pLe, null);
        return;
      }
    }
  }
  gZs(!0, e, t);
}
function z7v(e, t) {
  Bet ? iGt = !0 : dhe(t, () => {
    ZXs(t, e.data);
  });
}
function K7v(e, t) {
  const {
    keyCode: n,
    ctrlKey: i,
    metaKey: r,
    altKey: s
  } = e;
  n === 18 && !s ? (e.preventDefault(), kl(t, YZs, e)) : (Di ? n === 91 && !r : n === 17 && !i) ? kl(t, W4u, e) : n === 16 && kl(t, Y4u, e);
}