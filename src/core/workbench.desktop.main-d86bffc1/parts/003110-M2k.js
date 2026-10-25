function M2k() {
  const e = QAr(5),
    t = qi(Xs);
  let n;
  e[0] !== t ? (n = s => {
    const o = t.onDidPotentiallyChangePrivacyMode(() => s());
    return () => o.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  let i, r;
  return e[2] !== t ? (i = () => t.isBackgroundComposerEnabled(), r = () => t.isBackgroundComposerEnabled(), e[2] = t, e[3] = i, e[4] = r) : (i = e[3], r = e[4]), I2k(n, i, r);
}
var G9m = {
  loading: !0,
  notReadyMessage: void 0
};
function D2k(e) {
  const t = Ou(e, Gk),
    n = Ou(e, ei),
    [i, r] = ALa(() => ({
      workspace: e,
      readiness: G9m
    }));
  return $9m(() => {
    let s = !1;
    const o = a => {
      s || r({
        workspace: e,
        readiness: {
          loading: !1,
          notReadyMessage: a
        }
      });
    };
    return (async () => {
      try {
        await t.waitForGitContextProvider();
        const a = n.getWorkspace().folders[0]?.uri;
        if (!a) {
          o(A2k);
          return;
        }
        let c;
        try {
          c = await t.getGitRoot(a.fsPath);
        } catch {
          o(H9m);
          return;
        }
        o(c ? void 0 : H9m);
      } catch {
        o(R2k);
      }
    })(), () => {
      s = !0;
    };
  }, [t, e, n]), i.workspace === e ? i.readiness : G9m;
}
function P2k() {
  const e = QAr(3),
    t = qi(Xs),
    [n, i] = ALa(!1);
  let r, s;
  return e[0] !== t ? (r = () => {
    let o = !1;
    return t.awaitInitialPrivacyModeFetch(x2k).finally(() => {
      o || i(!0);
    }), () => {
      o = !0;
    };
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), $9m(r, s), n;
}
function L2k(e) {
  const t = qi(Xs),
    n = qi(D1),
    i = Ou(e, zs),
    r = Ou(e, _n),
    s = Ou(e, Yh),
    o = _j(r, "hasClickedSlackConnect") ?? !1,
    [a, c] = ALa(!1),
    l = E2k(() => {
      Lv(r, "hasClickedSlackConnect", !0), c(!0), (async () => {
        let u = null;
        try {
          u = await t.getSlackInstallUrl();
        } catch (h) {
          s.error("slack", "Failed to get Slack install URL", h instanceof Error ? h : void 0, {
            subkey: "connect_slack_get_url_failed"
          });
        }
        try {
          await b3h({
            storageService: r,
            openerService: i,
            credsService: n
          }, u);
        } finally {
          c(!1);
        }
      })();
    }, [n, t, i, r, s]);
  return {
    buttonText: o ? "Reconnect" : "Connect",
    isLoadingUrl: a,
    connect: l
  };
}
function N2k(e) {
  const t = QAr(28),
    {
      workspace: n
    } = e,
    i = Ou(n, Wn),
    r = qi(Xs),
    s = P2k(),
    o = D2k(n),
    a = M2k(),
    c = L2k(n),
    l = !s || o.loading;
  let u;
  t[0] !== i ? (u = () => {
    i.executeCommand("cursor.openCursorSettings", {
      settingsTab: "general",
      idToScrollTo: "privacy-mode-section"
    });
  }, t[0] = i, t[1] = u) : u = t[1];
  const h = u;
  let p;
  t[2] !== i ? (p = () => {
    i.executeCommand("workbench.action.files.openFolder");
  }, t[2] = i, t[3] = p) : p = t[3];
  const g = p;
  if (l) {
    let D;
    return t[4] === Symbol.for("react.memo_cache_sentinel") ? (D = BB(Cce, {
      title: "Cloud Agents",
      children: BB(Vv, {
        bodyStyle: sDt.legacySectionBody,
        description: "Loading Cloud Agents settings...",
        title: "Loading",
        children: BB("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-h8yej3 glass-tgesqp glass-1dbk7ps",
          children: BB(xx, {
            "aria-label": "Loading Cloud Agents settings",
            indeterminate: !0,
            size: "md",
            variant: "ring"
          })
        })
      })
    }), t[4] = D) : D = t[4], D;
  }
  if (!a) {
    let D;
    return t[5] !== h ? (D = BB(Cce, {
      title: "Cloud Agents",
      children: BB(Vv, {
        bodyStyle: sDt.legacySectionBody,
        description: "Cloud Agents require data storage to function.",
        title: "Cloud Agents Unavailable",
        children: BB(W9m, {
          actionTitle: "Open Privacy Settings",
          description: "Cloud Agents are not available when your privacy mode is set to disable data storage. To use Cloud Agents, please update your privacy settings to allow data storage.",
          onAction: h,
          title: "Privacy Mode Enabled"
        })
      })
    }), t[5] = h, t[6] = D) : D = t[6], D;
  }
  if (o.notReadyMessage !== void 0) {
    let D;
    return t[7] !== g || t[8] !== o.notReadyMessage ? (D = BB(Cce, {
      title: "Cloud Agents",
      children: BB(Vv, {
        bodyStyle: sDt.legacySectionBody,
        description: "Cloud Agents require a Git repository in an open folder.",
        title: "Get Started",
        children: BB(W9m, {
          actionTitle: "Open Folder",
          description: o.notReadyMessage,
          onAction: g,
          title: "Open a Git repository"
        })
      })
    }), t[7] = g, t[8] = o.notReadyMessage, t[9] = D) : D = t[9], D;
  }
  let f;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (f = ["cloud agents", "background agents", "environments", "github", "gitlab", "team settings"], t[10] = f) : f = t[10];
  let v;
  t[11] !== r ? (v = () => {
    r.backgroundAgentSettings();
  }, t[11] = r, t[12] = v) : v = t[12];
  let b;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (b = BB(ki, {
    "aria-hidden": !0,
    color: "secondary",
    name: "arrow-right-up",
    size: "base"
  }), t[13] = b) : b = t[13];
  let y;
  t[14] !== v ? (y = BB("div", {
    className: "glass-1n2onr6 glass-14ndyrl glass-1e7ydrk",
    children: BB(to.Entry, {
      description: "Connect GitHub/GitLab, manage team and user settings, and configure environments",
      label: "Manage Settings",
      searchAliases: f,
      children: AJn(Sr, {
        onClick: v,
        rootStyle: sDt.legacyTertiaryButton,
        size: "md",
        variant: "outline",
        children: ["Open", b]
      })
    })
  }), t[14] = v, t[15] = y) : y = t[15];
  let w;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (w = ["slack", "cloud agents", "background agents"], t[16] = w) : w = t[16];
  let E;
  t[17] !== c.isLoadingUrl ? (E = c.isLoadingUrl ? BB(xx, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, t[17] = c.isLoadingUrl, t[18] = E) : E = t[18];
  let x;
  t[19] === Symbol.for("react.memo_cache_sentinel") ? (x = BB(ki, {
    "aria-hidden": !0,
    name: "arrow-right-up",
    size: "sm"
  }), t[19] = x) : x = t[19];
  let A;
  t[20] !== c.buttonText || t[21] !== c.connect || t[22] !== c.isLoadingUrl || t[23] !== E ? (A = BB("div", {
    className: "glass-1n2onr6 glass-14ndyrl glass-1e7ydrk glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-mha93p glass-fwd2i3 glass-y80zi5 glass-rbyuox",
    children: BB(to.Entry, {
      description: "Work with Cloud Agents from Slack",
      label: "Connect Slack",
      searchAliases: w,
      children: AJn(Sr, {
        disabled: c.isLoadingUrl,
        onClick: c.connect,
        rootStyle: sDt.legacyPrimaryButton,
        size: "sm",
        variant: "primary",
        children: [E, c.buttonText, x]
      })
    })
  }), t[20] = c.buttonText, t[21] = c.connect, t[22] = c.isLoadingUrl, t[23] = E, t[24] = A) : A = t[24];
  let M;
  return t[25] !== A || t[26] !== y ? (M = BB(Cce, {
    title: "Cloud Agents",
    children: BB(Vv, {
      bodyStyle: sDt.legacySectionBody,
      children: AJn(to.Root, {
        accessibleLabel: "Integrations",
        children: [y, A]
      })
    })
  }), t[25] = A, t[26] = y, t[27] = M) : M = t[27], M;
}
I(), mi(), hm();
import { c as RLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
sd(), I(), mi(), qn(), Na(), qp();
import { c as j9m } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as O2k, useSyncExternalStore as F2k } from "./react-runtime/react/esm-index-production.js";
I(), Sn();
var V9m = "update.mode";
function B2k(e) {
  return q9m(e).mode;
}
function q9m(e) {
  const t = e.inspect(V9m);
  if (t.policyValue !== void 0) return {
    mode: t.policyValue,
    source: "policy"
  };
  if (hbn(t) || t.memoryValue !== void 0) return {
    mode: t.value,
    source: "setting"
  };
  const n = X_r(e);
  return n === "dev" || n === "dogfood" || n === "candidate" ? {
    mode: "silentlyApplyOnQuit",
    source: "releaseTrack"
  } : {
    mode: "default",
    source: "releaseTrack"
  };
}
Xa(), q7n(), uP(), I(), Ct(), Ks(), Ec();
import { c as U2k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as $2k } from "./react-runtime/react/esm-index-production.js";
function H2k() {
  const e = U2k(4),
    t = b0(zr);
  let n;
  e[0] !== t ? (n = () => t?.isInitialized() ?? !0, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t?.onDidChangeGates ? (r = s => {
    const o = (t?.onDidChangeGates ?? It.None)(s);
    return () => o.dispose();
  }, e[2] = t?.onDidChangeGates, e[3] = r) : r = e[3], $2k(r, i, i);
}
Ec(), lo(), I();
var W2k = new Set(["dev", "dogfood", "candidate"]);
function G2k(e) {
  switch (e) {
    case "none":
      return "An organization policy turns off updates on this device.";
    case "manual":
      return "An organization policy turns off automatic update checks on this device. Use Check for Updates to get new versions.";
    case "start":
      return "An organization policy limits update checks on this device to when Cursor starts.";
    default:
      return;
  }
}
function j2k({
  releaseTrack: e,
  updateModePolicyValue: t,
  isLinux: n
}) {
  return W2k.has(e) && !n && (t === void 0 || t === "silentlyApplyOnQuit");
}
import { jsx as oke, Fragment as V2k, jsxs as RJn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var z9m = [{
    label: "Default",
    id: "stable",
    allow: ["enterprise", "self-serve"]
  }, {
    label: "Early Access",
    id: "prerelease",
    allow: ["self-serve"]
  }, {
    label: "Nightly",
    id: "dev",
    allow: ["self-serve"]
  }, {
    label: "Dogfood",
    id: "dogfood",
    allow: []
  }, {
    label: "Candidate",
    id: "candidate",
    allow: []
  }],
  K9m = "Update Access is managed by internal release-track policy.";
function Y9m(e, t) {
  return z9m.filter(n => n.allow.length === 0 ? t : !(!n.allow.includes(e) || n.id === "prerelease")).map(n => n.id);
}
function q2k(e) {
  const t = e.trim();
  return vxt(t) ? t : void 0;
}
function z2k() {
  const e = j9m(4),
    t = qi(Co);
  let n;
  e[0] !== t.applicationUserPersistentStorage ? (n = () => {
    const s = t.applicationUserPersistentStorage;
    return s.membershipType === Ji.ENTERPRISE && (s.isEnterprise ?? !1);
  }, e[0] = t.applicationUserPersistentStorage, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t ? (r = s => {
    const o = t.onChangeEffectManuallyDisposed({
      deps: [() => t.applicationUserPersistentStorage.membershipType, () => t.applicationUserPersistentStorage.isEnterprise],
      onChange: s
    });
    return () => o.dispose();
  }, e[2] = t, e[3] = r) : r = e[3], F2k(r, i, i);
}
function K2k() {
  const e = j9m(64),
    t = qi(zs),
    n = qi(Ko);
  let i;
  e[0] !== n ? (i = pJo(n), e[0] = n, e[1] = i) : i = e[1];
  const r = i,
    s = ST("enterprise_early_access"),
    o = F2e("internal_release_track_override", "releaseTrack"),
    a = F2e("internal_release_track_override", "statsigUrl"),
    c = F2e("internal_release_track_override", "unlockInternalTracks"),
    l = r ? a : "",
    u = r && c,
    h = H2k(),
    p = XNk(V9m);
  let g;
  e[2] !== p ? (g = G2k(p), e[2] = p, e[3] = g) : g = e[3];
  const f = g,
    v = z2k(),
    b = s || !v ? "self-serve" : "enterprise",
    [y, w] = zH(gxt, "stable");
  let E;
  e[4] !== y ? (E = vxt(y) ? y : "stable", e[4] = y, e[5] = E) : E = e[5];
  const x = E,
    [A] = zH(fxt, "");
  let M;
  e[6] !== r || e[7] !== o ? (M = r ? q2k(o) : void 0, e[6] = r, e[7] = o, e[8] = M) : M = e[8];
  const D = M;
  let L;
  e[9] !== r || e[10] !== A ? (L = r && vxt(A) ? A : void 0, e[9] = r, e[10] = A, e[11] = L) : L = e[11];
  const F = D ?? L,
    H = F !== void 0;
  let B;
  e[12] !== H || e[13] !== l ? (B = H ? l.trim() : "", e[12] = H, e[13] = l, e[14] = B) : B = e[14];
  const G = B,
    j = F ?? x;
  let q;
  e[15] !== j || e[16] !== b || e[17] !== u ? (q = new Set(Y9m(b, u)), q.add(j), e[15] = j, e[16] = b, e[17] = u, e[18] = q) : q = e[18];
  let z;
  e[19] !== q ? (z = z9m.filter(Ke => q.has(Ke.id)).map(Y2k), e[19] = q, e[20] = z) : z = e[20];
  const Y = z;
  let Z, X;
  e[21] !== F || e[22] !== h || e[23] !== b || e[24] !== x || e[25] !== w || e[26] !== u ? (Z = () => {
    !h || F !== void 0 || Y9m(b, u).includes(x) || w("stable");
  }, X = [F, h, b, x, w, u], e[21] = F, e[22] = h, e[23] = b, e[24] = x, e[25] = w, e[26] = u, e[27] = Z, e[28] = X) : (Z = e[27], X = e[28]), O2k(Z, X);
  let K;
  e[29] !== H || e[30] !== w ? (K = Ke => {
    H || w(Ke);
  }, e[29] = H, e[30] = w, e[31] = K) : K = e[31];
  const Q = K;
  let te;
  e[32] !== G || e[33] !== t ? (te = Ke => {
    Ke.preventDefault(), t.open(G, {
      openExternal: !0
    });
  }, e[32] = G, e[33] = t, e[34] = te) : te = e[34];
  const ee = te;
  let ne;
  e[35] !== ee || e[36] !== H || e[37] !== G ? (ne = H ? RJn("span", {
    children: [K9m, G.length > 0 ? RJn(V2k, {
      children: [" ", oke("a", {
        href: G,
        onClick: ee,
        rel: "noreferrer",
        target: "_blank",
        className: "glass-so031l glass-1q0q8m5 glass-37uy25 glass-1x8hp6t glass-l1v4ol glass-549hx6 glass-krqix3",
        children: "Open Statsig config"
      })]
    }) : null]
  }) : "By default, get notifications for stable updates. In Early Access, pre-release builds may be unstable for production work.", e[35] = ee, e[36] = H, e[37] = G, e[38] = ne) : ne = e[38];
  const oe = ne;
  let ce;
  e[39] !== j || e[40] !== p ? (ce = j2k({
    releaseTrack: j,
    updateModePolicyValue: p,
    isLinux: ff
  }), e[39] = j, e[40] = p, e[41] = ce) : ce = e[41];
  const le = ce,
    ue = b === "enterprise" || H,
    de = H ? K9m : "Enterprise users can only be notified on stable updates.";
  let pe;
  e[42] !== Q ? (pe = Ke => {
    Ke !== null && Q(Ke);
  }, e[42] = Q, e[43] = pe) : pe = e[43];
  let fe;
  e[44] !== j || e[45] !== ue || e[46] !== Y || e[47] !== pe ? (fe = oke("span", {
    className: "glass-78zum5 glass-1m56yxe",
    children: oke(_1, {
      "aria-label": "Update Access",
      disabled: ue,
      hug: !1,
      onValueChange: pe,
      options: Y,
      placement: "bottom-end",
      size: "md",
      value: j
    })
  }), e[44] = j, e[45] = ue, e[46] = Y, e[47] = pe, e[48] = fe) : fe = e[48];
  const me = fe;
  let Ce;
  e[49] !== ue || e[50] !== de || e[51] !== me ? (Ce = ue ? oke(Zh, {
    content: de,
    children: oke("span", {
      children: me
    })
  }) : me, e[49] = ue, e[50] = de, e[51] = me, e[52] = Ce) : Ce = e[52];
  let ye;
  e[53] !== oe || e[54] !== Ce ? (ye = oke(to.Entry, {
    description: oe,
    label: "Update Access",
    children: Ce
  }), e[53] = oe, e[54] = Ce, e[55] = ye) : ye = e[55];
  let ke;
  e[56] !== f ? (ke = f !== void 0 ? oke(to.Preview, {
    divider: "none",
    children: RJn("div", {
      className: "glass-1ur6ows glass-1e1y6u3 glass-11wthnw glass-1ja60sm glass-1vnbkiq glass-usxwy5 glass-1o7kk3e glass-1jkygx glass-exx8yu",
      children: [oke("div", {
        className: "glass-3wu3k6 glass-1yl5bsf glass-1qaq26d",
        children: "Updates Managed by Organization Policy"
      }), oke("div", {
        className: "glass-19aaqeu",
        children: f
      })]
    })
  }) : null, e[56] = f, e[57] = ke) : ke = e[57];
  let Re;
  e[58] !== le ? (Re = le ? oke(to.Preview, {
    divider: "none",
    children: RJn("div", {
      className: "glass-1ur6ows glass-1e1y6u3 glass-11wthnw glass-1ja60sm glass-1vnbkiq glass-usxwy5 glass-1o7kk3e glass-1jkygx glass-exx8yu",
      children: [oke("div", {
        className: "glass-3wu3k6 glass-1yl5bsf glass-1qaq26d",
        children: "\u26A0\uFE0F Warning: Updates Apply Automatically"
      }), oke("div", {
        className: "glass-19aaqeu",
        children: "This track will silently download and install updates without prompting whenever Cursor is closed."
      })]
    })
  }) : null, e[58] = le, e[59] = Re) : Re = e[59];
  let Ne;
  return e[60] !== ye || e[61] !== ke || e[62] !== Re ? (Ne = RJn(to.Root, {
    accessibleLabel: "Updates",
    children: [ye, ke, Re]
  }), e[60] = ye, e[61] = ke, e[62] = Re, e[63] = Ne) : Ne = e[63], Ne;
}
function Y2k(e) {
  return {
    value: e.id,
    label: e.label
  };
}
jr(), uP(), Ec(), Vn();
import { jsx as Lje, jsxs as MLa, Fragment as X2k } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Z2k(e) {
  const t = RLa(6),
    n = qi(_n),
    i = _j(n, e) ?? !1;
  let r;
  t[0] !== e || t[1] !== n ? (r = c => {
    Lv(n, e, c);
  }, t[0] = e, t[1] = n, t[2] = r) : r = t[2];
  const s = r,
    o = i === !0;
  let a;
  return t[3] !== s || t[4] !== o ? (a = [o, s], t[3] = s, t[4] = o, t[5] = a) : a = t[5], a;
}
function X9m(e) {
  const t = RLa(8),
    {
      description: n,
      id: i,
      label: r,
      settingKey: s
    } = e,
    [o, a] = Z2k(s);
  let c;
  t[0] !== o || t[1] !== a ? (c = Lje(hb, {
    checked: o,
    onCheckedChange: a
  }), t[0] = o, t[1] = a, t[2] = c) : c = t[2];
  let l;
  return t[3] !== n || t[4] !== i || t[5] !== r || t[6] !== c ? (l = Lje(to.Entry, {
    description: n,
    id: i,
    label: r,
    children: c
  }), t[3] = n, t[4] = i, t[5] = r, t[6] = c, t[7] = l) : l = t[7], l;
}
function Q2k() {
  const e = RLa(7),
    n = !!qi(nr).isGlass,
    i = ST("desktop_bridge"),
    r = n ? "constrained" : "fluid";
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = MLa(Vv, {
    children: [Lje(K2k, {}), Dc.localMode ? Lje(to.Root, {
      accessibleLabel: "Local agent runtime",
      children: Lje(X9m, {
        description: "Run Private Inference in a separate local process to isolate it from remote workspace activity. Reload Cursor after changing this setting.",
        id: "dedicated-local-agent-runtime",
        label: "Dedicated Agent Runtime",
        settingKey: "useDedicatedLocalAgentRuntimeHost"
      })
    }) : null]
  }), e[0] = s) : s = e[0];
  let o;
  e[1] !== i ? (o = i ? Lje(Vv, {
    title: "Desktop Bridge",
    children: Lje(to.Root, {
      accessibleLabel: "Desktop Bridge",
      children: Lje(X9m, {
        description: MLa(X2k, {
          children: ["Enable the ", Lje("code", {
            className: "glass-mpsg8l",
            children: "cursor desktop"
          }), " CLI command, which lists and sends messages to agent threads open in this desktop app. Restart Cursor after changing this setting."]
        }),
        label: "Allow CLI to access desktop agents",
        settingKey: "desktopBridgeUserEnabled"
      })
    })
  }) : null, e[1] = i, e[2] = o) : o = e[2];
  let a;
  return e[3] !== n || e[4] !== r || e[5] !== o ? (a = MLa(Cce, {
    legacyScrollGutter: n,
    title: "Beta",
    width: r,
    children: [s, o]
  }), e[3] = n, e[4] = r, e[5] = o, e[6] = a) : a = e[6], a;
}
I();
import { c as J2k } from "./react-runtime/react/esm-compiler-runtime-production.js";
I(), mi();
import { c as Z9m } from "./react-runtime/react/esm-compiler-runtime-production.js";
Na(), sd(), $4h(), V2(), ea(), qZ(), NA(), I(), g9();
var eOk = Object.freeze({});
function tOk() {
  const {
    isLoading: e,
    settings: t
  } = rUh();
  return {
    browserFeaturesVerdict: e ? "loading" : t.browserFeaturesVerdict,
    isAdminControlled: t.isAdminControlled,
    playwrightProtection: t.playwrightProtection
  };
}
function nOk() {
  return FH(eOk, tOk);
}
jr(), Ec(), Vn();
import { jsx as Nje, jsxs as iOk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var rOk = [{
    value: "none",
    label: "Off"
  }, {
    value: "editor",
    label: "Browser Tab"
  }],
  sOk = {
    autoOpenLocalhostUrls: !0,
    glassOpenWebLinksInBrowser: !1
  };
function Q9m(e, t) {
  const n = Z9m(6),
    i = Ou(e, _n),
    r = _j(i, t);
  let s;
  n[0] !== t || n[1] !== i ? (s = l => {
    Lv(i, t, l);
  }, n[0] = t, n[1] = i, n[2] = s) : s = n[2];
  const o = s,
    a = r ?? sOk[t];
  let c;
  return n[3] !== o || n[4] !== a ? (c = [a, o], n[3] = o, n[4] = a, n[5] = c) : c = n[5], c;
}
function oOk(e) {
  const t = Z9m(38),
    {
      settingsWorkspace: n
    } = e,
    i = qi(Yo),
    r = Ou(n, nr),
    s = Ou(n, $0),
    o = qi(Co),
    a = FH(o, aOk),
    c = r.isGlass === !0,
    {
      browserFeaturesVerdict: l,
      isAdminControlled: u,
      playwrightProtection: h
    } = nOk();
  let p;
  t[0] !== l || t[1] !== a ? (p = gN_({
    verdict: l,
    storedMode: _Ne(a)
  }), t[0] = l, t[1] = a, t[2] = p) : p = t[2];
  const g = p,
    f = g.displayedMode;
  let v;
  t[3] !== o ? (v = Y => {
    o.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !1), o.setApplicationUserPersistentStorage("lastBrowserConnectionMode", Y);
  }, t[3] = o, t[4] = v) : v = t[4];
  const b = v;
  let y;
  t[5] !== i || t[6] !== f || t[7] !== s || t[8] !== b ? (y = Y => {
    if (Y !== null) {
      if (Y !== f) {
        if (Y === "editor") try {
          i.trackEvent("browser.browserTabClick");
        } catch {}
        b(Y);
      }
      s.refreshMcpProviderCaches();
    }
  }, t[5] = i, t[6] = f, t[7] = s, t[8] = b, t[9] = y) : y = t[9];
  const w = y;
  let E;
  t[10] !== u || t[11] !== o ? (E = Y => {
    u || o.setApplicationUserPersistentStorage("composerState", Z => ({
      ...Z,
      playwrightProtection: Y,
      userManuallyChangedPlaywrightProtection: !0
    }));
  }, t[10] = u, t[11] = o, t[12] = E) : E = t[12];
  const x = E,
    [A, M] = Q9m(n, "autoOpenLocalhostUrls"),
    [D, L] = Q9m(n, "glassOpenWebLinksInBrowser");
  let O;
  t[13] !== f || t[14] !== w || t[15] !== g.pickerDisabled ? (O = Nje(_1, {
    "aria-label": "Browser Mode",
    disabled: g.pickerDisabled,
    onValueChange: w,
    options: rOk,
    placement: "bottom-end",
    value: f
  }), t[13] = f, t[14] = w, t[15] = g.pickerDisabled, t[16] = O) : O = t[16];
  let F;
  t[17] !== O || t[18] !== g.statusText ? (F = Nje(to.Entry, {
    description: g.statusText,
    id: GDo,
    label: wce.automation,
    children: O
  }), t[17] = O, t[18] = g.statusText, t[19] = F) : F = t[19];
  const H = `${wce.protectionDescription}${u ? " (controlled by admin)" : ""}`;
  let B;
  t[20] !== x || t[21] !== h ? (B = Nje(hb, {
    checked: h,
    onCheckedChange: x
  }), t[20] = x, t[21] = h, t[22] = B) : B = t[22];
  let G;
  t[23] !== H || t[24] !== B ? (G = Nje(to.Entry, {
    description: H,
    id: qDo,
    label: wce.protection,
    children: B
  }), t[23] = H, t[24] = B, t[25] = G) : G = t[25];
  let j;
  t[26] !== A || t[27] !== M ? (j = Nje(to.Entry, {
    description: "Automatically open localhost links in the Browser Tab",
    label: wce.showLocalhostLinks,
    children: Nje(hb, {
      checked: A,
      onCheckedChange: M
    })
  }), t[26] = A, t[27] = M, t[28] = j) : j = t[28];
  let q;
  t[29] !== D || t[30] !== c || t[31] !== L ? (q = c ? Nje(to.Entry, {
    description: "Automatically open http and https links in the Browser Tab",
    label: wce.openWebLinks,
    children: Nje(hb, {
      checked: D,
      onCheckedChange: L
    })
  }) : null, t[29] = D, t[30] = c, t[31] = L, t[32] = q) : q = t[32];
  let z;
  return t[33] !== j || t[34] !== q || t[35] !== F || t[36] !== G ? (z = Nje(Vv, {
    children: iOk(to.Root, {
      accessibleLabel: wce.section,
      children: [F, G, j, q]
    })
  }), t[33] = j, t[34] = q, t[35] = F, t[36] = G, t[37] = z) : z = t[37], z;
}
function aOk(e) {
  return e.applicationUserPersistentStorage.lastBrowserConnectionMode;
}
I(), mi(), yZ(), qp(), eh();
import { c as DLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as MJn } from "./react-runtime/react/esm-index-production.js";
I();
var Ysn = class extends Error {
    constructor(e) {
      super(e), this.name = "Warning";
    }
  },
  J9m = [{
    domain: "api2.cursor.sh",
    purpose: "API requests"
  }, {
    domain: "api3.cursor.sh",
    purpose: "Cursor Tab"
  }, {
    domain: "api4.cursor.sh",
    purpose: "Cursor Tab (regional)"
  }, {
    domain: "*.api5.cursor.sh",
    purpose: "Agent requests"
  }, {
    domain: "repo42.cursor.sh",
    purpose: "Training telemetry"
  }, {
    domain: "*.authentication.cursor.sh",
    purpose: "Authentication"
  }, {
    domain: "authenticator.cursor.sh",
    purpose: "Authentication UI (login page)"
  }, {
    domain: "marketplace.cursorapi.com",
    purpose: "Extension marketplace"
  }, {
    domain: "cursor-cdn.com",
    purpose: "Marketplace CDN"
  }, {
    domain: "downloads.cursor.com",
    purpose: "Client updates"
  }],
  cOk = {
    dns: "DNS",
    http2: "HTTP/2",
    tls: "SSL",
    unary: "API",
    ping: "Ping",
    stream: "Chat",
    bidi: "Agent",
    marketplace: "Marketplace",
    auth: "Authentication",
    authUI: "Authentication UI",
    cursorTab: "Cursor Tab",
    agentEndpoint: "Agent Endpoint",
    downloads: "Downloads",
    cdn: "CDN"
  },
  PLa = {
    http2: void 0,
    tls: void 0,
    unary: void 0,
    ping: void 0,
    stream: void 0,
    bidi: void 0,
    marketplace: void 0,
    auth: void 0,
    authUI: void 0,
    cursorTab: void 0,
    agentEndpoint: void 0,
    downloads: void 0,
    cdn: void 0
  };
function JAr(e) {
  return cOk[e] ?? e.toUpperCase();
}
function lOk(e) {
  return Object.values(e).some(t => t !== void 0);
}
function uOk(e) {
  return e === void 0 ? "Not run" : e === null ? "Running" : e === !0 ? "Success" : e === !1 ? "Failed" : e instanceof Ysn ? `Warning: ${e.message}` : e instanceof Error ? `Error: ${e.message}` : String(e);
}
function dOk(e, t) {
  const n = ["Cursor Network Diagnostic Results", ""],
    i = Object.entries(e).filter(([, s]) => s instanceof Error && !(s instanceof Ysn)),
    r = Object.entries(e).filter(([, s]) => s instanceof Ysn);
  i.length > 0 && n.push(`FAILED (${i.length}): ${i.map(([s]) => JAr(s)).join(", ")}`), r.length > 0 && n.push(`WARNINGS (${r.length}): ${r.map(([s]) => JAr(s)).join(", ")}`), (i.length > 0 || r.length > 0) && n.push("");
  for (const [s, o] of Object.entries(e)) {
    n.push(`${JAr(s)}: ${uOk(o)}`);
    const a = t[s] ?? [];
    a.length > 0 && (n.push("Logs:"), n.push(...a.map(c => `  ${c}`))), n.push("");
  }
  return n.join(`
`).trim();
}
I(), Ov(), gn(), qp();
var eRr = 5e3,
  hOk = "https://marketplace.cursorapi.com",
  e6m = 6e4;
function dlt(e) {
  return e instanceof Error ? e : new Error(String(e));
}
async function pOk(e) {
  const {
      everythingProviderService: t
    } = e.services,
    {
      log: n,
      setResult: i
    } = e.sink;
  i("dns", null);
  const r = await t.waitForOnlyLocalProvider(eRr);
  let s = !0;
  for (const o of ["nodejs", "system"]) for (let a = 0; a < 4; a++) {
    const c = await r.runCommand(cVt.DNSLookup, {
      source: o
    });
    if (a === 0 && c?.servers && (n("dns", `Host: ${c.host}`), n("dns", `Servers: ${c.servers}`)), c === void 0) s = new Error("No response"), n("dns", `Error: ${s}`);else if (c?.error) s = new Error(c.error), n("dns", `Error: ${s}`);else {
      const l = c.duration;
      n("dns", `Resolved to ${c.address} in ${l}ms`), l > 1500 && (s = new Error(`DNS lookup took ${l}ms`));
    }
  }
  n("dns", `Result: ${s}`), i("dns", s);
}
async function mOk(e) {
  const {
      everythingProviderService: t
    } = e.services,
    {
      log: n,
      setResult: i
    } = e.sink;
  i("http2", null);
  const r = await t.waitForOnlyLocalProvider(eRr),
    s = Date.now();
  n("http2", "Start");
  const o = await r.runCommand(cVt.Http2Ping, {});
  if (o?.error) {
    n("http2", `Host: ${o.host}`), n("http2", `Error: ${o.error}`), i("http2", new Error(o.error));
    return;
  }
  if (o) {
    n("http2", `Host: ${o.host}`), n("http2", `Protocol: ${o.protocol}`);
    const a = o.protocol === "h2" ? !0 : new Error(`Unexpected protocol: ${o.protocol}`);
    n("http2", `Result: ${a} in ${Date.now() - s}ms`), i("http2", a);
  } else i("http2", new Error("No response"));
}
async function gOk(e) {
  const {
      everythingProviderService: t
    } = e.services,
    {
      log: n,
      setResult: i
    } = e.sink;
  i("tls", null);
  const r = await t.waitForOnlyLocalProvider(eRr),
    s = Date.now();
  n("tls", "Start");
  const o = await r.runCommand(cVt.InspectTLSInfo, {});
  if (o === void 0) {
    i("tls", new Error("No response"));
    return;
  }
  if (o?.error) {
    n("tls", `Error: ${o.error} in ${Date.now() - s}ms`), i("tls", new Error(o.error));
    return;
  }
  n("tls", `URL: ${o.url}`), n("tls", `Status: ${o.status}`), n("tls", `IP: ${o.ip}`), n("tls", `Issuer: ${o.issuer}`), n("tls", `Name: ${o.name}`), n("tls", `AltName: ${o.altName}`), n("tls", `DNS Time: ${o.dns_time}ms`), n("tls", `Connect Time: ${o.connect_time}ms`), n("tls", `TLS Time: ${o.tls_time}ms`);
  const a = o.issuer.toString(),
    c = a.includes("Google Trust Services") || a.includes("Amazon RSA") ? !0 : new Ysn(`Encrypted traffic is being intercepted by unrecognized certificate: ${o.issuer}`);
  n("tls", `Result: ${c} in ${Date.now() - s}ms`), i("tls", c);
}
async function fOk(e, t) {
  const {
      configurationService: n,
      productService: i
    } = e.services,
    {
      log: r,
      setResult: s
    } = e.sink;
  try {
    let o = n.getValue(YHn);
    o || (o = i.extensionsGallery?.serviceUrl ?? hOk);
    const a = new URL(o);
    a.pathname = "/";
    const c = Date.now();
    r("marketplace", `Host: ${a.host}`);
    const l = await fetch(a.toString(), {
      signal: t
    });
    if (r("marketplace", `Response in ${Date.now() - c}ms`), r("marketplace", `Response: ${l.status} ${l.statusText}`), r("marketplace", `Response Type: ${l.type}`), r("marketplace", `Server: ${l.headers.get("server")}`), r("marketplace", `Result: ${l.ok ? "OK" : "ERROR"} in ${Date.now() - c}ms`), l.ok) {
      s("marketplace", !0);
      return;
    }
    s("marketplace", new Error(`Invalid response: HTTP ${l.status} ${l.statusText}${l.headers.has("server") ? ` via ${l.headers.get("server")}` : ""}${l.type === "cors" ? " during CORS" : ""}`));
  } catch (o) {
    r("marketplace", `Error: ${o}`), s("marketplace", dlt(o));
  }
}
async function vOk(e, t) {
  const {
      log: n,
      setResult: i
    } = e.sink,
    r = await e.services.aiService.healthClient();
  i("unary", null);
  try {
    n("unary", "Start");
    const o = (await r.unary({}, {
      signal: t
    })).payload === "ok" ? !0 : new Error("Invalid response");
    n("unary", `Result: ${o}`), i("unary", o);
  } catch (s) {
    n("unary", `Error: ${s}`), i("unary", dlt(s));
  }
}
async function _Ok(e, t) {
  const {
      log: n,
      setResult: i
    } = e.sink,
    r = await e.services.aiService.healthClient();
  i("ping", null);
  try {
    let s = 0;
    const o = [];
    let a = Date.now();
    for (let u = 0; u < 5; u++) {
      n("ping", `Sending ping ${u + 1}`);
      const h = await r.ping({
        payload: "ping"
      }, {
        signal: t
      });
      h.payload === "ping" && s++;
      const p = Date.now() - a;
      n("ping", `Response: '${h.payload}' in ${p}ms`), o.push(p), a = Date.now();
    }
    const c = o[o.length - 1],
      l = s >= 5 ? c < 1e3 ? !0 : new Error(`Response took ${c}ms`) : new Error(`Incomplete response (${s}/${o.length} valid chunks)`);
    n("ping", `Result: ${l}`), i("ping", l);
  } catch (s) {
    n("ping", `Error: ${s}`), i("ping", dlt(s));
  }
}
async function bOk(e, t) {
  const {
      log: n,
      setResult: i
    } = e.sink,
    r = await e.services.aiService.healthClient();
  i("stream", null);
  try {
    const s = e.disableHttp2 ? "streamSSE" : "stream";
    n("stream", `Starting ${s}`);
    const o = await r[s]({
      payload: "foo"
    }, {
      signal: t
    });
    let a = 0;
    const c = [];
    let l = Date.now();
    for await (const h of o) {
      if (h.payload === "foo") a++;else throw new Error(`unexpected payload: ${JSON.stringify(h)}`);
      const p = Date.now() - l;
      n("stream", `Response: '${h.payload}' in ${p}ms`), c.push(p), l = Date.now();
    }
    const u = a < 5 ? new Error(`Incomplete response (${a}/${c.length} valid chunks)`) : c[0] > 2e3 ? new Error("Streaming responses are being buffered by a proxy in your network environment") : !0;
    n("stream", `Result: ${u}`), i("stream", u);
  } catch (s) {
    n("stream", `Error: ${s}`), i("stream", dlt(s));
  }
}
async function yOk(e, t) {
  const {
      log: n,
      setResult: i
    } = e.sink,
    r = await e.services.aiService.healthClient();
  i("bidi", null);
  try {
    n("bidi", "Starting stream");
    const s = new ATe(8e3),
      o = await r.streamBidi(s, {
        signal: t
      });
    let a = 0;
    const c = [];
    let l = Date.now();
    n("bidi", "Pushing first message"), s.push({
      payload: "foo"
    });
    for await (const h of o) {
      h.payload === "foo" && a++;
      const p = Date.now() - l;
      if (n("bidi", `Response: '${h.payload}' in ${p}ms`), c.push(p), l = Date.now(), a > 4) {
        s.end();
        break;
      }
      await new Promise(g => setTimeout(g, 500)), n("bidi", "Pushing next message"), s.push({
        payload: "foo"
      });
    }
    const u = a === 0 || c.length === 0 || a > 1 && a < 5 ? new Error(`Incomplete response (${a}/${c.length} valid chunks)`) : a === 1 || c[0] > 2e3 ? new Error(e.disableHttp2 ? "HTTP/1.1 SSE responses are being buffered by a proxy in your network environment" : "Bidirectional streaming is not supported by the http2 proxy in your network environment") : !0;
    n("bidi", `Result: ${u}`), i("bidi", u);
  } catch (s) {
    n("bidi", `Error: ${s}`), i("bidi", dlt(s));
  }
}
async function LLa(e, t, n, i) {
  const {
    log: r,
    setResult: s
  } = e.sink;
  s(t, null);
  try {
    const o = new URL(n),
      a = Date.now();
    r(t, `Host: ${o.host}`);
    const c = await fetch(o.toString(), {
        method: "GET",
        redirect: "follow",
        signal: i
      }),
      l = Date.now() - a;
    if (r(t, `Response: ${c.status} ${c.statusText} in ${l}ms`), c.status < 500) {
      s(t, !0);
      return;
    }
    s(t, new Error(`HTTP ${c.status} ${c.statusText}`));
  } catch (o) {
    r(t, `Error: ${o}`), s(t, dlt(o));
  }
}
async function NLa(e, t, n) {
  const {
      everythingProviderService: i
    } = e.services,
    {
      log: r,
      setResult: s
    } = e.sink;
  s(t, null);
  try {
    const o = await i.waitForOnlyLocalProvider(eRr);
    r(t, `DNS lookup: ${n}`);
    const a = await o.runCommand(cVt.DNSLookup, {
      source: "nodejs",
      hostname: n
    });
    if (a === void 0) {
      r(t, "Error: No response"), s(t, new Error("No response from DNS lookup"));
      return;
    }
    if (a.error) {
      r(t, `Error: ${a.error}`), s(t, new Error(a.error));
      return;
    }
    r(t, `Resolved ${n} to ${a.address} in ${a.duration}ms`), s(t, !0);
  } catch (o) {
    r(t, `Error: ${o}`), s(t, dlt(o));
  }
}
async function Tce(e, t, n) {
  const i = new AbortController();
  let r = !1,
    s = !1;
  const o = {
      log: (c, l) => {
        s || e.sink.log(c, l);
      },
      setResult: (c, l) => {
        s || (c === t && (r = l !== null), e.sink.setResult(c, l));
      }
    },
    a = c => {
      s || r || (o.log(t, `Error: ${c}`), o.setResult(t, dlt(c)));
    };
  try {
    if ((await op(n({
      ...e,
      sink: o
    }, i.signal).then(() => !0, l => (a(l), !0)), e6m)) === void 0 && (s = !0, i.abort(), !r)) {
      const l = e6m / 1e3;
      e.sink.log(t, `Result: no response after ${l}s`), e.sink.setResult(t, new Error(`No response after ${l}s`));
    }
  } catch (c) {
    a(c);
  }
}
async function SOk(e) {
  await Promise.allSettled([Tce(e, "dns", t => pOk(t)), e.disableHttp2 ? Promise.resolve() : Tce(e, "http2", t => mOk(t)), Tce(e, "tls", t => gOk(t)), Tce(e, "marketplace", fOk), Tce(e, "unary", vOk), Tce(e, "ping", _Ok), Tce(e, "stream", bOk), Tce(e, "bidi", yOk), Tce(e, "auth", (t, n) => LLa(t, "auth", "https://prod.authentication.cursor.sh", n)), Tce(e, "authUI", t => NLa(t, "authUI", "authenticator.cursor.sh")), Tce(e, "cursorTab", t => NLa(t, "cursorTab", "api3.cursor.sh")), Tce(e, "agentEndpoint", t => NLa(t, "agentEndpoint", "agent.api5.cursor.sh")), Tce(e, "downloads", (t, n) => LLa(t, "downloads", "https://downloads.cursor.com", n)), Tce(e, "cdn", (t, n) => LLa(t, "cdn", "https://cursor-cdn.com", n))]);
}
Xa(), Ec(), Lp(), Sn();
import { jsx as eD, jsxs as VFe } from "./react-runtime/react/esm-jsx-runtime-production.js";