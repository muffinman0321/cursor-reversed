function nIC(t) {
  const e = t.map(sIC);
  return {
    prepared: e,
    rowById: new Map(e.map((n, i) => [n.entry.id, t[i]]))
  };
}
function iIC(t, e, n) {
  return sDv(t.prepared, e, {
    browseWhenEmpty: n?.browseWhenEmpty,
    browseRank: rIC,
    limit: n?.limit
  }).map((r, s) => {
    const o = t.rowById.get(r.entry.id);
    if (o === void 0) throw new Error(`Missing glass settings search row for ${r.entry.id}`);
    return {
      ...o,
      matchKind: "label",
      score: 1e6 - s
    };
  });
}
function rIC(t, e, n, i) {
  return ZEC(t.entry.label, e.entry.label, n, i);
}
function sIC(t) {
  const e = t.item.isTabTitle === !0;
  return {
    entry: {
      id: `setting:${t.item.tab}:${t.itemKey}`,
      label: t.value,
      description: t.description,
      aliases: t.aliases,
      destination: e ? {
        kind: "tab",
        tab: t.item.tab
      } : {
        kind: "label",
        fullText: t.value,
        tab: t.item.tab
      }
    },
    normalizedAliases: t.aliases.map(jme),
    normalizedChildKeywords: t.childKeywords.map(jme),
    normalizedDescription: jme(t.description),
    normalizedKeywords: jme(t.keywords.join(" ")),
    normalizedLabel: jme(t.value)
  };
}
function oIC(t) {
  return t.filter((e, n, i) => e.length > 0 && i.indexOf(e) === n);
}
function Ss_(t, e) {
  return e <= 0 ? 0 : Math.min(Math.max(t, 0), e - 1);
}
function aIC({
  currentIndex: t,
  delta: e,
  resultCount: n
}) {
  return n <= 0 ? 0 : ((Ss_(t, n) + e) % n + n) % n;
}
var ks_ = L({
    "glass-settings-search-results.js"() {
      "use strict";

      E(), uic(), JEC();
    }
  }),
  eFs,
  Ogc = L({
    "profile-handle-utils.js"() {
      "use strict";

      E(), eFs = "user_profile_glass";
    }
  });
import { c as lIC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cIC() {
  const t = lIC(4),
    e = Qe(jC),
    i = Qe(Fy).cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
  let r;
  return t[0] !== e.isBuilt || t[1] !== e.isExtensionDevelopment || t[2] !== i ? (r = F2s({
    isBuilt: e.isBuilt,
    isExtensionDevelopment: e.isExtensionDevelopment,
    isDevUser: i
  }), t[0] = e.isBuilt, t[1] = e.isExtensionDevelopment, t[2] = i, t[3] = r) : r = t[3], r;
}
var uIC = L({
    "use-glass-dev-tools-enabled.react.js"() {
      "use strict";

      E(), _I(), Lk(), B2s(), Yn();
    }
  }),
  s4n = L({
    "use-stable-array.react.js"() {
      "use strict";

      E(), T$g();
    }
  });
import { useMemo as Fgc } from "./react-runtime/react/esm-index-production.js";
function ws_(t) {
  const e = Qe(ts),
    n = Qe(ia),
    i = Qe(Pr),
    r = ji(t, LE),
    s = cIC(),
    o = _l(eDe),
    {
      subscribe: a,
      getSnapshot: l
    } = Fgc(() => ({
      subscribe(f) {
        const g = () => {
          f();
        };
        e.addSubscriptionChangedListener(g), e.addSubscriptionStatusChangedListener(g), e.addLoginChangedListener(g);
        const _ = n.applicationUserPersistentStorage,
          b = n.onChangeEffectManuallyDisposed({
            deps: [() => _.isEnterprise, () => _.hasAutoSpillover, () => _.hasTieredSelfServeTeamSpillover, () => _.useClaudeKey, () => _.useOpenAIKey],
            onChange: g
          }),
          y = i.onDidChangeGates(g),
          S = Rve(r.settingsDismissedClaudeKeyWarning, g),
          k = Rve(r.settingsDismissedOpenAIKeyWarning, g);
        return () => {
          e.removeSubscriptionChangedListener(g), e.removeSubscriptionStatusChangedListener(g), e.removeLoginChangedListener(g), b.dispose(), y.dispose(), S.dispose(), k.dispose();
        };
      },
      getSnapshot: () => ({
        visibility: nDv({
          signedIn: e.isAuthenticated(),
          membershipType: e.membershipType(),
          storage: n.applicationUserPersistentStorage,
          appearanceEnabled: !0,
          developerToolsEnabled: s,
          profileTabEnabled: i.checkFeatureGate(eFs, {
            disableExposureLog: !1
          }),
          voiceTabEnabled: o,
          dismissedClaudeKeyWarning: r.settingsDismissedClaudeKeyWarning.get(),
          dismissedOpenAIKeyWarning: r.settingsDismissedOpenAIKeyWarning.get()
        })
      })
    }), [r, e, s, i, n, o]),
    c = VO(a, l),
    u = c.visibility,
    d = Fgc(() => iDv(u, {
      isGlass: !0
    }), [c]),
    h = uDe(d.visibleTabs);
  return Fgc(() => ({
    visibleTabs: h,
    tabsWithDividers: d.tabsWithDividers,
    visibleFooterItems: d.visibleFooterItems,
    tabTitle: d.tabTitle,
    tabNotificationCount: d.tabNotificationCount
  }), [d, h]);
}
var Cs_ = L({
    "use-glass-settings-nav-model.react.js"() {
      "use strict";

      E(), Qc(), Ja(), rDv(), WG(), NA(), Rs(), bs(), Ogc(), pu(), uIC(), Yn(), s4n(), YG();
    }
  }),
  Ts_,
  dIC = L({
    "searchIndex.js"() {
      "use strict";

      E(), QOv(), Ts_ = 100;
    }
  });
import { createContext as hIC, useContext as pIC } from "./react-runtime/react/esm-index-production.js";
function mIC() {
  return pIC(Bgc);
}
var Bgc,
  Es_ = L({
    "glass-settings-search-index-mode.react.js"() {
      "use strict";

      E(), Bgc = hIC(!1);
    }
  }),
  Ugc = L({
    "workspace-context.react.js"() {
      "use strict";

      E(), lXt();
    }
  });
import { c as fIC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as gIC, useState as vIC } from "./react-runtime/react/esm-index-production.js";
import { jsx as o4n, jsxs as _IC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bIC(t) {
  const e = fIC(15),
    {
      settingsWorkspace: n
    } = t,
    i = _l("mac_computer_use"),
    r = Qe(ia),
    s = ji(n, iu),
    o = zl(r, SIC);
  let a;
  e[0] !== o ? (a = new Set(o.split(`
`).filter(Boolean)), e[0] = o, e[1] = a) : a = e[1];
  let l;
  e[2] !== a ? (l = [...a], e[2] = a, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {}, e[4] = u) : u = e[4];
  const [d, h] = vIC(u);
  let p, f;
  if (e[5] !== c || e[6] !== s ? (p = () => {
    for (const y of c) s.executeCommand("cursor.computerUse.describeApp", y).then(S => h(k => ({
      ...k,
      [y]: S
    })), yIC);
  }, f = [c, s], e[5] = c, e[6] = s, e[7] = p, e[8] = f) : (p = e[7], f = e[8]), gIC(p, f), !i) return null;
  let g;
  e[9] !== r ? (g = y => r.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", S => (S ?? []).filter(k => _ic(k) !== y)), e[9] = r, e[10] = g) : g = e[10];
  const _ = g;
  let b;
  return e[11] !== d || e[12] !== c || e[13] !== _ ? (b = o4n(Cg, {
    description: Is_,
    title: jgc,
    children: c.length === 0 ? o4n(yp, {
      body: xs_
    }) : o4n(Ys.Root, {
      accessibleLabel: jgc,
      children: c.map(y => {
        const S = d[y]?.name ?? y,
          k = d[y]?.iconDataUri;
        return o4n(Ys.Entry, {
          label: _IC("span", {
            className: "glass-6s0dn4 glass-3nfvp2 glass-ehausa",
            children: [k?.startsWith("data:image/") ? o4n("img", {
              className: "glass-lup9mm glass-1kky2od",
              alt: "",
              src: k
            }) : null, S]
          }),
          layout: "row",
          searchAliases: ["computer use", "always-allowed apps", y],
          children: o4n(Fn, {
            "aria-label": `Remove ${S}`,
            onClick: () => _(y),
            size: "sm",
            variant: "outline",
            children: "Remove"
          })
        }, y);
      })
    })
  }), e[11] = d, e[12] = c, e[13] = _, e[14] = b) : b = e[14], b;
}
function yIC() {}
function SIC(t) {
  return (t.applicationUserPersistentStorage.composerState.mcpAllowedTools ?? []).map(_ic).filter(kIC).join(`
`);
}
function kIC(t) {
  return t !== void 0;
}
var jgc,
  Is_,
  xs_,
  wIC = L({
    "agents-computer-use-section.react.js"() {
      "use strict";

      E(), Rt(), Ja(), EDv(), pu(), Dp(), Yn(), zf(), jgc = "Computer Use", Is_ = "Always-allowed apps: Cursor can use these in any chat without asking. Remove one to be asked again.", xs_ = "No always-allowed apps yet. Choose Always Allow when Cursor asks to use an app.";
    }
  });
import { c as CIC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as As_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TIC(t) {
  const e = CIC(10),
    {
      trackSettingChange: n
    } = t,
    i = Qe(Vu),
    r = _l("glass_remember_new_agent_environment_selection"),
    s = t7e(),
    o = YKv(),
    a = _7("newAgentDefaultEnvironment") ?? "last-used";
  if (!r) return null;
  let l;
  e[0] !== i || e[1] !== n ? (l = d => {
    d !== null && dFw(d) && (gg(i, "newAgentDefaultEnvironment", d), n("new_agent_default_environment", "agents", d));
  }, e[0] = i, e[1] = n, e[2] = l) : l = e[2];
  let c;
  e[3] !== s || e[4] !== o ? (c = fic.map(d => ({
    value: d.id,
    label: d.label,
    disabled: (d.id === "cloud" || d.id === "shared-pool" || d.id === "remote-control") && s || d.id === "remote-control" && !o
  })), e[3] = s, e[4] = o, e[5] = c) : c = e[5];
  let u;
  return e[6] !== a || e[7] !== l || e[8] !== c ? (u = As_(Ys.Entry, {
    description: "Where new agents start by default",
    label: "Default Environment",
    children: As_(F1, {
      onValueChange: l,
      options: c,
      placement: "bottom-end",
      value: a
    })
  }), e[6] = a, e[7] = l, e[8] = c, e[9] = u) : u = e[9], u;
}
var EIC = L({
    "agents-default-environment-entry.react.js"() {
      "use strict";

      E(), Rt(), wu(), n7e(), pu(), uee(), i7e(), Yn(), fu(), h9i();
    }
  }),
  Kdt,
  Ptn = L({
    "remoteAgentHostGate.js"() {
      "use strict";

      E(), Kdt = "remote_agent_host_glass";
    }
  });
function Rs_(t) {
  return t.label === "" ? "this device" : `\u201C${t.label}\u201D`;
}
function IIC(t) {
  return `Disconnect ${Rs_(t)} from this computer?`;
}
function xIC(t) {
  return `Disconnect ${Rs_(t)} from all computers?`;
}
function AIC(t) {
  return {
    label: t.label === "" ? Hgc : t.label,
    description: `Waiting for approval \xB7 code ${t.code}`
  };
}
function RIC(t) {
  return `Paired with this computer \xB7 ${t.lastUsedAtMs === void 0 ? "Not used yet" : `Last used ${IY(t.lastUsedAtMs, !0)}`}`;
}
var a4n,
  Ps_,
  Ms_,
  $gc,
  Ds_,
  Hgc,
  Ns_,
  Ls_,
  Os_,
  Fs_,
  Bs_,
  Us_,
  js_,
  $s_,
  Wgc,
  Hs_,
  Ggc,
  Ws_,
  Gs_,
  qs_,
  zs_,
  Vs_,
  Ks_,
  Ys_,
  qgc,
  Xs_,
  $8i,
  H8i,
  Qs_,
  Zs_,
  Js_,
  zgc = L({
    "remote-control-copy.js"() {
      "use strict";

      E(), xY(), a4n = "Remote Control", Ps_ = "Allow agents on this computer to be controlled remotely from mobile", Ms_ = "Turn Remote Control on again to reset this computer", $gc = "Paired Devices", Ds_ = "No devices are currently paired with this computer.", Hgc = "Unnamed device", Ns_ = "Disconnect", Ls_ = "It won\u2019t be able to control this computer until it\u2019s authorized here again.", Os_ = "&&Disconnect", Fs_ = "Disconnect from All Computers", Bs_ = "It won\u2019t be able to control any of your computers. To use it again, authorize it as a new device.", Us_ = "&&Disconnect from All Computers", js_ = "Approve", $s_ = "Reject", Wgc = "Remote Control runs on a cloud agent, which requires data storage that your current privacy mode disables", Hs_ = "Enable Remote Control for this computer", Ggc = "Allow agents on this computer to be controlled from your other devices", Ws_ = "Disable Remote Control on all of my computers", Gs_ = "Unregisters every computer on your account; you can register any of them again later", qs_ = "Unregister All", zs_ = "Disable Remote Control on all of your computers?", Vs_ = "This will turn off Remote Control on every computer associated with your account.", Ks_ = "&&Unregister All", Ys_ = "Couldn\u2019t unregister some computers. Try again.", qgc = "Computer Name", Xs_ = "Change how this computer appears on other devices", $8i = {
        sectionTitle: a4n,
        workersLabel: a4n,
        workersDescription: Ps_
      }, H8i = {
        sectionTitle: "Self-Hosted Workers",
        workersLabel: "Enable local self-hosted workers",
        workersDescription: "Allow cloud agents to run in your local environment."
      }, Qs_ = {
        disconnected: {
          label: "Offline",
          variant: "warn"
        },
        connecting: {
          label: "Connecting\u2026",
          variant: "neutral"
        },
        connected: {
          label: "Connected",
          variant: "success"
        },
        clockSkewed: {
          label: "Check Clock",
          variant: "warn"
        },
        otherWindow: {
          label: "Another Window",
          variant: "neutral"
        }
      }, Zs_ = "Remote Control is running in another Cursor window", Js_ = "This computer\u2019s clock is wrong; set the date and time automatically to connect";
    }
  });
import { c as PIC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as MIC, useState as l4n } from "./react-runtime/react/esm-index-production.js";
function eo_() {
  const t = PIC(10),
    [e, n] = l4n(BIC),
    [i, r] = l4n(FIC),
    [s, o] = l4n(OIC),
    [a, l] = l4n(LIC),
    [c, u] = l4n(NIC),
    [d, h] = l4n(DIC);
  let p, f;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
    const y = bS(vC.onDidChange(S => {
      n(S), r(S);
    }), vC.onDidChangePending(o), vC.onDidChangeConnectionState(l), vC.onDidChangeDisplayName(u), vC.onDidChangeKeyRefused(h));
    return () => y.dispose();
  }, f = [], t[0] = p, t[1] = f) : (p = t[0], f = t[1]), MIC(p, f);
  let g;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (g = y => {
    vC.pending || (n(y), vC.requestEnabled(y).then(() => {
      n(vC.enrolled);
    }));
  }, t[2] = g) : g = t[2];
  const _ = g;
  let b;
  return t[3] !== a || t[4] !== c || t[5] !== e || t[6] !== d || t[7] !== s || t[8] !== i ? (b = {
    enrolled: e,
    publishedEnrolled: i,
    pending: s,
    connectionState: a,
    displayName: c,
    keyRefused: d,
    setEnrolled: _
  }, t[3] = a, t[4] = c, t[5] = e, t[6] = d, t[7] = s, t[8] = i, t[9] = b) : b = t[9], b;
}
function DIC() {
  return vC.keyRefused;
}
function NIC() {
  return vC.displayName;
}
function LIC() {
  return vC.connectionState;
}
function OIC() {
  return vC.pending;
}
function FIC() {
  return vC.enrolled;
}
function BIC() {
  return vC.enrolled;
}
var to_ = L({
    "use-remote-agent-host-enrollment.react.js"() {
      "use strict";

      E(), Ve(), K9i();
    }
  }),
  no_,
  vre,
  io_ = L({
    "remoteAgentHostControllerTrustSync.js"() {
      "use strict";

      E(), bi(), qt(), Ve(), no_ = class {
        constructor() {
          this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._onDidChangePending = new Ze(), this.onDidChangePending = this._onDidChangePending.event, this._controllers = [], this._generation = 0, this._pending = [];
        }
        get controllers() {
          return this._controllers;
        }
        get generation() {
          return this._generation;
        }
        get hasControllersListener() {
          return this._onDidChange.hasListeners();
        }
        set(t, e = this._generation) {
          this._controllers = t, this._generation = e, this._onDidChange.fire(t);
        }
        get pending() {
          return this._pending;
        }
        setPending(t) {
          this._pending = t, this._onDidChangePending.fire(t);
        }
        setHandler(t) {
          return this._handler = t, On(() => {
            this._handler === t && (this._handler = void 0);
          });
        }
        async requestRefresh() {
          await this._request(t => t.refresh());
        }
        async requestUnpair(t, e) {
          await this._request(n => n.unpair(t, e));
        }
        async requestRevoke(t, e) {
          await this._request(n => n.revoke(t, e));
        }
        async requestApprove(t) {
          await this._request(e => e.approve(t));
        }
        async requestReject(t) {
          await this._request(e => e.reject(t));
        }
        async _request(t) {
          const e = this._handler;
          if (e !== void 0) try {
            await t(e);
          } catch (n) {
            Sr(n);
          }
        }
      }, vre = new no_();
    }
  });
import { c as UIC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as jIC, useState as tFs } from "./react-runtime/react/esm-index-production.js";
function Vgc(t, e, n) {
  t(i => new Set(i).add(e)), n.then(() => {
    t(i => {
      const r = new Set(i);
      return r.delete(e), r;
    });
  });
}
function ro_(t, e, n, i) {
  const r = vre.generation;
  n().then(s => {
    s && Vgc(t, e, i(e, r));
  });
}
function $IC(t) {
  const e = UIC(12),
    [n, i] = tFs(VIC),
    [r, s] = tFs(zIC),
    [o, a] = tFs(qIC),
    [l, c] = tFs(GIC);
  let u, d;
  e[0] !== t ? (u = () => {
    if (!t) return;
    const w = vre.onDidChange(i),
      T = vre.onDidChangePending(s);
    return vre.requestRefresh(), () => {
      w.dispose(), T.dispose();
    };
  }, d = [t], e[0] = t, e[1] = u, e[2] = d) : (u = e[1], d = e[2]), jIC(u, d);
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = (w, T) => {
    ro_(a, w, T, WIC);
  }, e[3] = h) : h = e[3];
  const p = h;
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = (w, T) => {
    ro_(a, w, T, HIC);
  }, e[4] = f) : f = e[4];
  const g = f;
  let _;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = w => {
    Vgc(c, w, vre.requestApprove(w));
  }, e[5] = _) : _ = e[5];
  const b = _;
  let y;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (y = w => {
    Vgc(c, w, vre.requestReject(w));
  }, e[6] = y) : y = e[6];
  const S = y;
  let k;
  return e[7] !== l || e[8] !== n || e[9] !== r || e[10] !== o ? (k = {
    controllers: n,
    pendingControllers: r,
    removing: o,
    answering: l,
    unpair: p,
    revoke: g,
    approve: b,
    reject: S
  }, e[7] = l, e[8] = n, e[9] = r, e[10] = o, e[11] = k) : k = e[11], k;
}
function HIC(t, e) {
  return vre.requestRevoke(t, e);
}
function WIC(t, e) {
  return vre.requestUnpair(t, e);
}
function GIC() {
  return new Set();
}
function qIC() {
  return new Set();
}
function zIC() {
  return vre.pending;
}
function VIC() {
  return vre.controllers;
}
var KIC = L({
  "use-remote-agent-host-trusted-controllers.react.js"() {
    "use strict";

    E(), io_();
  }
});
import { c as YIC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as XIC, useState as QIC } from "./react-runtime/react/esm-index-production.js";
import { jsx as AU, jsxs as W8i, Fragment as ZIC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JIC(t) {
  const e = YIC(93),
    {
      trackSettingChange: n,
      workspace: i
    } = t,
    r = Qe(ZDs);
  let s;
  e[0] !== r ? (s = () => r.getState(), e[0] = r, e[1] = s) : s = e[1];
  const o = s,
    a = Lp(r.onDidChange, o),
    l = ji(i, xYe);
  let c;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    pending: !1
  }, e[2] = c) : c = e[2];
  const [u, d] = QIC(c),
    {
      isRemoteControlAvailable: h,
      remoteControlEnabled: p,
      setRemoteControlEnabled: f
    } = WOs(),
    g = t7e(),
    {
      enrolled: _,
      pending: b,
      connectionState: y,
      displayName: S,
      keyRefused: k,
      setEnrolled: w
    } = eo_(),
    {
      controllers: T,
      pendingControllers: I,
      removing: A,
      answering: P,
      unpair: M,
      revoke: N,
      approve: O,
      reject: U
    } = $IC(!0),
    [j, $] = CYe("remoteControlMachineName"),
    [H, W] = CYe("glassRemoteControlKeepAwakeWhilePluggedIn"),
    z = mIC();
  let K, G;
  e[3] !== z || e[4] !== r ? (K = () => {
    z || r.refresh();
  }, G = [r, z], e[3] = z, e[4] = r, e[5] = K, e[6] = G) : (K = e[5], G = e[6]), XIC(K, G);
  let Y;
  e[7] !== l || e[8] !== r || e[9] !== n ? (Y = async () => {
    const {
      confirmed: Ne
    } = await l.confirm({
      type: ii.Warning,
      message: zs_,
      detail: Vs_,
      primaryButton: Ks_
    });
    if (Ne) {
      d({
        pending: !0
      });
      try {
        const tt = await r.revokeAllSharedTargets();
        d({
          pending: !1
        }), n("remote_control_revoke_all", "agents", tt);
      } catch {
        d({
          pending: !1,
          error: Ys_
        });
      }
    }
  }, e[7] = l, e[8] = r, e[9] = n, e[10] = Y) : Y = e[10];
  const Q = Y;
  let X;
  e[11] !== l || e[12] !== M ? (X = Ne => {
    M(Ne.thumbprint, async () => {
      const {
        confirmed: tt
      } = await l.confirm({
        type: ii.Warning,
        message: IIC(Ne),
        detail: Ls_,
        primaryButton: Os_
      });
      return tt;
    });
  }, e[11] = l, e[12] = M, e[13] = X) : X = e[13];
  const ee = X;
  let te;
  e[14] !== l || e[15] !== N ? (te = Ne => {
    N(Ne.thumbprint, async () => {
      const {
        confirmed: tt
      } = await l.confirm({
        type: ii.Warning,
        message: xIC(Ne),
        detail: Bs_,
        primaryButton: Us_
      });
      return tt;
    });
  }, e[14] = l, e[15] = N, e[16] = te) : te = e[16];
  const ie = te;
  if (!h) return null;
  const re = g ? Wgc : void 0,
    se = p && re === void 0,
    oe = se || _,
    le = Qs_[y],
    ce = y === "clockSkewed" ? Js_ : y === "otherWindow" ? Zs_ : Ggc,
    ae = V6v(a.policy),
    de = X6n(a.policy) && !ae,
    ue = a.pending ? "Saving Remote Control settings" : a.status !== "ready" ? "Remote Control settings are unavailable" : de ? "One of your organizations does not allow Remote Control" : void 0,
    pe = ae ? void 0 : de ? "This computer cannot be registered while one of your organizations does not allow Remote Control" : a.status === "unavailable" ? "This computer cannot be registered while Remote Control settings are unavailable" : "This computer can be registered once Remote Control settings have loaded",
    me = ue ?? (a.policy?.automaticRegistrationEnabled !== !0 ? "One of your organizations does not allow automatic registration" : void 0),
    fe = a.status === "ready" && a.policy?.automaticRegistrationReleased === !0,
    be = a.policy?.enabled === !0 && a.policy?.automaticRegistrationEnabled === !0 && a.settings?.automaticRegistrationEnabled === !0,
    ge = u.pending ? "Unregistering your computers" : de ? "One of your organizations does not allow Remote Control" : void 0,
    _e = _ ? ce : pe ?? (k ? Ms_ : Ggc);
  let Ee;
  e[17] !== le || e[18] !== _ ? (Ee = _ ? AU(EB, {
    className: "cursor-badge",
    size: "sm",
    variant: le.variant,
    children: le.label
  }) : AU(EB, {
    "aria-hidden": "true",
    className: "cursor-badge",
    size: "sm",
    variant: "accent",
    children: "NEW"
  }), e[17] = le, e[18] = _, e[19] = Ee) : Ee = e[19];
  const ye = b || !_ && pe !== void 0;
  let Te;
  e[20] !== w || e[21] !== n ? (Te = Ne => {
    w(Ne), n("remote_control_machine", "agents", Ne);
  }, e[20] = w, e[21] = n, e[22] = Te) : Te = e[22];
  let Ce;
  e[23] !== _ || e[24] !== pe || e[25] !== ye || e[26] !== Te ? (Ce = AU(GA, {
    checked: _,
    disabled: ye,
    disabledReason: pe,
    onCheckedChange: Te
  }), e[23] = _, e[24] = pe, e[25] = ye, e[26] = Te, e[27] = Ce) : Ce = e[27];
  let De;
  e[28] !== Ce || e[29] !== _e || e[30] !== Ee ? (De = AU(Ys.Entry, {
    description: _e,
    label: Hs_,
    labelAccessory: Ee,
    children: Ce
  }), e[28] = Ce, e[29] = _e, e[30] = Ee, e[31] = De) : De = e[31];
  let Re;
  e[32] !== me || e[33] !== be || e[34] !== fe || e[35] !== r || e[36] !== a.error || e[37] !== n ? (Re = fe && AU(Ys.Entry, {
    description: a.error ?? me ?? "Register eligible computers when you sign in",
    label: "Automatically register computers",
    children: AU(GA, {
      checked: be,
      disabled: me !== void 0,
      disabledReason: me,
      onCheckedChange: Ne => {
        r.setAutomaticRegistrationEnabled(Ne), n("remote_control_automatic_registration", "agents", Ne);
      }
    })
  }), e[32] = me, e[33] = be, e[34] = fe, e[35] = r, e[36] = a.error, e[37] = n, e[38] = Re) : Re = e[38];
  let Me;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (Me = ["computer name", "machine name", "remote control"], e[39] = Me) : Me = e[39];
  let Fe;
  e[40] !== $ || e[41] !== n ? (Fe = Ne => {
    $(Ne.trim()), n("remote_control_machine_name", "agents", Ne.trim() !== "");
  }, e[40] = $, e[41] = n, e[42] = Fe) : Fe = e[42];
  let we;
  e[43] !== S || e[44] !== j || e[45] !== Fe ? (we = AU(Ys.Entry, {
    description: Xs_,
    label: qgc,
    searchAliases: Me,
    children: AU(Yye, {
      ariaLabel: qgc,
      onCommit: Fe,
      persistedValue: j,
      placeholder: S
    })
  }), e[43] = S, e[44] = j, e[45] = Fe, e[46] = we) : we = e[46];
  let $e;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? ($e = ["keep awake", "sleep", "wakelock", "caffeinate", "power", "remote control"], e[47] = $e) : $e = e[47];
  const Le = !oe && !H,
    qe = re ?? "Turn on Remote Control or register this computer to keep it awake";
  let Ue;
  e[48] !== W || e[49] !== n ? (Ue = Ne => {
    W(Ne), n("remote_control_keep_awake", "agents", Ne);
  }, e[48] = W, e[49] = n, e[50] = Ue) : Ue = e[50];
  let Pe;
  e[51] !== H || e[52] !== Le || e[53] !== qe || e[54] !== Ue ? (Pe = AU(Ys.Entry, {
    description: "Prevent sleep when this computer is plugged in and Remote Control is enabled",
    label: "Keep This Computer Awake",
    searchAliases: $e,
    children: AU(GA, {
      checked: H,
      disabled: Le,
      disabledReason: qe,
      onCheckedChange: Ue
    })
  }), e[51] = H, e[52] = Le, e[53] = qe, e[54] = Ue, e[55] = Pe) : Pe = e[55];
  const Oe = u.error ?? ge ?? Gs_;
  let Je;
  e[56] === Symbol.for("react.memo_cache_sentinel") ? (Je = ["unregister", "revoke", "all computers"], e[56] = Je) : Je = e[56];
  const it = ge !== void 0;
  let rt;
  e[57] !== Q ? (rt = () => void Q(), e[57] = Q, e[58] = rt) : rt = e[58];
  let Ke;
  e[59] !== it || e[60] !== rt ? (Ke = AU(Fn, {
    disabled: it,
    onClick: rt,
    size: "md",
    variant: "outline",
    children: qs_
  }), e[59] = it, e[60] = rt, e[61] = Ke) : Ke = e[61];
  let nt;
  e[62] !== Oe || e[63] !== Ke ? (nt = AU(Ys.Entry, {
    description: Oe,
    label: Ws_,
    searchAliases: Je,
    children: Ke
  }), e[62] = Oe, e[63] = Ke, e[64] = nt) : nt = e[64];
  let ze;
  e[65] !== De || e[66] !== Re || e[67] !== we || e[68] !== Pe || e[69] !== nt ? (ze = AU(Cg, {
    title: a4n,
    children: W8i(Ys.Root, {
      accessibleLabel: a4n,
      children: [De, Re, we, Pe, nt]
    })
  }), e[65] = De, e[66] = Re, e[67] = we, e[68] = Pe, e[69] = nt, e[70] = ze) : ze = e[70];
  let ct;
  e[71] !== P || e[72] !== O || e[73] !== T || e[74] !== ee || e[75] !== ie || e[76] !== _ || e[77] !== I || e[78] !== U || e[79] !== A ? (ct = _ ? AU(Cg, {
    title: $gc,
    children: T.length === 0 && I.length === 0 ? AU(yp, {
      body: Ds_
    }) : W8i(Ys.Root, {
      accessibleLabel: $gc,
      children: [I.map(Ne => {
        const tt = AIC(Ne),
          ot = P.has(Ne.challengeId);
        return W8i(Ys.Entry, {
          description: tt.description,
          label: tt.label,
          layout: "row",
          trailingStyle: Kgc.deviceButtons,
          children: [AU(Fn, {
            disabled: ot,
            onClick: () => U(Ne.challengeId),
            size: "sm",
            variant: "outline",
            children: $s_
          }), AU(Fn, {
            disabled: ot,
            onClick: () => O(Ne.challengeId),
            size: "sm",
            variant: "outline",
            children: js_
          })]
        }, Ne.challengeId);
      }), T.map(Ne => W8i(Ys.Entry, {
        description: RIC(Ne),
        label: Ne.label === "" ? Hgc : Ne.label,
        layout: "row",
        trailingStyle: Kgc.deviceButtons,
        children: [AU(Fn, {
          disabled: A.has(Ne.thumbprint),
          onClick: () => ie(Ne),
          size: "sm",
          variant: "ghost",
          children: Fs_
        }), AU(Fn, {
          disabled: A.has(Ne.thumbprint),
          onClick: () => ee(Ne),
          size: "sm",
          variant: "outline",
          children: Ns_
        })]
      }, Ne.thumbprint))]
    })
  }) : null, e[71] = P, e[72] = O, e[73] = T, e[74] = ee, e[75] = ie, e[76] = _, e[77] = I, e[78] = U, e[79] = A, e[80] = ct) : ct = e[80];
  const ht = re !== void 0;
  let xe;
  e[81] !== f || e[82] !== n ? (xe = Ne => {
    f(Ne), n("remote_control", "agents", Ne);
  }, e[81] = f, e[82] = n, e[83] = xe) : xe = e[83];
  let lt;
  e[84] !== ht || e[85] !== xe || e[86] !== re || e[87] !== se ? (lt = AU(Cg, {
    title: H8i.sectionTitle,
    children: AU(Ys.Root, {
      accessibleLabel: H8i.sectionTitle,
      children: AU(Ys.Entry, {
        description: H8i.workersDescription,
        label: H8i.workersLabel,
        children: AU(GA, {
          checked: se,
          disabled: ht,
          disabledReason: re,
          onCheckedChange: xe
        })
      })
    })
  }), e[84] = ht, e[85] = xe, e[86] = re, e[87] = se, e[88] = lt) : lt = e[88];
  let He;
  return e[89] !== ze || e[90] !== ct || e[91] !== lt ? (He = W8i(ZIC, {
    children: [ze, ct, lt]
  }), e[89] = ze, e[90] = ct, e[91] = lt, e[92] = He) : He = e[92], He;
}
var Kgc,
  exC = L({
    "remote-control-v2-section.react.js"() {
      "use strict";

      E(), Rt(), e3s(), zgc(), n7e(), to_(), KIC(), i7e(), Yn(), w_(), EL(), xc(), kDs(), ZKe(), Es_(), Adt(), Kgc = {
        deviceButtons: {
          ks0D6T: "glass-1x1rfll",
          $$css: !0
        }
      };
    }
  });
import { c as so_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Mtn, jsxs as txC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nxC(t) {
  const e = so_(4),
    {
      trackSettingChange: n,
      workspace: i
    } = t,
    r = _l(Kdt);
  let s;
  return e[0] !== n || e[1] !== r || e[2] !== i ? (s = r ? Mtn(JIC, {
    trackSettingChange: n,
    workspace: i
  }) : Mtn(ixC, {
    trackSettingChange: n
  }), e[0] = n, e[1] = r, e[2] = i, e[3] = s) : s = e[3], s;
}
function ixC(t) {
  const e = so_(20),
    {
      trackSettingChange: n
    } = t,
    i = Qe(Vu),
    {
      isRemoteControlAvailable: r,
      remoteControlEnabled: s,
      setRemoteControlEnabled: o
    } = WOs(),
    {
      enrolled: a
    } = eo_(),
    l = t7e(),
    c = _7("glassRemoteControlKeepAwakeWhilePluggedIn") ?? !1;
  if (!r) return null;
  const u = l ? Wgc : void 0,
    d = s && u === void 0,
    h = d || a,
    p = u !== void 0;
  let f;
  e[0] !== o || e[1] !== n ? (f = I => {
    o(I), n("remote_control", "agents", I);
  }, e[0] = o, e[1] = n, e[2] = f) : f = e[2];
  let g;
  e[3] !== u || e[4] !== d || e[5] !== p || e[6] !== f ? (g = Mtn(Ys.Entry, {
    description: $8i.workersDescription,
    label: $8i.workersLabel,
    children: Mtn(GA, {
      checked: d,
      disabled: p,
      disabledReason: u,
      onCheckedChange: f
    })
  }), e[3] = u, e[4] = d, e[5] = p, e[6] = f, e[7] = g) : g = e[7];
  let _;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = ["keep awake", "sleep", "wakelock", "caffeinate", "power", "remote control"], e[8] = _) : _ = e[8];
  const b = h && c === !0,
    y = !h,
    S = u ?? "Turn on Remote Control to keep this computer awake";
  let k;
  e[9] !== i || e[10] !== n ? (k = I => {
    gg(i, "glassRemoteControlKeepAwakeWhilePluggedIn", I), n("remote_control_keep_awake", "agents", I);
  }, e[9] = i, e[10] = n, e[11] = k) : k = e[11];
  let w;
  e[12] !== b || e[13] !== y || e[14] !== S || e[15] !== k ? (w = Mtn(Ys.Entry, {
    description: "Prevent sleep when this computer is plugged in and Remote Control is enabled",
    label: "Keep This Computer Awake",
    searchAliases: _,
    children: Mtn(GA, {
      checked: b,
      disabled: y,
      disabledReason: S,
      onCheckedChange: k
    })
  }), e[12] = b, e[13] = y, e[14] = S, e[15] = k, e[16] = w) : w = e[16];
  let T;
  return e[17] !== g || e[18] !== w ? (T = Mtn(Cg, {
    title: $8i.sectionTitle,
    children: txC(Ys.Root, {
      accessibleLabel: $8i.sectionTitle,
      children: [g, w]
    })
  }), e[17] = g, e[18] = w, e[19] = T) : T = e[19], T;
}
var rxC = L({
  "agents-remote-control-section.react.js"() {
    "use strict";

    E(), Rt(), wu(), Ptn(), zgc(), n7e(), pu(), uee(), to_(), i7e(), Yn(), fu(), exC(), ZKe();
  }
});
import { c as oo_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as hK } from "./react-runtime/react/esm-index-production.js";