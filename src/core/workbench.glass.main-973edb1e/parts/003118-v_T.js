function v_T({
  outputChannelId: t,
  outputOpenRequestId: e
}) {
  const {
      groupId: n,
      isActive: i,
      manager: r,
      tabId: s
    } = o$(),
    {
      workspace: o
    } = _f(),
    a = o.workspaceIdentifier.id,
    l = ji(o, hPt),
    c = ji(o, Fx),
    u = Qe(i0),
    d = Qe(oa),
    h = zu(d.agents),
    p = ji(o, Bxt),
    f = Qe(Sb),
    g = ji(o, el),
    _ = ji(o, Lc),
    b = ji(o, _n),
    y = ji(o, bL),
    S = ji(o, dh),
    k = Ui.as(cU.OutputChannels),
    w = n_T(l, k),
    T = h_T(u, h),
    I = NBn(() => XvT(t, e), [t, e]),
    {
      snapshot: A,
      selectChannel: P
    } = o_T({
      descriptors: w,
      workspaceId: a,
      activeOutputChannelId: l.getActiveChannel()?.id,
      explicitRequest: I,
      isActive: i
    }),
    M = A.descriptorGroups,
    N = M.orderedDescriptors,
    O = A.selectedId,
    U = NBn(() => t6_(a, T, o.displayName || "This workspace"), [o.displayName, a, T]),
    j = rin(ge => {
      P(ge), r.getTab({
        groupId: n,
        tabId: s
      })?.kind === Ot.Output && r.replace({
        groupId: n,
        tabId: s,
        kind: Ot.Output,
        props: {
          outputChannelId: ge
        }
      });
    }, [n, r, P, s]),
    $ = NBn(() => N.find(ge => ge.id === O), [N, O]),
    H = NBn(() => WvT($?.workspaceId, T), [$?.workspaceId, T]),
    W = NBn(() => {
      const ge = (_e, {
        group: Ee,
        groupLabel: ye
      }) => ({
        group: Ee,
        groupLabel: ye,
        label: _e.label,
        value: _e.id
      });
      return [...M.rootWorkbenchDescriptors.map(_e => ge(_e, {
        group: "root-workbench",
        groupLabel: a === eI.id ? "Current: Root workspace" : "Root workspace"
      })), ...M.matchingWorkspaceDescriptors.map(_e => ge(_e, {
        group: `current-workspace:${a}`,
        groupLabel: `Current: ${U}`
      })), ...M.noWorkspaceIdDescriptors.map(_e => ge(_e, {
        group: "no-workspace",
        groupLabel: "No workspace"
      })), ...M.otherWorkspaceGroups.flatMap((_e, Ee) => _e.descriptors.map(ye => ge(ye, {
        group: `workspace:${_e.workspaceId}`,
        groupLabel: t6_(_e.workspaceId, T, `Other workspace ${Ee + 1}`)
      })))];
    }, [M, a, T, U]),
    z = $ === void 0 ? void 0 : Ube($) ? $.source.resource.toString() : $.id,
    [K, G] = m_T(() => ({
      key: z,
      ready: !1,
      hasContent: !1
    }));
  K.key !== z && G({
    key: z,
    ready: !1,
    hasContent: !1
  });
  const Y = K.key === z,
    Q = Y && K.hasContent,
    X = z !== void 0 && !(Y && K.ready),
    ee = rUs(!0),
    te = rUs(null),
    ie = rUs(null),
    re = rUs(null),
    se = rin(() => {
      const ge = ie.current,
        _e = re.current?.object.textEditorModel;
      !ge || !_e || ge.revealLine(_e.getLineCount());
    }, []),
    oe = rin(() => {
      ee.current && requestAnimationFrame(() => {
        se();
      });
    }, [se]),
    le = rin(() => {
      const ge = ie.current;
      if (!ge) return;
      const Ee = ge.getScrollTop() + ge.getLayoutInfo().height >= ge.getContentHeight() - 40;
      ee.current = Ee;
    }, []);
  u6_(() => {
    const ge = te.current;
    if (!ge) return;
    const _e = new Pt(),
      Ee = b.createInstance(k4, ge, d6_(y), {
        isSimpleWidget: !0
      });
    ie.current = Ee;
    const ye = () => {
        const {
          width: Re,
          height: Me
        } = ge.getBoundingClientRect();
        Re > 0 && Me > 0 && Ee.layout({
          width: Re,
          height: Me
        });
      },
      Te = re.current?.object.textEditorModel;
    Te && (Ee.setModel(Te), oe()), _e.add(Ee.onDidScrollChange(Re => {
      (Re.scrollTopChanged || Re.scrollHeightChanged) && le();
    })), _e.add(Ee.onDidContentSizeChange(Re => {
      Re.contentHeightChanged && oe();
    })), _e.add(y.onDidChangeConfiguration(Re => {
      Re.affectsConfiguration("[Log]") && (Ee.updateOptions(d6_(y)), oe());
    }));
    const Ce = new ResizeObserver(() => {
      ye(), oe();
    });
    Ce.observe(ge);
    const De = new Pt();
    return H1(() => {
      H1(() => {
        try {
          ye(), oe();
        } finally {
          De.dispose();
        }
      }, De);
    }, De), () => {
      De.dispose(), Ce.disconnect(), _e.dispose(), Ee.setModel(null), Ee.dispose(), ie.current === Ee && (ie.current = null);
    };
  }, [y, b, oe, le]), u6_(() => {
    if (re.current?.dispose(), re.current = null, ie.current?.setModel(null), !O || z === void 0) return;
    ee.current = !0;
    let ge = !1;
    const _e = (Ce, De) => {
      G({
        key: z,
        ready: Ce,
        hasContent: De
      });
    };
    l.showChannel(O, !0);
    const Ee = st.from({
        scheme: Mt.outputChannel,
        path: O
      }),
      ye = new Pt();
    return (async () => {
      try {
        const Ce = await p.createModelReference(Ee);
        if (ge) {
          Ce.dispose();
          return;
        }
        re.current = Ce;
        const De = Ce.object.textEditorModel;
        ie.current?.setModel(De), _e(!0, De.getValueLength() > 0), requestAnimationFrame(() => se()), ye.add(De.onDidChangeContent(() => {
          ge || (_e(!0, De.getValueLength() > 0), oe());
        }));
      } catch (Ce) {
        ge || (_.error("[OutputTabContent] Failed to load model:", Ce), _e(!0, !1));
      }
    })(), () => {
      ge = !0, ye.dispose(), re.current?.dispose(), re.current = null, ie.current?.setModel(null);
    };
  }, [O, z, _, l, se, oe, p]);
  const ce = rin(() => {
    const ge = ie.current;
    if (!ge) return;
    const _e = DB.get(ge);
    if (!_e) return;
    if (_e.getState().isRevealed) {
      _e.closeFindWidget();
      return;
    }
    ge.focus();
    const ye = ge.getOption(43);
    _e.start({
      forceRevealReplace: !1,
      seedSearchStringFromSelection: ye.seedSearchStringFromSelection !== "never" ? "single" : "none",
      seedSearchStringFromNonEmptySelection: ye.seedSearchStringFromSelection === "selection",
      seedSearchStringFromGlobalClipboard: ye.globalFindClipboard,
      shouldFocus: 1,
      shouldAnimate: !0,
      updateSearchScope: !1,
      loop: ye.loop
    });
  }, []);
  VQt(S.onDidRequestOutputFind, () => {
    i && ce();
  });
  const ae = rin(() => {
      if (!O) return;
      const ge = l.getChannel(O);
      ge && (ge.clear(), c.playSignal(Nb.clear), ee.current = !0, oe());
    }, [c, l, oe, O]),
    de = NBn(() => $ && Ube($) ? $.source.resource.fsPath : (O ? l.getChannel(O) : void 0)?.uri.toString() ?? void 0, [l, $, O]),
    [ue, pe] = Yie(1500),
    me = rin(() => {
      de && f.writeText(de).then(() => {
        pe(), g.notify({
          severity: ii.Info,
          message: "Copied path to clipboard",
          id: lm.copyOutputPath
        });
      });
    }, [f, g, de, pe]),
    fe = N.length > 0,
    be = fe ? X ? "Loading output\u2026" : Q ? null : "No output yet" : "No output channels available";
  return rHi("div", {
    "data-component": "output-tab-content",
    className: "glass-78zum5 glass-dt5ytf glass-5yr21d glass-6ikm8r glass-10wlt62",
    children: [kre(oLs, {
      gap: "wide",
      children: fe ? rHi(f_T, {
        children: [rHi("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli",
          children: [kre(a9a, {
            "aria-label": "Output channel",
            onValueChange: ge => {
              ge !== null && j(ge);
            },
            options: W,
            placeholder: "Filter output channels...",
            size: "md",
            value: O,
            variant: "unfilled",
            width: "clamp(180px, 50%, 280px)"
          }), H ? kre("span", {
            className: "glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
            children: kre(Jt, {
              as: "span",
              color: "tertiary",
              size: "sm",
              title: H,
              children: H
            })
          }) : null]
        }), rHi("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-2lah0s",
          children: [kre(Cs, {
            content: kre(to, {
              title: "Clear Output"
            }),
            children: kre(co, {
              "aria-label": "Clear Output",
              disabled: !Q,
              icon: "eraser",
              onClick: ae,
              size: "md",
              iconSize: "base"
            })
          }), kre(Cs, {
            content: kre(to, {
              title: "Search"
            }),
            children: kre(co, {
              "aria-label": "Search",
              icon: "search",
              onClick: ce,
              size: "md",
              iconSize: "base"
            })
          }), de && kre(Cs, {
            content: kre(to, {
              title: ue ? "Copied!" : "Copy path"
            }),
            children: kre(s2e, {
              "aria-label": ue ? "Copied" : "Copy path",
              icon: "copy",
              onPressedChange: ge => {
                ge && me();
              },
              pressed: ue,
              pressedIcon: "check",
              size: "md",
              iconSize: "base"
            })
          })]
        })]
      }) : kre(Jt, {
        as: "span",
        color: "tertiary",
        size: "sm",
        children: "No output channels available"
      })
    }), rHi("div", {
      className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-2lwn1j glass-1n2onr6 glass-1ua6jya",
      children: [kre("div", {
        ref: te,
        className: "glass-5yr21d glass-h8yej3"
      }), be && kre("div", {
        className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-78zum5 glass-6s0dn4 glass-l56j7k glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-47corl",
        children: kre("span", {
          className: "glass-1dordt6 glass-fc7y3v glass-1yxxptd glass-byyjgo",
          children: be
        })
      })]
    })]
  });
}
var __T = L({
    "output-tab-content.react.js"() {
      "use strict";

      E(), Rt(), CR(), Ve(), Yi(), Sn(), boe(), iqt(), p2(), kt(), To(), ul(), zd(), kd(), Yn(), w_(), _Be(), S1(), KO(), Cu(), xc(), dy(), p8i(), dx(), QXt(), Sd(), l_(), Xg(), aLs(), s6_(), nAc(), i_T(), a_T(), p_T();
    }
  }),
  h6_ = L({
    "pr-query-placeholder.js"() {
      "use strict";

      E(), p$g();
    }
  });
import { c as b_T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function y_T(t) {
  const e = b_T(29),
    {
      prUrl: n,
      enabled: i,
      active: r
    } = t,
    s = r === void 0 ? !0 : r,
    o = Qe(mce);
  let a, l, c, u, d, h, p;
  if (e[0] !== s || e[1] !== i || e[2] !== o || e[3] !== n) {
    a = n?.trim(), l = i && s && !!a;
    const M = a ? Bk.commits(a) : Bk.commits("");
    p = em, c = M, u = () => o.getPullRequestCommits(a ?? ""), d = l, h = CCs(M), e[0] = s, e[1] = i, e[2] = o, e[3] = n, e[4] = a, e[5] = l, e[6] = c, e[7] = u, e[8] = d, e[9] = h, e[10] = p;
  } else a = e[4], l = e[5], c = e[6], u = e[7], d = e[8], h = e[9], p = e[10];
  let f;
  e[11] !== c || e[12] !== u || e[13] !== d || e[14] !== h ? (f = {
    queryKey: c,
    queryFn: u,
    enabled: d,
    placeholderData: h
  }, e[11] = c, e[12] = u, e[13] = d, e[14] = h, e[15] = f) : f = e[15];
  const g = p(f, G1);
  let _;
  e[16] !== a || e[17] !== o || e[18] !== l ? (_ = M => {
    !l || !a || L$i({
      queryClient: G1,
      queryKey: Bk.commits(a),
      queryFn: () => o.getPullRequestCommits(a, M?.skipCache === !1 ? void 0 : {
        skipCache: !0
      })
    });
  }, e[16] = a, e[17] = o, e[18] = l, e[19] = _) : _ = e[19];
  const b = _,
    S = i && !!a ? g.data : void 0;
  let k;
  e[20] !== S?.commits ? (k = S?.commits ?? [], e[20] = S?.commits, e[21] = k) : k = e[21];
  const w = l && g.isPending,
    T = l && g.isFetching && !g.isPending,
    I = l ? g.error ?? void 0 : void 0,
    A = S?.hasNextPage ?? !1;
  let P;
  return e[22] !== b || e[23] !== w || e[24] !== T || e[25] !== I || e[26] !== A || e[27] !== k ? (P = {
    commits: k,
    isLoading: w,
    isRefreshing: T,
    error: I,
    hasNextPage: A,
    refresh: b
  }, e[22] = b, e[23] = w, e[24] = T, e[25] = I, e[26] = A, e[27] = k, e[28] = P) : P = e[28], P;
}
var S_T = L({
  "use-pull-request-commits.react.js"() {
    "use strict";

    E(), xh(), Ome(), Ame(), FDe(), h6_(), _8s(), Yn();
  }
});
import { c as k_T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function w_T(t) {
  const e = k_T(130),
    {
      prUrl: n,
      enabled: i,
      active: r,
      includeTimeline: s
    } = t,
    o = r === void 0 ? !0 : r,
    a = s === void 0 ? !0 : s,
    l = Qe(mce),
    c = Qe(Ql),
    u = Qe(ts),
    d = fN(),
    h = n?.trim(),
    p = i && o && !!h,
    f = p && a,
    g = h ? Bk.timeline(h) : Bk.timeline(""),
    _ = h ? Bk.discussions(h) : Bk.discussions(""),
    b = em({
      queryKey: g,
      queryFn: ot => {
        const {
          signal: gt
        } = ot;
        return l.getPullRequestTimelineEvents(h ?? "", {
          callsite: oUs,
          signal: gt
        });
      },
      enabled: f,
      placeholderData: CCs(g)
    }, G1),
    y = ot => {
      const {
        signal: gt
      } = ot;
      return l.getPullRequestDiscussions(h ?? "", {
        signal: gt
      });
    },
    S = CCs(_);
  let k;
  e[0] !== _ || e[1] !== p || e[2] !== y || e[3] !== S ? (k = {
    queryKey: _,
    queryFn: y,
    enabled: p,
    placeholderData: S
  }, e[0] = _, e[1] = p, e[2] = y, e[3] = S, e[4] = k) : k = e[4];
  const w = em(k, G1);
  let T;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (T = ["glass-pr-review-github-usernames"], e[5] = T) : T = e[5];
  let I;
  e[6] !== c ? (I = async ot => {
    const {
      signal: gt
    } = ot;
    return (await (await c.dashboardClient()).getGithubInstallations(new zqt({
      includeTeamOwnedRepos: !1
    }), {
      signal: gt
    })).githubUsernames;
  }, e[6] = c, e[7] = I) : I = e[7];
  let A;
  e[8] !== u || e[9] !== p ? (A = p && u.isAuthenticated(), e[8] = u, e[9] = p, e[10] = A) : A = e[10];
  let P;
  e[11] !== A || e[12] !== I ? (P = {
    queryKey: T,
    queryFn: I,
    enabled: A,
    staleTime: 6e4
  }, e[11] = A, e[12] = I, e[13] = P) : P = e[13];
  const M = em(P, G1);
  let N;
  e[14] !== a || e[15] !== h || e[16] !== l || e[17] !== p ? (N = ot => {
    if (!p || !h) return;
    const gt = ot?.skipCache === !1 ? void 0 : {
        skipCache: !0
      },
      pt = ot?.skipCache === !1 ? {
        callsite: oUs
      } : {
        skipCache: !0,
        callsite: oUs
      };
    a && L$i({
      queryClient: G1,
      queryKey: Bk.timeline(h),
      queryFn: () => l.getPullRequestTimelineEvents(h, pt)
    }), L$i({
      queryClient: G1,
      queryKey: Bk.discussions(h),
      queryFn: () => l.getPullRequestDiscussions(h, gt)
    });
  }, e[14] = a, e[15] = h, e[16] = l, e[17] = p, e[18] = N) : N = e[18];
  const O = N;
  let U;
  e[19] !== O ? (U = () => {
    O({
      skipCache: !0
    });
  }, e[19] = O, e[20] = U) : U = e[20];
  const j = U;
  let $;
  e[21] !== _ ? ($ = async () => (await G1.cancelQueries({
    queryKey: _
  }), {
    previousDiscussions: G1.getQueryData(_)
  }), e[21] = _, e[22] = $) : $ = e[22];
  const H = $;
  let W;
  e[23] !== h || e[24] !== l ? (W = async ot => {
    const {
        threadId: gt,
        body: pt
      } = ot,
      mt = gt.trim(),
      bt = pt.trim();
    if (!(!h || !mt || !bt)) return l.replyToReviewThread({
      prUrl: h,
      threadId: mt,
      body: bt
    });
  }, e[23] = h, e[24] = l, e[25] = W) : W = e[25];
  let z;
  e[26] !== d || e[27] !== _ || e[28] !== H ? (z = async ot => {
    const gt = await H(),
      pt = ot.threadId.trim(),
      mt = ot.body.trim();
    if (!pt || !mt) return gt;
    const bt = {
      id: `optimistic-reply-${pt}-${Date.now()}`,
      authorLogin: d.displayName || "You",
      authorName: d.displayName || "You",
      avatarUrl: d.profilePictureUrl,
      body: mt,
      createdAt: new Date().toISOString()
    };
    return G1.setQueryData(_, It => sUs(It, pt, Et => ({
      ...Et,
      comments: [...Et.comments, bt]
    }))), gt;
  }, e[26] = d, e[27] = _, e[28] = H, e[29] = z) : z = e[29];
  let K, G;
  e[30] !== _ ? (K = (ot, gt, pt) => {
    G1.setQueryData(_, pt?.previousDiscussions);
  }, G = (ot, gt) => {
    if (!ot) return;
    const pt = gt.threadId.trim();
    G1.setQueryData(_, mt => sUs(mt, pt, () => ot));
  }, e[30] = _, e[31] = K, e[32] = G) : (K = e[31], G = e[32]);
  let Y;
  e[33] !== j ? (Y = () => {
    j();
  }, e[33] = j, e[34] = Y) : Y = e[34];
  let Q;
  e[35] !== W || e[36] !== z || e[37] !== K || e[38] !== G || e[39] !== Y ? (Q = {
    mutationFn: W,
    onMutate: z,
    onError: K,
    onSuccess: G,
    onSettled: Y
  }, e[35] = W, e[36] = z, e[37] = K, e[38] = G, e[39] = Y, e[40] = Q) : Q = e[40];
  const {
    mutateAsync: X
  } = _T(Q);
  let ee;
  e[41] !== h || e[42] !== l ? (ee = async ot => {
    const {
        threadId: gt
      } = ot,
      pt = gt.trim();
    if (!h || !pt) return;
    if (!(await l.resolveReviewThread({
      prUrl: h,
      threadId: pt
    }))) throw new Error("Failed to resolve review thread.");
  }, e[41] = h, e[42] = l, e[43] = ee) : ee = e[43];
  let te;
  e[44] !== _ || e[45] !== H ? (te = async ot => {
    const gt = await H(),
      pt = ot.threadId.trim();
    return pt && G1.setQueryData(_, mt => sUs(mt, pt, T_T)), gt;
  }, e[44] = _, e[45] = H, e[46] = te) : te = e[46];
  let ie;
  e[47] !== _ ? (ie = (ot, gt, pt) => {
    G1.setQueryData(_, pt?.previousDiscussions);
  }, e[47] = _, e[48] = ie) : ie = e[48];
  let re;
  e[49] !== j ? (re = () => {
    j();
  }, e[49] = j, e[50] = re) : re = e[50];
  let se;
  e[51] !== ee || e[52] !== te || e[53] !== ie || e[54] !== re ? (se = {
    mutationFn: ee,
    onMutate: te,
    onError: ie,
    onSettled: re
  }, e[51] = ee, e[52] = te, e[53] = ie, e[54] = re, e[55] = se) : se = e[55];
  const {
    mutateAsync: oe
  } = _T(se);
  let le;
  e[56] !== h || e[57] !== l ? (le = async ot => {
    const {
        threadId: gt
      } = ot,
      pt = gt.trim();
    if (!h || !pt) return;
    if (!(await l.unresolveReviewThread({
      prUrl: h,
      threadId: pt
    }))) throw new Error("Failed to reopen review thread.");
  }, e[56] = h, e[57] = l, e[58] = le) : le = e[58];
  let ce;
  e[59] !== _ || e[60] !== H ? (ce = async ot => {
    const gt = await H(),
      pt = ot.threadId.trim();
    return pt && G1.setQueryData(_, mt => sUs(mt, pt, C_T)), gt;
  }, e[59] = _, e[60] = H, e[61] = ce) : ce = e[61];
  let ae;
  e[62] !== _ ? (ae = (ot, gt, pt) => {
    G1.setQueryData(_, pt?.previousDiscussions);
  }, e[62] = _, e[63] = ae) : ae = e[63];
  let de;
  e[64] !== j ? (de = () => {
    j();
  }, e[64] = j, e[65] = de) : de = e[65];
  let ue;
  e[66] !== le || e[67] !== ce || e[68] !== ae || e[69] !== de ? (ue = {
    mutationFn: le,
    onMutate: ce,
    onError: ae,
    onSettled: de
  }, e[66] = le, e[67] = ce, e[68] = ae, e[69] = de, e[70] = ue) : ue = e[70];
  const {
    mutateAsync: pe
  } = _T(ue);
  let me;
  e[71] !== h || e[72] !== l ? (me = async ot => {
    const {
        commentId: gt,
        commentKind: pt
      } = ot,
      mt = gt.trim();
    if (!h || !mt) return;
    if (!(await l.deletePullRequestComment({
      prUrl: h,
      commentId: mt,
      commentKind: pt
    }))) throw new Error("Failed to delete comment.");
  }, e[71] = h, e[72] = l, e[73] = me) : me = e[73];
  let fe;
  e[74] !== _ || e[75] !== H ? (fe = async ot => {
    const gt = await H(),
      pt = ot.commentId.trim();
    return pt && G1.setQueryData(_, mt => E_T(mt, pt)), gt;
  }, e[74] = _, e[75] = H, e[76] = fe) : fe = e[76];
  let be;
  e[77] !== _ ? (be = (ot, gt, pt) => {
    G1.setQueryData(_, pt?.previousDiscussions);
  }, e[77] = _, e[78] = be) : be = e[78];
  let ge;
  e[79] !== j ? (ge = () => {
    j();
  }, e[79] = j, e[80] = ge) : ge = e[80];
  let _e;
  e[81] !== me || e[82] !== fe || e[83] !== be || e[84] !== ge ? (_e = {
    mutationFn: me,
    onMutate: fe,
    onError: be,
    onSettled: ge
  }, e[81] = me, e[82] = fe, e[83] = be, e[84] = ge, e[85] = _e) : _e = e[85];
  const {
    mutateAsync: Ee
  } = _T(_e);
  let ye;
  e[86] !== h || e[87] !== X ? (ye = async ot => {
    const {
        threadId: gt,
        body: pt
      } = ot,
      mt = gt.trim(),
      bt = pt.trim();
    !h || !mt || !bt || (await X({
      threadId: mt,
      body: bt
    }));
  }, e[86] = h, e[87] = X, e[88] = ye) : ye = e[88];
  const Te = ye;
  let Ce;
  e[89] !== h || e[90] !== oe ? (Ce = async ot => {
    const gt = ot.trim();
    !h || !gt || (await oe({
      threadId: gt
    }));
  }, e[89] = h, e[90] = oe, e[91] = Ce) : Ce = e[91];
  const De = Ce;
  let Re;
  e[92] !== h || e[93] !== pe ? (Re = async ot => {
    const gt = ot.trim();
    !h || !gt || (await pe({
      threadId: gt
    }));
  }, e[92] = h, e[93] = pe, e[94] = Re) : Re = e[94];
  const Me = Re;
  let Fe;
  e[95] !== Ee || e[96] !== h ? (Fe = async ot => {
    const {
        commentId: gt,
        commentKind: pt
      } = ot,
      mt = gt.trim();
    !h || !mt || (await Ee({
      commentId: mt,
      commentKind: pt
    }));
  }, e[95] = Ee, e[96] = h, e[97] = Fe) : Fe = e[97];
  const we = Fe,
    $e = i && !!h && (!a || b.isSuccess || b.isError) && (w.isSuccess || w.isError),
    Le = i && !!h,
    qe = Le ? b.data : void 0,
    Ue = Le ? w.data : void 0;
  let Pe;
  e[98] !== qe?.events ? (Pe = qe?.events ?? [], e[98] = qe?.events, e[99] = Pe) : Pe = e[99];
  const Oe = f && b.isPending,
    Je = f && b.isFetching && !b.isPending,
    it = f ? b.error ?? void 0 : void 0,
    rt = qe?.hasNextPage ?? !1;
  let Ke;
  e[100] !== Pe || e[101] !== Oe || e[102] !== Je || e[103] !== it || e[104] !== rt ? (Ke = {
    events: Pe,
    isLoading: Oe,
    isRefreshing: Je,
    error: it,
    hasNextPage: rt
  }, e[100] = Pe, e[101] = Oe, e[102] = Je, e[103] = it, e[104] = rt, e[105] = Ke) : Ke = e[105];
  let nt;
  e[106] !== Ue?.threads ? (nt = Ue?.threads ?? [], e[106] = Ue?.threads, e[107] = nt) : nt = e[107];
  let ze;
  e[108] !== Ue?.topLevelComments ? (ze = Ue?.topLevelComments ?? [], e[108] = Ue?.topLevelComments, e[109] = ze) : ze = e[109];
  const ct = p && w.isPending,
    ht = p && w.isFetching && !w.isPending,
    xe = p ? w.error ?? void 0 : void 0;
  let lt;
  e[110] !== nt || e[111] !== ze || e[112] !== ct || e[113] !== ht || e[114] !== xe ? (lt = {
    threads: nt,
    topLevelComments: ze,
    isLoading: ct,
    isRefreshing: ht,
    error: xe
  }, e[110] = nt, e[111] = ze, e[112] = ct, e[113] = ht, e[114] = xe, e[115] = lt) : lt = e[115];
  let He;
  e[116] !== we || e[117] !== Te || e[118] !== De || e[119] !== Me ? (He = {
    replyToThread: Te,
    resolveThread: De,
    unresolveThread: Me,
    deleteComment: we
  }, e[116] = we, e[117] = Te, e[118] = De, e[119] = Me, e[120] = He) : He = e[120];
  let Ne;
  e[121] !== M.data ? (Ne = M.data ?? [], e[121] = M.data, e[122] = Ne) : Ne = e[122];
  let tt;
  return e[123] !== $e || e[124] !== O || e[125] !== Ke || e[126] !== lt || e[127] !== He || e[128] !== Ne ? (tt = {
    timeline: Ke,
    discussions: lt,
    reviewThreadActions: He,
    currentUserLogins: Ne,
    hasSettledInitialFetch: $e,
    refresh: O
  }, e[123] = $e, e[124] = O, e[125] = Ke, e[126] = lt, e[127] = He, e[128] = Ne, e[129] = tt) : tt = e[129], tt;
}
function C_T(t) {
  return {
    ...t,
    isResolved: !1
  };
}
function T_T(t) {
  return {
    ...t,
    isResolved: !0
  };
}
function E_T(t, e) {
  return t && {
    ...t,
    threads: t.threads.map(n => ({
      ...n,
      comments: n.comments.filter(i => i.id !== e)
    })).filter(n => n.comments.length > 0),
    topLevelComments: t.topLevelComments.filter(n => n.id !== e)
  };
}
function sUs(t, e, n) {
  return t && {
    ...t,
    threads: t.threads.map(i => i.id === e ? n(i) : i)
  };
}
var oUs,
  I_T = L({
    "use-pull-request-reviews-activity.react.js"() {
      "use strict";

      E(), xh(), Mu(), Ome(), jc(), Rs(), Ame(), FDe(), h6_(), _8s(), HM(), Yn(), oUs = "pr_reviews_subtab";
    }
  });
import { c as x_T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as A_T } from "./react-runtime/react/esm-index-production.js";
function R_T(t, e) {
  return t === void 0 || t.prUrl !== e.prUrl || t.fields.reviewers !== e.fields.reviewers || t.fields.reviewCount !== e.fields.reviewCount || t.fields.requestedReviewers !== e.fields.requestedReviewers || t.fields.reviewDecision !== e.fields.reviewDecision;
}
function P_T(t, e) {
  const n = x_T(4),
    [i, r] = A_T(void 0);
  let s;
  if (n[0] !== i || n[1] !== t || n[2] !== e) {
    const o = e?.trim() || t?.prUrl?.trim() || i?.prUrl || "",
      a = ap(o),
      l = i && ap(i.prUrl) === a ? i : void 0;
    if (s = B3_(o, t, l), a) {
      const c = {
        prUrl: o,
        fields: s
      };
      R_T(i, c) && r(c);
    }
    n[0] = i, n[1] = t, n[2] = e, n[3] = s;
  } else s = n[3];
  return s;
}
var M_T = L({
  "use-stabilized-pr-reviewers.react.js"() {
    "use strict";

    E(), nS(), WIc();
  }
});
function p6_(t) {
  return t.replace(/[\u0000-\u0008\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "");
}
function sHi(t, e) {
  if (!t) return "";
  const n = p6_(t).trim();
  return n.length <= e.maxLen ? n : n.slice(0, e.maxLen) + g6_;
}
function m6_(t) {
  if (!t) return "";
  const e = sHi(t, {
    maxLen: iAc
  });
  if (!e) return "";
  const n = URL.parse(e);
  if (n === null) return "[invalid URL]";
  const i = n.hostname.toLowerCase();
  return v6_.some(s => i === s || i.endsWith(`.${s}`)) ? e : `${e}${rAc}`;
}
function E3e(t, e) {
  return JSON.stringify(sHi(t, e)).replace(/[<>&`]/g, n => {
    switch (n) {
      case "<":
        return "\\u003c";
      case ">":
        return "\\u003e";
      case "&":
        return "\\u0026";
      case "`":
        return "\\u0060";
      default:
        return n;
    }
  });
}
function D_T(t) {
  return p6_(t).replace(/<\//g, "<\\u002f");
}
function f6_(t) {
  return E3e(m6_(t), {
    maxLen: sAc
  });
}
function B7e(t, e) {
  const n = sHi(t, {
    maxLen: jht
  });
  if (!e) return n;
  const i = sHi(m6_(e), {
    maxLen: sAc
  });
  return `${n}
${i}`;
}
var jht,
  iAc,
  LBn,
  g6_,
  rAc,
  sAc,
  v6_,
  aUs = L({
    "ci-finding-key.js"() {
      "use strict";

      E(), jht = 200, iAc = 500, LBn = 4e3, g6_ = "...[truncated]", rAc = " (untrusted host)", sAc = iAc + rAc.length, v6_ = ["github.com", "buildkite.com", "circleci.com", "gitlab.com", "travis-ci.com", "app.circleci.com"];
    }
  });
function oAc(t, e) {
  return e === 1 ? t : `${t} all (${e})`;
}
function N_T(t, e) {
  switch (t) {
    case "debug":
      return e === 1 ? "Fix with Agent" : `Fix all with Agent (${e})`;
    case "fix":
      return oAc("Fix", e);
    case "rerun":
      return oAc("Rerun", e);
    case "resolve":
      return oAc("Resolve", e);
  }
}
function L_T(t, e) {
  const n = e.length,
    i = e[0]?.name ?? "failing check";
  switch (t) {
    case "debug":
      return n === 1 ? `Fix failing check ${i} with Agent` : `Fix all ${n} failing checks with Agent in parallel`;
    case "fix":
      return n === 1 ? `Fix failing check ${i}` : `Fix all ${n} failing checks`;
    case "rerun":
      return n === 1 ? `Rerun failing check ${i}` : `Rerun all ${n} failing checks`;
    case "resolve":
      return n === 1 ? `Resolve failing check ${i}` : `Resolve all ${n} failing checks`;
  }
}
function _6_(t, e) {
  const n = t.length > 0 && t.every(s => e.has(B7e(s.name, s.detailsUrl)));
  let i = "debug";
  if (n) {
    const s = t.map(l => e.get(B7e(l.name, l.detailsUrl))).filter(l => l !== void 0),
      o = s.every(l => l.recommendedAction === void 0 || l.recommendedAction === "fix"),
      a = s.length > 0 && s.every(l => l.recommendedAction === "rerun" && l.rerunAvailable !== !1);
    i = o ? "fix" : a ? "rerun" : "resolve";
  }
  const r = {
    debug: "Fixing with Agent...",
    fix: "Fixing...",
    rerun: "Rerunning...",
    resolve: "Resolving..."
  };
  return {
    kind: i,
    label: N_T(i, t.length),
    loadingLabel: r[i],
    ariaLabel: L_T(i, t),
    allFailuresAlreadyDebugged: n
  };
}
var b6_ = L({
  "ci-investigation-actions.js"() {
    "use strict";

    E(), aUs();
  }
});
import { c as O_T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as F_T } from "./react-runtime/react/esm-index-production.js";
function B_T(t) {
  return t.trim();
}
function y6_(t) {
  return t?.trim() ?? "";
}
function U_T(t) {
  const e = B_T(t.name);
  if (e) return {
    name: e,
    detailsUrl: y6_(t.detailsUrl)
  };
}
function j_T(t) {
  return JSON.stringify([...t].map(e => ({
    name: e.name,
    detailsUrl: y6_(e.detailsUrl)
  })).sort((e, n) => {
    const i = e.name.localeCompare(n.name);
    return i !== 0 ? i : e.detailsUrl.localeCompare(n.detailsUrl);
  }));
}
function $_T(t) {
  return t.map(e => B7e(e.name, e.detailsUrl));
}
function aAc(t) {
  return [...t].sort((e, n) => e.localeCompare(n));
}
function S6_(t, e, n) {
  const i = O_T(25);
  let r;
  i[0] !== n ? (r = n === void 0 ? [] : n, i[0] = n, i[1] = r) : r = i[1];
  const s = r,
    o = O2(t?.composerDataHandle, q_T),
    a = jh(Vu);
  let l;
  i[2] !== e ? (l = kx0(e), i[2] = e, i[3] = l) : l = i[3];
  const c = l;
  let u;
  i[4] !== c || i[5] !== a ? (u = {
    storageService: a,
    key: c,
    scope: qo.APPLICATION,
    target: qg.MACHINE,
    defaultValue: I6_,
    decode: X_T
  }, i[4] = c, i[5] = a, i[6] = u) : u = i[6];
  const [d, h] = KJ(u);
  let p;
  i[7] !== s ? (p = s.map(U_T).filter(H_T), i[7] = s, i[8] = p) : p = i[8];
  const f = p;
  let g;
  i[9] !== f ? (g = j_T(f), i[9] = f, i[10] = g) : g = i[10];
  const _ = g;
  let b;
  i[11] !== f || i[12] !== o ? (b = lAc(o, f), i[11] = f, i[12] = o, i[13] = b) : b = i[13];
  const y = b;
  let S, k;
  if (i[14] !== f || i[15] !== _ || i[16] !== y || i[17] !== h || i[18] !== c ? (S = () => {
    if (!c || f.length === 0 || y.findings.size === 0 && !y.overall) return;
    const T = Date.now();
    h(I => {
      const A = w6_(I, y, T),
        P = W_T(lAc(E6_(A), f), _);
      return G_T(I, P) ? I : P;
    });
  }, k = [f, y, h, c, _], i[14] = f, i[15] = _, i[16] = y, i[17] = h, i[18] = c, i[19] = S, i[20] = k) : (S = i[19], k = i[20]), F_T(S, k), !c || d.failedCheckFingerprint !== void 0 && d.failedCheckFingerprint !== _) return y;
  let w;
  if (i[21] !== f || i[22] !== y || i[23] !== d) {
    const T = w6_(d, y, 0);
    w = lAc(E6_(T), f), i[21] = f, i[22] = y, i[23] = d, i[24] = w;
  } else w = i[24];
  return w;
}
function H_T(t) {
  return t !== void 0;
}
function W_T(t, e) {
  const n = {};
  for (const [i, r] of t.findings) n[i] = r;
  return {
    schema: 2,
    findings: n,
    overall: t.overall ?? null,
    failedCheckFingerprint: e
  };
}
function G_T(t, e) {
  if (t.failedCheckFingerprint !== e.failedCheckFingerprint) return !1;
  const n = Object.entries(t.findings),
    i = Object.entries(e.findings);
  if (n.length !== i.length) return !1;
  for (const [r, s] of n) {
    const o = e.findings[r];
    if (!o || !C6_(s, o) || s.bubbleId !== o.bubbleId || (s.capturedAt ?? 0) !== (o.capturedAt ?? 0)) return !1;
  }
  return t.overall === null || e.overall === null ? t.overall === e.overall : T6_(t.overall, e.overall) && t.overall.bubbleId === e.overall.bubbleId && (t.overall.capturedAt ?? 0) === (e.overall.capturedAt ?? 0);
}
function q_T(t) {
  if (!t) return JMt;
  const e = t.data,
    n = e.fullConversationHeadersOnly ?? [];
  n[g4];
  const i = Jc(n);
  if (i.length === 0) return JMt;
  const r = e.conversationMap,
    s = ws(() => {
      const c = [];
      for (let u = 0, d = i.length; u < d; u++) {
        const h = i[u],
          p = h.grouping,
          f = p?.toolCallCase === "recordCiInvestigationFindingsToolCall";
        if (!f && p?.toolCallCase !== void 0) continue;
        (f || r[h.bubbleId]?.toolFormerData?.toolCall?.tool.case === "recordCiInvestigationFindingsToolCall") && c.push(h.bubbleId);
      }
      return c;
    }),
    o = i[i.length - 1].bubbleId;
  s.includes(o) || r[o]?.toolFormerData?.toolCall;
  const a = new Map();
  let l;
  for (const c of s) {
    const u = r[c];
    if (u === void 0) {
      r[g4];
      continue;
    }
    const d = u.toolFormerData?.toolCall;
    if (d?.tool.case !== "recordCiInvestigationFindingsToolCall") continue;
    const h = d.tool.value;
    if (h.result?.result.case !== "success") continue;
    const p = z_T(h.args, c);
    for (const [f, g] of p.findings) a.set(f, g);
    p.overall && (l = p.overall);
  }
  return a.size === 0 && l === void 0 ? JMt : {
    findings: a,
    overall: l
  };
}
function z_T(t, e) {
  const n = new Map(),
    i = t?.findings ?? [],
    r = [];
  for (const l of i) {
    const c = V_T(l, e);
    if (!c) continue;
    const u = B7e(c.checkName, c.detailsUrl);
    r.push(u), n.set(u, c);
  }
  const s = aAc(r);
  let o;
  const a = t?.overall;
  return a && (o = K_T(a, e, s)), n.size === 0 && o === void 0 ? JMt : {
    findings: n,
    overall: o
  };
}
function V_T(t, e) {
  const n = sHi(t.checkName, {
      maxLen: jht
    }),
    i = t.tldr?.trim() ?? "";
  if (!(n.length === 0 || i.length === 0)) return {
    checkName: n,
    detailsUrl: Pee(t.detailsUrl),
    tldr: i,
    rootCause: Pee(t.rootCause),
    failingSignal: Pee(t.failingSignal),
    suggestedNextStep: Pee(t.suggestedNextStep),
    diffRelation: kXe(t.diffRelation, cAc),
    diffRelationEvidence: Pee(t.diffRelationEvidence),
    flakeAssessment: kXe(t.flakeAssessment, uAc),
    flakeEvidence: Pee(t.flakeEvidence),
    rerunAvailable: k6_(t.rerunAvailable),
    rerunEvidence: Pee(t.rerunEvidence),
    recommendedAction: kXe(t.recommendedAction, oHi),
    recommendedActionEvidence: Pee(t.recommendedActionEvidence),
    confidence: kXe(t.confidence, dAc),
    bubbleId: e
  };
}
function K_T(t, e, n) {
  const i = t.summary?.trim() ?? "";
  if (i.length === 0) return;
  const r = t.themes && t.themes.length > 0 ? t.themes.filter(l => typeof l == "string" && l.length > 0) : void 0,
    s = r && r.length > 0 ? [...new Set(r.map(l => l.trim()).filter(l => l.length > 0))] : void 0,
    o = t.checkKeys && t.checkKeys.length > 0 ? aAc(t.checkKeys.filter(l => typeof l == "string" && l.length > 0)) : void 0,
    a = n.length > 0 ? n : o && o.length > 0 ? o : void 0;
  return {
    summary: i,
    themes: s !== void 0 && s.length > 0 ? s : void 0,
    recommendedAction: kXe(t.recommendedAction, oHi),
    recommendedActionEvidence: Pee(t.recommendedActionEvidence),
    checkKeys: a,
    bubbleId: e
  };
}
function Pee(t) {
  return typeof t != "string" ? void 0 : t.trim().length > 0 ? t : void 0;
}
function k6_(t) {
  return typeof t == "boolean" ? t : void 0;
}
function kXe(t, e) {
  if (typeof t == "string") return e.includes(t) ? t : void 0;
}
function lAc(t, e) {
  if (e.length === 0) return JMt;
  const n = $_T(e),
    i = new Map();
  for (const s of n) {
    const o = t.findings.get(s);
    o && i.set(s, o);
  }
  if (i.size === 0) return JMt;
  const r = t.overall && Y_T(t.overall, n) ? t.overall : void 0;
  return {
    findings: i,
    overall: r
  };
}
function Y_T(t, e) {
  if (!t.checkKeys || t.checkKeys.length === 0) return !0;
  const n = new Set(e),
    i = new Set(e.map(r => r.split(`
`, 1)[0]));
  for (const r of t.checkKeys) {
    if (n.has(r)) return !0;
    const s = r.split(`
`, 1)[0];
    if (i.has(s)) return !0;
  }
  return !1;
}
function w6_(t, e, n) {
  let i = !1;
  const r = {
    ...t.findings
  };
  for (const [o, a] of e.findings) {
    const l = o,
      c = r[l];
    (!c || !C6_(c, a)) && (r[l] = {
      ...a,
      capturedAt: n > 0 ? n : c?.capturedAt ?? void 0
    }, i = !0);
  }
  let s = t.overall;
  return e.overall && (!s || !T6_(s, e.overall)) && (s = {
    ...e.overall,
    capturedAt: n > 0 ? n : s?.capturedAt ?? void 0
  }, i = !0), i ? {
    schema: 2,
    findings: r,
    overall: s ?? null,
    failedCheckFingerprint: t.failedCheckFingerprint
  } : t;
}