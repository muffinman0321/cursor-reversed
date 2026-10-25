function N5T(t) {
  const e = EH_(25),
    {
      state: n,
      defaultProceedMessage: i,
      defaultMarkFixedMessage: r,
      debugLogLines: s,
      debugLogCount: o,
      debugLogFilePath: a,
      onClearDebugLogs: l,
      active: c
    } = t,
    u = w5T("debug-repro"),
    d = c && u;
  let h;
  e[0] !== n ? (h = IH_(n), e[0] = n, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== i || e[3] !== n ? (f = () => {
    n.onProceed(i);
  }, e[2] = i, e[3] = n, e[4] = f) : f = e[4];
  const g = f;
  let _;
  e[5] !== r || e[6] !== n ? (_ = () => {
    n.onMarkFixed(r);
  }, e[5] = r, e[6] = n, e[7] = _) : _ = e[7];
  const b = _;
  let y;
  e[8] !== g || e[9] !== d ? (y = () => {
    d && g();
  }, e[8] = g, e[9] = d, e[10] = y) : y = e[10], du("trayPrimaryActionRequested", y);
  let k;
  e[11] !== b || e[12] !== d ? (k = () => {
    d && b();
  }, e[11] = b, e[12] = d, e[13] = k) : k = e[13], du("traySecondaryActionRequested", k);
  const T = Op(Oev),
    I = Op(Fev);
  let A;
  return e[14] !== o || e[15] !== a || e[16] !== s || e[17] !== b || e[18] !== g || e[19] !== I || e[20] !== l || e[21] !== T || e[22] !== p || e[23] !== n.reproSteps.content ? (A = FMc(R5T, {
    debugLogCount: o,
    debugLogFilePath: a,
    debugLogLines: s,
    markFixedKbs: I,
    onClearLogs: l,
    onMarkFixed: b,
    onProceed: g,
    proceedKbs: T,
    reproStepsContent: n.reproSteps.content,
    showActions: p
  }), e[14] = o, e[15] = a, e[16] = s, e[17] = b, e[18] = g, e[19] = I, e[20] = l, e[21] = T, e[22] = p, e[23] = n.reproSteps.content, e[24] = A) : A = e[24], A;
}
var L5T = L({
  "debug-reproduction-tray.react.js"() {
    "use strict";

    E(), Bm(), k1(), Uk(), TH_(), tQ(), HA_(), P5T();
  }
});
import { c as xH_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as AH_, useRef as P$s } from "./react-runtime/react/esm-index-production.js";
import { jsx as g1e, jsxs as RH_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fWi(t) {
  return typeof t == "object" && t.type === "external_action";
}
function O5T({
  agentId: t,
  target: e
}) {
  return fWi(e) ? `${t}:external:${e.item.key}` : `${t}:${e}`;
}
function F5T(t) {
  if (fWi(t)) return "Action Needed";
  switch (t) {
    case "egress":
      return "Network Access";
    case "secrets":
      return "Add Secrets";
    case "save":
      return "Save Environment";
    default:
      return t;
  }
}
function B5T(t, e) {
  return (e === "secrets" || e === "save") && t.isMutating({
    mutationKey: Hy.all
  }) > 0;
}
function U5T({
  announcement: t,
  available: e,
  content: n,
  eventKey: i
}) {
  return {
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "environment-setup-popout",
    presentation: {
      closeBehavior: {
        type: "locked"
      },
      keepMountedWhileDisplaced: !0,
      type: "blocking"
    }
  };
}
function PH_(t) {
  const e = xH_(12),
    {
      title: n,
      children: i,
      onClose: r
    } = t;
  let s;
  e[0] !== n ? (s = g1e(gi.HeaderContent, {
    children: g1e(gi.HeaderTitle, {
      tone: "muted",
      children: n
    })
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== r ? (o = g1e(gi.HeaderTrailing, {
    children: g1e(gi.HeaderCloseButton, {
      "aria-label": "Close environment setup tray",
      onClick: r
    })
  }), e[2] = r, e[3] = o) : o = e[3];
  let a;
  e[4] !== s || e[5] !== o ? (a = RH_(gi.Header, {
    children: [s, o]
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6];
  let l;
  e[7] !== i ? (l = g1e(gi.Body, {
    children: g1e(gi.Empty, {
      children: i
    })
  }), e[7] = i, e[8] = l) : l = e[8];
  let c;
  return e[9] !== a || e[10] !== l ? (c = RH_(gi.Root, {
    maxHeight: 220,
    size: "content",
    children: [a, l]
  }), e[9] = a, e[10] = l, e[11] = c) : c = e[11], c;
}
function j5T(t) {
  const e = xH_(85),
    {
      active: n,
      agentReference: i,
      isCompletingExternalAction: r,
      onCompleteExternalAction: s,
      target: o,
      onClose: a
    } = t,
    l = r === void 0 ? !1 : r,
    {
      workspace: c
    } = ox();
  let u;
  e[0] !== i || e[1] !== c ? (u = {
    resolvedAgentReference: i,
    workspace: c
  }, e[0] = i, e[1] = c, e[2] = u) : u = e[2];
  const d = qTc(u),
    h = RTc(i.header.id),
    p = P$s(null),
    f = o0(),
    g = P$s(null),
    _ = P$s(null),
    b = P$s(!1);
  let y;
  e[3] !== i.header.id || e[4] !== o ? (y = O5T({
    agentId: i.header.id,
    target: o
  }), e[3] = i.header.id, e[4] = o, e[5] = y) : y = e[5];
  const S = y;
  let k, w;
  e[6] !== d.header || e[7] !== d.secrets || e[8] !== o || e[9] !== S ? (k = () => {
    if (g.current !== S) {
      if (g.current = S, o === "secrets") {
        d.secrets.onAddSecret();
        return;
      }
      o === "save" && d.header.onSave();
    }
  }, w = [d.header, d.secrets, o, S], e[6] = d.header, e[7] = d.secrets, e[8] = o, e[9] = S, e[10] = k, e[11] = w) : (k = e[10], w = e[11]), AH_(k, w);
  let T, I;
  e[12] !== a || e[13] !== d.saveModal.isOpen || e[14] !== d.saveModal.isSaving || e[15] !== d.secrets.addModal.isOpen || e[16] !== d.secrets.addModal.isSaving || e[17] !== o || e[18] !== S ? (T = () => {
    if (_.current !== S && (_.current = S, b.current = !1), o === "egress" || fWi(o)) {
      b.current = !1;
      return;
    }
    const oe = o === "secrets" ? d.secrets.addModal.isOpen : d.saveModal.isOpen,
      le = o === "secrets" ? d.secrets.addModal.isSaving : d.saveModal.isSaving;
    if (oe) {
      b.current = !0;
      return;
    }
    b.current && !le && (b.current = !1, a());
  }, I = [a, d.saveModal.isOpen, d.saveModal.isSaving, d.secrets.addModal.isOpen, d.secrets.addModal.isSaving, o, S], e[12] = a, e[13] = d.saveModal.isOpen, e[14] = d.saveModal.isSaving, e[15] = d.secrets.addModal.isOpen, e[16] = d.secrets.addModal.isSaving, e[17] = o, e[18] = S, e[19] = T, e[20] = I) : (T = e[19], I = e[20]), AH_(T, I);
  let A;
  e[21] !== a || e[22] !== f || e[23] !== o ? (A = () => {
    B5T(f, o) || a();
  }, e[21] = a, e[22] = f, e[23] = o, e[24] = A) : A = e[24];
  const P = A;
  let M;
  e[25] !== n ? (M = {
    enabled: n,
    targetRef: p
  }, e[25] = n, e[26] = M) : M = e[26], ESi(P, M);
  let N;
  e[27] !== a || e[28] !== s || e[29] !== o ? (N = () => {
    fWi(o) && (s(o.item.key), a());
  }, e[27] = a, e[28] = s, e[29] = o, e[30] = N) : N = e[30];
  const O = N,
    U = d.secrets.addModal.onApplyToReposChange,
    j = d.secrets.addModal.onOpenDocs,
    $ = d.secrets.addModal.onPermissionChange,
    H = d.secrets.addModal.onRowsChange,
    W = d.secrets.addModal.onSave,
    z = d.saveModal.onConfirm,
    K = d.saveModal.onEnvironmentNameChange,
    G = d.saveModal.onTargetChange,
    Y = d.network.onClearMode,
    Q = d.network.onManageTeamSettings,
    X = d.network.onManageUserSettings,
    ee = d.network.onSaveAllowlist,
    te = d.network.onSelectMode;
  if (o === "egress") {
    let oe;
    return e[31] !== Y || e[32] !== P || e[33] !== Q || e[34] !== X || e[35] !== ee || e[36] !== te || e[37] !== d.installScript.isSaving || e[38] !== d.network.allowlist || e[39] !== d.network.errorMessage || e[40] !== d.network.focusRequestVersion || e[41] !== d.network.hasTeam || e[42] !== d.network.inheritedSettingsLabel || e[43] !== d.network.isLockedByAdmin || e[44] !== d.network.isSaving || e[45] !== d.network.mode || e[46] !== d.network.suggestedDomains || e[47] !== d.network.teamMode ? (oe = g1e("div", {
      className: BMc,
      ref: p,
      children: g1e(Zjk, {
        allowlist: d.network.allowlist,
        closeOnEscape: !1,
        disabled: d.installScript.isSaving,
        errorMessage: d.network.errorMessage,
        focusRequestVersion: d.network.focusRequestVersion,
        hasTeam: d.network.hasTeam,
        inheritedSettingsLabel: d.network.inheritedSettingsLabel,
        isLockedByAdmin: d.network.isLockedByAdmin,
        isSaving: d.network.isSaving,
        mode: d.network.mode,
        onClearMode: Y,
        onClose: P,
        onManageTeamSettings: Q,
        onManageUserSettings: X,
        onSaveAllowlist: ee,
        onSelectMode: te,
        suggestedDomains: d.network.suggestedDomains,
        teamMode: d.network.teamMode
      })
    }), e[31] = Y, e[32] = P, e[33] = Q, e[34] = X, e[35] = ee, e[36] = te, e[37] = d.installScript.isSaving, e[38] = d.network.allowlist, e[39] = d.network.errorMessage, e[40] = d.network.focusRequestVersion, e[41] = d.network.hasTeam, e[42] = d.network.inheritedSettingsLabel, e[43] = d.network.isLockedByAdmin, e[44] = d.network.isSaving, e[45] = d.network.mode, e[46] = d.network.suggestedDomains, e[47] = d.network.teamMode, e[48] = oe) : oe = e[48], oe;
  }
  let ie;
  e[49] !== U || e[50] !== j || e[51] !== $ || e[52] !== H || e[53] !== W || e[54] !== P || e[55] !== O || e[56] !== z || e[57] !== K || e[58] !== G || e[59] !== l || e[60] !== h || e[61] !== d.saveModal.environmentName || e[62] !== d.saveModal.errorMessage || e[63] !== d.saveModal.hasTeam || e[64] !== d.saveModal.isOpen || e[65] !== d.saveModal.isSaving || e[66] !== d.saveModal.isTargetLocked || e[67] !== d.saveModal.repositoryLabel || e[68] !== d.saveModal.target || e[69] !== d.secrets.addModal.applyToRepos || e[70] !== d.secrets.addModal.environmentName || e[71] !== d.secrets.addModal.errorMessage || e[72] !== d.secrets.addModal.existingSecretNames || e[73] !== d.secrets.addModal.hasTeam || e[74] !== d.secrets.addModal.isOpen || e[75] !== d.secrets.addModal.isSaving || e[76] !== d.secrets.addModal.parsedEntriesCount || e[77] !== d.secrets.addModal.permission || e[78] !== d.secrets.addModal.repoOptions || e[79] !== d.secrets.addModal.rows || e[80] !== d.secrets.addModal.showBuildSecret || e[81] !== o ? (ie = fWi(o) ? g1e(qjk, {
    isCompleting: l,
    item: o.item,
    onCancel: P,
    onComplete: O
  }) : o === "secrets" ? d.secrets.addModal.isOpen ? g1e(rgf, {
    applyToRepos: d.secrets.addModal.applyToRepos,
    environmentName: d.secrets.addModal.environmentName,
    errorMessage: d.secrets.addModal.errorMessage,
    existingSecretNames: d.secrets.addModal.existingSecretNames,
    hasTeam: d.secrets.addModal.hasTeam,
    isOpen: d.secrets.addModal.isOpen,
    isSaving: d.secrets.addModal.isSaving,
    onApplyToReposChange: U,
    onClose: P,
    onOpenDocs: j,
    onPermissionChange: $,
    onRowsChange: H,
    onSave: W,
    parsedEntriesCount: d.secrets.addModal.parsedEntriesCount,
    permission: d.secrets.addModal.permission,
    presentation: "tray",
    repoOptions: d.secrets.addModal.repoOptions,
    rows: d.secrets.addModal.rows,
    showBuildSecret: d.secrets.addModal.showBuildSecret
  }) : g1e(PH_, {
    onClose: P,
    title: "Add Secrets",
    children: "Preparing secrets form..."
  }) : o === "save" ? d.saveModal.isOpen ? g1e(NTc, {
    environmentName: d.saveModal.environmentName,
    errorMessage: d.saveModal.errorMessage,
    hasTeam: d.saveModal.hasTeam,
    isOpen: d.saveModal.isOpen,
    isSaving: d.saveModal.isSaving,
    isTargetLocked: d.saveModal.isTargetLocked,
    onClose: P,
    onConfirm: z,
    onEnvironmentNameChange: K,
    onTargetChange: G,
    personalScopeNotice: h,
    presentation: "tray",
    repositoryLabel: d.saveModal.repositoryLabel,
    target: d.saveModal.target
  }) : g1e(PH_, {
    onClose: P,
    title: "Save Environment",
    children: "Preparing save form..."
  }) : null, e[49] = U, e[50] = j, e[51] = $, e[52] = H, e[53] = W, e[54] = P, e[55] = O, e[56] = z, e[57] = K, e[58] = G, e[59] = l, e[60] = h, e[61] = d.saveModal.environmentName, e[62] = d.saveModal.errorMessage, e[63] = d.saveModal.hasTeam, e[64] = d.saveModal.isOpen, e[65] = d.saveModal.isSaving, e[66] = d.saveModal.isTargetLocked, e[67] = d.saveModal.repositoryLabel, e[68] = d.saveModal.target, e[69] = d.secrets.addModal.applyToRepos, e[70] = d.secrets.addModal.environmentName, e[71] = d.secrets.addModal.errorMessage, e[72] = d.secrets.addModal.existingSecretNames, e[73] = d.secrets.addModal.hasTeam, e[74] = d.secrets.addModal.isOpen, e[75] = d.secrets.addModal.isSaving, e[76] = d.secrets.addModal.parsedEntriesCount, e[77] = d.secrets.addModal.permission, e[78] = d.secrets.addModal.repoOptions, e[79] = d.secrets.addModal.rows, e[80] = d.secrets.addModal.showBuildSecret, e[81] = o, e[82] = ie) : ie = e[82];
  const re = ie;
  let se;
  return e[83] !== re ? (se = g1e("div", {
    className: BMc,
    ref: p,
    children: re
  }), e[83] = re, e[84] = se) : se = e[84], se;
}
var BMc,
  $5T = L({
    "environment-setup-popout-tray.react.js"() {
      "use strict";

      E(), lp(), Rt(), xh(), r6(), x$i(), LTc(), VTc(), n5n(), BMc = "agent-panel-environment-setup-popout-tray-container glass-h8yej3 glass-78zum5 glass-dt5ytf glass-t7dq6l glass-cwfpss glass-2lwn1j";
    }
  });
import { c as H5T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as W5T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function G5T(t) {
  return t.items.map(e => ({
    key: e.key,
    label: e.label,
    primaryLabel: e.primaryLabel,
    primaryDisabledReason: e.primaryDisabledReason,
    secondaryLabel: e.secondaryLabel,
    canActivatePrimary: e.primaryResolveDisposition !== void 0 || e.target !== null
  }));
}
function q5T(t) {
  const e = H5T(8),
    {
      state: n,
      showViewEnvironment: i
    } = t,
    r = i === void 0 ? !0 : i,
    s = n.isSubmittingFollowup;
  let o;
  e[0] !== n ? (o = G5T(n), e[0] = n, e[1] = o) : o = e[1];
  const a = r ? n.onViewEnvironment : void 0;
  let l;
  return e[2] !== n.isSubmittingFollowup || e[3] !== n.onPrimary || e[4] !== n.onSecondary || e[5] !== o || e[6] !== a ? (l = W5T($jk, {
    isBusy: s,
    items: o,
    maxHeight: 280,
    onPrimary: n.onPrimary,
    onSecondary: n.onSecondary,
    onReviewEnvironment: a
  }), e[2] = n.isSubmittingFollowup, e[3] = n.onPrimary, e[4] = n.onSecondary, e[5] = o, e[6] = a, e[7] = l) : l = e[7], l;
}
var z5T = L({
  "environment-setup-blocked-tray.react.js"() {
    "use strict";

    E(), lp();
  }
});
import { c as V5T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as bDt, jsxs as K5T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Y5T(t) {
  const e = V5T(13),
    {
      onDismiss: n,
      onViewEnvironment: i,
      showViewEnvironment: r
    } = t,
    s = r === void 0 ? !0 : r;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = bDt(gi.BannerLeading, {
    children: bDt($t, {
      color: "tertiary",
      name: "clock",
      size: "base"
    })
  }), e[0] = o) : o = e[0];
  let a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = bDt(gi.BannerContent, {
    children: bDt(gi.BannerTitle, {
      children: UMc
    })
  }), e[1] = a) : a = e[1];
  const l = !s;
  let c;
  e[2] !== s ? (c = s ? void 0 : {
    visibility: "hidden"
  }, e[2] = s, e[3] = c) : c = e[3];
  let u;
  e[4] !== i || e[5] !== l || e[6] !== c ? (u = bDt(gi.BannerActions, {
    children: bDt(Fn, {
      disabled: l,
      onClick: i,
      style: c,
      variant: "ghost",
      children: "Review"
    })
  }), e[4] = i, e[5] = l, e[6] = c, e[7] = u) : u = e[7];
  let d;
  e[8] !== n ? (d = bDt(gi.BannerCloseButton, {
    "aria-label": "Dismiss",
    onClick: n
  }), e[8] = n, e[9] = d) : d = e[9];
  let h;
  return e[10] !== u || e[11] !== d ? (h = bDt(gi.Root, {
    "data-component": "environment-setup-in-progress-tray",
    children: K5T(gi.Banner, {
      children: [o, a, u, d]
    })
  }), e[10] = u, e[11] = d, e[12] = h) : h = e[12], h;
}
var UMc,
  X5T = L({
    "environment-setup-in-progress-tray.react.js"() {
      "use strict";

      E(), Rt(), UMc = "Environment setup takes ~5\u201320 minutes.";
    }
  });
import { c as Q5T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Pin, jsxs as MH_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DH_(t) {
  return t === "complete" ? "Environment is ready to be saved." : "Environment setup was interrupted. Review before saving.";
}
function Z5T(t) {
  const e = Q5T(22),
    {
      onReview: n,
      onSave: i,
      showReview: r,
      variant: s
    } = t,
    o = r === void 0 ? !0 : r,
    a = s === "complete",
    l = a ? "green" : "yellow",
    c = a ? "display-check" : "exclamation-circle";
  let u;
  e[0] !== l || e[1] !== c ? (u = Pin(gi.BannerLeading, {
    children: Pin($t, {
      color: l,
      name: c,
      size: "base"
    })
  }), e[0] = l, e[1] = c, e[2] = u) : u = e[2];
  let d;
  e[3] !== s ? (d = DH_(s), e[3] = s, e[4] = d) : d = e[4];
  let h;
  e[5] !== d ? (h = Pin(gi.BannerContent, {
    children: Pin(gi.BannerTitle, {
      children: d
    })
  }), e[5] = d, e[6] = h) : h = e[6];
  const p = !o;
  let f;
  e[7] !== o ? (f = o ? void 0 : {
    visibility: "hidden"
  }, e[7] = o, e[8] = f) : f = e[8];
  let g;
  e[9] !== n || e[10] !== p || e[11] !== f ? (g = Pin(Fn, {
    disabled: p,
    onClick: n,
    style: f,
    variant: "text",
    children: "Review"
  }), e[9] = n, e[10] = p, e[11] = f, e[12] = g) : g = e[12];
  let _;
  e[13] !== i ? (_ = Pin(Fn, {
    onClick: i,
    variant: "primary",
    children: "Save"
  }), e[13] = i, e[14] = _) : _ = e[14];
  let b;
  e[15] !== _ || e[16] !== g ? (b = MH_(gi.BannerActions, {
    children: [g, _]
  }), e[15] = _, e[16] = g, e[17] = b) : b = e[17];
  let y;
  return e[18] !== b || e[19] !== u || e[20] !== h ? (y = Pin(gi.Root, {
    "data-component": "environment-setup-save-ready-tray",
    children: MH_(gi.Banner, {
      children: [u, h, b]
    })
  }), e[18] = b, e[19] = u, e[20] = h, e[21] = y) : y = e[21], y;
}
var J5T = L({
  "environment-setup-save-ready-tray.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as eFT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as jMc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tFT(t) {
  switch (t) {
    case "blocked":
    case "in-progress":
    case "save-ready":
      return NH_[t];
    default:
      return t;
  }
}
function $Mc({
  announcement: t,
  available: e,
  content: n,
  eventKey: i,
  kind: r,
  onDismiss: s
}) {
  return {
    actions: s === void 0 ? void 0 : {
      cancel: {
        run: s
      }
    },
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: tFT(r),
    presentation: {
      type: "informative"
    }
  };
}
function nFT({
  model: t,
  suppressEnvironmentSetupSaveReadyTray: e,
  suppressEnvironmentSetupTrays: n
}) {
  return n ? {
    blocked: !1,
    inProgress: !1,
    saveReady: !1
  } : {
    blocked: t.environmentSetupBlockedTrayState.visible,
    inProgress: t.environmentSetupInProgressTrayState.visible,
    saveReady: t.environmentSetupSaveReadyTrayState.visible && !e
  };
}
function iFT(t) {
  const e = eFT(16),
    {
      agentId: n,
      canOpenEnvironmentSetup: i,
      isEnvironmentSetupSurfaceOpen: r,
      model: s,
      scopeKey: o,
      suppressEnvironmentSetupSaveReadyTray: a,
      suppressEnvironmentSetupTrays: l
    } = t,
    c = i === void 0 ? !0 : i,
    u = nFT({
      model: s,
      suppressEnvironmentSetupSaveReadyTray: a,
      suppressEnvironmentSetupTrays: l
    }),
    d = c && !r,
    h = u.blocked && n !== void 0 ? [n, "blocked"] : [];
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = [], e[0] = p) : p = e[0];
  let f;
  e[1] !== o || e[2] !== h ? (f = {
    edgeIds: h,
    prefix: "env-setup",
    scopeKey: o,
    stableIds: p
  }, e[1] = o, e[2] = h, e[3] = f) : f = e[3];
  const g = tE(f),
    _ = u.inProgress && n !== void 0 ? [n, "in-progress"] : [];
  let b;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = [], e[4] = b) : b = e[4];
  let y;
  e[5] !== o || e[6] !== _ ? (y = {
    edgeIds: _,
    prefix: "env-setup-in-progress",
    scopeKey: o,
    stableIds: b
  }, e[5] = o, e[6] = _, e[7] = y) : y = e[7];
  const S = tE(y),
    k = u.saveReady && n !== void 0 ? [n, "save-ready", s.environmentSetupSaveReadyTrayState.variant] : [];
  let w;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (w = [], e[8] = w) : w = e[8];
  let T;
  e[9] !== o || e[10] !== k ? (T = {
    edgeIds: k,
    prefix: "env-setup-save",
    scopeKey: o,
    stableIds: w
  }, e[9] = o, e[10] = k, e[11] = T) : T = e[11];
  const I = tE(T),
    A = $Mc({
      announcement: "Agent is blocked",
      available: u.blocked,
      content: u.blocked ? jMc(q5T, {
        showViewEnvironment: d,
        state: s.environmentSetupBlockedTrayState
      }) : null,
      eventKey: g,
      kind: "blocked"
    }),
    P = $Mc({
      announcement: DH_(s.environmentSetupSaveReadyTrayState.variant),
      available: u.saveReady,
      content: u.saveReady ? jMc(Z5T, {
        onReview: s.environmentSetupSaveReadyTrayState.onReview,
        onSave: s.environmentSetupSaveReadyTrayState.onSave,
        showReview: d,
        variant: s.environmentSetupSaveReadyTrayState.variant
      }) : null,
      eventKey: I,
      kind: "save-ready"
    }),
    M = $Mc({
      announcement: UMc,
      available: u.inProgress,
      content: u.inProgress ? jMc(Y5T, {
        onDismiss: s.environmentSetupInProgressTrayState.onDismiss,
        onViewEnvironment: s.environmentSetupInProgressTrayState.onViewEnvironment,
        showViewEnvironment: d
      }) : null,
      eventKey: S,
      kind: "in-progress",
      onDismiss: s.environmentSetupInProgressTrayState.onDismiss
    });
  let N;
  return e[12] !== A || e[13] !== P || e[14] !== M ? (N = [A, P, M], e[12] = A, e[13] = P, e[14] = M, e[15] = N) : N = e[15], N;
}
var NH_,
  rFT = L({
    "environment-setup-managed-tray.react.js"() {
      "use strict";

      E(), tQ(), z5T(), X5T(), J5T(), NH_ = {
        blocked: "env-setup",
        "in-progress": "env-setup-in-progress",
        "save-ready": "env-setup-save"
      };
    }
  });
function HMc() {
  for (const t of N$s) t();
}
function sFT(t) {
  M$s.has(t) || (M$s.add(t), HMc());
}
function WMc(t) {
  return M$s.has(t);
}
function LH_(t, e) {
  const n = gWi.has(t);
  e !== n && (e ? gWi.add(t) : gWi.delete(t), HMc());
}
function oFT(t) {
  return gWi.has(t);
}
function aFT({
  saveModalOpen: t,
  saveStarted: e
}) {
  return !e && !t;
}
function lFT(t) {
  D$s.has(t) || (D$s.add(t), HMc());
}
function OH_(t) {
  return D$s.has(t);
}
function w7n(t) {
  return N$s.add(t), () => {
    N$s.delete(t);
  };
}
var M$s,
  gWi,
  D$s,
  N$s,
  GMc = L({
    "environment-setup-promo-session.js"() {
      "use strict";

      E(), M$s = new Set(), gWi = new Set(), D$s = new Set(), N$s = new Set();
    }
  });
import { c as FH_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as BH_, useLayoutEffect as cFT, useSyncExternalStore as uFT } from "./react-runtime/react/esm-index-production.js";
import { jsx as DXe, jsxs as qMc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dFT(t, e) {
  return t === "saving" ? "loading" : t === "saved" || t === "failed" && e ? "check-circle" : "gift";
}
function hFT(t) {
  const e = FH_(5);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = Hy.finalizationWrites(), e[0] = n) : n = e[0];
  let i;
  e[1] !== t ? (i = {
    filters: {
      mutationKey: n,
      predicate: a => typeof a.state.variables == "object" && a.state.variables !== null && "bcId" in a.state.variables && a.state.variables.bcId === t
    },
    select: mFT
  }, e[1] = t, e[2] = i) : i = e[2];
  const r = V80(i);
  if (r.some(pFT)) return "pending";
  let s;
  e[3] !== r ? (s = r.at(-1), e[3] = r, e[4] = s) : s = e[4];
  const o = s;
  return o === "success" || o === "error" ? o : void 0;
}
function pFT(t) {
  return t === "pending";
}
function mFT(t) {
  return t.state.status;
}
function fFT(t) {
  const e = FH_(81),
    {
      agentReference: n,
      amountLabel: i,
      hasGrantedCredit: r,
      isTeamScoped: s,
      onDismiss: o,
      onReview: a,
      repoName: l
    } = t,
    {
      workspace: c
    } = ox();
  let u;
  e[0] !== n || e[1] !== c ? (u = {
    resolvedAgentReference: n,
    workspace: c
  }, e[0] = n, e[1] = c, e[2] = u) : u = e[2];
  const d = qTc(u),
    h = n.header.id;
  let p;
  e[3] !== h ? (p = () => WMc(h), e[3] = h, e[4] = p) : p = e[4];
  const f = uFT(w7n, p, gFT),
    g = hFT(h),
    _ = RTc(h),
    b = g === "pending",
    y = d.saveModal.isSaving && g !== "pending",
    S = d.saveModal.isOpen && !b;
  let k, w;
  e[5] !== h || e[6] !== b || e[7] !== S ? (k = () => (b && sFT(h), LH_(h, S), () => {
    LH_(h, !1);
  }), w = [h, b, S], e[5] = h, e[6] = b, e[7] = S, e[8] = k, e[9] = w) : (k = e[8], w = e[9]), cFT(k, w);
  let T, I;
  e[10] !== b ? (T = () => {
    b && _2_();
  }, I = [b], e[10] = b, e[11] = T, e[12] = I) : (T = e[11], I = e[12]), BH_(T, I);
  let A, P;
  if (e[13] !== b || e[14] !== f ? (A = () => {
    f && !b && _2_();
  }, P = [b, f], e[13] = b, e[14] = f, e[15] = A, e[16] = P) : (A = e[15], P = e[16]), BH_(A, P), d.saveModal.isOpen && !b) {
    let le;
    return e[17] !== y || e[18] !== _ || e[19] !== d.saveModal.environmentName || e[20] !== d.saveModal.errorMessage || e[21] !== d.saveModal.hasTeam || e[22] !== d.saveModal.isTargetLocked || e[23] !== d.saveModal.onClose || e[24] !== d.saveModal.onConfirm || e[25] !== d.saveModal.onEnvironmentNameChange || e[26] !== d.saveModal.onTargetChange || e[27] !== d.saveModal.repositoryLabel || e[28] !== d.saveModal.target ? (le = DXe(NTc, {
      environmentName: d.saveModal.environmentName,
      errorMessage: d.saveModal.errorMessage,
      hasTeam: d.saveModal.hasTeam,
      isOpen: !0,
      isSaving: y,
      isTargetLocked: d.saveModal.isTargetLocked,
      onClose: d.saveModal.onClose,
      onConfirm: d.saveModal.onConfirm,
      onEnvironmentNameChange: d.saveModal.onEnvironmentNameChange,
      onTargetChange: d.saveModal.onTargetChange,
      personalScopeNotice: _,
      presentation: "tray",
      repositoryLabel: d.saveModal.repositoryLabel,
      target: d.saveModal.target
    }), e[17] = y, e[18] = _, e[19] = d.saveModal.environmentName, e[20] = d.saveModal.errorMessage, e[21] = d.saveModal.hasTeam, e[22] = d.saveModal.isTargetLocked, e[23] = d.saveModal.onClose, e[24] = d.saveModal.onConfirm, e[25] = d.saveModal.onEnvironmentNameChange, e[26] = d.saveModal.onTargetChange, e[27] = d.saveModal.repositoryLabel, e[28] = d.saveModal.target, e[29] = le) : le = e[29], le;
  }
  let M, N, O, U, j, $, H, W, z, K;
  e[30] !== i || e[31] !== r || e[32] !== s || e[33] !== g || e[34] !== l || e[35] !== f || e[36] !== d.isEnvironmentSavedToTarget ? ($ = ArT({
    isEnvironmentSavedToTarget: d.isEnvironmentSavedToTarget,
    latestSaveStatus: g,
    saveStarted: f
  }), j = RrT({
    amountLabel: i,
    hasGrantedCredit: r,
    isTeamScoped: s,
    phase: $,
    repoName: l
  }), U = gi.Root, z = "environment-setup-promo-tray", O = gi.Banner, N = gi.BannerLeading, M = $t, K = "green", H = $ === "saving" ? "spin" : void 0, W = dFT($, r), e[30] = i, e[31] = r, e[32] = s, e[33] = g, e[34] = l, e[35] = f, e[36] = d.isEnvironmentSavedToTarget, e[37] = M, e[38] = N, e[39] = O, e[40] = U, e[41] = j, e[42] = $, e[43] = H, e[44] = W, e[45] = z, e[46] = K) : (M = e[37], N = e[38], O = e[39], U = e[40], j = e[41], $ = e[42], H = e[43], W = e[44], z = e[45], K = e[46]);
  let G;
  e[47] !== M || e[48] !== H || e[49] !== W || e[50] !== K ? (G = DXe(M, {
    color: K,
    modifier: H,
    name: W,
    size: "base"
  }), e[47] = M, e[48] = H, e[49] = W, e[50] = K, e[51] = G) : G = e[51];
  let Y;
  e[52] !== N || e[53] !== G ? (Y = DXe(N, {
    children: G
  }), e[52] = N, e[53] = G, e[54] = Y) : Y = e[54];
  let Q;
  e[55] !== j.header || e[56] !== $ ? (Q = $ === "saved" ? DXe("span", {
    className: "glass-1w5rjie",
    children: j.header
  }) : j.header, e[55] = j.header, e[56] = $, e[57] = Q) : Q = e[57];
  let X;
  e[58] !== Q ? (X = DXe(gi.BannerTitle, {
    children: Q
  }), e[58] = Q, e[59] = X) : X = e[59];
  let ee;
  e[60] !== j.byline ? (ee = DXe(gi.BannerDescription, {
    children: j.byline
  }), e[60] = j.byline, e[61] = ee) : ee = e[61];
  let te;
  e[62] !== X || e[63] !== ee ? (te = qMc(gi.BannerContent, {
    children: [X, ee]
  }), e[62] = X, e[63] = ee, e[64] = te) : te = e[64];
  let ie;
  e[65] !== j.actionLabel || e[66] !== a || e[67] !== d.header ? (ie = j.actionLabel !== void 0 ? qMc(gi.BannerActions, {
    children: [a !== void 0 ? DXe(Fn, {
      onClick: a,
      variant: "text",
      children: "Review"
    }) : null, DXe(Fn, {
      onClick: d.header.onSave,
      variant: "primary",
      children: j.actionLabel
    })]
  }) : null, e[65] = j.actionLabel, e[66] = a, e[67] = d.header, e[68] = ie) : ie = e[68];
  let re;
  e[69] !== o ? (re = o !== void 0 ? DXe(gi.BannerCloseButton, {
    "aria-label": "Dismiss",
    onClick: o
  }) : null, e[69] = o, e[70] = re) : re = e[70];
  let se;
  e[71] !== O || e[72] !== Y || e[73] !== te || e[74] !== ie || e[75] !== re ? (se = qMc(O, {
    children: [Y, te, ie, re]
  }), e[71] = O, e[72] = Y, e[73] = te, e[74] = ie, e[75] = re, e[76] = se) : se = e[76];
  let oe;
  return e[77] !== U || e[78] !== z || e[79] !== se ? (oe = DXe(U, {
    "data-component": z,
    children: se
  }), e[77] = U, e[78] = z, e[79] = se, e[80] = oe) : oe = e[80], oe;
}
function gFT() {
  return !1;
}
function vFT({
  announcement: t,
  available: e,
  content: n,
  eventKey: i,
  onDismiss: r
}) {
  return {
    actions: r === void 0 ? void 0 : {
      cancel: {
        run: r
      }
    },
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "environment-setup-promo",
    presentation: {
      type: "informative"
    }
  };
}
var _FT = L({
  "environment-setup-promo-tray.react.js"() {
    "use strict";

    E(), Rt(), xh(), r6(), GMc(), x$i(), n5n(), LTc(), VTc(), oBn();
  }
});
import { c as bFT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as UH_, useRef as yFT } from "./react-runtime/react/esm-index-production.js";
import { jsx as X7e, jsxs as L$s, Fragment as jH_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $H_(t) {
  const e = bFT(52),
    {
      source: n,
      agentWorkspace: i,
      visible: r,
      trayActionsRef: s
    } = t,
    o = r === void 0 ? !0 : r,
    {
      title: a,
      subtitle: l,
      secondaryActionLabel: c,
      onSecondaryAction: u,
      upgradeLabel: d,
      onUpgrade: h,
      onDismiss: p
    } = n,
    f = Qe(LG),
    g = Qe(Nw),
    _ = $y(i, el),
    b = ic_(),
    y = b !== null,
    S = b !== null && i !== void 0 && b.agentWorkspace === i && b.ready !== !0,
    k = yFT(null);
  let w;
  e[0] !== _ ? (w = () => {
    _ !== void 0 && rc_(_);
  }, e[0] = _, e[1] = w) : w = e[1];
  const T = w;
  let I, A;
  e[2] !== i || e[3] !== T || e[4] !== g || e[5] !== f || e[6] !== o ? (I = () => {
    if (i === void 0 || !o) return;
    const re = f.registerBuyCreditsOpener({
      open: () => g.isOpen("buy-credits") ? !1 : (g.openModal("buy-credits", {
        agentWorkspace: i
      }), !0),
      creditsPurchased: T
    });
    return k.current = re, () => {
      k.current = null, re.dispose();
    };
  }, A = [i, T, g, f, o], e[2] = i, e[3] = T, e[4] = g, e[5] = f, e[6] = o, e[7] = I, e[8] = A) : (I = e[7], A = e[8]), UH_(I, A);
  let P;
  e[9] !== y || e[10] !== u ? (P = () => {
    y || (k.current?.activate(), u?.());
  }, e[9] = y, e[10] = u, e[11] = P) : P = e[11];
  const M = P,
    {
      run: N,
      busy: O
    } = QOl(h),
    U = u !== void 0 && c !== void 0 && c.length > 0,
    j = N !== void 0 && d !== void 0 && d.length > 0,
    $ = U && !j;
  let H;
  e[12] !== $ || e[13] !== M || e[14] !== N || e[15] !== U || e[16] !== j || e[17] !== s || e[18] !== O ? (H = () => {
    if (s !== void 0) return s.current = {
      primary: j && !O ? N : $ ? M : void 0,
      secondary: U ? M : void 0
    }, () => {
      s.current = null;
    };
  }, e[12] = $, e[13] = M, e[14] = N, e[15] = U, e[16] = j, e[17] = s, e[18] = O, e[19] = H) : H = e[19], UH_(H);
  let W;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (W = X7e(gi.BannerLeading, {
    children: X7e($t, {
      "aria-hidden": !0,
      name: "gauge",
      size: "lg"
    })
  }), e[20] = W) : W = e[20];
  let z;
  e[21] !== a ? (z = X7e(gi.BannerTitle, {
    children: a
  }), e[21] = a, e[22] = z) : z = e[22];
  let K;
  e[23] !== l ? (K = l ? X7e(gi.BannerDescription, {
    children: l
  }) : null, e[23] = l, e[24] = K) : K = e[24];
  let G;
  e[25] !== z || e[26] !== K ? (G = L$s(gi.BannerContent, {
    children: [z, K]
  }), e[25] = z, e[26] = K, e[27] = G) : G = e[27];
  let Y;
  e[28] !== $ || e[29] !== S || e[30] !== M || e[31] !== y || e[32] !== c || e[33] !== U ? (Y = U ? X7e(Fn, {
    disabled: y,
    onClick: re => {
      re.stopPropagation(), M();
    },
    rounded: !$,
    variant: $ ? "primary" : "text",
    children: S ? L$s(jH_, {
      children: [X7e($t, {
        "aria-hidden": !0,
        modifier: "spin",
        name: "loading",
        size: "sm"
      }), c]
    }) : c
  }) : null, e[28] = $, e[29] = S, e[30] = M, e[31] = y, e[32] = c, e[33] = U, e[34] = Y) : Y = e[34];
  let Q;
  e[35] !== N || e[36] !== j || e[37] !== O || e[38] !== d ? (Q = j ? X7e(Fn, {
    disabled: O,
    onClick: re => {
      re.stopPropagation(), N();
    },
    variant: "primary",
    children: O ? X7e(Kks, {}) : d
  }) : null, e[35] = N, e[36] = j, e[37] = O, e[38] = d, e[39] = Q) : Q = e[39];
  let X;
  e[40] !== Y || e[41] !== Q ? (X = L$s(gi.BannerActions, {
    children: [Y, Q]
  }), e[40] = Y, e[41] = Q, e[42] = X) : X = e[42];
  let ee;
  e[43] !== p ? (ee = p ? X7e(gi.BannerCloseButton, {
    "aria-label": "Dismiss",
    onClick: p
  }) : null, e[43] = p, e[44] = ee) : ee = e[44];
  let te;
  e[45] !== G || e[46] !== X || e[47] !== ee ? (te = L$s(gi.Banner, {
    inlineActions: !0,
    children: [W, G, X, ee]
  }), e[45] = G, e[46] = X, e[47] = ee, e[48] = te) : te = e[48];
  let ie;
  return e[49] !== te || e[50] !== o ? (ie = X7e(jH_, {
    children: X7e(gi.Root, {
      visible: o,
      children: te
    })
  }), e[49] = te, e[50] = o, e[51] = ie) : ie = e[51], ie;
}
var HH_ = L({
  "weekly-usage-limit-notice.react.js"() {
    "use strict";

    E(), Rt(), zct(), LV(), Yn(), kce(), xc(), lc_();
  }
});
import { c as SFT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as kFT } from "./react-runtime/react/esm-index-production.js";
import { jsx as wFT, Fragment as CFT, jsxs as TFT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function O$s(t) {
  const e = SFT(21),
    {
      status: n,
      onLimitApplied: i,
      onUpgradeOverride: r,
      visible: s
    } = t,
    o = s === void 0 ? !0 : s,
    a = Qe(ts),
    l = Qe(v$),
    c = Qe(el),
    u = Qe(Lc),
    d = Qe(Zr),
    h = Qe(ia),
    p = Qe(RV),
    f = Qe(LG);
  let g, _;
  e[0] !== p ? (g = () => (p.addConsumer(), p.refetch(!1), () => {
    p.removeConsumer();
  }), _ = [p], e[0] = p, e[1] = g, e[2] = _) : (g = e[1], _ = e[2]), kFT(g, _);
  const b = zl(p, EFT);
  let y;
  e[3] !== d || e[4] !== a || e[5] !== u || e[6] !== c || e[7] !== i || e[8] !== r || e[9] !== h || e[10] !== n || e[11] !== f || e[12] !== b || e[13] !== l ? (y = {
    analyticsService: d,
    cursorAuthenticationService: a,
    logService: u,
    notificationService: c,
    onLimitApplied: i,
    onUpgradeOverride: r,
    reactiveStorageService: h,
    status: n,
    unifiedSkuBilling: f,
    surface: "glass",
    upgradeTarget: b,
    usageLimitPolicyStatusService: l
  }, e[3] = d, e[4] = a, e[5] = u, e[6] = c, e[7] = i, e[8] = r, e[9] = h, e[10] = n, e[11] = f, e[12] = b, e[13] = l, e[14] = y) : y = e[14];
  const {
    notice: S,
    modal: k
  } = XDg(y);
  let w;
  e[15] !== S || e[16] !== o ? (w = wFT(gi.Root, {
    visible: o,
    children: S
  }), e[15] = S, e[16] = o, e[17] = w) : w = e[17];
  let T;
  return e[18] !== k || e[19] !== w ? (T = TFT(CFT, {
    children: [w, k]
  }), e[18] = k, e[19] = w, e[20] = T) : T = e[20], T;
}
function EFT(t) {
  return BQt(t.nextUpgrade());
}
var WH_ = L({
  "glass-limit-hit-notice.react.js"() {
    "use strict";

    E(), Rt(), Ja(), zct(), xie(), pG(), Ss(), Rs(), Yn(), LV(), zf(), Cu(), xc();
  }
});
import { c as IFT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as BU, jsxs as Jht } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xFT(t) {
  t && t.focus();
}