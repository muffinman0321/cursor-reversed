function vBk() {
  const e = fBk(23),
    t = qi(Xs),
    n = j7n(),
    i = x_p() !== void 0,
    r = cTp(),
    s = r.enabled && !r.isPending && !r.isError && r.data !== void 0,
    o = r.data?.canConfigure === !0,
    a = pZt(jzd, o && s);
  let c;
  e[0] !== t ? (c = {
    mutationFn: async A => {
      const {
          preference: M,
          authId: D
        } = A,
        L = await t.dashboardClient();
      return t.getCurrentAuthId() !== D ? {
        wrote: !1
      } : (await L.updateUserRepoSourcePreference(new Sco({
        preference: pub(M)
      })), {
        wrote: !0
      });
    },
    onMutate: async A => {
      const {
        preference: M,
        authId: D
      } = A;
      if (t.getCurrentAuthId() !== D) return {
        previous: []
      };
      const L = sTp(D);
      if (await Pst.cancelQueries(L), t.getCurrentAuthId() !== D) return {
        previous: []
      };
      const O = Pst.getQueriesData(L);
      return Pst.setQueriesData(L, F => aTp(F, M)), {
        previous: O
      };
    },
    onError: bBk,
    onSuccess: _Bk
  }, e[0] = t, e[1] = c) : c = e[1];
  const l = WN(c, Pst),
    {
      error: u,
      isPending: h,
      mutate: p
    } = l,
    g = h || r.isPending || r.data === void 0;
  let f;
  e[2] !== n || e[3] !== g || e[4] !== a || e[5] !== p ? (f = A => {
    a || g || p({
      preference: bGv(A),
      authId: n
    });
  }, e[2] = n, e[3] = g, e[4] = a, e[5] = p, e[6] = f) : f = e[6];
  const v = f,
    b = r.data?.userPreference ?? null;
  let y;
  e[7] !== o || e[8] !== i || e[9] !== s ? (y = mBk({
    canConfigure: o,
    queryReady: s,
    hasTeam: i
  }), e[7] = o, e[8] = i, e[9] = s, e[10] = y) : y = e[10];
  let w;
  e[11] !== g || e[12] !== a || e[13] !== i || e[14] !== b ? (w = gBk(b, {
    hasTeam: i,
    forcedOrigin: a,
    controlsDisabled: g
  }), e[11] = g, e[12] = a, e[13] = i, e[14] = b, e[15] = w) : w = e[15];
  let E;
  e[16] !== u ? (E = u === null || $2(u) ? null : u instanceof Error ? u.message : "Failed to save", e[16] = u, e[17] = E) : E = e[17];
  let x;
  return e[18] !== v || e[19] !== y || e[20] !== w || e[21] !== E ? (x = {
    presentation: y,
    display: w,
    saveError: E,
    selectPreference: v
  }, e[18] = v, e[19] = y, e[20] = w, e[21] = E, e[22] = x) : x = e[22], x;
}
function _Bk(e, t, n) {
  const {
    preference: i,
    authId: r
  } = t;
  if (!e.wrote) {
    n !== void 0 && C6m(n.previous);
    return;
  }
  Pst.setQueriesData(sTp(r), s => aTp(s, i));
}
function bBk(e, t, n) {
  $2(e) || n === void 0 || C6m(n.previous);
}
I(), $u(), we();
import { c as T6m } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as cRr, useEffect as QLa, useState as lRr, useSyncExternalStore as E6m } from "./react-runtime/react/esm-index-production.js";
eh(), I1(), wo(), Ul(), uP(), Ec();
function yBk(e) {
  switch (SAt(e)) {
    case zD.REVIEW_CURSOR:
      return "reviewCursor";
    case zD.GRAPHITE:
      return "graphite";
    case zD.GITHUB:
      return "github";
    default:
      return null;
  }
}
function SBk(e) {
  switch (e) {
    case "reviewCursor":
      return zD.REVIEW_CURSOR;
    case "graphite":
      return zD.GRAPHITE;
    case "github":
      return zD.GITHUB;
    default:
      return zD.UNSPECIFIED;
  }
}
function kBk(e) {
  return e === Rtt.EXTERNAL_BROWSER ? "externalBrowser" : "inApp";
}
function wBk(e) {
  return e === "externalBrowser" ? Rtt.EXTERNAL_BROWSER : Rtt.IN_APP;
}
function CBk(e) {
  const t = T6m(4);
  let n;
  t[0] !== e ? (n = () => e.isAuthenticated(), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e ? (r = s => (e.addLoginChangedListener(s), () => e.removeLoginChangedListener(s)), t[2] = e, t[3] = r) : r = t[3], E6m(r, i, i);
}
function TBk(e) {
  const t = T6m(4);
  let n;
  t[0] !== e ? (n = () => e.getTeamId() !== void 0, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e ? (r = s => {
    const o = new We();
    return o.add(e.onDidChangeTeamIds(s)), e.addLoginChangedListener(s), o.add(en(() => e.removeLoginChangedListener(s))), () => o.dispose();
  }, t[2] = e, t[3] = r) : r = t[3], E6m(r, i, i);
}
function EBk() {
  const e = qi(kw),
    t = qi(ju),
    n = qi(Xs),
    i = qi(ec),
    r = CBk(n),
    s = TBk(n),
    o = ST("open_github_pr_links_in_review_cursor"),
    [a, c] = lRr(0),
    [l, u] = lRr({
      version: -1,
      snapshot: null,
      failed: !1
    }),
    [h, p] = lRr(!1),
    [g, f] = lRr(null),
    v = cRr(() => {
      Xtm(), c(x => x + 1);
    }, []);
  QLa(() => {
    const x = new We();
    x.add(e.onDidChange(v)), x.add(n.onDidChangeTeamIds(v));
    const A = M => {
      M && v();
    };
    return n.addLoginChangedListener(A), x.add(en(() => n.removeLoginChangedListener(A))), () => x.dispose();
  }, [e, n, v]), QLa(() => {
    if (!r) return;
    const x = i.onDidChangeFocus(A => {
      A && v();
    });
    return () => x.dispose();
  }, [v, i, r]), QLa(() => {
    if (!r) return;
    let x = !1;
    return (async () => {
      try {
        const M = await (await t.backgroundComposerClient()).getBackgroundComposerUserSettings({});
        if (x) return;
        u({
          version: a,
          snapshot: {
            destination: yBk(M.prReviewOpenDestination),
            surface: kBk(M.prReviewOpenSurface)
          },
          failed: !1
        });
      } catch {
        if (x) return;
        u({
          version: a,
          snapshot: null,
          failed: !0
        });
      }
    })(), () => {
      x = !0;
    };
  }, [t, a, r]);
  const b = cRr(async x => {
      p(!0), f(null);
      try {
        await t.updateBackgroundComposerUserSettings(x), v();
      } catch (A) {
        f(A instanceof Error ? A.message : "Failed to save");
      } finally {
        p(!1);
      }
    }, [t, v]),
    y = cRr(x => {
      const A = SBk(dBk(x));
      b({
        prReviewOpenDestination: A
      }).then(() => {
        iZy(A);
      });
    }, [b]),
    w = cRr(x => {
      b({
        prReviewOpenSurface: wBk(x)
      });
    }, [b]),
    E = r && l.version !== a;
  return {
    presentation: uBk({
      signedIn: r,
      hasTeam: s,
      canOpenOriginReview: o
    }),
    hasTeam: s,
    canOpenOriginReview: o,
    destination: l.snapshot?.destination ?? null,
    surface: l.snapshot?.surface ?? "inApp",
    controlsDisabled: h || E || l.failed,
    saveError: g,
    selectDestination: y,
    selectSurface: w
  };
}
import { jsx as Pxe, jsxs as I6m } from "./react-runtime/react/esm-jsx-runtime-production.js";
var IBk = [{
    value: "inApp",
    label: "Inside Cursor"
  }, {
    value: "externalBrowser",
    label: "Default Browser"
  }],
  xBk = ["pull request", "pr", "github", "graphite", "origin", "cursor review", "review provider", "pr preferences", "team default"],
  ABk = ["pull request", "pr", "pr link destination", "open in browser", "default browser", "inside cursor"],
  RBk = ["pull request", "pr", "creation provider", "github", "origin", "team default", "forge"];
function MBk() {
  const e = aBk(83),
    t = EBk(),
    n = vBk(),
    {
      canOpenOriginReview: i,
      controlsDisabled: r,
      destination: s,
      hasTeam: o,
      presentation: a,
      saveError: c,
      selectDestination: l,
      selectSurface: u,
      surface: h
    } = t;
  let p;
  e[0] !== a.destinationItems ? (p = a.destinationItems.map(PBk), e[0] = a.destinationItems, e[1] = p) : p = e[1];
  const g = p;
  let f;
  e[2] !== n.presentation.options ? (f = n.presentation.options.map(DBk), e[2] = n.presentation.options, e[3] = f) : f = e[3];
  const v = f;
  if (!a.showSection) return null;
  let b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y;
  if (e[4] !== i || e[5] !== r || e[6] !== n || e[7] !== v || e[8] !== s || e[9] !== g || e[10] !== o || e[11] !== a.providerDescription || e[12] !== l) {
    const ce = {
      hasTeam: o,
      canOpenGithubPrLinksInReviewCursor: i
    };
    let le;
    e[31] !== n ? (le = de => {
      de !== null && n.selectPreference(de);
    }, e[31] = n, e[32] = le) : le = e[32];
    let ue;
    e[33] !== n.display.disabled || e[34] !== n.display.dropdownId || e[35] !== n.display.label || e[36] !== v || e[37] !== le ? (ue = Pxe(_1, {
      "aria-label": gpo,
      disabled: n.display.disabled,
      onValueChange: le,
      options: v,
      placeholder: n.display.label,
      placement: "bottom-end",
      value: n.display.dropdownId
    }), e[33] = n.display.disabled, e[34] = n.display.dropdownId, e[35] = n.display.label, e[36] = v, e[37] = le, e[38] = ue) : ue = e[38], x = ue, E = Vv, O = "Pull Requests", w = to.Root, D = "Pull Requests", L = "pull-request-preferences", y = to.Entry, Y = a.providerDescription, A = "Review Provider", M = xBk, b = _1, F = "Review Provider", H = r, e[39] !== l ? (B = de => {
      de !== null && l(de);
    }, e[39] = l, e[40] = B) : B = e[40], G = g, j = hBk(s, ce), q = "bottom-end", z = pBk(s, ce), e[4] = i, e[5] = r, e[6] = n, e[7] = v, e[8] = s, e[9] = g, e[10] = o, e[11] = a.providerDescription, e[12] = l, e[13] = b, e[14] = y, e[15] = w, e[16] = E, e[17] = x, e[18] = A, e[19] = M, e[20] = D, e[21] = L, e[22] = O, e[23] = F, e[24] = H, e[25] = B, e[26] = G, e[27] = j, e[28] = q, e[29] = z, e[30] = Y;
  } else b = e[13], y = e[14], w = e[15], E = e[16], x = e[17], A = e[18], M = e[19], D = e[20], L = e[21], O = e[22], F = e[23], H = e[24], B = e[25], G = e[26], j = e[27], q = e[28], z = e[29], Y = e[30];
  let Z;
  e[41] !== b || e[42] !== F || e[43] !== H || e[44] !== B || e[45] !== G || e[46] !== j || e[47] !== q || e[48] !== z ? (Z = Pxe(b, {
    "aria-label": F,
    disabled: H,
    onValueChange: B,
    options: G,
    placeholder: j,
    placement: q,
    value: z
  }), e[41] = b, e[42] = F, e[43] = H, e[44] = B, e[45] = G, e[46] = j, e[47] = q, e[48] = z, e[49] = Z) : Z = e[49];
  let X;
  e[50] !== y || e[51] !== A || e[52] !== M || e[53] !== Z || e[54] !== Y ? (X = Pxe(y, {
    description: Y,
    label: A,
    searchAliases: M,
    children: Z
  }), e[50] = y, e[51] = A, e[52] = M, e[53] = Z, e[54] = Y, e[55] = X) : X = e[55];
  let K;
  e[56] !== n.display.lockedReason || e[57] !== n.presentation.description || e[58] !== n.presentation.showRow || e[59] !== x ? (K = n.presentation.showRow ? Pxe(to.Entry, {
    description: n.presentation.description,
    label: gpo,
    searchAliases: RBk,
    children: n.display.lockedReason === "dogfood-origin" ? Pxe(Zh, {
      content: Pxe(cy, {
        title: Gzd
      }),
      placement: "top",
      children: Pxe("span", {
        className: "glass-3nfvp2",
        children: x
      })
    }) : x
  }) : null, e[56] = n.display.lockedReason, e[57] = n.presentation.description, e[58] = n.presentation.showRow, e[59] = x, e[60] = K) : K = e[60];
  let Q;
  e[61] !== r || e[62] !== a.showPrLinkDestination || e[63] !== u || e[64] !== h ? (Q = a.showPrLinkDestination ? Pxe(to.Entry, {
    description: cBk,
    label: "PR Link Destination",
    searchAliases: ABk,
    children: Pxe(_1, {
      "aria-label": "PR Link Destination",
      disabled: r,
      onValueChange: ce => {
        ce !== null && u(ce);
      },
      options: IBk,
      placement: "bottom-end",
      value: h
    })
  }) : null, e[61] = r, e[62] = a.showPrLinkDestination, e[63] = u, e[64] = h, e[65] = Q) : Q = e[65];
  let te;
  e[66] !== w || e[67] !== D || e[68] !== L || e[69] !== X || e[70] !== K || e[71] !== Q ? (te = I6m(w, {
    accessibleLabel: D,
    id: L,
    children: [X, K, Q]
  }), e[66] = w, e[67] = D, e[68] = L, e[69] = X, e[70] = K, e[71] = Q, e[72] = te) : te = e[72];
  let ee;
  e[73] !== c ? (ee = c !== null ? Pxe("p", {
    className: "glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey glass-17t3aaf",
    children: c
  }) : null, e[73] = c, e[74] = ee) : ee = e[74];
  let ne;
  e[75] !== n.saveError ? (ne = n.saveError !== null ? Pxe("p", {
    className: "glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey glass-17t3aaf",
    children: n.saveError
  }) : null, e[75] = n.saveError, e[76] = ne) : ne = e[76];
  let oe;
  return e[77] !== E || e[78] !== O || e[79] !== te || e[80] !== ee || e[81] !== ne ? (oe = I6m(E, {
    title: O,
    children: [te, ee, ne]
  }), e[77] = E, e[78] = O, e[79] = te, e[80] = ee, e[81] = ne, e[82] = oe) : oe = e[82], oe;
}
function DBk(e) {
  return {
    value: e.id,
    label: e.label
  };
}
function PBk(e) {
  return {
    value: e.id,
    label: e.label
  };
}
I(), mi(), xo(), aT(), V2(), rl(), pH();
import { c as JLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as x6m, useEffect as LBk, useMemo as A6m, useRef as NBk, useState as eNa, createElement as OBk } from "./react-runtime/react/esm-index-production.js";
I();
import { c as FBk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as BBk, useSyncExternalStore as UBk } from "./react-runtime/react/esm-index-production.js";
function $Bk(e) {
  return {
    subscribe: (t, n) => {
      const i = e(t);
      return i ? [i.onChange(n)] : [];
    },
    read: t => e(t)?.value
  };
}
var HBk = [$Bk(e => e.isArchived)];
function WBk(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!Object.is(e[n], t[n])) return !1;
  return !0;
}
function GBk(e, t, n) {
  if (t.length !== n.length || t.length !== e.length) return !1;
  for (let i = 0; i < e.length; i += 1) if (!(e[i].isEqual ?? Object.is)(t[i], n[i])) return !1;
  return !0;
}
var R6m = 0;
function jBk(e, t) {
  const n = new Map(),
    i = new Set();
  let r = !0,
    s = 0;
  const o = c => t.map(l => l.read(c)),
    a = c => {
      const l = o(c),
        u = n.get(c);
      return u !== void 0 && GBk(t, u, l) ? !1 : (n.set(c, l), !0);
    };
  return {
    subscribe(c) {
      r = !0;
      const l = [];
      for (const u of e) {
        const h = () => {
          i.add(u), c();
        };
        for (const p of t) l.push(...p.subscribe(u, h));
      }
      return () => {
        for (const u of l) u.dispose();
      };
    },
    getSnapshot() {
      let c = !1;
      if (r) {
        r = !1;
        for (const l of e) c = a(l) || c;
      } else for (const l of i) c = a(l) || c;
      return i.clear(), (c || s === 0) && (s = ++R6m), s;
    },
    getServerSnapshot() {
      let c = !1;
      for (const l of e) c = a(l) || c;
      return (c || s === 0) && (s = ++R6m), s;
    }
  };
}
function VBk(e) {
  const [t, n] = BBk(e);
  return WBk(t, e) ? t : (n(e), e);
}
function qBk(e, t) {
  const n = FBk(3),
    i = VBk(e);
  let r;
  n[0] !== t || n[1] !== i ? (r = jBk(i, t), n[0] = t, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  return UBk(s.subscribe, s.getSnapshot, s.getServerSnapshot);
}
function zBk(e) {
  return qBk(e, HBk);
}
I();
import { c as KBk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as M6m } from "./react-runtime/react/esm-index-production.js";
function D6m(e) {
  const t = KBk(2),
    [n, i] = M6m(e),
    [r, s] = M6m(e);
  r !== e && (s(e), i(e));
  let o;
  return t[0] !== n ? (o = {
    value: n,
    setValue: i
  }, t[0] = n, t[1] = o) : o = t[1], o;
}
Ec(), I();
import { c as YBk } from "./react-runtime/react/esm-compiler-runtime-production.js";
Mrt();
function XBk(e) {
  const t = YBk(11),
    n = _lr(),
    i = e?.nowMs ?? n;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = KZp(), t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = JSr(), t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = JSr("auto"), t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = f => YZp(Hsa(f), s), t[3] = u) : u = t[3];
  let h, p;
  t[4] !== i ? (h = f => ZUy(Hsa(f), i), p = f => e8y(Hsa(f), i, a, l), t[4] = i, t[5] = h, t[6] = p) : (h = t[5], p = t[6]);
  let g;
  return t[7] !== i || t[8] !== h || t[9] !== p ? (g = {
    nowMs: i,
    formatAbsolute: u,
    formatCompactRelative: h,
    formatCalendarRelative: p
  }, t[7] = i, t[8] = h, t[9] = p, t[10] = g) : g = t[10], g;
}
Xn(), Tu(), di();
import { jsx as yP, jsxs as aDt, Fragment as ZBk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uRr = 25,
  dRr = 50,
  QBk = 1,
  JBk = 500,
  e5k = 1,
  t5k = 0,
  n5k = 1e3,
  i5k = 1,
  tNa = "__unknown_source__",
  r5k = {
    value: [],
    onChange: () => ({
      dispose() {}
    })
  };
function s5k({
  agentRepositoryService: e,
  openLinkedAgent: t
} = {}) {
  const n = qi(Xoe),
    i = qi(Qs),
    r = qi(Gn),
    s = qi(ql).userHome({
      preferLocal: !0
    }).fsPath,
    [o, a] = zH(SSi, uRr),
    [c, l] = zH(kSi, dRr),
    u = D6m(o),
    h = D6m(c),
    [p, g] = eNa([]),
    [f, v] = eNa(!0),
    [b, y] = eNa(() => new Set()),
    w = NBk(new Map()),
    E = e?.agents ?? r5k,
    x = rVn(E),
    A = zBk(x),
    M = FH(E, H => {
      const B = w.current,
        G = new Set(),
        j = new Map(),
        q = (z, Y) => {
          const Z = Qz(Y),
            X = j.get(Z);
          if (!X) {
            j.set(Z, [z]);
            return;
          }
          X.some(K => K.composerId === z.composerId) || X.push(z);
        };
      for (const z of H.value) {
        if (z.source === "draft" || z.isArchived.value) continue;
        const Y = u5k(B, z);
        G.add(Y.composerId);
        const Z = z.environment.value;
        hp(Z) && Z.uri.scheme === "file" && q(Y, Z.uri.fsPath);
        const X = z.location?.value;
        X?.type === "worktree" && q(Y, X.worktreePath);
        const K = z.locationHistory?.value;
        if (K) for (const Q of K) Q.location.type === "worktree" && q(Y, Q.location.worktreePath);
      }
      for (const z of B.keys()) G.has(z) || B.delete(z);
      for (const z of j.values()) z.sort((Y, Z) => Z.recencyScore - Y.recencyScore);
      return j;
    }),
    D = x6m(H => {
      t?.(H);
    }, [t]);
  LBk(() => {
    let H = !1;
    const B = async () => {
      try {
        const Y = await n.listCursorManagedWorktrees();
        if (H) return;
        g(Y), v(!1);
      } catch (Y) {
        H || (r.warn("[WorktreesConfig] listCursorManagedWorktrees failed", Y), g([]), v(!1));
      }
    };
    B();
    const G = n.onDidCreateWorktree(() => {
        B();
      }),
      j = n.onDidRemoveWorktree(() => {
        B();
      }),
      q = n.onDidUpdateWorktreeMetadata(() => {
        B();
      }),
      z = i.onDidChangeComposerWorktree(() => {
        B();
      });
    return () => {
      H = !0, G.dispose(), j.dispose(), q.dispose(), z.dispose();
    };
  }, [i, r, n]);
  const L = x6m(async H => {
      y(B => {
        const G = new Set(B);
        return G.add(H), G;
      });
      try {
        await n.deleteCursorManagedWorktree(H);
      } catch (B) {
        r.warn("[WorktreesConfig] deleteCursorManagedWorktree failed", H, B);
      } finally {
        y(B => {
          const G = new Set(B);
          return G.delete(H), G;
        });
      }
    }, [r, n]),
    O = A6m(() => o5k(p), [p]),
    F = A6m(() => {
      if (p.length !== 0) return `${p.length} worktree${p.length === 1 ? "" : "s"}`;
    }, [p.length]);
  return aDt(ZBk, {
    children: [yP(Vv, {
      description: "Cursor periodically removes old worktrees to free disk space. Tune how aggressively cleanup runs.",
      title: "Worktree Cleanup",
      children: aDt(to.Root, {
        accessibleLabel: "Worktree Cleanup",
        id: QDo,
        children: [yP(to.Entry, {
          description: "Maximum number of Cursor-managed worktrees to retain across all workspaces. Older worktrees are removed first.",
          label: "Max Worktrees",
          searchAliases: ["max", "worktree", "count", "limit", "retention"],
          children: yP(exu, {
            "aria-label": "Maximum worktree count",
            max: JBk,
            min: QBk,
            onResetValue: u.value === uRr ? void 0 : () => {
              u.setValue(uRr), a(uRr);
            },
            onValueChange: H => {
              H !== null && u.setValue(H);
            },
            onValueCommitted: H => {
              H !== null && a(H);
            },
            step: e5k,
            value: u.value
          })
        }), yP(to.Entry, {
          description: "Maximum total size in GB across all Cursor-managed worktrees. Set to 0 to disable the size limit.",
          label: "Max Total Size (GB)",
          searchAliases: ["size", "disk", "storage", "gb", "gigabytes", "limit"],
          children: yP(exu, {
            "aria-label": "Maximum total worktree size in gigabytes",
            max: n5k,
            min: t5k,
            onResetValue: h.value === dRr ? void 0 : () => {
              h.setValue(dRr), l(dRr);
            },
            onValueChange: H => {
              H !== null && h.setValue(H);
            },
            onValueCommitted: H => {
              H !== null && l(H);
            },
            step: i5k,
            value: h.value
          })
        })]
      })
    }), yP(Vv, {
      bodyBackground: "none",
      bodyClassName: "glass-1t8xvyj glass-usxwy5",
      description: F,
      title: "Cursor-Managed Worktrees",
      children: f ? yP("p", {
        className: "glass-4b2ntj glass-1wm8ruf glass-spwq11 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1t8xvyj glass-1yxiud8 glass-usxwy5 glass-yab65l",
        children: "Loading\u2026"
      }) : p.length === 0 ? yP("p", {
        className: "glass-4b2ntj glass-1wm8ruf glass-spwq11 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1t8xvyj glass-1yxiud8 glass-usxwy5 glass-yab65l glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2b8uid",
        children: "No Cursor-managed worktrees on this machine."
      }) : yP("div", {
        "aria-label": "Cursor-managed worktrees grouped by source repository",
        className: "glass-78zum5 glass-dt5ytf glass-1jlwbde",
        children: O.map(H => yP(a5k, {
          group: H,
          isRemoving: b,
          linkedAgentsByWorktreePath: M,
          onOpenAgent: D,
          onRemove: L,
          userHomePath: s
        }, H.key))
      })
    })]
  });
}
function o5k(e) {
  const t = new Map();
  for (const n of e) {
    const i = n.sourceRepoRootPath ?? tNa;
    let r = t.get(i);
    r || (r = {
      sourceRepoRootPath: n.sourceRepoRootPath,
      worktrees: []
    }, t.set(i, r)), r.worktrees.push(n);
  }
  for (const n of t.values()) n.worktrees.sort((i, r) => hRr(r) - hRr(i));
  return [...t.entries()].map(([n, i]) => ({
    key: n,
    ...i
  })).sort((n, i) => {
    if (n.key === tNa) return 1;
    if (i.key === tNa) return -1;
    const r = n.worktrees.length > 0 ? hRr(n.worktrees[0]) : 0;
    return (i.worktrees.length > 0 ? hRr(i.worktrees[0]) : 0) - r;
  });
}
function hRr(e) {
  return e.lastAccessedAt ?? e.createdAt;
}
function a5k(e) {
  const t = JLa(24),
    {
      group: n,
      isRemoving: i,
      linkedAgentsByWorktreePath: r,
      onOpenAgent: s,
      onRemove: o,
      userHomePath: a
    } = e;
  let c;
  t[0] !== n.sourceRepoRootPath || t[1] !== a ? (c = n.sourceRepoRootPath ? Let(n.sourceRepoRootPath, a) : "Source repository unknown", t[0] = n.sourceRepoRootPath, t[1] = a, t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] !== l ? (u = yP("h4", {
    className: "glass-19aaqeu glass-mpsg8l glass-1wm8ruf glass-1yl5bsf glass-spwq11 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-b3r6kr glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-lyipyv glass-uxw1ft",
    title: l,
    children: l
  }), t[3] = l, t[4] = u) : u = t[4];
  let h;
  if (t[5] !== n.worktrees || t[6] !== i || t[7] !== r || t[8] !== s || t[9] !== o || t[10] !== a) {
    let f;
    t[12] !== i || t[13] !== r || t[14] !== s || t[15] !== o || t[16] !== a ? (f = (v, b) => OBk("li", {
      ...{
        0: {
          className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l"
        },
        1: {
          className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-178xt8z glass-13fuv20 glass-1aeic0j"
        }
      }[(b > 0) << 0],
      key: v.path
    }, yP(d5k, {
      agents: r.get(Qz(v.path)) ?? c5k,
      isRemoving: i.has(v.path),
      onOpenAgent: s,
      onRemove: o,
      userHomePath: a,
      worktree: v
    })), t[12] = i, t[13] = r, t[14] = s, t[15] = o, t[16] = a, t[17] = f) : f = t[17], h = n.worktrees.map(f), t[5] = n.worktrees, t[6] = i, t[7] = r, t[8] = s, t[9] = o, t[10] = a, t[11] = h;
  } else h = t[11];
  let p;
  t[18] !== h ? (p = yP("ul", {
    className: "glass-1ciwos8 glass-1m7fhj7 glass-78zum5 glass-dt5ytf glass-3ct3a4 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-7giv3 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l",
    children: h
  }), t[18] = h, t[19] = p) : p = t[19];
  let g;
  return t[20] !== l || t[21] !== u || t[22] !== p ? (g = aDt("section", {
    "aria-label": l,
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [u, p]
  }), t[20] = l, t[21] = u, t[22] = p, t[23] = g) : g = t[23], g;
}
var c5k = [];
function l5k(e) {
  const t = e.name.value?.trim();
  return {
    composerId: e.id,
    name: t && t.length > 0 ? t : "Untitled agent",
    recencyScore: e.lastUpdatedAt.value ?? e.createdAt ?? 0
  };
}
function u5k(e, t) {
  const n = l5k(t),
    i = e.get(n.composerId);
  return i && i.name === n.name && i.recencyScore === n.recencyScore ? i : (e.set(n.composerId, n), n);
}
function d5k(e) {
  const t = JLa(41),
    {
      agents: n,
      worktree: i,
      isRemoving: r,
      onOpenAgent: s,
      onRemove: o,
      userHomePath: a
    } = e,
    c = i.lastAccessedAt ?? i.createdAt,
    l = XBk();
  let u;
  t[0] !== c || t[1] !== l ? (u = l.formatCompactRelative(c) ?? "unknown", t[0] = c, t[1] = l, t[2] = u) : u = t[2];
  const h = u;
  let p;
  t[3] !== l || t[4] !== i.createdAt ? (p = l.formatAbsolute(i.createdAt), t[3] = l, t[4] = i.createdAt, t[5] = p) : p = t[5];
  const g = p;
  let f;
  t[6] !== l || t[7] !== i.createdAt || t[8] !== i.lastAccessedAt ? (f = l.formatAbsolute(i.lastAccessedAt !== void 0 && i.lastAccessedAt !== i.createdAt ? i.lastAccessedAt : void 0), t[6] = l, t[7] = i.createdAt, t[8] = i.lastAccessedAt, t[9] = f) : f = t[9];
  const v = f,
    b = `Delete worktree at ${i.path}`;
  let y;
  t[10] !== a || t[11] !== i.path ? (y = Let(i.path, a), t[10] = a, t[11] = i.path, t[12] = y) : y = t[12];
  const w = y;
  let E;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (E = yP("div", {
    "aria-hidden": !0,
    className: "glass-78zum5 glass-1c4vz4f glass-2lah0s glass-1cb4aou glass-6s0dn4 glass-l56j7k glass-1pwdyn5 glass-y4cfbf glass-4b2ntj",
    children: yP(ki, {
      color: "tertiary",
      name: "fork",
      size: "sm"
    })
  }), t[13] = E) : E = t[13];
  let x;
  t[14] !== w ? (x = yP("span", {
    className: "glass-19aaqeu glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-mpsg8l glass-1wm8ruf glass-spwq11 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
    title: w,
    children: w
  }), t[14] = w, t[15] = x) : x = t[15];
  let A;
  t[16] !== v || t[17] !== g ? (A = v ? yP(cy, {
    subtitle: g ? `Created ${g}` : "Created timestamp unavailable",
    title: `Last accessed ${v}`
  }) : yP(cy, {
    title: g ? `Created ${g}` : "Timestamp unavailable"
  }), t[16] = v, t[17] = g, t[18] = A) : A = t[18];
  let M;
  t[19] !== h ? (M = aDt("span", {
    className: "glass-1e4uaio glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-y5h43f glass-ss6m8b glass-19ji09o",
    children: ["(", h, ")"]
  }), t[19] = h, t[20] = M) : M = t[20];
  let D;
  t[21] !== A || t[22] !== M ? (D = yP(Zh, {
    content: A,
    placement: "top",
    children: M
  }), t[21] = A, t[22] = M, t[23] = D) : D = t[23];
  let L;
  t[24] !== o || t[25] !== i.path ? (L = () => {
    o(i.path);
  }, t[24] = o, t[25] = i.path, t[26] = L) : L = t[26];
  let O;
  t[27] !== b || t[28] !== r || t[29] !== L ? (O = yP("div", {
    className: "glass-78zum5 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-6s0dn4",
    children: yP(rp, {
      "aria-label": b,
      disabled: r,
      icon: "trash",
      onClick: L,
      size: "sm"
    })
  }), t[27] = b, t[28] = r, t[29] = L, t[30] = O) : O = t[30];
  let F;
  t[31] !== O || t[32] !== x || t[33] !== D ? (F = aDt("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli",
    children: [E, x, D, O]
  }), t[31] = O, t[32] = x, t[33] = D, t[34] = F) : F = t[34];
  let H;
  t[35] !== n || t[36] !== s ? (H = yP("div", {
    className: "glass-1e4uaio glass-y5h43f glass-19ji09o glass-euugli glass-v0g687",
    children: yP(h5k, {
      agents: n,
      onOpenAgent: s
    })
  }), t[35] = n, t[36] = s, t[37] = H) : H = t[37];
  let B;
  return t[38] !== F || t[39] !== H ? (B = aDt("div", {
    className: "glass-jbqb8w glass-19d5j6c glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli glass-oyc9vk glass-1jkygx glass-2lprc glass-1o7kk3e glass-15406qy glass-gdialr glass-6ekqhr",
    children: [F, H]
  }), t[38] = F, t[39] = H, t[40] = B) : B = t[40], B;
}
function h5k(e) {
  const t = JLa(9),
    {
      agents: n,
      onOpenAgent: i
    } = e;
  if (n.length === 0) {
    let a;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = yP("span", {
      className: "glass-1e4uaio glass-1wm8ruf glass-spwq11",
      children: "No linked agents"
    }), t[0] = a) : a = t[0], a;
  }
  let r;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (r = yP("span", {
    className: "glass-1e4uaio glass-1c4vz4f glass-2lah0s glass-dl72j9",
    children: "Agents:"
  }), t[1] = r) : r = t[1];
  let s;
  if (t[2] !== n || t[3] !== i) {
    let a;
    t[5] !== i ? (a = c => yP("li", {
      className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l",
      children: yP("button", {
        className: "glass-jbqb8w glass-18o3ruo glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-19aaqeu glass-7gh5u8 glass-vvdyaj glass-1ypdohk glass-1rg5ohu glass-jb2p0i glass-1qlqyl8 glass-1xh6y1q glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-15bjb6t glass-193iq5w glass-i5y0ii glass-b3r6kr glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dpxx8g glass-1sur9pj glass-1f2jko9 glass-lyipyv glass-uxw1ft",
        onClick: () => {
          i(c.composerId);
        },
        title: `Open ${c.name}`,
        type: "button",
        children: c.name
      })
    }, c.composerId), t[5] = i, t[6] = a) : a = t[6], s = n.map(a), t[2] = n, t[3] = i, t[4] = s;
  } else s = t[4];
  let o;
  return t[7] !== s ? (o = aDt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1cy8zhl glass-1wm8ruf glass-137clkk glass-spwq11 glass-euugli",
    children: [r, yP("ul", {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-dt5ytf glass-137clkk glass-3ct3a4 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l",
      children: s
    })]
  }), t[7] = s, t[8] = o) : o = t[8], o;
}
Ec(), jr();
import { jsx as UB, jsxs as nNa } from "./react-runtime/react/esm-jsx-runtime-production.js";
var p5k = [{
  value: "quick",
  label: "Quick"
}, {
  value: "deep",
  label: "Deep"
}];
function m5k() {
  const e = PJn(4),
    t = qi(kw);
  let n;
  e[0] !== t ? (n = () => t.isAttributionDisabledByAdmin(), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t ? (r = s => {
    const o = t.onDidChange(s);
    return () => o.dispose();
  }, e[2] = t, e[3] = r) : r = e[3], oBk(r, i, i);
}
function P6m() {
  const e = PJn(2),
    t = qi(Yo);
  let n;
  return e[0] !== t ? (n = (i, r, s) => {
    t.trackEvent("ide_settings.setting_changed", {
      settingId: i,
      section: r,
      value: String(s)
    });
  }, e[0] = t, e[1] = n) : n = e[1], n;
}
function g5k(e) {
  const t = PJn(13);
  let n;
  t[0] !== e ? (n = e === void 0 ? {} : e, t[0] = e, t[1] = n) : n = t[1];
  const {
      agentRepositoryService: i,
      openLinkedAgent: r
    } = n,
    o = qi(nr).isGlass === !0;
  let a;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = UB(MBk, {}), t[2] = a) : a = t[2];
  let c;
  t[3] !== o ? (c = UB(f5k, {
    isGlass: o
  }), t[3] = o, t[4] = c) : c = t[4];
  let l, u;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (l = UB(v5k, {}), u = UB(_5k, {}), t[5] = l, t[6] = u) : (l = t[5], u = t[6]);
  let h;
  t[7] !== i || t[8] !== r ? (h = UB(s5k, {
    agentRepositoryService: i,
    openLinkedAgent: r
  }), t[7] = i, t[8] = r, t[9] = h) : h = t[9];
  let p;
  return t[10] !== c || t[11] !== h ? (p = nNa(Cce, {
    title: "Source Control",
    children: [a, c, l, u, h]
  }), t[10] = c, t[11] = h, t[12] = p) : p = t[12], p;
}
function f5k(e) {
  const t = PJn(19),
    {
      isGlass: n
    } = e,
    [i, r] = Ece("autoRunBugbotOnCommit"),
    [s, o] = Ece("bugbotIncludeSubmodules"),
    [a, c] = Ece("bugbotIncludeUntrackedFiles"),
    [l, u] = Ece("bugbotDeepReviewDefault");
  if (n) return null;
  let h;
  t[0] !== i || t[1] !== r ? (h = UB(to.Entry, {
    description: "Automatically review your changes for issues after each commit",
    label: "Start Agent Review on Commit",
    children: UB(hb, {
      checked: i,
      onCheckedChange: r
    })
  }), t[0] = i, t[1] = r, t[2] = h) : h = t[2];
  let p;
  t[3] !== s || t[4] !== o ? (p = UB(to.Entry, {
    description: "Include changes from Git submodules in the review",
    label: "Include Submodules in Agent Review",
    children: UB(hb, {
      checked: s,
      onCheckedChange: o
    })
  }), t[3] = s, t[4] = o, t[5] = p) : p = t[5];
  let g;
  t[6] !== a || t[7] !== c ? (g = UB(to.Entry, {
    description: "Include untracked files (new files not yet added to Git) in the review",
    label: "Include Untracked Files in Agent Review",
    children: UB(hb, {
      checked: a,
      onCheckedChange: c
    })
  }), t[6] = a, t[7] = c, t[8] = g) : g = t[8];
  let f;
  t[9] !== u ? (f = w => {
    w !== null && u(w === "deep");
  }, t[9] = u, t[10] = f) : f = t[10];
  const v = l ? "deep" : "quick";
  let b;
  t[11] !== f || t[12] !== v ? (b = UB(to.Entry, {
    description: "Choose between quick or more thorough, higher-cost analysis",
    label: "Default Approach",
    children: UB(_1, {
      "aria-label": "Default Approach",
      onValueChange: f,
      options: p5k,
      placement: "bottom-end",
      value: v
    })
  }), t[11] = f, t[12] = v, t[13] = b) : b = t[13];
  let y;
  return t[14] !== h || t[15] !== p || t[16] !== g || t[17] !== b ? (y = UB(Vv, {
    title: "Agent Review",
    children: nNa(to.Root, {
      accessibleLabel: "Agent Review",
      id: Zir,
      children: [h, p, g, b]
    })
  }), t[14] = h, t[15] = p, t[16] = g, t[17] = b, t[18] = y) : y = t[18], y;
}
function v5k() {
  const e = PJn(23),
    t = m5k(),
    n = P6m(),
    [i, r] = Ece("attributeCommitsToAgent"),
    [s, o] = Ece("attributePRsToAgent"),
    a = t ? " (controlled by admin)" : "",
    c = `Mark Agent commits as 'Made with Cursor'${a}`,
    l = t ? !1 : i;
  let u;
  e[0] !== r || e[1] !== n ? (u = E => {
    r(E), n("attribute_commits_to_agent", "attribution", E);
  }, e[0] = r, e[1] = n, e[2] = u) : u = e[2];
  let h;
  e[3] !== t || e[4] !== l || e[5] !== u ? (h = UB(hb, {
    checked: l,
    disabled: t,
    onCheckedChange: u
  }), e[3] = t, e[4] = l, e[5] = u, e[6] = h) : h = e[6];
  let p;
  e[7] !== c || e[8] !== h ? (p = UB(to.Entry, {
    description: c,
    label: "Commit Attribution",
    children: h
  }), e[7] = c, e[8] = h, e[9] = p) : p = e[9];
  const g = `Mark pull requests as made with Cursor${a}`,
    f = t ? !1 : s;
  let v;
  e[10] !== o || e[11] !== n ? (v = E => {
    o(E), n("attribute_prs_to_agent", "attribution", E);
  }, e[10] = o, e[11] = n, e[12] = v) : v = e[12];
  let b;
  e[13] !== t || e[14] !== f || e[15] !== v ? (b = UB(hb, {
    checked: f,
    disabled: t,
    onCheckedChange: v
  }), e[13] = t, e[14] = f, e[15] = v, e[16] = b) : b = e[16];
  let y;
  e[17] !== g || e[18] !== b ? (y = UB(to.Entry, {
    description: g,
    label: "PR Attribution",
    children: b
  }), e[17] = g, e[18] = b, e[19] = y) : y = e[19];
  let w;
  return e[20] !== p || e[21] !== y ? (w = UB(Vv, {
    title: "Attribution",
    children: nNa(to.Root, {
      accessibleLabel: "Attribution",
      children: [p, y]
    })
  }), e[20] = p, e[21] = y, e[22] = w) : w = e[22], w;
}