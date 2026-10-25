function vUw(t) {
  const e = fUw(25),
    {
      ariaLabel: n,
      elementName: i,
      elements: r,
      onChange: s,
      placeholder: o
    } = t,
    [a, l] = gUw("");
  let c;
  e[0] !== a || e[1] !== r || e[2] !== s ? (c = () => {
    const S = a.trim();
    S === "" || r.includes(S) || (s([...r, S]), l(""));
  }, e[0] = a, e[1] = r, e[2] = s, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] !== u || e[5] !== a || e[6] !== r || e[7] !== s ? (d = S => {
    if (S.key === "Enter") {
      S.preventDefault(), u();
      return;
    }
    if (S.key === "Escape") {
      l("");
      return;
    }
    S.key === "Backspace" && a === "" && r.length > 0 && (S.preventDefault(), s(r.slice(0, -1)));
  }, e[4] = u, e[5] = a, e[6] = r, e[7] = s, e[8] = d) : d = e[8];
  const h = d;
  let p;
  e[9] !== r || e[10] !== s ? (p = S => {
    const k = S.currentTarget.value;
    if (!k.includes(",")) {
      l(k);
      return;
    }
    const w = k.split(","),
      T = w.pop() ?? "",
      I = [];
    for (const A of w) {
      const P = A.trim();
      P !== "" && !r.includes(P) && !I.includes(P) && I.push(P);
    }
    I.length > 0 && s([...r, ...I]), l(T);
  }, e[9] = r, e[10] = s, e[11] = p) : p = e[11];
  const f = p;
  let g;
  e[12] !== i || e[13] !== r || e[14] !== s ? (g = r.map(S => vLv("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-193iq5w glass-493x5y glass-g31tg3 glass-b6dno7 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1e1y6u3 glass-19aaqeu glass-1wm8ruf glass-19ji09o glass-t1j8c4",
    children: [krc("span", {
      className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-jlip5",
      children: S
    }), krc(co, {
      "aria-label": `Remove ${i} ${S}`,
      frame: "content",
      icon: "x",
      onClick: () => {
        s(r.filter(k => k !== S));
      },
      size: "sm"
    })]
  }, S)), e[12] = i, e[13] = r, e[14] = s, e[15] = g) : g = e[15];
  const _ = o ?? `Add ${i}...`;
  let b;
  e[16] !== n || e[17] !== a || e[18] !== f || e[19] !== h || e[20] !== _ ? (b = krc("input", {
    className: "glass-1iyjqo2 glass-s83m0k glass-mffmm9 glass-qhi6e2 glass-1a6rlst glass-9f619 glass-c342km glass-ng3xce glass-1a2a7pz glass-jbqb8w glass-1wd3ewq glass-1wm8ruf glass-spwq11 glass-exx8yu glass-14ndyrl glass-18d9i69 glass-1e7ydrk glass-1bh5w5",
    "aria-label": n,
    onChange: f,
    onKeyDown: h,
    placeholder: _,
    type: "text",
    value: a
  }), e[16] = n, e[17] = a, e[18] = f, e[19] = h, e[20] = _, e[21] = b) : b = e[21];
  let y;
  return e[22] !== g || e[23] !== b ? (y = vLv("div", {
    className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-137clkk glass-h8yej3 glass-euugli glass-493x5y glass-14ndyrl glass-b6dno7 glass-1e7ydrk glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1egrocn glass-1043rbw glass-18gyud7",
    children: [g, b]
  }), e[22] = g, e[23] = b, e[24] = y) : y = e[24], y;
}
var _Uw = L({
  "settings-pattern-list-field.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as wrc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _Lv, useState as bUw, useSyncExternalStore as yUw } from "./react-runtime/react/esm-index-production.js";
import { jsx as KX, Fragment as bLv, jsxs as Crc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SUw() {
  const t = wrc(5),
    e = Qe(ia),
    [, n] = bUw(0);
  let i;
  t[0] !== e || t[1] !== n ? (i = () => {
    const s = e.onChangeEffectManuallyDisposed({
      deps: [() => e.applicationUserPersistentStorage.cppEnabled, () => e.applicationUserPersistentStorage.cppTriggerInComments, () => e.applicationUserPersistentStorage.cppShowWhitespaceOnlyChanges, () => e.applicationUserPersistentStorage.cppAutoImportEnabled, () => e.applicationUserPersistentStorage.userHasEnabledImportPredictionForPython, () => e.applicationUserPersistentStorage.cppIgnorePatterns, () => e.applicationUserPersistentStorage.backendHasDisabledCppAutoImport, () => e.applicationUserPersistentStorage.cppConfig?.isOn, () => e.applicationUserPersistentStorage.cppConfig?.importPredictionConfig?.pythonEnabled],
      onChange: () => {
        n(kUw);
      }
    });
    return () => s.dispose();
  }, t[0] = e, t[1] = n, t[2] = i) : i = t[2];
  let r;
  t[3] !== e ? (r = [e], t[3] = e, t[4] = r) : r = t[4], _Lv(i, r);
}
function kUw(t) {
  return t + 1;
}
function wUw(t) {
  const e = wrc(5),
    n = Qe(Nl);
  let i;
  e[0] !== t || e[1] !== n ? (i = () => n.lookupKeybinding(t)?.getLabel() ?? void 0, e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  const r = i;
  let s;
  return e[3] !== n ? (s = o => {
    const a = n.onDidUpdateKeybindings(o);
    return () => a.dispose();
  }, e[3] = n, e[4] = s) : s = e[4], yUw(s, r, r);
}
function CUw() {
  const t = wrc(32),
    e = Qe(ia),
    n = Qe(Ov),
    i = jh(p$),
    r = jh(BCt);
  SUw();
  const s = e.applicationUserPersistentStorage;
  let o, a;
  t[0] !== i ? (o = () => {
    if (i === void 0) return;
    i.keepCppModelStateUpdated();
    const O = Ut.setInterval(() => {
      i.keepCppModelStateUpdated();
    }, yLv);
    return () => {
      Ut.clearInterval(O);
    };
  }, a = [i], t[0] = i, t[1] = o, t[2] = a) : (o = t[1], a = t[2]), _Lv(o, a);
  const [l, c] = VX(Rni, !1),
    u = wUw(SLv) ?? kLv;
  let d;
  t[3] !== e || t[4] !== n ? (d = O => {
    n.publicLogCapture(O ? "cpp.clicked.enabled" : "cpp.clicked.disabled"), e.setApplicationUserPersistentStorage("cppEnabled", O);
  }, t[3] = e, t[4] = n, t[5] = d) : d = t[5];
  const h = d,
    p = s.cppEnabled === !0,
    f = s.cppConfig?.isOn === !1,
    g = s.backendHasDisabledCppAutoImport === !0,
    _ = s.cppConfig?.importPredictionConfig?.pythonEnabled === !0,
    b = s.cppAutoImportEnabled ?? !1,
    y = _ ? "TypeScript and Python" : "TypeScript",
    S = b && !_,
    k = !(g && s.cppAutoImportEnabled === void 0),
    w = s.cppIgnorePatterns ?? wLv,
    T = f ? g ? "CPP and auto-imports are temporarily disabled" : "CPP is temporarily disabled" : g ? "Auto-imports are temporarily disabled" : void 0;
  let I;
  t[6] !== p || t[7] !== h ? (I = KX(Ys.Entry, {
    description: "Context-aware, multi-line suggestions around your cursor based on recent edits",
    label: "Cursor Tab",
    children: KX(Tv, {
      checked: p,
      onCheckedChange: h
    })
  }), t[6] = p, t[7] = h, t[8] = I) : I = t[8];
  let A;
  t[9] !== u || t[10] !== b || t[11] !== y || t[12] !== p || t[13] !== l || t[14] !== w || t[15] !== r || t[16] !== e || t[17] !== c || t[18] !== k || t[19] !== S || t[20] !== s.cppShowWhitespaceOnlyChanges || t[21] !== s.cppTriggerInComments || t[22] !== s.userHasEnabledImportPredictionForPython ? (A = p ? Crc(bLv, {
    children: [KX(Ys.Entry, {
      description: `Accept the next word of a suggestion via ${u}`,
      label: "Partial Accepts",
      labelAccessory: KX(Cs, {
        content: `Keybinding: ${u}`,
        placement: "top",
        children: KX("button", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1146j2 glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-19aaqeu",
          "aria-label": `Partial Accepts keybinding: ${u}`,
          type: "button",
          children: KX($t, {
            "aria-hidden": !0,
            name: "info",
            size: "sm"
          })
        })
      }),
      children: KX(Tv, {
        checked: l,
        onCheckedChange: c
      })
    }), KX(Ys.Entry, {
      description: "Allow Tab to trigger while in a comment region",
      label: "Suggestions While Commenting",
      children: KX(Tv, {
        checked: s.cppTriggerInComments === !0,
        onCheckedChange: O => {
          e.setApplicationUserPersistentStorage("cppTriggerInComments", O);
        }
      })
    }), KX(Ys.Entry, {
      description: "Suggest edits like new lines and indentation that modify whitespace only",
      label: "Whitespace-Only Suggestions",
      children: KX(Tv, {
        checked: s.cppShowWhitespaceOnlyChanges === !0,
        onCheckedChange: O => {
          e.setApplicationUserPersistentStorage("cppShowWhitespaceOnlyChanges", O);
        }
      })
    }), k ? KX(Ys.Entry, {
      description: `Automatically import necessary modules for ${y}`,
      label: "Imports",
      children: KX(Tv, {
        checked: b,
        onCheckedChange: O => {
          O || r?.hideShownImport(), e.setApplicationUserPersistentStorage("cppAutoImportEnabled", O);
        }
      })
    }) : null, k && S ? KX(Ys.Entry, {
      description: "Enable auto import for Python. This is a beta feature.",
      label: "Auto Import for Python",
      labelAccessory: KX(EB, {
        size: "sm",
        children: "BETA"
      }),
      children: KX(Tv, {
        checked: s.userHasEnabledImportPredictionForPython ?? !1,
        onCheckedChange: O => {
          e.setApplicationUserPersistentStorage("userHasEnabledImportPredictionForPython", O);
        }
      })
    }) : null, KX(Ys.Entry, {
      align: "top",
      description: "Glob patterns for files where Cursor Tab will not suggest",
      label: "Ignored Files",
      trailingStyle: CLv.patternField,
      children: KX(vUw, {
        ariaLabel: "Ignored Files",
        elementName: "pattern",
        elements: w,
        onChange: O => {
          e.setApplicationUserPersistentStorage("cppIgnorePatterns", O);
        },
        placeholder: "e.g., *.md, **/generated/**"
      })
    })]
  }) : null, t[9] = u, t[10] = b, t[11] = y, t[12] = p, t[13] = l, t[14] = w, t[15] = r, t[16] = e, t[17] = c, t[18] = k, t[19] = S, t[20] = s.cppShowWhitespaceOnlyChanges, t[21] = s.cppTriggerInComments, t[22] = s.userHasEnabledImportPredictionForPython, t[23] = A) : A = t[23];
  let P;
  t[24] !== I || t[25] !== A ? (P = Crc(Ys.Root, {
    accessibleLabel: "Cursor Tab",
    id: Gds,
    children: [I, A]
  }), t[24] = I, t[25] = A, t[26] = P) : P = t[26];
  let M;
  t[27] !== T ? (M = T !== void 0 ? KX("p", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-13ly8rp glass-g31tg3 glass-18d9i69 glass-43mhey glass-19aaqeu",
    children: T
  }) : null, t[27] = T, t[28] = M) : M = t[28];
  let N;
  return t[29] !== P || t[30] !== M ? (N = Crc(bLv, {
    children: [P, M]
  }), t[29] = P, t[30] = M, t[31] = N) : N = t[31], N;
}
var yLv,
  SLv,
  kLv,
  wLv,
  CLv,
  TUw = L({
    "cursor-tab-config.react.js"() {
      "use strict";

      E(), Rt(), Ns(), ba(), Ja(), zv(), UO(), Ss(), _Uw(), nu(), $De(), Nc(), yLv = 3e4, SLv = "editor.action.inlineSuggest.acceptNextWord", kLv = "Alt+]", wLv = [], CLv = {
        patternField: {
          ks0D6T: "glass-x0rg4r",
          $$css: !0
        }
      };
    }
  });
async function EUw({
  fileService: t,
  openerService: e,
  workspaceContextService: n
}) {
  const i = n.resolveRelativePath(".cursorignore");
  (await t.exists(i)) || (await t.createFile(i), await t.writeFile(i, Ar.wrap(new TextEncoder().encode(TLv)))), e.open(i);
}
var TLv,
  IUw = L({
    "indexing-config.helpers.js"() {
      "use strict";

      E(), za(), TLv = `# Add directories or file patterns to ignore during indexing (e.g. foo/ or *.csv)
`;
    }
  });
import { c as ken } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as xUw, useState as AUw, useSyncExternalStore as RUw } from "./react-runtime/react/esm-index-production.js";
import { jsx as e3, jsxs as L9i, Fragment as PUw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ELv(t) {
  const e = ken(12),
    {
      settingsWorkspace: n
    } = t,
    r = !!Qe(cs).isGlass,
    s = r ? "constrained" : "fluid";
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = e3(Cg, {
    title: "Tab",
    children: e3(CUw, {})
  }), e[0] = o) : o = e[0];
  let a;
  e[1] !== r || e[2] !== n ? (a = e3("div", {
    id: "cursor-settings-codebase-indexing",
    children: e3(Cg, {
      title: "Codebase",
      children: e3(MUw, {
        isGlass: r,
        settingsWorkspace: n
      })
    })
  }), e[1] = r, e[2] = n, e[3] = a) : a = e[3];
  let l;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = e3(Cg, {
    title: "Ignore Files",
    children: e3(NUw, {})
  }), e[4] = l) : l = e[4];
  let c;
  e[5] !== r ? (c = r ? e3(BUw, {}) : null, e[5] = r, e[6] = c) : c = e[6];
  let u;
  return e[7] !== r || e[8] !== s || e[9] !== a || e[10] !== c ? (u = L9i(rK, {
    legacyScrollGutter: r,
    title: u6n.indexing,
    width: s,
    children: [o, a, l, c]
  }), e[7] = r, e[8] = s, e[9] = a, e[10] = c, e[11] = u) : u = e[11], u;
}
function ILv() {
  const t = ken(2),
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
function MUw(t) {
  const e = ken(44),
    {
      isGlass: n,
      settingsWorkspace: i
    } = t,
    r = Qe(sr),
    s = Qe(ts),
    o = ji(i, fi),
    a = Qe(ud),
    l = Qe(Vr),
    c = Qe(Ec),
    u = Qe(oc),
    d = Qe(ia),
    h = Qe(bie),
    p = ji(i, yi),
    f = Qe(kr),
    {
      teamId: g
    } = t6(d, DUw),
    _ = _l("instant_grep_indexing"),
    b = qO(p, "indexingGrepEnabled") ?? !0,
    [y] = Eic(i, J9t, !0);
  let S, k;
  if (e[0] !== o || e[1] !== y || e[2] !== b) {
    const Q = o.inspect(J9t);
    S = Q.policyValue !== void 0, k = ySf({
      configuredValue: y,
      inspection: Q,
      legacyValue: b
    }), e[0] = o, e[1] = y, e[2] = b, e[3] = S, e[4] = k;
  } else S = e[3], k = e[4];
  const w = k,
    [T, I] = AUw(!1);
  let A, P;
  e[5] !== s || e[6] !== l || e[7] !== g ? (A = () => {
    if (g === void 0) return;
    let Q = !1;
    return (async () => {
      const X = await s.adminUnifiedJsonBlocklistPath(),
        ee = await l.exists(X);
      Q || I(ee);
    })(), () => {
      Q = !0;
    };
  }, P = [s, l, g], e[5] = s, e[6] = l, e[7] = g, e[8] = A, e[9] = P) : (A = e[8], P = e[9]), xUw(A, P);
  let M;
  e[10] !== l || e[11] !== u || e[12] !== f ? (M = () => {
    EUw({
      fileService: l,
      openerService: u,
      workspaceContextService: f
    });
  }, e[10] = l, e[11] = u, e[12] = f, e[13] = M) : M = e[13];
  const N = M;
  let O;
  e[14] !== u || e[15] !== h ? (O = () => {
    (async () => {
      const Q = await h.getEmbeddableFilesPath();
      Q && u.open(Q, {
        openToSide: !0
      });
    })();
  }, e[14] = u, e[15] = h, e[16] = O) : O = e[16];
  const U = O;
  let j;
  e[17] !== r || e[18] !== s || e[19] !== n || e[20] !== u ? (j = () => {
    (async () => {
      const Q = await s.adminUnifiedJsonBlocklistPath();
      if (n) {
        await r.executeCommand("glass.openFileInStableTab", {
          uri: Q.toJSON()
        });
        return;
      }
      u.open(Q);
    })();
  }, e[17] = r, e[18] = s, e[19] = n, e[20] = u, e[21] = j) : j = e[21];
  const $ = j;
  let H;
  e[22] !== o || e[23] !== a || e[24] !== c || e[25] !== w || e[26] !== p ? (H = Q => {
    (async () => {
      if (Q === w) return;
      const {
        confirmed: X
      } = await a.confirm({
        type: ii.Info,
        message: D("indexingGrepRequiresReloadMessage", "Changing Instant Grep requires reloading the window."),
        detail: D("indexingGrepRequiresReloadDetail", "Press Reload Window to {0} Instant Grep now. Press Cancel to keep the current setting.", Q ? "enable" : "disable"),
        primaryButton: D({
          key: "reloadWindowMnemonic",
          comment: ["&& denotes a mnemonic"]
        }, "&&Reload Window")
      });
      X && (await i_s(o, J9t, Q), gg(p, "indexingGrepEnabled", Q), await p.flush(uve.NONE), await c.reload());
    })();
  }, e[22] = o, e[23] = a, e[24] = c, e[25] = w, e[26] = p, e[27] = H) : H = e[27];
  const W = H;
  let z;
  e[28] !== N || e[29] !== n || e[30] !== U ? (z = n ? null : e3(Ys.Entry, {
    description: L9i(PUw, {
      children: ["Files to exclude from indexing in addition to .gitignore.", " ", e3("button", {
        onClick: U,
        className: "glass-jbqb8w glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1heor9g glass-1ypdohk glass-jb2p0i glass-1qlqyl8 glass-15bjb6t glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-ujl8zx glass-rys4gj",
        type: "button",
        children: "View included files."
      })]
    }),
    label: "Ignore Files in .cursorignore",
    searchAliases: ["cursorignore", "ignore", "exclude"],
    children: e3(Fn, {
      onClick: N,
      size: "sm",
      variant: "ghost",
      children: "Edit"
    })
  }), e[28] = N, e[29] = n, e[30] = U, e[31] = z) : z = e[31];
  let K;
  e[32] !== T || e[33] !== $ ? (K = T ? e3(Ys.Entry, {
    description: "Disable AI features in specific repositories based on file pattern",
    label: "Team-Level Repository Control",
    searchAliases: ["team", "repository", "allowlist", "blocklist"],
    children: e3(Fn, {
      onClick: $,
      size: "sm",
      variant: "ghost",
      children: "Edit"
    })
  }) : null, e[32] = T, e[33] = $, e[34] = K) : K = e[34];
  let G;
  e[35] !== w || e[36] !== S || e[37] !== _ || e[38] !== W ? (G = _ ? e3(Ys.Entry, {
    description: `Automatically index repositories to speed up Grep searches. All data is stored locally.${S ? " Managed by your organization." : ""}`,
    disabled: S,
    label: "Index Repositories for Instant Grep",
    searchAliases: ["grep", "search", "instant grep"],
    children: e3(Tv, {
      checked: w,
      onCheckedChange: W
    })
  }) : null, e[35] = w, e[36] = S, e[37] = _, e[38] = W, e[39] = G) : G = e[39];
  let Y;
  return e[40] !== G || e[41] !== z || e[42] !== K ? (Y = L9i(Ys.Root, {
    accessibleLabel: "Codebase options",
    children: [z, K, G]
  }), e[40] = G, e[41] = z, e[42] = K, e[43] = Y) : Y = e[43], Y;
}
function DUw(t) {
  return {
    teamId: t.aiSettings.teamIds?.[0]
  };
}
function NUw() {
  const t = ken(29),
    e = Qe(ia),
    n = ILv(),
    {
      hierarchicalControlled: i,
      hierarchicalEnabled: r,
      symlinksControlled: s,
      symlinksEnabled: o
    } = t6(e, LUw);
  let a;
  t[0] !== e ? (a = k => {
    e.setApplicationUserPersistentStorage("cursorIgnore", {
      ...e.applicationUserPersistentStorage.cursorIgnore,
      ...k
    });
  }, t[0] = e, t[1] = a) : a = t[1];
  const l = a,
    c = `Apply .cursorignore files to all subdirectories${i ? " (controlled by admin)" : ""}. Changing this setting requires restarting Cursor.`;
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = ["cursorignore", "hierarchical", "subdirectories"], t[2] = u) : u = t[2];
  let d;
  t[3] !== i || t[4] !== l || t[5] !== n ? (d = k => {
    i || (l({
      hierarchicalEnabled: k
    }), n("hierarchical_cursor_ignore", "context", k));
  }, t[3] = i, t[4] = l, t[5] = n, t[6] = d) : d = t[6];
  let h;
  t[7] !== r || t[8] !== d ? (h = e3(Tv, {
    checked: r,
    onCheckedChange: d
  }), t[7] = r, t[8] = d, t[9] = h) : h = t[9];
  let p;
  t[10] !== i || t[11] !== c || t[12] !== h ? (p = e3(Ys.Entry, {
    description: c,
    disabled: i,
    label: "Hierarchical Cursor Ignore",
    searchAliases: u,
    children: h
  }), t[10] = i, t[11] = c, t[12] = h, t[13] = p) : p = t[13];
  const f = `Use with caution. Skip symlinks during .cursorignore file discovery. Enable only when all .cursorignore files are reachable without symlinks${s ? " (controlled by admin)" : ""}. Changing this setting requires restarting Cursor.`;
  let g;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (g = ["cursorignore", "symlinks"], t[14] = g) : g = t[14];
  let _;
  t[15] !== l || t[16] !== s || t[17] !== n ? (_ = k => {
    s || (l({
      ignoreSymlinks: k
    }), n("ignore_symlinks_cursor_ignore", "context", k));
  }, t[15] = l, t[16] = s, t[17] = n, t[18] = _) : _ = t[18];
  let b;
  t[19] !== o || t[20] !== _ ? (b = e3(Tv, {
    checked: o,
    onCheckedChange: _
  }), t[19] = o, t[20] = _, t[21] = b) : b = t[21];
  let y;
  t[22] !== s || t[23] !== f || t[24] !== b ? (y = e3(Ys.Entry, {
    description: f,
    disabled: s,
    label: "Ignore Symlinks in Cursor Ignore Search",
    searchAliases: g,
    children: b
  }), t[22] = s, t[23] = f, t[24] = b, t[25] = y) : y = t[25];
  let S;
  return t[26] !== y || t[27] !== p ? (S = L9i(Ys.Root, {
    accessibleLabel: "Ignore Files",
    children: [p, y]
  }), t[26] = y, t[27] = p, t[28] = S) : S = t[28], S;
}
function LUw(t) {
  const e = t.teamAdminSettings?.cursorIgnore;
  return {
    hierarchicalControlled: e?.hierarchicalEnabled === !0,
    hierarchicalEnabled: (e?.hierarchicalEnabled || t.cursorIgnore?.hierarchicalEnabled) ?? !1,
    symlinksControlled: e?.ignoreSymlinks === !0,
    symlinksEnabled: (e?.ignoreSymlinks || t.cursorIgnore?.ignoreSymlinks) ?? !1
  };
}
function xLv(t, e) {
  const n = ken(13),
    i = Qe(fi);
  let r;
  n[0] !== t || n[1] !== i || n[2] !== e ? (r = () => IMn(i, t, e), n[0] = t, n[1] = i, n[2] = e, n[3] = r) : r = n[3];
  const s = r;
  let o;
  n[4] !== t || n[5] !== i ? (o = d => {
    const h = i.onDidChangeConfiguration(p => {
      p.affectsConfiguration(t) && d();
    });
    return () => h.dispose();
  }, n[4] = t, n[5] = i, n[6] = o) : o = n[6];
  const a = RUw(o, s, s);
  let l;
  n[7] !== t || n[8] !== i ? (l = d => {
    i_s(i, t, d);
  }, n[7] = t, n[8] = i, n[9] = l) : l = n[9];
  const c = l;
  let u;
  return n[10] !== c || n[11] !== a ? (u = [a, c], n[10] = c, n[11] = a, n[12] = u) : u = n[12], u;
}
function OUw(t) {
  const e = Number(t);
  return Number.isFinite(e) ? Math.max(DDs, Math.floor(e)) : DDs;
}
function ALv(t) {
  const e = ken(11),
    {
      ariaLabel: n,
      disabled: i,
      onCommit: r,
      value: s
    } = t;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "glass-6s0dn4 glass-jbqb8w glass-2kampu glass-9afaxg glass-hnkhp4 glass-7asvek glass-1jfuf7k glass-illscj glass-1l09f48 glass-vv26sj glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-1043rbw glass-9f619 glass-78zum5 glass-1sgr4qk glass-q1dxzn"
    },
    1: {
      className: "glass-6s0dn4 glass-jbqb8w glass-2kampu glass-9afaxg glass-hnkhp4 glass-7asvek glass-1jfuf7k glass-illscj glass-1l09f48 glass-vv26sj glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-1043rbw glass-9f619 glass-78zum5 glass-1sgr4qk glass-q1dxzn glass-1h6gzvc glass-byyjgo"
    }
  }, e[0] = o) : o = e[0];
  const a = o[!!i << 0];
  let l;
  e[1] !== r ? (l = d => {
    const h = OUw(d.currentTarget.value);
    d.currentTarget.value = String(h), r(h);
  }, e[1] = r, e[2] = l) : l = e[2];
  let c;
  e[3] !== n || e[4] !== i || e[5] !== l || e[6] !== s ? (c = e3("input", {
    className: "glass-tilpmw glass-jbqb8w glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-9f619 glass-1wd3ewq glass-jb2p0i glass-1wm8ruf glass-17rw0jw glass-19v9tvf glass-1t137rt glass-exx8yu glass-1ug7bdz glass-18d9i69 glass-11iknt3 glass-h8yej3",
    "aria-label": n,
    autoComplete: "off",
    defaultValue: s,
    disabled: i,
    min: DDs,
    onBlur: l,
    onKeyDown: FUw,
    spellCheck: !1,
    type: "number"
  }, s), e[3] = n, e[4] = i, e[5] = l, e[6] = s, e[7] = c) : c = e[7];
  let u;
  return e[8] !== a || e[9] !== c ? (u = e3("div", {
    ...a,
    children: c
  }), e[8] = a, e[9] = c, e[10] = u) : u = e[10], u;
}
function FUw(t) {
  t.key === "Enter" && t.currentTarget.blur();
}
function BUw() {
  const t = ken(44),
    e = Qe(yi),
    n = ILv(),
    i = qO(e, "glassWorkspaceLspEnabled") ?? !1,
    r = qO(e, "glassWorkspaceLspWorktreesEnabled") ?? !1,
    [s, o] = xLv(jni, X9t),
    [a, l] = xLv($ni, X9t);
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = ["language server", "code intelligence"], t[0] = c) : c = t[0];
  let u;
  t[1] !== e || t[2] !== n ? (u = j => {
    gg(e, "glassWorkspaceLspEnabled", j), n("lsp_enabled", "indexing", j);
  }, t[1] = e, t[2] = n, t[3] = u) : u = t[3];
  let d;
  t[4] !== i || t[5] !== u ? (d = e3(Ys.Entry, {
    description: "Enable language server by default to provide code intelligence in workspaces",
    label: "Enable LSPs",
    searchAliases: c,
    children: e3(Tv, {
      checked: i,
      onCheckedChange: u
    })
  }), t[4] = i, t[5] = u, t[6] = d) : d = t[6];
  const h = !i;
  let p;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (p = ["language server", "worktree"], t[7] = p) : p = t[7];
  let f;
  t[8] !== e || t[9] !== n ? (f = j => {
    gg(e, "glassWorkspaceLspWorktreesEnabled", j), n("lsp_worktrees_enabled", "indexing", j);
  }, t[8] = e, t[9] = n, t[10] = f) : f = t[10];
  let g;
  t[11] !== r || t[12] !== f ? (g = e3(Tv, {
    checked: r,
    onCheckedChange: f
  }), t[11] = r, t[12] = f, t[13] = g) : g = t[13];
  let _;
  t[14] !== h || t[15] !== g ? (_ = e3(Ys.Entry, {
    description: "Enable language server by default to provide code intelligence in agent worktree workspaces",
    disabled: h,
    label: "Enable LSPs for Worktrees",
    searchAliases: p,
    children: g
  }), t[14] = h, t[15] = g, t[16] = _) : _ = t[16];
  const b = !i;
  let y;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (y = ["language server", "local", "limit"], t[17] = y) : y = t[17];
  const S = !i;
  let k;
  t[18] !== o || t[19] !== n ? (k = j => {
    o(j), n("lsp_max_local_workspaces", "indexing", j);
  }, t[18] = o, t[19] = n, t[20] = k) : k = t[20];
  let w;
  t[21] !== s || t[22] !== S || t[23] !== k ? (w = e3(ALv, {
    ariaLabel: "Maximum Local LSP Workspaces",
    disabled: S,
    onCommit: k,
    value: s
  }), t[21] = s, t[22] = S, t[23] = k, t[24] = w) : w = t[24];
  let T;
  t[25] !== w || t[26] !== b ? (T = e3(Ys.Entry, {
    description: "Maximum local workspaces that can run language servers at the same time",
    disabled: b,
    label: "Maximum Local LSP Workspaces",
    searchAliases: y,
    children: w
  }), t[25] = w, t[26] = b, t[27] = T) : T = t[27];
  const I = !i;
  let A;
  t[28] === Symbol.for("react.memo_cache_sentinel") ? (A = ["language server", "remote", "SSH", "limit"], t[28] = A) : A = t[28];
  const P = !i;
  let M;
  t[29] !== l || t[30] !== n ? (M = j => {
    l(j), n("lsp_max_remote_workspaces", "indexing", j);
  }, t[29] = l, t[30] = n, t[31] = M) : M = t[31];
  let N;
  t[32] !== a || t[33] !== P || t[34] !== M ? (N = e3(ALv, {
    ariaLabel: "Maximum Remote LSP Workspaces",
    disabled: P,
    onCommit: M,
    value: a
  }), t[32] = a, t[33] = P, t[34] = M, t[35] = N) : N = t[35];
  let O;
  t[36] !== I || t[37] !== N ? (O = e3(Ys.Entry, {
    description: "Maximum remote workspaces that can run language servers at the same time",
    disabled: I,
    label: "Maximum Remote LSP Workspaces",
    searchAliases: A,
    children: N
  }), t[36] = I, t[37] = N, t[38] = O) : O = t[38];
  let U;
  return t[39] !== T || t[40] !== O || t[41] !== d || t[42] !== _ ? (U = e3("div", {
    id: r_l,
    children: e3(Cg, {
      title: "LSP",
      children: L9i(Ys.Root, {
        accessibleLabel: "LSP",
        children: [d, _, T, O]
      })
    })
  }), t[39] = T, t[40] = O, t[41] = d, t[42] = _, t[43] = U) : U = t[43], U;
}
var DDs,
  RLv = L({
    "indexing-config.react.js"() {
      "use strict";

      E(), Rt(), ba(), Lt(), VJ(), Ja(), wu(), QIt(), oEe(), UO(), Ss(), Gpe(), SSf(), Rs(), TUw(), IUw(), qye(), _d(), bd(), ao(), $De(), pN(), jDe(), Nc(), ds(), ur(), fs(), Gs(), kc(), er(), wr(), DDs = 0;
    }
  });
function PLv(t) {
  return t.visibleInRoutedModelView !== !0 && t.name !== "default";
}
function UUw(t, e) {
  const n = new Set(e),
    i = [],
    r = [];
  for (const s of t) PLv(s) && (n.has(s.name) ? i : r).push(s.name);
  return {
    enabledModels: i,
    disabledModels: r
  };
}
var MLv = L({
  "modelsSettingsSnapshot.js"() {
    "use strict";

    E();
  }
});
function jUw(t, e) {
  const n = t.trim();
  if (n.length === 0) return {
    valid: !1,
    error: "Model name cannot be empty."
  };
  const i = e?.relaxLengthLimit ? NLv : DLv;
  if (n.length > i) return {
    valid: !1,
    error: `Model name must be at most ${i} characters.`
  };
  if (/[\x00-\x1f\x7f]/.test(n)) return {
    valid: !1,
    error: "Model name cannot contain control characters."
  };
  for (const {
    pattern: r,
    keyPrefix: s
  } of FLv) if (r.test(n)) return {
    valid: !1,
    error: s !== void 0 ? LLv(s) : OLv
  };
  return {
    valid: !0,
    trimmed: n
  };
}
var DLv,
  NLv,
  h2t,
  LLv,
  OLv,
  FLv,
  $Uw = L({
    "validateCustomModelName.js"() {
      "use strict";

      E(), DLv = 128, NLv = 2048, h2t = "[A-Za-z0-9_-]{20,}", LLv = t => `Sensitive key ${t}... detected. Please enter only the model name.`, OLv = "Model name looks like a URL or secret. Please enter only the model name.", FLv = [{
        pattern: /:\/\//i
      }, {
        pattern: /api[_-]?key\s*=/i
      }, {
        pattern: /secret\s*=/i
      }, {
        pattern: /password\s*=/i
      }, {
        pattern: /connection\s*=/i
      }, {
        pattern: /token\s*=/i
      }, {
        pattern: /bearer\s+/i
      }, {
        pattern: new RegExp(`sk-proj-${h2t}`, "i"),
        keyPrefix: "sk-proj-"
      }, {
        pattern: /sk-[A-Za-z0-9]{32,}/,
        keyPrefix: "sk-"
      }, {
        pattern: new RegExp(`sk-ant-api\\d+-${h2t}`, "i"),
        keyPrefix: "sk-ant-api"
      }, {
        pattern: new RegExp(`AIzaSy${h2t}`, "i"),
        keyPrefix: "AIzaSy"
      }, {
        pattern: /\|sk-[A-Za-z0-9]{20,}/,
        keyPrefix: "|sk-"
      }, {
        pattern: new RegExp(`xai-${h2t}`, "i"),
        keyPrefix: "xai-"
      }, {
        pattern: /cr_[A-Za-z0-9]{40,}/,
        keyPrefix: "cr_"
      }, {
        pattern: new RegExp("sk-or-v\\d+-[A-Za-z0-9]{20,}", "i"),
        keyPrefix: "sk-or-v"
      }, {
        pattern: new RegExp(`sk-kimi-${h2t}`, "i"),
        keyPrefix: "sk-kimi-"
      }, {
        pattern: new RegExp(`sk-reapi-${h2t}`, "i"),
        keyPrefix: "sk-reapi-"
      }, {
        pattern: new RegExp(`sk-rwyk${h2t}`, "i"),
        keyPrefix: "sk-rwyk"
      }, {
        pattern: new RegExp("sk-cqu[a-z0-9]{20,}", "i"),
        keyPrefix: "sk-cqu"
      }, {
        pattern: new RegExp("sk-acw-[A-Za-z0-9-]{20,}", "i"),
        keyPrefix: "sk-acw-"
      }];
    }
  });
function HUw(t) {
  if (!(t.clientDisplayName !== void 0 || t.variants.length === 0)) return R0n({
    modelId: t.name,
    parameters: []
  }, [t], !1);
}
function WUw({
  dismissed: t,
  membershipType: e,
  useProviderKey: n
}) {
  return e !== Ur.FREE && n && !t;
}
function GUw({
  membershipType: t,
  subscriptionStatus: e
}) {
  switch (t) {
    case Ur.PRO:
      return "Pro ";
    case Ur.PRO_PLUS:
      return e === "trialing" ? "Pro+ Trial " : "Pro+ ";
    case Ur.ULTRA:
      return "Ultra ";
    case Ur.ENTERPRISE:
      return "Enterprise ";
    case Ur.FREE_TRIAL:
      return "Pro Trial ";
    case Ur.PRO_STUDENT:
      return "Student ";
    case Ur.EXPRESS:
      return "Express ";
    case Ur.PREMIUM:
      return "Premium ";
    case Ur.PLUS:
      return "Plus ";
    case Ur.SUPER:
      return "Super ";
    case Ur.UNIFIED_ULTRA:
      return "Ultra ";
    case Ur.FREE:
      return "";
    default:
      {
        const n = t;
        return "";
      }
  }
}
function Trc(t, e) {
  return e.startsWith("ap-") ? t.replace("us.", "apac.") : e.startsWith("eu-") ? t.replace("us.", "eu.") : e.startsWith("ca-") ? t.replace("us.", "ca.") : t;
}
function qUw(t, e, n) {
  return [...t].sort((i, r) => {
    const s = e.has(n(i)),
      o = e.has(n(r));
    return s === o ? 0 : s ? -1 : 1;
  });
}
function zUw(t, e, n) {
  const i = t.map(n).filter(s => e.has(s)),
    r = t.map(n).filter(s => !e.has(s));
  return new Set([...i, ...r.slice(0, Math.max(3, 5 - i.length))]);
}
function VUw(t, e) {
  return t.find(n => n.name === e || n.clientDisplayName === e || n.serverModelName === e);
}
function KUw({
  aiSettingsService: t,
  loggerService: e,
  reactiveStorageService: n
}) {
  const i = n.applicationUserPersistentStorage;
  if (i.useClaudeKey) for (const r of AJa) t.removeModel(r);
  if (i.useGoogleKey) for (const r of RJa) t.removeModel(r);
  if (i.bedrockState?.useBedrock) {
    const r = i.bedrockState.region ?? "";
    for (const s of PJa) t.removeModel(s), t.removeUserAddedModel(Trc(s, r));
  }
  YMf({
    isLocalMode: Rl.localMode
  }) && i.useOpenAIKey && (U1l(e, "[local-agent][settings] source=admin-policy action=disable-openai-key byokDisabled=true previousUseOpenAIKey=true"), n.setApplicationUserPersistentStorage("useOpenAIKey", !1)), i.useClaudeKey && n.setApplicationUserPersistentStorage("useClaudeKey", !1), i.useGoogleKey && n.setApplicationUserPersistentStorage("useGoogleKey", !1), i.azureState?.useAzure && n.setApplicationUserPersistentStorage("azureState", {
    ...i.azureState,
    useAzure: !1
  }), i.bedrockState?.useBedrock && n.setApplicationUserPersistentStorage("bedrockState", {
    ...i.bedrockState,
    useBedrock: !1
  });
}
var NDs = L({
  "models-config.helpers.js"() {
    "use strict";

    E(), Rt(), ym(), Hm(), Xps(), cMe(), Rs();
  }
});
import { c as BLv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ULv, useRef as U6n, useState as rYe } from "./react-runtime/react/esm-index-production.js";
import { jsx as i6, jsxs as j6n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YUw(t) {
  const e = BLv(12),
    {
      displayName: n,
      opacityReduced: i,
      tooltipMarkdown: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "glass-3nfvp2 glass-1pha0wt glass-17d4w8g glass-euugli glass-uxw1ft"
    },
    1: {
      className: "glass-3nfvp2 glass-1pha0wt glass-17d4w8g glass-euugli glass-uxw1ft glass-197sbye"
    }
  }, e[0] = s) : s = e[0];
  const o = s[!!i << 0],
    a = r === void 0 ? void 0 : 0;
  let l;
  e[1] !== n ? (l = i6(hT, {
    allowHtml: !0,
    allowIcons: !0,
    dangerouslySkipSanitization: !0,
    size: "sm",
    children: n
  }), e[1] = n, e[2] = l) : l = e[2];
  let c;
  e[3] !== o || e[4] !== a || e[5] !== l ? (c = i6("span", {
    ...o,
    tabIndex: a,
    children: l
  }), e[3] = o, e[4] = a, e[5] = l, e[6] = c) : c = e[6];
  const u = c;
  if (r === void 0) return u;
  let d;
  e[7] !== r ? (d = () => i6(hT, {
    allowHtml: !0,
    allowIcons: !0,
    dangerouslySkipSanitization: !0,
    gfm: !1,
    size: "sm",
    children: r
  }), e[7] = r, e[8] = d) : d = e[8];
  let h;
  return e[9] !== u || e[10] !== d ? (h = i6(Cs, {
    content: d,
    placement: "left",
    width: 150,
    children: u
  }), e[9] = u, e[10] = d, e[11] = h) : h = e[11], h;
}