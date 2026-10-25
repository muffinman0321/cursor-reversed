function JMg({
  images: t,
  initialIndex: e,
  isOpen: n,
  onClose: i,
  services: r,
  bcId: s,
  onAddToChat: o,
  enableDrawing: a = !1,
  onSaveDrawing: l
}) {
  const [c, u] = ZMe(e),
    [d, h] = ZMe(1),
    [p, f] = ZMe({
      x: 0,
      y: 0
    }),
    [g, _] = ZMe(!1),
    [b, y] = ZMe({
      width: 0,
      height: 0
    }),
    [S, k] = ZMe(null),
    [w, T] = ZMe([]),
    [I, A] = ZMe([]),
    [P, M] = ZMe(!1),
    [N, O] = ZMe(!1),
    [U, j] = ZMe(null),
    [$, H] = ZMe(!1),
    W = DQt(null),
    z = DQt(null),
    K = DQt(null),
    G = DQt([]),
    Y = DQt(!1),
    Q = DQt(void 0),
    X = DQt(void 0),
    ee = Q8(),
    te = QNi(() => {
      h(1), f({
        x: 0,
        y: 0
      });
    }, []),
    ie = QNi(() => {
      ee.cancel(), O(!1);
    }, [ee]),
    re = QNi(() => {
      O(!0), ee.schedule(() => O(!1), 1500);
    }, [ee]),
    se = QNi(() => XMg(S), [b, S]),
    oe = d * (se() ?? 1),
    le = p.x !== 0 || p.y !== 0,
    ce = Fks(() => d !== 1 || le ? {
      transform: `translate(${p.x}px, ${p.y}px) scale(${d})`
    } : void 0, [le, p.x, p.y, d]),
    ae = QNi(({
      factor: nt,
      clientX: ze,
      clientY: ct
    }) => {
      const ht = se(),
        xe = d * (ht ?? 1),
        lt = Math.max(mAt, Math.min(fAt, xe * nt));
      if (Math.abs(lt - xe) < .001) return;
      const He = ht ? lt / ht : lt;
      let Ne;
      if (ze !== void 0 && ct !== void 0 && z.current) {
        const gt = z.current.getBoundingClientRect(),
          pt = ze - gt.left - gt.width / 2,
          mt = ct - gt.top - gt.height / 2,
          bt = (pt - p.x) / d,
          It = (mt - p.y) / d;
        Ne = {
          x: pt - bt * He,
          y: mt - It * He
        };
      } else {
        const gt = He / d;
        Ne = {
          x: p.x * gt,
          y: p.y * gt
        };
      }
      const tt = Math.abs(He - 1) < .001 ? 1 : He,
        ot = gt => Math.abs(gt) < .5 ? 0 : gt;
      h(tt), f({
        x: ot(Ne.x),
        y: ot(Ne.y)
      });
    }, [se, p.x, p.y, d]);
  MQt(() => {
    const nt = z.current;
    if (!nt) return;
    const ze = ct => {
      if (ct.preventDefault(), ct.deltaY === 0) return;
      const ht = Math.max(-1, Math.min(1, ct.deltaY / 100)),
        xe = Math.abs(ht) * .5 + .5,
        lt = 1 + (IOl - 1) * xe;
      ae({
        factor: ct.deltaY < 0 ? lt : 1 / lt,
        clientX: ct.clientX,
        clientY: ct.clientY
      });
    };
    return nt.addEventListener("wheel", ze, {
      passive: !1
    }), () => {
      nt.removeEventListener("wheel", ze);
    };
  }, [ae]), MQt(() => {
    if (n) {
      u(e);
      return;
    }
    T([]), M(!1), ie(), G.current = [], A([]), Y.current = !1, te();
  }, [ie, e, n, te]);
  const de = t[c],
    ue = t.length > 1,
    pe = a && l !== void 0,
    me = Fks(() => w[c] ?? [], [w, c]),
    fe = me.length > 0 || I.length > 0,
    be = I.length > 0 || Object.values(w).some(nt => nt.length > 0),
    ge = Fks(() => {
      if (!(s === void 0 || de?.path === void 0 || !pCe(s))) return {
        bcId: s,
        absolutePath: de.path,
        aiService: r.aiService,
        clipboardService: r.clipboardService,
        notificationService: r.notificationService,
        cursorCredsService: r.cursorCredsService,
        cursorAuthenticationService: r.cursorAuthenticationService,
        adminSettingsService: r.adminSettingsService
      };
    }, [s, de?.path, r]);
  MQt(() => {
    Q.current = void 0, X.current?.(), te(), H(!1), ie();
  }, [ie, c, te]), MQt(() => () => {
    X.current?.();
  }, []), MQt(() => {
    if (!n || !$) return;
    const nt = W.current?.ownerDocument.defaultView ?? window,
      ze = ct => {
        ct.key === "Escape" && (ct.preventDefault(), ct.stopImmediatePropagation(), H(!1));
      };
    return nt.addEventListener("keydown", ze, !0), () => {
      nt.removeEventListener("keydown", ze, !0);
    };
  }, [n, $]), MQt(() => {
    if (!n) return;
    const nt = S;
    if (!nt) {
      y({
        width: 0,
        height: 0
      });
      return;
    }
    const ze = () => {
      y({
        width: Math.round(nt.clientWidth),
        height: Math.round(nt.clientHeight)
      });
    };
    ze();
    const ct = new ResizeObserver(ze);
    ct.observe(nt);
    const ht = nt.ownerDocument.defaultView ?? window;
    return ht.addEventListener("resize", ze), () => {
      ct.disconnect(), ht.removeEventListener("resize", ze);
    };
  }, [c, S, n]), MQt(() => {
    const nt = K.current,
      {
        width: ze,
        height: ct
      } = b;
    if (!nt || ze <= 0 || ct <= 0) return;
    nt.width = ze, nt.height = ct;
    const ht = nt.getContext("2d");
    ht && (ht.clearRect(0, 0, ze, ct), Izr(ht, [...me, I], ze, ct));
  }, [I, me, b]);
  const _e = (nt = c) => {
      T(ze => {
        const ct = ze.slice();
        return delete ct[nt], ct;
      }), G.current = [], A([]), Y.current = !1;
    },
    Ee = () => {
      if (!(P || be)) {
        if ($) {
          H(!1);
          return;
        }
        i();
      }
    },
    ye = nt => {
      if (pe || nt.button !== 0) return;
      Q.current = {
        x: nt.clientX,
        y: nt.clientY
      }, X.current?.(), _(!0);
      const ze = nt.currentTarget.ownerDocument,
        ct = xe => {
          f(lt => ({
            x: lt.x + xe.movementX,
            y: lt.y + xe.movementY
          }));
        },
        ht = () => {
          _(!1), ze.removeEventListener("mousemove", ct), ze.removeEventListener("mouseup", ht), X.current = void 0;
        };
      ze.addEventListener("mousemove", ct), ze.addEventListener("mouseup", ht), X.current = ht, W.current?.focus(), nt.preventDefault();
    },
    Te = nt => {
      const ze = Q.current;
      if (Q.current = void 0, !ze) return;
      const ct = Math.abs(nt.clientX - ze.x),
        ht = Math.abs(nt.clientY - ze.y);
      if (ct >= 5 || ht >= 5) return;
      if (!(nt.target instanceof Element && nt.target.closest(".multi-image-viewer-main-image") !== null)) {
        Ee();
        return;
      }
      ae({
        factor: nt.getModifierState("Alt") ? 1 / eBe : eBe,
        clientX: nt.clientX,
        clientY: nt.clientY
      });
    },
    Ce = nt => {
      const ze = K.current;
      if (ze) return O1i(nt.nativeEvent, ze);
    },
    De = nt => nt.isPrimary && nt.button === 0,
    Re = nt => {
      if (!pe || P || !De(nt)) return;
      nt.preventDefault(), nt.stopPropagation();
      const ze = Ce(nt);
      ze && (K.current?.setPointerCapture(nt.pointerId), G.current = [ze], A(G.current), Y.current = !0);
    },
    Me = nt => {
      if (!pe || !Y.current) return;
      nt.preventDefault(), nt.stopPropagation();
      const ze = Ce(nt);
      ze && (G.current = [...G.current, ze], A(G.current));
    },
    Fe = nt => {
      if (!pe || !Y.current) return;
      nt.preventDefault(), nt.stopPropagation();
      const ze = Ce(nt),
        ct = ze ? [...G.current, ze] : G.current;
      ct.length > 0 && T(ht => {
        const xe = ht.slice();
        return xe[c] = [...(xe[c] ?? []), ct], xe;
      }), G.current = [], A([]), Y.current = !1, K.current?.releasePointerCapture(nt.pointerId);
    },
    we = () => {
      if (G.current.length > 0) {
        G.current = [], A([]), Y.current = !1;
        return;
      }
      T(nt => {
        const ze = nt.slice();
        return ze[c] = (ze[c] ?? []).slice(0, -1), ze;
      });
    },
    $e = async () => {
      if (P) return !1;
      if (!pe || !fe) return !0;
      const nt = c,
        ze = de;
      if (!ze || !S) return !1;
      const ct = S.naturalWidth,
        ht = S.naturalHeight;
      if (ct <= 0 || ht <= 0) return !1;
      const xe = me;
      if (xe.length === 0) return !0;
      try {
        M(!0);
        const lt = await M6a({
          image: S,
          strokes: xe
        });
        return await l?.({
          index: nt,
          image: ze,
          bytes: lt.bytes,
          width: lt.width,
          height: lt.height
        }), _e(nt), !0;
      } catch (lt) {
        const He = lt instanceof Error ? lt.message : String(lt);
        return r.notificationService.error(`Failed to save annotated image: ${He}`), !1;
      } finally {
        M(!1);
      }
    },
    Le = async () => {
      (await $e()) && i();
    },
    qe = async nt => {
      nt === c || P || (await $e()) && (u(nt), ie());
    },
    Ue = () => c > 0 ? c - 1 : t.length - 1,
    Pe = () => c < t.length - 1 ? c + 1 : 0,
    Oe = nt => {
      const ze = vr ? nt.metaKey : nt.ctrlKey;
      if (pe && fe && ze && !nt.shiftKey && !nt.altKey && nt.key.toLowerCase() === "z") {
        we(), nt.preventDefault(), nt.stopPropagation();
        return;
      }
      switch (nt.key) {
        case "Escape":
          $ || Ee(), nt.preventDefault();
          break;
        case "ArrowLeft":
          ue && (qe(Ue()), nt.preventDefault());
          break;
        case "ArrowRight":
          ue && (qe(Pe()), nt.preventDefault());
          break;
      }
    },
    Je = nt => PQt({
      services: r,
      source: nt
    }).map(ze => ze.id !== "copyImage" ? ze : {
      ...ze,
      run: async () => {
        const ct = await ze.run();
        return ct && re(), ct;
      }
    }),
    it = Fks(() => Je(de), [de, N, r, re]),
    rt = nt => {
      switch (nt) {
        case "copyImage":
          return N ? "check" : "copy";
        case "saveImageAs":
          return "arrow-bracket-to-down";
        default:
          return nt;
      }
    },
    Ke = iM0(de);
  return i9(xr, {
    "aria-label": Ke,
    backdropClassName: "multi-image-viewer-dialog-backdrop",
    className: "multi-image-viewer-dialog",
    initialFocus: W,
    onOpenChange: nt => {
      nt || Ee();
    },
    open: n,
    returnFocus: !0,
    style: {
      zIndex: 2552,
      width: "calc(100vw - 10vh)",
      height: "90vh",
      maxWidth: "none",
      maxHeight: "none",
      padding: 0,
      gap: 12,
      color: "inherit",
      fontFamily: "inherit",
      fontSize: "inherit",
      fontWeight: "inherit",
      lineHeight: "normal",
      backgroundColor: "transparent",
      border: "none",
      borderRadius: 16,
      boxShadow: "var(--cursor-box-shadow-xl, 0 12px 24px rgba(0, 0, 0, 0.28))",
      outline: "none",
      overflow: "visible",
      transitionDuration: "100ms"
    },
    transitionDuration: 100,
    children: Gct("div", {
      className: "multi-image-viewer-viewer",
      onClick: nt => {
        nt.stopPropagation(), nt.target === nt.currentTarget && Ee();
      },
      onContextMenu: nt => {
        if (!(nt.target instanceof Element)) return;
        const ze = nt.target.closest("img"),
          ct = (() => {
            if (ze) {
              const xe = ze.currentSrc || ze.src;
              return t.find(lt => lt.src === xe);
            }
            return nt.target.closest(".multi-image-viewer-image-container") ? de : void 0;
          })();
        if (!ct) return;
        const ht = Nks(Je(ct), o === void 0 ? void 0 : {
          id: "addToChat",
          label: E3n(),
          onSelect: () => o(ct)
        });
        ht.length !== 0 && (nt.preventDefault(), nt.stopPropagation(), j({
          point: {
            x: nt.clientX,
            y: nt.clientY
          },
          ariaLabel: "Image actions",
          sections: ht
        }));
      },
      onKeyDown: Oe,
      ref: W,
      tabIndex: 0,
      children: [Gct("div", {
        className: "multi-image-viewer-top-bar",
        children: [Gct("div", {
          className: "multi-image-viewer-top-bar-left",
          children: [i9("span", {
            className: "multi-image-viewer-title",
            children: Ke
          }), ue ? Gct("span", {
            className: "multi-image-viewer-index",
            children: [c + 1, "/", t.length]
          }) : null]
        }), i9("div", {
          className: "multi-image-viewer-top-bar-right",
          children: pe && fe ? Gct(ZMg, {
            children: [i9(Bks, {
              disabled: P,
              onClick: we,
              variant: "text",
              children: "Undo"
            }), i9(Bks, {
              disabled: P,
              onClick: () => _e(),
              variant: "text",
              children: "Cancel"
            }), i9(Bks, {
              disabled: P,
              isLoading: P,
              onClick: () => void Le(),
              variant: "primary",
              children: "Save"
            })]
          }) : Gct(ZMg, {
            children: [i9(A3n, {
              disabled: P || oe <= mAt,
              icon: "magnifying-glass-minus",
              onClick: () => {
                ae({
                  factor: 1 / eBe
                });
              },
              tooltip: "Zoom out",
              variant: "ghost"
            }), i9(A3n, {
              disabled: P || oe >= fAt,
              icon: "magnifying-glass-plus",
              onClick: () => {
                ae({
                  factor: eBe
                });
              },
              tooltip: "Zoom in",
              variant: "ghost"
            }), d !== 1 || le ? Gct(Bks, {
              "aria-label": "Reset zoom",
              className: "multi-image-viewer-reset-zoom",
              disabled: P,
              onClick: te,
              tabFocusable: !0,
              title: "Reset zoom",
              variant: "text",
              children: [Math.round(oe * 100), "%"]
            }) : null, it.map(nt => {
              const ze = nt.id === "copyImage" && N ? "Copied!" : nt.label;
              return i9(A3n, {
                disabled: P,
                icon: rt(nt.id),
                onClick: () => void nt.run(),
                tooltip: ze,
                variant: "ghost"
              }, nt.id);
            }), ge ? i9("div", {
              className: "multi-image-viewer-share",
              onClick: nt => nt.stopPropagation(),
              onMouseDown: nt => nt.stopPropagation(),
              children: i9(NMg, {
                ...ge,
                onOpenChange: H,
                open: $,
                triggerVariant: "icon"
              })
            }) : null, i9(A3n, {
              icon: "close",
              onClick: Ee,
              tooltip: "Close",
              variant: "ghost"
            })]
          })
        })]
      }), i9("div", {
        className: "multi-image-viewer-main-area",
        ref: z,
        children: i9("div", {
          className: "multi-image-viewer-main-content",
          onClick: nt => nt.stopPropagation(),
          children: Gct("div", {
            className: ["multi-image-viewer-image-container", pe ? "multi-image-viewer-image-container--drawing" : "", g ? "multi-image-viewer-image-container--panning" : ""].filter(Boolean).join(" "),
            onClick: Te,
            onMouseDown: ye,
            style: ce,
            children: [i9("img", {
              alt: de.alt || "Gallery image",
              className: "multi-image-viewer-main-image fade-in-fast",
              "data-pixelated": oe >= Lks ? !0 : void 0,
              draggable: !1,
              ref: k,
              src: de.src
            }), pe ? i9("canvas", {
              className: "multi-image-viewer-annotation-canvas",
              onPointerCancel: Fe,
              onPointerDown: Re,
              onPointerMove: Me,
              onPointerUp: Fe,
              ref: K
            }) : null]
          })
        })
      }), ue ? Gct("div", {
        className: "multi-image-viewer-thumbnails-row",
        children: [i9(A3n, {
          className: "image-modal-icon-button--nav multi-image-viewer-nav-icon",
          disabled: P,
          icon: "chevron-left",
          onClick: nt => {
            nt.stopPropagation(), qe(Ue());
          },
          rounded: !0,
          tooltip: "Previous image",
          variant: "secondary"
        }), i9("div", {
          className: "multi-image-viewer-thumbnails",
          children: t.map((nt, ze) => i9("button", {
            "aria-label": `View image ${ze + 1}`,
            className: ["multi-image-viewer-thumbnail", ze === c ? "multi-image-viewer-thumbnail-active" : "", P ? "multi-image-viewer-thumbnail-disabled" : ""].filter(Boolean).join(" "),
            disabled: P,
            onClick: ct => {
              ct.stopPropagation(), qe(ze);
            },
            type: "button",
            children: i9("img", {
              alt: nt.alt || `Thumbnail ${ze + 1}`,
              src: nt.src
            })
          }, `${nt.src}:${nt.path ?? ""}:${nt.alt}`))
        }), i9(A3n, {
          className: "image-modal-icon-button--nav multi-image-viewer-nav-icon",
          disabled: P,
          icon: "chevron-right",
          onClick: nt => {
            nt.stopPropagation(), qe(Pe());
          },
          rounded: !0,
          tooltip: "Next image",
          variant: "secondary"
        })]
      }) : null, i9(KNi, {
        onOpenChange: nt => {
          nt || j(null);
        },
        open: U
      })]
    })
  });
}
var eDg = L({
    "MultiImageViewer.react.js"() {
      "use strict";

      E(), Rt(), Ri(), R2(), I3n(), LMg(), pAt(), Wct(), QMg(), tM0(), gXf(), nM0();
    }
  }),
  tDg,
  nDg,
  rM0 = L({
    "MultiImageViewer.js"() {
      "use strict";

      E(), ut(), Pw(), Vo(), eDg(), tDg = tx(JMg), nDg = t => {
        const e = as(),
          n = {
            adminSettingsService: e.adminSettingsService,
            aiService: e.aiService,
            clipboardService: e.clipboardService,
            cursorAuthenticationService: e.cursorAuthenticationService,
            cursorCredsService: e.cursorCredsService,
            fileDialogService: e.fileDialogService,
            fileService: e.fileService,
            notificationService: e.notificationService,
            storageService: e.storageService
          };
        return Ie(tDg, {
          get bcId() {
            return t.bcId;
          },
          get enableDrawing() {
            return t.enableDrawing;
          },
          get images() {
            return t.images;
          },
          get initialIndex() {
            return t.initialIndex;
          },
          get isOpen() {
            return t.isOpen;
          },
          get onClose() {
            return t.onClose;
          },
          get onSaveDrawing() {
            return t.onSaveDrawing;
          },
          get portalRoot() {
            return e.portalElement;
          },
          services: n
        });
      };
    }
  });
function iDg(t, e) {
  const n = st.file(t.path);
  return {
    src: `${Gp.uriToBrowserUri(n).toString()}?t=${t.loadedAt}`,
    alt: `Attached image ${e + 1}`,
    path: t.path
  };
}
var rDg,
  sDg,
  oDg,
  sM0 = L({
    "ImagePill.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), za(), vs(), Yi(), na(), Sn(), ta(), rM0(), Vo(), rDg = Ct("<div>"), sDg = Ct('<div class="context-pill context-pill-image"><div class=image-pill-container><img alt="Attached image"class=image-pill-img>'), oDg = t => {
        const e = as(),
          [n, i] = Yt(!1),
          [r, s] = Yt(!0),
          [o, a] = Yt(!1),
          l = vt(() => !r() || !t.data?.path ? "" : iDg(t.data, 0).src),
          c = vt(() => (t.allImages?.length ? t.allImages : [t.data]).map((h, p) => iDg(h, p))),
          u = async d => {
            if (!t.setSelectedImages || !t.getSelectedImages) return;
            const h = t.getSelectedImages();
            if (!h[d.index]) return;
            const g = e.workspaceContextService.getWorkspace().id,
              _ = st.joinPath(e.environmentService.workspaceStorageHome, g, "images");
            await e.fileService.createFolder(_);
            const b = st.joinPath(_, `composer-annotation-${xi()}.png`);
            await e.fileService.writeFile(b, Ar.wrap(d.bytes));
            const y = h.map((S, k) => k === d.index ? {
              ...S,
              path: b.fsPath,
              dimension: {
                width: d.width,
                height: d.height
              },
              loadedAt: Date.now()
            } : S);
            t.setSelectedImages(y);
          };
        return jn(() => {
          const d = t.data?.path;
          if (!d) return;
          const h = st.file(d);
          e.fileService.exists(h).then(p => {
            s(p);
          }).catch(() => {
            s(!1);
          });
        }), [(() => {
          var d = sDg(),
            h = d.firstChild,
            p = h.firstChild;
          return d.addEventListener("mouseleave", () => {
            i(!1);
          }), d.addEventListener("mouseenter", () => {
            i(!0);
          }), d.addEventListener("click", f => {
            t.disabled || (f.stopPropagation(), a(!0), t.onClick?.(f));
          }), je(h, Ie(Bt, {
            get when() {
              return n() && t.onRemove;
            },
            get children() {
              var f = rDg();
              return f.addEventListener("click", g => {
                g.stopPropagation(), t.onRemove?.();
              }), Wn(() => Lr(f, `image-pill-close-button ${ni.asClassName(yt.close)}`)), f;
            }
          }), null), Wn(f => {
            var g = t.id,
              _ = !!t.isSelected,
              b = !!t.willBeOmitted,
              y = !!t.disabled,
              S = l();
            return g !== f.e && So(d, "id", f.e = g), _ !== f.t && d.classList.toggle("context-pill-selected", f.t = _), b !== f.a && d.classList.toggle("context-pill-omitted", f.a = b), y !== f.o && d.classList.toggle("context-pill-disabled", f.o = y), S !== f.i && So(p, "src", f.i = S), f;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0
          }), d;
        })(), Ie(Bt, {
          get when() {
            return o();
          },
          get children() {
            return Ie(nDg, {
              get images() {
                return c();
              },
              get initialIndex() {
                return t.imageIndex ?? 0;
              },
              get isOpen() {
                return o();
              },
              onClose: () => a(!1),
              get enableDrawing() {
                return !!(t.setSelectedImages && t.getSelectedImages);
              },
              onSaveDrawing: d => u({
                index: d.index,
                bytes: d.bytes,
                width: d.width,
                height: d.height
              })
            });
          }
        })];
      };
    }
  }),
  aDg,
  lDg,
  cDg,
  uDg,
  oM0 = L({
    "VideoPill.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), aDg = Ct("<div>"), lDg = Ct('<div class="context-pill context-pill-video"><span class=video-pill-play-overlay aria-hidden=true><svg class=video-pill-play-icon fill=currentColor viewBox="0 0 24 24"><path d="M8 5v14l11-7z">'), cDg = Ct("<video class=video-pill-preview muted playsinline preload=metadata>"), uDg = t => {
        const [e, n] = Yt(!1);
        return (() => {
          var i = lDg(),
            r = i.firstChild;
          return i.addEventListener("mouseleave", () => {
            n(!1);
          }), i.addEventListener("mouseenter", () => {
            n(!0);
          }), i.addEventListener("click", s => {
            t.disabled || (s.stopPropagation(), t.onClick?.(s));
          }), je(i, Ie(Bt, {
            get when() {
              return t.url;
            },
            children: s => (() => {
              var o = cDg();
              return Wn(() => So(o, "src", s())), o;
            })()
          }), r), je(i, Ie(Bt, {
            get when() {
              return e() && t.onRemove;
            },
            get children() {
              var s = aDg();
              return s.addEventListener("click", o => {
                o.stopPropagation(), t.onRemove?.();
              }), Wn(() => Lr(s, `video-pill-close-button ${ni.asClassName(yt.close)}`)), s;
            }
          }), null), Wn(s => {
            var o = t.id,
              a = !!t.disabled;
            return o !== s.e && So(i, "id", s.e = o), a !== s.t && i.classList.toggle("context-pill-disabled", s.t = a), s;
          }, {
            e: void 0,
            t: void 0
          }), i;
        })();
      };
    }
  }),
  ROl,
  dDg,
  Uks,
  hDg,
  pDg,
  aM0 = L({
    "ImagePillsRow.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), na(), o_(), XD(), sM0(), oM0(), WJf(), ROl = Ct("<div>"), dDg = Ct("<div class=context-pill><i></i><span>"), Uks = ys(!1), hDg = t => {
        const e = Hp();
        e.set(Uks, !1);
        const n = ja(e, Uks),
          i = r => e.set(Uks, r);
        return (() => {
          var r = dDg(),
            s = r.firstChild,
            o = s.nextSibling;
          return r.addEventListener("mouseleave", () => i(!1)), r.addEventListener("mouseenter", () => i(!0)), je(o, () => t.name ?? "Document"), je(r, Ie(Bt, {
            get when() {
              return n() && t.onRemove;
            },
            get children() {
              var a = ROl();
              return a.addEventListener("click", l => {
                l.stopPropagation(), t.onRemove?.();
              }), Wn(() => Lr(a, ni.asClassName(yt.close))), a;
            }
          }), null), Wn(a => {
            var l = t.id,
              c = t.name,
              u = ni.asClassName(yt.filePdf);
            return l !== a.e && So(r, "id", a.e = l), c !== a.t && So(r, "title", a.t = c), u !== a.a && Lr(s, a.a = u), a;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          }), r;
        })();
      }, pDg = t => {
        const e = () => t.videos ?? [],
          n = () => t.documents ?? [],
          i = r => {
            if (!t.isModifiable || !t.setSelectedImages || !t.getSelectedImages) return;
            const o = t.getSelectedImages().filter((a, l) => l !== r);
            t.setSelectedImages(o);
          };
        return (() => {
          var r = ROl();
          return r.style.setProperty("width", "100%"), r.style.setProperty("overflow", "hidden"), r.style.setProperty("height", "32px"), r.style.setProperty("margin-top", "2px"), je(r, Ie(gI, {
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
              return [Ie(dfn, {
                get each() {
                  return t.images;
                },
                children: (s, o) => Ie(oDg, {
                  get data() {
                    return s();
                  },
                  get allImages() {
                    return t.images;
                  },
                  imageIndex: o,
                  get getSelectedImages() {
                    return t.getSelectedImages;
                  },
                  get setSelectedImages() {
                    return t.setSelectedImages;
                  },
                  get onRemove() {
                    return t.isModifiable ? () => i(o) : void 0;
                  }
                })
              }), Ie(dfn, {
                get each() {
                  return e();
                },
                children: s => Ie(uDg, {
                  get id() {
                    return s().id;
                  },
                  get name() {
                    return s().name;
                  },
                  get url() {
                    return s().url;
                  },
                  onClick: () => t.onVideoClick?.(s()),
                  get onRemove() {
                    return t.isModifiable && t.onVideoRemove ? () => t.onVideoRemove?.(s().id) : void 0;
                  }
                })
              }), Ie(dfn, {
                get each() {
                  return n();
                },
                children: s => Ie(hDg, {
                  get id() {
                    return s().id;
                  },
                  get name() {
                    return s().name;
                  },
                  get onRemove() {
                    return t.isModifiable && t.onDocumentRemove ? () => t.onDocumentRemove?.(s().id) : void 0;
                  }
                })
              })];
            }
          })), r;
        })();
      };
    }
  });
function mDg(t, e) {
  return JSON.stringify(t.read(() => e.exportJSON()));
}
function fDg(t, e, n, i) {
  if (e.__type !== i.__type || e !== i && mDg(t, e) !== mDg(n, i) || Kc(e) !== Kc(i)) return !1;
  if (!Kc(e) || !Kc(i)) return !0;
  let r = e.__first,
    s = i.__first;
  for (; r !== null && s !== null;) {
    const o = t._nodeMap.get(r),
      a = n._nodeMap.get(s);
    if (!fDg(t, o, n, a)) return !1;
    r = o.__next, s = a.__next;
  }
  return r === null && s === null;
}
function lM0(t, e) {
  if (t === e) return !0;
  if (t === void 0 || e === void 0) return !1;
  if (t._nodeMap === e._nodeMap) return !0;
  const n = t._nodeMap.get("root"),
    i = e._nodeMap.get("root");
  return fDg(t, n, e, i);
}
function cM0(t, e) {
  return lM0(t.getEditorState(), e.historyState.current?.editorState);
}
var uM0 = L({
  "editorStateContentEquals.js"() {
    "use strict";

    E(), D0();
  }
});
function dM0(t) {
  return t === !0;
}
var hM0 = L({
  "fullInputBoxMentionsMount.js"() {
    "use strict";

    E();
  }
});
function pM0(t, e, n) {
  const i = n?.scrollZoneSize ?? 50,
    r = n?.scrollSpeed ?? 10,
    s = n?.scrollThrottle ?? 16;
  let o = null,
    a = !1,
    l = !1,
    c = 0,
    u = null;
  const d = _ => {
      if (!a) return;
      l = !0;
      const b = t();
      if (!b) return;
      u || (u = b.getBoundingClientRect());
      const y = _.clientY;
      let S = 0;
      if (y < u.top + i ? S = -1 : y > u.bottom - i && (S = 1), S === 0) {
        o !== null && (window.cancelAnimationFrame(o), o = null);
        return;
      }
      if (o === null) {
        const k = e.getScrollDimensions(),
          w = k.scrollHeight - k.height,
          T = I => {
            if (I - c < s) {
              o = window.requestAnimationFrame(T);
              return;
            }
            if (c = I, !a) {
              o = null;
              return;
            }
            const A = e.getCurrentScrollPosition().scrollTop,
              P = S * r,
              M = Math.max(0, Math.min(A + P, w));
            M !== A && e.setScrollPositionNow({
              scrollTop: M
            }), o = window.requestAnimationFrame(T);
          };
        o = window.requestAnimationFrame(T);
      }
    },
    h = () => {
      a && (a = !1, l = !1, u = null, document.removeEventListener("mousemove", d), o !== null && (window.cancelAnimationFrame(o), o = null)), a = !0, l = !1, u = null, document.addEventListener("mousemove", d, {
        passive: !0
      });
    },
    p = _ => {
      const b = a,
        y = l;
      if (a = !1, l = !1, u = null, document.removeEventListener("mousemove", d), o !== null && (window.cancelAnimationFrame(o), o = null), b && y && document.getSelection()?.toString()) {
        _.preventDefault(), _.stopPropagation();
        let S;
        const k = () => {
            document.removeEventListener("click", w, !0), S !== void 0 && (window.clearTimeout(S), S = void 0);
          },
          w = T => {
            k(), T.stopPropagation(), T.preventDefault();
          };
        document.addEventListener("click", w, !0), S = window.setTimeout(() => {
          k();
        }, 500);
      }
    },
    f = _ => {
      t()?.contains(_.target) && h();
    },
    g = _ => {
      t()?.contains(_.target) && h();
    };
  tu(() => {
    document.addEventListener("mousedown", f, {
      passive: !0,
      capture: !0
    }), document.addEventListener("mouseup", p, {
      passive: !1,
      capture: !0
    }), document.addEventListener("pointerdown", g, {
      passive: !0,
      capture: !0
    }), document.addEventListener("pointerup", p, {
      passive: !1,
      capture: !0
    }), Zn(() => {
      a = !1, l = !1, u = null, o !== null && (window.cancelAnimationFrame(o), o = null), document.removeEventListener("mousedown", f, {
        capture: !0
      }), document.removeEventListener("mouseup", p, {
        capture: !0
      }), document.removeEventListener("pointerdown", g, {
        capture: !0
      }), document.removeEventListener("pointerup", p, {
        capture: !0
      }), document.removeEventListener("mousemove", d);
    });
  });
}