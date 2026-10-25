function LJC(t) {
  const e = PJC(t.diff),
    n = t.diff.activeLine !== void 0;
  return (() => {
    var i = sI_(),
      r = i.firstChild,
      s = r.firstChild,
      o = s.nextSibling,
      a = o.nextSibling,
      l = a.nextSibling,
      c = l.nextSibling,
      u = c.firstChild,
      d = r.nextSibling,
      h = d.nextSibling,
      p = h.firstChild,
      f = p.firstChild,
      g = p.nextSibling,
      _ = g.firstChild,
      b = g.nextSibling,
      y = b.firstChild,
      S = b.nextSibling,
      k = S.firstChild,
      w = h.nextSibling,
      T = w.firstChild,
      I = T.firstChild,
      A = I.nextSibling,
      P = A.firstChild,
      M = P.nextSibling,
      N = M.nextSibling,
      O = T.nextSibling;
    return je(s, () => e.label), je(o, () => GE_(t.diff.uri.toString())), je(a, () => MJC(t.diff.currentRange)), Lr(l, `card-status ${n ? "status-streaming" : "status-complete"}`), je(l, n ? "\u23F3 Streaming" : "\u2713 Complete"), je(c, () => t.diff.id.substring(0, 8), null), je(d, () => e.description), je(p, Ie(Sre, {
      label: "ID",
      get value() {
        return t.diff.id;
      },
      mono: !0
    }), null), je(p, Ie(Sre, {
      label: "Generation UUID",
      get value() {
        return t.diff.generationUUID;
      },
      mono: !0
    }), null), je(p, Ie(Bt, {
      get when() {
        return t.diff.cellId;
      },
      get children() {
        return Ie(Sre, {
          label: "Cell ID",
          get value() {
            return t.diff.cellId;
          },
          mono: !0
        });
      }
    }), null), je(p, Ie(Sre, {
      label: "Created At",
      get value() {
        return DJC(t.diff.createdAt);
      }
    }), null), je(p, Ie(Bt, {
      get when() {
        return t.diff.source;
      },
      get children() {
        return Ie(Sre, {
          label: "Source",
          get value() {
            return t.diff.source;
          }
        });
      }
    }), null), je(g, Ie(Sre, {
      label: "Current Range",
      get value() {
        return `L${t.diff.currentRange.startLineNumber} - L${t.diff.currentRange.endLineNumberExclusive - 1}`;
      }
    }), null), je(g, Ie(Bt, {
      get when() {
        return t.diff.pendingRange;
      },
      get children() {
        return Ie(Sre, {
          label: "Pending Range",
          get value() {
            return `L${t.diff.pendingRange.startLineNumber} - L${t.diff.pendingRange.endLineNumberExclusive - 1}`;
          }
        });
      }
    }), null), je(g, Ie(Bt, {
      get when() {
        return t.diff.activeLine !== void 0;
      },
      get children() {
        return Ie(Sre, {
          label: "Active Line",
          get value() {
            return t.diff.activeLine;
          }
        });
      }
    }), null), je(b, Ie(Sre, {
      label: "Hide Deletion Zones",
      get value() {
        return t.diff.hideDeletionViewZones;
      }
    }), null), je(b, Ie(Sre, {
      label: "Hide Decorations",
      get value() {
        return t.diff.hideDecorations ?? !1;
      }
    }), null), je(b, Ie(Sre, {
      label: "Native Accept/Reject",
      get value() {
        return t.diff.showNativeAcceptReject;
      }
    }), null), je(b, Ie(Sre, {
      label: "Attached to Prompt Bar",
      get value() {
        return t.diff.attachedToPromptBar ?? !1;
      }
    }), null), je(b, Ie(Sre, {
      label: "Can Undo Updates",
      get value() {
        return t.diff.canUndoUpdates;
      }
    }), null), je(S, Ie(Sre, {
      label: "onAccept",
      get value() {
        return t.diff.onAccept ? "Defined" : "Not defined";
      }
    }), null), je(S, Ie(Sre, {
      label: "onReject",
      get value() {
        return t.diff.onReject ? "Defined" : "Not defined";
      }
    }), null), je(S, Ie(Bt, {
      get when() {
        return t.diff.composerMetadata?.composerId;
      },
      get children() {
        return Ie(Sre, {
          label: "Composer ID",
          get value() {
            return t.diff.composerMetadata?.composerId;
          },
          mono: !0
        });
      }
    }), null), je(S, Ie(Bt, {
      get when() {
        return t.diff.toolCallId;
      },
      get children() {
        return Ie(Sre, {
          label: "Tool Call ID",
          get value() {
            return t.diff.toolCallId;
          },
          mono: !0
        });
      }
    }), null), je(i, Ie(Bt, {
      get when() {
        return t.diff.prompt;
      },
      get children() {
        var U = tI_(),
          j = U.firstChild,
          $ = j.firstChild,
          H = $.nextSibling,
          W = H.firstChild,
          z = W.nextSibling,
          K = z.nextSibling,
          G = j.nextSibling;
        return je(H, () => t.diff.prompt.length, z), je(G, () => t.diff.prompt), U;
      }
    }), w), je(i, Ie(Bt, {
      get when() {
        return t.showTextContent;
      },
      get children() {
        return [Ie(qE_, {
          title: "Original Text Lines",
          get lines() {
            return t.diff.originalTextLines;
          },
          variant: "original"
        }), Ie(qE_, {
          title: "New Text Lines",
          get lines() {
            return t.diff.newTextLines;
          },
          variant: "new"
        }), Ie(Bt, {
          get when() {
            return t.diff.extraContextLinesAbove?.length || t.diff.extraContextLinesBelow?.length;
          },
          get children() {
            var U = rI_(),
              j = U.firstChild;
            return je(U, Ie(Bt, {
              get when() {
                return t.diff.extraContextLinesAbove?.length;
              },
              get children() {
                var $ = nI_(),
                  H = $.firstChild,
                  W = H.firstChild,
                  z = W.nextSibling,
                  K = z.nextSibling,
                  G = H.nextSibling;
                return je(H, () => t.diff.extraContextLinesAbove?.length, z), je(G, Ie(Nu, {
                  get each() {
                    return t.diff.extraContextLinesAbove;
                  },
                  children: Y => (() => {
                    var Q = mCc(),
                      X = Q.firstChild;
                    return je(X, Y || "\xA0"), Q;
                  })()
                })), $;
              }
            }), null), je(U, Ie(Bt, {
              get when() {
                return t.diff.extraContextLinesBelow?.length;
              },
              get children() {
                var $ = iI_(),
                  H = $.firstChild,
                  W = H.firstChild,
                  z = W.nextSibling,
                  K = z.nextSibling,
                  G = H.nextSibling;
                return je(H, () => t.diff.extraContextLinesBelow?.length, z), je(G, Ie(Nu, {
                  get each() {
                    return t.diff.extraContextLinesBelow;
                  },
                  children: Y => (() => {
                    var Q = mCc(),
                      X = Q.firstChild;
                    return je(X, Y || "\xA0"), Q;
                  })()
                })), $;
              }
            }), null), U;
          }
        })];
      }
    }), w), je(A, () => t.diff.changes.length, M), je(O, Ie(Bt, {
      get when() {
        return t.diff.changes.length > 0;
      },
      get fallback() {
        return oI_();
      },
      get children() {
        return Ie(Nu, {
          get each() {
            return t.diff.changes;
          },
          children: (U, j) => Ie(NJC, {
            change: U,
            get index() {
              return j();
            },
            get newTextLines() {
              return t.diff.newTextLines;
            }
          })
        });
      }
    })), Wn(U => {
      var j = e.color,
        $ = e.color,
        H = t.diff.uri.toString(),
        W = t.diff.id;
      return j !== U.e && ((U.e = j) != null ? i.style.setProperty("border-left-color", j) : i.style.removeProperty("border-left-color")), $ !== U.t && ((U.t = $) != null ? s.style.setProperty("background-color", $) : s.style.removeProperty("background-color")), H !== U.a && So(o, "title", U.a = H), W !== U.o && So(c, "title", U.o = W), U;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    }), i;
  })();
}
function OJC() {
  const t = as(),
    e = t.inlineDiffService,
    n = t.editorService,
    i = Hp(),
    [r, s] = Yt(i.get(q9n));
  Zn(i.sub(q9n, () => s(i.get(q9n))));
  const [o, a] = Yt(i.get(z9n));
  Zn(i.sub(z9n, () => a(i.get(z9n))));
  const [l, c] = Yt(i.get(Bnn));
  Zn(i.sub(Bnn, () => c(i.get(Bnn))));
  const [u, d] = Yt(i.get(r$i));
  Zn(i.sub(r$i, () => d(i.get(r$i))));
  const [h, p] = Yt(i.get(k7s));
  Zn(i.sub(k7s, () => p(i.get(k7s))));
  const f = y => i.set(z9n, y),
    g = y => i.set(r$i, y),
    _ = () => {
      const y = e.inlineDiffs.nonReactive();
      i.set(q9n, [...y]);
    },
    b = () => {
      const S = n.activeEditor?.resource;
      i.set(Bnn, S?.toString() ?? null);
    };
  return tu(() => {
    _(), b();
    const y = e.inlineDiffs.event(() => {
        _();
      }),
      S = n.onDidActiveEditorChange(() => {
        b();
      });
    Zn(() => {
      y.dispose(), S.dispose();
    });
  }), Ie(gk, {
    title: "Inline Diff Service Debug",
    style: {
      display: "flex",
      "flex-direction": "column",
      gap: "16px",
      padding: "16px",
      height: "100%"
    },
    get children() {
      return [aI_(), (() => {
        var y = cI_(),
          S = y.firstChild,
          k = S.firstChild,
          w = S.nextSibling,
          T = w.firstChild,
          I = T.nextSibling,
          A = w.nextSibling;
        return je(y, Ie(dl, {
          onClick: _,
          variant: "secondary",
          children: "Refresh"
        }), S), k.addEventListener("change", P => g(P.currentTarget.checked)), T.addEventListener("change", P => f(P.currentTarget.checked)), je(w, Ie(Bt, {
          get when() {
            return Kr(() => !!o())() && l();
          },
          get children() {
            var P = lI_(),
              M = P.firstChild,
              N = M.nextSibling,
              O = N.nextSibling;
            return je(P, () => GE_(l() ?? ""), N), Wn(() => So(P, "title", l() ?? "")), P;
          }
        }), null), je(A, Ie(Bt, {
          get when() {
            return h().length !== r().length;
          },
          get fallback() {
            return [Kr(() => r().length), " diff", Kr(() => r().length !== 1 ? "s" : "")];
          },
          get children() {
            return [Kr(() => h().length), " / ", Kr(() => r().length), " diffs"];
          }
        })), Wn(() => k.checked = u()), Wn(() => T.checked = o()), y;
      })(), (() => {
        var y = dI_();
        return je(y, Ie(Bt, {
          get when() {
            return h().length > 0;
          },
          get fallback() {
            return (() => {
              var S = hI_();
              return je(S, Ie(Bt, {
                get when() {
                  return r().length > 0;
                },
                fallback: "No inline diffs. Generate some diffs using Cmd+K or Composer to see them here.",
                children: "No diffs match the current filter."
              })), S;
            })();
          },
          get children() {
            var S = uI_();
            return je(S, Ie(Nu, {
              get each() {
                return h();
              },
              children: k => Ie(LJC, {
                diff: k,
                get showTextContent() {
                  return u();
                }
              })
            })), S;
          }
        })), y;
      })()];
    }
  });
}
var zE_,
  VE_,
  KE_,
  YE_,
  XE_,
  QE_,
  ZE_,
  JE_,
  eI_,
  tI_,
  nI_,
  iI_,
  rI_,
  sI_,
  mCc,
  oI_,
  aI_,
  lI_,
  cI_,
  uI_,
  dI_,
  hI_,
  q9n,
  z9n,
  Bnn,
  r$i,
  k7s,
  FJC = L({
    "InlineDiffServiceDebugSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Vo(), W1(), vk(), RJC(), zE_ = Ct("<div class=detail-row><span class=detail-label>:</span><span>"), VE_ = Ct("<div class=change-lines><div class=change-lines-header>Removed Lines (<!>):"), KE_ = Ct("<div class=change-lines><div class=change-lines-header>Added Lines (<!>):"), YE_ = Ct("<div class=change-item><div class=change-header>Change <span></span></div><div class=change-info><div>Removed Range: L<!>-</div><div>Added Range: L<!>-"), XE_ = Ct('<div class="diff-line diff-line-removed"><span class=diff-prefix>-</span><span class=diff-content>'), QE_ = Ct('<div class="diff-line diff-line-added"><span class=diff-prefix>+</span><span class=diff-content>'), ZE_ = Ct('<div class=text-section><div class=text-section-header><span class=text-length>(<!> lines)</span></div><div class="text-content code-content">'), JE_ = Ct("<div class=empty-text>No lines"), eI_ = Ct("<div><span class=line-number></span><span class=line-content>"), tI_ = Ct('<div class=text-section><div class=text-section-header>Prompt<span class=text-length>(<!> chars)</span></div><div class="text-content prompt-content">'), nI_ = Ct('<div class=context-subsection><div class=context-label>Above (<!> lines)</div><div class="text-content code-content context-content">'), iI_ = Ct('<div class=context-subsection><div class=context-label>Below (<!> lines)</div><div class="text-content code-content context-content">'), rI_ = Ct("<div class=text-section><div class=text-section-header>Context Lines"), sI_ = Ct("<div class=single-diff-card><div class=single-diff-card-header><span class=type-badge-large></span><span class=card-file></span><span class=card-range></span><span></span><span class=card-id>#</span></div><div class=type-description-row></div><div class=card-properties-grid><div class=property-section><div class=property-section-header>Identity</div></div><div class=property-section><div class=property-section-header>Ranges</div></div><div class=property-section><div class=property-section-header>Flags</div></div><div class=property-section><div class=property-section-header>Callbacks & Metadata</div></div></div><div class=text-section><div class=text-section-header>Changes<span class=text-length>(<!> changes)</span></div><div class=changes-list>"), mCc = Ct('<div class="code-line code-line-context"><span class=line-content>'), oI_ = Ct("<div class=empty-text>No changes"), aI_ = Ct("<div class=inline-diff-header><h3>Inline Diff Service Debugger</h3><p class=description>Live view of all SingleInlineDiff objects from IInlineDiffService. Each card represents one diff with its complete internal state."), lI_ = Ct("<span class=current-file-name>(<!>)"), cI_ = Ct("<div class=inline-diff-controls><label class=filter-checkbox><input type=checkbox><span>Show text content</span></label><label class=filter-checkbox><input type=checkbox><span>Current file only</span></label><span class=diff-count>"), uI_ = Ct("<div class=diff-cards-list>"), dI_ = Ct("<div class=inline-diff-content>"), hI_ = Ct("<div class=empty-state>"), q9n = ys([]), z9n = ys(!1), Bnn = ys(null), r$i = ys(!0), k7s = ys(t => {
        let e = t(q9n);
        if (t(z9n) && t(Bnn)) {
          const n = t(Bnn);
          e = e.filter(i => i.uri.toString() === n);
        }
        return e;
      });
    }
  });
function BJC() {
  return Ie(gk, {
    title: "Cursor InProductEducation",
    get children() {
      var t = w7s();
      return t.style.setProperty("width", "420px"), je(t, Ie(mI_, {
        text: "Composer and Chat have been unified into a single Cursor Chat that can answer questions, edit code, and use tools.",
        primaryAction: {
          label: "Got it",
          onClick: () => console.log("Got it clicked")
        },
        secondaryAction: {
          label: "Learn More",
          onClick: () => console.log("Learn more clicked")
        },
        onDismiss: () => console.log("Dismissed")
      })), t;
    }
  });
}
var w7s,
  pI_,
  mI_,
  UJC = L({
    "InProductEducationSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), u5(), vk(), w7s = Ct("<div>"), pI_ = Ct("<div><div><div>"), mI_ = t => (() => {
        var e = pI_(),
          n = e.firstChild,
          i = n.firstChild;
        return e.style.setProperty("background", "radial-gradient(circle at 0% 0%, color-mix(in srgb, var(--vscode-errorForeground) 12%, var(--vscode-editorWidget-background)) -20%, color-mix(in srgb, var(--vscode-errorForeground) 1%, var(--vscode-editorWidget-background)) 70%)"), e.style.setProperty("border-radius", "4px"), e.style.setProperty("padding", "12px"), e.style.setProperty("margin-bottom", "16px"), e.style.setProperty("position", "relative"), e.style.setProperty("box-shadow", "0 0 0 1px var(--vscode-editorWidget-border)"), e.style.setProperty("border", "none"), e.style.setProperty("display", "flex"), e.style.setProperty("flex-direction", "column"), e.style.setProperty("gap", "12px"), n.style.setProperty("display", "flex"), n.style.setProperty("justify-content", "space-between"), n.style.setProperty("align-items", "flex-start"), n.style.setProperty("gap", "16px"), i.style.setProperty("color", "var(--vscode-foreground)"), i.style.setProperty("font-size", "13px"), i.style.setProperty("flex", "1"), je(i, () => t.text), je(n, Ie(Bt, {
          get when() {
            return t.onDismiss;
          },
          get children() {
            var r = w7s();
            return r.addEventListener("click", () => t.onDismiss?.()), r.style.setProperty("opacity", "0.8"), r.style.setProperty("height", "18px"), r.style.setProperty("width", "18px"), r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "flex-end"), r.style.setProperty("justify-content", "center"), Wn(() => Lr(r, `clickable ${ni.asClassName(yt.close)}`)), r;
          }
        }), null), je(e, Ie(Bt, {
          get when() {
            return t.primaryAction || t.secondaryAction;
          },
          get children() {
            var r = w7s();
            return r.style.setProperty("display", "flex"), r.style.setProperty("gap", "8px"), r.style.setProperty("justify-content", "flex-end"), je(r, Ie(Bt, {
              get when() {
                return t.secondaryAction;
              },
              get children() {
                return Ie(Xp, {
                  type: "secondary",
                  get title() {
                    return t.secondaryAction?.label;
                  },
                  onClick: () => t.secondaryAction?.onClick(),
                  size: "small"
                });
              }
            }), null), je(r, Ie(Bt, {
              get when() {
                return t.primaryAction;
              },
              get children() {
                return Ie(Xp, {
                  type: "primary",
                  get title() {
                    return t.primaryAction?.label;
                  },
                  onClick: () => t.primaryAction?.onClick(),
                  size: "small"
                });
              }
            }), null), r;
          }
        }), null), e;
      })();
    }
  });
function jJC() {
  const t = Hp(),
    [e, n] = Yt(t.get(s$i));
  Zn(t.sub(s$i, () => n(t.get(s$i))));
  const i = d => t.set(s$i, d),
    [r, s] = Yt(null),
    [o, a] = Yt(null),
    l = () => {
      i(!0), s(null), a(null);
    },
    c = d => {
      a(d.finalKeybinding), i(!1);
    },
    u = () => {
      i(!1);
    };
  return (() => {
    var d = vI_(),
      h = d.firstChild,
      p = h.nextSibling,
      f = p.firstChild,
      g = f.firstChild,
      _ = g.firstChild;
    return _.addEventListener("click", l), je(_, () => e() ? "Recording..." : "Start Recording"), je(f, Ie(Bt, {
      get when() {
        return e();
      },
      get children() {
        var b = fI_(),
          y = b.firstChild;
        return je(b, Ie(V3g, {
          onKeybindingRecorded: S => {
            c(S);
          },
          onCancel: u,
          children: S => (S.status === "complete" && S.finalKeybinding && s(S.finalKeybinding), (() => {
            var k = _I_(),
              w = k.firstChild,
              T = w.firstChild,
              I = T.firstChild,
              A = I.nextSibling,
              P = T.nextSibling;
            return je(A, () => S.status === "waiting" ? "Ready" : S.status === "recording" ? "Recording" : "Complete"), je(P, (() => {
              var M = Kr(() => S.status === "waiting");
              return () => M() && fCc();
            })(), null), je(P, (() => {
              var M = Kr(() => !!(S.status === "recording" && S.currentKeys));
              return () => M() && (() => {
                var N = gCc();
                return je(N, () => S.currentKeys), N;
              })();
            })(), null), je(P, (() => {
              var M = Kr(() => S.status === "recording" && !S.currentKeys);
              return () => M() && fCc();
            })(), null), je(P, (() => {
              var M = Kr(() => !!(S.status === "complete" && S.finalKeybinding));
              return () => M() && (() => {
                var N = gCc();
                return je(N, () => S.finalKeybinding), N;
              })();
            })(), null), je(k, (() => {
              var M = Kr(() => S.status === "recording");
              return () => M() && bI_();
            })(), null), Wn(() => Lr(I, `h-3 w-3 rounded-full ${S.status === "waiting" ? "bg-terminal-ansi-yellow" : S.status === "recording" ? "bg-terminal-ansi-bright-red animate-pulse" : "bg-terminal-ansi-bright-green"}`)), k;
          })())
        }), null), b;
      }
    }), null), je(f, Ie(Bt, {
      get when() {
        return o() !== null;
      },
      get children() {
        var b = gI_(),
          y = b.firstChild,
          S = y.nextSibling,
          k = S.firstChild,
          w = k.firstChild,
          T = w.nextSibling,
          I = k.nextSibling,
          A = I.firstChild,
          P = A.nextSibling;
        return je(T, () => r()?.toUpperCase() || "No keybinding recorded"), je(P, () => o() || "No keybinding recorded"), b;
      }
    }), null), Wn(() => _.disabled = e()), d;
  })();
}
var fI_,
  gI_,
  vI_,
  _I_,
  fCc,
  gCc,
  bI_,
  s$i,
  $JC = L({
    "KeybindingRecorderSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Fm(), Y3g(), fI_ = Ct('<div class="p-4 border border-input-border rounded"><p class="text-sm mb-2">Press a keybinding combination:'), gI_ = Ct('<div class="flex flex-col gap-3 p-4 border border-input-border rounded"><p class="text-sm font-medium">Recorded keybinding:</p><div class="flex flex-col gap-2"><div><p class="text-xs text-foreground-muted mb-1">UI Display Format:</p><div class="px-3 py-2 bg-terminal-background text-terminal-foreground font-mono rounded"></div></div><div><p class="text-xs text-foreground-muted mb-1">Settings Format:</p><div class="px-3 py-2 bg-terminal-background text-terminal-foreground font-mono rounded">'), vI_ = Ct('<div class="flex flex-col gap-4 p-4"><h2 class="text-lg font-medium">Keybinding Recorder</h2><div class="flex flex-col gap-2"><div class="flex flex-col mt-4 gap-4"><div><button class="px-3 py-1 bg-button-background text-button-foreground rounded hover:bg-button-hover-background"></button><span class="text-xs ml-2 text-foreground-muted">Press Escape once to clear, twice to cancel recording'), _I_ = Ct('<div class="flex flex-col gap-2"><div class="flex items-center justify-between p-3 bg-editor-background border border-input-border rounded"><div class="flex items-center gap-2"><div></div><span class="text-xs text-foreground-muted"></span></div><div class="font-mono text-sm">'), fCc = Ct("<span class=text-foreground-muted>Press a key combination..."), gCc = Ct('<span class="text-foreground font-medium">'), bI_ = Ct('<div class="text-xs text-foreground-muted italic">Press Enter to confirm, Escape once to clear, or Escape twice to cancel'), s$i = ys(!1);
    }
  });
function HJC() {
  return Ie(gk, {
    title: "Loading Indicators",
    get children() {
      var t = yI_(),
        e = t.firstChild,
        n = e.firstChild,
        i = e.nextSibling,
        r = i.firstChild,
        s = i.nextSibling,
        o = s.firstChild,
        a = s.nextSibling,
        l = a.firstChild;
      return je(e, Ie(oct, {
        show: !0
      }), null), je(i, Ie(XEl, {}), null), je(s, Ie(xMi, {}), null), je(a, Ie(xTe, {}), null), t;
    }
  });
}
var yI_,
  WJC = L({
    "LoadingIndicatorsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), P_s(), m9e(), vk(), yI_ = Ct("<div class=loading-indicators><div>Loading indicator</div><div>Loading indicator v3</div><div>Loading spinner</div><div>Loading spinner subtle");
    }
  });
function GJC() {
  const [t, e] = lBe("interactiveMarkdownContent", II_),
    n = Hp(),
    [i, r] = Yt(n.get(V9n));
  Zn(n.sub(V9n, () => r(n.get(V9n))));
  const [s, o] = Yt(n.get(Unn));
  Zn(n.sub(Unn, () => o(n.get(Unn))));
  const [a, l] = Yt(n.get(Cht));
  Zn(n.sub(Cht, () => l(n.get(Cht))));
  const [c, u] = Yt(n.get(Tht));
  Zn(n.sub(Tht, () => u(n.get(Tht))));
  const [d, h] = lBe("cachedMarkdownChunks", []),
    [p, f] = lBe("useMarkdownCachedChunks", !1);
  let g,
    _,
    b = !1;
  Zn(() => {
    b = !0, clearTimeout(g), clearTimeout(_), n.get(K9n)?.abort();
  }), jn(() => {
    const k = t();
    n.set(V9n, !0), clearTimeout(g), g = setTimeout(() => {
      b || n.set(V9n, !1);
    }, 1e3);
  });
  const y = () => {
      if (n.get(Cht)) {
        n.get(K9n)?.abort(), clearTimeout(_), _ = void 0, n.set(Cht, !1), n.set(K9n, null);
        return;
      }
      n.set(xI_);
      const k = t();
      let w = 0;
      const T = new AbortController();
      n.set(K9n, T);
      const I = () => {
        if (_ = void 0, !b) {
          if (T.signal.aborted) {
            n.set(Cht, !1);
            return;
          }
          if (w < k.length) {
            let A;
            p() && w < d().join("").length ? A = d()[n.get(Tht).length] : A = k.slice(w, w + 1), n.set(AI_, A), w += A.length;
            const P = Math.floor(Math.random() * 11) + 10;
            _ = setTimeout(I, P);
          } else n.set(Cht, !1), n.set(K9n, null);
        }
      };
      I();
    },
    S = () => {
      h(n.get(Tht));
    };
  return Ie(gk, {
    title: "Interactive Markdown",
    get children() {
      var k = CI_(),
        w = k.firstChild,
        T = w.firstChild,
        I = T.firstChild,
        A = T.nextSibling,
        P = w.nextSibling,
        M = P.firstChild,
        N = M.firstChild;
      return k.style.setProperty("display", "flex"), k.style.setProperty("flex-direction", "column"), k.style.setProperty("gap", "20px"), k.style.setProperty("height", "100%"), k.style.setProperty("width", "100%"), k.style.setProperty("box-sizing", "border-box"), w.style.setProperty("display", "flex"), w.style.setProperty("gap", "20px"), w.style.setProperty("height", "600px"), w.style.setProperty("width", "100%"), T.style.setProperty("flex", "1"), T.style.setProperty("display", "flex"), T.style.setProperty("flex-direction", "column"), I.addEventListener("input", O => e(O.currentTarget.value)), I.style.setProperty("width", "100%"), I.style.setProperty("height", "100%"), I.style.setProperty("resize", "none"), I.style.setProperty("font-family", "monospace"), A.style.setProperty("flex", "1"), je(A, Ie(gI, {
        scrollingDirection: "vertical",
        style: {
          height: "100%"
        },
        get children() {
          return Ie(EI_, {
            get rawText() {
              return s() || t();
            },
            get finished() {
              return Kr(() => !a())() && !i();
            }
          });
        }
      })), P.style.setProperty("display", "flex"), P.style.setProperty("gap", "10px"), P.style.setProperty("align-items", "center"), je(P, Ie(Xp, {
        onClick: y,
        get title() {
          return a() ? "Stop Streaming" : "Stream";
        }
      }), M), je(P, Ie(Xp, {
        onClick: S,
        title: "Cache Current Chunks",
        get disabled() {
          return c().length === 0;
        }
      }), M), N.addEventListener("change", O => f(O.currentTarget.checked)), je(k, Ie(Bt, {
        get when() {
          return a() || s().length > 0;
        },
        get children() {
          var O = wI_(),
            U = O.firstChild,
            j = U.nextSibling;
          return O.style.setProperty("flex", "1"), O.style.setProperty("overflow", "hidden"), O.style.setProperty("display", "flex"), O.style.setProperty("gap", "20px"), U.style.setProperty("flex", "1"), U.style.setProperty("overflow", "hidden"), je(U, Ie(gI, {
            scrollingDirection: "vertical",
            style: {
              height: "100%"
            },
            get children() {
              var $ = SI_(),
                H = $.firstChild,
                W = H.nextSibling;
              return $.style.setProperty("border-top", "1px solid #ccc"), $.style.setProperty("padding-top", "10px"), W.style.setProperty("white-space", "pre-wrap"), W.style.setProperty("word-break", "break-word"), je(W, s), $;
            }
          })), j.style.setProperty("flex", "1"), j.style.setProperty("overflow", "hidden"), je(j, Ie(gI, {
            scrollingDirection: "vertical",
            style: {
              height: "100%"
            },
            get children() {
              var $ = kI_(),
                H = $.firstChild;
              return $.style.setProperty("border-top", "1px solid #ccc"), $.style.setProperty("padding-top", "10px"), je($, Ie(Nu, {
                get each() {
                  return c();
                },
                children: (W, z) => (() => {
                  var K = TI_(),
                    G = K.firstChild,
                    Y = G.firstChild,
                    Q = Y.nextSibling,
                    X = Q.nextSibling,
                    ee = G.nextSibling,
                    te = ee.nextSibling;
                  return K.style.setProperty("margin-bottom", "5px"), K.style.setProperty("user-select", "text"), G.style.setProperty("font-weight", "bold"), je(G, () => z() + 1, Q), te.style.setProperty("user-select", "text"), je(te, () => JSON.stringify(W)), K;
                })()
              }), null), $;
            }
          })), O;
        }
      }), null), Wn(() => I.value = t()), Wn(() => N.checked = p()), k;
    }
  });
}
var SI_,
  kI_,
  wI_,
  CI_,
  TI_,
  EI_,
  II_,
  V9n,
  Unn,
  Cht,
  K9n,
  Tht,
  xI_,
  AI_,
  qJC = L({
    "MarkdownSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Pw(), g9e(), lNn(), XD(), u5(), vk(), SI_ = Ct("<div><h3>Plain Text Stream:</h3><pre>"), kI_ = Ct("<div><h3>Streamed Chunks:"), wI_ = Ct("<div><div></div><div>"), CI_ = Ct('<div><div><div><textarea placeholder="Enter your Markdown here"></textarea></div><div></div></div><div><label><input type=checkbox> Use Cached Chunks'), TI_ = Ct("<div><span>Chunk <!>:</span> <span>"), EI_ = tx(PMe), II_ = `# Hello World

This is a sample markdown document.

## Lists

- Item 1
- Item 2
  - Nested item
- Item 3

1. Numbered item
2. Another numbered item

> This is a blockquote
> With multiple lines

It has raw urls (with and without backticks): \`https://www.google.com\` and https://www.bing.com

And markdown links: [Google](https://www.google.com)`, V9n = ys(!1), Unn = ys(""), Cht = ys(!1), K9n = ys(null), Tht = ys([]), xI_ = ys(null, (t, e) => {
        e(Unn, ""), e(Tht, []), e(Cht, !0);
      }), AI_ = ys(null, (t, e, n) => {
        e(Unn, t(Unn) + n), e(Tht, [...t(Tht), n]);
      });
    }
  });
function zJC() {
  const t = () => ({
    ...Rxt(),
    namespace: "mention-demo",
    onError: e => {
      console.error(e);
    }
  });
  return Ie(gk, {
    title: "Mention Demo",
    get children() {
      return [(() => {
        var e = RI_();
        return e.style.setProperty("margin-bottom", "12px"), e.style.setProperty("color", "var(--vscode-descriptionForeground)"), e;
      })(), Ie(NQt, p1(ait, {
        maxHeight: 150,
        scrollableStyle: {
          border: "1px solid var(--vscode-input-border)",
          "border-radius": "6px",
          padding: "0px"
        },
        innerContainerStyle: {
          padding: "0px 0.5rem"
        },
        placeholder: "Try typing @ to add a mention...",
        onSubmit: e => console.log("Submitted:", e),
        supportsGit: !1,
        supportsLink: !1,
        useArrowsForHistory: !1,
        source: "mention_demo",
        editorConfig: t
      }))];
    }
  });
}
var RI_,
  VJC = L({
    "MentionDemoSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), Pxt(), UY(), ZNi(), vk(), RI_ = Ct("<p>Type <code>@</code> to open the mention menu and insert file or context mentions (e.g. <code>@far.js</code>). Chips appear inline and can be removed with backspace.");
    }
  });