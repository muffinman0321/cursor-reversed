function AMe(t) {
  const e = as(),
    n = vt(() => t.uri ? t.uri : typeof t.fileName == "string" ? t.workspaceContextService.resolveRelativePath(t.fileName) : t.fileName),
    i = vt(() => t.languageId ? ["file-icon", `${t.languageId}-lang-file-icon`] : gR(t.modelService, t.languageService, n(), t.fileKind, t.fileKind === Ek.FOLDER ? {
      id: "folder"
    } : void 0)),
    r = vt(() => typeof t.height == "number" ? `${t.height}px` : t.height ? t.height : "18px"),
    s = vt(() => Sk0({
      path: n().path,
      isFolder: t.isFolder === !0 || t.fileKind === Ek.FOLDER,
      isGlass: e.workbenchEnvironmentService.isGlass === !0
    })),
    o = vt(() => {
      const l = s();
      return l.kind === "cursor" ? l : void 0;
    }),
    a = vt(() => {
      if (t.isFolder) return [ni.asClassName(yt.folderTwo), "folder-icon-override !text-[12px] !flex !items-center !justify-center"].join(" ");
      const l = ["monaco-icon-label", ...i(), "height-override-important"];
      return t.innerClass && l.push(t.innerClass), t.class && l.push(t.class), l.join(" ");
    });
  return (() => {
    var l = kQf(),
      c = l.firstChild;
    return c.style.setProperty("position", "relative"), c.style.setProperty("height", "100%"), c.style.setProperty("width", "100%"), c.style.setProperty("display", "flex"), c.style.setProperty("align-items", "center"), c.style.setProperty("justify-content", "center"), je(c, Ie(Bt, {
      get when() {
        return o();
      },
      get fallback() {
        return (() => {
          var u = wQf();
          return u.style.setProperty("height", "100%"), Wn(() => Lr(u, a())), u;
        })();
      },
      children: u => (() => {
        var d = CQf();
        return d.style.setProperty("--icon-size", "12px"), Wn(h => {
          var p = ["cursor-icon", "ui-icon", t.innerClass, t.class].filter(Boolean).join(" "),
            f = u().iconName,
            g = `"${u().unicode}"`,
            _ = u().color;
          return p !== h.e && Lr(d, h.e = p), f !== h.t && So(d, "data-icon-name", h.t = f), g !== h.a && ((h.a = g) != null ? d.style.setProperty("--cursor-icon-content", g) : d.style.removeProperty("--cursor-icon-content")), _ !== h.o && ((h.o = _) != null ? d.style.setProperty("color", _) : d.style.removeProperty("color")), h;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0
        }), d;
      })()
    }), null), je(c, Ie(Bt, {
      get when() {
        return t.showWarningBadge || t.showErrorBadge;
      },
      get children() {
        return Ie(qEl, {
          get color() {
            return kk0(t.showWarningBadge);
          }
        });
      }
    }), null), Wn(u => Ka(l, {
      height: r(),
      ...t.style
    }, u)), l;
  })();
}
var SQf,
  kQf,
  wQf,
  CQf,
  qEl,
  CVe = L({
    "pureIcon.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Rt(), _i(), vs(), na(), NB(), fs(), Vo(), SQf = Ct('<span class="absolute bottom-1 right-0"title="Partial context included"><svg width=11 height=10 viewBox="0 0 10 9"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9.61328 6.84668C9.61321 7.17996 9.5358 7.50855 9.37012 7.81152C9.20254 8.11782 8.9616 8.36395 8.66504 8.54004L8.66406 8.53906C8.34012 8.73265 7.98688 8.81048 7.64258 8.81055H2.3584C2.01117 8.81055 1.6558 8.73286 1.33105 8.54004C1.07165 8.38599 0.854774 8.17843 0.692383 7.92383L0.625977 7.81152L0.620117 7.80078C0.460184 7.49973 0.387768 7.17502 0.387695 6.84668C0.387695 6.48999 0.482666 6.15336 0.65625 5.85254L3.30176 1.24219C3.47483 0.933563 3.7243 0.673642 4.0498 0.496094L4.27246 0.390625C4.50131 0.29932 4.74574 0.250977 5 0.250977C5.33475 0.250977 5.65293 0.335725 5.94141 0.493164L5.94727 0.495117C5.94925 0.496208 5.95114 0.497925 5.95312 0.499023C6.28005 0.677612 6.5245 0.939917 6.69727 1.24219L9.34375 5.85254C9.40862 5.96408 9.46249 6.08125 9.50488 6.2041L9.54395 6.33203L9.57324 6.45801C9.59894 6.58483 9.61328 6.71495 9.61328 6.84668Z"fill=var(--vscode-input-background)></path><path d="M2.35791 7.81006C2.15967 7.81006 1.98763 7.76676 1.8418 7.68018C1.69596 7.59359 1.58317 7.47738 1.50342 7.33154C1.42594 7.18571 1.38721 7.02393 1.38721 6.84619C1.38721 6.67301 1.43278 6.50781 1.52393 6.35059L4.16943 1.73975C4.2583 1.57796 4.37793 1.45605 4.52832 1.37402C4.67871 1.29199 4.83594 1.25098 5 1.25098C5.16406 1.25098 5.32015 1.29199 5.46826 1.37402C5.61637 1.45378 5.73714 1.57568 5.83057 1.73975L8.47607 6.35059C8.52165 6.42806 8.55583 6.50895 8.57861 6.59326C8.6014 6.67757 8.61279 6.76188 8.61279 6.84619C8.61279 7.02393 8.57292 7.18571 8.49316 7.33154C8.41341 7.47738 8.30062 7.59359 8.15479 7.68018C8.01123 7.76676 7.84033 7.81006 7.64209 7.81006H2.35791ZM5.00342 5.46875C5.20622 5.46875 5.3099 5.36279 5.31445 5.15088L5.36914 3.43506C5.3737 3.33024 5.34066 3.24479 5.27002 3.17871C5.19938 3.11035 5.10938 3.07617 5 3.07617C4.88835 3.07617 4.79834 3.11035 4.72998 3.17871C4.66162 3.24479 4.62972 3.3291 4.63428 3.43164L4.68213 5.1543C4.68896 5.36393 4.79606 5.46875 5.00342 5.46875ZM5.00342 6.64453C5.11735 6.64453 5.21533 6.60807 5.29736 6.53516C5.37939 6.46224 5.42041 6.36882 5.42041 6.25488C5.42041 6.14323 5.37939 6.0498 5.29736 5.97461C5.21533 5.89941 5.11735 5.86182 5.00342 5.86182C4.88721 5.86182 4.78809 5.89941 4.70605 5.97461C4.62402 6.0498 4.58301 6.14323 4.58301 6.25488C4.58301 6.36882 4.62402 6.46224 4.70605 6.53516C4.79036 6.60807 4.88949 6.64453 5.00342 6.64453Z">'), kQf = Ct("<div class=show-file-icons><div>"), wQf = Ct("<div>"), CQf = Ct("<i aria-hidden=true>"), qEl = t => (() => {
        var e = SQf(),
          n = e.firstChild,
          i = n.firstChild,
          r = i.nextSibling;
        return Wn(s => {
          var o = {
              width: "10px",
              height: "9px",
              "pointer-events": "none",
              display: "inline-block",
              ...t.style
            },
            a = t.color;
          return s.e = Ka(e, o, s.e), a !== s.t && So(r, "fill", s.t = a), s;
        }, {
          e: void 0,
          t: void 0
        }), e;
      })();
    }
  });
function A_s(t) {
  let e, n;
  const i = (s, o = []) => {
      let a = 0,
        l = 0;
      return s.replace(/\r\n|\r|\n/g, (c, u) => {
        l = c === `\r
` ? -1 : 0, u += a;
        for (const d of o) d.end <= u || (d.start >= u && (d.start += l), d.end >= u && (d.end += l));
        return a += l, "\u23CE";
      });
    },
    r = () => {
      if (!e) return;
      const s = t.escapeNewLines ? i(t.text, t.highlights) : t.text,
        o = t.highlights || [],
        a = [];
      let l = 0;
      for (const c of o) {
        if (c.end === c.start) continue;
        if (l < c.start) {
          const h = s.substring(l, c.start);
          t.supportIcons ? a.push(...O6(h)) : a.push(h), l = c.start;
        }
        const u = s.substring(l, c.end),
          d = wi("span.highlight", void 0, ...(t.supportIcons ? O6(u) : [u]));
        a.push(d), l = c.end;
      }
      if (l < s.length) {
        const c = s.substring(l);
        t.supportIcons ? a.push(...O6(c)) : a.push(c);
      }
      yE(e, ...a);
    };
  return jn(() => {
    if (r(), t.hoverDelegate?.showNativeHover) e && (e.title = t.title || "");else if (t.title) {
      const s = t.hoverDelegate || m2("mouse");
      n?.dispose(), n = lB().setupManagedHover(s, e, t.title);
    }
  }), Zn(() => {
    n?.dispose();
  }), (() => {
    var s = TQf(),
      o = e;
    return typeof o == "function" ? td(o, s) : e = s, Wn(a => {
      var l = ["monaco-highlighted-label", t.class].join(" "),
        c = {
          ...t.style
        };
      return l !== a.e && Lr(s, a.e = l), a.t = Ka(s, c, a.t), a;
    }, {
      e: void 0,
      t: void 0
    }), s;
  })();
}
var TQf,
  EQf = L({
    "HighlightedLabel.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), qn(), RW(), lR(), AW(), TQf = Ct("<span>");
    }
  }),
  IQf,
  $Mi,
  zEl,
  sct,
  PMn = L({
    "scrollableDivMaxHeight.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), CR(), Ve(), XD(), IQf = Ct("<div>"), $Mi = ys(null), zEl = ys(-1), sct = t => {
        const e = Hp(),
          [n, i] = Yt(e.get($Mi));
        Zn(e.sub($Mi, () => i(e.get($Mi))));
        const [r, s] = Yt(null),
          o = () => {
            const l = r()?.getBoundingClientRect()?.height ?? 0;
            l !== e.get(zEl) && (e.set(zEl, l), e.set($Mi, l));
          };
        return jn(() => {
          if (t.useResizeObserver) {
            const a = r();
            if (a) {
              let l = !1;
              const c = new ei(),
                u = () => {
                  l || (c.value = H1(() => {
                    l || o();
                  }));
                },
                d = new ResizeObserver(() => {
                  u();
                });
              d.observe(a), ws(() => o()), u(), Zn(() => {
                l = !0, d.disconnect(), c.dispose();
              });
            }
          } else {
            const a = t.remeasureTrigger,
              l = setTimeout(o);
            Zn(() => {
              clearTimeout(l);
            });
          }
        }), (() => {
          var a = IQf();
          return je(a, Ie(gI, p1(t, {
            get style() {
              return {
                height: "100%",
                ...t.style,
                ...t.containerStyle
              };
            },
            get setScrollableRef() {
              return t.setScrollableRef;
            },
            get children() {
              return t.children(s);
            }
          }))), Wn(l => Ka(a, {
            height: t.maxHeight !== void 0 ? n() === null ? void 0 : Math.min(t.maxHeight, n()) + "px" : "100%",
            "max-height": t.maxHeight !== void 0 ? t.maxHeight + "px" : void 0,
            overflow: "hidden",
            ...t.style
          }, l)), a;
        })();
      };
    }
  });
function xQf(t, e, n, i, r = {}) {
  const s = as(),
    o = () => {
      const a = e();
      if (!a) return;
      const l = n();
      if (/\s/.test(l)) {
        s.composerLogService.error("useAutoVerticalScroll: id contains a space", l);
        return;
      }
      if (l === "") return;
      const c = a.querySelector(`#${l}`);
      if (!c) return;
      const u = a.getBoundingClientRect(),
        h = c.getBoundingClientRect().top - u.top + t.getCurrentScrollPosition().scrollTop,
        {
          paddingToEdge: p = 0,
          paddingToTopEdge: f = p,
          paddingToBottomEdge: g = p
        } = r,
        {
          scrollTop: _
        } = t.getCurrentScrollPosition(),
        {
          height: b,
          scrollHeight: y
        } = t.getScrollDimensions();
      if (b === 0) return;
      const S = h + c.offsetHeight;
      let k = _;
      h < _ ? k = Math.max(0, h - f) : S > _ + b && (k = Math.min(y - b, S - b + g)), k !== _ && (t.setScrollPositionNow({
        scrollTop: k
      }), r.onScroll?.());
    };
  return jn(q_(i, () => {
    const a = () => o();
    let l;
    r.shouldRunInNextTick ? l = setTimeout(a, 0) : a(), Zn(() => {
      l && clearTimeout(l);
    });
  })), o;
}
var AQf = L({
  "useAutoVerticalScroll.js"() {
    "use strict";

    E(), _i(), Vo();
  }
});
function wk0(t) {
  const {
    class: e,
    style: n,
    children: i,
    ...r
  } = t;
  return Ie(SVe, p1(r, {
    get position() {
      return t.position;
    },
    get close() {
      return t.close;
    },
    get width() {
      return t.width ?? 240;
    },
    animationType: "fade",
    shouldAutoFocus: !0,
    class: `typeahead-popover mentions-menu${e ? ` ${e}` : ""}`,
    get style() {
      return {
        background: "transparent",
        border: "none",
        padding: "0px",
        "box-shadow": "0 0 8px 2px color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent)",
        "border-radius": "6px",
        ...(typeof n == "object" ? n : {})
      };
    },
    children: i
  }));
}
var Ck0 = L({
    "ComposerCompactMenu.js"() {
      "use strict";

      E(), ut(), ut(), _Mn();
    }
  }),
  Tk0 = L({
    "ComposerUnifiedContextMenu.css"() {}
  }),
  RQf,
  PQf,
  MQf,
  Ek0 = L({
    "ComposerUnifiedContextMenuCheck.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), CVe(), RQf = Ct("<span>"), PQf = Ct('<div class="w-3 h-3 border border-border rounded-xs flex items-center justify-center box-border relative">'), MQf = t => (() => {
        var e = PQf();
        return e.addEventListener("click", n => {
          t.onClick && !t.disabled && t.onClick(n);
        }), e.style.setProperty("border-width", "1px"), e.style.setProperty("flex-shrink", "0"), je(e, Ie(Bt, {
          get when() {
            return t.checked;
          },
          get children() {
            var n = RQf();
            return Wn(i => {
              var r = `${ni.asClassName(t.codicon ?? yt.checkTwo)} before:!text-[8px] !flex items-center justify-center ${t.codicon ? "!mr-0" : "!mr-0.5"}`,
                s = t.checked ? "var(--vscode-button-foreground)" : "var(--vscode-editor-inactiveSelectionBackground)";
              return r !== i.e && Lr(n, i.e = r), s !== i.t && ((i.t = s) != null ? n.style.setProperty("color", s) : n.style.removeProperty("color")), i;
            }, {
              e: void 0,
              t: void 0
            }), n;
          }
        }), null), je(e, Ie(Bt, {
          get when() {
            return t.showWarningBadge;
          },
          get children() {
            return Ie(qEl, {
              get color() {
                return t.warningBadgeColor || "var(--vscode-activityWarningBadge-background)";
              },
              style: {
                transform: "translateX(3px)"
              }
            });
          }
        }), null), Wn(n => {
          var i = !!t.disabled,
            r = !t.disabled,
            s = t.checked ? t.customBgColor ?? "var(--vscode-button-background)" : "transparent",
            o = t.checked ? void 0 : "solid",
            a = t.checked ? t.customBorderColor ?? "var(--vscode-button-background)" : "color-mix(in srgb, var(--vscode-checkbox-selectBorder) 30%, transparent)",
            l = t.disabled ? .3 : 1;
          return i !== n.e && e.classList.toggle("cursor-not-allowed", n.e = i), r !== n.t && e.classList.toggle("cursor-pointer", n.t = r), s !== n.a && ((n.a = s) != null ? e.style.setProperty("background-color", s) : e.style.removeProperty("background-color")), o !== n.o && ((n.o = o) != null ? e.style.setProperty("border-style", o) : e.style.removeProperty("border-style")), a !== n.i && ((n.i = a) != null ? e.style.setProperty("border-color", a) : e.style.removeProperty("border-color")), l !== n.n && ((n.n = l) != null ? e.style.setProperty("opacity", l) : e.style.removeProperty("opacity")), n;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0,
          n: void 0
        }), e;
      })();
    }
  });
function VEl(t) {
  if (typeof t == "function" || !t || typeof t != "object" || !("id" in t) || Object.prototype.hasOwnProperty.call(t, "id") === !1 || typeof t.id != "string") return !1;
  for (const e in t) if (e !== "id") return !1;
  return ni.isThemeIcon(t);
}
function KEl(t) {
  let e = t;
  return !/^[A-Za-z]/.test(e) && e.length > 0 && (e = "id_" + e), e = e.replace(/[^A-Za-z0-9\-_:]/g, "_"), e;
}
function DQf(t) {
  const e = as(),
    [n, i] = Yt(""),
    [r, s] = Yt(""),
    [o, a] = Yt(0),
    [l, c] = Yt(!1);
  let u = !1;
  const [d, h] = Yt("");
  let p;
  const f = 1e3;
  let g;
  const [_, b] = Yt(!1),
    y = 400,
    S = () => {
      g !== void 0 && (e.window.clearTimeout(g), g = void 0);
    },
    k = (z, K) => {
      if (S(), z.isDisabled) {
        O() !== "" && U("", !1, !0);
        const Y = () => {
          K && (z.onFocus?.({
            currentTarget: K
          }), b(!0));
        };
        _() ? Y() : g = e.window.setTimeout(Y, y);
        return;
      }
      l() && O() !== z.id && U(z.id, !1, !0);
      const G = () => {
        K && (z.onFocus?.({
          currentTarget: K
        }), b(!0));
      };
      _() ? G() : g = e.window.setTimeout(G, y);
    };
  let w, T, I;
  const A = kVe(),
    P = vt(() => t.searchTerm !== void 0 ? t.searchTerm : n()),
    M = () => {
      p !== void 0 && (e.window.clearTimeout(p), p = void 0);
    };
  Zn(() => {
    S(), M(), A.dispose();
  });
  const N = () => {
      const z = t.sections,
        K = [];
      for (let G = 0; G < z.length; G++) {
        const Y = z[G];
        if (Y.type === "items") for (let Q = 0; Q < Y.items.length; Q++) {
          const X = Y.items[Q];
          K.push({
            item: X,
            sectionIndex: G,
            itemIndex: Q,
            id: X.id
          });
        }
      }
      return K;
    },
    O = vt(() => {
      if (t.selectedId || t.onSelectedIdChange) return t.selectedId || "";
      const z = N();
      return t.selectedIndex !== void 0 && z.length > 0 ? z[t.selectedIndex]?.id || "" : r();
    }),
    U = (z, K = !1, G = !1) => {
      u = G;
      let Y = !1;
      if (t.onSelectedIdChange) Y = !0, t.onSelectedIdChange(z);else if (t.selectedIndex !== void 0 && t.onSelectionChange) {
        const X = N().findIndex(ee => ee.id === z);
        X !== -1 && (Y = !0, t.onSelectionChange(X));
      } else Y = !0, s(z);
      Y && !K && !G && setTimeout(() => {
        a(Date.now());
      });
    },
    j = () => N().find(G => G.item.showType === "check" && !G.item.isDisabled)?.id ?? "",
    $ = () => {
      if (t.initialFocusSectionIndex === 1) {
        const z = t.sections.filter(K => K.type === "items");
        if (z.length > 0) {
          const K = z[0];
          for (let G = 0; G < K.items.length; G++) {
            const Y = K.items[G];
            if (!Y.isDisabled) return Y.id;
          }
        }
      }
      if (t.initialFocusSectionIndex !== 1) {
        const z = j();
        if (z) return z;
      }
      return H();
    },
    H = z => {
      const K = !!z?.ignoreInitialFocusSection;
      if (!K && t.initialFocusSectionIndex === "none") return "";
      const Y = N().find(te => !te.item.isDisabled)?.id ?? "";
      if (K) return Y;
      const Q = t.sections.filter(te => te.type === "items"),
        X = t.initialFocusSectionIndex,
        ee = typeof X == "number" ? X : 0;
      if (ee >= 0 && ee < Q.length) {
        const te = Q[ee].items;
        for (let ie = 0; ie < te.length; ie++) {
          const re = te[ie];
          if (!re.isDisabled) return re.id;
        }
      }
      return Y;
    };
  jn(q_(() => P(), () => {
    P().trim() !== "" && U(H({
      ignoreInitialFocusSection: !0
    }));
  })), jn(q_(() => [t.sections, t.initialFocusSectionIndex], () => {
    if (t.initialFocusSectionIndex === "none" || P().trim() !== "") return;
    const z = N(),
      K = O();
    if (!(K ? z.some(Y => Y.id === K && !Y.item.isDisabled) : !1)) {
      const Y = $();
      Y && U(Y, !1);
    }
  })), xQf(A, () => I, () => {
    const z = O();
    return z ? KEl(z) : "";
  }, () => [P(), o()], t.scrollPaddingOptions), jn(q_(() => t.selectedIndex, () => {
    t.autoScrollOnExternalSelectionChange && !u && a(Date.now()), u = !1;
  }, {
    defer: !0
  }));
  const W = () => {
    l() || c(!0);
  };
  return jn(() => {
    const z = K => {
      if (!T) return;
      const G = e.window.getComputedStyle(T);
      if (G.visibility === "hidden" || G.display === "none" || !t.allowExternalFocus && !T.contains(e.window.document.activeElement) || t.onKeyDown && (t.onKeyDown(K), K.defaultPrevented)) return;
      const Y = N(),
        Q = Y.findIndex(ie => ie.id === O()),
        X = Y[Q]?.item;
      if (Q >= 0 && Q < Y.length && !X.isDisabled && X.onKeyDown && (X.onKeyDown(K), K.defaultPrevented)) return;
      const ee = K.ctrlKey && (K.key === "n" || K.key === "j"),
        te = K.ctrlKey && (K.key === "p" || K.key === "k");
      if (K.key === "ArrowDown" || K.key === "ArrowUp" || ee || te) {
        if (K.preventDefault(), Q === -1) {
          const le = Y.findIndex(ce => !ce.item.isDisabled);
          if (le !== -1) {
            const ce = Y[le].id;
            U(ce);
          }
          return;
        }
        const ie = (le, ce) => {
            let ae = le;
            for (;;) {
              if (ae = (ae + ce + Y.length) % Y.length, ae === le) return Q;
              if (!Y[ae].item.isDisabled) return ae;
            }
          },
          re = K.key === "ArrowDown" || ee,
          se = ie(Q, re ? 1 : -1),
          oe = Y[se].id;
        U(oe);
      } else if (K.key === "Enter") {
        const ie = Y[Q]?.item;
        Q >= 0 && Q < Y.length && !ie.isDisabled && (ie.onClick?.(), ie.closeMenuOnClick && t.onClose(!1), P() !== "" && (t.searchTerm === void 0 ? i("") : t.onSearchTermChange && t.onSearchTermChange(""), setTimeout(() => {
          U(ie.id);
        })));
      } else if (K.key === "Escape") !!T?.closest('.toolcall-human-review-menu[data-blocking-run-command="true"]') || (K.preventDefault(), K.stopPropagation(), t.onClose(!1));else if (t.enablePrefixMatching && P() === "" && K.key.length === 1 && !K.ctrlKey && !K.metaKey && !K.altKey) {
        K.preventDefault();
        const ie = (d() + K.key).toLowerCase();
        h(ie), M(), p = e.window.setTimeout(() => {
          h("");
        }, f);
        const re = Y.findIndex(se => se.item.isDisabled ? !1 : se.item.title.toLowerCase().startsWith(ie));
        if (re !== -1) {
          const se = Y[re].id;
          U(se);
        }
      }
    };
    e.window.addEventListener("keydown", z), Zn(() => {
      e.window.removeEventListener("keydown", z);
    });
  }), (() => {
    var z = WQf();
    return z.addEventListener("mousemove", W), td(K => {
      if (T = K, t.setInternalMenuDomRef?.(K), !t.shouldShowInput && !t.allowExternalFocus) {
        const G = async (Y = 0) => {
          await new Promise(Q => setTimeout(Q, 0)), K?.focus(), K !== e.window.document.activeElement && Y < 10 && G(Y + 1);
        };
        G();
      }
    }, z), je(z, Ie(Bt, {
      get when() {
        return t.shouldShowInput;
      },
      get children() {
        var K = HQf(),
          G = K.firstChild;
        return K.style.setProperty("display", "flex"), K.style.setProperty("gap", "4px"), K.style.setProperty("align-items", "center"), K.style.setProperty("padding", "0px 6px"), K.style.setProperty("border", "none"), K.style.setProperty("box-sizing", "border-box"), K.style.setProperty("outline", "none"), K.style.setProperty("margin", "2px"), je(K, Ie(Bt, {
          get when() {
            return t.isSubMenu;
          },
          get children() {
            var Y = ATe();
            return Y.addEventListener("click", () => {
              t.backToParentMenu?.(), w?.focus();
            }), Y.style.setProperty("opacity", "0.3"), Wn(() => Lr(Y, `text-dropdown-foreground !mr-0 !text-[12px] shrink-0 ${ni.asClassName(yt.arrowLeftTwo)} ${t.backToParentMenu ? "cursor-pointer" : ""}`)), Y;
          }
        }), G), G.addEventListener("input", Y => {
          const Q = Y.target.value;
          t.searchTerm === void 0 ? i(Q) : t.onSearchTermChange && t.onSearchTermChange(Q);
        }), td(Y => {
          w = Y, t.setInputDomRef?.(Y);
          const Q = async (X = 0) => {
            await new Promise(ee => setTimeout(ee, 0)), w?.focus(), w !== window.document.activeElement && X < 10 && Q(X + 1);
          };
          Q();
        }, G), Wn(Y => {
          var Q = `text-[12px] leading-[15px] rounded bg-[transparent] text-input-foreground py-[3px] px-0 flex-1 min-w-0 !border-none !outline-hidden box-border placeholder:opacity-50 ${t.inputClass}`,
            X = t.inputPlaceholder ?? "Add files, folders, docs...";
          return Q !== Y.e && Lr(G, Y.e = Q), X !== Y.t && So(G, "placeholder", Y.t = X), Y;
        }, {
          e: void 0,
          t: void 0
        }), Wn(() => G.value = P()), K;
      }
    }), null), je(z, Ie(sct, {
      get maxHeight() {
        return t.maxHeight;
      },
      scrollingDirection: "vertical",
      nonReactiveElementOptions: {
        verticalScrollbarSize: 10,
        alwaysConsumeMouseWheel: !0
      },
      scrollable: A,
      useResizeObserver: !0,
      get onScroll() {
        return t.onScroll;
      },
      get disableScroll() {
        return t.disableScroll;
      },
      setScrollContainerRef: K => {
        I = K;
      },
      children: K => (() => {
        var G = GQf();
        return G.addEventListener("mouseleave", Y => {
          const Q = Y.relatedTarget;
          if (Q && Q.closest(".workbench-hover-container")) return;
          S(), b(!1);
          const X = O();
          if (X) {
            const te = (() => {
              const ie = [];
              for (const re of t.sections) if (re.type === "items") for (const se of re.items) ie.push({
                item: se,
                id: se.id
              });
              return ie;
            })().find(ie => ie.id === X);
            if (te) {
              const ie = T?.querySelector(`#${KEl(X)}`);
              te.item.onBlur?.({
                currentTarget: ie ?? null
              });
            }
          }
        }), td(Y => {
          K(Y);
        }, G), je(G, Ie(dfn, {
          get each() {
            return t.sections;
          },
          children: Y => Ie(o2, {
            get children() {
              return [Ie(Up, {
                get when() {
                  return Y().type === "divider";
                },
                get children() {
                  return Ie(qQf, {});
                }
              }), Ie(Up, {
                get when() {
                  return Y().type === "message";
                },
                get children() {
                  return Ie(YEl, {
                    get message() {
                      return Y().message;
                    }
                  });
                }
              }), Ie(Up, {
                get when() {
                  return Y().type === "custom";
                },
                get children() {
                  var Q = MMn();
                  return je(Q, () => Y().content), Wn(X => (X = Y()?.title === "tree" ? `${t.maxHeight}px` : "auto") != null ? Q.style.setProperty("height", X) : Q.style.removeProperty("height")), Q;
                }
              }), Ie(Up, {
                get when() {
                  return Y().type === "items";
                },
                get children() {
                  return Ie(VQf, {
                    get title() {
                      return Y().title;
                    },
                    get message() {
                      return Y().message;
                    },
                    get children() {
                      return Ie(Nu, {
                        get each() {
                          return Y().items;
                        },
                        children: Q => {
                          const [X, ee] = Yt(null);
                          return (() => {
                            var te = MMn();
                            return te.addEventListener("click", ie => {
                              Q.isDisabled || (Q.skipSelectionUpdate || U(Q.id), Q.onClick?.(ie), Q.closeMenuOnClick && t.onClose(!1));
                            }), te.addEventListener("mouseup", ie => {
                              Q.onMouseUp && Q.onMouseUp(ie);
                            }), te.addEventListener("mousedown", ie => {
                              t.onMouseDown && t.onMouseDown(ie);
                            }), te.addEventListener("mouseleave", ie => {
                              const re = ie.relatedTarget;
                              if (!(re && re.closest(".workbench-hover-container")) && (S(), "onMouseLeave" in Q && Q.onMouseLeave && Q.onMouseLeave(), O() === Q.id)) {
                                const se = X();
                                se && Q.onBlur?.({
                                  currentTarget: se
                                });
                              }
                            }), te.addEventListener("mouseenter", ie => {
                              if (!l()) return;
                              const re = X();
                              "onMouseEnter" in Q && Q.onMouseEnter && Q.onMouseEnter(ie), k(Q, re);
                            }), td(ee, te), je(te, Ie(zQf, p1({
                              get isSelected() {
                                return O() === Q.id;
                              }
                            }, Q))), Wn(() => So(te, "id", KEl(Q.id))), te;
                          })();
                        }
                      });
                    }
                  });
                }
              })];
            }
          })
        })), G;
      })()
    }), null), Wn(K => {
      var G = {
          "box-sizing": "border-box",
          "border-radius": "6px",
          "background-color": "var(--vscode-dropdown-background)",
          border: "1px solid var(--vscode-commandCenter-inactiveBorder, var(--vscode-widget-border))",
          "align-items": "stretch",
          "font-size": "12px",
          display: "flex",
          "flex-direction": "column",
          gap: "2px",
          padding: "0px",
          contain: "paint",
          outline: "none",
          "pointer-events": "auto",
          ...t.internalContainerStyle
        },
        Y = t["data-testid"];
      return K.e = Ka(z, G, K.e), Y !== K.t && So(z, "data-testid", K.t = Y), K;
    }, {
      e: void 0,
      t: void 0
    }), z;
  })();
}
function RMe(t) {
  const {
    "data-testid": e,
    class: n,
    ...i
  } = t;
  return Ie(wk0, p1(i, {
    get position() {
      return t.position;
    },
    get close() {
      return t.onClose;
    },
    get width() {
      return t.width ?? 240;
    },
    get style() {
      return {
        "border-radius": "6px",
        ...(typeof t.style == "object" ? t.style : {})
      };
    },
    class: `typeahead-popover mentions-menu${n ? ` ${n}` : ""}`,
    get nonBlockingRoot() {
      return t.nonBlockingRoot;
    },
    get strictNonBlockingRoot() {
      return t.strictNonBlockingRoot;
    },
    get allowedOutsideClickElements() {
      return t.allowedOutsideClickElements;
    },
    get shouldMountInPortal() {
      return t.shouldMountInPortal ?? !0;
    },
    get children() {
      return Ie(DQf, t);
    }
  }));
}