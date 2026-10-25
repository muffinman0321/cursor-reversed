function Cct(t) {
  const e = as(),
    n = Hp(),
    [i, r] = Yt(n.get(bDn));
  let s;
  Zn(() => {
    s && (clearTimeout(s), s = void 0);
  }), Zn(n.sub(bDn, () => r(n.get(bDn))));
  const {
      title: o,
      retryable: a,
      showRequestId: l,
      detail: c,
      buttons: u,
      children: d,
      allowCommandLinksPotentiallyUnsafe: h
    } = hRl({
      error: () => t.error,
      connectCode: () => t.connectCode
    }),
    p = vt(() => t.error?.error === ko.CONVERSATION_TOO_LONG);
  return (() => {
    var f = Zsg(),
      g = f.firstChild,
      _ = g.firstChild,
      b = g.nextSibling,
      y = b.firstChild,
      S = b.nextSibling;
    return f.style.setProperty("padding", "4px 4px"), g.style.setProperty("display", "flex"), g.style.setProperty("flex-direction", "row"), g.style.setProperty("align-items", "center"), g.style.setProperty("flex-wrap", "wrap"), g.style.setProperty("gap", "4px"), je(g, Ie(Bt, {
      get when() {
        return o();
      },
      get children() {
        var k = Ysg(),
          w = k.firstChild;
        return k.style.setProperty("display", "flex"), k.style.setProperty("flex-direction", "row"), k.style.setProperty("align-items", "center"), k.style.setProperty("gap", "4px"), k.style.setProperty("overflow", "hidden"), k.style.setProperty("margin-right", "2px"), w.style.setProperty("flex-shrink", "1"), w.style.setProperty("white-space", "nowrap"), w.style.setProperty("overflow", "hidden"), w.style.setProperty("text-overflow", "ellipsis"), je(w, o), k;
      }
    }), _), _.style.setProperty("display", "flex"), _.style.setProperty("flex-direction", "row"), _.style.setProperty("gap", "4px"), je(_, Ie(Bt, {
      get when() {
        return p() && t.startNewChatWithSummary;
      },
      get children() {
        var k = Xsg(),
          w = k.firstChild;
        return k.addEventListener("click", () => t.startNewChatWithSummary?.()), k.style.setProperty("cursor", "pointer"), k.style.setProperty("font-size", "0.65rem"), k.style.setProperty("background-color", "var(--vscode-button-background)"), k.style.setProperty("color", "var(--vscode-button-foreground)"), k.style.setProperty("border-radius", "0.25rem"), k.style.setProperty("overflow", "hidden"), k.style.setProperty("padding", "0 0.25rem"), k.style.setProperty("transition", "200ms"), k.style.setProperty("display", "flex"), k.style.setProperty("flex-direction", "row"), k.style.setProperty("align-items", "center"), k.style.setProperty("flex-shrink", "0"), w.style.setProperty("font-size", "12px"), w.style.setProperty("margin-right", "2px"), Wn(() => Lr(w, ni.asClassName(yt.play))), k;
      }
    }), null), je(_, Ie(Bt, {
      get when() {
        return a() && t.resume;
      },
      children: k => (() => {
        var w = Jsg(),
          T = w.firstChild;
        return xM(w, "click", k()), w.style.setProperty("cursor", "pointer"), w.style.setProperty("font-size", "0.65rem"), w.style.setProperty("background-color", "var(--vscode-button-background)"), w.style.setProperty("color", "var(--vscode-button-foreground)"), w.style.setProperty("border-radius", "0.25rem"), w.style.setProperty("overflow", "hidden"), w.style.setProperty("padding", "0 0.25rem"), w.style.setProperty("transition", "200ms"), w.style.setProperty("display", "flex"), w.style.setProperty("flex-direction", "row"), w.style.setProperty("align-items", "center"), w.style.setProperty("flex-shrink", "0"), T.style.setProperty("font-size", "12px"), T.style.setProperty("margin-right", "2px"), Wn(() => Lr(T, ni.asClassName(yt.play))), w;
      })()
    }), null), je(_, Ie(Bt, {
      get when() {
        return a() && t.rerun && !t.resume && t.rerun;
      },
      children: k => (() => {
        var w = eog(),
          T = w.firstChild;
        return xM(w, "click", k()), w.style.setProperty("cursor", "pointer"), w.style.setProperty("font-size", "0.65rem"), w.style.setProperty("background-color", "var(--vscode-button-background)"), w.style.setProperty("color", "var(--vscode-button-foreground)"), w.style.setProperty("border-radius", "0.25rem"), w.style.setProperty("overflow", "hidden"), w.style.setProperty("padding", "0 0.25rem"), w.style.setProperty("transition", "200ms"), w.style.setProperty("display", "flex"), w.style.setProperty("flex-direction", "row"), w.style.setProperty("align-items", "center"), w.style.setProperty("flex-shrink", "0"), T.style.setProperty("font-size", "12px"), T.style.setProperty("margin-right", "2px"), Wn(() => Lr(T, ni.asClassName(yt.refresh))), w;
      })()
    }), null), b.style.setProperty("opacity", "0.5"), b.style.setProperty("font-size", "12px"), b.style.setProperty("display", "flex"), b.style.setProperty("flex-direction", "row"), b.style.setProperty("align-items", "center"), b.style.setProperty("gap", "4px"), y.style.setProperty("width", "100%"), y.style.setProperty("display", "flex"), y.style.setProperty("flex-direction", "column"), je(y, Ie(tog, {
      get allowCommandLinks() {
        return h();
      },
      class: "chat-error-detail",
      finished: !0,
      get rawText() {
        return c();
      },
      services: {
        openLink: (k, w) => {
          e.openerService.open(k, {
            allowCommands: w.allowCommands,
            fromUserGesture: !0
          });
        }
      }
    }), null), je(y, Ie(Bt, {
      get when() {
        return l();
      },
      get children() {
        var k = Qsg(),
          w = k.firstChild,
          T = w.nextSibling,
          I = T.firstChild;
        return k.addEventListener("click", () => {
          e.clipboardService.writeText(t.generationUUID), n.set(bDn, !0), s && clearTimeout(s), s = setTimeout(() => {
            n.set(bDn, !1), s = void 0;
          }, 2e3);
        }), je(T, () => t.generationUUID, null), Wn(() => Lr(w, ni.asClassName(i() ? yt.check : yt.copy))), k;
      }
    }), null), je(f, d, S), je(f, Ie(Bt, {
      get when() {
        return t.showLoginButton;
      },
      get children() {
        return Ie(dl, {
          onClick: () => {
            (async () => (await e.cursorAuthenticationService.logout(), await new Promise(k => setTimeout(k, 1e3)), await e.cursorAuthenticationService.login()))();
          },
          class: "w-full !text-[14px] px-1.5 py-1 leading-[21px] !border-none max-w-[100px] mt-[8px]",
          children: "Log in"
        });
      }
    }), S), je(S, Ie(Nu, {
      get each() {
        return u();
      },
      children: k => Ie(dl, {
        get variant() {
          return k.variant || "text";
        },
        get onClick() {
          return k.onClick;
        },
        get style() {
          return {
            "flex-shrink": 1,
            "min-width": 0,
            ...k.style
          };
        },
        get textStyle() {
          return {
            overflow: "hidden",
            "text-overflow": "ellipsis",
            "min-width": 0,
            flex: 1,
            ...k.textStyle
          };
        },
        get class() {
          return `h-fit ${k.class}`;
        },
        get "data-testid"() {
          return k.testId;
        },
        get children() {
          return k.label;
        }
      })
    })), f;
  })();
}
var Ysg,
  Xsg,
  Qsg,
  Zsg,
  Jsg,
  eog,
  tog,
  bDn,
  mRl = L({
    "errors.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), qu(), vs(), na(), Pw(), g9e(), Vo(), W1(), pRl(), Ysg = Ct("<div><div>"), Xsg = Ct("<div class=hover-opacity><div></div>Start new thread with summary"), Qsg = Ct('<div class="flex items-center gap-1 cursor-pointer text-editor-foreground select-text hover:brightness-150 transition-all duration-200 text-[0.65rem]"><div></div><span>Copy Request ID: '), Zsg = Ct('<div><div><div></div></div><div><span></span></div><div class="p-1 flex gap-1 items-center justify-end pt-0">'), Jsg = Ct("<div class=hover-opacity><div></div>Resume"), eog = Ct("<div class=hover-opacity><div></div>Try again"), tog = tx(PMe), bDn = ys(!1);
    }
  }),
  px0 = L({
    "dropdown.css"() {}
  });
function mx0({
  position: t = $u.ABOVE
} = {}) {
  const {
    showHover: e,
    hideHover: n
  } = OF(300);
  return {
    showHover: (r, s) => {
      e({
        target: r.currentTarget,
        appearance: {
          compact: !0,
          showPointer: !0,
          skipFadeInAnimation: !0
        },
        content: s,
        position: {
          hoverPosition: t
        },
        additionalClasses: ["chat-hover-tooltip"]
      });
    },
    hideHover: n
  };
}
var fx0 = L({
    "utils.js"() {
      "use strict";

      E(), x0(), FF();
    }
  }),
  yDn,
  nog,
  iog,
  SDn,
  kDn,
  fRl = L({
    "dropdown.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Fm(), px0(), na(), vs(), _Mn(), fx0(), yDn = Ct("<span>"), nog = Ct("<div class=ya-solid-dropdown tabindex=-1><button>"), iog = Ct("<li><div><span>"), SDn = ys(null), kDn = t => {
        const e = Hp(),
          [n, i] = Yt(e.get(SDn));
        Zn(e.sub(SDn, () => i(e.get(SDn))));
        const r = g => e.set(SDn, g),
          s = () => e.set(SDn, null);
        let o;
        const a = g => {
            r(g), t.onOpen?.();
          },
          l = () => {
            s(), t.onClose?.();
          },
          [, c] = Yt(0);
        jn(() => {
          c(t.forceRerender ?? 0), l();
        });
        const {
            showHover: u,
            hideHover: d
          } = mx0(),
          h = g => {
            t.onSelect(g), l();
          },
          p = vt(() => [Kr(() => Kr(() => !!t.useLabel)() ? t.items.find(g => g.id === t.value)?.label : t.value ?? t.origLabel), Kr(() => t.labelRightContent)]),
          f = "ya-solid-dropdown-button-" + Math.random().toString(36).substring(2, 15);
        return (() => {
          var g = nog(),
            _ = g.firstChild,
            b = o;
          return typeof b == "function" ? td(b, g) : o = g, Sbe(_, p1(() => t.buttonHint ? {
            onMouseEnter: y => u(y, t.buttonHint),
            onMouseLeave: d
          } : {}, {
            id: f,
            onClick: y => {
              if (t.cannotToggle === !0) return;
              if (n()) {
                l();
                return;
              }
              const S = y.currentTarget.getBoundingClientRect(),
                k = t.isRelative === void 0 ? !0 : t.isRelative;
              y.stopImmediatePropagation(), a(k ? {
                x: t.anchor === "top-right" ? S.width : 0,
                y: S.height + 5
              } : {
                x: S.left + (t.anchor === "top-right" ? S.width : 0),
                y: S.bottom + 5
              });
            },
            get class() {
              return "input-box-button " + (t.class ?? "");
            },
            get style() {
              return {
                "background-color": "rgba(0, 0, 0, 0)",
                color: "var(--vscode-foreground)",
                "padding-left": "0px",
                display: "flex",
                outline: "none",
                gap: "2px",
                "user-select": "none",
                "align-items": "center",
                cursor: t.cannotToggle === !0 ? "default" : "pointer",
                ...t.buttonStyle
              };
            },
            tabIndex: -1
          }), !1, !0), je(_, Ie(Bt, {
            get when() {
              return t.chevronRight === !0;
            },
            get children() {
              var y = yDn();
              return je(y, p), Wn(S => Ka(y, t.labelStyle, S)), y;
            }
          }), null), je(_, Ie(Bt, {
            get when() {
              return t.cannotToggle !== !0;
            },
            get children() {
              var y = yDn();
              return Wn(S => {
                var k = {
                    "font-size": "10px",
                    "padding-left": "0px",
                    ...t.labelStyle
                  },
                  w = n() ? ni.asClassName(t.reverseChevron ? yt.chevronDown : yt.chevronUp) : ni.asClassName(t.reverseChevron ? yt.chevronUp : yt.chevronDown);
                return S.e = Ka(y, k, S.e), w !== S.t && Lr(y, S.t = w), S;
              }, {
                e: void 0,
                t: void 0
              }), y;
            }
          }), null), je(_, Ie(Bt, {
            get when() {
              return t.chevronRight !== !0;
            },
            get children() {
              var y = yDn();
              return je(y, p), Wn(S => Ka(y, t.labelStyle, S)), y;
            }
          }), null), je(g, Ie(Bt, {
            get when() {
              return n();
            },
            children: y => {
              const S = vt(() => t.isRelative === void 0 ? !0 : t.isRelative);
              return Ie(SVe, {
                get shouldMountInPortal() {
                  return !S();
                },
                get isRelative() {
                  return S();
                },
                nonBlockingDirection: "vertical",
                nonBlockingRoot: `#${f}`,
                get anchor() {
                  return t.anchor;
                },
                width: "max-content",
                class: "ya-solid-dropdown-menu",
                style: {
                  gap: 0,
                  "background-color": "var(--vscode-settings-dropdownBackground)",
                  border: "1px solid var(--vscode-commandCenter-inactiveBorder)",
                  "border-radius": "3px",
                  "min-width": "45px",
                  "box-shadow": "0px 0px 0px 0px rgba(0, 0, 0, 0.1)",
                  "z-index": "10000000000000000",
                  "align-items": "flex-start"
                },
                get position() {
                  return y();
                },
                close: l,
                get children() {
                  return [Ie(Nu, {
                    get each() {
                      return t.items;
                    },
                    children: k => {
                      const w = () => k.id === t.value;
                      return (() => {
                        var T = iog(),
                          I = T.firstChild,
                          A = I.firstChild;
                        return T.addEventListener("click", P => {
                          P.stopImmediatePropagation(), h(k.id);
                        }), I.style.setProperty("display", "flex"), I.style.setProperty("flex-direction", "column"), I.style.setProperty("align-items", "flex-start"), je(A, () => k.label), je(I, Ie(Bt, {
                          get when() {
                            return k.description;
                          },
                          get children() {
                            var P = yDn();
                            return P.style.setProperty("font-size", "9px"), P.style.setProperty("opacity", "0.7"), P.style.setProperty("max-width", "160px"), P.style.setProperty("line-height", "12px"), je(P, () => k.description), P;
                          }
                        }), null), je(T, Ie(Bt, {
                          get when() {
                            return w();
                          },
                          get children() {
                            var P = yDn();
                            return P.style.setProperty("font-size", "10px"), P.style.setProperty("color", "var(--vscode-list-activeSelectionForeground)"), P.style.setProperty("margin-left", "auto"), Wn(() => Lr(P, ni.asClassName(yt.check))), P;
                          }
                        }), null), Wn(P => {
                          var M = {
                              ...t.liStyles,
                              "background-color": w() ? "var(--vscode-list-activeSelectionBackground)" : void 0,
                              color: w() ? "var(--vscode-list-activeSelectionForeground)" : void 0,
                              display: "flex",
                              "align-items": "center",
                              gap: "4px",
                              padding: k.description ? "2px 6px 5px 6px" : "1px 4px",
                              "border-radius": "2px"
                            },
                            N = k.description ? "12px" : "10px",
                            O = k.description ? "18px" : void 0;
                          return P.e = Ka(T, M, P.e), N !== P.t && ((P.t = N) != null ? A.style.setProperty("font-size", N) : A.style.removeProperty("font-size")), O !== P.a && ((P.a = O) != null ? A.style.setProperty("line-height", O) : A.style.removeProperty("line-height")), P;
                        }, {
                          e: void 0,
                          t: void 0,
                          a: void 0
                        }), T;
                      })();
                    }
                  }), Ie(Bt, {
                    get when() {
                      return t.belowListComponent;
                    },
                    get children() {
                      return t.belowListComponent;
                    }
                  })];
                }
              });
            }
          }), null), Wn(y => Ka(g, {
            outline: "none",
            ...t.containerStyle
          }, y)), g;
        })();
      };
    }
  }),
  Vu,
  $ys,
  fu = L({
    "glass-storage-service.js"() {
      "use strict";

      E(), Un(), kt(), er(), er(), Vu = Qn("glassStorageService"), $ys = class {
        constructor(t) {
          this._storageService = t;
        }
        get vscodeService() {
          return this._storageService;
        }
        get(t, e, n) {
          return this._storageService.get(t, e, n);
        }
        getBoolean(t, e, n) {
          return this._storageService.getBoolean(t, e, n);
        }
        getNumber(t, e, n) {
          return this._storageService.getNumber(t, e, n);
        }
        store(t, e, n, i) {
          this._storageService.store(t, e, n, i);
        }
        remove(t, e) {
          this._storageService.remove(t, e);
        }
        keys(t, e) {
          return this._storageService.keys(t, e);
        }
        onDidChangeValue(t, e, n) {
          return this._storageService.onDidChangeValue(t, e, n);
        }
        flush(t) {
          return this._storageService.flush(t);
        }
        isNew(t) {
          return this._storageService.isNew(t);
        }
        optimize(t, e) {
          return this._storageService.optimize(t, e);
        }
        getVacuumState(t) {
          return this._storageService.getVacuumState(t);
        }
        getStorageSizeBreakdown(t, e) {
          return this._storageService.getStorageSizeBreakdown(t, e);
        }
        cancelStorageSizeBreakdown(t) {
          return this._storageService.cancelStorageSizeBreakdown(t);
        }
        collectionQuery(t, e) {
          return this._storageService.collectionQuery(t, e);
        }
        cursorDiskKVGet(t, e) {
          return this._storageService.cursorDiskKVGet(t, e);
        }
        cursorDiskKVGetBatch(t) {
          return this._storageService.cursorDiskKVGetBatch(t);
        }
        cursorDiskKVSet(t, e) {
          return this._storageService.cursorDiskKVSet(t, e);
        }
        cursorDiskKVSetIfAbsent(t, e) {
          return this._storageService.cursorDiskKVSetIfAbsent(t, e);
        }
        cursorDiskKVReplaceIfEquals(t, e, n) {
          return this._storageService.cursorDiskKVReplaceIfEquals(t, e, n);
        }
        cursorDiskKVGetPrefixKeys(t) {
          return this._storageService.cursorDiskKVGetPrefixKeys(t);
        }
        cursorDiskKVClearPrefix(t) {
          return this._storageService.cursorDiskKVClearPrefix(t);
        }
        cursorDiskKVGetBinary(t) {
          return this._storageService.cursorDiskKVGetBinary(t);
        }
        cursorDiskKVSetBinaryBatch(t) {
          return this._storageService.cursorDiskKVSetBinaryBatch(t);
        }
        cursorDiskKVSetBatch(t, e) {
          return this._storageService.cursorDiskKVSetBatch(t, e);
        }
      }, $ys = Ae([F(0, yi)], $ys), Cn(Vu, $ys, 1);
    }
  });
function gx0(t) {
  return t.invokeWithinContext(e => e.get(Dr));
}
function vx0(t) {
  return [Dr, t];
}
var QD,
  Hys,
  s0 = L({
    "glass-context-key-service.js"() {
      "use strict";

      E(), Vi(), Un(), kt(), Vi(), QD = Qn("glassContextKeyService"), Hys = class {
        constructor(t) {
          this._contextKeyService = t;
        }
        get vscodeService() {
          return this._contextKeyService;
        }
        get onDidChangeContext() {
          return this._contextKeyService.onDidChangeContext;
        }
        createKey(t, e) {
          return this._contextKeyService.createKey(t, e);
        }
        getContextKeyValue(t) {
          return this._contextKeyService.getContextKeyValue(t);
        }
        createScoped(t) {
          return this._contextKeyService.createScoped(t);
        }
        createOverlay(t) {
          return this._contextKeyService.createOverlay(t);
        }
        getContext(t) {
          return this._contextKeyService.getContext(t);
        }
        contextMatchesRules(t) {
          return this._contextKeyService.contextMatchesRules(t);
        }
        bindContextKey(t) {
          return t.bindTo(this._contextKeyService);
        }
        createMenu(t, e) {
          return t.createMenu(e, this._contextKeyService);
        }
      }, Hys = Ae([F(0, Dr)], Hys), Cn(QD, Hys, 1);
    }
  }),
  jVe,
  qXt,
  Wys,
  qDi,
  wDn,
  Gys,
  qys,
  CDn,
  zDi,
  zys,
  u7,
  zXt,
  HMe,
  VDi,
  Mxt,
  gRl,
  Dxt,
  KDi,
  vRl,
  rog,
  _Rl,
  D9e,
  TDn,
  YDi,
  bRl,
  VXt,
  yRl,
  SRl,
  cf,
  kRl,
  wRl,
  Nxt,
  XDi,
  dye,
  Tct,
  hye,
  Vys,
  CRl,
  Kys,
  QDi,
  MX,
  Yys,
  TRl,
  EDn,
  IDn,
  Xys,
  N9e,
  KXt,
  sog,
  Qys,
  ZDi,
  ERl,
  JDi,
  Zys,
  GJ,
  Jys,
  Ect,
  qJ,
  YXt,
  e1s,
  e3i,
  t3i,
  Lxt,
  XXt,
  IRl,
  Ule,
  n3i,
  t1s,
  n1s,
  Av = L({
    "glassContextKeys.js"() {
      "use strict";

      E(), s0(), zx(), jVe = new pn("glassNoModalOpen", !0), qXt = new pn("glassActiveModal", ""), Wys = new pn("glassPaletteNestedViewOpen", !1), qDi = new pn("glassBlockingOverlayOpen", !1), wDn = new pn("glassActiveAgentWorkspaceIsRemoteSsh", !1), Gys = new pn("glassHasWorkspaceTasksJson", !1), qys = new pn("glassActiveAgentIsCloud", !1), CDn = new pn("isGlassEmptyWorkspace", !1), zDi = new pn("isGlassAgentWorkspace", !1), zys = new pn("glassSidebarVisible", !1), u7 = new pn("glassEditorPanelVisible", !1), zXt = new pn("glassEditorPanelFullscreen", !1), HMe = new pn("glassEditorPanelFocused", !1), VDi = new pn("glassEditorPanelFullscreenAvailable", !1), Mxt = new pn("isGlassSidebarShowMoreFocused", !1), gRl = new pn("glassAutomationsPanelActive", !1), Dxt = new pn("glassCustomizePanelActive", !1), KDi = new pn("glassAutomationsBackEnabled", !1), vRl = new pn("glassAutomationsSaveEnabled", !1), rog = new pn("isGlassSidebarAgentHovered", !1), _Rl = new pn("glassSidebarHoveredAgentId", void 0), D9e = new pn("isGlassAgentSelected", !1), TDn = new pn("glassActiveConversationTabClosable", !1), YDi = new pn("glassFocusedProjectPaneAgentId", void 0), bRl = new pn("glassProjectConversationPanesActive", !1), VXt = new pn("glassCustomThemeSupportEnabled", !1), yRl = new pn("glassComputerUseEnabled", !1), SRl = new pn("glassActiveTabId", null), cf = new pn("glassActiveTabKind", null), kRl = new pn("glassCanvasRenderedView", !1), wRl = new pn("glassHasLatestPlan", !1), Nxt = new pn("glassActiveDiffScope", null), XDi = new pn("glassDiffLineSelectionActive", !1), dye = new pn("glassPromptInputFocused", !1), Tct = new pn("glassProjectAgentActive", !1), hye = new pn("glassHideRootCoordinatorApps", !1), Vys = new pn("glassPromptInputCursorInList", !1), CRl = new pn("glassPromptInputEmpty", !1), Kys = new pn("glassProjectConversationTabReopenAvailable", !1), QDi = new pn("glassProjectSubagentCreationAvailable", !1), MX = new pn("glassFindInputFocused", !1), Yys = new pn("glassEditorFindWidgetFocused", !1), TRl = new pn("glassTranscriptFocused", !1), EDn = new pn("glassChatFindBarVisible", !1), IDn = new pn("glassChatFindInputFocused", !1), Xys = new pn("glassProjectCreationAvailable", !1), N9e = new pn("glassWorkspaceSearchVisible", !1), KXt = new pn("glassWorkspaceSearchInputFocused", !1), sog = new pn("glassPlanEditorFocused", !1), Qys = new pn("glassMarkdownFormattingSelection", !1), ZDi = new pn("glassPlanFindBarVisible", !1), ERl = new pn("glassFileGoToLineBarVisible", !1), JDi = new pn("glassMarkdownPreviewFindBarVisible", !1), Zys = new pn("glassChatSubmitOnCmdEnterActive", !1), GJ = new pn("glassTopActionableTray", null), Jys = new pn("glassBranchMismatchTrayViewChangesAvailable", !1), Ect = new pn("glassQueueRowFocused", !1), qJ = new pn("glassDevToolsEnabled", !1), YXt = new pn("glassDesignModeInputFocused", !1), e1s = new pn("glassDesignModePillVisible", !1), e3i = new pn(v_l, !1), t3i = new pn("glassImagePreviewFocused", !1), Lxt = new pn("isGlassFileTabEditor", !1), XXt = new pn("glassWorkspaceLspEnabled", !1), IRl = new pn("glassRemoteFileLinkAvailable", !1), Ule = new pn("glassTilesetPaneFocused", !1), n3i = new pn("glassTilesetRemovableTileFocused", !1), t1s = new pn("glassTilesetsMode", "standalone"), n1s = new pn("glassChatStatusBarVisible", !0);
    }
  }),
  i1s,
  oog = L({
    "glass-menubar-ids.js"() {
      "use strict";

      E(), i1s = "glassCommandRegistry";
    }
  }),
  iu,
  r1s,
  Dp = L({
    "glass-command-service.js"() {
      "use strict";

      E(), ds(), Un(), kt(), ds(), iu = Qn("glassCommandService"), r1s = class {
        constructor(t) {
          this._commandService = t;
        }
        get vscodeService() {
          return this._commandService;
        }
        get onDidExecuteCommand() {
          return this._commandService.onDidExecuteCommand;
        }
        executeCommand(t, ...e) {
          return this._commandService.executeCommand(t, ...e);
        }
      }, r1s = Ae([F(0, sr)], r1s), Cn(iu, r1s, 1);
    }
  });
function Ict(t, e, n) {
  if (t === void 0) return e;
  try {
    const i = JSON.parse(t);
    return n ? n(i) ?? e : i;
  } catch {
    return e;
  }
}
var xct = L({
  "persistent-state.js"() {
    "use strict";

    E();
  }
});
function _x0(t) {
  if (!(typeof t != "object" || t === null || !("kind" in t))) {
    if (t.kind === "focused") return {
      kind: "focused"
    };
    if (t.kind === "agent" && "agentId" in t && typeof t.agentId == "string") return {
      kind: "agent",
      agentId: t.agentId
    };
  }
}
function bx0(t) {
  if (t.kind !== "file") return;
  const e = t.props.filePath;
  return typeof e == "string" ? e : void 0;
}