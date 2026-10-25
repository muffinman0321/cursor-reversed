function iP0(t) {
  const e = as(),
    n = e.workbenchEnvironmentService.isGlass === !0,
    i = ibs(),
    r = vt(() => {
      const S = t.lastAiMessage;
      return S ? e.composerDataService.getComposerBubble(t.composerDataHandle, S.bubbleId) : null;
    }),
    s = vt(() => {
      const S = r();
      return S ? gks(S.text || "") : {
        found: !1,
        isOpen: !1,
        content: ""
      };
    }),
    o = vt(() => !!e.composerDataService.getLastAiBubble(t.composerDataHandle)?.errorDetails),
    a = vt(() => !(!s().found || o())),
    l = Wse(() => [...(e.composerDataService.getComposerDataIfLoaded(t.composerDataHandle.data.composerId)?.generatingBubbleIds ?? [])], (S, k) => k.includes(S)),
    c = vt(() => {
      const S = t.lastAiMessage;
      return S ? l(S.bubbleId) : !1;
    }),
    u = gbe("\u23CE"),
    d = vt(() => (t.composerDataHandle.data.text?.trim() ?? "").length > 0),
    h = () => {
      sOl()?.composerId === t.composerDataHandle.data.composerId && oOl(null);
    };
  jn(() => {
    d() && h();
  });
  const p = vt(() => ({
    proceed: e.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "proceed_instructions", {
      disableExposureLog: !1
    }) ?? "Issue reproduced, please proceed",
    markFixed: e.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "mark_fixed_instructions", {
      disableExposureLog: !1
    }) ?? "The issue has been fixed. Please clean up the instrumentation."
  }));
  jn(() => {
    if (n || !(a() && !s().isOpen && !c())) return;
    const k = w => {
      if (!i.hasFocusWithin()) return;
      YPg({
        e: w,
        composerDataHandle: t.composerDataHandle,
        plainText: t.composerDataHandle.data.text || "",
        services: e
      }) && (w.preventDefault(), w.stopPropagation());
    };
    e.window.addEventListener("keydown", k), Zn(() => {
      e.window.removeEventListener("keydown", k);
    });
  });
  const f = () => {
      const k = t.composerDataHandle.data?.text?.trim(),
        w = p().proceed,
        T = k || w;
      KPg({
        composerDataHandle: t.composerDataHandle,
        message: T,
        services: e,
        sourceBubbleId: t.lastAiMessage?.bubbleId
      });
    },
    g = async () => {
      e.analyticsService.trackEvent("debug_mode.mark_fixed");
      const S = t.composerDataHandle.data,
        k = S?.text?.trim(),
        w = p().markFixed,
        T = k ? w + " " + k : w;
      e.composerViewsService.triggerScrollToBottom(t.composerDataHandle), await e.composerChatService.submitChatMaybeAbortCurrent(S.composerId, T, {
        onDidSendRequest: () => {
          e.composerModesService.setComposerUnifiedMode(t.composerDataHandle, "agent");
        }
      });
    },
    _ = S => {
      S === null ? h() : oOl({
        composerId: t.composerDataHandle.data.composerId,
        button: S
      });
    };
  jn(() => {
    (s().isOpen || c()) && h();
  }), Zn(() => {
    h();
  });
  const [b, y] = Yt();
  return jn(() => {
    const S = b();
    if (!S) return;
    const k = new ResizeObserver(() => {
      e.composerViewsService.triggerScrollToBottom(t.composerDataHandle);
    });
    k.observe(S), Zn(() => k.disconnect());
  }), Ie(Bt, {
    get when() {
      return a();
    },
    get children() {
      var S = ZPg(),
        k = S.firstChild,
        w = k.firstChild,
        T = w.firstChild,
        I = w.nextSibling;
      return td(y, S), je(I, Ie(SPg, {
        maxHeight: 240,
        enableMasking: !0,
        bottomFadeSize: 15,
        topFadeSize: 0,
        maskColor: "var(--composer-pane-background, var(--vscode-sideBar-background))",
        scrollingDirection: "vertical",
        nonReactiveElementOptions: {
          alwaysConsumeMouseWheel: !0
        },
        children: A => (() => {
          var P = JPg(),
            M = A;
          return typeof M == "function" ? td(M, P) : A = P, je(P, Ie(tMg, {
            get rawText() {
              return s().content;
            },
            get finished() {
              return !s().isOpen;
            }
          })), P;
        })()
      })), je(S, Ie(Bt, {
        get when() {
          return Kr(() => !s().isOpen)() && !c();
        },
        get children() {
          var A = QPg(),
            P = A.firstChild,
            M = P.nextSibling;
          return P.addEventListener("mouseleave", () => {
            _(null);
          }), P.addEventListener("mouseenter", () => {
            _("markFixed");
          }), je(P, Ie(dl, {
            variant: "outline",
            style: {
              "min-height": "20px",
              "justify-content": "center",
              "border-radius": "0.25rem"
            },
            onClick: g,
            children: "Mark as fixed"
          })), M.addEventListener("mouseleave", () => {
            _(null);
          }), M.addEventListener("mouseenter", () => {
            _("proceed");
          }), je(M, Ie(dl, {
            variant: "secondary",
            style: {
              "min-height": "20px",
              "justify-content": "center",
              "border-radius": "0.25rem"
            },
            onClick: f,
            get children() {
              return ["Proceed", (() => {
                var N = XPg();
                return je(N, " " + u), N;
              })()];
            }
          })), Wn(N => {
            var O = d() ? 0 : 1,
              U = d() ? "none" : "auto";
            return O !== N.e && ((N.e = O) != null ? A.style.setProperty("opacity", O) : A.style.removeProperty("opacity")), U !== N.t && ((N.t = U) != null ? A.style.setProperty("pointer-events", U) : A.style.removeProperty("pointer-events")), N;
          }, {
            e: void 0,
            t: void 0
          }), A;
        }
      }), null), Wn(() => Lr(T, `${ni.asClassName(yt.inspect)} composer-debug-reproduction-toolbar-icon`)), S;
    }
  });
}
function rP0(t) {
  const e = as(),
    n = vt(() => {
      const s = t.composerDataHandle.data;
      if (s.unifiedMode !== "debug") return !1;
      const o = s.fullConversationHeadersOnly;
      return o[o.length - 1]?.type === qr.HUMAN || e.composerDataService.getLastAiBubble(t.composerDataHandle)?.errorDetails ? !1 : (e.composerDataService.getLastAiBubble(t.composerDataHandle, {
        skipSummarization: !0
      })?.text, s.status, ws(() => jNi(s) !== null));
    }),
    [i, r] = Yt();
  return jn(() => {
    const s = i();
    if (!s) return;
    const o = new ResizeObserver(() => {
      e.composerViewsService.triggerScrollToBottom(t.composerDataHandle);
    });
    o.observe(s), Zn(() => o.disconnect());
  }), Ie(Bt, {
    get when() {
      return n();
    },
    get children() {
      var s = eMg();
      return td(r, s), je(s, Ie(eP0, {
        get composerId() {
          return t.composerDataHandle.data.composerId;
        }
      })), s;
    }
  });
}
var XPg,
  QPg,
  ZPg,
  JPg,
  eMg,
  tMg,
  sOl,
  oOl,
  aOl = L({
    "ComposerDebugReproductionToolbar.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), ju(), vs(), Ri(), na(), g9e(), Pw(), Vo(), W1(), KLl(), CXt(), LC(), U20(), _3n(), tP0(), XPg = Ct("<span class=opacity-60>"), QPg = Ct("<div class=composer-debug-reproduction-toolbar-actions><div></div><div>"), ZPg = Ct("<div class=composer-debug-reproduction-toolbar><div class=composer-debug-reproduction-toolbar-main-content><div class=composer-debug-reproduction-toolbar-header><span></span><span class=composer-debug-reproduction-toolbar-title>Reproduction Steps</span></div><div class=composer-debug-reproduction-toolbar-scroll-container>"), JPg = Ct("<div class=composer-debug-reproduction-toolbar-content>"), eMg = Ct("<div class=composer-debug-reproduction-floating-logs>"), tMg = tx(PMe), [sOl, oOl] = Yt(null);
    }
  });
function sP0(t) {
  switch (t) {
    case "up":
      return Moi.UP;
    case "down":
      return Moi.DOWN;
    default:
      return t;
  }
}
function oP0(t) {
  switch (t) {
    case "prominent":
      return zEr.PROMINENT;
    case "inline":
      return zEr.INLINE;
    default:
      return t;
  }
}
function nMg(t, e) {
  t.reportAgentFeedback(e.requestId, sP0(e.sentiment), e.canonicalModelName, jHk(e.details), e.source, e.variant);
}
var lOl = L({
  "agentFeedbackSubmission.js"() {
    "use strict";

    E(), lp(), cM();
  }
});
import { jsx as iMg, jsxs as aP0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lP0({
  categories: t,
  categoryGroups: e,
  ...n
}) {
  return aP0(Pbi.Root, {
    ...n,
    children: [iMg(Pbi.Categories, {
      categories: t
    }), iMg(Pbi.CategoryGroups, {
      groups: e
    })]
  });
}
var cP0 = L({
    "ComposerFeedbackForm.react.js"() {
      "use strict";

      E(), Rt();
    }
  }),
  uP0 = L({
    "ComposerFeedbackTray.css"() {}
  });
function dP0(t) {
  const e = as(),
    n = vt(() => t.composerDataHandle().data.feedbackRequest),
    i = vt(() => n()?.categories ?? []),
    r = vt(() => n()?.categoryGroups ?? []),
    [s, o] = Yt(!0);
  let a, l;
  const c = () => {
      a !== void 0 && (clearTimeout(a), a = void 0);
    },
    u = f => {
      c();
      const g = n();
      if (f !== void 0 && g?.requestId !== f) {
        o(!0);
        return;
      }
      e.composerDataService.updateComposerDataSetStore(t.composerDataHandle(), _ => _("feedbackRequest", void 0)), o(!0);
    },
    d = () => {
      const f = n();
      !f || !s() || (c(), o(!1), a = setTimeout(() => {
        a = void 0, u(f.requestId);
      }, oMg));
    };
  jn(() => {
    const f = n();
    f !== void 0 && (c(), o(!0), l !== f.requestId && (l = f.requestId, e.analyticsService.trackEvent("agent.feedback_popup.shown", {
      requestId: f.requestId,
      clientSource: Cks,
      variant: "prominent"
    })));
  }), Zn(c), jn(() => {
    n() !== void 0 && t.composerDataHandle().data.text.length > 0 && d();
  });
  const h = f => {
      const g = n();
      if (!g) {
        d();
        return;
      }
      nMg(e.aiService, {
        requestId: g.requestId,
        sentiment: f.sentiment,
        canonicalModelName: g.canonicalModelName,
        source: Cks,
        variant: "prominent",
        details: f
      }), d();
    },
    p = f => {
      const g = n();
      g !== void 0 && f === "close_button" && e.analyticsService.trackEvent("agent.feedback_popup.dismissed", {
        requestId: g.requestId,
        source: f,
        clientSource: Cks
      }), d();
    };
  return Ie(Bt, {
    get when() {
      return n();
    },
    get children() {
      var f = rMg();
      return f.style.setProperty("padding", "0px 9px"), f.style.setProperty("padding-bottom", "4px"), je(f, Ie(sMg, {
        get title() {
          return n()?.title ?? "How did the agent do?";
        },
        get negativeTitle() {
          return n()?.negativeTitle ?? "What went wrong?";
        },
        get commentPlaceholder() {
          return n()?.commentPlaceholder;
        },
        get visible() {
          return s();
        },
        get requestId() {
          return n()?.requestId;
        },
        get categories() {
          return i();
        },
        get categoryGroups() {
          return r();
        },
        onAutoDismiss: d,
        onSubmit: h,
        onSkip: p
      })), f;
    }
  });
}
var rMg,
  Cks,
  sMg,
  oMg,
  hP0 = L({
    "ComposerFeedbackTray.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), Vo(), Pw(), lOl(), cP0(), uP0(), rMg = Ct("<div>"), Cks = "ide", sMg = tx(lP0), oMg = 150;
    }
  }),
  cAt,
  Tks = L({
    "promptBarService.js"() {
      "use strict";

      E(), cAt = (t => (t[t.GENERATE = 0] = "GENERATE", t[t.EDIT = 1] = "EDIT", t[t.CHAT = 2] = "CHAT", t[t.GPT_FOUR_EDIT = 3] = "GPT_FOUR_EDIT", t[t.COMPOSER = 4] = "COMPOSER", t))(cAt || {});
    }
  }),
  aMg,
  pP0 = L({
    "constants.js"() {
      "use strict";

      E(), aMg = "Build, research, debug at a longer horizon";
    }
  });
function mP0() {
  const t = as(),
    e = t.cursorAuthenticationService,
    [n, i] = Yt(e.getTeamId()),
    [r, s] = Yt(void 0),
    [o, a] = Yt(!1);
  let l = 0,
    c;
  const u = (d, h) => {
    const p = h?.trim();
    if (p) return new dIn({
      id: d ?? 0,
      name: p
    });
  };
  return jn(() => {
    const d = () => {
        const g = e.getTeamId();
        if (c?.abort(xde("Team refresh superseded")), c = void 0, i(g), !e.isAuthenticated() || g === void 0) {
          s(void 0), a(!1);
          return;
        }
        s(y => y?.id === g ? y : void 0);
        const _ = ++l,
          b = new AbortController();
        c = b, a(!0), e.getTeams({
          signal: b.signal
        }).then(async y => {
          if (b.signal.aborted || l !== _) return;
          const S = y.find(k => k.id === g);
          if (S !== void 0) {
            s(S);
            return;
          }
          try {
            const k = await e.getTeamName();
            if (b.signal.aborted || l !== _) return;
            s(u(g, k));
          } catch {
            if (b.signal.aborted || l !== _) return;
            s(void 0);
          }
        }).catch(async y => {
          if (!(b.signal.aborted || l !== _ || xP(y))) try {
            const S = await e.getTeamName();
            if (b.signal.aborted || l !== _) return;
            s(u(g, S));
          } catch {
            if (b.signal.aborted || l !== _) return;
            s(void 0);
          }
        }).finally(() => {
          !b.signal.aborted && l === _ && a(!1);
        });
      },
      h = () => {
        d();
      };
    d(), e.addLoginChangedListener(h), e.addSubscriptionChangedListener(h);
    const p = e.onDidChangeTeamIds(h),
      f = t.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId],
        onChange: h
      });
    Zn(() => {
      e.removeLoginChangedListener(h), e.removeSubscriptionChangedListener(h), p.dispose(), f.dispose(), c?.abort(xde("Team settings disposed"));
    });
  }), {
    teamId: n,
    team: r,
    isLoading: o
  };
}
function $Ni() {
  const t = as(),
    e = t.aiSettingsService,
    n = t.cursorAuthenticationService,
    [i, r] = Yt(!1),
    [s, o] = Yt(Ur.FREE),
    [a, l] = Yt(void 0),
    [c, u] = Yt(e.getUseOpenAIKey()),
    [d, h] = Yt(""),
    [p, f] = Yt(cie.UNKNOWN),
    {
      team: g
    } = mP0(),
    _ = vt(() => {
      const k = g()?.name?.trim();
      return k && k.length > 0 ? k : void 0;
    }),
    [b, y] = Yt(t.configurationService.getValue(_tt) ?? !1);
  jn(() => {
    const k = t.configurationService.onDidChangeConfiguration(w => {
      w.affectsConfiguration(_tt) && y(t.configurationService.getValue(_tt) ?? !1);
    });
    Zn(() => k.dispose());
  });
  const S = vt(() => {
    const k = d();
    return b() && k ? wMo(k) : k;
  });
  return jn(() => {
    t.cursorAuthenticationService.getEmailAndSignUpType().then(({
      email: k,
      signUpType: w
    }) => {
      k && h(k), w && f(w);
    });
  }), jn(() => {
    const k = A => {
        r(A);
      },
      w = A => {
        o(A);
      },
      T = A => {
        l(A);
      },
      I = () => {
        t.cursorAuthenticationService.refreshAuthService(), t.cursorAuthenticationService.getEmailAndSignUpType().then(({
          email: A,
          signUpType: P
        }) => {
          A && h(A), P && f(P);
        });
      };
    n.addLoginChangedListener(k), n.addSubscriptionChangedListener(w), n.addSubscriptionStatusChangedListener(T), n.addLoginChangedListener(I), e.addOpenAIKeyListener(u), r(n.isAuthenticated()), o(n.membershipType()), l(n.subscriptionStatus()), Zn(() => {
      e.removeOpenAIKeyListener(u), n.removeLoginChangedListener(k), n.removeSubscriptionChangedListener(w), n.removeSubscriptionStatusChangedListener(T), n.removeLoginChangedListener(I);
    });
  }), {
    signedIn: i,
    membershipType: s,
    useOpenAIKey: c,
    email: d,
    displayEmail: S,
    signUpType: p,
    subscriptionStatus: a,
    teamName: _
  };
}
var HNi = L({
  "hooks.js"() {
    "use strict";

    E(), _i(), ba(), bi(), pf(), Da(), Mu(), Hm(), Rs(), Vo();
  }
});
function Eks(t) {
  return t.scheme === "vscode-remote" ? t.path : t.fsPath;
}
function fP0(t) {
  if (!(typeof t != "object" || t === null) && !(!("commitRootFsPath" in t) || typeof t.commitRootFsPath != "string" || t.commitRootFsPath.length === 0 || !("workspaceId" in t) || typeof t.workspaceId != "string" || t.workspaceId.length === 0)) return {
    commitRootFsPath: t.commitRootFsPath,
    workspaceId: t.workspaceId
  };
}
function cOl({
  target: t,
  currentWorkspaceId: e,
  folders: n,
  extUri: i
}) {
  if (t === void 0) return {
    kind: "unresolved",
    reason: "missing_bound_args"
  };
  if (t.workspaceId !== e) return {
    kind: "unresolved",
    reason: "workspace_changed"
  };
  const r = st.file(t.commitRootFsPath),
    s = n.map(o => ({
      folder: o,
      uri: r.with({
        scheme: o.uri.scheme,
        authority: o.uri.authority
      })
    }));
  for (const {
    folder: o,
    uri: a
  } of s) if (i.isEqual(a, o.uri) || y3n(t.commitRootFsPath) === y3n(o.uri.fsPath) || y3n(t.commitRootFsPath) === y3n(o.uri.path)) return {
    kind: "resolved",
    rootUri: o.uri
  };
  for (const {
    folder: o,
    uri: a
  } of s) if (i.isEqualOrParent(a, o.uri) || lMg(t.commitRootFsPath, o.uri.fsPath) || lMg(t.commitRootFsPath, o.uri.path)) return {
    kind: "unresolved",
    reason: "nested_repo"
  };
  return {
    kind: "unresolved",
    reason: "path_mismatch"
  };
}
function lMg(t, e) {
  const n = y3n(t),
    i = y3n(e);
  return n.startsWith(`${i}/`);
}
function y3n(t) {
  let e = t.replace(/\\/g, "/").replace(/\/+$/, "");
  return /^\/[a-zA-Z]:\//.test(e) && (e = e.slice(1)), /^[a-zA-Z]:\//.test(e) && (e = e.toLowerCase()), e || "/";
}
var uOl = L({
    "reviewCtaTarget.js"() {
      "use strict";

      E(), Sn();
    }
  }),
  WNi,
  cMg = L({
    "editorBugbotViewPaneId.js"() {
      "use strict";

      E(), WNi = "bugbot";
    }
  });
function zJ(t, e, n) {
  const i = n ? ` ${JSON.stringify(n)}` : "";
  t.debug(`[AgentReviewLifecycle] ${e}${i}`);
}
var S3n = L({
    "agentReviewLifecycleLog.js"() {
      "use strict";

      E();
    }
  }),
  iKe,
  Iks,
  uAt = L({
    "bugbotResultsService.js"() {
      "use strict";

      E(), qt(), kt(), Un(), Xi(), wr(), $B(), S3n(), iKe = Qn("bugbotResultsService"), Iks = class {
        constructor(t, e, n) {
          this.workspaceContextService = e, this.logService = n, this.snapshot = void 0, this.abortController = void 0, this.cancelRequested = !1, this.runCounter = 0, this.dismissedBugIdsByRun = new Map(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
        }
        getSnapshot() {
          return this.snapshot;
        }
        beginRun(t) {
          const e = `run-${Date.now()}-${++this.runCounter}`;
          zJ(this.logService, "beginRun", {
            runId: e,
            previousRunId: this.snapshot?.runId,
            previousBugCount: this.snapshot?.bugs.length ?? 0,
            previousState: this.snapshot?.state,
            sourceKind: t?.sourceKind,
            composerId: t?.composerId
          });
          const n = new AbortController();
          return this.abortController = n, this.cancelRequested && n.abort(), this.dismissedBugIdsByRun.set(e, new Set()), this.snapshot = {
            runId: e,
            state: this.cancelRequested ? "cancelRequested" : "starting",
            isRunning: !0,
            statusLog: [],
            bugs: [],
            everHadBugs: !1,
            instructionText: t?.instructionText ?? this.snapshot?.instructionText,
            progress: 0,
            sourceKind: t?.sourceKind ?? this.snapshot?.sourceKind,
            composerId: t?.composerId,
            baseRef: t?.baseRef
          }, this._onDidChange.fire(this.snapshot), {
            runId: e,
            controller: n,
            signal: n.signal
          };
        }
        appendStatus(t, e) {
          this.snapshot && (e && this.snapshot.runId !== e || (this.snapshot = {
            ...this.snapshot,
            statusLog: [...this.snapshot.statusLog, t]
          }, this._onDidChange.fire(this.snapshot)));
        }
        setBugs(t, e) {
          if (!this.snapshot || e && this.snapshot.runId !== e) return;
          const n = this.snapshot.runId,
            i = n ? this.dismissedBugIdsByRun.get(n) : void 0,
            r = i && i.size > 0 ? t.filter(u => !u.id || !i.has(u.id)) : t,
            s = r.map(u => {
              const d = Array.isArray(u.locations) ? u.locations.map(h => ({
                ...h,
                file: ZFe(this.workspaceContextService, typeof h.file == "string" ? h.file : void 0)
              })) : u.locations;
              return {
                ...u,
                locations: d
              };
            }),
            o = [],
            a = new Map();
          for (const u of s) {
            const d = u.locations && u.locations.length > 0 ? u.locations[0] : void 0,
              h = typeof d?.file == "string" ? d.file : "__no_file__";
            a.has(h) || (o.push(h), a.set(h, [])), a.get(h).push(u);
          }
          for (const u of a.values()) u.sort((d, h) => {
            const p = d.locations && d.locations.length > 0 ? d.locations[0] : void 0,
              f = h.locations && h.locations.length > 0 ? h.locations[0] : void 0,
              g = typeof p?.startLine == "number" ? p.startLine : Number.MAX_SAFE_INTEGER,
              _ = typeof f?.startLine == "number" ? f.startLine : Number.MAX_SAFE_INTEGER;
            return g - _;
          });
          const l = [];
          for (const u of o) l.push(...a.get(u));
          const c = this.snapshot.everHadBugs === !0 || r.length > 0;
          this.snapshot = {
            ...this.snapshot,
            bugs: l,
            everHadBugs: c
          }, this._onDidChange.fire(this.snapshot);
        }
        dismissBug(t) {
          if (!this.snapshot) return;
          const e = this.snapshot.runId;
          if (e) {
            const n = this.dismissedBugIdsByRun.get(e) ?? new Set();
            n.add(t), this.dismissedBugIdsByRun.set(e, n);
          }
          this.snapshot = {
            ...this.snapshot,
            bugs: this.snapshot.bugs.filter(n => n.id !== t)
          }, this._onDidChange.fire(this.snapshot);
        }
        markStreaming(t) {
          this.snapshot && (t && this.snapshot.runId !== t || this.snapshot.state === "starting" && (this.snapshot = {
            ...this.snapshot,
            state: "streaming",
            isRunning: !0
          }, this._onDidChange.fire(this.snapshot)));
        }
        updateProgress(t, e) {
          this.snapshot && (e && this.snapshot.runId !== e || (this.snapshot = {
            ...this.snapshot,
            progress: Math.min(100, Math.max(0, t))
          }, this._onDidChange.fire(this.snapshot)));
        }
        complete(t) {
          if (!this.snapshot || t && this.snapshot.runId !== t) return;
          zJ(this.logService, "complete", {
            runId: this.snapshot.runId,
            requestedRunId: t,
            bugCount: this.snapshot.bugs.length,
            previousState: this.snapshot.state
          });
          const e = this.snapshot.state,
            n = e === "cancelRequested" || this.cancelRequested,
            r = e === "error" ? "error" : n ? "cancelRequested" : "completed",
            s = this.snapshot.progress ?? 0,
            o = r === "completed" ? 100 : s;
          this.snapshot = {
            ...this.snapshot,
            isRunning: !1,
            state: r,
            progress: o
          }, this._onDidChange.fire(this.snapshot), this.abortController = void 0, this.cancelRequested = !1;
        }
        clear(t) {
          if (t && this.snapshot?.runId !== t) {
            zJ(this.logService, "clear.skipped", {
              requestedRunId: t,
              snapshotRunId: this.snapshot?.runId,
              bugCount: this.snapshot?.bugs.length ?? 0
            });
            return;
          }
          zJ(this.logService, "clear", {
            requestedRunId: t,
            snapshotRunId: this.snapshot?.runId,
            bugCount: this.snapshot?.bugs.length ?? 0,
            state: this.snapshot?.state
          }), this.snapshot = void 0, this._onDidChange.fire(this.snapshot), this.abortController = void 0, this.cancelRequested = !1, this.dismissedBugIdsByRun.clear();
        }
        cancel() {
          zJ(this.logService, "cancel", {
            runId: this.snapshot?.runId,
            bugCount: this.snapshot?.bugs.length ?? 0,
            state: this.snapshot?.state,
            isRunning: this.snapshot?.isRunning === !0
          }), this.cancelRequested = !0, this.snapshot && this.snapshot.isRunning && this.snapshot.state !== "cancelRequested" && (this.snapshot = {
            ...this.snapshot,
            state: "cancelRequested",
            isRunning: !0
          }, this._onDidChange.fire(this.snapshot)), this.abortController?.abort();
        }
        error(t) {
          this.snapshot && (t && this.snapshot.runId !== t || (zJ(this.logService, "error", {
            runId: this.snapshot.runId,
            requestedRunId: t,
            bugCount: this.snapshot.bugs.length,
            previousState: this.snapshot.state
          }), this.snapshot = {
            ...this.snapshot,
            isRunning: !1,
            state: "error"
          }, this._onDidChange.fire(this.snapshot)));
        }
      }, Iks = Ae([F(0, _n), F(1, kr), F(2, Ni)], Iks), Cn(iKe, Iks, 1);
    }
  });
function IQt(t) {
  return t instanceof xks;
}