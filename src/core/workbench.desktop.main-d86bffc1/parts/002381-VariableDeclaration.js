var zNb = 10,
  Kpe = class extends Ow {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
      const f = {
        isSimpleWidget: n.overwriteIsSimpleWidget ?? !0,
        isChatCodeblock: !0,
        cursorCodeBlockType: "chatCodeblock",
        contributions: YC.getSomeEditorContributions([zpe.ID, xH.ID, CL.ID, ...(n.enableSemanticSyntaxHighlighting ? [BIt.ID] : []), ...(n.customContributions ?? [])])
      };
      super(e, t, f, i, r, s, o, a, c, l, u, h, p), this.configurationService = g, this.placeholderWidget = null, this.currentModel = null, this.currentModelListener = this._register(new on()), n.placeholder && (this.createPlaceholderWidget(n.placeholder), this._register(this.onDidChangeModel(() => {
        this.handleModelChange();
      })), this.updatePlaceholderVisibility());
    }
    _getActions() {
      return YC.getEditorActions();
    }
    createPlaceholderWidget(e) {
      if (!e) return;
      const t = ze(".simple-editor-placeholder");
      t.textContent = e, t.className = "simple-editor-placeholder", t.style.position = "absolute", t.style.pointerEvents = "none", t.style.overflow = "hidden", t.style.textOverflow = "ellipsis", t.style.whiteSpace = "nowrap", t.style.top = "0", t.style.left = "0", t.style.color = "var(--vscode-input-placeholderForeground)", t.style.fontFamily = this.configurationService.getValue("editor.fontFamily"), t.style.fontSize = `${this.configurationService.getValue("editor.fontSize")}px`, t.style.opacity = "0.5", this.placeholderWidget = {
        getId: () => "simple.editor.placeholder",
        getDomNode: () => t,
        getPosition: () => ({
          position: {
            lineNumber: 1,
            column: 1
          },
          preference: [0]
        })
      };
    }
    handleModelChange() {
      this.currentModelListener.clear(), this.currentModel = this.getModel(), this.currentModel && (this.currentModelListener.value = this.currentModel.onDidChangeContent(() => {
        this.updatePlaceholderVisibility();
      }), this.updatePlaceholderVisibility());
    }
    updatePlaceholderVisibility() {
      if (!this.placeholderWidget) return;
      const e = this.getModel(),
        t = this.placeholderWidget.getDomNode().style;
      e && e.getValueLength() === 0 && t.display !== "block" ? (this.addContentWidget(this.placeholderWidget), this.placeholderWidget.getDomNode().style.display = "block") : e && e.getValueLength() > 0 && t.display === "block" && (this.removeContentWidget(this.placeholderWidget), this.placeholderWidget.getDomNode().style.display = "none");
    }
    dispose() {
      this.placeholderWidget && this.removeContentWidget(this.placeholderWidget), this.currentModelListener.clear(), super.dispose();
    }
    static getEditorOptions(e) {
      return {
        readOnly: !0,
        wordWrap: "off",
        wordWrapOverride1: "off",
        wordWrapOverride2: "off",
        glyphMargin: !1,
        lineDecorationsWidth: 0,
        lineNumbersMinChars: 0,
        lineNumbers: "off",
        folding: !1,
        fontFamily: e.getValue("editor.fontFamily"),
        fontLigatures: e.getValue("editor.fontLigatures"),
        fontSize: e.getValue("editor.fontSize"),
        lineHeight: e.getValue("editor.lineHeight"),
        scrollbar: {
          vertical: "hidden",
          horizontal: "auto",
          verticalScrollbarSize: 0,
          handleMouseWheel: !0,
          alwaysConsumeMouseWheel: !1,
          useShadows: !0,
          verticalHasArrows: !1,
          horizontalHasArrows: !1,
          horizontalScrollbarSize: zNb
        },
        scrollBeyondLastLine: !1,
        renderLineHighlight: "none",
        renderWhitespace: "none",
        minimap: {
          enabled: !1
        },
        quickSuggestions: !1,
        automaticLayout: !1,
        automaticLayoutIgnoreHeight: !0,
        guides: {
          indentation: !1
        }
      };
    }
  };
Kpe = re([C(3, wt), C(4, ic), C(5, Wn), C(6, Tn), C(7, Gr), C(8, pi), C(9, Cm), C(10, bC), C(11, sl), C(12, EY), C(13, qt)], Kpe);
var O2p = Et("<span>"),
  KNb = Et("<div class=input-box-code-selection-collapse-toggle>"),
  YNb = Et("<div class=input-box-code-selection><div><div>"),
  XNb = e => {
    const t = xr();
    let n;
    const i = He(() => e.selection),
      r = He(() => e.minLines ?? 12),
      s = He(() => e.maxLines ?? 24),
      [o, a] = $t(!e.startExpanded),
      [c, l] = $t(!1),
      [u, h] = $t(null),
      p = He(() => i().text),
      g = He(() => p().startsWith("```") ? p().split(`
`).length - 2 : p().split(`
`).length),
      f = He(() => g() > r());
    sn(() => {
      const b = i(),
        y = t.instantiationService.createInstance(Kpe, n, {
          ...Kpe.getEditorOptions(t.configurationService),
          fontSize: (t.configurationService.getValue("editor.fontSize") ?? 12) * .8
        }, {});
      v(y), h(y), l(!0), Rn(() => {
        y.getModel()?.dispose(), y.dispose();
      });
    });
    const v = b => {
      let y = "";
      const E = /```(\w*)/.exec(p());
      E && (y = E[1]);
      const x = t.languageService.createByLanguageNameOrFilepathOrFirstLine(y, null, void 0);
      let A = N9o();
      const M = p().startsWith("```") ? p().split(`
`).slice(1, -1) : p().split(`
`),
        D = t.modelService.createModel(M.join(`
`), x, A, !0, !0, !0);
      b.setModel(D);
    };
    return sn(() => {
      const b = u();
      b && (!o() || !f() ? b.updateOptions({
        hideCursorInOverviewRuler: !0,
        scrollbar: {
          vertical: "auto",
          verticalScrollbarSize: 10,
          horizontal: "auto",
          handleMouseWheel: !0,
          alwaysConsumeMouseWheel: !0,
          horizontalScrollbarSize: 10
        }
      }) : (b.updateOptions({
        hideCursorInOverviewRuler: !0,
        scrollbar: {
          vertical: "hidden",
          verticalScrollbarSize: 0,
          horizontal: "hidden",
          handleMouseWheel: !1,
          alwaysConsumeMouseWheel: !1,
          horizontalScrollbarSize: 0
        }
      }), b.setScrollTop(0), b.setScrollLeft(0)));
    }), (() => {
      var b = YNb(),
        y = b.firstChild,
        w = y.firstChild;
      y.style.setProperty("white-space", "pre"), y.style.setProperty("padding", "0.5rem"), y.style.setProperty("padding-top", "0.25rem");
      var E = n;
      return typeof E == "function" ? ou(E, w) : n = w, w.style.setProperty("width", "100%"), w.style.setProperty("height", "100%"), w.style.setProperty("box-sizing", "border-box"), Fe(y, _e(Dt, {
        get when() {
          return Wr(() => !!c())() && f();
        },
        get children() {
          var x = KNb();
          return x.addEventListener("click", () => {
            a(!o());
          }), Fe(x, _e(XT, {
            get children() {
              return [_e(Gd, {
                get when() {
                  return o();
                },
                get children() {
                  var A = O2p();
                  return Dn(() => Ki(A, Ft.asClassName(Oe.chevronDown))), A;
                }
              }), _e(Gd, {
                get when() {
                  return !o();
                },
                get children() {
                  var A = O2p();
                  return Dn(() => Ki(A, Ft.asClassName(Oe.chevronUp))), A;
                }
              })];
            }
          })), x;
        }
      }), null), Dn(x => {
        var A = {
            position: "relative",
            overflow: "hidden",
            ...e.style
          },
          M = !f() || !o() ? `${19 * Math.min(g() + 1, s())}px` : `${19 * r()}px`,
          D = !c() || o() ? "0rem" : "1rem";
        return x.e = Oa(b, A, x.e), M !== x.t && ((x.t = M) != null ? y.style.setProperty("height", M) : y.style.removeProperty("height")), D !== x.a && ((x.a = D) != null ? y.style.setProperty("padding-bottom", D) : y.style.removeProperty("padding-bottom")), x;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), b;
    })();
  };
function QKo(e) {
  return _e(Dt, {
    get when() {
      return e.selection;
    },
    children: t => _e(XNb, {
      get selection() {
        return t();
      },
      get style() {
        return e.style;
      },
      get minLines() {
        return e.minLines;
      },
      get maxLines() {
        return e.maxLines;
      },
      get startExpanded() {
        return e.startExpanded;
      }
    })
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), v0(), SH();
var ZNb = Et("<div><div>"),
  QNb = Et("<div>"),
  JNb = VI(fIe),
  F2p = "<summary>",
  e2b = e => (() => {
    var t = QNb();
    return Fe(t, _e(V8, {
      scrollingDirection: "vertical",
      style: {
        width: "100%",
        height: "100%"
      },
      get children() {
        var n = ZNb(),
          i = n.firstChild;
        return n.style.setProperty("display", "flex"), n.style.setProperty("flex-direction", "column"), n.style.setProperty("padding", "0px 0.4rem"), i.style.setProperty("color", "var(--vscode-descriptionForeground)"), i.style.setProperty("white-space", "pre-wrap"), i.style.setProperty("line-height", "1.4"), i.style.setProperty("font-size", "10px"), Fe(i, _e(JNb, {
          get rawText() {
            const r = e.summary.summary.trimStart();
            return r.startsWith(F2p) ? r.slice(F2p.length, -1) : r;
          },
          finished: !0
        })), n;
      }
    })), Dn(n => Oa(t, {
      "white-space": "pre",
      height: "100px",
      ...e.style
    }, n)), t;
  })();
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), I(), Jt(), I();
var t2b = () => ({
    msLoopTime: -1,
    msDelayTime: -1,
    dispose: () => {}
  }),
  B2p = t2b;
function n2b(e) {
  B2p = e;
}
function i2b(e, t) {
  return B2p(e, t);
}
gn(), we(), Ir();
var JKo = "done",
  eYo = "active",
  Bfr = "infinite",
  Ufr = "infinite-long-running",
  tYo = "discrete",
  nYo = class e8a extends Ee {
    constructor(t, n) {
      super(), this.progressSignal = this._register(new on()), this.workedVal = 0, this.showDelayedScheduler = this._register(new sc(() => Jg(this.element), 0)), this.longRunningScheduler = this._register(new sc(() => this.infiniteLongRunning(), e8a.LONG_RUNNING_INFINITE_THRESHOLD)), this.create(t, n);
    }
    create(t, n) {
      this.element = document.createElement("div"), this.element.classList.add("monaco-progress-container"), this.element.setAttribute("role", "progressbar"), this.element.setAttribute("aria-valuemin", "0"), t.appendChild(this.element), this.bit = document.createElement("div"), this.bit.classList.add("progress-bit"), this.bit.style.backgroundColor = n?.progressBarBackground || "#0E70C0", this.element.appendChild(this.bit);
    }
    off() {
      this.bit.style.width = "inherit", this.bit.style.opacity = "1", this.element.classList.remove(eYo, Bfr, Ufr, tYo), this.workedVal = 0, this.totalWork = void 0, this.longRunningScheduler.cancel(), this.progressSignal.clear();
    }
    done() {
      return this.doDone(!0);
    }
    stop() {
      return this.doDone(!1);
    }
    doDone(t) {
      return this.element.classList.add(JKo), this.element.classList.contains(Bfr) ? (this.bit.style.opacity = "0", t ? setTimeout(() => this.off(), 200) : this.off()) : (this.bit.style.width = "inherit", t ? setTimeout(() => this.off(), 200) : this.off()), this;
    }
    infinite() {
      return this.bit.style.width = "2%", this.bit.style.opacity = "1", this.element.classList.remove(tYo, JKo, Ufr), this.element.classList.add(eYo, Bfr), this.longRunningScheduler.schedule(), this;
    }
    infiniteLongRunning() {
      this.element.classList.add(Ufr);
    }
    total(t) {
      return this.workedVal = 0, this.totalWork = t, this.element.setAttribute("aria-valuemax", t.toString()), this;
    }
    hasTotal() {
      return R0(this.totalWork);
    }
    worked(t) {
      return t = Math.max(1, Number(t)), this.doSetWorked(this.workedVal + t);
    }
    setWorked(t) {
      return t = Math.max(1, Number(t)), this.doSetWorked(t);
    }
    doSetWorked(t) {
      const n = this.totalWork || 100;
      return this.workedVal = t, this.workedVal = Math.min(n, this.workedVal), this.element.classList.remove(Bfr, Ufr, JKo), this.element.classList.add(eYo, tYo), this.element.setAttribute("aria-valuenow", t.toString()), this.bit.style.width = 100 * (this.workedVal / n) + "%", this;
    }
    getContainer() {
      return this.element;
    }
    show(t) {
      this.showDelayedScheduler.cancel(), this.progressSignal.value = i2b(e8a.PROGRESS_SIGNAL_DEFAULT_DELAY), typeof t == "number" ? this.showDelayedScheduler.schedule(t) : Jg(this.element);
    }
    hide() {
      xp(this.element), this.showDelayedScheduler.cancel(), this.progressSignal.clear();
    }
  };
nYo.LONG_RUNNING_INFINITE_THRESHOLD = 1e4, nYo.PROGRESS_SIGNAL_DEFAULT_DELAY = 3e3;
var vIe = nYo;
Si(), Ar(), Sse(), I(), Cc(), kd(), dn(), nt(), bp(), Sse(), QT();
var iYo = class extends hN {
  constructor(e, t, n, i, r, s, o) {
    const a = {
      originalEditor: {
        isSimpleWidget: !0,
        contributions: YC.getSomeEditorContributions([xH.ID])
      },
      modifiedEditor: {
        isSimpleWidget: !0,
        contributions: YC.getSomeEditorContributions([xH.ID])
      }
    };
    super(e, t, a, i, n, o, s, r);
  }
  _getActions() {
    return YC.getEditorActions();
  }
  static getEditorOptions(e) {
    return {
      renderSideBySide: !1,
      renderMarginRevertIcon: !1,
      originalEditable: !1,
      diffCodeLens: !1,
      renderOverviewRuler: !1,
      readOnly: !0,
      wordWrap: "off",
      glyphMargin: !1,
      lineDecorationsWidth: 0,
      lineNumbersMinChars: 0,
      lineNumbers: "off",
      folding: !1,
      fontFamily: e.getValue("editor.fontFamily"),
      scrollbar: {
        vertical: "hidden",
        horizontal: "auto",
        verticalScrollbarSize: 0,
        handleMouseWheel: !0,
        alwaysConsumeMouseWheel: !1,
        useShadows: !0,
        verticalHasArrows: !1,
        horizontalHasArrows: !1,
        horizontalScrollbarSize: 10
      },
      scrollBeyondLastLine: !1,
      renderLineHighlight: "none",
      renderWhitespace: "none",
      minimap: {
        enabled: !1
      },
      quickSuggestions: !1,
      automaticLayout: !0,
      automaticLayoutIgnoreHeight: !0,
      guides: {
        indentation: !1
      }
    };
  }
};
iYo = re([C(2, wt), C(3, Tn), C(4, _2), C(5, P0), C(6, ic)], iYo), XC(), bp(), I(), Ct(), we(), bp();
var U2p = class extends Ee {
    constructor(e, t) {
      super(), this.progressBar = e, this.group = t, this.registerListeners();
    }
    registerListeners() {
      this.group && this._register(this.group.onDidModelChange(e => {
        (e.kind === 8 || e.kind === 6 && this.group && this.group.isEmpty) && this.progressBar.stop().hide();
      }));
    }
    show(e, t) {
      return this.group && this.group.isEmpty ? WQc : e === !0 ? this.doShow(!0, t) : this.doShow(e, t);
    }
    doShow(e, t) {
      return typeof e == "boolean" ? this.progressBar.infinite().show(t) : this.progressBar.total(e).show(t), {
        total: n => {
          this.progressBar.total(n);
        },
        worked: n => {
          this.progressBar.hasTotal() ? this.progressBar.worked(n) : this.progressBar.infinite().show();
        },
        done: () => {
          this.progressBar.stop().hide();
        }
      };
    }
    async showWhile(e, t) {
      if (this.group && this.group.isEmpty) try {
        await e;
      } catch {}
      return this.doShowWhile(e, t);
    }
    async doShowWhile(e, t) {
      try {
        this.progressBar.infinite().show(t), await e;
      } catch {} finally {
        this.progressBar.stop().hide();
      }
    }
  },
  oSe;
(e => {
  let t;
  (r => {
    r[r.None = 0] = "None", r[r.Done = 1] = "Done", r[r.Infinite = 2] = "Infinite", r[r.While = 3] = "While", r[r.Work = 4] = "Work";
  })(t = e.Type || (e.Type = {})), e.None = {
    type: 0
  }, e.Done = {
    type: 1
  }, e.Infinite = {
    type: 2
  };
  class n {
    constructor(s, o, a) {
      this.whilePromise = s, this.whileStart = o, this.whileDelay = a, this.type = 3;
    }
  }
  e.While = n;
  class i {
    constructor(s, o) {
      this.total = s, this.worked = o, this.type = 4;
    }
  }
  e.Work = i;
})(oSe || (oSe = {}));
var rYo = class extends Ee {
    constructor(e, t) {
      super(), this.progressBar = e, this.scope = t, this.progressState = oSe.None, this.registerListeners();
    }
    registerListeners() {
      this._register(this.scope.onDidChangeActive(() => {
        this.scope.isActive ? this.onDidScopeActivate() : this.onDidScopeDeactivate();
      }));
    }
    onDidScopeActivate() {
      if (this.progressState.type !== oSe.Done.type) if (this.progressState.type === 3) {
        let e;
        if (this.progressState.whileDelay > 0) {
          const t = this.progressState.whileDelay - (Date.now() - this.progressState.whileStart);
          t > 0 && (e = t);
        }
        this.doShowWhile(e);
      } else this.progressState.type === 2 ? this.progressBar.infinite().show() : this.progressState.type === 4 && (this.progressState.total && this.progressBar.total(this.progressState.total).show(), this.progressState.worked && this.progressBar.worked(this.progressState.worked).show());
    }
    onDidScopeDeactivate() {
      this.progressBar.stop().hide();
    }
    show(e, t) {
      return typeof e == "boolean" ? this.progressState = oSe.Infinite : this.progressState = new oSe.Work(e, void 0), this.scope.isActive && (this.progressState.type === 2 ? this.progressBar.infinite().show(t) : this.progressState.type === 4 && typeof this.progressState.total == "number" && this.progressBar.total(this.progressState.total).show(t)), {
        total: n => {
          this.progressState = new oSe.Work(n, this.progressState.type === 4 ? this.progressState.worked : void 0), this.scope.isActive && this.progressBar.total(n);
        },
        worked: n => {
          !this.scope.isActive || this.progressBar.hasTotal() ? (this.progressState = new oSe.Work(this.progressState.type === 4 ? this.progressState.total : void 0, this.progressState.type === 4 && typeof this.progressState.worked == "number" ? this.progressState.worked + n : n), this.scope.isActive && this.progressBar.worked(n)) : (this.progressState = oSe.Infinite, this.progressBar.infinite().show());
        },
        done: () => {
          this.progressState = oSe.Done, this.scope.isActive && this.progressBar.stop().hide();
        }
      };
    }
    async showWhile(e, t) {
      this.progressState.type === 3 && (e = Promise.allSettled([e, this.progressState.whilePromise])), this.progressState = new oSe.While(e, t || 0, Date.now());
      try {
        this.doShowWhile(t), await e;
      } catch {} finally {
        (this.progressState.type !== 3 || this.progressState.whilePromise === e) && (this.progressState = oSe.None, this.scope.isActive && this.progressBar.stop().hide());
      }
    }
    doShowWhile(e) {
      this.scope.isActive && this.progressBar.infinite().show(e);
    }
  },
  sYo = class extends Ee {
    constructor(e, t) {
      super(), this.scopeId = e, this._isActive = t, this._onDidChangeActive = this._register(new be()), this.onDidChangeActive = this._onDidChangeActive.event;
    }
    get isActive() {
      return this._isActive;
    }
    PUBLIC_BE_CAREFUL_onScopeOpened(e) {
      this.onScopeOpened(e);
    }
    PUBLIC_BE_CAREFUL_onScopeClosed(e) {
      this.onScopeClosed(e);
    }
    onScopeOpened(e) {
      e === this.scopeId && (this._isActive || (this._isActive = !0, this._onDidChangeActive.fire()));
    }
    onScopeClosed(e) {
      e === this.scopeId && this._isActive && (this._isActive = !1, this._onDidChangeActive.fire());
    }
  };
ho(), fXt();
var r2b = Et("<div>"),
  $2p = Et("<span>"),
  s2b = Et("<div class=input-box-code-selection-collapse-toggle>"),
  o2b = Et("<div class=input-box-code-selection><div>"),
  a2b = (e, t, n, i, r) => {
    const s = He(() => i ?? 12),
      o = He(() => r ?? 24),
      [a, c] = $t(!0),
      l = YYe(() => (() => {
        var A = r2b();
        return A.style.setProperty("width", "100%"), A.style.setProperty("height", "100%"), A.style.setProperty("box-sizing", "border-box"), A;
      })())(),
      h = t.instantiationService.createChild(new wy([_2, new U2p(new vIe(l))])).createInstance(hN, l, {
        ...iYo.getEditorOptions(t.configurationService),
        fontSize: (t.configurationService.getValue("editor.fontSize") ?? 12) * .8
      }, {
        originalEditor: {
          isSimpleWidget: !0
        },
        modifiedEditor: {
          isSimpleWidget: !0
        }
      });
    h.custom = !0, h.layout();
    let p = N9o(),
      g = N9o(),
      f = [],
      v = [];
    for (const A of e.diffs) {
      f.push(`--- a/${A.from}`), f.push(`+++ b/${A.to}`), v.push(`--- a/${A.from}`), v.push(`+++ b/${A.to}`);
      for (const M of A.chunks) {
        f.push(M.content), v.push(M.content);
        for (const D of M.lines) D[0] === "+" ? v.push(D) : (D[0] === "-" || v.push(D), f.push(D));
      }
    }
    const b = Math.max(f.length, v.length),
      y = He(() => b > s()),
      w = t.languageService.createById("diff"),
      E = t.modelService.createModel(f.join(`
`), w, p, !0, !0, !0),
      x = t.modelService.createModel(v.join(`
`), w, g, !0, !0, !0);
    return h.setModel({
      original: E,
      modified: x
    }), il(() => {
      let A = 0;
      const M = t.window.setInterval(() => {
        h.layout(), A++, A >= 100 && t.window.clearInterval(M);
      }, 10);
    }), sn(() => {
      !a() || !y() ? h.updateOptions({
        scrollbar: {
          vertical: "auto",
          verticalScrollbarSize: 10,
          horizontal: "auto",
          handleMouseWheel: !0,
          alwaysConsumeMouseWheel: !0,
          horizontalScrollbarSize: 10
        }
      }) : (h.updateOptions({
        scrollbar: {
          vertical: "hidden",
          verticalScrollbarSize: 0,
          horizontal: "hidden",
          handleMouseWheel: !1,
          alwaysConsumeMouseWheel: !1,
          horizontalScrollbarSize: 0
        }
      }), h.getModifiedEditor().setScrollTop(0), h.getModifiedEditor().setScrollLeft(0));
    }), Rn(() => {
      h.dispose(), E.dispose(), x.dispose(), l.remove();
    }), _e(Dt, {
      get when() {
        return f.length > 0 || v.length > 0;
      },
      get children() {
        var A = o2b(),
          M = A.firstChild;
        return M.style.setProperty("white-space", "pre"), M.style.setProperty("padding", "0.5rem"), M.style.setProperty("padding-top", "0.25rem"), M.style.setProperty("padding-right", "0px"), M.style.setProperty("padding-left", "0.25rem"), Fe(M, l, null), Fe(M, _e(Dt, {
          get when() {
            return y();
          },
          get children() {
            var D = s2b();
            return D.addEventListener("click", () => {
              c(!a());
            }), Fe(D, _e(XT, {
              get children() {
                return [_e(Gd, {
                  get when() {
                    return a();
                  },
                  get children() {
                    var L = $2p();
                    return Dn(() => Ki(L, Ft.asClassName(Oe.chevronDown))), L;
                  }
                }), _e(Gd, {
                  get when() {
                    return !a();
                  },
                  get children() {
                    var L = $2p();
                    return Dn(() => Ki(L, Ft.asClassName(Oe.chevronUp))), L;
                  }
                })];
              }
            })), D;
          }
        }), null), Dn(D => {
          var L = {
              position: "relative",
              overflow: "hidden",
              ...n
            },
            O = y() ? a() ? `${19 * s()}px` : `${19 * Math.min(b, o()) + 10}px` : `${19 * b + 10}px`,
            F = a() ? "0rem" : "1rem";
          return D.e = Oa(A, L, D.e), O !== D.t && ((D.t = O) != null ? M.style.setProperty("height", O) : M.style.removeProperty("height")), F !== D.a && ((D.a = F) != null ? M.style.setProperty("padding-bottom", F) : M.style.removeProperty("padding-bottom")), D;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), A;
      }
    });
  };
function $fr(e) {
  const t = xr();
  return Wr(() => a2b(e.diff, t, e.style, e.minLines, e.maxLines));
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), iT(), ho(), SH();
var H2p = Et("<span>"),
  c2b = Et("<div><div class=input-box-code-selection-collapse-toggle>"),
  l2b = Et("<a>"),
  W2p = (e, t, n, i) => {
    const [r, s] = $t(!0);
    return (() => {
      var o = c2b(),
        a = o.firstChild;
      return o.style.setProperty("white-space", "pre"), Fe(o, _e(V8, {
        scrollingDirection: "vertical",
        style: {
          width: "100%",
          height: "100%",
          "box-sizing": "border-box"
        },
        innerContainerStyle: {
          padding: "0.6rem 1rem",
          overflow: "hidden",
          width: "calc(100% - 2rem)"
        },
        get children() {
          return _e(Nm, {
            get each() {
              return e.doc?.pages;
            },
            children: c => (() => {
              var l = l2b();
              return l.addEventListener("click", () => {
                t.openerService.open(c.url);
              }), l.style.setProperty("color", "var(--vscode-textLink-foreground)"), l.style.setProperty("overflow", "hidden"), l.style.setProperty("text-overflow", "ellipsis"), l.style.setProperty("white-space", "nowrap"), l.style.setProperty("display", "block"), l.style.setProperty("width", "100%"), Fe(l, () => c.title), Dn(u => {
                var h = c.url,
                  p = c.url;
                return h !== u.e && Bs(l, "href", u.e = h), p !== u.t && Bs(l, "title", u.t = p), u;
              }, {
                e: void 0,
                t: void 0
              }), l;
            })()
          });
        }
      }), a), a.addEventListener("click", () => {
        s(!r());
      }), Fe(a, _e(XT, {
        get children() {
          return [_e(Gd, {
            get when() {
              return r();
            },
            get children() {
              var c = H2p();
              return Dn(() => Ki(c, Ft.asClassName(Oe.chevronDown))), c;
            }
          }), _e(Gd, {
            get when() {
              return !r();
            },
            get children() {
              var c = H2p();
              return Dn(() => Ki(c, Ft.asClassName(Oe.chevronUp))), c;
            }
          })];
        }
      })), Dn(c => (c = r() ? `${n}px` : `${i}px`) != null ? o.style.setProperty("height", c) : o.style.removeProperty("height")), o;
    })();
  };
function G2p(e) {
  const t = xr(),
    [n, i] = $t();
  return sn(() => {
    n() === void 0 && odl(t.aiService, t.reactiveStorageService, e.selection).then(r => {
      i(r);
    });
  }), _e(Dt, {
    get when() {
      return Wr(() => !!(n() && n()?.doc))() && (n()?.doc?.pages?.length ?? 0) > 0;
    },
    get children() {
      return W2p(n(), t, e.minHeight, e.maxHeight);
    }
  });
}
I(), Ve(), ti(), Qt(), iT(), ho();
function u2b(e) {
  const t = xr(),
    [n, i] = $t();
  return sn(() => {
    (async () => {
      const r = e.selection;
      for (let s = 0; s < 3; s++) {
        let o;
        if (r.uri.scheme === "vscode-terminal" ? o = await cdl(t.terminalService, Ae.from(r.uri)) : o = await sdl(t.textModelService, r), o?.text.startsWith("```plaintext") && s !== 2) {
          await new Promise(a => setTimeout(a, 1e3));
          continue;
        }
        i(o);
        break;
      }
    })();
  }), _e(Dt, {
    get when() {
      return n();
    },
    children: r => _e(QKo, {
      get selection() {
        return r();
      },
      get style() {
        return e.style;
      },
      get minLines() {
        return e.minLines;
      },
      get maxLines() {
        return e.maxLines;
      }
    })
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), hi(), Ar(), Qt(), hh(), ho();
var d2b = Et("<span>"),
  h2b = Et('<div><div><div></div></div><div class=input-box-code-selection><div><img alt="Image not found">'),
  p2b = Fi("chatinputbox-remove-selection", Oe.x, "Icon for removing a selection in the input box in AI chat."),
  m2b = 20;
function j2p(e) {
  const t = xr(),
    [n, i] = $t(!1),
    [r, s] = $t(!0);
  let o;
  sn(() => {
    if (!e.image) {
      s(!1);
      return;
    }
    (async () => {
      try {
        if (!e.image) {
          s(!1);
          return;
        }
        const l = Ae.file(e.image.path),
          u = await t.fileService.exists(l);
        s(u);
      } catch {
        s(!1);
      }
    })();
  });
  const a = He(() => {
    if (!e.image) return "";
    const c = Ae.file(e.image.path);
    return $d.uriToBrowserUri(c).toString();
  });
  return _e(Dt, {
    get when() {
      return e.image;
    },
    children: c => (() => {
      var l = h2b(),
        u = l.firstChild,
        h = u.firstChild,
        p = u.nextSibling,
        g = p.firstChild,
        f = g.firstChild;
      return u.style.setProperty("display", "flex"), h.style.setProperty("flex-grow", "1"), p.addEventListener("mouseout", () => {
        o = setTimeout(() => {
          i(!1);
        }, m2b);
      }), p.addEventListener("mouseover", () => {
        o && (clearTimeout(o), o = void 0), i(!0);
      }), p.style.setProperty("position", "relative"), p.style.setProperty("border-radius", "4px"), p.style.setProperty("overflow", "hidden"), Fe(p, _e(Dt, {
        get when() {
          return n() && e.removeImage;
        },
        get children() {
          var v = d2b();
          return v.addEventListener("click", b => {
            b.stopPropagation(), e.removeImage?.();
          }), v.style.setProperty("position", "absolute"), v.style.setProperty("top", "0.25rem"), v.style.setProperty("right", "0.25rem"), v.style.setProperty("font-size", "1em"), v.style.setProperty("z-index", "1"), v.style.setProperty("background", "var(--vscode-editorWidget-border)"), v.style.setProperty("border-radius", "3px"), v.style.setProperty("cursor", "pointer"), Dn(() => Ki(v, Ft.asClassName(p2b))), v;
        }
      }), g), g.style.setProperty("width", "100%"), g.style.setProperty("height", "100%"), g.style.setProperty("display", "flex"), g.style.setProperty("align-items", "center"), f.style.setProperty("max-width", "100%"), f.style.setProperty("max-height", "200px"), Dn(v => {
        var b = {
            margin: "0.5rem",
            ...e.style
          },
          y = r() ? `${a()}?t=${c().loadedAt}` : "";
        return v.e = Oa(l, b, v.e), y !== v.t && Bs(f, "src", v.t = y), v;
      }, {
        e: void 0,
        t: void 0
      }), l;
    })()
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Jt(), gn();
var g2b = Et("<div><div>"),
  f2b = Et("<div>");
function v2b(e, t) {
  return Math.round(e.left) >= Math.round(t.left);
}
function oYo(e) {
  const {
      children: t,
      style: n,
      outerContainerStyle: i,
      class: r,
      forceGap: s,
      noTransition: o,
      forceRerender: a,
      ...c
    } = e,
    [l, u] = $t([]);
  let h, p;
  const g = [],
    f = new LW(),
    b = ua()?.ResizeObserver,
    y = () => {
      if (!h) return;
      const w = h.getBoundingClientRect();
      f.queue(async () => {
        const E = [];
        let x = !1;
        for (let A = 0; A < g.length; A++) {
          const M = g[A];
          if (M) {
            const D = M.getBoundingClientRect(),
              L = v2b(D, w),
              O = (x || L) && D.width > 0;
            E.push(O), O && (x = !0);
          } else E.push(!1);
        }
        u(E);
      });
    };
  return sn(() => {
    if (!h) return;
    const w = new b(() => {
      requestAnimationFrame(() => y());
    });
    w.observe(h), y(), Rn(() => {
      w.disconnect();
    });
  }), sn(() => {
    if (!p) return;
    const w = new b(() => {
      requestAnimationFrame(() => y());
    });
    w.observe(p), Rn(() => {
      w.disconnect();
    });
  }), sn(xv(() => a, () => {
    y();
  })), (() => {
    var w = g2b(),
      E = w.firstChild,
      x = h;
    typeof x == "function" ? ou(x, w) : h = w;
    var A = p;
    return typeof A == "function" ? ou(A, E) : p = E, Boe(E, Fk({
      get style() {
        return {
          display: "flex",
          "justify-content": "flex-end",
          "justify-self": "flex-end",
          "flex-shrink": 0,
          position: "relative",
          ...n
        };
      }
    }, c, {
      class: r
    }), !1, !0), Fe(E, _e(Nm, {
      get each() {
        return Array.isArray(t) ? t : [t];
      },
      children: (M, D) => (() => {
        var L = f2b();
        return ou(O => {
          O && (g[D()] = O);
        }, L), L.style.setProperty("flex-shrink", "0"), L.style.setProperty("height", "100%"), (o ? "none" : "opacity 0.1s ease-in-out") != null ? L.style.setProperty("transition", o ? "none" : "opacity 0.1s ease-in-out") : L.style.removeProperty("transition"), Fe(L, M), Dn(O => {
          var F = l()[D()] ? 1 : 0,
            H = l()[D()] ? "auto" : "none",
            B = l()[D()] && s ? `${s}px` : void 0;
          return F !== O.e && ((O.e = F) != null ? L.style.setProperty("opacity", F) : L.style.removeProperty("opacity")), H !== O.t && ((O.t = H) != null ? L.style.setProperty("pointer-events", H) : L.style.removeProperty("pointer-events")), B !== O.a && ((O.a = B) != null ? L.style.setProperty("margin-left", B) : L.style.removeProperty("margin-left")), O;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), L;
      })()
    })), Dn(M => Oa(w, {
      overflow: "hidden",
      display: "flex",
      "justify-content": "flex-end",
      "align-items": "center",
      position: "relative",
      ...i
    }, M)), w;
  })();
}
lL(), I();