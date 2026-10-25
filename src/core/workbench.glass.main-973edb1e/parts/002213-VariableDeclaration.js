var TJf,
  xIl,
  EJf = L({
    "progressAccessibilitySignal.js"() {
      "use strict";

      E(), TJf = () => ({
        msLoopTime: -1,
        msDelayTime: -1,
        dispose: () => {}
      }), xIl = TJf;
    }
  }),
  uw0 = L({
    "progressbar.css"() {}
  }),
  U_s,
  j_s,
  qMi,
  zMi,
  $_s,
  H_s,
  yXt,
  SXt = L({
    "progressbar.js"() {
      "use strict";

      E(), qn(), EJf(), Xn(), Ve(), Eo(), uw0(), U_s = "done", j_s = "active", qMi = "infinite", zMi = "infinite-long-running", $_s = "discrete", H_s = class Avu extends at {
        constructor(e, n) {
          super(), this.progressSignal = this._register(new ei()), this.workedVal = 0, this.showDelayedScheduler = this._register(new Wu(() => bw(this.element), 0)), this.longRunningScheduler = this._register(new Wu(() => this.infiniteLongRunning(), Avu.LONG_RUNNING_INFINITE_THRESHOLD)), this.create(e, n);
        }
        create(e, n) {
          this.element = document.createElement("div"), this.element.classList.add("monaco-progress-container"), this.element.setAttribute("role", "progressbar"), this.element.setAttribute("aria-valuemin", "0"), e.appendChild(this.element), this.bit = document.createElement("div"), this.bit.classList.add("progress-bit"), this.bit.style.backgroundColor = n?.progressBarBackground || "#0E70C0", this.element.appendChild(this.bit);
        }
        off() {
          this.bit.style.width = "inherit", this.bit.style.opacity = "1", this.element.classList.remove(j_s, qMi, zMi, $_s), this.workedVal = 0, this.totalWork = void 0, this.longRunningScheduler.cancel(), this.progressSignal.clear();
        }
        done() {
          return this.doDone(!0);
        }
        stop() {
          return this.doDone(!1);
        }
        doDone(e) {
          return this.element.classList.add(U_s), this.element.classList.contains(qMi) ? (this.bit.style.opacity = "0", e ? setTimeout(() => this.off(), 200) : this.off()) : (this.bit.style.width = "inherit", e ? setTimeout(() => this.off(), 200) : this.off()), this;
        }
        infinite() {
          return this.bit.style.width = "2%", this.bit.style.opacity = "1", this.element.classList.remove($_s, U_s, zMi), this.element.classList.add(j_s, qMi), this.longRunningScheduler.schedule(), this;
        }
        infiniteLongRunning() {
          this.element.classList.add(zMi);
        }
        total(e) {
          return this.workedVal = 0, this.totalWork = e, this.element.setAttribute("aria-valuemax", e.toString()), this;
        }
        hasTotal() {
          return ZR(this.totalWork);
        }
        worked(e) {
          return e = Math.max(1, Number(e)), this.doSetWorked(this.workedVal + e);
        }
        setWorked(e) {
          return e = Math.max(1, Number(e)), this.doSetWorked(e);
        }
        doSetWorked(e) {
          const n = this.totalWork || 100;
          return this.workedVal = e, this.workedVal = Math.min(n, this.workedVal), this.element.classList.remove(qMi, zMi, U_s), this.element.classList.add(j_s, $_s), this.element.setAttribute("aria-valuenow", e.toString()), this.bit.style.width = 100 * (this.workedVal / n) + "%", this;
        }
        getContainer() {
          return this.element;
        }
        show(e) {
          this.showDelayedScheduler.cancel(), this.progressSignal.value = cw0(Avu.PROGRESS_SIGNAL_DEFAULT_DELAY), typeof e == "number" ? this.showDelayedScheduler.schedule(e) : bw(this.element);
        }
        hide() {
          P1(this.element), this.showDelayedScheduler.cancel(), this.progressSignal.clear();
        }
      }, H_s.LONG_RUNNING_INFINITE_THRESHOLD = 1e4, H_s.PROGRESS_SIGNAL_DEFAULT_DELAY = 3e3, yXt = H_s;
    }
  }),
  W_s,
  dw0 = L({
    "diffCodeBlock.js"() {
      "use strict";

      E(), Fd(), lf(), Vi(), kt(), IXr(), sb(), _Re(), p2(), W_s = class extends RZ {
        constructor(t, e, n, i, r, s, o) {
          const a = {
            originalEditor: {
              isSimpleWidget: !0,
              contributions: wW.getSomeEditorContributions([eCe.ID])
            },
            modifiedEditor: {
              isSimpleWidget: !0,
              contributions: wW.getSomeEditorContributions([eCe.ID])
            }
          };
          super(t, e, a, i, n, o, s, r);
        }
        _getActions() {
          return wW.getEditorActions();
        }
        static getEditorOptions(t) {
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
            fontFamily: t.getValue("editor.fontFamily"),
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
      }, W_s = Ae([F(2, _n), F(3, Dr), F(4, Jte), F(5, Fx), F(6, Xu)], W_s);
    }
  }),
  AIl,
  DMe,
  RIl,
  PIl,
  VMi = L({
    "progressIndicator.js"() {
      "use strict";

      E(), qt(), Ve(), sb(), AIl = class extends at {
        constructor(t, e) {
          super(), this.progressBar = t, this.group = e, this.registerListeners();
        }
        registerListeners() {
          this.group && this._register(this.group.onDidModelChange(t => {
            (t.kind === 8 || t.kind === 6 && this.group && this.group.isEmpty) && this.progressBar.stop().hide();
          }));
        }
        show(t, e) {
          return this.group && this.group.isEmpty ? jah : t === !0 ? this.doShow(!0, e) : this.doShow(t, e);
        }
        doShow(t, e) {
          return typeof t == "boolean" ? this.progressBar.infinite().show(e) : this.progressBar.total(t).show(e), {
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
        async showWhile(t, e) {
          if (this.group && this.group.isEmpty) try {
            await t;
          } catch {}
          return this.doShowWhile(t, e);
        }
        async doShowWhile(t, e) {
          try {
            this.progressBar.infinite().show(e), await t;
          } catch {} finally {
            this.progressBar.stop().hide();
          }
        }
      }, (t => {
        let e;
        (r => {
          r[r.None = 0] = "None", r[r.Done = 1] = "Done", r[r.Infinite = 2] = "Infinite", r[r.While = 3] = "While", r[r.Work = 4] = "Work";
        })(e = t.Type || (t.Type = {})), t.None = {
          type: 0
        }, t.Done = {
          type: 1
        }, t.Infinite = {
          type: 2
        };
        class n {
          constructor(s, o, a) {
            this.whilePromise = s, this.whileStart = o, this.whileDelay = a, this.type = 3;
          }
        }
        t.While = n;
        class i {
          constructor(s, o) {
            this.total = s, this.worked = o, this.type = 4;
          }
        }
        t.Work = i;
      })(DMe || (DMe = {})), RIl = class extends at {
        constructor(t, e) {
          super(), this.progressBar = t, this.scope = e, this.progressState = DMe.None, this.registerListeners();
        }
        registerListeners() {
          this._register(this.scope.onDidChangeActive(() => {
            this.scope.isActive ? this.onDidScopeActivate() : this.onDidScopeDeactivate();
          }));
        }
        onDidScopeActivate() {
          if (this.progressState.type !== DMe.Done.type) if (this.progressState.type === 3) {
            let t;
            if (this.progressState.whileDelay > 0) {
              const e = this.progressState.whileDelay - (Date.now() - this.progressState.whileStart);
              e > 0 && (t = e);
            }
            this.doShowWhile(t);
          } else this.progressState.type === 2 ? this.progressBar.infinite().show() : this.progressState.type === 4 && (this.progressState.total && this.progressBar.total(this.progressState.total).show(), this.progressState.worked && this.progressBar.worked(this.progressState.worked).show());
        }
        onDidScopeDeactivate() {
          this.progressBar.stop().hide();
        }
        show(t, e) {
          return typeof t == "boolean" ? this.progressState = DMe.Infinite : this.progressState = new DMe.Work(t, void 0), this.scope.isActive && (this.progressState.type === 2 ? this.progressBar.infinite().show(e) : this.progressState.type === 4 && typeof this.progressState.total == "number" && this.progressBar.total(this.progressState.total).show(e)), {
            total: n => {
              this.progressState = new DMe.Work(n, this.progressState.type === 4 ? this.progressState.worked : void 0), this.scope.isActive && this.progressBar.total(n);
            },
            worked: n => {
              !this.scope.isActive || this.progressBar.hasTotal() ? (this.progressState = new DMe.Work(this.progressState.type === 4 ? this.progressState.total : void 0, this.progressState.type === 4 && typeof this.progressState.worked == "number" ? this.progressState.worked + n : n), this.scope.isActive && this.progressBar.worked(n)) : (this.progressState = DMe.Infinite, this.progressBar.infinite().show());
            },
            done: () => {
              this.progressState = DMe.Done, this.scope.isActive && this.progressBar.stop().hide();
            }
          };
        }
        async showWhile(t, e) {
          this.progressState.type === 3 && (t = Promise.allSettled([t, this.progressState.whilePromise])), this.progressState = new DMe.While(t, e || 0, Date.now());
          try {
            this.doShowWhile(e), await t;
          } catch {} finally {
            (this.progressState.type !== 3 || this.progressState.whilePromise === t) && (this.progressState = DMe.None, this.scope.isActive && this.progressBar.stop().hide());
          }
        }
        doShowWhile(t) {
          this.scope.isActive && this.progressBar.infinite().show(t);
        }
      }, PIl = class extends at {
        constructor(t, e) {
          super(), this.scopeId = t, this._isActive = e, this._onDidChangeActive = this._register(new Ze()), this.onDidChangeActive = this._onDidChangeActive.event;
        }
        get isActive() {
          return this._isActive;
        }
        PUBLIC_BE_CAREFUL_onScopeOpened(t) {
          this.onScopeOpened(t);
        }
        PUBLIC_BE_CAREFUL_onScopeClosed(t) {
          this.onScopeClosed(t);
        }
        onScopeOpened(t) {
          t === this.scopeId && (this._isActive || (this._isActive = !0, this._onDidChangeActive.fire()));
        }
        onScopeClosed(t) {
          t === this.scopeId && this._isActive && (this._isActive = !1, this._onDidChangeActive.fire());
        }
      };
    }
  });
function G_s(t) {
  const e = as();
  return Kr(() => RJf(t.diff, e, t.style, t.minLines, t.maxLines));
}
var IJf,
  MIl,
  xJf,
  AJf,
  RJf,
  hw0 = L({
    "InputBoxDiffSelection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), SXt(), vs(), na(), _Re(), dw0(), IW(), sb(), VMi(), Vo(), kMn(), IJf = Ct("<div>"), MIl = Ct("<span>"), xJf = Ct("<div class=input-box-code-selection-collapse-toggle>"), AJf = Ct("<div class=input-box-code-selection><div>"), RJf = (t, e, n, i, r) => {
        const s = vt(() => i ?? 12),
          o = vt(() => r ?? 24),
          [a, l] = Yt(!0),
          c = Pbt(() => (() => {
            var w = IJf();
            return w.style.setProperty("width", "100%"), w.style.setProperty("height", "100%"), w.style.setProperty("box-sizing", "border-box"), w;
          })())(),
          d = e.instantiationService.createChild(new EW([Jte, new AIl(new yXt(c))])).createInstance(RZ, c, {
            ...W_s.getEditorOptions(e.configurationService),
            fontSize: (e.configurationService.getValue("editor.fontSize") ?? 12) * .8
          }, {
            originalEditor: {
              isSimpleWidget: !0
            },
            modifiedEditor: {
              isSimpleWidget: !0
            }
          });
        d.custom = !0, d.layout();
        let h = pEl(),
          p = pEl(),
          f = [],
          g = [];
        for (const w of t.diffs) {
          f.push(`--- a/${w.from}`), f.push(`+++ b/${w.to}`), g.push(`--- a/${w.from}`), g.push(`+++ b/${w.to}`);
          for (const T of w.chunks) {
            f.push(T.content), g.push(T.content);
            for (const I of T.lines) I[0] === "+" ? g.push(I) : (I[0] === "-" || g.push(I), f.push(I));
          }
        }
        const _ = Math.max(f.length, g.length),
          b = vt(() => _ > s()),
          y = e.languageService.createById("diff"),
          S = e.modelService.createModel(f.join(`
`), y, h, !0, !0, !0),
          k = e.modelService.createModel(g.join(`
`), y, p, !0, !0, !0);
        return d.setModel({
          original: S,
          modified: k
        }), tu(() => {
          let w = 0;
          const T = e.window.setInterval(() => {
            d.layout(), w++, w >= 100 && e.window.clearInterval(T);
          }, 10);
        }), jn(() => {
          !a() || !b() ? d.updateOptions({
            scrollbar: {
              vertical: "auto",
              verticalScrollbarSize: 10,
              horizontal: "auto",
              handleMouseWheel: !0,
              alwaysConsumeMouseWheel: !0,
              horizontalScrollbarSize: 10
            }
          }) : (d.updateOptions({
            scrollbar: {
              vertical: "hidden",
              verticalScrollbarSize: 0,
              horizontal: "hidden",
              handleMouseWheel: !1,
              alwaysConsumeMouseWheel: !1,
              horizontalScrollbarSize: 0
            }
          }), d.getModifiedEditor().setScrollTop(0), d.getModifiedEditor().setScrollLeft(0));
        }), Zn(() => {
          d.dispose(), S.dispose(), k.dispose(), c.remove();
        }), Ie(Bt, {
          get when() {
            return f.length > 0 || g.length > 0;
          },
          get children() {
            var w = AJf(),
              T = w.firstChild;
            return T.style.setProperty("white-space", "pre"), T.style.setProperty("padding", "0.5rem"), T.style.setProperty("padding-top", "0.25rem"), T.style.setProperty("padding-right", "0px"), T.style.setProperty("padding-left", "0.25rem"), je(T, c, null), je(T, Ie(Bt, {
              get when() {
                return b();
              },
              get children() {
                var I = xJf();
                return I.addEventListener("click", () => {
                  l(!a());
                }), je(I, Ie(o2, {
                  get children() {
                    return [Ie(Up, {
                      get when() {
                        return a();
                      },
                      get children() {
                        var A = MIl();
                        return Wn(() => Lr(A, ni.asClassName(yt.chevronDown))), A;
                      }
                    }), Ie(Up, {
                      get when() {
                        return !a();
                      },
                      get children() {
                        var A = MIl();
                        return Wn(() => Lr(A, ni.asClassName(yt.chevronUp))), A;
                      }
                    })];
                  }
                })), I;
              }
            }), null), Wn(I => {
              var A = {
                  position: "relative",
                  overflow: "hidden",
                  ...n
                },
                P = b() ? a() ? `${19 * s()}px` : `${19 * Math.min(_, o()) + 10}px` : `${19 * _ + 10}px`,
                M = a() ? "0rem" : "1rem";
              return I.e = Ka(w, A, I.e), P !== I.t && ((I.t = P) != null ? T.style.setProperty("height", P) : T.style.removeProperty("height")), M !== I.a && ((I.a = M) != null ? T.style.setProperty("padding-bottom", M) : T.style.removeProperty("padding-bottom")), I;
            }, {
              e: void 0,
              t: void 0,
              a: void 0
            }), w;
          }
        });
      };
    }
  });
function PJf(t) {
  const e = as(),
    [n, i] = Yt();
  return jn(() => {
    n() === void 0 && Ifh(e.aiService, e.reactiveStorageService, t.selection).then(r => {
      i(r);
    });
  }), Ie(Bt, {
    get when() {
      return Kr(() => !!(n() && n()?.doc))() && (n()?.doc?.pages?.length ?? 0) > 0;
    },
    get children() {
      return NIl(n(), e, t.minHeight, t.maxHeight);
    }
  });
}
var DIl,
  MJf,
  DJf,
  NIl,
  NJf = L({
    "InputBoxDocSelection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), BT(), Vo(), XD(), DIl = Ct("<span>"), MJf = Ct("<div><div class=input-box-code-selection-collapse-toggle>"), DJf = Ct("<a>"), NIl = (t, e, n, i) => {
        const [r, s] = Yt(!0);
        return (() => {
          var o = MJf(),
            a = o.firstChild;
          return o.style.setProperty("white-space", "pre"), je(o, Ie(gI, {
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
              return Ie(Nu, {
                get each() {
                  return t.doc?.pages;
                },
                children: l => (() => {
                  var c = DJf();
                  return c.addEventListener("click", () => {
                    e.openerService.open(l.url);
                  }), c.style.setProperty("color", "var(--vscode-textLink-foreground)"), c.style.setProperty("overflow", "hidden"), c.style.setProperty("text-overflow", "ellipsis"), c.style.setProperty("white-space", "nowrap"), c.style.setProperty("display", "block"), c.style.setProperty("width", "100%"), je(c, () => l.title), Wn(u => {
                    var d = l.url,
                      h = l.url;
                    return d !== u.e && So(c, "href", u.e = d), h !== u.t && So(c, "title", u.t = h), u;
                  }, {
                    e: void 0,
                    t: void 0
                  }), c;
                })()
              });
            }
          }), a), a.addEventListener("click", () => {
            s(!r());
          }), je(a, Ie(o2, {
            get children() {
              return [Ie(Up, {
                get when() {
                  return r();
                },
                get children() {
                  var l = DIl();
                  return Wn(() => Lr(l, ni.asClassName(yt.chevronDown))), l;
                }
              }), Ie(Up, {
                get when() {
                  return !r();
                },
                get children() {
                  var l = DIl();
                  return Wn(() => Lr(l, ni.asClassName(yt.chevronUp))), l;
                }
              })];
            }
          })), Wn(l => (l = r() ? `${n}px` : `${i}px`) != null ? o.style.setProperty("height", l) : o.style.removeProperty("height")), o;
        })();
      };
    }
  });
function pw0(t) {
  const e = as(),
    [n, i] = Yt();
  return jn(() => {
    (async () => {
      const r = t.selection;
      for (let s = 0; s < 3; s++) {
        let o;
        if (r.uri.scheme === "vscode-terminal" ? o = await Afh(e.terminalService, st.from(r.uri)) : o = await Efh(e.textModelService, r), o?.text.startsWith("```plaintext") && s !== 2) {
          await new Promise(a => setTimeout(a, 1e3));
          continue;
        }
        i(o);
        break;
      }
    })();
  }), Ie(Bt, {
    get when() {
      return n();
    },
    children: r => Ie(CIl, {
      get selection() {
        return r();
      },
      get style() {
        return t.style;
      },
      get minLines() {
        return t.minLines;
      },
      get maxLines() {
        return t.maxLines;
      }
    })
  });
}
var mw0 = L({
  "InputBoxFileSelection.js"() {
    "use strict";

    E(), ut(), _i(), Sn(), BT(), Vo(), EIl();
  }
});
function LJf(t) {
  const e = as(),
    [n, i] = Yt(!1),
    [r, s] = Yt(!0);
  let o;
  jn(() => {
    if (!t.image) {
      s(!1);
      return;
    }
    (async () => {
      try {
        if (!t.image) {
          s(!1);
          return;
        }
        const c = st.file(t.image.path),
          u = await e.fileService.exists(c);
        s(u);
      } catch {
        s(!1);
      }
    })();
  });
  const a = vt(() => {
    if (!t.image) return "";
    const l = st.file(t.image.path);
    return Gp.uriToBrowserUri(l).toString();
  });
  return Ie(Bt, {
    get when() {
      return t.image;
    },
    children: l => (() => {
      var c = FJf(),
        u = c.firstChild,
        d = u.firstChild,
        h = u.nextSibling,
        p = h.firstChild,
        f = p.firstChild;
      return u.style.setProperty("display", "flex"), d.style.setProperty("flex-grow", "1"), h.addEventListener("mouseout", () => {
        o = setTimeout(() => {
          i(!1);
        }, UJf);
      }), h.addEventListener("mouseover", () => {
        o && (clearTimeout(o), o = void 0), i(!0);
      }), h.style.setProperty("position", "relative"), h.style.setProperty("border-radius", "4px"), h.style.setProperty("overflow", "hidden"), je(h, Ie(Bt, {
        get when() {
          return n() && t.removeImage;
        },
        get children() {
          var g = OJf();
          return g.addEventListener("click", _ => {
            _.stopPropagation(), t.removeImage?.();
          }), g.style.setProperty("position", "absolute"), g.style.setProperty("top", "0.25rem"), g.style.setProperty("right", "0.25rem"), g.style.setProperty("font-size", "1em"), g.style.setProperty("z-index", "1"), g.style.setProperty("background", "var(--vscode-editorWidget-border)"), g.style.setProperty("border-radius", "3px"), g.style.setProperty("cursor", "pointer"), Wn(() => Lr(g, ni.asClassName(BJf))), g;
        }
      }), p), p.style.setProperty("width", "100%"), p.style.setProperty("height", "100%"), p.style.setProperty("display", "flex"), p.style.setProperty("align-items", "center"), f.style.setProperty("max-width", "100%"), f.style.setProperty("max-height", "200px"), Wn(g => {
        var _ = {
            margin: "0.5rem",
            ...t.style
          },
          b = r() ? `${a()}?t=${l().loadedAt}` : "";
        return g.e = Ka(c, _, g.e), b !== g.t && So(f, "src", g.t = b), g;
      }, {
        e: void 0,
        t: void 0
      }), c;
    })()
  });
}
var OJf,
  FJf,
  BJf,
  UJf,
  jJf = L({
    "InputBoxImage.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), Yi(), na(), Sn(), v_(), Vo(), OJf = Ct("<span>"), FJf = Ct('<div><div><div></div></div><div class=input-box-code-selection><div><img alt="Image not found">'), BJf = Xa("chatinputbox-remove-selection", yt.x, "Icon for removing a selection in the input box in AI chat."), UJf = 20;
    }
  });
function fw0(t, e) {
  return Math.round(t.left) >= Math.round(e.left);
}
function LIl(t) {
  const {
      children: e,
      style: n,
      outerContainerStyle: i,
      class: r,
      forceGap: s,
      noTransition: o,
      forceRerender: a,
      ...l
    } = t,
    [c, u] = Yt([]);
  let d, h;
  const p = [],
    f = new cbt(),
    _ = al()?.ResizeObserver,
    b = () => {
      if (!d) return;
      const y = d.getBoundingClientRect();
      f.queue(async () => {
        const S = [];
        let k = !1;
        for (let w = 0; w < p.length; w++) {
          const T = p[w];
          if (T) {
            const I = T.getBoundingClientRect(),
              A = fw0(I, y),
              P = (k || A) && I.width > 0;
            S.push(P), P && (k = !0);
          } else S.push(!1);
        }
        u(S);
      });
    };
  return jn(() => {
    if (!d) return;
    const y = new _(() => {
      requestAnimationFrame(() => b());
    });
    y.observe(d), b(), Zn(() => {
      y.disconnect();
    });
  }), jn(() => {
    if (!h) return;
    const y = new _(() => {
      requestAnimationFrame(() => b());
    });
    y.observe(h), Zn(() => {
      y.disconnect();
    });
  }), jn(q_(() => a, () => {
    b();
  })), (() => {
    var y = $Jf(),
      S = y.firstChild,
      k = d;
    typeof k == "function" ? td(k, y) : d = y;
    var w = h;
    return typeof w == "function" ? td(w, S) : h = S, Sbe(S, p1({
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
    }, l, {
      class: r
    }), !1, !0), je(S, Ie(Nu, {
      get each() {
        return Array.isArray(e) ? e : [e];
      },
      children: (T, I) => (() => {
        var A = HJf();
        return td(P => {
          P && (p[I()] = P);
        }, A), A.style.setProperty("flex-shrink", "0"), A.style.setProperty("height", "100%"), (o ? "none" : "opacity 0.1s ease-in-out") != null ? A.style.setProperty("transition", o ? "none" : "opacity 0.1s ease-in-out") : A.style.removeProperty("transition"), je(A, T), Wn(P => {
          var M = c()[I()] ? 1 : 0,
            N = c()[I()] ? "auto" : "none",
            O = c()[I()] && s ? `${s}px` : void 0;
          return M !== P.e && ((P.e = M) != null ? A.style.setProperty("opacity", M) : A.style.removeProperty("opacity")), N !== P.t && ((P.t = N) != null ? A.style.setProperty("pointer-events", N) : A.style.removeProperty("pointer-events")), O !== P.a && ((P.a = O) != null ? A.style.setProperty("margin-left", O) : A.style.removeProperty("margin-left")), P;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), A;
      })()
    })), Wn(T => Ka(y, {
      overflow: "hidden",
      display: "flex",
      "justify-content": "flex-end",
      "align-items": "center",
      position: "relative",
      ...i
    }, T)), y;
  })();
}