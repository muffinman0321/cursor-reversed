Fe(er, _e(kOy, {
                                    nonReactiveDelay: 0,
                                    get children() {
                                      return [_e(Dt, {
                                        get when() {
                                          return Wr(() => !M())() && !Ha();
                                        },
                                        get children() {
                                          return _e(bQp, {
                                            setRef: K,
                                            get composerDataHandle() {
                                              return x() ?? h();
                                            },
                                            get location() {
                                              return e.location;
                                            },
                                            isInputFocused: Y,
                                            setIsInputFocused: Z,
                                            isPaneDragging: pn,
                                            toolbarHeight: Q,
                                            setPopupHeight: ne,
                                            get showSendModeSelector() {
                                              return Wr(() => !!(Kd() && nx()))() && Xt();
                                            },
                                            get minHeight() {
                                              return Bt() ? 100 : void 0;
                                            },
                                            get maxHeight() {
                                              return Bt() ? 340 : void 0;
                                            },
                                            get overrideShouldCollapse() {
                                              return cr() && GBt ? !0 : void 0;
                                            },
                                            get buttonArea() {
                                              return Wr(() => !!(Xt() || !cr()))() ? void 0 : _e(BKp, {
                                                get composerId() {
                                                  return h().data.composerId;
                                                },
                                                setPosition: li,
                                                setShouldCollapseMessages: es
                                              });
                                            },
                                            get containerStyle() {
                                              return {
                                                margin: cr() ? "0px" : p().fullConversationHeadersOnly.length === 0 ? "1px 12px 10px 12px" : "0px 10px 10px 10px",
                                                ...(cr() ? {
                                                  position: "relative",
                                                  "z-index": "10"
                                                } : {
                                                  "margin-bottom": p().isSpec ? "10px" : p().fullConversationHeadersOnly.length === 0 ? "0px" : "10px"
                                                }),
                                                "max-width": Mh(),
                                                width: "100%",
                                                "margin-left": "auto",
                                                "margin-right": "auto",
                                                "box-sizing": "border-box",
                                                padding: "0px 16px",
                                                "padding-top": Bt() && e.location === "editor" ? "var(--conversation-editor-message-top-inset, 10px)" : "0px"
                                              };
                                            },
                                            get style() {
                                              return {
                                                margin: "0px",
                                                border: Ti(),
                                                ...(cr() ? {
                                                  "box-shadow": "0 0 4px 1px var(--vscode-widget-shadow)"
                                                } : {}),
                                                opacity: Ll(),
                                                "pointer-events": "auto"
                                              };
                                            },
                                            onSubmit: () => {
                                              es(!1);
                                            },
                                            extraCommandListeners: [{
                                              command: _8e,
                                              callback: fi => {
                                                if (r) return !1;
                                                const cn = x() ?? h();
                                                return cn.data.unifiedMode !== "debug" ? !1 : rYp({
                                                  e: fi,
                                                  composerDataHandle: cn,
                                                  plainText: cn.data.text || "",
                                                  services: i
                                                });
                                              }
                                            }],
                                            get role() {
                                              return Xt() || tn() ? "bottom" : "top";
                                            },
                                            onStartDrag: ji,
                                            get placeholder() {
                                              return ia();
                                            },
                                            onPluginSuggestionAccepted: gt,
                                            get hideBottomOptions() {
                                              return !!it() || !!xe();
                                            },
                                            get aboveContent() {
                                              return (() => {
                                                var fi = _me();
                                                return ou(Qn, fi), fi.style.setProperty("display", "contents"), Fe(fi, _e(Dt, {
                                                  get when() {
                                                    return Xt() && !cr() && i.workbenchEnvironmentService.isGlass !== !0;
                                                  },
                                                  get children() {
                                                    return _e(DFy, {
                                                      composerDataHandle: () => x() ?? h()
                                                    });
                                                  }
                                                }), null), Fe(fi, _e(CFy, {
                                                  get composerDataHandle() {
                                                    return x() ?? h();
                                                  }
                                                }), null), Fe(fi, _e(Dt, {
                                                  get when() {
                                                    return !cr();
                                                  },
                                                  get children() {
                                                    var cn = _me();
                                                    return cn.style.setProperty("position", "relative"), cn.style.setProperty("z-index", "10"), cn.style.setProperty("padding", "0px 9px"), Fe(cn, _e(uHy, {
                                                      get composerDataHandle() {
                                                        return x() ?? h();
                                                      },
                                                      isInputFocused: Y,
                                                      get forceCollapsedTopBar() {
                                                        return Ra();
                                                      },
                                                      get forceVisible() {
                                                        return Xt() || tn();
                                                      },
                                                      style: {
                                                        background: "color-mix(in srgb, var(--vscode-sideBar-background) 30%, var(--vscode-input-background))",
                                                        border: "1px solid var(--cursor-stroke-tertiary)",
                                                        "border-bottom": "none",
                                                        "border-top-left-radius": `${rLn}px`,
                                                        "border-top-right-radius": `${rLn}px`
                                                      }
                                                    })), cn;
                                                  }
                                                }), null), fi;
                                              })();
                                            },
                                            get belowContent() {
                                              return Wr(() => !!(it() || xe() || am()))() ? [_e(Dt, {
                                                get when() {
                                                  return it();
                                                },
                                                children: fi => _e(RQp, {
                                                  get selectedPlugin() {
                                                    return fi();
                                                  },
                                                  action: "add",
                                                  get scopeOptions() {
                                                    return Ot();
                                                  },
                                                  get selectedScope() {
                                                    return at();
                                                  },
                                                  onScopeChange: Je,
                                                  get workspaceName() {
                                                    return Tt();
                                                  },
                                                  get userEmail() {
                                                    return Wt();
                                                  },
                                                  get scopeOptionRefsRef() {
                                                    return ht();
                                                  },
                                                  location: "below_input",
                                                  onDetailsClick: () => {
                                                    i.instantiationService.invokeFunction(cn => {
                                                      qNe(cn, {
                                                        kind: "detail",
                                                        pluginId: fi().id.toString()
                                                      });
                                                    });
                                                  },
                                                  onConfirm: () => void tt(),
                                                  onCancel: st,
                                                  get isLoading() {
                                                    return Xe();
                                                  },
                                                  get error() {
                                                    return Qe();
                                                  },
                                                  get portalRoot() {
                                                    return i.portalElement;
                                                  }
                                                })
                                              }), _e(Dt, {
                                                get when() {
                                                  return xe();
                                                },
                                                children: fi => _e(pLS, {
                                                  get plugin() {
                                                    return fi();
                                                  },
                                                  onTryInChat: St,
                                                  onDetailsClick: () => {
                                                    i.analyticsService.trackEvent("marketplace.plugin_nudge_post_install_action", {
                                                      pluginName: fi().name,
                                                      pluginId: String(fi().id),
                                                      action: "details"
                                                    }), i.instantiationService.invokeFunction(cn => {
                                                      qNe(cn, {
                                                        kind: "detail",
                                                        pluginId: fi().id.toString()
                                                      });
                                                    }), rt(null);
                                                  }
                                                })
                                              }), _e(Dt, {
                                                get when() {
                                                  return am();
                                                },
                                                get children() {
                                                  var fi = YLS(),
                                                    cn = fi.firstChild,
                                                    Xi = cn.firstChild;
                                                  return fi.style.setProperty("display", "flex"), fi.style.setProperty("gap", "12px"), fi.style.setProperty("align-items", "center"), fi.style.setProperty("justify-content", "space-between"), fi.style.setProperty("padding", "2px 8px"), fi.style.setProperty("height", "28px"), cn.style.setProperty("display", "flex"), cn.style.setProperty("gap", "4px"), cn.style.setProperty("align-items", "center"), cn.style.setProperty("justify-content", "flex-end"), cn.style.setProperty("margin-left", "auto"), Fe(cn, _e(Od, {
                                                    variant: "text",
                                                    onClick: oo,
                                                    hintText: "Create a new chat with the summary of this conversation",
                                                    nonReactiveHintTextDelay: 600,
                                                    class: "!px-0",
                                                    children: "New Chat"
                                                  }), null), fi;
                                                }
                                              })] : null;
                                            },
                                            get children() {
                                              return _e(Dt, {
                                                get when() {
                                                  return cr();
                                                },
                                                get children() {
                                                  return [_e(Dt, {
                                                    get when() {
                                                      return Xt();
                                                    },
                                                    get children() {
                                                      return [(() => {
                                                        var fi = _me();
                                                        return fi.addEventListener("mousedown", cn => ta("s", cn)), `${n4}px` != null ? fi.style.setProperty("height", `${n4}px`) : fi.style.removeProperty("height"), lhe != null ? fi.style.setProperty("background", lhe) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "ns-resize"), `-${n4 / 2}px` != null ? fi.style.setProperty("bottom", `-${n4 / 2}px`) : fi.style.removeProperty("bottom"), fi.style.setProperty("left", "0px"), fi.style.setProperty("right", "0px"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "10"), fi;
                                                      })(), (() => {
                                                        var fi = _me();
                                                        return fi.addEventListener("mousedown", cn => ta("sw", cn)), `${OI}px` != null ? fi.style.setProperty("height", `${OI}px`) : fi.style.removeProperty("height"), `${OI}px` != null ? fi.style.setProperty("width", `${OI}px`) : fi.style.removeProperty("width"), i8e != null ? fi.style.setProperty("background", i8e) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "nesw-resize"), `-${OI / 2}px` != null ? fi.style.setProperty("bottom", `-${OI / 2}px`) : fi.style.removeProperty("bottom"), `-${OI / 2}px` != null ? fi.style.setProperty("left", `-${OI / 2}px`) : fi.style.removeProperty("left"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "11"), fi;
                                                      })(), (() => {
                                                        var fi = _me();
                                                        return fi.addEventListener("mousedown", cn => ta("se", cn)), `${OI}px` != null ? fi.style.setProperty("height", `${OI}px`) : fi.style.removeProperty("height"), `${OI}px` != null ? fi.style.setProperty("width", `${OI}px`) : fi.style.removeProperty("width"), i8e != null ? fi.style.setProperty("background", i8e) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "nwse-resize"), `-${OI / 2}px` != null ? fi.style.setProperty("bottom", `-${OI / 2}px`) : fi.style.removeProperty("bottom"), `-${OI / 2}px` != null ? fi.style.setProperty("right", `-${OI / 2}px`) : fi.style.removeProperty("right"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "11"), fi;
                                                      })()];
                                                    }
                                                  }), (() => {
                                                    var fi = _me();
                                                    return fi.addEventListener("mousedown", cn => ta("w", cn)), `${n4}px` != null ? fi.style.setProperty("width", `${n4}px`) : fi.style.removeProperty("width"), lhe != null ? fi.style.setProperty("background", lhe) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "ew-resize"), fi.style.setProperty("top", "0px"), fi.style.setProperty("bottom", "0px"), `-${n4 / 2}px` != null ? fi.style.setProperty("left", `-${n4 / 2}px`) : fi.style.removeProperty("left"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "10"), fi;
                                                  })(), (() => {
                                                    var fi = _me();
                                                    return fi.addEventListener("mousedown", cn => ta("e", cn)), `${n4}px` != null ? fi.style.setProperty("width", `${n4}px`) : fi.style.removeProperty("width"), lhe != null ? fi.style.setProperty("background", lhe) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "ew-resize"), fi.style.setProperty("top", "0px"), fi.style.setProperty("bottom", "0px"), `-${n4 / 2}px` != null ? fi.style.setProperty("right", `-${n4 / 2}px`) : fi.style.removeProperty("right"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "10"), fi;
                                                  })()];
                                                }
                                              });
                                            }
                                          });
                                        }
                                      }), _e(Dt, {
                                        get when() {
                                          return Wr(() => !!M())() && !Ns()?.isArchived;
                                        },
                                        get children() {
                                          return _e(FDS, {
                                            get bcId() {
                                              return M();
                                            },
                                            isAttached: va,
                                            isPaused: Hl,
                                            composerStatus: go,
                                            get modelDetails() {
                                              return tW();
                                            },
                                            setModelDetails: Zv,
                                            forceTextTrigger: Vu,
                                            onReconnect: () => Ic(!0),
                                            onFollowupAcceptedWhilePaused: () => au(M(), !1),
                                            onTogglePause: () => {
                                              const fi = M();
                                              if (!fi) {
                                                i.composerLogService.error("[background composer] No bcId available");
                                                return;
                                              }
                                              const cn = ml(fi);
                                              (async () => {
                                                try {
                                                  if (go() == yo.CREATING) {
                                                    i.backgroundComposerService.archiveBackgroundComposer(fi);
                                                    return;
                                                  }
                                                  const Xi = await i.aiService.backgroundComposerClient();
                                                  cn ? (await Xi.resumeBackgroundComposer({
                                                    bcId: fi
                                                  }), au(fi, !1)) : (await Xi.pauseBackgroundComposer({
                                                    bcId: fi
                                                  }), au(fi, !0), i.backgroundComposerEventService.fireDidRequestPause({
                                                    bcId: fi
                                                  }));
                                                } catch (Xi) {
                                                  i.composerLogService.error("[background composer] Failed to toggle pause:", Xi), i.notificationService.error(`Failed to ${cn ? "resume" : "pause"} background composer: ${Xi.message}`);
                                                }
                                              })();
                                            },
                                            get style() {
                                              return {
                                                "max-width": Mh(),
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
                                  }), null), Fe(er, _e(Dt, {
                                    get when() {
                                      return Wr(() => !cr() && !Xt())() && !M();
                                    },
                                    get children() {
                                      var fi = _me();
                                      return Fe(fi, _e(Dt, {
                                        get when() {
                                          return fe();
                                        },
                                        get children() {
                                          return _e(Od, {
                                            variant: "text",
                                            class: "composer-tab-to-plan",
                                            onClick: () => {
                                              i.analyticsService.trackEvent("composer.review_cta_click"), Rjn(i), iAt(i, {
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
                                              return zLS();
                                            }
                                          });
                                        }
                                      })), Dn(cn => Oa(fi, {
                                        display: "flex",
                                        "align-items": "center",
                                        "justify-content": "space-between",
                                        padding: "8px 12px 4px 16px",
                                        "min-height": "30px",
                                        "flex-wrap": "wrap",
                                        "box-sizing": "border-box",
                                        "max-width": Mh(),
                                        width: "100%",
                                        "margin-left": "auto",
                                        "margin-right": "auto",
                                        ...(Bt() ? {} : {
                                          "padding-top": "0px"
                                        }),
                                        "margin-bottom": "16px"
                                      }, cn)), fi;
                                    }
                                  }), null), Fe(er, _e(Dt, {
                                    get when() {
                                      return !_r();
                                    },
                                    get children() {
                                      return _e(iWy, {
                                        get autoBucketModels() {
                                          return G();
                                        },
                                        get autoModelSelectedDisplayMessage() {
                                          return H();
                                        },
                                        get displayMessage() {
                                          return F();
                                        },
                                        get displayMode() {
                                          return q();
                                        },
                                        composerDataHandle: h,
                                        get namedModelSelectedDisplayMessage() {
                                          return B();
                                        },
                                        get planUsage() {
                                          return L();
                                        },
                                        get spendLimitUsage() {
                                          return O();
                                        },
                                        get style() {
                                          return Wr(() => !Xt())() ? Wr(() => !!sh())() ? {
                                            "max-width": Mh(),
                                            "margin-right": "auto",
                                            "margin-left": "auto"
                                          } : {
                                            display: "flex",
                                            "flex-direction": "column",
                                            flex: 1,
                                            "justify-content": "end"
                                          } : {
                                            "max-width": Mh(),
                                            "margin-right": "auto",
                                            "margin-left": "auto"
                                          };
                                        },
                                        get usageDisplayEnabled() {
                                          return j();
                                        }
                                      });
                                    }
                                  }), null), Dn(fi => {
                                    var cn = {
                                        "box-sizing": "border-box",
                                        outline: "none",
                                        display: "flex",
                                        "flex-direction": "column",
                                        "--conversation-editor-message-top-inset": "10px",
                                        ...e.style,
                                        ...(_r() ? {} : {
                                          "--composer-pane-background": "var(--vscode-editor-background)"
                                        }),
                                        background: _r() ? "transparent" : "var(--composer-pane-background)",
                                        ...(cr() ? {
                                          position: "fixed",
                                          ...(Vo() ? {
                                            bottom: `${z.innerHeight - Vo().y}px`,
                                            left: `${Vo().x}px`
                                          } : {
                                            bottom: "20px",
                                            left: "50%",
                                            transform: "translateX(-50%)"
                                          }),
                                          width: `${Gi().width}px`,
                                          height: or(),
                                          "min-width": `${nLn}px`,
                                          "min-height": $n(),
                                          "max-width": `${Y$i}px`,
                                          "max-height": `${X$i}px`,
                                          "z-index": "2548",
                                          "justify-content": "flex-end",
                                          cursor: An(),
                                          transition: si() || qo() ? "none" : ZLS
                                        } : {
                                          width: "100%",
                                          height: "100%",
                                          overflow: "hidden",
                                          position: "relative",
                                          ...(_r() ? {
                                            "max-width": "none",
                                            margin: "0"
                                          } : {}),
                                          ...(sh() ? {
                                            "justify-content": "center"
                                          } : {})
                                        })
                                      },
                                      Xi = b(),
                                      Yi = e.location,
                                      vs = vi(),
                                      qc = ROe(p())?.targetId,
                                      ca = "composer-bar editor" + (Bt() ? " empty" : "");
                                    return fi.e = Oa(er, cn, fi.e), Xi !== fi.t && Bs(er, "data-composer-id", fi.t = Xi), Yi !== fi.a && Bs(er, "data-composer-location", fi.a = Yi), vs !== fi.o && Bs(er, "data-composer-status", fi.o = vs), qc !== fi.i && Bs(er, "data-editing-queue-item-id", fi.i = qc), ca !== fi.n && Ki(er, fi.n = ca), fi;
                                  }, {
                                    e: void 0,
                                    t: void 0,
                                    a: void 0,
                                    o: void 0,
                                    i: void 0,
                                    n: void 0
                                  }), er