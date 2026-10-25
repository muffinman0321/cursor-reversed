function Ceg(t, e, n, i, r) {
  const s = document.createTreeWalker(t, NodeFilter.SHOW_ALL, {
    acceptNode(a) {
      if (a.nodeType === Node.ELEMENT_NODE) return r !== void 0 && a.matches(r) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      if (a.nodeType === Node.TEXT_NODE) {
        const l = a;
        return n.has(l) || !Xw0(l) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
      return NodeFilter.FILTER_SKIP;
    }
  });
  let o;
  for (; o = s.nextNode();) if (o.nodeType === Node.TEXT_NODE) {
    const a = o,
      l = a.textContent ?? "";
    l.length > 0 && !n.has(a) && (n.add(a), e.push({
      node: a,
      start: i.value.length,
      end: i.value.length + l.length
    }), i.value += l);
  } else if (o.nodeType === Node.ELEMENT_NODE) {
    const a = o;
    a.shadowRoot && Ceg(a.shadowRoot, e, n, i, r);
  }
}
function XIl(t, e, n) {
  const i = [],
    r = {
      value: ""
    },
    s = new Set(),
    o = [];
  if (e) {
    const a = t.querySelectorAll(e);
    a.length > 0 ? o.push(...Array.from(a)) : o.push(t);
  } else o.push(t);
  for (const a of o) Ceg(a, i, s, r, n);
  return {
    text: r.value,
    textNodes: i
  };
}
function Z_s(t, e) {
  const {
    start: n,
    end: i
  } = t;
  let r = null,
    s = 0,
    o = null,
    a = 0;
  for (const {
    node: l,
    start: c,
    end: u
  } of e) if (n >= c && n < u && (r = l, s = n - c), i > c && i <= u) {
    o = l, a = i - c;
    break;
  }
  if (!r || !o) return null;
  try {
    const l = document.createRange();
    return l.setStart(r, s), l.setEnd(o, a), l;
  } catch {
    return null;
  }
}
function Teg(t, e) {
  return t.bottom > e.top && t.top < e.bottom && t.right > e.left && t.left < e.right;
}
function Qw0(t) {
  const e = t.overflowY;
  return e === "hidden" || e === "clip";
}
function Eeg(t, e) {
  const n = t.getBoundingClientRect(),
    i = e.getBoundingClientRect();
  if (n.width === 0 && n.height === 0) return i.width === 0 && i.height === 0;
  if (!Teg(n, i)) return !1;
  const r = Qr(e),
    s = t.startContainer;
  let o = Vc(s) ? s : s.parentElement;
  for (; o !== null;) {
    if (Qw0(r.getComputedStyle(o)) && !Teg(n, o.getBoundingClientRect())) return !1;
    if (o === e || !e.contains(o)) break;
    o = o.parentElement;
  }
  return !0;
}
var HMn = L({
  "htmlSearchUtils.js"() {
    "use strict";

    E(), qn(), Da();
  }
});
function Ieg(t, e) {
  const n = e === J_s ? t : t.querySelector(ZIl);
  if (n !== null) return {
    targetElement: n,
    domSnapshot: XIl(n, void 0, e === J_s ? Deg : QIl)
  };
}
function xeg() {
  const t = new Map(),
    e = new Ze(),
    n = new Ze();
  let i = !1,
    r = !1;
  return {
    onDidChangeScopes: e.event,
    onDidChangeSearchActive: n.event,
    register(s) {
      if (r) throw new Error("Cannot register a transcript find scope after disposal.");
      if (t.has(s.scopeId)) throw new Error(`Duplicate transcript find scope "${s.scopeId}".`);
      return t.set(s.scopeId, s), e.fire(), On(() => {
        t.get(s.scopeId) === s && (t.delete(s.scopeId), e.fire());
      });
    },
    notifyScopeChanged(s) {
      t.has(s) && e.fire();
    },
    setSearchActive(s) {
      r || s === i || (i = s, n.fire(s));
    },
    isSearchActive() {
      return i;
    },
    getScopes() {
      return [...t.values()];
    },
    getScope(s) {
      return t.get(s);
    },
    dispose() {
      r || (r = !0, t.clear(), e.dispose(), n.dispose());
    }
  };
}
var Aeg,
  kXt,
  J_s,
  Reg,
  Peg,
  Meg,
  QIl,
  ZIl,
  Deg,
  wXt = L({
    "composerTranscriptFindTypes.js"() {
      "use strict";

      E(), qt(), Ve(), HMn(), Aeg = 64, kXt = 5e3, J_s = "message", Reg = "tool", Peg = "data-composer-find-target", Meg = "data-composer-find-exclude", QIl = ".virtualized-composer-messages-scroll-container", ZIl = `[${Peg}="${Reg}"]`, Deg = `${QIl}, ${ZIl}`;
    }
  });
function Neg(t) {
  const e = Leg(),
    n = t.registry === void 0 && e === void 0,
    i = t.registry ?? e ?? xeg();
  return n && Zn(() => i.dispose()), Ie(ebs.Provider, {
    value: i,
    get children() {
      return t.children;
    }
  });
}
function Zw0() {
  const t = DT(ebs);
  if (t === void 0) throw new Error("useComposerTranscriptFindRegistry must be used within ComposerTranscriptFindRegistryProvider.");
  return t;
}
function Leg() {
  return DT(ebs);
}
function Jw0(t) {
  const e = Leg();
  if (e === void 0) return;
  let n = at.None;
  tu(() => {
    n = e.register(t);
  });
  const i = Hp();
  i.set(tbs, e.isSearchActive());
  const r = ja(i, tbs),
    s = a => {
      i.set(tbs, a);
    },
    o = e.onDidChangeSearchActive(s);
  Zn(() => o.dispose()), jn(q_(() => r() ? t.getUnits() : void 0, (a, l) => {
    a !== void 0 && l !== void 0 && e.notifyScopeChanged(t.scopeId);
  })), Zn(() => n.dispose());
}
function eC0() {
  return DT(Oeg);
}
var ebs,
  Oeg,
  tbs,
  nbs = L({
    "composerTranscriptFindContext.js"() {
      "use strict";

      E(), ut(), Fm(), _i(), Ve(), o_(), wXt(), ebs = L3(), Oeg = L3(), tbs = ys(!1);
    }
  });
function tC0(t) {
  const e = t.bottomInsetCtx ?? KIl();
  return Ie(YMi.Provider, {
    value: e,
    get children() {
      return Ie(exl.Provider, {
        value: {
          hasFocusWithin: () => t.hasFocusWithin(),
          setHasFocusWithin: n => t.setHasFocusWithin(n),
          location: () => t.location(),
          containerDimensions: () => t.containerDimensions()
        },
        get children() {
          return Ie(Neg, {
            get registry() {
              return t.transcriptFindRegistry;
            },
            get children() {
              return t.children;
            }
          });
        }
      });
    }
  });
}
function ibs() {
  const t = DT(exl);
  if (!t) throw new Error("useComposerPaneContext must be used within a ComposerPaneProvider");
  return t;
}
function JIl() {
  try {
    return ibs();
  } catch {
    return null;
  }
}
var exl,
  CXt = L({
    "useComposerPaneContext.js"() {
      "use strict";

      E(), ut(), _i(), XMi(), nbs(), exl = L3();
    }
  });
function Feg(t) {
  if (!t) return t;
  const e = C0(t).filter(r => r.trim().length > 0);
  if (e.length === 0) return t;
  let n = e[0].trim();
  const i = 100;
  if (n.length > i) {
    const r = n.lastIndexOf(" ", i);
    n = n.substring(0, r > 60 ? r : i) + "...";
  }
  return n;
}
function nC0(t) {
  const e = as(),
    n = JIl(),
    [i] = mtt(() => t.type === "mention-option" && t.mention.type === ro.code && t.mention.selectionPrecursor ? t.mention : void 0, async h => h && nsg(h, e), {
      initialValue: void 0
    }),
    r = vt(() => {
      if (t.type === "pill") return t.pill;
      const h = t.mention;
      let p, f, g, _, b, y;
      switch (h.type) {
        case ro.file:
          if (p = "file", h.selectionPrecursor) {
            const k = h.selectionPrecursor.uri,
              w = Uw0(k.path);
            if (f = {
              uri: k,
              text: h.name,
              isAgentTranscript: w
            }, w) {
              const T = qIl(Ta(k));
              b = h.tooltip || jw0(T, e.composerDataService);
            } else _ = k.path ?? "", b = e.labelService.getUriLabel(st.from(k), {
              relative: !0
            });
            y = T => {
              T && (T.preventDefault(), T.stopPropagation()), Czt(st.from(h.selectionPrecursor.uri), e, {
                openToSide: T?.altKey,
                preferNeighboringGroup: n?.location() === "editor"
              });
            };
          }
          g = h.tooltip || h.name;
          break;
        case ro.code:
          if (p = "code", h.selectionPrecursor) {
            const k = h.selectionPrecursor.initialRange ? {
                selectionStartLineNumber: h.selectionPrecursor.initialRange.startLineNumber,
                selectionStartColumn: h.selectionPrecursor.initialRange.startColumn,
                positionLineNumber: h.selectionPrecursor.initialRange.endLineNumber,
                positionColumn: h.selectionPrecursor.initialRange.endColumn
              } : void 0,
              w = i();
            f = {
              uri: h.selectionPrecursor.uri,
              range: k,
              text: w?.type === Hx.Code ? w.selectionWithoutUuid.text : h.name
            }, _ = h.selectionPrecursor.uri.path ?? "", k ? g = `${h.name} (${k.selectionStartLineNumber}-${k.positionLineNumber})` : g = h.name, b = `${e.labelService.getUriLabel(st.from(h.selectionPrecursor.uri), {
              relative: !0
            })}:L${h.selectionPrecursor.initialRange?.startLineNumber}-L${h.selectionPrecursor.initialRange?.endLineNumber}`, y = T => {
              T && (T.preventDefault(), T.stopPropagation());
              const I = st.from(h.selectionPrecursor.uri),
                A = h.selectionPrecursor.initialRange,
                P = A ? PZ(I, A) : I;
              Czt(P, e, {
                openToSide: T?.altKey,
                preferNeighboringGroup: n?.location() === "editor"
              });
            };
          }
          break;
        case ro.folder:
          p = "folder", f = h.secondaryText ? {
            relativePath: h.secondaryText.toString()
          } : void 0, g = h.name;
          break;
        case ro.agent_store:
          p = "folder", f = void 0, g = h.name;
          break;
        case ro.git_commit:
          p = "commit", h.commit && (f = h.commit, g = h.commit.message.length > nxl ? h.commit.message.slice(0, nxl) + "..." : h.commit.message, b = X8t("commit", h.commit), y = async k => {
            k && (k.preventDefault(), k.stopPropagation());
            const w = await e.gitContextService.getGitUpstreamURL();
            if (w) {
              const T = hJf(w.split("://")[1]),
                I = `${w}/${T}/${h.commit.sha}`;
              e.openerService.open(st.parse(I));
            }
          });
          break;
        case ro.current_pr:
        case ro.git_pr:
          p = "pr", h.pr && (f = {
            ...h.pr,
            augmented: !0
          }, g = `#${h.pr.number}`, b = X8t("pr", h.pr), y = async k => {
            k && (k.preventDefault(), k.stopPropagation());
            const w = await e.gitContextService.getGitUpstreamURL();
            if (w) {
              const T = pJf(w.split("://")[1]),
                I = `${w}/${T}/${h.pr.number}`;
              e.openerService.open(st.parse(I));
            }
          });
          break;
        case ro.git_diff:
          p = h.diff === kpe.TO_MAIN_FROM_BRANCH ? "diffToMain" : "diff", f = h.diff === kpe.TO_MAIN_FROM_BRANCH ? {
            title: "Diff with Main Branch",
            diffs: []
          } : {
            title: h.name || "Working State Diff",
            diffs: []
          }, g = p === "diffToMain" ? "Branch" : h.name, b = X8t(p, f, g);
          break;
        case ro.composer:
          p = "composer", f = h.composerId, g = h.name, b = X8t("composer", h.composerId, h.name);
          break;
        case ro.image:
          p = "image", h.selectionPrecursor && (f = {
            path: h.selectionPrecursor.uri.fsPath,
            uri: h.selectionPrecursor.uri
          }, b = X8t("image", f, h.name)), g = h.name;
          break;
        default:
          if (typeof h.type == "object" && "case" in h.type && h.type.case === "menu_action") return null;
          if (typeof h.type == "object" && "case" in h.type && h.type.case === "cursor_command") {
            const k = h.type;
            p = "cursorCommand", f = Feg(k.content) || k.filename, g = h.name, b = k.content || X8t("cursorCommand", k.filename, h.name), y = async T => {
              T && (T.preventDefault(), T.stopPropagation()), k.filename && (e.analyticsService.trackEvent("cursor_command.clicked_to_file", {
                commandName: k.filename,
                source: "command_preview"
              }), await e.cursorCommandsService.openCommand(k.filename, {
                openToSide: T?.altKey,
                preserveFocus: !1
              }));
            };
            break;
          } else if (typeof h.type == "object" && "case" in h.type && h.type.case === "cursor_skill") {
            const k = h.type;
            p = "cursorRules", f = Feg(k.content) || k.filename, g = h.name, b = k.content || X8t("cursorRules", k.filename), y = async T => {
              T && (T.preventDefault(), T.stopPropagation());
              const I = h.cursorRuleFilename ?? k.filename;
              I && (await e.cursorRulesService.openRule(I));
            };
            break;
          }
          return;
      }
      const S = {
        type: p,
        data: f,
        extraString: g,
        hoverText: b,
        onClick: y
      };
      return _ && (S.fileName = _), S;
    }),
    s = ["file", "code", "folder", "commit", "pr", "diff", "diffToMain", "composer", "docs", "image", "cursorRules", "cursorCommand"],
    o = jMn(),
    a = vt(() => {
      const h = r();
      return !h?.data || typeof h.data != "object" ? !1 : "isAgentTranscript" in h.data && h.data.isAgentTranscript === !0;
    }),
    l = vt(() => {
      const h = r();
      return h ? (h.type === "file" || h.type === "code") && !a() : !1;
    }),
    c = vt(() => {
      const h = r()?.hoverText;
      return h ? h.split("/").filter(f => f.length > 0) : [];
    }, void 0, {
      equals: (h, p) => h.length === p.length && h.every((f, g) => f === p[g])
    }),
    u = () => {
      const h = c(),
        p = 3,
        f = h.length > p,
        g = f ? h.slice(0, h.length - p).join("/") : null,
        _ = f ? h.slice(h.length - p) : h,
        b = _.length - 1;
      return (() => {
        var y = WMn();
        return y.style.setProperty("display", "flex"), y.style.setProperty("flex-direction", "column"), y.style.setProperty("font-size", "11px"), y.style.setProperty("color", "var(--vscode-list-deemphasizedForeground)"), y.style.setProperty("gap", "2px"), je(y, Ie(Bt, {
          when: g,
          get children() {
            var S = txl(),
              k = S.firstChild,
              w = k.nextSibling;
            return S.style.setProperty("white-space", "nowrap"), S.style.setProperty("display", "flex"), S.style.setProperty("align-items", "center"), S.style.setProperty("gap", "4px"), k.style.setProperty("width", "14px"), k.style.setProperty("height", "14px"), k.style.setProperty("display", "flex"), k.style.setProperty("align-items", "center"), k.style.setProperty("justify-content", "center"), k.style.setProperty("flex-shrink", "0"), je(k, Ie(AMe, {
              fileName: "",
              isFolder: !0,
              get workspaceContextService() {
                return e.workspaceContextService;
              },
              get modelService() {
                return e.modelService;
              },
              get languageService() {
                return e.languageService;
              },
              height: 14
            })), je(w, g), S;
          }
        }), null), je(y, Ie(Nu, {
          each: _,
          children: (S, k) => (() => {
            var w = txl(),
              T = w.firstChild,
              I = T.nextSibling;
            return w.style.setProperty("white-space", "nowrap"), w.style.setProperty("display", "flex"), w.style.setProperty("align-items", "center"), w.style.setProperty("gap", "4px"), T.style.setProperty("width", "14px"), T.style.setProperty("height", "14px"), T.style.setProperty("display", "flex"), T.style.setProperty("align-items", "center"), T.style.setProperty("justify-content", "center"), T.style.setProperty("flex-shrink", "0"), T.style.setProperty("margin-top", "-3px"), je(T, Ie(AMe, {
              get fileName() {
                return k() === b ? S : "";
              },
              get isFolder() {
                return k() !== b;
              },
              get workspaceContextService() {
                return e.workspaceContextService;
              },
              get modelService() {
                return e.modelService;
              },
              get languageService() {
                return e.languageService;
              },
              height: 14
            })), je(I, S), Wn(A => (A = `${(f ? k() + 1 : k()) * $eg}px`) != null ? w.style.setProperty("padding-left", A) : w.style.removeProperty("padding-left")), w;
          })()
        }), null), y;
      })();
    },
    d = vt(() => {
      const h = r()?.type;
      return h === "cursorCommand" || h === "cursorRules";
    });
  return Ie(Bt, {
    get when() {
      return Kr(() => !!r())() && s.includes(r().type);
    },
    get children() {
      return Ie(SVe, {
        get animationType() {
          return t.animationType ?? "fade";
        },
        get position() {
          return t.position;
        },
        get close() {
          return t.close;
        },
        get width() {
          return t.overrideWidth ?? (d() ? 380 : 280);
        },
        get anchor() {
          return t.anchor ?? "top";
        },
        get shouldMountInPortal() {
          return !t.position.isRelative;
        },
        marginToOverflowRoot: 16,
        get style() {
          return {
            padding: 0,
            "border-radius": "6px",
            "box-shadow": "0px 36px 50px 0px color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent), 0px 0px 3px 0px color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent), 0px 23px 16px 6px color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent)",
            background: "var(--vscode-editor-background)",
            outline: "1px solid var(--vscode-contrastActiveBorder)",
            border: "none",
            contain: "paint",
            ...t.style
          };
        },
        get nonBlockingDirection() {
          return t.nonBlockingDirection ?? "vertical";
        },
        get marginToNonBlockingRoot() {
          return t.marginToNonBlockingRoot ?? 3;
        },
        get nonBlockingRoot() {
          return t.nonBlockingRoot;
        },
        get onMouseEnter() {
          return t.onMouseEnter;
        },
        get onMouseLeave() {
          return t.onMouseLeave;
        },
        get isRelative() {
          return t.position.isRelative;
        },
        get children() {
          return [Ie(Bt, {
            get when() {
              return r().hoverText;
            },
            get children() {
              var h = Ueg(),
                p = h.firstChild;
              return p.addEventListener("click", f => {
                f.stopPropagation(), f.preventDefault();
                const g = r();
                g.onClick && !g.disablePillSelfClick && g.onClick(f), t.close(!0);
              }), je(p, Ie(Bt, {
                get when() {
                  return Kr(() => !!(r().fileName && o() && !a()))() && !l();
                },
                get children() {
                  var f = WMn();
                  return f.style.setProperty("width", "16px"), f.style.setProperty("margin-right", "-2px"), f.style.setProperty("display", "flex"), f.style.setProperty("align-items", "center"), f.style.setProperty("justify-content", "center"), f.style.setProperty("scale", "0.8"), je(f, Ie(AMe, {
                    get fileName() {
                      return r().fileName || "";
                    },
                    get workspaceContextService() {
                      return e.workspaceContextService;
                    },
                    get modelService() {
                      return e.modelService;
                    },
                    get languageService() {
                      return e.languageService;
                    }
                  })), f;
                }
              }), null), je(p, Ie(o2, {
                get children() {
                  return [Ie(Up, {
                    get when() {
                      return d();
                    },
                    get children() {
                      return Ie(VIl, {
                        get content() {
                          return r().hoverText || "";
                        },
                        style: {
                          "font-size": "12px",
                          "line-height": "1.5",
                          color: "var(--vscode-editor-foreground)",
                          width: "100%"
                        },
                        supportThemeIcons: !0,
                        supportHtml: !1,
                        isTrusted: !1
                      });
                    }
                  }), Ie(Up, {
                    get when() {
                      return l();
                    },
                    get children() {
                      return u();
                    }
                  }), Ie(Up, {
                    get when() {
                      return a();
                    },
                    get children() {
                      var f = WMn();
                      return f.style.setProperty("white-space", "pre-wrap"), f.style.setProperty("word-break", "break-word"), f.style.setProperty("font-size", "10px"), f.style.setProperty("color", "var(--vscode-list-deemphasizedForeground)"), je(f, () => r().hoverText), f;
                    }
                  }), Ie(Up, {
                    when: !0,
                    get children() {
                      var f = WMn();
                      return f.style.setProperty("white-space", "nowrap"), f.style.setProperty("text-overflow", "ellipsis"), f.style.setProperty("overflow", "hidden"), f.style.setProperty("font-size", "10px"), f.style.setProperty("color", "var(--vscode-list-deemphasizedForeground)"), je(f, () => r().hoverText), f;
                    }
                  })];
                }
              }), null), je(h, Ie(Bt, {
                get when() {
                  return t.showCloseButton;
                },
                get children() {
                  var f = Beg(),
                    g = f.firstChild;
                  return f.addEventListener("click", _ => {
                    _.stopPropagation(), _.preventDefault(), t.close(!0);
                  }), f.style.setProperty("cursor", "pointer"), f.style.setProperty("display", "flex"), f.style.setProperty("align-items", "center"), f.style.setProperty("justify-content", "center"), f.style.setProperty("padding", "2px"), f.style.setProperty("margin-right", "8px"), g.style.setProperty("font-size", "14px"), g.style.setProperty("color", "var(--vscode-list-deemphasizedForeground)"), Wn(() => Lr(g, ni.asClassName(yt.x))), f;
                }
              }), null), Wn(f => {
                var g = {
                    width: "100%",
                    "min-height": "20px",
                    ...(d() || a() || l() ? {
                      "max-height": "320px",
                      overflow: "auto",
                      "box-sizing": "border-box"
                    } : {
                      height: "20px",
                      overflow: "hidden"
                    }),
                    background: "var(--vscode-dropdown-background)",
                    display: "flex",
                    "align-items": d() || a() || l() ? "flex-start" : "center",
                    "justify-content": "space-between",
                    gap: "4px",
                    padding: d() ? "8px 10px" : l() ? "4px 6px" : "0 6px"
                  },
                  _ = {
                    display: "flex",
                    "flex-direction": d() ? "column" : "row",
                    "align-items": d() ? "stretch" : l() ? "flex-start" : "center",
                    gap: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                    width: "100%",
                    ...(l() ? {
                      opacity: 1
                    } : {})
                  };
                return f.e = Ka(h, g, f.e), f.t = Ka(p, _, f.t), f;
              }, {
                e: void 0,
                t: void 0
              }), h;
            }
          }), (() => {
            var h = jeg();
            return je(h, Ie(teg, {
              get hidePreview() {
                return t.close;
              },
              get pillProps() {
                return r();
              },
              hideButtons: !0,
              get minLines() {
                return t.minLines;
              },
              get maxLines() {
                return t.maxLines;
              },
              get minHeight() {
                return t.minHeight;
              },
              get maxHeight() {
                return t.maxHeight;
              },
              get startExpanded() {
                return t.startExpanded;
              }
            }), null), je(h, Ie(Bt, {
              get when() {
                return t.type === "mention-option" && t.ignoreReason;
              },
              get children() {
                var p = WMn();
                return p.addEventListener("click", f => {
                  f.stopPropagation(), f.preventDefault(), t.type === "mention-option" && t.mention.selectionPrecursor && (e.openerService.open(t.mention.selectionPrecursor.uri), t.close(!0));
                }), p.style.setProperty("position", "absolute"), p.style.setProperty("top", "0"), p.style.setProperty("left", "0"), p.style.setProperty("right", "0"), p.style.setProperty("bottom", "0"), p.style.setProperty("background-color", "var(--vscode-editor-background)"), p.style.setProperty("opacity", "0.9"), p.style.setProperty("display", "flex"), p.style.setProperty("align-items", "center"), p.style.setProperty("justify-content", "center"), p.style.setProperty("font-size", "12px"), p.style.setProperty("color", "var(--vscode-errorForeground)"), p.style.setProperty("border-radius", "2px"), p.style.setProperty("z-index", "1"), p.style.setProperty("border", "1px solid var(--vscode-commandCenter-inactiveBorder)"), p.style.setProperty("cursor", "pointer"), je(p, () => t.type === "mention-option" && t.ignoreReason?.type === "cursorIgnore" && t.ignoreReason.source === "globalIgnore" ? "Blocked by globalignore" : "Blocked by .cursorignore"), p;
              }
            }), null), h;
          })()];
        }
      });
    }
  });
}
var txl,
  WMn,
  Beg,
  Ueg,
  jeg,
  nxl,
  $eg,
  iC0 = L({
    "ComposerContextPreview.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), gJf(), Rr(), Da(), na(), Sn(), kc(), Fae(), Hm(), _w0(), BT(), Vo(), osg(), CVe(), beg(), UY(), $Mn(), _Mn(), Seg(), CXt(), LC(), txl = Ct("<div><div></div><span>"), WMn = Ct("<div>"), Beg = Ct("<div class=clickable><div>"), Ueg = Ct("<div><div class=clickable>"), jeg = Ct("<div class=relative>"), nxl = 20, $eg = 16;
    }
  }),
  Heg = L({
    "InputBoxElementSelection.css"() {}
  });
function rC0(t) {
  const e = vt(() => t.data),
    n = vt(() => e().changes || []);
  return (() => {
    var i = Weg(),
      r = i.firstChild,
      s = r.firstChild,
      o = s.firstChild,
      a = s.nextSibling;
    return je(s, () => e().changeCount, o), je(a, Ie(Nu, {
      get each() {
        return n();
      },
      children: l => (() => {
        var c = qeg(),
          u = c.firstChild,
          d = u.firstChild,
          h = d.firstChild,
          p = d.nextSibling,
          f = p.firstChild,
          g = f.firstChild,
          _ = g.nextSibling,
          b = _.nextSibling;
        return je(d, () => l.property, h), je(p, Ie(Bt, {
          get when() {
            return l.property.toLowerCase().includes("color");
          },
          get children() {
            var y = Geg();
            return Wn(S => (S = l.newValue) != null ? y.style.setProperty("background", S) : y.style.removeProperty("background")), y;
          }
        }), f), je(g, () => l.oldValue), je(b, () => l.newValue), c;
      })()
    })), Wn(l => Ka(i, t.style, l)), i;
  })();
}
var Weg,
  Geg,
  qeg,
  sC0 = L({
    "InputBoxBrowserChanges.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), Heg(), Weg = Ct("<div class=input-box-element-selection><div class=element-section><div class=element-section-title> CHANGES</div><div class=element-section-content>"), Geg = Ct("<span class=element-color-square>"), qeg = Ct('<div class=browser-change-item><div class=element-attribute-row><span class=element-attribute-name>:</span><div class=element-attribute-value-container><span class="element-attribute-value browser-change-value"><span class=browser-old-value></span><span class=browser-arrow>\u2192</span><span class=browser-new-value>');
    }
  });
function zeg(t) {
  const e = vt(() => t.selection),
    n = vt(() => {
      try {
        return JSON.parse(e().extra || "{}");
      } catch (o) {
        return console.error("Error parsing element data:", o), {};
      }
    }),
    i = vt(() => n().attributes || []),
    r = vt(() => n().styles || {}),
    s = vt(() => n().rect || null);
  return (() => {
    var o = Jeg(),
      a = o.firstChild,
      l = a.firstChild,
      c = l.nextSibling,
      u = c.firstChild,
      d = u.firstChild,
      h = u.nextSibling,
      p = a.nextSibling,
      f = p.firstChild,
      g = f.nextSibling,
      _ = g.firstChild;
    return je(u, () => e().element, null), je(c, Ie(Bt, {
      get when() {
        return n().id;
      },
      get children() {
        var b = Veg(),
          y = b.firstChild,
          S = y.nextSibling,
          k = S.nextSibling;
        return je(b, () => n().id, S), b;
      }
    }), h), je(c, Ie(Bt, {
      get when() {
        return n().className;
      },
      get children() {
        var b = Keg(),
          y = b.firstChild,
          S = y.nextSibling,
          k = S.nextSibling;
        return je(b, () => n().className, S), b;
      }
    }), h), je(_, () => e().xpath), je(o, Ie(Bt, {
      get when() {
        return i().length > 0;
      },
      get children() {
        var b = Yeg(),
          y = b.firstChild,
          S = y.nextSibling;
        return je(S, Ie(Nu, {
          get each() {
            return i();
          },
          children: k => (() => {
            var w = rxl(),
              T = w.firstChild,
              I = T.firstChild,
              A = T.nextSibling,
              P = A.firstChild;
            return je(T, () => k.name, I), je(A, Ie(Bt, {
              get when() {
                return k.name.toLowerCase().includes("color");
              },
              get children() {
                var M = ixl();
                return Wn(N => (N = k.value) != null ? M.style.setProperty("background", N) : M.style.removeProperty("background")), M;
              }
            }), P), je(P, () => k.value), w;
          })()
        })), b;
      }
    }), null), je(o, Ie(Bt, {
      get when() {
        return Object.keys(r()).length > 0;
      },
      get children() {
        var b = Xeg(),
          y = b.firstChild,
          S = y.nextSibling;
        return je(S, Ie(Nu, {
          get each() {
            return Object.entries(r()).slice(0, 20);
          },
          children: ([k, w]) => (() => {
            var T = rxl(),
              I = T.firstChild,
              A = I.firstChild,
              P = I.nextSibling,
              M = P.firstChild;
            return je(I, k, A), je(P, Ie(Bt, {
              get when() {
                return k.toLowerCase().includes("color");
              },
              get children() {
                var N = ixl();
                return w != null ? N.style.setProperty("background", w) : N.style.removeProperty("background"), N;
              }
            }), M), je(M, w), T;
          })()
        })), b;
      }
    }), null), je(o, Ie(Bt, {
      get when() {
        return s();
      },
      get children() {
        var b = Qeg(),
          y = b.firstChild,
          S = y.nextSibling,
          k = S.firstChild,
          w = k.firstChild,
          T = w.nextSibling,
          I = T.firstChild,
          A = k.nextSibling,
          P = A.firstChild,
          M = P.nextSibling,
          N = M.firstChild,
          O = A.nextSibling,
          U = O.firstChild,
          j = U.nextSibling,
          $ = j.firstChild,
          H = O.nextSibling,
          W = H.firstChild,
          z = W.nextSibling,
          K = z.firstChild;
        return je(T, () => s().top, I), je(M, () => s().left, N), je(j, () => s().width, $), je(z, () => s().height, K), b;
      }
    }), null), je(o, Ie(Bt, {
      get when() {
        return e().textContent;
      },
      get children() {
        var b = Zeg(),
          y = b.firstChild,
          S = y.nextSibling,
          k = S.firstChild;
        return je(k, () => e().textContent), b;
      }
    }), null), Wn(b => Ka(o, t.style, b)), o;
  })();
}
var Veg,
  Keg,
  Yeg,
  Xeg,
  Qeg,
  Zeg,
  Jeg,
  ixl,
  rxl,
  oC0 = L({
    "InputBoxElementSelection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), Heg(), Veg = Ct('<span class=element-attr> id="<!>"'), Keg = Ct('<span class=element-attr> class="<!>"'), Yeg = Ct("<div class=element-section><div class=element-section-title>ATTRIBUTES</div><div class=element-section-content>"), Xeg = Ct("<div class=element-section><div class=element-section-title>COMPUTED STYLES</div><div class=element-section-content>"), Qeg = Ct("<div class=element-section><div class=element-section-title>POSITION & SIZE</div><div class=element-section-content><div class=element-attribute-row><span class=element-attribute-name>top:</span><span class=element-attribute-value>px</span></div><div class=element-attribute-row><span class=element-attribute-name>left:</span><span class=element-attribute-value>px</span></div><div class=element-attribute-row><span class=element-attribute-name>width:</span><span class=element-attribute-value>px</span></div><div class=element-attribute-row><span class=element-attribute-name>height:</span><span class=element-attribute-value>px"), Zeg = Ct("<div class=element-section><div class=element-section-title>INNER TEXT</div><div class=element-section-content><div class=element-text-content>"), Jeg = Ct("<div class=input-box-element-selection><div class=element-section><div class=element-section-title>ELEMENT</div><div class=element-tag-container><span class=element-tag>&lt;</span><span class=element-tag>&gt;</span></div></div><div class=element-section><div class=element-section-title>PATH</div><div class=element-section-content><div class=element-path>"), ixl = Ct("<span class=element-color-square>"), rxl = Ct("<div class=element-attribute-row><span class=element-attribute-name>:</span><div class=element-attribute-value-container><span class=element-attribute-value>");
    }
  });
import etg, { useCallback as sxl, useEffect as ttg, useMemo as aC0, useRef as GMn, useState as oxl } from "./react-runtime/react/esm-index-production.js";
function lC0(t) {
  const {
    sections: e,
    expandedSections: n,
    isSearching: i,
    hasAddSkill: r
  } = t;
  if (e.length === 0) return 0;
  let s = 0;
  for (const o of e) {
    const a = o.items.length;
    if (i || a <= LIi) {
      s += a;
      continue;
    }
    n.has(o.title) ? s += a : s += LIi + 1;
  }
  return r && (s += 1), s;
}