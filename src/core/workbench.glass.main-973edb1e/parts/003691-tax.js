function tax({
  agentId: t,
  agentWorkspace: e,
  drafts: n,
  teamId: i
}) {
  const r = $y(e, XS),
    s = Qe(zX),
    o = Qe(Sb),
    a = Qe(Fv),
    l = $y(e, Lc),
    c = $y(e, el),
    u = C5n(r, t),
    d = Qox(i),
    [h, p] = tJi(""),
    [f, g] = tJi(0),
    [_, b] = tJi(),
    [y, S] = tJi(() => new Set()),
    k = Nox(),
    w = u.askedStamp,
    {
      pending: T,
      removedStamps: I
    } = eJi(() => mqb(n.get(t), w), [n, t, w]),
    A = eJi(() => new Set(I.keys()), [I]),
    P = n.update;
  Dox(() => {
    P(t, ce => mqb(ce, w));
  }, [t, w, P]);
  const M = n.invitingUserIds(t),
    N = ce => n.update(t, ae => {
      const de = ce(ae.pending);
      return de === ae.pending ? ae : {
        ...ae,
        pending: de
      };
    }),
    O = ce => {
      const ae = vlc();
      n.update(t, de => ({
        ...de,
        removedStamps: new Map(de.removedStamps).set(ce, ae)
      }));
    },
    U = eJi(() => Box(u.data, T, A), [u.data, T, A]),
    j = Wox(U),
    $ = eJi(() => Uox(u.data, T, A), [u.data, T, A]),
    H = u.data !== void 0,
    W = eJi(() => H ? $ox(d.data ?? [], h, $) : [], [H, d.data, h, $]),
    z = i !== void 0,
    K = z && h.trim() !== "",
    G = Math.min(f, Math.max(W.length - 1, 0)),
    Y = ce => {
      if (r === void 0) {
        b(gqb(ce.name, void 0));
        return;
      }
      M.has(ce.userId) || (M.add(ce.userId), p(""), g(0), b(void 0), N(ae => [...ae.filter(de => de.userId !== ce.userId), {
        ...ce,
        status: "inviting"
      }]), r.inviteToProject({
        bcId: t,
        userId: ce.userId
      }).then(() => {
        M.delete(ce.userId);
        const ae = vlc();
        N(de => de.map(ue => ue.userId === ce.userId ? {
          ...ue,
          status: "invited",
          invitedStamp: ae
        } : ue)), RNs(t);
      }, ae => {
        M.delete(ce.userId), l?.error("[ProjectInvite] Failed to invite a teammate:", ae), N(de => de.filter(ue => ue.userId !== ce.userId)), b(gqb(ce.name, ae));
      }));
    },
    Q = async (ce, ae) => {
      if (!(await s.confirm({
        title: `Remove ${ce.name}?`,
        description: ce.kind === "invited" ? "Their invite is withdrawn, so they can't accept it." : "They lose access to this Project's files. Chats stay visible to your team as usual.",
        primaryLabel: "Remove",
        destructive: !0
      }))) return;
      const ue = pe => {
        l?.error("[ProjectInvite] Failed to remove someone from the Project:", pe), c?.notify({
          id: lm.projectRemoveFailed,
          message: qox(ce.name, pe),
          severity: ii.Error
        });
      };
      if (r === void 0) {
        ue(void 0);
        return;
      }
      S(pe => new Set(pe).add(ae));
      try {
        await r.removeFromProject({
          bcId: t,
          userId: ae
        }), O(ae), N(pe => pe.filter(me => me.userId !== ae)), RNs(t);
      } catch (pe) {
        ue(pe);
      } finally {
        S(pe => Kox(pe, ae));
      }
    },
    X = ce => {
      const ae = Gox(ce);
      if (!(!j || ae === void 0)) return () => void Q(ce, ae);
    },
    ee = ce => {
      p(ce.currentTarget.value), g(0), b(void 0);
    },
    te = ce => {
      if (!(!K || W.length === 0)) {
        if (ce.key === "ArrowDown") ce.preventDefault(), g((G + 1) % W.length);else if (ce.key === "ArrowUp") ce.preventDefault(), g((G - 1 + W.length) % W.length);else if (ce.key === "Enter") {
          ce.preventDefault();
          const ae = W[G];
          ae !== void 0 && Y(ae);
        }
      }
    },
    ie = () => {
      const ce = OEt(t, a.getWebsiteUrl());
      o.writeText(ce).then(() => {
        c?.notify({
          id: lm.copyProjectInviteLink,
          message: "Invite link copied",
          severity: ii.Info
        });
      }, ae => {
        l?.error("[ProjectInvite] Failed to copy the invite link:", ae);
      });
    },
    re = () => d.isPending ? ek(ean, {
      icon: "loading",
      message: "Loading your team\u2026"
    }) : d.isError ? ek(ean, {
      icon: "warning",
      message: "Couldn't load your team.",
      onRetry: () => void d.refetch()
    }) : H ? W.length === 0 ? ek(ean, {
      message: Hox(d.data ?? [], $) ? "Everyone on your team is already in this Project." : `No teammates match \u201C${h.trim()}\u201D.`
    }) : ek("ul", {
      className: "glass-78zum5 glass-dt5ytf glass-1xiyphd glass-1odjw0f glass-dj266r glass-at24cr glass-1c1uobl glass-3ct3a4",
      id: k,
      role: "listbox",
      children: W.map((ce, ae) => _ue("li", {
        ...{
          0: {
            className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1ba4aug glass-9f619 glass-y3jwiz glass-4q8mmk glass-1043rbw glass-1ypdohk"
          },
          1: {
            className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1ba4aug glass-9f619 glass-y3jwiz glass-4q8mmk glass-1043rbw glass-1ypdohk glass-flfp0o"
          }
        }[(ae === G) << 0],
        "aria-selected": ae === G,
        "data-testid": "project-invite-suggestion",
        id: `${k}-${ae}`,
        onClick: () => Y(ce),
        onMouseDown: de => de.preventDefault(),
        onMouseEnter: () => g(ae),
        role: "option",
        children: [ek(bqb, {
          name: ce.name,
          profilePictureUrl: ce.profilePictureUrl
        }), _ue("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-euugli",
          children: [ek(Jt, {
            "data-testid": "project-invite-suggestion-name",
            size: "sm",
            truncate: !0,
            weight: "medium",
            children: ek(yqb, {
              query: h,
              text: ce.name
            })
          }), ek(Jt, {
            color: "tertiary",
            size: "xs",
            truncate: !0,
            children: ek(yqb, {
              query: h,
              text: ce.email
            })
          })]
        }), ae === G ? ek(Jt, {
          color: "tertiary",
          size: "xs",
          children: "Invite \u21B5"
        }) : null]
      }, ce.userId))
    }) : se(),
    se = () => u.error !== void 0 && u.settled ? ek(ean, {
      icon: "warning",
      message: "Couldn't load who's in this Project.",
      onRetry: u.refetch
    }) : ek(ean, {
      icon: "loading",
      message: "Loading people\u2026"
    }),
    oe = () => H ? U.length === 1 && U[0]?.isViewer === !0 && z ? ek(ean, {
      message: "Only you have access. Search above to invite a teammate."
    }) : null : se(),
    le = () => _ue(ito, {
      children: [U.length > 0 ? ek("ul", {
        className: "glass-78zum5 glass-dt5ytf glass-1xiyphd glass-1odjw0f glass-dj266r glass-at24cr glass-1c1uobl glass-3ct3a4",
        "aria-label": "People",
        children: U.map(ce => ek(eax, {
          onRemove: X(ce),
          removing: ce.userId !== void 0 && y.has(ce.userId),
          row: ce
        }, ce.key))
      }) : null, oe()]
    });
  return _ue("div", {
    className: "glass-78zum5 glass-dt5ytf glass-euugli",
    "data-component": "project-invite-popover",
    children: [_ue("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1dbef6d glass-1t8xvyj glass-1m31zm8 glass-1xlntvz",
      children: [ek(Jt, {
        size: "md",
        weight: "semibold",
        children: "Share Project"
      }), ek(ww, {
        "aria-activedescendant": K && W.length > 0 ? `${k}-${G}` : void 0,
        "aria-autocomplete": "list",
        "aria-controls": K ? k : void 0,
        "aria-expanded": K,
        "aria-label": "Invite teammates by name or email",
        autoComplete: "off",
        disabled: !z,
        onChange: ee,
        onKeyDown: te,
        placeholder: z ? "Add teammates by name or email" : "Invite teammates",
        role: "combobox",
        size: "md",
        spellCheck: !1,
        startIcon: "search",
        value: h
      })]
    }), _ !== void 0 ? ek("div", {
      className: "glass-1m31zm8 glass-1xlntvz",
      role: "alert",
      children: ek(Jt, {
        color: "red",
        size: "sm",
        children: _
      })
    }) : null, z ? null : ek("div", {
      className: "glass-78zum5 glass-dt5ytf glass-4q8mmk glass-1rgtt3y",
      children: ek(ean, {
        message: "You're not on a team, so there's nobody to invite yet. Projects can be shared with people on your Cursor team."
      })
    }), K ? ek("div", {
      className: "glass-78zum5 glass-dt5ytf glass-4q8mmk glass-1rgtt3y",
      "data-testid": "project-invite-suggestions",
      children: re()
    }) : _ue("div", {
      className: "glass-78zum5 glass-dt5ytf glass-4q8mmk glass-1rgtt3y",
      children: [ek("div", {
        className: "glass-f6zju3 glass-4q8mmk glass-cnij5n",
        children: ek(Jt, {
          color: "tertiary",
          size: "xs",
          weight: "medium",
          children: "People"
        })
      }), le()]
    }), z ? _ue(ito, {
      children: [ek("div", {
        className: "glass-jm9jq1 glass-2lah0s glass-1m4ooaa"
      }), _ue("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-12ffz05 glass-1m31zm8",
        children: [ek(Jt, {
          color: "tertiary",
          size: "xs",
          children: "Teammates can also join from the Project link."
        }), ek(Fn, {
          leadingIcon: "link",
          onClick: ie,
          size: "sm",
          variant: "secondary",
          children: "Copy link"
        })]
      })]
    }) : null]
  });
}
import { jsx as nJi, jsxs as kqb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var nax = {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  },
  iax = {
    popupSurface: {
      kzqmXN: "glass-wl9fdd",
      ks0D6T: "glass-1dt7z5j",
      kLKAdn: "glass-exx8yu",
      kwRFfy: "glass-yri2b",
      kGO01o: "glass-18d9i69",
      kZCmMZ: "glass-1c1uobl",
      $$css: !0
    }
  };
function rax(t) {
  const e = Pox(13),
    {
      agentReference: n,
      agentWorkspace: i
    } = t,
    r = _l("cloud_team_projects"),
    s = iPt(n?.header),
    o = Gm(n?.header.sharedProjectRootId),
    a = Gm(n?.header.isArchived),
    l = Qe(ts),
    c = zl(l, sax),
    [u, d] = Mox(),
    h = Yox(),
    p = !r || n === void 0 || !s || a === !0 || n.header.isOwnedByDifferentTeamMember === !0 || o !== void 0 && o !== n.header.id ? void 0 : n.header.id;
  if (u !== void 0 && u !== p && d(void 0), p === void 0) return null;
  let f;
  e[0] !== p ? (f = k => d(k ? p : void 0), e[0] = p, e[1] = f) : f = e[1];
  const g = u === p;
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = Ma(nax, QNt.root, QNt.gapSm), e[2] = _) : _ = e[2];
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = nJi(fR.Trigger, {
    render: kqb("button", {
      ..._,
      ...aqb,
      "aria-label": "Invite",
      "data-component": "project-invite-button",
      type: "button",
      children: [nJi($t, {
        "aria-hidden": !0,
        className: Ma(QNt.fade).className,
        name: "person-add",
        size: 12
      }), nJi("span", {
        ...Ma(QNt.fade),
        children: "Invite"
      })]
    })
  }), e[3] = b) : b = e[3];
  let y;
  e[4] !== i || e[5] !== h || e[6] !== p || e[7] !== c ? (y = nJi(fR.Popup, {
    "aria-label": "Share Project",
    offset: 6,
    placement: "bottom-end",
    surfaceStyle: iax.popupSurface,
    children: nJi(tax, {
      agentId: p,
      agentWorkspace: i,
      drafts: h,
      teamId: c
    }, p)
  }), e[4] = i, e[5] = h, e[6] = p, e[7] = c, e[8] = y) : y = e[8];
  let S;
  return e[9] !== f || e[10] !== g || e[11] !== y ? (S = kqb(fR.Root, {
    onOpenChange: f,
    open: g,
    children: [b, y]
  }), e[9] = f, e[10] = g, e[11] = y, e[12] = S) : S = e[12], S;
}
function sax(t) {
  return t.getTeamId();
}
Slc();
import { jsx as tLt, Fragment as oax, jsxs as aax } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lax(t) {
  const e = yox(42),
    {
      analyticsService: n,
      agentHeader: i,
      agentWorkspace: r,
      panelViewMode: s,
      isTilesetModeActive: o,
      showOpenEditorWindowCta: a,
      agentMenuItems: l,
      agentMenuOpen: c,
      onAgentMenuOpenChange: u,
      onShowEditorPanel: d,
      onEnterEditorPanelFullscreen: h,
      projectAgentReference: p
    } = t,
    f = JS(),
    {
      editorPanelVisible: g,
      editorPanelDisallowed: _
    } = WM(f, cax),
    b = Op(YZt),
    y = Op(oIs),
    S = !o && !g && !_,
    k = pre(),
    T = r$s(S).exiting && !o && !_;
  let I;
  e[0] !== y || e[1] !== S || e[2] !== h || e[3] !== d || e[4] !== b || e[5] !== T ? (I = S || T ? tLt(fHn, {
    enterFullscreenShortcut: y,
    onEnterEditorPanelFullscreen: h,
    onToggle: d,
    panelShortcut: b,
    variant: "show"
  }) : null, e[0] = y, e[1] = S, e[2] = h, e[3] = d, e[4] = b, e[5] = T, e[6] = I) : I = e[6];
  const A = I,
    P = s === "agent" || s === "empty-state" || s === "loading" || s === "error";
  let M;
  e[7] !== l || e[8] !== P || e[9] !== o ? (M = !o && P ? l : [], e[7] = l, e[8] = P, e[9] = o, e[10] = M) : M = e[10];
  const N = M;
  let O;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (O = D("glass.agentPanel.chatActions", "Chat actions"), e[11] = O) : O = e[11];
  const U = O,
    j = N.length > 0,
    $ = !j && !o && s === "loading";
  let H;
  e[12] !== n ? (H = tLt(Aox, {
    analyticsService: n
  }), e[12] = n, e[13] = H) : H = e[13];
  let W;
  e[14] !== r || e[15] !== o || e[16] !== p ? (W = o ? null : tLt(rax, {
    agentReference: p,
    agentWorkspace: r
  }), e[14] = r, e[15] = o, e[16] = p, e[17] = W) : W = e[17];
  let z;
  e[18] !== a ? (z = a ? tLt(cqb, {}) : null, e[18] = a, e[19] = z) : z = e[19];
  let K;
  e[20] !== i || e[21] !== r || e[22] !== P || e[23] !== o ? (K = P && !o ? tLt(EZw, {
    agentHeader: i,
    agentWorkspace: r
  }) : null, e[20] = i, e[21] = r, e[22] = P, e[23] = o, e[24] = K) : K = e[24];
  let G;
  e[25] !== N || e[26] !== c || e[27] !== u || e[28] !== $ || e[29] !== j ? (G = j ? tLt(DHb, {
    ariaLabel: U,
    items: N,
    onOpenChange: u,
    open: c,
    triggerSize: "md"
  }) : $ ? tLt(co, {
    "aria-disabled": !0,
    "aria-label": U,
    icon: "ellipsis",
    iconSize: BNt,
    size: FNt,
    tabIndex: -1
  }) : null, e[25] = N, e[26] = c, e[27] = u, e[28] = $, e[29] = j, e[30] = G) : G = e[30];
  let Y;
  e[31] !== k || e[32] !== A || e[33] !== T ? (Y = A !== null && k ? tLt("span", {
    className: "glass-78zum5",
    "data-glide": "end",
    ...s$s(T),
    children: A
  }) : A, e[31] = k, e[32] = A, e[33] = T, e[34] = Y) : Y = e[34];
  let Q;
  return e[35] !== H || e[36] !== W || e[37] !== z || e[38] !== K || e[39] !== G || e[40] !== Y ? (Q = aax(oax, {
    children: [H, W, z, K, G, Y]
  }), e[35] = H, e[36] = W, e[37] = z, e[38] = K, e[39] = G, e[40] = Y, e[41] = Q) : Q = e[41], Q;
}
function cax(t) {
  return {
    editorPanelVisible: t.editorPanelVisible,
    editorPanelDisallowed: t.editorPanelDisallowed
  };
}
E(), xh(), AP(), Hu();
import { c as uax } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), xh(), pf();
var rto = new ece({
  defaultOptions: {
    queries: {
      staleTime: 3e4,
      refetchOnWindowFocus: !1,
      retry: rS(2)
    }
  }
});
function dax() {
  rto.clear();
}
fk(), YAc();
var wqb = 5 * 6e4,
  hax = "Untitled";
function pax(t) {
  return t.result.case === "workflow" ? t.result.value.workflow?.name ?? "" : "";
}
function max(t) {
  const {
    agentId: e,
    automationId: n,
    workflowName: i,
    runLabel: r
  } = t;
  return e === void 0 || e === "" || n === void 0 || n === "" ? null : {
    agentId: e,
    workflowName: i !== "" ? i : hax,
    workflowUuid: n,
    runLabel: r,
    returnView: {
      kind: "automation-runs",
      automationId: n
    }
  };
}
function fax(t) {
  const e = uax(28),
    {
      workspace: n,
      agentId: i,
      cloudSource: r,
      runLabel: s,
      enabled: o
    } = t,
    a = g9(n),
    l = rHn(),
    {
      isPrivacyModeLoading: c
    } = miu(),
    u = r === Ll.AUTOMATIONS;
  let d;
  e[0] !== i ? (d = wUs(i), e[0] = i, e[1] = d) : d = e[1];
  const h = d,
    p = o && u && h !== void 0,
    f = p && l,
    g = h ?? "";
  let _;
  e[2] !== g ? (_ = [...rd.all, "breadcrumbRunLookup", g], e[2] = g, e[3] = _) : _ = e[3];
  let b;
  e[4] !== h || e[5] !== a ? (b = async W => {
    const {
        signal: z
      } = W,
      Y = (await (await a()).getAutomationRun(new Tcl({
        backgroundComposerId: h ?? ""
      }), {
        signal: z
      })).run?.automationId;
    return Y !== void 0 && Y !== "" ? Y : null;
  }, e[4] = h, e[5] = a, e[6] = b) : b = e[6];
  let y;
  e[7] !== f || e[8] !== _ || e[9] !== b ? (y = {
    queryKey: _,
    queryFn: b,
    enabled: f,
    staleTime: wqb,
    refetchOnWindowFocus: !1,
    retry: !1
  }, e[7] = f, e[8] = _, e[9] = b, e[10] = y) : y = e[10];
  const S = em(y, rto),
    k = S.data ?? void 0,
    w = k ?? "";
  let T;
  e[11] !== w ? (T = [...rd.all, "breadcrumbAutomationName", w], e[11] = w, e[12] = T) : T = e[12];
  let I;
  e[13] !== k || e[14] !== a ? (I = async W => {
    const {
        signal: z
      } = W,
      G = await (await a()).getAutomation(new zAn({
        automationId: k ?? ""
      }), {
        signal: z
      });
    return pax(G);
  }, e[13] = k, e[14] = a, e[15] = I) : I = e[15];
  const A = f && k !== void 0;
  let P;
  e[16] !== T || e[17] !== I || e[18] !== A ? (P = {
    queryKey: T,
    queryFn: I,
    enabled: A,
    staleTime: wqb,
    refetchOnWindowFocus: !1,
    retry: !1
  }, e[16] = T, e[17] = I, e[18] = A, e[19] = P) : P = e[19];
  const M = em(P, rto),
    N = M.isSuccess || M.isError,
    O = M.data ?? "",
    U = p && (c || f && (S.isPending || k !== void 0 && !N));
  let j;
  e: {
    if (!f || !N) {
      j = null;
      break e;
    }
    let W;
    e[20] !== i || e[21] !== k || e[22] !== s || e[23] !== O ? (W = max({
      agentId: i,
      automationId: k,
      workflowName: O,
      runLabel: s
    }), e[20] = i, e[21] = k, e[22] = s, e[23] = O, e[24] = W) : W = e[24], j = W;
  }
  const $ = j;
  let H;
  return e[25] !== $ || e[26] !== U ? (H = {
    origin: $,
    pending: U
  }, e[25] = $, e[26] = U, e[27] = H) : H = e[27], H;
}
AXe(), G7n(), E(), Rt();
import { c as gax } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vax(t) {
  const e = gax(2);
  let n;
  return e[0] !== t ? (n = (i, r, s) => {
    t?.dropAgentOnPanel(i, r, s, {
      entrypoint: "tileset_drop_target"
    });
  }, e[0] = t, e[1] = n) : n = e[1], u$(n);
}
E(), Rt();
import { c as _ax } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bax(t) {
  const e = _ax(2);
  let n;
  return e[0] !== t ? (n = (i, r) => {
    t?.dropAgentOnSelectedAgent(i, r, {
      entrypoint: "standalone_drop_target"
    });
  }, e[0] = t, e[1] = n) : n = e[1], u$(n);
}
e2c(), iV_(), r8i();
import { jsx as iE, Fragment as Qsu, jsxs as tan } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yax = aOI(async () => ({
    default: (await Promise.resolve().then(() => (boE(), rab))).CursorSettingsPanel
  })),
  Sax = new Set(["center"]),
  kax = 3e3,
  wax = lOI(function (e) {
    const n = J$n(17),
      {
        onSelectAgent: i,
        selectedAgent: r
      } = e;
    let s;
    n[0] === Symbol.for("react.memo_cache_sentinel") ? (s = [], n[0] = s) : s = n[0], Aon(Dax, s);
    let o, a;
    n[1] !== r ? (o = () => {
      r?.status === "loaded" && (mOI(r.agentId), QFv(r.agentId));
    }, a = [r], n[1] = r, n[2] = o, n[3] = a) : (o = n[2], a = n[3]), Aon(o, a);
    const l = Qe(Sb),
      c = Qe(Lc);
    let u;
    n[4] !== l || n[5] !== c ? (u = b => {
      l.writeText(b).catch(y => {
        c.error("[AgentPanel] Failed to copy error details:", y);
      });
    }, n[4] = l, n[5] = c, n[6] = u) : u = n[6];
    const d = u;
    let h;
    n[7] !== d ? (h = b => iE(ceo, {
      boundaryName: "AgentPanel",
      componentStack: b.componentStack,
      error: b.error,
      onCopyErrorText: d,
      reset: b.reset
    }), n[7] = d, n[8] = h) : h = n[8];
    const p = h;
    let f;
    n[9] !== e ? (f = iE(xax, {
      ...e
    }), n[9] = e, n[10] = f) : f = n[10];
    let g;
    n[11] !== i || n[12] !== f ? (g = iE(IzI, {
      onSelectAgent: i,
      children: f
    }), n[11] = i, n[12] = f, n[13] = g) : g = n[13];
    let _;
    return n[14] !== p || n[15] !== g ? (_ = iE(qJI, {
      children: iE(UJ, {
        boundaryName: "AgentPanel",
        fallback: p,
        children: g
      })
    }), n[14] = p, n[15] = g, n[16] = _) : _ = n[16], _;
  });
function Cax(t) {
  const e = J$n(16),
    {
      panelWorkspace: n,
      allAgentHeaders: i,
      recentProjects: r,
      openGlassSettings: s,
      hasOpenNonDraftPr: o,
      startExternalMigration: a,
      editorSurfaces: l,
      billingStatus: c,
      onSelectAgent: u,
      expandSubagentPreviewToChat: d,
      openSubagentsInChatDirectly: h,
      projectSelectorOpen: p,
      runningSessionCloudSetupPill: f
    } = t;
  let g;
  e[0] !== d || e[1] !== u || e[2] !== h || e[3] !== p || e[4] !== f ? (g = {
    selectAgent: u,
    expandSubagentPreviewToChat: d,
    openSubagentsInChatDirectly: h,
    projectSelectorOpen: p,
    runningSessionCloudSetupCta: f
  }, e[0] = d, e[1] = u, e[2] = h, e[3] = p, e[4] = f, e[5] = g) : g = e[5];
  let _;
  return e[6] !== i || e[7] !== c || e[8] !== l || e[9] !== o || e[10] !== s || e[11] !== n || e[12] !== r || e[13] !== a || e[14] !== g ? (_ = {
    hostKind: "panel",
    panelWorkspace: n,
    layout: "panel",
    allAgentHeaders: i,
    recentProjects: r,
    openGlassSettings: s,
    hasOpenNonDraftPr: o,
    startExternalMigration: a,
    editorSurfaces: l,
    billingStatus: c,
    panelSurfaceState: g
  }, e[6] = i, e[7] = c, e[8] = l, e[9] = o, e[10] = s, e[11] = n, e[12] = r, e[13] = a, e[14] = g, e[15] = _) : _ = e[15], _;
}
function Tax(t) {
  const e = J$n(6),
    {
      openModal: n,
      analyticsService: i,
      glassWorkspacesService: r,
      setPendingWorkspaceId: s,
      setProjectSelectorOpen: o
    } = t;
  let a;
  return e[0] !== i || e[1] !== r || e[2] !== n || e[3] !== s || e[4] !== o ? (a = l => {
    n("configure-ssh-workspace", {
      initialRemoteAuthority: l,
      onWorkspaceSelected: c => {
        Tye(i, c.workspaceIdentifier, "glass_agent_panel_ssh"), r.addProject(c), s(c.workspaceIdentifier), o(!1);
      }
    });
  }, e[0] = i, e[1] = r, e[2] = n, e[3] = s, e[4] = o, e[5] = a) : a = e[5], u$(a);
}
function Eax(t) {
  const e = J$n(4),
    {
      setPendingWorkspaceId: n,
      isSharedEmptyStateDraft: i,
      onPendingPaletteTargetConsumed: r
    } = t;
  let s;
  return e[0] !== i || e[1] !== r || e[2] !== n ? (s = () => {
    n(void 0), i || r?.();
  }, e[0] = i, e[1] = r, e[2] = n, e[3] = s) : s = e[3], u$(s);
}
function Iax(t) {
  const e = J$n(9),
    {
      pendingOutputChannel: n,
      panelViewMode: i,
      activeEmptyStateDraftWorkspaceId: r,
      activeEmptyStateDraftTabPersistenceService: s,
      agentWorkspaceId: o,
      tabPersistenceService: a,
      onPendingOutputChannelConsumed: l
    } = t;
  let c, u;
  e[0] !== s || e[1] !== r || e[2] !== o || e[3] !== l || e[4] !== i || e[5] !== n || e[6] !== a ? (c = () => {
    if (!n) return;
    const d = n.workspaceIdentifier.id;
    if (i === "empty-state") {
      if (r !== d || !s) return;
      s.showOutputTab(n.outputChannelId), l?.();
      return;
    }
    i === "agent" && (!o || o !== d || a && (a.showOutputTab(n.outputChannelId), l?.()));
  }, u = [n, i, r, s, o, a, l], e[0] = s, e[1] = r, e[2] = o, e[3] = l, e[4] = i, e[5] = n, e[6] = a, e[7] = c, e[8] = u) : (c = e[7], u = e[8]), Aon(c, u);
}