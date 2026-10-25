async function EWl(t) {
  try {
    return await TWl(t);
  } catch {
    return a5i;
  }
}
function eiv(t) {
  const e = t.trim();
  if (e.length === 0) return "?";
  const n = e.split(/\s+/).filter(i => i.length > 0);
  if (n.length >= 2) {
    const i = n[0][0],
      r = n[n.length - 1][0];
    if (i !== void 0 && r !== void 0) return (i + r).toUpperCase();
  }
  return e.length >= 2 ? e.slice(0, 2).toUpperCase() : e.toUpperCase();
}
var a5i,
  l5i = L({
    "profileUtils.js"() {
      "use strict";

      E(), Mu(), a5i = {
        displayName: "",
        pictureUrl: void 0,
        teamName: "",
        authId: "",
        email: "",
        numericId: void 0,
        hasActiveMobileSession: void 0,
        createdAt: void 0
      };
    }
  });
function c5i(t, e) {
  return e <= 0 ? Rme.defaultRatio : R1(t / e, 0, 1);
}
var Dye,
  tiv,
  niv,
  IWl,
  Rme,
  yIs,
  xWl,
  SIs,
  iiv,
  AWl,
  riv,
  VLn,
  xBe = L({
    "constants.js"() {
      "use strict";

      E(), aF(), Dye = {
        defaultPx: 260,
        minPx: 210,
        maxPx: 400,
        storageKey: "glass/leftSidebarWidth"
      }, tiv = 200, niv = "Cursor", IWl = 384, Rme = {
        defaultRatio: .5,
        minPx: IWl,
        maxPx: 1 / 0,
        storageKey: "glass/editorPanelRatio"
      }, yIs = Rme.minPx, xWl = IWl, SIs = Math.floor(xWl * 2 / 3), iiv = 320, AWl = 40, riv = 260, VLn = xWl + AWl;
    }
  }),
  bL,
  u5i,
  KO = L({
    "glass-configuration-service.js"() {
      "use strict";

      E(), ur(), Un(), kt(), ur(), bL = Qn("glassConfigurationService"), u5i = class {
        constructor(t) {
          this._configurationService = t, this.onDidChangeConfiguration = this._configurationService.onDidChangeConfiguration;
        }
        get isDisposed() {
          return this._configurationService.isDisposed === !0;
        }
        get vscodeService() {
          return this._configurationService;
        }
        getValue(t, e) {
          return this._configurationService.getValue(t, e);
        }
        updateValue(t, e, n, i, r) {
          return this._configurationService.updateValue(t, e, n, i, r);
        }
        inspect(t, e) {
          return this._configurationService.inspect(t, e);
        }
      }, u5i = Ae([F(0, fi)], u5i), Cn(bL, u5i, 1);
    }
  });
import { c as aiw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as liw } from "./react-runtime/react/esm-index-production.js";
function Pme(t) {
  const e = aiw(6),
    n = Qe(bL);
  let i;
  e[0] !== t || e[1] !== n ? (i = () => n.getValue(t), e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  const r = i;
  let s;
  return e[3] !== t || e[4] !== n ? (s = a => {
    const l = n.onDidChangeConfiguration(c => {
      c.affectsConfiguration(t) && a();
    });
    return () => l.dispose();
  }, e[3] = t, e[4] = n, e[5] = s) : s = e[5], liw(s, r);
}
var kDe = L({
  "use-configuration-value.react.js"() {
    "use strict";

    E(), KO(), Yn();
  }
});
import { createContext as ciw, useCallback as siv, useEffect as uiw, useRef as oiv, useState as diw } from "./react-runtime/react/esm-index-production.js";
import { jsx as hiw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RWl({
  children: t
}) {
  const e = Qe(ts),
    n = Qe(ia),
    i = oiv(0),
    r = oiv(void 0),
    s = siv((c, u) => {
      const d = u?.trim();
      if (d) return new dIn({
        id: c ?? 0,
        name: d
      });
    }, []),
    [o, a] = diw(() => {
      const c = e.getTeamId(),
        u = e.getCachedTeam(),
        d = u !== void 0 && u.teamId === c ? new dIn({
          id: u.teamId,
          name: u.name
        }) : void 0;
      return {
        teamId: c,
        team: d
      };
    }),
    l = siv(async () => {
      r.current?.abort(xde("Team refresh superseded"));
      const c = new AbortController();
      r.current = c;
      const u = c.signal,
        d = e.getTeamId(),
        h = ++i.current,
        p = async () => {
          let f;
          try {
            const g = await e.getTeamName();
            if (u.aborted || i.current !== h) return;
            f = s(d, g);
          } catch {
            return;
          }
          f !== void 0 && a({
            teamId: d,
            team: f
          });
        };
      if (!e.isAuthenticated() || d === void 0) {
        a({
          teamId: d,
          team: void 0
        });
        return;
      }
      a(f => ({
        teamId: d,
        team: f.team?.id === d ? f.team : void 0
      }));
      try {
        const f = await e.getTeams({
          signal: u
        });
        if (u.aborted || i.current !== h) return;
        nYt(YEt.didLoadTeam);
        const g = f.find(_ => _.id === d);
        if (g !== void 0) {
          a({
            teamId: d,
            team: g
          });
          return;
        }
        await p();
      } catch (f) {
        if (u.aborted || i.current !== h || xP(f)) return;
        await p();
      }
    }, [e, s]);
  return uiw(() => {
    l();
    const c = () => {
      l();
    };
    e.addLoginChangedListener(c), e.addSubscriptionChangedListener(c);
    const u = e.onDidChangeTeamIds(c),
      d = n.onChangeEffectManuallyDisposed({
        deps: [() => n.applicationUserPersistentStorage.aiSettings.teamId],
        onChange: c
      });
    return () => {
      e.removeLoginChangedListener(c), e.removeSubscriptionChangedListener(c), u.dispose(), d.dispose(), r.current?.abort(xde("Team provider disposed"));
    };
  }, [e, n, l]), hiw(kIs.Provider, {
    value: o,
    children: t
  });
}
var kIs,
  wIs = L({
    "team-context.react.js"() {
      "use strict";

      E(), Mu(), bi(), Ja(), pf(), Rs(), w2n(), Nc(), kIs = ciw(null);
    }
  });
import { useContext as piw } from "./react-runtime/react/esm-index-production.js";
function wDe() {
  const t = piw(kIs);
  if (t === null) throw new Error("useTeam must be used within TeamProvider");
  return t;
}
var CKe = L({
  "use-team.react.js"() {
    "use strict";

    E(), wIs();
  }
});
function miw(t) {
  return t.authId.length > 0 || t.displayName.length > 0;
}
function fiw({
  hasResolvedProfile: t,
  isCurrentlyPending: e
}) {
  return t ? !1 : e;
}
var giw = L({
  "glass-account-context-state.js"() {
    "use strict";

    E();
  }
});
import { createContext as aiv, useCallback as dRt, useEffect as viw, useMemo as PWl, useRef as QZt, useState as TKe, useSyncExternalStore as _iw } from "./react-runtime/react/esm-index-production.js";
import { jsx as liv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function civ({
  children: t
}) {
  const e = Qe(ts),
    n = Qe(ia),
    i = PWl(() => e.getCachedAccountProfile(), [e]),
    [r, s] = TKe(() => i?.displayName ?? ""),
    [o, a] = TKe(() => i?.pictureUrl),
    [l, c] = TKe(""),
    [u, d] = TKe(() => i?.authId ?? ""),
    h = QZt(i?.authId ?? ""),
    [p, f] = TKe(""),
    [g, _] = TKe(),
    [b, y] = TKe(),
    [S, k] = TKe(),
    w = QZt(void 0),
    T = QZt(null),
    I = QZt(null),
    A = QZt(!1),
    [P, M] = TKe(!1),
    {
      team: N
    } = wDe(),
    O = Pme(_tt),
    [U, j] = TKe(() => e.isAuthenticated() && i === void 0),
    $ = QZt(0),
    H = QZt(!1),
    W = dRt(() => {
      s(""), a(void 0), c(""), h.current = "", d(""), f(""), _(void 0), y(void 0), k(void 0), w.current = void 0, T.current = null, I.current = null, A.current = !1;
    }, []),
    z = dRt(() => {
      $.current += 1, H.current = !0, M(!0), W(), j(!1);
    }, [W]),
    K = dRt(se => {
      e.addSubscriptionChangedListener(se), e.addSubscriptionStatusChangedListener(se), e.addLoginChangedListener(se);
      const oe = e.onDidChangeTeamIds(se),
        le = n.onChangeEffectManuallyDisposed({
          deps: [() => n.applicationUserPersistentStorage.isEnterprise],
          onChange: se
        });
      return () => {
        e.removeSubscriptionChangedListener(se), e.removeSubscriptionStatusChangedListener(se), e.removeLoginChangedListener(se), oe.dispose(), le.dispose();
      };
    }, [e, n]),
    G = dRt(() => {
      const se = N?.name?.trim();
      return se || kWl({
        membershipType: e.membershipType(),
        subscriptionStatus: e.subscriptionStatus(),
        isEnterpriseTeam: n.applicationUserPersistentStorage.isEnterprise ?? !1
      });
    }, [e, n, N?.name]),
    Y = _iw(K, G, G),
    Q = dRt(() => {
      W(), H.current = !1, M(!1), j(!1);
    }, [W]),
    X = dRt(async (se = {}) => {
      const oe = async () => {
          try {
            const {
              email: fe
            } = await e.getEmailAndSignUpType();
            return fe?.trim() ?? "";
          } catch {
            return "";
          }
        },
        le = ++$.current,
        ce = () => !e.isAuthenticated() || $.current !== le,
        ae = se.includeMobileAppStatus === !0 || A.current,
        de = oe();
      let ue = a5i;
      try {
        if (ae) ue = await TWl(e, {
          ...se,
          includeMobileAppStatus: ae
        });else {
          const fe = T.current;
          if (fe !== null) ue = await fe;else {
            const be = TWl(e, {
              ...se,
              includeMobileAppStatus: ae
            }).finally(() => {
              T.current === be && (T.current = null);
            });
            T.current = be, ue = await be;
          }
        }
      } catch (fe) {
        if ($.current !== le) return;
        if ($Di(fe)) {
          z();
          return;
        }
        return e.isAuthenticated(), void 0;
      }
      if (ce()) return;
      H.current = !1, M(!1);
      const pe = miw(ue);
      pe && (nYt(YEt.didLoadAccountProfile), ue.authId !== h.current && (k(void 0), w.current = void 0, I.current = null), s(ue.displayName), a(ue.pictureUrl), h.current = ue.authId, d(ue.authId), f(ue.email), _(ue.numericId), y(ue.createdAt), ae && (ue.hasActiveMobileSession !== void 0 ? (k(ue.hasActiveMobileSession), w.current = ue.hasActiveMobileSession) : (k(void 0), w.current = void 0), A.current = !1)), j(fe => fiw({
        hasResolvedProfile: pe,
        isCurrentlyPending: fe
      }));
      const me = await de;
      if (!ce()) return c(me), ue;
    }, [e, z]),
    ee = dRt(async (se = {}) => {
      if (!e.isAuthenticated()) {
        Q();
        return;
      }
      return X(se);
    }, [Q, e, X]),
    te = dRt(() => {
      A.current = !0;
      const se = I.current;
      if (se !== null) return se;
      const oe = ee({
        includeMobileAppStatus: !0
      }).then(le => {
        if (le?.hasActiveMobileSession !== void 0) return le.hasActiveMobileSession;
        if (!A.current) return w.current;
      }).finally(() => {
        I.current === oe && (I.current = null);
      });
      return I.current = oe, oe;
    }, [ee]);
  viw(() => {
    !P && e.isAuthenticated() && X();
    let se = 0;
    const oe = () => {
        ee();
      },
      le = me => {
        if (H.current) return;
        const fe = me === void 0 ? "" : e.getAuthIdFromToken(me) ?? "";
        fe !== h.current && (W(), h.current = fe, d(fe), j(e.isAuthenticated()));
      },
      ce = me => {
        if (se += 1, H.current) {
          (me === void 0 || !e.isAuthenticated()) && ee();
          return;
        }
        le(me), ee();
      };
    e.addLoginChangedListener(oe), e.addSubscriptionChangedListener(oe);
    const ae = e.onDidChangeTeamIds(oe),
      de = e.onDidObserveAccountClosed(z),
      ue = e.onDidChangeAccessToken(ce),
      pe = se;
    return e.getAccessToken().then(me => {
      se === pe && (le(me), !H.current && e.isAuthenticated() && X());
    }).catch(() => {}), () => {
      se += 1, e.removeLoginChangedListener(oe), e.removeSubscriptionChangedListener(oe), ae.dispose(), de.dispose(), ue.dispose();
    };
  }, [e, W, P, X, z, ee]);
  const ie = PWl(() => {
      const se = O && l.length > 0 ? wMo(l) : l,
        oe = P ? "Account closed" : r.length > 0 ? r : se.length > 0 ? se : niv;
      return {
        isDisplayNamePending: e.isAuthenticated() && !P && U,
        isAccountClosed: P,
        displayName: oe,
        profileName: P ? "" : r,
        initials: eiv(oe),
        planLabel: P ? "" : Y,
        profilePictureUrl: o,
        authId: u,
        email: p,
        numericId: g,
        hasActiveMobileSession: S,
        createdAt: b
      };
    }, [b, l, e, u, O, S, P, U, g, Y, r, p, o]),
    re = PWl(() => ({
      refreshProfile: () => void ee(),
      refreshMobileSessionStatus: te
    }), [te, ee]);
  return liv(CIs.Provider, {
    value: ie,
    children: liv(MWl.Provider, {
      value: re,
      children: t
    })
  });
}
var CIs,
  MWl,
  DWl = L({
    "glass-account-context.react.js"() {
      "use strict";

      E(), ba(), Da(), Ja(), wWl(), Rs(), GXt(), l5i(), w2n(), xBe(), kDe(), Yn(), CKe(), giw(), CIs = aiv(null), MWl = aiv(null);
    }
  });
import { useContext as NWl } from "./react-runtime/react/esm-index-production.js";
function fN() {
  const t = NWl(CIs);
  if (t === null) throw new Error("useGlassAccount must be used within GlassAccountProvider");
  return t;
}
function biw() {
  return NWl(CIs);
}
function LWl() {
  const t = NWl(MWl);
  if (t === null) throw new Error("useGlassAccountActions must be used within GlassAccountProvider");
  return t;
}
var HM = L({
  "use-glass-account.react.js"() {
    "use strict";

    E(), DWl();
  }
});
import { c as yiw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function uiv(t) {
  const e = yiw(46),
    {
      agentReference: n,
      isEligible: i
    } = t,
    r = biw()?.numericId,
    s = zu(n?.pullRequestStates ?? div),
    o = s5i(s),
    {
      repoUrls: a
    } = G$(n?.header);
  let l;
  e[0] !== o || e[1] !== a ? (l = Znw(o, a), e[0] = o, e[1] = a, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== c || e[4] !== r ? (u = {
    repoUrl: c,
    cursorUserId: r
  }, e[3] = c, e[4] = r, e[5] = u) : u = e[5];
  const d = _Wl(u);
  let h;
  e[6] !== c ? (h = {
    repoUrl: c
  }, e[6] = c, e[7] = h) : h = e[7];
  const p = Ynw(h);
  let f;
  if (e[8] !== c || e[9] !== o) {
    let Y;
    e[11] !== c ? (Y = Q => {
      const X = Q.value?.value,
        ee = X?.prUrl;
      if (X === void 0 || ee === void 0) return [];
      const te = lI(ee);
      if (te === void 0) return [];
      const ie = X.repoUrl ?? Q.entry.repoUrl ?? rTt(ee);
      return Jnw({
        currentRepoUrl: c,
        itemRepoUrl: ie,
        itemPrUrl: ee
      }) ? [{
        number: Number.parseInt(te.prNumber, 10),
        prUrl: ee,
        snapshot: Q,
        state: X
      }] : [];
    }, e[11] = c, e[12] = Y) : Y = e[12], f = o.flatMap(Y), e[8] = c, e[9] = o, e[10] = f;
  } else f = e[10];
  const g = f;
  let _;
  e[13] !== g ? (_ = g.map(Siw), e[13] = g, e[14] = _) : _ = e[14];
  const y = IGg(_);
  let S;
  if (e[15] !== g || e[16] !== y) {
    let Y;
    e[18] !== y ? (Y = Q => {
      const {
          number: X,
          prUrl: ee,
          snapshot: te,
          state: ie
        } = Q,
        re = ie.title?.trim(),
        se = ie.branchName.trim() || te.entry.branchName.trim(),
        oe = y.get(ee.trim()) ?? lVe(ie),
        le = re || se || `Pull request #${X}`;
      return {
        item: {
          id: ap(ee),
          number: X,
          title: le,
          url: ee,
          status: oe
        },
        authoritativeTitle: re,
        authoritativeStatus: oe
      };
    }, e[18] = y, e[19] = Y) : Y = e[19], S = g.map(Y), e[15] = g, e[16] = y, e[17] = S;
  } else S = e[17];
  const k = S,
    w = i && d.sourceKey !== void 0 && !d.unavailable;
  let T;
  e[20] !== k || e[21] !== d.items ? (T = siw({
    preferredItems: k,
    fallbackItems: d.items
  }), e[20] = k, e[21] = d.items, e[22] = T) : T = e[22];
  const I = T;
  let A;
  e[23] !== p.items || e[24] !== I ? (A = p.items.length === 0 ? I : SWl({
    preferredItems: I,
    fallbackItems: p.items
  }), e[23] = p.items, e[24] = I, e[25] = A) : A = e[25];
  const P = A;
  let M;
  e[26] !== P ? (M = P.map(niw), e[26] = P, e[27] = M) : M = e[27];
  const N = M,
    O = d.requestItems,
    U = p.reset;
  let j;
  e[28] !== w || e[29] !== O || e[30] !== U ? (j = () => {
    w && (U(), O());
  }, e[28] = w, e[29] = O, e[30] = U, e[31] = j) : j = e[31];
  const $ = j,
    H = p.lookUp;
  let W;
  e[32] !== w || e[33] !== H || e[34] !== I ? (W = Y => {
    w && H(Y, I);
  }, e[32] = w, e[33] = H, e[34] = I, e[35] = W) : W = e[35];
  const z = W;
  let K;
  e[36] !== d.sourceKey || e[37] !== d.statusText || e[38] !== w || e[39] !== z || e[40] !== $ || e[41] !== N || e[42] !== p.statusText ? (K = w ? {
    items: N,
    source: d.sourceKey !== void 0 ? {
      scopeKey: d.sourceKey,
      onRequestItems: $,
      onQueryChange: z
    } : void 0,
    statusText: p.statusText ?? d.statusText
  } : void 0, e[36] = d.sourceKey, e[37] = d.statusText, e[38] = w, e[39] = z, e[40] = $, e[41] = N, e[42] = p.statusText, e[43] = K) : K = e[43];
  let G;
  return e[44] !== K ? (G = {
    hashMenu: K
  }, e[44] = K, e[45] = G) : G = e[45], G;
}
function Siw(t) {
  return t.prUrl;
}
var div,
  hiv = L({
    "use-composer-hash-pr-menu.react.js"() {
      "use strict";

      E(), nS(), i7(), zo(), Ug(), WLn(), yWl(), Qnv(), iiw(), Jnv(), HM(), GG(), KV(), kd(), div = new aa([]);
    }
  }),
  piv,
  OWl,
  miv,
  fiv = L({
    "plusMenuTypes.js"() {
      "use strict";

      E(), piv = {
        image: "Image",
        attachments: "Files",
        "cloud-files": "Files"
      }, OWl = "image/*,.pdf,.md,.markdown,.txt,.csv,.json,.har,.xml,.yaml,.yml,.toml,.ini,.log,.doc,.docx,.xls,.xlsx", miv = `${OWl},video/*,.mp4,.webm,.mov,.mkv,.avi,.m4v`;
    }
  });
import { useRef as kiw } from "./react-runtime/react/esm-index-production.js";
import { jsx as giv, Fragment as wiw, jsxs as Ciw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function viv({
  plusOpen: t,
  onTogglePlus: e,
  plusListboxId: n,
  plusTriggerRef: i,
  fileInputRef: r,
  filePickerMode: s = "image",
  includeVideoAttachments: o = !0,
  onAttachmentSelect: a,
  onImageSelect: l,
  disabled: c,
  iconName: u
}) {
  const d = kiw(null),
    h = r ?? d,
    p = jo(a ?? l);
  return Ciw(wiw, {
    children: [giv(K3p, {
      buttonProps: {
        "aria-controls": t ? n : void 0,
        "aria-expanded": t,
        "aria-haspopup": "listbox",
        onClick: e,
        ref: i
      },
      disabled: c ?? !1,
      iconName: u,
      isOpen: t
    }), giv("input", {
      accept: s === "attachments" ? o ? miv : OWl : s === "cloud-files" ? void 0 : "image/*",
      multiple: !0,
      onChange: b => {
        const y = b.target.files;
        y && y.length > 0 && p.current?.(y), b.target.value = "";
      },
      ref: h,
      style: {
        display: "none"
      },
      type: "file"
    })]
  });
}
var _iv = L({
    "ComposerPlusButton.react.js"() {
      "use strict";

      E(), Rt(), fiv();
    }
  }),
  d5i,
  biv,
  TIs = L({
    "trayRecipes.js"() {
      "use strict";

      E(), d5i = {
        root: {
          kGuDYH: "glass-11wthnw",
          kLWn49: "glass-1ja60sm",
          kb6lSQ: "glass-vu1jfw",
          $$css: !0
        }
      }, biv = {
        border: {
          k5JduY: "glass-1s928wv",
          kwXMNM: "glass-1j6awrg",
          k3foIR: "glass-1m1drc7",
          kLxBhq: "glass-nbfe2x",
          k8Iv0R: "glass-1xrz1ek",
          kH8cDV: "glass-17cx49",
          kDVEDD: "glass-itxdhh",
          kUfP38: "glass-1k48kgn",
          kbMawA: "glass-1o7vem3",
          kloYau: "glass-2q1x1w",
          $$css: !0
        }
      };
    }
  });
import { jsx as EIs, jsxs as Tiw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Eiw({
  ref: t,
  value: e,
  onValueChange: n,
  onKeyDown: i,
  onBack: r,
  trailing: s,
  placeholder: o = "Search...",
  autoFocus: a = !1,
  "aria-label": l,
  listboxId: c,
  activeDescendantId: u,
  expanded: d = !0
}) {
  return EIs("div", {
    className: "glass-9f619 glass-2lah0s glass-h8yej3 glass-f6zju3 glass-b6dno7",
    children: Tiw("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-9f619 glass-h8yej3 glass-170hpbr glass-12oqio5 glass-f6zju3 glass-cnij5n glass-1lfpczk glass-17v7654",
      children: [r !== void 0 ? EIs(co, {
        "aria-label": "Back",
        frame: "content",
        icon: "arrow-left",
        onClick: r,
        size: "sm",
        tabIndex: -1,
        tone: "tertiary",
        variant: "text"
      }) : null, EIs("input", {
        "aria-label": l ?? o,
        autoComplete: "off",
        autoCorrect: "off",
        autoFocus: a,
        onChange: p => n(p.target.value),
        onKeyDown: i,
        placeholder: o,
        ref: t,
        spellCheck: !1,
        type: "text",
        value: e,
        ...(c !== void 0 ? {
          role: "combobox",
          "aria-haspopup": "listbox",
          "aria-expanded": d,
          "aria-controls": d ? c : void 0,
          "aria-activedescendant": u,
          "aria-autocomplete": "list"
        } : void 0),
        ...Ma(d5i.root, yiv.input)
      }), s !== void 0 ? EIs("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-2lah0s",
        children: s
      }) : null]
    })
  });
}
var yiv,
  Iiw = L({
    "ComposerAnchorTraySearchInput.react.js"() {
      "use strict";

      E(), nf(), Rt(), TIs(), yiv = {
        input: {
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          kysU6D: "glass-jyslct",
          kWkggS: "glass-jbqb8w",
          kPef9Z: "glass-1ejq31n",
          kSWEuD: "glass-11pwa6s",
          kfdmCh: "glass-1sy0etr",
          k4WBpm: "glass-1b16gh4",
          k3XXqK: "glass-1t137rt",
          kLKAdn: "glass-exx8yu",
          kpe85a: "glass-1xpa7k",
          kGO01o: "glass-18d9i69",
          kE3dHu: "glass-1uhho1l",
          kMwMTN: "glass-1wd3ewq",
          kMv6JI: "glass-jb2p0i",
          k8Qsv1: "glass-ltfok3",
          $$css: !0
        }
      };
    }
  });
import { createContext as xiw, useContext as Aiw } from "./react-runtime/react/esm-index-production.js";
function Siv(t, e) {
  return `${t}-${e}`;
}
function kiv() {
  return Aiw(IIs);
}
var IIs,
  h5i = L({
    "composerAnchorTrayA11y.js"() {
      "use strict";

      E(), IIs = xiw("default");
    }
  });
function wiv(t, e, n) {
  const i = t ?? (e > 0 ? -1 : n);
  return Math.min(n - 1, Math.max(0, i + e));
}
function FWl({
  event: t,
  itemCount: e,
  selectedIndex: n
}) {
  if (e === 0) return {
    kind: "unhandled"
  };
  const i = dqr(t);
  if (i !== null) return {
    kind: "navigate",
    nextIndex: CLa(n, i, e)
  };
  const {
    key: r,
    shiftKey: s
  } = t;
  switch (r) {
    case "Home":
      return {
        kind: "navigate",
        nextIndex: 0
      };
    case "End":
      return {
        kind: "navigate",
        nextIndex: e - 1
      };
    case "PageDown":
      return {
        kind: "navigate",
        nextIndex: wiv(n, BWl, e)
      };
    case "PageUp":
      return {
        kind: "navigate",
        nextIndex: wiv(n, -BWl, e)
      };
    default:
      break;
  }
  return r === "Enter" || r === "Tab" && !s ? n === null || n < 0 || n >= e ? {
    kind: "unhandled"
  } : {
    kind: "activate",
    index: n
  } : {
    kind: "unhandled"
  };
}
var BWl,
  UWl = L({
    "composerAnchorTrayKeydown.js"() {
      "use strict";

      E(), Rt(), BWl = 9;
    }
  });
import { useCallback as Civ, useEffect as Tiv, useImperativeHandle as Riw, useRef as Piw, useState as Eiv } from "./react-runtime/react/esm-index-production.js";
function Miw({
  handleRef: t,
  itemCount: e,
  listHandleRef: n,
  resetKey: i,
  initialSelectedIndex: r = 0,
  listboxId: s,
  onActivateIndex: o
}) {
  const [a, l] = Eiv(r),
    c = Piw(a),
    [u, d] = Eiv(!1);
  Tiv(() => {
    c.current = r, l(r), d(!1);
  }, [r, e, i]), Tiv(() => {
    u && a !== null && n?.current?.scrollToIndex(a);
  }, [a, u, n]);
  const h = Civ(g => {
      c.current = g, d(!0), l(g);
    }, []),
    p = Civ(g => {
      c.current = g, d(!1), l(g);
    }, []);
  Riw(t, () => ({
    onKeyDown: g => {
      const _ = FWl({
        event: g,
        itemCount: e,
        selectedIndex: c.current
      });
      return _.kind === "navigate" ? (h(_.nextIndex), !0) : _.kind === "activate" ? (o(_.index), !0) : !1;
    }
  }), [e, o, h]);
  const f = s !== void 0 && a !== null && a >= 0 && a < e ? Siv(s, a) : void 0;
  return {
    selectedIndex: a,
    isKeyboardNav: u,
    activeDescendantId: f,
    setSelectedFromPointer: p
  };
}
var Diw = L({
  "useComposerAnchorTraySelection.js"() {
    "use strict";

    E(), h5i(), UWl();
  }
});
function jWl(t) {
  const e = [];
  t.onTogglePin !== void 0 && e.push({
    id: "pin",
    actions: [{
      id: "toggle-pin",
      label: t.isPinned ? "Unpin" : "Pin",
      icon: "pin",
      onSelect: () => t.onTogglePin?.()
    }]
  });
  const n = t.trayRowActions ?? [];
  return n.length > 0 && e.push({
    id: "actions",
    actions: [...n]
  }), e;
}
function Niw(t) {
  return jWl(t).flatMap(e => e.actions);
}
function $Wl(t) {
  return Niw(t).find(e => e.runOnModifiedClick && !e.disabled);
}
function Iiv(t, e) {
  if ((VY() ? e.metaKey : e.ctrlKey) && e.key === "Enter") {
    const i = $Wl(t);
    if (i !== void 0) {
      i.onSelect();
      return;
    }
  }
  if (e.key === "Enter" && e.altKey && t.onStickySelect) {
    t.onStickySelect();
    return;
  }
  t.onSelect();
}
var xIs = L({
  "anchoredTrayRowActions.js"() {
    "use strict";

    E(), Rt();
  }
});
import { jsx as Liw } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as HWl, useLayoutEffect as xiv, useEffect as Aiv, useMemo as ZZt, useRef as Riv, useCallback as AIs, memo as Oiw, useImperativeHandle as Fiw, createElement as Piv } from "./react-runtime/react/esm-index-production.js";
function Miv(t) {
  if (t !== void 0) switch (typeof t) {
    case "number":
      return t;
    case "string":
      {
        if (t.endsWith("px")) return parseFloat(t);
        break;
      }
  }
}
function Biw({
  box: t,
  defaultHeight: e,
  defaultWidth: n,
  disabled: i,
  element: r,
  mode: s,
  style: o
}) {
  const {
      styleHeight: a,
      styleWidth: l
    } = ZZt(() => ({
      styleHeight: Miv(o?.height),
      styleWidth: Miv(o?.width)
    }), [o?.height, o?.width]),
    [c, u] = HWl({
      height: e,
      width: n
    }),
    d = i || s === "only-height" && a !== void 0 || s === "only-width" && l !== void 0 || a !== void 0 && l !== void 0;
  return KLn(() => {
    if (r === null || d) return;
    const h = new ResizeObserver(p => {
      for (const f of p) {
        const {
          contentRect: g,
          target: _
        } = f;
        r === _ && u(b => b.height === g.height && b.width === g.width ? b : {
          height: g.height,
          width: g.width
        });
      }
    });
    return h.observe(r, {
      box: t
    }), () => {
      h?.unobserve(r);
    };
  }, [t, d, r, a, l]), ZZt(() => ({
    height: a ?? c.height,
    width: l ?? c.width
  }), [c, a, l]);
}
function Uiw(t) {
  const e = Riv(() => {
    throw new Error("Cannot call during render.");
  });
  return KLn(() => {
    e.current = t;
  }, [t]), AIs(n => e.current?.(n), [e]);
}
function jiw(t = !1) {
  if (JZt === null || t) {
    const e = document.createElement("div"),
      n = e.style;
    n.width = "50px", n.height = "50px", n.overflow = "scroll", n.direction = "rtl";
    const i = document.createElement("div"),
      r = i.style;
    return r.width = "100px", r.height = "100px", e.appendChild(i), document.body.appendChild(e), e.scrollLeft > 0 ? JZt = "positive-descending" : (e.scrollLeft = 1, e.scrollLeft === 0 ? JZt = "negative" : JZt = "positive-ascending"), document.body.removeChild(e), JZt;
  }
  return JZt;
}
function WWl({
  containerElement: t,
  direction: e,
  isRtl: n,
  scrollOffset: i
}) {
  if (e === "horizontal" && n) switch (jiw()) {
    case "negative":
      return -i;
    case "positive-descending":
      {
        if (t) {
          const {
            clientWidth: r,
            scrollLeft: s,
            scrollWidth: o
          } = t;
          return o - r - s;
        }
        break;
      }
  }
  return i;
}
function hRt(t, e = "Assertion error") {
  if (!t) throw console.error(e), Error(e);
}
function p5i(t, e) {
  if (t === e) return !0;
  if (!!t != !!e || (hRt(t !== void 0), hRt(e !== void 0), Object.keys(t).length !== Object.keys(e).length)) return !1;
  for (const n in t) if (!Object.is(e[n], t[n])) return !1;
  return !0;
}
function Div({
  cachedBounds: t,
  itemCount: e,
  itemSize: n
}) {
  if (e === 0) return 0;
  if (typeof n == "number") return e * n;
  {
    const i = t.get(t.size === 0 ? 0 : t.size - 1);
    hRt(i !== void 0, "Unexpected bounds cache miss");
    const r = (i.scrollOffset + i.size) / t.size;
    return e * r;
  }
}
function $iw({
  align: t,
  cachedBounds: e,
  index: n,
  itemCount: i,
  itemSize: r,
  containerScrollOffset: s,
  containerSize: o
}) {
  if (n < 0 || n >= i) throw RangeError(`Invalid index specified: ${n}`, {
    cause: `Index ${n} is not within the range of 0 - ${i - 1}`
  });
  const a = Div({
      cachedBounds: e,
      itemCount: i,
      itemSize: r
    }),
    l = e.get(n),
    c = Math.max(0, Math.min(a - o, l.scrollOffset)),
    u = Math.max(0, l.scrollOffset - o + l.size);
  switch (t === "smart" && (s >= u && s <= c ? t = "auto" : t = "center"), t) {
    case "start":
      return c;
    case "end":
      return u;
    case "center":
      return l.scrollOffset <= o / 2 ? 0 : l.scrollOffset + l.size / 2 >= a - o / 2 ? a - o : l.scrollOffset + l.size / 2 - o / 2;
    case "auto":
    default:
      return s >= u && s <= c ? s : s < u ? u : c;
  }
}
function Niv({
  cachedBounds: t,
  containerScrollOffset: e,
  containerSize: n,
  itemCount: i,
  overscanCount: r
}) {
  const s = i - 1;
  let o = 0,
    a = -1,
    l = 0,
    c = -1,
    u = 0;
  for (; u < s;) {
    const d = t.get(u);
    if (d.scrollOffset + d.size > e) break;
    u++;
  }
  for (o = u, l = Math.max(0, o - r); u < s;) {
    const d = t.get(u);
    if (d.scrollOffset + d.size >= e + n) break;
    u++;
  }
  return a = Math.min(s, u), c = Math.min(i - 1, a + r), o < 0 && (o = 0, a = -1, l = 0, c = -1), {
    startIndexVisible: o,
    stopIndexVisible: a,
    startIndexOverscan: l,
    stopIndexOverscan: c
  };
}
function Hiw({
  itemCount: t,
  itemProps: e,
  itemSize: n
}) {
  const i = new Map();
  return {
    get(r) {
      for (hRt(r < t, `Invalid index ${r}`); i.size - 1 < r;) {
        const o = i.size;
        let a;
        switch (typeof n) {
          case "function":
            {
              a = n(o, e);
              break;
            }
          case "number":
            {
              a = n;
              break;
            }
        }
        if (o === 0) i.set(o, {
          size: a,
          scrollOffset: 0
        });else {
          const l = i.get(o - 1);
          hRt(l !== void 0, `Unexpected bounds cache miss for index ${r}`), i.set(o, {
            scrollOffset: l.scrollOffset + l.size,
            size: a
          });
        }
      }
      const s = i.get(r);
      return hRt(s !== void 0, `Unexpected bounds cache miss for index ${r}`), s;
    },
    set(r, s) {
      i.set(r, s);
    },
    get size() {
      return i.size;
    }
  };
}
function Wiw({
  itemCount: t,
  itemProps: e,
  itemSize: n
}) {
  return ZZt(() => Hiw({
    itemCount: t,
    itemProps: e,
    itemSize: n
  }), [t, e, n]);
}
function Giw({
  containerSize: t,
  itemSize: e
}) {
  let n;
  switch (typeof e) {
    case "string":
      {
        hRt(e.endsWith("%"), `Invalid item size: "${e}"; string values must be percentages (e.g. "100%")`), hRt(t !== void 0, "Container size must be defined if a percentage item size is specified"), n = t * parseInt(e) / 100;
        break;
      }
    default:
      {
        n = e;
        break;
      }
  }
  return n;
}
function qiw({
  containerElement: t,
  containerStyle: e,
  defaultContainerSize: n = 0,
  direction: i,
  isRtl: r = !1,
  itemCount: s,
  itemProps: o,
  itemSize: a,
  onResize: l,
  overscanCount: c
}) {
  const [u, d] = HWl({
      startIndexVisible: 0,
      startIndexOverscan: 0,
      stopIndexVisible: -1,
      stopIndexOverscan: -1
    }),
    {
      startIndexVisible: h,
      startIndexOverscan: p,
      stopIndexVisible: f,
      stopIndexOverscan: g
    } = {
      startIndexVisible: Math.min(s - 1, u.startIndexVisible),
      startIndexOverscan: Math.min(s - 1, u.startIndexOverscan),
      stopIndexVisible: Math.min(s - 1, u.stopIndexVisible),
      stopIndexOverscan: Math.min(s - 1, u.stopIndexOverscan)
    },
    {
      height: _ = n,
      width: b = n
    } = Biw({
      defaultHeight: i === "vertical" ? n : void 0,
      defaultWidth: i === "horizontal" ? n : void 0,
      element: t,
      mode: i === "vertical" ? "only-height" : "only-width",
      style: e
    }),
    y = Riv({
      height: 0,
      width: 0
    }),
    S = i === "vertical" ? _ : b,
    k = Giw({
      containerSize: S,
      itemSize: a
    });
  xiv(() => {
    if (typeof l == "function") {
      const M = y.current;
      (M.height !== _ || M.width !== b) && (l({
        height: _,
        width: b
      }, {
        ...M
      }), M.height = _, M.width = b);
    }
  }, [_, l, b]);
  const w = Wiw({
      itemCount: s,
      itemProps: o,
      itemSize: k
    }),
    T = AIs(M => w.get(M), [w]),
    I = AIs(() => Div({
      cachedBounds: w,
      itemCount: s,
      itemSize: k
    }), [w, s, k]),
    A = AIs(M => {
      const N = WWl({
        containerElement: t,
        direction: i,
        isRtl: r,
        scrollOffset: M
      });
      return Niv({
        cachedBounds: w,
        containerScrollOffset: N,
        containerSize: S,
        itemCount: s,
        overscanCount: c
      });
    }, [w, t, S, i, r, s, c]);
  KLn(() => {
    const M = (i === "vertical" ? t?.scrollTop : t?.scrollLeft) ?? 0;
    d(A(M));
  }, [t, i, A]), KLn(() => {
    if (!t) return;
    const M = () => {
      d(N => {
        const {
            scrollLeft: O,
            scrollTop: U
          } = t,
          j = WWl({
            containerElement: t,
            direction: i,
            isRtl: r,
            scrollOffset: i === "vertical" ? U : O
          }),
          $ = Niv({
            cachedBounds: w,
            containerScrollOffset: j,
            containerSize: S,
            itemCount: s,
            overscanCount: c
          });
        return p5i($, N) ? N : $;
      });
    };
    return t.addEventListener("scroll", M), () => {
      t.removeEventListener("scroll", M);
    };
  }, [w, t, S, i, s, c]);
  const P = Uiw(({
    align: M = "auto",
    containerScrollOffset: N,
    index: O
  }) => {
    let U = $iw({
      align: M,
      cachedBounds: w,
      containerScrollOffset: N,
      containerSize: S,
      index: O,
      itemCount: s,
      itemSize: k
    });
    if (t) {
      if (U = WWl({
        containerElement: t,
        direction: i,
        isRtl: r,
        scrollOffset: U
      }), typeof t.scrollTo != "function") {
        const j = A(U);
        p5i(u, j) || d(j);
      }
      return U;
    }
  });
  return {
    getCellBounds: T,
    getEstimatedSize: I,
    scrollToIndex: P,
    startIndexOverscan: p,
    startIndexVisible: h,
    stopIndexOverscan: g,
    stopIndexVisible: f
  };
}
function ziw(t) {
  return ZZt(() => t, Object.values(t));
}
function Viw(t, e) {
  const {
      ariaAttributes: n,
      style: i,
      ...r
    } = t,
    {
      ariaAttributes: s,
      style: o,
      ...a
    } = e;
  return p5i(n, s) && p5i(i, o) && p5i(r, a);
}
function Kiw(t) {
  return t != null && typeof t == "object" && "getAverageRowHeight" in t && typeof t.getAverageRowHeight == "function";
}