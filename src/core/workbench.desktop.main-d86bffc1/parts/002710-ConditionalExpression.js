typeof po == "function" ? ou(po, er) : ln = er, Fe(er, _e(Dt, {
                                    get when() {
                                      return e.mountFindWidget !== !1;
                                    },
                                    get children() {
                                      return _e(uLS, {
                                        composerId: b,
                                        containerRef: () => ln
                                      });
                                    }
                                  }), null), Fe(er, _e(Dt, {
                                    get when() {
                                      return Wr(() => !!Xt())() && cr();
                                    },
                                    get children() {
                                      return [(() => {
                                        var fi = _me();
                                        return fi.addEventListener("mousedown", cn => ta("nw", cn)), `${OI}px` != null ? fi.style.setProperty("height", `${OI}px`) : fi.style.removeProperty("height"), `${OI}px` != null ? fi.style.setProperty("width", `${OI}px`) : fi.style.removeProperty("width"), i8e != null ? fi.style.setProperty("background", i8e) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "nwse-resize"), `-${OI / 2}px` != null ? fi.style.setProperty("top", `-${OI / 2}px`) : fi.style.removeProperty("top"), `${tLe - OI / 2}px` != null ? fi.style.setProperty("left", `${tLe - OI / 2}px`) : fi.style.removeProperty("left"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "11"), fi;
                                      })(), (() => {
                                        var fi = _me();
                                        return fi.addEventListener("mousedown", cn => ta("ne", cn)), `${OI}px` != null ? fi.style.setProperty("height", `${OI}px`) : fi.style.removeProperty("height"), `${OI}px` != null ? fi.style.setProperty("width", `${OI}px`) : fi.style.removeProperty("width"), i8e != null ? fi.style.setProperty("background", i8e) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "nesw-resize"), `-${OI / 2}px` != null ? fi.style.setProperty("top", `-${OI / 2}px`) : fi.style.removeProperty("top"), `${tLe - OI / 2}px` != null ? fi.style.setProperty("right", `${tLe - OI / 2}px`) : fi.style.removeProperty("right"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "11"), fi;
                                      })(), (() => {
                                        var fi = _me();
                                        return fi.addEventListener("mousedown", cn => ta("n", cn)), `${n4}px` != null ? fi.style.setProperty("height", `${n4}px`) : fi.style.removeProperty("height"), lhe != null ? fi.style.setProperty("background", lhe) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "ns-resize"), `-${n4 / 2}px` != null ? fi.style.setProperty("top", `-${n4 / 2}px`) : fi.style.removeProperty("top"), fi.style.setProperty("left", "0px"), fi.style.setProperty("right", "0px"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "10"), fi;
                                      })(), (() => {
                                        var fi = _me();
                                        return fi.addEventListener("mousedown", cn => ta("w", cn)), `${n4 + tLe}px` != null ? fi.style.setProperty("width", `${n4 + tLe}px`) : fi.style.removeProperty("width"), lhe != null ? fi.style.setProperty("background", lhe) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "ew-resize"), fi.style.setProperty("top", "0px"), fi.style.setProperty("left", "0px"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "10"), Dn(cn => (cn = `${Jn().height + 10}px`) != null ? fi.style.setProperty("bottom", cn) : fi.style.removeProperty("bottom")), fi;
                                      })(), (() => {
                                        var fi = _me();
                                        return fi.addEventListener("mousedown", cn => ta("e", cn)), `${n4 + tLe}px` != null ? fi.style.setProperty("width", `${n4 + tLe}px`) : fi.style.removeProperty("width"), lhe != null ? fi.style.setProperty("background", lhe) : fi.style.removeProperty("background"), fi.style.setProperty("cursor", "ew-resize"), fi.style.setProperty("top", "0px"), fi.style.setProperty("right", "0px"), fi.style.setProperty("position", "absolute"), fi.style.setProperty("z-index", "10"), Dn(cn => (cn = `${Jn().height + 10}px`) != null ? fi.style.setProperty("bottom", cn) : fi.style.removeProperty("bottom")), fi;
                                      })()];
                                    }
                                  }), null), Fe(er, _e(Dt, {
                                    get when() {
                                      return Wr(() => !!(c() && !s() && !Bt() && Gg() && !e.hideHeader))() && b();
                                    },
                                    get children() {
                                      var fi = OLS();
                                      return fi.style.setProperty("width", "100%"), fi.style.setProperty("max-width", "none"), fi.style.setProperty("margin", "0"), fi.style.setProperty("overflow", "hidden"), fi.style.setProperty("display", "flex"), fi.style.setProperty("align-items", "center"), fi.style.setProperty("padding", "0 8px"), fi.style.setProperty("box-sizing", "border-box"), Fe(fi, _e(mpa, {
                                        get currentComposerId() {
                                          return b();
                                        },
                                        get shouldAttach() {
                                          return Gg();
                                        },
                                        onReadyChange: Xo
                                      })), Dn(() => fi.classList.toggle("inline-agent-tabs-container--visible", !!(Br() && Gg()))), fi;
                                    }
                                  }), null), Fe(er, _e(Dt, {
                                    get when() {
                                      return Xt() || M();
                                    },
                                    get children() {
                                      var fi = ULS(),
                                        cn = fi.firstChild;
                                      fi.addEventListener("mousedown", Yi => {
                                        Yi.stopImmediatePropagation();
                                      });
                                      var Xi = an;
                                      return typeof Xi == "function" ? ou(Xi, fi) : an = fi, Fe(fi, _e(Dt, {
                                        get when() {
                                          return mO();
                                        },
                                        get children() {
                                          var Yi = FLS(),
                                            vs = Yi.firstChild,
                                            qc = vs.nextSibling;
                                          return Fe(vs, _e(kmm, {
                                            get title() {
                                              return p().name;
                                            },
                                            fallback: "New Agent",
                                            get hasWorktree() {
                                              return !!p().gitWorktree;
                                            },
                                            get projectName() {
                                              return gO();
                                            },
                                            onProjectClick: CP,
                                            get isSpec() {
                                              return p().isSpec;
                                            },
                                            get isBackgroundMode() {
                                              return le();
                                            }
                                          })), Fe(qc, _e(bv, {
                                            get codicon() {
                                              return Oe.ellipsisTwo;
                                            },
                                            iconClass: "!text-[14px]",
                                            onClick: ca => {
                                              ca.stopPropagation(), ca.preventDefault(), i.contextMenuService.showContextMenu({
                                                getAnchor: () => ca.currentTarget,
                                                getActions: ad,
                                                contextKeyService: i.contextKeyService,
                                                domForShadowRoot: _C().body
                                              });
                                            },
                                            hintText: "More actions"
                                          })), Dn(ca => (ca = Mh()) != null ? Yi.style.setProperty("max-width", ca) : Yi.style.removeProperty("max-width")), Yi;
                                        }
                                      }), cn), Fe(fi, _e(vLS, {
                                        composerId: b,
                                        currentComposer: p,
                                        isStandaloneComposer: _r,
                                        selectedConversationComposerId: w,
                                        setSelectedConversationComposerId: E,
                                        updateCurrentComposer: g,
                                        sharedBorder: Ti
                                      }), cn), Fe(fi, _e(Dt, {
                                        get when() {
                                          return ck();
                                        },
                                        get children() {
                                          return _e(Dt, {
                                            get when() {
                                              return Wr(() => !!le())() && M();
                                            },
                                            get fallback() {
                                              return _e(LLS, {
                                                get composerDataHandle() {
                                                  return x() ?? h();
                                                },
                                                get composerHeader() {
                                                  return e.composerHeader;
                                                },
                                                get hideTitleContainer() {
                                                  return sk();
                                                },
                                                get hideMainRow() {
                                                  return ex();
                                                },
                                                get titleOverride() {
                                                  return as();
                                                },
                                                get titleVariant() {
                                                  return Kl();
                                                }
                                              });
                                            },
                                            get children() {
                                              return _e(yPS, {
                                                get bcId() {
                                                  return M();
                                                },
                                                get foregroundComposerHandle() {
                                                  return A();
                                                },
                                                bgModelDetails: tW,
                                                get hideTitleContainer() {
                                                  return sk();
                                                },
                                                hideMainRow: !1,
                                                get titleOverride() {
                                                  return as();
                                                },
                                                get titleVariant() {
                                                  return Kl();
                                                }
                                              });
                                            }
                                          });
                                        }
                                      }), cn), Fe(fi, _e(Dt, {
                                        get when() {
                                          return cr();
                                        },
                                        get children() {
                                          var Yi = BLS(),
                                            vs = Yi.firstChild,
                                            qc = vs.firstChild,
                                            ca = vs.nextSibling;
                                          return Yi.addEventListener("mousedown", Ma => {
                                            ji(Ma);
                                          }), Yi.addEventListener("mouseup", () => {
                                            si() || qo() || es(Ma => !Ma);
                                          }), Yi.style.setProperty("padding", "2px 8px"), Yi.style.setProperty("padding-right", "4px"), Yi.style.setProperty("display", "flex"), Yi.style.setProperty("justify-content", "space-between"), Yi.style.setProperty("align-items", "center"), vs.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), vs.style.setProperty("font-size", "12px"), vs.style.setProperty("display", "flex"), vs.style.setProperty("align-items", "center"), vs.style.setProperty("gap", "4px"), Fe(vs, _e(R7y, {
                                            get status() {
                                              return vi();
                                            },
                                            size: "small",
                                            get style() {
                                              return {
                                                opacity: Ra() ? 1 : 0,
                                                transition: "opacity 0.2s"
                                              };
                                            }
                                          }), null), ca.style.setProperty("display", "flex"), ca.style.setProperty("align-items", "center"), ca.style.setProperty("gap", "4px"), Fe(ca, _e(Dt, {
                                            get when() {
                                              return go() === yo.CREATING || go() === yo.RUNNING;
                                            },
                                            get children() {
                                              return _e(Od, {
                                                variant: "text",
                                                hintText: "Cancel Cloud Agent",
                                                onClick: Ma => {
                                                  Ma.stopPropagation(), Ma.preventDefault();
                                                  const Yl = M();
                                                  Yl && i.backgroundComposerService.archiveBackgroundComposer(Yl);
                                                },
                                                children: "Cancel"
                                              });
                                            }
                                          }), null), Fe(ca, _e(BKp, {
                                            get composerId() {
                                              return h().data.composerId;
                                            },
                                            setPosition: li,
                                            setShouldCollapseMessages: es
                                          }), null), Dn(Ma => (Ma = Ra() ? "none" : Ti()) != null ? Yi.style.setProperty("border-bottom", Ma) : Yi.style.removeProperty("border-bottom")), Yi;
                                        }
                                      }), cn), Fe(cn, _e(XT, {
                                        get children() {
                                          return [_e(Gd, {
                                            get when() {
                                              return Wr(() => p().isSpec === !0)() && p().plan;
                                            },
                                            children: Yi => _e(jMS, {
                                              plan: Yi,
                                              composerDataHandle: h
                                            })
                                          }), _e(Gd, {
                                            when: !0,
                                            get children() {
                                              return _e(mMS, {
                                                get enableStickyHumanMessages() {
                                                  return e.enableStickyHumanMessages ?? !0;
                                                },
                                                disableAutoScrollToBottom: !1,
                                                get isSubagent() {
                                                  return J_();
                                                },
                                                composerDataHandle: () => x() ?? h(),
                                                identityScope: "ambient-agent",
                                                hideHints: !1,
                                                get isInputFocused() {
                                                  return Y();
                                                },
                                                get location() {
                                                  return e.location;
                                                },
                                                get resolvedBcId() {
                                                  return M();
                                                },
                                                get stableConversationId() {
                                                  return e.agentReference?.stableId;
                                                },
                                                get reportInitialVisibleContentReady() {
                                                  return e.reportInitialVisibleContentReady;
                                                },
                                                get reportVisibleContentDisturbance() {
                                                  return e.reportVisibleContentDisturbance;
                                                },
                                                get scrollRestoreStore() {
                                                  return e.scrollRestoreStore;
                                                },
                                                get backgroundComposerData() {
                                                  return Ns();
                                                },
                                                get aiMessageStyle() {
                                                  return cr() ? {
                                                    "padding-left": "12px",
                                                    "padding-right": "12px"
                                                  } : void 0;
                                                },
                                                get humanMessageStyle() {
                                                  return cr() ? {
                                                    "padding-left": "8px",
                                                    "padding-right": "8px"
                                                  } : void 0;
                                                },
                                                get statusContainerStyle() {
                                                  return cr() ? {
                                                    "padding-left": "14px",
                                                    "padding-right": "14px",
                                                    "padding-bottom": "14px"
                                                  } : void 0;
                                                },
                                                setLastHumanBubbleId: Dp,
                                                setLastAiBubbleId: uf,
                                                get onScrollStateChange() {
                                                  return e.scrolledToBottomChanged;
                                                },
                                                get setStandaloneSidecarContainer() {
                                                  return e.setStandaloneSidecarContainer;
                                                },
                                                get setConversationNavigationHandle() {
                                                  return e.setConversationNavigationHandle;
                                                }
                                              });
                                            }
                                          })];
                                        }
                                      })), Dn(Yi => {
                                        var vs = {
                                            display: "flex",
                                            "flex-direction": "column",
                                            ...(Ra() ? {} : {
                                              flex: 1,
                                              "min-height": "0px"
                                            }),
                                            ...(cr() ? {
                                              margin: `0px ${tLe}px`,
                                              "box-sizing": "border-box",
                                              border: Ti(),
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
                                              background: _r() ? "transparent" : bt()
                                            })
                                          },
                                          qc = "conversations" + (na() ? " run-command-review-active" : "") + (mO() ? " has-sticky-title" : ""),
                                          ca = {
                                            position: "relative",
                                            overflow: "hidden",
                                            ...(Ra() ? {
                                              display: "none",
                                              "pointer-events": "none"
                                            } : {
                                              flex: 1
                                            })
                                          };
                                        return Yi.e = Oa(fi, vs, Yi.e), qc !== Yi.t && Ki(fi, Yi.t = qc), Yi.a = Oa(cn, ca, Yi.a), Yi;
                                      }, {
                                        e: void 0,
                                        t: void 0,
                                        a: void 0
                                      }), fi;
                                    }
                                  }), null), Fe(er, _e(Dt, {
                                    get when() {
                                      return Wr(() => !!(c() && !s() && Bt() && Gg() && !e.hideHeader))() && b();
                                    },
                                    get children() {
                                      var fi = $LS();
                                      return Fe(fi, _e(mpa, {
                                        get currentComposerId() {
                                          return b();
                                        },
                                        get shouldAttach() {
                                          return Gg();
                                        },
                                        onReadyChange: Hn
                                      })), Dn(cn => {
                                        var Xi = !!(ir() && Gg()),
                                          Yi = {
                                            width: "100%",
                                            "max-width": "none",
                                            margin: "0",
                                            overflow: "hidden",
                                            display: "flex",
                                            "align-items": "center",
                                            padding: "0 8px",
                                            "box-sizing": "border-box",
                                            ...(sh() ? {
                                              position: "absolute",
                                              top: "0",
                                              left: "0",
                                              right: "0"
                                            } : {})
                                          };
                                        return Xi !== cn.e && fi.classList.toggle("inline-agent-tabs-empty-chat-container--visible", cn.e = Xi), cn.t = Oa(fi, Yi, cn.t), cn;
                                      }, {
                                        e: void 0,
                                        t: void 0
                                      }), fi;
                                    }
                                  }), null), Fe(er, _e(Dt, {
                                    get when() {
                                      return wa();
                                    },
                                    get children() {
                                      var fi = qLS();
                                      return Fe(fi, _e(Dt, {
                                        get when() {
                                          return Wr(() => !Wv())() && tD() !== void 0;
                                        },
                                        get children() {
                                          var cn = HLS(),
                                            Xi = cn.firstChild,
                                            Yi = Xi.nextSibling,
                                            vs = Yi.firstChild,
                                            qc = vs.nextSibling,
                                            ca = Yi.nextSibling,
                                            Ma = ca.firstChild,
                                            Yl = Ma.nextSibling;
                                          return Fe(vs, () => vg().title), Fe(qc, () => vg().subtitle), Ma.addEventListener("click", hO), Yl.addEventListener("click", () => {
                                            i.analyticsService.trackEvent("composer.cloud_handoff.ui_opened", {
                                              composerId: b() ?? void 0,
                                              source: "auto_card",
                                              trigger: H1()
                                            }), dO();
                                          }), cn;
                                        }
                                      }), null), Fe(fi, _e(Dt, {
                                        get when() {
                                          return Wv() || OS() || yE() !== void 0;
                                        },
                                        get children() {
                                          var cn = VLS(),
                                            Xi = cn.firstChild,
                                            Yi = Xi.firstChild,
                                            vs = Yi.nextSibling,
                                            qc = Xi.nextSibling,
                                            ca = qc.nextSibling,
                                            Ma = ca.firstChild;
                                          return vs.addEventListener("click", hO), Fe(cn, _e(Dt, {
                                            get when() {
                                              return kt();
                                            },
                                            get children() {
                                              var Yl = WLS();
                                              return Fe(Yl, () => {
                                                const Ep = kt();
                                                return _e(aDS, {
                                                  get gitState() {
                                                    return Ep.backgroundComposerState.gitState();
                                                  },
                                                  onGitStateChange: lm => Ep.backgroundComposerSetters.setGitState(lm),
                                                  get isBranchLoading() {
                                                    return Ep.backgroundComposerState.isBranchLoading();
                                                  },
                                                  onPickerClose: () => {
                                                    y().focus();
                                                  }
                                                });
                                              }), Yl;
                                            }
                                          }), ca), Fe(cn, _e(Dt, {
                                            get when() {
                                              return OS();
                                            },
                                            get children() {
                                              return GLS();
                                            }
                                          }), ca), Fe(cn, _e(Dt, {
                                            get when() {
                                              return yE();
                                            },
                                            get children() {
                                              var Yl = jLS();
                                              return Fe(Yl, yE), Yl;
                                            }
                                          }), ca), Ma.addEventListener("click", () => void iD()), Fe(Ma, () => OS() ? "Transferring\u2026" : "Confirm & Move to Cloud"), Dn(Yl => {
                                            var Ep = OS(),
                                              lm = OS();
                                            return Ep !== Yl.e && (vs.disabled = Yl.e = Ep), lm !== Yl.t && (Ma.disabled = Yl.t = lm), Yl;
                                          }, {
                                            e: void 0,
                                            t: void 0
                                          }), cn;
                                        }
                                      }), null), Dn(() => fi.classList.toggle("composer-cloud-transfer-wrapper--toolbar-visible", !!VB())), fi;
                                    }
                                  }), null)