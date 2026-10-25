je(Er, Ie(E20, {
                                    nonReactiveDelay: 0,
                                    get children() {
                                      return [Ie(Bt, {
                                        get when() {
                                          return Kr(() => !T())() && !Zs();
                                        },
                                        get children() {
                                          return Ie(vBg, {
                                            setRef: G,
                                            get composerDataHandle() {
                                              return k() ?? d();
                                            },
                                            get location() {
                                              return t.location;
                                            },
                                            isInputFocused: W,
                                            setIsInputFocused: z,
                                            isPaneDragging: bt,
                                            toolbarHeight: Y,
                                            setPopupHeight: ee,
                                            get showSendModeSelector() {
                                              return Kr(() => !!(bo() && _g()))() && ot();
                                            },
                                            get minHeight() {
                                              return tt() ? 100 : void 0;
                                            },
                                            get maxHeight() {
                                              return tt() ? 340 : void 0;
                                            },
                                            get overrideShouldCollapse() {
                                              return tn() && vfn ? !0 : void 0;
                                            },
                                            get buttonArea() {
                                              return Kr(() => !!(ot() || !tn()))() ? void 0 : Ie(_Pg, {
                                                get composerId() {
                                                  return d().data.composerId;
                                                },
                                                setPosition: un,
                                                setShouldCollapseMessages: Jn
                                              });
                                            },
                                            get containerStyle() {
                                              return {
                                                margin: tn() ? "0px" : h().fullConversationHeadersOnly.length === 0 ? "1px 12px 10px 12px" : "0px 10px 10px 10px",
                                                ...(tn() ? {
                                                  position: "relative",
                                                  "z-index": "10"
                                                } : {
                                                  "margin-bottom": h().isSpec ? "10px" : h().fullConversationHeadersOnly.length === 0 ? "0px" : "10px"
                                                }),
                                                "max-width": ha(),
                                                width: "100%",
                                                "margin-left": "auto",
                                                "margin-right": "auto",
                                                "box-sizing": "border-box",
                                                padding: "0px 16px",
                                                "padding-top": tt() && t.location === "editor" ? "var(--conversation-editor-message-top-inset, 10px)" : "0px"
                                              };
                                            },
                                            get style() {
                                              return {
                                                margin: "0px",
                                                border: nn(),
                                                ...(tn() ? {
                                                  "box-shadow": "0 0 4px 1px var(--vscode-widget-shadow)"
                                                } : {}),
                                                opacity: mo(),
                                                "pointer-events": "auto"
                                              };
                                            },
                                            onSubmit: () => {
                                              Jn(!1);
                                            },
                                            extraCommandListeners: [{
                                              command: RCt,
                                              callback: Wi => {
                                                if (r) return !1;
                                                const Dn = k() ?? d();
                                                return Dn.data.unifiedMode !== "debug" ? !1 : YPg({
                                                  e: Wi,
                                                  composerDataHandle: Dn,
                                                  plainText: Dn.data.text || "",
                                                  services: i
                                                });
                                              }
                                            }],
                                            get role() {
                                              return ot() || gt() ? "bottom" : "top";
                                            },
                                            onStartDrag: $n,
                                            get placeholder() {
                                              return Jr();
                                            },
                                            onPluginSuggestionAccepted: ct,
                                            get hideBottomOptions() {
                                              return !!Ee() || !!we();
                                            },
                                            get aboveContent() {
                                              return (() => {
                                                var Wi = $ye();
                                                return td(Ft, Wi), Wi.style.setProperty("display", "contents"), je(Wi, Ie(Bt, {
                                                  get when() {
                                                    return ot() && !tn() && i.workbenchEnvironmentService.isGlass !== !0;
                                                  },
                                                  get children() {
                                                    return Ie(dP0, {
                                                      composerDataHandle: () => k() ?? d()
                                                    });
                                                  }
                                                }), null), je(Wi, Ie(rP0, {
                                                  get composerDataHandle() {
                                                    return k() ?? d();
                                                  }
                                                }), null), je(Wi, Ie(Bt, {
                                                  get when() {
                                                    return !tn();
                                                  },
                                                  get children() {
                                                    var Dn = $ye();
                                                    return Dn.style.setProperty("position", "relative"), Dn.style.setProperty("z-index", "10"), Dn.style.setProperty("padding", "0px 9px"), je(Dn, Ie(B40, {
                                                      get composerDataHandle() {
                                                        return k() ?? d();
                                                      },
                                                      isInputFocused: W,
                                                      get forceCollapsedTopBar() {
                                                        return Pi();
                                                      },
                                                      get forceVisible() {
                                                        return ot() || gt();
                                                      },
                                                      style: {
                                                        background: "color-mix(in srgb, var(--vscode-sideBar-background) 30%, var(--vscode-input-background))",
                                                        border: "1px solid var(--cursor-stroke-tertiary)",
                                                        "border-bottom": "none",
                                                        "border-top-left-radius": `${$ki}px`,
                                                        "border-top-right-radius": `${$ki}px`
                                                      }
                                                    })), Dn;
                                                  }
                                                }), null), Wi;
                                              })();
                                            },
                                            get belowContent() {
                                              return Kr(() => !!(Ee() || we() || Pa()))() ? [Ie(Bt, {
                                                get when() {
                                                  return Ee();
                                                },
                                                children: Wi => Ie(zBg, {
                                                  get selectedPlugin() {
                                                    return Wi();
                                                  },
                                                  action: "add",
                                                  get scopeOptions() {
                                                    return Je();
                                                  },
                                                  get selectedScope() {
                                                    return Ue();
                                                  },
                                                  onScopeChange: Pe,
                                                  get workspaceName() {
                                                    return it();
                                                  },
                                                  get userEmail() {
                                                    return rt();
                                                  },
                                                  get scopeOptionRefsRef() {
                                                    return Oe();
                                                  },
                                                  location: "below_input",
                                                  onDetailsClick: () => {
                                                    i.instantiationService.invokeFunction(Dn => {
                                                      O4e(Dn, {
                                                        kind: "detail",
                                                        pluginId: Wi().id.toString()
                                                      });
                                                    });
                                                  },
                                                  onConfirm: () => void xe(),
                                                  onCancel: ht,
                                                  get isLoading() {
                                                    return Te();
                                                  },
                                                  get error() {
                                                    return Me();
                                                  },
                                                  get portalRoot() {
                                                    return i.portalElement;
                                                  }
                                                })
                                              }), Ie(Bt, {
                                                get when() {
                                                  return we();
                                                },
                                                children: Wi => Ie(GTw, {
                                                  get plugin() {
                                                    return Wi();
                                                  },
                                                  onTryInChat: lt,
                                                  onDetailsClick: () => {
                                                    i.analyticsService.trackEvent("marketplace.plugin_nudge_post_install_action", {
                                                      pluginName: Wi().name,
                                                      pluginId: String(Wi().id),
                                                      action: "details"
                                                    }), i.instantiationService.invokeFunction(Dn => {
                                                      O4e(Dn, {
                                                        kind: "detail",
                                                        pluginId: Wi().id.toString()
                                                      });
                                                    }), $e(null);
                                                  }
                                                })
                                              }), Ie(Bt, {
                                                get when() {
                                                  return Pa();
                                                },
                                                get children() {
                                                  var Wi = USv(),
                                                    Dn = Wi.firstChild,
                                                    Oi = Dn.firstChild;
                                                  return Wi.style.setProperty("display", "flex"), Wi.style.setProperty("gap", "12px"), Wi.style.setProperty("align-items", "center"), Wi.style.setProperty("justify-content", "space-between"), Wi.style.setProperty("padding", "2px 8px"), Wi.style.setProperty("height", "28px"), Dn.style.setProperty("display", "flex"), Dn.style.setProperty("gap", "4px"), Dn.style.setProperty("align-items", "center"), Dn.style.setProperty("justify-content", "flex-end"), Dn.style.setProperty("margin-left", "auto"), je(Dn, Ie(dl, {
                                                    variant: "text",
                                                    onClick: vi,
                                                    hintText: "Create a new chat with the summary of this conversation",
                                                    nonReactiveHintTextDelay: 600,
                                                    class: "!px-0",
                                                    children: "New Chat"
                                                  }), null), Wi;
                                                }
                                              })] : null;
                                            },
                                            get children() {
                                              return Ie(Bt, {
                                                get when() {
                                                  return tn();
                                                },
                                                get children() {
                                                  return [Ie(Bt, {
                                                    get when() {
                                                      return ot();
                                                    },
                                                    get children() {
                                                      return [(() => {
                                                        var Wi = $ye();
                                                        return Wi.addEventListener("mousedown", Dn => zn("s", Dn)), `${sG}px` != null ? Wi.style.setProperty("height", `${sG}px`) : Wi.style.removeProperty("height"), Jwe != null ? Wi.style.setProperty("background", Jwe) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "ns-resize"), `-${sG / 2}px` != null ? Wi.style.setProperty("bottom", `-${sG / 2}px`) : Wi.style.removeProperty("bottom"), Wi.style.setProperty("left", "0px"), Wi.style.setProperty("right", "0px"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "10"), Wi;
                                                      })(), (() => {
                                                        var Wi = $ye();
                                                        return Wi.addEventListener("mousedown", Dn => zn("sw", Dn)), `${kP}px` != null ? Wi.style.setProperty("height", `${kP}px`) : Wi.style.removeProperty("height"), `${kP}px` != null ? Wi.style.setProperty("width", `${kP}px`) : Wi.style.removeProperty("width"), dot != null ? Wi.style.setProperty("background", dot) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "nesw-resize"), `-${kP / 2}px` != null ? Wi.style.setProperty("bottom", `-${kP / 2}px`) : Wi.style.removeProperty("bottom"), `-${kP / 2}px` != null ? Wi.style.setProperty("left", `-${kP / 2}px`) : Wi.style.removeProperty("left"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "11"), Wi;
                                                      })(), (() => {
                                                        var Wi = $ye();
                                                        return Wi.addEventListener("mousedown", Dn => zn("se", Dn)), `${kP}px` != null ? Wi.style.setProperty("height", `${kP}px`) : Wi.style.removeProperty("height"), `${kP}px` != null ? Wi.style.setProperty("width", `${kP}px`) : Wi.style.removeProperty("width"), dot != null ? Wi.style.setProperty("background", dot) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "nwse-resize"), `-${kP / 2}px` != null ? Wi.style.setProperty("bottom", `-${kP / 2}px`) : Wi.style.removeProperty("bottom"), `-${kP / 2}px` != null ? Wi.style.setProperty("right", `-${kP / 2}px`) : Wi.style.removeProperty("right"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "11"), Wi;
                                                      })()];
                                                    }
                                                  }), (() => {
                                                    var Wi = $ye();
                                                    return Wi.addEventListener("mousedown", Dn => zn("w", Dn)), `${sG}px` != null ? Wi.style.setProperty("width", `${sG}px`) : Wi.style.removeProperty("width"), Jwe != null ? Wi.style.setProperty("background", Jwe) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "ew-resize"), Wi.style.setProperty("top", "0px"), Wi.style.setProperty("bottom", "0px"), `-${sG / 2}px` != null ? Wi.style.setProperty("left", `-${sG / 2}px`) : Wi.style.removeProperty("left"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "10"), Wi;
                                                  })(), (() => {
                                                    var Wi = $ye();
                                                    return Wi.addEventListener("mousedown", Dn => zn("e", Dn)), `${sG}px` != null ? Wi.style.setProperty("width", `${sG}px`) : Wi.style.removeProperty("width"), Jwe != null ? Wi.style.setProperty("background", Jwe) : Wi.style.removeProperty("background"), Wi.style.setProperty("cursor", "ew-resize"), Wi.style.setProperty("top", "0px"), Wi.style.setProperty("bottom", "0px"), `-${sG / 2}px` != null ? Wi.style.setProperty("right", `-${sG / 2}px`) : Wi.style.removeProperty("right"), Wi.style.setProperty("position", "absolute"), Wi.style.setProperty("z-index", "10"), Wi;
                                                  })()];
                                                }
                                              });
                                            }
                                          });
                                        }
                                      }), Ie(Bt, {
                                        get when() {
                                          return Kr(() => !!T())() && !Cr()?.isArchived;
                                        },
                                        get children() {
                                          return Ie(Yyv, {
                                            get bcId() {
                                              return T();
                                            },
                                            isAttached: Us,
                                            isPaused: _s,
                                            composerStatus: Hr,
                                            get modelDetails() {
                                              return m_();
                                            },
                                            setModelDetails: Qm,
                                            forceTextTrigger: Hs,
                                            onReconnect: () => _o(!0),
                                            onFollowupAcceptedWhilePaused: () => Ki(T(), !1),
                                            onTogglePause: () => {
                                              const Wi = T();
                                              if (!Wi) {
                                                i.composerLogService.error("[background composer] No bcId available");
                                                return;
                                              }
                                              const Dn = ar(Wi);
                                              (async () => {
                                                try {
                                                  if (Hr() == Io.CREATING) {
                                                    i.backgroundComposerService.archiveBackgroundComposer(Wi);
                                                    return;
                                                  }
                                                  const Oi = await i.aiService.backgroundComposerClient();
                                                  Dn ? (await Oi.resumeBackgroundComposer({
                                                    bcId: Wi
                                                  }), Ki(Wi, !1)) : (await Oi.pauseBackgroundComposer({
                                                    bcId: Wi
                                                  }), Ki(Wi, !0), i.backgroundComposerEventService.fireDidRequestPause({
                                                    bcId: Wi
                                                  }));
                                                } catch (Oi) {
                                                  i.composerLogService.error("[background composer] Failed to toggle pause:", Oi), i.notificationService.error(`Failed to ${Dn ? "resume" : "pause"} background composer: ${Oi.message}`);
                                                }
                                              })();
                                            },
                                            get style() {
                                              return {
                                                "max-width": ha(),
                                                width: "100%",
                                                "box-sizing": "border-box",
                                                padding: "0px 10px",
                                                "margin-bottom": "10px"
                                              };
                                            }
                                          });
                                        }
                                      })];
                                    }
                                  }), null), je(Er, Ie(Bt, {
                                    get when() {
                                      return Kr(() => !tn() && !ot())() && !T();
                                    },
                                    get children() {
                                      var Wi = $ye();
                                      return je(Wi, Ie(Bt, {
                                        get when() {
                                          return ce();
                                        },
                                        get children() {
                                          return Ie(dl, {
                                            variant: "text",
                                            class: "composer-tab-to-plan",
                                            onClick: () => {
                                              i.analyticsService.trackEvent("composer.review_cta_click"), GNi(i), w3n(i, {
                                                where: {
                                                  location: "allWorkspaces",
                                                  source: {
                                                    kind: "workingTree"
                                                  }
                                                },
                                                inBackgroundSubsidized: !1
                                              });
                                            },
                                            get children() {
                                              return FSv();
                                            }
                                          });
                                        }
                                      })), Wn(Dn => Ka(Wi, {
                                        display: "flex",
                                        "align-items": "center",
                                        "justify-content": "space-between",
                                        padding: "8px 12px 4px 16px",
                                        "min-height": "30px",
                                        "flex-wrap": "wrap",
                                        "box-sizing": "border-box",
                                        "max-width": ha(),
                                        width: "100%",
                                        "margin-left": "auto",
                                        "margin-right": "auto",
                                        ...(tt() ? {} : {
                                          "padding-top": "0px"
                                        }),
                                        "margin-bottom": "16px"
                                      }, Dn)), Wi;
                                    }
                                  }), null), je(Er, Ie(Bt, {
                                    get when() {
                                      return !gn();
                                    },
                                    get children() {
                                      return Ie(p8g, {
                                        get autoBucketModels() {
                                          return U();
                                        },
                                        get autoModelSelectedDisplayMessage() {
                                          return N();
                                        },
                                        get displayMessage() {
                                          return M();
                                        },
                                        get displayMode() {
                                          return $();
                                        },
                                        composerDataHandle: d,
                                        get namedModelSelectedDisplayMessage() {
                                          return O();
                                        },
                                        get planUsage() {
                                          return A();
                                        },
                                        get spendLimitUsage() {
                                          return P();
                                        },
                                        get style() {
                                          return Kr(() => !ot())() ? Kr(() => !!Jo())() ? {
                                            "max-width": ha(),
                                            "margin-right": "auto",
                                            "margin-left": "auto"
                                          } : {
                                            display: "flex",
                                            "flex-direction": "column",
                                            flex: 1,
                                            "justify-content": "end"
                                          } : {
                                            "max-width": ha(),
                                            "margin-right": "auto",
                                            "margin-left": "auto"
                                          };
                                        },
                                        get usageDisplayEnabled() {
                                          return j();
                                        }
                                      });
                                    }
                                  }), null), Wn(Wi => {
                                    var Dn = {
                                        "box-sizing": "border-box",
                                        outline: "none",
                                        display: "flex",
                                        "flex-direction": "column",
                                        "--conversation-editor-message-top-inset": "10px",
                                        ...t.style,
                                        ...(gn() ? {} : {
                                          "--composer-pane-background": "var(--vscode-editor-background)"
                                        }),
                                        background: gn() ? "transparent" : "var(--composer-pane-background)",
                                        ...(tn() ? {
                                          position: "fixed",
                                          ...(Ci() ? {
                                            bottom: `${H.innerHeight - Ci().y}px`,
                                            left: `${Ci().x}px`
                                          } : {
                                            bottom: "20px",
                                            left: "50%",
                                            transform: "translateX(-50%)"
                                          }),
                                          width: `${Gn().width}px`,
                                          height: Hn(),
                                          "min-width": `${Uki}px`,
                                          "min-height": Rn(),
                                          "max-width": `${KYr}px`,
                                          "max-height": `${YYr}px`,
                                          "z-index": "2548",
                                          "justify-content": "flex-end",
                                          cursor: Xt(),
                                          transition: en() || Pn() ? "none" : jSv
                                        } : {
                                          width: "100%",
                                          height: "100%",
                                          overflow: "hidden",
                                          position: "relative",
                                          ...(gn() ? {
                                            "max-width": "none",
                                            margin: "0"
                                          } : {}),
                                          ...(Jo() ? {
                                            "justify-content": "center"
                                          } : {})
                                        })
                                      },
                                      Oi = _(),
                                      or = t.location,
                                      ns = Bn(),
                                      Ea = HV(h())?.targetId,
                                      xo = "composer-bar editor" + (tt() ? " empty" : "");
                                    return Wi.e = Ka(Er, Dn, Wi.e), Oi !== Wi.t && So(Er, "data-composer-id", Wi.t = Oi), or !== Wi.a && So(Er, "data-composer-location", Wi.a = or), ns !== Wi.o && So(Er, "data-composer-status", Wi.o = ns), Ea !== Wi.i && So(Er, "data-editing-queue-item-id", Wi.i = Ea), xo !== Wi.n && Lr(Er, Wi.n = xo), Wi;
                                  }, {
                                    e: void 0,
                                    t: void 0,
                                    a: void 0,
                                    o: void 0,
                                    i: void 0,
                                    n: void 0
                                  }), Er