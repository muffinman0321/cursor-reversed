function m8n(e, t) {
  const i = xr().experimentService.getDynamicConfigParamProperty(e, t);
  return Bk(i);
}
function g8n() {
  const t = xr().diffDecorationVisibilityService,
    [n, i] = $t(t.shouldHideInlineDiffs()),
    r = t.onDidChangeGlobal(() => {
      i(t.shouldHideInlineDiffs());
    });
  return Rn(() => r.dispose()), n;
}
var $N = W({
  "experimentHooks.js"() {
    "use strict";

    I(), ti(), Yy(), ho(), tH();
  }
});
function knp(e) {
  const t = xr(),
    [n, i] = $t({
      activeGroupId: t.editorGroupService.activeGroup?.id,
      editorGroupId: void 0,
      groupCount: t.editorGroupService.count
    }),
    r = () => {
      const s = t.editorService.visibleEditorPanes.find(o => iF(o.getControl()) === e)?.group.id;
      i({
        activeGroupId: t.editorGroupService.activeGroup?.id,
        editorGroupId: s,
        groupCount: t.editorGroupService.count
      });
    };
  return il(() => {
    r();
    const s = [t.editorService.onDidActiveEditorChange(r), t.editorService.onDidVisibleEditorsChange(r), t.editorGroupService.onDidChangeActiveGroup(r), t.editorGroupService.onDidActivateGroup(r), t.editorGroupService.onDidAddGroup(r), t.editorGroupService.onDidRemoveGroup(r)];
    Rn(() => {
      for (const o of s) o.dispose();
    });
  }), He(() => {
    const s = n();
    return s.groupCount <= 1 ? !0 : s.editorGroupId !== void 0 && s.editorGroupId === s.activeGroupId;
  });
}
var wnp = W({
    "useReviewControlsVisibility.js"() {
      "use strict";

      I(), Dv(), ti(), ho();
    }
  }),
  Oj_ = W({
    "BreadcrumbReviewControls.css"() {}
  });
function Cnp(e) {
  return (() => {
    var t = Enp(),
      n = t.firstChild,
      i = n.nextSibling,
      r = i.nextSibling;
    return t.addEventListener("mousedown", s => e.onClick(s)), Fe(t, () => e.current, n), Fe(t, () => e.delimiter || "of", i), Fe(t, () => e.total, null), Fe(t, _e(Dt, {
      get when() {
        return e.subText;
      },
      get children() {
        return [" ", Wr(() => e.subText)];
      }
    }), null), t;
  })();
}
function Tnp(e) {
  return e.shiftKey || (Di ? e.metaKey : e.ctrlKey);
}
function Fj_(e) {
  const t = xr(),
    n = g8n(),
    i = knp(yr(() => e.editor)),
    r = UN(Vlr),
    s = UN(qlr),
    o = UN(SXt),
    a = UN(yXt),
    c = Ug(),
    l = $a(c, Q9o),
    u = q => c.set(Q9o, q);
  il(() => {
    u([...t.diffChangeSourceRegistry.getDescriptors()]);
    const q = t.diffChangeSourceRegistry.onDidChange(() => {
      u([...t.diffChangeSourceRegistry.getDescriptors()]);
    });
    Rn(() => q.dispose());
  });
  const h = He(() => {
      const q = l().filter(Y => Y.metadata?.source === Lte).filter(Y => !t.composerDataService.isWorktreeComposer(Y.metadata?.composerId)).filter(Y => !QLe(Y.uri)).filter(Y => !Y.metadata?.hideDecorations);
      if (!e.uri) return q;
      const z = q.find(Z => xz(Z, e.uri) && Z.metadata?.composerId)?.metadata?.composerId;
      return z ? q.filter(Y => Y.metadata?.composerId === z) : q;
    }),
    p = He(() => e.uri ? h().some(q => xz(q, e.uri)) : !1),
    g = He(() => Qlr(h().map(q => ({
      uri: q.uri,
      currentRange: q.currentRange,
      createdAt: q.metadata?.createdAt
    }))).map(q => q.toString())),
    f = He(() => {
      if (!e.uri) return;
      const q = g().findIndex(z => z === e.uri?.toString());
      return q === -1 ? void 0 : q;
    }),
    v = $a(c, J9o),
    b = q => c.set(J9o, q),
    y = He(() => e.uri ? h().filter(z => xz(z, e.uri)).reduce((z, Y) => z + Y.changes.length, 0) : 0),
    w = () => {
      if (!p()) {
        b(0);
        return;
      }
      if (!z2.get(e.editor)) {
        b(0);
        return;
      }
      const z = h().filter(te => e.uri && xz(te, e.uri)),
        Y = e.editor.getModel()?.getLineCount() ?? 0,
        Z = z.flatMap(te => te.changes.map(ee => {
          const ne = te.currentRange.startLineNumber + ee.addedRange.startLineNumber - 1,
            oe = te.currentRange.startLineNumber + ee.addedRange.endLineNumberExclusive - 1,
            ce = ee.addedRange.startLineNumber === ee.addedRange.endLineNumberExclusive,
            le = Math.min(ce ? ne + 1 : oe, Y);
          return {
            start: ne,
            end: oe,
            widgetLine: le
          };
        }));
      if (Z.length === 0) {
        b(0);
        return;
      }
      const X = e.editor.getPosition(),
        K = e.editor.getVisibleRanges();
      let Q = -1;
      if (X && K.some(te => te.containsPosition(X)) && (Q = Z.findIndex(te => X.lineNumber >= te.start && X.lineNumber <= te.end || X.lineNumber === te.widgetLine)), Q === -1 && K.length > 0) {
        const te = Math.floor((K[0].startLineNumber + K[K.length - 1].endLineNumber) / 2);
        Q = Z.reduce((ee, ne, oe) => Math.abs(ne.start - te) < Math.abs(Z[ee].start - te) ? oe : ee, 0);
      }
      b(Q + 1);
    };
  sn(() => {
    if (p()) {
      yr(w);
      const q = e.editor.onDidScrollChange(w),
        z = e.editor.onDidChangeCursorPosition(w),
        Y = e.editor.onDidChangeModelContent(w);
      Rn(() => {
        q.dispose(), z.dispose(), Y.dispose();
      });
    } else b(0);
  }), sn(() => {
    h(), p() && yr(w);
  });
  const E = () => {
      if (!e.uri) return;
      const q = h().find(z => xz(z, e.uri));
      q && t.diffChangeSourceRegistry.accept(q.id);
    },
    x = () => {
      if (!e.uri) return;
      const q = h().find(z => xz(z, e.uri));
      q && t.diffChangeSourceRegistry.reject(q.id);
    },
    A = async () => {
      const q = h().map(z => z.id);
      for (const z of q) await t.diffChangeSourceRegistry.accept(z, {
        sourceContext: "editor"
      });
      await s7e(t);
    },
    M = UN(_Xt),
    D = () => {
      e.editor.focus(), t.commandService.executeCommand(yXt);
    },
    L = () => {
      e.editor.focus(), t.commandService.executeCommand(SXt);
    },
    O = He(() => f() === void 0 || g().length > 1),
    F = He(() => e.uri?.scheme === ft.vscodeNotebookCell || !i() || n() && h().filter(q => !q.metadata?.hideDecorations).length === 0 ? !1 : n() ? p() : h().length > 0),
    H = He(() => !n() && !p() && h().length > 0),
    B = () => {
      e.editor.focus(), z2.get(e.editor)?.navigateToChange("previous", v()), w();
    },
    G = () => {
      e.editor.focus(), z2.get(e.editor)?.navigateToChange("next", v()), w();
    },
    j = He(() => {
      if (!e.uri) return !1;
      const z = h().find(Y => xz(Y, e.uri))?.metadata?.composerId;
      return t.composerDataService.isWorktreeComposer(z);
    });
  return _e(Dt, {
    get when() {
      return F();
    },
    get children() {
      var q = Mnp();
      return Fe(q, _e(Dt, {
        get when() {
          return !H();
        },
        get children() {
          var z = Z9o();
          return Fe(z, _e(Dt, {
            get when() {
              return p();
            },
            get children() {
              return [(() => {
                var Y = Inp();
                return Fe(Y, _e(bv, {
                  get codicon() {
                    return Oe.chevronUp;
                  },
                  onMouseDown: B,
                  get hintText() {
                    return s();
                  }
                }), null), Fe(Y, _e(Cnp, {
                  get current() {
                    return v();
                  },
                  get total() {
                    return y();
                  },
                  onClick: Z => {
                    Tnp(Z) ? B() : G();
                  }
                }), null), Fe(Y, _e(bv, {
                  get codicon() {
                    return Oe.chevronDown;
                  },
                  onMouseDown: G,
                  get hintText() {
                    return r();
                  }
                }), null), Y;
              })(), (() => {
                var Y = xnp();
                return Y.style.setProperty("height", "12px"), Y.style.setProperty("width", "1px"), Y.style.setProperty("opacity", "0.4"), Y.style.setProperty("background", "var(--cursor-text-tertiary)"), Y;
              })()];
            }
          }), null), Fe(z, _e(Dt, {
            get when() {
              return O();
            },
            get children() {
              var Y = Rnp(),
                Z = Y.firstChild;
              return Fe(Z, _e(bv, {
                get codicon() {
                  return Oe.chevronRight;
                },
                onMouseDown: D,
                get hintText() {
                  return a();
                }
              })), Fe(Y, _e(Dt, {
                get when() {
                  return h().length > 0;
                },
                get children() {
                  return [_e(Cnp, {
                    get current() {
                      return (f() ?? 0) + 1;
                    },
                    get total() {
                      return g().length;
                    },
                    onClick: X => {
                      Tnp(X) ? D() : L();
                    }
                  }), Anp()];
                }
              }), null), Fe(Y, _e(bv, {
                get codicon() {
                  return Oe.chevronRight;
                },
                onMouseDown: L,
                get hintText() {
                  return o();
                }
              }), null), Y;
            }
          }), null), Fe(z, _e(Dt, {
            get when() {
              return Wr(() => !!p())() && !j();
            },
            get children() {
              return [_e(Od, {
                variant: "outline",
                onMouseDown: x,
                class: "breadcrumbs-action-btn",
                children: "Undo File"
              }), _e(Od, {
                variant: "primary",
                onMouseDown: E,
                get keybinding() {
                  return M();
                },
                class: "breadcrumbs-action-btn",
                children: "Keep File"
              })];
            }
          }), null), z;
        }
      }), null), Fe(q, _e(Dt, {
        get when() {
          return H();
        },
        get children() {
          var z = Z9o();
          return Fe(z, _e(Od, {
            variant: "primary",
            onMouseDown: () => void A(),
            class: "breadcrumbs-action-btn",
            children: "Keep all changes"
          }), null), Fe(z, _e(Od, {
            variant: "secondary",
            onMouseDown: L,
            get hintText() {
              return o();
            },
            class: "breadcrumbs-action-btn",
            children: "Review Next File"
          }), null), z;
        }
      }), null), q;
    }
  });
}
var Enp,
  Inp,
  xnp,
  Anp,
  Rnp,
  Z9o,
  Mnp,
  Q9o,
  J9o,
  Bj_ = W({
    "BreadcrumbReviewControls.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), hi(), qn(), CC(), ho(), Jw(), bL(), wae(), b_(), $N(), dB(), MN(), h8n(), X$e(), wnp(), Oj_(), Enp = Et("<div class=breadcrumbs-change-counter role=button tabindex=0> <!> "), Inp = Et('<div class="flex items-center gap-1 min-w-[72px] justify-between">'), xnp = Et("<div>"), Anp = Et('<span class="text-[12px] text-[var(--vscode-foreground)] opacity-60 tabular-nums">Files'), Rnp = Et('<div class="flex items-center gap-1 min-w-[72px] justify-between"><span class="inline-flex rotate-180">'), Z9o = Et('<div class="flex items-center gap-1.5">'), Mnp = Et("<div class=breadcrumbs-extra-actions>"), Q9o = To([]), J9o = To(0);
    }
  }),
  Uj_ = W({
    "agentLayoutMultiDiffTabContent.css"() {}
  });
function $j_({
  shouldShowInEditorContext: e,
  isNotebookCell: t,
  shouldHideDiffs: n,
  hasInlineDiffsInCurrentFile: i,
  hasAnyInlineDiffs: r
}) {
  return He(() => !e() || t() ? !1 : n() ? i() : r());
}
var Hj_ = W({
  "promptBarVisibility.js"() {
    "use strict";

    I(), ti();
  }
});
function Dnp(e) {
  const {
    showHover: t,
    hideHover: n
  } = eQ({
    delay: 600
  });
  return (() => {
    var i = Pnp(),
      r = i.firstChild;
    return i.addEventListener("click", s => e.onClick(s)), i.style.setProperty("font-size", "12px"), i.style.setProperty("color", "var(--vscode-foreground)"), i.style.setProperty("cursor", "pointer"), i.style.setProperty("font-feature-settings", '"tnum"'), i.style.setProperty("font-variant-numeric", "tabular-nums"), i.style.setProperty("text-align", "center"), i.style.setProperty("white-space", "nowrap"), Boe(i, Fk(() => e.hintText ? {
      onMouseEnter: s => {
        t(s, e.hintText ?? "");
      },
      onMouseLeave: () => {
        n();
      }
    } : {}), !1, !0), Fe(i, () => e.current, r), Fe(i, () => e.total, null), Fe(i, _e(Dt, {
      get when() {
        return e.subText;
      },
      get children() {
        return [" ", Wr(() => e.subText)];
      }
    }), null), i;
  })();
}
function Wj_(e) {
  const t = Ug();
  t.set(nur, void 0), t.set(f8n, !1), t.set(bEt, void 0), t.set(iur, !1), t.set(rur, void 0);
  const n = g8n(),
    i = He(() => e.uri === void 0 ? !1 : e.inlineDiffs.some(B => xz(B, e.uri) || B.uri.fsPath === e.uri.fsPath ? n() ? !B.metadata?.hideDecorations : !0 : !1)),
    r = He(() => e.inlineDiffs.length > 0),
    s = $j_({
      shouldShowInEditorContext: () => e.shouldShowInEditorContext,
      isNotebookCell: () => e.uri?.scheme === ft.vscodeNotebookCell,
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
    a = He(() => e.uniqueFileUris.indexOf(e.uri?.toString() ?? "") === -1 || e.uniqueFileUris.length > 1),
    c = {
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
    l = $a(t, nur),
    u = B => t.set(nur, B),
    h = $rt(l),
    p = He(() => h().width <= Fnp),
    g = He(() => p() ? "104px" : "116px"),
    f = He(() => p() ? "108px" : "144px"),
    v = He(() => "220px"),
    b = He(() => a()),
    y = He(() => b() && (!i() || e.totalChanges === 0)),
    w = He(() => b() && i() && e.totalChanges > 0),
    E = $a(t, f8n),
    x = B => t.set(B ? Bnp : t6o);
  sn(() => {
    e.uri?.toString(), e.fileIndexInInlineDiffs, e.currentVisibleChange, e.totalChanges, x(!1);
  }), sn(() => {
    (!i() || e.isGenerating) && x(!1);
  }), Rn(() => {
    const B = t.get(bEt);
    B !== void 0 && window.clearTimeout(B);
  });
  const A = $a(t, iur),
    M = B => t.set(iur, B),
    D = $a(t, rur),
    L = B => t.set(rur, B),
    O = () => {
      M(!0), D()?.focus(), window.addEventListener("keydown", F);
    },
    F = B => {
      const G = D();
      if (!A() || document.activeElement !== G) {
        window.removeEventListener("keydown", F), M(!1);
        return;
      }
      switch (B.key) {
        case "ArrowUp":
          e.onNavigateToPreviousChange(), B.preventDefault();
          break;
        case "ArrowDown":
          e.onNavigateToNextChange(), B.preventDefault();
          break;
        case "Escape":
          M(!1), G?.blur(), window.removeEventListener("keydown", F), B.preventDefault();
          break;
      }
    },
    H = () => {
      M(!1), window.removeEventListener("keydown", F);
    };
  return Rn(() => {
    window.removeEventListener("keydown", F);
  }), sn(() => {
    A() || window.removeEventListener("keydown", F);
  }), _e(Dt, {
    get when() {
      return s();
    },
    get children() {
      var B = Onp();
      return ou(u, B), B.style.setProperty("display", "flex"), B.style.setProperty("justify-content", "center"), B.style.setProperty("width", "100%"), B.style.setProperty("align-items", "center"), B.style.setProperty("gap", "6px"), B.style.setProperty("margin-bottom", "6px"), B.style.setProperty("pointer-events", "none"), Fe(B, _e(Dt, {
        get when() {
          return !e.isGenerating;
        },
        get fallback() {
          return (() => {
            var G = e6o();
            return Fe(G, _e(Od, {
              variant: "text",
              get codicon() {
                return Oe.stop;
              },
              get onClick() {
                return e.onCancelGeneration;
              },
              style: o,
              children: "Cancel"
            })), Dn(j => Oa(G, c, j)), G;
          })();
        },
        get children() {
          return [_e(Dt, {
            get when() {
              return i();
            },
            get children() {
              var G = Lnp(),
                j = G.firstChild,
                q = j.nextSibling,
                z = q.firstChild;
              return j.addEventListener("blur", H), j.addEventListener("click", O), ou(L, j), j.style.setProperty("outline", "none"), Fe(j, _e(bv, {
                get codicon() {
                  return Oe.chevronUp;
                },
                get onClick() {
                  return e.onNavigateToPreviousChange;
                },
                get hintText() {
                  return e.previousChangeKeybinding;
                },
                class: "opacity-40"
              }), null), Fe(j, _e(Dt, {
                get when() {
                  return e.totalChanges > 0;
                },
                get children() {
                  return _e(Dnp, {
                    get current() {
                      return e.currentVisibleChange;
                    },
                    get total() {
                      return e.totalChanges;
                    },
                    onClick: Y => {
                      Y.shiftKey || Y.metaKey || Y.ctrlKey ? e.onNavigateToPreviousChange() : e.onNavigateToNextChange();
                    },
                    get hintText() {
                      return `${e.currentVisibleChange} of ${e.totalChanges} total changes`;
                    }
                  });
                }
              }), null), Fe(j, _e(bv, {
                get codicon() {
                  return Oe.chevronDown;
                },
                get onClick() {
                  return e.onNavigateToNextChange;
                },
                class: "opacity-40",
                get hintText() {
                  return e.nextChangeKeybinding;
                }
              }), null), Fe(z, _e(Od, {
                variant: "outline",
                onClick: () => {
                  if (!E()) {
                    x(!0);
                    return;
                  }
                  x(!1), e.onRejectChanges();
                },
                style: o,
                get keybinding() {
                  return E() || p() ? void 0 : e.rejectKeybinding;
                },
                get hintText() {
                  return Wr(() => !!E())() ? "Click again to confirm undo" : p() ? e.rejectKeybinding : void 0;
                },
                get children() {
                  return Wr(() => !!E())() ? "Confirm" : p() ? "Undo" : "Undo All";
                }
              }), null), Fe(z, _e(Od, {
                variant: "primary",
                get onClick() {
                  return e.onAcceptChanges;
                },
                style: o,
                get keybinding() {
                  return p() ? void 0 : e.acceptKeybinding;
                },
                get hintText() {
                  return p() ? e.acceptKeybinding : void 0;
                },
                get children() {
                  return p() ? "Keep" : "Keep All";
                }
              }), null), Dn(Y => {
                var Z = {
                    ...c,
                    gap: "20px"
                  },
                  X = g();
                return Y.e = Oa(G, Z, Y.e), X !== Y.t && ((Y.t = X) != null ? j.style.setProperty("min-width", X) : j.style.removeProperty("min-width")), Y;
              }, {
                e: void 0,
                t: void 0
              }), G;
            }
          }), _e(Dt, {
            get when() {
              return y();
            },
            get children() {
              var G = Nnp(),
                j = G.firstChild;
              return Fe(j, _e(Od, {
                variant: "text",
                get onClick() {
                  return e.onAcceptAllOutstandingChanges;
                },
                get style() {
                  return {
                    ...o,
                    color: "var(--vscode-button-secondaryForeground)"
                  };
                },
                children: "Keep all changes"
              }), null), Fe(j, _e(Od, {
                variant: "primary",
                get rightCodicon() {
                  return Oe.chevronRight;
                },
                get onClick() {
                  return e.onNavigateToNextFile;
                },
                get hintText() {
                  return e.nextFileKeybinding;
                },
                style: o,
                children: "Review next file"
              }), null), Dn(q => Oa(G, {
                ...c,
                "min-width": v(),
                "justify-content": "center"
              }, q)), G;
            }
          }), _e(Dt, {
            get when() {
              return w();
            },
            get children() {
              var G = e6o();
              return Fe(G, _e(bv, {
                get codicon() {
                  return Oe.chevronLeft;
                },
                get onClick() {
                  return e.onNavigateToPreviousFile;
                },
                get hintText() {
                  return e.previousFileKeybinding;
                },
                class: "opacity-40"
              }), null), Fe(G, _e(Dnp, {
                get current() {
                  return e.fileIndexInInlineDiffs !== void 0 ? e.fileIndexInInlineDiffs + 1 : 1;
                },
                get total() {
                  return e.uniqueFileUris.length;
                },
                onClick: j => {
                  j.shiftKey || j.metaKey || j.ctrlKey ? e.onNavigateToPreviousFile() : e.onNavigateToNextFile();
                },
                get subText() {
                  return p() ? void 0 : "files";
                },
                get hintText() {
                  return p() ? `${e.fileIndexInInlineDiffs !== void 0 ? e.fileIndexInInlineDiffs + 1 : 1} of ${e.inlineDiffs.length} files` : void 0;
                }
              }), null), Fe(G, _e(bv, {
                get codicon() {
                  return Oe.chevronRight;
                },
                get onClick() {
                  return e.onNavigateToNextFile;
                },
                class: "opacity-40",
                get hintText() {
                  return e.nextFileKeybinding;
                }
              }), null), Dn(j => Oa(G, {
                ...c,
                gap: "4px",
                "min-width": f()
              }, j)), G;
            }
          })];
        }
      })), B;
    }
  });
}
var Pnp,
  Lnp,
  Nnp,
  e6o,
  Onp,
  Fnp,
  nur,
  f8n,
  bEt,
  iur,
  rur,
  t6o,
  Bnp,
  Gj_ = W({
    "pureAIPromptBar.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), hi(), Uj_(), Cae(), Jw(), bL(), vEt(), b_(), $N(), h8n(), Hj_(), Pnp = Et("<div class=opacity-60> / "), Lnp = Et('<div class="flex items-center gap-[40px] pure-ai-prompt-bar"><div class="flex items-center gap-1 ml-0.5"tabindex=0></div><div class=diff-review-trailing-actions><div class=diff-review-primary-actions>'), Nnp = Et('<div><div class="flex items-center gap-1.5">'), e6o = Et("<div>"), Onp = Et("<div class=pure-ai-prompt-bar>"), Fnp = 720, nur = To(void 0), f8n = To(!1), bEt = To(void 0), iur = To(!1), rur = To(void 0), t6o = To(null, (e, t) => {
        const n = e(bEt);
        n !== void 0 && (window.clearTimeout(n), t(bEt, void 0)), t(f8n, !1);
      }), Bnp = To(null, (e, t) => {
        const n = e(bEt);
        n !== void 0 && window.clearTimeout(n), t(f8n, !0), t(bEt, window.setTimeout(() => t(t6o), 4e3));
      });
    }
  });
function jj_(e) {
  const t = xr(),
    n = UN(_Xt),
    i = He(() => t.keybindingService.lookupKeybinding(bXt)?.getLabel() ?? ""),
    r = UN(Vlr),
    s = UN(qlr),
    o = UN(SXt),
    a = UN(yXt),
    c = knp(e.editor),
    [l, u] = $t([]);
  il(() => {
    u([...t.diffChangeSourceRegistry.getDescriptors()]);
    const Z = t.diffChangeSourceRegistry.onDidChange(() => {
      u([...t.diffChangeSourceRegistry.getDescriptors()]);
    });
    Rn(() => Z.dispose());
  });
  const h = He(() => {
      const Z = new Map(),
        X = te => {
          const ee = te.metadata?.composerId;
          if (!ee) return !1;
          let ne = Z.get(ee);
          return ne === void 0 && (ne = t.composerDataService.isWorktreeComposer(ee), Z.set(ee, ne)), ne;
        },
        K = l().filter(te => te.metadata?.source === Lte).filter(te => !X(te)).filter(te => !QLe(te.uri)).filter(te => !te.metadata?.hideDecorations);
      if (!e.uri) return K;
      const Q = K.find(ee => xz(ee, e.uri) && ee.metadata?.composerId)?.metadata?.composerId;
      return Q ? K.filter(te => te.metadata?.composerId === Q) : K;
    }),
    p = He(() => {
      const Z = h();
      return Z.length === 0 ? [] : Z.sort((X, K) => {
        const Q = X.metadata?.createdAt,
          te = K.metadata?.createdAt;
        return Q !== void 0 && te !== void 0 ? Q < te ? -1 : 1 : Sl.isEqual(X.uri, K.uri) ? X.currentRange.startLineNumber - K.currentRange.startLineNumber : X.uri.toString() < K.uri.toString() ? -1 : 1;
      }).flatMap(X => X.changes.slice().sort((K, Q) => K.addedRange.startLineNumber - Q.addedRange.startLineNumber).map(K => ({
        uri: X.uri,
        startLineNumber: X.currentRange.startLineNumber + K.addedRange.startLineNumber - 1
      })));
    }),
    g = Bk(t.aiService.inprogressAIGenerations),
    f = He(() => {
      const Z = h();
      if (Z.length === 0 || !e.uri) return !1;
      const X = g();
      return Z.some(K => X.some(Q => Q.generationUUID === K.metadata?.generationId && e.uri !== void 0 && xz(K, e.uri) && Q.metadata?.type !== "composer"));
    }),
    v = He(() => e.uri ? p().filter(Z => e.uri !== void 0 && xz({
      uri: Z.uri
    }, e.uri)) : []),
    b = He(() => {
      const Z = h();
      return Qlr(Z.map(K => ({
        uri: K.uri,
        currentRange: K.currentRange,
        createdAt: K.metadata?.createdAt
      }))).map(K => K.toString());
    }),
    y = () => {
      t.commandService.executeCommand(d8n, e.editor);
    },
    w = () => {
      e.editor.focus(), t.commandService.executeCommand(yXt);
    },
    E = () => {
      if (e.uri) return h().find(Z => e.uri !== void 0 && xz(Z, e.uri));
    },
    x = async () => {
      const Z = E();
      Z && (await t.diffChangeSourceRegistry.accept(Z.id), await s7e(t));
    },
    A = async () => {
      const Z = h().map(X => X.id);
      for (const X of Z) await t.diffChangeSourceRegistry.accept(X, {
        sourceContext: "editor"
      });
      await s7e(t);
    },
    M = () => {
      const Z = E();
      Z && t.diffChangeSourceRegistry.reject(Z.id);
    },
    [D, L] = $t(0),
    [O, F] = $t(0),
    H = () => {
      if (!q()) {
        L(0), F(0);
        return;
      }
      if (z2.get(e.editor)) {
        const X = e.uri,
          K = h().filter(oe => X !== void 0 && xz(oe, X)).flatMap(oe => oe.changes.map(ce => ({
            startLineNumber: oe.currentRange.startLineNumber + ce.addedRange.startLineNumber - 1,
            endLineNumber: oe.currentRange.startLineNumber + ce.addedRange.endLineNumberExclusive - 1,
            startColumn: 1,
            endColumn: 1
          }))),
          Q = K.length;
        F(Q);
        const te = e.editor.getPosition(),
          ee = e.editor.getVisibleRanges();
        let ne = -1;
        if (te && ee.some(oe => oe.containsPosition(te)) && (ne = K.findIndex(oe => te.lineNumber >= oe.startLineNumber && te.lineNumber <= oe.endLineNumber)), ne === -1 && ee.length > 0) {
          const oe = Math.floor((ee[0].startLineNumber + ee[ee.length - 1].endLineNumber) / 2);
          ne = K.reduce((ce, le, ue) => Math.abs(le.startLineNumber - oe) < Math.abs(K[ce].startLineNumber - oe) ? ue : ce, 0);
        }
        ne === -1 && ee.length > 0 && (ne = K.findIndex(oe => oe.startLineNumber >= ee[0].startLineNumber && oe.endLineNumber <= ee[ee.length - 1].endLineNumber)), L(ne + 1);
      }
    };
  sn(() => {
    if (q()) {
      H();
      const Z = e.editor.onDidScrollChange(H),
        X = e.editor.onDidChangeCursorPosition(H),
        K = e.editor.onDidChangeModelContent(H);
      Rn(() => {
        Z.dispose(), X.dispose(), K.dispose();
      });
    } else L(0), F(0);
  });
  const B = (Z = !1) => {
      const X = z2.get(e.editor);
      if (X) {
        const K = Z ? D() : void 0;
        X.navigateToChange("previous", K), H();
      }
    },
    G = (Z = !1) => {
      const X = z2.get(e.editor);
      if (X) {
        const K = Z ? D() : void 0;
        X.navigateToChange("next", K), H();
      }
    },
    j = () => {
      e.editor.focus(), t.commandService.executeCommand(SXt);
    },
    q = He(() => e.uri ? h().some(Z => e.uri !== void 0 && xz(Z, e.uri)) : !1),
    z = () => {
      const Z = z2.get(e.editor);
      if (Z) {
        const X = D();
        X > 0 && X <= O() && Z.focusOnCurrentChange(X);
      }
    },
    Y = He(() => {
      if (!e.uri) return;
      const X = b().findIndex(K => K === e.uri?.toString());
      return X === -1 ? void 0 : X;
    });
  return _e(Wj_, {
    get shouldShowInEditorContext() {
      return c();
    },
    get isGenerating() {
      return f();
    },
    get inlineDiffs() {
      return h();
    },
    get changesInCurrentFile() {
      return v();
    },
    get uniqueFileUris() {
      return b();
    },
    get uri() {
      return e.uri;
    },
    get fileIndexInInlineDiffs() {
      return Y();
    },
    onCancelGeneration: y,
    onNavigateToPreviousFile: w,
    onAcceptChanges: x,
    onAcceptAllOutstandingChanges: A,
    onRejectChanges: M,
    onNavigateToPreviousChange: () => B(!0),
    onNavigateToNextChange: () => G(!0),
    onNavigateToCurrentChange: z,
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
      return D();
    },
    get totalChanges() {
      return O();
    },
    get composerHandle() {
      return t.composerDataService.selectedComposerHandle;
    }
  });
}
function Unp(e, t, n, i) {
  return IS(() => {
    const r = t.getURI();
    return _e(jj_, {
      uri: r,
      editor: i
    });
  }, e, n);
}
function Vj_(e, t, n) {
  return IS(() => {
    const [i, r] = $t(n.getModel()?.uri),
      s = n.onDidChangeModel(() => r(n.getModel()?.uri));
    return Rn(() => s.dispose()), _e(Dt, {
      get when() {
        return i();
      },
      children: o => _e(Fj_, {
        editor: n,
        get uri() {
          return o();
        }
      })
    });
  }, e, t);
}