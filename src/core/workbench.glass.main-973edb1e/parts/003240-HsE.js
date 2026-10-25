function HsE(t) {
  const e = Wob(9),
    {
      size: n,
      pointer: i
    } = t,
    r = OsE(trn),
    {
      shape: s,
      color: o
    } = r?.look ?? i8e,
    a = yNs() ?? "light",
    l = Gob(null),
    c = Gob(null);
  jsE(i, l, c);
  let u;
  e[0] !== o || e[1] !== a ? (u = BsE(Ptb(o, a)), e[0] = o, e[1] = a, e[2] = u) : u = e[2];
  let d;
  e[3] !== s ? (d = Fob(s), e[3] = s, e[4] = d) : d = e[4];
  let h;
  return e[5] !== n || e[6] !== u || e[7] !== d ? (h = qob("span", {
    className: "glass-78zum5 glass-2lah0s",
    "data-component": "grok-mark",
    ref: l,
    children: qob(Oob, {
      appearance: u,
      body: d,
      fill: yGs,
      isPlaying: !1,
      maxFrameRate: zob,
      ref: c,
      size: n,
      state: "idle"
    })
  }), e[5] = n, e[6] = u, e[7] = d, e[8] = h) : h = e[8], h;
}
var zob,
  Vob,
  t5c,
  WsE = L({
    "main-bot-live-mark.react.js"() {
      "use strict";

      E(), Dtb(), Hob(), X$(), nrn(), gWs(), zob = 30, Vob = .5, t5c = new Map();
    }
  });
function GsE(t) {
  const e = Rtb.find(s => s === t.avatarShape) ?? i8e.shape,
    n = nGs.find(s => s.id === t.avatarColor)?.id ?? i8e.color,
    i = `${e}:${n}`;
  let r = n5c.get(i);
  return r === void 0 && (r = {
    shape: e,
    color: n
  }, n5c.set(i, r)), r;
}
function qsE({
  shape: t,
  color: e
}, n) {
  const i = `${t}:${e}:${n}`;
  let r = i5c.get(i);
  return r === void 0 && (r = DsE({
    body: Fob(t),
    ink: Ptb(e, n),
    size: Kob
  }), i5c.set(i, r)), r;
}
var Kob,
  n5c,
  i5c,
  zsE = L({
    "main-bot-mark-still.js"() {
      "use strict";

      E(), Dtb(), Hob(), gWs(), Kob = 64, n5c = new Map([[`${i8e.shape}:${i8e.color}`, i8e]]), i5c = new Map();
    }
  }),
  Yob = {};
fa(Yob, {
  CLEARED_SEND_NOTICE_TEXT: () => ALc,
  CLOUD_BUBBLE_LOAD_FAILED_TEXT: () => YLc,
  GrokBotTranscriptTail: () => YNc,
  INITIAL_MAIN_BOT_TRANSCRIPT_STATE: () => J7n,
  MAIN_BOT_ERROR_ROW_SUBTYPE: () => EWs,
  MAIN_BOT_INTRO_SUBTITLE: () => ANc,
  MAIN_BOT_INTRO_TITLE: () => xNc,
  MAIN_BOT_NOT_SENT_LABEL: () => iLc,
  MAIN_BOT_PENDING_SEND_TITLE: () => HLc,
  MAIN_BOT_RECONNECTING_ROW_SUBTYPE: () => zNc,
  MAIN_BOT_RETRY_LABEL: () => rLc,
  MAIN_BOT_SENDING_TEXT: () => nLc,
  MAIN_BOT_UNREACHABLE_REASON: () => PLc,
  MAX_PROJECT_TAGS_PER_MESSAGE: () => orn,
  MainBotChat: () => PtE,
  MainBotCloudService: () => mGi,
  MainBotConversations: () => _Gi,
  MainBotIntro: () => INc,
  MainBotLiveMark: () => HsE,
  MainBotPlane: () => bJ_,
  MainBotPlaneNavigationContext: () => bWs,
  MainBotProjectsTray: () => GZ_,
  MainBotProjectsTrayPanel: () => WZ_,
  MainBotReplyBadge: () => $J_,
  MainBotReplyCard: () => PNc,
  MainBotSendRetryContext: () => MWs,
  MainBotService: () => dGi,
  MainBotTranscriptRowView: () => tLc,
  MainBotTranscriptSession: () => MLc,
  MainBotUnsupportedCard: () => uZ_,
  MainBotUserMessageBox: () => JZ_,
  NO_CLOUD_TURN_RECORD: () => QWs,
  PROJECTS_TRAY_LABEL: () => RWs,
  PROJECTS_TRAY_LIMIT_TEXT: () => JNc,
  PROJECTS_TRAY_NO_MATCH_TEXT: () => ZNc,
  PROJECT_HARNESS_COMPOSER_PLACEHOLDER: () => nOc,
  ProjectHarnessTranscript: () => eOc,
  RECONNECTING_TEXT: () => qNc,
  REPLY_BADGE_CANCEL_LABEL: () => BWs,
  REPLY_BADGE_LABEL: () => FWs,
  REPLY_CANCELED_ANNOUNCEMENT: () => UWs,
  REPLY_CARD_EARLIER_MESSAGE: () => kWs,
  REPLY_CARD_LOADING_MESSAGE: () => MNc,
  TRANSCRIPT_TAIL_SPACE_PX: () => NWs,
  TURN_START_WAIT_MS: () => uGi,
  UNCONFIRMED_SEND_WAIT_MS: () => RLc,
  applyHumanBubbleAdjacency: () => mZ_,
  applySentBubbleAdjacency: () => gZ_,
  attemptsOf: () => WLc,
  cloudTranscriptStateOf: () => Geb,
  countProjectTags: () => $Z_,
  createMainBotService: () => feb,
  drawsRow: () => GNc,
  foldMainBotLiveRows: () => FQ_,
  isHumanBubble: () => CZT,
  isReplyableRow: () => hZ_,
  isTaggableProjectHeader: () => jZ_,
  isTerminalToolCallStatus: () => LQ_,
  latestRequestIdOf: () => wNc,
  liveStaleDelayMs: () => aeb,
  liveStateOf: () => BQ_,
  mainBotConversationsFor: () => BtE,
  mainBotLinks: () => Ctb,
  mainBotLookOf: () => GsE,
  mainBotStillUrl: () => qsE,
  mainBotTranscriptReducer: () => ILc,
  mainRows: () => jWs,
  observeTurns: () => Neb,
  parseGrokBotTranscriptRow: () => fWs,
  previewLine: () => drn,
  projectHarnessComposerPlaceholder: () => ntb,
  projectHarnessFollowupSurface: () => ttb,
  projectHarnessReplyTarget: () => atb,
  projectMention: () => HZ_,
  projectOptions: () => rGi,
  projectSenderOf: () => WNc,
  projectWaitsOf: () => PQ_,
  readCloudConversation: () => KLc,
  replyBadgeName: () => mLc,
  replyCardLabel: () => SWs,
  replyTargetOf: () => RQ_,
  resolveMainBotMentionChip: () => sGi,
  retryTurns: () => Leb,
  sendTookComposerDraft: () => otb,
  stackedProjectsShown: () => nZ_,
  toAgentTranscriptEntries: () => yZ_,
  turnFailureOf: () => OQ_,
  unconfirmedSendDelayMs: () => VJT,
  unsupportedCardText: () => ONc,
  useMainBotProjectsMentionSlot: () => qZ_,
  useMainBotSubmit: () => yeb,
  useMainBotWorkingProjects: () => FLc,
  useProjectHarnessDraft: () => ltb,
  useProjectHarnessSendSteers: () => utb,
  useSingleFlightTransition: () => _eb,
  useWorkerRuns: () => mtb,
  waitRunsOf: () => Web,
  workingLineOf: () => jNc,
  workingStatus: () => vZ_
});
var VsE = L({
  "main-bot-module.react.js"() {
    "use strict";

    E(), TZ_(), irn(), XNc(), Peb(), QLc(), zLc(), etb(), rOc(), _tb(), sOc(), Jeb(), ctb(), htb(), MtE(), UtE(), RNc(), yWs(), eLc(), Etb(), WsE(), zsE(), OJ_(), CWs(), qWs(), NLc(), heb(), tGi(), fLc(), FNc(), TWs(), oLc(), TLc(), rJ_(), hrn(), Seb(), $Lc();
  }
});
function HGs() {
  return o8e === void 0 && (o8e = mWs(Promise.resolve().then(() => (VsE(), Yob))), o8e.then(() => WGs.forEach(t => t()), () => {})), o8e;
}
function KsE() {
  return o8e?.status === "fulfilled" ? o8e.value : void 0;
}
function YsE(t) {
  return WGs.add(t), () => WGs.delete(t);
}
function Xob(t) {
  return o8e?.status === "fulfilled" ? t.serviceFrom(o8e.value) : void 0;
}
function XsE(t, e) {
  Xob(t)?.releaseTranscript(e);
}
function QsE(t) {
  Xob(t)?.forgetUser();
}
async function ZsE(t) {
  const e = o8e;
  if (e !== void 0) try {
    const n = await e;
    t.serviceFrom(n).forgetEnsure();
  } catch {
    o8e === e && (o8e = void 0);
  }
}
var o8e,
  WGs,
  GGs = L({
    "main-bot-entry.js"() {
      "use strict";

      E(), JWi(), WGs = new Set();
    }
  }),
  T1e = L({
    "use-listenable-property-value.react.js"() {
      "use strict";

      E(), Wut();
    }
  });
function r5c(t) {
  return [...Zob, "actions", t.authId, t.teamId];
}
function JsE(t, e) {
  return t?.authId === e.authId && t.teamId === e.teamId;
}
async function Qob(t) {
  return (await t.recommendedActionsService.listRecommendedActions(new u3l({
    surface: TSs.GLASS_EMPTY_STATE_QUICKSTART
  }), {
    signal: t.signal
  })).actions;
}
function eoE(t) {
  const e = r5c(t.identity);
  return qXe.fetchQuery({
    queryKey: e,
    queryFn: ({
      signal: n
    }) => Qob({
      recommendedActionsService: t.recommendedActionsService,
      signal: n
    }),
    staleTime: 0
  }).then(n => (JsE(t.recommendedActionsService.getCurrentCacheIdentity(), t.identity) || qXe.removeQueries({
    queryKey: e,
    exact: !0
  }), n));
}
function toE(t) {
  qXe.setQueryData(r5c(t.identity), e => e?.filter(n => n.actionId !== t.actionId));
}
function noE(t) {
  if (gVt(t.error)) return;
  const {
    actionId: e,
    dismissedAction: n,
    dismissedIndex: i,
    queryKey: r
  } = t;
  qXe.setQueryData(r, s => {
    const o = s ?? [];
    if (o.some(c => c.actionId === e)) return o;
    const a = i >= 0 ? Math.min(i, o.length) : o.length,
      l = [...o];
    return l.splice(a, 0, n), l;
  });
}
var Zob,
  qXe,
  s5c = L({
    "glass-recommended-actions-query.js"() {
      "use strict";

      E(), xh(), pf(), JDn(), Zob = ["glass-empty-state-recommended-actions"], qXe = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !1,
            retry: rS(2),
            staleTime: 300 * 1e3
          }
        }
      });
    }
  });
function ioE(t) {
  return typeof t != "object" || t === null ? !1 : "schema" in t && t.schema === o5c && "authId" in t && typeof t.authId == "string" && "teamId" in t && (typeof t.teamId == "number" || t.teamId === null) && "updatedAtMs" in t && typeof t.updatedAtMs == "number" && Number.isFinite(t.updatedAtMs) && "actionsJson" in t && Array.isArray(t.actionsJson) && t.actionsJson.every(e => typeof e == "string");
}
function roE(t, e) {
  return t.authId === e.authId && (t.teamId ?? void 0) === e.teamId;
}
function soE(t) {
  const e = t.get(Uh.RECOMMENDED_ACTIONS_CACHE, qo.APPLICATION);
  if (e !== void 0) try {
    const n = JSON.parse(e);
    return ioE(n) ? n : void 0;
  } catch {
    return;
  }
}
function ooE(t) {
  let e = qGs.get(t.storageService);
  e === void 0 && (e = new Map(), qGs.set(t.storageService, e));
  let n = e.get(t.identity.authId);
  n === void 0 && (n = new Map(), e.set(t.identity.authId, n));
  let i = n.get(t.identity.teamId);
  return i === void 0 && (i = new Set(), n.set(t.identity.teamId, i)), i;
}
function aoE(t) {
  const e = qGs.get(t.storageService)?.get(t.identity.authId)?.get(t.identity.teamId);
  return e === void 0 || e.size === 0 ? t.actions : t.actions.filter(n => !e.has(n.actionId));
}
function Job(t) {
  const e = {
    schema: o5c,
    authId: t.identity.authId,
    teamId: t.identity.teamId ?? null,
    updatedAtMs: t.updatedAtMs,
    actionsJson: t.actions.map(n => n.toJsonString())
  };
  t.storageService.store(Uh.RECOMMENDED_ACTIONS_CACHE, JSON.stringify(e), qo.APPLICATION, qg.MACHINE);
}
function eab(t) {
  const e = soE(t.storageService);
  if (!(!e || !roE(e, t.identity))) try {
    return {
      actions: e.actionsJson.map(n => c3l.fromJsonString(n, {
        ignoreUnknownFields: !0
      })),
      updatedAtMs: e.updatedAtMs
    };
  } catch {
    return;
  }
}
function loE(t) {
  const e = aoE(t);
  return Job({
    ...t,
    actions: e,
    updatedAtMs: Date.now()
  }), e;
}
function coE(t) {
  const e = ooE(t);
  e.add(t.actionId);
  const n = eab(t);
  n !== void 0 && Job({
    storageService: t.storageService,
    identity: t.identity,
    actions: n.actions.filter(i => !e.has(i.actionId)),
    updatedAtMs: n.updatedAtMs
  });
}
var o5c,
  qGs,
  uoE = L({
    "glass-recommended-actions-persisted-cache.js"() {
      "use strict";

      E(), JDn(), F_(), fu(), o5c = 1, qGs = new WeakMap();
    }
  }),
  KGi,
  zGs,
  a5c = L({
    "glass-recommended-actions-service.js"() {
      "use strict";

      E(), j0g(), JDn(), Un(), kt(), cC(), pf(), Rs(), fu(), uoE(), KGi = Qn("glassRecommendedActionsService"), zGs = class {
        constructor(t, e, n) {
          this.instantiationService = t, this.authenticationService = e, this.storageService = n, this.recommendedActionsBackendClient = this.instantiationService.createInstance(gb, {
            service: m3l
          });
        }
        getCachedRecommendedActions(t) {
          return eab({
            storageService: this.storageService,
            identity: t
          });
        }
        async listRecommendedActions(t, e) {
          const n = this.getCurrentCacheIdentity(),
            r = await (await this.recommendedActionsBackendClient.get()).listRecommendedActions(t, {
              signal: e?.signal
            }),
            s = this.writeCacheIfCurrent(n, r.actions);
          return s === r.actions ? r : new d3l({
            actions: [...s]
          });
        }
        async dismissRecommendedAction(t, e) {
          const n = this.getCurrentCacheIdentity(),
            i = await this.recommendedActionsBackendClient.get();
          try {
            const r = await i.dismissRecommendedAction(t, {
              signal: e?.signal
            });
            return this.removeCachedActionIfCurrent(n, t.actionId), r;
          } catch (r) {
            throw gVt(r) && this.removeCachedActionIfCurrent(n, t.actionId), r;
          }
        }
        async completeRecommendedAction(t, e) {
          const n = this.getCurrentCacheIdentity(),
            r = await (await this.recommendedActionsBackendClient.get()).completeRecommendedAction(t, {
              signal: e?.signal
            });
          return this.removeCachedActionIfCurrent(n, t.actionId), r;
        }
        getCurrentCacheIdentity() {
          const t = this.authenticationService.getCurrentAuthId();
          if (t !== void 0) return {
            authId: t,
            teamId: this.authenticationService.getTeamId()
          };
        }
        isCurrentCacheIdentity(t) {
          const e = this.getCurrentCacheIdentity();
          return e !== void 0 && e.authId === t.authId && e.teamId === t.teamId;
        }
        writeCacheIfCurrent(t, e) {
          return t === void 0 || !this.isCurrentCacheIdentity(t) ? e : loE({
            storageService: this.storageService,
            identity: t,
            actions: e
          });
        }
        removeCachedActionIfCurrent(t, e) {
          t === void 0 || !this.isCurrentCacheIdentity(t) || coE({
            storageService: this.storageService,
            identity: t,
            actionId: e
          });
        }
      }, zGs = Ae([F(0, _n), F(1, ts), F(2, Vu)], zGs), Cn(KGi, zGs, 1);
    }
  });
import { c as doE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as hoE } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YGi(t, e) {
  const n = t === void 0 ? !0 : t,
    i = L7s(e?.targetWindow),
    r = e?.hideWhenFullscreen ?? !0;
  return n && Y9i === "mac" && (!r || !i);
}
function Srn(t) {
  const e = doE(10),
    {
      enabled: n,
      fillHeight: i,
      hideWhenFullscreen: r,
      targetWindow: s,
      widthPx: o
    } = t,
    a = n === void 0 ? !0 : n;
  let l;
  if (e[0] !== r || e[1] !== s ? (l = {
    hideWhenFullscreen: r,
    targetWindow: s
  }, e[0] = r, e[1] = s, e[2] = l) : l = e[2], !YGi(a, l)) return null;
  let u;
  e[3] !== o ? (u = o === void 0 ? void 0 : {
    "--glass-traffic-lights-spacer-override-width": `${o}px`
  }, e[3] = o, e[4] = u) : u = e[4];
  const d = u;
  let h;
  e[5] !== i ? (h = pi("glass-traffic-lights-spacer", {
    0: {
      className: "glass-1m06z11 glass-2lah0s"
    },
    1: {
      className: "glass-1m06z11 glass-2lah0s glass-5yr21d"
    }
  }[!!i << 0].className), e[5] = i, e[6] = h) : h = e[6];
  let p;
  return e[7] !== d || e[8] !== h ? (p = hoE("div", {
    "aria-hidden": "true",
    className: h,
    style: d
  }), e[7] = d, e[8] = h, e[9] = p) : p = e[9], p;
}
var krn = L({
  "glass-traffic-lights-spacer.react.js"() {
    "use strict";

    E(), Rt(), gdt(), O7s();
  }
});
import { c as poE } from "./react-runtime/react/esm-compiler-runtime-production.js";
function moE(t) {
  const e = poE(7),
    {
      openData: n,
      uiOverlayService: i
    } = t,
    r = n?.idToScrollTo,
    s = n?.scrollToSettingsLabelFullText,
    o = n?.skipScrollToId,
    a = n?.highlightStyle;
  let l, c;
  e[0] !== a || e[1] !== r || e[2] !== s || e[3] !== o || e[4] !== i ? (l = u => {
    if (r === void 0 && s === void 0) return;
    const d = Date.now() + nab,
      h = () => {
        const g = i.settingsOpenData.value;
        g !== void 0 && i.setSettingsOpenData({
          ...g,
          idToScrollTo: void 0,
          skipScrollToId: void 0,
          highlightStyle: void 0,
          scrollToSettingsLabelFullText: void 0
        });
      },
      p = () => {
        if (r !== void 0) return ZOv({
          document: Ut.document,
          idToScrollTo: r,
          skipScrollToId: o,
          highlightStyle: a,
          window: Ut
        });
        if (s === void 0) return !1;
        const g = Ut.document.querySelector(tab);
        return g !== null && JOv({
          scrollContainer: g,
          labelFullText: s,
          window: Ut
        });
      },
      f = () => {
        if (!u.isDisposed) {
          if (p()) {
            h();
            return;
          }
          if (Date.now() >= d) {
            h();
            return;
          }
          $l(f, iab, u);
        }
      };
    f();
  }, c = [r, s, o, a, i], e[0] = a, e[1] = r, e[2] = s, e[3] = o, e[4] = i, e[5] = l, e[6] = c) : (l = e[5], c = e[6]), cx(l, c);
}
var tab,
  nab,
  iab,
  foE = L({
    "use-settings-scroll-target.react.js"() {
      "use strict";

      E(), Ns(), Xn(), s6v(), WA(), tab = '[data-component="glass-settings-panel"]', nab = 3e3, iab = 50;
    }
  }),
  rab = {};
fa(rab, {
  CursorSettingsPanel: () => _oE
});
import { c as goE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as voE } from "./react-runtime/react/esm-index-production.js";
import { jsx as wrn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _oE(t) {
  const e = goE(14),
    {
      settingsWorkspace: n
    } = t,
    i = Qe(Y_),
    r = YO(i.settingsOpenData),
    s = ws_(n),
    o = fN();
  let a, l;
  e[0] !== s.visibleTabs || e[1] !== r || e[2] !== i ? (a = () => {
    const b = UDw(r, s.visibleTabs);
    b !== r && i.setSettingsOpenData(b);
  }, l = [s.visibleTabs, r, i], e[0] = s.visibleTabs, e[1] = r, e[2] = i, e[3] = a, e[4] = l) : (a = e[3], l = e[4]), voE(a, l);
  const c = UPs(r?.openTab, s.visibleTabs),
    u = kxv(c) ? c : null;
  let d;
  e[5] !== r || e[6] !== i ? (d = {
    openData: r,
    uiOverlayService: i
  }, e[5] = r, e[6] = i, e[7] = d) : d = e[7], moE(d);
  const p = o.isAccountClosed && oab.has(c) ? wrn(sa_, {
      sectionTitle: u6n[c]
    }) : u !== null ? ya_(u, n) : null,
    f = u ?? void 0;
  let g;
  e[8] !== p || e[9] !== u ? (g = p !== null && u === "models" ? wrn("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-h8yej3 glass-5yr21d glass-euugli glass-2lwn1j glass-w2csxc glass-1odjw0f glass-185mbhu glass-1597r2g glass-4o0cs4 glass-y2251v glass-122zoth glass-5xjfoy glass-677mk9",
    children: wrn("div", {
      className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-2lwn1j glass-6ikm8r glass-ryxfnj",
      children: wrn("div", {
        className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-h8yej3 glass-euugli glass-14x1fni glass-1rkehhm glass-9f619",
        children: p
      })
    })
  }) : wrn(Uf, {
    rootStyle: sab.reactScrollArea,
    children: wrn("div", {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-h8yej3 glass-euugli glass-14x1fni glass-1rkehhm glass-9f619",
      children: p
    })
  }), e[8] = p, e[9] = u, e[10] = g) : g = e[10];
  let _;
  return e[11] !== f || e[12] !== g ? (_ = wrn("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-h8yej3 glass-euugli glass-2lwn1j glass-6ikm8r glass-10wlt62",
    "data-component": "glass-settings-panel",
    "data-react-tab": f,
    children: g
  }), e[11] = f, e[12] = g, e[13] = _) : _ = e[13], _;
}
var sab,
  oab,
  boE = L({
    "cursor-settings-panel.react.js"() {
      "use strict";

      E(), Rt(), oEe(), Yy(), HM(), Cs_(), T1e(), Yn(), oa_(), Sa_(), foE(), sab = {
        reactScrollArea: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          $$css: !0
        }
      }, oab = new Set(["profile", "plan-usage", "background-composer"]);
    }
  });
import { c as yoE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as aab } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SoE(t) {
  if (typeof t == "number") return `${t}px`;
  const e = t ?? EMr;
  return cab[e] ?? e;
}
function koE(t) {
  switch (t) {
    case "spin":
    case "disabled":
    case "hidden":
      return t;
    default:
      return;
  }
}
function VGs(t) {
  const e = yoE(19),
    {
      icon: n,
      size: i,
      className: r,
      style: s,
      "aria-label": o
    } = t;
  let a;
  if (e[0] !== o || e[1] !== r || e[2] !== n.id || e[3] !== i || e[4] !== s) {
    a = Symbol.for("react.early_return_sentinel");
    e: {
      const f = lab.exec(n.id),
        g = f?.[1];
      if (g !== void 0 && t_e(g)) {
        a = aab($t, {
          "aria-label": o,
          className: r,
          modifier: koE(f?.[2]),
          name: g,
          size: i,
          style: s
        });
        break e;
      }
    }
    e[0] = o, e[1] = r, e[2] = n.id, e[3] = i, e[4] = s, e[5] = a;
  } else a = e[5];
  if (a !== Symbol.for("react.early_return_sentinel")) return a;
  let l;
  e[6] !== i ? (l = SoE(i), e[6] = i, e[7] = l) : l = e[7];
  const c = l,
    u = o ? void 0 : !0;
  let d;
  e[8] !== r || e[9] !== n ? (d = pi(ni.asClassName(n), r), e[8] = r, e[9] = n, e[10] = d) : d = e[10];
  let h;
  e[11] !== c || e[12] !== s ? (h = {
    fontSize: c,
    lineHeight: 1,
    ...s
  }, e[11] = c, e[12] = s, e[13] = h) : h = e[13];
  let p;
  return e[14] !== o || e[15] !== u || e[16] !== d || e[17] !== h ? (p = aab("span", {
    "aria-hidden": u,
    "aria-label": o,
    className: d,
    style: h
  }), e[14] = o, e[15] = u, e[16] = d, e[17] = h, e[18] = p) : p = e[18], p;
}
var lab,
  cab,
  l5c = L({
    "glass-theme-icon.react.js"() {
      "use strict";

      E(), Rt(), na(), lab = new RegExp(`^(${ni.iconNameExpression})(?:~([A-Za-z]+))?$`), cab = {
        xs: "0.625rem",
        sm: "0.75rem",
        base: "0.875rem",
        lg: "1rem",
        xl: "1.25rem",
        "2xl": "1.5rem"
      };
    }
  });
function woE() {
  QEt.requestUserInitiatedAd(wyt.IOS_DOWNLOAD_MENU);
}
var uab,
  dab,
  hab = L({
    "mobileIosLaunchInAppAd.js"() {
      "use strict";

      E(), Qke(), $Ri(), uab = "mobile_ios_launch_ad", dab = "account_menu";
    }
  }),
  pab = {};
fa(pab, {
  mountAuxiliaryReactRoot: () => KGs
});
import CoE from "./react-runtime/react-dom/esm-client-production.js";
function KGs({
  auxiliaryWindow: t,
  disposables: e,
  render: n,
  createRoot: i = CoE.createRoot,
  getPortalRoot: r = l => pV.get(l) ?? null,
  onError: s,
  onMounted: o,
  fillWindow: a = !0
}) {
  let l = !1,
    c,
    u;
  e.add(On(() => {
    l = !0, c?.unmount(), c = void 0, u?.remove(), u = void 0;
  })), t.whenStylesHaveLoaded.then(() => {
    if (l || t.window.closed) return;
    const d = t.window.document.createElement("div");
    a && (d.style.width = "100%", d.style.height = "100%"), t.contentContainer.appendChild(d), u = d;
    const h = r(t.window);
    c = i(d), c.render(n(h)), o?.();
  }).catch(d => {
    c?.unmount(), c = void 0, u?.remove(), u = void 0, s?.(d);
  });
}
var YGs = L({
  "auxiliaryWindowReactRoot.js"() {
    "use strict";

    E(), Cbe(), Ve();
  }
});
function k8n(t) {
  return EO(t);
}
function ToE(t) {
  switch (t) {
    case WAe.GITHUB:
      return mab;
    case WAe.GITLAB:
      return fab;
    default:
      return;
  }
}
function c5c(t) {
  try {
    const e = t.includes("://") ? t : `https://${t}`,
      n = new URL(e).hostname.toLowerCase();
    if (n === "github.com" || n.endsWith(".github.com") || n.startsWith("github.")) return WAe.GITHUB;
    if (n === "gitlab.com" || n.endsWith(".gitlab.com") || n.startsWith("gitlab.")) return WAe.GITLAB;
  } catch {}
  return WAe.UNSPECIFIED;
}
function EoE(t) {
  const e = k8n(t);
  if (e) try {
    const n = e.includes("://") ? e : `https://${e}`,
      i = new URL(n).hostname.toLowerCase();
    if (i === "github.com") return {
      provider: WAe.GITHUB,
      gheApplication: void 0
    };
    if (i === "gitlab.com") return {
      provider: WAe.GITLAB,
      gheApplication: gab
    };
  } catch {}
}
function IoE(t) {
  switch (t) {
    case "connected":
      return r7t.HAS_ACCESS;
    case "not_connected":
      return r7t.NOT_CONNECTED;
    case "unknown":
      return;
  }
}
var mab,
  fab,
  u5c,
  gab,
  d5c = L({
    "scmConnectAdUtils.js"() {
      "use strict";

      E(), _a(), Qke(), S_(), mab = "scm_connect_in_app_ad", fab = "scm_connect_in_app_ad_gitlab", u5c = "scm_connect_ad_cheap_probe", gab = tSr;
    }
  });
function xoE(t, e) {
  g5c.set(t, e);
}
function AoE(t) {
  return t === !1 ? {
    shouldDismiss: !1
  } : typeof t == "object" && t !== null && "shouldDismiss" in t && typeof t.shouldDismiss == "boolean" ? {
    shouldDismiss: t.shouldDismiss,
    message: "message" in t && typeof t.message == "string" ? t.message : void 0
  } : {
    shouldDismiss: !0
  };
}
function vab(t) {
  return Sab.has(t);
}
function RoE(t, e) {
  const n = t?.remoteUrl;
  if (n === void 0 || n.trim().length === 0) return e.preferred;
  const i = k8n(n);
  return e.all.find(r => k8n(r.url) === i);
}
function _ab(t, e) {
  const n = typeof t == "object" && t !== null ? t : {};
  return e === NRi || e === m5c ? {
    ...n,
    source: "ide_in_app_ad"
  } : {
    ...n,
    agentsWindowOpenSource: "ide_in_app_ad"
  };
}
async function h5c(t, e, n) {
  if (t.action?.case === "externalUrl") return await e.open(t.action.value, {
    openExternal: !0
  }), {
    shouldDismiss: !0
  };
  if (t.action?.case === "commandId") {
    const i = g5c.get(t);
    return i !== void 0 ? await n.executeCommand(t.action.value, i) : kab.has(t.action.value) ? await n.executeCommand(t.action.value, _ab(void 0, t.action.value)) : await n.executeCommand(t.action.value), {
      shouldDismiss: !0
    };
  } else if (t.action?.case === "clientAction" && vab(t.action.value.commandId)) {
    const i = t.action.value.args && Object.keys(t.action.value.args).length > 0 ? t.action.value.args : void 0;
    let r;
    return i ? r = await n.executeCommand(t.action.value.commandId, _ab(i, t.action.value.commandId)) : r = await n.executeCommand(t.action.value.commandId), AoE(r);
  }
  return {
    shouldDismiss: !0
  };
}
function p5c(t) {
  if (!t || !t.case) return "dismiss";
  switch (t.case) {
    case "externalUrl":
      return "externalUrl";
    case "commandId":
      return "commandId";
    case "clientAction":
      return vab(t.value.commandId) ? "clientAction" : "dismiss";
    default:
      return t;
  }
}
function bab(t) {
  switch (t) {
    case oF.PRIMARY:
      return "primary";
    case oF.SECONDARY:
      return "secondary";
    case oF.LEADING:
      return "leading";
    case oF.UNSPECIFIED:
      return "unspecified";
    default:
      return t;
  }
}
var m5c,
  f5c,
  yab,
  Sab,
  kab,
  g5c,
  v5c = L({
    "inAppAdActions.js"() {
      "use strict";

      E(), Qke(), ds(), kc(), mI(), Rs(), d5c(), zx(), m5c = "cursorai.action.switchToModelSlug", f5c = "cursor.connectSourceControlFromInAppAd", yab = "cursor.reviewBugbotFromAd", Sab = new Set([m5c, f5c]), kab = new Set([ime, __l, NRi, b_l]), g5c = new WeakMap(), us.registerCommand(f5c, async (t, e) => {
        const n = t.get(XS),
          i = t.get(oc),
          r = t.get(ts),
          s = n.getAvailableRemotes(),
          o = RoE(e, s);
        if (o === void 0) return {
          shouldDismiss: !1
        };
        const a = c5c(e?.remoteUrl ?? o.url),
          l = await n.hasGithubAccess({
            poll: !1,
            selectedRemote: o,
            skipCache: !0
          });
        return l.hasAccess ? {
          shouldDismiss: !0
        } : l.githubRedirectUrl ? (await i.open(l.githubRedirectUrl, {
          fromUserGesture: !0
        }), {
          shouldDismiss: !0
        }) : a === WAe.GITLAB ? (await r.integrations(), {
          shouldDismiss: !0
        }) : (await n.openGithubConnectUrl(o), {
          shouldDismiss: !0
        });
      });
    }
  });
function PoE(t, e, n) {
  return t.getContextKeyValue(Sm.key) ?? !1 ? e.getDynamicConfigParam("in_app_ads_dev_override_config", "ad_id_to_show", {
    disableExposureLog: !0
  }) === n : !1;
}
function MoE(t, e) {
  return t.id === Cab ? !(Lh(e, "autoRunBugbotOnCommit") ?? !1) : !0;
}
function wab(t, e) {
  return t.targetSurfaces.length === 0 ? !0 : t.targetSurfaces.includes(e);
}
var Cab,
  DoE = L({
    "inAppAdClientFilters.js"() {
      "use strict";

      E(), A_(), wu(), Cab = "enable_autoreview_on_commit_cta";
    }
  });
async function NoE(t, e) {
  const n = t.createInstance(gb, {
    service: tNi
  });
  try {
    return (await (await n.get()).hasSeenAd(new r3l({
      adId: e
    }))).hasSeen;
  } catch (i) {
    return t.invokeFunction(r => r.get(Ni)).error("[inAppAd] checkHasSeenAd failed", i), !0;
  } finally {
    n.dispose();
  }
}
async function LoE(t, e, n) {
  const i = t.createInstance(gb, {
    service: tNi
  });
  try {
    await (await i.get()).markAdAsSeen(new s3l({
      adId: e,
      analyticsVariant: n
    }));
  } catch (r) {
    t.invokeFunction(s => s.get(Ni)).error("[inAppAd] markAdAsSeen failed", r);
  } finally {
    i.dispose();
  }
}
var OoE = L({
    "inAppAdRpc.js"() {
      "use strict";

      E(), l3l(), a3l(), Xi(), cC();
    }
  }),
  FoE = L({
    "inAppAdTrigger.js"() {
      "use strict";

      E(), $Ri();
    }
  });
function XEe(t) {
  return t === QGi;
}
function w8n(t) {
  return t === _5c || t === Aab;
}
function BoE(t) {
  return t === Rab || t === Pab || t === Mab;
}
function Tab(t, e) {
  const n = t.clone(),
    i = n.buttons.find(r => r.action?.case === "commandId" && r.action.value === yab);
  if (i !== void 0) return xoE(i, {
    commitRootFsPath: e.commitRootFsPath,
    workspaceId: e.workspaceId
  }), n;
}
function UoE() {
  XGs = null, XGi = null;
}