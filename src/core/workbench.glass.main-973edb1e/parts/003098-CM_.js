function CM_({
  isActive: t,
  isEmbed: e,
  propBcId: n,
  resolvedAgentReference: i,
  workspace: r
}) {
  const s = ji(r, Ql),
    o = ji(r, Zr),
    a = Qe(Sb),
    l = ji(r, el),
    c = u1e(null),
    u = u1e(null),
    d = u1e(null),
    h = u1e(null),
    [p, f] = D7e(null),
    [g, _] = D7e(null),
    b = u1e(!1);
  d8s(() => {
    const nt = u.current,
      ze = !nt || nt.offsetParent === null;
    !ze && b.current && NEc(c.current?.rfb), b.current = ze;
  });
  const y = n ?? (i.header.source === "cloud" ? i.header.id : AaT(r.workspaceIdentifier)),
    k = iHv(i) && !e,
    [w, T] = D7e(!1),
    [I, A] = D7e(!1),
    [P, M] = D7e(null),
    N = u1e(0),
    O = w;
  if (h.current === null) {
    h.current = document.createElement("div");
    const nt = {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-euugli glass-2lwn1j glass-6ikm8r glass-10wlt62"
    };
    h.current.className = nt.className ?? "", Object.assign(h.current.style, nt.style);
  }
  const U = b3e(() => {
      NEc(c.current?.rfb);
    }, []),
    j = b3e(() => {
      const nt = u.current?.querySelector("canvas");
      if (!(nt instanceof HTMLCanvasElement)) return null;
      try {
        return nt.toDataURL("image/png");
      } catch {
        return null;
      }
    }, []),
    $ = (nt, ze = !1) => {
      M(nt ? {
        id: N.current++,
        src: nt,
        isExiting: ze
      } : null);
    },
    H = SM_(() => {
      M(nt => nt && {
        ...nt,
        isExiting: !0
      });
    }),
    W = nt => {
      if (nt.currentTarget !== nt.target) return;
      const ze = Number(nt.currentTarget.dataset.snapshotId);
      Number.isFinite(ze) && M(ct => ct?.id === ze && ct.isExiting ? null : ct);
    },
    z = lFn({
      agentReference: i,
      statusReactive: i.header.status
    }),
    {
      machine: K,
      isLoading: G,
      machineLoadFailure: Y,
      refreshMachineInfo: Q
    } = kaT({
      aiService: s,
      bcId: y,
      isAgentRunning: z
    }),
    {
      pod: X,
      worker: ee
    } = h8s(() => fHv(K), [K]),
    te = h8s(() => QnC(X), [X]),
    ie = h8s(() => mHv(ee), [ee]),
    re = u1e(null);
  ie && y && (re.current = {
    bcId: y,
    desktop: ie
  });
  const se = re.current,
    oe = ie ?? (ee && se !== null && y !== void 0 && se.bcId === y ? se.desktop : null),
    {
      vncUrl: le,
      vncScreenKey: ce,
      isVncConnected: ae,
      hasConnectionFailed: de,
      handleVncConnect: ue,
      handleVncDisconnect: pe,
      retryConnection: me
    } = JsT({
      pod: te,
      enabled: !!te && !G && !Y && t
    }),
    {
      hasRenderedFirstFrame: fe,
      handleVncConnect: be,
      handleVncDisconnect: ge
    } = faT({
      vncUrl: le,
      vncRef: c
    }),
    _e = b3e(() => {
      be(), ue();
    }, [ue, be]),
    Ee = b3e(nt => {
      ge(), pe(nt);
    }, [pe, ge]),
    ye = ae && fe,
    Te = ye,
    {
      onClipboard: Ce
    } = gM_({
      enabled: O && ae,
      vncRef: c,
      clipboardService: a,
      wrapperRef: u
    }),
    De = n ? "agent_tab" : "stable_tab",
    Re = u1e(null);
  M7e(() => {
    Re.current = null;
  }, [y]), M7e(() => {
    !y || !ae || Re.current === null && (Re.current = "connected", o.trackEvent("agent_layout.cloud_desktop_connect", {
      bcId: y,
      entrypoint: De,
      outcome: "connected"
    }));
  }, [o, y, De, ae]), M7e(() => {
    if (!y) return;
    const nt = uoT({
      machineLoadFailure: Y,
      hasVncConnectionFailed: de,
      isAgentRunning: z
    });
    nt && Re.current === null && (Re.current = nt.outcome, o.trackEvent("agent_layout.cloud_desktop_connect", {
      bcId: y,
      entrypoint: De,
      ...nt
    }));
  }, [o, y, De, de, z, Y]);
  const Me = () => {
    T(!1), A(!1), M(null);
  };
  saT({
    vncUrl: le,
    onReset: Me
  });
  const Fe = SM_(Me);
  d8s(() => {
    t || Fe();
  }, [t]), d8s(() => {
    const nt = h.current,
      ze = w ? g : p;
    !nt || !ze || nt.parentElement !== ze && ze.appendChild(nt);
  }, [w, p, g]), M7e(() => () => {
    const nt = h.current;
    nt?.parentElement?.removeChild(nt);
  }, []), d8s(() => {
    U();
  }, [U, w, p, g, le]), M7e(() => {
    if (!(!w && t) && !(w && I)) return;
    const ct = u.current;
    if (!ct) return;
    const ht = new ResizeObserver(() => {
      NEc(c.current?.rfb);
    });
    return ht.observe(ct), () => {
      ht.disconnect();
    };
  }, [t, w, I, p]), M7e(() => {
    if (!w) return;
    const nt = u.current?.closest(".ui-dialog--fullscreen");
    if (!(nt instanceof HTMLElement)) return;
    const ze = () => {
      const tt = nt.getAttribute("data-animation-phase"),
        ot = nt.getAttribute("data-expanded") === "true";
      A(ot && !(tt === "expanding" || tt === "collapsing" || tt === "collapsed"));
    };
    let ct = null,
      ht = !1,
      xe = null;
    const lt = () => {
        ht = !1, ct !== null && (cancelAnimationFrame(ct), ct = null);
      },
      He = () => {
        if (!ht) return;
        const tt = u.current;
        if (!tt) {
          lt();
          return;
        }
        const ot = tt.getBoundingClientRect(),
          gt = Math.round(ot.width),
          pt = Math.round(ot.height);
        (xe === null || Math.abs(gt - xe.width) >= 1 || Math.abs(pt - xe.height) >= 1) && (xe = {
          width: gt,
          height: pt
        }, U());
        const mt = nt.getAttribute("data-animation-phase"),
          bt = nt.getAttribute("data-expanded");
        if (mt === "expanded" || bt === "false") {
          ze(), lt();
          return;
        }
        ct = requestAnimationFrame(He);
      },
      Ne = tt => {
        if (tt.type === "transitionrun" && tt.propertyName === "transform" && tt.target === nt) {
          const ot = nt.getAttribute("data-animation-phase");
          if (ot === "collapsing") {
            A(!1), lt();
            return;
          }
          if (ot !== "expanding") return;
          A(!1), lt(), ht = !0, xe = null, ct = requestAnimationFrame(He);
          return;
        }
        tt.type !== "transitionend" || tt.propertyName !== "transform" || tt.target !== nt || (lt(), ze(), nt.getAttribute("data-expanded") === "true" && U());
      };
    return ze(), nt.addEventListener("transitionrun", Ne), nt.addEventListener("transitionend", Ne), () => {
      lt(), nt.removeEventListener("transitionrun", Ne), nt.removeEventListener("transitionend", Ne);
    };
  }, [U, w, p, g, le]), M7e(() => {
    !w || !I || H();
  }, [w, I]), M7e(() => {
    c.current?.rfb && (c.current.rfb.viewOnly = !O);
  }, [O]), kM_({
    enabled: O && ae,
    wrapperRef: u,
    vncRef: c
  });
  const we = b3e(() => {
      me(), Q();
    }, [me, Q]),
    $e = nt => {
      nt && !Te || (nt || (A(!1), $(j(), !0)), T(nt));
    },
    Le = () => {
      if (O || !Te) return !1;
      const nt = u.current,
        ze = nt?.querySelector("canvas");
      return d.current = ze instanceof HTMLElement ? ze : nt ?? null, $(j()), !0;
    },
    {
      acquire: qe,
      release: Ue
    } = aoT({
      aiService: s,
      bcId: y,
      held: O,
      onLeaseLost: () => $e(!1)
    }),
    Pe = jo(Te && t),
    Oe = u1e(!1),
    Je = async () => {
      if (Oe.current || !Le()) return null;
      Oe.current = !0;
      try {
        const nt = await qe(),
          ze = d.current;
        return nt !== "denied" && nt !== "released" && ze !== null && Pe.current ? ze : ($(null), Ue(), nt === "denied" && l.notify({
          severity: ii.Warning,
          message: "Couldn't take control of the desktop. Try again."
        }), null);
      } finally {
        Oe.current = !1;
      }
    },
    it = "transparent",
    rt = "var(--glass-editor-surface-background)",
    Ke = (nt, ze) => hBn("div", {
      "data-vnc-control-wrapper": !0,
      onDoubleClick: !O && Te ? ze : void 0,
      ref: u,
      className: "glass--default-marker glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-euugli glass-193iq5w glass-6ikm8r glass-10wlt62",
      style: {
        backgroundColor: nt ? "transparent" : it
      },
      children: [lw(PEc, {
        background: it,
        focusOnClick: !0,
        onClipboard: Ce,
        onConnect: _e,
        onDisconnect: Ee,
        ref: c,
        scaleViewport: !0,
        style: {
          width: "100%",
          height: "100%",
          pointerEvents: O ? "auto" : "none"
        },
        url: le ?? void 0,
        viewOnly: !O,
        visible: t
      }, ce), !ye && lw("div", {
        className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-78zum5 glass-6s0dn4 glass-l56j7k",
        style: {
          backgroundColor: rt
        },
        children: lw(e6, {
          ariaLabel: "Connecting to Cloud Desktop"
        })
      }), P && lw("div", {
        "data-snapshot-id": P.id,
        onAnimationEnd: W,
        ...{
          0: {
            className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-47corl glass-78zum5 glass-6s0dn4 glass-l56j7k glass-jbqb8w"
          },
          1: {
            className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-47corl glass-78zum5 glass-6s0dn4 glass-l56j7k glass-jbqb8w glass-ea8yky glass-1shwlz2 glass-dn7m2a glass-a3vuyk glass-10e4vud"
          }
        }[!!P.isExiting << 0],
        children: lw("img", {
          className: "glass-h8yej3 glass-5yr21d glass-19kjcj4",
          alt: "",
          "aria-hidden": !0,
          src: P.src
        })
      }), !O && Te && lw("div", {
        className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-78zum5 glass-6s0dn4 glass-l56j7k glass-47corl",
        children: lw("button", {
          className: "glass-jyslct glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-1wd3ewq glass-1ypdohk glass-3nfvp2 glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1k57tk5 glass-1t137rt glass-1uczgqu glass-1wfwxd8 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l",
          "aria-label": "Take Control and open Cloud Desktop fullscreen",
          onClick: ze,
          onDoubleClick: ze,
          type: "button",
          children: lw(DEc, {
            icon: "pointer-arrow",
            presentation: "inline",
            children: "Take Control"
          })
        })
      })]
    });
  if (!y) return lw(p8s, {
    body: "Cloud Desktop is only available for cloud agents."
  });
  if (XnC({
    isLoading: G,
    machine: K,
    worker: ee
  })) return lw("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-euugli glass-2lwn1j glass-193iq5w glass-6ikm8r glass-10wlt62 glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j",
    children: lw(e6, {
      ariaLabel: "Connecting to Cloud Desktop"
    })
  });
  if (Y && oe === null) {
    const nt = RaT(Y);
    return nt.canRetry ? lw(N$i, {
      fullTabActionLabel: "Retry",
      isEmbed: e,
      message: nt.message,
      onRetry: () => void Q()
    }) : lw(p8s, {
      body: nt.message
    });
  }
  return ee ? oe ? lw(wM_, {
    clipboardService: a,
    desktop: oe,
    isActive: t,
    isEmbed: e,
    onRefreshTicket: Q
  }, y) : lw(p8s, {
    body: "Cloud Desktop is not available for this self-hosted worker."
  }) : te ? de ? lw(N$i, {
    fullTabActionLabel: "Retry",
    isEmbed: e,
    message: LEc,
    onRetry: we
  }) : le ? hBn("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-euugli glass-2lwn1j",
    children: [hBn(yM.Root, {
      motion: "smooth",
      onOpenChange: $e,
      open: w,
      children: [lw("div", {
        ref: f,
        ...{
          0: {
            className: "glass-h8yej3 glass-5yr21d glass-2lwn1j glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-193iq5w glass-6ikm8r glass-10wlt62 glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j"
          },
          1: {
            className: "glass-h8yej3 glass-5yr21d glass-2lwn1j glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-193iq5w glass-6ikm8r glass-10wlt62 glass-9f619 glass-13fuv20 glass-1aeic0j glass-972fbf"
          }
        }[!!e << 0]
      }), lw(yM.Portal, {
        children: w ? hBn(EaT, {
          children: [lw(yM.Backdrop, {}), hBn(MaT, {
            children: [lw("div", {
              ref: _,
              className: "glass-h8yej3 glass-5yr21d glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-193iq5w glass-6ikm8r glass-10wlt62"
            }), lw(PaT, {
              isReady: I
            })]
          })]
        }) : null
      }), lw(DaT, {
        takeControl: Je,
        children: nt => h.current ? TaT(Ke(w, nt), h.current) : null
      })]
    }), k && lw(rHv, {})]
  }) : lw(N$i, {
    fullTabActionLabel: "Check Again",
    isEmbed: e,
    message: `${FEc}.`,
    onRetry: Q,
    tooltipMessage: FEc
  }) : lw(N$i, {
    fullTabActionLabel: "Check Again",
    isEmbed: e,
    message: `${OEc}.`,
    onRetry: Q,
    tooltipMessage: OEc
  });
}
var TM_,
  LEc,
  OEc,
  FEc,
  BEc,
  UEc,
  EM_,
  Qnn,
  IM_,
  xM_,
  AM_,
  RM_ = L({
    "vnc-tab-content.react.js"() {
      "use strict";

      E(), Rt(), mp(), Sd(), Ss(), jc(), AYe(), Yn(), eoT(), S1(), xc(), Xg(), sHv(), vcc(), gce(), loT(), rP_(), iaT(), oaT(), uaT(), vaT(), CaT(), TM_ = {
        top: 84,
        right: 16,
        bottom: 84,
        left: 16
      }, LEc = "The agent's machine may not be running. Send a message to restart.", OEc = "Cloud Desktop unavailable \u2014 pod connection details are missing", FEc = "Cloud Desktop unavailable \u2014 no VNC endpoint for this session", BEc = {
        durationMs: 280,
        easing: "cubic-bezier(0.165, 0.84, 0.44, 1)"
      }, UEc = {
        durationMs: 0,
        easing: "cubic-bezier(0.165, 0.84, 0.44, 1)"
      }, EM_ = {
        overflow: "visible"
      }, Qnn = {
        lightboxDialogRoot: {
          kXHlph: "glass-1plvlek",
          kORKVm: "glass-ryxfnj",
          $$css: !0
        },
        controlPill: {
          kGVxlE: "glass-10ytn9o",
          kAzted: "glass-1vf2tdm",
          kLKAdn: "glass-13ly8rp",
          kpe85a: "glass-1yraood",
          kGO01o: "glass-1xlntvz",
          kE3dHu: "glass-1jpuwqu",
          kGuDYH: "glass-11wthnw",
          kLWn49: "glass-1ja60sm",
          kOIVth: "glass-11twubx",
          kY4cRS: "glass-lvsv26",
          k1ekBW: "glass-r9zvlr glass-4wkmsb",
          kIyJzY: "glass-jb5lou glass-12w9bfk",
          kAMwcw: "glass-1p9x9ij glass-7v8fk2",
          kIr0Dl: "glass-1545fc0 glass-hj7x8a",
          k6sLGO: "glass-6my1t9 glass-foca87",
          k3aq6I: "glass-1c071of glass-1xvruvi glass-du45tr",
          $$css: !0
        },
        controlPillFrosted: {
          kWkggS: "glass-1hlhrgc glass-1viwc7b",
          k6WDB: "glass-530sv2",
          keRtuK: "glass-1aquokb",
          kMwMTN: "glass-p1p3u3 glass-1652vh",
          kEafiO: "glass-178xt8z",
          kWqL5O: "glass-s1s249",
          kt9PQ7: "glass-so031l",
          kZ1KPB: "glass-e0pwq",
          kPef9Z: "glass-13fuv20",
          kSWEuD: "glass-32b0ac",
          kfdmCh: "glass-1q0q8m5",
          k4WBpm: "glass-19ypqd9",
          kLZC3w: "glass-s4nrum glass-xid910",
          k26BEO: "glass-1ingzbl glass-ze7wn4",
          kL6WhQ: "glass-1m7v0ko glass-jeqfjy",
          kaZRDh: "glass-1p5r486 glass-14jrm79",
          $$css: !0
        },
        controlPillInline: {
          kSiTet: "glass-g01cxk glass-1o53sm3",
          kfzvcC: "glass-47corl glass-1yenoqw",
          $$css: !0
        },
        controlPillVisible: {
          kSiTet: "glass-1hc1fzr",
          kfzvcC: "glass-67bb7w",
          $$css: !0
        },
        controlPillLabel: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          $$css: !0
        }
      }, IM_ = 200, xM_ = 4, AM_ = 1e3;
    }
  }),
  jEc,
  $Ec,
  HEc = L({
    "glass-github-connect-nudge.js"() {
      "use strict";

      E(), jEc = "glass.githubConnectNudge", $Ec = 1e4;
    }
  });
import { useEffect as OaT, useRef as FaT } from "./react-runtime/react/esm-index-production.js";
async function PM_(t) {
  try {
    return ((await (await t.dashboardClient()).getGithubInstallations({})).installations?.length ?? 0) > 0;
  } catch {
    return;
  }
}
function BaT(t) {
  try {
    const e = JSON.parse(t);
    return typeof e == "number" && Number.isFinite(e) ? e : void 0;
  } catch {
    return;
  }
}
function UaT(t) {
  const e = t.get(Uh.GITHUB_CONNECT_DIFF_PANEL_NUDGE_LAST_PROMPT_AT_MS, qo.APPLICATION);
  return e === void 0 ? void 0 : BaT(e);
}
function jaT(t, e) {
  t.store(Uh.GITHUB_CONNECT_DIFF_PANEL_NUDGE_LAST_PROMPT_AT_MS, JSON.stringify(e), qo.APPLICATION, qg.USER);
}
function MM_(t, e) {
  const n = UaT(t);
  return n !== void 0 && e - n < LM_;
}
function DM_(t, e, n, i) {
  e.notify({
    id: jEc,
    severity: ii.Info,
    toastDurationMs: n,
    message: "Connect GitHub to create, update, and merge pull requests directly in Cursor.",
    actions: {
      primary: [new rl("glass.githubConnectNudge.openIntegrations", "Connect GitHub", "", !0, () => {
        if (i !== void 0) {
          i();
          return;
        }
        t.integrations();
      })]
    }
  });
}
async function NM_(t, e, n) {
  if ((await PM_(t)) !== !1) return;
  const r = n?.toastDurationMs ?? $Ec;
  DM_(t, e, r, n?.onConnect);
}
function $aT(t, e, n) {
  const i = Qe(ts),
    r = ji(t, el),
    s = ji(t, Vu),
    o = FaT(!1);
  OaT(() => {
    if (!e || MM_(s, Date.now()) || o.current) return;
    o.current = !0;
    let a = !1;
    return (async () => {
      try {
        const l = await PM_(i);
        if (a || l === void 0 || l || MM_(s, Date.now())) return;
        const c = Date.now();
        jaT(s, c), DM_(i, r, n?.toastDurationMs, n?.onConnect);
      } finally {
        o.current = !1;
      }
    })(), () => {
      a = !0, o.current = !1;
    };
  }, [i, e, r, n?.onConnect, n?.toastDurationMs, s]);
}
var LM_,
  OM_ = L({
    "use-glass-github-connect-nudge.react.js"() {
      "use strict";

      E(), gu(), Rs(), HEc(), F_(), xc(), fu(), Yn(), LM_ = 5760 * 60 * 1e3;
    }
  }),
  pBn,
  FM_,
  BM_,
  UM_,
  mBn,
  m8s,
  Dht = L({
    "glass-diff-virtualization-constants.js"() {
      "use strict";

      E(), pBn = 0, FM_ = 0, BM_ = 10, UM_ = 100, mBn = 37, m8s = "2000px 0px 2000px 0px";
    }
  }),
  jM_,
  HaT = L({
    "diff-list-scroll-persistence.js"() {
      "use strict";

      E(), Ve(), jM_ = class extends at {
        constructor(t) {
          super(), this._geometry = t, this._restoreDisposables = this._register(new ei());
        }
        setViewId(t) {
          this._viewId = t;
        }
        getAnchor() {
          return this._anchor;
        }
        bindViewport(t) {
          t !== this._viewportElement && (this._detachScrollTracking?.(), this._detachScrollTracking = void 0, this._endRestore(), this._viewportElement = t, t && (this._detachScrollTracking = this._attachScrollTracking(t)));
        }
        restore() {
          const t = this._viewportElement,
            e = this._anchor;
          !t || !e || e.viewId !== this._viewId || this._geometry.getFileIndex(e.filePath) < 0 || this._beginRestore(e);
        }
        dispose() {
          this._detachScrollTracking?.(), this._detachScrollTracking = void 0, this._endRestore(), this._viewportElement = void 0, super.dispose();
        }
        _attachScrollTracking(t) {
          const e = () => {
            if (!this._pendingRestore) {
              this._capture();
              return;
            }
            if (Math.abs(t.scrollTop - (this._lastRestoreScrollTop ?? -1)) > 1) {
              this._endRestore(), this._capture();
              return;
            }
            this._applyRestore();
          };
          return t.addEventListener("scroll", e, {
            passive: !0
          }), () => t.removeEventListener("scroll", e);
        }
        _capture() {
          if (!this._viewportElement || this._viewId === void 0) return;
          const t = this._geometry.getTopVisibleFilePath();
          if (!t) return;
          const e = this._geometry.getFileCardTopOffsetPx(t);
          e !== void 0 && (this._anchor = {
            filePath: t,
            offsetPx: Math.max(0, -e),
            viewId: this._viewId
          });
        }
        _beginRestore(t) {
          this._endRestore(), this._pendingRestore = {
            filePath: t.filePath,
            offsetPx: t.offsetPx
          }, this._lastRestoreScrollTop = this._viewportElement?.scrollTop;
          const e = new Pt();
          e.add(this._geometry.onDidChangeRowHeight(() => this._applyRestore()));
          const n = this._viewportElement?.firstElementChild;
          if (n) {
            const i = new ResizeObserver(() => this._applyRestore());
            i.observe(n), e.add(On(() => i.disconnect()));
          }
          this._restoreDisposables.value = e, this._applyRestore();
        }
        _endRestore() {
          this._pendingRestore = void 0, this._lastRestoreScrollTop = void 0, this._restoreDisposables.clear();
        }
        _applyRestore() {
          const t = this._viewportElement,
            e = this._pendingRestore;
          if (!t || !e) return;
          const n = this._geometry.getFileIndex(e.filePath);
          if (n < 0) {
            this._endRestore();
            return;
          }
          const i = Math.max(0, t.scrollHeight - t.clientHeight),
            r = this._geometry.getFileCardTopOffsetPx(e.filePath);
          if (r === void 0) {
            const a = this._geometry.getEstimatedFileTopPx(n) + e.offsetPx,
              l = Math.min(a, i);
            l !== t.scrollTop && (this._lastRestoreScrollTop = l, t.scrollTo({
              top: l,
              behavior: "instant"
            }));
            return;
          }
          const s = r + e.offsetPx;
          if (Math.abs(s) <= 1) {
            this._endRestore();
            return;
          }
          const o = Math.max(0, Math.min(i, t.scrollTop + s));
          if (o === t.scrollTop) {
            this._endRestore();
            return;
          }
          this._lastRestoreScrollTop = o, t.scrollTo({
            top: o,
            behavior: "instant"
          });
        }
      };
    }
  });
function y3e(t) {
  return Number.isFinite(t) ? Math.max(0, Math.ceil(t)) : 0;
}
function f8s(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : Math.floor(t / HM_);
}
function WEc(t) {
  return [t.status ?? "unknown", t.additions, t.deletions, t.isBinary ? "binary" : "text", t.isSubmodule ? "submodule" : "file", t.byteSize ?? "unknown-size", t.predictedPlaceholderReason ?? "renderable-height", t.classification ?? "unknown-classification", t.ignoreWhitespace ? "ignore-whitespace" : "raw-whitespace", t.wordWrap ? "word-wrap" : "no-wrap"].join("|");
}
function $M_(t, e) {
  if (!t || !t.isOpen) return y3e(mBn);
  if (t.isBinary) return y3e(zEc);
  if (t.predictedPlaceholderReason !== void 0) return y3e(qEc);
  if (e) return y3e(GEc + e.renderedLines * t.lineHeightPx + e.separators * VEc);
  const n = Math.max(0, t.additions + t.deletions),
    i = n === 0 ? KEc : Math.min(qM_, Math.max(KEc, Math.ceil(n * zM_))),
    r = n > 0 ? Math.max(1, Math.ceil(n / 80)) : 0;
  return y3e(GEc + (n + i) * t.lineHeightPx + r * VEc);
}
function WaT(t) {
  const {
    facts: e,
    phase: n,
    measuredPx: i,
    hunkShape: r
  } = t;
  if (n.kind === "collapsed" || e?.isOpen === !1) return {
    valuePx: y3e(mBn),
    source: "collapsed"
  };
  if (n.kind === "opening" || n.kind === "loadingText") {
    if (i !== void 0 && i > 0) return {
      valuePx: i,
      source: "hold"
    };
    const o = $M_(e, r);
    return {
      valuePx: y3e(Math.max(o, n.floorPx)),
      source: "hold"
    };
  }
  if (n.kind === "terminalText") return i !== void 0 ? {
    valuePx: i,
    source: "measured"
  } : {
    valuePx: n.logicalHeightPx ?? $M_(e, r),
    source: "predicted"
  };
  if (n.kind === "terminalPlaceholder") return i !== void 0 ? {
    valuePx: i,
    source: "measured"
  } : {
    valuePx: y3e(qEc),
    source: "predicted"
  };
  if (n.kind === "terminalMedia") {
    if (i !== void 0) return {
      valuePx: i,
      source: "measured"
    };
    const o = n.mediaKind === "image" || n.mediaKind === "video" ? WM_ : n.mediaKind === "submodule" ? GM_ : zEc;
    return {
      valuePx: y3e(o),
      source: "predicted"
    };
  }
  return n;
}
function GaT(t) {
  return !Number.isFinite(t.rawPx) || t.rawPx <= 0 ? {
    kind: "ignore",
    heightPx: t.currentFloorPx
  } : t.phase.kind === "collapsed" || t.phase.kind === "opening" || t.phase.kind === "loadingText" ? {
    kind: "ignore",
    heightPx: t.currentFloorPx
  } : {
    kind: "record",
    heightPx: y3e(t.rawPx)
  };
}
var HM_,
  GEc,
  qEc,
  zEc,
  WM_,
  GM_,
  VEc,
  KEc,
  qM_,
  zM_,
  fBn = L({
    "diff-row-height-predict.js"() {
      "use strict";

      E(), Dht(), HM_ = 32, GEc = 68, qEc = 96, zEc = 96, WM_ = 320, GM_ = 96, VEc = 49, KEc = 6, qM_ = 80, zM_ = .35;
    }
  }),
  VM_,
  KM_,
  qaT = L({
    "diff-row-height-model.js"() {
      "use strict";

      E(), qt(), Ve(), fBn(), VM_ = 1, KM_ = class extends at {
        constructor() {
          super(...arguments), this._onDidChangeRowHeightEmitter = this._register(new Ze()), this.onDidChangeRowHeight = this._onDidChangeRowHeightEmitter.event, this._factsByFilePath = new Map(), this._phaseByFilePath = new Map(), this._hunkShapeByFilePath = new Map(), this._measuredByKey = new Map(), this._recordByFilePath = new Map();
        }
        getRowHeight(t) {
          return this.getRowHeightRecord(t).valuePx;
        }
        getRowHeightRecord(t) {
          const e = this._recordByFilePath.get(t);
          if (e) return e;
          const n = this._resolveRecord(t);
          return this._recordByFilePath.set(t, n), n;
        }
        registerFacts(t) {
          const e = this._factsByFilePath.get(t.filePath);
          this._factsByFilePath.set(t.filePath, t), e && (e.contentVersion !== t.contentVersion || e.viewMode !== t.viewMode) && this._hunkShapeByFilePath.delete(t.filePath);
          const n = this._phaseByFilePath.get(t.filePath);
          t.isOpen ? (!n || n.kind === "collapsed") && this._phaseByFilePath.set(t.filePath, {
            kind: "opening",
            floorPx: this.getRowHeight(t.filePath)
          }) : this._phaseByFilePath.set(t.filePath, {
            kind: "collapsed"
          }), this._updateRecord(t.filePath, "factsChanged", {
            deferNotify: !0
          });
        }
        reportPhase(t, e) {
          this._phaseByFilePath.set(t, e), this._setFactOpenState(t, e.kind !== "collapsed"), this._updateRecord(t, "phaseChanged");
        }
        reportHunkShape(t, e, n) {
          this._hunkShapeByFilePath.set(t, {
            renderedLines: Math.max(0, e),
            separators: Math.max(0, n)
          }), this._updateRecord(t, "contentShapeChanged");
        }
        recordMeasurement(t, e, n) {
          this._setFactWidthBand(t, n);
          const i = this.getRowHeightRecord(t),
            r = GaT({
              rawPx: e,
              phase: i.phase,
              currentFloorPx: i.valuePx
            });
          if (r.kind === "ignore") return r;
          const s = this._keyForFilePath(t);
          return s ? (this._measuredByKey.set(s, {
            heightPx: r.heightPx,
            phase: i.phase
          }), {
            kind: "record",
            heightPx: this._updateRecord(t, "measurementRecorded").valuePx
          }) : {
            kind: "ignore",
            heightPx: i.valuePx
          };
        }
        pruneFilePaths(t) {
          for (const e of [...this._factsByFilePath.keys()]) t.has(e) || this._factsByFilePath.delete(e);
          for (const e of [...this._phaseByFilePath.keys()]) t.has(e) || this._phaseByFilePath.delete(e);
          for (const e of [...this._hunkShapeByFilePath.keys()]) t.has(e) || this._hunkShapeByFilePath.delete(e);
          for (const e of [...this._recordByFilePath.keys()]) t.has(e) || this._recordByFilePath.delete(e);
          for (const e of [...this._measuredByKey.keys()]) {
            const n = this._filePathFromKey(e);
            (!n || !t.has(n)) && this._measuredByKey.delete(e);
          }
        }
        dispose() {
          this._factsByFilePath.clear(), this._phaseByFilePath.clear(), this._hunkShapeByFilePath.clear(), this._measuredByKey.clear(), this._recordByFilePath.clear(), super.dispose();
        }
        _updateRecord(t, e, n) {
          const i = this._recordByFilePath.get(t),
            r = this._resolveRecord(t);
          return this._recordByFilePath.set(t, r), i && Math.abs(i.valuePx - r.valuePx) < VM_ || (n?.deferNotify ? queueMicrotask(() => {
            const s = this._recordByFilePath.get(t);
            s && this._onDidChangeRowHeightEmitter.fire({
              filePath: t,
              heightPx: s.valuePx,
              reason: e
            });
          }) : this._onDidChangeRowHeightEmitter.fire({
            filePath: t,
            heightPx: r.valuePx,
            reason: e
          })), r;
        }
        _resolveRecord(t) {
          const e = this._factsByFilePath.get(t),
            n = this._phaseByFilePath.get(t) ?? (e?.isOpen ? {
              kind: "opening",
              floorPx: y3e(0)
            } : {
              kind: "collapsed"
            }),
            i = this._compatibleMeasuredHeight(t, n),
            r = this._hunkShapeByFilePath.get(t),
            s = WaT({
              filePath: t,
              facts: e,
              phase: n,
              measuredPx: i,
              hunkShape: r
            });
          return {
            filePath: t,
            valuePx: s.valuePx,
            source: s.source,
            phase: n
          };
        }
        _compatibleMeasuredHeight(t, e) {
          const n = this._keyForFilePath(t);
          if (!n) return;
          const i = this._measuredByKey.get(n);
          if (i) {
            if (e.kind === "opening" || e.kind === "loadingText") return i.phase.kind === "terminalText" ? i.heightPx : void 0;
            if (e.kind === "terminalText" && i.phase.kind === "terminalText" || e.kind === "terminalPlaceholder" && i.phase.kind === "terminalPlaceholder" && e.reason === i.phase.reason || e.kind === "terminalMedia" && i.phase.kind === "terminalMedia" && e.mediaKind === i.phase.mediaKind) return i.heightPx;
          }
        }
        _setFactOpenState(t, e) {
          const n = this._factsByFilePath.get(t);
          !n || n.isOpen === e || this._factsByFilePath.set(t, {
            ...n,
            isOpen: e
          });
        }
        _setFactWidthBand(t, e) {
          const n = this._factsByFilePath.get(t);
          !n || n.widthBand === e || this._factsByFilePath.set(t, {
            ...n,
            widthBand: e
          });
        }
        _keyForFilePath(t) {
          const e = this._factsByFilePath.get(t);
          if (e) return [e.comparisonMode, e.viewMode, e.wordWrap ? "wrap" : "nowrap", e.widthBand, t].join("\0");
        }
        _filePathFromKey(t) {
          return t.split("\0").at(-1);
        }
      };
    }
  });
function zaT(t) {
  let e,
    n = Number.POSITIVE_INFINITY;
  for (const i of t) i.bottomOffset <= FM_ || i.bottomOffset < n && (n = i.bottomOffset, e = i.filePath);
  return e;
}
var VaT = L({
  "top-visible-file-path.js"() {
    "use strict";

    E(), Dht();
  }
});
function KaT({
  cardTopOffsetPx: t
}) {
  const e = pBn;
  if (!(t >= e)) return t - e;
}