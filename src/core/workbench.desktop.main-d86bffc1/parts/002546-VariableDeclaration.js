var T3y = VI(PYp),
  E3y = e => {
    const t = xr(),
      n = {
        adminSettingsService: t.adminSettingsService,
        aiService: t.aiService,
        clipboardService: t.clipboardService,
        cursorAuthenticationService: t.cursorAuthenticationService,
        cursorCredsService: t.cursorCredsService,
        fileDialogService: t.fileDialogService,
        fileService: t.fileService,
        notificationService: t.notificationService,
        storageService: t.storageService
      };
    return _e(T3y, {
      get bcId() {
        return e.bcId;
      },
      get enableDrawing() {
        return e.enableDrawing;
      },
      get images() {
        return e.images;
      },
      get initialIndex() {
        return e.initialIndex;
      },
      get isOpen() {
        return e.isOpen;
      },
      get onClose() {
        return e.onClose;
      },
      get onSaveDrawing() {
        return e.onSaveDrawing;
      },
      get portalRoot() {
        return t.portalElement;
      },
      services: n
    });
  };
ho();
var I3y = Et("<div>"),
  x3y = Et('<div class="context-pill context-pill-image"><div class=image-pill-container><img alt="Attached image"class=image-pill-img>');
function LYp(e, t) {
  const n = Ae.file(e.path);
  return {
    src: `${$d.uriToBrowserUri(n).toString()}?t=${e.loadedAt}`,
    alt: `Attached image ${t + 1}`,
    path: e.path
  };
}
var A3y = e => {
  const t = xr(),
    [n, i] = $t(!1),
    [r, s] = $t(!0),
    [o, a] = $t(!1),
    c = He(() => !r() || !e.data?.path ? "" : LYp(e.data, 0).src),
    l = He(() => (e.allImages?.length ? e.allImages : [e.data]).map((p, g) => LYp(p, g))),
    u = async h => {
      if (!e.setSelectedImages || !e.getSelectedImages) return;
      const p = e.getSelectedImages();
      if (!p[h.index]) return;
      const v = t.workspaceContextService.getWorkspace().id,
        b = Ae.joinPath(t.environmentService.workspaceStorageHome, v, "images");
      await t.fileService.createFolder(b);
      const y = Ae.joinPath(b, `composer-annotation-${zn()}.png`);
      await t.fileService.writeFile(y, Ai.wrap(h.bytes));
      const w = p.map((E, x) => x === h.index ? {
        ...E,
        path: y.fsPath,
        dimension: {
          width: h.width,
          height: h.height
        },
        loadedAt: Date.now()
      } : E);
      e.setSelectedImages(w);
    };
  return sn(() => {
    const h = e.data?.path;
    if (!h) return;
    const p = Ae.file(h);
    t.fileService.exists(p).then(g => {
      s(g);
    }).catch(() => {
      s(!1);
    });
  }), [(() => {
    var h = x3y(),
      p = h.firstChild,
      g = p.firstChild;
    return h.addEventListener("mouseleave", () => {
      i(!1);
    }), h.addEventListener("mouseenter", () => {
      i(!0);
    }), h.addEventListener("click", f => {
      e.disabled || (f.stopPropagation(), a(!0), e.onClick?.(f));
    }), Fe(p, _e(Dt, {
      get when() {
        return n() && e.onRemove;
      },
      get children() {
        var f = I3y();
        return f.addEventListener("click", v => {
          v.stopPropagation(), e.onRemove?.();
        }), Dn(() => Ki(f, `image-pill-close-button ${Ft.asClassName(Oe.close)}`)), f;
      }
    }), null), Dn(f => {
      var v = e.id,
        b = !!e.isSelected,
        y = !!e.willBeOmitted,
        w = !!e.disabled,
        E = c();
      return v !== f.e && Bs(h, "id", f.e = v), b !== f.t && h.classList.toggle("context-pill-selected", f.t = b), y !== f.a && h.classList.toggle("context-pill-omitted", f.a = y), w !== f.o && h.classList.toggle("context-pill-disabled", f.o = w), E !== f.i && Bs(g, "src", f.i = E), f;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0
    }), h;
  })(), _e(Dt, {
    get when() {
      return o();
    },
    get children() {
      return _e(E3y, {
        get images() {
          return l();
        },
        get initialIndex() {
          return e.imageIndex ?? 0;
        },
        get isOpen() {
          return o();
        },
        onClose: () => a(!1),
        get enableDrawing() {
          return !!(e.setSelectedImages && e.getSelectedImages);
        },
        onSaveDrawing: h => u({
          index: h.index,
          bytes: h.bytes,
          width: h.width,
          height: h.height
        })
      });
    }
  })];
};
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar();
var R3y = Et("<div>"),
  M3y = Et('<div class="context-pill context-pill-video"><span class=video-pill-play-overlay aria-hidden=true><svg class=video-pill-play-icon fill=currentColor viewBox="0 0 24 24"><path d="M8 5v14l11-7z">'),
  D3y = Et("<video class=video-pill-preview muted playsinline preload=metadata>"),
  P3y = e => {
    const [t, n] = $t(!1);
    return (() => {
      var i = M3y(),
        r = i.firstChild;
      return i.addEventListener("mouseleave", () => {
        n(!1);
      }), i.addEventListener("mouseenter", () => {
        n(!0);
      }), i.addEventListener("click", s => {
        e.disabled || (s.stopPropagation(), e.onClick?.(s));
      }), Fe(i, _e(Dt, {
        get when() {
          return e.url;
        },
        children: s => (() => {
          var o = D3y();
          return Dn(() => Bs(o, "src", s())), o;
        })()
      }), r), Fe(i, _e(Dt, {
        get when() {
          return t() && e.onRemove;
        },
        get children() {
          var s = R3y();
          return s.addEventListener("click", o => {
            o.stopPropagation(), e.onRemove?.();
          }), Dn(() => Ki(s, `video-pill-close-button ${Ft.asClassName(Oe.close)}`)), s;
        }
      }), null), Dn(s => {
        var o = e.id,
          a = !!e.disabled;
        return o !== s.e && Bs(i, "id", s.e = o), a !== s.t && i.classList.toggle("context-pill-disabled", s.t = a), s;
      }, {
        e: void 0,
        t: void 0
      }), i;
    })();
  },
  NYp = Et("<div>"),
  L3y = Et("<div class=context-pill><i></i><span>"),
  esa = To(!1),
  N3y = e => {
    const t = Ug();
    t.set(esa, !1);
    const n = $a(t, esa),
      i = r => t.set(esa, r);
    return (() => {
      var r = L3y(),
        s = r.firstChild,
        o = s.nextSibling;
      return r.addEventListener("mouseleave", () => i(!1)), r.addEventListener("mouseenter", () => i(!0)), Fe(o, () => e.name ?? "Document"), Fe(r, _e(Dt, {
        get when() {
          return n() && e.onRemove;
        },
        get children() {
          var a = NYp();
          return a.addEventListener("click", c => {
            c.stopPropagation(), e.onRemove?.();
          }), Dn(() => Ki(a, Ft.asClassName(Oe.close))), a;
        }
      }), null), Dn(a => {
        var c = e.id,
          l = e.name,
          u = Ft.asClassName(Oe.filePdf);
        return c !== a.e && Bs(r, "id", a.e = c), l !== a.t && Bs(r, "title", a.t = l), u !== a.a && Ki(s, a.a = u), a;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), r;
    })();
  },
  O3y = e => {
    const t = () => e.videos ?? [],
      n = () => e.documents ?? [],
      i = r => {
        if (!e.isModifiable || !e.setSelectedImages || !e.getSelectedImages) return;
        const o = e.getSelectedImages().filter((a, c) => c !== r);
        e.setSelectedImages(o);
      };
    return (() => {
      var r = NYp();
      return r.style.setProperty("width", "100%"), r.style.setProperty("overflow", "hidden"), r.style.setProperty("height", "32px"), r.style.setProperty("margin-top", "2px"), Fe(r, _e(V8, {
        scrollingDirection: "horizontal",
        style: {
          height: "100%",
          width: "100%"
        },
        innerContainerStyle: {
          display: "flex",
          gap: "8px",
          height: "32px"
        },
        get children() {
          return [_e(FBt, {
            get each() {
              return e.images;
            },
            children: (s, o) => _e(A3y, {
              get data() {
                return s();
              },
              get allImages() {
                return e.images;
              },
              imageIndex: o,
              get getSelectedImages() {
                return e.getSelectedImages;
              },
              get setSelectedImages() {
                return e.setSelectedImages;
              },
              get onRemove() {
                return e.isModifiable ? () => i(o) : void 0;
              }
            })
          }), _e(FBt, {
            get each() {
              return t();
            },
            children: s => _e(P3y, {
              get id() {
                return s().id;
              },
              get name() {
                return s().name;
              },
              get url() {
                return s().url;
              },
              onClick: () => e.onVideoClick?.(s()),
              get onRemove() {
                return e.isModifiable && e.onVideoRemove ? () => e.onVideoRemove?.(s().id) : void 0;
              }
            })
          }), _e(FBt, {
            get each() {
              return n();
            },
            children: s => _e(N3y, {
              get id() {
                return s().id;
              },
              get name() {
                return s().name;
              },
              get onRemove() {
                return e.isModifiable && e.onDocumentRemove ? () => e.onDocumentRemove?.(s().id) : void 0;
              }
            })
          })];
        }
      })), r;
    })();
  };
ho(), fXt(), I(), xy();
function OYp(e, t) {
  return JSON.stringify(e.read(() => t.exportJSON()));
}
function FYp(e, t, n, i) {
  if (t.__type !== i.__type || t !== i && OYp(e, t) !== OYp(n, i) || Yc(t) !== Yc(i)) return !1;
  if (!Yc(t) || !Yc(i)) return !0;
  let r = t.__first,
    s = i.__first;
  for (; r !== null && s !== null;) {
    const o = e._nodeMap.get(r),
      a = n._nodeMap.get(s);
    if (!FYp(e, o, n, a)) return !1;
    r = o.__next, s = a.__next;
  }
  return r === null && s === null;
}
function F3y(e, t) {
  if (e === t) return !0;
  if (e === void 0 || t === void 0) return !1;
  if (e._nodeMap === t._nodeMap) return !0;
  const n = e._nodeMap.get("root"),
    i = t._nodeMap.get("root");
  return FYp(e, n, t, i);
}
function B3y(e, t) {
  return F3y(e.getEditorState(), t.historyState.current?.editorState);
}
I();
function U3y(e) {
  return e === !0;
}
VY(), I(), Ve(), Ve(), Hf(), ti(), I(), ti();
function $3y(e, t, n) {
  const i = n?.scrollZoneSize ?? 50,
    r = n?.scrollSpeed ?? 10,
    s = n?.scrollThrottle ?? 16;
  let o = null,
    a = !1,
    c = !1,
    l = 0,
    u = null;
  const h = b => {
      if (!a) return;
      c = !0;
      const y = e();
      if (!y) return;
      u || (u = y.getBoundingClientRect());
      const w = b.clientY;
      let E = 0;
      if (w < u.top + i ? E = -1 : w > u.bottom - i && (E = 1), E === 0) {
        o !== null && (window.cancelAnimationFrame(o), o = null);
        return;
      }
      if (o === null) {
        const x = t.getScrollDimensions(),
          A = x.scrollHeight - x.height,
          M = D => {
            if (D - l < s) {
              o = window.requestAnimationFrame(M);
              return;
            }
            if (l = D, !a) {
              o = null;
              return;
            }
            const L = t.getCurrentScrollPosition().scrollTop,
              O = E * r,
              F = Math.max(0, Math.min(L + O, A));
            F !== L && t.setScrollPositionNow({
              scrollTop: F
            }), o = window.requestAnimationFrame(M);
          };
        o = window.requestAnimationFrame(M);
      }
    },
    p = () => {
      a && (a = !1, c = !1, u = null, document.removeEventListener("mousemove", h), o !== null && (window.cancelAnimationFrame(o), o = null)), a = !0, c = !1, u = null, document.addEventListener("mousemove", h, {
        passive: !0
      });
    },
    g = b => {
      const y = a,
        w = c;
      if (a = !1, c = !1, u = null, document.removeEventListener("mousemove", h), o !== null && (window.cancelAnimationFrame(o), o = null), y && w && document.getSelection()?.toString()) {
        b.preventDefault(), b.stopPropagation();
        let E;
        const x = () => {
            document.removeEventListener("click", A, !0), E !== void 0 && (window.clearTimeout(E), E = void 0);
          },
          A = M => {
            x(), M.stopPropagation(), M.preventDefault();
          };
        document.addEventListener("click", A, !0), E = window.setTimeout(() => {
          x();
        }, 500);
      }
    },
    f = b => {
      e()?.contains(b.target) && p();
    },
    v = b => {
      e()?.contains(b.target) && p();
    };
  il(() => {
    document.addEventListener("mousedown", f, {
      passive: !0,
      capture: !0
    }), document.addEventListener("mouseup", g, {
      passive: !1,
      capture: !0
    }), document.addEventListener("pointerdown", v, {
      passive: !0,
      capture: !0
    }), document.addEventListener("pointerup", g, {
      passive: !1,
      capture: !0
    }), Rn(() => {
      a = !1, c = !1, u = null, o !== null && (window.cancelAnimationFrame(o), o = null), document.removeEventListener("mousedown", f, {
        capture: !0
      }), document.removeEventListener("mouseup", g, {
        capture: !0
      }), document.removeEventListener("pointerdown", v, {
        capture: !0
      }), document.removeEventListener("pointerup", g, {
        capture: !0
      }), document.removeEventListener("mousemove", h);
    });
  });
}
b_(), SH();
var BYp = To(0),
  UYp = To(0),
  $Yp = To(0),
  HYp = To(!1),
  WYp = To(0),
  GYp = To(void 0),
  jYp = To(void 0),
  H3y = e => {
    const t = Ug(),
      n = $a(t, BYp),
      i = E => t.set(BYp, E),
      r = $a(t, UYp),
      s = E => t.set(UYp, E),
      o = $a(t, $Yp),
      a = E => t.set($Yp, E),
      c = $a(t, HYp),
      l = E => t.set(HYp, E),
      u = o8n(),
      h = $a(t, WYp),
      p = E => t.set(WYp, E);
    sn(() => {
      const E = e.inputBoxDelegate;
      E && (E.registerScrollToBottomTrigger?.(() => {
        p(x => x + 1);
      }), Rn(() => {
        E.clearScrollToBottomTrigger?.();
      }));
    });
    const g = $a(t, GYp),
      f = E => t.set(GYp, E),
      v = $a(t, jYp),
      b = E => t.set(jYp, E),
      y = He(() => e.minHeight ?? 18);
    $3y(g, u), sn(() => {
      w();
    }), sn(() => {
      const E = g();
      if (!E) return;
      const x = M => {
        M.stopPropagation(), M.preventDefault();
      };
      E.addEventListener("wheel", x, {
        passive: !1
      });
      const A = new ResizeObserver(() => {
        w(!0);
      });
      A.observe(E), Rn(() => {
        E.removeEventListener("wheel", x), A.disconnect();
      });
    }), Rn(() => {
      u.dispose();
    });
    const w = (E = !1) => {
      const x = n(),
        A = v()?.getRootElement(),
        M = E ? A?.getBoundingClientRect().height : void 0;
      let L = typeof M == "number" ? M : x;
      const O = y();
      if (!Number.isFinite(L) || L <= 0) {
        const G = o();
        L = Math.max(G > 0 ? G : O, O);
      }
      (A?.textContent ?? "").trim().length === 0 && (L = O), L = Math.max(L, O);
      const H = e.maxHeight ? Math.min(L, e.maxHeight) : L,
        B = o();
      l(H < B), a(H), s(H), u.setScrollDimensions({
        height: H,
        scrollHeight: L
      }, !0);
    };
    return _e(V8, {
      class: "smooth-height",
      get style() {
        return {
          height: `${r()}px`,
          "min-height": `${y()}px`,
          width: "100%",
          ...(e.maxHeight && {
            "max-height": `${e.maxHeight}px`
          }),
          transition: e.animateHeight ? c() ? "height 260ms cubic-bezier(0.33, 1, 0.68, 1)" : "height 200ms cubic-bezier(0.2, 0.8, 0.2, 1)" : "none",
          "will-change": "height",
          ...e.scrollableStyle
        };
      },
      contentStyle: {
        display: "block"
      },
      get innerContainerStyle() {
        return e.innerContainerStyle;
      },
      scrollable: u,
      scrollingDirection: "vertical",
      autoScrollToBottom: !0,
      get scrollToBottomTrigger() {
        return h();
      },
      get reactiveElementOptions() {
        return e.reactiveScrollableOptions;
      },
      nonReactiveElementOptions: {
        useShadows: !1
      },
      setContainerRef: f,
      get children() {
        return _e(RYo, Fk(e, {
          setContentHeight: E => {
            i(E), e.setContentHeight?.(E);
          },
          setEditor: E => {
            b(E), e.setEditor?.(E);
          },
          get inputBoxDelegate() {
            return e.inputBoxDelegate;
          },
          get containerStyle() {
            return {
              ...e.containerStyle,
              height: "100%",
              "min-height": `${y()}px`,
              "max-height": "none",
              overflow: "visible"
            };
          }
        }));
      }
    });
  };
I(), ti();
function tsa(e) {
  return He(() => "1px solid " + (e() ? "var(--cursor-stroke-primary)" : "var(--cursor-stroke-secondary)"));
}
var W3y = Et("<div><div>"),
  VYp = Et("<div>"),
  G3y = Et("<div class=ai-input-full-input-box-bottom-container>"),
  j3y = Et("<div><div><div>");
function nsa(e, t) {
  let n = e;
  for (; n && n !== t;) {
    if (n instanceof HTMLElement && n.classList.contains("mention")) return n;
    n = n.parentNode;
  }
  return null;
}
function qYp(e, t, n) {
  const i = e.caretPositionFromPoint(t, n);
  if (i) {
    const r = e.createRange();
    return r.setStart(i.offsetNode, i.offset), r.collapse(!0), r;
  }
  return null;
}
function zYp(e, t) {
  const n = e.ownerDocument.defaultView;
  if (!n) return !1;
  const i = n.getSelection();
  if (!i || i.rangeCount === 0) return !1;
  let r = i.getRangeAt(0).getBoundingClientRect();
  if (!r || r.height === 0) {
    const h = i.anchorNode;
    if (h) {
      const p = nsa(h, e);
      p ? r = p.getBoundingClientRect() : h.nodeType === Node.ELEMENT_NODE ? r = h.getBoundingClientRect() : h.parentElement && (r = h.parentElement.getBoundingClientRect());
    }
    if (!r || r.height === 0) return !1;
  }
  const s = parseInt(n.getComputedStyle(e).lineHeight);
  if (isNaN(s) || s <= 0) return !1;
  const o = r.left,
    a = t === "up" ? r.top - s / 2 : r.bottom + s / 2,
    c = e.ownerDocument;
  let l = qYp(c, o, a);
  if (!l || !e.contains(l.startContainer)) return !1;
  const u = nsa(l.startContainer, e);
  if (u) {
    const h = u.getBoundingClientRect(),
      g = o - h.left < h.right - o ? h.left - 1 : h.right + 1,
      f = qYp(c, g, a);
    if (!f || !e.contains(f.startContainer) || nsa(f.startContainer, e)) return !1;
    l = f;
  }
  return i.removeAllRanges(), i.addRange(l), !0;
}
function V3y(e) {
  let t = !1;
  return e.update(() => {
    const n = dl();
    if (!kc(n) || !n.isCollapsed()) return;
    const i = n.anchor.getNode();
    if (!_l(i) || !i.isToken() || i.getType() !== "mention") return;
    const r = i.getParent();
    !Yc(r) || r.isInline() || (r.selectEnd(), t = !0);
  }), t;
}
var q3y = e => {
  const t = xr(),
    n = t.undoRedoService,
    [i] = jF(t.storageService, "composerAutocompleteHeuristicsEnabled"),
    s = i() === !0;
  let o;
  const [a, c] = $t(!1),
    [l, u] = $t(null),
    [h, p] = $t(null);
  let g;
  Rn(() => {
    g?.(), g = void 0;
  });
  const [f, v] = $t(!1),
    b = tsa(f);
  sn(() => {
    const ne = e.undoRedoUri;
    Rn(() => {
      ne && n.removeElements(ne);
    });
  });
  const y = He(() => e.isMentionsMenuOpen?.() ?? a()),
    w = He(() => {
      const ne = e.setIsMentionsMenuOpen ?? c;
      return oe => {
        ne(oe);
      };
    }),
    E = He(() => e.inputBoxDelegate ?? new hbe()),
    x = {
      ...Kfr(),
      namespace: "chat-input" + e.id,
      onError: ne => {
        console.error(ne);
      },
      nodes: [...(Kfr().nodes || [])]
    },
    A = ne => (Y(!1), e.triggerScrollToBottom && e.triggerScrollToBottom(), e.onSubmit?.(ne)),
    M = He(() => e.images() ?? []),
    D = He(() => e.videos?.() ?? []),
    L = He(() => e.documents?.() ?? []),
    O = He(() => M().length > 0 || D().length > 0 || L().length > 0),
    F = () => y() || !h()?.getRootElement() || !$lr(h()) ? !1 : e.onFurtherArrowUp?.() ?? !1,
    H = He(() => [{
      command: g8e,
      callback: ne => {
        if (ne.key !== "End" || ne.shiftKey || ne.altKey || ne.ctrlKey || ne.metaKey || y()) return !1;
        const oe = h();
        return !oe || !V3y(oe) ? !1 : (ne.preventDefault(), ne.stopPropagation(), !0);
      },
      priority: nE
    }, {
      command: f8e,
      callback: ne => {
        const oe = h()?.getRootElement();
        if (!oe) return !1;
        if (!MYo(oe)) return !ne.shiftKey && oe.querySelectorAll(".mention").length > 0 && zYp(oe, "up") ? (ne.preventDefault(), ne.stopPropagation(), !0) : !1;
        if (ne.shiftKey) return !1;
        if (e.overrideArrowUp) {
          const le = e.overrideArrowUp(ne);
          if (le) return le;
        }
        return $lr(h()) ? F() : (ne.preventDefault(), ne.stopPropagation(), h()?.update(() => {
          Qp().selectStart();
        }), !0);
      },
      priority: nE
    }, {
      command: v8e,
      callback: ne => {
        const oe = h()?.getRootElement();
        if (!oe) return !1;
        if (!DYo(oe)) return !ne.shiftKey && oe.querySelectorAll(".mention").length > 0 && zYp(oe, "down") ? (ne.preventDefault(), ne.stopPropagation(), !0) : !1;
        if (ne.shiftKey) return !1;
        if (e.overrideArrowDown) {
          const le = e.overrideArrowDown(ne);
          if (le) return le;
        }
        return e.onFurtherArrowDown ? e.onFurtherArrowDown() : !1;
      },
      priority: nE
    }, ...(e.extraCommandListeners?.find(ne => ne.command === _8e) ? [] : [{
      command: _8e,
      callback: ne => !!A(ne)
    }]), {
      command: qZs,
      callback: ne => ne.shiftKey ? !1 : (e.onReset?.(), !0)
    }, ...(e.extraCommandListeners ?? [])]);
  il(() => {
    if (o) {
      e.setContainerWidth?.(o.offsetWidth);
      const ne = ua(),
        oe = new ne.ResizeObserver(ce => {
          for (const le of ce) e.setContainerWidth?.(le.contentRect.width);
        });
      oe.observe(o), Rn(() => oe.disconnect());
    }
  });
  const B = () => {
    if (e.readonly) return;
    let ne = 3;
    const oe = (ce = 0) => {
      ce >= ne || setTimeout(() => {
        E().focus(), E().isFocused() || oe(ce + 1);
      }, 10);
    };
    oe();
  };
  il(() => {
    e.autofocus && B();
  });
  let G = !1;
  const j = [];
  function q() {
    const ne = j.shift();
    ne && u(ne);
  }
  sn(() => {
    const ne = e.mentionIdsToDelete?.();
    if (ne && ne.length > 0) {
      for (const oe of ne) j.push(oe);
      G || (G = !0, q());
    }
  }), sn(xv(() => l(), ne => {
    ne === null && j.length > 0 ? q() : G = !1;
  }));
  const [z, Y] = $t(!1);
  let Z;
  const X = He(() => ({
      position: "relative",
      "padding-top": "0px",
      "align-items": e.isCompactMode ? "center" : "",
      cursor: e.readonly ? "default" : "text",
      gap: e.isCompactMode ? "2px" : "0px",
      display: e.isCompactMode ? "flex" : "",
      flex: e.isCompactMode ? 1 : "unset",
      "pointer-events": e.readonly ? "none" : "auto",
      "user-select": e.readonly ? "none" : "auto"
    })),
    K = e.bottomContent,
    Q = e.bottomLeftContent,
    te = e.bottomRightContent,
    ee = K || Q || te;
  return (() => {
    var ne = j3y(),
      oe = ne.firstChild,
      ce = oe.firstChild;
    return ne.addEventListener("mouseup", () => {
      Y(!1);
    }), ne.addEventListener("mousedown", le => {
      e.onMouseDownWithinInput?.(le), le.target === le.currentTarget && e.onStartDrag?.(le);
    }), ne.addEventListener("click", le => {
      e.readonly || le.target === le.currentTarget && !t.window.getSelection()?.toString() && E().focus();
    }), ne.addEventListener("drop", le => {
      if (clearTimeout(Z), Y(!1), le.defaultPrevented || le.hardCodedStopper || Jae() || UIe()) return;
      le.preventDefault();
      const ue = o?.querySelector(".aislash-editor-input");
      if (ue) {
        const de = new DragEvent(le.type, le);
        de.hardCodedStopper = !0, ue.dispatchEvent(de);
      }
    }), ne.addEventListener("mouseleave", () => {
      Y(!1);
    }), ne.addEventListener("dragleave", le => {
      le.preventDefault(), Z = setTimeout(() => {
        Y(!1);
      }, 50);
    }), ne.addEventListener("dragover", le => {
      Jae() || UIe() || (le.preventDefault(), clearTimeout(Z), Y(!0));
    }), ne.addEventListener("dragenter", le => {
      Jae() || UIe() || (le.preventDefault(), clearTimeout(Z), Y(!0));
    }), ou(le => {
      o = le, e.setContainerRef?.(le);
    }, ne), Fe(ne, () => e.children, oe), Fe(ne, _e(Dt, {
      get when() {
        return Wr(() => !e.isCompactMode)() && O();
      },
      get children() {
        var le = W3y(),
          ue = le.firstChild;
        return le.style.setProperty("border-bottom", "none"), le.style.setProperty("display", "flex"), le.style.setProperty("flex-direction", "column"), le.style.setProperty("gap", "2px"), ue.style.setProperty("display", "flex"), ue.style.setProperty("flex-direction", "column"), ue.style.setProperty("gap", "4px"), ue.style.setProperty("outline", "none"), ue.style.setProperty("overflow", "hidden"), Fe(ue, _e(O3y, {
          get images() {
            return M();
          },
          get videos() {
            return D();
          },
          get documents() {
            return L();
          },
          get onVideoClick() {
            return e.onVideoClick;
          },
          get onVideoRemove() {
            return e.onVideoRemove;
          },
          get onDocumentRemove() {
            return e.onDocumentRemove;
          },
          get bubbleId() {
            return e.bubbleId;
          },
          isModifiable: !0,
          getSelectedImages: () => e.getContext().selectedImages ?? [],
          setSelectedImages: de => e.setContext("selectedImages", de)
        })), le;
      }
    }), oe), Fe(ne, _e(Dt, {
      get when() {
        return z() || e.isPaneDragging?.();
      },
      get children() {
        var le = VYp();
        return le.style.setProperty("position", "absolute"), le.style.setProperty("top", "0"), le.style.setProperty("left", "0"), le.style.setProperty("right", "0"), le.style.setProperty("bottom", "0"), le.style.setProperty("background-color", "var(--vscode-editor-background)"), le.style.setProperty("opacity", "0.5"), le.style.setProperty("border-radius", "var(--ai-input-full-input-box-border-radius, 0.5rem)"), le.style.setProperty("z-index", "1"), le;
      }
    }), oe), oe.style.setProperty("display", "flex"), ce.addEventListener("click", le => {
      e.readonly || le.target === le.currentTarget && E().focus();
    }), Fe(ce, _e(H3y, Fk(e, {
      get composerDataHandle() {
        return e.composerDataHandle;
      },
      get placeholder() {
        return e.placeholder;
      },
      animateHeight: !1,
      get reactiveScrollableOptions() {
        return {
          verticalScrollbarSize: e.shouldNarrowScrollbar ? 6 : 10
        };
      },
      ignoreTextForLastSelectionRemoval: !0,
      get minHeight() {
        return e.minHeight ?? mji();
      },
      get maxHeight() {
        return e.maxHeight ?? VBu;
      }
    }, Kwn, () => e.sideEffects(), () => e.supports(), {
      get atMentionsDisabled() {
        return U3y(e.atMentionsDisabled);
      },
      get inputOnBottom() {
        return e.role === "bottom";
      },
      onMentionsMenuOpen: () => w()(!0),
      onMentionsMenuClose: () => w()(!1),
      get onEscape() {
        return e.onEscape;
      },
      shouldFilterGhostText: s,
      get extraPlugins() {
        return [_e(XFb, {}), _e(kOp, {
          get text() {
            return e.text;
          },
          get richText() {
            return e.richText;
          },
          get force() {
            return e.forceText;
          },
          get setForce() {
            return e.setForceText;
          },
          onDidSetContent: () => {
            e.undoRedoUri && t.undoRedoService.removeElements(e.undoRedoUri);
          }
        }), ...(e.extraPlugins ?? [])];
      },
      source: "chat",
      editorConfig: () => x,
      useArrowsForHistory: !1,
      get extraCommandListeners() {
        return H();
      },
      onFocus: () => {
        e.onFocus?.(), v(!0);
      },
      onBlur: () => {
        e.onBlur?.(), v(!1);
      },
      get initText() {
        return e.richText;
      },
      get setText() {
        return e.setText;
      },
      get setRichText() {
        return e.setRichText;
      },
      get inputBoxDelegate() {
        return E();
      },
      style: {
        padding: "0px"
      },
      get placeholderStyle() {
        return {
          padding: "0px",
          ...(e.placeholderStyle ?? {})
        };
      },
      setEditor: le => {
        e.setEditor?.(le), p(le), g?.(), g = le.registerCommand(oGt, () => (Y(!1), !1), nE);
      },
      get mentionIdToDelete() {
        return l();
      },
      setMentionIdToDelete: u,
      get onTryDeleteContext() {
        return e.onTryDeleteContext;
      },
      externalHistoryBundle: {
        runExternalUndo: () => {
          e.undoRedoUri && t.undoRedoService.undo(e.undoRedoUri);
        },
        runExternalRedo: () => {
          e.undoRedoUri && t.undoRedoService.redo(e.undoRedoUri);
        },
        addToExternalUndoStack: le => {
          const ue = h();
          if (!ue || B3y(ue, le)) return;
          const de = e.undoRedoUri;
          de && t.undoRedoService.pushElement(new w7e("Lexical Operation", "lexical-op", de, () => {
            const pe = h();
            pe && Efr(pe, le.historyState);
          }, () => {
            const pe = h();
            pe && Tfr(pe, le.historyState);
          }));
        }
      },
      onSubmit: le => {
        A?.(le);
      }
    })), null), Fe(ce, _e(Dt, {
      when: ee,
      get children() {
        var le = G3y();
        return le.style.setProperty("--ai-input-full-input-box-bottom-container-transition", "none"), Fe(le, K ?? [Q, (() => {
          var ue = VYp();
          return Dn(de => (de = e.isCompactMode ? 0 : 1) != null ? ue.style.setProperty("flex", de) : ue.style.removeProperty("flex")), ue;
        })(), te]), Dn(ue => {
          var de = e.isCompactMode ? "fit-content" : "",
            pe = e.isCompactMode ? "auto" : "";
          return de !== ue.e && ((ue.e = de) != null ? le.style.setProperty("--ai-input-full-input-box-bottom-container-width", de) : le.style.removeProperty("--ai-input-full-input-box-bottom-container-width")), pe !== ue.t && ((ue.t = pe) != null ? le.style.setProperty("--ai-input-full-input-box-bottom-container-margin-top", pe) : le.style.removeProperty("--ai-input-full-input-box-bottom-container-margin-top")), ue;
        }, {
          e: void 0,
          t: void 0
        }), le;
      }
    }), null), Dn(le => {
      var ue = !!e.isCompactMode,
        de = {
          "--ai-input-full-input-box-border": b(),
          "--ai-input-full-input-box-margin": "10px",
          ...e.style
        },
        pe = `ai-input-full-input-box full-input-box ${e.class ?? ""}`,
        fe = e.isCompactMode ? "row" : "column",
        me = e.isCompactMode ? "center" : "stretch",
        Ce = e.isCompactMode ? "0.5rem" : "0px",
        ye = e.isCompactMode ? 1 : "unset",
        ke = e.isCompactMode ? "100%" : "unset",
        Re = X();
      return ue !== le.e && ne.classList.toggle("compact", le.e = ue), le.t = Oa(ne, de, le.t), pe !== le.a && Ki(ne, le.a = pe), fe !== le.o && ((le.o = fe) != null ? oe.style.setProperty("flex-direction", fe) : oe.style.removeProperty("flex-direction")), me !== le.i && ((le.i = me) != null ? oe.style.setProperty("align-items", me) : oe.style.removeProperty("align-items")), Ce !== le.n && ((le.n = Ce) != null ? oe.style.setProperty("gap", Ce) : oe.style.removeProperty("gap")), ye !== le.s && ((le.s = ye) != null ? oe.style.setProperty("flex", ye) : oe.style.removeProperty("flex")), ke !== le.h && ((le.h = ke) != null ? oe.style.setProperty("width", ke) : oe.style.removeProperty("width")), le.r = Oa(ce, Re, le.r), le;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0
    }), ne;
  })();
};
vae(), Nrt(), vEt(), I(), I(), mi(), hZt();
import { useCallback as z3y, useMemo as K3y, useState as Y3y } from "./react-runtime/react/esm-index-production.js";
import { jsx as KYp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var X3y = 10001;
function Z3y(e) {
  return e.map((t, n) => ({
    id: `chapter-${n}-${t.startTime}`,
    timestamp: h1e(t.startTime),
    startTimeSeconds: t.startTime,
    description: t.title,
    iconType: "none"
  }));
}
function Q3y({
  videoUrl: e,
  chapters: t,
  portalElement: n,
  initialTime: i,
  title: r,
  trimStartSeconds: s,
  trimEndSeconds: o,
  onClose: a,
  topBarActions: c,
  onVideoContextMenu: l
}) {
  const [u, h] = Y3y(!1),
    p = z3y(f => {
      h(f);
    }, []),
    g = K3y(() => {
      if (c !== void 0) return typeof c == "function" ? c({
        onOpenChange: p
      }) : c;
    }, [p, c]);
  return KYp(E1n, {
    startZIndex: X3y,
    children: KYp(cPs, {
      chapters: t,
      forceChromeVisible: u,
      initialTime: i,
      isOpen: !0,
      loop: !1,
      onClose: a,
      onContextMenu: l === void 0 ? void 0 : f => l(f.nativeEvent),
      portalElement: n,
      suppressEscapeClose: u,
      title: r,
      topBarActions: g,
      trimEndSeconds: o,
      trimStartSeconds: s,
      videoUrl: e
    })
  });
}
function J3y({
  videoUrl: e,
  chapters: t = [],
  annotation: n,
  title: i,
  portalElement: r,
  document: s = r.ownerDocument,
  topBarActions: o,
  onVideoContextMenu: a
}) {
  const c = s.createElement("div");
  r.appendChild(c);
  const l = n && n.labeledChapters.length > 0 ? W6v(n) : Z3y(t),
    u = H6v(n);
  let h;
  const p = () => {
    queueMicrotask(() => {
      h?.dispose(), c.remove();
    });
  };
  return h = dZt(Q3y, {
    videoUrl: e,
    chapters: l,
    portalElement: c,
    initialTime: u,
    title: i,
    trimStartSeconds: n?.trimStartSeconds,
    trimEndSeconds: n?.trimEndSeconds,
    onClose: p,
    topBarActions: o,
    onVideoContextMenu: a
  }, c), h;
}
function ISr({
  annotation: e,
  videoUrl: t,
  chapters: n = [],
  title: i,
  topBarActions: r,
  onVideoContextMenu: s,
  portalElement: o,
  document: a = o.ownerDocument
}) {
  t && J3y({
    annotation: e,
    videoUrl: t,
    chapters: n,
    title: i,
    topBarActions: r,
    onVideoContextMenu: s,
    portalElement: o,
    document: a
  });
}
I(), Ve(), ti(), Hnt(), v0(), ho(), zcr(), G$e(), I(), mi(), I(), mi();
import { useCallback as eBy, useEffect as YYp, useRef as XYp, useState as tBy } from "./react-runtime/react/esm-index-production.js";
I();
import { useRef as ZYp, useState as Ien } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { jsx as QYp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nBy({
  ctaLabel: e,
  disabled: t,
  isSubmitting: n,
  onSetLimit: i
}) {
  const r = {
    className: "glass-78zum5 glass-13a6bvl glass-1n2onr6 glass-1vjfegm"
  };
  return QYp("div", {
    className: r.className,
    style: r.style,
    children: QYp(Sr, {
      tone: "monochrome",
      disabled: t,
      onClick: i,
      size: "xl",
      variant: "primary",
      children: n ? "Saving\u2026" : e
    })
  });
}
I();
import { jsx as xSr, jsxs as isa } from "./react-runtime/react/esm-jsx-runtime-production.js";