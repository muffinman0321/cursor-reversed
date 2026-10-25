function R8w(t) {
  return t === WCt.EXTERNAL_BROWSER ? "externalBrowser" : "inApp";
}
function P8w(t) {
  return t === "externalBrowser" ? WCt.EXTERNAL_BROWSER : WCt.IN_APP;
}
function M8w(t) {
  const e = zNv(4);
  let n;
  e[0] !== t ? (n = () => t.isAuthenticated(), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t ? (r = s => (t.addLoginChangedListener(s), () => t.removeLoginChangedListener(s)), e[2] = t, e[3] = r) : r = e[3], VNv(r, i, i);
}
function D8w(t) {
  const e = zNv(4);
  let n;
  e[0] !== t ? (n = () => t.getTeamId() !== void 0, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t ? (r = s => {
    const o = new Pt();
    return o.add(t.onDidChangeTeamIds(s)), t.addLoginChangedListener(s), o.add(On(() => t.removeLoginChangedListener(s))), () => o.dispose();
  }, e[2] = t, e[3] = r) : r = e[3], VNv(r, i, i);
}
function N8w() {
  const t = Qe(fb),
    e = Qe(Ql),
    n = Qe(ts),
    i = Qe(Ec),
    r = M8w(n),
    s = D8w(n),
    o = _l("open_github_pr_links_in_review_cursor"),
    [a, l] = RDs(0),
    [c, u] = RDs({
      version: -1,
      snapshot: null,
      failed: !1
    }),
    [d, h] = RDs(!1),
    [p, f] = RDs(null),
    g = ADs(() => {
      DVg(), l(k => k + 1);
    }, []);
  prc(() => {
    const k = new Pt();
    k.add(t.onDidChange(g)), k.add(n.onDidChangeTeamIds(g));
    const w = T => {
      T && g();
    };
    return n.addLoginChangedListener(w), k.add(On(() => n.removeLoginChangedListener(w))), () => k.dispose();
  }, [t, n, g]), prc(() => {
    if (!r) return;
    const k = i.onDidChangeFocus(w => {
      w && g();
    });
    return () => k.dispose();
  }, [g, i, r]), prc(() => {
    if (!r) return;
    let k = !1;
    return (async () => {
      try {
        const T = await (await e.backgroundComposerClient()).getBackgroundComposerUserSettings({});
        if (k) return;
        u({
          version: a,
          snapshot: {
            destination: x8w(T.prReviewOpenDestination),
            surface: R8w(T.prReviewOpenSurface)
          },
          failed: !1
        });
      } catch {
        if (k) return;
        u({
          version: a,
          snapshot: null,
          failed: !0
        });
      }
    })(), () => {
      k = !0;
    };
  }, [e, a, r]);
  const _ = ADs(async k => {
      h(!0), f(null);
      try {
        await e.updateBackgroundComposerUserSettings(k), g();
      } catch (w) {
        f(w instanceof Error ? w.message : "Failed to save");
      } finally {
        h(!1);
      }
    }, [e, g]),
    b = ADs(k => {
      const w = A8w(l8w(k));
      _({
        prReviewOpenDestination: w
      }).then(() => {
        ZV0(w);
      });
    }, [_]),
    y = ADs(k => {
      _({
        prReviewOpenSurface: P8w(k)
      });
    }, [_]),
    S = r && c.version !== a;
  return {
    presentation: a8w({
      signedIn: r,
      hasTeam: s,
      canOpenOriginReview: o
    }),
    hasTeam: s,
    canOpenOriginReview: o,
    destination: c.snapshot?.destination ?? null,
    surface: c.snapshot?.surface ?? "inApp",
    controlsDisabled: d || S || c.failed,
    saveError: p,
    selectDestination: b,
    selectSurface: y
  };
}
var L8w = L({
  "use-pull-request-preferences.react.js"() {
    "use strict";

    E(), Mu(), Ve(), jNv(), Ime(), jc(), Jy(), Rs(), bd(), pN(), Nc();
  }
});
import { c as O8w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as HBe, jsxs as KNv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function F8w() {
  const t = O8w(83),
    e = N8w(),
    n = C8w(),
    {
      canOpenOriginReview: i,
      controlsDisabled: r,
      destination: s,
      hasTeam: o,
      presentation: a,
      saveError: l,
      selectDestination: c,
      selectSurface: u,
      surface: d
    } = e;
  let h;
  t[0] !== a.destinationItems ? (h = a.destinationItems.map(U8w), t[0] = a.destinationItems, t[1] = h) : h = t[1];
  const p = h;
  let f;
  t[2] !== n.presentation.options ? (f = n.presentation.options.map(B8w), t[2] = n.presentation.options, t[3] = f) : f = t[3];
  const g = f;
  if (!a.showSection) return null;
  let _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W;
  if (t[4] !== i || t[5] !== r || t[6] !== n || t[7] !== g || t[8] !== s || t[9] !== p || t[10] !== o || t[11] !== a.providerDescription || t[12] !== c) {
    const ie = {
      hasTeam: o,
      canOpenGithubPrLinksInReviewCursor: i
    };
    let re;
    t[31] !== n ? (re = oe => {
      oe !== null && n.selectPreference(oe);
    }, t[31] = n, t[32] = re) : re = t[32];
    let se;
    t[33] !== n.display.disabled || t[34] !== n.display.dropdownId || t[35] !== n.display.label || t[36] !== g || t[37] !== re ? (se = HBe(F1, {
      "aria-label": qYa,
      disabled: n.display.disabled,
      onValueChange: re,
      options: g,
      placeholder: n.display.label,
      placement: "bottom-end",
      value: n.display.dropdownId
    }), t[33] = n.display.disabled, t[34] = n.display.dropdownId, t[35] = n.display.label, t[36] = g, t[37] = re, t[38] = se) : se = t[38], k = se, S = Cg, P = "Pull Requests", y = Ys.Root, I = "Pull Requests", A = "pull-request-preferences", b = Ys.Entry, W = a.providerDescription, w = "Review Provider", T = XNv, _ = F1, M = "Review Provider", N = r, t[39] !== c ? (O = oe => {
      oe !== null && c(oe);
    }, t[39] = c, t[40] = O) : O = t[40], U = p, j = c8w(s, ie), $ = "bottom-end", H = u8w(s, ie), t[4] = i, t[5] = r, t[6] = n, t[7] = g, t[8] = s, t[9] = p, t[10] = o, t[11] = a.providerDescription, t[12] = c, t[13] = _, t[14] = b, t[15] = y, t[16] = S, t[17] = k, t[18] = w, t[19] = T, t[20] = I, t[21] = A, t[22] = P, t[23] = M, t[24] = N, t[25] = O, t[26] = U, t[27] = j, t[28] = $, t[29] = H, t[30] = W;
  } else _ = t[13], b = t[14], y = t[15], S = t[16], k = t[17], w = t[18], T = t[19], I = t[20], A = t[21], P = t[22], M = t[23], N = t[24], O = t[25], U = t[26], j = t[27], $ = t[28], H = t[29], W = t[30];
  let z;
  t[41] !== _ || t[42] !== M || t[43] !== N || t[44] !== O || t[45] !== U || t[46] !== j || t[47] !== $ || t[48] !== H ? (z = HBe(_, {
    "aria-label": M,
    disabled: N,
    onValueChange: O,
    options: U,
    placeholder: j,
    placement: $,
    value: H
  }), t[41] = _, t[42] = M, t[43] = N, t[44] = O, t[45] = U, t[46] = j, t[47] = $, t[48] = H, t[49] = z) : z = t[49];
  let K;
  t[50] !== b || t[51] !== w || t[52] !== T || t[53] !== z || t[54] !== W ? (K = HBe(b, {
    description: W,
    label: w,
    searchAliases: T,
    children: z
  }), t[50] = b, t[51] = w, t[52] = T, t[53] = z, t[54] = W, t[55] = K) : K = t[55];
  let G;
  t[56] !== n.display.lockedReason || t[57] !== n.presentation.description || t[58] !== n.presentation.showRow || t[59] !== k ? (G = n.presentation.showRow ? HBe(Ys.Entry, {
    description: n.presentation.description,
    label: qYa,
    searchAliases: ZNv,
    children: n.display.lockedReason === "dogfood-origin" ? HBe(Cs, {
      content: HBe(to, {
        title: yWm
      }),
      placement: "top",
      children: HBe("span", {
        className: "glass-3nfvp2",
        children: k
      })
    }) : k
  }) : null, t[56] = n.display.lockedReason, t[57] = n.presentation.description, t[58] = n.presentation.showRow, t[59] = k, t[60] = G) : G = t[60];
  let Y;
  t[61] !== r || t[62] !== a.showPrLinkDestination || t[63] !== u || t[64] !== d ? (Y = a.showPrLinkDestination ? HBe(Ys.Entry, {
    description: UNv,
    label: "PR Link Destination",
    searchAliases: QNv,
    children: HBe(F1, {
      "aria-label": "PR Link Destination",
      disabled: r,
      onValueChange: ie => {
        ie !== null && u(ie);
      },
      options: YNv,
      placement: "bottom-end",
      value: d
    })
  }) : null, t[61] = r, t[62] = a.showPrLinkDestination, t[63] = u, t[64] = d, t[65] = Y) : Y = t[65];
  let Q;
  t[66] !== y || t[67] !== I || t[68] !== A || t[69] !== K || t[70] !== G || t[71] !== Y ? (Q = KNv(y, {
    accessibleLabel: I,
    id: A,
    children: [K, G, Y]
  }), t[66] = y, t[67] = I, t[68] = A, t[69] = K, t[70] = G, t[71] = Y, t[72] = Q) : Q = t[72];
  let X;
  t[73] !== l ? (X = l !== null ? HBe("p", {
    className: "glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey glass-17t3aaf",
    children: l
  }) : null, t[73] = l, t[74] = X) : X = t[74];
  let ee;
  t[75] !== n.saveError ? (ee = n.saveError !== null ? HBe("p", {
    className: "glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey glass-17t3aaf",
    children: n.saveError
  }) : null, t[75] = n.saveError, t[76] = ee) : ee = t[76];
  let te;
  return t[77] !== S || t[78] !== P || t[79] !== Q || t[80] !== X || t[81] !== ee ? (te = KNv(S, {
    title: P,
    children: [Q, X, ee]
  }), t[77] = S, t[78] = P, t[79] = Q, t[80] = X, t[81] = ee, t[82] = te) : te = t[82], te;
}
function B8w(t) {
  return {
    value: t.id,
    label: t.label
  };
}
function U8w(t) {
  return {
    value: t.id,
    label: t.label
  };
}
var YNv,
  XNv,
  QNv,
  ZNv,
  j8w = L({
    "pull-request-preferences-section.react.js"() {
      "use strict";

      E(), Rt(), jNv(), $Nv(), I8w(), L8w(), YNv = [{
        value: "inApp",
        label: "Inside Cursor"
      }, {
        value: "externalBrowser",
        label: "Default Browser"
      }], XNv = ["pull request", "pr", "github", "graphite", "origin", "cursor review", "review provider", "pr preferences", "team default"], QNv = ["pull request", "pr", "pr link destination", "open in browser", "default browser", "inside cursor"], ZNv = ["pull request", "pr", "creation provider", "github", "origin", "team default", "forge"];
    }
  });
import { c as $8w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as H8w, useSyncExternalStore as W8w } from "./react-runtime/react/esm-index-production.js";
function wL(t) {
  return {
    subscribe: (e, n) => {
      const i = t(e);
      return i ? [i.onChange(n)] : [];
    },
    read: e => t(e)?.value
  };
}
function G8w(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (!Object.is(t[n], e[n])) return !1;
  return !0;
}
function q8w(t, e, n) {
  if (e.length !== n.length || e.length !== t.length) return !1;
  for (let i = 0; i < t.length; i += 1) if (!(t[i].isEqual ?? Object.is)(e[i], n[i])) return !1;
  return !0;
}
function z8w(t, e) {
  const n = new Map(),
    i = new Set();
  let r = !0,
    s = 0;
  const o = l => e.map(c => c.read(l)),
    a = l => {
      const c = o(l),
        u = n.get(l);
      return u !== void 0 && q8w(e, u, c) ? !1 : (n.set(l, c), !0);
    };
  return {
    subscribe(l) {
      r = !0;
      const c = [];
      for (const u of t) {
        const d = () => {
          i.add(u), l();
        };
        for (const h of e) c.push(...h.subscribe(u, d));
      }
      return () => {
        for (const u of c) u.dispose();
      };
    },
    getSnapshot() {
      let l = !1;
      if (r) {
        r = !1;
        for (const c of t) l = a(c) || l;
      } else for (const c of i) l = a(c) || l;
      return i.clear(), (l || s === 0) && (s = ++mrc), s;
    },
    getServerSnapshot() {
      let l = !1;
      for (const c of t) l = a(c) || l;
      return (l || s === 0) && (s = ++mrc), s;
    }
  };
}
function V8w(t) {
  const [e, n] = H8w(t);
  return G8w(e, t) ? e : (n(t), t);
}
function R9i(t, e) {
  const n = $8w(3),
    i = V8w(t);
  let r;
  n[0] !== e || n[1] !== i ? (r = z8w(i, e), n[0] = e, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  return W8w(s.subscribe, s.getSnapshot, s.getServerSnapshot);
}
function P9i(t) {
  return R9i(t, JNv);
}
var JNv,
  mrc,
  frc = L({
    "use-header-fields-token.react.js"() {
      "use strict";

      E(), JNv = [wL(t => t.isArchived)], mrc = 0;
    }
  });
import { c as K8w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as eLv } from "./react-runtime/react/esm-index-production.js";
function grc(t) {
  const e = K8w(2),
    [n, i] = eLv(t),
    [r, s] = eLv(t);
  r !== t && (s(t), i(t));
  let o;
  return e[0] !== n ? (o = {
    value: n,
    setValue: i
  }, e[0] = n, e[1] = o) : o = e[1], o;
}
var tLv = L({
  "use-synced-number-field-value.react.js"() {
    "use strict";

    E();
  }
});
import { c as Y8w } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vrc(t) {
  const e = Y8w(11),
    n = cN(),
    i = t?.nowMs ?? n;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = r9g(), e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = fws(), e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = fws("auto"), e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = f => s9g(gws(f), s), e[3] = u) : u = e[3];
  let d, h;
  e[4] !== i ? (d = f => j50(gws(f), i), h = f => W50(gws(f), i, a, c), e[4] = i, e[5] = d, e[6] = h) : (d = e[5], h = e[6]);
  let p;
  return e[7] !== i || e[8] !== d || e[9] !== h ? (p = {
    nowMs: i,
    formatAbsolute: u,
    formatCompactRelative: d,
    formatCalendarRelative: h
  }, e[7] = i, e[8] = d, e[9] = h, e[10] = p) : p = e[10], p;
}
var _rc = L({
  "use-timestamp-formatter.react.js"() {
    "use strict";

    E(), JFl(), MP();
  }
});
import { c as brc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as nLv, useEffect as X8w, useMemo as iLv, useRef as Q8w, useState as yrc, createElement as Z8w } from "./react-runtime/react/esm-index-production.js";
import { jsx as n6, jsxs as Sen, Fragment as J8w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eUw({
  agentRepositoryService: t,
  openLinkedAgent: e
} = {}) {
  const n = Qe(JB),
    i = Qe(no),
    r = Qe(Ni),
    s = Qe(yd).userHome({
      preferLocal: !0
    }).fsPath,
    [o, a] = VX(M0r, M9i),
    [l, c] = VX(D0r, D9i),
    u = grc(o),
    d = grc(l),
    [h, p] = yrc([]),
    [f, g] = yrc(!0),
    [_, b] = yrc(() => new Set()),
    y = Q8w(new Map()),
    S = t?.agents ?? uLv,
    k = zu(S),
    w = P9i(k),
    T = zl(S, N => {
      const O = y.current,
        U = new Set(),
        j = new Map(),
        $ = (H, W) => {
          const z = o9(W),
            K = j.get(z);
          if (!K) {
            j.set(z, [H]);
            return;
          }
          K.some(G => G.composerId === H.composerId) || K.push(H);
        };
      for (const H of N.value) {
        if (H.source === "draft" || H.isArchived.value) continue;
        const W = rUw(O, H);
        U.add(W.composerId);
        const z = H.environment.value;
        Kl(z) && z.uri.scheme === "file" && $(W, z.uri.fsPath);
        const K = H.location?.value;
        K?.type === "worktree" && $(W, K.worktreePath);
        const G = H.locationHistory?.value;
        if (G) for (const Y of G) Y.location.type === "worktree" && $(W, Y.location.worktreePath);
      }
      for (const H of O.keys()) U.has(H) || O.delete(H);
      for (const H of j.values()) H.sort((W, z) => z.recencyScore - W.recencyScore);
      return j;
    }),
    I = nLv(N => {
      e?.(N);
    }, [e]);
  X8w(() => {
    let N = !1;
    const O = async () => {
      try {
        const W = await n.listCursorManagedWorktrees();
        if (N) return;
        p(W), g(!1);
      } catch (W) {
        N || (r.warn("[WorktreesConfig] listCursorManagedWorktrees failed", W), p([]), g(!1));
      }
    };
    O();
    const U = n.onDidCreateWorktree(() => {
        O();
      }),
      j = n.onDidRemoveWorktree(() => {
        O();
      }),
      $ = n.onDidUpdateWorktreeMetadata(() => {
        O();
      }),
      H = i.onDidChangeComposerWorktree(() => {
        O();
      });
    return () => {
      N = !0, U.dispose(), j.dispose(), $.dispose(), H.dispose();
    };
  }, [i, r, n]);
  const A = nLv(async N => {
      b(O => {
        const U = new Set(O);
        return U.add(N), U;
      });
      try {
        await n.deleteCursorManagedWorktree(N);
      } catch (O) {
        r.warn("[WorktreesConfig] deleteCursorManagedWorktree failed", N, O);
      } finally {
        b(O => {
          const U = new Set(O);
          return U.delete(N), U;
        });
      }
    }, [r, n]),
    P = iLv(() => tUw(h), [h]),
    M = iLv(() => {
      if (h.length !== 0) return `${h.length} worktree${h.length === 1 ? "" : "s"}`;
    }, [h.length]);
  return Sen(J8w, {
    children: [n6(Cg, {
      description: "Cursor periodically removes old worktrees to free disk space. Tune how aggressively cleanup runs.",
      title: "Worktree Cleanup",
      children: Sen(Ys.Root, {
        accessibleLabel: "Worktree Cleanup",
        id: Wds,
        children: [n6(Ys.Entry, {
          description: "Maximum number of Cursor-managed worktrees to retain across all workspaces. Older worktrees are removed first.",
          label: "Max Worktrees",
          searchAliases: ["max", "worktree", "count", "limit", "retention"],
          children: n6(AKr, {
            "aria-label": "Maximum worktree count",
            max: sLv,
            min: rLv,
            onResetValue: u.value === M9i ? void 0 : () => {
              u.setValue(M9i), a(M9i);
            },
            onValueChange: N => {
              N !== null && u.setValue(N);
            },
            onValueCommitted: N => {
              N !== null && a(N);
            },
            step: oLv,
            value: u.value
          })
        }), n6(Ys.Entry, {
          description: "Maximum total size in GB across all Cursor-managed worktrees. Set to 0 to disable the size limit.",
          label: "Max Total Size (GB)",
          searchAliases: ["size", "disk", "storage", "gb", "gigabytes", "limit"],
          children: n6(AKr, {
            "aria-label": "Maximum total worktree size in gigabytes",
            max: lLv,
            min: aLv,
            onResetValue: d.value === D9i ? void 0 : () => {
              d.setValue(D9i), c(D9i);
            },
            onValueChange: N => {
              N !== null && d.setValue(N);
            },
            onValueCommitted: N => {
              N !== null && c(N);
            },
            step: cLv,
            value: d.value
          })
        })]
      })
    }), n6(Cg, {
      bodyBackground: "none",
      bodyClassName: "glass-1t8xvyj glass-usxwy5",
      description: M,
      title: "Cursor-Managed Worktrees",
      children: f ? n6("p", {
        className: "glass-4b2ntj glass-1wm8ruf glass-spwq11 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1t8xvyj glass-1yxiud8 glass-usxwy5 glass-yab65l",
        children: "Loading\u2026"
      }) : h.length === 0 ? n6("p", {
        className: "glass-4b2ntj glass-1wm8ruf glass-spwq11 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1t8xvyj glass-1yxiud8 glass-usxwy5 glass-yab65l glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2b8uid",
        children: "No Cursor-managed worktrees on this machine."
      }) : n6("div", {
        "aria-label": "Cursor-managed worktrees grouped by source repository",
        className: "glass-78zum5 glass-dt5ytf glass-1jlwbde",
        children: P.map(N => n6(nUw, {
          group: N,
          isRemoving: _,
          linkedAgentsByWorktreePath: T,
          onOpenAgent: I,
          onRemove: A,
          userHomePath: s
        }, N.key))
      })
    })]
  });
}
function tUw(t) {
  const e = new Map();
  for (const n of t) {
    const i = n.sourceRepoRootPath ?? MDs;
    let r = e.get(i);
    r || (r = {
      sourceRepoRootPath: n.sourceRepoRootPath,
      worktrees: []
    }, e.set(i, r)), r.worktrees.push(n);
  }
  for (const n of e.values()) n.worktrees.sort((i, r) => PDs(r) - PDs(i));
  return [...e.entries()].map(([n, i]) => ({
    key: n,
    ...i
  })).sort((n, i) => {
    if (n.key === MDs) return 1;
    if (i.key === MDs) return -1;
    const r = n.worktrees.length > 0 ? PDs(n.worktrees[0]) : 0;
    return (i.worktrees.length > 0 ? PDs(i.worktrees[0]) : 0) - r;
  });
}
function PDs(t) {
  return t.lastAccessedAt ?? t.createdAt;
}
function nUw(t) {
  const e = brc(24),
    {
      group: n,
      isRemoving: i,
      linkedAgentsByWorktreePath: r,
      onOpenAgent: s,
      onRemove: o,
      userHomePath: a
    } = t;
  let l;
  e[0] !== n.sourceRepoRootPath || e[1] !== a ? (l = n.sourceRepoRootPath ? tbe(n.sourceRepoRootPath, a) : "Source repository unknown", e[0] = n.sourceRepoRootPath, e[1] = a, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== c ? (u = n6("h4", {
    className: "glass-19aaqeu glass-mpsg8l glass-1wm8ruf glass-1yl5bsf glass-spwq11 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-b3r6kr glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-lyipyv glass-uxw1ft",
    title: c,
    children: c
  }), e[3] = c, e[4] = u) : u = e[4];
  let d;
  if (e[5] !== n.worktrees || e[6] !== i || e[7] !== r || e[8] !== s || e[9] !== o || e[10] !== a) {
    let f;
    e[12] !== i || e[13] !== r || e[14] !== s || e[15] !== o || e[16] !== a ? (f = (g, _) => Z8w("li", {
      ...{
        0: {
          className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l"
        },
        1: {
          className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-178xt8z glass-13fuv20 glass-1aeic0j"
        }
      }[(_ > 0) << 0],
      key: g.path
    }, n6(sUw, {
      agents: r.get(o9(g.path)) ?? dLv,
      isRemoving: i.has(g.path),
      onOpenAgent: s,
      onRemove: o,
      userHomePath: a,
      worktree: g
    })), e[12] = i, e[13] = r, e[14] = s, e[15] = o, e[16] = a, e[17] = f) : f = e[17], d = n.worktrees.map(f), e[5] = n.worktrees, e[6] = i, e[7] = r, e[8] = s, e[9] = o, e[10] = a, e[11] = d;
  } else d = e[11];
  let h;
  e[18] !== d ? (h = n6("ul", {
    className: "glass-1ciwos8 glass-1m7fhj7 glass-78zum5 glass-dt5ytf glass-3ct3a4 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-7giv3 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l",
    children: d
  }), e[18] = d, e[19] = h) : h = e[19];
  let p;
  return e[20] !== c || e[21] !== u || e[22] !== h ? (p = Sen("section", {
    "aria-label": c,
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [u, h]
  }), e[20] = c, e[21] = u, e[22] = h, e[23] = p) : p = e[23], p;
}
function iUw(t) {
  const e = t.name.value?.trim();
  return {
    composerId: t.id,
    name: e && e.length > 0 ? e : "Untitled agent",
    recencyScore: t.lastUpdatedAt.value ?? t.createdAt ?? 0
  };
}
function rUw(t, e) {
  const n = iUw(e),
    i = t.get(n.composerId);
  return i && i.name === n.name && i.recencyScore === n.recencyScore ? i : (t.set(n.composerId, n), n);
}
function sUw(t) {
  const e = brc(41),
    {
      agents: n,
      worktree: i,
      isRemoving: r,
      onOpenAgent: s,
      onRemove: o,
      userHomePath: a
    } = t,
    l = i.lastAccessedAt ?? i.createdAt,
    c = vrc();
  let u;
  e[0] !== l || e[1] !== c ? (u = c.formatCompactRelative(l) ?? "unknown", e[0] = l, e[1] = c, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== c || e[4] !== i.createdAt ? (h = c.formatAbsolute(i.createdAt), e[3] = c, e[4] = i.createdAt, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== c || e[7] !== i.createdAt || e[8] !== i.lastAccessedAt ? (f = c.formatAbsolute(i.lastAccessedAt !== void 0 && i.lastAccessedAt !== i.createdAt ? i.lastAccessedAt : void 0), e[6] = c, e[7] = i.createdAt, e[8] = i.lastAccessedAt, e[9] = f) : f = e[9];
  const g = f,
    _ = `Delete worktree at ${i.path}`;
  let b;
  e[10] !== a || e[11] !== i.path ? (b = tbe(i.path, a), e[10] = a, e[11] = i.path, e[12] = b) : b = e[12];
  const y = b;
  let S;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (S = n6("div", {
    "aria-hidden": !0,
    className: "glass-78zum5 glass-1c4vz4f glass-2lah0s glass-1cb4aou glass-6s0dn4 glass-l56j7k glass-1pwdyn5 glass-y4cfbf glass-4b2ntj",
    children: n6($t, {
      color: "tertiary",
      name: "fork",
      size: "sm"
    })
  }), e[13] = S) : S = e[13];
  let k;
  e[14] !== y ? (k = n6("span", {
    className: "glass-19aaqeu glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-mpsg8l glass-1wm8ruf glass-spwq11 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
    title: y,
    children: y
  }), e[14] = y, e[15] = k) : k = e[15];
  let w;
  e[16] !== g || e[17] !== p ? (w = g ? n6(to, {
    subtitle: p ? `Created ${p}` : "Created timestamp unavailable",
    title: `Last accessed ${g}`
  }) : n6(to, {
    title: p ? `Created ${p}` : "Timestamp unavailable"
  }), e[16] = g, e[17] = p, e[18] = w) : w = e[18];
  let T;
  e[19] !== d ? (T = Sen("span", {
    className: "glass-1e4uaio glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-y5h43f glass-ss6m8b glass-19ji09o",
    children: ["(", d, ")"]
  }), e[19] = d, e[20] = T) : T = e[20];
  let I;
  e[21] !== w || e[22] !== T ? (I = n6(Cs, {
    content: w,
    placement: "top",
    children: T
  }), e[21] = w, e[22] = T, e[23] = I) : I = e[23];
  let A;
  e[24] !== o || e[25] !== i.path ? (A = () => {
    o(i.path);
  }, e[24] = o, e[25] = i.path, e[26] = A) : A = e[26];
  let P;
  e[27] !== _ || e[28] !== r || e[29] !== A ? (P = n6("div", {
    className: "glass-78zum5 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-6s0dn4",
    children: n6(co, {
      "aria-label": _,
      disabled: r,
      icon: "trash",
      onClick: A,
      size: "sm"
    })
  }), e[27] = _, e[28] = r, e[29] = A, e[30] = P) : P = e[30];
  let M;
  e[31] !== P || e[32] !== k || e[33] !== I ? (M = Sen("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli",
    children: [S, k, I, P]
  }), e[31] = P, e[32] = k, e[33] = I, e[34] = M) : M = e[34];
  let N;
  e[35] !== n || e[36] !== s ? (N = n6("div", {
    className: "glass-1e4uaio glass-y5h43f glass-19ji09o glass-euugli glass-v0g687",
    children: n6(oUw, {
      agents: n,
      onOpenAgent: s
    })
  }), e[35] = n, e[36] = s, e[37] = N) : N = e[37];
  let O;
  return e[38] !== M || e[39] !== N ? (O = Sen("div", {
    className: "glass-jbqb8w glass-19d5j6c glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli glass-oyc9vk glass-1jkygx glass-2lprc glass-1o7kk3e glass-15406qy glass-gdialr glass-6ekqhr",
    children: [M, N]
  }), e[38] = M, e[39] = N, e[40] = O) : O = e[40], O;
}
function oUw(t) {
  const e = brc(9),
    {
      agents: n,
      onOpenAgent: i
    } = t;
  if (n.length === 0) {
    let a;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = n6("span", {
      className: "glass-1e4uaio glass-1wm8ruf glass-spwq11",
      children: "No linked agents"
    }), e[0] = a) : a = e[0], a;
  }
  let r;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = n6("span", {
    className: "glass-1e4uaio glass-1c4vz4f glass-2lah0s glass-dl72j9",
    children: "Agents:"
  }), e[1] = r) : r = e[1];
  let s;
  if (e[2] !== n || e[3] !== i) {
    let a;
    e[5] !== i ? (a = l => n6("li", {
      className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l",
      children: n6("button", {
        className: "glass-jbqb8w glass-18o3ruo glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-19aaqeu glass-7gh5u8 glass-vvdyaj glass-1ypdohk glass-1rg5ohu glass-jb2p0i glass-1qlqyl8 glass-1xh6y1q glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-15bjb6t glass-193iq5w glass-i5y0ii glass-b3r6kr glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dpxx8g glass-1sur9pj glass-1f2jko9 glass-lyipyv glass-uxw1ft",
        onClick: () => {
          i(l.composerId);
        },
        title: `Open ${l.name}`,
        type: "button",
        children: l.name
      })
    }, l.composerId), e[5] = i, e[6] = a) : a = e[6], s = n.map(a), e[2] = n, e[3] = i, e[4] = s;
  } else s = e[4];
  let o;
  return e[7] !== s ? (o = Sen("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1cy8zhl glass-1wm8ruf glass-137clkk glass-spwq11 glass-euugli",
    children: [r, n6("ul", {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-dt5ytf glass-137clkk glass-3ct3a4 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l",
      children: s
    })]
  }), e[7] = s, e[8] = o) : o = e[8], o;
}
var M9i,
  D9i,
  rLv,
  sLv,
  oLv,
  aLv,
  lLv,
  cLv,
  MDs,
  uLv,
  dLv,
  aUw = L({
    "worktrees-config.react.js"() {
      "use strict";

      E(), Rt(), ba(), jx(), UO(), Hl(), FO(), zOn(), frc(), tLv(), $De(), aut(), Nc(), p5(), _rc(), Xi(), sh(), wr(), M9i = 25, D9i = 50, rLv = 1, sLv = 500, oLv = 1, aLv = 0, lLv = 1e3, cLv = 1, MDs = "__unknown_source__", uLv = {
        value: [],
        onChange: () => ({
          dispose() {}
        })
      }, dLv = [];
    }
  });
import { c as N9i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as lUw, useEffect as cUw, useRef as hLv, useSyncExternalStore as uUw } from "./react-runtime/react/esm-index-production.js";
import { jsx as TU, jsxs as Src } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dUw() {
  const t = N9i(4),
    e = Qe(fb);
  let n;
  t[0] !== e ? (n = () => e.isAttributionDisabledByAdmin(), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e ? (r = s => {
    const o = e.onDidChange(s);
    return () => o.dispose();
  }, t[2] = e, t[3] = r) : r = t[3], uUw(r, i, i);
}
function pLv() {
  const t = N9i(2),
    e = Qe(Zr);
  let n;
  return t[0] !== e ? (n = (i, r, s) => {
    e.trackEvent("ide_settings.setting_changed", {
      settingId: i,
      section: r,
      value: String(s)
    });
  }, t[0] = e, t[1] = n) : n = t[1], n;
}
function mLv(t) {
  const e = N9i(13);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const {
      agentRepositoryService: i,
      openLinkedAgent: r
    } = n,
    o = Qe(cs).isGlass === !0;
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = TU(F8w, {}), e[2] = a) : a = e[2];
  let l;
  e[3] !== o ? (l = TU(hUw, {
    isGlass: o
  }), e[3] = o, e[4] = l) : l = e[4];
  let c, u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = TU(pUw, {}), u = TU(mUw, {}), e[5] = c, e[6] = u) : (c = e[5], u = e[6]);
  let d;
  e[7] !== i || e[8] !== r ? (d = TU(eUw, {
    agentRepositoryService: i,
    openLinkedAgent: r
  }), e[7] = i, e[8] = r, e[9] = d) : d = e[9];
  let h;
  return e[10] !== l || e[11] !== d ? (h = Src(rK, {
    title: "Source Control",
    children: [a, l, c, u, d]
  }), e[10] = l, e[11] = d, e[12] = h) : h = e[12], h;
}
function hUw(t) {
  const e = N9i(19),
    {
      isGlass: n
    } = t,
    [i, r] = Kye("autoRunBugbotOnCommit"),
    [s, o] = Kye("bugbotIncludeSubmodules"),
    [a, l] = Kye("bugbotIncludeUntrackedFiles"),
    [c, u] = Kye("bugbotDeepReviewDefault");
  if (n) return null;
  let d;
  e[0] !== i || e[1] !== r ? (d = TU(Ys.Entry, {
    description: "Automatically review your changes for issues after each commit",
    label: "Start Agent Review on Commit",
    children: TU(Tv, {
      checked: i,
      onCheckedChange: r
    })
  }), e[0] = i, e[1] = r, e[2] = d) : d = e[2];
  let h;
  e[3] !== s || e[4] !== o ? (h = TU(Ys.Entry, {
    description: "Include changes from Git submodules in the review",
    label: "Include Submodules in Agent Review",
    children: TU(Tv, {
      checked: s,
      onCheckedChange: o
    })
  }), e[3] = s, e[4] = o, e[5] = h) : h = e[5];
  let p;
  e[6] !== a || e[7] !== l ? (p = TU(Ys.Entry, {
    description: "Include untracked files (new files not yet added to Git) in the review",
    label: "Include Untracked Files in Agent Review",
    children: TU(Tv, {
      checked: a,
      onCheckedChange: l
    })
  }), e[6] = a, e[7] = l, e[8] = p) : p = e[8];
  let f;
  e[9] !== u ? (f = y => {
    y !== null && u(y === "deep");
  }, e[9] = u, e[10] = f) : f = e[10];
  const g = c ? "deep" : "quick";
  let _;
  e[11] !== f || e[12] !== g ? (_ = TU(Ys.Entry, {
    description: "Choose between quick or more thorough, higher-cost analysis",
    label: "Default Approach",
    children: TU(F1, {
      "aria-label": "Default Approach",
      onValueChange: f,
      options: fLv,
      placement: "bottom-end",
      value: g
    })
  }), e[11] = f, e[12] = g, e[13] = _) : _ = e[13];
  let b;
  return e[14] !== d || e[15] !== h || e[16] !== p || e[17] !== _ ? (b = TU(Cg, {
    title: "Agent Review",
    children: Src(Ys.Root, {
      accessibleLabel: "Agent Review",
      id: Hds,
      children: [d, h, p, _]
    })
  }), e[14] = d, e[15] = h, e[16] = p, e[17] = _, e[18] = b) : b = e[18], b;
}
function pUw() {
  const t = N9i(23),
    e = dUw(),
    n = pLv(),
    [i, r] = Kye("attributeCommitsToAgent"),
    [s, o] = Kye("attributePRsToAgent"),
    a = e ? " (controlled by admin)" : "",
    l = `Mark Agent commits as 'Made with Cursor'${a}`,
    c = e ? !1 : i;
  let u;
  t[0] !== r || t[1] !== n ? (u = S => {
    r(S), n("attribute_commits_to_agent", "attribution", S);
  }, t[0] = r, t[1] = n, t[2] = u) : u = t[2];
  let d;
  t[3] !== e || t[4] !== c || t[5] !== u ? (d = TU(Tv, {
    checked: c,
    disabled: e,
    onCheckedChange: u
  }), t[3] = e, t[4] = c, t[5] = u, t[6] = d) : d = t[6];
  let h;
  t[7] !== l || t[8] !== d ? (h = TU(Ys.Entry, {
    description: l,
    label: "Commit Attribution",
    children: d
  }), t[7] = l, t[8] = d, t[9] = h) : h = t[9];
  const p = `Mark pull requests as made with Cursor${a}`,
    f = e ? !1 : s;
  let g;
  t[10] !== o || t[11] !== n ? (g = S => {
    o(S), n("attribute_prs_to_agent", "attribution", S);
  }, t[10] = o, t[11] = n, t[12] = g) : g = t[12];
  let _;
  t[13] !== e || t[14] !== f || t[15] !== g ? (_ = TU(Tv, {
    checked: f,
    disabled: e,
    onCheckedChange: g
  }), t[13] = e, t[14] = f, t[15] = g, t[16] = _) : _ = t[16];
  let b;
  t[17] !== p || t[18] !== _ ? (b = TU(Ys.Entry, {
    description: p,
    label: "PR Attribution",
    children: _
  }), t[17] = p, t[18] = _, t[19] = b) : b = t[19];
  let y;
  return t[20] !== h || t[21] !== b ? (y = TU(Cg, {
    title: "Attribution",
    children: Src(Ys.Root, {
      accessibleLabel: "Attribution",
      children: [h, b]
    })
  }), t[20] = h, t[21] = b, t[22] = y) : y = t[22], y;
}
function mUw() {
  const t = Qe(Ql),
    e = pLv(),
    [n, i] = Kye("agentBranchPrefix"),
    r = hLv(n === ""),
    s = hLv(!1);
  cUw(() => {
    if (!r.current) return;
    let a = !1;
    return (async () => {
      try {
        const u = (await (await t.backgroundComposerClient()).getBackgroundComposerUserSettings({})).branchPrefix ?? "";
        if (a || s.current || u.trim() === "") return;
        i(u);
      } catch {}
    })(), () => {
      a = !0;
    };
  }, [t, i]);
  const o = lUw(a => {
    const l = a.trim();
    s.current = !0, i(l), (async () => {
      try {
        await t.updateBackgroundComposerUserSettings({
          branchPrefix: l
        });
      } catch {}
    })(), e("branch_prefix", "git", l || "cursor/");
  }, [t, i, e]);
  return TU(Cg, {
    title: "Branches",
    children: TU(Ys.Root, {
      accessibleLabel: "Branches",
      children: TU(Ys.Entry, {
        description: "Prefix for new branches created by Agent (e.g., cursor/, username/)",
        label: "Branch Prefix",
        children: TU(Yye, {
          ariaLabel: "Branch Prefix",
          onCommit: o,
          persistedValue: n,
          placeholder: "cursor/"
        })
      })
    })
  });
}
var fLv,
  gLv = L({
    "git-and-pull-requests-config.react.js"() {
      "use strict";

      E(), Rt(), UO(), Ss(), jc(), Jy(), kDs(), qye(), j8w(), ven(), aUw(), Nc(), ao(), fLv = [{
        value: "quick",
        label: "Quick"
      }, {
        value: "deep",
        label: "Deep"
      }];
    }
  });
import { c as fUw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as gUw } from "./react-runtime/react/esm-index-production.js";
import { jsx as krc, jsxs as vLv } from "./react-runtime/react/esm-jsx-runtime-production.js";