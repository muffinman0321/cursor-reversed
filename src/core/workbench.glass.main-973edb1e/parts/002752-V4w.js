function V4w() {
  const t = y9i(57),
    e = Qe(hk),
    n = Qe(rVe),
    i = Qe(r0),
    r = Qe(_c),
    s = Qe(ia),
    o = Qe(yi),
    a = Qe(ts),
    l = q4w(),
    c = H4w(),
    u = s2t("sandboxSupported"),
    d = s2t("sandboxAutoRunSettingEnabled"),
    h = s2t("sandboxNetworkDefault") ?? "user_config_with_defaults";
  let p;
  t[0] !== o ? (p = le => {
    gg(o, "sandboxAutoRunSettingEnabled", le);
  }, t[0] = o, t[1] = p) : p = t[1];
  const f = p;
  let g;
  t[2] !== o ? (g = le => {
    gg(o, "sandboxNetworkDefault", le);
  }, t[2] = o, t[3] = g) : g = t[3];
  const _ = g,
    b = CZl({
      settings: l.settings,
      legacyTerminalEnabled: l.legacyTerminalEnabled,
      sandboxSupported: u === !0,
      sandboxSettingsGateEnabled: c
    }),
    y = K4w(a, o, l.settings),
    S = d === !0 || l.settings.isAdminControlled && b,
    k = !l.settings.isAdminControlled || l.settings.enableSmartAuto,
    w = fOf({
      autoRun: l.currentAutoRunMode !== Yg.ASK_EVERY_TIME,
      smartAutoRun: k && l.currentAutoRunMode === Yg.SMART_AUTO,
      fullAutoRun: l.currentAutoRunMode === Yg.FULL_YOLO,
      sandboxAutoRun: S,
      isDisabledByAdmin: l.settings.isDisabledByAdmin,
      isAdminControlled: l.settings.isAdminControlled,
      enableAllowlistMode: l.settings.enableAllowlistMode,
      enableRunEverything: l.settings.enableRunEverything,
      enableSmartAuto: k,
      allowedCommandsLength: l.terminalAllowlist.length,
      mcpAllowedToolsLength: l.mcpAllowlist.length,
      canUseYoloWithSandbox: b && l.settings.sandboxingControls?.sandboxing !== "disabled",
      permissionsFileConstrainsUnrestrictedMode: l.permissionsFileConstrainsUnrestrictedMode,
      permissionsFileApprovalMode: l.permissionsFileApprovalMode
    }),
    T = !l.hasAdminConfiguredPermissionsFilePaths || l.terminalAllowlist.length > 0 || l.mcpAllowlist.length > 0 || l.settings.sandboxingControls?.sandboxing === "enabled" && b,
    I = l.settings.isAdminControlled ? l.settings.enableAllowlistMode : T;
  let A;
  t[4] !== k || t[5] !== l.permissionsFileConstrainsUnrestrictedMode || t[6] !== l.settings.isDisabledByAdmin || t[7] !== l.smartModeClassifierModelsAvailable ? (A = Zbl({
    enableSmartAuto: k,
    smartModeClassifierModelsAvailable: l.smartModeClassifierModelsAvailable,
    isDisabledByAdmin: l.settings.isDisabledByAdmin,
    permissionsFileConstrainsUnrestrictedMode: l.permissionsFileConstrainsUnrestrictedMode
  }), t[4] = k, t[5] = l.permissionsFileConstrainsUnrestrictedMode, t[6] = l.settings.isDisabledByAdmin, t[7] = l.smartModeClassifierModelsAvailable, t[8] = A) : A = t[8];
  const P = A,
    M = (!l.settings.isAdminControlled && !l.hasAdminConfiguredPermissionsFilePaths || l.settings.enableRunEverything === !0) && !l.permissionsFileConstrainsUnrestrictedMode,
    N = I && b,
    O = P && b;
  let U;
  t[9] !== M || t[10] !== P || t[11] !== I || t[12] !== N || t[13] !== O ? (U = {
    canUseYoloMode: I,
    canUseSandboxYoloMode: N,
    canUseSmartAutoMode: P,
    canUseSandboxSmartAutoMode: O,
    canUseRunEverythingMode: M
  }, t[9] = M, t[10] = P, t[11] = I, t[12] = N, t[13] = O, t[14] = U) : U = t[14];
  const j = U,
    $ = !l.settings.isDisabledByAdmin && l.permissionsFileApprovalMode === void 0 && (l.settings.isAdminControlled || !l.hasAdminConfiguredPermissionsFilePaths);
  let H;
  t[15] !== e || t[16] !== f ? (H = le => {
    const ce = ae => {
      const {
        autoRun: de,
        fullAutoRun: ue,
        smartAutoRun: pe,
        sandbox: me
      } = ae;
      e.setModeAutoRun("agent", de), e.setModeFullAutoRun("agent", ue), e.setModeSmartModeAutoRun("agent", pe), f(me);
    };
    e: switch (le) {
      case Yg.ASK_EVERY_TIME:
        {
          ce({
            autoRun: !1,
            fullAutoRun: !1,
            smartAutoRun: !1,
            sandbox: !1
          });
          break e;
        }
      case Yg.YOLO:
        {
          ce({
            autoRun: !0,
            fullAutoRun: !1,
            smartAutoRun: !1,
            sandbox: !1
          });
          break e;
        }
      case Yg.YOLO_WITH_SANDBOX:
        {
          ce({
            autoRun: !0,
            fullAutoRun: !1,
            smartAutoRun: !1,
            sandbox: !0
          });
          break e;
        }
      case Yg.SMART_AUTO:
        {
          ce({
            autoRun: !0,
            fullAutoRun: !1,
            smartAutoRun: !0,
            sandbox: !1
          });
          break e;
        }
      case Yg.SMART_AUTO_WITH_SANDBOX:
        {
          ce({
            autoRun: !0,
            fullAutoRun: !1,
            smartAutoRun: !0,
            sandbox: !0
          });
          break e;
        }
      case Yg.FULL_YOLO:
        ce({
          autoRun: !0,
          fullAutoRun: !0,
          smartAutoRun: !1,
          sandbox: !1
        });
    }
  }, t[15] = e, t[16] = f, t[17] = H) : H = t[17];
  const W = H;
  let z;
  t[18] !== i || t[19] !== s ? (z = async le => {
    if (s.applicationUserPersistentStorage.composerState.doNotShowYoloModeWarningAgain) return !0;
    const ce = le === Yg.YOLO_WITH_SANDBOX || le === Yg.SMART_AUTO_WITH_SANDBOX;
    return (await i.openDialog({
      title: `About ${ce ? "Sandbox" : "Allowlist"}`,
      primaryButton: {
        id: "continue",
        label: "Continue"
      },
      cancelButton: {
        id: "cancel",
        label: "Cancel"
      },
      dialogIcon: ni.fromId("info"),
      dialogIconColor: "var(--cursor-text-secondary)",
      message: uyl(ce)
    })) === "cancel" ? !1 : (s.setApplicationUserPersistentStorage("composerState", "doNotShowYoloModeWarningAgain", !0), !0);
  }, t[18] = i, t[19] = s, t[20] = z) : z = t[20];
  const K = z;
  let G;
  t[21] !== W || t[22] !== K || t[23] !== w || t[24] !== n || t[25] !== i || t[26] !== s || t[27] !== b || t[28] !== l.settings.isAdminControlled || t[29] !== l.settings.isDisabledByAdmin ? (G = le => {
    (async () => {
      if (!l.settings.isDisabledByAdmin && n.getEffectivePermissionsFileApprovalMode() === void 0 && !(!l.settings.isAdminControlled && n.hasAdminConfiguredPermissionsFilePaths()) && !(w === Yg.ASK_EVERY_TIME && le !== Yg.ASK_EVERY_TIME && (await eps({
        prettyDialogService: i
      })) === "cancelled")) {
        if (le === Yg.FULL_YOLO) {
          const ce = await Jhs({
            prettyDialogService: i,
            reactiveStorageService: s,
            sandboxAvailable: b
          });
          if (ce === "cancelled") return;
          W(ce === "switch-to-safer" ? b ? Yg.YOLO_WITH_SANDBOX : Yg.YOLO : Yg.FULL_YOLO);
          return;
        }
        le !== Yg.ASK_EVERY_TIME && !(await K(le)) || W(le);
      }
    })();
  }, t[21] = W, t[22] = K, t[23] = w, t[24] = n, t[25] = i, t[26] = s, t[27] = b, t[28] = l.settings.isAdminControlled, t[29] = l.settings.isDisabledByAdmin, t[30] = G) : G = t[30];
  const Y = G,
    Q = d === !0;
  let X;
  t[31] !== W || t[32] !== j || t[33] !== i || t[34] !== s || t[35] !== b || t[36] !== f || t[37] !== l.currentAutoRunMode || t[38] !== Q ? (X = {
    currentAutoRunMode: l.currentAutoRunMode,
    modeAvailability: j,
    sandboxAutoRunSettingEnabled: Q,
    sandboxOptionsVisible: b,
    applyAutoRunMode: W,
    setSandboxAutoRunSettingEnabled: f,
    prettyDialogService: i,
    reactiveStorageService: s
  }, t[31] = W, t[32] = j, t[33] = i, t[34] = s, t[35] = b, t[36] = f, t[37] = l.currentAutoRunMode, t[38] = Q, t[39] = X) : X = t[39], Y4w(X);
  let ee;
  t[40] !== w ? (ee = cFw(w), t[40] = w, t[41] = ee) : ee = t[41];
  const {
      isInAllowlistMode: te,
      isInAutoMode: ie,
      isRunEverythingMode: re
    } = ee,
    se = !ie && l.settings.mcpToolsProtection || !l.canAddMcpAllowlistFromIde;
  let oe;
  return t[42] !== y || t[43] !== w || t[44] !== $ || t[45] !== te || t[46] !== ie || t[47] !== re || t[48] !== j || t[49] !== r.dataFolderName || t[50] !== h || t[51] !== b || t[52] !== Y || t[53] !== _ || t[54] !== l || t[55] !== se ? (oe = {
    ...l,
    sandboxOptionsVisible: b,
    sandboxNetworkDefault: h,
    setSandboxNetworkDefault: _,
    adminNetworkState: y,
    displayedMode: w,
    modeAvailability: j,
    isAutoRunEditable: $,
    isInAllowlistMode: te,
    isInAutoMode: ie,
    isRunEverythingMode: re,
    isMcpAllowlistDisabled: se,
    setAutoRunMode: Y,
    dataFolderName: r.dataFolderName
  }, t[42] = y, t[43] = w, t[44] = $, t[45] = te, t[46] = ie, t[47] = re, t[48] = j, t[49] = r.dataFolderName, t[50] = h, t[51] = b, t[52] = Y, t[53] = _, t[54] = l, t[55] = se, t[56] = oe) : oe = t[56], oe;
}
function K4w(t, e, n) {
  const [i, r] = Aic(!1);
  return gDs(() => {
    let s = !1;
    return (async () => {
      try {
        const o = await ayl(t, e);
        if (s) return;
        r((o?.networkAllowlist?.length ?? 0) > 0 || (o?.cloudAgentEgressAllowlist?.length ?? 0) > 0 || (o?.networkDenylist?.length ?? 0) > 0);
      } catch {}
    })(), () => {
      s = !0;
    };
  }, [t, e]), n.sandboxingControls?.sandboxNetworking === "always_disabled" ? "disabled" : i ? "controlled" : "none";
}
function Y4w(t) {
  const e = y9i(13),
    {
      currentAutoRunMode: n,
      modeAvailability: i,
      sandboxAutoRunSettingEnabled: r,
      sandboxOptionsVisible: s,
      applyAutoRunMode: o,
      setSandboxAutoRunSettingEnabled: a,
      prettyDialogService: l,
      reactiveStorageService: c
    } = t,
    {
      canUseYoloMode: u,
      canUseSmartAutoMode: d,
      canUseSandboxSmartAutoMode: h,
      canUseRunEverythingMode: p
    } = i,
    f = su(o),
    g = su(a);
  let _, b;
  e[0] !== f || e[1] !== p || e[2] !== h || e[3] !== d || e[4] !== u || e[5] !== n || e[6] !== l || e[7] !== c || e[8] !== r || e[9] !== s || e[10] !== g ? (_ = () => {
    const y = () => u ? Yg.YOLO : h ? Yg.SMART_AUTO_WITH_SANDBOX : d ? Yg.SMART_AUTO : p ? Yg.FULL_YOLO : Yg.ASK_EVERY_TIME,
      S = async k => {
        if (k === Yg.FULL_YOLO && (await Jhs({
          prettyDialogService: l,
          reactiveStorageService: c,
          sandboxAvailable: s
        })) !== "confirmed") {
          f(Yg.ASK_EVERY_TIME);
          return;
        }
        f(k);
      };
    if (n === Yg.FULL_YOLO && !p) {
      S(y());
      return;
    }
    if (n === Yg.SMART_AUTO && h && !r) {
      g(!0);
      return;
    }
    if (n === Yg.SMART_AUTO && !d) {
      S(y());
      return;
    }
    n === Yg.YOLO && !u && S(y());
  }, b = [f, p, h, d, u, n, l, c, r, s, g], e[0] = f, e[1] = p, e[2] = h, e[3] = d, e[4] = u, e[5] = n, e[6] = l, e[7] = c, e[8] = r, e[9] = s, e[10] = g, e[11] = _, e[12] = b) : (_ = e[11], b = e[12]), gDs(_, b);
}
var X4w = L({
  "use-auto-run-settings.react.js"() {
    "use strict";

    E(), Ri(), na(), Ja(), wu(), x$(), TZl(), vYt(), hIt(), ME(), OE(), Rs(), qf(), If(), h9i(), pN(), Iic(), Nc(), p5(), a9i(), au(), er();
  }
});
import { c as l3v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as eYe, jsxs as Q4w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function c3v(t) {
  const e = l3v(12);
  let n, i;
  e[0] !== t ? ({
    settingsWorkspace: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const {
    workspaceCollectionService: r
  } = ox();
  let s;
  e[3] !== n || e[4] !== r ? (s = {
    workspace: n,
    workspaceCollectionService: r
  }, e[3] = n, e[4] = r, e[5] = s) : s = e[5];
  const o = s;
  let a;
  e[6] !== n || e[7] !== i ? (a = eYe(Z4w, {
    settingsWorkspace: n,
    ...i
  }), e[6] = n, e[7] = i, e[8] = a) : a = e[8];
  let l;
  return e[9] !== o || e[10] !== a ? (l = eYe($It, {
    services: o,
    children: a
  }), e[9] = o, e[10] = a, e[11] = l) : l = e[11], l;
}
function Z4w(t) {
  const e = l3v(42),
    {
      settingsWorkspace: n,
      renderDefaultEnvironmentEntry: i,
      renderRemoteControlSection: r,
      renderComputerUseSection: s
    } = t,
    a = ji(n, cs).isGlass === !0,
    l = hic(n),
    c = V4w();
  let u;
  e[0] !== i || e[1] !== n || e[2] !== l ? (u = i?.({
    trackSettingChange: l,
    settingsWorkspace: n
  }), e[0] = i, e[1] = n, e[2] = l, e[3] = u) : u = e[3];
  let d;
  e[4] !== a || e[5] !== n || e[6] !== u || e[7] !== l ? (d = eYe("div", {
    id: u3v,
    children: eYe(E4w, {
      isGlass: a,
      trackSettingChange: l,
      settingsWorkspace: n,
      defaultEnvironmentEntry: u
    })
  }), e[4] = a, e[5] = n, e[6] = u, e[7] = l, e[8] = d) : d = e[8];
  let h;
  e[9] !== a ? (h = eYe(j4w, {
    isGlass: a
  }), e[9] = a, e[10] = h) : h = e[10];
  let p;
  e[11] !== r || e[12] !== n || e[13] !== l ? (p = r?.({
    trackSettingChange: l,
    settingsWorkspace: n
  }), e[11] = r, e[12] = n, e[13] = l, e[14] = p) : p = e[14];
  let f;
  e[15] !== c.isRunEverythingMode || e[16] !== c.settings.isDisabledByAdmin || e[17] !== l ? (f = eYe(g4w, {
    isAutoRunDisabledByAdmin: c.settings.isDisabledByAdmin,
    isRunEverythingMode: c.isRunEverythingMode,
    trackSettingChange: l
  }), e[15] = c.isRunEverythingMode, e[16] = c.settings.isDisabledByAdmin, e[17] = l, e[18] = f) : f = e[18];
  const g = s !== void 0;
  let _;
  e[19] !== c || e[20] !== g || e[21] !== l ? (_ = eYe("div", {
    id: d3v,
    children: eYe(jFw, {
      autoRun: c,
      trackSettingChange: l,
      hideComputerUseApps: g
    })
  }), e[19] = c, e[20] = g, e[21] = l, e[22] = _) : _ = e[22];
  let b;
  e[23] !== s || e[24] !== n || e[25] !== l ? (b = s?.({
    trackSettingChange: l,
    settingsWorkspace: n
  }), e[23] = s, e[24] = n, e[25] = l, e[26] = b) : b = e[26];
  let y;
  e[27] !== a || e[28] !== l ? (y = a ? null : eYe(P4w, {
    trackSettingChange: l
  }), e[27] = a, e[28] = l, e[29] = y) : y = e[29];
  let S;
  e[30] !== a || e[31] !== l ? (S = eYe(M4w, {
    isGlass: a,
    trackSettingChange: l
  }), e[30] = a, e[31] = l, e[32] = S) : S = e[32];
  let k;
  return e[33] !== S || e[34] !== d || e[35] !== h || e[36] !== p || e[37] !== f || e[38] !== _ || e[39] !== b || e[40] !== y ? (k = Q4w(rK, {
    title: "Agents",
    children: [d, h, p, f, _, b, y, S]
  }), e[33] = S, e[34] = d, e[35] = h, e[36] = p, e[37] = f, e[38] = _, e[39] = b, e[40] = y, e[41] = k) : k = e[41], k;
}
var u3v,
  d3v,
  h3v = L({
    "agents-config.react.js"() {
      "use strict";

      E(), qye(), pic(), zFw(), S4w(), R4w(), F4w(), $4w(), X4w(), ao(), Nc(), nBe(), lXt(), u3v = "cursor-settings-chat-composer", d3v = "auto-run-section";
    }
  });
import { c as vDs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as J4w, useEffect as p3v, useState as Ric, useSyncExternalStore as e9w } from "./react-runtime/react/esm-index-production.js";
import { jsx as CU, jsxs as S9i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function m3v(t) {
  const e = vDs(13),
    {
      title: n,
      description: i,
      actionTitle: r,
      onAction: s
    } = t;
  let o;
  e[0] !== n ? (o = CU(Jt, {
    as: "p",
    color: "secondary",
    size: "sm",
    weight: "medium",
    children: n
  }), e[0] = n, e[1] = o) : o = e[1];
  let a;
  e[2] !== i ? (a = CU(Jt, {
    as: "p",
    color: "tertiary",
    size: "sm",
    children: i
  }), e[2] = i, e[3] = a) : a = e[3];
  let l;
  e[4] !== o || e[5] !== a ? (l = S9i("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-195vfkc glass-kh2ocl glass-2b8uid",
    children: [o, a]
  }), e[4] = o, e[5] = a, e[6] = l) : l = e[6];
  let c;
  e[7] !== r || e[8] !== s ? (c = CU(Fn, {
    onClick: s,
    rootStyle: o2t.legacyTertiaryButton,
    size: "md",
    variant: "outline",
    children: r
  }), e[7] = r, e[8] = s, e[9] = c) : c = e[9];
  let u;
  return e[10] !== l || e[11] !== c ? (u = CU("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-kh2ocl glass-5yr21d glass-1avjwpx glass-1qg3m7i glass-ab0n8b glass-v0g687",
    children: S9i("div", {
      className: "glass-78zum5 glass-j6ak53 glass-dt5ytf glass-6s0dn4 glass-1aut5rd",
      children: [l, c]
    })
  }), e[10] = l, e[11] = c, e[12] = u) : u = e[12], u;
}
function t9w() {
  const t = vDs(5),
    e = Qe(ts);
  let n;
  t[0] !== e ? (n = s => {
    const o = e.onDidPotentiallyChangePrivacyMode(() => s());
    return () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  let i, r;
  return t[2] !== e ? (i = () => e.isBackgroundComposerEnabled(), r = () => e.isBackgroundComposerEnabled(), t[2] = e, t[3] = i, t[4] = r) : (i = t[3], r = t[4]), e9w(n, i, r);
}
function n9w(t) {
  const e = ji(t, ob),
    n = ji(t, kr),
    [i, r] = Ric(() => ({
      workspace: t,
      readiness: Mic
    }));
  return p3v(() => {
    let s = !1;
    const o = a => {
      s || r({
        workspace: t,
        readiness: {
          loading: !1,
          notReadyMessage: a
        }
      });
    };
    return (async () => {
      try {
        await e.waitForGitContextProvider();
        const a = n.getWorkspace().folders[0]?.uri;
        if (!a) {
          o(v3v);
          return;
        }
        let l;
        try {
          l = await e.getGitRoot(a.fsPath);
        } catch {
          o(Pic);
          return;
        }
        o(l ? void 0 : Pic);
      } catch {
        o(_3v);
      }
    })(), () => {
      s = !0;
    };
  }, [e, t, n]), i.workspace === t ? i.readiness : Mic;
}
function i9w() {
  const t = vDs(3),
    e = Qe(ts),
    [n, i] = Ric(!1);
  let r, s;
  return t[0] !== e ? (r = () => {
    let o = !1;
    return e.awaitInitialPrivacyModeFetch(g3v).finally(() => {
      o || i(!0);
    }), () => {
      o = !0;
    };
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), p3v(r, s), n;
}
function r9w(t) {
  const e = Qe(ts),
    n = Qe(Fv),
    i = ji(t, oc),
    r = ji(t, yi),
    s = ji(t, qh),
    o = qO(r, "hasClickedSlackConnect") ?? !1,
    [a, l] = Ric(!1),
    c = J4w(() => {
      gg(r, "hasClickedSlackConnect", !0), l(!0), (async () => {
        let u = null;
        try {
          u = await e.getSlackInstallUrl();
        } catch (d) {
          s.error("slack", "Failed to get Slack install URL", d instanceof Error ? d : void 0, {
            subkey: "connect_slack_get_url_failed"
          });
        }
        try {
          await Gvl({
            storageService: r,
            openerService: i,
            credsService: n
          }, u);
        } finally {
          l(!1);
        }
      })();
    }, [n, e, i, r, s]);
  return {
    buttonText: o ? "Reconnect" : "Connect",
    isLoadingUrl: a,
    connect: c
  };
}
function f3v(t) {
  const e = vDs(28),
    {
      workspace: n
    } = t,
    i = ji(n, sr),
    r = Qe(ts),
    s = i9w(),
    o = n9w(n),
    a = t9w(),
    l = r9w(n),
    c = !s || o.loading;
  let u;
  e[0] !== i ? (u = () => {
    i.executeCommand("cursor.openCursorSettings", {
      settingsTab: "general",
      idToScrollTo: "privacy-mode-section"
    });
  }, e[0] = i, e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] !== i ? (h = () => {
    i.executeCommand("workbench.action.files.openFolder");
  }, e[2] = i, e[3] = h) : h = e[3];
  const p = h;
  if (c) {
    let I;
    return e[4] === Symbol.for("react.memo_cache_sentinel") ? (I = CU(rK, {
      title: "Cloud Agents",
      children: CU(Cg, {
        bodyStyle: o2t.legacySectionBody,
        description: "Loading Cloud Agents settings...",
        title: "Loading",
        children: CU("div", {
          className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-h8yej3 glass-tgesqp glass-1dbk7ps",
          children: CU(Ig, {
            "aria-label": "Loading Cloud Agents settings",
            indeterminate: !0,
            size: "md",
            variant: "ring"
          })
        })
      })
    }), e[4] = I) : I = e[4], I;
  }
  if (!a) {
    let I;
    return e[5] !== d ? (I = CU(rK, {
      title: "Cloud Agents",
      children: CU(Cg, {
        bodyStyle: o2t.legacySectionBody,
        description: "Cloud Agents require data storage to function.",
        title: "Cloud Agents Unavailable",
        children: CU(m3v, {
          actionTitle: "Open Privacy Settings",
          description: "Cloud Agents are not available when your privacy mode is set to disable data storage. To use Cloud Agents, please update your privacy settings to allow data storage.",
          onAction: d,
          title: "Privacy Mode Enabled"
        })
      })
    }), e[5] = d, e[6] = I) : I = e[6], I;
  }
  if (o.notReadyMessage !== void 0) {
    let I;
    return e[7] !== p || e[8] !== o.notReadyMessage ? (I = CU(rK, {
      title: "Cloud Agents",
      children: CU(Cg, {
        bodyStyle: o2t.legacySectionBody,
        description: "Cloud Agents require a Git repository in an open folder.",
        title: "Get Started",
        children: CU(m3v, {
          actionTitle: "Open Folder",
          description: o.notReadyMessage,
          onAction: p,
          title: "Open a Git repository"
        })
      })
    }), e[7] = p, e[8] = o.notReadyMessage, e[9] = I) : I = e[9], I;
  }
  let f;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (f = ["cloud agents", "background agents", "environments", "github", "gitlab", "team settings"], e[10] = f) : f = e[10];
  let g;
  e[11] !== r ? (g = () => {
    r.backgroundAgentSettings();
  }, e[11] = r, e[12] = g) : g = e[12];
  let _;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (_ = CU($t, {
    "aria-hidden": !0,
    color: "secondary",
    name: "arrow-right-up",
    size: "base"
  }), e[13] = _) : _ = e[13];
  let b;
  e[14] !== g ? (b = CU("div", {
    className: "glass-1n2onr6 glass-14ndyrl glass-1e7ydrk",
    children: CU(Ys.Entry, {
      description: "Connect GitHub/GitLab, manage team and user settings, and configure environments",
      label: "Manage Settings",
      searchAliases: f,
      children: S9i(Fn, {
        onClick: g,
        rootStyle: o2t.legacyTertiaryButton,
        size: "md",
        variant: "outline",
        children: ["Open", _]
      })
    })
  }), e[14] = g, e[15] = b) : b = e[15];
  let y;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (y = ["slack", "cloud agents", "background agents"], e[16] = y) : y = e[16];
  let S;
  e[17] !== l.isLoadingUrl ? (S = l.isLoadingUrl ? CU(Ig, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, e[17] = l.isLoadingUrl, e[18] = S) : S = e[18];
  let k;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (k = CU($t, {
    "aria-hidden": !0,
    name: "arrow-right-up",
    size: "sm"
  }), e[19] = k) : k = e[19];
  let w;
  e[20] !== l.buttonText || e[21] !== l.connect || e[22] !== l.isLoadingUrl || e[23] !== S ? (w = CU("div", {
    className: "glass-1n2onr6 glass-14ndyrl glass-1e7ydrk glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-mha93p glass-fwd2i3 glass-y80zi5 glass-rbyuox",
    children: CU(Ys.Entry, {
      description: "Work with Cloud Agents from Slack",
      label: "Connect Slack",
      searchAliases: y,
      children: S9i(Fn, {
        disabled: l.isLoadingUrl,
        onClick: l.connect,
        rootStyle: o2t.legacyPrimaryButton,
        size: "sm",
        variant: "primary",
        children: [S, l.buttonText, k]
      })
    })
  }), e[20] = l.buttonText, e[21] = l.connect, e[22] = l.isLoadingUrl, e[23] = S, e[24] = w) : w = e[24];
  let T;
  return e[25] !== w || e[26] !== b ? (T = CU(rK, {
    title: "Cloud Agents",
    children: CU(Cg, {
      bodyStyle: o2t.legacySectionBody,
      children: S9i(Ys.Root, {
        accessibleLabel: "Integrations",
        children: [b, w]
      })
    })
  }), e[25] = w, e[26] = b, e[27] = T) : T = e[27], T;
}
var g3v,
  v3v,
  Pic,
  _3v,
  o2t,
  Mic,
  b3v = L({
    "background-composer-config.react.js"() {
      "use strict";

      E(), Rt(), VJ(), wu(), jm(), qvl(), s_(), j1(), Rs(), qye(), Nc(), ds(), kc(), er(), wr(), g3v = 1e4, v3v = "Please open a folder to use background agents.", Pic = "Background agents only work in folders with a git repository. Please open a folder that contains a git repository to use this feature.", _3v = "Error checking repo readiness. Please try again.", o2t = {
        legacyTertiaryButton: {
          kGuDYH: "glass-1wm8ruf",
          kLWn49: "glass-spwq11",
          kb6lSQ: "glass-14s4slr",
          kWkggS: "glass-jbqb8w",
          "--ui-button-bg-hover": "glass-tfm7ca glass-h1khig",
          kVAM5u: "glass-13747pv glass-1y001m6",
          kaIpWk: "glass-rxccvt",
          $$css: !0
        },
        legacySectionBody: {
          kaIpWk: "glass-1gsccot",
          $$css: !0
        },
        legacyPrimaryButton: {
          kGuDYH: "glass-1wm8ruf",
          kLWn49: "glass-spwq11",
          kb6lSQ: "glass-14s4slr",
          kwRFfy: "glass-19bzwdx",
          kZCmMZ: "glass-v853mj",
          kMzoRj: "glass-c342km",
          $$css: !0
        }
      }, Mic = {
        loading: !0,
        notReadyMessage: void 0
      };
    }
  });
function s9w(t) {
  return y3v(t).mode;
}
function y3v(t) {
  const e = t.inspect(Dic);
  if (e.policyValue !== void 0) return {
    mode: e.policyValue,
    source: "policy"
  };
  if (qni(e) || e.memoryValue !== void 0) return {
    mode: e.value,
    source: "setting"
  };
  const n = V1s(t);
  return n === "dev" || n === "dogfood" || n === "candidate" ? {
    mode: "silentlyApplyOnQuit",
    source: "releaseTrack"
  } : {
    mode: "default",
    source: "releaseTrack"
  };
}
var Dic,
  S3v = L({
    "updateMode.js"() {
      "use strict";

      E(), ur(), KVe(), Dic = "update.mode";
    }
  });
import { c as o9w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as a9w } from "./react-runtime/react/esm-index-production.js";
function Nic() {
  const t = o9w(4),
    e = jh(Pr);
  let n;
  t[0] !== e ? (n = () => e?.isInitialized() ?? !0, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e?.onDidChangeGates ? (r = s => {
    const o = (e?.onDidChangeGates ?? sn.None)(s);
    return () => o.dispose();
  }, t[2] = e?.onDidChangeGates, t[3] = r) : r = t[3], a9w(r, i, i);
}
var Lic = L({
  "use-experiments-initialized.react.js"() {
    "use strict";

    E(), qt(), bs(), Nc();
  }
});
function l9w(t) {
  switch (t) {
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
function c9w({
  releaseTrack: t,
  updateModePolicyValue: e,
  isLinux: n
}) {
  return k3v.has(t) && !n && (e === void 0 || e === "silentlyApplyOnQuit");
}
var k3v,
  u9w = L({
    "updateAccessVisibility.js"() {
      "use strict";

      E(), k3v = new Set(["dev", "dogfood", "candidate"]);
    }
  });
import { c as w3v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as d9w, useSyncExternalStore as h9w } from "./react-runtime/react/esm-index-production.js";
import { jsx as HDe, Fragment as p9w, jsxs as k9i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function C3v(t, e) {
  return Oic.filter(n => n.allow.length === 0 ? e : !(!n.allow.includes(t) || n.id === "prerelease")).map(n => n.id);
}
function m9w(t) {
  const e = t.trim();
  return Fct(e) ? e : void 0;
}
function f9w() {
  const t = w3v(4),
    e = Qe(ia);
  let n;
  t[0] !== e.applicationUserPersistentStorage ? (n = () => {
    const s = e.applicationUserPersistentStorage;
    return s.membershipType === Ur.ENTERPRISE && (s.isEnterprise ?? !1);
  }, t[0] = e.applicationUserPersistentStorage, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e ? (r = s => {
    const o = e.onChangeEffectManuallyDisposed({
      deps: [() => e.applicationUserPersistentStorage.membershipType, () => e.applicationUserPersistentStorage.isEnterprise],
      onChange: s
    });
    return () => o.dispose();
  }, t[2] = e, t[3] = r) : r = t[3], h9w(r, i, i);
}
function g9w() {
  const t = w3v(64),
    e = Qe(oc),
    n = Qe(_c);
  let i;
  t[0] !== n ? (i = z1s(n), t[0] = n, t[1] = i) : i = t[1];
  const r = i,
    s = _l("enterprise_early_access"),
    o = DR("internal_release_track_override", "releaseTrack"),
    a = DR("internal_release_track_override", "statsigUrl"),
    l = DR("internal_release_track_override", "unlockInternalTracks"),
    c = r ? a : "",
    u = r && l,
    d = Nic(),
    h = w4w(Dic);
  let p;
  t[2] !== h ? (p = l9w(h), t[2] = h, t[3] = p) : p = t[3];
  const f = p,
    g = f9w(),
    _ = s || !g ? "self-serve" : "enterprise",
    [b, y] = VX(Bct, "stable");
  let S;
  t[4] !== b ? (S = Fct(b) ? b : "stable", t[4] = b, t[5] = S) : S = t[5];
  const k = S,
    [w] = VX(Uct, "");
  let T;
  t[6] !== r || t[7] !== o ? (T = r ? m9w(o) : void 0, t[6] = r, t[7] = o, t[8] = T) : T = t[8];
  const I = T;
  let A;
  t[9] !== r || t[10] !== w ? (A = r && Fct(w) ? w : void 0, t[9] = r, t[10] = w, t[11] = A) : A = t[11];
  const M = I ?? A,
    N = M !== void 0;
  let O;
  t[12] !== N || t[13] !== c ? (O = N ? c.trim() : "", t[12] = N, t[13] = c, t[14] = O) : O = t[14];
  const U = O,
    j = M ?? k;
  let $;
  t[15] !== j || t[16] !== _ || t[17] !== u ? ($ = new Set(C3v(_, u)), $.add(j), t[15] = j, t[16] = _, t[17] = u, t[18] = $) : $ = t[18];
  let H;
  t[19] !== $ ? (H = Oic.filter(be => $.has(be.id)).map(v9w), t[19] = $, t[20] = H) : H = t[20];
  const W = H;
  let z, K;
  t[21] !== M || t[22] !== d || t[23] !== _ || t[24] !== k || t[25] !== y || t[26] !== u ? (z = () => {
    !d || M !== void 0 || C3v(_, u).includes(k) || y("stable");
  }, K = [M, d, _, k, y, u], t[21] = M, t[22] = d, t[23] = _, t[24] = k, t[25] = y, t[26] = u, t[27] = z, t[28] = K) : (z = t[27], K = t[28]), d9w(z, K);
  let G;
  t[29] !== N || t[30] !== y ? (G = be => {
    N || y(be);
  }, t[29] = N, t[30] = y, t[31] = G) : G = t[31];
  const Y = G;
  let Q;
  t[32] !== U || t[33] !== e ? (Q = be => {
    be.preventDefault(), e.open(U, {
      openExternal: !0
    });
  }, t[32] = U, t[33] = e, t[34] = Q) : Q = t[34];
  const X = Q;
  let ee;
  t[35] !== X || t[36] !== N || t[37] !== U ? (ee = N ? k9i("span", {
    children: [Fic, U.length > 0 ? k9i(p9w, {
      children: [" ", HDe("a", {
        href: U,
        onClick: X,
        rel: "noreferrer",
        target: "_blank",
        className: "glass-so031l glass-1q0q8m5 glass-37uy25 glass-1x8hp6t glass-l1v4ol glass-549hx6 glass-krqix3",
        children: "Open Statsig config"
      })]
    }) : null]
  }) : "By default, get notifications for stable updates. In Early Access, pre-release builds may be unstable for production work.", t[35] = X, t[36] = N, t[37] = U, t[38] = ee) : ee = t[38];
  const te = ee;
  let ie;
  t[39] !== j || t[40] !== h ? (ie = c9w({
    releaseTrack: j,
    updateModePolicyValue: h,
    isLinux: n_
  }), t[39] = j, t[40] = h, t[41] = ie) : ie = t[41];
  const re = ie,
    se = _ === "enterprise" || N,
    oe = N ? Fic : "Enterprise users can only be notified on stable updates.";
  let le;
  t[42] !== Y ? (le = be => {
    be !== null && Y(be);
  }, t[42] = Y, t[43] = le) : le = t[43];
  let ce;
  t[44] !== j || t[45] !== se || t[46] !== W || t[47] !== le ? (ce = HDe("span", {
    className: "glass-78zum5 glass-1m56yxe",
    children: HDe(F1, {
      "aria-label": "Update Access",
      disabled: se,
      hug: !1,
      onValueChange: le,
      options: W,
      placement: "bottom-end",
      size: "md",
      value: j
    })
  }), t[44] = j, t[45] = se, t[46] = W, t[47] = le, t[48] = ce) : ce = t[48];
  const ae = ce;
  let de;
  t[49] !== se || t[50] !== oe || t[51] !== ae ? (de = se ? HDe(Cs, {
    content: oe,
    children: HDe("span", {
      children: ae
    })
  }) : ae, t[49] = se, t[50] = oe, t[51] = ae, t[52] = de) : de = t[52];
  let ue;
  t[53] !== te || t[54] !== de ? (ue = HDe(Ys.Entry, {
    description: te,
    label: "Update Access",
    children: de
  }), t[53] = te, t[54] = de, t[55] = ue) : ue = t[55];
  let pe;
  t[56] !== f ? (pe = f !== void 0 ? HDe(Ys.Preview, {
    divider: "none",
    children: k9i("div", {
      className: "glass-1ur6ows glass-1e1y6u3 glass-11wthnw glass-1ja60sm glass-1vnbkiq glass-usxwy5 glass-1o7kk3e glass-1jkygx glass-exx8yu",
      children: [HDe("div", {
        className: "glass-3wu3k6 glass-1yl5bsf glass-1qaq26d",
        children: "Updates Managed by Organization Policy"
      }), HDe("div", {
        className: "glass-19aaqeu",
        children: f
      })]
    })
  }) : null, t[56] = f, t[57] = pe) : pe = t[57];
  let me;
  t[58] !== re ? (me = re ? HDe(Ys.Preview, {
    divider: "none",
    children: k9i("div", {
      className: "glass-1ur6ows glass-1e1y6u3 glass-11wthnw glass-1ja60sm glass-1vnbkiq glass-usxwy5 glass-1o7kk3e glass-1jkygx glass-exx8yu",
      children: [HDe("div", {
        className: "glass-3wu3k6 glass-1yl5bsf glass-1qaq26d",
        children: "\u26A0\uFE0F Warning: Updates Apply Automatically"
      }), HDe("div", {
        className: "glass-19aaqeu",
        children: "This track will silently download and install updates without prompting whenever Cursor is closed."
      })]
    })
  }) : null, t[58] = re, t[59] = me) : me = t[59];
  let fe;
  return t[60] !== ue || t[61] !== pe || t[62] !== me ? (fe = k9i(Ys.Root, {
    accessibleLabel: "Updates",
    children: [ue, pe, me]
  }), t[60] = ue, t[61] = pe, t[62] = me, t[63] = fe) : fe = t[63], fe;
}
function v9w(t) {
  return {
    value: t.id,
    label: t.label
  };
}
var Oic,
  Fic,
  _9w = L({
    "beta-update-access-section.react.js"() {
      "use strict";

      E(), Rt(), Ri(), Ja(), Hm(), S3v(), KVe(), au(), $De(), hOn(), pN(), Lic(), Nc(), kc(), u9w(), Oic = [{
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
      }], Fic = "Update Access is managed by internal release-track policy.";
    }
  });
import { c as Bic } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as ddt, jsxs as Uic, Fragment as b9w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function y9w(t) {
  const e = Bic(6),
    n = Qe(yi),
    i = qO(n, t) ?? !1;
  let r;
  e[0] !== t || e[1] !== n ? (r = l => {
    gg(n, t, l);
  }, e[0] = t, e[1] = n, e[2] = r) : r = e[2];
  const s = r,
    o = i === !0;
  let a;
  return e[3] !== s || e[4] !== o ? (a = [o, s], e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
function T3v(t) {
  const e = Bic(8),
    {
      description: n,
      id: i,
      label: r,
      settingKey: s
    } = t,
    [o, a] = y9w(s);
  let l;
  e[0] !== o || e[1] !== a ? (l = ddt(Tv, {
    checked: o,
    onCheckedChange: a
  }), e[0] = o, e[1] = a, e[2] = l) : l = e[2];
  let c;
  return e[3] !== n || e[4] !== i || e[5] !== r || e[6] !== l ? (c = ddt(Ys.Entry, {
    description: n,
    id: i,
    label: r,
    children: l
  }), e[3] = n, e[4] = i, e[5] = r, e[6] = l, e[7] = c) : c = e[7], c;
}