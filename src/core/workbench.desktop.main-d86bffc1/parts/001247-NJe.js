function NJe(e) {
  const t = FCv(42),
    {
      size: n,
      spinSpeed: i,
      color: r
    } = e,
    s = n === void 0 ? 20 : n,
    o = i === void 0 ? "very-fast" : i;
  let a;
  t[0] !== s || t[1] !== o ? (a = BCv(s, o), t[0] = s, t[1] = o, t[2] = a) : a = t[2];
  const c = a,
    l = s * .875,
    u = s * .075;
  let h;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k"
  }, t[3] = h) : h = t[3];
  const p = h,
    g = obu[o];
  let f, v, b, y, w, E, x, A, M, D, L, O;
  if (t[4] !== r || t[5] !== g || t[6] !== c || t[7] !== s || t[8] !== u || t[9] !== l) {
    const B = Pn(f$t.line, g ?? void 0);
    y = p.className;
    const G = `${s}px`,
      j = `${s}px`,
      q = r ?? void 0;
    t[22] !== G || t[23] !== j || t[24] !== q ? (w = {
      ...p.style,
      width: G,
      height: j,
      color: q
    }, t[22] = G, t[23] = j, t[24] = q, t[25] = w) : w = t[25], E = "status", x = "Loading", A = l, M = l, D = `0 0 ${l} ${l}`, L = "none", O = "http://www.w3.org/2000/svg", f = !0, t[26] === Symbol.for("react.memo_cache_sentinel") ? (v = E6s("title", {
      children: "Loading"
    }), t[26] = v) : v = t[26], b = c.map(z => E6s("line", {
      x1: z.x1,
      y1: z.y1,
      x2: z.x2,
      y2: z.y2,
      stroke: "currentColor",
      strokeWidth: u,
      strokeLinecap: "round",
      className: B.className,
      style: {
        ...B.style,
        animationDelay: z.animationDelay,
        opacity: z.opacity
      }
    }, `${z.x1},${z.y1},${z.x2},${z.y2}`)), t[4] = r, t[5] = g, t[6] = c, t[7] = s, t[8] = u, t[9] = l, t[10] = f, t[11] = v, t[12] = b, t[13] = y, t[14] = w, t[15] = E, t[16] = x, t[17] = A, t[18] = M, t[19] = D, t[20] = L, t[21] = O;
  } else f = t[10], v = t[11], b = t[12], y = t[13], w = t[14], E = t[15], x = t[16], A = t[17], M = t[18], D = t[19], L = t[20], O = t[21];
  let F;
  t[27] !== f || t[28] !== v || t[29] !== b || t[30] !== A || t[31] !== M || t[32] !== D || t[33] !== L || t[34] !== O ? (F = OCv("svg", {
    width: A,
    height: M,
    viewBox: D,
    fill: L,
    xmlns: O,
    "aria-hidden": f,
    children: [v, b]
  }), t[27] = f, t[28] = v, t[29] = b, t[30] = A, t[31] = M, t[32] = D, t[33] = L, t[34] = O, t[35] = F) : F = t[35];
  let H;
  return t[36] !== y || t[37] !== w || t[38] !== E || t[39] !== x || t[40] !== F ? (H = E6s("div", {
    className: y,
    style: w,
    role: E,
    "aria-label": x,
    children: F
  }), t[36] = y, t[37] = w, t[38] = E, t[39] = x, t[40] = F, t[41] = H) : H = t[41], H;
}
var f$t,
  obu,
  abu,
  cbu,
  lbu,
  fRn = W({
    "SpinningLoader.js"() {
      "use strict";

      I(), Ac(), f$t = {
        line: {
          kSiTet: "ui-1ptxcow",
          kKVMdj: "ui-1trkvz9",
          k44tkh: "ui-18hd8ej",
          kyAemX: "ui-1esw782",
          ko0y90: "ui-a4qsjk",
          $$css: !0
        },
        lineSlow: {
          k44tkh: "ui-ius3t",
          $$css: !0
        },
        lineFast: {
          k44tkh: "ui-1q3qbx4",
          $$css: !0
        },
        lineVeryFast: {
          k44tkh: "ui-xkxylk",
          $$css: !0
        },
        lineNone: {
          kKVMdj: "ui-1a5igra",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        }
      }, obu = {
        slow: f$t.lineSlow,
        regular: null,
        fast: f$t.lineFast,
        "very-fast": f$t.lineVeryFast,
        none: f$t.lineNone
      }, abu = 8, cbu = 45, lbu = -90;
    }
  });
import { useState as I6s, useRef as ubu, useEffect as UCv } from "./react-runtime/react/esm-index-production.js";
function $Cv(e, t) {
  const [n, i] = I6s(!1),
    [r, s] = I6s(null),
    [o, a] = I6s(null),
    c = ubu(null),
    l = ubu(t);
  return l.current = t, UCv(() => {
    const u = e.trim(),
      h = l.current;
    if (!u || !h) {
      c.current?.abort(), c.current = null, i(!1), s(null), a(null);
      return;
    }
    i(!0), s(null), a(null);
    const p = setTimeout(() => {
      c.current?.abort();
      const g = new AbortController();
      c.current = g;
      const f = l.current;
      f && f(u, g.signal).then(v => {
        g.signal.aborted || (s(v), i(!1));
      }).catch(v => {
        g.signal.aborted || (a(v instanceof Error ? v.message : "Failed to parse repository"), s(null), i(!1));
      });
    }, dbu);
    return () => {
      clearTimeout(p), c.current?.abort(), c.current = null;
    };
  }, [e]), {
    isParsing: n,
    parseResult: r,
    parseError: o
  };
}
var dbu,
  HCv = W({
    "useParseGitHubUrl.js"() {
      "use strict";

      I(), dbu = 500;
    }
  });
import { jsxs as x6s, jsx as Kde } from "./react-runtime/react/esm-jsx-runtime-production.js";
import "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as A6s, useMemo as R6s, useRef as hbu, useEffect as pbu, useCallback as mbu } from "./react-runtime/react/esm-index-production.js";
function WCv({
  availableGlobalPlugins: e,
  isLoadingGlobalPlugins: t,
  existingPluginIds: n,
  onParseGitHubUrl: i,
  onConfirmGlobal: r,
  onConfirmParsed: s,
  onCancel: o,
  open: a
}) {
  const [c, l] = A6s(""),
    [u, h] = A6s(new Set()),
    [p, g] = A6s(new Set()),
    f = CCv(c),
    {
      isParsing: v,
      parseResult: b,
      parseError: y
    } = $Cv(f ? c : "", i),
    w = R6s(() => b ? b.plugins.filter(H => !H.parseError && !n.has(`${b.marketplaceName}/${H.name}`)) : [], [b, n]),
    E = hbu(n);
  E.current = n;
  const x = hbu(null);
  pbu(() => {
    a === !1 && (l(""), h(new Set()), g(new Set()), x.current = null);
  }, [a]), pbu(() => {
    const H = b ? `${b.repositoryUrl}@${b.commitSha}` : null;
    if (H === x.current) return;
    if (x.current = H, !b) {
      g(new Set());
      return;
    }
    const B = E.current;
    g(new Set(b.plugins.filter(G => !G.parseError && !B.has(`${b.marketplaceName}/${G.name}`)).map(G => G.name)));
  }, [b]);
  const A = R6s(() => {
      if (!e) return [];
      const H = e.filter(j => !n.has(j.id)),
        B = c.trim();
      return [...(B ? H.filter(j => {
        const q = B.toLowerCase();
        return (j.displayName || j.name).toLowerCase().includes(q) || (j.description ?? "").toLowerCase().includes(q);
      }) : H)].sort((j, q) => (j.displayName || j.name).localeCompare(q.displayName || q.name));
    }, [e, n, c]),
    M = mbu(H => {
      h(B => {
        const G = new Set(B);
        return G.has(H) ? G.delete(H) : G.add(H), G;
      });
    }, []),
    D = mbu(H => {
      g(B => {
        const G = new Set(B);
        return G.has(H) ? G.delete(H) : G.add(H), G;
      });
    }, []),
    L = R6s(() => w.filter(H => p.has(H.name)), [w, p]),
    O = f ? L.length : u.size,
    F = () => {
      if (f && b) {
        s(L, b);
        return;
      }
      const H = (e ?? []).filter(B => u.has(B.id) && !n.has(B.id));
      r(H);
    };
  return {
    header: Kde(Pi.Input, {
      placeholder: "Search or Paste Link",
      value: c,
      onChange: l,
      type: "search",
      autoFocus: !0
    }),
    footer: x6s("div", {
      className: "ui-78zum5 ui-13a6bvl ui-167g77z ui-1y1aw1k ui-nuq7ks ui-sag5q8 ui-f18ygs",
      children: [Kde(Sr, {
        variant: "ghost",
        size: "lg",
        onClick: o,
        children: "Cancel"
      }), x6s(Sr, {
        variant: "outline",
        size: "lg",
        disabled: O === 0,
        onClick: F,
        children: ["Add ", O, " plugin", O !== 1 ? "s" : ""]
      })]
    }),
    body: f ? GCv({
      isParsing: v,
      parseError: y,
      parseResult: b,
      availableParsedPlugins: w,
      selectedParsedNames: p,
      onToggleParsed: D
    }) : jCv({
      isLoading: !!t,
      availablePlugins: A,
      searchQuery: c,
      selectedGlobalIds: u,
      onToggleGlobal: M
    })
  };
}
function gbu(e, t) {
  return t === void 0 || t.length === 0 ? e : `${e} ${t}`;
}
function GCv({
  isParsing: e,
  parseError: t,
  parseResult: n,
  availableParsedPlugins: i,
  selectedParsedNames: r,
  onToggleParsed: s
}) {
  if (e) {
    const o = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-19aaqeu"
    };
    return Kde("div", {
      className: o.className,
      style: o.style,
      children: Kde(NJe, {
        size: 16
      })
    });
  }
  if (t !== null) {
    const o = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-1jh5svw"
    };
    return Kde("div", {
      className: o.className,
      style: o.style,
      children: t
    });
  }
  if (i.length > 0) {
    const o = {
        className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-1iorvi4 ui-y13l1i ui-jkvuk6 ui-163pfp"
      },
      a = {
        className: "ui-y5h43f ui-1yl5bsf ui-19aaqeu ui-1iorvi4 ui-y13l1i ui-jkvuk6 ui-163pfp"
      };
    return x6s("div", {
      className: o.className,
      style: o.style,
      children: [Kde("p", {
        className: a.className,
        style: a.style,
        children: "Pasted Link"
      }), i.map(c => Kde(Pi.CheckboxItem, {
        "aria-label": gbu(c.displayName || c.name, c.description),
        checked: r.has(c.name),
        description: c.description,
        indicator: "check",
        leading: AG(m$t(c), 28),
        onChange: () => s(c.name),
        children: c.displayName || c.name
      }, c.name))]
    });
  }
  if (n) {
    const o = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-19aaqeu"
    };
    return Kde("div", {
      className: o.className,
      style: o.style,
      children: n.plugins.length > 0 ? "All plugins from this repository have already been added." : "No plugins found in this repository."
    });
  }
  return null;
}
function jCv({
  isLoading: e,
  availablePlugins: t,
  searchQuery: n,
  selectedGlobalIds: i,
  onToggleGlobal: r
}) {
  if (e) {
    const s = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-19aaqeu"
    };
    return Kde("div", {
      className: s.className,
      style: s.style,
      children: Kde(NJe, {
        size: 16
      })
    });
  }
  if (t.length === 0) {
    const s = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-19aaqeu"
    };
    return Kde("div", {
      className: s.className,
      style: s.style,
      children: n ? "No plugins match your search." : "All plugins have been added."
    });
  }
  return Kde("div", {
    className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-1iorvi4 ui-y13l1i ui-jkvuk6 ui-163pfp",
    style: {
      className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-1iorvi4 ui-y13l1i ui-jkvuk6 ui-163pfp"
    }.style,
    children: t.map(s => Kde(Pi.CheckboxItem, {
      "aria-label": gbu(s.displayName || s.name, s.description),
      checked: i.has(s.id),
      description: s.description,
      indicator: "check",
      leading: AG(m$t(s), 28),
      onChange: () => r(s.id),
      children: s.displayName || s.name
    }, s.id))
  });
}
var VCv = W({
  "AddPluginsToMarketplaceMenu.js"() {
    "use strict";

    I(), LJe(), fRn(), HCv(), pw(), $$();
  }
});
import { jsx as vRn, jsxs as M6s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qCv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function v$t(e) {
  const t = qCv(35),
    {
      directoryGroups: n,
      selectedGroupIds: i,
      onToggleGroupId: r,
      onSelectAll: s,
      teamName: o,
      disabled: a
    } = e,
    c = i.length === 0,
    l = n.reduce(zCv, 0);
  let u;
  e: {
    if (c) {
      u = `Everyone in ${o ?? "team"}`;
      break e;
    }
    if (i.length === 1) {
      let M;
      if (t[0] !== n || t[1] !== i[0]) {
        let L;
        t[3] !== i[0] ? (L = O => O.id === i[0], t[3] = i[0], t[4] = L) : L = t[4], M = n.find(L), t[0] = n, t[1] = i[0], t[2] = M;
      } else M = t[2];
      u = M?.name ?? "1 group";
      break e;
    }
    u = `${i.length} groups`;
  }
  const h = u;
  if (n.length === 0) {
    let M;
    return t[5] === Symbol.for("react.memo_cache_sentinel") ? (M = vRn("span", {
      className: "ui-4z9k3i ui-19aaqeu",
      children: "All Members"
    }), t[5] = M) : M = t[5], M;
  }
  let p;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = vRn(ki, {
    name: "chevron-down",
    size: "base",
    color: "secondary"
  }), t[6] = p) : p = t[6];
  let g;
  t[7] !== a || t[8] !== h ? (g = M6s(Sr, {
    variant: "outline",
    size: "lg",
    disabled: a,
    className: "ui-13e3tqs",
    children: [h, p]
  }), t[7] = a, t[8] = h, t[9] = g) : g = t[9];
  let f;
  t[10] !== a || t[11] !== g ? (f = vRn(Pi.Trigger, {
    disabled: a,
    children: g
  }), t[10] = a, t[11] = g, t[12] = f) : f = t[12];
  const v = l > 0 ? `${l} members` : "No members";
  let b;
  t[13] !== s ? (b = (M, D) => {
    if (!M) {
      D.cancel();
      return;
    }
    s();
  }, t[13] = s, t[14] = b) : b = t[14];
  const y = `Everyone in ${o ?? "team"}`;
  let w;
  t[15] !== c || t[16] !== v || t[17] !== b || t[18] !== y ? (w = vRn(Pi.CheckboxItem, {
    checked: c,
    closeOnSelect: !1,
    description: v,
    onChange: b,
    children: y
  }), t[15] = c, t[16] = v, t[17] = b, t[18] = y, t[19] = w) : w = t[19];
  let E;
  if (t[20] !== n || t[21] !== c || t[22] !== r || t[23] !== i) {
    let M;
    t[25] !== c || t[26] !== r || t[27] !== i ? (M = D => {
      const L = i.includes(D.id);
      return vRn(Pi.CheckboxItem, {
        checked: L,
        closeOnSelect: !1,
        description: D.memberCount > 0 ? `${D.memberCount} members` : "No members",
        priority: c ? "tertiary" : "primary",
        onChange: () => r(D.id),
        children: D.name
      }, String(D.id));
    }, t[25] = c, t[26] = r, t[27] = i, t[28] = M) : M = t[28], E = n.map(M), t[20] = n, t[21] = c, t[22] = r, t[23] = i, t[24] = E;
  } else E = t[24];
  let x;
  t[29] !== w || t[30] !== E ? (x = M6s(Pi.Content, {
    "aria-label": "Select directory groups",
    minWidth: 288,
    maxHeight: 192,
    children: [w, E]
  }), t[29] = w, t[30] = E, t[31] = x) : x = t[31];
  let A;
  return t[32] !== x || t[33] !== f ? (A = M6s(Pi, {
    children: [f, x]
  }), t[32] = x, t[33] = f, t[34] = A) : A = t[34], A;
}
function zCv(e, t) {
  return e + t.memberCount;
}
var D6s = W({
  "DirectoryGroupSelect.js"() {
    "use strict";

    I(), ip(), pw(), $$();
  }
});
import { jsxs as GSt, Fragment as KCv, jsx as noe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as _$t, useId as fbu, useCallback as P6s } from "./react-runtime/react/esm-index-production.js";
function YCv(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function vbu(e, t, n = []) {
  return e && (t?.length ?? 0) > 0 && n.length === 0;
}
function XCv({
  teamName: e,
  directoryGroups: t = [],
  organizationGroups: n = [],
  enableAccessGrants: i = !1,
  onCancel: r,
  onSubmit: s
}) {
  const [o, a] = _$t(""),
    [c, l] = _$t(""),
    [u, h] = _$t([]),
    [p, g] = _$t([]),
    [f, v] = _$t(!1),
    [b, y] = _$t(null),
    w = fbu(),
    E = fbu(),
    x = YCv(o),
    A = x.length > 0 && _bu.test(x),
    M = vbu(i, n, u),
    D = P6s(F => {
      h(H => H.includes(F) ? H.filter(B => B !== F) : [...H, F]);
    }, []),
    L = P6s(F => {
      g(H => H.includes(F) ? H.filter(B => B !== F) : [...H, F]);
    }, []),
    O = P6s(async () => {
      if (!(!A || f)) {
        v(!0), y(null);
        try {
          await s({
            scope: "team",
            mode: "manual",
            name: x,
            displayName: o.trim() || void 0,
            description: c.trim() || void 0,
            ...(M ? {
              organizationGroupIds: p
            } : {
              directoryGroupIds: u
            })
          });
        } catch (F) {
          y(F instanceof Error ? F.message : "Failed to create marketplace."), v(!1);
        }
      }
    }, [A, f, s, x, o, c, M, p, u]);
  return GSt(KCv, {
    children: [noe(Ql.Content, {
      children: GSt("div", {
        className: "ui-78zum5 ui-dt5ytf ui-1jlwbde",
        children: [GSt("div", {
          className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
          children: [noe("label", {
            htmlFor: w,
            className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
            children: "Name"
          }), noe(tte, {
            id: w,
            placeholder: "e.g. My Team Plugins",
            value: o,
            onChange: F => {
              a(F.target.value), y(null);
            },
            onKeyDown: F => {
              F.key === "Enter" && A && !f && O();
            },
            size: "lg",
            disabled: f,
            autoFocus: !0
          }), o.length > 0 ? GSt("p", {
            className: "ui-y5h43f ui-19ji09o ui-19aaqeu ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
            children: ["Slug: ", noe("span", {
              className: "ui-ul7cyv",
              children: x || "\u2014"
            })]
          }) : null]
        }), GSt("div", {
          className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
          children: [noe("label", {
            htmlFor: E,
            className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
            children: "Description"
          }), noe(m_.Root, {
            size: "lg",
            layout: "textarea",
            disabled: f,
            children: noe(m_.Textarea, {
              id: E,
              placeholder: "What is this marketplace for?",
              minRows: 3,
              value: c,
              onChange: F => l(F.target.value),
              className: "ui-11ooeo3",
              style: {
                className: "ui-11ooeo3"
              }.style
            })
          })]
        }), GSt("div", {
          className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
          children: [noe("span", {
            className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
            children: "Team Access"
          }), noe("div", {
            className: "ui-78zum5 ui-1cy8zhl",
            children: M ? noe(v$t, {
              directoryGroups: n.map(F => ({
                id: F.id,
                name: F.name,
                memberCount: F.memberCount ?? 0
              })),
              selectedGroupIds: p,
              onToggleGroupId: L,
              onSelectAll: () => g([]),
              teamName: e,
              disabled: f
            }) : noe(v$t, {
              directoryGroups: t,
              selectedGroupIds: u,
              onToggleGroupId: D,
              onSelectAll: () => h([]),
              teamName: e,
              disabled: f
            })
          })]
        }), b !== null ? noe("p", {
          className: "ui-y5h43f ui-19ji09o ui-1jh5svw ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
          children: b
        }) : null]
      })
    }), GSt(Ql.Footer, {
      children: [noe(Sr, {
        variant: "text",
        size: "lg",
        onClick: r,
        disabled: f,
        children: "Cancel"
      }), noe(Sr, {
        variant: "primary",
        size: "lg",
        onClick: () => void O(),
        disabled: !A || f,
        children: f ? "Creating\u2026" : "Create"
      })]
    })]
  });
}
var _bu,
  bbu = W({
    "CreateTeamMarketplaceForm.js"() {
      "use strict";

      I(), D6s(), kX(), dJe(), Sde(), pw(), _bu = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;
    }
  });
import { jsx as ZCv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QCv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function JCv(e) {
  const t = QCv(7),
    {
      scope: n,
      onScopeChange: i,
      disabled: r,
      id: s
    } = e;
  let o;
  t[0] !== i ? (o = c => {
    c !== null && i(c);
  }, t[0] = i, t[1] = o) : o = t[1];
  let a;
  return t[2] !== r || t[3] !== s || t[4] !== n || t[5] !== o ? (a = ZCv(_1, {
    id: s,
    value: n,
    onValueChange: o,
    options: ybu,
    variant: "outline",
    size: "lg",
    hug: !0,
    disabled: r,
    "aria-label": "Marketplace scope"
  }), t[2] = r, t[3] = s, t[4] = n, t[5] = o, t[6] = a) : a = t[6], a;
}
var ybu,
  e0v = W({
    "MarketplaceScopeSelect.js"() {
      "use strict";

      I(), W4t(), ybu = [{
        value: "user",
        label: "User"
      }, {
        value: "team",
        label: "Team"
      }];
    }
  });
import { jsxs as P1e, Fragment as Sbu, jsx as h8 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as jSt, useId as L6s, useCallback as c6i } from "./react-runtime/react/esm-index-production.js";
function t0v({
  teamName: e,
  directoryGroups: t = [],
  organizationGroups: n = [],
  enableAccessGrants: i = !1,
  onCancel: r,
  onPickLocalFolder: s,
  onSubmit: o
}) {
  const [a, c] = jSt("user"),
    [l, u] = jSt(""),
    [h, p] = jSt(""),
    [g, f] = jSt([]),
    [v, b] = jSt([]),
    [y, w] = jSt(!1),
    [E, x] = jSt(null),
    A = L6s(),
    M = L6s(),
    D = L6s(),
    L = a === "user",
    O = s !== void 0,
    F = O && h.trim().length > 0,
    H = F || l.trim().length > 0,
    B = vbu(i, n, g),
    G = c6i(Y => {
      f(Z => Z.includes(Y) ? Z.filter(X => X !== Y) : [...Z, Y]);
    }, []),
    j = c6i(Y => {
      b(Z => Z.includes(Y) ? Z.filter(X => X !== Y) : [...Z, Y]);
    }, []),
    q = c6i(() => {
      s !== void 0 && s().then(Y => {
        typeof Y == "string" && Y.length > 0 && (p(Y), x(null));
      });
    }, [s]),
    z = c6i(async () => {
      if (!(!H || y)) {
        w(!0), x(null);
        try {
          F ? await o({
            scope: "user",
            mode: "import",
            localPath: h.trim()
          }) : await o({
            scope: a,
            mode: "import",
            gitUrl: l.trim(),
            ...(a === "team" ? B ? {
              organizationGroupIds: v
            } : {
              directoryGroupIds: g
            } : {})
          });
        } catch (Y) {
          x(Y instanceof Error ? Y.message : "Failed to import marketplace."), w(!1);
        }
      }
    }, [H, y, F, o, a, l, h, B, v, g]);
  return P1e(Sbu, {
    children: [h8(Ql.Content, {
      children: P1e("div", {
        className: "ui-78zum5 ui-dt5ytf ui-1jlwbde",
        children: [P1e("div", {
          className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
          children: [h8("label", {
            htmlFor: M,
            className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
            children: "Repository"
          }), h8(tte, {
            id: M,
            type: "text",
            placeholder: "Marketplace repository URL",
            value: l,
            onChange: Y => {
              u(Y.target.value), x(null);
            },
            onKeyDown: Y => {
              Y.key === "Enter" && H && !y && z();
            },
            size: "lg",
            disabled: y,
            autoFocus: !0
          })]
        }), P1e("div", {
          className: "ui-78zum5 ui-1cy8zhl ui-1jlwbde",
          children: [P1e("div", {
            className: "ui-78zum5 ui-dt5ytf ui-pkkfsy ui-98rzlu ui-euugli",
            children: [h8("label", {
              htmlFor: A,
              className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
              children: "Scope"
            }), h8("div", {
              className: "ui-78zum5 ui-1cy8zhl",
              children: h8(JCv, {
                id: A,
                scope: a,
                onScopeChange: c,
                disabled: y
              })
            })]
          }), L ? null : P1e("div", {
            className: "ui-78zum5 ui-dt5ytf ui-pkkfsy ui-98rzlu ui-euugli",
            children: [h8("span", {
              className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
              children: "Team Access"
            }), h8("div", {
              className: "ui-78zum5 ui-1cy8zhl",
              children: B ? h8(v$t, {
                directoryGroups: n.map(Y => ({
                  id: Y.id,
                  name: Y.name,
                  memberCount: Y.memberCount ?? 0
                })),
                selectedGroupIds: v,
                onToggleGroupId: j,
                onSelectAll: () => b([]),
                teamName: e,
                disabled: y
              }) : h8(v$t, {
                directoryGroups: t,
                selectedGroupIds: g,
                onToggleGroupId: G,
                onSelectAll: () => f([]),
                teamName: e,
                disabled: y
              })
            })]
          })]
        }), O ? P1e(Sbu, {
          children: [P1e("div", {
            className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-1om1abp ui-1qaq26d",
            children: [h8("span", {
              className: "ui-98rzlu ui-jm9jq1 ui-1m4ooaa"
            }), h8("span", {
              className: "ui-y5h43f ui-19ji09o ui-4b2ntj ui-tvhhri ui-bac8wx",
              children: "or"
            }), h8("span", {
              className: "ui-98rzlu ui-jm9jq1 ui-1m4ooaa"
            })]
          }), P1e("div", {
            className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
            children: [h8("label", {
              htmlFor: D,
              className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
              children: "Local folder"
            }), P1e("div", {
              className: "ui-78zum5 ui-6s0dn4 ui-ehausa",
              children: [h8("span", {
                className: "ui-98rzlu ui-euugli",
                children: h8(tte, {
                  id: D,
                  type: "text",
                  placeholder: "Path to a local marketplace folder",
                  value: h,
                  onChange: Y => {
                    p(Y.target.value), x(null);
                  },
                  size: "lg",
                  disabled: y
                })
              }), h8(Sr, {
                variant: "outline",
                size: "lg",
                onClick: q,
                disabled: y,
                children: "Choose folder\u2026"
              })]
            })]
          })]
        }) : null, E !== null ? h8("p", {
          className: "ui-y5h43f ui-19ji09o ui-1jh5svw ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
          children: E
        }) : null]
      })
    }), P1e(Ql.Footer, {
      children: [h8(Sr, {
        variant: "text",
        size: "lg",
        onClick: r,
        disabled: y,
        children: "Cancel"
      }), h8(Sr, {
        variant: "primary",
        size: "lg",
        onClick: () => void z(),
        disabled: !H || y,
        children: y ? "Importing\u2026" : "Import"
      })]
    })]
  });
}
var n0v = W({
  "ImportTeamMarketplaceFromRepoForm.js"() {
    "use strict";

    I(), bbu(), D6s(), e0v(), kX(), dJe(), pw();
  }
});
import { jsxs as i0v, Fragment as r0v, jsx as _Rn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as s0v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as o0v } from "./react-runtime/react/esm-index-production.js";
function a0v(e) {
  const t = s0v(22),
    {
      open: n,
      onOpenChange: i,
      mode: r,
      teamName: s,
      directoryGroups: o,
      organizationGroups: a,
      enableAccessGrants: c,
      onSubmit: l
    } = e;
  let u;
  t[0] !== o ? (u = o === void 0 ? [] : o, t[0] = o, t[1] = u) : u = t[1];
  const h = u;
  let p;
  t[2] !== a ? (p = a === void 0 ? [] : a, t[2] = a, t[3] = p) : p = t[3];
  const g = p,
    f = c === void 0 ? !1 : c,
    [v, b] = o0v(null),
    y = r === "manual" ? "Add Marketplace" : "Import Marketplace";
  let w;
  t[4] !== h || t[5] !== f || t[6] !== r || t[7] !== i || t[8] !== l || t[9] !== n || t[10] !== g || t[11] !== s || t[12] !== y ? (w = n ? i0v(r0v, {
    children: [_Rn(Ql.Header, {
      title: y
    }), r === "manual" ? _Rn(XCv, {
      teamName: s,
      directoryGroups: h,
      organizationGroups: g,
      enableAccessGrants: f,
      onCancel: () => i(!1),
      onSubmit: l
    }) : _Rn(t0v, {
      teamName: s,
      directoryGroups: h,
      organizationGroups: g,
      enableAccessGrants: f,
      onCancel: () => i(!1),
      onSubmit: l
    })]
  }) : null, t[4] = h, t[5] = f, t[6] = r, t[7] = i, t[8] = l, t[9] = n, t[10] = g, t[11] = s, t[12] = y, t[13] = w) : w = t[13];
  let E;
  t[14] !== v || t[15] !== w ? (E = _Rn(i8, {
    root: v,
    children: w
  }), t[14] = v, t[15] = w, t[16] = E) : E = t[16];
  let x;
  return t[17] !== i || t[18] !== n || t[19] !== E || t[20] !== y ? (x = _Rn(Ql, {
    open: n,
    onOpenChange: i,
    "aria-label": y,
    ref: b,
    className: "ui-1xwk8fm",
    children: E
  }), t[17] = i, t[18] = n, t[19] = E, t[20] = y, t[21] = x) : x = t[21], x;
}
var c0v = W({
    "AddTeamMarketplaceModal.js"() {
      "use strict";

      I(), bbu(), n0v(), kX(), $6();
    }
  }),
  l6i,
  N6s,
  b$t,
  bRn,
  u6i = W({
    "manage-marketplace-modal.stylex.js"() {
      "use strict";

      I(), l6i = {
        list: {
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          kaIpWk: "ui-4pepcl",
          kWkggS: "ui-flfp0o",
          kGVxlE: "ui-cxb6k5",
          $$css: !0
        },
        inlineConfigureError: {
          kGuDYH: "ui-1wm8ruf",
          kMwMTN: "ui-1jh5svw",
          $$css: !0
        },
        saveSpinner: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-17d4w8g",
          $$css: !0
        }
      }, N6s = l6i.list, b$t = l6i.inlineConfigureError, bRn = l6i.saveSpinner;
    }
  });
function xA(e, t, n) {
  function i(a, c) {
    var l;
    Object.defineProperty(a, "_zod", {
      value: a._zod ?? {},
      enumerable: !1
    }), (l = a._zod).traits ?? (l.traits = new Set()), a._zod.traits.add(e), t(a, c);
    for (const u in o.prototype) u in a || Object.defineProperty(a, u, {
      value: o.prototype[u].bind(a)
    });
    a._zod.constr = o, a._zod.def = c;
  }
  const r = n?.Parent ?? Object;
  class s extends r {}
  Object.defineProperty(s, "name", {
    value: e
  });
  function o(a) {
    var c;
    const l = n?.Parent ? new s() : this;
    i(l, a), (c = l._zod).deferred ?? (c.deferred = []);
    for (const u of l._zod.deferred) u();
    return l;
  }
  return Object.defineProperty(o, "init", {
    value: i
  }), Object.defineProperty(o, Symbol.hasInstance, {
    value: a => n?.Parent && a instanceof n.Parent ? !0 : a?._zod?.traits?.has(e)
  }), Object.defineProperty(o, "name", {
    value: e
  }), o;
}
function OJe(e) {
  return e && Object.assign(d6i, e), d6i;
}
var l0v,
  u0v,
  yRn,
  d6i,
  SRn = W({
    "core.js"() {
      I(), l0v = Object.freeze({
        status: "aborted"
      }), u0v = Symbol("zod_brand"), yRn = class extends Error {
        constructor() {
          super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
        }
      }, d6i = {};
    }
  });
function d0v(e) {
  const t = Object.values(e).filter(i => typeof i == "number");
  return Object.entries(e).filter(([i, r]) => t.indexOf(+i) === -1).map(([i, r]) => r);
}
function h0v(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function kbu(e) {
  return {
    get value() {
      {
        const n = e();
        return Object.defineProperty(this, "value", {
          value: n
        }), n;
      }
      throw new Error("cached value already set");
    }
  };
}
function wbu(e) {
  return e == null;
}
function Cbu(e) {
  const t = e.startsWith("^") ? 1 : 0,
    n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function BPe(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      {
        const r = n();
        return e[t] = r, r;
      }
      throw new Error("cached value already set");
    },
    set(r) {
      Object.defineProperty(e, t, {
        value: r
      });
    },
    configurable: !0
  });
}
function Tbu(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function kRn(e) {
  return JSON.stringify(e);
}
function O6s(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function p0v(e) {
  if (O6s(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const n = t.prototype;
  return !(O6s(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function Ebu(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function m0v(e, t, n) {
  const i = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (i._zod.parent = e), i;
}
function Yde(e) {
  const t = e;
  if (!t) return {};
  if (typeof t == "string") return {
    error: () => t
  };
  if (t?.message !== void 0) {
    if (t?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? {
    ...t,
    error: () => t.error
  } : t;
}
function g0v(e) {
  return Object.keys(e).filter(t => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
function F6s(e, t = 0) {
  for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function VSt(e, t) {
  return t.map(n => {
    var i;
    return (i = n).path ?? (i.path = []), n.path.unshift(e), n;
  });
}
function h6i(e) {
  return typeof e == "string" ? e : e?.message;
}
function FJe(e, t, n) {
  const i = {
    ...e,
    path: e.path ?? []
  };
  if (!e.message) {
    const r = h6i(e.inst?._zod.def?.error?.(e)) ?? h6i(t?.error?.(e)) ?? h6i(n.customError?.(e)) ?? h6i(n.localeError?.(e)) ?? "Invalid input";
    i.message = r;
  }
  return delete i.inst, delete i.continue, t?.reportInput || delete i.input, i;
}
function Ibu(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}