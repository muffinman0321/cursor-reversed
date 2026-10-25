var f8e = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._instantiationService = n, this._reactiveStorageService = i, this.cppService = r, this._additionalWidgetStore = this._register(new Pt()), this.deactivated = !1, this._isMouseDown = !1, this.currentlyDisplayingSuggestion = !1, this.changesSinceLastUpdate = !1, this._editor = t, this._register(this._editor.onDidChangeModel(() => {
      this.update();
    })), this._register(this._editor.onDidChangeModelLanguage(() => this.update())), this._register(this._editor.onDidChangeCursorPosition(() => this.update())), this._register(this._editor.onMouseDown(() => {
      this._isMouseDown = !0, this.update();
    })), this._register(this._editor.onMouseUp(() => {
      this._isMouseDown = !1, this.update();
    })), this._widget = new A1(() => this._register(n.createInstance(lzs, this._editor))), this._additionalWidgets = [], this._register(e.onDidChangeContext(s => {
      s.affectsSome(new Set([ui.hasActivelyGeneratingDiff.key])) && ui.hasActivelyGeneratingDiff.getValue(e);
    })), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.hideChatEditTooltip],
      onChange: () => {
        this.update();
      }
    }), this._register(this.cppService.suggestion.event(() => {
      this.refreshAdditionalWidgets(), this.update();
    })), this._register(this.cppService.additionalSuggestion.event(() => {
      this.refreshAdditionalWidgets(), this.update();
    })), this.refreshAdditionalWidgets(), this.update();
  }
  static get(t) {
    return t.getContribution(f8e.ID);
  }
  get cppPeekView() {
    return this._cppPeekView;
  }
  set cppPeekView(t) {
    (this._cppPeekView || !t) && this.disposeCppPeekView(), this._cppPeekView = t;
  }
  disposeCppPeekView() {
    this._cppPeekView && (this._cppPeekView.dispose(), this._cppPeekView = void 0);
  }
  shouldShowHoverAt(t) {
    const e = this._editor.getModel();
    return e ? this._widget.value.ghostTextDecorations.some(n => {
      const i = e.getDecorationRange(n);
      return i && i.intersectRanges(t);
    }) : !1;
  }
  refreshAdditionalWidgets() {
    this._additionalWidgetStore.clear(), this._additionalWidgets = [];
    for (const t of this.cppService.additionalSuggestion.value ?? []) {
      const e = new A1(() => {
        const n = this._additionalWidgetStore.add(this._instantiationService.createInstance(lzs, this._editor));
        return this._additionalWidgetStore.add(n.onClick(i => {})), n;
      });
      this._additionalWidgets.push(e), e.value.update(t, {
        avoidEditorWideRemovals: t !== void 0,
        forceDiffBox: !0
      });
    }
  }
  update() {
    const t = this.cppService.suggestion.value;
    if (this.currentlyDisplayingSuggestion) return;
    const e = this._editor.getPosition();
    if (e !== null && t !== void 0 && t.source !== YI.CursorPrediction) {
      const n = this._editor.getModel()?.getDecorationRange(t.decorationId);
      if (n == null) return;
      (e.lineNumber < t.startingSuggestionRange.startLineNumber || e.lineNumber > n.endLineNumber) && console.log("[Cpp] Bad Case: Cursor is not in the range of the suggestion (not skipping)");
    }
    this.currentlyDisplayingSuggestion = !0;
    try {
      this._widget.value.update(t, {
        changesSinceLastUpdate: this.changesSinceLastUpdate,
        ignoreFocusCheck: t?.ignoreFocusCheck
      });
    } catch (n) {
      console.error("[Cpp] Error updating ghost text", n);
    } finally {
      this.currentlyDisplayingSuggestion = !1, t !== void 0 && (this.changesSinceLastUpdate = !1);
    }
    if (this._additionalWidgets.length > 0) {
      let n;
      if (t !== void 0) {
        const i = this._editor.getModel()?.getDecorationRange(t.decorationId) ?? void 0;
        i && (n = new zt(Math.max(i.startLineNumber - 2, 1), i.startColumn, Math.min(i.endLineNumber + 2, this._editor.getModel()?.getLineCount() ?? 1), i.endColumn));
      }
      for (let i = this._additionalWidgets.length - 1; i >= 0; i--) {
        const r = this.cppService.additionalSuggestion.value?.[i];
        (() => {
          if (n !== void 0 && r !== void 0) {
            const o = this._editor.getModel()?.getDecorationRange(r.decorationId);
            return !o || !n || !n.intersectRanges(o);
          }
          return !0;
        })() ? this._additionalWidgets[i].value.updatePosition(r) : (this._additionalWidgets[i].value.dispose(), this._additionalWidgets.splice(i, 1));
      }
    }
  }
  updatePositions() {
    for (let t = 0; t < this._additionalWidgets.length; t++) this._additionalWidgets[t].value.updatePosition(this.cppService.additionalSuggestion.value?.[t]);
  }
  setChangesSinceLastUpdate(t) {
    this.changesSinceLastUpdate = t;
  }
};
f8e.ID = "editor.contrib.ghosttextController", f8e = Ae([F(1, Dr), F(2, _n), F(3, ia), F(4, p$)], f8e), nv(f8e.ID, f8e, 3), E(), Fd(), E(), Ve(), E(), qn(), Ve(), Xn(), lf(), ba(), ds();
var HbE = 1e4,
  WbE = 600 * 1e3,
  GbE = 1e3;
function Fpb(t, e, n, i) {
  const r = new Pt(),
    s = () => {
      r.dispose(), i();
    };
  let o = !1;
  const a = gr(e, wi("div.tooltipTopOuter"));
  a.style.display = "flex", a.style.alignItems = "center", a.style.padding = "8px 12px", a.style.backgroundColor = "var(--vscode-sideBar-background)", a.style.borderRadius = "6px", a.style.width = "280px", a.style.justifyContent = "space-between", a.style.boxShadow = "rgba(0, 0, 0, 0.22) 0px 0px 8px 2px", a.style.transition = "transform 0.1s ease, opacity 0.5s ease-out", a.style.gap = "8px", a.style.fontSize = "0.9em", a.style.marginTop = "12px", a.style.paddingRight = "4px", a.style.opacity = "0", $l(() => {
    a.style.opacity = "1";
  }, 10, r);
  let l = !0;
  a.onmouseover = () => {
    l = !1;
  }, a.onmouseleave = () => {
    l = !0;
  }, r.add(ont(Qr(e), () => {
    l && a.animate([{
      transform: "scale(1)"
    }, {
      transform: "scale(1.03)"
    }, {
      transform: "scale(1)"
    }], {
      duration: 800,
      iterations: 1,
      easing: "ease-in-out"
    });
  }, HbE));
  const c = gr(a, wi("div.tooltipOuter"));
  c.style.display = "flex", c.style.opacity = "100%", c.style.justifyContent = "center", c.style.flexDirection = "column", c.style.gap = "2px";
  const u = gr(c, wi("div.tooltipInner")),
    d = gr(u, wi("div.codicon.codicon-lightbulb"));
  u.textContent = t.header, u.style.fontWeight = "500", u.style.fontSize = "1.1em";
  const h = gr(c, wi("div.tooltipInner"));
  h.textContent = t.subheader, h.style.opacity = "60%";
  const p = gr(c, wi("div"));
  p.style.display = "flex", p.style.justifyContent = "flex-end";
  const f = gr(a, wi("div.tooltipInner"));
  return f.style.color = "var(--vscode-editor-foreground)", f.style.padding = "4px", f.style.cursor = "pointer", f.style.transition = "color 0.3s ease", f.className = "codicon codicon-chevron-right", f.style.transition = "transform 0.1s ease", f.onmouseover = () => {
    f.style.transform = "translateX(4px)";
  }, f.onmouseleave = () => {
    f.style.transform = "translateX(0)";
  }, a.onclick = () => {
    o || (o = !0, n.executeCommand(KFo, {
      tooltipName: t.name
    }), e.style.transition = "transform 0.75s", e.style.transform = "translateX(400%)", r.add(si(e, "transitionend", g => {
      g.target === e && g.propertyName === "transform" && $l(() => s(), GbE, r);
    })));
  }, $l(() => s(), WbE, r), r;
}
var x9c = class extends at {
  constructor(t, e, n, i) {
    super(), this._editor = t, this.tooltipInfo = e, this._codeEditorService = n, this._commandService = i, this.disposed = !1, this.allowEditorOverflow = !0, this.editor = t, this._domNode = wi("div.tooltipEditorUiWidget"), this._register(Fpb(e, this._domNode, this._commandService, () => this.dispose())), this.editor.addOverlayWidget(this), this._editor.layoutOverlayWidget(this);
  }
  getPosition() {
    return {
      preference: 0
    };
  }
  dispose() {
    this.disposed || (super.dispose(), this.editor.removeOverlayWidget(this), this._domNode.remove(), this.disposed = !0);
  }
  getId() {
    return "tooltip.editorUiWidget";
  }
  getDomNode() {
    return this._domNode;
  }
  updateEditor(t) {
    this.editor = t;
    const e = this.editor.getOptions();
    e.get(63) || e.get(96) ? this._domNode.style.display = "none" : this._domNode.style.display = "block";
  }
};
x9c = Ae([F(2, Xu), F(3, sr)], x9c), ds(), kt();
var qbE = !1,
  zbE = !1,
  Brn = class extends at {
    constructor(t, e, n) {
      super(), this._instantiationService = e, this._commandService = n, this._editor = t, qbE && this.show("editor", "editor.cmdk", "Inline edits (\u2318 + K)", "Select code and use \u2318 + K to edit it in-place instead of using chat"), zbE && this.show("terminal", "terminal.cmdk", "Inline edits (\u2318 + K)", "Select code and use \u2318 + K to edit it in-place instead of using chat");
    }
    static get(t) {
      return t.getContribution(Brn.ID);
    }
    show(t, e, n, i) {
      t === "terminal" ? this._commandService.executeCommand("workbench.action.terminal.addTooltip", {
        tooltipInfo: {
          header: n,
          subheader: i,
          name: e
        }
      }) : t === "editor" && this._register(this._instantiationService.createInstance(x9c, this._editor, {
        header: n,
        subheader: i,
        name: e
      }));
    }
  };
Brn.ID = "editor.contrib.tooltipUiController", Brn = Ae([F(1, _n), F(2, sr)], Brn), ba(), ss(), lf(), Ht(class extends ln {
  constructor() {
    super({
      id: VFo,
      title: {
        value: "Show Tooltip",
        original: "Show Tooltip"
      },
      f1: !1
    });
  }
  async run(e, n) {
    const {
        location: i,
        name: r,
        header: s,
        subheader: o
      } = n,
      l = e.get(Xu).getActiveCodeEditor();
    l && Brn.get(l)?.show(i, r, s, o);
  }
}), nv(Brn.ID, Brn, 3), E(), IMi(), E(), x_s(), ba(), Ve(), Fd(), lf(), yPe(), U4(), hf(), E(), qn(), Ve(), n_s(), lf(), hf(), ds(), Vi(), kt(), nu(), Fae(), Zxr(), $o(), E(), ut(), nx(), YIt(), E(), ut(), ut(), ut(), Ri(), Rr(), Sn(), dB(), Vo(), Llt(), CVe();
var VbE = Ct("<div>");
function Bpb(t) {
  const e = !vr;
  return [{
    id: "edit_selection",
    label: "Edit Selection",
    shortcut: "\u23CE"
  }, {
    id: "quick_question",
    label: "Quick Question",
    shortcut: `${e ? "Alt+" : "\u2325"}\u23CE`
  }, {
    id: "send_to_chat",
    label: "Send to Chat",
    shortcut: t ?? `${e ? "Ctrl+" : "\u2318"}L`
  }];
}
var KbE = (t, e, n, i, r) => {
    const s = n.workspaceContextService;
    let o = "";
    if (s) {
      const c = st.revive(t.uri),
        u = s.getWorkspaceFolder(c);
      u && (o = hD(u.uri, c) ?? "");
    }
    const a = n.workspaceContextService.resolveRelativePath(o),
      l = () => {
        n.openerService.open(a, {
          openToSide: !1,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: pO.USER
          },
          fromUserGesture: !0
        });
      };
    return {
      title: Ta(a),
      subTitle: o,
      icon: (() => {
        var c = VbE();
        return c.style.setProperty("padding-left", "2px"), je(c, Ie(AMe, {
          get fileName() {
            return a.fsPath;
          },
          get workspaceContextService() {
            return n.workspaceContextService;
          },
          get modelService() {
            return n.modelService;
          },
          get languageService() {
            return n.languageService;
          }
        })), c;
      })(),
      onRemove: i !== void 0 ? () => {
        i(e());
      } : void 0,
      onTitleClick() {
        l();
      },
      ...(r || {})
    };
  },
  Upb = t => {
    let e;
    return t ? e = t.activeEditorPane : e = as().editorService.activeEditorPane, e === void 0 ? !1 : !!WYt(e);
  },
  jpb = t => {
    const e = t.activeEditorPane;
    if (e === void 0) return;
    const n = WYt(e);
    if (n === void 0) return;
    const i = n.getActiveCell();
    i !== void 0 && n.executeNotebookCells([i]);
  },
  YbE = {
    edit_selection: "Edit selected code",
    quick_question: "Ask quick question",
    send_to_chat: "Send to chat"
  };
function SjR(t) {
  return t;
}
E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), n_s(), E(), ut(), ut(), ut(), ut(), _i(), fo(), Rr(), Vo(), XD();
var XbE = Ct("<div>Context shown to model"),
  $pb = Ct("<div>"),
  QbE = Ct("<div><span></span><br><br>"),
  ZbE = Ct("<div>NONE<br>");
function JbE(t) {
  const e = as(),
    n = vt(() => t.contextSessionUuid ? e.aiContextSessionService.getReactiveReadonlyContextSession(t.contextSessionUuid) : null),
    [i, r] = Yt({});
  return jn(() => {
    (async () => {
      const o = n();
      if (!o) return;
      const a = {};
      for (const l of o.intents) {
        if (l.intent.intent.case !== "codeSelection" && l.intent.intent.case !== "file") continue;
        const c = l.intent.intent,
          u = e.workspaceContextService.resolveRelativePath(c.value.relativeWorkspacePath),
          d = await e.textModelService.createModelReference(u);
        let h;
        if (c.case === "file") h = d.object.textEditorModel;else {
          const y = d.object.textEditorModel.getLanguageId(),
            S = e.languageService.createById(y);
          h = e.modelService.createModel(c.value.text.split(`
`).slice(1, -1).join(`
`), S, void 0, !1, !0, !0);
        }
        const f = new Al().token,
          _ = (await e.outlineService.getOrCreate(h, f)).getTopLevelSymbols();
        let b;
        c.case === "file" ? b = `@${Ta(u)}` : b = `@${_[0].name}`, a[b] = [];
        for (const y of l.items.filter(S => S.status?.shownToTheModel === !0)) {
          const S = y.item.item.value;
          _.forEach(k => {
            S.chunkContents.includes(k.name) && !a[b].includes(k.name) && a[b].push(k.name);
          });
        }
        c.case !== "file" && h.dispose(), d.dispose();
      }
      r(a);
    })().catch(o => console.error(o));
  }), Ie(gI, {
    get style() {
      return {
        width: "400px",
        "background-color": "var(--vscode-editor-background)",
        border: "1px solid var(--vscode-commandCenter-activeBorder)",
        position: "absolute",
        left: `${t.leftOffset + 15}px`,
        bottom: `${t.contentHeight + 40}px`,
        "z-index": 1000002,
        height: `${Object.entries(i()).length * 40 + Object.entries(i()).flatMap(s => s[1]).length * 25 + 40}px`,
        "max-height": `${t.containerHeight - 100}px`,
        "min-height": "300px"
      };
    },
    get children() {
      return [(() => {
        var s = XbE();
        return s.style.setProperty("width", "392px"), s.style.setProperty("padding", "2px 4px 2px 4px"), s.style.setProperty("border-bottom", "1px solid var(--vscode-commandCenter-activeBorder)"), s.style.setProperty("font-size", "0.8em"), s;
      })(), (() => {
        var s = $pb();
        return s.style.setProperty("padding", "8px"), je(s, Ie(Nu, {
          get each() {
            return Object.entries(i());
          },
          children: ([o, a]) => (() => {
            var l = QbE(),
              c = l.firstChild,
              u = c.nextSibling,
              d = u.nextSibling;
            return c.style.setProperty("padding", "2px"), c.style.setProperty("padding-left", "4px"), c.style.setProperty("padding-right", "4px"), c.style.setProperty("border-radius", "4px"), c.style.setProperty("background-color", "rgba(24, 119, 232, 0.2)"), je(c, o), je(l, Ie(Nu, {
              each: a,
              children: h => (() => {
                var p = $pb();
                return je(p, h), p;
              })()
            }), d), je(l, (() => {
              var h = Kr(() => a.length === 0);
              return () => h() && ZbE();
            })(), d), l;
          })()
        })), s;
      })()];
    }
  });
}
E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), na(), Bg(), Vo(), W1(), BF(), YQf(), ITe(), o_(), P_s(), E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), o_(), Hm(), Vo(), P_s();
var eyE = Ct("<div><span>Slow request<span></span><span>(<!>)</span><span>Skip the wait.</span></span><span>"),
  czs = Ct("<span>here"),
  tyE = Ct("<div><div><span>"),
  nyE = Ct("<div>"),
  iyE = Ct('<div><span class="make-shine text-[12px]">'),
  Hpb = Ct("<span>"),
  ryE = Ct("<span>fast requests"),
  A9c = ys(!1),
  syE = t => {
    const e = as(),
      n = e.cursorAuthenticationService.membershipType(),
      i = vt(() => !(t.hideDotsLoading ?? !1)),
      r = Hp();
    r.set(A9c, !1);
    const s = ja(r, A9c),
      o = p => {
        r.set(A9c, p);
      },
      a = vt(() => t.queueGeneration?.queuePositionResponse),
      l = vt(() => a() !== void 0 && (a()?.position !== -1 || a()?.secondsLeftToWait !== void 0 || a()?.newQueuePosition !== void 0)),
      c = vt(() => a() !== void 0);
    jn(() => {
      const p = c();
      Wpb(e).then(({
        usageBasedPremiumRequestsEnabled: f,
        isUsagePricingEnabled: g
      }) => {
        o(f), e.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", {
          isUsagePricingEnabled: g
        });
      }).catch(f => {
        console.error(f);
      });
    });
    const u = () => {
        t.setIsUpsellFastRequestsShowing(!1), t.setIsUpsellingUsageBasedPricing?.(!1), t.setIsUpsellingHardLimit?.(!1);
      },
      d = () => {
        t.setIsUpsellingUsageBasedPricing?.(!0);
      },
      h = async () => {
        t.setIsUpsellingHardLimit?.(!0);
      };
    return (() => {
      var p = nyE();
      return p.style.setProperty("color", "var(--vscode-input-foreground)"), p.style.setProperty("margin-left", "4px"), je(p, Ie(Bt, {
        get when() {
          return l();
        },
        get fallback() {
          return Ie(Bt, {
            get when() {
              return i() && t.isLoading;
            },
            fallback: [],
            get children() {
              var f = iyE(),
                g = f.firstChild;
              return f.style.setProperty("color", "var(--cursor-text-secondary)"), f.style.setProperty("display", "inline-flex"), f.style.setProperty("align-items", "center"), f.style.setProperty("gap", "6px"), je(f, Ie(XEl, {}), g), je(g, Ie(Bt, {
                get when() {
                  return t.statusMessages?.at(0);
                },
                children: _ => (() => {
                  var b = Hpb();
                  return b.style.setProperty("font-size", "10px"), je(b, _), b;
                })()
              })), f;
            }
          });
        },
        get children() {
          return Ie(o2, {
            get children() {
              return [Ie(Up, {
                get when() {
                  return a()?.secondsLeftToWait !== void 0 || a()?.newQueuePosition !== void 0;
                },
                get children() {
                  var f = eyE(),
                    g = f.firstChild,
                    _ = g.firstChild,
                    b = _.nextSibling,
                    y = b.nextSibling,
                    S = y.firstChild,
                    k = S.nextSibling,
                    w = k.nextSibling,
                    T = y.nextSibling;
                  return f.style.setProperty("display", "flex"), f.style.setProperty("flex-direction", "column"), f.style.setProperty("opacity", "0.5"), b.style.setProperty("width", "15px"), b.style.setProperty("display", "inline-block"), je(b, Ie(oct, {
                    show: !0
                  })), y.style.setProperty("display", "inline-block"), je(y, () => a()?.secondsLeftToWait ?? a()?.newQueuePosition, k), T.addEventListener("click", () => {
                    e.uiOverlayService.showUsageBasedPricingModal(a()?.usageEventDetails ?? "justshow");
                  }), T.style.setProperty("display", "inline"), T.style.setProperty("cursor", "pointer"), Wn(I => (I = `${String(a()?.secondsLeftToWait ?? a()?.newQueuePosition).length * 10 + 10}px`) != null ? y.style.setProperty("width", I) : y.style.removeProperty("width")), f;
                }
              }), Ie(Up, {
                when: !0,
                get children() {
                  var f = tyE(),
                    g = f.firstChild,
                    _ = g.firstChild;
                  return f.style.setProperty("display", "flex"), f.style.setProperty("flex-direction", "row"), f.style.setProperty("align-items", "center"), f.style.setProperty("gap", "0.25rem"), f.style.setProperty("opacity", "0.5"), je(_, Ie(Bt, {
                    get when() {
                      return Kr(() => !!a()?.modelForSlowPoolNudgeData)() && !ayE(e, a()?.modelForSlowPoolNudgeData?.model);
                    },
                    get children() {
                      return [Kr(() => oyE(e, a()?.modelForSlowPoolNudgeData, u, t.queueGeneration?.rerunQuery)), " "];
                    }
                  }), null), je(_, Ie(Bt, {
                    get when() {
                      return n === Ur.PRO || n === Ur.PRO_PLUS || n === Ur.ULTRA;
                    },
                    get fallback() {
                      return Ie(Bt, {
                        get when() {
                          return n === Ur.ENTERPRISE;
                        },
                        get fallback() {
                          return ["upgrade", " ", (() => {
                            var b = czs();
                            return xM(b, "click", e.cursorAuthenticationService.settings), b.style.setProperty("display", "inline"), b.style.setProperty("cursor", "pointer"), b;
                          })(), " "];
                        },
                        get children() {
                          return Ie(Bt, {
                            get when() {
                              return s();
                            },
                            get fallback() {
                              return ["add fast requests", " ", (() => {
                                var b = czs();
                                return xM(b, "click", e.cursorAuthenticationService.settings), b.style.setProperty("display", "inline"), b.style.setProperty("cursor", "pointer"), b;
                              })(), "."];
                            },
                            get children() {
                              return ["get fast access", " ", (() => {
                                var b = czs();
                                return b.addEventListener("click", d), b.style.setProperty("display", "inline"), b.style.setProperty("cursor", "pointer"), b;
                              })()];
                            }
                          });
                        }
                      });
                    },
                    get children() {
                      return Ie(Bt, {
                        get when() {
                          return s();
                        },
                        get fallback() {
                          return ["add", " ", (() => {
                            var b = ryE();
                            return b.addEventListener("click", () => {
                              t.setIsUpsellFastRequestsShowing(!0);
                            }), b.style.setProperty("display", "inline"), b.style.setProperty("cursor", "pointer"), b;
                          })(), "."];
                        },
                        get children() {
                          return ["get fast access", " ", (() => {
                            var b = czs();
                            return b.addEventListener("click", () => {
                              e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.isUsagePricingEnabled ? (uzs(e), h()) : d();
                            }), b.style.setProperty("display", "inline"), b.style.setProperty("cursor", "pointer"), b;
                          })()];
                        }
                      });
                    }
                  }), null), je(g, Ie(oct, {
                    show: !0
                  }), null), f;
                }
              })];
            }
          });
        }
      })), p;
    })();
  };
function oyE(t, e, n, i) {
  const r = e.message,
    s = e.model,
    o = r.split("<model-name>"),
    a = [];
  return o.forEach((l, c) => {
    a.push(l), c < o.length - 1 && a.push((() => {
      var u = Hpb();
      return u.addEventListener("click", () => lyE(t, s, n, i)), u.style.setProperty("cursor", "pointer"), u.style.setProperty("display", "inline"), je(u, s === "default" ? "Auto" : s), u;
    })());
  }), a.filter(l => l !== "");
}
function ayE(t, e) {
  return t.modelConfigService.getModelConfig("composer").modelName === e;
}
function lyE(t, e, n, i) {
  t.modelConfigService.setModelConfig("composer", {
    modelName: e,
    maxMode: !1
  }), i?.(), n();
}
var cyE = async t => {
    const {
      isUsagePricingEnabled: e
    } = await Wpb(t);
    t.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", {
      isUsagePricingEnabled: e
    });
  },
  Wpb = async t => {
    try {
      const e = await t.cursorAuthenticationService.dashboardClient(),
        n = t.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [],
        i = await e.getUsageBasedPremiumRequests({
          teamId: n?.at(0)
        });
      return await uzs(t), {
        usageBasedPremiumRequestsEnabled: !0,
        isUsagePricingEnabled: i.usageBasedPremiumRequests
      };
    } catch {
      return {
        usageBasedPremiumRequestsEnabled: !1,
        isUsagePricingEnabled: !1
      };
    }
  },
  uzs = async t => {
    const e = await t.cursorAuthenticationService.dashboardClient(),
      n = t.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [],
      i = await e.getHardLimit({
        teamId: n?.at(0)
      });
    return t.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", {
      usageHardLimit: i.hardLimit
    }), i.hardLimit;
  };
E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), E(), Mu(), hr(), E(), hr();
var Gpb = x.makeEnum("aiserver.v1.UnifyEligibilityReason", [{
    no: 0,
    name: "UNIFY_ELIGIBILITY_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_ELIGIBILITY_REASON_BLOCKLISTED",
    localName: "BLOCKLISTED"
  }, {
    no: 2,
    name: "UNIFY_ELIGIBILITY_REASON_ENTERPRISE",
    localName: "ENTERPRISE"
  }, {
    no: 3,
    name: "UNIFY_ELIGIBILITY_REASON_REQUEST_BASED_PRICING",
    localName: "REQUEST_BASED_PRICING"
  }, {
    no: 4,
    name: "UNIFY_ELIGIBILITY_REASON_OUTSTANDING_INVOICE",
    localName: "OUTSTANDING_INVOICE"
  }, {
    no: 5,
    name: "UNIFY_ELIGIBILITY_REASON_STRIPE_CREDIT_BALANCE",
    localName: "STRIPE_CREDIT_BALANCE"
  }, {
    no: 7,
    name: "UNIFY_ELIGIBILITY_REASON_UNSAFE_SUBSCRIPTION_STATUS",
    localName: "UNSAFE_SUBSCRIPTION_STATUS"
  }, {
    no: 8,
    name: "UNIFY_ELIGIBILITY_REASON_ALIPAY_PAYMENT_METHOD",
    localName: "ALIPAY_PAYMENT_METHOD"
  }]),
  uyE = x.makeEnum("aiserver.v1.UnifyPendingMergeState", [{
    no: 0,
    name: "UNIFY_PENDING_MERGE_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_PENDING_MERGE_STATE_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "UNIFY_PENDING_MERGE_STATE_DELAYED",
    localName: "DELAYED"
  }]),
  dyE = x.makeMessageType("aiserver.v1.IndividualUnifyEligibilitySubject", []),
  qpb = x.makeMessageType("aiserver.v1.GetUnifyEligibilityRequest", () => [{
    no: 1,
    name: "individual",
    kind: "message",
    T: dyE,
    oneof: "subject"
  }, {
    no: 2,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5,
    oneof: "subject"
  }]),
  zpb = x.makeMessageType("aiserver.v1.GetUnifyEligibilityResponse", () => [{
    no: 1,
    name: "eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: x.getEnumType(Gpb)
  }, {
    no: 3,
    name: "user_facing_message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reasons",
    kind: "enum",
    T: x.getEnumType(Gpb),
    repeated: !0
  }, {
    no: 5,
    name: "can_opt_in_to_new_pricing",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "outstanding_invoice_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "pending_merge",
    kind: "message",
    T: hyE,
    opt: !0
  }]),
  hyE = x.makeMessageType("aiserver.v1.UnifyPendingMerge", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: x.getEnumType(uyE)
  }]);
E(), hr();
var pyE = x.makeMessageType("aiserver.v1.SubjectScore", () => [{
    no: 1,
    name: "subject_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "sample_count",
    kind: "scalar",
    T: 1
  }]),
  myE = x.makeMessageType("aiserver.v1.ProjectionScoreSet", () => [{
    no: 1,
    name: "source_watermark_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "generated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "scores",
    kind: "message",
    T: pyE,
    repeated: !0
  }]),
  Vpb = x.makeMessageType("aiserver.v1.GetProjectionSnapshotRequest", () => [{
    no: 1,
    name: "policy_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "known_snapshot_version",
    kind: "scalar",
    T: 4
  }]),
  fyE = x.makeMessageType("aiserver.v1.GetProjectionSnapshotResponse", () => [{
    no: 1,
    name: "policy_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "policy_version",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "snapshot_version",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "team",
    kind: "message",
    T: myE
  }, {
    no: 5,
    name: "not_modified",
    kind: "scalar",
    T: 8
  }]);
E(), hr();
var gyE = x.makeMessageType("aiserver.v1.ListRepoLearnedRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  vyE = x.makeMessageType("aiserver.v1.ListRepoLearnedRulesResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: _yE,
    repeated: !0
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "hidden_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "live",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "can_edit",
    kind: "scalar",
    T: 8
  }]),
  _yE = x.makeMessageType("aiserver.v1.RepoLearnedRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "git_remote_origin",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "applies_when",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "item_class",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "importance",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "would_promote_at",
    kind: "message",
    T: Fs
  }, {
    no: 13,
    name: "archived_at",
    kind: "message",
    T: Fs
  }, {
    no: 14,
    name: "archived_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "created_at",
    kind: "message",
    T: Fs
  }, {
    no: 16,
    name: "updated_at",
    kind: "message",
    T: Fs
  }, {
    no: 17,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  byE = x.makeMessageType("aiserver.v1.RemoveRepoLearnedRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  yyE = x.makeMessageType("aiserver.v1.RemoveRepoLearnedRuleResponse", []);
E(), hr();