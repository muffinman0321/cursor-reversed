function yYC({
  fileTreeLoadState: t,
  query: e,
  snapshot: n,
  options: i,
  includePattern: r = "",
  excludePattern: s = "",
  activeFilePath: o,
  commandBridgeAgentId: a,
  activeSelection: l,
  isActive: c,
  focusVersion: u,
  onOptionsChange: d,
  onQueryChange: h,
  onSearchSubmit: p,
  onShowPreviousSearchQuery: f,
  onShowNextSearchQuery: g,
  onIncludePatternChange: _,
  onExcludePatternChange: b,
  onSearchAllFiles: y,
  onSelectMatch: S,
  onClearResults: k,
  onInputElementChange: w,
  replaceValue: T = "",
  onReplaceValueChange: I,
  preserveCase: A = !1,
  onPreserveCaseChange: P,
  onReplace: M,
  collapsedFiles: N,
  onCollapsedFilesChange: O,
  dismissedFiles: U,
  onDismissedFilesChange: j,
  dismissedMatches: $,
  onDismissedMatchesChange: H,
  isReplaceExpanded: W,
  onReplaceExpandedChange: z
}) {
  const K = m3e.rowHeightPx,
    G = K + ZHt,
    Y = Qe(fC),
    Q = dBs(null),
    X = dBs(null),
    [ee, te] = gnn(!1),
    ie = dBs(void 0),
    [re, se] = gnn(void 0),
    [oe, le] = gnn(!1),
    ce = W ?? oe,
    ae = Zx(mi => {
      z ? z(mi) : le(mi);
    }, [z]),
    [de, ue] = gnn(!1),
    {
      collapsedFiles: pe,
      setCollapsedFiles: me,
      dismissedFiles: fe,
      setDismissedFiles: be,
      dismissedMatches: ge,
      setDismissedMatches: _e
    } = aYC({
      query: e,
      options: i,
      controlledCollapsedFiles: N,
      onCollapsedFilesChange: O,
      controlledDismissedFiles: U,
      onDismissedFilesChange: j,
      controlledDismissedMatches: $,
      onDismissedMatchesChange: H
    }),
    Ee = !!M && !!I;
  uBs(() => {
    if (u === 0) return;
    const mi = new Pt();
    return H1(() => {
      H1(() => {
        try {
          Q.current?.focus(), Q.current?.select();
        } finally {
          mi.dispose();
        }
      }, mi);
    }, mi), () => {
      mi.dispose();
    };
  }, [u]), uBs(() => {
    const mi = Q.current?.closest('[data-component="file-tab-sidebar"]');
    if (!mi) {
      te(!1);
      return;
    }
    const _r = () => te(!0),
      rs = () => te(!1);
    return te(mi.matches(":hover")), mi.addEventListener("pointerenter", _r), mi.addEventListener("pointerleave", rs), () => {
      mi.removeEventListener("pointerenter", _r), mi.removeEventListener("pointerleave", rs);
    };
  }, []);
  const ye = e.length > 0;
  E1_(() => {
    !ye && Q.current && (Q.current.scrollLeft = 0);
  }, [ye]);
  const Te = ye && n.status !== "idle",
    Ce = C1_(n, e, i),
    De = bht(() => dYC({
      results: n.results,
      dismissedFiles: fe,
      dismissedMatches: ge
    }), [fe, ge, n.results]),
    Re = De.length,
    Me = bht(() => De.reduce((mi, _r) => mi + _r.matches.length, 0), [De]),
    Fe = De.length > 0,
    we = ye && t.status === "loading" && !Fe,
    $e = n.wasIndexed,
    Le = n.status === "searching",
    qe = bht(() => De.length === 0 ? !1 : De.every(mi => pe[mi.uriString] ?? !1), [pe, De]),
    Ue = bht(() => Xx0(De.map(mi => mi.rawFileResult)), [De]),
    Pe = bht(() => {
      const mi = [];
      let _r;
      for (let rs = 0; rs < De.length; rs++) {
        const As = De[rs],
          Wr = Ue ? vYC(As.rawFileResult) : void 0;
        if (Wr && Wr.key !== _r && mi.push({
          type: "workspace",
          workspace: Wr
        }), _r = Wr?.key, mi.push({
          type: "file",
          fileResultIndex: rs,
          fileResult: As
        }), !(pe[As.uriString] ?? !1)) for (let Ji = 0; Ji < As.matches.length; Ji++) mi.push({
          type: "match",
          fileResultIndex: rs,
          matchIndex: Ji,
          matchResult: As.matches[Ji],
          fileResult: As
        });
      }
      return mi;
    }, [De, Ue, pe]),
    Oe = bht(() => De.flatMap(mi => mi.matches.map(_r => ({
      fileResult: mi,
      matchResult: _r
    }))), [De]),
    [Je, it] = gnn(0),
    [rt, Ke] = gnn(0),
    [nt, ze] = gnn(0),
    ct = dBs(null),
    ht = Zx(mi => {
      ct.current = mi;
    }, []),
    xe = Zx(mi => {
      it(mi.currentTarget.scrollTop);
    }, []);
  E1_(() => {
    const mi = ct.current;
    if (!mi) {
      it(0), Ke(0), ze(0);
      return;
    }
    const _r = () => {
      Ke(mi.clientHeight), ze(mi.offsetWidth - mi.clientWidth);
    };
    _r();
    const rs = new ResizeObserver(_r);
    return rs.observe(mi), () => rs.disconnect();
  }, []);
  const lt = Zx(mi => {
      const _r = ct.current;
      if (!mi || !_r) return;
      const rs = ({
          deltaY: Or,
          deltaX: go
        }) => {
          const $s = _r.scrollHeight - _r.clientHeight;
          if ($s <= 0 || Or === 0) return !1;
          const ha = _r.scrollTop,
            Jo = ha <= 0 && Or < 0,
            Ol = ha >= $s - .5 && Or > 0;
          return Jo || Ol ? !1 : (_r.scrollBy({
            top: Or,
            left: go
          }), !0);
        },
        As = Or => {
          switch (Or.deltaMode) {
            case WheelEvent.DOM_DELTA_LINE:
              return G;
            case WheelEvent.DOM_DELTA_PAGE:
              return _r.clientHeight;
            default:
              return 1;
          }
        },
        Wr = Or => {
          const go = As(Or);
          rs({
            deltaY: Or.deltaY * go,
            deltaX: Or.deltaX * go
          }) && Or.preventDefault();
        },
        Ji = 8;
      let gs = null,
        zs = null,
        Jr = !1;
      const mo = Or => {
          gs = Or.touches[0]?.clientY ?? null, zs = gs, Jr = !1;
        },
        ml = Or => {
          const go = Or.touches[0]?.clientY;
          if (gs === null || zs === null || go === void 0 || !Jr && Math.abs(go - gs) < Ji) return;
          Jr = !0;
          const $s = zs - go;
          zs = go, rs({
            deltaY: $s,
            deltaX: 0
          }) && Or.preventDefault();
        },
        Pa = () => {
          gs = null, zs = null, Jr = !1;
        };
      return mi.addEventListener("wheel", Wr, {
        passive: !1
      }), mi.addEventListener("touchstart", mo, {
        passive: !0
      }), mi.addEventListener("touchmove", ml, {
        passive: !1
      }), mi.addEventListener("touchend", Pa, {
        passive: !0
      }), () => {
        mi.removeEventListener("wheel", Wr), mi.removeEventListener("touchstart", mo), mi.removeEventListener("touchmove", ml), mi.removeEventListener("touchend", Pa);
      };
    }, [G]),
    {
      startIndex: He,
      endIndex: Ne,
      totalHeight: tt
    } = fYC({
      rowCount: Pe.length,
      scrollTop: Je,
      viewportHeight: rt,
      rowPitch: G
    }),
    ot = gYC({
      rows: Pe,
      scrollTop: Je,
      rowHeightPx: K,
      rowPitch: G
    }),
    gt = mYC({
      stickyRowTop: ot?.top,
      scrollTop: Je,
      viewportHeight: rt,
      totalHeight: tt,
      rowHeightPx: K
    }),
    pt = bht(() => {
      const mi = Me === 1 ? "result" : "results",
        _r = Re === 1 ? "file" : "files",
        rs = n.limitHit ? "+" : "",
        As = Me.toLocaleString(),
        Wr = Re.toLocaleString();
      return `${As}${rs} ${mi} in ${Wr}${$e ? " indexed" : ""} ${_r}`;
    }, [Re, $e, Me, n.limitHit]),
    mt = Zx(() => {
      d({
        ...i,
        isCaseSensitive: !i.isCaseSensitive
      });
    }, [d, i]),
    bt = Zx(() => {
      d({
        ...i,
        isWholeWord: !i.isWholeWord
      });
    }, [d, i]),
    It = Zx(() => {
      d({
        ...i,
        isRegExp: !i.isRegExp
      });
    }, [d, i]),
    Et = Zx(() => {
      P?.(!A);
    }, [P, A]),
    Tt = Op("toggleSearchCaseSensitive"),
    Gt = Op("toggleSearchWholeWord"),
    jt = Op("toggleSearchRegex"),
    Ft = Op("toggleSearchPreserveCase"),
    Wt = Zx(mi => {
      be({
        ...fe,
        [mi]: !0
      });
    }, [fe, be]),
    nn = Zx(mi => {
      _e({
        ...ge,
        [mi]: !0
      });
    }, [ge, _e]),
    tn = Zx(() => {
      me({}), be({}), _e({}), k();
    }, [k, me, be, _e]),
    gn = Zx(() => {
      const mi = !qe,
        _r = {
          ...pe
        };
      for (const rs of De) _r[rs.uriString] = mi;
      me(_r);
    }, [qe, pe, me, De]),
    Tn = Zx(mi => {
      h(mi.target.value);
    }, [h]),
    In = re?.revision === n.revision ? re.id : void 0,
    en = bht(() => {
      if (!(!o || !l)) return Oe.find(mi => {
        const _r = mi.matchResult.match;
        return o === mi.fileResult.rawFileResult.uriString && l.startLineNumber === _r.lineNumber && l.startColumn === _r.startColumn;
      })?.matchResult.id;
    }, [o, l, Oe]),
    wn = bht(() => In !== void 0 && Oe.some(mi => mi.matchResult.id === In) ? In : en, [en, Oe, In]),
    fn = Zx(mi => {
      const _r = ct.current;
      if (!_r) return;
      const rs = Pe.findIndex(mo => mo.type === "match" && mo.matchResult.id === mi);
      if (rs === -1) return;
      const As = rs * G,
        Wr = As + K,
        Ji = _r.scrollTop,
        gs = Ji + _r.clientHeight,
        zs = Ji + G;
      let Jr;
      As < zs ? Jr = Math.max(0, As - G) : Wr > gs && (Jr = Wr - _r.clientHeight), Jr !== void 0 && (_r.scrollTop = Jr, it(Jr));
    }, [Pe, K, G]),
    xn = Zx((mi, _r) => {
      const rs = {
        id: mi.matchResult.id,
        revision: n.revision
      };
      ie.current = rs, se(rs), fn(mi.matchResult.id), S(mi.fileResult.rawFileResult, mi.matchResult.match, _r);
    }, [S, fn, n.revision]),
    di = Zx(mi => {
      if (Oe.length === 0) return;
      const _r = Oe.findIndex(zs => {
          const Jr = zs.matchResult.match;
          return o === zs.fileResult.rawFileResult.uriString && l?.startLineNumber === Jr.lineNumber && l?.startColumn === Jr.startColumn;
        }),
        rs = ie.current?.revision === n.revision ? ie.current : void 0,
        As = rs === void 0 ? -1 : Oe.findIndex(zs => zs.matchResult.id === rs.id),
        Wr = As === -1 ? _r : As,
        Ji = Wr === -1 ? mi === 1 ? 0 : Oe.length - 1 : (Wr + mi + Oe.length) % Oe.length,
        gs = Oe[Ji];
      xn(gs);
    }, [o, l, Oe, xn, n.revision]);
  du("workspaceSearchNextResultRequested", () => {
    di(1);
  }, {
    agentId: a,
    enabled: c && Me > 0
  }), du("workspaceSearchPreviousResultRequested", () => {
    di(-1);
  }, {
    agentId: a,
    enabled: c && Me > 0
  }), du("workspaceSearchToggleCaseSensitiveRequested", mt, {
    agentId: a,
    enabled: c
  }), du("workspaceSearchToggleWholeWordRequested", bt, {
    agentId: a,
    enabled: c
  }), du("workspaceSearchToggleRegexRequested", It, {
    agentId: a,
    enabled: c
  }), du("workspaceSearchTogglePreserveCaseRequested", Et, {
    agentId: a,
    enabled: c && Ee
  }), uBs(() => (c ? Y.setContext(N9e.key, !0) : (Y.deleteContext(N9e.key), Y.deleteContext(KXt.key)), c && Fe ? Y.setContext(yI.HasSearchResults.key, !0) : Y.deleteContext(yI.HasSearchResults.key), () => {
    Y.deleteContext(N9e.key), Y.deleteContext(yI.HasSearchResults.key);
  }), [Fe, c, Y]);
  const Vn = Zx(mi => {
      if (mi.key === "Escape") return;
      const _r = vr ? mi.metaKey : mi.ctrlKey,
        rs = mi.key.toLowerCase();
      if (_r && rs === "g") {
        mi.preventDefault(), mi.stopPropagation(), di(mi.shiftKey ? -1 : 1);
        return;
      }
      if (mi.key === "ArrowUp") {
        const As = mi.currentTarget,
          Wr = (As.value.includes(`
`) || As.clientHeight > Ykc) && As.selectionStart > 0;
        mi.stopPropagation(), Wr || (mi.preventDefault(), f?.());
        return;
      }
      if (mi.key === "ArrowDown") {
        const As = mi.currentTarget,
          Wr = (As.value.includes(`
`) || As.clientHeight > Ykc) && As.selectionEnd < As.value.length;
        mi.stopPropagation(), Wr || (mi.preventDefault(), g?.());
        return;
      }
      if (mi.key === "Enter" && !mi.shiftKey) {
        mi.preventDefault(), mi.stopPropagation(), p?.();
        return;
      }
      mi.stopPropagation();
    }, [di, p, g, f]),
    Ti = Zx(() => {
      Y.setContext(KXt.key, !0);
    }, [Y]),
    hi = Zx(() => {
      Y.deleteContext(KXt.key);
    }, [Y]),
    Ai = Zx(() => {
      Y.setContext(MX.key, !0), Ti();
    }, [Ti, Y]),
    Ci = Zx(() => {
      Y.deleteContext(MX.key), hi();
    }, [hi, Y]);
  uBs(() => () => {
    Y.deleteContext(MX.key), Y.deleteContext(KXt.key);
  }, [Y]);
  const un = Zx(mi => {
      mi.key !== "Escape" && (mi.key === "Enter" && !mi.shiftKey && mi.preventDefault(), mi.stopPropagation());
    }, []),
    Ln = Zx(mi => {
      I?.(mi.target.value);
    }, [I]),
    Jn = Zx(mi => {
      _?.(mi.target.value);
    }, [_]),
    Pi = Zx(mi => {
      b?.(mi.target.value);
    }, [b]),
    Mi = Zx(async () => {
      if (de || !Ce) return;
      const mi = [];
      for (const _r of De) for (const rs of _r.matches) mi.push({
        fileTarget: {
          uri: _r.rawFileResult.uri,
          uriString: _r.uriString
        },
        match: rs.match
      });
      if (mi.length !== 0) {
        ue(!0);
        try {
          await M?.(mi);
        } finally {
          ue(!1);
        }
      }
    }, [Ce, de, M, De]),
    $n = Zx(mi => {
      if (mi.key !== "Escape") {
        if (mi.key === "Enter" && !mi.shiftKey) {
          mi.preventDefault(), Mi();
          return;
        }
        mi.stopPropagation();
      }
    }, [Mi]),
    Nn = Zx(() => {
      ae(!ce);
    }, [ce, ae]),
    Gn = Zx(mi => {
      mi.preventDefault(), Mi();
    }, [Mi]),
    Ei = Zx(async mi => {
      mi.preventDefault(), mi.stopPropagation();
      const _r = mi.currentTarget.dataset.uriString;
      if (!_r || de || !Ce) return;
      const rs = De.find(Wr => Wr.uriString === _r);
      if (!rs) return;
      const As = rs.matches.map(Wr => ({
        fileTarget: {
          uri: rs.rawFileResult.uri,
          uriString: rs.uriString
        },
        match: Wr.match
      }));
      ue(!0);
      try {
        await M?.(As);
      } finally {
        ue(!1);
      }
    }, [Ce, de, M, De]),
    Pn = Zx(async mi => {
      mi.preventDefault(), mi.stopPropagation();
      const _r = Number(mi.currentTarget.dataset.fileResultIndex),
        rs = Number(mi.currentTarget.dataset.matchIndex);
      if (!Number.isInteger(_r) || !Number.isInteger(rs) || de || !Ce) return;
      const As = De[_r],
        Wr = As?.matches[rs];
      if (!As || !Wr) return;
      const Ji = {
        fileTarget: {
          uri: As.rawFileResult.uri,
          uriString: As.uriString
        },
        match: Wr.match
      };
      ue(!0);
      try {
        await M?.([Ji]);
      } finally {
        ue(!1);
      }
    }, [Ce, de, M, De]),
    An = Zx(mi => {
      Q.current = mi, w?.(mi);
    }, [w]),
    zn = Zx(mi => {
      mi.preventDefault();
    }, []),
    kn = Zx(mi => {
      const _r = mi.currentTarget.dataset.uriString;
      _r && me(Qx0({
        results: De.map(rs => rs.rawFileResult),
        collapsedFiles: pe,
        uriString: _r,
        altKey: mi.altKey,
        scopeAltKeyToWorkspace: Ue
      }));
    }, [pe, me, Ue, De]),
    Di = Zx(mi => {
      const _r = mi.currentTarget.dataset.uriString;
      _r && Wt(_r);
    }, [Wt]),
    on = Zx(mi => {
      const _r = mi.currentTarget.dataset.matchId;
      _r && nn(_r);
    }, [nn]),
    Xt = Zx(mi => {
      const _r = Number(mi.currentTarget.dataset.fileResultIndex),
        rs = Number(mi.currentTarget.dataset.matchIndex);
      if (!Number.isInteger(_r) || !Number.isInteger(rs)) return;
      const As = De[_r]?.rawFileResult,
        Wr = De[_r]?.matches[rs];
      !As || !Wr || xn({
        fileResult: De[_r],
        matchResult: Wr
      }, mi);
    }, [xn, De]),
    vn = _K("div", {
      ...{
        0: {
          className: "glass-10l6tqk glass-530zx2 glass-13vifvy glass-170hpbr glass-78zum5 glass-6s0dn4 glass-12mrbbr glass-1vjfegm glass-g01cxk glass-uup7xi glass-47corl glass-w1somc glass-19991ni glass-1g2r6go glass-wji4o3"
        },
        1: {
          className: "glass-10l6tqk glass-530zx2 glass-13vifvy glass-170hpbr glass-78zum5 glass-6s0dn4 glass-12mrbbr glass-1vjfegm glass-19991ni glass-1g2r6go glass-wji4o3 glass-1hc1fzr glass-67bb7w"
        }
      }[!!ee << 0],
      children: [mf(Cs, {
        content: mf(to, {
          shortcut: Tt,
          title: "Match Case"
        }),
        placement: "bottom",
        children: mf(D_e, {
          "aria-label": "Match Case",
          icon: "text-aa",
          onPressedChange: mt,
          onMouseDown: zn,
          pressed: i.isCaseSensitive,
          size: "sm",
          tabIndex: -1,
          title: "Match Case"
        })
      }), mf(Cs, {
        content: mf(to, {
          shortcut: Gt,
          title: "Match Whole Word"
        }),
        placement: "bottom",
        children: mf(D_e, {
          "aria-label": "Match Whole Word",
          icon: "whole-word",
          onPressedChange: bt,
          onMouseDown: zn,
          pressed: i.isWholeWord,
          size: "sm",
          tabIndex: -1,
          title: "Match Whole Word"
        })
      }), mf(Cs, {
        content: mf(to, {
          shortcut: jt,
          title: "Use Regular Expression"
        }),
        placement: "bottom",
        children: mf(D_e, {
          "aria-label": "Use Regular Expression",
          icon: "regex",
          onPressedChange: It,
          onMouseDown: zn,
          pressed: i.isRegExp,
          size: "sm",
          tabIndex: -1,
          title: "Use Regular Expression"
        })
      })]
    }),
    Hn = mf("div", {
      className: "glass-13ly8rp glass-654qe9 glass-1xlntvz glass-1dhosb5 glass-2lah0s glass-5kshz9 glass-oeu1a8 glass-122e8wt glass-a7hkaz glass-m41qua glass-1fnjh5v glass-13rt8lx",
      children: mf("div", {
        className: "glass-78zum5 glass-1cy8zhl glass-137clkk",
        children: _K("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli",
          children: [_K("div", {
            className: "glass-78zum5 glass-1cy8zhl glass-ehausa",
            children: [_K("div", {
              "data-has-content": e.length > 0 ? "true" : void 0,
              ...{
                0: {
                  className: "glass--default-marker glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1n2onr6 glass-q1075t glass-qhzcol"
                },
                1: {
                  className: "glass--default-marker glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1n2onr6 glass-1ujkluf"
                }
              }[!!ee << 0],
              children: [_K(Fu.Root, {
                layout: "textarea",
                rootStyle: [Eee.inputRoot],
                size: "lg",
                variant: "elevated",
                children: [mf(Fu.Icon, {
                  addonStyle: Eee.inputAddon,
                  capTrim: !0,
                  name: "search",
                  rootStyle: Eee.searchInputIcon
                }), mf(Fu.Textarea, {
                  "aria-label": "Search",
                  maxRows: 5,
                  rootStyle: [Eee.inputTextarea, Eee.searchTextarea],
                  "data-workspace-search-field": "",
                  onChange: Tn,
                  onBlur: Ci,
                  onFocus: Ai,
                  onKeyDown: Vn,
                  placeholder: "Search",
                  ref: An,
                  rows: 1,
                  spellCheck: !1,
                  value: e
                })]
              }), vn]
            }), Ee && mf("div", {
              className: "glass-2lah0s glass-f3ru19 glass-550vz6 glass-170hpbr glass-78zum5 glass-6s0dn4 glass-l56j7k",
              children: mf(Cs, {
                content: mf(to, {
                  title: "More search options"
                }),
                placement: "bottom",
                children: mf(co, {
                  "aria-expanded": ce,
                  "aria-label": "More search options",
                  icon: "settings",
                  onClick: Nn,
                  onMouseDown: zn,
                  size: "sm",
                  tabIndex: -1
                })
              })
            })]
          }), mf(Qrt, {
            "aria-hidden": !ce,
            collapsed: !ce,
            inert: ce ? void 0 : !0,
            children: _K("div", {
              className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-f6zju3",
              children: [Ee && _K("div", {
                className: "glass-78zum5 glass-1cy8zhl glass-ehausa",
                children: [_K("div", {
                  className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1n2onr6",
                  children: [mf(Fu.Root, {
                    layout: "textarea",
                    rootStyle: [Eee.inputRoot, Eee.replaceInputRoot],
                    size: "lg",
                    variant: "elevated",
                    children: mf(Fu.Textarea, {
                      "aria-label": "Replace",
                      autoResize: !0,
                      "data-workspace-search-field": "",
                      maxRows: 5,
                      onBlur: Ci,
                      onChange: Ln,
                      onFocus: Ai,
                      onKeyDown: $n,
                      placeholder: "Replace",
                      ref: X,
                      rootStyle: [Eee.inputTextarea, Eee.replaceTextarea],
                      rows: 1,
                      spellCheck: !1,
                      value: T
                    })
                  }), mf("div", {
                    className: "glass-10l6tqk glass-530zx2 glass-13vifvy glass-170hpbr glass-78zum5 glass-6s0dn4 glass-1vjfegm",
                    children: mf(Cs, {
                      content: mf(to, {
                        shortcut: Ft,
                        title: "Preserve Case"
                      }),
                      placement: "bottom",
                      children: mf(D_e, {
                        "aria-label": "Preserve Case",
                        icon: "text-ab",
                        onPressedChange: Et,
                        onMouseDown: zn,
                        pressed: A,
                        size: "sm",
                        tabIndex: -1,
                        title: "Preserve Case"
                      })
                    })
                  })]
                }), mf("div", {
                  className: "glass-2lah0s glass-f3ru19 glass-550vz6 glass-170hpbr glass-78zum5 glass-6s0dn4 glass-l56j7k",
                  children: mf(Cs, {
                    content: mf(to, {
                      title: "Replace all"
                    }),
                    placement: "bottom",
                    children: mf(co, {
                      "aria-label": "Replace all",
                      disabled: de || !Ce || Me === 0,
                      icon: "arrows-ccw-angular",
                      onClick: Gn,
                      onMouseDown: zn,
                      size: "sm",
                      tabIndex: -1,
                      title: "Replace all"
                    })
                  })
                })]
              }), mf("div", {
                className: "glass-78zum5 glass-1cy8zhl glass-ehausa",
                children: mf(Fu.Root, {
                  layout: "textarea",
                  rootStyle: [Eee.inputRoot],
                  size: "lg",
                  variant: "elevated",
                  children: mf(Fu.Textarea, {
                    "aria-label": "Files to include",
                    autoResize: !0,
                    "data-workspace-search-field": "",
                    focusedPlaceholder: "Files to include (e.g. *.ts, src/**/*.py)",
                    maxRows: 3,
                    onBlur: hi,
                    onChange: Jn,
                    onFocus: Ti,
                    onKeyDown: un,
                    placeholder: "Files to include",
                    rootStyle: [Eee.inputTextarea],
                    rows: 1,
                    spellCheck: !1,
                    value: r
                  })
                })
              }), mf("div", {
                className: "glass-78zum5 glass-1cy8zhl glass-ehausa",
                children: mf(Fu.Root, {
                  layout: "textarea",
                  rootStyle: [Eee.inputRoot],
                  size: "lg",
                  variant: "elevated",
                  children: mf(Fu.Textarea, {
                    "aria-label": "Files to exclude",
                    autoResize: !0,
                    "data-workspace-search-field": "",
                    focusedPlaceholder: "Files to exclude (e.g. *.test.ts, dist/**)",
                    maxRows: 3,
                    onBlur: hi,
                    onChange: Pi,
                    onFocus: Ti,
                    onKeyDown: un,
                    placeholder: "Files to exclude",
                    rootStyle: [Eee.inputTextarea],
                    rows: 1,
                    spellCheck: !1,
                    value: s
                  })
                })
              })]
            })
          })]
        })
      })
    }),
    Rn = (mi, _r, rs) => {
      const {
          fileResult: As
        } = mi,
        Wr = pe[As.uriString] ?? !1,
        Ji = As.rawFileResult.rootRelativePath ?? As.displayPath,
        gs = Ue ? Ji : As.displayPath,
        {
          fileName: zs,
          directoryPath: Jr
        } = x1_(gs);
      return I1_("div", {
        "aria-hidden": rs || void 0,
        className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-137clkk glass-euugli glass-h8yej3 glass-1e1y6u3 glass-akmy3e glass-1n2onr6",
        inert: rs || void 0,
        key: _r
      }, _K("button", {
        className: pi("ui-file-tree-entry", "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1gq4xhb glass-uxw1ft glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1rea2x4 glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1gnnqk1 glass-jbqb8w glass-wl5op0 glass-jb2p0i glass-4gjf66 glass-19aaqeu glass-dpxx8g glass-1xpa7k glass-jdk8rc glass-11wthnw glass-1evy7pa glass-13b0p5u"),
        "data-uri-string": As.uriString,
        onClick: kn,
        type: "button",
        children: [mf("span", {
          className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1c4vz4f glass-2lah0s glass-fbp3lg glass-16bvwqk glass-cbmsab glass-2kwetn glass-1a6rlst glass-9f619",
          children: mf($t, {
            name: Wr ? "chevron-right" : "chevron-down",
            rootStyle: Eee.treeChevronIcon,
            size: "sm"
          })
        }), mf("span", {
          className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1c4vz4f glass-2lah0s glass-1cb4aou glass-1pwdyn5 glass-80aoqz glass-696ml0 glass-1vatr1o glass-6ikm8r glass-10wlt62 glass-9f619",
          children: mf(I4, {
            name: gs
          })
        }), _K("span", {
          className: "glass-78zum5 glass-1pha0wt glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-11twubx glass-euugli glass-b3r6kr",
          title: As.displayPath,
          children: [mf("span", {
            className: "glass-2lah0s",
            children: zs
          }), Jr && mf("span", {
            className: "glass-euugli glass-b3r6kr glass-lyipyv glass-4b2ntj",
            title: Jr,
            children: Jr
          })]
        }), mf("span", {
          className: pi("ui-file-tree-entry__status-badge", "glass-4b2ntj glass-8x9d4c glass-l010v5 glass-2lah0s glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-16xo4sp glass-mix8c7 glass-exx8yu glass-g31tg3 glass-18d9i69 glass-43mhey glass-1i4c3av glass-flfp0o glass-y5h43f glass-ss6m8b glass-1hmt5e"),
          children: As.matches.length
        })]
      }), Ee && ce && mf(Cs, {
        content: mf(to, {
          title: "Replace all in file"
        }),
        placement: "left",
        children: mf("button", {
          "aria-label": `Replace all in ${zs}`,
          className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-jyslct glass-w4jnvo glass-1qx5ct2 glass-c342km glass-ng3xce glass-1r7ld26 glass-1e1y6u3 glass-1gnnqk1 glass-jbqb8w glass-qjnua1 glass-1lbmi28 glass-wtkblp glass-1ypdohk glass-2lah0s glass-g01cxk glass-1qk8v7k glass-47corl glass-1nkzq7e glass-10l6tqk glass-wa60dl glass-1cb1t30 glass-1vjfegm glass-1iz8dpf",
          "data-uri-string": As.uriString,
          disabled: de || !Ce,
          onClick: Ei,
          onMouseDown: zn,
          title: "Replace all in file",
          type: "button",
          children: mf($t, {
            name: "arrows-ccw-angular",
            size: "lg"
          })
        })
      }), mf(Cs, {
        content: mf(to, {
          title: "Dismiss"
        }),
        placement: "left",
        children: mf("button", {
          "aria-label": `Dismiss results for ${zs}`,
          className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-jyslct glass-w4jnvo glass-1qx5ct2 glass-c342km glass-ng3xce glass-1r7ld26 glass-1e1y6u3 glass-1gnnqk1 glass-jbqb8w glass-qjnua1 glass-1lbmi28 glass-wtkblp glass-1ypdohk glass-2lah0s glass-g01cxk glass-1qk8v7k glass-47corl glass-1nkzq7e glass-10l6tqk glass-wa60dl glass-1cb1t30 glass-1vjfegm glass-1s7ff4b",
          "data-uri-string": As.uriString,
          onClick: Di,
          title: "Dismiss",
          type: "button",
          children: mf($t, {
            name: "close",
            size: "lg"
          })
        })
      }));
    },
    Bn = ot ? Math.max(0, -ot.top) : 0,
    Hi = Bn > 0 ? `linear-gradient(to bottom, transparent ${Bn}px, black ${Bn + 8}px)` : void 0,
    vi = ot ? mf("div", {
      "data-workspace-search-sticky-row": "",
      style: {
        transform: `translateY(${ot.top}px)`,
        clipPath: Bn > 0 ? `inset(${Bn}px 0 0 0)` : void 0,
        maskImage: Hi,
        WebkitMaskImage: Hi
      },
      className: "glass-67bb7w",
      children: Rn(ot.row, `sticky:${ot.row.fileResult.uriString}`, !1)
    }) : null,
    nr = {
      0: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1odjw0f glass-493x5y glass-g31tg3 glass-cnij5n glass-43mhey"
      },
      1: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1odjw0f glass-g31tg3 glass-43mhey glass-exx8yu glass-18d9i69"
      }
    }[!Fe << 0],
    $i = {
      className: "glass-10l6tqk glass-np7j22 glass-6qt6f glass-1a5n5f2 glass-htitgo glass-qtp20y glass-47corl"
    };
  return _K("div", {
    "data-component": "file-tab-search-panel",
    ...Ma(Eee.panel, Eee.rowHeight(K), Eee.rowGap(ZHt)),
    children: [Hn, mf("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
      children: we ? mf(tBs, {}) : _K(Vkc, {
        children: [ye && _K("div", {
          className: "glass-78zum5 glass-1cy8zhl glass-11twubx glass-uve7l6 glass-654qe9 glass-1rgtt3y glass-1dhosb5",
          children: [_K("div", {
            className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-isnujt glass-1a02dak glass-6s0dn4 glass-1fc57z9 glass-xs79tx glass-1g0i0kx glass-1hfvos5",
            children: [Le && mf("span", {
              className: "glass-11wthnw glass-15bjb6t glass-20ajya glass-19aaqeu glass-eaf4i8 glass-13faqbe",
              children: "Searching..."
            }), n.status === "error" && mf("span", {
              className: "glass-11wthnw glass-15bjb6t glass-20ajya glass-eaf4i8 glass-13faqbe glass-13v7rt4",
              children: n.errorMessage ?? "Search failed"
            }), n.status === "done" && !Fe && $e && _K(Vkc, {
              children: [mf("span", {
                className: "glass-11wthnw glass-15bjb6t glass-20ajya glass-19aaqeu glass-eaf4i8 glass-13faqbe",
                children: "No indexed results found - "
              }), mf("button", {
                className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-jbqb8w glass-1717udv glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1qlqyl8 glass-15bjb6t glass-4gjf66 glass-xtbdk3 glass-1ypdohk glass-1sur9pj",
                onClick: y,
                type: "button",
                children: "Search again in all files"
              })]
            }), n.status === "done" && !Fe && !$e && mf("span", {
              className: "glass-11wthnw glass-15bjb6t glass-20ajya glass-19aaqeu glass-eaf4i8 glass-13faqbe",
              children: "No results found"
            }), n.status === "done" && Fe && _K(Vkc, {
              children: [mf("span", {
                className: "glass-11wthnw glass-15bjb6t glass-20ajya glass-19aaqeu glass-eaf4i8 glass-13faqbe",
                children: pt
              }), $e && _K("span", {
                className: "glass-3nfvp2 glass-6s0dn4 glass-1a02dak glass-xs79tx glass-1g0i0kx",
                children: [mf("span", {
                  className: "glass-11wthnw glass-15bjb6t glass-20ajya glass-19aaqeu glass-eaf4i8 glass-13faqbe",
                  children: "("
                }), mf("button", {
                  className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-jbqb8w glass-1717udv glass-1ghz6dp glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1qlqyl8 glass-15bjb6t glass-4gjf66 glass-xtbdk3 glass-1ypdohk glass-1sur9pj",
                  onClick: y,
                  type: "button",
                  children: "search all"
                }), mf("span", {
                  className: "glass-11wthnw glass-15bjb6t glass-20ajya glass-19aaqeu glass-eaf4i8 glass-13faqbe",
                  children: ")"
                })]
              })]
            })]
          }), Te && _K("div", {
            className: "glass-78zum5 glass-isnujt glass-6s0dn4 glass-12mrbbr glass-2lah0s glass-8x9d4c glass-15e12jq",
            children: [mf(Cs, {
              content: mf(to, {
                title: "Clear search results"
              }),
              placement: "bottom",
              children: mf("button", {
                "aria-label": "Clear search results",
                className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-jyslct glass-w4jnvo glass-1qx5ct2 glass-1717udv glass-1ghz6dp glass-c342km glass-ng3xce glass-1r7ld26 glass-1e1y6u3 glass-jbqb8w glass-1iuyybk glass-1mh7f6w glass-wtkblp glass-1ypdohk glass-1t5pwa4 glass-aqnwrm",
                onClick: tn,
                onMouseDown: zn,
                type: "button",
                children: mf($t, {
                  name: "list-x",
                  size: "lg"
                })
              })
            }), mf(Cs, {
              content: mf(to, {
                title: qe ? "Expand All" : "Collapse All"
              }),
              placement: "bottom",
              children: mf("button", {
                "aria-label": qe ? "Expand All" : "Collapse All",
                className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-jyslct glass-w4jnvo glass-1qx5ct2 glass-1717udv glass-1ghz6dp glass-c342km glass-ng3xce glass-1r7ld26 glass-1e1y6u3 glass-jbqb8w glass-1iuyybk glass-1mh7f6w glass-wtkblp glass-1ypdohk glass-1t5pwa4 glass-aqnwrm",
                disabled: De.length === 0,
                onClick: gn,
                onMouseDown: zn,
                type: "button",
                children: mf($t, {
                  name: qe ? "squares-plus" : "squares-minus",
                  size: "lg"
                })
              })
            })]
          })]
        }), mf(bYC, {
          overlay: vi ? mf("div", {
            ...$i,
            ref: lt,
            style: {
              ...$i.style,
              "--workspace-search-scrollbar-gutter": `${nt}px`
            },
            children: vi
          }) : null,
          children: mf("div", {
            "data-empty": !Fe || void 0,
            "data-workspace-search-results": "",
            onScroll: xe,
            ref: ht,
            ...nr,
            style: {
              ...nr.style,
              ...(gt !== void 0 ? {
                maskImage: gt,
                WebkitMaskImage: gt,
                maskRepeat: "no-repeat",
                maskSize: "100% 100%"
              } : {})
            },
            children: mf("div", {
              className: "glass-1n2onr6",
              style: {
                height: tt
              },
              children: mf("div", {
                "data-workspace-search-virtual-window": "",
                className: "glass-10l6tqk glass-u96u03 glass-3m8u43 glass-78zum5 glass-dt5ytf glass-e6e8se",
                style: {
                  top: He * G
                },
                children: Pe.slice(He, Ne).map(mi => {
                  if (mi.type === "workspace") return mf("div", {
                    className: "glass-78zum5 glass-6s0dn4 glass-1gq4xhb glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-1jfw6hv glass-19aaqeu glass-1wm8ruf glass-1yl5bsf glass-b3r6kr",
                    title: mi.workspace.title,
                    children: mf("span", {
                      className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
                      children: mi.workspace.name
                    })
                  }, `workspace:${mi.workspace.key}`);
                  if (mi.type === "file") return Rn(mi, mi.fileResult.uriString, ot?.row.fileResult.uriString === mi.fileResult.uriString);
                  const {
                    fileResult: _r,
                    fileResultIndex: rs,
                    matchIndex: As,
                    matchResult: Wr
                  } = mi;
                  return _K("div", {
                    "data-match-active": wn === Wr.id ? !0 : void 0,
                    ...{
                      0: {
                        className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-137clkk glass-euugli glass-h8yej3 glass-1e1y6u3 glass-1n2onr6 glass-akmy3e glass-1w1na5w"
                      },
                      1: {
                        className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-137clkk glass-euugli glass-h8yej3 glass-1e1y6u3 glass-1n2onr6 glass-jvp2om"
                      }
                    }[(wn === Wr.id) << 0],
                    children: [mf("button", {
                      className: pi("ui-file-tree-entry", "glass-78zum5 glass-6s0dn4 glass-1gq4xhb glass-uxw1ft glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1rea2x4 glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1gnnqk1 glass-jbqb8w glass-wl5op0 glass-jb2p0i glass-4gjf66 glass-19aaqeu glass-dpxx8g glass-1xpa7k glass-jdk8rc glass-11wthnw glass-1evy7pa glass-13b0p5u glass-1h3bj18 glass-11twubx"),
                      "data-file-result-index": rs,
                      "data-match-index": As,
                      onClick: Xt,
                      type: "button",
                      children: mf("span", {
                        className: "glass-uxw1ft glass-b3r6kr glass-lyipyv glass-euugli",
                        title: Wr.match.previewText,
                        children: _YC(Wr.match).map((Ji, gs) => I1_("span", {
                          ...(Ji.isMatch ? {
                            className: "glass-t0halc glass-1bl94mz glass-1heor9g"
                          } : {}),
                          key: `${Wr.id}:${gs}`
                        }, Ji.text))
                      })
                    }), Ee && ce && mf(Cs, {
                      content: mf(to, {
                        title: "Replace"
                      }),
                      placement: "left",
                      children: mf("button", {
                        "aria-label": `Replace match on line ${Wr.match.lineNumber}`,
                        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-jyslct glass-w4jnvo glass-1qx5ct2 glass-c342km glass-ng3xce glass-1r7ld26 glass-1e1y6u3 glass-1gnnqk1 glass-jbqb8w glass-qjnua1 glass-1lbmi28 glass-wtkblp glass-1ypdohk glass-2lah0s glass-g01cxk glass-1qk8v7k glass-47corl glass-1nkzq7e glass-10l6tqk glass-wa60dl glass-1cb1t30 glass-1vjfegm glass-1iz8dpf",
                        "data-file-result-index": rs,
                        "data-match-index": As,
                        "data-no-drag": "",
                        disabled: de || !Ce,
                        onClick: Pn,
                        onMouseDown: zn,
                        title: "Replace",
                        type: "button",
                        children: mf($t, {
                          name: "replace",
                          size: "lg"
                        })
                      })
                    }), mf(Cs, {
                      content: mf(to, {
                        title: "Dismiss"
                      }),
                      placement: "left",
                      children: mf("button", {
                        "aria-label": `Dismiss result on line ${Wr.match.lineNumber}`,
                        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-jyslct glass-w4jnvo glass-1qx5ct2 glass-c342km glass-ng3xce glass-1r7ld26 glass-1e1y6u3 glass-1gnnqk1 glass-jbqb8w glass-qjnua1 glass-1lbmi28 glass-wtkblp glass-1ypdohk glass-2lah0s glass-g01cxk glass-1qk8v7k glass-47corl glass-1nkzq7e glass-10l6tqk glass-wa60dl glass-1cb1t30 glass-1vjfegm glass-1s7ff4b",
                        "data-match-id": Wr.id,
                        "data-no-drag": "",
                        onClick: on,
                        onMouseDown: zn,
                        title: "Dismiss",
                        type: "button",
                        children: mf($t, {
                          name: "close",
                          size: "lg"
                        })
                      })
                    })]
                  }, Wr.id);
                })
              })
            })
          })
        })]
      })
    })]
  });
}