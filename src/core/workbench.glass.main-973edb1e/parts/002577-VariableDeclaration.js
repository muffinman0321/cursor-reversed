var AXl,
  Ibv,
  xbv = L({
    "useComposerReactTranscriptSession.js"() {
      "use strict";

      E(), _i(), D1(), Hu(), ju(), Rt(), zo(), qn(), Xn(), Ri(), Iei(), Vo(), Bg(), pLn(), BNi(), Hjl(), gme(), eew(), Vjl(), uAn(), s2i(), tIs(), _Zg(), UEt(), few(), o6i(), dLn(), ORi(), tXg(), uye(), c5(), XMi(), nbs(), bZg(), Pew(), New(), Oew(), Ipw(), Npw(), Tmw(), xmw(), Rmw(), Zfw(), igw(), ygw(), JEs(), Ezg(), PQg(), wgw(), NQg(), KTe(), Pgw(), qzg(), hlt(), bAs(), Ogw(), $ww(), Wze(), Www(), LC(), hbe(), zww(), KI(), G6i(), vTi(), e7(), tut(), eCw(), rCw(), Cbv(), Tbv(), aCw(), AXl = r6i, Ibv = 5;
    }
  });
function uCw(t) {
  const e = Ebv(t);
  return Ie(HJ0, {
    get autoRunConfig() {
      return e.autoRunConfig;
    },
    get messageContext() {
      return e.messageContext;
    },
    get children() {
      var n = Abv(),
        i = e.assignScrollableContainer;
      return typeof i == "function" ? td(i, n) : e.assignScrollableContainer = n, xM(n, "keydown", e.handleKeyDown), je(n, Ie(tZg, {
        get session() {
          return e.session;
        },
        get portalRoot() {
          return e.vsContext.portalElement;
        },
        style: {
          position: "absolute",
          inset: "0px",
          height: "100%",
          width: "100%"
        }
      })), Wn(r => {
        var s = `composer-messages-container${e.currentComposer().createdFromBackgroundAgent?.bcId ? " cloud-no-entry-animations" : ""}`,
          o = e.reactTranscriptRows.planePresentationInputs().useProjectWorkGrouping ? "" : void 0,
          a = {
            ...(t.textMessageInset !== void 0 ? {
              "--conversation-text-inset": `${t.textMessageInset}px`
            } : {}),
            ...(t.blockMessageInset !== void 0 ? {
              "--conversation-block-inset": `${t.blockMessageInset}px`
            } : {}),
            "flex-grow": 1,
            "min-height": "0px",
            height: "100%",
            position: "relative",
            outline: "none"
          };
        return s !== r.e && Lr(n, r.e = s), o !== r.t && So(n, "data-project-send-message-layout", r.t = o), r.a = Ka(n, a, r.a), r;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), n;
    }
  });
}
var Abv,
  dCw = L({
    "ComposerTranscriptHost.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), UJ0(), WJ0(), xbv(), Abv = Ct("<div data-cloud-page-older-shell-wheel>");
    }
  });
function xJt() {
  const t = new Map();
  return {
    forIdentity: e => ({
      get: () => t.get(e),
      set: n => {
        t.set(e, n);
      }
    })
  };
}
var AJt = L({
  "composerScrollRestore.js"() {
    "use strict";

    E();
  }
});
function Rbv(t) {
  const e = [];
  if (t === void 0) return e;
  for (let n = 0, i = t.length; n < i; n++) e.push(t[n]);
  return e;
}
function hCw(t, e, n, i, r) {
  const s = t?.composerDataHandle;
  return !s?.composerId || e === s.composerId ? !0 : i(e) || r(e) || n === s.composerId;
}
function pCw(t) {
  const e = DT(lKe),
    {
      composerDataHandle: n,
      currentComposer: i
    } = Q9e(() => t.composerDataHandle()),
    r = Wse(() => Rbv(e()?.composerDataHandle.data.subComposerIds), (c, u) => u.includes(c)),
    s = Wse(() => Rbv(e()?.composerDataHandle.data.subagentComposerIds), (c, u) => u.includes(c)),
    o = xJt(),
    a = () => t.scrollRestoreStore ?? o,
    l = vt(c => {
      const u = i(),
        d = n();
      let h;
      switch (t.identityScope) {
        case "ambient-agent":
          {
            const p = e();
            if (!hCw(p, u.composerId, u.subagentInfo?.parentComposerId, r, s)) return c;
            const f = t.stableConversationId ?? p?.stableId ?? u.composerId,
              g = p?.composerDataHandle.composerId;
            h = g === void 0 || u.composerId === g ? f : JSON.stringify(["ambient-child", f, u.composerId]);
            break;
          }
        case "handle":
          h = d.composerId;
          break;
      }
      return c?.composerDataHandle === d && c.concreteComposerId === u.composerId && c.identityKey === h ? c : {
        composerDataHandle: d,
        concreteComposerId: u.composerId,
        identityKey: h
      };
    });
  return Ie(Bt, {
    get when() {
      return l();
    },
    keyed: !0,
    children: c => Ie(uCw, p1(t, {
      composerDataHandle: () => c.composerDataHandle,
      virtualizationIdentity: () => c,
      get scrollRestore() {
        return a().forIdentity(c.identityKey);
      }
    }))
  });
}
var mCw = L({
    "VirtualizedComposerMessages.js"() {
      "use strict";

      E(), ut(), ut(), _i(), gme(), tut(), dCw(), AJt(), Cbv();
    }
  }),
  fCw = L({
    "legacyAiChat.css"() {}
  });
function gCw(t) {
  const e = () => {
      const r = t.backgroundComposerData();
      return !!(r && (r.status === Io.CREATING || !r.status || !r.isLoaded));
    },
    n = oZg({
      bcId: () => t.bcId?.() ?? t.backgroundComposerData()?.bcId,
      enabled: e
    });
  return vt(() => {
    const r = t.backgroundComposerData();
    if (r) {
      if (e()) {
        const s = n()?.currentSetupPhase;
        return s ? WQa(s) : "Setting up environment";
      }
      switch (r.status) {
        case Io.RUNNING:
          return "Running";
        case Io.ERROR:
      }
      if (r.status === Io.FINISHED) return "Finished";
    }
  });
}
var vCw = L({
    "useBackgroundComposerEmptyState.js"() {
      "use strict";

      E(), _i(), Hu(), KIn(), aZg();
    }
  }),
  _Cw = L({
    "AgentViewTab.css"() {}
  });
function $Ke(t) {
  const [e, n] = Yt(!1),
    [i, r] = Yt(!1),
    [s, o] = Yt(""),
    a = vt(() => t.isCompact || t.isBranchView || !1);
  let l, c;
  const u = (P, M) => {
      if (!M || M.length === 0) return [{
        text: P,
        isHighlight: !1
      }];
      const N = [];
      let O = 0;
      const U = [...M].sort((j, $) => j.start - $.start);
      for (const j of U) j.start > O && N.push({
        text: P.substring(O, j.start),
        isHighlight: !1
      }), N.push({
        text: P.substring(j.start, j.end),
        isHighlight: !0
      }), O = j.end;
      return O < P.length && N.push({
        text: P.substring(O),
        isHighlight: !1
      }), N;
    },
    d = vt(() => {
      const P = t.name,
        M = u(P, t.searchNameMatches);
      return Ie(Nu, {
        each: M,
        children: N => Ie(Bt, {
          get when() {
            return N.isHighlight;
          },
          get fallback() {
            return N.text;
          },
          get children() {
            var O = RXl();
            return je(O, () => N.text), O;
          }
        })
      });
    }),
    h = () => t.isRenaming ?? i(),
    p = () => t.renameValue ?? s(),
    f = P => {
      const N = Date.now() - P,
        O = Math.floor(N / 1e3);
      if (O < 60) return "Now";
      const U = Math.floor(O / 60);
      if (U < 60) return `${U}m`;
      const j = Math.floor(U / 60);
      return j < 24 ? `${j}h` : `${Math.floor(j / 24)}d`;
    },
    g = () => t.timestamp ? f(t.timestamp) : "",
    _ = () => (t.addedLines ?? 0) > 0 || (t.removedLines ?? 0) > 0 || (t.filesChangedCount ?? 0) > 0,
    b = () => {
      if (!t.lastUserPromptTimestamp || !t.finishedAt) return;
      const M = (t.finishedAt - t.lastUserPromptTimestamp) / 1e3;
      if (M < 0 || M > 3600) return;
      if (M < 60) {
        const U = parseFloat(M.toFixed(1));
        return U === 0 ? void 0 : `Finished in ${U}s`;
      }
      const N = M / 60,
        O = parseFloat(N.toFixed(1));
      if (O !== 0) return `Finished in ${O}m`;
    },
    y = () => {
      if (t.modelsTotal && t.modelsTotal > 1) return t.isGenerating && t.modelsCompleted !== void 0 ? `${t.modelsCompleted} of ${t.modelsTotal} agents completed` : `${t.modelsTotal} agents`;
      if (t.isGenerating) return t.currentAction ? t.currentAction : t.subtitle ? t.subtitle : "Generating...";
      if (_()) return "files-with-diff";
      if (t.isDraft) return t.subtitle;
      const P = b();
      return P || (t.emptyState ?? "No Files");
    },
    S = vt(() => {
      const P = y();
      if (!P || P === "files-with-diff") return null;
      const M = u(P, t.searchSubtitleMatches);
      return Ie(Nu, {
        each: M,
        children: N => Ie(Bt, {
          get when() {
            return N.isHighlight;
          },
          get fallback() {
            return N.text;
          },
          get children() {
            var O = RXl();
            return je(O, () => N.text), O;
          }
        })
      });
    });
  jn(() => {
    t.isRenaming !== void 0 && r(t.isRenaming);
  }), jn(() => {
    t.renameValue !== void 0 && o(t.renameValue);
  }), jn(() => {
    h() || o(t.name);
  }), jn(() => {
    h() && l && requestAnimationFrame(() => {
      l?.focus(), l?.select();
    });
  });
  const k = P => {
      o(P), t.onRenameValueChange?.(P);
    },
    w = () => {
      r(!0), o(t.name), t.onStartRename?.();
    },
    T = () => {
      r(!1), t.onFinishRename?.();
    },
    I = () => {
      r(!1), t.onCancelRename?.();
    },
    A = P => {
      P.key === "Enter" ? (P.preventDefault(), T()) : P.key === "Escape" && (P.preventDefault(), I());
    };
  return (() => {
    var P = jbv(),
      M = P.firstChild,
      N = M.firstChild;
    return P.addEventListener("mouseleave", O => {
      n(!1), t.onMouseLeave?.(O);
    }), P.addEventListener("mouseenter", O => {
      n(!0), t.onMouseEnter?.(O);
    }), P.addEventListener("auxclick", O => {
      O.button === 1 && !h() && (O.preventDefault(), O.stopPropagation(), t.onAuxClick?.(O));
    }), P.addEventListener("contextmenu", O => {
      h() || (O.preventDefault(), O.stopPropagation(), t.onContextMenu?.(O));
    }), P.addEventListener("dblclick", O => {
      !h() && !t.isBranchView && (O.preventDefault(), O.stopPropagation(), w());
    }), P.addEventListener("click", O => {
      h() || t.onClick?.(O);
    }), td(O => {
      t.dragRef && t.dragRef(O);
    }, P), je(N, Ie(Bt, {
      get when() {
        return !h();
      },
      get fallback() {
        return (() => {
          var O = $bv();
          O.addEventListener("mousedown", j => j.stopPropagation()), O.addEventListener("click", j => j.stopPropagation()), O.addEventListener("blur", T), O.addEventListener("keydown", A), O.addEventListener("input", j => k(j.currentTarget.value));
          var U = l;
          return typeof U == "function" ? td(U, O) : l = O, Wn(() => O.value = p()), O;
        })();
      },
      get children() {
        var O = Mbv(),
          U = O.firstChild;
        je(O, Ie(Bt, {
          get when() {
            return t.isBranchView;
          },
          get children() {
            var $ = TRs();
            return $.addEventListener("click", H => {
              H.stopPropagation(), H.preventDefault(), t.onToggleExpanded?.();
            }), $.style.setProperty("color", "color-mix(in srgb, var(--cursor-text-primary) 40%, var(--vscode-panelTitle-activeForeground))"), $.style.setProperty("opacity", "0.7"), $.style.setProperty("font-size", "12px"), $.style.setProperty("line-height", "18px"), $.style.setProperty("display", "flex"), $.style.setProperty("justify-content", "center"), $.style.setProperty("align-items", "center"), $.style.setProperty("transform-origin", "50% 50%"), $.style.setProperty("transition", "transform 0.15s ease-in-out"), $.style.setProperty("flex-shrink", "0"), $.style.setProperty("margin", "0px 2px 0px -3px"), $.style.setProperty("cursor", "pointer"), Wn(H => {
              var W = ni.asClassName(yt.chevronRight),
                z = t.isExpanded?.() ? "rotate(90deg)" : "rotate(0deg)";
              return W !== H.e && Lr($, H.e = W), z !== H.t && ((H.t = z) != null ? $.style.setProperty("transform", z) : $.style.removeProperty("transform")), H;
            }, {
              e: void 0,
              t: void 0
            }), $;
          }
        }), U);
        var j = c;
        return typeof j == "function" ? td(j, U) : c = U, je(U, d), je(O, Ie(Bt, {
          get when() {
            return t.isUnread;
          },
          get children() {
            return Pbv();
          }
        }), null), je(O, Ie(Bt, {
          get when() {
            return t.showSubcomposerIcon;
          },
          get children() {
            var $ = TRs();
            return Wn(H => {
              var W = `${ni.asClassName(yt.layers)} agent-tab-subcomposer`,
                z = t.showSubcomposerIcon;
              return W !== H.e && Lr($, H.e = W), z !== H.t && So($, "title", H.t = z), H;
            }, {
              e: void 0,
              t: void 0
            }), $;
          }
        }), null), Wn(() => Lr(O, `agent-tab-name ${t.isArchived ? "archived" : ""} ${e() && a() && !h() ? "agent-tab-name-small-hover" : ""}`)), O;
      }
    }), null), je(N, Ie(Bt, {
      get when() {
        return !h();
      },
      get children() {
        return Ie(Bt, {
          get when() {
            return !e();
          },
          get fallback() {
            return (() => {
              var O = Hbv();
              return je(O, Ie(Bt, {
                get when() {
                  return t.isBranchView;
                },
                get children() {
                  var U = PXl();
                  return Wn(() => Lr(U, `${ni.asClassName(yt.gitBranch)} agent-tab-plan`)), U;
                }
              }), null), je(O, Ie(Bt, {
                get when() {
                  return t.onMoreActions;
                },
                get children() {
                  return Ie(Z_, {
                    class: "agent-tab-action-button",
                    get codicon() {
                      return yt.ellipsisTwo;
                    },
                    iconClass: "!text-[14px]",
                    hintText: "More actions",
                    onClick: U => {
                      U.stopPropagation(), U.preventDefault(), t.onMoreActions?.(U);
                    }
                  });
                }
              }), null), je(O, Ie(Bt, {
                get when() {
                  return t.isDraft && t.onDelete;
                },
                get children() {
                  return Ie(Z_, {
                    class: "agent-tab-action-button",
                    get codicon() {
                      return yt.trash;
                    },
                    iconClass: "!text-[13px]",
                    hintText: "Delete",
                    onClick: U => {
                      U.stopPropagation(), U.preventDefault(), t.onDelete?.(U);
                    }
                  });
                }
              }), null), je(O, Ie(Bt, {
                get when() {
                  return !t.isDraft;
                },
                get children() {
                  return Ie(Bt, {
                    get when() {
                      return t.isArchived;
                    },
                    get fallback() {
                      return Ie(Bt, {
                        get when() {
                          return t.onArchive;
                        },
                        get children() {
                          return Ie(Z_, {
                            class: "agent-tab-action-button",
                            get codicon() {
                              return yt.archive;
                            },
                            iconClass: "!text-[13px]",
                            hintText: "Archive",
                            onClick: U => {
                              U.stopPropagation(), U.preventDefault(), t.onArchive?.(U);
                            }
                          });
                        }
                      });
                    },
                    get children() {
                      return Ie(Bt, {
                        get when() {
                          return t.onRestore;
                        },
                        get children() {
                          return Ie(Z_, {
                            class: "agent-tab-action-button",
                            get codicon() {
                              return yt.refresh;
                            },
                            iconClass: "!text-[13px]",
                            hintText: "Restore",
                            onClick: U => {
                              U.stopPropagation(), U.preventDefault(), t.onRestore?.(U);
                            }
                          });
                        }
                      });
                    }
                  });
                }
              }), null), O;
            })();
          },
          get children() {
            var O = Obv();
            return je(O, Ie(Bt, {
              get when() {
                return t.isBranchView;
              },
              get children() {
                var U = PXl();
                return Wn(() => Lr(U, `${ni.asClassName(yt.gitBranch)} agent-tab-plan`)), U;
              }
            }), null), je(O, Ie(Bt, {
              get when() {
                return t.showCloudIcon;
              },
              get children() {
                var U = Dbv();
                return Wn(() => Lr(U, `${ni.asClassName(yt.cloudTwo)} agent-tab-cloud`)), U;
              }
            }), null), je(O, Ie(Bt, {
              get when() {
                return t.showWorktreeIcon;
              },
              get children() {
                var U = Nbv();
                return Wn(() => Lr(U, `${ni.asClassName(yt.gitBranch)} agent-tab-worktree`)), U;
              }
            }), null), je(O, Ie(Bt, {
              get when() {
                return t.showPlanIcon;
              },
              get children() {
                var U = TRs();
                return Wn(j => {
                  var $ = `${ni.asClassName(yt.todos)} agent-tab-plan`,
                    H = t.showPlanIcon;
                  return $ !== j.e && Lr(U, j.e = $), H !== j.t && So(U, "title", j.t = H), j;
                }, {
                  e: void 0,
                  t: void 0
                }), U;
              }
            }), null), je(O, Ie(Bt, {
              get when() {
                return g() && t.isGenerating !== !0;
              },
              get children() {
                var U = Lbv();
                return je(U, g), U;
              }
            }), null), O;
          }
        });
      }
    }), null), je(M, Ie(Bt, {
      get when() {
        return !a();
      },
      get children() {
        var O = Bbv();
        return je(O, Ie(Bt, {
          get when() {
            return t.isGenerating;
          },
          get children() {
            return Ie(MDe, {
              spinSpeed: "very-fast",
              size: 14,
              style: {
                "flex-shrink": "0"
              }
            });
          }
        }), null), je(O, Ie(Bt, {
          get when() {
            return y() === "files-with-diff";
          },
          get fallback() {
            return Ie(Bt, {
              get when() {
                return y();
              },
              get children() {
                var U = Wbv();
                return je(U, S), U;
              }
            });
          },
          get children() {
            var U = Fbv(),
              j = U.firstChild,
              $ = j.firstChild;
            return U.style.setProperty("display", "flex"), U.style.setProperty("align-items", "center"), U.style.setProperty("gap", "4px"), je(j, () => t.filesChangedCount ?? 0, $), je(j, () => (t.filesChangedCount ?? 0) === 1 ? "File" : "Files", null), je(U, Ie(D4l, {
              get added() {
                return t.addedLines ?? 0;
              },
              get removed() {
                return t.removedLines ?? 0;
              },
              lints: 0,
              get variant() {
                return t.diffVariant;
              }
            }), null), U;
          }
        }), null), O;
      }
    }), null), je(P, Ie(Bt, {
      get when() {
        return t.showStatusBadge && t.statusBadgeText;
      },
      get children() {
        var O = Ubv();
        return O.style.setProperty("position", "absolute"), O.style.setProperty("bottom", "4px"), O.style.setProperty("right", "4px"), O.style.setProperty("font-size", "9px"), O.style.setProperty("line-height", "1"), O.style.setProperty("padding", "2px 4px"), O.style.setProperty("border-radius", "3px"), O.style.setProperty("color", "var(--vscode-editor-background)"), O.style.setProperty("font-weight", "bold"), O.style.setProperty("z-index", "10"), O.style.setProperty("pointer-events", "none"), O.style.setProperty("opacity", "0.85"), je(O, () => t.statusBadgeText), Wn(U => (U = t.statusBadgeColor ?? "var(--vscode-descriptionForeground)") != null ? O.style.setProperty("background-color", U) : O.style.removeProperty("background-color")), O;
      }
    }), null), Wn(O => {
      var U = t.id,
        j = `agent-tab ${t.isInBackgroundSection ? "bg-mode" : ""} ${a() ? "compact" : ""}`,
        $ = !!(t.isArchived ?? !1),
        H = !!(t.isHighlighted ?? !1),
        W = t.isSelected,
        z = t.isHighlighted,
        K = t.isInNavigationMode,
        G = t.isUnread,
        Y = t.isNewlyCreated,
        Q = h(),
        X = a(),
        ee = t.hideIcon,
        te = {
          ...(t.visualizeLoaded && t.isLoaded ? {
            outline: "2px solid var(--vscode-charts-green)",
            "outline-offset": "-2px"
          } : {})
        },
        ie = `agent-tab-content ${h() ? "agent-tab-content-renaming" : ""}`;
      return U !== O.e && So(P, "id", O.e = U), j !== O.t && Lr(P, O.t = j), $ !== O.a && P.classList.toggle("archived", O.a = $), H !== O.o && P.classList.toggle("agent-tab-highlighted", O.o = H), W !== O.i && So(P, "data-selected", O.i = W), z !== O.n && So(P, "data-highlighted", O.n = z), K !== O.s && So(P, "data-in-navigation-mode", O.s = K), G !== O.h && So(P, "data-unread", O.h = G), Y !== O.r && So(P, "data-newly-created", O.r = Y), Q !== O.d && So(P, "data-renaming", O.d = Q), X !== O.l && So(P, "data-compact", O.l = X), ee !== O.u && So(P, "data-hide-icon", O.u = ee), O.c = Ka(P, te, O.c), ie !== O.w && Lr(M, O.w = ie), O;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0,
      d: void 0,
      l: void 0,
      u: void 0,
      c: void 0,
      w: void 0
    }), P;
  })();
}
var RXl,
  TRs,
  Pbv,
  Mbv,
  PXl,
  Dbv,
  Nbv,
  Lbv,
  Obv,
  Fbv,
  Bbv,
  Ubv,
  jbv,
  $bv,
  Hbv,
  Wbv,
  Gbv = L({
    "AgentTabBase.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), N4l(), BF(), qut(), _Cw(), RXl = Ct("<span class=highlight>"), TRs = Ct("<span>"), Pbv = Ct('<div class="agent-tab-dot-indicator unread">'), Mbv = Ct("<span><span class=agent-tab-name-text>"), PXl = Ct('<span title="Git Branch">'), Dbv = Ct('<span title="Background Agent">'), Nbv = Ct('<span title="Agent in Worktree">'), Lbv = Ct("<span class=agent-tab-timestamp>"), Obv = Ct("<span class=agent-tab-timestamp-right>"), Fbv = Ct("<span><span> "), Bbv = Ct("<div class=agent-tab-row-secondary>"), Ubv = Ct("<div>"), jbv = Ct("<div><div><div class=agent-tab-row-main>"), $bv = Ct("<input type=text class=agent-tab-rename-input>"), Hbv = Ct("<div class=agent-tab-actions>"), Wbv = Ct("<span class=truncate>");
    }
  });
function MXl(t, e) {
  const n = new Set([e.composerId, aCt(e)]),
    i = tp(t, "pinnedComposers"),
    r = i.get(),
    s = r.filter(o => !n.has(o));
  s.length !== r.length && i.set(s, void 0), i.dispose();
}
async function ERs(t, e) {
  t.composerDataService.allComposersData.allComposers.length > 1 ? await t.composerService.deleteComposer(e.composerId) : await t.composerService.resetComposer(e.composerId);
}
function ROn(t, e, n) {
  const r = !!e.createdFromBackgroundAgent?.bcId,
    s = aCt(e),
    o = tp(t.storageService, "pinnedComposers"),
    a = o.get(),
    l = VYr(a, e);
  o.dispose();
  const u = t.inlineDiffService.inlineDiffs.nonReactive().filter(f => f.composerMetadata?.composerId === e.composerId),
    d = t.composerDataService.getComposerDataIfLoaded(e.composerId),
    h = !e.createdFromBackgroundAgent?.bcId && u.length > 0 && d?.status !== "generating",
    p = [];
  if (p.push({
    id: l ? "unpin-composer" : "pin-composer",
    label: l ? "Unpin" : "Pin",
    enabled: !0,
    class: "",
    tooltip: l ? "Unpin from sidebar" : "Pin to sidebar",
    run: async () => {
      if (l) {
        MXl(t.storageService, e);
        return;
      }
      t.composerViewsService.pinComposerToSidebar(s);
    }
  }), r || p.push({
    id: "duplicate-composer",
    label: "Fork Chat",
    enabled: !0,
    class: "",
    tooltip: "Fork this chat",
    run: async () => {
      await t.commandService.executeCommand(mEn, {
        composerId: e.composerId,
        targetGroupId: n?.targetGroup?.id
      });
    }
  }), p.push({
    id: "open-in-new-tab",
    label: "Open in New Tab",
    enabled: !0,
    class: "",
    tooltip: "Open chat in a new tab",
    run: async () => {
      await t.agentLayoutService.openComposer({
        type: "local",
        id: e.composerId,
        openInNewTab: !0,
        targetGroup: n?.targetGroup
      });
    }
  }), p.push(new Qh()), h && (p.push({
    id: "keep-all-changes",
    label: "Keep All",
    enabled: !0,
    class: "",
    tooltip: "Keep all pending changes",
    run: async () => {
      for (const f of u) t.inlineDiffService.acceptDiff(f.id);
      await iat(t);
    }
  }), p.push({
    id: "undo-all-changes",
    label: "Undo All",
    enabled: !0,
    class: "",
    tooltip: "Undo all pending changes",
    run: async () => {
      for (const f of u) t.inlineDiffService.rejectDiff(f.id);
    }
  }), p.push(new Qh())), !e.isProject) try {
    e.hasUnreadMessages ? (p.push({
      id: "mark-as-read",
      label: "Mark as Read",
      enabled: !0,
      class: "",
      tooltip: "Mark chat as read",
      run: async () => {
        try {
          t.composerDataService.setAllComposersData("allComposers", g => g.composerId === e.composerId, {
            hasUnreadMessages: !1
          });
          const f = t.composerDataService.getHandleIfLoaded(e.composerId);
          f && t.composerDataService.updateComposerData(f, {
            hasUnreadMessages: !1
          });
        } catch (f) {
          console.error("Failed to mark composer as read", f);
        }
      }
    }), p.push(new Qh())) : (p.push({
      id: "mark-as-unread",
      label: "Mark as Unread",
      enabled: !0,
      class: "",
      tooltip: "Mark chat as unread",
      run: async () => {
        try {
          t.composerDataService.setAllComposersData("allComposers", g => g.composerId === e.composerId, {
            hasUnreadMessages: !0
          });
          const f = t.composerDataService.getHandleIfLoaded(e.composerId);
          f && t.composerDataService.updateComposerData(f, {
            hasUnreadMessages: !0
          });
        } catch (f) {
          console.error("Failed to mark composer as unread", f);
        }
      }
    }), p.push(new Qh()));
  } catch (f) {
    console.error("Failed to evaluate mark-as-unread/mark-as-read visibility", f);
  }
  return p.push({
    id: "delete-composer",
    label: "Delete",
    enabled: !0,
    class: "",
    tooltip: "Delete chat",
    run: async () => {
      await ERs(t, e);
    }
  }, {
    id: "rename-composer",
    label: "Rename",
    enabled: !0,
    class: "",
    tooltip: "Rename chat",
    run: async () => {
      const f = e.createdFromBackgroundAgent?.bcId;
      if (f) {
        const g = t.quickInputService.createInputBox();
        g.placeholder = "Enter new name", g.value = e.name || "New Cloud Agent", g.show();
        const _ = async () => {
            try {
              const S = g.value.trim();
              S && (await t.backgroundComposerService.renameBackgroundComposer(f, S));
            } finally {
              g.hide();
            }
          },
          b = g.onDidAccept(_),
          y = g.onDidHide(() => {
            b.dispose(), y.dispose(), g.dispose();
          });
      } else {
        const _ = ((await t.quickInputService.input({
          prompt: "Enter new name",
          value: e.name || ""
        })) ?? "").trim();
        if (!_) return;
        await t.composerService.renameComposer(e.composerId, _);
      }
    }
  }), p;
}
var IRs = L({
  "composerMenuActions.js"() {
    "use strict";

    E(), gu(), Bg(), TFe(), LC(), wu();
  }
});