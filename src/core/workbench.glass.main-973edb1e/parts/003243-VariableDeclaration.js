var Qab,
  ZGi,
  Zab,
  vaE = L({
    "ftux-wizard-first-action-step.react.js"() {
      "use strict";

      E(), Rt(), Lt(), lK(), Vab(), I5c(), A5c(), Qab = 400, ZGi = 16, Zab = {
        skip: {
          kSGwAc: "glass-amitd3",
          kMnn75: "glass-krqix3",
          $$css: !0
        }
      };
    }
  });
import { c as Jab } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as R5c, useEffectEvent as _aE, useRef as baE, useState as elb } from "./react-runtime/react/esm-index-production.js";
import { jsx as JGi, jsxs as yaE } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SaE(t) {
  const e = Jab(13),
    {
      fadingOut: n,
      onAnimationEnd: i,
      reducedMotion: r
    } = t,
    s = r ? void 0 : `${C5c} ${C8n}ms ${zXe} both`;
  let o;
  e[0] !== s ? (o = {
    animation: s
  }, e[0] = s, e[1] = o) : o = e[1];
  const a = !r && n ? `${T5c} ${S5c}ms ${zXe} forwards` : void 0,
    l = r ? 1 : void 0;
  let c;
  e[2] !== a || e[3] !== l ? (c = {
    animation: a,
    opacity: l
  }, e[2] = a, e[3] = l, e[4] = c) : c = e[4];
  let u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = JGi(swe, {
    color: "secondary",
    size: "lg"
  }), e[5] = u) : u = e[5];
  let d;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (d = JGi(Jt, {
    as: "h1",
    color: "secondary",
    size: "lg",
    weight: "medium",
    children: D("glass.ftuxWizard.loading.text", "Getting things ready")
  }), e[6] = d) : d = e[6];
  let h;
  e[7] !== i || e[8] !== c ? (h = yaE("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-1jlwbde",
    "data-ftux-wizard-loading-content": "",
    style: c,
    onAnimationEnd: i,
    children: [u, d]
  }), e[7] = i, e[8] = c, e[9] = h) : h = e[9];
  let p;
  return e[10] !== o || e[11] !== h ? (p = JGi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-6s0dn4 glass-l56j7k glass-kh2ocl glass-2lwn1j glass-1qg3m7i glass-v0g687 glass-2b8uid",
    children: JGi("div", {
      style: o,
      children: h
    })
  }), e[10] = o, e[11] = h, e[12] = p) : p = e[12], p;
}
function kaE(t) {
  const e = Jab(25),
    {
      completionBarrier: n,
      loadingBeat: i,
      onComplete: r
    } = t,
    s = aK();
  let o;
  e[0] !== i ? (o = () => ({
    beat: i,
    elapsed: !1
  }), e[0] = i, e[1] = o) : o = e[1];
  const [a, l] = elb(o);
  a.beat !== i && l({
    beat: i,
    elapsed: !1
  });
  let c;
  e[2] !== n ? (c = () => ({
    barrier: n,
    settled: !1
  }), e[2] = n, e[3] = c) : c = e[3];
  const [u, d] = elb(c);
  u.barrier !== n && d({
    barrier: n,
    settled: !1
  });
  const h = baE(!1);
  let p;
  e[4] !== r ? (p = P => {
    r(P);
  }, e[4] = r, e[5] = p) : p = e[5];
  const f = _aE(p);
  let g, _;
  e[6] !== i ? (g = () => {
    let P = !1;
    return i.then(() => {
      P || l({
        beat: i,
        elapsed: !0
      });
    }), () => {
      P = !0;
    };
  }, _ = [i], e[6] = i, e[7] = g, e[8] = _) : (g = e[7], _ = e[8]), R5c(g, _);
  let b, y;
  e[9] !== n ? (b = () => {
    let P = !1;
    if (h.current = !1, n === void 0) return;
    const M = N => {
      P || (h.current = N, d({
        barrier: n,
        settled: !0
      }));
    };
    return n.then(M, () => M(!1)), () => {
      P = !0;
    };
  }, y = [n], e[9] = n, e[10] = b, e[11] = y) : (b = e[10], y = e[11]), R5c(b, y);
  const S = a.elapsed && u.settled;
  let k;
  e[12] !== f || e[13] !== S || e[14] !== s ? (k = () => {
    S && s && f(h.current);
  }, e[12] = f, e[13] = S, e[14] = s, e[15] = k) : k = e[15];
  let w;
  e[16] !== S || e[17] !== s ? (w = [S, s], e[16] = S, e[17] = s, e[18] = w) : w = e[18], R5c(k, w);
  let T;
  e[19] !== r ? (T = P => {
    P.animationName === T5c && r(h.current);
  }, e[19] = r, e[20] = T) : T = e[20];
  const I = T;
  let A;
  return e[21] !== I || e[22] !== S || e[23] !== s ? (A = JGi(SaE, {
    fadingOut: S,
    onAnimationEnd: I,
    reducedMotion: s
  }), e[21] = I, e[22] = S, e[23] = s, e[24] = A) : A = e[24], A;
}
var waE = L({
  "ftux-wizard-loading-step.react.js"() {
    "use strict";

    E(), Rt(), Lt(), lK(), rqs();
  }
});
import { c as CaE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as tlb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TaE(t) {
  const e = CaE(9),
    {
      onSelectOption: n,
      selectionEnabled: i
    } = t,
    r = aK(),
    {
      exiting: s,
      handleSelect: o,
      handleTransitionEnd: a
    } = x5c(n, r),
    l = i && !s;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = D("glass.ftuxWizard.purpose.title", "What brings you to Cursor today?"), e[0] = c) : c = e[0];
  let u;
  e[1] !== o || e[2] !== l ? (u = ilb.map(h => tlb(aqs, {
    description: h.description,
    disabled: !l,
    icon: h.icon,
    iconColor: h.iconColor,
    iconSize: "lg",
    onSelect: () => o(h.id),
    title: h.title
  }, h.id)), e[1] = o, e[2] = l, e[3] = u) : u = e[3];
  let d;
  return e[4] !== s || e[5] !== a || e[6] !== r || e[7] !== u ? (d = tlb(zab, {
    exiting: s,
    onTransitionEnd: a,
    optionsMaxWidth: nlb,
    reducedMotion: r,
    title: c,
    children: u
  }), e[4] = s, e[5] = a, e[6] = r, e[7] = u, e[8] = d) : d = e[8], d;
}
var nlb,
  ilb,
  EaE = L({
    "ftux-wizard-purpose-step.react.js"() {
      "use strict";

      E(), _a(), Lt(), lK(), Vab(), I5c(), A5c(), nlb = 400, ilb = [{
        id: kti.CODING,
        title: D("glass.ftuxWizard.purpose.option.coding", "Coding"),
        description: D("glass.ftuxWizard.purpose.option.coding.description", "Work directly in code to create, debug, and iterate."),
        icon: "terminal",
        iconColor: "blue"
      }, {
        id: kti.TASKS,
        title: D("glass.ftuxWizard.purpose.option.tasks", "Tasks"),
        description: D("glass.ftuxWizard.purpose.option.tasks.description", "Research, plan, and complete tasks across apps or your computer."),
        icon: "list-bullets",
        iconColor: "green"
      }];
    }
  });
import { c as rlb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as slb } from "./react-runtime/react/esm-index-production.js";
import { jsx as VXe, jsxs as olb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eqi(t) {
  return alb[t];
}
function IaE(t) {
  return P5c.find(n => n.id === t)?.title ?? t;
}
function xaE(t) {
  return t ? D("glass.ftuxWizard.welcome.title.named", "Welcome to Cursor, {0}", t) : D("glass.ftuxWizard.welcome.title", "Welcome to Cursor");
}
function AaE(t) {
  const e = rlb(45),
    {
      firstName: n,
      onSelectRole: i,
      startIntro: r
    } = t;
  let s;
  e[0] !== n ? (s = xaE(n), e[0] = n, e[1] = s) : s = e[1];
  const o = s,
    a = aK(),
    {
      exiting: l,
      handleSelect: c,
      handleTransitionEnd: u
    } = x5c(i, a);
  let d;
  e[2] !== o ? (d = {
    locked: !1,
    value: o
  }, e[2] = o, e[3] = d) : d = e[3];
  const [h, p] = slb(d);
  if (!h.locked) {
    const ae = r;
    (ae !== h.locked || o !== h.value) && p({
      locked: ae,
      value: o
    });
  }
  const f = h.locked ? h.value : o,
    g = r,
    _ = g && !a,
    b = N5c + f.length * L5c,
    y = b + clb,
    [S, k] = slb(!1),
    w = a ? g : S;
  let T;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (T = ae => {
    ae.animationName === O5c && k(!0);
  }, e[4] = T) : T = e[4];
  const I = T,
    A = l ? 0 : 1,
    P = a ? "none" : k5c,
    M = _ ? `${mlb} ${D5c}ms ${M5c} ${b}ms both` : void 0,
    N = l ? "none" : "auto";
  let O;
  e[5] !== A || e[6] !== P || e[7] !== M || e[8] !== N ? (O = {
    gap: E5c,
    opacity: A,
    transform: `translateY(${dlb}px)`,
    transition: P,
    animation: M,
    pointerEvents: N
  }, e[5] = A, e[6] = P, e[7] = M, e[8] = N, e[9] = O) : O = e[9];
  let U;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (U = {
    gap: qab,
    maxWidth: ulb
  }, e[10] = U) : U = e[10];
  let j;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    fontSize: iqs
  }, e[11] = j) : j = e[11];
  let $;
  e[12] !== _ || e[13] !== f || e[14] !== g ? ($ = f.length > 0 ? VXe("span", {
    style: {
      whiteSpace: "pre"
    },
    children: Array.from(f).map((ae, de) => VXe(RaE, {
      animate: _,
      char: ae,
      delayMs: N5c + de * L5c,
      visible: g
    }, de))
  }) : "\xA0", e[12] = _, e[13] = f, e[14] = g, e[15] = $) : $ = e[15];
  let H;
  e[16] !== f || e[17] !== $ ? (H = VXe("div", {
    className: "glass-18s2yiw",
    children: VXe(Jt, {
      "aria-label": f,
      as: "h1",
      color: "primary",
      size: "3xl",
      style: j,
      weight: "medium",
      children: $
    })
  }), e[16] = f, e[17] = $, e[18] = H) : H = e[18];
  const W = g ? 1 : 0,
    z = _ ? `${plb} ${D5c}ms ${M5c} ${b}ms both` : void 0;
  let K;
  e[19] !== W || e[20] !== z ? (K = {
    opacity: W,
    animation: z
  }, e[19] = W, e[20] = z, e[21] = K) : K = e[21];
  let G;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (G = {
    fontSize: iqs
  }, e[22] = G) : G = e[22];
  let Y;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (Y = VXe(Jt, {
    color: "secondary",
    size: "3xl",
    style: G,
    weight: "regular",
    children: D("glass.ftuxWizard.welcome.subtitle", "Tell us about your role")
  }), e[23] = Y) : Y = e[23];
  let Q;
  e[24] !== K ? (Q = VXe("div", {
    style: K,
    children: Y
  }), e[24] = K, e[25] = Q) : Q = e[25];
  let X;
  e[26] !== H || e[27] !== Q ? (X = olb("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-h8yej3",
    style: U,
    children: [H, Q]
  }), e[26] = H, e[27] = Q, e[28] = X) : X = e[28];
  const ee = g ? 1 : 0,
    te = _ ? `${O5c} ${llb}ms ${zXe} ${y}ms both` : void 0,
    ie = w ? "auto" : "none";
  let re;
  e[29] !== ee || e[30] !== te || e[31] !== ie ? (re = {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    width: "max-content",
    maxWidth: "100%",
    minWidth: 0,
    opacity: ee,
    transform: "translateY(0)",
    animation: te,
    pointerEvents: ie
  }, e[29] = ee, e[30] = te, e[31] = ie, e[32] = re) : re = e[32];
  const se = !w;
  let oe;
  e[33] !== c || e[34] !== w ? (oe = P5c.map(ae => VXe(aqs, {
    icon: ae.icon,
    iconColor: ae.iconColor,
    iconSize: "md",
    onSelect: () => c(ae.id),
    tabIndex: w ? 0 : -1,
    title: ae.title
  }, ae.id)), e[33] = c, e[34] = w, e[35] = oe) : oe = e[35];
  let le;
  e[36] !== re || e[37] !== se || e[38] !== oe ? (le = VXe("div", {
    className: "glass-1oot3zn",
    style: re,
    "aria-hidden": se,
    onAnimationStart: I,
    children: oe
  }), e[36] = re, e[37] = se, e[38] = oe, e[39] = le) : le = e[39];
  let ce;
  return e[40] !== u || e[41] !== X || e[42] !== le || e[43] !== O ? (ce = VXe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-6s0dn4 glass-l56j7k glass-kh2ocl glass-2lwn1j glass-euugli glass-1qg3m7i glass-v0g687 glass-2b8uid",
    children: olb("div", {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-h8yej3 glass-euugli glass-193iq5w",
      style: O,
      onTransitionEnd: u,
      children: [X, le]
    })
  }), e[40] = u, e[41] = X, e[42] = le, e[43] = O, e[44] = ce) : ce = e[44], ce;
}
function RaE(t) {
  const e = rlb(6),
    {
      animate: n,
      char: i,
      delayMs: r,
      visible: s
    } = t,
    o = n ? 0 : s ? 1 : 0,
    a = n ? `${hlb} 0ms linear ${r}ms forwards` : void 0;
  let l;
  e[0] !== o || e[1] !== a ? (l = {
    opacity: o,
    animation: a
  }, e[0] = o, e[1] = a, e[2] = l) : l = e[2];
  let c;
  return e[3] !== i || e[4] !== l ? (c = VXe("span", {
    style: l,
    children: i
  }), e[3] = i, e[4] = l, e[5] = c) : c = e[5], c;
}
function PaE(t, e) {
  if (e) return;
  const [n] = kvc(t);
  return n.length > 0 ? n : void 0;
}
var alb,
  P5c,
  M5c,
  D5c,
  llb,
  N5c,
  L5c,
  clb,
  ulb,
  dlb,
  hlb,
  plb,
  mlb,
  O5c,
  flb = L({
    "ftux-wizard-welcome-step.react.js"() {
      "use strict";

      E(), _a(), Rt(), Lt(), lK(), wvc(), I5c(), rqs(), A5c(), alb = {
        "software-engineer": N3.SOFTWARE_ENGINEER,
        designer: N3.DESIGNER,
        "product-manager": N3.PRODUCT_MANAGER,
        researcher: N3.RESEARCHER,
        "data-scientist": N3.DATA,
        student: N3.STUDENT,
        marketer: N3.MARKETER,
        operations: N3.OPERATIONS,
        "something-else": N3.OTHER
      }, P5c = [{
        id: "software-engineer",
        title: D("glass.ftuxWizard.welcome.role.softwareEngineer", "Software engineer"),
        icon: "terminal",
        iconColor: "blue"
      }, {
        id: "designer",
        title: D("glass.ftuxWizard.welcome.role.designer", "Designer"),
        icon: "brush",
        iconColor: "purple"
      }, {
        id: "product-manager",
        title: D("glass.ftuxWizard.welcome.role.productManager", "Product manager"),
        icon: "plan",
        iconColor: "orange"
      }, {
        id: "researcher",
        title: D("glass.ftuxWizard.welcome.role.researcher", "Researcher"),
        icon: "magnifying-glass-sparkle",
        iconColor: "magenta"
      }, {
        id: "data-scientist",
        title: D("glass.ftuxWizard.welcome.role.dataScientist", "Data scientist"),
        icon: "database",
        iconColor: "green"
      }, {
        id: "student",
        title: D("glass.ftuxWizard.welcome.role.student", "Student"),
        icon: "graduation-cap",
        iconColor: "yellow"
      }, {
        id: "marketer",
        title: D("glass.ftuxWizard.welcome.role.marketer", "Marketer"),
        icon: "megaphone",
        iconColor: "cyan"
      }, {
        id: "operations",
        title: D("glass.ftuxWizard.welcome.role.operations", "Operations"),
        icon: "briefcase",
        iconColor: "red"
      }, {
        id: "something-else",
        title: D("glass.ftuxWizard.welcome.role.somethingElse", "Something else"),
        icon: "person",
        iconColor: "secondary"
      }], M5c = "cubic-bezier(0.77, 0, 0.175, 1)", D5c = 900, llb = 700, N5c = 120, L5c = 42, clb = 500, ulb = 520, dlb = 0, hlb = "glass-1wv65fh-B", plb = "glass-18re5ia-B", mlb = "glass-cwc6c6-B", O5c = "glass-1x75x3t-B";
    }
  }),
  tqi,
  lqs = L({
    "pathInspectionService.js"() {
      "use strict";

      E(), kt(), tqi = Qn("pathInspectionMainService");
    }
  });
async function glb(t) {
  return (await Promise.all(F5c.map(async n => {
    try {
      return (await t.checkApplicationExists(n.applicationName)) ? n.pluginName : void 0;
    } catch {
      return;
    }
  }))).filter(n => n !== void 0);
}
var F5c,
  vlb = L({
    "ftux-wizard-desktop-apps.js"() {
      "use strict";

      E(), F5c = [{
        pluginName: "figma",
        applicationName: "Figma"
      }, {
        pluginName: "slack",
        applicationName: "Slack"
      }, {
        pluginName: "linear",
        applicationName: "Linear"
      }, {
        pluginName: "notion-workspace",
        applicationName: "Notion"
      }];
    }
  });
function _lb(t) {
  const e = SFo.safeParse(t.configByJobRole?.[t.roleId]);
  if (!e.success) return;
  const n = e.data[t.purposeId],
    i = new Map(n.flatMap(o => o.type === "app" ? [[o.app, o]] : [])),
    r = F5c.flatMap(({
      pluginName: o
    }) => {
      const a = i.get(o);
      return a === void 0 || !t.detectedPluginNames.has(o) ? [] : [{
        kind: "app",
        pluginName: o,
        title: a.title,
        description: a.description,
        prompt: a.prompt
      }];
    }),
    s = n.flatMap(o => o.type === "icon" ? [{
      kind: "icon",
      icon: t_e(o.icon) ? o.icon : ylb,
      configuredIconName: o.icon,
      title: o.title,
      description: o.description,
      prompt: o.prompt
    }] : []);
  return [...r, ...s].slice(0, blb);
}
var blb,
  ylb,
  MaE = L({
    "ftux-wizard-first-actions.js"() {
      "use strict";

      E(), Rt(), Hse(), vlb(), blb = 3, ylb = "sparkles";
    }
  });
async function DaE(t) {
  if (t.startupAbortSignal.aborted) return;
  const e = t.agentRepositoryService.getEmptyStateDraft(),
    n = U4n({
      selectedTarget: void 0,
      selfHostedAvailable: !1,
      remoteControlAvailable: !1,
      homeWorkspaceIdentifier: t.homeWorkspaceIdentifier
    }),
    i = QX(e.composerDataHandle, t.modelConfigService),
    r = await t.agentRepositoryService.createAgent(t.prompt, n.environment, {
      ...jbc({
        submitCtx: n,
        selectedDraftId: uh,
        selectedTargetBranchName: void 0,
        modelConfig: i,
        projectAgentCreation: !1,
        dashboardUserId: void 0,
        promptPreview: t.prompt,
        agentApprovalModeOverride: e.composerDataHandle.data.agentApprovalModeOverride,
        isCloudNewProjectSubmit: !1,
        firstProjectOnboardingEnabled: !1
      }),
      unifiedMode: "agent",
      submitEventCtx: {
        entry: "click",
        source: "ftux_first_action"
      },
      startupAbortSignal: t.startupAbortSignal,
      onCreated: s => {
        t.startupAbortSignal.aborted || (rKl(s.header.id), Apc({
          draftAgentId: uh,
          targetAgentId: s.header.id,
          tabPersistenceService: t.tabPersistenceService,
          layoutService: t.layoutService,
          selectAgent: o => {
            t.commandBridgeService.emit({
              type: "selectAgentRequested",
              payload: {
                agentId: o,
                promoteEmptyStateDraft: !1
              }
            });
          },
          consumeEmptyStateStep: t.consumeEmptyStateStep
        }));
      }
    });
  if (t.startupAbortSignal.aborted) {
    const s = r.header.id;
    r.dispose(), t.agentRepositoryService.archiveAgent(s).catch(() => {});
    return;
  }
  r.dispose();
}
var NaE = L({
  "ftux-wizard-start-first-action-agent.js"() {
    "use strict";

    E(), bAs(), oS(), wce(), Rpc(), j4n();
  }
});
import { useCallback as T8n, useEffect as B5c, useRef as E8n, useState as LaE } from "./react-runtime/react/esm-index-production.js";
function Slb(t) {
  return t.kind === "app" ? t.pluginName : t.configuredIconName;
}
function klb(t) {
  return t.map(Slb);
}
function OaE({
  authId: t,
  commitFtuxAnswers: e,
  completeOverlay: n,
  startIntro: i
}) {
  const {
      homeWorkspaceIdentifier: r
    } = $Pt(),
    s = JS(),
    o = Qe(oa),
    a = Qe(Zr),
    l = Qe(ll),
    c = Qe(iu),
    u = Qe(Om),
    d = Qe(tqi),
    h = Qe(dh),
    p = Qe(SEe),
    [f, g] = LaE({
      kind: "welcome"
    }),
    _ = DR(wlb, "byJobRole"),
    b = E8n(!0),
    y = E8n(!1),
    S = E8n(void 0),
    k = i && (f.kind === "welcome" || f.kind === "purpose"),
    w = ADe(t, k),
    T = i && f.kind === "purpose" && w,
    I = dOn(Clb, "enabled", T, t),
    A = jo(I),
    P = jo(w),
    M = E8n(void 0),
    N = E8n(void 0),
    O = E8n(!1);
  B5c(() => {
    f.kind !== "firstAction" || O.current || (O.current = !0, a.trackEvent("glass.ftux_first_action.shown", {
      jobRole: eqi(f.postPurpose.roleId),
      useCase: f.postPurpose.purposeId,
      appScanEnabled: f.postPurpose.appScanEnabled,
      cardIds: klb(f.suggestions),
      detectedApps: [...f.detectedApps]
    }));
  }, [a, f]);
  const U = T8n(() => {
    N.current?.cancel();
    const K = pd(Elb);
    return N.current = K, K.catch(() => {});
  }, []);
  B5c(() => (b.current = !0, () => {
    b.current = !1, S.current?.abort(), S.current = void 0, N.current?.cancel(), N.current = void 0;
  }), []);
  const j = T8n(K => {
    f.kind !== "welcome" || y.current || g({
      kind: "purpose",
      roleId: K
    });
  }, [f.kind]);
  B5c(() => {
    !I || f.kind !== "purpose" || M.current === void 0 && (M.current = glb(d).catch(() => []));
  }, [I, d, f.kind]);
  const $ = T8n(K => {
      if (f.kind !== "purpose" || y.current || !P.current) return;
      const G = f.roleId,
        Y = A.current,
        Q = e(K, G),
        X = {
          appScanEnabled: Y,
          completionBarrier: Q,
          purposeId: K,
          roleId: G
        },
        ee = _,
        te = _lb({
          configByJobRole: ee,
          detectedPluginNames: new Set(),
          purposeId: K,
          roleId: G
        });
      if (te === void 0) {
        g({
          kind: "loading",
          loadingBeat: U(),
          postPurpose: X
        });
        return;
      }
      if (!Y) {
        g({
          kind: "firstAction",
          detectedApps: [],
          postPurpose: X,
          suggestions: te
        });
        return;
      }
      g({
        kind: "appScan",
        postPurpose: X
      });
      const ie = M.current ?? glb(d).catch(() => []);
      (async () => {
        const re = await Xd(ie, Tlb);
        if (!b.current || y.current) return;
        const se = _lb({
            configByJobRole: ee,
            detectedPluginNames: new Set(re ?? []),
            purposeId: K,
            roleId: G
          }),
          oe = se === void 0 ? {
            kind: "loading",
            loadingBeat: U(),
            postPurpose: X
          } : {
            kind: "firstAction",
            detectedApps: re ?? [],
            postPurpose: X,
            suggestions: se
          };
        g(le => le.kind === "appScan" && !y.current ? oe : le);
      })();
    }, [e, _, d, f, U]),
    H = T8n(() => {
      f.kind !== "firstAction" || y.current || (a.trackEvent("glass.ftux_first_action.skipped", {
        jobRole: eqi(f.postPurpose.roleId),
        useCase: f.postPurpose.purposeId,
        appScanEnabled: f.postPurpose.appScanEnabled,
        cardIds: klb(f.suggestions)
      }), g({
        kind: "loading",
        loadingBeat: U(),
        postPurpose: f.postPurpose
      }));
    }, [a, f, U]),
    W = T8n(K => {
      if (f.kind !== "firstAction" || y.current) return;
      const {
        appScanEnabled: G,
        completionBarrier: Y,
        purposeId: Q,
        roleId: X
      } = f.postPurpose;
      a.trackEvent("glass.ftux_first_action.card_clicked", {
        jobRole: eqi(X),
        useCase: Q,
        appScanEnabled: G,
        cardKind: K.kind,
        cardId: Slb(K),
        cardIndex: f.suggestions.indexOf(K)
      });
      const ee = new AbortController();
      S.current?.abort(), S.current = ee, c.executeCommand(z6i);
      const te = U();
      g({
        kind: "startingFirstAction",
        detectedApps: f.detectedApps,
        loadingBeat: te,
        postPurpose: f.postPurpose,
        suggestions: f.suggestions
      }), (async () => {
        try {
          await DaE({
            prompt: K.prompt,
            homeWorkspaceIdentifier: r,
            agentRepositoryService: o,
            modelConfigService: u,
            commandBridgeService: l,
            tabPersistenceService: h,
            layoutService: s,
            consumeEmptyStateStep: re => {
              p.consumeEmptyStateStep(re);
            },
            startupAbortSignal: ee.signal
          });
        } catch (re) {
          if (await te, ee.signal.aborted || !b.current || y.current) return;
          Sr(re), g(se => se.kind === "startingFirstAction" ? {
            kind: "firstAction",
            detectedApps: se.detectedApps,
            postPurpose: se.postPurpose,
            suggestions: se.suggestions
          } : se);
          return;
        } finally {
          S.current === ee && (S.current = void 0);
        }
        if (!b.current || y.current) return;
        const ie = await Y;
        await te, !(!b.current || y.current) && (y.current = !0, n(ie, Q, X));
      })();
    }, [o, a, l, c, n, p, r, s, u, f, U, h]);
  return {
    dismissAfterPersistedAnswers: T8n(() => (y.current = !0, S.current?.abort(), N.current?.cancel(), N.current = void 0, f.kind === "welcome" || f.kind === "purpose" ? !1 : (f.postPurpose.completionBarrier.then(K => n(K, f.postPurpose.purposeId, f.postPurpose.roleId)), !0)), [n, f]),
    handleSelectFirstActionSuggestion: W,
    handleSelectPurpose: $,
    handleSelectRole: j,
    handleSkipFirstAction: H,
    phase: f,
    purposeSelectionEnabled: w
  };
}
var wlb,
  Clb,
  Tlb,
  Elb,
  FaE = L({
    "use-ftux-wizard-flow.react.js"() {
      "use strict";

      E(), Rt(), Xn(), bi(), lqs(), ul(), Ss(), qf(), Bm(), y7(), HPt(), F0(), Yn(), Dp(), Dw(), e3e(), dx(), vlb(), MaE(), NaE(), flb(), wlb = "glass_ftux_first_action_config", Clb = "glass_ftux_app_scan", Tlb = 750, Elb = 1500;
    }
  }),
  Ilb = {};
fa(Ilb, {
  FtuxWizardOverlay: () => $aE
});
import { c as BaE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as xlb, useRef as cqs, useState as UaE } from "./react-runtime/react/esm-index-production.js";
import { jsx as I8n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jaE(t) {
  const {
      name: e,
      purposeId: n,
      roleId: i
    } = t,
    r = IaE(i),
    s = n === "coding" ? D("glass.ftuxWizard.purpose.userRule.purpose.coding", "They prefer coding workflows: working directly in code to create, debug, and iterate.") : D("glass.ftuxWizard.purpose.userRule.purpose.tasks", "They prefer task workflows: researching, planning, and completing tasks across apps or the computer.");
  return e ? D("glass.ftuxWizard.purpose.userRule.full.named", "The user's name is {0}. Their role is {1}. {2}", e, r, s) : D("glass.ftuxWizard.purpose.userRule.full", "The user's role is {0}. {1}", r, s);
}
function $aE(t) {
  const e = BaE(56),
    {
      onBeginDismiss: n,
      onDismiss: i,
      startIntro: r
    } = t,
    s = Qe(Zr),
    o = Qe(ts),
    a = Qe(nVe),
    l = Qe(KGi),
    c = _l(Rlb),
    {
      authId: u,
      profileName: d,
      isDisplayNamePending: h
    } = fN(),
    [p, f] = UaE(!1),
    g = cqs(!0),
    _ = cqs(!1),
    b = cqs(null),
    y = aK();
  let S;
  e[0] !== h || e[1] !== d ? (S = PaE(d, h), e[0] = h, e[1] = d, e[2] = S) : S = e[2];
  const k = S;
  let w;
  e[3] !== o ? (w = async (me, fe) => {
    if (!o.isAuthenticated()) return {
      persisted: !1,
      identity: void 0
    };
    await (await o.dashboardClient()).setJobData(new Zza({
      jobRole: eqi(fe),
      useCase: me
    }));
    const ge = o.getCurrentAuthId();
    return !o.isAuthenticated() || ge === void 0 ? {
      persisted: !0,
      identity: void 0
    } : {
      persisted: !0,
      identity: {
        authId: ge,
        teamId: o.getTeamId()
      }
    };
  }, e[3] = o, e[4] = w) : w = e[4];
  const T = w;
  let I;
  e[5] !== o || e[6] !== k || e[7] !== a ? (I = async (me, fe) => {
    (await o.awaitInitialPrivacyModeFetch()) && o.granularPrivacyModeRawEnum() !== uu.NO_STORAGE && (await a.addItem("", jaE({
      name: k,
      purposeId: me,
      roleId: fe
    })));
  }, e[5] = o, e[6] = k, e[7] = a, e[8] = I) : I = e[8];
  const A = I;
  let P;
  e[9] !== T || e[10] !== A || e[11] !== c || e[12] !== l ? (P = (me, fe) => (A(me, fe).catch(Sr), T(me, fe).then(async be => be.persisted ? (c && be.identity !== void 0 && (await Xd(eoE({
    identity: be.identity,
    recommendedActionsService: l
  }).catch(Sr), Alb)), !0) : !1).catch(HaE)), e[9] = T, e[10] = A, e[11] = c, e[12] = l, e[13] = P) : P = e[13];
  const M = P,
    N = cqs(void 0);
  let O;
  e[14] !== n || e[15] !== i || e[16] !== y ? (O = () => {
    if (!(!g.current || _.current)) {
      if (_.current = !0, y) {
        i();
        return;
      }
      f(!0), n(), N.current = window.setTimeout(i, w5c);
    }
  }, e[14] = n, e[15] = i, e[16] = y, e[17] = O) : O = e[17];
  const U = O;
  let j;
  e[18] !== s || e[19] !== U ? (j = (me, fe, be) => {
    !g.current || _.current || (me && s.trackEvent("glass.ftux_wizard.completed", {
      jobRole: eqi(be),
      useCase: fe
    }), U());
  }, e[18] = s, e[19] = U, e[20] = j) : j = e[20];
  const $ = j;
  let H;
  e[21] !== u || e[22] !== M || e[23] !== $ || e[24] !== r ? (H = {
    authId: u,
    commitFtuxAnswers: M,
    completeOverlay: $,
    startIntro: r
  }, e[21] = u, e[22] = M, e[23] = $, e[24] = r, e[25] = H) : H = e[25];
  const {
    dismissAfterPersistedAnswers: W,
    handleSelectFirstActionSuggestion: z,
    handleSelectPurpose: K,
    handleSelectRole: G,
    handleSkipFirstAction: Y,
    phase: Q,
    purposeSelectionEnabled: X
  } = OaE(H);
  let ee, te;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (ee = () => (g.current = !0, () => {
    g.current = !1, N.current !== void 0 && window.clearTimeout(N.current);
  }), te = [], e[26] = ee, e[27] = te) : (ee = e[26], te = e[27]), xlb(ee, te);
  let ie, re;
  e[28] !== W || e[29] !== U || e[30] !== r ? (ie = () => {
    if (!r) return;
    b.current?.focus({
      preventScroll: !0
    });
    const me = fe => {
      fe.key === "Escape" && (fe.preventDefault(), W() || U());
    };
    return window.addEventListener("keydown", me), () => window.removeEventListener("keydown", me);
  }, re = [W, U, r], e[28] = W, e[29] = U, e[30] = r, e[31] = ie, e[32] = re) : (ie = e[31], re = e[32]), xlb(ie, re);
  let se;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (se = D("glass.ftuxWizard.ariaLabel", "First-time setup"), e[33] = se) : se = e[33];
  const oe = p ? 0 : 1,
    le = y ? "none" : `opacity ${w5c}ms ${zXe}`,
    ce = !r || p ? "none" : "auto";
  let ae;
  e[34] !== oe || e[35] !== le || e[36] !== ce ? (ae = {
    backgroundColor: "var(--glass-onboard-surface-background)",
    opacity: oe,
    transition: le,
    pointerEvents: ce
  }, e[34] = oe, e[35] = le, e[36] = ce, e[37] = ae) : ae = e[37];
  let de;
  e[38] !== $ || e[39] !== k || e[40] !== z || e[41] !== K || e[42] !== G || e[43] !== Y || e[44] !== Q.kind || e[45] !== Q.loadingBeat || e[46] !== Q.postPurpose || e[47] !== Q.suggestions || e[48] !== X || e[49] !== r ? (de = Q.kind === "welcome" ? I8n(AaE, {
    firstName: k,
    onSelectRole: G,
    startIntro: r
  }) : Q.kind === "purpose" ? I8n(TaE, {
    onSelectOption: K,
    selectionEnabled: X
  }) : Q.kind === "firstAction" ? I8n(gaE, {
    onSelectSuggestion: z,
    onSkip: Y,
    suggestions: Q.suggestions
  }) : Q.kind === "appScan" ? null : I8n(kaE, {
    completionBarrier: Q.kind === "loading" ? Q.postPurpose.completionBarrier : void 0,
    loadingBeat: Q.loadingBeat,
    onComplete: me => $(me, Q.postPurpose.purposeId, Q.postPurpose.roleId)
  }), e[38] = $, e[39] = k, e[40] = z, e[41] = K, e[42] = G, e[43] = Y, e[44] = Q.kind, e[45] = Q.loadingBeat, e[46] = Q.postPurpose, e[47] = Q.suggestions, e[48] = X, e[49] = r, e[50] = de) : de = e[50];
  let ue;
  e[51] !== de ? (ue = I8n("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-2lwn1j",
    children: de
  }), e[51] = de, e[52] = ue) : ue = e[52];
  let pe;
  return e[53] !== ae || e[54] !== ue ? (pe = I8n("div", {
    ref: b,
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-1snuhyv glass-78zum5 glass-dt5ytf glass-1a5igra",
    "aria-label": se,
    "aria-modal": "true",
    "data-ftux-wizard-overlay": "",
    role: "dialog",
    tabIndex: -1,
    style: ae,
    children: ue
  }), e[53] = ae, e[54] = ue, e[55] = pe) : pe = e[55], pe;
}
function HaE(t) {
  return Sr(t), !1;
}
var Alb,
  Rlb,
  WaE = L({
    "ftux-wizard-overlay.react.js"() {
      "use strict";

      E(), Mu(), aI(), Xn(), bi(), Lt(), Ss(), Rs(), Clt(), pu(), HM(), lK(), Yn(), s5c(), a5c(), vaE(), waE(), EaE(), rqs(), flb(), FaE(), Alb = 4e3, Rlb = "glass_empty_state_recommended_actions";
    }
  }),
  Plb = {};
fa(Plb, {
  PrettyDialogGlass: () => olE
});
import { c as $Dt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as U5c, useRef as j5c, useState as Ern, createElement as Mlb } from "./react-runtime/react/esm-index-production.js";
import { jsx as GE, jsxs as ufe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GaE() {
  const t = $Dt(3),
    [e, n] = Ern(!1),
    i = j5c(null),
    r = j5c(null);
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = l => {
    if (i.current?.disconnect(), i.current = null, r.current = null, !l) return;
    const c = () => {
      const u = Array.from(l.children),
        d = u.reduce(qaE, 0) + Math.max(0, u.length - 1) * 8;
      (r.current === null || d > r.current) && (r.current = d);
      const h = r.current + 16 > l.clientWidth;
      n(h);
    };
    c(), i.current = new ResizeObserver(c), i.current.observe(l);
  }, t[0] = s) : s = t[0];
  const o = s;
  let a;
  return t[1] !== e ? (a = {
    footerRef: o,
    isOverflowing: e
  }, t[1] = e, t[2] = a) : a = t[2], a;
}
function qaE(t, e) {
  return t + e.scrollWidth;
}
function zaE(t) {
  const e = t.target;
  return e instanceof HTMLElement && e.closest(`[${H5c}="true"]`) !== null;
}
function VaE(t) {
  const e = $Dt(14),
    {
      checked: n,
      onChange: i,
      label: r,
      openRef: s,
      tooltip: o
    } = t;
  let a, l;
  e[0] !== s ? (a = () => () => {
    s.current = !1;
  }, l = [s], e[0] = s, e[1] = a, e[2] = l) : (a = e[1], l = e[2]), U5c(a, l);
  let c;
  e[3] !== s ? (c = p => {
    s.current = p;
  }, e[3] = s, e[4] = c) : c = e[4];
  let u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = GE(mn.Trigger, {
    children: GE(co, {
      "aria-label": "More options",
      icon: "ellipsis",
      size: "sm"
    })
  }), e[5] = u) : u = e[5];
  let d;
  e[6] !== n || e[7] !== r || e[8] !== i || e[9] !== o ? (d = GE(mn.Content, {
    "aria-label": "More options",
    backdrop: !1,
    placement: "top-start",
    children: GE(mn.SwitchItem, {
      checked: n,
      onChange: i,
      tooltip: o,
      children: r
    })
  }), e[6] = n, e[7] = r, e[8] = i, e[9] = o, e[10] = d) : d = e[10];
  let h;
  return e[11] !== c || e[12] !== d ? (h = ufe(mn, {
    closeOnSelect: !1,
    onOpenChange: c,
    returnFocusOnSelect: !1,
    children: [u, d]
  }), e[11] = c, e[12] = d, e[13] = h) : h = e[13], h;
}
function Dlb(t) {
  switch (t) {
    case "danger":
      return {
        variant: "primary",
        tone: "danger"
      };
    case "primary":
      return {
        variant: "primary"
      };
    case "secondary":
      return {
        variant: "outline"
      };
    case void 0:
      return {
        variant: "outline"
      };
    default:
      return t;
  }
}
function KaE(t) {
  const e = $Dt(2),
    {
      text: n
    } = t;
  let i;
  return e[0] !== n ? (i = GE(Uf, {
    maxHeight: "min(600px, 40vh)",
    rootStyle: Irn.promptPreview,
    children: GE("div", {
      className: "glass-1ewljbl glass-11wthnw glass-37zpob glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-126k92a glass-j0a0fe",
      children: n
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function YaE(t) {
  return t.type === "copyableValue";
}
function XaE(t) {
  const e = $Dt(25),
    {
      message: n
    } = t;
  let i;
  e[0] !== n ? (i = () => {
    n.onCopy?.();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s, o, a, l;
  if (e[2] !== n.className || e[3] !== n.copyAriaLabel) {
    const g = {
      className: "glass--default-marker glass-6s0dn4 glass-4hruae glass-1qpm04d glass-178xt8z glass-13fuv20 glass-1sgdaj6 glass-s1s249 glass-32b0ac glass-1gmdgdj glass-so031l glass-1q0q8m5 glass-zwgrol glass-e0pwq glass-19ypqd9 glass-14onww4 glass-1043rbw glass-1wd3ewq glass-1ypdohk glass-78zum5 glass-1wm8ruf glass-1dbef6d glass-37zpob glass-1k5org8 glass-euugli glass-bf0wle glass-1jkygx glass-1q9q1c5 glass-1o7kk3e glass-dpxx8g glass-h8yej3 glass-4xl6zf glass-9v5kkp glass-1725o6r glass-13iak60"
    };
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (s = {
      [H5c]: "true"
    }, e[8] = s) : s = e[8], o = g, a = n.copyAriaLabel ?? "Copy value", l = pi(g.className, n.className), e[2] = n.className, e[3] = n.copyAriaLabel, e[4] = s, e[5] = o, e[6] = a, e[7] = l;
  } else s = e[4], o = e[5], a = e[6], l = e[7];
  let c;
  e[9] !== n.value ? (c = GE("span", {
    className: "glass-1wd3ewq glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-iiclqw glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: n.value
  }), e[9] = n.value, e[10] = c) : c = e[10];
  const u = n.isCopied ? "check" : "copy",
    d = n.isCopied && Irn.copyableValueIconCopied;
  let h;
  e[11] !== d ? (h = [Irn.copyableValueIcon, d], e[11] = d, e[12] = h) : h = e[12];
  let p;
  e[13] !== u || e[14] !== h ? (p = GE($t, {
    "aria-hidden": !0,
    name: u,
    rootStyle: h,
    size: "base"
  }), e[13] = u, e[14] = h, e[15] = p) : p = e[15];
  let f;
  return e[16] !== r || e[17] !== n.value || e[18] !== p || e[19] !== s || e[20] !== o || e[21] !== a || e[22] !== l || e[23] !== c ? (f = ufe("button", {
    ...s,
    ...o,
    "aria-label": a,
    className: l,
    onClick: r,
    title: n.value,
    type: "button",
    children: [c, p]
  }), e[16] = r, e[17] = n.value, e[18] = p, e[19] = s, e[20] = o, e[21] = a, e[22] = l, e[23] = c, e[24] = f) : f = e[24], f;
}