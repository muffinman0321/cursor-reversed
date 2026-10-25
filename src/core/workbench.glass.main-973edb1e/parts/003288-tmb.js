function tmb(t) {
  const e = as(),
    n = vt(() => t.collapsedLines ?? 12),
    i = vt(() => t.expandedLines ?? 24),
    r = Hp();
  r.set(N9c, !0), r.set(L9c, !1), r.set(O9c, 0);
  const s = ja(r, N9c),
    o = ja(r, L9c),
    a = ja(r, O9c),
    l = h => r.set(N9c, h),
    c = h => r.set(e1E, h),
    u = Pbt(() => (() => {
      var h = QyE();
      return h.style.setProperty("width", "100%"), h.style.setProperty("height", "100%"), h.style.setProperty("box-sizing", "border-box"), h;
    })())(),
    d = e.instantiationService.createInstance(Ole, u, Ole.getEditorOptions(e.configurationService), {});
  return jn(() => {
    if (t.content.case === "model") {
      d.setModel(t.content.model), c({
        lineCount: t.content.model.getLineCount(),
        largeTextLimit: i()
      });
      return;
    } else if (t.content.case === "file") {
      const b = ws(() => i());
      let y = !1;
      const S = e.textModelService.createModelReference(t.content.uri);
      S.then(k => {
        y || (d.setModel(k.object.textEditorModel), c({
          lineCount: k.object.textEditorModel.getLineCount(),
          largeTextLimit: b
        }));
      }), Zn(() => {
        y = !0, S.then(k => {
          k.dispose();
        });
      });
      return;
    }
    const h = e.languageService.createByFilepathOrFirstLine(t.content.uri, t.content.value.split(`
`)[0]);
    function p() {
      let b = "abcdefghijklmnopqrstuvwxyz",
        y = "";
      for (let S = 0; S < 10; S++) y += b.charAt(Math.floor(Math.random() * b.length));
      return y;
    }
    let f = st.parse(`aichat-code-block-anysphere://${p()}`);
    const g = t.content.value.split(`
`).slice(1, -1);
    c({
      lineCount: g.length,
      largeTextLimit: i()
    });
    const _ = e.modelService.createModel(g.join(`
`), h, f, !1, !0, !0);
    d.setModel(_), Zn(() => {
      _.dispose();
    });
  }), jn(() => {
    s() ? o() && (d.updateOptions({
      scrollbar: {
        vertical: "hidden",
        verticalScrollbarSize: 0,
        horizontal: "hidden",
        handleMouseWheel: !1,
        alwaysConsumeMouseWheel: !1,
        horizontalScrollbarSize: 0
      }
    }), d.setScrollTop(0), d.setScrollLeft(0)) : d.updateOptions({
      scrollbar: {
        vertical: "auto",
        verticalScrollbarSize: 10,
        horizontal: "auto",
        handleMouseWheel: !0,
        alwaysConsumeMouseWheel: !0,
        horizontalScrollbarSize: 10
      }
    });
  }), Zn(() => {
    d.dispose(), u.remove();
  }), (() => {
    var h = JyE(),
      p = h.firstChild,
      f = p.firstChild;
    return h.style.setProperty("margin-bottom", "0.5rem"), f.style.setProperty("white-space", "pre"), f.style.setProperty("padding", "0.75rem"), je(f, u, null), je(f, Ie(Bt, {
      get when() {
        return o();
      },
      get children() {
        var g = ZyE();
        return g.addEventListener("click", () => {
          l(!s());
        }), je(g, Ie(o2, {
          get children() {
            return [Ie(Up, {
              get when() {
                return s();
              },
              get children() {
                var _ = emb();
                return Wn(() => Lr(_, ni.asClassName(yt.chevronDown))), _;
              }
            }), Ie(Up, {
              get when() {
                return !s();
              },
              get children() {
                var _ = emb();
                return Wn(() => Lr(_, ni.asClassName(yt.chevronUp))), _;
              }
            })];
          }
        })), g;
      }
    }), null), Wn(g => {
      var _ = {
          position: "relative",
          border: "1px solid var(--vscode-editorWidget-border)",
          overflow: "hidden",
          ...t.style
        },
        b = o() ? s() ? `${19 * n()}px` : `${19 * i()}px` : `${19 * a() + 10}px`,
        y = o() ? "1.5rem" : "0rem";
      return g.e = Ka(p, _, g.e), b !== g.t && ((g.t = b) != null ? f.style.setProperty("height", b) : f.style.removeProperty("height")), y !== g.a && ((g.a = y) != null ? f.style.setProperty("padding-bottom", y) : f.style.removeProperty("padding-bottom")), g;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), h;
  })();
}
fRl(), XD();
var X8n = Ct("<div>"),
  t1E = Ct("<div class=context-file-mode-selector><div class=context-file-mode-selector-tooltip>Change mode"),
  n1E = Ct("<div><div></div><div>"),
  i1E = Ct("<div>todo: "),
  r1E = Ct("<div><code>"),
  s1E = Ct("<div>:<pre><code>"),
  o1E = Ct("<div class=context-file-mode-selector-tooltip><span>View context"),
  a1E = Ct('<div class="clickable context-view-context-button"><span>'),
  l1E = Ct("<span>(hold <!>)"),
  nmb = !0;
nmb = !1;
function c1E(t) {
  const e = as(),
    n = vt(() => e.aiContextSessionService.getReactiveReadonlyContextSession(t.contextSessionUuid)),
    i = vt(() => n()?.intents.filter(u => u.intent.type === rO.USER_ADDED) ?? []),
    r = vt(() => i().filter(u => u.intent.intent.case === "codeSelection")),
    s = vt(() => i().filter(u => u.intent.intent.case === "file")),
    o = vt(() => i().filter(u => u.intent.intent.case === "cmdKDefinitions")),
    a = vt(() => i().filter(u => u.intent.intent.case === "chatHistory")),
    l = vt(() => ({
      class: "prompt-bar-selection-container",
      renderItemBorders: !0,
      stopRunning: () => t.setRunningSection?.(null),
      stopFocused: t.stopFocusedSection,
      containerRef: t.containerRef,
      collapseOthersOnAdd: !0,
      collapseByDefault: t.collapseByDefault ?? !1
    })),
    c = vt(() => i().length > 0);
  return Ie(Bt, {
    get when() {
      return !nmb && n();
    },
    get fallback() {
      return (() => {
        var u = X8n();
        return u.style.setProperty("height", "4px"), u;
      })();
    },
    children: u => [Ie(Bt, {
      get when() {
        return o().length > 0;
      },
      get children() {
        return Ie(Y8n, p1({
          title: "Definitions",
          get each() {
            return o();
          },
          get isFocused() {
            return t.focusedSection === "ctx-definitions";
          },
          get isRunning() {
            return t.runningSection === "ctx-definitions";
          },
          type: "intent-definition",
          get show() {
            return o().length > 0;
          },
          startRunning: () => t.setRunningSection?.("ctx-definitions")
        }, l, {
          boxPropsFunc: d => ({
            title: "Nearby definitions",
            icon: ni.asClassName(yt.symbolTypeParameter),
            customToolbar: Ie(hzs, {
              intent: d,
              get contextSession() {
                return u();
              }
            }),
            onRemove: () => {
              e.aiContextSessionService.updateContextSession(u().uuid, {
                removedIntentUuids: [d.intent.uuid],
                upsertedIntents: [],
                rerankEndpoint: void 0
              });
            },
            alwaysShowToolbar: !0
          }),
          children: d => Ie(f1E, {
            intent: d
          })
        }));
      }
    }), Ie(Bt, {
      get when() {
        return a().length > 0;
      },
      get children() {
        return Ie(Y8n, p1({
          title: "Chat history",
          get each() {
            return a();
          },
          get show() {
            return a().length > 0;
          },
          get isFocused() {
            return t.focusedSection === "ctx-chat-history";
          },
          get isRunning() {
            return t.runningSection === "ctx-chat-history";
          },
          startRunning: () => t.setRunningSection?.("ctx-chat-history"),
          type: "intent-chat-history"
        }, l, {
          boxPropsFunc: d => ({
            title: "Chat history",
            icon: ni.asClassName(yt.commentDiscussion),
            customToolbar: Ie(hzs, {
              intent: d,
              get contextSession() {
                return u();
              }
            }),
            onRemove: () => {
              e.aiContextSessionService.updateContextSession(u().uuid, {
                removedIntentUuids: [d.intent.uuid],
                upsertedIntents: [],
                rerankEndpoint: void 0
              });
            },
            alwaysShowToolbar: !0
          }),
          children: d => Ie(p1E, {
            intent: d
          })
        }));
      }
    }), Ie(Bt, {
      get when() {
        return r().length > 0;
      },
      get children() {
        return Ie(Y8n, p1({
          title: "Code",
          get each() {
            return r();
          },
          get show() {
            return r().length > 0;
          },
          type: "intent-code",
          get isFocused() {
            return t.focusedSection === "ctx-code";
          },
          startRunning: () => t.setRunningSection?.("ctx-code"),
          get isRunning() {
            return t.runningSection === "ctx-code";
          }
        }, l, {
          boxPropsFunc: d => {
            const h = e.workspaceContextService.resolveRelativePath(d.intent.intent.value.relativeWorkspacePath),
              p = () => {
                e.openerService.open(h, {
                  openToSide: !1,
                  editorOptions: {
                    revealIfVisible: !0,
                    revealIfOpened: !0,
                    source: pO.USER
                  },
                  fromUserGesture: !0
                });
              };
            return {
              title: Ta(h),
              icon: Ie(AMe, {
                fileName: h,
                get workspaceContextService() {
                  return e.workspaceContextService;
                },
                get modelService() {
                  return e.modelService;
                },
                get languageService() {
                  return e.languageService;
                }
              }),
              subTitle: d.intent.intent.value.relativeWorkspacePath,
              onTitleClick: p,
              customToolbar: Ie(hzs, {
                intent: d,
                get contextSession() {
                  return u();
                }
              }),
              onRemove: () => {
                e.aiContextSessionService.updateContextSession(u().uuid, {
                  removedIntentUuids: [d.intent.uuid],
                  upsertedIntents: [],
                  rerankEndpoint: void 0
                });
              },
              alwaysShowToolbar: !0
            };
          },
          children: d => Ie(h1E, {
            intent: d
          })
        }));
      }
    }), Ie(Bt, {
      get when() {
        return s().length > 0;
      },
      get children() {
        return Ie(Y8n, p1({
          title: "Files",
          get each() {
            return s();
          },
          get show() {
            return s().length > 0;
          },
          type: "intent-file"
        }, l, {
          get isFocused() {
            return t.focusedSection === "ctx-files";
          },
          startRunning: () => t.setRunningSection?.("ctx-files"),
          get isRunning() {
            return t.runningSection === "ctx-files";
          },
          onKeyboardDown: (d, h) => {
            if ((d.key === "m" || d.key === "/") && (d.ctrlKey || d.metaKey)) {
              d.preventDefault(), d.stopImmediatePropagation();
              const p = Object.keys(bz).map(b => parseInt(b)).filter(b => !isNaN(b)),
                f = h.intent.intent.value.mode,
                g = p.indexOf(f);
              if (g === -1) {
                console.warn("wot?");
                return;
              }
              const _ = p[((d.shiftKey && d.key !== "/" ? g - 1 : g + 1) + p.length) % p.length];
              e.aiContextSessionService.updateContextSession(u().uuid, {
                removedIntentUuids: [],
                upsertedIntents: [{
                  uuid: h.intent.uuid,
                  type: h.intent.type,
                  intent: {
                    case: "file",
                    value: {
                      relativeWorkspacePath: h.intent.intent.value.relativeWorkspacePath,
                      mode: _
                    }
                  }
                }],
                rerankEndpoint: void 0
              });
            }
          },
          boxPropsFunc: (d, h, p) => {
            const f = e.workspaceContextService.resolveRelativePath(d.intent.intent.value.relativeWorkspacePath),
              g = () => {
                e.openerService.open(f, {
                  openToSide: !1,
                  editorOptions: {
                    revealIfVisible: !0,
                    revealIfOpened: !0,
                    source: pO.USER
                  },
                  fromUserGesture: !0
                });
              };
            return {
              title: Ta(f),
              icon: Ie(AMe, {
                fileName: f,
                get workspaceContextService() {
                  return e.workspaceContextService;
                },
                get modelService() {
                  return e.modelService;
                },
                get languageService() {
                  return e.languageService;
                }
              }),
              subTitle: d.intent.intent.value.relativeWorkspacePath,
              onTitleClick: g,
              customToolbar: p ? [] : [(() => {
                var _ = t1E(),
                  b = _.firstChild;
                return _.addEventListener("click", y => {
                  y.stopPropagation();
                }), _.style.setProperty("position", "relative"), b.style.setProperty("z-index", "100"), b.style.setProperty("height", "17px"), b.style.setProperty("position", "absolute"), b.style.setProperty("top", "calc(100% + 4px)"), b.style.setProperty("left", "50%"), b.style.setProperty("transform", "translateX(-50%)"), b.style.setProperty("padding", "2px 4px"), b.style.setProperty("border-radius", "2px"), b.style.setProperty("background-color", "var(--vscode-editorWidget-background)"), b.style.setProperty("border", "1px solid var(--vscode-input-border)"), b.style.setProperty("font-size", "0.6rem"), b.style.setProperty("flex", "1"), je(_, Ie(kDn, {
                  get value() {
                    return bz[d.intent.intent.value.mode];
                  },
                  buttonStyle: {
                    "font-size": "0.8em",
                    "margin-right": "3px"
                  },
                  get items() {
                    return Object.keys(bz).flatMap(y => {
                      const S = parseInt(y);
                      return isNaN(S) ? [] : [S];
                    }).map(y => ({
                      id: bz[y],
                      label: (() => {
                        switch (y) {
                          case bz.FULL:
                            return "full file";
                          case bz.OUTLINE:
                            return "outline";
                          case bz.CHUNKS:
                            return "chunks";
                          case bz.UNSPECIFIED:
                            return "auto";
                          default:
                            return "unknown";
                        }
                      })()
                    }));
                  },
                  origLabel: "",
                  useLabel: !0,
                  onSelect: y => {
                    const S = Number(y),
                      k = bz[S];
                    e.aiContextSessionService.updateContextSession(u().uuid, {
                      removedIntentUuids: [],
                      upsertedIntents: [{
                        uuid: d.intent.uuid,
                        type: d.intent.type,
                        intent: {
                          case: "file",
                          value: {
                            relativeWorkspacePath: d.intent.intent.value.relativeWorkspacePath,
                            mode: k
                          }
                        }
                      }],
                      rerankEndpoint: void 0
                    });
                  }
                }), null), _;
              })(), Ie(hzs, {
                intent: d,
                get contextSession() {
                  return u();
                }
              })],
              onRemove: () => {
                e.aiContextSessionService.updateContextSession(u().uuid, {
                  removedIntentUuids: [d.intent.uuid],
                  upsertedIntents: [],
                  rerankEndpoint: void 0
                });
              },
              alwaysShowToolbar: !0
            };
          },
          children: d => Ie(u1E, {
            intent: d
          })
        }));
      }
    }), Ie(Bt, {
      get when() {
        return c() && t.bottomHeightWhenVisible;
      },
      get children() {
        var d = X8n();
        return Wn(h => (h = `${t.bottomHeightWhenVisible}px`) != null ? d.style.setProperty("height", h) : d.style.removeProperty("height")), d;
      }
    })]
  });
}
function u1E(t) {
  const e = as(),
    n = vt(() => e.workspaceContextService.resolveRelativePath(t.intent.intent.intent.value.relativeWorkspacePath));
  return Ie(tmb, {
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
function d1E() {
  let t = "abcdefghijklmnopqrstuvwxyz",
    e = "";
  for (let n = 0; n < 10; n++) e += t.charAt(Math.floor(Math.random() * t.length));
  return st.parse(`aichat-code-block-anysphere://${e}`);
}
function h1E(t) {
  const e = as(),
    n = vt(() => t.intent);
  let i = "";
  const s = /```(\w*)/.exec(n().intent.intent.value.text);
  s && (i = s[1]);
  const o = e.languageService.createByLanguageNameOrFilepathOrFirstLine(i, null, void 0);
  e.languageService.createByLanguageNameOrFilepathOrFirstLine(i, null, void 0);
  let a = d1E();
  const l = n().intent.intent.value.text.split(`
`).slice(1, -1),
    c = e.modelService.createModel(l.join(`
`), o, a, !1, !0, !0);
  return Ie(tmb, {
    content: {
      case: "model",
      model: c
    },
    style: {
      border: "none",
      background: "var(--vscode-editor-background)"
    }
  });
}
function p1E(t) {
  return Ie(gI, {
    scrollingDirection: "horizontal",
    get children() {
      var e = X8n();
      return e.style.setProperty("display", "flex"), e.style.setProperty("flex-direction", "row"), e.style.setProperty("height", "150px"), je(e, Ie(Nu, {
        get each() {
          return t.intent.items;
        },
        children: n => Ie(Bt, {
          get when() {
            return n.item.item.case === "chatHistory" && n.item.item.value;
          },
          children: i => Ie(m1E, {
            get item() {
              return i();
            }
          })
        })
      })), e;
    }
  });
}
function m1E(t) {
  const e = vt(() => {
    const n = [],
      i = [];
    let r = t.item;
    for (; r !== void 0;) n.push(r.userMessage), i.push(r.assistantResponse), r = r.chatHistory;
    return n.reverse(), i.reverse(), {
      userMessages: n,
      assistantResponses: i
    };
  });
  return (() => {
    var n = X8n();
    return je(n, Ie(Nu, {
      get each() {
        return e().userMessages;
      },
      children: (i, r) => (() => {
        var s = n1E(),
          o = s.firstChild,
          a = o.nextSibling;
        return je(o, i), je(a, () => e().assistantResponses[r()]), s;
      })()
    })), n;
  })();
}
function f1E(t) {
  return Ie(gI, {
    scrollingDirection: "horizontal",
    get children() {
      var e = X8n();
      return e.style.setProperty("display", "flex"), e.style.setProperty("flex-direction", "row"), e.style.setProperty("height", "150px"), je(e, Ie(Bt, {
        get when() {
          return t.intent.items.length === 0;
        },
        children: "Loading..."
      }), null), je(e, Ie(Nu, {
        get each() {
          return t.intent.items;
        },
        children: n => Ie(o2, {
          get children() {
            return [Ie(Up, {
              get when() {
                return n.item.item.case === "goToDefinitionResult" && n.item.item.value;
              },
              children: i => (() => {
                var r = X8n();
                return r.style.setProperty("font-size", "7px"), r.style.setProperty("width", "180px"), r.style.setProperty("line-height", "7px"), r.style.setProperty("overflow", "hidden"), je(r, Ie(Bt, {
                  get when() {
                    return i().definitionChunk;
                  },
                  children: s => (() => {
                    var o = r1E(),
                      a = o.firstChild;
                    return a.style.setProperty("white-space", "pre-wrap"), je(a, () => s().chunkContents), o;
                  })()
                })), r;
              })()
            }), Ie(Up, {
              get when() {
                return n.item.item.case === "fileChunk" && n.item.item.value;
              },
              children: i => (() => {
                var r = s1E(),
                  s = r.firstChild,
                  o = s.nextSibling,
                  a = o.firstChild;
                return je(r, () => i().relativeWorkspacePath, s), je(r, () => i().startLineNumber, o), je(a, () => i().chunkContents), r;
              })()
            }), Ie(Up, {
              when: !0,
              get children() {
                var i = i1E(),
                  r = i.firstChild;
                return je(i, () => n.item.item.case, null), i;
              }
            })];
          }
        })
      }), null), e;
    }
  });
}
function g1E(t) {
  let e;
  switch (t.item.item.case) {
    case "fileChunk":
      e = `${t.item.item.value.relativeWorkspacePath} from line ${t.item.item.value.startLineNumber}:

${t.item.item.value.chunkContents}`;
      break;
    case "outlineChunk":
      e = `Outline of ${t.item.item.value.relativeWorkspacePath} from line ${t.item.item.value.fullRange?.startLineNumber} to ${t.item.item.value.fullRange?.endLineNumberInclusive}:

${t.item.item.value.contents}`;
      break;
    default:
      e = `unknown case ${t.item.item.case}`;
      break;
  }
  return (t.status?.shownToTheModel === !0 ? "SHOWN" : "NOT SHOWN") + ": " + e;
}
function hzs(t) {
  const e = as(),
    n = vt(() => t.intent.items.filter(o => o.status?.shownToTheModel === !0)),
    i = vt(() => n().length === 0 && t.intent.error !== void 0 && t.intent.error.message.length > 0 ? t.intent.error.message : void 0),
    [r, s] = Yt(!1);
  return (() => {
    var o = a1E(),
      a = o.firstChild;
    return o.addEventListener("click", l => {
      l.stopPropagation();
      const c = [...t.intent.items].sort((p, f) => p.status?.score === void 0 ? 1 : f.status?.score === void 0 ? -1 : f.status.score - p.status.score).map(p => g1E(p)).join(`

----------------

`),
        u = e.languageService.createById("plaintext"),
        h = {
          resource: e.modelService.createModel(i() ?? c, u, void 0, !1, !0, !0).uri,
          options: {
            preserveFocus: !1,
            pinned: !0,
            revealIfVisible: !0
          }
        };
      e.editorService.openEditor(h);
    }), o.addEventListener("mouseleave", () => {
      s(!1);
    }), o.addEventListener("mouseenter", () => s(!0)), o.style.setProperty("font-size", "0.8em"), o.style.setProperty("cursor", "pointer"), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "row"), o.style.setProperty("align-items", "center"), o.style.setProperty("gap", "2px"), o.style.setProperty("position", "relative"), o.style.setProperty("border-radius", "2px"), o.style.setProperty("z-index", "100"), o.style.setProperty("padding", "0px 2px"), je(o, Ie(Bt, {
      get when() {
        return r();
      },
      get children() {
        var l = o1E(),
          c = l.firstChild;
        return l.style.setProperty("z-index", "100"), l.style.setProperty("position", "absolute"), l.style.setProperty("top", "calc(100% + 4px)"), l.style.setProperty("left", "50%"), l.style.setProperty("transform", "translateX(-50%)"), l.style.setProperty("padding", "2px 4px"), l.style.setProperty("border-radius", "2px"), l.style.setProperty("background-color", "var(--vscode-editorWidget-background)"), l.style.setProperty("border", "1px solid var(--vscode-input-border)"), l.style.setProperty("font-size", "0.6rem"), l.style.setProperty("flex", "1"), c.style.setProperty("display", "block"), je(l, (() => {
          var u = Kr(() => !!["file", "codeSelection"].includes(t.intent.intent.intent.case));
          return () => u() && (() => {
            var d = l1E(),
              h = d.firstChild,
              p = h.nextSibling,
              f = p.nextSibling;
            return je(d, vr ? "\u2325" : "alt", p), d;
          })();
        })(), null), l;
      }
    }), a), je(o, Ie(Bt, {
      get when() {
        return t.intent.items.every(l => l.status === void 0);
      },
      get fallback() {
        return [Kr(() => n().length), "/", Kr(() => t.intent.items.length)];
      },
      get children() {
        return t.intent.items.length;
      }
    }), a), a.addEventListener("click", l => {
      l.stopPropagation(), e.aiContextSessionService.updateContextSession(t.contextSession.uuid, {
        removedIntentUuids: [t.intent.intent.uuid],
        upsertedIntents: [],
        rerankEndpoint: void 0
      });
    }), a.style.setProperty("font-size", "1em"), a.style.setProperty("margin-left", "1px"), Wn(l => {
      var c = i(),
        u = n().length === 0 && !(t.intent.items.every(h => h.status === void 0) && i() === void 0) ? "red" : "var(--vscode-foreground)",
        d = t.intent.items.every(h => h.status === void 0) && i() === void 0 ? ni.asClassName(yt.issues) : n().length === 0 ? ni.asClassName(yt.error) : ni.asClassName(yt.pass);
      return c !== l.e && So(o, "title", l.e = c), u !== l.t && ((l.t = u) != null ? a.style.setProperty("color", u) : a.style.removeProperty("color")), d !== l.a && Lr(a, l.a = d), l;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), o;
  })();
}
BT(), EEi(), wy();
var r3t = Ct("<div>"),
  v1E = Ct('<div><div tabindex=0><div></div><div><div tabindex=-1 class="prompt-bar-selections compact"></div><div><div><div><div></div><div></div></div></div><div>'),
  _1E = Ct("<div><div><div><div><div></div></div></div><div></div></div><div>"),
  b1E = Ct("<div><div>"),
  imb = tx(PMe);
function Tre(t, e) {
  const n = as(),
    [i, r] = Yt(n.cmdKStateService.getPromptBar(t)?.[e]);
  return jn(() => {
    const s = n.cmdKStateService.onPropertyChanged(({
      promptBar: o,
      key: a
    }) => {
      if (o.id === t && a === e) {
        const l = o[e];
        r(() => l);
      }
    });
    Zn(() => s.dispose());
  }), i;
}
function jrn(t, e) {
  const n = as(),
    [i, r] = Yt(n.cmdKStateService.getPromptBar(t)?.data[e], {
      equals: !1
    });
  return jn(() => {
    const s = n.cmdKStateService.onDataPropertyChanged(({
      promptBar: o,
      key: a
    }) => {
      if (o.id === t && a === e) {
        const l = o.data[e];
        r(() => l);
      }
    });
    Zn(() => s.dispose());
  }), i;
}