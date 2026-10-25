function XtT(t) {
  const e = v$i(2),
    {
      src: n
    } = t;
  let i;
  return e[0] !== n ? (i = NEe("div", {
    "aria-hidden": !0,
    className: "glass-2lah0s glass-13oubkp glass-pgsqhg glass-b3r6kr glass-1043rbw glass-mkeg23 glass-1y0btm7 glass-16sux1g glass-83z2og",
    children: NEe("img", {
      alt: "",
      src: n,
      className: "glass-1lliihq glass-h8yej3 glass-5yr21d glass-l1xv1r glass-8ozjh4"
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function BA_(t, e, n) {
  const i = v$i(8),
    [r, s] = qtT();
  let o, a;
  i[0] !== t || i[1] !== n || i[2] !== e ? (o = u => {
    !e || !n || e.wakeForToolAccess().then(() => ypc(e, t, {
      screenshotType: "viewport"
    })).then(d => {
      u.isDisposed || s({
        view: e,
        src: URL.createObjectURL(d)
      });
    }, QtT);
  }, a = [t, n, e], i[0] = t, i[1] = n, i[2] = e, i[3] = o, i[4] = a) : (o = i[3], a = i[4]), cx(o, a);
  let l, c;
  return i[5] !== r ? (l = () => r ? () => URL.revokeObjectURL(r.src) : void 0, c = [r], i[5] = r, i[6] = l, i[7] = c) : (l = i[6], c = i[7]), GtT(l, c), r !== void 0 && r.view === e ? r.src : void 0;
}
function QtT() {}
var UA_,
  iTc = L({
    "browser-preview-tray.react.js"() {
      "use strict";

      E(), Rt(), Ve(), Lt(), h7(), D$(), WA(), Yn(), I6s(), tXe(), UA_ = {
        thumbnail: {
          kWkggS: "glass-83z2og",
          keoZOQ: "glass-1q2zskt",
          k1K539: "glass-t4w460",
          $$css: !0
        }
      };
    }
  });
import { c as ZtT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as jA_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $A_(t) {
  const e = ZtT(11),
    {
      expanded: n,
      onToggle: i,
      pending: r
    } = t;
  let s;
  e[0] !== r ? (s = r ? D("glass.agentPanel.debugReproPill.pendingTitle", "Reproduction steps are waiting for you") : D("glass.agentPanel.debugReproPill.title", "Reproduction steps"), e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = D("glass.agentPanel.debugReproPill.label", "Debug"), e[2] = a) : a = e[2];
  const l = a,
    c = r ? "true" : void 0;
  let u;
  e[3] !== r ? (u = r ? jA_($rt, {
    variant: "needs-attention"
  }) : void 0, e[3] = r, e[4] = u) : u = e[4];
  let d;
  return e[5] !== n || e[6] !== i || e[7] !== c || e[8] !== u || e[9] !== o ? (d = jA_(eXe, {
    "aria-expanded": n,
    "aria-label": l,
    className: "agent-panel-composer-pill",
    color: "primary",
    "data-component": "glass-debug-repro-pill",
    "data-pending": c,
    leadingContent: u,
    onClick: i,
    selected: n,
    title: o,
    variant: "ghost",
    children: l
  }), e[5] = n, e[6] = i, e[7] = c, e[8] = u, e[9] = o, e[10] = d) : d = e[10], d;
}
var HA_ = L({
  "debug-repro-pill.react.js"() {
    "use strict";

    E(), Rt(), Lt(), tXe();
  }
});
import { jsx as JtT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function WA_(t, e) {
  if (t !== void 0) return {
    placement: e,
    content: JtT("span", {
      "data-pill-count": !0,
      children: t
    })
  };
}
function Gnn(t) {
  return WA_(t, "trailing");
}
function enT(t) {
  return WA_(t, "leading");
}
var NMt = L({
  "pill-count-label.react.js"() {
    "use strict";

    E();
  }
});
import { c as tnT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as GA_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qA_(t) {
  const e = tnT(22),
    {
      onClick: n,
      questionCount: i
    } = t;
  if (i === 0) return null;
  let r, s, o, a, l, c, u, d;
  if (e[0] !== n || e[1] !== i) {
    o = Qwt({
      count: i,
      label: D("glass.agentPanel.questionnairePill.noun", "Question"),
      pluralLabel: D("glass.agentPanel.questionnairePill.pluralNoun", "Questions")
    });
    const p = String(i);
    let f;
    e[10] !== p ? (f = D("glass.agentPanel.questionnairePill.open", "Answer questions ({0})", p), e[10] = p, e[11] = f) : f = e[11], s = f, r = eXe, a = s, l = "glass-questionnaire-pill", e[12] === Symbol.for("react.memo_cache_sentinel") ? (c = GA_($rt, {
      variant: "needs-attention"
    }), e[12] = c) : c = e[12], u = n, d = Gnn(o.count), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], d = e[9];
  let h;
  return e[13] !== r || e[14] !== s || e[15] !== o.label || e[16] !== a || e[17] !== l || e[18] !== c || e[19] !== u || e[20] !== d ? (h = GA_(r, {
    "aria-label": a,
    "data-component": l,
    leadingContent: c,
    onClick: u,
    supplemental: d,
    title: s,
    children: o.label
  }), e[13] = r, e[14] = s, e[15] = o.label, e[16] = a, e[17] = l, e[18] = c, e[19] = u, e[20] = d, e[21] = h) : h = e[21], h;
}
var zA_ = L({
  "questionnaire-collapsed-pill.react.js"() {
    "use strict";

    E(), Rt(), Lt(), NMt(), tXe();
  }
});
import { c as VA_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as hq, jsxs as b$i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function y$i(t) {
  const e = VA_(10),
    {
      children: n,
      label: i
    } = t;
  let r, s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    width: "100%"
  }, s = {
    fontSize: 11,
    color: "var(--vscode-descriptionForeground)"
  }, e[0] = r, e[1] = s) : (r = e[0], s = e[1]);
  let o;
  e[2] !== i ? (o = hq("span", {
    style: s,
    children: i
  }), e[2] = i, e[3] = o) : o = e[3];
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    display: "flex",
    alignItems: "flex-start"
  }, e[4] = a) : a = e[4];
  let l;
  e[5] !== n ? (l = hq("div", {
    style: a,
    children: n
  }), e[5] = n, e[6] = l) : l = e[6];
  let c;
  return e[7] !== o || e[8] !== l ? (c = b$i("div", {
    style: r,
    children: [o, l]
  }), e[7] = o, e[8] = l, e[9] = c) : c = e[9], c;
}
function nnT() {
  const t = VA_(9),
    e = inT;
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    padding: 10,
    gap: 16,
    maxWidth: 560
  }, t[0] = n) : n = t[0];
  let i;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    width: "100%"
  }, t[1] = i) : i = t[1];
  let r;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = hq(gi.BannerMedia, {
    children: hq("img", {
      alt: "",
      src: KA_,
      style: {
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover"
      }
    })
  }), t[2] = r) : r = t[2];
  let s;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (s = b$i(gi.BannerContent, {
    children: [hq(gi.BannerTitle, {
      size: "lg",
      truncate: !0,
      children: "Sky Map"
    }), hq(gi.BannerDescription, {
      truncate: !0,
      children: "127.0.0.1:4821"
    })]
  }), t[3] = s) : s = t[3];
  let o;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (o = hq(y$i, {
    label: "Tray card (fresh dev server tab)",
    children: hq("div", {
      style: i,
      children: hq(gi.Root, {
        children: b$i(gi.Banner, {
          inlineActions: !0,
          children: [r, s, hq(gi.BannerActions, {
            children: hq(Fn, {
              onClick: e,
              variant: "primary",
              children: "Open Browser"
            })
          })]
        })
      })
    })
  }), t[4] = o) : o = t[4];
  let a;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (a = hq(y$i, {
    label: "Pill, unseen tab (leading status dot)",
    children: hq(_$i, {
      expanded: !1,
      onToggle: e,
      unseen: !0
    })
  }), t[5] = a) : a = t[5];
  let l;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (l = hq(y$i, {
    label: "Pill, expanded while the card shows",
    children: hq(_$i, {
      expanded: !0,
      onToggle: e,
      unseen: !0
    })
  }), t[6] = l) : l = t[6];
  let c;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (c = hq(y$i, {
    label: "Pill, tab already seen (no dot)",
    children: hq(_$i, {
      expanded: !1,
      onToggle: e,
      unseen: !1
    })
  }), t[7] = c) : c = t[7];
  let u;
  return t[8] === Symbol.for("react.memo_cache_sentinel") ? (u = b$i(Tnn, {
    style: n,
    children: [o, a, l, c, hq(y$i, {
      label: "Status-dot pills: dots lead, counts trail",
      children: b$i("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 8
        },
        children: [hq(qA_, {
          onClick: e,
          questionCount: 3
        }), hq($A_, {
          expanded: !1,
          onToggle: e,
          pending: !0
        }), hq(_$i, {
          expanded: !1,
          onToggle: e,
          unseen: !0
        })]
      })
    })]
  }), t[8] = u) : u = t[8], u;
}
function inT() {}
var KA_,
  rnT = L({
    "browser-preview-gallery-section.react.js"() {
      "use strict";

      E(), Rt(), i7s(), iTc(), HA_(), zA_(), KA_ = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="60"><rect width="96" height="60" fill="#0b1026"/><circle cx="18" cy="14" r="1.5" fill="#fff"/><circle cx="40" cy="26" r="1" fill="#fff"/><circle cx="66" cy="10" r="1.2" fill="#fff"/><circle cx="82" cy="30" r="1" fill="#fff"/><circle cx="30" cy="44" r="1" fill="#fff"/><circle cx="56" cy="50" r="1.4" fill="#fff"/></svg>');
    }
  });
function snT(t) {
  return t.submenu !== void 0;
}
function YA_(t) {
  return t.id === "vscode.menubar.separator";
}
function onT(t) {
  return t.uri !== void 0;
}
function XA_(t) {
  return !snT(t) && !YA_(t) && !onT(t);
}
var QA_,
  ZA_ = L({
    "menubar.js"() {
      "use strict";

      E(), QA_ = "GlassNoWindowFile";
    }
  });
import { c as anT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as JA_, useEffectEvent as lnT, useRef as cnT } from "./react-runtime/react/esm-index-production.js";
function unT(t) {
  return typeof t.addEventListener == "function";
}
function eR_(t, e, n, i) {
  const r = anT(33);
  let s;
  r[0] !== i ? (s = i === void 0 ? {} : i, r[0] = i, r[1] = s) : s = r[1];
  const o = s,
    {
      enabled: a,
      capture: l,
      passive: c,
      once: u,
      signal: d
    } = o,
    h = a === void 0 ? !0 : a,
    p = lnT(n),
    f = jo(typeof t == "function" ? t : null),
    g = typeof t == "function" ? null : t ?? null;
  let _, b;
  r[2] !== g ? (_ = null, b = null, g !== null && (unT(g) ? _ = g : b = g), r[2] = g, r[3] = _, r[4] = b) : (_ = r[3], b = r[4]);
  let y;
  r[5] !== e ? (y = typeof e == "string" ? e : e.join(" "), r[5] = e, r[6] = y) : y = r[6];
  const S = y,
    k = cnT(null);
  let w;
  r[7] !== l || r[8] !== _ || r[9] !== h || r[10] !== f || r[11] !== p || r[12] !== u || r[13] !== c || r[14] !== d || r[15] !== b || r[16] !== S ? (w = () => {
    if (!h || S === "") return;
    const A = f.current,
      P = _ === null && (b !== null || A !== null),
      M = _ ?? b?.current ?? A?.() ?? null;
    P && (k.current = {
      attached: M,
      lastWarnedAbout: void 0
    });
    let N;
    if (M !== null) {
      const O = S.split(" "),
        U = j => {
          p(j);
        };
      for (const j of O) M.addEventListener(j, U, {
        capture: l,
        passive: c,
        once: u,
        signal: d
      });
      N = () => {
        for (const j of O) M.removeEventListener(j, U, {
          capture: l
        });
      };
    }
    return () => {
      k.current = null, N?.();
    };
  }, r[7] = l, r[8] = _, r[9] = h, r[10] = f, r[11] = p, r[12] = u, r[13] = c, r[14] = d, r[15] = b, r[16] = S, r[17] = w) : w = r[17];
  let T;
  r[18] !== l || r[19] !== _ || r[20] !== h || r[21] !== f || r[22] !== u || r[23] !== c || r[24] !== d || r[25] !== b || r[26] !== S ? (T = [_, b, S, h, l, c, u, d, f], r[18] = l, r[19] = _, r[20] = h, r[21] = f, r[22] = u, r[23] = c, r[24] = d, r[25] = b, r[26] = S, r[27] = T) : T = r[27], JA_(w, T);
  let I;
  r[28] !== _ || r[29] !== f || r[30] !== b || r[31] !== S ? (I = () => {
    if (!Rl.developmentTooling) return;
    const A = k.current;
    if (A === null) return;
    const P = _ ?? b?.current ?? f.current?.() ?? null;
    P === A.attached || P === A.lastWarnedAbout || (A.lastWarnedAbout = P, console.warn(`[useGlassEvent] Sampled target for "${S}" resolved to a different node than the live subscription. Ref and function targets are sampled at subscribe time and do not re-subscribe when the node appears, disappears, or swaps. Hold the element in state via a callback ref and pass the element as the target instead.`, {
      attached: A.attached,
      resolved: P
    }));
  }, r[28] = _, r[29] = f, r[30] = b, r[31] = S, r[32] = I) : I = r[32], JA_(I);
}
var tR_ = L({
  "use-glass-event.react.js"() {
    "use strict";

    E(), Rt(), ym();
  }
});
function nR_(t, e) {
  return Ytw(t, e) ?? t.lookupKeybinding(e, void 0, !1);
}
function dnT(t, e, n, i) {
  const r = nR_(n, i);
  if (!r) return;
  const s = r.getUserSettingsLabel() ?? void 0,
    o = r.getElectronAccelerator();
  if (o) {
    t[e] = {
      label: o,
      userSettingsLabel: s
    };
    return;
  }
  const a = r.getLabel();
  a && (t[e] = {
    label: a,
    isNative: !1,
    userSettingsLabel: s
  });
}
function rTc(t, e, n, i) {
  const r = [],
    s = {},
    o = () => {
      r.length === 0 || r[r.length - 1].id === "vscode.menubar.separator" || r.push({
        id: "vscode.menubar.separator"
      });
    };
  try {
    for (const a of Pbn(e.getActions({
      shouldForwardArgs: !0
    }))) {
      if (a instanceof Qh) {
        o();
        continue;
      }
      if (!(a instanceof cF) || a.item.source?.id !== i1s && !i?.has(a.id)) continue;
      const l = a.item.title;
      r.push({
        id: a.id,
        label: typeof l == "string" ? l : l.mnemonicTitle ?? l.value,
        sourceId: i1s,
        checked: a.checked === !0 ? !0 : void 0
      });
      const c = DTe.getCommand(a.id),
        u = c?.menuKeybindingCommandId ?? a.id,
        d = c?.menuAcceleratorOverrides?.get(t);
      if (d) {
        const h = nR_(n, u);
        s[a.id] = {
          label: d,
          userSettingsLabel: h?.getUserSettingsLabel() ?? void 0
        };
        continue;
      }
      dnT(s, a.id, n, u);
    }
  } finally {
    e.dispose();
  }
  for (; r.length > 0 && r[r.length - 1].id === "vscode.menubar.separator";) r.pop();
  for (; r.length > 0 && r[0].id === "vscode.menubar.separator";) r.shift();
  return {
    items: r,
    keybindings: s
  };
}
function hnT(t, e, n) {
  const i = {},
    r = {};
  for (const {
    menuId: o,
    menubarKey: a
  } of sTc) {
    const l = rTc(o, t.createMenu(e, o), n);
    l.items.length !== 0 && (i[a] = {
      items: l.items
    }, Object.assign(r, l.keybindings));
  }
  const s = rTc(Nt.MenubarFileMenu, e.createMenu(Nt.MenubarFileMenu, t.createOverlay([[XEt, !1]])), n, new Set([ime]));
  return s.items.length > 0 && (i[QA_] = {
    items: s.items
  }, Object.assign(r, s.keybindings)), {
    menus: i,
    keybindings: r
  };
}
var sTc,
  iR_,
  oTc,
  rR_ = L({
    "glass-native-menubar-data.js"() {
      "use strict";

      E(), gu(), RC(), ss(), ZA_(), zx(), oWl(), IR(), oog(), sTc = [{
        menuId: Nt.MenubarMainMenu,
        menubarKey: "GlassMacApplication"
      }, {
        menuId: Nt.MenubarFileMenu,
        menubarKey: "File"
      }, {
        menuId: Nt.MenubarViewMenu,
        menubarKey: "View"
      }, {
        menuId: Nt.MenubarHelpMenu,
        menubarKey: "Help"
      }, {
        menuId: Nt.MenubarEditMenu,
        menubarKey: "Edit"
      }], iR_ = [{
        menuId: Nt.MenubarMainMenu,
        label: "Cursor",
        trigger: "logo"
      }, {
        menuId: Nt.MenubarFileMenu,
        label: "File",
        trigger: "text"
      }, {
        menuId: Nt.MenubarEditMenu,
        label: "Edit",
        trigger: "text"
      }, {
        menuId: Nt.MenubarViewMenu,
        label: "View",
        trigger: "text"
      }, {
        menuId: Nt.MenubarHelpMenu,
        label: "Help",
        trigger: "text"
      }], oTc = sTc.map(({
        menuId: t
      }) => t);
    }
  });
function nBn(t) {
  switch (t) {
    case "titlebar":
      return {
        role: "banner",
        "aria-label": "Titlebar"
      };
    case "sidebar":
      return {
        role: "navigation",
        "aria-label": "Sidebar"
      };
    case "chat":
      return {
        role: "main",
        "aria-label": "Chat"
      };
    case "editor":
      return {
        role: "complementary",
        "aria-label": "Editor"
      };
    default:
      {
        const e = t;
        throw new Error(`Unknown glass region: ${e}`);
      }
  }
}
var iBn = L({
  "glass-regions.js"() {
    "use strict";

    E();
  }
});
import { c as pnT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as mnT, useRef as fnT } from "./react-runtime/react/esm-index-production.js";
import { jsx as gnT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vnT() {
  const t = pnT(3),
    e = fnT(null);
  let n, i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = () => {
    const s = e.current;
    if (!s) return;
    const o = Qr(s),
      a = l => {
        l.clientY > sR_ || (s.style.left = s.style.left === "1px" ? "0px" : "1px");
      };
    return o.addEventListener("mousemove", a, {
      capture: !0,
      passive: !0
    }), () => {
      o.removeEventListener("mousemove", a, {
        capture: !0
      });
    };
  }, i = [], t[0] = n, t[1] = i) : (n = t[0], i = t[1]), mnT(n, i);
  let r;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = gnT("div", {
    ref: e,
    "aria-hidden": !0,
    "data-component": "drag-region-resync",
    className: "glass-ixxii4 glass-1ey2m1c glass-u96u03 glass-1i1rx1s glass-jm9jq1 glass-47corl",
    style: oR_
  }), t[2] = r) : r = t[2], r;
}
var sR_,
  oR_,
  _nT = L({
    "drag-region-resync.react.js"() {
      "use strict";

      E(), qn(), sR_ = 96, oR_ = {
        WebkitAppRegion: "no-drag"
      };
    }
  });
import { c as bnT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as aR_, Fragment as ynT, jsxs as SnT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function S$i() {
  const t = bnT(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = SnT(ynT, {
    children: [aR_("div", {
      className: "glass-10l6tqk glass-3m8u43 glass-u96u03 glass-1n327nk glass-47corl",
      "data-component": "glass-titlebar",
      style: lR_
    }), aR_(vnT, {})]
  }), t[0] = e) : e = t[0], e;
}
var lR_,
  k$i = L({
    "glass-titlebar.react.js"() {
      "use strict";

      E(), _nT(), lR_ = {
        top: "var(--glass-in-app-menu-bar-height, 0px)",
        height: "var(--glass-chrome-bar-height)",
        WebkitAppRegion: "drag"
      };
    }
  });
import { c as knT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function wnT(t, e) {
  const n = knT(11);
  let i;
  n[0] !== e || n[1] !== t ? (i = () => e.isFullscreen(t), n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  n[3] !== e || n[4] !== t ? (s = e.getWindowId(t), n[3] = e, n[4] = t, n[5] = s) : s = n[5];
  const o = s;
  let a;
  if (n[6] !== e.onDidChangeFullscreen || n[7] !== o) {
    let c;
    n[9] !== o ? (c = u => u === o, n[9] = o, n[10] = c) : c = n[10], a = sn.filter(e.onDidChangeFullscreen, c), n[6] = e.onDidChangeFullscreen, n[7] = o, n[8] = a;
  } else a = n[8];
  return Lp(a, r);
}
function L7s(t) {
  return wnT(t === void 0 ? Ut : t, cR_);
}
var cR_,
  O7s = L({
    "use-window-fullscreen.react.js"() {
      "use strict";

      E(), R_(), qn(), Ns(), qt(), w_(), cR_ = {
        getWindowId: fD,
        isFullscreen: TY,
        onDidChangeFullscreen: Zde
      };
    }
  });
function CnT(t, e) {
  return hG(t.vscodeService, e);
}
function TnT(t) {
  return pss(t.vscodeService);
}
var EnT = L({
  "window.js"() {
    "use strict";

    E(), zB();
  }
});
import { c as uR_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as dR_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as w$i, jsxs as InT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function aTc(t) {
  const e = uR_(11),
    {
      ariaLabel: n,
      icon: i,
      kind: r,
      onClick: s,
      title: o
    } = t;
  let a;
  e[0] !== r ? (a = Ma(pR_.button, mR_[r === "close" ? "close" : "standard"]), e[0] = r, e[1] = a) : a = e[1];
  let l;
  e[2] !== i ? (l = w$i($t, {
    name: i,
    size: hR_
  }), e[2] = i, e[3] = l) : l = e[3];
  let c;
  return e[4] !== n || e[5] !== r || e[6] !== s || e[7] !== a || e[8] !== l || e[9] !== o ? (c = w$i("button", {
    ...a,
    "aria-label": n,
    "data-kind": r,
    onClick: s,
    title: o,
    type: "button",
    children: l
  }), e[4] = n, e[5] = r, e[6] = s, e[7] = a, e[8] = l, e[9] = o, e[10] = c) : c = e[10], c;
}
function xnT(t) {
  return !n_ || CnT(t) ? !1 : TnT(t) !== "hidden";
}
function lTc(t) {
  const e = uR_(37),
    {
      targetWindow: n
    } = t,
    i = n === void 0 ? Ut : n,
    r = Qe(iu),
    s = Qe(bL),
    o = Qe(Td),
    a = L7s(i);
  let l;
  e[0] !== s ? (l = O => {
    const U = s.onDidChangeConfiguration(j => {
      (j.affectsConfiguration("window.titleBarStyle") || j.affectsConfiguration("window.controlsStyle")) && O();
    });
    return () => U.dispose();
  }, e[0] = s, e[1] = l) : l = e[1];
  let c;
  e[2] !== s ? (c = () => xnT(s), e[2] = s, e[3] = c) : c = e[3];
  const u = dR_(l, c);
  let d;
  e[4] !== o || e[5] !== i ? (d = O => {
    const U = fD(i),
      j = o.onDidChangeWindowMaximized($ => {
        const {
          windowId: H
        } = $;
        H === U && O();
      });
    return () => j.dispose();
  }, e[4] = o, e[5] = i, e[6] = d) : d = e[6];
  let h;
  e[7] !== o || e[8] !== i ? (h = () => o.isWindowMaximized(i), e[7] = o, e[8] = i, e[9] = h) : h = e[9];
  const p = dR_(d, h);
  let f;
  e[10] !== i ? (f = fD(i), e[10] = i, e[11] = f) : f = e[11];
  const g = f;
  let _;
  e[12] !== r || e[13] !== g ? (_ = () => {
    r.executeCommand(k_l, {
      targetWindowId: g
    });
  }, e[12] = r, e[13] = g, e[14] = _) : _ = e[14];
  const b = _;
  let y;
  e[15] !== r || e[16] !== p || e[17] !== g ? (y = () => {
    if (p) {
      r.executeCommand(C_l, {
        targetWindowId: g
      });
      return;
    }
    r.executeCommand(w_l, {
      targetWindowId: g
    });
  }, e[15] = r, e[16] = p, e[17] = g, e[18] = y) : y = e[18];
  const S = y;
  let k;
  e[19] !== r || e[20] !== g ? (k = () => {
    r.executeCommand(T_l, {
      targetWindowId: g
    });
  }, e[19] = r, e[20] = g, e[21] = k) : k = e[21];
  const w = k;
  if (!u || a) return null;
  let T;
  e[22] !== p ? (T = p ? {
    ariaLabel: "Restore Window",
    icon: "squares",
    title: "Restore"
  } : {
    ariaLabel: "Maximize Window",
    icon: "square",
    title: "Maximize"
  }, e[22] = p, e[23] = T) : T = e[23];
  const I = T;
  let A;
  e[24] !== b ? (A = w$i(aTc, {
    ariaLabel: "Minimize Window",
    icon: "minus",
    kind: "minimize",
    onClick: b,
    title: "Minimize"
  }), e[24] = b, e[25] = A) : A = e[25];
  let P;
  e[26] !== S || e[27] !== I.ariaLabel || e[28] !== I.icon || e[29] !== I.title ? (P = w$i(aTc, {
    ariaLabel: I.ariaLabel,
    icon: I.icon,
    kind: "maximize",
    onClick: S,
    title: I.title
  }), e[26] = S, e[27] = I.ariaLabel, e[28] = I.icon, e[29] = I.title, e[30] = P) : P = e[30];
  let M;
  e[31] !== w ? (M = w$i(aTc, {
    ariaLabel: "Close Window",
    icon: "close",
    kind: "close",
    onClick: w,
    title: "Close"
  }), e[31] = w, e[32] = M) : M = e[32];
  let N;
  return e[33] !== A || e[34] !== P || e[35] !== M ? (N = InT("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-5cdhqx glass-5yr21d glass-exx8yu glass-g31tg3 glass-18d9i69 glass-1lfpczk glass-lvsv26",
    "data-component": "glass-window-controls",
    children: [A, P, M]
  }), e[33] = A, e[34] = P, e[35] = M, e[36] = N) : N = e[36], N;
}
var hR_,
  pR_,
  mR_,
  cTc = L({
    "glass-window-controls.react.js"() {
      "use strict";

      E(), Rt(), nf(), qn(), Ns(), Ri(), zx(), Iv(), Yn(), O7s(), Dp(), KO(), EnT(), hR_ = 11, pR_ = {
        button: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kmuXW: "glass-2lah0s",
          kzqmXN: "glass-1aixlkz",
          kZKoxP: "glass-1m1144u",
          kLKAdn: "glass-exx8yu",
          kpe85a: "glass-1xpa7k",
          kGO01o: "glass-18d9i69",
          kE3dHu: "glass-1uhho1l",
          kEafiO: "glass-972fbf",
          kWqL5O: "glass-gfja2r",
          kt9PQ7: "glass-1qhh985",
          kZ1KPB: "glass-yj58a3",
          kPef9Z: "glass-1ejq31n",
          kSWEuD: "glass-11pwa6s",
          kfdmCh: "glass-1sy0etr",
          k4WBpm: "glass-1b16gh4",
          kLZC3w: "glass-1b4hy2t",
          k26BEO: "glass-1ws9gjp",
          kL6WhQ: "glass-1tnzt7h",
          kaZRDh: "glass-1pjslub",
          kaIpWk: "glass-1043rbw",
          kkrTdU: "glass-t0e3qv",
          k1ekBW: "glass-s2xxs2",
          kIyJzY: "glass-cf4x44",
          kIr0Dl: "glass-f1rc6",
          kAMwcw: "glass-1aiz5cx",
          kMeerF: "glass-q65fj5",
          k3XXqK: "glass-9v5kkp",
          kjBf7l: "glass-1725o6r",
          kInvED: "glass-1w5wr0g",
          $$css: !0
        }
      }, mR_ = {
        standard: {
          kWkggS: "glass-jbqb8w glass-1mpvj69 glass-1ooge66",
          kMwMTN: "glass-1mh7f6w glass-1ol8r9j",
          $$css: !0
        },
        close: {
          kWkggS: "glass-jbqb8w glass-1y6ay0b glass-1cpnw3o",
          kMwMTN: "glass-1mh7f6w glass-7qhyie glass-1ylcjjd",
          $$css: !0
        }
      };
    }
  }),
  fR_ = L({
    "index.js"() {
      "use strict";

      E(), k$i(), cTc();
    }
  });
import { c as AnT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as RnT, useRef as gR_, useState as vR_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as v3e, jsxs as _R_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PnT(t, e, n) {
  const i = [];
  let r = [];
  for (const s of t) {
    if (YA_(s)) {
      r.length > 0 && (i.push(r), r = []);
      continue;
    }
    XA_(s) && r.push(s);
  }
  return r.length > 0 && i.push(r), i.map(s => v3e(mn.Section, {
    children: s.map(o => {
      if (!XA_(o)) return null;
      const a = e[o.id],
        l = _ot(o.label, !0),
        c = o.checked === !0;
      return v3e(mn.Item, {
        leading: c ? v3e("span", {
          "aria-hidden": !0,
          children: "\u2713"
        }) : void 0,
        onSelect: () => {
          n(o.id);
        },
        trailing: a ? v3e("span", {
          className: "glass-1bc03ai glass-190dgpg glass-y5h43f glass-uxw1ft",
          children: a.label
        }) : void 0,
        children: l
      }, o.id);
    })
  }, s.map(o => o.id).join("|")));
}
function bR_(t) {
  const e = AnT(18),
    {
      rootDataComponent: n,
      rootStyle: i
    } = t,
    r = n === void 0 ? "glass-in-app-menubar" : n,
    s = Qe(Db),
    o = Qe(QD),
    a = Qe(Pye),
    l = Qe(iu),
    [c, u] = vR_(0),
    [d, h] = vR_(null);
  let p, f;
  e[0] !== o || e[1] !== s ? (p = () => {
    const $ = new Pt();
    for (const H of oTc) {
      const W = o.createMenu(s, H);
      $.add(W), $.add(W.onDidChange(() => u(DnT)));
    }
    return $.add(DTe.onDidChange(() => u(MnT))), () => $.dispose();
  }, f = [s, o], e[0] = o, e[1] = s, e[2] = p, e[3] = f) : (p = e[2], f = e[3]), RnT(p, f);
  const g = [];
  for (const $ of iR_) {
    const {
      items: H,
      keybindings: W
    } = rTc($.menuId, o.createMenu(s, $.menuId), a);
    H.length !== 0 && g.push({
      label: $.label,
      trigger: $.trigger,
      items: H,
      keybindings: W,
      revision: c
    });
  }
  const _ = g,
    b = $ => {
      l.executeCommand($);
    },
    y = gR_(null),
    S = gR_(new Map()),
    k = ($, H) => {
      H === null ? S.current.delete($) : S.current.set($, H);
    };
  let w;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (w = () => y.current?.ownerDocument, e[4] = w) : w = e[4];
  const T = d !== null;
  let I;
  e[5] !== T ? (I = {
    enabled: T
  }, e[5] = T, e[6] = I) : I = e[6], eR_(w, "pointermove", $ => {
    for (const [H, W] of S.current) {
      const z = W.getBoundingClientRect();
      if ($.clientX >= z.left && $.clientX < z.right && $.clientY >= z.top && $.clientY < z.bottom) {
        H !== d && h(H);
        return;
      }
    }
  }, I);
  let A;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    0: {
      className: "glass-78zum5 glass-2lah0s glass-1qjc9v5 glass-tsj531 glass-so031l glass-1q0q8m5 glass-17fyfba glass-qju7qh glass-avu8j0"
    },
    1: {
      className: "glass-78zum5 glass-2lah0s glass-1qjc9v5 glass-so031l glass-1q0q8m5 glass-17fyfba glass-qju7qh glass-avu8j0 glass-12tj2o0"
    }
  }, e[7] = A) : A = e[7];
  const P = A[!!La << 0];
  let M;
  e[8] !== r ? (M = r === "glass-in-app-menubar" ? nBn("titlebar") : void 0, e[8] = r, e[9] = M) : M = e[9];
  const N = _.length > 0 ? v3e("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-5cdhqx glass-exx8yu glass-17v7654 glass-18d9i69 glass-1lfpczk glass-lvsv26",
    children: _.map($ => _R_(mn, {
      open: d === $.label,
      onOpenChange: H => {
        h(W => H ? $.label : W === $.label ? null : W);
      },
      children: [v3e(mn.Trigger, {
        children: $.trigger === "logo" ? v3e(co, {
          "aria-label": $.label,
          icon: "cursor-logo",
          iconVariant: "filled",
          ref: H => k($.label, H),
          size: "sm",
          style: yR_
        }) : v3e("button", {
          className: "glass-jb2p0i glass-11wthnw glass-1t35e8 glass-1aazh3f glass-1pd3egz glass-o5v014 glass-f6zju3 glass-16b7oty glass-cnij5n glass-o7x2bt glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-1e1y6u3 glass-jbqb8w glass-1ea6pbo glass-16nzgfx glass-t0e3qv",
          ref: H => k($.label, H),
          type: "button",
          children: $.label
        })
      }), v3e(mn.Content, {
        "aria-label": $.label,
        offset: 2,
        returnFocus: d !== null && d !== $.label ? !1 : void 0,
        width: 280,
        children: PnT($.items, $.keybindings, b)
      })]
    }, $.label))
  }) : null;
  let O;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (O = v3e("div", {
    "aria-hidden": "true",
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli"
  }), e[10] = O) : O = e[10];
  let U;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (U = v3e("div", {
    className: "glass-78zum5 glass-2lah0s glass-1qjc9v5",
    children: v3e(lTc, {})
  }), e[11] = U) : U = e[11];
  let j;
  return e[12] !== r || e[13] !== i || e[14] !== N || e[15] !== P || e[16] !== M ? (j = _R_("div", {
    ...P,
    ...M,
    "data-component": r,
    ref: y,
    style: i,
    children: [N, O, U]
  }), e[12] = r, e[13] = i, e[14] = N, e[15] = P, e[16] = M, e[17] = j) : j = e[17], j;
}
function MnT(t) {
  return t + 1;
}
function DnT(t) {
  return t + 1;
}
var yR_,
  SR_ = L({
    "glass-in-app-menubar.react.js"() {
      "use strict";

      E(), Rt(), jx(), Ve(), Ri(), ss(), ZA_(), IR(), tR_(), Yn(), rR_(), Dp(), s0(), SDe(), iBn(), fR_(), yR_ = {
        marginTop: 0,
        marginRight: Dwe["0.5"],
        marginBottom: 0,
        marginLeft: Dwe["0.5"]
      };
    }
  });
import { jsx as F7s, jsxs as NnT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LnT() {
  const t = wR_;
  return F7s(Tnn, {
    style: {
      display: "flex",
      padding: 10,
      gap: 16,
      flexWrap: "wrap",
      flexDirection: "column",
      alignItems: "flex-start"
    },
    children: NnT("div", {
      style: {
        position: "relative",
        width: "100%",
        maxWidth: 720,
        height: 200,
        borderRadius: 10,
        border: "1px solid var(--vscode-widget-border)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        background: "var(--vscode-editor-background)"
      },
      children: [F7s(bR_, {
        rootDataComponent: kR_,
        rootStyle: {
          height: t,
          flexShrink: 0
        }
      }), F7s("div", {
        style: {
          position: "relative",
          flex: 1,
          minHeight: 0,
          "--glass-in-app-menu-bar-height": `${t}px`
        },
        children: F7s(S$i, {})
      })]
    })
  });
}
var kR_,
  wR_,
  OnT = L({
    "glass-titlebar-gallery-section.react.js"() {
      "use strict";

      E(), i7s(), SR_(), k$i(), kR_ = "gallery-glass-in-app-menubar", wR_ = 36;
    }
  }),
  CR_ = {};
fa(CR_, {
  GalleryTabContent: () => BnT
});
import { c as FnT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as TR_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BnT(t) {
  const e = FnT(4),
    {
      initialSection: n
    } = t,
    {
      workspace: i
    } = _f(),
    r = ji(i, Vu),
    s = ji(i, _n);
  let o;
  return e[0] !== n || e[1] !== s || e[2] !== r ? (o = TR_("div", {
    className: "glass-h8yej3 glass-5yr21d glass-euugli glass-1wd3ewq glass-1ua6jya glass-1sfjext glass-12l7xih glass-1a1mit glass-1q25oe2 glass-16txjnd glass-rwvdbw glass-ax3nwu glass-17xbzz7 glass-15w5kka glass-1xvblng glass-uahtgt glass-y0qehk glass-rj3buq glass-afrjcz glass-166fr8f glass-1u2jgo7 glass-1vjyjmd glass-1q129it glass-mjj526 glass-1jh0tbs glass-o1pxt6 glass-15au1m3 glass-1fqeq8i glass-hwgqh5 glass-m4ex9z glass-4h9z1k glass-hymfmd glass-j8nf60 glass-1p1tag8 glass-nhcdp5",
    children: TR_(HtT, {
      hostSections: ER_,
      initialSection: n,
      instantiationService: s,
      storageService: r
    })
  }), e[0] = n, e[1] = s, e[2] = r, e[3] = o) : o = e[3], o;
}
var ER_,
  UnT = L({
    "gallery-tab-content.react.js"() {
      "use strict";

      E(), kt(), WtT(), Yn(), fu(), Xg(), rnT(), OnT(), ER_ = {
        "Browser preview pill": nnT,
        "Windows glass title bar": LnT
      };
    }
  });
function uTc(t, e) {
  return {
    primary: `--cursor-${t}-${e}-primary`,
    secondary: `--cursor-${t}-${e}-secondary`,
    tertiary: `--cursor-${t}-${e}-tertiary`,
    quaternary: `--cursor-${t}-${e}-quaternary`
  };
}
function LMt(t, e, n) {
  return {
    id: t,
    label: e,
    text: uTc("text", t),
    icon: uTc("icon", t),
    stroke: uTc("stroke", t),
    bg: {
      primary: `--cursor-bg-${t}-primary`,
      secondary: `--cursor-bg-${t}-secondary`,
      tertiary: `--cursor-bg-${t}-tertiary`,
      quaternary: `--cursor-bg-${t}-quaternary`,
      quinary: `--cursor-bg-${t}-quinary`
    },
    iconColor: t,
    iconName: n
  };
}
function B7s(t, e) {
  return {
    id: t,
    label: e,
    textPrimary: `--cursor-text-git-${t}-primary`
  };
}