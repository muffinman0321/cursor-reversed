function _5k() {
  const e = qi(ju),
    t = P6m(),
    [n, i] = Ece("agentBranchPrefix"),
    r = w6m(n === ""),
    s = w6m(!1);
  sBk(() => {
    if (!r.current) return;
    let a = !1;
    return (async () => {
      try {
        const u = (await (await e.backgroundComposerClient()).getBackgroundComposerUserSettings({})).branchPrefix ?? "";
        if (a || s.current || u.trim() === "") return;
        i(u);
      } catch {}
    })(), () => {
      a = !0;
    };
  }, [e, i]);
  const o = rBk(a => {
    const c = a.trim();
    s.current = !0, i(c), (async () => {
      try {
        await e.updateBackgroundComposerUserSettings({
          branchPrefix: c
        });
      } catch {}
    })(), t("branch_prefix", "git", c || "cursor/");
  }, [e, i, t]);
  return UB(Vv, {
    title: "Branches",
    children: UB(to.Root, {
      accessibleLabel: "Branches",
      children: UB(to.Entry, {
        description: "Prefix for new branches created by Agent (e.g., cursor/, username/)",
        label: "Branch Prefix",
        children: UB(Zme, {
          ariaLabel: "Branch Prefix",
          onCommit: o,
          persistedValue: n,
          placeholder: "cursor/"
        })
      })
    })
  });
}
I(), mi(), xo(), ut();
import { c as cDt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as b5k, useState as y5k, useSyncExternalStore as S5k } from "./react-runtime/react/esm-index-production.js";
Na(), sd(), Q$e(), V2(), ea(), sz(), DEh(), wo(), I(), mi(), ro(), xo(), Na(), ap(), V2(), ea();
import { c as iNa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as L6m, useState as k5k, useSyncExternalStore as w5k } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { c as C5k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as T5k } from "./react-runtime/react/esm-index-production.js";
import { jsx as rNa, jsxs as N6m } from "./react-runtime/react/esm-jsx-runtime-production.js";
function E5k(e) {
  const t = C5k(25),
    {
      ariaLabel: n,
      elementName: i,
      elements: r,
      onChange: s,
      placeholder: o
    } = e,
    [a, c] = T5k("");
  let l;
  t[0] !== a || t[1] !== r || t[2] !== s ? (l = () => {
    const E = a.trim();
    E === "" || r.includes(E) || (s([...r, E]), c(""));
  }, t[0] = a, t[1] = r, t[2] = s, t[3] = l) : l = t[3];
  const u = l;
  let h;
  t[4] !== u || t[5] !== a || t[6] !== r || t[7] !== s ? (h = E => {
    if (E.key === "Enter") {
      E.preventDefault(), u();
      return;
    }
    if (E.key === "Escape") {
      c("");
      return;
    }
    E.key === "Backspace" && a === "" && r.length > 0 && (E.preventDefault(), s(r.slice(0, -1)));
  }, t[4] = u, t[5] = a, t[6] = r, t[7] = s, t[8] = h) : h = t[8];
  const p = h;
  let g;
  t[9] !== r || t[10] !== s ? (g = E => {
    const x = E.currentTarget.value;
    if (!x.includes(",")) {
      c(x);
      return;
    }
    const A = x.split(","),
      M = A.pop() ?? "",
      D = [];
    for (const L of A) {
      const O = L.trim();
      O !== "" && !r.includes(O) && !D.includes(O) && D.push(O);
    }
    D.length > 0 && s([...r, ...D]), c(M);
  }, t[9] = r, t[10] = s, t[11] = g) : g = t[11];
  const f = g;
  let v;
  t[12] !== i || t[13] !== r || t[14] !== s ? (v = r.map(E => N6m("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-193iq5w glass-493x5y glass-g31tg3 glass-b6dno7 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1e1y6u3 glass-19aaqeu glass-1wm8ruf glass-19ji09o glass-t1j8c4",
    children: [rNa("span", {
      className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-jlip5",
      children: E
    }), rNa(rp, {
      "aria-label": `Remove ${i} ${E}`,
      frame: "content",
      icon: "x",
      onClick: () => {
        s(r.filter(x => x !== E));
      },
      size: "sm"
    })]
  }, E)), t[12] = i, t[13] = r, t[14] = s, t[15] = v) : v = t[15];
  const b = o ?? `Add ${i}...`;
  let y;
  t[16] !== n || t[17] !== a || t[18] !== f || t[19] !== p || t[20] !== b ? (y = rNa("input", {
    className: "glass-1iyjqo2 glass-s83m0k glass-mffmm9 glass-qhi6e2 glass-1a6rlst glass-9f619 glass-c342km glass-ng3xce glass-1a2a7pz glass-jbqb8w glass-1wd3ewq glass-1wm8ruf glass-spwq11 glass-exx8yu glass-14ndyrl glass-18d9i69 glass-1e7ydrk glass-1bh5w5",
    "aria-label": n,
    onChange: f,
    onKeyDown: p,
    placeholder: b,
    type: "text",
    value: a
  }), t[16] = n, t[17] = a, t[18] = f, t[19] = p, t[20] = b, t[21] = y) : y = t[21];
  let w;
  return t[22] !== v || t[23] !== y ? (w = N6m("div", {
    className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-137clkk glass-h8yej3 glass-euugli glass-493x5y glass-14ndyrl glass-b6dno7 glass-1e7ydrk glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1egrocn glass-1043rbw glass-18gyud7",
    children: [v, y]
  }), t[22] = v, t[23] = y, t[24] = w) : w = t[24], w;
}
ao(), Ec();
import { jsx as KH, Fragment as O6m, jsxs as sNa } from "./react-runtime/react/esm-jsx-runtime-production.js";
var I5k = 3e4,
  x5k = "editor.action.inlineSuggest.acceptNextWord",
  A5k = "Alt+]",
  R5k = [],
  M5k = {
    patternField: {
      ks0D6T: "glass-x0rg4r",
      $$css: !0
    }
  };
function D5k() {
  const e = iNa(5),
    t = qi(Co),
    [, n] = k5k(0);
  let i;
  e[0] !== t || e[1] !== n ? (i = () => {
    const s = t.onChangeEffectManuallyDisposed({
      deps: [() => t.applicationUserPersistentStorage.cppEnabled, () => t.applicationUserPersistentStorage.cppTriggerInComments, () => t.applicationUserPersistentStorage.cppShowWhitespaceOnlyChanges, () => t.applicationUserPersistentStorage.cppAutoImportEnabled, () => t.applicationUserPersistentStorage.userHasEnabledImportPredictionForPython, () => t.applicationUserPersistentStorage.cppIgnorePatterns, () => t.applicationUserPersistentStorage.backendHasDisabledCppAutoImport, () => t.applicationUserPersistentStorage.cppConfig?.isOn, () => t.applicationUserPersistentStorage.cppConfig?.importPredictionConfig?.pythonEnabled],
      onChange: () => {
        n(P5k);
      }
    });
    return () => s.dispose();
  }, e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  let r;
  e[3] !== t ? (r = [t], e[3] = t, e[4] = r) : r = e[4], L6m(i, r);
}
function P5k(e) {
  return e + 1;
}
function L5k(e) {
  const t = iNa(5),
    n = qi(Yr);
  let i;
  t[0] !== e || t[1] !== n ? (i = () => n.lookupKeybinding(e)?.getLabel() ?? void 0, t[0] = e, t[1] = n, t[2] = i) : i = t[2];
  const r = i;
  let s;
  return t[3] !== n ? (s = o => {
    const a = n.onDidUpdateKeybindings(o);
    return () => a.dispose();
  }, t[3] = n, t[4] = s) : s = t[4], w5k(s, r, r);
}
function N5k() {
  const e = iNa(32),
    t = qi(Co),
    n = qi(jh),
    i = b0(D2),
    r = b0(itt);
  D5k();
  const s = t.applicationUserPersistentStorage;
  let o, a;
  e[0] !== i ? (o = () => {
    if (i === void 0) return;
    i.keepCppModelStateUpdated();
    const B = rn.setInterval(() => {
      i.keepCppModelStateUpdated();
    }, I5k);
    return () => {
      rn.clearInterval(B);
    };
  }, a = [i], e[0] = i, e[1] = o, e[2] = a) : (o = e[1], a = e[2]), L6m(o, a);
  const [c, l] = zH(E_n, !1),
    u = L5k(x5k) ?? A5k;
  let h;
  e[3] !== t || e[4] !== n ? (h = B => {
    n.publicLogCapture(B ? "cpp.clicked.enabled" : "cpp.clicked.disabled"), t.setApplicationUserPersistentStorage("cppEnabled", B);
  }, e[3] = t, e[4] = n, e[5] = h) : h = e[5];
  const p = h,
    g = s.cppEnabled === !0,
    f = s.cppConfig?.isOn === !1,
    v = s.backendHasDisabledCppAutoImport === !0,
    b = s.cppConfig?.importPredictionConfig?.pythonEnabled === !0,
    y = s.cppAutoImportEnabled ?? !1,
    w = b ? "TypeScript and Python" : "TypeScript",
    E = y && !b,
    x = !(v && s.cppAutoImportEnabled === void 0),
    A = s.cppIgnorePatterns ?? R5k,
    M = f ? v ? "CPP and auto-imports are temporarily disabled" : "CPP is temporarily disabled" : v ? "Auto-imports are temporarily disabled" : void 0;
  let D;
  e[6] !== g || e[7] !== p ? (D = KH(to.Entry, {
    description: "Context-aware, multi-line suggestions around your cursor based on recent edits",
    label: "Cursor Tab",
    children: KH(hb, {
      checked: g,
      onCheckedChange: p
    })
  }), e[6] = g, e[7] = p, e[8] = D) : D = e[8];
  let L;
  e[9] !== u || e[10] !== y || e[11] !== w || e[12] !== g || e[13] !== c || e[14] !== A || e[15] !== r || e[16] !== t || e[17] !== l || e[18] !== x || e[19] !== E || e[20] !== s.cppShowWhitespaceOnlyChanges || e[21] !== s.cppTriggerInComments || e[22] !== s.userHasEnabledImportPredictionForPython ? (L = g ? sNa(O6m, {
    children: [KH(to.Entry, {
      description: `Accept the next word of a suggestion via ${u}`,
      label: "Partial Accepts",
      labelAccessory: KH(Zh, {
        content: `Keybinding: ${u}`,
        placement: "top",
        children: KH("button", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1146j2 glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-19aaqeu",
          "aria-label": `Partial Accepts keybinding: ${u}`,
          type: "button",
          children: KH(ki, {
            "aria-hidden": !0,
            name: "info",
            size: "sm"
          })
        })
      }),
      children: KH(hb, {
        checked: c,
        onCheckedChange: l
      })
    }), KH(to.Entry, {
      description: "Allow Tab to trigger while in a comment region",
      label: "Suggestions While Commenting",
      children: KH(hb, {
        checked: s.cppTriggerInComments === !0,
        onCheckedChange: B => {
          t.setApplicationUserPersistentStorage("cppTriggerInComments", B);
        }
      })
    }), KH(to.Entry, {
      description: "Suggest edits like new lines and indentation that modify whitespace only",
      label: "Whitespace-Only Suggestions",
      children: KH(hb, {
        checked: s.cppShowWhitespaceOnlyChanges === !0,
        onCheckedChange: B => {
          t.setApplicationUserPersistentStorage("cppShowWhitespaceOnlyChanges", B);
        }
      })
    }), x ? KH(to.Entry, {
      description: `Automatically import necessary modules for ${w}`,
      label: "Imports",
      children: KH(hb, {
        checked: y,
        onCheckedChange: B => {
          B || r?.hideShownImport(), t.setApplicationUserPersistentStorage("cppAutoImportEnabled", B);
        }
      })
    }) : null, x && E ? KH(to.Entry, {
      description: "Enable auto import for Python. This is a beta feature.",
      label: "Auto Import for Python",
      labelAccessory: KH(E7t, {
        size: "sm",
        children: "BETA"
      }),
      children: KH(hb, {
        checked: s.userHasEnabledImportPredictionForPython ?? !1,
        onCheckedChange: B => {
          t.setApplicationUserPersistentStorage("userHasEnabledImportPredictionForPython", B);
        }
      })
    }) : null, KH(to.Entry, {
      align: "top",
      description: "Glob patterns for files where Cursor Tab will not suggest",
      label: "Ignored Files",
      trailingStyle: M5k.patternField,
      children: KH(E5k, {
        ariaLabel: "Ignored Files",
        elementName: "pattern",
        elements: A,
        onChange: B => {
          t.setApplicationUserPersistentStorage("cppIgnorePatterns", B);
        },
        placeholder: "e.g., *.md, **/generated/**"
      })
    })]
  }) : null, e[9] = u, e[10] = y, e[11] = w, e[12] = g, e[13] = c, e[14] = A, e[15] = r, e[16] = t, e[17] = l, e[18] = x, e[19] = E, e[20] = s.cppShowWhitespaceOnlyChanges, e[21] = s.cppTriggerInComments, e[22] = s.userHasEnabledImportPredictionForPython, e[23] = L) : L = e[23];
  let O;
  e[24] !== D || e[25] !== L ? (O = sNa(to.Root, {
    accessibleLabel: "Cursor Tab",
    id: JDo,
    children: [D, L]
  }), e[24] = D, e[25] = L, e[26] = O) : O = e[26];
  let F;
  e[27] !== M ? (F = M !== void 0 ? KH("p", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-13ly8rp glass-g31tg3 glass-18d9i69 glass-43mhey glass-19aaqeu",
    children: M
  }) : null, e[27] = M, e[28] = F) : F = e[28];
  let H;
  return e[29] !== O || e[30] !== F ? (H = sNa(O6m, {
    children: [O, F]
  }), e[29] = O, e[30] = F, e[31] = H) : H = e[31], H;
}
I(), Fo();
var O5k = `# Add directories or file patterns to ignore during indexing (e.g. foo/ or *.csv)
`;
async function F5k({
  fileService: e,
  openerService: t,
  workspaceContextService: n
}) {
  const i = n.resolveRelativePath(".cursorignore");
  (await e.exists(i)) || (await e.createFile(i), await e.writeFile(i, Ai.wrap(new TextEncoder().encode(O5k)))), t.open(i);
}
jc(), Ul(), jr(), uP(), Ec(), wi(), Sn(), Wi(), tr(), lo(), Vn(), di();
import { jsx as zA, jsxs as LJn, Fragment as B5k } from "./react-runtime/react/esm-jsx-runtime-production.js";
var oNa = 0;
function U5k(e) {
  const t = cDt(12),
    {
      settingsWorkspace: n
    } = e,
    r = !!qi(nr).isGlass,
    s = r ? "constrained" : "fluid";
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = zA(Vv, {
    title: "Tab",
    children: zA(N5k, {})
  }), t[0] = o) : o = t[0];
  let a;
  t[1] !== r || t[2] !== n ? (a = zA("div", {
    id: "cursor-settings-codebase-indexing",
    children: zA(Vv, {
      title: "Codebase",
      children: zA($5k, {
        isGlass: r,
        settingsWorkspace: n
      })
    })
  }), t[1] = r, t[2] = n, t[3] = a) : a = t[3];
  let c;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (c = zA(Vv, {
    title: "Ignore Files",
    children: zA(W5k, {})
  }), t[4] = c) : c = t[4];
  let l;
  t[5] !== r ? (l = r ? zA(q5k, {}) : null, t[5] = r, t[6] = l) : l = t[6];
  let u;
  return t[7] !== r || t[8] !== s || t[9] !== a || t[10] !== l ? (u = LJn(Cce, {
    legacyScrollGutter: r,
    title: P1r.indexing,
    width: s,
    children: [o, a, c, l]
  }), t[7] = r, t[8] = s, t[9] = a, t[10] = l, t[11] = u) : u = t[11], u;
}
function F6m() {
  const e = cDt(2),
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
function $5k(e) {
  const t = cDt(44),
    {
      isGlass: n,
      settingsWorkspace: i
    } = e,
    r = qi(Wn),
    s = qi(Xs),
    o = Ou(i, qt),
    a = qi(Mc),
    c = qi(Mi),
    l = qi(ec),
    u = qi(zs),
    h = qi(Co),
    p = qi(hH),
    g = Ou(i, _n),
    f = qi(ei),
    {
      teamId: v
    } = PL(h, H5k),
    b = ST("instant_grep_indexing"),
    y = _j(g, "indexingGrepEnabled") ?? !0,
    [w] = ELa(i, wgt, !0);
  let E, x;
  if (t[0] !== o || t[1] !== w || t[2] !== y) {
    const te = o.inspect(wgt);
    E = te.policyValue !== void 0, x = MEh({
      configuredValue: w,
      inspection: te,
      legacyValue: y
    }), t[0] = o, t[1] = w, t[2] = y, t[3] = E, t[4] = x;
  } else E = t[3], x = t[4];
  const A = x,
    [M, D] = y5k(!1);
  let L, O;
  t[5] !== s || t[6] !== c || t[7] !== v ? (L = () => {
    if (v === void 0) return;
    let te = !1;
    return (async () => {
      const ee = await s.adminUnifiedJsonBlocklistPath(),
        ne = await c.exists(ee);
      te || D(ne);
    })(), () => {
      te = !0;
    };
  }, O = [s, c, v], t[5] = s, t[6] = c, t[7] = v, t[8] = L, t[9] = O) : (L = t[8], O = t[9]), b5k(L, O);
  let F;
  t[10] !== c || t[11] !== u || t[12] !== f ? (F = () => {
    F5k({
      fileService: c,
      openerService: u,
      workspaceContextService: f
    });
  }, t[10] = c, t[11] = u, t[12] = f, t[13] = F) : F = t[13];
  const H = F;
  let B;
  t[14] !== u || t[15] !== p ? (B = () => {
    (async () => {
      const te = await p.getEmbeddableFilesPath();
      te && u.open(te, {
        openToSide: !0
      });
    })();
  }, t[14] = u, t[15] = p, t[16] = B) : B = t[16];
  const G = B;
  let j;
  t[17] !== r || t[18] !== s || t[19] !== n || t[20] !== u ? (j = () => {
    (async () => {
      const te = await s.adminUnifiedJsonBlocklistPath();
      if (n) {
        await r.executeCommand("glass.openFileInStableTab", {
          uri: te.toJSON()
        });
        return;
      }
      u.open(te);
    })();
  }, t[17] = r, t[18] = s, t[19] = n, t[20] = u, t[21] = j) : j = t[21];
  const q = j;
  let z;
  t[22] !== o || t[23] !== a || t[24] !== l || t[25] !== A || t[26] !== g ? (z = te => {
    (async () => {
      if (te === A) return;
      const {
        confirmed: ee
      } = await a.confirm({
        type: _i.Info,
        message: k("indexingGrepRequiresReloadMessage", "Changing Instant Grep requires reloading the window."),
        detail: k("indexingGrepRequiresReloadDetail", "Press Reload Window to {0} Instant Grep now. Press Cancel to keep the current setting.", te ? "enable" : "disable"),
        primaryButton: k({
          key: "reloadWindowMnemonic",
          comment: ["&& denotes a mnemonic"]
        }, "&&Reload Window")
      });
      ee && (await Klr(o, wgt, te), Lv(g, "indexingGrepEnabled", te), await g.flush(TY.NONE), await l.reload());
    })();
  }, t[22] = o, t[23] = a, t[24] = l, t[25] = A, t[26] = g, t[27] = z) : z = t[27];
  const Y = z;
  let Z;
  t[28] !== H || t[29] !== n || t[30] !== G ? (Z = n ? null : zA(to.Entry, {
    description: LJn(B5k, {
      children: ["Files to exclude from indexing in addition to .gitignore.", " ", zA("button", {
        onClick: G,
        className: "glass-jbqb8w glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1heor9g glass-1ypdohk glass-jb2p0i glass-1qlqyl8 glass-15bjb6t glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-ujl8zx glass-rys4gj",
        type: "button",
        children: "View included files."
      })]
    }),
    label: "Ignore Files in .cursorignore",
    searchAliases: ["cursorignore", "ignore", "exclude"],
    children: zA(Sr, {
      onClick: H,
      size: "sm",
      variant: "ghost",
      children: "Edit"
    })
  }), t[28] = H, t[29] = n, t[30] = G, t[31] = Z) : Z = t[31];
  let X;
  t[32] !== M || t[33] !== q ? (X = M ? zA(to.Entry, {
    description: "Disable AI features in specific repositories based on file pattern",
    label: "Team-Level Repository Control",
    searchAliases: ["team", "repository", "allowlist", "blocklist"],
    children: zA(Sr, {
      onClick: q,
      size: "sm",
      variant: "ghost",
      children: "Edit"
    })
  }) : null, t[32] = M, t[33] = q, t[34] = X) : X = t[34];
  let K;
  t[35] !== A || t[36] !== E || t[37] !== b || t[38] !== Y ? (K = b ? zA(to.Entry, {
    description: `Automatically index repositories to speed up Grep searches. All data is stored locally.${E ? " Managed by your organization." : ""}`,
    disabled: E,
    label: "Index Repositories for Instant Grep",
    searchAliases: ["grep", "search", "instant grep"],
    children: zA(hb, {
      checked: A,
      onCheckedChange: Y
    })
  }) : null, t[35] = A, t[36] = E, t[37] = b, t[38] = Y, t[39] = K) : K = t[39];
  let Q;
  return t[40] !== K || t[41] !== Z || t[42] !== X ? (Q = LJn(to.Root, {
    accessibleLabel: "Codebase options",
    children: [Z, X, K]
  }), t[40] = K, t[41] = Z, t[42] = X, t[43] = Q) : Q = t[43], Q;
}
function H5k(e) {
  return {
    teamId: e.aiSettings.teamIds?.[0]
  };
}
function W5k() {
  const e = cDt(29),
    t = qi(Co),
    n = F6m(),
    {
      hierarchicalControlled: i,
      hierarchicalEnabled: r,
      symlinksControlled: s,
      symlinksEnabled: o
    } = PL(t, G5k);
  let a;
  e[0] !== t ? (a = x => {
    t.setApplicationUserPersistentStorage("cursorIgnore", {
      ...t.applicationUserPersistentStorage.cursorIgnore,
      ...x
    });
  }, e[0] = t, e[1] = a) : a = e[1];
  const c = a,
    l = `Apply .cursorignore files to all subdirectories${i ? " (controlled by admin)" : ""}. Changing this setting requires restarting Cursor.`;
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = ["cursorignore", "hierarchical", "subdirectories"], e[2] = u) : u = e[2];
  let h;
  e[3] !== i || e[4] !== c || e[5] !== n ? (h = x => {
    i || (c({
      hierarchicalEnabled: x
    }), n("hierarchical_cursor_ignore", "context", x));
  }, e[3] = i, e[4] = c, e[5] = n, e[6] = h) : h = e[6];
  let p;
  e[7] !== r || e[8] !== h ? (p = zA(hb, {
    checked: r,
    onCheckedChange: h
  }), e[7] = r, e[8] = h, e[9] = p) : p = e[9];
  let g;
  e[10] !== i || e[11] !== l || e[12] !== p ? (g = zA(to.Entry, {
    description: l,
    disabled: i,
    label: "Hierarchical Cursor Ignore",
    searchAliases: u,
    children: p
  }), e[10] = i, e[11] = l, e[12] = p, e[13] = g) : g = e[13];
  const f = `Use with caution. Skip symlinks during .cursorignore file discovery. Enable only when all .cursorignore files are reachable without symlinks${s ? " (controlled by admin)" : ""}. Changing this setting requires restarting Cursor.`;
  let v;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (v = ["cursorignore", "symlinks"], e[14] = v) : v = e[14];
  let b;
  e[15] !== c || e[16] !== s || e[17] !== n ? (b = x => {
    s || (c({
      ignoreSymlinks: x
    }), n("ignore_symlinks_cursor_ignore", "context", x));
  }, e[15] = c, e[16] = s, e[17] = n, e[18] = b) : b = e[18];
  let y;
  e[19] !== o || e[20] !== b ? (y = zA(hb, {
    checked: o,
    onCheckedChange: b
  }), e[19] = o, e[20] = b, e[21] = y) : y = e[21];
  let w;
  e[22] !== s || e[23] !== f || e[24] !== y ? (w = zA(to.Entry, {
    description: f,
    disabled: s,
    label: "Ignore Symlinks in Cursor Ignore Search",
    searchAliases: v,
    children: y
  }), e[22] = s, e[23] = f, e[24] = y, e[25] = w) : w = e[25];
  let E;
  return e[26] !== w || e[27] !== g ? (E = LJn(to.Root, {
    accessibleLabel: "Ignore Files",
    children: [g, w]
  }), e[26] = w, e[27] = g, e[28] = E) : E = e[28], E;
}
function G5k(e) {
  const t = e.teamAdminSettings?.cursorIgnore;
  return {
    hierarchicalControlled: t?.hierarchicalEnabled === !0,
    hierarchicalEnabled: (t?.hierarchicalEnabled || e.cursorIgnore?.hierarchicalEnabled) ?? !1,
    symlinksControlled: t?.ignoreSymlinks === !0,
    symlinksEnabled: (t?.ignoreSymlinks || e.cursorIgnore?.ignoreSymlinks) ?? !1
  };
}
function B6m(e, t) {
  const n = cDt(13),
    i = qi(qt);
  let r;
  n[0] !== e || n[1] !== i || n[2] !== t ? (r = () => kXt(i, e, t), n[0] = e, n[1] = i, n[2] = t, n[3] = r) : r = n[3];
  const s = r;
  let o;
  n[4] !== e || n[5] !== i ? (o = h => {
    const p = i.onDidChangeConfiguration(g => {
      g.affectsConfiguration(e) && h();
    });
    return () => p.dispose();
  }, n[4] = e, n[5] = i, n[6] = o) : o = n[6];
  const a = S5k(o, s, s);
  let c;
  n[7] !== e || n[8] !== i ? (c = h => {
    Klr(i, e, h);
  }, n[7] = e, n[8] = i, n[9] = c) : c = n[9];
  const l = c;
  let u;
  return n[10] !== l || n[11] !== a ? (u = [a, l], n[10] = l, n[11] = a, n[12] = u) : u = n[12], u;
}
function j5k(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(oNa, Math.floor(t)) : oNa;
}
function U6m(e) {
  const t = cDt(11),
    {
      ariaLabel: n,
      disabled: i,
      onCommit: r,
      value: s
    } = e;
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "glass-6s0dn4 glass-jbqb8w glass-2kampu glass-9afaxg glass-hnkhp4 glass-7asvek glass-1jfuf7k glass-illscj glass-1l09f48 glass-vv26sj glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-1043rbw glass-9f619 glass-78zum5 glass-1sgr4qk glass-q1dxzn"
    },
    1: {
      className: "glass-6s0dn4 glass-jbqb8w glass-2kampu glass-9afaxg glass-hnkhp4 glass-7asvek glass-1jfuf7k glass-illscj glass-1l09f48 glass-vv26sj glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-1043rbw glass-9f619 glass-78zum5 glass-1sgr4qk glass-q1dxzn glass-1h6gzvc glass-byyjgo"
    }
  }, t[0] = o) : o = t[0];
  const a = o[!!i << 0];
  let c;
  t[1] !== r ? (c = h => {
    const p = j5k(h.currentTarget.value);
    h.currentTarget.value = String(p), r(p);
  }, t[1] = r, t[2] = c) : c = t[2];
  let l;
  t[3] !== n || t[4] !== i || t[5] !== c || t[6] !== s ? (l = zA("input", {
    className: "glass-tilpmw glass-jbqb8w glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-9f619 glass-1wd3ewq glass-jb2p0i glass-1wm8ruf glass-17rw0jw glass-19v9tvf glass-1t137rt glass-exx8yu glass-1ug7bdz glass-18d9i69 glass-11iknt3 glass-h8yej3",
    "aria-label": n,
    autoComplete: "off",
    defaultValue: s,
    disabled: i,
    min: oNa,
    onBlur: c,
    onKeyDown: V5k,
    spellCheck: !1,
    type: "number"
  }, s), t[3] = n, t[4] = i, t[5] = c, t[6] = s, t[7] = l) : l = t[7];
  let u;
  return t[8] !== a || t[9] !== l ? (u = zA("div", {
    ...a,
    children: l
  }), t[8] = a, t[9] = l, t[10] = u) : u = t[10], u;
}
function V5k(e) {
  e.key === "Enter" && e.currentTarget.blur();
}
function q5k() {
  const e = cDt(44),
    t = qi(_n),
    n = F6m(),
    i = _j(t, "glassWorkspaceLspEnabled") ?? !1,
    r = _j(t, "glassWorkspaceLspWorktreesEnabled") ?? !1,
    [s, o] = B6m(Iis, v_n),
    [a, c] = B6m(xis, v_n);
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = ["language server", "code intelligence"], e[0] = l) : l = e[0];
  let u;
  e[1] !== t || e[2] !== n ? (u = j => {
    Lv(t, "glassWorkspaceLspEnabled", j), n("lsp_enabled", "indexing", j);
  }, e[1] = t, e[2] = n, e[3] = u) : u = e[3];
  let h;
  e[4] !== i || e[5] !== u ? (h = zA(to.Entry, {
    description: "Enable language server by default to provide code intelligence in workspaces",
    label: "Enable LSPs",
    searchAliases: l,
    children: zA(hb, {
      checked: i,
      onCheckedChange: u
    })
  }), e[4] = i, e[5] = u, e[6] = h) : h = e[6];
  const p = !i;
  let g;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (g = ["language server", "worktree"], e[7] = g) : g = e[7];
  let f;
  e[8] !== t || e[9] !== n ? (f = j => {
    Lv(t, "glassWorkspaceLspWorktreesEnabled", j), n("lsp_worktrees_enabled", "indexing", j);
  }, e[8] = t, e[9] = n, e[10] = f) : f = e[10];
  let v;
  e[11] !== r || e[12] !== f ? (v = zA(hb, {
    checked: r,
    onCheckedChange: f
  }), e[11] = r, e[12] = f, e[13] = v) : v = e[13];
  let b;
  e[14] !== p || e[15] !== v ? (b = zA(to.Entry, {
    description: "Enable language server by default to provide code intelligence in agent worktree workspaces",
    disabled: p,
    label: "Enable LSPs for Worktrees",
    searchAliases: g,
    children: v
  }), e[14] = p, e[15] = v, e[16] = b) : b = e[16];
  const y = !i;
  let w;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (w = ["language server", "local", "limit"], e[17] = w) : w = e[17];
  const E = !i;
  let x;
  e[18] !== o || e[19] !== n ? (x = j => {
    o(j), n("lsp_max_local_workspaces", "indexing", j);
  }, e[18] = o, e[19] = n, e[20] = x) : x = e[20];
  let A;
  e[21] !== s || e[22] !== E || e[23] !== x ? (A = zA(U6m, {
    ariaLabel: "Maximum Local LSP Workspaces",
    disabled: E,
    onCommit: x,
    value: s
  }), e[21] = s, e[22] = E, e[23] = x, e[24] = A) : A = e[24];
  let M;
  e[25] !== A || e[26] !== y ? (M = zA(to.Entry, {
    description: "Maximum local workspaces that can run language servers at the same time",
    disabled: y,
    label: "Maximum Local LSP Workspaces",
    searchAliases: w,
    children: A
  }), e[25] = A, e[26] = y, e[27] = M) : M = e[27];
  const D = !i;
  let L;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (L = ["language server", "remote", "SSH", "limit"], e[28] = L) : L = e[28];
  const O = !i;
  let F;
  e[29] !== c || e[30] !== n ? (F = j => {
    c(j), n("lsp_max_remote_workspaces", "indexing", j);
  }, e[29] = c, e[30] = n, e[31] = F) : F = e[31];
  let H;
  e[32] !== a || e[33] !== O || e[34] !== F ? (H = zA(U6m, {
    ariaLabel: "Maximum Remote LSP Workspaces",
    disabled: O,
    onCommit: F,
    value: a
  }), e[32] = a, e[33] = O, e[34] = F, e[35] = H) : H = e[35];
  let B;
  e[36] !== D || e[37] !== H ? (B = zA(to.Entry, {
    description: "Maximum remote workspaces that can run language servers at the same time",
    disabled: D,
    label: "Maximum Remote LSP Workspaces",
    searchAliases: L,
    children: H
  }), e[36] = D, e[37] = H, e[38] = B) : B = e[38];
  let G;
  return e[39] !== M || e[40] !== B || e[41] !== h || e[42] !== b ? (G = zA("div", {
    id: ZDo,
    children: zA(Vv, {
      title: "LSP",
      children: LJn(to.Root, {
        accessibleLabel: "LSP",
        children: [h, b, M, B]
      })
    })
  }), e[39] = M, e[40] = B, e[41] = h, e[42] = b, e[43] = G) : G = e[43], G;
}
I(), mi(), Na(), nIe(), WR(), ea(), eh(), nVt(), I1(), vB();
import { c as z5k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as K5k, useState as Y5k, useSyncExternalStore as X5k } from "./react-runtime/react/esm-index-production.js";
I();
function $6m(e) {
  return e.visibleInRoutedModelView !== !0 && e.name !== "default";
}
function Z5k(e, t) {
  const n = new Set(t),
    i = [],
    r = [];
  for (const s of e) $6m(s) && (n.has(s.name) ? i : r).push(s.name);
  return {
    enabledModels: i,
    disabledModels: r
  };
}
Vw(), I(), mi(), hm(), Kre();
import { c as H6m } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as W6m, useRef as non, useState as KFe } from "./react-runtime/react/esm-index-production.js";
I();
var Q5k = 128,
  J5k = 2048,
  lDt = "[A-Za-z0-9_-]{20,}",
  e9k = e => `Sensitive key ${e}... detected. Please enter only the model name.`,
  t9k = "Model name looks like a URL or secret. Please enter only the model name.",
  n9k = [{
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
    pattern: new RegExp(`sk-proj-${lDt}`, "i"),
    keyPrefix: "sk-proj-"
  }, {
    pattern: /sk-[A-Za-z0-9]{32,}/,
    keyPrefix: "sk-"
  }, {
    pattern: new RegExp(`sk-ant-api\\d+-${lDt}`, "i"),
    keyPrefix: "sk-ant-api"
  }, {
    pattern: new RegExp(`AIzaSy${lDt}`, "i"),
    keyPrefix: "AIzaSy"
  }, {
    pattern: /\|sk-[A-Za-z0-9]{20,}/,
    keyPrefix: "|sk-"
  }, {
    pattern: new RegExp(`xai-${lDt}`, "i"),
    keyPrefix: "xai-"
  }, {
    pattern: /cr_[A-Za-z0-9]{40,}/,
    keyPrefix: "cr_"
  }, {
    pattern: new RegExp("sk-or-v\\d+-[A-Za-z0-9]{20,}", "i"),
    keyPrefix: "sk-or-v"
  }, {
    pattern: new RegExp(`sk-kimi-${lDt}`, "i"),
    keyPrefix: "sk-kimi-"
  }, {
    pattern: new RegExp(`sk-reapi-${lDt}`, "i"),
    keyPrefix: "sk-reapi-"
  }, {
    pattern: new RegExp(`sk-rwyk${lDt}`, "i"),
    keyPrefix: "sk-rwyk"
  }, {
    pattern: new RegExp("sk-cqu[a-z0-9]{20,}", "i"),
    keyPrefix: "sk-cqu"
  }, {
    pattern: new RegExp("sk-acw-[A-Za-z0-9-]{20,}", "i"),
    keyPrefix: "sk-acw-"
  }];
function i9k(e, t) {
  const n = e.trim();
  if (n.length === 0) return {
    valid: !1,
    error: "Model name cannot be empty."
  };
  const i = t?.relaxLengthLimit ? J5k : Q5k;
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
  } of n9k) if (r.test(n)) return {
    valid: !1,
    error: s !== void 0 ? e9k(s) : t9k
  };
  return {
    valid: !0,
    trimmed: n
  };
}
I(), mi(), hm(), qp(), qsr(), mye(), wo();
function r9k(e) {
  if (!(e.clientDisplayName !== void 0 || e.variants.length === 0)) return B3i({
    modelId: e.name,
    parameters: []
  }, [e], !1);
}
function s9k({
  dismissed: e,
  membershipType: t,
  useProviderKey: n
}) {
  return t !== Ji.FREE && n && !e;
}
function o9k({
  membershipType: e,
  subscriptionStatus: t
}) {
  switch (e) {
    case Ji.PRO:
      return "Pro ";
    case Ji.PRO_PLUS:
      return t === "trialing" ? "Pro+ Trial " : "Pro+ ";
    case Ji.ULTRA:
      return "Ultra ";
    case Ji.ENTERPRISE:
      return "Enterprise ";
    case Ji.FREE_TRIAL:
      return "Pro Trial ";
    case Ji.PRO_STUDENT:
      return "Student ";
    case Ji.EXPRESS:
      return "Express ";
    case Ji.PREMIUM:
      return "Premium ";
    case Ji.PLUS:
      return "Plus ";
    case Ji.SUPER:
      return "Super ";
    case Ji.UNIFIED_ULTRA:
      return "Ultra ";
    case Ji.FREE:
      return "";
    default:
      {
        const n = e;
        return "";
      }
  }
}
function aNa(e, t) {
  return t.startsWith("ap-") ? e.replace("us.", "apac.") : t.startsWith("eu-") ? e.replace("us.", "eu.") : t.startsWith("ca-") ? e.replace("us.", "ca.") : e;
}
function a9k(e, t, n) {
  return [...e].sort((i, r) => {
    const s = t.has(n(i)),
      o = t.has(n(r));
    return s === o ? 0 : s ? -1 : 1;
  });
}
function c9k(e, t, n) {
  const i = e.map(n).filter(s => t.has(s)),
    r = e.map(n).filter(s => !t.has(s));
  return new Set([...i, ...r.slice(0, Math.max(3, 5 - i.length))]);
}
function l9k(e, t) {
  return e.find(n => n.name === t || n.clientDisplayName === t || n.serverModelName === t);
}
function u9k({
  aiSettingsService: e,
  loggerService: t,
  reactiveStorageService: n
}) {
  const i = n.applicationUserPersistentStorage;
  if (i.useClaudeKey) for (const r of Ifo) e.removeModel(r);
  if (i.useGoogleKey) for (const r of xfo) e.removeModel(r);
  if (i.bedrockState?.useBedrock) {
    const r = i.bedrockState.region ?? "";
    for (const s of Afo) e.removeModel(s), e.removeUserAddedModel(aNa(s, r));
  }
  yBh({
    isLocalMode: Dc.localMode
  }) && i.useOpenAIKey && (x2o(t, "[local-agent][settings] source=admin-policy action=disable-openai-key byokDisabled=true previousUseOpenAIKey=true"), n.setApplicationUserPersistentStorage("useOpenAIKey", !1)), i.useClaudeKey && n.setApplicationUserPersistentStorage("useClaudeKey", !1), i.useGoogleKey && n.setApplicationUserPersistentStorage("useGoogleKey", !1), i.azureState?.useAzure && n.setApplicationUserPersistentStorage("azureState", {
    ...i.azureState,
    useAzure: !1
  }), i.bedrockState?.useBedrock && n.setApplicationUserPersistentStorage("bedrockState", {
    ...i.bedrockState,
    useBedrock: !1
  });
}
import { jsx as SP, jsxs as ion } from "./react-runtime/react/esm-jsx-runtime-production.js";
var NJn = {
  entry: {
    kLKAdn: "glass-z9dl7a",
    kpe85a: "glass-19tmk5i",
    kGO01o: "glass-sag5q8",
    kE3dHu: "glass-zjhap9",
    $$css: !0
  },
  modelEntry: {
    kwnvtZ: "glass-ozqiw3",
    kOIVth: "glass-1v2ro7d",
    $$css: !0
  }
};
function d9k(e) {
  const t = H6m(12),
    {
      displayName: n,
      opacityReduced: i,
      tooltipMarkdown: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "glass-3nfvp2 glass-1pha0wt glass-17d4w8g glass-euugli glass-uxw1ft"
    },
    1: {
      className: "glass-3nfvp2 glass-1pha0wt glass-17d4w8g glass-euugli glass-uxw1ft glass-197sbye"
    }
  }, t[0] = s) : s = t[0];
  const o = s[!!i << 0],
    a = r === void 0 ? void 0 : 0;
  let c;
  t[1] !== n ? (c = SP(nB, {
    allowHtml: !0,
    allowIcons: !0,
    dangerouslySkipSanitization: !0,
    size: "sm",
    children: n
  }), t[1] = n, t[2] = c) : c = t[2];
  let l;
  t[3] !== o || t[4] !== a || t[5] !== c ? (l = SP("span", {
    ...o,
    tabIndex: a,
    children: c
  }), t[3] = o, t[4] = a, t[5] = c, t[6] = l) : l = t[6];
  const u = l;
  if (r === void 0) return u;
  let h;
  t[7] !== r ? (h = () => SP(nB, {
    allowHtml: !0,
    allowIcons: !0,
    dangerouslySkipSanitization: !0,
    gfm: !1,
    size: "sm",
    children: r
  }), t[7] = r, t[8] = h) : h = t[8];
  let p;
  return t[9] !== u || t[10] !== h ? (p = SP(Zh, {
    content: h,
    placement: "left",
    width: 150,
    children: u
  }), t[9] = u, t[10] = h, t[11] = p) : p = t[11], p;
}