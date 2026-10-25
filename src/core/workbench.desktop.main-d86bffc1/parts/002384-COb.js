function COb(e) {
  const t = xr(),
    n = vYo(),
    [i] = KYe(() => e.type === "mention-option" && e.mention.type === Xr.code && e.mention.selectionPrecursor ? e.mention : void 0, async p => p && fOp(p, t), {
      initialValue: void 0
    }),
    r = He(() => {
      if (e.type === "pill") return e.pill;
      const p = e.mention;
      let g, f, v, b, y, w;
      switch (p.type) {
        case Xr.file:
          if (g = "file", p.selectionPrecursor) {
            const x = p.selectionPrecursor.uri,
              A = X2b(x.path);
            if (f = {
              uri: x,
              text: p.name,
              isAgentTranscript: A
            }, A) {
              const M = hYo(_o(x));
              y = p.tooltip || Z2b(M, t.composerDataService);
            } else b = x.path ?? "", y = t.labelService.getUriLabel(Ae.from(x), {
              relative: !0
            });
            w = M => {
              M && (M.preventDefault(), M.stopPropagation()), $Ct(Ae.from(p.selectionPrecursor.uri), t, {
                openToSide: M?.altKey,
                preferNeighboringGroup: n?.location() === "editor"
              });
            };
          }
          v = p.tooltip || p.name;
          break;
        case Xr.code:
          if (g = "code", p.selectionPrecursor) {
            const x = p.selectionPrecursor.initialRange ? {
                selectionStartLineNumber: p.selectionPrecursor.initialRange.startLineNumber,
                selectionStartColumn: p.selectionPrecursor.initialRange.startColumn,
                positionLineNumber: p.selectionPrecursor.initialRange.endLineNumber,
                positionColumn: p.selectionPrecursor.initialRange.endColumn
              } : void 0,
              A = i();
            f = {
              uri: p.selectionPrecursor.uri,
              range: x,
              text: A?.type === C1.Code ? A.selectionWithoutUuid.text : p.name
            }, b = p.selectionPrecursor.uri.path ?? "", x ? v = `${p.name} (${x.selectionStartLineNumber}-${x.positionLineNumber})` : v = p.name, y = `${t.labelService.getUriLabel(Ae.from(p.selectionPrecursor.uri), {
              relative: !0
            })}:L${p.selectionPrecursor.initialRange?.startLineNumber}-L${p.selectionPrecursor.initialRange?.endLineNumber}`, w = M => {
              M && (M.preventDefault(), M.stopPropagation());
              const D = Ae.from(p.selectionPrecursor.uri),
                L = p.selectionPrecursor.initialRange,
                O = L ? q3(D, L) : D;
              $Ct(O, t, {
                openToSide: M?.altKey,
                preferNeighboringGroup: n?.location() === "editor"
              });
            };
          }
          break;
        case Xr.folder:
          g = "folder", f = p.secondaryText ? {
            relativePath: p.secondaryText.toString()
          } : void 0, v = p.name;
          break;
        case Xr.agent_store:
          g = "folder", f = void 0, v = p.name;
          break;
        case Xr.git_commit:
          g = "commit", p.commit && (f = p.commit, v = p.commit.message.length > iOp ? p.commit.message.slice(0, iOp) + "..." : p.commit.message, y = Lvt("commit", p.commit), w = async x => {
            x && (x.preventDefault(), x.stopPropagation());
            const A = await t.gitContextService.getGitUpstreamURL();
            if (A) {
              const M = VNb(A.split("://")[1]),
                D = `${A}/${M}/${p.commit.sha}`;
              t.openerService.open(Ae.parse(D));
            }
          });
          break;
        case Xr.current_pr:
        case Xr.git_pr:
          g = "pr", p.pr && (f = {
            ...p.pr,
            augmented: !0
          }, v = `#${p.pr.number}`, y = Lvt("pr", p.pr), w = async x => {
            x && (x.preventDefault(), x.stopPropagation());
            const A = await t.gitContextService.getGitUpstreamURL();
            if (A) {
              const M = qNb(A.split("://")[1]),
                D = `${A}/${M}/${p.pr.number}`;
              t.openerService.open(Ae.parse(D));
            }
          });
          break;
        case Xr.git_diff:
          g = p.diff === Ite.TO_MAIN_FROM_BRANCH ? "diffToMain" : "diff", f = p.diff === Ite.TO_MAIN_FROM_BRANCH ? {
            title: "Diff with Main Branch",
            diffs: []
          } : {
            title: p.name || "Working State Diff",
            diffs: []
          }, v = g === "diffToMain" ? "Branch" : p.name, y = Lvt(g, f, v);
          break;
        case Xr.composer:
          g = "composer", f = p.composerId, v = p.name, y = Lvt("composer", p.composerId, p.name);
          break;
        case Xr.image:
          g = "image", p.selectionPrecursor && (f = {
            path: p.selectionPrecursor.uri.fsPath,
            uri: p.selectionPrecursor.uri
          }, y = Lvt("image", f, p.name)), v = p.name;
          break;
        default:
          if (typeof p.type == "object" && "case" in p.type && p.type.case === "menu_action") return null;
          if (typeof p.type == "object" && "case" in p.type && p.type.case === "cursor_command") {
            const x = p.type;
            g = "cursorCommand", f = rOp(x.content) || x.filename, v = p.name, y = x.content || Lvt("cursorCommand", x.filename, p.name), w = async M => {
              M && (M.preventDefault(), M.stopPropagation()), x.filename && (t.analyticsService.trackEvent("cursor_command.clicked_to_file", {
                commandName: x.filename,
                source: "command_preview"
              }), await t.cursorCommandsService.openCommand(x.filename, {
                openToSide: M?.altKey,
                preserveFocus: !1
              }));
            };
            break;
          } else if (typeof p.type == "object" && "case" in p.type && p.type.case === "cursor_skill") {
            const x = p.type;
            g = "cursorRules", f = rOp(x.content) || x.filename, v = p.name, y = x.content || Lvt("cursorRules", x.filename), w = async M => {
              M && (M.preventDefault(), M.stopPropagation());
              const D = p.cursorRuleFilename ?? x.filename;
              D && (await t.cursorRulesService.openRule(D));
            };
            break;
          }
          return;
      }
      const E = {
        type: g,
        data: f,
        extraString: v,
        hoverText: y,
        onClick: w
      };
      return b && (E.fileName = b), E;
    }),
    s = ["file", "code", "folder", "commit", "pr", "diff", "diffToMain", "composer", "docs", "image", "cursorRules", "cursorCommand"],
    o = SEt(),
    a = He(() => {
      const p = r();
      return !p?.data || typeof p.data != "object" ? !1 : "isAgentTranscript" in p.data && p.data.isAgentTranscript === !0;
    }),
    c = He(() => {
      const p = r();
      return p ? (p.type === "file" || p.type === "code") && !a() : !1;
    }),
    l = He(() => {
      const p = r()?.hoverText;
      return p ? p.split("/").filter(f => f.length > 0) : [];
    }, void 0, {
      equals: (p, g) => p.length === g.length && p.every((f, v) => f === g[v])
    }),
    u = () => {
      const p = l(),
        g = 3,
        f = p.length > g,
        v = f ? p.slice(0, p.length - g).join("/") : null,
        b = f ? p.slice(p.length - g) : p,
        y = b.length - 1;
      return (() => {
        var w = WHn();
        return w.style.setProperty("display", "flex"), w.style.setProperty("flex-direction", "column"), w.style.setProperty("font-size", "11px"), w.style.setProperty("color", "var(--vscode-list-deemphasizedForeground)"), w.style.setProperty("gap", "2px"), Fe(w, _e(Dt, {
          when: v,
          get children() {
            var E = nOp(),
              x = E.firstChild,
              A = x.nextSibling;
            return E.style.setProperty("white-space", "nowrap"), E.style.setProperty("display", "flex"), E.style.setProperty("align-items", "center"), E.style.setProperty("gap", "4px"), x.style.setProperty("width", "14px"), x.style.setProperty("height", "14px"), x.style.setProperty("display", "flex"), x.style.setProperty("align-items", "center"), x.style.setProperty("justify-content", "center"), x.style.setProperty("flex-shrink", "0"), Fe(x, _e(Epe, {
              fileName: "",
              isFolder: !0,
              get workspaceContextService() {
                return t.workspaceContextService;
              },
              get modelService() {
                return t.modelService;
              },
              get languageService() {
                return t.languageService;
              },
              height: 14
            })), Fe(A, v), E;
          }
        }), null), Fe(w, _e(Nm, {
          each: b,
          children: (E, x) => (() => {
            var A = nOp(),
              M = A.firstChild,
              D = M.nextSibling;
            return A.style.setProperty("white-space", "nowrap"), A.style.setProperty("display", "flex"), A.style.setProperty("align-items", "center"), A.style.setProperty("gap", "4px"), M.style.setProperty("width", "14px"), M.style.setProperty("height", "14px"), M.style.setProperty("display", "flex"), M.style.setProperty("align-items", "center"), M.style.setProperty("justify-content", "center"), M.style.setProperty("flex-shrink", "0"), M.style.setProperty("margin-top", "-3px"), Fe(M, _e(Epe, {
              get fileName() {
                return x() === y ? E : "";
              },
              get isFolder() {
                return x() !== y;
              },
              get workspaceContextService() {
                return t.workspaceContextService;
              },
              get modelService() {
                return t.modelService;
              },
              get languageService() {
                return t.languageService;
              },
              height: 14
            })), Fe(D, E), Dn(L => (L = `${(f ? x() + 1 : x()) * wOb}px`) != null ? A.style.setProperty("padding-left", L) : A.style.removeProperty("padding-left")), A;
          })()
        }), null), w;
      })();
    },
    h = He(() => {
      const p = r()?.type;
      return p === "cursorCommand" || p === "cursorRules";
    });
  return _e(Dt, {
    get when() {
      return Wr(() => !!r())() && s.includes(r().type);
    },
    get children() {
      return _e(r8n, {
        get animationType() {
          return e.animationType ?? "fade";
        },
        get position() {
          return e.position;
        },
        get close() {
          return e.close;
        },
        get width() {
          return e.overrideWidth ?? (h() ? 380 : 280);
        },
        get anchor() {
          return e.anchor ?? "top";
        },
        get shouldMountInPortal() {
          return !e.position.isRelative;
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
            ...e.style
          };
        },
        get nonBlockingDirection() {
          return e.nonBlockingDirection ?? "vertical";
        },
        get marginToNonBlockingRoot() {
          return e.marginToNonBlockingRoot ?? 3;
        },
        get nonBlockingRoot() {
          return e.nonBlockingRoot;
        },
        get onMouseEnter() {
          return e.onMouseEnter;
        },
        get onMouseLeave() {
          return e.onMouseLeave;
        },
        get isRelative() {
          return e.position.isRelative;
        },
        get children() {
          return [_e(Dt, {
            get when() {
              return r().hoverText;
            },
            get children() {
              var p = SOb(),
                g = p.firstChild;
              return g.addEventListener("click", f => {
                f.stopPropagation(), f.preventDefault();
                const v = r();
                v.onClick && !v.disablePillSelfClick && v.onClick(f), e.close(!0);
              }), Fe(g, _e(Dt, {
                get when() {
                  return Wr(() => !!(r().fileName && o() && !a()))() && !c();
                },
                get children() {
                  var f = WHn();
                  return f.style.setProperty("width", "16px"), f.style.setProperty("margin-right", "-2px"), f.style.setProperty("display", "flex"), f.style.setProperty("align-items", "center"), f.style.setProperty("justify-content", "center"), f.style.setProperty("scale", "0.8"), Fe(f, _e(Epe, {
                    get fileName() {
                      return r().fileName || "";
                    },
                    get workspaceContextService() {
                      return t.workspaceContextService;
                    },
                    get modelService() {
                      return t.modelService;
                    },
                    get languageService() {
                      return t.languageService;
                    }
                  })), f;
                }
              }), null), Fe(g, _e(XT, {
                get children() {
                  return [_e(Gd, {
                    get when() {
                      return h();
                    },
                    get children() {
                      return _e(u6o, {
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
                  }), _e(Gd, {
                    get when() {
                      return c();
                    },
                    get children() {
                      return u();
                    }
                  }), _e(Gd, {
                    get when() {
                      return a();
                    },
                    get children() {
                      var f = WHn();
                      return f.style.setProperty("white-space", "pre-wrap"), f.style.setProperty("word-break", "break-word"), f.style.setProperty("font-size", "10px"), f.style.setProperty("color", "var(--vscode-list-deemphasizedForeground)"), Fe(f, () => r().hoverText), f;
                    }
                  }), _e(Gd, {
                    when: !0,
                    get children() {
                      var f = WHn();
                      return f.style.setProperty("white-space", "nowrap"), f.style.setProperty("text-overflow", "ellipsis"), f.style.setProperty("overflow", "hidden"), f.style.setProperty("font-size", "10px"), f.style.setProperty("color", "var(--vscode-list-deemphasizedForeground)"), Fe(f, () => r().hoverText), f;
                    }
                  })];
                }
              }), null), Fe(p, _e(Dt, {
                get when() {
                  return e.showCloseButton;
                },
                get children() {
                  var f = yOb(),
                    v = f.firstChild;
                  return f.addEventListener("click", b => {
                    b.stopPropagation(), b.preventDefault(), e.close(!0);
                  }), f.style.setProperty("cursor", "pointer"), f.style.setProperty("display", "flex"), f.style.setProperty("align-items", "center"), f.style.setProperty("justify-content", "center"), f.style.setProperty("padding", "2px"), f.style.setProperty("margin-right", "8px"), v.style.setProperty("font-size", "14px"), v.style.setProperty("color", "var(--vscode-list-deemphasizedForeground)"), Dn(() => Ki(v, Ft.asClassName(Oe.x))), f;
                }
              }), null), Dn(f => {
                var v = {
                    width: "100%",
                    "min-height": "20px",
                    ...(h() || a() || c() ? {
                      "max-height": "320px",
                      overflow: "auto",
                      "box-sizing": "border-box"
                    } : {
                      height: "20px",
                      overflow: "hidden"
                    }),
                    background: "var(--vscode-dropdown-background)",
                    display: "flex",
                    "align-items": h() || a() || c() ? "flex-start" : "center",
                    "justify-content": "space-between",
                    gap: "4px",
                    padding: h() ? "8px 10px" : c() ? "4px 6px" : "0 6px"
                  },
                  b = {
                    display: "flex",
                    "flex-direction": h() ? "column" : "row",
                    "align-items": h() ? "stretch" : c() ? "flex-start" : "center",
                    gap: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                    width: "100%",
                    ...(c() ? {
                      opacity: 1
                    } : {})
                  };
                return f.e = Oa(p, v, f.e), f.t = Oa(g, b, f.t), f;
              }, {
                e: void 0,
                t: void 0
              }), p;
            }
          }), (() => {
            var p = kOb();
            return Fe(p, _e(A2b, {
              get hidePreview() {
                return e.close;
              },
              get pillProps() {
                return r();
              },
              hideButtons: !0,
              get minLines() {
                return e.minLines;
              },
              get maxLines() {
                return e.maxLines;
              },
              get minHeight() {
                return e.minHeight;
              },
              get maxHeight() {
                return e.maxHeight;
              },
              get startExpanded() {
                return e.startExpanded;
              }
            }), null), Fe(p, _e(Dt, {
              get when() {
                return e.type === "mention-option" && e.ignoreReason;
              },
              get children() {
                var g = WHn();
                return g.addEventListener("click", f => {
                  f.stopPropagation(), f.preventDefault(), e.type === "mention-option" && e.mention.selectionPrecursor && (t.openerService.open(e.mention.selectionPrecursor.uri), e.close(!0));
                }), g.style.setProperty("position", "absolute"), g.style.setProperty("top", "0"), g.style.setProperty("left", "0"), g.style.setProperty("right", "0"), g.style.setProperty("bottom", "0"), g.style.setProperty("background-color", "var(--vscode-editor-background)"), g.style.setProperty("opacity", "0.9"), g.style.setProperty("display", "flex"), g.style.setProperty("align-items", "center"), g.style.setProperty("justify-content", "center"), g.style.setProperty("font-size", "12px"), g.style.setProperty("color", "var(--vscode-errorForeground)"), g.style.setProperty("border-radius", "2px"), g.style.setProperty("z-index", "1"), g.style.setProperty("border", "1px solid var(--vscode-commandCenter-inactiveBorder)"), g.style.setProperty("cursor", "pointer"), Fe(g, () => e.type === "mention-option" && e.ignoreReason?.type === "cursorIgnore" && e.ignoreReason.source === "globalIgnore" ? "Blocked by globalignore" : "Blocked by .cursorignore"), g;
              }
            }), null), p;
          })()];
        }
      });
    }
  });
}
Tg(), CC(), wXt(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var TOb = Et("<div class=input-box-element-selection><div class=element-section><div class=element-section-title> CHANGES</div><div class=element-section-content>"),
  EOb = Et("<span class=element-color-square>"),
  IOb = Et('<div class=browser-change-item><div class=element-attribute-row><span class=element-attribute-name>:</span><div class=element-attribute-value-container><span class="element-attribute-value browser-change-value"><span class=browser-old-value></span><span class=browser-arrow>\u2192</span><span class=browser-new-value>');
function xOb(e) {
  const t = He(() => e.data),
    n = He(() => t().changes || []);
  return (() => {
    var i = TOb(),
      r = i.firstChild,
      s = r.firstChild,
      o = s.firstChild,
      a = s.nextSibling;
    return Fe(s, () => t().changeCount, o), Fe(a, _e(Nm, {
      get each() {
        return n();
      },
      children: c => (() => {
        var l = IOb(),
          u = l.firstChild,
          h = u.firstChild,
          p = h.firstChild,
          g = h.nextSibling,
          f = g.firstChild,
          v = f.firstChild,
          b = v.nextSibling,
          y = b.nextSibling;
        return Fe(h, () => c.property, p), Fe(g, _e(Dt, {
          get when() {
            return c.property.toLowerCase().includes("color");
          },
          get children() {
            var w = EOb();
            return Dn(E => (E = c.newValue) != null ? w.style.setProperty("background", E) : w.style.removeProperty("background")), w;
          }
        }), f), Fe(v, () => c.oldValue), Fe(y, () => c.newValue), l;
      })()
    })), Dn(c => Oa(i, e.style, c)), i;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var AOb = Et('<span class=element-attr> id="<!>"'),
  ROb = Et('<span class=element-attr> class="<!>"'),
  MOb = Et("<div class=element-section><div class=element-section-title>ATTRIBUTES</div><div class=element-section-content>"),
  DOb = Et("<div class=element-section><div class=element-section-title>COMPUTED STYLES</div><div class=element-section-content>"),
  POb = Et("<div class=element-section><div class=element-section-title>POSITION & SIZE</div><div class=element-section-content><div class=element-attribute-row><span class=element-attribute-name>top:</span><span class=element-attribute-value>px</span></div><div class=element-attribute-row><span class=element-attribute-name>left:</span><span class=element-attribute-value>px</span></div><div class=element-attribute-row><span class=element-attribute-name>width:</span><span class=element-attribute-value>px</span></div><div class=element-attribute-row><span class=element-attribute-name>height:</span><span class=element-attribute-value>px"),
  LOb = Et("<div class=element-section><div class=element-section-title>INNER TEXT</div><div class=element-section-content><div class=element-text-content>"),
  NOb = Et("<div class=input-box-element-selection><div class=element-section><div class=element-section-title>ELEMENT</div><div class=element-tag-container><span class=element-tag>&lt;</span><span class=element-tag>&gt;</span></div></div><div class=element-section><div class=element-section-title>PATH</div><div class=element-section-content><div class=element-path>"),
  sOp = Et("<span class=element-color-square>"),
  oOp = Et("<div class=element-attribute-row><span class=element-attribute-name>:</span><div class=element-attribute-value-container><span class=element-attribute-value>");
function aOp(e) {
  const t = He(() => e.selection),
    n = He(() => {
      try {
        return JSON.parse(t().extra || "{}");
      } catch (o) {
        return console.error("Error parsing element data:", o), {};
      }
    }),
    i = He(() => n().attributes || []),
    r = He(() => n().styles || {}),
    s = He(() => n().rect || null);
  return (() => {
    var o = NOb(),
      a = o.firstChild,
      c = a.firstChild,
      l = c.nextSibling,
      u = l.firstChild,
      h = u.firstChild,
      p = u.nextSibling,
      g = a.nextSibling,
      f = g.firstChild,
      v = f.nextSibling,
      b = v.firstChild;
    return Fe(u, () => t().element, null), Fe(l, _e(Dt, {
      get when() {
        return n().id;
      },
      get children() {
        var y = AOb(),
          w = y.firstChild,
          E = w.nextSibling,
          x = E.nextSibling;
        return Fe(y, () => n().id, E), y;
      }
    }), p), Fe(l, _e(Dt, {
      get when() {
        return n().className;
      },
      get children() {
        var y = ROb(),
          w = y.firstChild,
          E = w.nextSibling,
          x = E.nextSibling;
        return Fe(y, () => n().className, E), y;
      }
    }), p), Fe(b, () => t().xpath), Fe(o, _e(Dt, {
      get when() {
        return i().length > 0;
      },
      get children() {
        var y = MOb(),
          w = y.firstChild,
          E = w.nextSibling;
        return Fe(E, _e(Nm, {
          get each() {
            return i();
          },
          children: x => (() => {
            var A = oOp(),
              M = A.firstChild,
              D = M.firstChild,
              L = M.nextSibling,
              O = L.firstChild;
            return Fe(M, () => x.name, D), Fe(L, _e(Dt, {
              get when() {
                return x.name.toLowerCase().includes("color");
              },
              get children() {
                var F = sOp();
                return Dn(H => (H = x.value) != null ? F.style.setProperty("background", H) : F.style.removeProperty("background")), F;
              }
            }), O), Fe(O, () => x.value), A;
          })()
        })), y;
      }
    }), null), Fe(o, _e(Dt, {
      get when() {
        return Object.keys(r()).length > 0;
      },
      get children() {
        var y = DOb(),
          w = y.firstChild,
          E = w.nextSibling;
        return Fe(E, _e(Nm, {
          get each() {
            return Object.entries(r()).slice(0, 20);
          },
          children: ([x, A]) => (() => {
            var M = oOp(),
              D = M.firstChild,
              L = D.firstChild,
              O = D.nextSibling,
              F = O.firstChild;
            return Fe(D, x, L), Fe(O, _e(Dt, {
              get when() {
                return x.toLowerCase().includes("color");
              },
              get children() {
                var H = sOp();
                return A != null ? H.style.setProperty("background", A) : H.style.removeProperty("background"), H;
              }
            }), F), Fe(F, A), M;
          })()
        })), y;
      }
    }), null), Fe(o, _e(Dt, {
      get when() {
        return s();
      },
      get children() {
        var y = POb(),
          w = y.firstChild,
          E = w.nextSibling,
          x = E.firstChild,
          A = x.firstChild,
          M = A.nextSibling,
          D = M.firstChild,
          L = x.nextSibling,
          O = L.firstChild,
          F = O.nextSibling,
          H = F.firstChild,
          B = L.nextSibling,
          G = B.firstChild,
          j = G.nextSibling,
          q = j.firstChild,
          z = B.nextSibling,
          Y = z.firstChild,
          Z = Y.nextSibling,
          X = Z.firstChild;
        return Fe(M, () => s().top, D), Fe(F, () => s().left, H), Fe(j, () => s().width, q), Fe(Z, () => s().height, X), y;
      }
    }), null), Fe(o, _e(Dt, {
      get when() {
        return t().textContent;
      },
      get children() {
        var y = LOb(),
          w = y.firstChild,
          E = w.nextSibling,
          x = E.firstChild;
        return Fe(x, () => t().textContent), y;
      }
    }), null), Dn(y => Oa(o, e.style, y)), o;
  })();
}
T1t(), I(), a_(), mi();
import cOp, { useCallback as _Yo, useEffect as lOp, useMemo as OOb, useRef as GQt, useState as bYo } from "./react-runtime/react/esm-index-production.js";
function FOb(e) {
  const {
    sections: t,
    expandedSections: n,
    isSearching: i,
    hasAddSkill: r
  } = e;
  if (t.length === 0) return 0;
  let s = 0;
  for (const o of t) {
    const a = o.items.length;
    if (i || a <= c5n) {
      s += a;
      continue;
    }
    n.has(o.title) ? s += a : s += c5n + 1;
  }
  return r && (s += 1), s;
}
function BOb(e) {
  const {
      portalElement: t,
      anchorElement: n,
      placement: i,
      onClose: r,
      sections: s,
      isLoading: o,
      isSearching: a,
      onAddSkill: c
    } = e,
    [l, u] = bYo(!0),
    [h, p] = bYo(0),
    [g, f] = bYo(() => new Set()),
    v = GQt(null);
  v.current = n ?? null;
  const b = OOb(() => FOb({
      sections: s,
      expandedSections: g,
      isSearching: a,
      hasAddSkill: !!c
    }), [s, g, a, c]),
    y = GQt(b);
  y.current = b;
  const w = GQt(a),
    E = GQt(s),
    x = w.current !== a,
    A = E.current !== s;
  w.current = a, E.current = s, lOp(() => {
    let G = h;
    b === 0 ? G = null : x || h === null && A ? G = 0 : h !== null && h >= b && (G = b - 1), G !== h && p(G);
  }, [h, b, x, A]);
  const M = _Yo(G => {
      G.onSelect();
    }, []),
    D = _Yo(() => {
      u(!1), r();
    }, [r]),
    L = _Yo(G => {
      u(G), G || r();
    }, [r]),
    O = G => {
      const j = Bbh(s, g, {
        isSearching: a,
        index: G,
        hasAddSkill: !!c
      });
      if (j !== null) switch (j.kind) {
        case "item":
          M(j.item), D();
          break;
        case "addSkill":
          c?.(), D();
          break;
        case "showMore":
          {
            const q = new Set(g);
            q.has(j.sectionExpansionKey) ? q.delete(j.sectionExpansionKey) : q.add(j.sectionExpansionKey), f(q);
            break;
          }
      }
    },
    F = GQt(O);
  F.current = O;
  const H = GQt(h);
  H.current = h, lOp(() => {
    if (!l) return;
    function G(j) {
      const q = y.current,
        z = j.ctrlKey && !j.metaKey && (j.key === "n" || j.key === "j"),
        Y = j.ctrlKey && !j.metaKey && (j.key === "p" || j.key === "k"),
        Z = j.key === "ArrowDown" || z,
        X = j.key === "ArrowUp" || Y;
      if (Z || X) {
        if (j.preventDefault(), j.stopPropagation(), q === 0) return;
        const K = Z ? 1 : -1;
        p(Q => Q === null ? K === 1 ? 0 : q - 1 : (Q + K + q) % q);
        return;
      }
      switch (j.key) {
        case "Enter":
        case "Tab":
          {
            j.preventDefault(), j.stopPropagation();
            const Q = document.querySelector(".ui-slash-menu__content")?.querySelector('[data-focused="true"]');
            Q ? Q.click() : H.current !== null && F.current(H.current);
            break;
          }
        case "Escape":
          j.preventDefault(), j.stopPropagation(), D();
          break;
      }
    }
    return document.addEventListener("keydown", G, !0), () => {
      document.removeEventListener("keydown", G, !0);
    };
  }, [l, D]);
  const B = {
    open: l,
    onOpenChange: L,
    onClose: D,
    anchorRef: v,
    placement: i,
    sections: s,
    onItemSelect: M,
    selectedIndex: h,
    onSelectedIndexChange: p,
    onAddSkill: c,
    expandedSections: g,
    onExpandedSectionsChange: f,
    isSearching: a,
    virtualized: a,
    preserveSelectedItemOnUpdate: !1,
    isLoading: o
  };
  return cOp.createElement(i8, {
    root: t,
    children: cOp.createElement(lm_, B)
  });
}
v0(), ho(), nZt(), I(), Ve(), Ve(), ti(), s8n();
function UOb(e) {
  const [t, n] = $t(null),
    [i, r] = $t(null);
  return sn(xv(() => [e.show, e.anchorElementRef.current], () => {
    const s = e.anchorElementRef.current;
    if (s && e.show) {
      const o = s.getBoundingClientRect();
      let a = 0,
        c = o.height;
      e.left !== void 0 && (a = e.left), e.top !== void 0 ? c = e.top : c = o.height + 3, n({
        x: a,
        y: c
      }), r(s);
    } else n(null), r(null);
  })), _e(Dt, {
    get when() {
      return Wr(() => !!(e.show && t()))() && i();
    },
    children: s => _e(r8n, {
      get position() {
        return t();
      },
      close: () => {},
      get width() {
        return e.width ?? 320;
      },
      get portalRoot() {
        return s();
      },
      anchor: "top-left",
      preventOverflow: !0,
      get nonBlockingRoot() {
        return i();
      },
      nonBlockingDirection: "vertical",
      marginToNonBlockingRoot: 2,
      marginToOverflowRoot: 5,
      shouldMountInPortal: !0,
      animationType: "none",
      zIndexModifier: 100,
      isRelative: !0,
      class: "typeahead-popover mentions-menu",
      get style() {
        return {
          "background-color": "var(--vscode-editor-background)",
          border: "1px solid var(--vscode-commandCenter-inactiveBorder)",
          color: "var(--vscode-editor-foreground)",
          "border-radius": "3px",
          "max-height": "600px",
          padding: "0",
          ...e.style
        };
      },
      get children() {
        return e.children;
      }
    })
  });
}
I();
var yYo = `,\\+\\*\\?\\$\\@\\|#{}\\^\\-\\[\\]\\\\!%'"~=<>:;`,
  $Ob = yYo + "\\(\\)",
  HOb = "\\b[A-Z][^\\s" + yYo + "]",
  WOb = {
    NAME: HOb,
    PUNCTUATION: yYo
  },
  uOp = WOb.PUNCTUATION,
  SYo = ["@"].join(""),
  dOp = "[^" + SYo + uOp + "\\s]",
  GOb = "(?:\\.[ |$]| |[" + uOp + "/]|)",
  jOb = 120,
  VOb = new RegExp("(^|\\s|\\()([" + SYo + "]((?:" + dOp + GOb + "){0," + jOb + "}))$"),
  qOb = 50,
  zOb = new RegExp("(^|\\s|\\()([" + SYo + "]((?:" + dOp + "){0," + qOb + "}))$");
function KOb(e, t) {
  let n = VOb.exec(e);
  if (n === null && (n = zOb.exec(e)), n !== null) {
    const i = n[1],
      r = n[3];
    if (r.length >= t) return {
      leadOffset: n.index + i.length,
      matchingString: r,
      replaceableString: n[2]
    };
  }
  return null;
}
function kYo(e) {
  return KOb(e, 0);
}
function hOp(e, t) {
  const i = "[^/" + $Ob.replace("\\-", "") + "\\s]",
    r = 30,
    o = new RegExp("(^|\\s)([/]((?:" + i + "){0," + r + "}))$").exec(e);
  if (o !== null) {
    const a = o[1],
      c = o[3];
    if (c.length >= 0) return {
      leadOffset: o.index + a.length,
      matchingString: c,
      replaceableString: o[2]
    };
  }
  return null;
}
Nrt(), I(), Jt();
function pOp(e) {
  return cu(e.target) ? e.target.closest('[data-mention-remove="true"]') : null;
}
function YOb(e) {
  return e === "Enter" || e === " ";
}
function XOb(e, t) {
  let n = null;
  const i = o => {
      const a = pOp(o);
      if (a) {
        if (!YOb(o.key)) {
          n = null;
          return;
        }
        o.preventDefault(), o.stopPropagation(), n = {
          control: a,
          key: o.key
        };
      }
    },
    r = o => {
      const a = pOp(o);
      if (!a || !n || n.control !== a || n.key !== o.key) return;
      n = null, o.preventDefault(), o.stopPropagation();
      const c = a.closest(".mention");
      c && t(c);
    },
    s = o => {
      n?.control === o.target && (n = null);
    };
  return e.addEventListener("keydown", i, !0), e.addEventListener("keyup", r, !0), e.addEventListener("focusout", s, !0), () => {
    e.removeEventListener("keydown", i, !0), e.removeEventListener("keyup", r, !0), e.removeEventListener("focusout", s, !0);
  };
}
I(), I(), uu(), qC(), ga(), Il();
function mOp(e) {
  const t = e.replace(/\\/g, "/");
  return t.endsWith("/SKILL.md") || t === "SKILL.md" ? [".cursor/skills/", ".cursor/skills-cursor/", ".cursor/cloud-skills/", ".cursor/plugins/", ".claude/skills/", ".claude/plugins/", ".codex/skills/", ".grok/skills/", ".agents/skills/"].some(i => t.includes(i)) : !!(t.endsWith(".md") && t.includes(".cursor/cloud-skills/"));
}
function wYo(e) {
  const t = e.replace(/\\/g, "/");
  if (t.endsWith("/SKILL.md") || t === "SKILL.md") {
    const n = WO(t);
    return du(n) || null;
  }
  if (t.endsWith(".md") && t.includes(".cursor/cloud-skills/")) {
    const n = du(t);
    return n.endsWith(".md") ? n.slice(0, -3) : n;
  }
  return null;
}