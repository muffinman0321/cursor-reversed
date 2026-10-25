typeof Go == "function" ? td(Go, Er) : pt = Er, je(Er, Ie(Bt, {
                                    get when() {
                                      return t.mountFindWidget !== !1;
                                    },
                                    get children() {
                                      return Ie(UTw, {
                                        composerId: _,
                                        containerRef: () => pt
                                      });
                                    }
                                  }), null), je(Er, Ie(Bt, {
                                    get when() {
                                      return Kr(() => !!ot())() && tn();
                                    },
                                    get children() {
                                      return [(() => {
                                        var Wi = $ye();
                                        return Wi.addEventListener("mousedown", Dn => zn("nw", Dn)), `${kP}px` != null ? Wi.style.setProperty("height", `${kP}px`) : Wi.style.removeProperty("height"), `${kP}px` != null ? Wi.style.setProperty("width", `${kP}px`) : Wi.style.removeProperty("width"), dot != null ? Wi.style.setProperty("background", dot) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "nwse-resize"), `-${kP / 2}px` != null ? Wi.style.setProperty("top", `-${kP / 2}px`) : Wi.style.removeProperty("top"), `${rqe - kP / 2}px` != null ? Wi.style.setProperty("left", `${rqe - kP / 2}px`) : Wi.style.removeProperty("left"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "11"), Wi;
                                      })(), (() => {
                                        var Wi = $ye();
                                        return Wi.addEventListener("mousedown", Dn => zn("ne", Dn)), `${kP}px` != null ? Wi.style.setProperty("height", `${kP}px`) : Wi.style.removeProperty("height"), `${kP}px` != null ? Wi.style.setProperty("width", `${kP}px`) : Wi.style.removeProperty("width"), dot != null ? Wi.style.setProperty("background", dot) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "nesw-resize"), `-${kP / 2}px` != null ? Wi.style.setProperty("top", `-${kP / 2}px`) : Wi.style.removeProperty("top"), `${rqe - kP / 2}px` != null ? Wi.style.setProperty("right", `${rqe - kP / 2}px`) : Wi.style.removeProperty("right"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "11"), Wi;
                                      })(), (() => {
                                        var Wi = $ye();
                                        return Wi.addEventListener("mousedown", Dn => zn("n", Dn)), `${sG}px` != null ? Wi.style.setProperty("height", `${sG}px`) : Wi.style.removeProperty("height"), Jwe != null ? Wi.style.setProperty("background", Jwe) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "ns-resize"), `-${sG / 2}px` != null ? Wi.style.setProperty("top", `-${sG / 2}px`) : Wi.style.removeProperty("top"), Wi.style.setProperty("left", "0px"), Wi.style.setProperty("right", "0px"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "10"), Wi;
                                      })(), (() => {
                                        var Wi = $ye();
                                        return Wi.addEventListener("mousedown", Dn => zn("w", Dn)), `${sG + rqe}px` != null ? Wi.style.setProperty("width", `${sG + rqe}px`) : Wi.style.removeProperty("width"), Jwe != null ? Wi.style.setProperty("background", Jwe) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "ew-resize"), Wi.style.setProperty("top", "0px"), Wi.style.setProperty("left", "0px"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "10"), Wn(Dn => (Dn = `${vn().height + 10}px`) != null ? Wi.style.setProperty("bottom", Dn) : Wi.style.removeProperty("bottom")), Wi;
                                      })(), (() => {
                                        var Wi = $ye();
                                        return Wi.addEventListener("mousedown", Dn => zn("e", Dn)), `${sG + rqe}px` != null ? Wi.style.setProperty("width", `${sG + rqe}px`) : Wi.style.removeProperty("width"), Jwe != null ? Wi.style.setProperty("background", Jwe) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "ew-resize"), Wi.style.setProperty("top", "0px"), Wi.style.setProperty("right", "0px"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "10"), Wn(Dn => (Dn = `${vn().height + 10}px`) != null ? Wi.style.setProperty("bottom", Dn) : Wi.style.removeProperty("bottom")), Wi;
                                      })()];
                                    }
                                  }), null), je(Er, Ie(Bt, {
                                    get when() {
                                      return Kr(() => !!(l() && !s() && !tt() && hl() && !t.hideHeader))() && _();
                                    },
                                    get children() {
                                      var Wi = ESv();
                                      return Wi.style.setProperty("width", "100%"), Wi.style.setProperty("max-width", "none"), Wi.style.setProperty("margin", "0"), Wi.style.setProperty("overflow", "hidden"), Wi.style.setProperty("display", "flex"), Wi.style.setProperty("align-items", "center"), Wi.style.setProperty("padding", "0 8px"), Wi.style.setProperty("box-sizing", "border-box"), je(Wi, Ie(IQl, {
                                        get currentComposerId() {
                                          return _();
                                        },
                                        get shouldAttach() {
                                          return hl();
                                        },
                                        onReadyChange: es
                                      })), Wn(() => Wi.classList.toggle("inline-agent-tabs-container--visible", !!(dr() && hl()))), Wi;
                                    }
                                  }), null), je(Er, Ie(Bt, {
                                    get when() {
                                      return ot() || T();
                                    },
                                    get children() {
                                      var Wi = ASv(),
                                        Dn = Wi.firstChild;
                                      Wi.addEventListener("mousedown", or => {
                                        or.stopImmediatePropagation();
                                      });
                                      var Oi = mt;
                                      return typeof Oi == "function" ? td(Oi, Wi) : mt = Wi, je(Wi, Ie(Bt, {
                                        get when() {
                                          return zm();
                                        },
                                        get children() {
                                          var or = ISv(),
                                            ns = or.firstChild,
                                            Ea = ns.nextSibling;
                                          return je(ns, Ie(Y1v, {
                                            get title() {
                                              return h().name;
                                            },
                                            fallback: "New Agent",
                                            get hasWorktree() {
                                              return !!h().gitWorktree;
                                            },
                                            get projectName() {
                                              return Rg();
                                            },
                                            onProjectClick: B_,
                                            get isSpec() {
                                              return h().isSpec;
                                            },
                                            get isBackgroundMode() {
                                              return re();
                                            }
                                          })), je(Ea, Ie(Z_, {
                                            get codicon() {
                                              return yt.ellipsisTwo;
                                            },
                                            iconClass: "!text-[14px]",
                                            onClick: xo => {
                                              xo.stopPropagation(), xo.preventDefault(), i.contextMenuService.showContextMenu({
                                                getAnchor: () => xo.currentTarget,
                                                getActions: $c,
                                                contextKeyService: i.contextKeyService,
                                                domForShadowRoot: bE().body
                                              });
                                            },
                                            hintText: "More actions"
                                          })), Wn(xo => (xo = ha()) != null ? or.style.setProperty("max-width", xo) : or.style.removeProperty("max-width")), or;
                                        }
                                      }), Dn), je(Wi, Ie(VTw, {
                                        composerId: _,
                                        currentComposer: h,
                                        isStandaloneComposer: gn,
                                        selectedConversationComposerId: y,
                                        setSelectedConversationComposerId: S,
                                        updateCurrentComposer: p,
                                        sharedBorder: nn
                                      }), Dn), je(Wi, Ie(Bt, {
                                        get when() {
                                          return Ed();
                                        },
                                        get children() {
                                          return Ie(Bt, {
                                            get when() {
                                              return Kr(() => !!re())() && T();
                                            },
                                            get fallback() {
                                              return Ie(iEw, {
                                                get composerDataHandle() {
                                                  return k() ?? d();
                                                },
                                                get composerHeader() {
                                                  return t.composerHeader;
                                                },
                                                get hideTitleContainer() {
                                                  return wo();
                                                },
                                                get hideMainRow() {
                                                  return bl();
                                                },
                                                get titleOverride() {
                                                  return Si();
                                                },
                                                get titleVariant() {
                                                  return Bs();
                                                }
                                              });
                                            },
                                            get children() {
                                              return Ie(iTw, {
                                                get bcId() {
                                                  return T();
                                                },
                                                get foregroundComposerHandle() {
                                                  return w();
                                                },
                                                bgModelDetails: m_,
                                                get hideTitleContainer() {
                                                  return wo();
                                                },
                                                hideMainRow: !1,
                                                get titleOverride() {
                                                  return Si();
                                                },
                                                get titleVariant() {
                                                  return Bs();
                                                }
                                              });
                                            }
                                          });
                                        }
                                      }), Dn), je(Wi, Ie(Bt, {
                                        get when() {
                                          return tn();
                                        },
                                        get children() {
                                          var or = xSv(),
                                            ns = or.firstChild,
                                            Ea = ns.firstChild,
                                            xo = ns.nextSibling;
                                          return or.addEventListener("mousedown", va => {
                                            $n(va);
                                          }), or.addEventListener("mouseup", () => {
                                            en() || Pn() || Jn(va => !va);
                                          }), or.style.setProperty("padding", "2px 8px"), or.style.setProperty("padding-right", "4px"), or.style.setProperty("display", "flex"), or.style.setProperty("justify-content", "space-between"), or.style.setProperty("align-items", "center"), ns.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), ns.style.setProperty("font-size", "12px"), ns.style.setProperty("display", "flex"), ns.style.setProperty("align-items", "center"), ns.style.setProperty("gap", "4px"), je(ns, Ie(FF0, {
                                            get status() {
                                              return Bn();
                                            },
                                            size: "small",
                                            get style() {
                                              return {
                                                opacity: Pi() ? 1 : 0,
                                                transition: "opacity 0.2s"
                                              };
                                            }
                                          }), null), xo.style.setProperty("display", "flex"), xo.style.setProperty("align-items", "center"), xo.style.setProperty("gap", "4px"), je(xo, Ie(Bt, {
                                            get when() {
                                              return Hr() === Io.CREATING || Hr() === Io.RUNNING;
                                            },
                                            get children() {
                                              return Ie(dl, {
                                                variant: "text",
                                                hintText: "Cancel Cloud Agent",
                                                onClick: va => {
                                                  va.stopPropagation(), va.preventDefault();
                                                  const Ml = T();
                                                  Ml && i.backgroundComposerService.archiveBackgroundComposer(Ml);
                                                },
                                                children: "Cancel"
                                              });
                                            }
                                          }), null), je(xo, Ie(_Pg, {
                                            get composerId() {
                                              return d().data.composerId;
                                            },
                                            setPosition: un,
                                            setShouldCollapseMessages: Jn
                                          }), null), Wn(va => (va = Pi() ? "none" : nn()) != null ? or.style.setProperty("border-bottom", va) : or.style.removeProperty("border-bottom")), or;
                                        }
                                      }), Dn), je(Dn, Ie(o2, {
                                        get children() {
                                          return [Ie(Up, {
                                            get when() {
                                              return Kr(() => h().isSpec === !0)() && h().plan;
                                            },
                                            children: or => Ie(TCw, {
                                              plan: or,
                                              composerDataHandle: d
                                            })
                                          }), Ie(Up, {
                                            when: !0,
                                            get children() {
                                              return Ie(pCw, {
                                                get enableStickyHumanMessages() {
                                                  return t.enableStickyHumanMessages ?? !0;
                                                },
                                                disableAutoScrollToBottom: !1,
                                                get isSubagent() {
                                                  return nc();
                                                },
                                                composerDataHandle: () => k() ?? d(),
                                                identityScope: "ambient-agent",
                                                hideHints: !1,
                                                get isInputFocused() {
                                                  return W();
                                                },
                                                get location() {
                                                  return t.location;
                                                },
                                                get resolvedBcId() {
                                                  return T();
                                                },
                                                get stableConversationId() {
                                                  return t.agentReference?.stableId;
                                                },
                                                get reportInitialVisibleContentReady() {
                                                  return t.reportInitialVisibleContentReady;
                                                },
                                                get reportVisibleContentDisturbance() {
                                                  return t.reportVisibleContentDisturbance;
                                                },
                                                get scrollRestoreStore() {
                                                  return t.scrollRestoreStore;
                                                },
                                                get backgroundComposerData() {
                                                  return Cr();
                                                },
                                                get aiMessageStyle() {
                                                  return tn() ? {
                                                    "padding-left": "12px",
                                                    "padding-right": "12px"
                                                  } : void 0;
                                                },
                                                get humanMessageStyle() {
                                                  return tn() ? {
                                                    "padding-left": "8px",
                                                    "padding-right": "8px"
                                                  } : void 0;
                                                },
                                                get statusContainerStyle() {
                                                  return tn() ? {
                                                    "padding-left": "14px",
                                                    "padding-right": "14px",
                                                    "padding-bottom": "14px"
                                                  } : void 0;
                                                },
                                                setLastHumanBubbleId: Ld,
                                                setLastAiBubbleId: gm,
                                                get onScrollStateChange() {
                                                  return t.scrolledToBottomChanged;
                                                },
                                                get setStandaloneSidecarContainer() {
                                                  return t.setStandaloneSidecarContainer;
                                                },
                                                get setConversationNavigationHandle() {
                                                  return t.setConversationNavigationHandle;
                                                }
                                              });
                                            }
                                          })];
                                        }
                                      })), Wn(or => {
                                        var ns = {
                                            display: "flex",
                                            "flex-direction": "column",
                                            ...(Pi() ? {} : {
                                              flex: 1,
                                              "min-height": "0px"
                                            }),
                                            ...(tn() ? {
                                              margin: `0px ${rqe}px`,
                                              "box-sizing": "border-box",
                                              border: nn(),
                                              "border-bottom": "none",
                                              "border-top-left-radius": "5px",
                                              "border-top-right-radius": "5px",
                                              "box-shadow": "0 0 4px 1px var(--vscode-widget-shadow)",
                                              position: "relative",
                                              overflow: "hidden",
                                              background: "var(--vscode-input-background, var(--vscode-editor-background))",
                                              "z-index": "8"
                                            } : {
                                              width: "100%",
                                              background: gn() ? "transparent" : Ne()
                                            })
                                          },
                                          Ea = "conversations" + (Ji() ? " run-command-review-active" : "") + (zm() ? " has-sticky-title" : ""),
                                          xo = {
                                            position: "relative",
                                            overflow: "hidden",
                                            ...(Pi() ? {
                                              display: "none",
                                              "pointer-events": "none"
                                            } : {
                                              flex: 1
                                            })
                                          };
                                        return or.e = Ka(Wi, ns, or.e), Ea !== or.t && Lr(Wi, or.t = Ea), or.a = Ka(Dn, xo, or.a), or;
                                      }, {
                                        e: void 0,
                                        t: void 0,
                                        a: void 0
                                      }), Wi;
                                    }
                                  }), null), je(Er, Ie(Bt, {
                                    get when() {
                                      return Kr(() => !!(l() && !s() && tt() && hl() && !t.hideHeader))() && _();
                                    },
                                    get children() {
                                      var Wi = RSv();
                                      return je(Wi, Ie(IQl, {
                                        get currentComposerId() {
                                          return _();
                                        },
                                        get shouldAttach() {
                                          return hl();
                                        },
                                        onReadyChange: Kn
                                      })), Wn(Dn => {
                                        var Oi = !!(Fi() && hl()),
                                          or = {
                                            width: "100%",
                                            "max-width": "none",
                                            margin: "0",
                                            overflow: "hidden",
                                            display: "flex",
                                            "align-items": "center",
                                            padding: "0 8px",
                                            "box-sizing": "border-box",
                                            ...(Jo() ? {
                                              position: "absolute",
                                              top: "0",
                                              left: "0",
                                              right: "0"
                                            } : {})
                                          };
                                        return Oi !== Dn.e && Wi.classList.toggle("inline-agent-tabs-empty-chat-container--visible", Dn.e = Oi), Dn.t = Ka(Wi, or, Dn.t), Dn;
                                      }, {
                                        e: void 0,
                                        t: void 0
                                      }), Wi;
                                    }
                                  }), null), je(Er, Ie(Bt, {
                                    get when() {
                                      return ga();
                                    },
                                    get children() {
                                      var Wi = OSv();
                                      return je(Wi, Ie(Bt, {
                                        get when() {
                                          return Kr(() => !Zd())() && Ms() !== void 0;
                                        },
                                        get children() {
                                          var Dn = PSv(),
                                            Oi = Dn.firstChild,
                                            or = Oi.nextSibling,
                                            ns = or.firstChild,
                                            Ea = ns.nextSibling,
                                            xo = or.nextSibling,
                                            va = xo.firstChild,
                                            Ml = va.nextSibling;
                                          return je(ns, () => Hh().title), je(Ea, () => Hh().subtitle), va.addEventListener("click", yv), Ml.addEventListener("click", () => {
                                            i.analyticsService.trackEvent("composer.cloud_handoff.ui_opened", {
                                              composerId: _() ?? void 0,
                                              source: "auto_card",
                                              trigger: Hd()
                                            }), s1();
                                          }), Dn;
                                        }
                                      }), null), je(Wi, Ie(Bt, {
                                        get when() {
                                          return Zd() || ya() || yc() !== void 0;
                                        },
                                        get children() {
                                          var Dn = LSv(),
                                            Oi = Dn.firstChild,
                                            or = Oi.firstChild,
                                            ns = or.nextSibling,
                                            Ea = Oi.nextSibling,
                                            xo = Ea.nextSibling,
                                            va = xo.firstChild;
                                          return ns.addEventListener("click", yv), je(Dn, Ie(Bt, {
                                            get when() {
                                              return He();
                                            },
                                            get children() {
                                              var Ml = MSv();
                                              return je(Ml, () => {
                                                const sd = He();
                                                return Ie(vyv, {
                                                  get gitState() {
                                                    return sd.backgroundComposerState.gitState();
                                                  },
                                                  onGitStateChange: hh => sd.backgroundComposerSetters.setGitState(hh),
                                                  get isBranchLoading() {
                                                    return sd.backgroundComposerState.isBranchLoading();
                                                  },
                                                  onPickerClose: () => {
                                                    b().focus();
                                                  }
                                                });
                                              }), Ml;
                                            }
                                          }), xo), je(Dn, Ie(Bt, {
                                            get when() {
                                              return ya();
                                            },
                                            get children() {
                                              return DSv();
                                            }
                                          }), xo), je(Dn, Ie(Bt, {
                                            get when() {
                                              return yc();
                                            },
                                            get children() {
                                              var Ml = NSv();
                                              return je(Ml, yc), Ml;
                                            }
                                          }), xo), va.addEventListener("click", () => void $v()), je(va, () => ya() ? "Transferring\u2026" : "Confirm & Move to Cloud"), Wn(Ml => {
                                            var sd = ya(),
                                              hh = ya();
                                            return sd !== Ml.e && (ns.disabled = Ml.e = sd), hh !== Ml.t && (va.disabled = Ml.t = hh), Ml;
                                          }, {
                                            e: void 0,
                                            t: void 0
                                          }), Dn;
                                        }
                                      }), null), Wn(() => Wi.classList.toggle("composer-cloud-transfer-wrapper--toolbar-visible", !!C1())), Wi;
                                    }
                                  }), null)