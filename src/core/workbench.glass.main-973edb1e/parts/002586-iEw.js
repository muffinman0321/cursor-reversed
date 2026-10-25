function iEw(t) {
  const e = as(),
    {
      currentComposer: n
    } = Q9e(() => t.composerDataHandle),
    i = () => n(),
    r = Hp();
  r.set(s2s, !1), r.set(o2s, !1);
  const s = ja(r, s2s),
    o = $ => r.set(s2s, $),
    a = vt(() => {
      const $ = i()?.name?.trim();
      return $ || t.composerHeader?.name;
    }),
    l = dPg(() => i()?.subagentInfo?.parentComposerId),
    c = vt(() => {
      const $ = i();
      return $ ? qV($) : !1;
    }),
    {
      hasStagedChanges: u,
      isLoading: d
    } = dhv(e.gitContextService),
    {
      isGithubRepo: h,
      isLoading: p
    } = QTw(e.gitContextService),
    f = vt(() => !!i()?.gitWorktree && !i()?.gitWorktree?.branchName),
    g = vt(() => {
      const $ = i();
      return $ ? tEw($) : {
        branchName: "",
        added: 0,
        removed: 0
      };
    }),
    _ = vt(() => g().branchName),
    b = vt(() => g().added),
    y = vt(() => g().removed),
    S = vt(() => !!i()?.gitWorktree),
    k = vt(() => {
      const $ = i();
      return $ ? nEw($) : !1;
    }),
    w = vt(() => {
      if (!c()) return;
      const $ = i()?.modelConfig;
      if ($) return new Ff({
        modelName: $.modelName,
        maxMode: $.maxMode
      });
    }),
    T = ja(r, o2s),
    I = $ => r.set(o2s, $),
    A = () => {
      const $ = i()?.subagentInfo?.parentComposerId;
      $ && e.composerService.openComposer($);
    },
    P = vt(() => b() + y()),
    M = vt(() => P() > 0),
    N = vt(() => {
      const $ = M(),
        H = u(),
        W = h(),
        z = d(),
        K = p(),
        G = !!i()?.createdFromBackgroundAgent?.bcId;
      return $ && !z && H && !K && W && G;
    }),
    O = j1v({
      composerDataHandle: () => t.composerDataHandle
    }),
    U = vt(() => t.titleOverride ? t.titleOverride : Ie(Y1v, {
      get title() {
        return a();
      },
      fallback: "New Agent",
      get hasWorktree() {
        return S();
      },
      get projectName() {
        return l();
      },
      onProjectClick: A,
      get isSpec() {
        return i()?.isSpec ?? !1;
      }
    })),
    j = vt(() => !i()?.createdFromBackgroundAgent?.bcId && !i()?.isBestOfNParent && !c() && !k() && t.hideTitleContainer === !0);
  return Ie(Bt, {
    get when() {
      return !j();
    },
    get children() {
      var $ = LQl();
      return je($, Ie(t1v, {
        get title() {
          return U();
        },
        get titleVariant() {
          return t.titleVariant;
        },
        get timestamp() {
          return Kr(() => !!c())() ? new Date(i()?.lastUpdatedAt ?? i()?.createdAt ?? Date.now()) : void 0;
        },
        isWorktreeMode: !0,
        get branchName() {
          return _();
        },
        get diffStats() {
          return {
            totalAdded: b(),
            totalRemoved: y()
          };
        },
        get modelRightContent() {
          return Kr(() => !!w())() ? Ie(V_s, {
            get modelDetails() {
              return w();
            },
            hideMaxBadge: !0
          }) : void 0;
        },
        get statusIndicator() {
          return Kr(() => !!f())() ? (() => {
            var H = wSv();
            return je(H, Ie(xTe, {
              small: !0,
              speed: "medium"
            })), H;
          })() : void 0;
        },
        onCopyBranchName: () => {
          const H = _();
          H && e.clipboardService.writeText(H);
        },
        onMouseEnter: () => o(!0),
        onMouseLeave: () => o(!1),
        get hideTitleContainer() {
          return t.hideTitleContainer;
        },
        get hideMainRow() {
          return t.hideMainRow;
        },
        get hideTitleRow() {
          return c();
        },
        get titleFallbackContent() {
          return t.titleFallbackContent;
        },
        get titleRightContent() {
          return Ie(Bt, {
            get when() {
              return N();
            },
            get children() {
              var H = CSv(),
                W = H.firstChild;
              return je(W, Ie(dl, {
                variant: "outline",
                class: "!rounded-[6px] !h-[26px] !min-h-[26px]",
                onClick: () => {
                  if (T()) return;
                  const z = i()?.composerId;
                  if (!z) return;
                  const K = e.composerUtilsService.getBestOfNGroupId(z),
                    G = i()?.initialBestOfNAgentRequestId;
                  e.analyticsService.trackEvent("composer.open_pr.click", {
                    composer_type: S() ? "worktree" : "non_worktree",
                    bestOfNSubmitId: K,
                    initialAgentRequestId: G
                  }), I(!0), (S() ? e.composerService.openWorktreePR(z, a()) : e.composerService.openCurrentBranchPR(z, a())).finally(() => I(!1));
                },
                get isLoading() {
                  return T();
                },
                children: "Create PR"
              })), H;
            }
          });
        },
        get optionsRight() {
          return Kr(() => !S())() ? void 0 : (() => {
            var H = LQl();
            return je(H, Ie(Z_, {
              get codicon() {
                return yt.ellipsisTwo;
              },
              iconClass: "!text-[14px]",
              onClick: W => {
                W.stopPropagation(), W.preventDefault(), e.contextMenuService.showContextMenu({
                  getAnchor: () => W.currentTarget,
                  getActions: O,
                  contextKeyService: e.contextKeyService,
                  domForShadowRoot: bE().body
                });
              },
              hintText: "More actions"
            })), Wn(W => {
              var z = s() ? "1" : "0",
                K = s() ? "auto" : "none";
              return z !== W.e && ((W.e = z) != null ? H.style.setProperty("opacity", z) : H.style.removeProperty("opacity")), K !== W.t && ((W.t = K) != null ? H.style.setProperty("pointer-events", K) : H.style.removeProperty("pointer-events")), W;
            }, {
              e: void 0,
              t: void 0
            }), H;
          })();
        }
      })), Wn(H => (H = c() ? "8px" : void 0) != null ? $.style.setProperty("padding-top", H) : $.style.removeProperty("padding-top")), $;
    }
  });
}
var LQl,
  wSv,
  CSv,
  s2s,
  o2s,
  rEw = L({
    "WorktreeComposerHeader.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), qn(), vs(), aqt(), Vo(), W1(), BF(), o_(), ZTw(), hhv(), gme(), hPg(), tSv(), p1v(), qu(), tDe(), BMn(), m9e(), $1v(), LQl = Ct("<div>"), wSv = Ct('<span class="inline-flex items-center">'), CSv = Ct('<div class="flex items-center gap-2"><div class=worktree-composer-header__create-pr-button>'), s2s = ys(!1), o2s = ys(!1);
    }
  });
function sEw() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function oEw({
  event: t,
  container: e,
  inputHostedByPane: n,
  focusInput: i
}) {
  if (!n || !e) return !1;
  const r = e.ownerDocument;
  return r.getSelection()?.toString() || e !== r.activeElement ? !1 : (i(), t.preventDefault(), !0);
}
function OQl(t, e, n, i, r) {
  const s = r.innerWidth - n - zGt,
    o = r.innerHeight - i - zGt;
  return {
    x: z2g(zGt, t, s),
    y: z2g(zGt, e, o)
  };
}
function aEw(t) {
  const e = as(),
    [n] = XIt(e6e, e.configurationService, Q7a),
    i = vt(() => {
      const p = n();
      return typeof p != "number" || !Number.isFinite(p) || p <= 0 ? Q7a : Math.round(p);
    }),
    r = bTw(() => t.composerId, () => t.composerDataHandle),
    s = vt(() => t.composerDataHandle ?? r()),
    o = xC(e.composerStorageService.state),
    a = vt(() => o()?.shouldShowComposerSkeleton ?? !1),
    [l, c] = Yt("pending");
  jn(() => {
    const p = t.composerId;
    if (s()) {
      c("loaded");
      return;
    }
    c("pending"), e.composerDataService.getComposerHandleById(p).then(g => {
      t.composerId === p && c($Tw(g));
    });
  });
  const u = vt(() => HTw({
      handle: s(),
      lookupState: l(),
      isReferenced: () => {
        const {
          allComposers: p,
          selectedComposerIds: f
        } = e.composerDataService.allComposersData;
        return p.some(g => g.composerId === t.composerId) || f.includes(t.composerId);
      }
    })),
    d = vt(() => s() && !a());
  return Ie(Bt, {
    get when() {
      return !u();
    },
    get fallback() {
      return (() => {
        var p = TSv(),
          f = p.firstChild,
          g = f.nextSibling;
        return p.style.setProperty("display", "flex"), p.style.setProperty("align-items", "center"), p.style.setProperty("justify-content", "center"), p.style.setProperty("height", "100%"), p.style.setProperty("width", "100%"), p.style.setProperty("opacity", "0.5"), p.style.setProperty("flex-direction", "column"), p.style.setProperty("gap", "8px"), g.style.setProperty("font-size", "12px"), p;
      })();
    },
    get children() {
      return Ie(Bt, {
        get when() {
          return Kr(() => !!d())() ? s() : !1;
        },
        get fallback() {
          return Ie(dks, {});
        },
        children: p => Ie(lEw, p1(t, {
          composerDataHandle: p,
          composerPaneMaxWidth: i,
          get composerHeader() {
            return t.composerHeader;
          }
        }))
      });
    }
  });
}