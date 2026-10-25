function AMi(t, e) {
  const i = as().experimentService.getDynamicConfigParamProperty(t, e);
  return xC(i);
}
function RMi() {
  const e = as().diffDecorationVisibilityService,
    [n, i] = Yt(e.shouldHideInlineDiffs()),
    r = e.onDidChangeGlobal(() => {
      i(e.shouldHideInlineDiffs());
    });
  return Zn(() => r.dispose()), n;
}
var c5 = L({
  "experimentHooks.js"() {
    "use strict";

    E(), _i(), Xk(), Vo(), CF();
  }
});
function kXf(t) {
  const e = as(),
    [n, i] = Yt({
      activeGroupId: e.editorGroupService.activeGroup?.id,
      editorGroupId: void 0,
      groupCount: e.editorGroupService.count
    }),
    r = () => {
      const s = e.editorService.visibleEditorPanes.find(o => hO(o.getControl()) === t)?.group.id;
      i({
        activeGroupId: e.editorGroupService.activeGroup?.id,
        editorGroupId: s,
        groupCount: e.editorGroupService.count
      });
    };
  return tu(() => {
    r();
    const s = [e.editorService.onDidActiveEditorChange(r), e.editorService.onDidVisibleEditorsChange(r), e.editorGroupService.onDidChangeActiveGroup(r), e.editorGroupService.onDidActivateGroup(r), e.editorGroupService.onDidAddGroup(r), e.editorGroupService.onDidRemoveGroup(r)];
    Zn(() => {
      for (const o of s) o.dispose();
    });
  }), vt(() => {
    const s = n();
    return s.groupCount <= 1 ? !0 : s.editorGroupId !== void 0 && s.editorGroupId === s.activeGroupId;
  });
}
var wXf = L({
    "useReviewControlsVisibility.js"() {
      "use strict";

      E(), A0(), _i(), Vo();
    }
  }),
  OS0 = L({
    "BreadcrumbReviewControls.css"() {}
  });
function CXf(t) {
  return (() => {
    var e = EXf(),
      n = e.firstChild,
      i = n.nextSibling,
      r = i.nextSibling;
    return e.addEventListener("mousedown", s => t.onClick(s)), je(e, () => t.current, n), je(e, () => t.delimiter || "of", i), je(e, () => t.total, null), je(e, Ie(Bt, {
      get when() {
        return t.subText;
      },
      get children() {
        return [" ", Kr(() => t.subText)];
      }
    }), null), e;
  })();
}
function TXf(t) {
  return t.shiftKey || (vr ? t.metaKey : t.ctrlKey);
}
function FS0(t) {
  const e = as(),
    n = RMi(),
    i = kXf(ws(() => t.editor)),
    r = Z4(e_s),
    s = Z4(t_s),
    o = Z4(EMn),
    a = Z4(TMn),
    l = Hp(),
    c = ja(l, REl),
    u = $ => l.set(REl, $);
  tu(() => {
    u([...e.diffChangeSourceRegistry.getDescriptors()]);
    const $ = e.diffChangeSourceRegistry.onDidChange(() => {
      u([...e.diffChangeSourceRegistry.getDescriptors()]);
    });
    Zn(() => $.dispose());
  });
  const d = vt(() => {
      const $ = c().filter(W => W.metadata?.source === wbe).filter(W => !e.composerDataService.isWorktreeComposer(W.metadata?.composerId)).filter(W => !bPe(W.uri)).filter(W => !W.metadata?.hideDecorations);
      if (!t.uri) return $;
      const H = $.find(z => Nie(z, t.uri) && z.metadata?.composerId)?.metadata?.composerId;
      return H ? $.filter(W => W.metadata?.composerId === H) : $;
    }),
    h = vt(() => t.uri ? d().some($ => Nie($, t.uri)) : !1),
    p = vt(() => a_s(d().map($ => ({
      uri: $.uri,
      currentRange: $.currentRange,
      createdAt: $.metadata?.createdAt
    }))).map($ => $.toString())),
    f = vt(() => {
      if (!t.uri) return;
      const $ = p().findIndex(H => H === t.uri?.toString());
      return $ === -1 ? void 0 : $;
    }),
    g = ja(l, PEl),
    _ = $ => l.set(PEl, $),
    b = vt(() => t.uri ? d().filter(H => Nie(H, t.uri)).reduce((H, W) => H + W.changes.length, 0) : 0),
    y = () => {
      if (!h()) {
        _(0);
        return;
      }
      if (!J4.get(t.editor)) {
        _(0);
        return;
      }
      const H = d().filter(Q => t.uri && Nie(Q, t.uri)),
        W = t.editor.getModel()?.getLineCount() ?? 0,
        z = H.flatMap(Q => Q.changes.map(X => {
          const ee = Q.currentRange.startLineNumber + X.addedRange.startLineNumber - 1,
            te = Q.currentRange.startLineNumber + X.addedRange.endLineNumberExclusive - 1,
            ie = X.addedRange.startLineNumber === X.addedRange.endLineNumberExclusive,
            re = Math.min(ie ? ee + 1 : te, W);
          return {
            start: ee,
            end: te,
            widgetLine: re
          };
        }));
      if (z.length === 0) {
        _(0);
        return;
      }
      const K = t.editor.getPosition(),
        G = t.editor.getVisibleRanges();
      let Y = -1;
      if (K && G.some(Q => Q.containsPosition(K)) && (Y = z.findIndex(Q => K.lineNumber >= Q.start && K.lineNumber <= Q.end || K.lineNumber === Q.widgetLine)), Y === -1 && G.length > 0) {
        const Q = Math.floor((G[0].startLineNumber + G[G.length - 1].endLineNumber) / 2);
        Y = z.reduce((X, ee, te) => Math.abs(ee.start - Q) < Math.abs(z[X].start - Q) ? te : X, 0);
      }
      _(Y + 1);
    };
  jn(() => {
    if (h()) {
      ws(y);
      const $ = t.editor.onDidScrollChange(y),
        H = t.editor.onDidChangeCursorPosition(y),
        W = t.editor.onDidChangeModelContent(y);
      Zn(() => {
        $.dispose(), H.dispose(), W.dispose();
      });
    } else _(0);
  }), jn(() => {
    d(), h() && ws(y);
  });
  const S = () => {
      if (!t.uri) return;
      const $ = d().find(H => Nie(H, t.uri));
      $ && e.diffChangeSourceRegistry.accept($.id);
    },
    k = () => {
      if (!t.uri) return;
      const $ = d().find(H => Nie(H, t.uri));
      $ && e.diffChangeSourceRegistry.reject($.id);
    },
    w = async () => {
      const $ = d().map(H => H.id);
      for (const H of $) await e.diffChangeSourceRegistry.accept(H, {
        sourceContext: "editor"
      });
      await iat(e);
    },
    T = Z4(TMi),
    I = () => {
      t.editor.focus(), e.commandService.executeCommand(TMn);
    },
    A = () => {
      t.editor.focus(), e.commandService.executeCommand(EMn);
    },
    P = vt(() => f() === void 0 || p().length > 1),
    M = vt(() => t.uri?.scheme === Mt.vscodeNotebookCell || !i() || n() && d().filter($ => !$.metadata?.hideDecorations).length === 0 ? !1 : n() ? h() : d().length > 0),
    N = vt(() => !n() && !h() && d().length > 0),
    O = () => {
      t.editor.focus(), J4.get(t.editor)?.navigateToChange("previous", g()), y();
    },
    U = () => {
      t.editor.focus(), J4.get(t.editor)?.navigateToChange("next", g()), y();
    },
    j = vt(() => {
      if (!t.uri) return !1;
      const H = d().find(W => Nie(W, t.uri))?.metadata?.composerId;
      return e.composerDataService.isWorktreeComposer(H);
    });
  return Ie(Bt, {
    get when() {
      return M();
    },
    get children() {
      var $ = PXf();
      return je($, Ie(Bt, {
        get when() {
          return !N();
        },
        get children() {
          var H = AEl();
          return je(H, Ie(Bt, {
            get when() {
              return h();
            },
            get children() {
              return [(() => {
                var W = IXf();
                return je(W, Ie(Z_, {
                  get codicon() {
                    return yt.chevronUp;
                  },
                  onMouseDown: O,
                  get hintText() {
                    return s();
                  }
                }), null), je(W, Ie(CXf, {
                  get current() {
                    return g();
                  },
                  get total() {
                    return b();
                  },
                  onClick: z => {
                    TXf(z) ? O() : U();
                  }
                }), null), je(W, Ie(Z_, {
                  get codicon() {
                    return yt.chevronDown;
                  },
                  onMouseDown: U,
                  get hintText() {
                    return r();
                  }
                }), null), W;
              })(), (() => {
                var W = xXf();
                return W.style.setProperty("height", "12px"), W.style.setProperty("width", "1px"), W.style.setProperty("opacity", "0.4"), W.style.setProperty("background", "var(--cursor-text-tertiary)"), W;
              })()];
            }
          }), null), je(H, Ie(Bt, {
            get when() {
              return P();
            },
            get children() {
              var W = RXf(),
                z = W.firstChild;
              return je(z, Ie(Z_, {
                get codicon() {
                  return yt.chevronRight;
                },
                onMouseDown: I,
                get hintText() {
                  return a();
                }
              })), je(W, Ie(Bt, {
                get when() {
                  return d().length > 0;
                },
                get children() {
                  return [Ie(CXf, {
                    get current() {
                      return (f() ?? 0) + 1;
                    },
                    get total() {
                      return p().length;
                    },
                    onClick: K => {
                      TXf(K) ? I() : A();
                    }
                  }), AXf()];
                }
              }), null), je(W, Ie(Z_, {
                get codicon() {
                  return yt.chevronRight;
                },
                onMouseDown: A,
                get hintText() {
                  return o();
                }
              }), null), W;
            }
          }), null), je(H, Ie(Bt, {
            get when() {
              return Kr(() => !!h())() && !j();
            },
            get children() {
              return [Ie(dl, {
                variant: "outline",
                onMouseDown: k,
                class: "breadcrumbs-action-btn",
                children: "Undo File"
              }), Ie(dl, {
                variant: "primary",
                onMouseDown: S,
                get keybinding() {
                  return T();
                },
                class: "breadcrumbs-action-btn",
                children: "Keep File"
              })];
            }
          }), null), H;
        }
      }), null), je($, Ie(Bt, {
        get when() {
          return N();
        },
        get children() {
          var H = AEl();
          return je(H, Ie(dl, {
            variant: "primary",
            onMouseDown: () => void w(),
            class: "breadcrumbs-action-btn",
            children: "Keep all changes"
          }), null), je(H, Ie(dl, {
            variant: "secondary",
            onMouseDown: A,
            get hintText() {
              return o();
            },
            class: "breadcrumbs-action-btn",
            children: "Review Next File"
          }), null), H;
        }
      }), null), $;
    }
  });
}
var EXf,
  IXf,
  xXf,
  AXf,
  RXf,
  AEl,
  PXf,
  REl,
  PEl,
  BS0 = L({
    "BreadcrumbReviewControls.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), Yi(), Ri(), LC(), Vo(), W1(), BF(), ITe(), o_(), c5(), $B(), U4(), IMi(), YIt(), wXf(), OS0(), EXf = Ct("<div class=breadcrumbs-change-counter role=button tabindex=0> <!> "), IXf = Ct('<div class="flex items-center gap-1 min-w-[72px] justify-between">'), xXf = Ct("<div>"), AXf = Ct('<span class="text-[12px] text-[var(--vscode-foreground)] opacity-60 tabular-nums">Files'), RXf = Ct('<div class="flex items-center gap-1 min-w-[72px] justify-between"><span class="inline-flex rotate-180">'), AEl = Ct('<div class="flex items-center gap-1.5">'), PXf = Ct("<div class=breadcrumbs-extra-actions>"), REl = ys([]), PEl = ys(0);
    }
  }),
  US0 = L({
    "agentLayoutMultiDiffTabContent.css"() {}
  });
function jS0({
  shouldShowInEditorContext: t,
  isNotebookCell: e,
  shouldHideDiffs: n,
  hasInlineDiffsInCurrentFile: i,
  hasAnyInlineDiffs: r
}) {
  return vt(() => !t() || e() ? !1 : n() ? i() : r());
}
var $S0 = L({
  "promptBarVisibility.js"() {
    "use strict";

    E(), _i();
  }
});
function MXf(t) {
  const {
    showHover: e,
    hideHover: n
  } = Nle({
    delay: 600
  });
  return (() => {
    var i = DXf(),
      r = i.firstChild;
    return i.addEventListener("click", s => t.onClick(s)), i.style.setProperty("font-size", "12px"), i.style.setProperty("color", "var(--vscode-foreground)"), i.style.setProperty("cursor", "pointer"), i.style.setProperty("font-feature-settings", '"tnum"'), i.style.setProperty("font-variant-numeric", "tabular-nums"), i.style.setProperty("text-align", "center"), i.style.setProperty("white-space", "nowrap"), Sbe(i, p1(() => t.hintText ? {
      onMouseEnter: s => {
        e(s, t.hintText ?? "");
      },
      onMouseLeave: () => {
        n();
      }
    } : {}), !1, !0), je(i, () => t.current, r), je(i, () => t.total, null), je(i, Ie(Bt, {
      get when() {
        return t.subText;
      },
      get children() {
        return [" ", Kr(() => t.subText)];
      }
    }), null), i;
  })();
}
function HS0(t) {
  const e = Hp();
  e.set(u_s, void 0), e.set(PMi, !1), e.set(mXt, void 0), e.set(d_s, !1), e.set(h_s, void 0);
  const n = RMi(),
    i = vt(() => t.uri === void 0 ? !1 : t.inlineDiffs.some(O => Nie(O, t.uri) || O.uri.fsPath === t.uri.fsPath ? n() ? !O.metadata?.hideDecorations : !0 : !1)),
    r = vt(() => t.inlineDiffs.length > 0),
    s = jS0({
      shouldShowInEditorContext: () => t.shouldShowInEditorContext,
      isNotebookCell: () => t.uri?.scheme === Mt.vscodeNotebookCell,
      shouldHideDiffs: n,
      hasInlineDiffsInCurrentFile: i,
      hasAnyInlineDiffs: r
    }),
    o = {
      "font-size": "12px",
      padding: "2px 4px",
      height: "20px",
      "box-sizing": "border-box",
      display: "flex",
      "align-items": "center",
      "justify-content": "center"
    },
    a = vt(() => t.uniqueFileUris.indexOf(t.uri?.toString() ?? "") === -1 || t.uniqueFileUris.length > 1),
    l = {
      display: "flex",
      "flex-direction": "row",
      padding: "6px",
      border: "1px solid var(--cursor-stroke-secondary)",
      "box-shadow": "var(--cursor-box-shadow-lg)",
      "background-color": "var(--vscode-editorWidget-background)",
      "border-radius": "6px",
      "align-items": "center",
      "justify-content": "center",
      "min-width": "fit-content",
      "pointer-events": "auto"
    },
    c = ja(e, u_s),
    u = O => e.set(u_s, O),
    d = JIt(c),
    h = vt(() => d().width <= FXf),
    p = vt(() => h() ? "104px" : "116px"),
    f = vt(() => h() ? "108px" : "144px"),
    g = vt(() => "220px"),
    _ = vt(() => a()),
    b = vt(() => _() && (!i() || t.totalChanges === 0)),
    y = vt(() => _() && i() && t.totalChanges > 0),
    S = ja(e, PMi),
    k = O => e.set(O ? BXf : DEl);
  jn(() => {
    t.uri?.toString(), t.fileIndexInInlineDiffs, t.currentVisibleChange, t.totalChanges, k(!1);
  }), jn(() => {
    (!i() || t.isGenerating) && k(!1);
  }), Zn(() => {
    const O = e.get(mXt);
    O !== void 0 && window.clearTimeout(O);
  });
  const w = ja(e, d_s),
    T = O => e.set(d_s, O),
    I = ja(e, h_s),
    A = O => e.set(h_s, O),
    P = () => {
      T(!0), I()?.focus(), window.addEventListener("keydown", M);
    },
    M = O => {
      const U = I();
      if (!w() || document.activeElement !== U) {
        window.removeEventListener("keydown", M), T(!1);
        return;
      }
      switch (O.key) {
        case "ArrowUp":
          t.onNavigateToPreviousChange(), O.preventDefault();
          break;
        case "ArrowDown":
          t.onNavigateToNextChange(), O.preventDefault();
          break;
        case "Escape":
          T(!1), U?.blur(), window.removeEventListener("keydown", M), O.preventDefault();
          break;
      }
    },
    N = () => {
      T(!1), window.removeEventListener("keydown", M);
    };
  return Zn(() => {
    window.removeEventListener("keydown", M);
  }), jn(() => {
    w() || window.removeEventListener("keydown", M);
  }), Ie(Bt, {
    get when() {
      return s();
    },
    get children() {
      var O = OXf();
      return td(u, O), O.style.setProperty("display", "flex"), O.style.setProperty("justify-content", "center"), O.style.setProperty("width", "100%"), O.style.setProperty("align-items", "center"), O.style.setProperty("gap", "6px"), O.style.setProperty("margin-bottom", "6px"), O.style.setProperty("pointer-events", "none"), je(O, Ie(Bt, {
        get when() {
          return !t.isGenerating;
        },
        get fallback() {
          return (() => {
            var U = MEl();
            return je(U, Ie(dl, {
              variant: "text",
              get codicon() {
                return yt.stop;
              },
              get onClick() {
                return t.onCancelGeneration;
              },
              style: o,
              children: "Cancel"
            })), Wn(j => Ka(U, l, j)), U;
          })();
        },
        get children() {
          return [Ie(Bt, {
            get when() {
              return i();
            },
            get children() {
              var U = NXf(),
                j = U.firstChild,
                $ = j.nextSibling,
                H = $.firstChild;
              return j.addEventListener("blur", N), j.addEventListener("click", P), td(A, j), j.style.setProperty("outline", "none"), je(j, Ie(Z_, {
                get codicon() {
                  return yt.chevronUp;
                },
                get onClick() {
                  return t.onNavigateToPreviousChange;
                },
                get hintText() {
                  return t.previousChangeKeybinding;
                },
                class: "opacity-40"
              }), null), je(j, Ie(Bt, {
                get when() {
                  return t.totalChanges > 0;
                },
                get children() {
                  return Ie(MXf, {
                    get current() {
                      return t.currentVisibleChange;
                    },
                    get total() {
                      return t.totalChanges;
                    },
                    onClick: W => {
                      W.shiftKey || W.metaKey || W.ctrlKey ? t.onNavigateToPreviousChange() : t.onNavigateToNextChange();
                    },
                    get hintText() {
                      return `${t.currentVisibleChange} of ${t.totalChanges} total changes`;
                    }
                  });
                }
              }), null), je(j, Ie(Z_, {
                get codicon() {
                  return yt.chevronDown;
                },
                get onClick() {
                  return t.onNavigateToNextChange;
                },
                class: "opacity-40",
                get hintText() {
                  return t.nextChangeKeybinding;
                }
              }), null), je(H, Ie(dl, {
                variant: "outline",
                onClick: () => {
                  if (!S()) {
                    k(!0);
                    return;
                  }
                  k(!1), t.onRejectChanges();
                },
                style: o,
                get keybinding() {
                  return S() || h() ? void 0 : t.rejectKeybinding;
                },
                get hintText() {
                  return Kr(() => !!S())() ? "Click again to confirm undo" : h() ? t.rejectKeybinding : void 0;
                },
                get children() {
                  return Kr(() => !!S())() ? "Confirm" : h() ? "Undo" : "Undo All";
                }
              }), null), je(H, Ie(dl, {
                variant: "primary",
                get onClick() {
                  return t.onAcceptChanges;
                },
                style: o,
                get keybinding() {
                  return h() ? void 0 : t.acceptKeybinding;
                },
                get hintText() {
                  return h() ? t.acceptKeybinding : void 0;
                },
                get children() {
                  return h() ? "Keep" : "Keep All";
                }
              }), null), Wn(W => {
                var z = {
                    ...l,
                    gap: "20px"
                  },
                  K = p();
                return W.e = Ka(U, z, W.e), K !== W.t && ((W.t = K) != null ? j.style.setProperty("min-width", K) : j.style.removeProperty("min-width")), W;
              }, {
                e: void 0,
                t: void 0
              }), U;
            }
          }), Ie(Bt, {
            get when() {
              return b();
            },
            get children() {
              var U = LXf(),
                j = U.firstChild;
              return je(j, Ie(dl, {
                variant: "text",
                get onClick() {
                  return t.onAcceptAllOutstandingChanges;
                },
                get style() {
                  return {
                    ...o,
                    color: "var(--vscode-button-secondaryForeground)"
                  };
                },
                children: "Keep all changes"
              }), null), je(j, Ie(dl, {
                variant: "primary",
                get rightCodicon() {
                  return yt.chevronRight;
                },
                get onClick() {
                  return t.onNavigateToNextFile;
                },
                get hintText() {
                  return t.nextFileKeybinding;
                },
                style: o,
                children: "Review next file"
              }), null), Wn($ => Ka(U, {
                ...l,
                "min-width": g(),
                "justify-content": "center"
              }, $)), U;
            }
          }), Ie(Bt, {
            get when() {
              return y();
            },
            get children() {
              var U = MEl();
              return je(U, Ie(Z_, {
                get codicon() {
                  return yt.chevronLeft;
                },
                get onClick() {
                  return t.onNavigateToPreviousFile;
                },
                get hintText() {
                  return t.previousFileKeybinding;
                },
                class: "opacity-40"
              }), null), je(U, Ie(MXf, {
                get current() {
                  return t.fileIndexInInlineDiffs !== void 0 ? t.fileIndexInInlineDiffs + 1 : 1;
                },
                get total() {
                  return t.uniqueFileUris.length;
                },
                onClick: j => {
                  j.shiftKey || j.metaKey || j.ctrlKey ? t.onNavigateToPreviousFile() : t.onNavigateToNextFile();
                },
                get subText() {
                  return h() ? void 0 : "files";
                },
                get hintText() {
                  return h() ? `${t.fileIndexInInlineDiffs !== void 0 ? t.fileIndexInInlineDiffs + 1 : 1} of ${t.inlineDiffs.length} files` : void 0;
                }
              }), null), je(U, Ie(Z_, {
                get codicon() {
                  return yt.chevronRight;
                },
                get onClick() {
                  return t.onNavigateToNextFile;
                },
                class: "opacity-40",
                get hintText() {
                  return t.nextFileKeybinding;
                }
              }), null), Wn(j => Ka(U, {
                ...l,
                gap: "4px",
                "min-width": f()
              }, j)), U;
            }
          })];
        }
      })), O;
    }
  });
}
var DXf,
  NXf,
  LXf,
  MEl,
  OXf,
  FXf,
  u_s,
  PMi,
  mXt,
  d_s,
  h_s,
  DEl,
  BXf,
  WS0 = L({
    "pureAIPromptBar.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), Yi(), US0(), rye(), W1(), BF(), hXt(), o_(), c5(), IMi(), $S0(), DXf = Ct("<div class=opacity-60> / "), NXf = Ct('<div class="flex items-center gap-[40px] pure-ai-prompt-bar"><div class="flex items-center gap-1 ml-0.5"tabindex=0></div><div class=diff-review-trailing-actions><div class=diff-review-primary-actions>'), LXf = Ct('<div><div class="flex items-center gap-1.5">'), MEl = Ct("<div>"), OXf = Ct("<div class=pure-ai-prompt-bar>"), FXf = 720, u_s = ys(void 0), PMi = ys(!1), mXt = ys(void 0), d_s = ys(!1), h_s = ys(void 0), DEl = ys(null, (t, e) => {
        const n = t(mXt);
        n !== void 0 && (window.clearTimeout(n), e(mXt, void 0)), e(PMi, !1);
      }), BXf = ys(null, (t, e) => {
        const n = t(mXt);
        n !== void 0 && window.clearTimeout(n), e(PMi, !0), e(mXt, window.setTimeout(() => e(DEl), 4e3));
      });
    }
  });
function GS0(t) {
  const e = as(),
    n = Z4(TMi),
    i = vt(() => e.keybindingService.lookupKeybinding(CMn)?.getLabel() ?? ""),
    r = Z4(e_s),
    s = Z4(t_s),
    o = Z4(EMn),
    a = Z4(TMn),
    l = kXf(t.editor),
    [c, u] = Yt([]);
  tu(() => {
    u([...e.diffChangeSourceRegistry.getDescriptors()]);
    const z = e.diffChangeSourceRegistry.onDidChange(() => {
      u([...e.diffChangeSourceRegistry.getDescriptors()]);
    });
    Zn(() => z.dispose());
  });
  const d = vt(() => {
      const z = new Map(),
        K = Q => {
          const X = Q.metadata?.composerId;
          if (!X) return !1;
          let ee = z.get(X);
          return ee === void 0 && (ee = e.composerDataService.isWorktreeComposer(X), z.set(X, ee)), ee;
        },
        G = c().filter(Q => Q.metadata?.source === wbe).filter(Q => !K(Q)).filter(Q => !bPe(Q.uri)).filter(Q => !Q.metadata?.hideDecorations);
      if (!t.uri) return G;
      const Y = G.find(X => Nie(X, t.uri) && X.metadata?.composerId)?.metadata?.composerId;
      return Y ? G.filter(Q => Q.metadata?.composerId === Y) : G;
    }),
    h = vt(() => {
      const z = d();
      return z.length === 0 ? [] : z.sort((K, G) => {
        const Y = K.metadata?.createdAt,
          Q = G.metadata?.createdAt;
        return Y !== void 0 && Q !== void 0 ? Y < Q ? -1 : 1 : Iu.isEqual(K.uri, G.uri) ? K.currentRange.startLineNumber - G.currentRange.startLineNumber : K.uri.toString() < G.uri.toString() ? -1 : 1;
      }).flatMap(K => K.changes.slice().sort((G, Y) => G.addedRange.startLineNumber - Y.addedRange.startLineNumber).map(G => ({
        uri: K.uri,
        startLineNumber: K.currentRange.startLineNumber + G.addedRange.startLineNumber - 1
      })));
    }),
    p = xC(e.aiService.inprogressAIGenerations),
    f = vt(() => {
      const z = d();
      if (z.length === 0 || !t.uri) return !1;
      const K = p();
      return z.some(G => K.some(Y => Y.generationUUID === G.metadata?.generationId && t.uri !== void 0 && Nie(G, t.uri) && Y.metadata?.type !== "composer"));
    }),
    g = vt(() => t.uri ? h().filter(z => t.uri !== void 0 && Nie({
      uri: z.uri
    }, t.uri)) : []),
    _ = vt(() => {
      const z = d();
      return a_s(z.map(G => ({
        uri: G.uri,
        currentRange: G.currentRange,
        createdAt: G.metadata?.createdAt
      }))).map(G => G.toString());
    }),
    b = () => {
      e.commandService.executeCommand(EMi, t.editor);
    },
    y = () => {
      t.editor.focus(), e.commandService.executeCommand(TMn);
    },
    S = () => {
      if (t.uri) return d().find(z => t.uri !== void 0 && Nie(z, t.uri));
    },
    k = async () => {
      const z = S();
      z && (await e.diffChangeSourceRegistry.accept(z.id), await iat(e));
    },
    w = async () => {
      const z = d().map(K => K.id);
      for (const K of z) await e.diffChangeSourceRegistry.accept(K, {
        sourceContext: "editor"
      });
      await iat(e);
    },
    T = () => {
      const z = S();
      z && e.diffChangeSourceRegistry.reject(z.id);
    },
    [I, A] = Yt(0),
    [P, M] = Yt(0),
    N = () => {
      if (!$()) {
        A(0), M(0);
        return;
      }
      if (J4.get(t.editor)) {
        const K = t.uri,
          G = d().filter(te => K !== void 0 && Nie(te, K)).flatMap(te => te.changes.map(ie => ({
            startLineNumber: te.currentRange.startLineNumber + ie.addedRange.startLineNumber - 1,
            endLineNumber: te.currentRange.startLineNumber + ie.addedRange.endLineNumberExclusive - 1,
            startColumn: 1,
            endColumn: 1
          }))),
          Y = G.length;
        M(Y);
        const Q = t.editor.getPosition(),
          X = t.editor.getVisibleRanges();
        let ee = -1;
        if (Q && X.some(te => te.containsPosition(Q)) && (ee = G.findIndex(te => Q.lineNumber >= te.startLineNumber && Q.lineNumber <= te.endLineNumber)), ee === -1 && X.length > 0) {
          const te = Math.floor((X[0].startLineNumber + X[X.length - 1].endLineNumber) / 2);
          ee = G.reduce((ie, re, se) => Math.abs(re.startLineNumber - te) < Math.abs(G[ie].startLineNumber - te) ? se : ie, 0);
        }
        ee === -1 && X.length > 0 && (ee = G.findIndex(te => te.startLineNumber >= X[0].startLineNumber && te.endLineNumber <= X[X.length - 1].endLineNumber)), A(ee + 1);
      }
    };
  jn(() => {
    if ($()) {
      N();
      const z = t.editor.onDidScrollChange(N),
        K = t.editor.onDidChangeCursorPosition(N),
        G = t.editor.onDidChangeModelContent(N);
      Zn(() => {
        z.dispose(), K.dispose(), G.dispose();
      });
    } else A(0), M(0);
  });
  const O = (z = !1) => {
      const K = J4.get(t.editor);
      if (K) {
        const G = z ? I() : void 0;
        K.navigateToChange("previous", G), N();
      }
    },
    U = (z = !1) => {
      const K = J4.get(t.editor);
      if (K) {
        const G = z ? I() : void 0;
        K.navigateToChange("next", G), N();
      }
    },
    j = () => {
      t.editor.focus(), e.commandService.executeCommand(EMn);
    },
    $ = vt(() => t.uri ? d().some(z => t.uri !== void 0 && Nie(z, t.uri)) : !1),
    H = () => {
      const z = J4.get(t.editor);
      if (z) {
        const K = I();
        K > 0 && K <= P() && z.focusOnCurrentChange(K);
      }
    },
    W = vt(() => {
      if (!t.uri) return;
      const K = _().findIndex(G => G === t.uri?.toString());
      return K === -1 ? void 0 : K;
    });
  return Ie(HS0, {
    get shouldShowInEditorContext() {
      return l();
    },
    get isGenerating() {
      return f();
    },
    get inlineDiffs() {
      return d();
    },
    get changesInCurrentFile() {
      return g();
    },
    get uniqueFileUris() {
      return _();
    },
    get uri() {
      return t.uri;
    },
    get fileIndexInInlineDiffs() {
      return W();
    },
    onCancelGeneration: b,
    onNavigateToPreviousFile: y,
    onAcceptChanges: k,
    onAcceptAllOutstandingChanges: w,
    onRejectChanges: T,
    onNavigateToPreviousChange: () => O(!0),
    onNavigateToNextChange: () => U(!0),
    onNavigateToCurrentChange: H,
    onNavigateToNextFile: j,
    get acceptKeybinding() {
      return n();
    },
    get rejectKeybinding() {
      return i();
    },
    get nextChangeKeybinding() {
      return r();
    },
    get previousChangeKeybinding() {
      return s();
    },
    get nextFileKeybinding() {
      return o();
    },
    get previousFileKeybinding() {
      return a();
    },
    get currentVisibleChange() {
      return I();
    },
    get totalChanges() {
      return P();
    },
    get composerHandle() {
      return e.composerDataService.selectedComposerHandle;
    }
  });
}
function UXf(t, e, n, i) {
  return mC(() => {
    const r = e.getURI();
    return Ie(GS0, {
      uri: r,
      editor: i
    });
  }, t, n);
}
function qS0(t, e, n) {
  return mC(() => {
    const [i, r] = Yt(n.getModel()?.uri),
      s = n.onDidChangeModel(() => r(n.getModel()?.uri));
    return Zn(() => s.dispose()), Ie(Bt, {
      get when() {
        return i();
      },
      children: o => Ie(FS0, {
        editor: n,
        get uri() {
          return o();
        }
      })
    });
  }, t, e);
}