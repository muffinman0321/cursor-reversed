function bWC({
  browserId: t,
  initialUrl: e,
  ownerAgentId: n,
  agentControlled: i,
  transient: r
}) {
  const s = $le({
      ownerAgentId: n,
      agentControlled: i
    }),
    {
      workspace: o,
      resolvedAgentReference: a,
      designModeShortcut: l
    } = _f(),
    c = sSc(),
    u = ji(o, dh),
    d = Qe(QS),
    h = Qe(z4e),
    p = Qe(kLs),
    f = Qe(Sb),
    g = ji(o, jC),
    _ = Qe(M$),
    b = Qe(Xb),
    y = ji(o, iu),
    S = ji(o, el),
    k = ji(o, Lc),
    w = Qe(Zr),
    T = yre(null),
    I = yre(null),
    A = () => I.current?.checkVisibility() ?? !1,
    P = yre(null),
    M = yre(null),
    N = yre(!1),
    O = yre(!1),
    U = yre(!1),
    j = yre(!1),
    {
      isActive: $,
      tabId: H,
      groupId: W
    } = o$(),
    z = py(fr => {
      const Qa = u.onDidChangeBrowserWarmState(fr);
      return () => Qa.dispose();
    }, [u]),
    K = py(() => u.isBrowserViewWarm(t), [t, u]),
    G = k9s(z, K),
    Y = $ || G,
    Q = py(fr => {
      const Qa = new Pt();
      return Qa.add(d.onDidCreateView(mc => {
        mc === t && fr();
      })), Qa.add(d.onDidDestroyView(mc => {
        mc === t && fr();
      })), () => Qa.dispose();
    }, [t, d]),
    X = py(() => d.getView(t), [t, d]),
    ee = k9s(Q, X),
    te = Y ? ee ?? null : null;
  P.current = te;
  const ie = $M(() => te?.tabState),
    re = ie?.url ?? "",
    se = ie?.pendingUrl ?? re,
    oe = ie?.isLoading ?? !1,
    le = ie?.loadError ?? null,
    ce = ie?.loadErrorDetails ?? null,
    ae = ie?.certificateError ?? null,
    de = S9s(() => te?.findState.map(fr => fr.visible), [te]),
    ue = $M(() => de) ?? !1,
    pe = $M(() => te?.pageCovered) ?? !1,
    me = ie ? te?.canGoBack() ?? !1 : !1,
    fe = ie ? te?.canGoForward() ?? !1 : !1,
    be = !!(le || ae),
    ge = S9s(() => v$C(re), [re]),
    [_e, Ee] = iXe(!1),
    [ye, Te] = iXe(!1),
    [Ce, De] = iXe(!1),
    Re = _l("glass_design_mode_annotations"),
    Me = !Re && Ce,
    Fe = !Re,
    we = i$C(te, !!re && !Me, {
      reloadOnDeviceChange: Fe
    }),
    $e = we.isActive,
    Le = !Re && $e,
    qe = S9s(() => te ? Z4v(te) : void 0, [te]),
    Ue = o__(te, {
      isDesignModeActive: Ce,
      hasError: be,
      waitsForPickerEachEntry: Re
    }),
    {
      pageDocument: Pe
    } = Ue,
    Oe = Pe.version,
    Je = yre(0),
    it = yre(() => {}),
    rt = yre(() => {}),
    Ke = yre(() => {}),
    nt = yre(() => {}),
    ze = yre(() => {}),
    ct = yre(() => {}),
    ht = yre(() => {}),
    [xe, lt] = iXe(!1),
    [He, Ne] = iXe(!1),
    [tt, ot] = iXe(!1),
    gt = py(fr => {
      const Qa = d.onDidChangeLockState(mc => {
        mc.viewId === t && fr();
      });
      return () => Qa.dispose();
    }, [t, d]),
    pt = py(() => d.isLocked(t), [t, d]),
    mt = k9s(gt, pt),
    bt = py(fr => {
      const Qa = h.onDidChangeBookmarkBar(fr);
      return () => Qa.dispose();
    }, [h]),
    It = py(() => re ? h.isBookmarked(re, qo.PROFILE) : !1, [h, re]),
    Et = k9s(bt, It),
    {
      items: Tt,
      isVisible: Gt,
      setVisible: jt
    } = GHC(h),
    [Ft, Wt] = bN({
      key: Uh.EDITOR_PREFERENCES,
      defaultValue: jle,
      decode: pye
    }),
    nn = !r && Ft.browserSidebarExpanded,
    {
      width: tn,
      isResizing: gn,
      panelRef: Tn,
      handleProps: {
        onMouseDown: In
      }
    } = j2t({
      defaultWidth: h__,
      minWidth: p__,
      maxWidth: m__,
      direction: "left",
      controlledWidth: Ft.browserSidebarWidth,
      onResizeEnd: fr => {
        Wt(Qa => ({
          ...Qa,
          browserSidebarWidth: fr
        }));
      }
    }),
    [en, wn] = iXe(!1),
    [fn, xn] = iXe(!1),
    di = py(() => {
      De(!1);
    }, []),
    {
      handleOmnibarRef: Vn,
      requestOmnibarFocus: Ti,
      designModePhaseRef: hi
    } = PvC(di),
    Ai = py(fr => {
      M.current = fr, fr && N.current && (N.current = !1, fr.focusAndSelect());
    }, []),
    Ci = py(() => {
      if (M.current) {
        N.current = !1, M.current.focusAndSelect();
        return;
      }
      N.current = !0;
    }, []),
    un = py(() => {
      const fr = P.current;
      if (fr?.isAttachedToContainer() === !0 && fr.hasWebviewElement()) {
        O.current = !1, fr.focus();
        return;
      }
      O.current = !0;
    }, []),
    Ln = py((fr, Qa) => {
      if (r) return;
      const mc = Qa.getURL();
      if (!mc) return;
      const ac = Qa.getTabState()?.pageTitle ?? "",
        Bu = Ken(mc);
      fr.addHistoryEntry(mc, ac, Bu), fr.saveLastUrl(mc, t);
    }, [t, r]),
    Jn = jo(Ln),
    Pi = py((fr, Qa) => {
      if (r) return;
      const mc = Qa.getTabState(),
        Fc = mc?.url?.trim();
      if (!Fc) return;
      const ac = mc?.loadError?.trim(),
        Bu = ac?.length ? ac : "Can't connect to server",
        Qd = Ken(Fc);
      fr.addHistoryEntry(Fc, Bu, Qd), fr.saveLastUrl(Fc, t);
    }, [t, r]),
    Mi = jo(Pi),
    $n = py((fr, Qa) => {
      w.trackEvent("glass.browser.interaction", {
        action: fr,
        ...Qa
      });
    }, [w]),
    Nn = py(async fr => {
      const Qa = P.current,
        mc = T.current;
      Qa && mc && (await Qa.attachToContainer(mc), Qa.setPaneVisible(!0)), Qa?.navigate(fr), lt(!1), $n("navigate", {
        isLocalhost: vWC(fr)
      });
    }, [$n]),
    Gn = py(() => {
      P.current?.goBack(), $n("back");
    }, [$n]),
    Ei = py(() => {
      P.current?.goForward(), $n("forward");
    }, [$n]),
    Pn = py(() => {
      P.current?.reload(), $n("reload");
    }, [$n]),
    An = py(() => {
      P.current?.toggleDevTools(), $n("toggle_devtools");
    }, [$n]),
    zn = py(() => {
      if (r) return;
      const fr = P.current?.getURL();
      if (fr) if (h.isBookmarked(fr, qo.PROFILE)) h.removeBookmark(fr, qo.PROFILE), $n("remove_bookmark");else {
        const mc = P.current?.getTabState()?.pageTitle || fr,
          Fc = Ken(fr),
          ac = suc(fr, mc);
        h.addBookmark(fr, mc, Fc, ac, qo.PROFILE), $n("add_bookmark");
      }
    }, [h, $n, r]),
    kn = py(() => {
      P.current?.showFind(), Ci(), $n("find");
    }, [Ci, $n]),
    Di = py(() => {
      N.current = !1, Te(!1), P.current?.hideFind();
    }, []),
    on = py(fr => {
      P.current?.updateFindQuery(fr);
    }, []),
    Xt = py(() => {
      P.current?.findNext(), Ci();
    }, [Ci]),
    vn = py(() => {
      P.current?.findPrevious(), Ci();
    }, [Ci]),
    Hn = py(fr => {
      switch (fr) {
        case "find-in-page":
          kn();
          break;
        case "reload-page":
          P.current?.reloadIgnoringCache(), $n("hard_reload");
          break;
        case "focus-url-bar":
          Ti();
          break;
        case "navigate-back":
          Gn();
          break;
        case "navigate-forward":
          Ei();
          break;
        case "open-devtools":
          P.current?.toggleDevTools(), $n("toggle_devtools");
          break;
        case "zoom-in":
          P.current?.zoomIn();
          break;
        case "zoom-out":
          P.current?.zoomOut();
          break;
        case "zoom-reset":
          P.current?.resetZoom();
          break;
        case "undo":
          P.current?.undo();
          break;
        case "redo":
          P.current?.redo();
          break;
        case "new-browser-tab":
          y.executeCommand(M$l);
          break;
        case "close-browser-tab":
          u.closeActiveTab();
          break;
        case "toggle-bookmark":
          zn();
          break;
      }
    }, [y, Gn, Ei, kn, Ti, u, zn, $n]),
    Rn = jo(Hn);
  vEe(dnl, ue, {
    enabled: $,
    ownerWorkspace: o
  }), vEe(trs, ye, {
    enabled: $,
    ownerWorkspace: o
  }), (!$ || !ue) && ye && Te(!1), hMt(() => {
    const fr = j.current;
    j.current = ue, ue && !fr && Ci(), ue || (N.current = !1);
  }, [ue, Ci]), hMt(() => {
    te || (U.current = !1);
  }, [te]);
  const Bn = py(fr => {
    if (!(vr ? fr.metaKey : fr.ctrlKey) || fr.shiftKey || fr.altKey) return;
    switch (fr.key.toLowerCase()) {
      case "w":
        fr.preventDefault(), fr.stopPropagation(), Hn("close-browser-tab");
        break;
      case "[":
        fr.preventDefault(), fr.stopPropagation(), Hn("navigate-back");
        break;
      case "]":
        fr.preventDefault(), fr.stopPropagation(), Hn("navigate-forward");
        break;
      case "d":
        fr.preventDefault(), fr.stopPropagation(), Hn("toggle-bookmark");
        break;
    }
  }, [Hn]);
  hMt(() => {
    const fr = new Pt();
    return fr.add(u.onDidRequestOmnibarFocus(Qa => {
      Qa === t && Ti();
    })), fr.add(u.onDidRequestBrowserFind(Qa => {
      Qa === t && kn();
    })), fr.add(u.onDidRequestWebviewFocus(Qa => {
      Qa === t && un();
    })), () => fr.dispose();
  }, [t, u, kn, Ti, un]), Y1i(un), hMt(() => {
    if (ge === void 0) return;
    const fr = p.onDidChangePort(ge, () => {
      P.current?.reload();
    });
    return () => fr.dispose();
  }, [ge, p]), fPv({
    managerRef: P,
    containerRef: T,
    hostKey: W
  }), hMt(() => {
    if (!Y) return;
    const fr = T.current;
    if (!fr) return;
    let Qa = !1,
      mc = null,
      Fc = null;
    u.ensureBrowserViewRegistered(t, s);
    const ac = d.getView(t);
    if (!ac) return;
    const Bu = () => fr.offsetWidth > 0 || fr.offsetHeight > 0 ? Promise.resolve() : new Promise(da => {
        mc = da, Fc = new ResizeObserver(fl => {
          for (const ya of fl) if (ya.contentRect.width > 0 || ya.contentRect.height > 0) {
            Fc?.disconnect(), Fc = null, mc = null, da();
            return;
          }
        }), Fc.observe(fr);
      }),
      Qd = () => {
        const da = d.getHeadlessContainer(t);
        da && (da.remove(), d.setHeadlessContainer(t, void 0));
      };
    (async () => {
      if (ac.getTabState() || (await ac.createBrowserView()), Qa) return;
      if (!U.current) {
        let Hd;
        for (const fm of u.getPersistedBrowserSessions()) {
          const xf = fm.tabs.find(C_ => C_.browserId === t);
          if (xf) {
            Hd = {
              query: xf.findQuery ?? "",
              visible: xf.findVisible ?? !1,
              activeMatchOrdinal: xf.findActiveMatchOrdinal ?? 0
            };
            break;
          }
        }
        Hd && (ac.restoreFindState(Hd), U.current = !0);
      }
      const da = ac.getURL(),
        fl = e?.trim(),
        ya = u.resolveBrowserRestoreUrl(t, fl),
        yc = r === !0 && fl ? fl : ya;
      if (!(r === !0 || da.length > 0 || (ya?.length ?? 0) > 0)) {
        ac.setPaneVisible(!1);
        return;
      }
      if (!(await (async () => {
        if ((ya?.length ?? 0) === 0 || fr.offsetWidth > 0 || fr.offsetHeight > 0) return !1;
        let Hd = d.getHeadlessContainer(t);
        if (!Hd) {
          Hd = fr.ownerDocument.createElement("div");
          const fm = fr.closest('[data-component="root"]');
          (fm instanceof HTMLElement ? fm : fr.ownerDocument.body).appendChild(Hd), d.setHeadlessContainer(t, Hd);
        }
        return Hd.style.cssText = `position:fixed;right:-${pSc - fSc}px;bottom:-${mSc - fSc}px;width:${pSc}px;height:${mSc}px;pointer-events:none;overflow:hidden;z-index:-9999;`, ac.setPaneVisible(!0), await ac.attachToContainer(Hd), Qa || (ac.forceContainerVisible(), ac.setContainerZIndex(-9999), Bu().then(() => {
          Qa || (async () => {
            await ac.attachToContainer(fr), !Qa && (Qd(), ac.setContainerZIndex(0), ac.setPaneVisible(!0));
          })().catch(() => {});
        })), !0;
      })())) {
        if (await Bu(), Qa || (await ac.attachToContainer(fr), Qa)) return;
        Qd(), ac.setContainerZIndex(0);
      }
      ac.setPaneVisible(!0), O.current && un(), !da && yc ? ac.navigate(yc) : r && ac.executeJavaScript(Ov_()).catch(() => {});
    })();
    const wd = r ? () => {
        ac.executeJavaScript(Ov_()).catch(() => {});
      } : void 0,
      Zd = ac.onDidFinishLoad(() => {
        Jn.current(h, ac), wd?.();
      }),
      $h = ac.onDidFailLoad(() => {
        Mi.current(h, ac);
      }),
      eo = ac.onDidFocus(() => {
        c({
          respectFocusScope: !1
        });
      }),
      Vl = wd ? _.onDidColorThemeChange(wd) : void 0,
      Ms = ac.onIpcMessage(({
        channel: da,
        args: fl
      }) => {
        if (da === "devtools-opened") Ee(!0);else if (da === "devtools-closed") Ee(!1);else if (da === "keyboard-shortcut") {
          const ya = fl[0];
          ya !== null && typeof ya == "object" && "shortcut" in ya && typeof ya.shortcut == "string" && Rn.current(ya.shortcut);
        } else if (da === "element-picked") {
          const ya = fl[0],
            jd = ya !== null && typeof ya == "object" && "element" in ya ? ya : null,
            Tm = jd ? jd.element : ya,
            Jd = Array.isArray(jd?.multiSelectPayloads) ? jd.multiSelectPayloads : void 0;
          yKe(Tm) && (Jd === void 0 || Jd.length <= yut && Jd.every(yKe)) && it.current({
            element: Tm,
            altKey: jd?.altKey === !0,
            isNavigation: jd?.isNavigation === !0,
            requestId: typeof jd?.requestId == "number" ? jd.requestId : void 0,
            shiftKey: jd?.shiftKey === !0,
            multiSelectPayloads: Jd,
            appendToOverlay: jd?.appendToOverlay === !0,
            textEditable: jd?.textEditable === !0
          });
        } else if (da === "selection-resynced") {
          const ya = fl[0],
            yc = Array.isArray(ya?.multiSelectPayloads) ? ya.multiSelectPayloads : void 0;
          yc !== void 0 && yc.length <= yut && yc.every(yKe) && rt.current(yc);
        } else if (da === "selection-restored") {
          const ya = MKg(fl[0]);
          ya && nt.current(ya);
        } else if (da === "element-hovered") ze.current(_WC(fl[0]));else if (da === "annotation-anchors") {
          const ya = LK0(fl[0]);
          ya && ct.current(ya);
        } else if (da === "text-edit") {
          const ya = tY0(fl[0]);
          ya && ht.current(ya);
        }
      });
    return () => {
      Qa = !0, Fc?.disconnect(), mc?.(), Zd.dispose(), $h.dispose(), eo.dispose(), Vl?.dispose(), Ms.dispose(), ac.detachFromContainer(fr);
      const da = d.getHeadlessContainer(t);
      da && !d.isHeadless(t) && ac.detachFromContainer(da).then(() => {
        ac.isAttachedToContainer() || (da.remove(), d.getHeadlessContainer(t) === da && d.setHeadlessContainer(t, void 0));
      });
    };
  }, [Y, d, t, e, s, r, _, h, c, un, u, ee]);
  const Hi = py(() => {
      Wt(fr => ({
        ...fr,
        browserSidebarExpanded: !fr.browserSidebarExpanded
      }));
    }, [Wt]),
    vi = yre(re);
  hMt(() => {
    const fr = vi.current;
    if (!te || !Ce) {
      vi.current = re;
      return;
    }
    if (!(!fr || !re || fr === re)) {
      if (Je.current !== Oe) {
        vi.current = re;
        return;
      }
      oe || (vi.current = re, Ke.current({
        sameDocument: !0
      }));
    }
  }, [Ce, oe, te, Oe, re]), a__(te, Ue, {
    isDesignModeActive: Ce,
    hasError: be,
    host: {
      lastRunVersionRef: Je,
      restoreSelectionRef: Ke,
      logService: k,
      logLabel: "BrowserTab",
      disableUninjected: !0
    }
  });
  const nr = py((fr, Qa = "toggle") => {
    De(fr), fr && w.trackEvent("glass.design_mode.entered", {
      source: Qa,
      surface: "browser"
    });
  }, [w]);
  fWC({
    ownerAgentId: s,
    onReset: () => {
      De(!1);
    }
  });
  const $i = py(fr => {
      u.createBrowserTab({
        url: fr,
        focusOmnibar: !1,
        preserveFocus: !0,
        inactive: !0
      });
    }, [u]),
    mi = py(fr => {
      u.createBrowserTab({
        url: fr,
        focusOmnibar: !1,
        preserveFocus: !0,
        inactive: !0
      });
    }, [u]),
    _r = py(fr => {
      h.removeBookmark(fr, qo.PROFILE);
    }, [h]),
    rs = py((fr, Qa) => {
      h.renameBookmark(fr, Qa, qo.PROFILE);
    }, [h]),
    As = py((fr, Qa, mc, Fc) => {
      h.moveBookmarkToFolder(fr, Qa, Fc, qo.PROFILE);
    }, [h]),
    Wr = py((fr, Qa) => {
      h.reorderBarItem(fr, Qa, qo.PROFILE);
    }, [h]),
    Ji = py(fr => {
      const Qa = h.createBookmarkFolder(fr, qo.PROFILE),
        mc = h.getBookmarkBarItems(qo.PROFILE);
      h.saveBookmarkBarItems([...mc, Qa], qo.PROFILE);
    }, [h]),
    gs = py((fr, Qa) => {
      h.renameFolder(fr, Qa, qo.PROFILE);
    }, [h]),
    zs = py(fr => {
      h.deleteFolder(fr, qo.PROFILE);
    }, [h]),
    Jr = py(fr => {
      for (const Qa of fr.children) Nn(Qa.url);
    }, [Nn]),
    mo = py(async () => {
      if (ae) {
        Ne(!0);
        try {
          await P.current?.acceptCertificate(ae.fingerprint, tt), await new Promise(fr => setTimeout(fr, 100)), ot(!1), re && P.current?.navigate(re);
        } catch (fr) {
          k.error("[BrowserTabContent] Failed to accept certificate:", fr);
        } finally {
          Ne(!1);
        }
      }
    }, [ae, k, tt, re]),
    ml = py(async () => {
      if (ae) {
        Ne(!0);
        try {
          await P.current?.rejectCertificate(ae.fingerprint), ot(!1);
        } catch (fr) {
          k.error("[BrowserTabContent] Failed to reject certificate:", fr);
        } finally {
          Ne(!1);
        }
      }
    }, [ae, k]),
    Pa = py(() => {
      lt(!1), re ? P.current?.navigate(re) : P.current?.reload();
    }, [re]),
    Or = ce?.startsWith("HTTP ERROR") ?? !1,
    go = ie?.pendingUrl,
    $s = d__(re) && !oe && !be && (go === void 0 || d__(go)),
    ha = !!re && !oe && !be && !Le,
    Jo = !Me && (!be || $e),
    Ol = Ce && !!re,
    Zs = Ol && Re && $,
    io = ure() === "dark",
    Yo = S9s(() => te ? PHC(te) : void 0, [te]),
    [nc, wo] = iXe(null),
    [bl, hl] = iXe(null),
    Fi = XHC(te, Re && $e),
    Kn = !be && !!Fi.toggles?.rulers,
    dr = py(() => {
      $ && ha && nr(!Ce, "command");
    }, [$, ha, Ce, nr]);
  du("toggleDesignModeRequested", dr);
  const Gr = we.setActive;
  hMt(() => {
    const fr = () => {
      if (Le && xrC(t)) {
        Gr(!1);
        return;
      }
      const mc = RrC(t, ha);
      mc !== void 0 && (Ce || nr(!0, mc));
    };
    fr();
    const Qa = Hcc(mc => {
      mc === t && fr();
    });
    return () => Qa.dispose();
  }, [t, ha, Ce, Le, nr, Gr]), hMt(() => () => zHv(t), [t]);
  const es = py(fr => {
      ot(fr);
    }, []),
    Si = py(fr => {
      lt(fr);
    }, []),
    Bs = py(() => {
      ce && f.writeText(ce).then(() => {
        S.notify({
          severity: ii.Info,
          message: "Copied error details to clipboard",
          id: lm.copyGeneric
        });
      });
    }, [f, ce, S]),
    Cr = py(() => {
      if (!le) return;
      const fr = a.composerDataHandle,
        Qa = _$C({
          url: re,
          loadError: le,
          loadErrorDetails: ce,
          displayedLocalPort: ge,
          isHttpError: Or
        });
      if ((dX(fr.data.richText) ?? fr.data.text ?? "").includes(Qa)) {
        b.fireShouldForceText({
          composerId: fr.composerId
        });
        return;
      }
      const Fc = b$C({
        existingText: fr.data.text ?? "",
        existingRichText: fr.data.richText,
        prompt: Qa
      });
      fr.setData({
        text: Fc.text,
        richText: Fc.richText,
        inputEditSession: void 0,
        editingQueueItemId: void 0,
        editingQueueItemSnapshot: void 0
      }), b.fireShouldForceText({
        composerId: fr.composerId
      });
    }, [le, a, re, ce, ge, Or, b]),
    Hr = py(() => {
      te?.reloadIgnoringCache(), $n("hard_reload");
    }, [te, $n]),
    Us = py(() => {
      $n("open_menu");
    }, [$n]),
    _o = py(fr => {
      jt(fr), $n("toggle_bookmark_bar");
    }, [jt, $n]),
    Li = py(() => {
      re && (f.writeText(re).then(() => {
        S.notify({
          severity: ii.Info,
          message: "Copied URL to clipboard",
          id: lm.copyBrowserUrl
        });
      }), $n("copy_url"));
    }, [f, S, re, $n]),
    cr = py(() => {
      h.clearHistory(), $n("clear_history");
    }, [h, $n]),
    ar = py(() => {
      te?.clearCookies(), $n("clear_cookies");
    }, [te, $n]),
    Ki = py(() => {
      te?.clearCache(), $n("clear_cache");
    }, [te, $n]),
    _s = py(() => {
      te?.clearAcceptedCertificates();
    }, [te]),
    Hs = py(() => {
      re && te?.navigate(re);
    }, [re, te]),
    Is = async () => {
      try {
        if (!te) return;
        const fr = await y.executeCommand("cursor.browserAutomation.internal.captureScreenshot", t, {
          screenshotType: "viewport"
        });
        if (!fr?.success || !fr.dataUrl) {
          S.error(`Failed to capture screenshot${fr?.error ? `: ${fr.error}` : ""}`);
          return;
        }
        const Qa = a.composerDataHandle?.composerId;
        if (!Qa) return;
        const mc = Kkl(fr.dataUrl, "browser-screenshot.png");
        b.fireDidRequestAppendImages({
          composerId: Qa,
          files: [mc]
        }), $n("screenshot");
      } catch (fr) {
        S.error("Failed to capture screenshot: " + (fr instanceof Error ? fr.message : String(fr)));
      }
    },
    Ls = py((fr, Qa) => {
      const mc = I.current?.getBoundingClientRect();
      return mc ? fr >= mc.left && fr <= mc.right : !1;
    }, []),
    xa = py((fr, Qa) => {
      const mc = I.current?.getBoundingClientRect().top;
      mc !== void 0 && Qa < mc ? $i(fr) : Nn(fr);
    }, [Nn, $i]),
    pa = r ? null : Py(Cs, {
      content: Py(to, {
        title: nn ? "Hide Favorites & History" : "Show Favorites & History"
      }),
      placement: "bottom",
      children: Py(co, {
        "aria-expanded": nn,
        "aria-label": nn ? "Hide favorites and history" : "Show favorites and history",
        icon: nn ? "layout-sidebar-right-dock" : "layout-sidebar-right-undock",
        onClick: Hi,
        size: "md",
        iconSize: "base"
      })
    }),
    yl = nn ? uq("div", {
      className: "glass-78zum5 glass-dt5ytf glass-euugli glass-2lah0s glass-1n2onr6 glass-jbqb8w glass-e0pwq glass-19ypqd9 glass-1arpupx glass-6ikm8r glass-10wlt62",
      "data-side": "right",
      ref: Tn,
      style: {
        width: tn
      },
      children: [Py(O$C, {
        automationService: h,
        isBookmarkBarVisible: Gt,
        isPointOverPage: Ls,
        onBookmarkBarVisibleChange: jt,
        onDragActiveChange: wn,
        onDragOverPageChange: xn,
        onDropOnPage: xa,
        onNavigate: Nn,
        onOpenInBackground: $i
      }), Py(mYe, {
        isResizing: gn,
        label: "Resize browser sidebar",
        onMouseDown: In,
        position: "left",
        width: tn
      })]
    }) : null;
  return uq("div", {
    ...Ma(gSc.content, io && Wcc),
    "data-component": "browser-tab-content",
    onKeyDown: Bn,
    children: [uq(oLs, {
      rootStyle: Zs ? FWv.root : void 0,
      children: [Zs ? Py("div", {
        ref: wo,
        className: "glass-78zum5 glass-1iyjqo2 glass-euugli glass-kh2ocl glass-6s0dn4"
      }) : uq(u__, {
        children: [uq("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-5cdhqx glass-2lah0s",
          children: [Py(Cs, {
            content: Py(to, {
              title: "Back"
            }),
            placement: "bottom",
            children: Py(co, {
              "aria-label": "Back",
              disabled: !me,
              icon: "arrow-left",
              onClick: Gn,
              size: "md",
              iconSize: "base"
            })
          }), Py(Cs, {
            content: Py(to, {
              title: "Forward"
            }),
            placement: "bottom",
            children: Py(co, {
              "aria-label": "Forward",
              disabled: !fe,
              icon: "arrow-right",
              onClick: Ei,
              size: "md",
              iconSize: "base"
            })
          }), Py(Cs, {
            content: Py(to, {
              title: "Reload"
            }),
            placement: "bottom",
            children: uq("div", {
              ...{
                0: {
                  className: "glass--default-marker glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s"
                },
                1: {
                  className: "glass--default-marker glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-1n2onr6 glass-6anfts glass-1m1144u"
                }
              }[!!oe << 0],
              "data-loading": oe || void 0,
              children: [oe ? Py("div", {
                "aria-hidden": !0,
                className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-7ve9fu glass-78zum5 glass-6s0dn4 glass-l56j7k glass-67bb7w glass-6o6s4a glass-1lbmi28 glass-1hc1fzr glass-1vcc2rl glass-19991ni glass-12s1jxh glass-6ekqhr",
                children: Py(Ig, {
                  indeterminate: !0,
                  size: "xs"
                })
              }) : null, Py(co, {
                "aria-label": "Reload",
                disabled: !re,
                icon: "refresh",
                onClick: Pn,
                rootStyle: oe ? gSc.reloadButtonLoading : void 0,
                size: "md",
                iconSize: "base"
              })]
            })
          }), !r && Py(Cs, {
            content: Py(to, {
              title: Et ? "Remove Bookmark" : "Bookmark This Page"
            }),
            placement: "bottom",
            children: Py(co, {
              "aria-label": Et ? "Remove Bookmark" : "Bookmark This Page",
              disabled: !re,
              icon: Et ? "star-full" : "star-empty",
              onClick: zn,
              size: "md",
              iconSize: "base"
            })
          })]
        }), Py(cv_, {
          automationService: h,
          onEscape: un,
          onNavigate: Nn,
          ref: Vn,
          url: se
        })]
      }), uq("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-5cdhqx glass-2lah0s",
        children: [!!re && uq(u__, {
          children: [Py(ljC, {
            agentReference: a,
            editorPanelWorkspace: o
          }), Py(hg_, {
            active: Ce,
            hintRowShowsExit: Zs,
            disabled: !ha,
            browserId: t,
            isOnScreen: A,
            onActiveChange: nr,
            shortcut: l,
            visible: $
          }), Py(dHC, {
            active: $e,
            disabled: !Jo,
            manager: te,
            onActiveChange: we.setActive,
            variant: Re ? "annotations" : "default"
          }), Py(Cs, {
            content: Py(to, {
              title: _e ? "Hide Console" : "Show Console"
            }),
            placement: "bottom",
            children: Py(co, {
              "aria-label": _e ? "Hide Console" : "Show Console",
              disabled: oe || be,
              icon: "terminal",
              onClick: An,
              size: "md",
              iconSize: "base"
            })
          })]
        }), Py(HKf, {
          isBookmarkBarVisible: Gt,
          isDev: !g.isBuilt,
          menuMaxWidth: kI,
          menuMinWidth: GM,
          onAfterClear: Hs,
          onBookmarkBarVisibleChange: _o,
          onClearCache: Ki,
          onClearCertificates: _s,
          onClearCookies: ar,
          onClearHistory: cr,
          onCopyUrl: Li,
          onHardReload: Hr,
          onOpen: Us,
          onTakeScreenshot: Is,
          triggerSize: "md",
          url: re
        }), pa]
      })]
    }), Re && Py(p$C, {
      isOpen: $e && !be,
      inspection: Fi.toggles,
      onDeviceSlotChange: hl
    }), !r && Gt && Tt.length > 0 && Py(GsC, {
      items: Tt,
      onCreateFolder: Ji,
      onDeleteFolder: zs,
      onMoveToFolder: As,
      onNavigate: Nn,
      onNavigateBackground: mi,
      onOpenAllInFolder: Jr,
      onRemove: _r,
      onRename: rs,
      onRenameFolder: gs,
      onReorder: Wr
    }), uq("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j",
      children: [uq("div", {
        ...{
          0: {
            className: "glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-78zum5 glass-dt5ytf"
          },
          1: {
            className: "glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-78zum5 glass-dt5ytf glass-12peec7"
          }
        }[!!(re && !be) << 0],
        "data-loaded": re && !be ? "" : void 0,
        ref: I,
        children: [ue && te && Py(ync, {
          findState: te.findState,
          onClose: Di,
          onFindNext: Xt,
          onFindPrevious: vn,
          onFocusChange: Te,
          onQueryChange: on,
          ref: Ai
        }), Py("div", {
          ...{
            0: {
              className: "glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1jns5f2 glass-1x8quxh"
            },
            2: {
              className: "glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1jns5f2 glass-1x8quxh glass-78zum5 glass-1q0g3np glass-1ua6jya"
            },
            1: {
              className: "glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1jns5f2 glass-1x8quxh glass-1s85apg"
            },
            3: {
              className: "glass-1n2onr6 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1jns5f2 glass-1x8quxh glass-1q0g3np glass-1ua6jya glass-1s85apg"
            }
          }[!!$e << 1 | !!be << 0],
          ref: T,
          children: $e && te && Py(l$C, {
            manager: te,
            reloadOnDeviceChange: Fe,
            toolbarHost: Re ? {
              kind: "header",
              slot: bl
            } : {
              kind: "floating"
            }
          })
        }), $s && Py(EHC, {
          onNavigate: Nn
        }), Ol && Py(XZv, {
          annotateChrome: Zs ? {
            hintRowSlot: nc
          } : void 0,
          annotationAnchorsRef: ct,
          hidden: !$,
          browserId: t,
          elementHoveredRef: ze,
          elementPickedRef: it,
          hasLoadError: be,
          isPageLoading: oe || Pe.isPickerInitializing,
          managerRef: P,
          phaseRef: hi,
          onExit: di,
          pageDocument: Pe,
          frameBox: $e ? te?.deviceFrameBox : void 0,
          rulerInset: Kn ? Yo : void 0,
          pageScale: qe,
          restoreSelectionRef: Ke,
          selectionResyncedRef: rt,
          selectionRestoredRef: nt,
          textEditRef: ht
        }), te && Kn && Py(MHC, {
          loadSnapEdges: Fi.loadSnapEdges,
          manager: te
        }), nn && en && Py("div", {
          ...{
            0: {
              className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-52sccv glass-jbqb8w glass-hds75k glass-4wkmsb glass-gdialr glass-12w9bfk glass-6ekqhr"
            },
            1: {
              className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-52sccv glass-hds75k glass-4wkmsb glass-gdialr glass-12w9bfk glass-6ekqhr glass-9sb9an"
            }
          }[!!fn << 0],
          "data-active": fn || void 0
        }), Py(eHC, {
          browserId: t,
          browserViewStore: d,
          isActive: $ && !pe,
          isLocked: mt,
          wrapperRef: I
        }), ae && Py("div", {
          className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1odjw0f glass-1krxdfg",
          children: uq("div", {
            className: "glass-78zum5 glass-dt5ytf glass-1cy8zhl glass-dpxx8g glass-ehausa glass-1gfrnbc glass-m6i5cn",
            children: [Py("div", {
              className: "glass-1j61zf2 glass-1wd3ewq glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
              children: "Certificate Error"
            }), Py("div", {
              className: "glass-11wthnw glass-1dbl2gt glass-19aaqeu glass-1dt7z5j glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-j0a0fe",
              children: "The certificate for this site is not trusted"
            }), uq("div", {
              className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-h8yej3 glass-19snzy6 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-gxpns3 glass-161eota glass-1ot9j5z glass-1s4tksr glass-kphxji glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-9f619",
              children: [uq("div", {
                className: "glass-78zum5 glass-ehausa glass-1wm8ruf glass-37zpob",
                children: [Py("span", {
                  className: "glass-1s688f glass-19aaqeu glass-18advcn glass-2lah0s",
                  children: "Error:"
                }), Py("span", {
                  className: "glass-19aaqeu glass-13faqbe glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
                  children: ae.error
                })]
              }), uq("div", {
                className: "glass-78zum5 glass-ehausa glass-1wm8ruf glass-37zpob",
                children: [Py("span", {
                  className: "glass-1s688f glass-19aaqeu glass-18advcn glass-2lah0s",
                  children: "Issuer:"
                }), Py("span", {
                  className: "glass-19aaqeu glass-13faqbe glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
                  children: ae.issuerName
                })]
              }), uq("div", {
                className: "glass-78zum5 glass-ehausa glass-1wm8ruf glass-37zpob",
                children: [Py("span", {
                  className: "glass-1s688f glass-19aaqeu glass-18advcn glass-2lah0s",
                  children: "Subject:"
                }), Py("span", {
                  className: "glass-19aaqeu glass-13faqbe glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
                  children: ae.subjectName
                })]
              }), uq("div", {
                className: "glass-78zum5 glass-ehausa glass-1wm8ruf glass-37zpob",
                children: [Py("span", {
                  className: "glass-1s688f glass-19aaqeu glass-18advcn glass-2lah0s",
                  children: "Valid:"
                }), uq("span", {
                  className: "glass-19aaqeu glass-13faqbe glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
                  children: [new Date(ae.validStart).toLocaleDateString(), " -", " ", new Date(ae.validExpiry).toLocaleDateString()]
                })]
              }), uq("div", {
                className: "glass-78zum5 glass-ehausa glass-1wm8ruf glass-37zpob",
                children: [Py("span", {
                  className: "glass-1s688f glass-19aaqeu glass-18advcn glass-2lah0s",
                  children: "Fingerprint:"
                }), Py("span", {
                  className: "glass-19aaqeu glass-13faqbe glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-y5h43f glass-1us6l5c",
                  children: ae.fingerprint
                })]
              })]
            }), Py("div", {
              className: "glass-78zum5 glass-1cy8zhl glass-ehausa glass-oyc9vk glass-1jkygx glass-2lprc glass-1o7kk3e glass-1x419k1 glass-h8yej3 glass-1lrr738 glass-1oyuvcc glass-9yyyzy glass-1yhfpom glass-os2pel glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-1wm8ruf glass-1evy7pa glass-19aaqeu glass-9f619",
              children: Py("span", {
                children: "Only trust certificates from sources you recognize. Accepting untrusted certificates can compromise your security."
              })
            }), uq("div", {
              className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-h8yej3 glass-1x419k1",
              children: [uq("label", {
                className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-11wthnw glass-19aaqeu glass-1ypdohk glass-87ps6o",
                children: [Py(X3, {
                  "aria-label": "Remember for this workspace",
                  checked: tt,
                  disabled: He,
                  onCheckedChange: es,
                  size: "sm"
                }), Py("span", {
                  children: "Remember for this workspace"
                })]
              }), uq("div", {
                className: "glass-78zum5 glass-ehausa glass-13a6bvl",
                children: [Py("button", {
                  className: "glass-uve7l6 glass-10cfkro glass-1rgtt3y glass-193t4r6 glass-1rlb8dw glass-tg4lcy glass-10zfh2d glass-ipogy4 glass-11wthnw glass-jb2p0i glass-k50ysn glass-1ypdohk glass-1s07b3s glass-npjden glass-1vaoic9 glass-f1rc6 glass-1aiz5cx glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1t137rt glass-1hc1fzr glass-ijokvz glass-jbqb8w glass-yoeeix glass-1wd3ewq glass-2kampu glass-hnkhp4 glass-1jfuf7k glass-1l09f48",
                  disabled: He,
                  onClick: ml,
                  type: "button",
                  children: "Reject"
                }), Py("button", {
                  className: "glass-uve7l6 glass-10cfkro glass-1rgtt3y glass-193t4r6 glass-1rlb8dw glass-tg4lcy glass-10zfh2d glass-ipogy4 glass-11wthnw glass-jb2p0i glass-k50ysn glass-1ypdohk glass-1s07b3s glass-npjden glass-1vaoic9 glass-f1rc6 glass-1aiz5cx glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1v8p93f glass-he5wa1 glass-16stqrj glass-1g4hjc glass-1t137rt glass-1hc1fzr glass-ijokvz glass-144x4tx glass-1ismnhm glass-1dhvxgz",
                  disabled: He,
                  onClick: mo,
                  type: "button",
                  children: He ? "Processing..." : "Trust Certificate"
                })]
              })]
            })]
          })
        }), !ae && le && Py(Y$C, {
          displayedLocalPort: ge,
          loadError: le,
          loadErrorDetails: ce,
          onAskAgent: Cr,
          onCopyDetails: Bs,
          onReload: Pa,
          onShowErrorDetailsChange: Si,
          showErrorDetails: xe,
          url: re
        })]
      }), yl]
    }), Py(GrC, {
      active: Zs
    })]
  });
}