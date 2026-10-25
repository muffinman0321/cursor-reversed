var $au = gl("glassWindowLanguageService"),
  Hau = class {
    constructor(t) {
      this._languageService = t;
    }
    get languageIdCodec() {
      return this._languageService.languageIdCodec;
    }
    isRegisteredLanguageId(t) {
      return this._languageService.isRegisteredLanguageId(t);
    }
    getLanguageIdByLanguageName(t) {
      return this._languageService.getLanguageIdByLanguageName(t);
    }
    guessLanguageIdByFilepathOrFirstLine(t, e) {
      return this._languageService.guessLanguageIdByFilepathOrFirstLine(t, e);
    }
  };
Hau = Ae([F(0, _Ee)], Hau), Cn($au, Hau, 1, 1), CL(), Yn();
import { jsx as Rq, jsxs as SXb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hCx(t) {
  const e = Hwx(11),
    {
      glassThemeService: n,
      rootWorkspace: i,
      workspaceCollectionService: r
    } = t,
    s = Qe(z1e),
    o = Qe(oa),
    a = Qe(Jp),
    l = Qe($au);
  let c;
  e[0] !== i || e[1] !== r ? (c = {
    workspace: i,
    workspaceCollectionService: r
  }, e[0] = i, e[1] = r, e[2] = c) : c = e[2];
  const u = c;
  let d, h;
  e[3] !== o || e[4] !== a || e[5] !== s || e[6] !== n || e[7] !== l || e[8] !== u ? (d = () => {
    const p = s.onDidOpenChatPopout(f => {
      const {
        agentIdReactive: g,
        auxiliaryWindow: _,
        disposables: b
      } = f;
      b.add(On(() => {
        const y = g.value;
        a.getActiveAgentId() !== y && o.discardDraftIfEmpty(y);
      })), KGs({
        auxiliaryWindow: _,
        disposables: b,
        render: y => {
          const S = new Cvs();
          b.add(YVf(_.window, S));
          const k = Rq(mF, {
            root: y,
            children: Rq(l8v, {
              service: n,
              children: Rq(tKr, {
                children: Rq($It, {
                  services: u,
                  children: Rq(pTl, {
                    languageService: l,
                    children: Rq(Gzb, {
                      children: Rq(Tqb, {
                        children: Rq(RWl, {
                          children: Rq(civ, {
                            children: Rq(mMn, {
                              children: Rq(z3s, {
                                value: o,
                                children: SXb(Pga, {
                                  variant: "cursor-mixed",
                                  children: [Rq($As.Provider, {
                                    value: sBb,
                                    children: Rq(_Tl, {
                                      controller: S
                                    })
                                  }), Rq(nzb, {
                                    vscodeWindowId: _.window.vscodeWindowId
                                  }), Rq(dCx, {
                                    targetWindow: _.window
                                  }), SXb(Lm_, {
                                    children: [Rq(D$b, {
                                      unlocked: !0,
                                      children: Rq(ICs.Provider, {
                                        value: tzb,
                                        children: Rq(lCx, {
                                          agentIdReactive: g,
                                          auxiliaryWindow: _
                                        })
                                      })
                                    }), Rq(eVb, {
                                      targetWindow: _.window
                                    }), Rq(aVb, {
                                      targetWindow: _.window
                                    })]
                                  })]
                                })
                              })
                            })
                          })
                        })
                      })
                    })
                  })
                })
              })
            })
          });
          return Rq(f7r, {
            policy: xvs,
            children: k
          });
        },
        onError: y => {
          s.closeChatPopout(g.value), console.error("[GlassChatPopout] Failed to mount chat pop-out:", y);
        }
      });
    });
    return () => p.dispose();
  }, h = [o, a, s, n, l, u], e[3] = o, e[4] = a, e[5] = s, e[6] = n, e[7] = l, e[8] = u, e[9] = d, e[10] = h) : (d = e[9], h = e[10]), Wwx(d, h);
}
E(), _I(), A_(), Lk(), B2s(), Av(), ax(), IL(), Yn();
import { c as pCx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as mCx } from "./react-runtime/react/esm-index-production.js";
function fCx() {
  const t = pCx(14),
    e = Qe(jC),
    n = Qe(Fy),
    i = Qe(fC),
    r = l6s(),
    s = n.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
  let o;
  t[0] !== e.isBuilt || t[1] !== e.isExtensionDevelopment || t[2] !== s ? (o = F2s({
    isBuilt: e.isBuilt,
    isExtensionDevelopment: e.isExtensionDevelopment,
    isDevUser: s
  }), t[0] = e.isBuilt, t[1] = e.isExtensionDevelopment, t[2] = s, t[3] = o) : o = t[3];
  const a = o;
  let l;
  t[4] !== n.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers || t[5] !== a || t[6] !== i || t[7] !== r ? (l = () => {
    const u = n.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    return i.setContext(qJ.key, a), i.setContext(Sm.key, u), i.setContext(Xys.key, r), () => {
      i.deleteContext(qJ.key), i.deleteContext(Sm.key), i.deleteContext(Xys.key);
    };
  }, t[4] = n.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers, t[5] = a, t[6] = i, t[7] = r, t[8] = l) : l = t[8];
  let c;
  t[9] !== n || t[10] !== a || t[11] !== i || t[12] !== r ? (c = [n, i, a, r], t[9] = n, t[10] = a, t[11] = i, t[12] = r, t[13] = c) : c = t[13], mCx(l, c);
}
E(), ym(), F_(), y7(), HM(), HF();
import { c as gCx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as vCx, useState as kXb } from "./react-runtime/react/esm-index-production.js";
var _Cx = "glass_ftux_wizard";
function bCx({
  impressionSeen: t,
  shouldShowSplash: e,
  statsigIdentityReady: n
}) {
  return !t && e && n;
}
function yCx({
  showWizard: t,
  lifecycleKind: e,
  splashPhase: n
}) {
  return !(t || e === "enrolling" && n !== "done");
}
function SCx({
  impressionSeen: t,
  shouldShowSplash: e,
  forcedThisSession: n,
  localMode: i,
  splashPhase: r,
  exposureEligible: s,
  inTreatment: o
}) {
  return t || !e ? "enrolling" : n ? "wizard" : i ? "control" : r === "done" || !s ? "enrolling" : o ? "wizard" : "control";
}
function kCx({
  lifecycle: t,
  shouldShowSplash: e,
  splashPhase: n
}) {
  return t.kind === "gone" && t.reason === "crash" && e && n !== "done" ? "revealing" : t.kind === "exiting" ? "revealing-fade" : t.kind === "wizard" ? "hidden" : e ? n === "opaque" || n === "glass" ? "hidden" : n === "animating-out" ? t.kind === "control" ? "revealing" : "hidden" : "visible" : "visible";
}
function wCx(t) {
  const e = gCx(28),
    {
      shouldShowSplash: n,
      splashPhase: i
    } = t,
    {
      authId: r
    } = fN();
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    key: Uh.FTUX_WIZARD_IMPRESSION_SEEN,
    defaultValue: !1
  }, e[0] = s) : s = e[0];
  const [o, a] = bN(s);
  let l;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    key: Uh.FTUX_WIZARD_FORCE_NEXT_LAUNCH,
    defaultValue: !1
  }, e[1] = l) : l = e[1];
  const [c, u] = bN(l);
  let d;
  e[2] !== c || e[3] !== u ? (d = () => (c && u(!1), c), e[2] = c, e[3] = u, e[4] = d) : d = e[4];
  const [h] = kXb(d);
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    kind: "enrolling"
  }, e[5] = p) : p = e[5];
  const [f, g] = kXb(p),
    b = ADe(r, !o && n && !h);
  let y;
  e[6] !== o || e[7] !== n || e[8] !== i || e[9] !== b ? (y = !Rl.localMode && i !== "done" && bCx({
    impressionSeen: o,
    shouldShowSplash: n,
    statsigIdentityReady: b
  }), e[6] = o, e[7] = n, e[8] = i, e[9] = b, e[10] = y) : y = e[10];
  const S = y,
    k = dOn(_Cx, "enabled", S),
    w = SCx({
      impressionSeen: o,
      shouldShowSplash: n,
      forcedThisSession: h,
      localMode: Rl.localMode,
      splashPhase: i,
      exposureEligible: S,
      inTreatment: k
    });
  f.kind === "enrolling" && w !== "enrolling" && g({
    kind: w
  });
  let T, I;
  e[11] !== h || e[12] !== o || e[13] !== f.kind || e[14] !== a ? (T = () => {
    f.kind !== "wizard" && f.kind !== "control" || Rl.localMode && !h || o || a(!0);
  }, I = [h, o, f.kind, a], e[11] = h, e[12] = o, e[13] = f.kind, e[14] = a, e[15] = T, e[16] = I) : (T = e[15], I = e[16]), vCx(T, I);
  let A;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (A = () => {
    g(ECx);
  }, e[17] = A) : A = e[17];
  const P = A;
  let M;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    g(TCx);
  }, e[18] = M) : M = e[18];
  const N = M;
  let O;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (O = () => {
    g(CCx);
  }, e[19] = O) : O = e[19];
  const U = O,
    j = f.kind === "wizard" || f.kind === "exiting";
  let $;
  e[20] !== f || e[21] !== n || e[22] !== i ? ($ = kCx({
    lifecycle: f,
    shouldShowSplash: n,
    splashPhase: i
  }), e[20] = f, e[21] = n, e[22] = i, e[23] = $) : $ = e[23];
  let H;
  return e[24] !== f.kind || e[25] !== j || e[26] !== $ ? (H = {
    beginDismiss: P,
    dismiss: N,
    recoverFromCrash: U,
    shellVisibility: $,
    showWizard: j,
    lifecycleKind: f.kind
  }, e[24] = f.kind, e[25] = j, e[26] = $, e[27] = H) : H = e[27], H;
}
function CCx(t) {
  return t.kind === "wizard" || t.kind === "exiting" ? {
    kind: "gone",
    reason: "crash"
  } : t;
}
function TCx(t) {
  return t.kind === "wizard" || t.kind === "exiting" ? {
    kind: "gone",
    reason: "fade"
  } : t;
}
function ECx(t) {
  return t.kind === "wizard" ? {
    kind: "exiting"
  } : t;
}
E(), R_(), qn(), Ns(), Ri(), zx(), gdt(), Dp(), Tce(), Yn();
import { c as ICx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as wXb, useState as xCx } from "./react-runtime/react/esm-index-production.js";
function ACx(t) {
  const e = ICx(8),
    n = Qe(iu),
    i = Ldt(),
    [r, s] = xCx(RCx);
  let o, a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    if (!vr) return;
    const u = () => {
      s(E8(Ut));
    };
    u();
    const d = GAe(u);
    return () => d.dispose();
  }, a = [], e[0] = o, e[1] = a) : (o = e[0], a = e[1]), wXb(o, a);
  let l, c;
  e[2] !== n || e[3] !== t || e[4] !== i || e[5] !== r ? (l = () => {
    if (!vr) return;
    const u = Wpd() ? 14 : 16,
      d = t && !i ? u : Math.round(X9i * (r || 1));
    n.executeCommand(y_l, {
      targetWindowId: fD(Ut),
      height: d,
      insetButtons: i
    });
  }, c = [n, t, i, r], e[2] = n, e[3] = t, e[4] = i, e[5] = r, e[6] = l, e[7] = c) : (l = e[6], c = e[7]), wXb(l, c);
}
function RCx() {
  return E8(Ut);
}
JOs(), lK(), h7n(), E(), Rt(), Sn(), Sd(), xS(), zx(), OE(), ul(), O_(), oS(), gv(), Yy(), Bh(), FO();
import { c as PCx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Wau, useLayoutEffect as BJi, useRef as Gau, useState as UJi, useSyncExternalStore as MCx } from "./react-runtime/react/esm-index-production.js";
Adt(), zO(), E(), YG(), pu(), Yn();
import { c as DCx } from "./react-runtime/react/esm-compiler-runtime-production.js";
function NCx() {
  const t = DCx(4),
    e = Qe(Fon);
  let n;
  t[0] !== e ? (n = o => {
    const a = e.onDidChangeRememberedConversation(o);
    return () => a.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e.rememberedConversation?.harness ? (r = () => e.rememberedConversation?.harness, t[2] = e.rememberedConversation?.harness, t[3] = r) : r = t[3], VO(i, r);
}
function LCx(t) {
  const e = NCx(),
    n = t && e === "bot";
  return yb(nex, n) && n;
}
function OCx(t, e) {
  return t?.id === "main-bot" && e ? "main-bot" : t?.editorPanelType ?? "full";
}
Dp(), kce(), $Os(), Gme(), Cu(), TFn(), e3e(), E(), oS(), E();
function nno(t, e, n, i) {
  const r = e.toLowerCase(),
    s = t.getChannelDescriptors().filter(o => o.extensionId?.toLowerCase() === r && (i === void 0 || o.workspaceId === i));
  if (s.length !== 0) {
    if (n) {
      const o = s.find(a => a.label === n);
      if (o) return o.id;
    }
    return s[0]?.id;
  }
}
function FCx(t) {
  const {
      agentRepositoryService: e,
      activeAgentId: n,
      workspaceId: i
    } = t,
    r = BCx(e, i, n);
  return r === void 0 ? void 0 : r === n || n === void 0 && r === uh ? {
    action: "reveal-in-place",
    ownerAgentId: r
  } : t.preserveFocus ? {
    action: "ignore",
    ownerAgentId: r
  } : {
    action: "switch-and-reveal",
    ownerAgentId: r
  };
}
function BCx(t, e, n) {
  const i = t.getEmptyStateDraft(),
    r = n ?? uh;
  if ((n === void 0 ? i.header : t.getAgentHeader(n))?.environment.value.id === e) return r;
  for (const o of t.agents.value) if (o.environment.value.id === e) return o.id;
  if (i.header.environment.value.id === e) return uh;
}
function UCx({
  workspaceContextService: t,
  commandBridgeService: e
}, n, i) {
  const r = t.getWorkspace().id;
  e.emit({
    type: "pendingOutputChannelRevealRequested",
    payload: {
      workspaceIdentifier: {
        id: r
      },
      outputChannelId: n,
      preserveFocus: i ?? !1
    }
  });
}
async function jCx(t, e, n, i) {
  let r = nno(t, e, n, i?.workspaceId);
  if (r || (await Promise.resolve(), r = nno(t, e, n, i?.workspaceId)), !r) {
    if (i?.requireChannel) throw new Error(`Extension output channel is not available: ${e}`);
    return;
  }
  await t.showChannel(r, !1);
}
Ice(), dx(), DBe(), m7(), Fb(), mm(), Vxs(), nce(), E(), mI(), xS(), n7(), O_(), Ss(), Dw(), Ktn(), Cu();
import { useCallback as ino, useRef as CXb } from "./react-runtime/react/esm-index-production.js";
E(), S_(), mm();
var TXb = {
  kind: "pick_repo"
};
function $Cx(t) {
  const e = cg(t.preferredRemoteUrl ?? "");
  if (e.length > 0) return {
    kind: "repo",
    repoUrl: e
  };
  for (const n of t.recentCloudRepoUrlsNewestFirst ?? []) {
    const i = cg(n);
    if (i.length > 0) return {
      kind: "repo",
      repoUrl: i
    };
  }
  return TXb;
}
function HCx(t) {
  return t.availability.status === "no_repo" ? TXb : t.landing;
}
function WCx(t) {
  const e = UAt(t);
  return e === void 0 ? pKe() : {
    ...e,
    startTargetSelection: "repos"
  };
}
mm(), inn(), k1(), Yn();
var EXb = "cloud_agents_agent_window_ad",
  GCx = {
    status: "no_repo"
  };
function qCx() {
  const t = Qe(Zr),
    e = Qe(XS),
    n = Qe($1),
    i = Qe(ll),
    r = Qe(YPt),
    s = Qe(Qbe),
    o = Qe(Lc),
    a = CXb(!1),
    l = CXb(void 0),
    c = ino(() => {
      const f = $Cx({
        preferredRemoteUrl: e.getAvailableRemotes().preferred?.url,
        recentCloudRepoUrlsNewestFirst: r.recentCloudSelections.value.map(_ => _.repoUrl)
      });
      if (f.kind === "pick_repo") return {
        cloudAvailability: GCx,
        landing: f,
        selectedTarget: void 0
      };
      const g = fZt([f.repoUrl], pMe(n.data.value, {
        includeGitRepoProjects: !0
      }));
      return {
        cloudAvailability: s.getProjectSiblingSections({
          selectedTarget: pDe(g)
        }).cloudAvailability,
        landing: f,
        selectedTarget: g
      };
    }, [e, n, r, s]),
    u = ino((f, g) => {
      f === "in_app_ad" && t.trackEvent("in_app_ad.cloud_agent_cta_routed", {
        adId: EXb,
        outcome: "cloud_target",
        hasPreferredRepo: g.kind === "repo"
      }), i.emit({
        type: "newAgentWithCloudTargetRequested",
        payload: {
          repoUrls: g.kind === "repo" ? [g.repoUrl] : []
        }
      });
    }, [t, i]),
    {
      ensureCloudGithubAccess: d
    } = nnn({
      openConnectModalForNoRepo: !0,
      reasonWhy: "cloud_runtime_selection",
      source: "cloud-agent"
    }),
    h = ino(async f => {
      const g = c(),
        _ = k => {
          u(f.source, HCx({
            availability: k,
            landing: g.landing
          }));
        },
        {
          cloudAvailability: b,
          didOpenConnectModal: y,
          isAvailable: S
        } = await d({
          cloudAvailability: g.cloudAvailability,
          onAccessConfirmed: _,
          selectedTarget: g.selectedTarget
        });
      return y ? (f.source === "in_app_ad" && t.trackEvent("in_app_ad.cloud_agent_cta_routed", {
        adId: EXb,
        outcome: "connect_modal",
        hasPreferredRepo: g.landing.kind === "repo"
      }), {
        didOpenConnectModal: !0
      }) : (S || o.info(`[useCloudAgentActivation] Routing to cloud despite availability status "${b.status}"`), _(b), {
        didOpenConnectModal: !1
      });
    }, [t, d, o, c, u]),
    p = ino(async f => {
      let g = f;
      for (; g !== void 0;) {
        if (a.current) {
          l.current = g;
          return;
        }
        a.current = !0;
        let _ = g,
          b = !1;
        try {
          for (; _ !== void 0;) {
            const y = _;
            l.current = void 0;
            try {
              const {
                didOpenConnectModal: S
              } = await h(y);
              if (S) {
                b = !0, l.current = void 0;
                break;
              }
            } catch (S) {
              o.error("[useCloudAgentActivation] Failed to route Cloud Agent activation", S);
            }
            _ = l.current;
          }
        } finally {
          b ? (l.current = void 0, _ = void 0) : (_ = l.current, l.current = void 0), a.current = !1;
        }
        g = _;
      }
    }, [h, o]);
  du("activateCloudAgentRequested", p);
}
E(), Xn(), OM(), ul(), vT(), vb(), qf(), Dw(), xce(), Cu(), xc();
import { useCallback as zCx, useRef as VCx } from "./react-runtime/react/esm-index-production.js";
qh_(), WO(), k1(), pu(), Yn();
function KCx() {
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
function YCx({
  onSelectAgent: t
}) {
  const e = _l(NBb),
    n = Qe(oa),
    i = Qe(BC),
    r = Qe(ll),
    s = Qe(vee),
    o = VCx(new Set()),
    a = zCx(async ({
      agentId: l
    }) => {
      const c = n.getAgentHeader(l),
        u = ult(n, l, y => {
          const S = y.workspaceFactory.workspace.value;
          return S === void 0 ? void 0 : {
            agentWorkspace: S,
            modelConfig: y.composerDataHandle.data.modelConfig
          };
        });
      if (!e || c === void 0 || u === void 0 || !LBb(c) || o.current.has(l)) return;
      o.current.add(l);
      const {
          agentWorkspace: d
        } = u,
        h = c.name.value,
        p = u.modelConfig ?? t9(d, Om).getModelConfig("background-composer"),
        f = NOI({
          title: h,
          agentId: l
        }),
        g = new df();
      let _;
      try {
        try {
          var b = KCx();
          const S = b.u(await n.createAgent(f, tAi(c.targetEnvironment), {
              modelConfig: p,
              isProject: !0,
              projectName: h,
              promptPreview: f,
              initialSubmitMetadata: Qbc,
              onCreateAccepted: w => void g.complete(w),
              onCreateFailed: (w, T) => void g.error(T),
              onCreateCancelled: (w, T) => void g.error(T ?? new Error("Project creation was cancelled"))
            })).header.id,
            k = n.reparentAgentIntoProject(l, S, void 0, {
              afterProjectCreated: g.p.then(w => {
                if (w !== S) throw new Error(`Project ${S} was accepted as ${w}`);
              })
            });
          s.open({
            parentAgentId: S,
            subagentId: l
          }), _ = S, r.emit({
            type: "expandProjectAgentRequested",
            payload: {
              projectAgentId: S
            }
          }), await Promise.all([t(S, {
            selectedSubComposerId: l
          }), k]), i.pinnedAgentIds.value.includes(l) && i.unpinAgent(l);
        } catch (y) {
          b.e = y;
        } finally {
          b.d();
        }
      } catch (y) {
        _ !== void 0 && s.close({
          parentAgentId: _,
          subagentId: l
        }), t9(d, Lc).error("[ConvertToProject] Failed to convert agent to Project:", y instanceof Error ? y.stack ?? y.message : String(y)), t9(d, el).error(`Couldn't create a Project from "${h}".`), await t(l);
      } finally {
        o.current.delete(l);
      }
    }, [n, i, r, e, t, s]);
  du("convertAgentToProjectRequested", a);
}
qPt(), t1e(), k1(), bJv(), pu(), E(), Xn(), bi(), ta(), Ja(), ME(), TEs(), ul(), O_(), vb(), oS(), gv(), Ss(), bs(), B4e(), Bh(), SL(), bT(), QPt(), j4n(), M4s(), iyc();
import { useCallback as N5, useRef as XCx } from "./react-runtime/react/esm-index-production.js";
dEe(), Dw(), B6s(), kce(), z7n(), op_(), T4n(), ire(), U7i(), Ice(), Sd(), UE(), DBe(), QRl(), HX(), cUi(), m7(), hMc(), Fb(), M_c(), mm(), k1(), HPt(), F0(), IL(), Yn();
function rno() {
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
function qau(t, e) {
  switch (t?.status) {
    case "loaded":
      return t.reference.header;
    case "loading":
    case "error":
      return e.getAgentHeader(t.agentId);
    case void 0:
      return;
  }
}
function QCx(t, e) {
  const n = Fk(t.trackedGitRepos.value);
  return n.length > 0 ? n : e.getWorkspaceRepoUrls(t.environment.value);
}
function ZCx(t, e) {
  return ru(t) ? e.getWorkspaceRepoUrls(t.id) : t.privateWorkspaceIdentifier !== void 0 ? e.getWorkspaceRepoUrls(t.privateWorkspaceIdentifier) : yU(t);
}
function IXb(t, e) {
  const n = e?.trim();
  return !n || !ru(t) || t.displayName === n ? t : {
    ...t,
    displayName: n
  };
}
function JCx({
  section: t,
  target: e,
  newProjectAvailable: n
}) {
  return !n || !xXb(t) || e === void 0 ? e : fOi();
}
function xXb(t) {
  if (fWg(t)) return !0;
  const e = t.newAgentTargetSource;
  return e !== void 0 && e.headers.length > 0 && e.headers.every(qNn);
}
function AXb(t) {
  return (t.newAgentTargetSource ?? t).projects.find(n => lS(n) && Eh(n.workspaceIdentifier));
}
function eTx(t) {
  return AXb(t) !== void 0;
}