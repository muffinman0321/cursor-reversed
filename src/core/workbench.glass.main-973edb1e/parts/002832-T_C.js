function T_C({
  browserId: t,
  workspace: e,
  agentReference: n,
  managerRef: i,
  pageScale: r,
  previewBounds: s,
  promptContext: o,
  annotateChrome: a,
  isPageSuspended: l
}) {
  const c = a !== void 0,
    u = $M(() => r) ?? E8(Ut),
    d = ji(e, iu),
    h = ji(e, Lc),
    p = ji(e, Zr),
    f = Q5i(e),
    g = o?.surface === xLn.Canvas ? "canvas" : "browser",
    _ = $E(Li => {
      p.trackEvent("glass.design_mode.annotation_committed", {
        surface: g,
        ...Li
      });
    }, [p, g]),
    b = Qe(oa),
    y = ji(e, Om),
    S = Qe(ll),
    k = Qe(Mw),
    w = ji(e, dh),
    T = Qe(SEe),
    I = ji(e, gle),
    A = Qe(Xb),
    P = Qe(cK),
    M = Qe(zX),
    N = ji(e, el);
  cx(Li => {
    Li.add(P.onDidNotSendNote(({
      agentId: cr,
      reason: ar,
      noteCount: Ki
    }) => {
      P.getDesignModeSessionAgentId(t) === cr && N.notify({
        severity: ii.Error,
        message: vqv(ar, Ki),
        id: lm.designNoteNotSent,
        toastDurationMs: 6e3,
        closeNotificationOnToastDismiss: !0
      });
    }));
  }, [t, P, N]);
  const O = iZv(n.header.id),
    U = t3(null),
    j = $E(async Li => {
      const cr = await Promise.all(Li.map(ar => aPi([ar], f)));
      if (cr.some(ar => ar.length !== 1)) throw new Error("Failed to persist design mode images");
      return cr.flat();
    }, [f]),
    $ = $E(() => Qr(U.current), []),
    {
      regionDraft: H,
      getRegionDraft: W,
      isRegionGestureActive: z,
      cancelRegionGesture: K,
      startRegionGesture: G,
      moveRegionGesture: Y,
      finishRegionGesture: Q,
      setRegionDraftRect: X,
      settleRegionDraftRect: ee,
      holdRegionDraftCut: te,
      releaseRegionDraftCut: ie,
      followRegionDraftAfterResize: re,
      setRegionDraftMarkup: se,
      clearRegionDraft: oe,
      captureRegionDraft: le,
      resolveRegionDraft: ce,
      reframeRegion: ae
    } = HvC({
      agentId: n.header.id,
      managerRef: i,
      commandService: d,
      designAnnotationService: P,
      saveImages: j,
      pageScale: u,
      previewBounds: s,
      getHostWindow: $,
      logService: h
    }),
    [de, ue] = l7e("idle"),
    [pe, me] = l7e(!1),
    [fe, be] = l7e(!1),
    ge = t3(0),
    [_e, Ee] = l7e(kEs[0]),
    [ye, Te] = l7e([]),
    [Ce, De] = l7e(null),
    [Re, Me] = l7e(null),
    [Fe, we] = l7e(null),
    [$e, Le] = l7e(null),
    [qe, Ue] = l7e(!1),
    [Pe, Oe] = l7e(!1),
    Je = t3(null);
  Je.current === null && (Je.current = new AZv({
    onPendingChange: Oe
  }));
  const it = Je.current,
    rt = t3([]),
    Ke = t3(null),
    nt = t3(LKg(0)),
    ze = t3(null),
    ct = t3(null),
    ht = $E(() => {
      ct.current?.dispose();
      const Li = new Al();
      return ct.current = Li, Li.token;
    }, []),
    xe = t3(!1),
    lt = t3(null),
    He = $E(Li => {
      const cr = lt.current;
      return cr ? bWv({
        rect: Li,
        viewport: cr
      }) : Li;
    }, []),
    Ne = $E(() => {
      const Li = lt.current;
      return Li ? {
        left: 0,
        top: 0,
        ...Li
      } : null;
    }, []),
    tt = t3(null),
    ot = t3(Re);
  ot.current = Re;
  const gt = t3(0),
    pt = t3(null),
    mt = t3(de),
    bt = $E(Li => {
      mt.current = Li, ue(Li);
    }, []),
    It = $E(() => xe.current ? Promise.resolve() : new Promise(Li => {
      ze.current = Li, bt("exiting");
    }), [bt]);
  H6s(() => (xe.current = !1, () => {
    xe.current = !0;
    const Li = ze.current;
    ze.current = null, Li?.(), ct.current?.dispose(), ct.current = null;
  }), []);
  const Et = t3("element"),
    Tt = t3(!1),
    Gt = t3(!1),
    jt = t3(qe);
  jt.current = qe;
  const Ft = t3(Fe);
  Ft.current = Fe;
  const Wt = t3($e);
  Wt.current = $e;
  const nn = t3(ye);
  nn.current = ye;
  const tn = $E(Li => {
      nn.current = Li, Te(Li);
    }, []),
    gn = r !== void 0,
    Tn = w_C(() => {
      const Li = gn && de === "commenting" ? CLn(ye) : null;
      return Li ? Roc(Li, 1 / u) : $e;
    }, [gn, $e, u, de, ye]),
    In = t3(void 0),
    en = () => {
      In.current = i.current?.getURL() || In.current;
    },
    wn = t3({
      text: "",
      hasContent: !1
    }),
    fn = t3([]),
    xn = t3(null),
    di = t3(!1),
    Vn = t3(null),
    Ti = () => (Vn.current ??= new IZv(() => i.current), Vn.current);
  RZv(() => () => {
    Vn.current?.dispose(), Vn.current = null;
  }, []);
  const hi = (de === "commenting" || de === "submitting" || de === "exiting") && !pe,
    Ai = $E(Li => le(Li, Ne()), [le, Ne]),
    Ci = $E(() => {
      gt.current += 1;
      const Li = gt.current,
        cr = tt.current;
      cr && URL.revokeObjectURL(cr), tt.current = null;
      const ar = ypc(i.current, d, {
        screenshotType: "viewport"
      }).then(Ki => {
        if (gt.current !== Li) return null;
        const _s = URL.createObjectURL(Ki);
        return pt.current = null, tt.current = _s, De(_s), _s;
      }, () => (gt.current !== Li || (pt.current = null, tt.current = null, De(null)), null));
      return pt.current = ar, ar;
    }, [d, i]),
    un = $E(() => {
      ge.current = (ge.current + 1) % kEs.length, Ee(kEs[ge.current]);
    }, []),
    Ln = $E(() => {
      const Li = U.current;
      if (!Li) return;
      const cr = Li.getContext("2d");
      if (!cr) return;
      const ar = Li.clientWidth,
        Ki = Li.clientHeight;
      cr.clearRect(0, 0, ar, Ki);
      const _s = rt.current;
      _s.length < 2 || UKg(cr, _s, Et.current === "box" ? "box" : "scribble", nt.current);
    }, []),
    Jn = $E(() => ({
      commentDraft: {
        ...wn.current
      },
      points: [...rt.current],
      pinFrozenAt: Ft.current,
      inputAnchor: Wt.current,
      isDrag: jt.current,
      frozenFrameDataUrl: tt.current,
      frozenPreviewCropBounds: ot.current,
      pickedElements: [...nn.current]
    }), []),
    Pi = $E(Li => {
      rt.current = [...Li.points], wn.current = {
        ...Li.commentDraft
      }, we(Li.pinFrozenAt), Le(Li.inputAnchor), Ue(Li.isDrag), tt.current = Li.frozenFrameDataUrl, De(Li.frozenFrameDataUrl), Me(Li.frozenPreviewCropBounds), tn([...Li.pickedElements]), Ln();
    }, [Ln, tn]),
    Mi = $E(() => {
      tn([]), In.current = void 0;
    }, [tn]),
    $n = $E(Li => {
      gt.current += 1, pt.current = null, it.clearStale();
      const cr = tt.current;
      cr && Li?.preserveFrozenFrameUrl !== !0 && URL.revokeObjectURL(cr), tt.current = null, De(null), Me(null), rt.current = [], wn.current = {
        text: "",
        hasContent: !1
      }, Le(null), we(null), Ue(!1), Ln(), Mi(), oe(), Ke.current = null, fn.current = [], me(!1), be(!1), Et.current = "element", Vn.current?.cancelPendingHover(), Vn.current?.cancelPendingScrolls();
      const ar = i.current;
      ar && !xe.current && (di.current = !1, EU(ar, {
        type: "set-picker-hover-suppressed",
        value: !1
      }).catch(Ki => h.error("[DesignMode] Failed to unsuppress picker hover:", Ki)), EU(ar, {
        type: "cancel-design-overlay"
      }).catch(Ki => h.error("[DesignMode] Failed to reset design overlay:", Ki)));
    }, [Mi, oe, h, i, Ln, it]),
    Nn = () => {
      const Li = i.current,
        cr = xn.current;
      if (!cr || !Li) return null;
      const ar = h5n(Li);
      return {
        point: {
          x: (cr.left + cr.width) * ar,
          y: (cr.top + cr.height) * ar
        },
        horizontalAlignment: "end",
        topEdge: cr.top * ar
      };
    },
    Gn = () => {
      xn.current = null, Vn.current?.cancelPendingHover();
      const Li = i.current;
      Li && EU(Li, {
        type: "clear-hover"
      }).catch(() => {});
    },
    Ei = $E(Li => {
      const cr = i.current;
      !cr || di.current === Li || (di.current = Li, Li && (xn.current = null, Vn.current?.cancelPendingHover()), EU(cr, {
        type: "set-picker-hover-suppressed",
        value: Li
      }).catch(() => {}));
    }, []),
    Pn = () => {
      pt.current || tt.current || Ci();
    };
  H6s(() => {
    const Li = U.current;
    if (!Li) return;
    const cr = Li.parentElement;
    if (!cr) return;
    const ar = new Wu(() => {
        const Hs = lt.current,
          Is = () => mt.current === "commenting" && Et.current === "region";
        if (!Hs || !Is()) {
          ie();
          return;
        }
        re({
          viewport: Hs,
          isStillNoting: Is
        }).then(Ls => {
          Ls && Is() && Le(tuc(Ls));
        }).finally(() => {
          ar.isScheduled() || ie();
        });
      }, MZv),
      Ki = () => {
        const Hs = cr.getBoundingClientRect();
        if (Hs.width === 0 || Hs.height === 0) return;
        const Is = {
            width: Hs.width,
            height: Hs.height
          },
          Ls = lt.current,
          xa = Ls !== null && (Ls.width !== Is.width || Ls.height !== Is.height);
        lt.current = Is;
        const pa = Li.ownerDocument.defaultView?.devicePixelRatio ?? 1;
        Li.width = Math.round(Hs.width * pa), Li.height = Math.round(Hs.height * pa), Li.style.width = `${Hs.width}px`, Li.style.height = `${Hs.height}px`;
        const yl = Li.getContext("2d");
        if (yl && yl.setTransform(pa, 0, 0, pa, 0, 0), xa && Ls !== null && qK0(mt.current) && rt.current.length > 0) {
          const fr = zK0({
            points: rt.current,
            pinFrozenAt: Ft.current,
            inputAnchor: Wt.current,
            frozenPreviewCropBounds: ot.current
          }, Ls, Is);
          rt.current = [...fr.points], we(fr.pinFrozenAt), Le(fr.inputAnchor), Me(fr.frozenPreviewCropBounds), (mt.current === "drawing" || mt.current === "commenting") && Ci();
        }
        xa && W() && mt.current === "commenting" && (te({
          left: 0,
          top: 0,
          ...Ls
        }), ar.schedule()), Ln();
      };
    Ki();
    const _s = new ResizeObserver(Ki);
    return _s.observe(cr), () => {
      ar.dispose(), ie(), _s.disconnect();
    };
  }, [re, W, te, Ln, ie, Ci]), H6s(() => () => {
    gt.current += 1, pt.current = null, tt.current && (URL.revokeObjectURL(tt.current), tt.current = null), it.dispose();
  }, [it]);
  const An = (Li, {
      altKey: cr,
      shiftKey: ar,
      appendToOverlay: Ki = !1
    }) => {
      const _s = i.current;
      if (!_s) return;
      const Hs = B3s(_s),
        Is = it.beginPick();
      EU(_s, {
        type: "pick-element-at",
        x: Li.x * Hs,
        y: Li.y * Hs,
        altKey: cr,
        shiftKey: ar,
        ...(Ki ? {
          appendToOverlay: Ki
        } : {}),
        hueIndex: Ki ? OKg(nn.current.length) : 0,
        requestId: Is
      }).catch(Ls => {
        it.clearIfActive(Is), h.error("[DesignMode] Failed to pick element:", Ls);
      });
    },
    zn = (Li, cr = !1) => {
      Le(Nn() ?? {
        point: {
          x: Li.x,
          y: Li.y
        },
        horizontalAlignment: "end"
      }), Mi(), me(cr), bt("commenting"), An(Li, {
        altKey: cr,
        shiftKey: !1
      });
    },
    kn = u$(Li => {
      const cr = i.current;
      if (!cr || mt.current !== "idle") return;
      const ar = h5n(cr),
        Ki = {
          x: Li.x * ar,
          y: Li.y * ar
        };
      Ke.current = {
        at: $().performance.now(),
        point: Ki
      }, zn(Ki);
    }),
    Di = $E(() => _({
      action: "queue",
      annotationMode: "text-edit",
      selectedElementCount: 1,
      userImageCount: 0,
      hasComment: !0
    }), [_]),
    on = L6s(t),
    Xt = $E(() => P.beginAnnotation(P.getDesignModeSessionAgentId(t) ?? on ?? n.header.id), [n.header.id, t, P, on]),
    {
      isTextEditing: vn,
      beginTextEdit: Hn,
      revertTextEdit: Rn,
      handleTextEditReply: Bn,
      resetTextEdit: Hi
    } = zvC({
      beginAnnotation: Xt,
      browserId: t,
      managerRef: i,
      commandService: d,
      saveImages: j,
      getHostWindow: $,
      isPageSuspended: l === !0,
      logService: h,
      onQueued: Di,
      onLeftByPress: kn
    }),
    vi = Li => {
      const cr = Vn.current;
      cr && (cr.cancelPendingHover(), cr.flushPendingScroll());
      const ar = mt.current;
      if (ar === "submitting" || ar === "drawing" || ar === "exiting") return;
      const Ki = Een(Li),
        _s = Ke.current;
      Ke.current = null;
      const Hs = _s !== null && Li.timeStamp - _s.at <= DZv && FKg(_s.point, Ki) <= FZt,
        Is = ar === "idle" && (vr ? Li.metaKey : Li.ctrlKey);
      if ((Hs || Is) && g === "browser" && P.isAnnotating(n.header.id)) {
        const yl = i.current;
        if (yl) {
          ar === "commenting" && As(), it.clearStale();
          const fr = B3s(yl);
          Hn({
            x: Ki.x * fr,
            y: Ki.y * fr
          }, () => {
            mt.current === "idle" && zn(Ki);
          });
        }
        return;
      }
      const Ls = wn.current.hasContent && !Li.altKey,
        xa = ar === "commenting" && Et.current !== "region";
      if (xa && (Li.shiftKey || Ls)) {
        An(Een(Li), {
          altKey: Li.altKey,
          shiftKey: !0
        });
        return;
      }
      if (xa && Li.altKey) {
        An(Een(Li), {
          altKey: !0,
          shiftKey: !1,
          appendToOverlay: !0
        });
        return;
      }
      if (ar === "commenting") {
        if (Et.current === "region" && Jr()) {
          Li.preventDefault();
          return;
        }
        $n();
      }
      Li.currentTarget.setPointerCapture(Li.pointerId), Tt.current = Li.altKey, Gt.current = Li.shiftKey;
      const pa = Een(Li);
      rt.current = [pa], we(pa), Ue(!1), g === "browser" && P.isAnnotating(n.header.id) && G(pa, {
        shiftKey: Li.shiftKey,
        altKey: Li.altKey
      }, As), bt("drawing");
    },
    nr = Li => {
      const cr = Een(Li);
      if (mt.current === "idle" || mt.current === "commenting") {
        if (W()) return;
        if (Li.target !== Li.currentTarget) {
          Ei(!0);
          return;
        }
        Ei(!1);
        const _s = i.current;
        if (_s) {
          const Hs = B3s(_s);
          Ti().scheduleHover(Qr(Li.currentTarget), cr.x * Hs, cr.y * Hs);
        }
        return;
      }
      if (mt.current !== "drawing") return;
      if (z()) {
        Y(cr, {
          shiftKey: Li.shiftKey,
          altKey: Li.altKey
        }) && (Ue(!0), Gn());
        return;
      }
      const ar = rt.current[0],
        Ki = !jt.current && FKg(ar, cr) > FZt;
      Ki && (Et.current = Gt.current ? "box" : "scribble", un(), nt.current = LKg(ge.current), Ue(!0), be(!0), Gn()), !(!jt.current && !Ki) && (Et.current === "scribble" ? rt.current.push(cr) : rt.current = [ar, cr], Ln());
    },
    $i = () => {
      z() && K();
    },
    mi = Li => {
      if (mt.current !== "drawing") return;
      if (Li.currentTarget.releasePointerCapture(Li.pointerId), z()) {
        const Hs = {
            left: 0,
            top: 0,
            width: Li.currentTarget.clientWidth,
            height: Li.currentTarget.clientHeight
          },
          Is = Q(Een(Li), {
            shiftKey: Li.shiftKey,
            altKey: Li.altKey
          }, Hs);
        if (Is.kind === "cancelled" || Is.kind === "too-small") {
          As();
          return;
        }
        if (Is.kind === "region") {
          it.clearStale(), rt.current = [], Et.current = "region", Le(tuc(Is.rect)), me(!1), bt("commenting");
          return;
        }
      }
      if (!jt.current) {
        const Hs = rt.current[0];
        rt.current = [], Ln(), be(!1), Et.current = "element", Hs && !Gt.current ? (Ke.current = {
          at: Li.timeStamp,
          point: Hs
        }, zn(Hs, Tt.current)) : (bt("idle"), Hs && An(Hs, {
          altKey: Tt.current,
          shiftKey: Gt.current
        }));
        return;
      }
      const cr = rt.current,
        ar = U.current,
        Ki = WK0(cr, ar?.clientWidth || 1, ar?.clientHeight || 1),
        _s = Ki ? {
          point: {
            x: Ki.x + Ki.width,
            y: Ki.y + Ki.height
          },
          horizontalAlignment: "end",
          topEdge: Ki.y
        } : {
          point: cr[cr.length - 1],
          horizontalAlignment: "start"
        };
      Pn(), Me(Ki), Le(_s), me(!1), bt("commenting");
    },
    _r = () => {
      Ei(!0);
    },
    rs = Li => {
      if (fe) {
        Li.preventDefault();
        return;
      }
      if (mt.current !== "idle") return;
      const cr = i.current;
      if (!cr) return;
      const ar = B3s(cr),
        Ki = Een(Li);
      Ti().scheduleScroll(Qr(Li.currentTarget), Ki.x * ar, Ki.y * ar, Li.deltaX * ar, Li.deltaY * ar);
    },
    As = $E(() => {
      ct.current?.cancel();
      const Li = ze.current;
      ze.current = null, Li?.(), $n(), bt("idle");
    }, [$n, bt]),
    Wr = t3({
      changes: null
    }),
    Ji = t3({
      changes: null
    });
  RZv(() => () => {
    Ji.current = {
      changes: Wr.current.changes
    };
  }, []);
  const gs = $E(Li => {
      wn.current = Li;
    }, []),
    zs = $E(Li => {
      fn.current = Li;
    }, []),
    Jr = $E(() => wn.current.hasContent || fn.current.length > 0 || (Wr.current.changes?.size ?? 0) > 0 || (W()?.markup.length ?? 0) > 0, [W]),
    mo = t3(!1),
    ml = $E(Li => {
      const cr = () => {
        xe.current || (mt.current === "commenting" && As(), mt.current === "idle" && Li());
      };
      if (mt.current !== "commenting" || !Jr()) {
        cr();
        return;
      }
      mo.current || (mo.current = !0, M.confirm({
        title: "Discard comment?",
        description: "This comment isn't saved yet",
        primaryLabel: "Discard",
        regretLabel: "Keep Editing",
        destructive: !0
      }).catch(ar => (h.error("[DesignMode] Failed to ask to discard the draft:", ar), !1)).then(ar => {
        ar && cr();
      }).finally(() => {
        mo.current = !1;
      }));
    }, [M, As, Jr, h]),
    Pa = $E(Li => {
      const cr = nn.current,
        ar = cr.findIndex(Is => bDe(Is) === Li);
      if (ar < 0) return;
      const Ki = cr[ar],
        _s = cr.filter((Is, Ls) => Ls !== ar);
      tn(_s);
      const Hs = i.current;
      Hs && Ki?.uniqueId && _s.length > 0 && EU(Hs, {
        type: "remove-picked-element",
        uid: Ki.uniqueId
      }).catch(() => {}), _s.length === 0 && mt.current === "commenting" && As();
    }, [As, i, tn]),
    Or = $E(() => {
      mt.current === "exiting" && (ze.current?.(), ze.current = null);
    }, []),
    go = async () => {
      const Li = U.current;
      if (!Li) throw new Error("Annotation canvas not mounted");
      const cr = Et.current;
      if (cr === "region") throw new Error("A region draft is captured from its frame, not the stroke canvas");
      return NvC({
        canvas: Li,
        points: rt.current,
        mode: cr,
        color: nt.current,
        frozenFrameDataUrl: tt.current,
        pendingFrozenFrameCapture: pt.current,
        mgr: i.current,
        commandService: d
      });
    },
    $s = Li => KQv({
      elements: Li,
      mgr: i.current,
      commandService: d,
      hostWindow: Ut
    }),
    ha = $E(async () => {
      if (Et.current === "element") return null;
      const Li = i.current,
        cr = rt.current;
      if (!Li || cr.length === 0) return null;
      try {
        const ar = E6i(cr),
          Ki = await Li.executeJavaScriptInIsolatedWorld(b_C(ar.left + ar.width / 2, ar.top + ar.height / 2));
        return Ki ? hBi(Ki) : null;
      } catch (ar) {
        return h.error("[DesignMode] Area grounding element lookup failed:", ar), null;
      }
    }, [h, i]),
    Jo = g === "browser" && O,
    [Ol] = CYe("annotateSendImmediately"),
    Zs = Nuc(),
    io = async Li => {
      try {
        var cr = PZv();
        const ar = Li.comment.trim(),
          Ki = nn.current;
        if (!ar || it.isPending || Ki.length === 0) return;
        const _s = In.current ?? (i.current?.getURL() || void 0);
        Vn.current?.cancelPendingHover(), Vn.current?.cancelPendingScrolls();
        const Hs = ht(),
          Is = cr.u(Xt());
        bt("submitting");
        try {
          const Ls = await $s(Ki).catch(Qa => {
              if (!xe.current) throw Qa;
              h.warn("[DesignMode] Queued a note without its screenshot:", Qa);
            }),
            xa = [...(Ls ? [Ls] : []), ...Li.userImageFiles],
            pa = await j(xa);
          if (Hs.isCancellationRequested || (await It(), Hs.isCancellationRequested)) return;
          const yl = Eoc(),
            fr = Is.add({
              kind: "element",
              id: yl,
              comment: ar,
              browserId: t,
              pageUrl: _s,
              images: xa.map((Qa, mc) => ({
                file: Qa,
                saved: pa[mc]
              })),
              elements: Ki
            });
          kuc("element", Ol) && P.isAnnotating(fr) && Zs(fr, new Set([yl])), _({
            action: "queue",
            annotationMode: "element",
            selectedElementCount: Ki.length,
            userImageCount: Li.userImageFiles.length,
            hasComment: !0
          }), $n(), bt("idle");
        } catch (Ls) {
          h.error("[DesignMode] Queueing annotation failed:", Ls), Hs.isCancellationRequested || bt("commenting");
        }
      } catch (ar) {
        cr.e = ar;
      } finally {
        cr.d();
      }
    },
    Yo = $E(async Li => {
      try {
        var cr = PZv();
        const ar = Li.comment.trim(),
          Ki = W();
        if (!ar || !Ki) return;
        Vn.current?.cancelPendingHover(), Vn.current?.cancelPendingScrolls();
        const _s = i.current?.getURL() || void 0,
          Hs = ht(),
          Is = cr.u(Xt()),
          Ls = () => Hs.isCancellationRequested || W() !== Ki;
        bt("submitting");
        try {
          const {
            region: xa,
            crop: pa
          } = await le(Ki, Ne()).catch(async Fc => {
            if (!xe.current) throw Fc;
            return h.warn("[DesignMode] Queued a region without its screenshot:", Fc), {
              region: await ce(Ki),
              crop: void 0
            };
          });
          if (Ls()) return;
          const yl = pa ? [pa, ...Li.userImageFiles] : [],
            fr = await j(yl);
          if (Ls() || (await It(), Ls())) return;
          const Qa = Eoc(),
            mc = Is.add({
              kind: "region",
              id: Qa,
              comment: ar,
              browserId: t,
              pageUrl: _s,
              images: yl.map((Fc, ac) => ({
                file: Fc,
                saved: fr[ac]
              })),
              region: xa
            });
          kuc("region", Ol) && P.isAnnotating(mc) && Zs(mc, new Set([Qa])), $n(), bt("idle"), _({
            action: "queue",
            annotationMode: "region",
            selectedElementCount: 0,
            userImageCount: Li.userImageFiles.length,
            hasComment: !0
          });
        } catch (xa) {
          h.error("[DesignMode] Queueing region annotation failed:", xa), Ls() || bt("commenting");
        }
      } catch (ar) {
        cr.e = ar;
      } finally {
        cr.d();
      }
    }, [ht, Xt, t, le, P, W, h, i, Ne, $n, ce, j, Zs, Ol, bt, _, It]),
    nc = async Li => {
      if (mt.current !== "commenting") return;
      if (Et.current === "region") {
        await Yo(Li);
        return;
      }
      if (Jo) {
        await io(Li);
        return;
      }
      const cr = Li.text.trim();
      if (!cr) return;
      Vn.current?.cancelPendingHover(), Vn.current?.cancelPendingScrolls();
      const ar = n.header.source === "draft",
        Ki = Et.current === "element",
        _s = nn.current;
      if (Ki && (it.isPending || _s.length === 0)) return;
      const Hs = {
          action: "submit",
          annotationMode: Et.current,
          selectedElementCount: _s.length,
          userImageCount: Li.userImageFiles.length,
          hasComment: !0
        },
        Is = ht();
      bt("submitting");
      try {
        const Ls = Ki ? await $s(_s) : await go(),
          xa = Jn(),
          pa = SS(n.composerDataHandle.data.context),
          yl = [Ls, ...Li.userImageFiles],
          fr = await j(yl),
          Qa = await ha(),
          mc = [...(Qa ? [Qa] : []), ..._s.map(hBi)],
          Fc = {
            ...pa,
            selectedImages: [...(pa.selectedImages ?? []), ...fr],
            uiElementSelections: mc.length > 0 ? mc : []
          };
        if (Is.isCancellationRequested || (await It(), Is.isCancellationRequested)) return;
        $n({
          preserveFrozenFrameUrl: !0
        }), bt("idle");
        const ac = Li.richText,
          Bu = cr;
        if (ar) try {
          const Qd = y.getModelConfig("composer");
          (await b.createAgent(Bu, {
            type: "existing",
            environment: n.workspaceIdentifier
          }, {
            draftId: n.header.id,
            agentApprovalModeOverride: n.composerDataHandle.data.agentApprovalModeOverride,
            context: Fc,
            modelConfig: Qd,
            richText: ac,
            images: yl,
            unifiedMode: n.composerDataHandle.data.unifiedMode ?? "agent",
            submitEventCtx: {
              entry: "keyboard",
              source: "design_mode"
            },
            onCreated: wd => {
              Apc({
                draftAgentId: n.header.id,
                targetAgentId: wd.header.id,
                tabPersistenceService: w,
                layoutService: k,
                selectAgent: Zd => {
                  S.emit({
                    type: "selectAgentRequested",
                    payload: {
                      agentId: Zd,
                      promoteEmptyStateDraft: !1
                    }
                  });
                },
                consumeEmptyStateStep: Zd => {
                  T.consumeEmptyStateStep(Zd);
                }
              });
            }
          })).dispose(), xa.frozenFrameDataUrl && URL.revokeObjectURL(xa.frozenFrameDataUrl);
        } catch (Qd) {
          Pi(xa), bt("commenting"), h.error("[DesignMode] Draft agent creation failed:", Qd);
          return;
        } else {
          const Qd = SS(Fc);
          n.composerDataHandle.setData("context", Qd);
          try {
            await n.submitMessage(Bu, {
              images: yl,
              context: Fc,
              richText: ac,
              submitEventCtx: {
                entry: "keyboard",
                source: "design_mode"
              }
            });
            const dd = SS(n.composerDataHandle.data.context);
            dd.uiElementSelections = [], dd.selectedImages = [], n.composerDataHandle.setData("context", dd), xa.frozenFrameDataUrl && URL.revokeObjectURL(xa.frozenFrameDataUrl);
          } catch (dd) {
            n.composerDataHandle.setData("context", SS(pa)), Pi(xa), bt("commenting"), h.error("[DesignMode] submitMessage failed:", dd);
            return;
          }
        }
        _(Hs);
      } catch (Ls) {
        h.error("[DesignMode] Annotation submit failed:", Ls), Is.isCancellationRequested || bt("commenting");
      }
    },
    wo = jo({
      queuesAnnotations: Jo,
      submit: nc
    });
  H6s(() => () => {
    const Li = wn.current,
      cr = Qen(Li.text, Ji.current),
      {
        queuesAnnotations: ar,
        submit: Ki
      } = wo.current;
    mt.current !== "commenting" || !ar || cr.trim().length === 0 || Ki({
      text: Li.text,
      richText: Li.richText,
      comment: cr,
      userImageFiles: fn.current
    });
  }, [wo]);
  const bl = $E(async Li => {
      Vn.current?.cancelPendingHover(), Vn.current?.cancelPendingScrolls();
      const cr = Et.current === "element",
        ar = Li?.includeScreenshot !== !1,
        Ki = Li?.commitAction ?? "add_to_chat",
        _s = wn.current,
        Hs = nn.current,
        Is = fn.current;
      if (cr && it.isPending) {
        bt("commenting");
        return;
      }
      if (cr && Hs.length === 0 && !_s.hasContent && Is.length === 0) {
        bt("commenting");
        return;
      }
      const Ls = n.composerDataHandle,
        xa = Et.current,
        pa = xa === "region" ? W() : null,
        yl = ht(),
        fr = () => yl.isCancellationRequested || pa !== null && W() !== pa;
      try {
        const Qa = [...Is];
        ar && (!cr || Hs.length > 0) && Qa.unshift(cr ? await $s(Hs) : await go());
        const mc = await j(Qa),
          Fc = await ha();
        if (fr()) return;
        const ac = () => {
            for (const da of mc) I.addContext({
              composerHandle: Ls,
              contextType: "selectedImages",
              value: da
            });
            const Ms = [...(Fc ? [Fc] : []), ...Hs.map(hBi)];
            if (Ms.length > 0) {
              const da = Ls.data.context;
              Ls.setData("context", {
                ...da,
                uiElementSelections: [...(da.uiElementSelections ?? []), ...Ms]
              });
            }
          },
          Bu = P.isAnnotating(n.header.id);
        if (Bu || ac(), await It(), fr()) return;
        Bu && ac();
        const Qd = {
            ...wn.current,
            text: wn.current.text.trim()
          },
          dd = Ls.data.text ?? "";
        let wd = C_C({
          baseRichText: Ls.data.richText,
          baseText: dd,
          draft: Qd
        });
        const $h = hY0(wd, Hs).map(Ms => $Ul(Ms, {
          hueIndex: S6i(Ms),
          promptContext: o
        }));
        wd = kts(wd, dX(wd) ?? dd, $h);
        const eo = dX(wd) ?? "";
        Ls.setData({
          text: eo,
          richText: wd
        });
        const Vl = {
          action: Ki,
          annotationMode: xa,
          selectedElementCount: Hs.length,
          userImageCount: Is.length,
          hasComment: Qd.hasContent
        };
        $n(), bt("idle"), A.fireShouldForceText({
          composerId: Ls.composerId
        }), _(Vl);
      } catch (Qa) {
        h.error("[DesignMode] Add to chat failed:", Qa), fr() || (me(!1), bt("commenting"));
      }
    }, [n.composerDataHandle, I, A, f, h, ha, o, it, $n, bt, _, It]),
    hl = $E(async Li => {
      if (mt.current === "commenting") {
        if (wn.current = Ppc(wn.current, Li), Et.current === "region") {
          if (!wn.current.hasContent && fn.current.length === 0) {
            As();
            return;
          }
          bt("submitting"), await bl({
            includeScreenshot: !1,
            commitAction: "auto_flush"
          });
          return;
        }
        if (Li === void 0 && Et.current === "element" && !wn.current.hasContent && fn.current.length === 0) {
          As();
          return;
        }
        it.clearStale(), bt("submitting"), await bl({
          includeScreenshot: Et.current !== "element",
          commitAction: "auto_flush"
        });
      }
    }, [As, bl, it, bt]),
    Fi = $E(async (Li, cr) => {
      if (mt.current !== "commenting") return;
      const ar = wo.current;
      if (ar.queuesAnnotations) {
        if (cr.pageSuspended) return;
        wn.current = Ppc(wn.current, Li);
        const Ki = wn.current;
        await ar.submit({
          text: Ki.text,
          richText: Ki.richText,
          comment: Ki.text,
          userImageFiles: fn.current
        });
        return;
      }
      if (cr.pageSuspended) {
        await hl(Li);
        return;
      }
      wn.current = Ppc(wn.current, Li), bt("submitting"), await bl();
    }, [hl, bl, wo, bt]),
    Kn = $E((Li, cr) => {
      if (cr?.appendToOverlay === !0 && cr.requestId === void 0 || !(cr?.requestId === void 0 && cr?.isNavigation === !0 && it.isPickPending) && !it.resolvePick(cr?.requestId) || cr?.requestId === void 0 && mt.current !== "commenting" || mt.current === "submitting" || mt.current === "exiting") return;
      if (cr?.appendToOverlay === !0) {
        const pa = nn.current,
          yl = bDe(Li);
        if (pa.some(mc => bDe(mc) === yl)) return;
        const fr = CEs(Li, {
            isNavigation: !1,
            existing: pa
          }),
          Qa = [...pa, fr];
        tn(Qa), un(), en();
        return;
      }
      const Ki = cr?.shiftKey === !0,
        _s = cr?.altKey === !0,
        Hs = cr?.isNavigation === !0,
        Is = i.current;
      if (Ki) {
        const pa = (cr?.multiSelectPayloads ?? []).map(fr => CEs(fr, {
            isNavigation: !1,
            existing: []
          })),
          yl = CLn(pa);
        if (!yl) {
          As();
          return;
        }
        tn(pa), Le(W6s(yl, Is)), me(!1), be(!1), Et.current = "element", bt("commenting"), en();
        return;
      }
      Hs || un();
      const xa = [CEs(Li, {
        isNavigation: Hs,
        existing: nn.current
      })];
      tn(xa), Le(W6s(CLn(xa), Is)), me(_s), be(!1), Et.current = "element", _s ? (bt("submitting"), bl()) : bt("commenting"), en();
    }, [un, As, i, bl, it]),
    dr = $E(Li => {
      const cr = MK0(nn.current, Li);
      if (cr.length === 0 && mt.current === "commenting") {
        hl();
        return;
      }
      tn(cr), en();
      const ar = CLn(cr);
      mt.current !== "commenting" || !ar || Le(W6s(ar, i.current));
    }, [hl, i]),
    Gr = Li => {
      if (it.clearStale(), Li?.sameDocument || (Hi(), di.current = !1), mt.current !== "commenting" || Et.current !== "element") return;
      const cr = nn.current;
      if (cr.length === 0) return;
      const ar = i.current;
      if (!ar) return;
      const Ki = ar.getURL(),
        _s = In.current;
      if (_s !== void 0 && Ki.length > 0 && !(c ? azw(Ki, _s) : Ki === _s)) {
        hl();
        return;
      }
      const Hs = it.beginRestore(() => {
        hl();
      });
      EU(ar, {
        type: "restore-selection",
        requestId: Hs,
        elements: cr.map(Is => ({
          path: Is.path,
          hueIndex: S6i(Is),
          tagName: Is.tagName,
          id: Is.id,
          className: Is.className,
          innerText: Is.innerText
        }))
      }).catch(Is => {
        it.clearIfActive(Hs) && (h.error("[DesignMode] Failed to restore selection after reload:", Is), hl());
      });
    },
    es = Li => {
      if (!it.resolveRestore(Li.requestId) || mt.current !== "commenting") return;
      if (Li.elements.length === 0) {
        hl();
        return;
      }
      const cr = Li.elements.map(Ki => CEs(Ki, {
        isNavigation: !1,
        existing: []
      }));
      tn(cr);
      const ar = CLn(cr);
      ar && Le(W6s(ar, i.current)), en();
    },
    Si = $E(Li => {
      if (mt.current !== "commenting" || nn.current.length === 0) return;
      const cr = i.current;
      cr && EU(cr, {
        type: NZv[Li]
      }).catch(ar => h.error("[DesignMode] Failed to navigate selection:", ar));
    }, [h, i]),
    Bs = $E(Li => {
      const cr = i.current;
      return !cr || mt.current !== "idle" || xn.current === null ? !1 : (EU(cr, {
        type: "traverse-hover",
        direction: Li
      }).catch(ar => h.error("[DesignMode] Failed to traverse hover:", ar)), !0);
    }, [h, i]),
    Cr = $E(Li => {
      xn.current = Li;
    }, []),
    Hr = $E(Li => {
      mt.current !== "commenting" || Et.current !== "region" || X(Li);
    }, [X]),
    Us = $E(Li => {
      if (mt.current !== "commenting" || Et.current !== "region") return;
      const cr = He(Li);
      ee(cr), Le(tuc(cr));
    }, [He, ee]),
    _o = $E(Li => {
      mt.current !== "commenting" || Et.current !== "region" || se(Li);
    }, [se]);
  return {
    phase: de,
    isDrawing: fe,
    annotationHue: _e,
    frozenFrameDataUrl: Ce,
    frozenPreviewCropBounds: Re,
    inputAnchor: Tn,
    pickedElements: ye,
    queuesAnnotations: Jo,
    canvasRef: U,
    handlePointerDown: vi,
    handlePointerMove: nr,
    handlePointerUp: mi,
    handlePointerCancel: $i,
    handlePointerLeave: _r,
    handleWheel: rs,
    handleElementPicked: Kn,
    handleSelectionResynced: dr,
    handlePageReloaded: Gr,
    handleSelectionRestored: es,
    flushDraftToChat: hl,
    handleElementHovered: Cr,
    navigateSelection: Si,
    traverseHover: Bs,
    submit: nc,
    addToChat: Fi,
    completeSubmitExitTransition: Or,
    cancel: As,
    openOverDraft: ml,
    removePickedElement: Pa,
    showCommentInput: hi,
    isElementPickPending: Pe,
    setPickerHoverSuppressed: Ei,
    setHasTypedDraft: gs,
    cssHandoffRef: Wr,
    setUserImageFiles: zs,
    regionDraft: H,
    captureRegionDraftThumbnail: Ai,
    moveRegionDraft: Hr,
    settleRegionDraft: Us,
    setRegionDraftMarkup: _o,
    reframeRegion: ae,
    textEdit: {
      isTextEditing: vn,
      revertTextEdit: Rn,
      handleTextEditReply: Bn
    }
  };
}