function aHy(e) {
  const t = xr(),
    {
      currentComposer: n
    } = ben(() => e.composerDataHandle),
    [i] = jF(t.storageService, "chatSubmitOnCmdEnter"),
    r = () => i() === !0,
    {
      showHover: s,
      hideHover: o
    } = eQ({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    [a, c] = $t(!1);
  sn(() => {
    const ee = UCe.getInstance(),
      ne = () => {
        const ce = ee.keyStatus;
        c(ioa(ce));
      };
    ne();
    const oe = ee.event(ne);
    Rn(() => oe.dispose());
  });
  const l = He(() => a() ? Di ? "\u2318\u23CE" : "\u2303\u23CE" : u5y({
      submitOnCmdEnter: r(),
      isMacintosh: Di
    })),
    u = () => (e.canSteer?.() ?? !1) && e.onQueueItemSteer !== void 0,
    h = () => roa({
      canSteer: u(),
      steerEnabled: e.steerEnabled?.() ?? !1,
      oppositeRequested: a()
    }),
    [p, g] = $t(null),
    [f, v] = $t(null),
    [b, y] = $t(!1),
    [w, E] = $t(!1),
    [x, A] = $t(null),
    M = `composer-queue-${hKc()}`;
  let D;
  const L = () => {
      const ee = x();
      return e.queueItems.find(ne => ne.id === ee);
    },
    O = () => L() ?? (e.steerFeatureOn?.() && Gjt(n()) && e.queueItems.length > 1 ? e.queueItems[0] : void 0),
    F = () => O()?.id,
    H = ee => `${M}-option-${ee}`,
    B = () => {
      const ee = F();
      return ee === void 0 ? void 0 : H(ee);
    },
    G = () => {
      D?.focus({
        preventScroll: !0
      });
    },
    j = () => {
      A(null), D?.blur(), e.onReturnFocusToPrompt?.();
    },
    q = () => {
      !e.steerFeatureOn?.() || O() !== void 0 || A(e.queueItems[0]?.id ?? null);
    },
    z = ee => {
      if (!e.steerFeatureOn?.() || ee.target !== ee.currentTarget) return;
      if (ee.key === "Escape") {
        ee.preventDefault(), ee.stopPropagation(), j();
        return;
      }
      const ne = O() ?? e.queueItems[0];
      if (ne === void 0) return;
      const oe = e.queueItems.findIndex(le => le.id === ne.id);
      if (ee.key === "ArrowDown" || ee.key === "ArrowUp") {
        ee.preventDefault(), ee.stopPropagation();
        const le = ee.key === "ArrowDown" ? 1 : -1,
          ue = oe + le;
        if (ue < 0) return;
        if (ue >= e.queueItems.length) {
          j();
          return;
        }
        A(e.queueItems[ue]?.id ?? null);
        return;
      }
      if (ee.key === "Enter") {
        const le = Di ? ee.metaKey : ee.ctrlKey,
          ue = ioa(ee),
          de = r() ? le && ee.altKey : !le && !ee.altKey;
        if (ee.shiftKey || !de && !ue) return;
        ee.preventDefault(), ee.stopPropagation(), roa({
          canSteer: u(),
          steerEnabled: e.steerEnabled?.() ?? !1,
          oppositeRequested: ue
        }).effectiveMode === "steer" && e.onQueueItemSteer !== void 0 ? e.onQueueItemSteer(ne) : e.onQueueItemSubmit(ne);
        return;
      }
      if (ee.key === "ArrowRight" || ee.key === " ") {
        ee.preventDefault(), ee.stopPropagation(), e.onQueueItemEdit(ne);
        return;
      }
      (Di ? ee.key === "Backspace" && ee.metaKey && !ee.ctrlKey && !ee.altKey && !ee.shiftKey : ee.key === "Delete" && ee.ctrlKey && !ee.metaKey && !ee.altKey && !ee.shiftKey) && (ee.preventDefault(), ee.stopPropagation(), e.onQueueItemRemove(ne));
    };
  sn(() => {
    const ee = e.composerId,
      ne = c5y(ee, {
        enterFromPromptUp: () => yr(() => {
          if (!e.steerFeatureOn?.() || e.queueItems.length === 0) return !1;
          e.ensureQueueExpanded?.();
          const oe = e.queueItems[e.queueItems.length - 1];
          return oe === void 0 ? !1 : (A(oe.id), queueMicrotask(() => G()), !0);
        }),
        moveDownFromPrompt: () => yr(() => {
          if (!e.steerFeatureOn?.() || e.queueItems.length === 0) return !1;
          e.ensureQueueExpanded?.();
          const oe = l5y(e.queueItems.length);
          if (oe === "prompt") return !0;
          const ce = e.queueItems[oe];
          return ce === void 0 ? !1 : (A(ce.id), queueMicrotask(() => G()), !0);
        })
      });
    Rn(ne);
  });
  const Y = (ee, ne) => {
      g(ne.id), E(!0), ee.dataTransfer && (ee.dataTransfer.effectAllowed = "move", ee.dataTransfer.setData("text/plain", ne.id));
    },
    Z = (ee, ne, oe) => {
      ee.preventDefault();
      const ce = p();
      if (ce === null || ce === ne.id) {
        v(null);
        return;
      }
      const ue = ee.currentTarget.getBoundingClientRect(),
        de = ue.top + ue.height / 2;
      if (ee.clientY >= de) v(ne.id), y(!0);else if (oe === 0) v(ne.id), y(!1);else {
        const me = e.queueItems[oe - 1];
        me && me.id !== ce ? (v(me.id), y(!0)) : (v(ne.id), y(!1));
      }
      ee.dataTransfer && (ee.dataTransfer.dropEffect = "move");
    },
    X = ee => {
      ee.preventDefault();
    },
    K = ee => {
      const ne = ee.relatedTarget,
        oe = ee.currentTarget;
      (!ne || !oe.contains(ne)) && v(null);
    },
    Q = ee => {
      ee.preventDefault();
      const ne = p(),
        oe = f();
      ne !== null && oe !== null && e.onQueueItemReorder(ne, oe, b());
    },
    te = () => {
      g(null), v(null), y(!1), E(!1);
    };
  return _e(sot, {
    useResizeObserver: !0,
    maxHeight: 200,
    style: {
      "padding-bottom": "3px"
    },
    contentStyle: {
      display: "flex",
      "flex-direction": "column",
      gap: "4px"
    },
    innerContainerStyle: {
      "min-height": "unset"
    },
    scrollingDirection: "vertical",
    nonReactiveElementOptions: {
      alwaysConsumeMouseWheel: !0
    },
    children: ee => (() => {
      var ne = PQp();
      return ne.addEventListener("mouseleave", oe => {
        e.steerFeatureOn?.() && !oe.currentTarget.contains(oe.currentTarget.ownerDocument.activeElement) && A(null);
      }), ne.addEventListener("keydown", z), ne.addEventListener("focusout", oe => {
        oe.currentTarget.contains(oe.relatedTarget) || A(null);
      }), ne.addEventListener("focus", q), ou(oe => {
        ee(oe), D = oe;
      }, ne), Fe(ne, _e(Nm, {
        get each() {
          return e.queueItems;
        },
        children: (oe, ce) => {
          const le = () => ce() === 0,
            ue = () => p() === oe.id,
            de = () => f() === oe.id,
            pe = () => le() && de() && !b(),
            fe = () => de() && b(),
            me = () => ROe(n())?.targetId === oe.id,
            Ce = () => e.steerFeatureOn?.() ? F() === oe.id : !1,
            ye = () => me() ? !0 : e.steerFeatureOn?.() ? Ce() : !0,
            ke = () => me() ? !0 : e.steerFeatureOn?.() ? Ce() : le(),
            Re = () => {
              const Ne = Xzt({
                type: kr.HUMAN,
                isSimulatedMsg: oe.extras.simulatedMsgReason !== void 0 ? !0 : void 0,
                simulatedMsgReason: oe.extras.simulatedMsgReason,
                simulatedMessageMetadata: oe.extras.simulatedMessageMetadata,
                text: oe.query,
                richText: oe.extras.richText
              });
              if (Ne !== void 0) return Ne.action;
              const Ke = oe.extras.richText,
                qe = !!Ke && EQp(Ke, t.composerLogService).trim().length > 0,
                je = dzi(oe.query ?? ""),
                it = EQp(je, t.composerLogService).trim().length > 0;
              return N7y({
                richText: Ke,
                richTextHasText: qe,
                strippedQuery: je,
                strippedQueryHasText: it,
                contextOverride: oe.extras.contextOverride
              });
            };
          return (() => {
            var Ne = V$y(),
              Ke = Ne.firstChild,
              qe = Ke.firstChild,
              je = qe.nextSibling;
            return Fe(Ne, _e(Dt, {
              get when() {
                return pe();
              },
              get children() {
                return B$y();
              }
            }), Ke), Ke.addEventListener("dragend", te), Ke.addEventListener("drop", Q), Ke.addEventListener("dragleave", K), Ke.addEventListener("dragenter", X), Ke.addEventListener("dragover", it => Z(it, oe, ce())), Ke.addEventListener("dragstart", it => Y(it, oe)), Ke.addEventListener("mousemove", () => {
              e.steerFeatureOn?.() && x() !== oe.id && A(oe.id);
            }), Ke.addEventListener("dblclick", () => {
              me() || e.onQueueItemEdit(oe);
            }), Ke.addEventListener("click", it => {
              w() && (it.preventDefault(), it.stopPropagation());
            }), Fe(Ke, _e(AQp, {
              isEmpty: !0,
              isLoading: !1,
              class: "composer-toolbar-queue-item-indicator"
            }), qe), qe.style.setProperty("display", "flex"), qe.style.setProperty("flex-direction", "column"), qe.style.setProperty("flex", "1"), qe.style.setProperty("min-width", "0"), Fe(qe, _e(WKp, {
              maxHeight: 56,
              fadePercent: 25,
              get children() {
                return _e(h$y, {
                  get text() {
                    return Re();
                  }
                });
              }
            })), je.style.setProperty("display", "flex"), je.style.setProperty("align-items", "center"), je.style.setProperty("gap", "8px"), je.style.setProperty("margin-left", "auto"), je.style.setProperty("flex-shrink", "0"), Fe(je, _e(Dt, {
              get when() {
                return ye();
              },
              get children() {
                var it = G$y(),
                  Ge = it.firstChild;
                return Fe(it, _e(Dt, {
                  get when() {
                    return Wr(() => !me())() && e.steerFeatureOn?.();
                  },
                  get children() {
                    var Xe = U$y(),
                      Be = Xe.firstChild,
                      dt = Be.nextSibling;
                    return Xe.addEventListener("click", et => {
                      et.stopPropagation(), o(), roa({
                        canSteer: u(),
                        steerEnabled: e.steerEnabled?.() ?? !1,
                        oppositeRequested: ioa(et)
                      }).effectiveMode === "steer" && e.onQueueItemSteer !== void 0 ? e.onQueueItemSteer(oe) : e.onQueueItemSubmit(oe);
                    }), Xe.addEventListener("mouseleave", () => {
                      o();
                    }), Xe.addEventListener("mouseenter", et => {
                      s(et, h().tooltip);
                    }), Xe.style.setProperty("font-size", "11px"), Xe.style.setProperty("padding", "0 4px"), Xe.style.setProperty("width", "auto"), Xe.style.setProperty("height", "20px"), Xe.style.setProperty("gap", "4px"), Xe.style.setProperty("filter", "brightness(1.15)"), Fe(Be, () => h().label), dt.style.setProperty("font-family", '"SF Pro", var(--vscode-font-family), sans-serif'), dt.style.setProperty("opacity", "0.75"), dt.style.setProperty("font-size", "11px"), dt.style.setProperty("font-weight", "400"), dt.style.setProperty("letter-spacing", "0.02em"), Fe(dt, l), Dn(() => Bs(Xe, "data-queue-action", h().effectiveMode === "steer" ? "steer" : "send")), Xe;
                  }
                }), Ge), Fe(it, _e(Dt, {
                  get when() {
                    return !me();
                  },
                  get children() {
                    var Xe = $$y();
                    return Fe(Xe, _e(bv, {
                      get codicon() {
                        return Oe.edit;
                      },
                      onClick: Be => {
                        Be.stopPropagation(), e.onQueueItemEdit(oe);
                      },
                      hintText: "Edit queued message",
                      class: "[&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
                      style: {
                        color: "white",
                        filter: "brightness(1.15)"
                      }
                    })), Xe;
                  }
                }), Ge), Fe(it, _e(Dt, {
                  get when() {
                    return Wr(() => !me())() && !e.steerFeatureOn?.();
                  },
                  get children() {
                    var Xe = H$y();
                    return Fe(Xe, _e(bv, {
                      get codicon() {
                        return Oe.arrowUpTwo;
                      },
                      onClick: Be => {
                        Be.stopPropagation(), e.onQueueItemSubmit(oe);
                      },
                      hintText: "Send now",
                      class: "[&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
                      style: {
                        color: "white",
                        filter: "brightness(1.15)"
                      }
                    })), Xe;
                  }
                }), Ge), Fe(Ge, _e(bv, {
                  get codicon() {
                    return Oe.trashcan;
                  },
                  onClick: Xe => {
                    Xe.stopPropagation(), e.onQueueItemRemove(oe);
                  },
                  hintText: "Remove from queue",
                  class: "[&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
                  style: {
                    color: "white",
                    filter: "brightness(1.15)"
                  }
                })), Fe(it, _e(Dt, {
                  get when() {
                    return Wr(() => !me())() && e.steerFeatureOn?.();
                  },
                  get children() {
                    var Xe = W$y();
                    return Fe(Xe, _e(bv, {
                      get codicon() {
                        return Oe.ellipsis;
                      },
                      onClick: Be => {
                        Be.stopPropagation();
                        const dt = Be.currentTarget,
                          et = h(),
                          Qe = et.oppositeMode;
                        t.contextMenuService.showContextMenu({
                          getAnchor: () => dt,
                          getActions: () => [...(e.onQueueItemMoveToNewChat !== void 0 ? [uh({
                            id: "composer.queue.moveToNewChat",
                            label: "Move to New Chat",
                            run: () => e.onQueueItemMoveToNewChat?.(oe)
                          })] : []), ...(Qe !== void 0 ? [uh({
                            id: Qe === "steer" ? "composer.queue.steer" : "composer.queue.interrupt",
                            label: et.oppositeLabel ?? "",
                            tooltip: et.oppositeDescription,
                            run: () => Qe === "steer" ? e.onQueueItemSteer?.(oe) : e.onQueueItemSubmit(oe)
                          })] : []), ...(e.onOpenNewMessageSettings !== void 0 ? [...(e.onQueueItemMoveToNewChat !== void 0 || Qe !== void 0 ? [new Jc()] : []), uh({
                            id: "composer.queue.newMessageSettings",
                            label: "New Message Settings",
                            run: () => e.onOpenNewMessageSettings?.()
                          })] : [])]
                        });
                      },
                      hintText: "More actions",
                      class: "[&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
                      style: {
                        color: "white",
                        filter: "brightness(1.15)"
                      }
                    })), Xe;
                  }
                }), null), Dn(() => Ki(it, `composer-toolbar-queue-item-actions ${ke() ? "composer-toolbar-queue-item-actions-always-visible" : ""}`)), it;
              }
            })), Fe(Ne, _e(Dt, {
              get when() {
                return fe();
              },
              get children() {
                return j$y();
              }
            }), null), Dn(it => {
              var Ge = e.steerFeatureOn?.() ? Ce() : void 0,
                Xe = `composer-toolbar-queue-item ${ue() ? "dragging" : ""} ${me() ? "editing" : ""} ${Ce() ? "focused" : ""}`,
                Be = Ce() ? "true" : void 0,
                dt = oe.id,
                et = oe.query,
                Qe = !me(),
                lt = e.steerFeatureOn?.() ? H(oe.id) : void 0,
                xe = e.steerFeatureOn?.() ? "option" : void 0;
              return Ge !== it.e && Bs(Ke, "aria-selected", it.e = Ge), Xe !== it.t && Ki(Ke, it.t = Xe), Be !== it.a && Bs(Ke, "data-focused", it.a = Be), dt !== it.o && Bs(Ke, "data-queue-item-id", it.o = dt), et !== it.i && Bs(Ke, "data-queue-item-query", it.i = et), Qe !== it.n && Bs(Ke, "draggable", it.n = Qe), lt !== it.s && Bs(Ke, "id", it.s = lt), xe !== it.h && Bs(Ke, "role", it.h = xe), it;
            }, {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0,
              i: void 0,
              n: void 0,
              s: void 0,
              h: void 0
            }), Ne;
          })();
        }
      })), Dn(oe => {
        var ce = e.steerFeatureOn?.() ? B() : void 0,
          le = e.steerFeatureOn?.() ? "Queued messages" : void 0,
          ue = e.steerFeatureOn?.() ? "true" : void 0,
          de = e.queueItems.length,
          pe = e.steerFeatureOn?.() ? "listbox" : void 0,
          fe = e.steerFeatureOn?.() ? 0 : void 0;
        return ce !== oe.e && Bs(ne, "aria-activedescendant", oe.e = ce), le !== oe.t && Bs(ne, "aria-label", oe.t = le), ue !== oe.a && Bs(ne, "data-focused-actions", oe.a = ue), de !== oe.o && Bs(ne, "data-queue-count", oe.o = de), pe !== oe.i && Bs(ne, "role", oe.i = pe), fe !== oe.n && Bs(ne, "tabindex", oe.n = fe), oe;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0,
        n: void 0
      }), ne;
    })()
  });
}
function cHy() {
  return q$y();
}
function lHy(e) {
  return _e(sot, {
    useResizeObserver: !0,
    maxHeight: 200,
    style: {
      "padding-bottom": "3px"
    },
    contentStyle: {
      display: "flex",
      "flex-direction": "column",
      gap: "4px"
    },
    innerContainerStyle: {
      "min-height": "unset"
    },
    scrollingDirection: "vertical",
    nonReactiveElementOptions: {
      alwaysConsumeMouseWheel: !0
    },
    children: t => (() => {
      var n = z$y(),
        i = t;
      return typeof i == "function" ? ou(i, n) : t = n, Fe(n, _e(Nm, {
        get each() {
          return e.items;
        },
        children: r => (() => {
          var s = K$y(),
            o = s.firstChild,
            a = o.nextSibling,
            c = a.firstChild,
            l = a.nextSibling;
          return s.addEventListener("click", () => {
            if (r.kind === "subagent") {
              e.onOpenSubagent(r.subagentComposerId ?? r.id);
              return;
            }
            r.kind === "shell" && e.onOpenShell(r.id);
          }), Fe(o, _e(Dt, {
            get when() {
              return r.kind === "shell";
            },
            get fallback() {
              return _e(cHy, {});
            },
            get children() {
              var u = goa();
              return Dn(() => Ki(u, `${Ft.asClassName(Oe.terminal)} composer-toolbar-background-job-shell-icon`)), u;
            }
          })), a.style.setProperty("display", "flex"), a.style.setProperty("flex", "1"), a.style.setProperty("min-width", "0"), Fe(c, () => r.title), Fe(l, _e(Od, {
            variant: "text",
            class: "composer-toolbar-background-job-item-stop",
            onClick: u => {
              u.stopPropagation(), e.onKill(r);
            },
            children: "Stop"
          })), Dn(u => Oa(c, {
            ...Pen()
          }, u)), s;
        })()
      })), n;
    })()
  });
}