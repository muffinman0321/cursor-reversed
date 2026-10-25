var jTe = L({
    "pluginUtils.js"() {
      "use strict";

      E();
    }
  }),
  ULl,
  F20 = L({
    "ComposerToolbarSimpleButton.js"() {
      "use strict";

      E(), ut(), ut(), u5(), rye(), ULl = t => {
        const {
          showHover: e,
          hideHover: n
        } = Nle({
          delay: 300,
          additionalClasses: ["chat-hover-tooltip"]
        });
        return Ie(Xp, p1(t, {
          get onMouseEnter() {
            return t.hintText ? i => e(i, t.hintText) : void 0;
          },
          get onMouseLeave() {
            return t.hintText ? n : void 0;
          },
          get style() {
            return {
              "font-size": "12px",
              padding: "0px 4px",
              ...t.style
            };
          },
          get tabFocusable() {
            return t.tabFocusable;
          },
          get setRef() {
            return t.setRef || (i => {});
          },
          smallSpinner: !0
        }));
      };
    }
  });
function _Pg(t) {
  const e = as();
  return (() => {
    var n = bPg();
    return n.style.setProperty("display", "flex"), n.style.setProperty("justify-content", "center"), n.style.setProperty("align-items", "center"), n.style.setProperty("gap", "2px"), je(n, Ie(ULl, {
      type: "secondary",
      style: {
        width: "18px",
        height: "18px",
        padding: "0px",
        background: "transparent"
      },
      get codicon() {
        return yt.add;
      },
      onMouseDown: i => {
        i.stopImmediatePropagation();
      },
      class: "composer-bar-control-button",
      onClick: () => {
        e.commandService.executeCommand(Z_e, {
          view: "pane",
          source: "composer_header"
        });
      }
    }), null), je(n, Ie(ULl, {
      type: "secondary",
      style: {
        width: "18px",
        height: "18px",
        padding: "0px",
        background: "transparent"
      },
      class: "composer-bar-control-button",
      get codicon() {
        return yt.ellipsis;
      },
      onMouseDown: i => {
        i.stopImmediatePropagation();
      },
      onClick: i => {
        i.stopImmediatePropagation(), e.contextMenuService.showContextMenu({
          getAnchor: () => i.target,
          getActions: () => [{
            id: Jne,
            label: "Show History",
            tooltip: "Show History",
            class: "show-composer-history",
            enabled: !0,
            run: () => {
              e.commandService.executeCommand(Jne, t.composerId);
            }
          }, new Qh(), {
            id: QYr,
            label: "Open as Editor",
            tooltip: "Open as Editor",
            class: "open-composer-as-editor",
            enabled: !0,
            run: () => {
              e.commandService.executeCommand(QYr, t.composerId);
            }
          }, {
            id: XYr,
            label: "Open as Pane",
            tooltip: "Open as Pane",
            enabled: !0,
            class: "open-composer-as-pane",
            run: () => {
              e.commandService.executeCommand(XYr, t.composerId);
            }
          }, new Qh(), {
            id: "reset-composer-position",
            label: "Reset Position",
            tooltip: "Reset Composer Position",
            enabled: !0,
            class: "reset-composer-position",
            run: () => {
              t.setPosition(null);
            }
          }, new Qh(), {
            id: "open-composer-settings",
            label: "Open Composer Settings",
            tooltip: "Open Composer Settings",
            enabled: !0,
            class: "open-composer-settings",
            run: () => {
              e.commandService.executeCommand(hP, "chat", "cursor-settings-chat-composer");
            }
          }, {
            id: "collapse-composer",
            label: "Collapse",
            tooltip: "Collapse Composer",
            enabled: !0,
            class: "collapse-composer",
            run: () => {
              t.setShouldCollapseMessages(!0);
            }
          }]
        });
      }
    }), null), n;
  })();
}
var bPg,
  B20 = L({
    "ComposerBarControlButtons.js"() {
      "use strict";

      E(), ut(), ut(), ut(), gu(), vs(), ba(), Vo(), Bg(), F20(), bPg = Ct("<div>");
    }
  }),
  UNi,
  jLl,
  $Ll,
  HLl,
  WLl,
  GLl,
  qLl,
  fks,
  zLl,
  VLl,
  yPg,
  SPg,
  KLl = L({
    "maskedContent.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), CR(), Ve(), o_(), XD(), PMn(), UNi = Ct("<div>"), jLl = t => typeof t == "number" ? `${t}px` : t, $Ll = t => t === void 0 ? void 0 : `calc(-1 * ${t})`, HLl = ys(!1), WLl = t => {
        let e;
        const n = Hp(),
          i = ja(n, HLl),
          r = h => {
            n.set(HLl, h);
          },
          s = () => {
            if (t.expanded) {
              t.onOverflowChange?.(!1);
              return;
            }
            const h = !!(e && e.scrollHeight > e.clientHeight);
            r(h), t.onOverflowChange?.(h);
          };
        tu(() => {
          const h = new ei(),
            p = () => {
              h.value = H1(() => {
                s();
              });
            },
            f = new ResizeObserver(() => {
              p();
            });
          e && f.observe(e), Zn(() => {
            h.dispose(), f.disconnect();
          });
        }), jn(q_(() => !!t.expanded, (h, p) => {
          p !== void 0 && s();
        }));
        const o = vt(() => t.expanded || !i() ? "none" : `linear-gradient(to bottom, black ${t.fadeLength ? `calc(100% - ${t.fadeLength})` : `${100 - (t.fadePercent ?? 15)}%`}, transparent 100%)`),
          a = h => !t.expanded && i() && h ? jLl(h) : void 0,
          l = vt(() => a(t.maskTopBleed)),
          c = vt(() => a(t.maskBottomBleed)),
          u = vt(() => `calc(${jLl(t.maxHeight)} + ${l() ?? "0px"} + ${c() ?? "0px"})`),
          d = vt(() => t.expanded ? {
            overflow: "visible"
          } : {
            "max-height": u(),
            "box-sizing": "border-box",
            overflow: "hidden",
            "-webkit-mask-image": o(),
            "mask-image": o(),
            "padding-top": l(),
            "margin-top": $Ll(l()),
            "padding-bottom": c(),
            "margin-bottom": $Ll(c())
          });
        return (() => {
          var h = UNi(),
            p = e;
          return typeof p == "function" ? td(p, h) : e = h, je(h, () => t.children), Wn(f => Ka(h, d(), f)), h;
        })();
      }, GLl = ys(!1), qLl = ys(!1), fks = ys(!1), zLl = ys(!1), VLl = ys(!0), yPg = t => {
        const e = Hp();
        e.set(fks, ws(() => t.staticHeight === !0));
        const n = ja(e, GLl),
          i = j => {
            e.set(GLl, j);
          },
          r = ja(e, qLl),
          s = j => {
            e.set(qLl, j);
          },
          o = ja(e, fks),
          a = j => {
            e.set(fks, j);
          };
        let l;
        const c = ja(e, zLl),
          u = j => {
            e.set(zLl, j);
          };
        let d;
        const h = ja(e, VLl),
          p = j => {
            e.set(VLl, j);
          };
        let f;
        const g = () => {
            u(!0), d && clearTimeout(d), d = window.setTimeout(() => {
              u(!1), d = void 0;
            }, 800);
          },
          _ = t.scrollable,
          b = _ === void 0,
          y = _ ?? kVe();
        Zn(() => {
          b && y.dispose();
        });
        const S = j => Math.min(Math.max(j ?? 5, 0), 50),
          k = () => S(t.topFadeSize ?? t.fadeSize),
          w = () => S(t.bottomFadeSize ?? t.fadeSize),
          T = vt(() => t.topFadeSizePx !== void 0 ? `${t.topFadeSizePx}px` : `${k()}%`),
          I = vt(() => t.bottomFadeSizePx !== void 0 ? `${t.bottomFadeSizePx}px` : `${w()}%`),
          A = vt(() => t.maxHeight),
          P = () => {
            if (!l) return;
            const {
                scrollHeight: j,
                height: $
              } = y.getScrollDimensions(),
              {
                scrollTop: H
              } = y.getCurrentScrollPosition();
            let W = !1;
            const z = ws(A);
            z !== void 0 ? W = $ >= z - 1 : W = j > $, W && !o() && a(!0), j > $ ? (i(H > 5), s(H + $ < j - 5)) : (i(!1), s(!1));
          },
          M = vt(() => t.alwaysShowFade ? 1 : t.enableMasking === !1 || !o() ? 0 : n() ? 1 : 0),
          N = vt(() => t.enableMasking === !1 || !o() ? 0 : r() ? 1 : 0),
          O = j => {
            P(), g(), t.onScroll?.(j);
          };
        tu(() => {
          setTimeout(P, 0), t.instantInitialFade ? f = window.setTimeout(() => {
            p(!1), f = void 0;
          }, 500) : p(!1);
          const j = new ResizeObserver(() => {
            P();
          });
          l && j.observe(l), Zn(() => {
            j.disconnect(), f && (clearTimeout(f), f = void 0);
          });
        }), jn(q_(() => t.scrollToBottomTrigger, j => {
          j !== void 0 && g();
        })), Zn(() => {
          d && clearTimeout(d), f && clearTimeout(f);
        });
        const U = vt(() => c() ? "opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)" : "opacity 0.1s ease-out");
        return (() => {
          var j = UNi();
          return td($ => l = $, j), j.style.setProperty("position", "relative"), j.style.setProperty("overflow", "hidden"), j.style.setProperty("height", "100%"), je(j, Ie(sct, p1(t, {
            get maxHeight() {
              return t.maxHeight;
            },
            get style() {
              return {
                ...(t.containerStyle || {})
              };
            },
            get innerContainerClass() {
              return `${t.innerContainerClass ?? ""} ${t.zeroPadding ? "zero-padding" : ""} masked-scrollable-inner`;
            },
            useResizeObserver: !0,
            get autoScrollToBottom() {
              return t.autoScrollToBottom;
            },
            get scrollToBottomTrigger() {
              return t.autoScrollToBottom ? t.scrollToBottomTrigger : void 0;
            },
            onScroll: O,
            setContainerRef: $ => {
              l = $, $ && setTimeout(P, 0), t.setScrollContainerRef?.($);
            },
            scrollable: y,
            get children() {
              return t.children;
            }
          })), null), je(j, Ie(Bt, {
            get when() {
              return t.enableMasking === !0;
            },
            get children() {
              var $ = UNi();
              return $.style.setProperty("position", "absolute"), $.style.setProperty("top", "0"), $.style.setProperty("left", "0"), $.style.setProperty("right", "0"), $.style.setProperty("pointer-events", "none"), Wn(H => {
                var W = T(),
                  z = `linear-gradient(to bottom, ${t.maskColor ?? "var(--vscode-sideBar-background)"} 0%, transparent 100%)`,
                  K = M(),
                  G = t.alwaysShowFade || t.instantInitialFade && h() ? "none" : U();
                return W !== H.e && ((H.e = W) != null ? $.style.setProperty("height", W) : $.style.removeProperty("height")), z !== H.t && ((H.t = z) != null ? $.style.setProperty("background", z) : $.style.removeProperty("background")), K !== H.a && ((H.a = K) != null ? $.style.setProperty("opacity", K) : $.style.removeProperty("opacity")), G !== H.o && ((H.o = G) != null ? $.style.setProperty("transition", G) : $.style.removeProperty("transition")), H;
              }, {
                e: void 0,
                t: void 0,
                a: void 0,
                o: void 0
              }), $;
            }
          }), null), je(j, Ie(Bt, {
            get when() {
              return t.enableMasking === !0;
            },
            get children() {
              var $ = UNi();
              return $.style.setProperty("position", "absolute"), $.style.setProperty("bottom", "0"), $.style.setProperty("left", "0"), $.style.setProperty("right", "0"), $.style.setProperty("pointer-events", "none"), Wn(H => {
                var W = I(),
                  z = `linear-gradient(to top, ${t.maskColor ?? "var(--vscode-sideBar-background)"} 0%, transparent 100%)`,
                  K = N(),
                  G = t.alwaysShowFade || t.instantInitialFade && h() ? "none" : U();
                return W !== H.e && ((H.e = W) != null ? $.style.setProperty("height", W) : $.style.removeProperty("height")), z !== H.t && ((H.t = z) != null ? $.style.setProperty("background", z) : $.style.removeProperty("background")), K !== H.a && ((H.a = K) != null ? $.style.setProperty("opacity", K) : $.style.removeProperty("opacity")), G !== H.o && ((H.o = G) != null ? $.style.setProperty("transition", G) : $.style.removeProperty("transition")), H;
              }, {
                e: void 0,
                t: void 0,
                a: void 0,
                o: void 0
              }), $;
            }
          }), null), j;
        })();
      }, SPg = t => Ie(Bt, {
        get when() {
          return t.maxHeight;
        },
        get fallback() {
          return Kr(() => !!t.scrollable)() ? Ie(gI, p1(t, {
            get children() {
              return t.children(() => {});
            }
          })) : Kr(() => t.children(() => {}));
        },
        get children() {
          return Ie(yPg, t);
        }
      });
    }
  }),
  U20 = L({
    "ComposerDebugReproductionToolbar.css"() {}
  });
function j20(t) {
  return t ? kPg(t).length > 0 : !1;
}
function kPg(t) {
  const e = [],
    n = t.matchAll(EPg);
  for (const i of n) {
    const r = i[0],
      s = i[1],
      o = !r.includes(TPg);
    e.push({
      content: s.trim(),
      isOpen: o
    });
  }
  return e;
}
function gks(t) {
  const e = kPg(t);
  return e.length === 0 ? IPg : {
    found: !0,
    ...e[0]
  };
}
function YLl(t) {
  return t.type === qr.AI;
}
function XLl(t) {
  return t.type === qr.HUMAN;
}
function vks(t, e) {
  return t[e.bubbleId];
}
function QLl(t, e) {
  return YLl(e) ? vks(t, e)?.capabilityType !== lo.SUMMARIZATION : !1;
}
function ZLl(t, e) {
  return j20(vks(t, e)?.text);
}
function _ks(t, e, n) {
  for (let i = e - 1; i >= 0; i--) if (n(t[i])) return i;
  return -1;
}
function $20(t, e, n) {
  for (let i = e; i < t.length; i++) if (n(t[i])) return i;
  return -1;
}
function wPg(t) {
  return t.replace(/\s+/g, " ").trim();
}
function H20(t, e, n) {
  const i = _ks(t, n, XLl);
  for (let r = n - 1; r > i; r--) {
    const s = t[r];
    if (QLl(e, s) && ZLl(e, s)) return r;
  }
  return -1;
}
function jNi(t) {
  if (t.unifiedMode !== "debug") return null;
  const e = t.fullConversationHeadersOnly,
    n = t.conversationMap;
  if (t.status !== "aborted") {
    const o = H20(e, n, e.length);
    return o === -1 ? null : e[o];
  }
  const i = _ks(e, e.length, o => QLl(n, o));
  if (i === -1) return null;
  const r = e[i];
  if (ZLl(n, r)) return r;
  const s = _ks(e, i, XLl);
  if (s < 1) return null;
  for (let o = s - 1; o >= 0; o--) {
    const a = e[o];
    if (!YLl(a)) return null;
    if (QLl(n, a) && ZLl(n, a)) return a;
  }
  return null;
}
function JLl(t) {
  if (t.status === "generating" || jNi(t) === null) return !1;
  const e = t.fullConversationHeadersOnly,
    n = _ks(e, e.length, YLl);
  return n === -1 || !vks(t.conversationMap, e[n])?.errorDetails;
}
function CPg(t, e, n) {
  if (t.status !== "aborted") return;
  const i = t.fullConversationHeadersOnly,
    r = i.findIndex(c => c.bubbleId === e);
  if (r === -1) return;
  const s = $20(i, r + 1, XLl);
  if (s === -1) return;
  const o = i[s];
  if (s >= i.length - 1 || i[i.length - 1]?.type !== qr.AI) return;
  const l = vks(t.conversationMap, o)?.text?.trim();
  if (l && wPg(l) === wPg(n)) return o.bubbleId;
}
var TPg,
  EPg,
  IPg,
  _3n = L({
    "ComposerDebugReproductionUtils.js"() {
      "use strict";

      E(), ju(), og(), TPg = "</reproduction_steps>", EPg = /<reproduction_steps>([\s\S]*?)(?:<\/reproduction_steps>|$)/g, IPg = {
        found: !1,
        isOpen: !1,
        content: ""
      };
    }
  });
function xPg(t) {
  if (!t.includes("%")) return t;
  try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
}
function W20(t) {
  const e = t[0];
  if (!e) return 0;
  let n = e.length;
  for (const i of t.slice(1)) {
    n = Math.min(n, i.length);
    for (let r = 0; r < n; r++) if (i[r] !== e[r]) {
      n = r;
      break;
    }
  }
  return n;
}
function APg(t) {
  const e = new Map();
  for (const i of t) {
    const r = i.split(/[\\/]+/).filter(a => a.length > 0).map(xPg),
      s = r[r.length - 1] ?? xPg(Yu(i)),
      o = e.get(s) ?? [];
    o.push({
      path: i,
      parentSegments: r.slice(0, -1)
    }), e.set(s, o);
  }
  const n = {};
  for (const [i, r] of e) {
    if (r.length < 2) {
      const l = r[0];
      l && (n[l.path] = i);
      continue;
    }
    const s = r.map(l => l.parentSegments),
      o = W20(s),
      a = bUa(s.map(l => l.slice(o).join("/")), "/");
    r.forEach((l, c) => {
      const u = a[c]?.replace(/\/$/, "");
      n[l.path] = u ? `${u}/${i}` : i;
    });
  }
  return n;
}
var RPg = L({
  "fileListDisplayName.js"() {
    "use strict";

    E(), jx(), Gl();
  }
});
function eOl(t) {
  const e = {};
  t.forEach(s => {
    const o = st.parse(s),
      a = o.fsPath;
    (o.scheme === Mt.vscodeNotebookCell || o.scheme === Mt.file && o.path.endsWith(".ipynb")) && (e[a] || (e[a] = []), e[a].push(s));
  });
  const n = new Set();
  Object.values(e).forEach(s => {
    s.forEach(o => n.add(o));
  });
  const i = t.filter(s => !n.has(s)),
    r = Object.keys(e).length + i.length;
  return {
    notebookGroups: e,
    standaloneFiles: i,
    totalCount: r
  };
}
function tOl(t, e) {
  return t === e || t !== void 0 && t.length === e.length && t.every((n, i) => n === e[i]);
}
function G20(t) {
  return LZk(t.fsPath);
}
function b3n(t, e, n) {
  try {
    const i = st.parse(t);
    return !!(e && hX(i, e) || gRi(i, n) || G20(i) || nat(t));
  } catch {
    return !1;
  }
}
var QMe,
  bks = L({
    "composerToolbarUtils.js"() {
      "use strict";

      E(), Yi(), Sn(), A2(), Bze(), Fqe(), BB(), RPg(), QMe = () => ({
        display: "flex",
        "align-items": "center",
        gap: "4px",
        cursor: "pointer",
        height: "18.5px",
        "flex-shrink": 0
      });
    }
  }),
  q20 = L({
    "ComposerDebugLogsToolCallBlock.css"() {}
  }),
  z20 = L({
    "ComposerToolCallBlockContainer.css"() {}
  });
function V20(t) {
  const e = () => t.chrome ?? "card",
    n = () => ({
      ...(t.backgroundColor ? {
        "--composer-tool-call-block-background": t.backgroundColor
      } : {}),
      ...t.style
    });
  return (() => {
    var i = PPg(),
      r = i.firstChild;
    return xM(r, "mouseleave", t.onMouseLeave), xM(r, "mouseenter", t.onMouseEnter), r.addEventListener("click", s => {
      t.onClick?.(s);
    }), td(s => t.setRef?.(s), r), je(r, () => t.children), Wn(s => {
      var o = t.tabIndex,
        a = t.title,
        l = `composer-tool-call-block-card ${t.class ?? ""}`,
        c = e(),
        u = t.cardDensity,
        d = n();
      return o !== s.e && So(r, "tabindex", s.e = o), a !== s.t && So(r, "title", s.t = a), l !== s.a && Lr(r, s.a = l), c !== s.o && So(r, "data-chrome", s.o = c), u !== s.i && So(r, "data-density", s.i = u), s.n = Ka(r, d, s.n), s;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), i;
  })();
}
var PPg,
  K20 = L({
    "ComposerToolCallBlockContainer.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), z20(), PPg = Ct("<div class=composer-tool-call-block-wrapper><div>");
    }
  }),
  Y20 = L({
    "ComposerToolCallSimpleLayout.css"() {}
  });
function X20(t) {
  const e = () => t.density ?? "standard";
  return Ie(V20, {
    get class() {
      return `composer-tool-call-simple-layout ${t.class ?? ""}`;
    },
    get cardDensity() {
      return e();
    },
    get style() {
      return t.style;
    },
    get backgroundColor() {
      return t.backgroundColor;
    },
    get setRef() {
      return t.setRef;
    },
    get onClick() {
      return t.onClick;
    },
    get tabIndex() {
      return t.tabIndex;
    },
    get children() {
      return [(() => {
        var n = NPg(),
          i = n.firstChild;
        return je(i, Ie(Bt, {
          get when() {
            return t.topHeaderIconClass;
          },
          get children() {
            var r = MPg();
            return Wn(() => Lr(r, `${t.topHeaderIconClass} composer-tool-call-simple-layout-header-icon !text-[13px]`)), r;
          }
        }), null), je(i, () => t.topHeader, null), je(n, Ie(Bt, {
          get when() {
            return t.topHeaderRightContent && !t.topHeaderLoadingShimmer;
          },
          get children() {
            var r = DPg();
            return je(r, () => t.topHeaderRightContent), r;
          }
        }), null), Wn(r => {
          var s = `composer-tool-call-simple-layout-header ${t.body ? "" : "composer-tool-call-simple-layout-header-no-divider"}`,
            o = e(),
            a = `composer-tool-call-simple-layout-header-content ${t.topHeaderLoadingShimmer ? "make-shine" : ""}`;
          return s !== r.e && Lr(n, r.e = s), o !== r.t && So(n, "data-density", r.t = o), a !== r.a && Lr(i, r.a = a), r;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), n;
      })(), Ie(Bt, {
        get when() {
          return t.body;
        },
        get children() {
          var n = LPg();
          return je(n, () => t.body), Wn(() => So(n, "data-density", e())), n;
        }
      })];
    }
  });
}
var MPg,
  DPg,
  NPg,
  LPg,
  Q20 = L({
    "ComposerToolCallSimpleLayout.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), K20(), Y20(), MPg = Ct("<span>"), DPg = Ct("<div class=composer-tool-call-simple-layout-header-right>"), NPg = Ct("<div><div>"), LPg = Ct("<div class=composer-tool-call-simple-layout-body>");
    }
  });
function Z20(t) {
  return t.split(`
`).filter(e => e.trim().length > 0);
}
function J20(t, e = Date.now()) {
  const n = t.trim();
  try {
    const i = JSON.parse(t),
      r = typeof i.timestamp == "number" ? i.timestamp : e,
      s = typeof i.message == "string" ? i.message : typeof i.location == "string" ? i.location : n;
    return {
      timestampLabel: OPg(r),
      message: s
    };
  } catch {
    return {
      timestampLabel: OPg(e),
      message: n
    };
  }
}
function OPg(t) {
  return new Date(t).toLocaleTimeString(void 0, {
    hour12: !1
  });
}
function eP0(t) {
  const e = as(),
    n = Hp(),
    i = ja(n, iOl),
    r = P => n.set(iOl, P),
    [s, o] = Yt([]),
    a = ja(n, yks),
    l = P => n.set(yks, P),
    c = ja(n, rOl),
    u = P => n.set(rOl, P),
    d = ja(n, Sks),
    h = P => n.set(Sks, P);
  let p = !1;
  Zn(() => {
    p = !0;
  });
  const {
    showHover: f,
    hideHover: g
  } = Nle({
    delay: 300
  });
  jn(() => {
    const P = t.composerId,
      M = e.workspaceContextService.getWorkspace().folders;
    if (M.length > 0) {
      l(rPf(M[0].uri, P));
      return;
    }
    let N = !1;
    Zn(() => {
      N = !0;
    }), e.pathService.userHome().then(O => {
      N || l(sPf(O, P));
    });
  });
  const _ = () => n.get(kks),
    b = P => n.set(kks, P);
  let y = !1;
  const S = (P, M) => p || P !== n.get(yks) || M !== n.get(EQt),
    k = async () => {
      if (y) return;
      y = !0;
      const P = a();
      if (!P) {
        y = !1;
        return;
      }
      const M = n.get(EQt);
      try {
        if (!(await e.fileService.exists(P)) || S(P, M)) return;
        const O = await e.fileService.readFile(P);
        if (S(P, M)) return;
        const U = O.value.toString();
        if (_() > U.length && (b(0), h(0), o([])), U.length > _()) {
          const $ = U.slice(_());
          b(U.length);
          const W = Z20($).map(z => {
            const K = J20(z);
            return {
              timestampLabel: K.timestampLabel,
              message: K.message
            };
          });
          W.length > 0 && (o(z => {
            const K = [...z, ...W];
            return K.length > nOl ? K.slice(K.length - nOl) : K;
          }), h(z => z + W.length), u(z => z + 1));
        }
      } catch {} finally {
        y = !1;
      }
    };
  jn(() => {
    a() && (n.set(VPg), o([]), n.set(wks, window.setInterval(k, GPg)), k(), Zn(() => {
      const P = n.get(wks);
      P !== void 0 && (window.clearInterval(P), n.set(wks, void 0));
    }));
  });
  const w = async P => {
      P.stopPropagation();
      const M = a();
      if (M) try {
        await e.commandService.executeCommand("vscode.open", M);
      } catch (N) {
        e.composerLogService.error("Failed to open log file:", N);
      }
    },
    T = async P => {
      P.stopPropagation(), n.set(EQt, O => O + 1), o([]), h(0);
      const M = a();
      if (!M) {
        b(0);
        return;
      }
      const N = n.get(EQt);
      try {
        await e.fileService.writeFile(M, Ar.fromString("")), S(M, N) || b(0);
      } catch (O) {
        e.composerLogService.error("Failed to clear debug log file:", O);
      }
    },
    I = () => s().length;
  jn(() => {
    I() === 0 && r(!1);
  });
  const A = () => {
    i() || r(!0);
  };
  return Ie(Bt, {
    get when() {
      return a();
    },
    get children() {
      return Ie(X20, {
        class: "debug-logs-tool-call-layout",
        get topHeaderIconClass() {
          return ni.asClassName(yt.output);
        },
        onClick: A,
        get topHeader() {
          return (() => {
            var P = BPg(),
              M = P.firstChild;
            return xM(P, "mouseleave", I() > 0 ? () => g() : void 0), xM(P, "mouseenter", I() > 0 ? N => {
              f(N, "Click to open log file");
            } : void 0), xM(P, "click", I() > 0 ? w : void 0), je(P, Ie(Bt, {
              get when() {
                return d() > 0;
              },
              get children() {
                var N = FPg(),
                  O = N.firstChild;
                return je(N, d, null), N;
              }
            }), null), Wn(() => P.classList.toggle("debug-logs-header-clickable", I() > 0)), P;
          })();
        },
        get topHeaderRightContent() {
          return (() => {
            var P = UPg();
            return je(P, Ie(Bt, {
              get when() {
                return I() > 0;
              },
              get children() {
                return Ie(dl, {
                  variant: "text",
                  onClick: T,
                  get style() {
                    return QMe();
                  },
                  hintText: "Clear logs",
                  children: "Clear"
                });
              }
            }), null), je(P, Ie(Bt, {
              get when() {
                return I() > 0;
              },
              get children() {
                return Ie(Z_, {
                  get codicon() {
                    return yt.expander;
                  },
                  onClick: M => {
                    M.stopPropagation(), r(!i());
                  },
                  class: "[&>span]:!text-[12px]"
                });
              }
            }), null), P;
          })();
        },
        get body() {
          return (() => {
            var P = jPg();
            return je(P, Ie(sct, {
              useResizeObserver: !0,
              get maxHeight() {
                return i() ? zPg : qPg;
              },
              scrollingDirection: "vertical",
              autoScrollToBottom: !0,
              get scrollToBottomTrigger() {
                return c();
              },
              style: {
                overflow: "visible"
              },
              containerStyle: {
                padding: "0 0 0 8px"
              },
              innerContainerStyle: {
                "font-family": "var(--vscode-editor-font-family, monospace)",
                "font-size": "11px",
                "line-height": "1.4"
              },
              children: M => (() => {
                var N = $Pg(),
                  O = M;
                return typeof O == "function" ? td(O, N) : M = N, je(N, Ie(Bt, {
                  get when() {
                    return s().length > 0;
                  },
                  get fallback() {
                    return HPg();
                  },
                  get children() {
                    return Ie(Nu, {
                      get each() {
                        return s();
                      },
                      children: U => (() => {
                        var j = WPg(),
                          $ = j.firstChild,
                          H = $.nextSibling;
                        return je($, () => U.timestampLabel), je(H, () => U.message), j;
                      })()
                    });
                  }
                })), N;
              })()
            })), P;
          })();
        }
      });
    }
  });
}
var FPg,
  BPg,
  UPg,
  jPg,
  $Pg,
  HPg,
  WPg,
  nOl,
  GPg,
  qPg,
  zPg,
  iOl,
  yks,
  rOl,
  Sks,
  kks,
  wks,
  EQt,
  VPg,
  tP0 = L({
    "ComposerDebugLogsToolCallBlock.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), za(), vs(), na(), Vo(), W1(), BF(), o_(), PMn(), rye(), Bze(), bks(), q20(), Q20(), FPg = Ct("<span class=debug-logs-count>+"), BPg = Ct("<div class=debug-logs-header-content><span class=debug-logs-title>Debug Logs"), UPg = Ct("<div class=debug-logs-header-actions>"), jPg = Ct("<div class=debug-logs-body>"), $Pg = Ct("<div class=debug-logs-content>"), HPg = Ct("<div class=debug-logs-empty>Waiting for log entries..."), WPg = Ct("<div class=debug-log-line><span class=debug-log-time></span><span class=debug-log-message>"), nOl = 100, GPg = 500, qPg = 80, zPg = 250, iOl = ys(!1), yks = ys(void 0), rOl = ys(0), Sks = ys(0), kks = ys(0), wks = ys(void 0), EQt = ys(0), VPg = ys(null, (t, e) => {
        e(kks, 0), e(Sks, 0), e(EQt, t(EQt) + 1);
      });
    }
  });
function nP0(t) {
  return t.key === "Enter" && !t.shiftKey && (vr && t.metaKey && !t.ctrlKey || !vr && t.ctrlKey && !t.metaKey);
}
function KPg(t) {
  const {
      composerDataHandle: e,
      message: n,
      services: i,
      sourceBubbleId: r
    } = t,
    s = e.data,
    o = r ? CPg(s, r, n) : void 0;
  i.analyticsService.trackEvent("debug_mode.proceed"), i.composerViewsService.triggerScrollToBottom(e), i.composerChatService.submitChatMaybeAbortCurrent(s.composerId, n, o ? {
    bubbleId: o
  } : void 0);
}
function YPg(t) {
  const {
    composerDataHandle: e,
    e: n,
    plainText: i,
    services: r
  } = t;
  if (n.repeat) return !1;
  const s = e.data,
    o = jNi(s),
    a = !!o,
    l = (s.generatingBubbleIds?.length ?? 0) > 0,
    c = nP0(n),
    u = i.trim() === "";
  if (!(a && !l && c && u)) return !1;
  const h = r.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "proceed_instructions", {
    disableExposureLog: !1
  }) ?? "Issue reproduced, please proceed";
  return KPg({
    composerDataHandle: e,
    message: h,
    services: r,
    sourceBubbleId: o?.bubbleId
  }), !0;
}