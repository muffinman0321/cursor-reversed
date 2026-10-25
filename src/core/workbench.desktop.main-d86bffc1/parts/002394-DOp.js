function DOp(e) {
  const t = xr(),
    n = He(() => e.collapsedLines ?? 12),
    i = He(() => e.expandedLines ?? 24),
    r = Ug();
  r.set(qYo, !0), r.set(zYo, !1), r.set(KYo, 0);
  const s = $a(r, qYo),
    o = $a(r, zYo),
    a = $a(r, KYo),
    c = p => r.set(qYo, p),
    l = p => r.set(x3b, p),
    u = YYe(() => (() => {
      var p = T3b();
      return p.style.setProperty("width", "100%"), p.style.setProperty("height", "100%"), p.style.setProperty("box-sizing", "border-box"), p;
    })())(),
    h = t.instantiationService.createInstance(Kpe, u, Kpe.getEditorOptions(t.configurationService), {});
  return sn(() => {
    if (e.content.case === "model") {
      h.setModel(e.content.model), l({
        lineCount: e.content.model.getLineCount(),
        largeTextLimit: i()
      });
      return;
    } else if (e.content.case === "file") {
      const y = yr(() => i());
      let w = !1;
      const E = t.textModelService.createModelReference(e.content.uri);
      E.then(x => {
        w || (h.setModel(x.object.textEditorModel), l({
          lineCount: x.object.textEditorModel.getLineCount(),
          largeTextLimit: y
        }));
      }), Rn(() => {
        w = !0, E.then(x => {
          x.dispose();
        });
      });
      return;
    }
    const p = t.languageService.createByFilepathOrFirstLine(e.content.uri, e.content.value.split(`
`)[0]);
    function g() {
      let y = "abcdefghijklmnopqrstuvwxyz",
        w = "";
      for (let E = 0; E < 10; E++) w += y.charAt(Math.floor(Math.random() * y.length));
      return w;
    }
    let f = Ae.parse(`aichat-code-block-anysphere://${g()}`);
    const v = e.content.value.split(`
`).slice(1, -1);
    l({
      lineCount: v.length,
      largeTextLimit: i()
    });
    const b = t.modelService.createModel(v.join(`
`), p, f, !1, !0, !0);
    h.setModel(b), Rn(() => {
      b.dispose();
    });
  }), sn(() => {
    s() ? o() && (h.updateOptions({
      scrollbar: {
        vertical: "hidden",
        verticalScrollbarSize: 0,
        horizontal: "hidden",
        handleMouseWheel: !1,
        alwaysConsumeMouseWheel: !1,
        horizontalScrollbarSize: 0
      }
    }), h.setScrollTop(0), h.setScrollLeft(0)) : h.updateOptions({
      scrollbar: {
        vertical: "auto",
        verticalScrollbarSize: 10,
        horizontal: "auto",
        handleMouseWheel: !0,
        alwaysConsumeMouseWheel: !0,
        horizontalScrollbarSize: 10
      }
    });
  }), Rn(() => {
    h.dispose(), u.remove();
  }), (() => {
    var p = I3b(),
      g = p.firstChild,
      f = g.firstChild;
    return p.style.setProperty("margin-bottom", "0.5rem"), f.style.setProperty("white-space", "pre"), f.style.setProperty("padding", "0.75rem"), Fe(f, u, null), Fe(f, _e(Dt, {
      get when() {
        return o();
      },
      get children() {
        var v = E3b();
        return v.addEventListener("click", () => {
          c(!s());
        }), Fe(v, _e(XT, {
          get children() {
            return [_e(Gd, {
              get when() {
                return s();
              },
              get children() {
                var b = MOp();
                return Dn(() => Ki(b, Ft.asClassName(Oe.chevronDown))), b;
              }
            }), _e(Gd, {
              get when() {
                return !s();
              },
              get children() {
                var b = MOp();
                return Dn(() => Ki(b, Ft.asClassName(Oe.chevronUp))), b;
              }
            })];
          }
        })), v;
      }
    }), null), Dn(v => {
      var b = {
          position: "relative",
          border: "1px solid var(--vscode-editorWidget-border)",
          overflow: "hidden",
          ...e.style
        },
        y = o() ? s() ? `${19 * n()}px` : `${19 * i()}px` : `${19 * a() + 10}px`,
        w = o() ? "1.5rem" : "0rem";
      return v.e = Oa(g, b, v.e), y !== v.t && ((v.t = y) != null ? f.style.setProperty("height", y) : f.style.removeProperty("height")), w !== v.a && ((v.a = w) != null ? f.style.setProperty("padding-bottom", w) : f.style.removeProperty("padding-bottom")), v;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), p;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Hf(), Ar(), Si(), s8n(), I(), Rb(), kB();
function A3b({
  position: e = Al.ABOVE
} = {}) {
  const {
    showHover: t,
    hideHover: n
  } = SB(300);
  return {
    showHover: (r, s) => {
      t({
        target: r.currentTarget,
        appearance: {
          compact: !0,
          showPointer: !0,
          skipFadeInAnimation: !0
        },
        content: s,
        position: {
          hoverPosition: e
        },
        additionalClasses: ["chat-hover-tooltip"]
      });
    },
    hideHover: n
  };
}
var VHn = Et("<span>"),
  R3b = Et("<div class=ya-solid-dropdown tabindex=-1><button>"),
  M3b = Et("<li><div><span>"),
  qHn = To(null),
  D3b = e => {
    const t = Ug(),
      [n, i] = $t(t.get(qHn));
    Rn(t.sub(qHn, () => i(t.get(qHn))));
    const r = v => t.set(qHn, v),
      s = () => t.set(qHn, null);
    let o;
    const a = v => {
        r(v), e.onOpen?.();
      },
      c = () => {
        s(), e.onClose?.();
      },
      [, l] = $t(0);
    sn(() => {
      l(e.forceRerender ?? 0), c();
    });
    const {
        showHover: u,
        hideHover: h
      } = A3b(),
      p = v => {
        e.onSelect(v), c();
      },
      g = He(() => [Wr(() => Wr(() => !!e.useLabel)() ? e.items.find(v => v.id === e.value)?.label : e.value ?? e.origLabel), Wr(() => e.labelRightContent)]),
      f = "ya-solid-dropdown-button-" + Math.random().toString(36).substring(2, 15);
    return (() => {
      var v = R3b(),
        b = v.firstChild,
        y = o;
      return typeof y == "function" ? ou(y, v) : o = v, Boe(b, Fk(() => e.buttonHint ? {
        onMouseEnter: w => u(w, e.buttonHint),
        onMouseLeave: h
      } : {}, {
        id: f,
        onClick: w => {
          if (e.cannotToggle === !0) return;
          if (n()) {
            c();
            return;
          }
          const E = w.currentTarget.getBoundingClientRect(),
            x = e.isRelative === void 0 ? !0 : e.isRelative;
          w.stopImmediatePropagation(), a(x ? {
            x: e.anchor === "top-right" ? E.width : 0,
            y: E.height + 5
          } : {
            x: E.left + (e.anchor === "top-right" ? E.width : 0),
            y: E.bottom + 5
          });
        },
        get class() {
          return "input-box-button " + (e.class ?? "");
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
            cursor: e.cannotToggle === !0 ? "default" : "pointer",
            ...e.buttonStyle
          };
        },
        tabIndex: -1
      }), !1, !0), Fe(b, _e(Dt, {
        get when() {
          return e.chevronRight === !0;
        },
        get children() {
          var w = VHn();
          return Fe(w, g), Dn(E => Oa(w, e.labelStyle, E)), w;
        }
      }), null), Fe(b, _e(Dt, {
        get when() {
          return e.cannotToggle !== !0;
        },
        get children() {
          var w = VHn();
          return Dn(E => {
            var x = {
                "font-size": "10px",
                "padding-left": "0px",
                ...e.labelStyle
              },
              A = n() ? Ft.asClassName(e.reverseChevron ? Oe.chevronDown : Oe.chevronUp) : Ft.asClassName(e.reverseChevron ? Oe.chevronUp : Oe.chevronDown);
            return E.e = Oa(w, x, E.e), A !== E.t && Ki(w, E.t = A), E;
          }, {
            e: void 0,
            t: void 0
          }), w;
        }
      }), null), Fe(b, _e(Dt, {
        get when() {
          return e.chevronRight !== !0;
        },
        get children() {
          var w = VHn();
          return Fe(w, g), Dn(E => Oa(w, e.labelStyle, E)), w;
        }
      }), null), Fe(v, _e(Dt, {
        get when() {
          return n();
        },
        children: w => {
          const E = He(() => e.isRelative === void 0 ? !0 : e.isRelative);
          return _e(r8n, {
            get shouldMountInPortal() {
              return !E();
            },
            get isRelative() {
              return E();
            },
            nonBlockingDirection: "vertical",
            nonBlockingRoot: `#${f}`,
            get anchor() {
              return e.anchor;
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
              return w();
            },
            close: c,
            get children() {
              return [_e(Nm, {
                get each() {
                  return e.items;
                },
                children: x => {
                  const A = () => x.id === e.value;
                  return (() => {
                    var M = M3b(),
                      D = M.firstChild,
                      L = D.firstChild;
                    return M.addEventListener("click", O => {
                      O.stopImmediatePropagation(), p(x.id);
                    }), D.style.setProperty("display", "flex"), D.style.setProperty("flex-direction", "column"), D.style.setProperty("align-items", "flex-start"), Fe(L, () => x.label), Fe(D, _e(Dt, {
                      get when() {
                        return x.description;
                      },
                      get children() {
                        var O = VHn();
                        return O.style.setProperty("font-size", "9px"), O.style.setProperty("opacity", "0.7"), O.style.setProperty("max-width", "160px"), O.style.setProperty("line-height", "12px"), Fe(O, () => x.description), O;
                      }
                    }), null), Fe(M, _e(Dt, {
                      get when() {
                        return A();
                      },
                      get children() {
                        var O = VHn();
                        return O.style.setProperty("font-size", "10px"), O.style.setProperty("color", "var(--vscode-list-activeSelectionForeground)"), O.style.setProperty("margin-left", "auto"), Dn(() => Ki(O, Ft.asClassName(Oe.check))), O;
                      }
                    }), null), Dn(O => {
                      var F = {
                          ...e.liStyles,
                          "background-color": A() ? "var(--vscode-list-activeSelectionBackground)" : void 0,
                          color: A() ? "var(--vscode-list-activeSelectionForeground)" : void 0,
                          display: "flex",
                          "align-items": "center",
                          gap: "4px",
                          padding: x.description ? "2px 6px 5px 6px" : "1px 4px",
                          "border-radius": "2px"
                        },
                        H = x.description ? "12px" : "10px",
                        B = x.description ? "18px" : void 0;
                      return O.e = Oa(M, F, O.e), H !== O.t && ((O.t = H) != null ? L.style.setProperty("font-size", H) : L.style.removeProperty("font-size")), B !== O.a && ((O.a = B) != null ? L.style.setProperty("line-height", B) : L.style.removeProperty("line-height")), O;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0
                    }), M;
                  })();
                }
              }), _e(Dt, {
                get when() {
                  return e.belowListComponent;
                },
                get children() {
                  return e.belowListComponent;
                }
              })];
            }
          });
        }
      }), null), Dn(w => Oa(v, {
        outline: "none",
        ...e.containerStyle
      }, w)), v;
    })();
  };
SH();
var qQt = Et("<div>"),
  P3b = Et("<div class=context-file-mode-selector><div class=context-file-mode-selector-tooltip>Change mode"),
  L3b = Et("<div><div></div><div>"),
  N3b = Et("<div>todo: "),
  O3b = Et("<div><code>"),
  F3b = Et("<div>:<pre><code>"),
  B3b = Et("<div class=context-file-mode-selector-tooltip><span>View context"),
  U3b = Et('<div class="clickable context-view-context-button"><span>'),
  $3b = Et("<span>(hold <!>)"),
  POp = !0;
POp = !1;
function LOp(e) {
  const t = xr(),
    n = He(() => t.aiContextSessionService.getReactiveReadonlyContextSession(e.contextSessionUuid)),
    i = He(() => n()?.intents.filter(u => u.intent.type === LR.USER_ADDED) ?? []),
    r = He(() => i().filter(u => u.intent.intent.case === "codeSelection")),
    s = He(() => i().filter(u => u.intent.intent.case === "file")),
    o = He(() => i().filter(u => u.intent.intent.case === "cmdKDefinitions")),
    a = He(() => i().filter(u => u.intent.intent.case === "chatHistory")),
    c = He(() => ({
      class: "prompt-bar-selection-container",
      renderItemBorders: !0,
      stopRunning: () => e.setRunningSection?.(null),
      stopFocused: e.stopFocusedSection,
      containerRef: e.containerRef,
      collapseOthersOnAdd: !0,
      collapseByDefault: e.collapseByDefault ?? !1
    })),
    l = He(() => i().length > 0);
  return _e(Dt, {
    get when() {
      return !POp && n();
    },
    get fallback() {
      return (() => {
        var u = qQt();
        return u.style.setProperty("height", "4px"), u;
      })();
    },
    children: u => [_e(Dt, {
      get when() {
        return o().length > 0;
      },
      get children() {
        return _e(VQt, Fk({
          title: "Definitions",
          get each() {
            return o();
          },
          get isFocused() {
            return e.focusedSection === "ctx-definitions";
          },
          get isRunning() {
            return e.runningSection === "ctx-definitions";
          },
          type: "intent-definition",
          get show() {
            return o().length > 0;
          },
          startRunning: () => e.setRunningSection?.("ctx-definitions")
        }, c, {
          boxPropsFunc: h => ({
            title: "Nearby definitions",
            icon: Ft.asClassName(Oe.symbolTypeParameter),
            customToolbar: _e(Xfr, {
              intent: h,
              get contextSession() {
                return u();
              }
            }),
            onRemove: () => {
              t.aiContextSessionService.updateContextSession(u().uuid, {
                removedIntentUuids: [h.intent.uuid],
                upsertedIntents: [],
                rerankEndpoint: void 0
              });
            },
            alwaysShowToolbar: !0
          }),
          children: h => _e(q3b, {
            intent: h
          })
        }));
      }
    }), _e(Dt, {
      get when() {
        return a().length > 0;
      },
      get children() {
        return _e(VQt, Fk({
          title: "Chat history",
          get each() {
            return a();
          },
          get show() {
            return a().length > 0;
          },
          get isFocused() {
            return e.focusedSection === "ctx-chat-history";
          },
          get isRunning() {
            return e.runningSection === "ctx-chat-history";
          },
          startRunning: () => e.setRunningSection?.("ctx-chat-history"),
          type: "intent-chat-history"
        }, c, {
          boxPropsFunc: h => ({
            title: "Chat history",
            icon: Ft.asClassName(Oe.commentDiscussion),
            customToolbar: _e(Xfr, {
              intent: h,
              get contextSession() {
                return u();
              }
            }),
            onRemove: () => {
              t.aiContextSessionService.updateContextSession(u().uuid, {
                removedIntentUuids: [h.intent.uuid],
                upsertedIntents: [],
                rerankEndpoint: void 0
              });
            },
            alwaysShowToolbar: !0
          }),
          children: h => _e(j3b, {
            intent: h
          })
        }));
      }
    }), _e(Dt, {
      get when() {
        return r().length > 0;
      },
      get children() {
        return _e(VQt, Fk({
          title: "Code",
          get each() {
            return r();
          },
          get show() {
            return r().length > 0;
          },
          type: "intent-code",
          get isFocused() {
            return e.focusedSection === "ctx-code";
          },
          startRunning: () => e.setRunningSection?.("ctx-code"),
          get isRunning() {
            return e.runningSection === "ctx-code";
          }
        }, c, {
          boxPropsFunc: h => {
            const p = t.workspaceContextService.resolveRelativePath(h.intent.intent.value.relativeWorkspacePath),
              g = () => {
                t.openerService.open(p, {
                  openToSide: !1,
                  editorOptions: {
                    revealIfVisible: !0,
                    revealIfOpened: !0,
                    source: SR.USER
                  },
                  fromUserGesture: !0
                });
              };
            return {
              title: _o(p),
              icon: _e(Epe, {
                fileName: p,
                get workspaceContextService() {
                  return t.workspaceContextService;
                },
                get modelService() {
                  return t.modelService;
                },
                get languageService() {
                  return t.languageService;
                }
              }),
              subTitle: h.intent.intent.value.relativeWorkspacePath,
              onTitleClick: g,
              customToolbar: _e(Xfr, {
                intent: h,
                get contextSession() {
                  return u();
                }
              }),
              onRemove: () => {
                t.aiContextSessionService.updateContextSession(u().uuid, {
                  removedIntentUuids: [h.intent.uuid],
                  upsertedIntents: [],
                  rerankEndpoint: void 0
                });
              },
              alwaysShowToolbar: !0
            };
          },
          children: h => _e(G3b, {
            intent: h
          })
        }));
      }
    }), _e(Dt, {
      get when() {
        return s().length > 0;
      },
      get children() {
        return _e(VQt, Fk({
          title: "Files",
          get each() {
            return s();
          },
          get show() {
            return s().length > 0;
          },
          type: "intent-file"
        }, c, {
          get isFocused() {
            return e.focusedSection === "ctx-files";
          },
          startRunning: () => e.setRunningSection?.("ctx-files"),
          get isRunning() {
            return e.runningSection === "ctx-files";
          },
          onKeyboardDown: (h, p) => {
            if ((h.key === "m" || h.key === "/") && (h.ctrlKey || h.metaKey)) {
              h.preventDefault(), h.stopImmediatePropagation();
              const g = Object.keys(f8).map(y => parseInt(y)).filter(y => !isNaN(y)),
                f = p.intent.intent.value.mode,
                v = g.indexOf(f);
              if (v === -1) {
                console.warn("wot?");
                return;
              }
              const b = g[((h.shiftKey && h.key !== "/" ? v - 1 : v + 1) + g.length) % g.length];
              t.aiContextSessionService.updateContextSession(u().uuid, {
                removedIntentUuids: [],
                upsertedIntents: [{
                  uuid: p.intent.uuid,
                  type: p.intent.type,
                  intent: {
                    case: "file",
                    value: {
                      relativeWorkspacePath: p.intent.intent.value.relativeWorkspacePath,
                      mode: b
                    }
                  }
                }],
                rerankEndpoint: void 0
              });
            }
          },
          boxPropsFunc: (h, p, g) => {
            const f = t.workspaceContextService.resolveRelativePath(h.intent.intent.value.relativeWorkspacePath),
              v = () => {
                t.openerService.open(f, {
                  openToSide: !1,
                  editorOptions: {
                    revealIfVisible: !0,
                    revealIfOpened: !0,
                    source: SR.USER
                  },
                  fromUserGesture: !0
                });
              };
            return {
              title: _o(f),
              icon: _e(Epe, {
                fileName: f,
                get workspaceContextService() {
                  return t.workspaceContextService;
                },
                get modelService() {
                  return t.modelService;
                },
                get languageService() {
                  return t.languageService;
                }
              }),
              subTitle: h.intent.intent.value.relativeWorkspacePath,
              onTitleClick: v,
              customToolbar: g ? [] : [(() => {
                var b = P3b(),
                  y = b.firstChild;
                return b.addEventListener("click", w => {
                  w.stopPropagation();
                }), b.style.setProperty("position", "relative"), y.style.setProperty("z-index", "100"), y.style.setProperty("height", "17px"), y.style.setProperty("position", "absolute"), y.style.setProperty("top", "calc(100% + 4px)"), y.style.setProperty("left", "50%"), y.style.setProperty("transform", "translateX(-50%)"), y.style.setProperty("padding", "2px 4px"), y.style.setProperty("border-radius", "2px"), y.style.setProperty("background-color", "var(--vscode-editorWidget-background)"), y.style.setProperty("border", "1px solid var(--vscode-input-border)"), y.style.setProperty("font-size", "0.6rem"), y.style.setProperty("flex", "1"), Fe(b, _e(D3b, {
                  get value() {
                    return f8[h.intent.intent.value.mode];
                  },
                  buttonStyle: {
                    "font-size": "0.8em",
                    "margin-right": "3px"
                  },
                  get items() {
                    return Object.keys(f8).flatMap(w => {
                      const E = parseInt(w);
                      return isNaN(E) ? [] : [E];
                    }).map(w => ({
                      id: f8[w],
                      label: (() => {
                        switch (w) {
                          case f8.FULL:
                            return "full file";
                          case f8.OUTLINE:
                            return "outline";
                          case f8.CHUNKS:
                            return "chunks";
                          case f8.UNSPECIFIED:
                            return "auto";
                          default:
                            return "unknown";
                        }
                      })()
                    }));
                  },
                  origLabel: "",
                  useLabel: !0,
                  onSelect: w => {
                    const E = Number(w),
                      x = f8[E];
                    t.aiContextSessionService.updateContextSession(u().uuid, {
                      removedIntentUuids: [],
                      upsertedIntents: [{
                        uuid: h.intent.uuid,
                        type: h.intent.type,
                        intent: {
                          case: "file",
                          value: {
                            relativeWorkspacePath: h.intent.intent.value.relativeWorkspacePath,
                            mode: x
                          }
                        }
                      }],
                      rerankEndpoint: void 0
                    });
                  }
                }), null), b;
              })(), _e(Xfr, {
                intent: h,
                get contextSession() {
                  return u();
                }
              })],
              onRemove: () => {
                t.aiContextSessionService.updateContextSession(u().uuid, {
                  removedIntentUuids: [h.intent.uuid],
                  upsertedIntents: [],
                  rerankEndpoint: void 0
                });
              },
              alwaysShowToolbar: !0
            };
          },
          children: h => _e(H3b, {
            intent: h
          })
        }));
      }
    }), _e(Dt, {
      get when() {
        return l() && e.bottomHeightWhenVisible;
      },
      get children() {
        var h = qQt();
        return Dn(p => (p = `${e.bottomHeightWhenVisible}px`) != null ? h.style.setProperty("height", p) : h.style.removeProperty("height")), h;
      }
    })]
  });
}
function H3b(e) {
  const t = xr(),
    n = He(() => t.workspaceContextService.resolveRelativePath(e.intent.intent.intent.value.relativeWorkspacePath));
  return _e(DOp, {
    get content() {
      return {
        case: "file",
        uri: n()
      };
    },
    style: {
      border: "none",
      background: "var(--vscode-editor-background)"
    }
  });
}
function W3b() {
  let e = "abcdefghijklmnopqrstuvwxyz",
    t = "";
  for (let n = 0; n < 10; n++) t += e.charAt(Math.floor(Math.random() * e.length));
  return Ae.parse(`aichat-code-block-anysphere://${t}`);
}
function G3b(e) {
  const t = xr(),
    n = He(() => e.intent);
  let i = "";
  const s = /```(\w*)/.exec(n().intent.intent.value.text);
  s && (i = s[1]);
  const o = t.languageService.createByLanguageNameOrFilepathOrFirstLine(i, null, void 0);
  t.languageService.createByLanguageNameOrFilepathOrFirstLine(i, null, void 0);
  let a = W3b();
  const c = n().intent.intent.value.text.split(`
`).slice(1, -1),
    l = t.modelService.createModel(c.join(`
`), o, a, !1, !0, !0);
  return _e(DOp, {
    content: {
      case: "model",
      model: l
    },
    style: {
      border: "none",
      background: "var(--vscode-editor-background)"
    }
  });
}
function j3b(e) {
  return _e(V8, {
    scrollingDirection: "horizontal",
    get children() {
      var t = qQt();
      return t.style.setProperty("display", "flex"), t.style.setProperty("flex-direction", "row"), t.style.setProperty("height", "150px"), Fe(t, _e(Nm, {
        get each() {
          return e.intent.items;
        },
        children: n => _e(Dt, {
          get when() {
            return n.item.item.case === "chatHistory" && n.item.item.value;
          },
          children: i => _e(V3b, {
            get item() {
              return i();
            }
          })
        })
      })), t;
    }
  });
}
function V3b(e) {
  const t = He(() => {
    const n = [],
      i = [];
    let r = e.item;
    for (; r !== void 0;) n.push(r.userMessage), i.push(r.assistantResponse), r = r.chatHistory;
    return n.reverse(), i.reverse(), {
      userMessages: n,
      assistantResponses: i
    };
  });
  return (() => {
    var n = qQt();
    return Fe(n, _e(Nm, {
      get each() {
        return t().userMessages;
      },
      children: (i, r) => (() => {
        var s = L3b(),
          o = s.firstChild,
          a = o.nextSibling;
        return Fe(o, i), Fe(a, () => t().assistantResponses[r()]), s;
      })()
    })), n;
  })();
}
function q3b(e) {
  return _e(V8, {
    scrollingDirection: "horizontal",
    get children() {
      var t = qQt();
      return t.style.setProperty("display", "flex"), t.style.setProperty("flex-direction", "row"), t.style.setProperty("height", "150px"), Fe(t, _e(Dt, {
        get when() {
          return e.intent.items.length === 0;
        },
        children: "Loading..."
      }), null), Fe(t, _e(Nm, {
        get each() {
          return e.intent.items;
        },
        children: n => _e(XT, {
          get children() {
            return [_e(Gd, {
              get when() {
                return n.item.item.case === "goToDefinitionResult" && n.item.item.value;
              },
              children: i => (() => {
                var r = qQt();
                return r.style.setProperty("font-size", "7px"), r.style.setProperty("width", "180px"), r.style.setProperty("line-height", "7px"), r.style.setProperty("overflow", "hidden"), Fe(r, _e(Dt, {
                  get when() {
                    return i().definitionChunk;
                  },
                  children: s => (() => {
                    var o = O3b(),
                      a = o.firstChild;
                    return a.style.setProperty("white-space", "pre-wrap"), Fe(a, () => s().chunkContents), o;
                  })()
                })), r;
              })()
            }), _e(Gd, {
              get when() {
                return n.item.item.case === "fileChunk" && n.item.item.value;
              },
              children: i => (() => {
                var r = F3b(),
                  s = r.firstChild,
                  o = s.nextSibling,
                  a = o.firstChild;
                return Fe(r, () => i().relativeWorkspacePath, s), Fe(r, () => i().startLineNumber, o), Fe(a, () => i().chunkContents), r;
              })()
            }), _e(Gd, {
              when: !0,
              get children() {
                var i = N3b(),
                  r = i.firstChild;
                return Fe(i, () => n.item.item.case, null), i;
              }
            })];
          }
        })
      }), null), t;
    }
  });
}
function z3b(e) {
  let t;
  switch (e.item.item.case) {
    case "fileChunk":
      t = `${e.item.item.value.relativeWorkspacePath} from line ${e.item.item.value.startLineNumber}:

${e.item.item.value.chunkContents}`;
      break;
    case "outlineChunk":
      t = `Outline of ${e.item.item.value.relativeWorkspacePath} from line ${e.item.item.value.fullRange?.startLineNumber} to ${e.item.item.value.fullRange?.endLineNumberInclusive}:

${e.item.item.value.contents}`;
      break;
    default:
      t = `unknown case ${e.item.item.case}`;
      break;
  }
  return (e.status?.shownToTheModel === !0 ? "SHOWN" : "NOT SHOWN") + ": " + t;
}
function Xfr(e) {
  const t = xr(),
    n = He(() => e.intent.items.filter(o => o.status?.shownToTheModel === !0)),
    i = He(() => n().length === 0 && e.intent.error !== void 0 && e.intent.error.message.length > 0 ? e.intent.error.message : void 0),
    [r, s] = $t(!1);
  return (() => {
    var o = U3b(),
      a = o.firstChild;
    return o.addEventListener("click", c => {
      c.stopPropagation();
      const l = [...e.intent.items].sort((g, f) => g.status?.score === void 0 ? 1 : f.status?.score === void 0 ? -1 : f.status.score - g.status.score).map(g => z3b(g)).join(`

----------------

`),
        u = t.languageService.createById("plaintext"),
        p = {
          resource: t.modelService.createModel(i() ?? l, u, void 0, !1, !0, !0).uri,
          options: {
            preserveFocus: !1,
            pinned: !0,
            revealIfVisible: !0
          }
        };
      t.editorService.openEditor(p);
    }), o.addEventListener("mouseleave", () => {
      s(!1);
    }), o.addEventListener("mouseenter", () => s(!0)), o.style.setProperty("font-size", "0.8em"), o.style.setProperty("cursor", "pointer"), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "row"), o.style.setProperty("align-items", "center"), o.style.setProperty("gap", "2px"), o.style.setProperty("position", "relative"), o.style.setProperty("border-radius", "2px"), o.style.setProperty("z-index", "100"), o.style.setProperty("padding", "0px 2px"), Fe(o, _e(Dt, {
      get when() {
        return r();
      },
      get children() {
        var c = B3b(),
          l = c.firstChild;
        return c.style.setProperty("z-index", "100"), c.style.setProperty("position", "absolute"), c.style.setProperty("top", "calc(100% + 4px)"), c.style.setProperty("left", "50%"), c.style.setProperty("transform", "translateX(-50%)"), c.style.setProperty("padding", "2px 4px"), c.style.setProperty("border-radius", "2px"), c.style.setProperty("background-color", "var(--vscode-editorWidget-background)"), c.style.setProperty("border", "1px solid var(--vscode-input-border)"), c.style.setProperty("font-size", "0.6rem"), c.style.setProperty("flex", "1"), l.style.setProperty("display", "block"), Fe(c, (() => {
          var u = Wr(() => !!["file", "codeSelection"].includes(e.intent.intent.intent.case));
          return () => u() && (() => {
            var h = $3b(),
              p = h.firstChild,
              g = p.nextSibling,
              f = g.nextSibling;
            return Fe(h, Di ? "\u2325" : "alt", g), h;
          })();
        })(), null), c;
      }
    }), a), Fe(o, _e(Dt, {
      get when() {
        return e.intent.items.every(c => c.status === void 0);
      },
      get fallback() {
        return [Wr(() => n().length), "/", Wr(() => e.intent.items.length)];
      },
      get children() {
        return e.intent.items.length;
      }
    }), a), a.addEventListener("click", c => {
      c.stopPropagation(), t.aiContextSessionService.updateContextSession(e.contextSession.uuid, {
        removedIntentUuids: [e.intent.intent.uuid],
        upsertedIntents: [],
        rerankEndpoint: void 0
      });
    }), a.style.setProperty("font-size", "1em"), a.style.setProperty("margin-left", "1px"), Dn(c => {
      var l = i(),
        u = n().length === 0 && !(e.intent.items.every(p => p.status === void 0) && i() === void 0) ? "red" : "var(--vscode-foreground)",
        h = e.intent.items.every(p => p.status === void 0) && i() === void 0 ? Ft.asClassName(Oe.issues) : n().length === 0 ? Ft.asClassName(Oe.error) : Ft.asClassName(Oe.pass);
      return l !== c.e && Bs(o, "title", c.e = l), u !== c.t && ((c.t = u) != null ? a.style.setProperty("color", u) : a.style.removeProperty("color")), h !== c.a && Ki(a, c.a = h), c;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), o;
  })();
}
iT(), aBn(), vf();
var cot = Et("<div>"),
  K3b = Et('<div><div tabindex=0><div></div><div><div tabindex=-1 class="prompt-bar-selections compact"></div><div><div><div><div></div><div></div></div></div><div>'),
  Y3b = Et("<div><div><div><div><div></div></div></div><div></div></div><div>"),
  X3b = Et("<div><div>"),
  NOp = VI(fIe);
function Bz(e, t) {
  const n = xr(),
    [i, r] = $t(n.cmdKStateService.getPromptBar(e)?.[t]);
  return sn(() => {
    const s = n.cmdKStateService.onPropertyChanged(({
      promptBar: o,
      key: a
    }) => {
      if (o.id === e && a === t) {
        const c = o[t];
        r(() => c);
      }
    });
    Rn(() => s.dispose());
  }), i;
}
function KIt(e, t) {
  const n = xr(),
    [i, r] = $t(n.cmdKStateService.getPromptBar(e)?.data[t], {
      equals: !1
    });
  return sn(() => {
    const s = n.cmdKStateService.onDataPropertyChanged(({
      promptBar: o,
      key: a
    }) => {
      if (o.id === e && a === t) {
        const c = o.data[t];
        r(() => c);
      }
    });
    Rn(() => s.dispose());
  }), i;
}