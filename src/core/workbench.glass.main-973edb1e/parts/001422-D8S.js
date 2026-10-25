function D8S(t) {
  const e = M8S(51);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {}, e[0] = n) : n = e[0];
  const [i, r] = ICn(n),
    [s, o] = ICn(!1);
  let a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = new Set(), e[1] = a) : a = e[1];
  const [l, c] = ICn(a);
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = [], e[2] = u) : u = e[2];
  const [d, h] = ICn(u);
  let p;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (p = [], e[3] = p) : p = e[3];
  const [f, g] = ICn(p);
  let _;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = [], e[4] = _) : _ = e[4];
  const [b, y] = ICn(_);
  let S;
  if (e[5] !== t) {
    S = {};
    for (const ge of t ?? []) S[ge.id] = ge.teamMarketplaceInstallMode ?? "available";
    e[5] = t, e[6] = S;
  } else S = e[6];
  const k = S;
  let w;
  e[7] !== k || e[8] !== i ? (w = ge => i[ge] ?? k[ge] ?? "available", e[7] = k, e[8] = i, e[9] = w) : w = e[9];
  const T = w;
  let I;
  e[10] !== k ? (I = (ge, _e) => {
    const Ee = k[ge] ?? "available";
    r(ye => {
      const Te = {
        ...ye
      };
      return _e === Ee ? delete Te[ge] : Te[ge] = _e, Te;
    });
  }, e[10] = k, e[11] = I) : I = e[11];
  const A = I;
  let P;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (P = ge => {
    c(_e => {
      const Ee = new Set(_e);
      return Ee.has(ge) ? Ee.delete(ge) : Ee.add(ge), Ee;
    });
  }, e[12] = P) : P = e[12];
  const M = P;
  let N;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (N = ge => {
    ge.length !== 0 && h(_e => [..._e, ...ge]);
  }, e[13] = N) : N = e[13];
  const O = N;
  let U;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (U = (ge, _e) => {
    ge.length !== 0 && g(Ee => [...Ee, {
      entries: ge,
      result: _e
    }]);
  }, e[14] = U) : U = e[14];
  const j = U;
  let $;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? ($ = ge => {
    h(_e => _e.filter(Ee => Ee.id !== ge));
  }, e[15] = $) : $ = e[15];
  const H = $;
  let W;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (W = (ge, _e) => {
    g(Ee => Ee.map((ye, Te) => Te === ge ? {
      ...ye,
      entries: ye.entries.filter(Ce => Ce.name !== _e)
    } : ye).filter(H8S));
  }, e[16] = W) : W = e[16];
  const z = W,
    K = $8S;
  let G;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (G = ge => {
    const _e = K();
    return y(Ee => [...Ee, {
      id: _e,
      input: ge
    }]), _e;
  }, e[17] = G) : G = e[17];
  const Y = G;
  let Q;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (Q = ge => {
    y(_e => _e.filter(Ee => Ee.id !== ge));
  }, e[18] = Q) : Q = e[18];
  const X = Q;
  let ee;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (ee = () => {
    c(new Set());
  }, e[19] = ee) : ee = e[19];
  const te = ee,
    re = Object.entries(i).some(ge => {
      const [_e, Ee] = ge;
      return Ee !== (k[_e] ?? "available");
    }) || l.size > 0 || d.length > 0 || f.length > 0 || b.length > 0,
    se = d.length > 0 || f.length > 0 || b.length > 0,
    oe = (t?.length ?? 0) + d.length + f.reduce(j8S, 0) + b.length - l.size;
  let le;
  e[20] !== t || e[21] !== d || e[22] !== f ? (le = new Set([...(t ?? []).map(U8S), ...d.map(B8S), ...f.flatMap(F8S)]), e[20] = t, e[21] = d, e[22] = f, e[23] = le) : le = e[23];
  const ce = le;
  let ae;
  if (e[24] !== t || e[25] !== b || e[26] !== f) {
    ae = [];
    for (const ge of t ?? []) {
      ae.push(ge.name);
      for (const _e of ge.mcpServers) ae.push(_e.name);
    }
    for (const ge of f) for (const _e of ge.entries) ae.push(_e.name);
    for (const ge of b) ae.push(ge.input.name);
    e[24] = t, e[25] = b, e[26] = f, e[27] = ae;
  } else ae = e[27];
  const de = ae;
  let ue;
  e[28] !== k || e[29] !== d || e[30] !== b || e[31] !== f || e[32] !== i || e[33] !== l ? (ue = () => {
    const ge = {
      ...k,
      ...i
    };
    return {
      pluginPolicies: Object.entries(ge).filter(_e => {
        const [Ee] = _e;
        return !l.has(Ee);
      }).map(O8S),
      addedGlobalPlugins: d.filter(_e => !l.has(_e.id)),
      addedParsedBatches: f.map(L8S),
      addedMcpServers: b.map(N8S),
      removedPluginIds: Array.from(l)
    };
  }, e[28] = k, e[29] = d, e[30] = b, e[31] = f, e[32] = i, e[33] = l, e[34] = ue) : ue = e[34];
  const pe = ue;
  let me;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (me = () => {
    r({}), c(new Set()), h([]), g([]), y([]), o(!1);
  }, e[35] = me) : me = e[35];
  const fe = me;
  let be;
  return e[36] !== pe || e[37] !== de || e[38] !== ce || e[39] !== T || e[40] !== re || e[41] !== se || e[42] !== s || e[43] !== oe || e[44] !== A || e[45] !== d || e[46] !== b || e[47] !== f || e[48] !== i || e[49] !== l ? (be = {
    stagedPluginStatuses: i,
    stagedRemovals: l,
    stagedGlobalAdditions: d,
    stagedParsedAdditions: f,
    stagedMcpAdditions: b,
    isEditMode: s,
    setIsEditMode: o,
    hasPluginStatusChanges: re,
    hasStagedAdditions: se,
    pluginCount: oe,
    getPluginStatus: T,
    existingPluginIds: ce,
    existingMcpServerNames: de,
    setPluginStatus: A,
    toggleStagedRemoval: M,
    addGlobal: O,
    addParsed: j,
    addMcp: Y,
    removeStagedGlobal: H,
    removeStagedParsed: z,
    removeStagedMcp: X,
    clearStagedRemovals: te,
    buildSavePayload: pe,
    resetAfterSave: fe
  }, e[36] = pe, e[37] = de, e[38] = ce, e[39] = T, e[40] = re, e[41] = se, e[42] = s, e[43] = oe, e[44] = A, e[45] = d, e[46] = b, e[47] = f, e[48] = i, e[49] = l, e[50] = be) : be = e[50], be;
}
function N8S(t) {
  return t.input;
}
function L8S(t) {
  return {
    entries: t.entries,
    parseResult: t.result
  };
}
function O8S(t) {
  const [e, n] = t;
  return {
    pluginId: e,
    installMode: n
  };
}
function F8S(t) {
  return t.entries.map(e => `${t.result.marketplaceName}/${e.name}`);
}
function B8S(t) {
  return t.id;
}
function U8S(t) {
  return t.id;
}
function j8S(t, e) {
  return t + e.entries.length;
}
function $8S() {
  return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `mcp-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function H8S(t) {
  return t.entries.length > 0;
}
var W8S = L({
  "useTeamMarketplaceStaging.js"() {
    "use strict";

    E();
  }
});
import { jsxs as eGt, jsx as W_e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useCallback as tGt, useMemo as SLa, useState as nGt, useRef as iMp, useEffect as rMp } from "./react-runtime/react/esm-index-production.js";
function G8S(t) {
  return t instanceof Error && t.message.trim().length > 0 ? t.message : "Failed to save changes.";
}
function sMp({
  marketplace: t,
  teamName: e,
  plugins: n,
  isLoadingPlugins: i,
  availableGlobalPlugins: r,
  isLoadingGlobalPlugins: s,
  directoryGroups: o,
  organizationGroups: a,
  onSave: l,
  formatSaveError: c,
  onSavePluginVariables: u,
  onLoadPluginMcpConfig: d,
  onSavePluginMcpConfig: h,
  onReindex: p,
  onDeleteMarketplace: f,
  onPreviewPolicyMcpImpact: g,
  onPreviewRemoveMarketplaceMcpImpact: _,
  onParseGitHubUrl: b,
  onClose: y,
  addPluginOpen: S,
  onAddPluginOpenChange: k,
  enableTeamMarketplaceMcps: w = !1,
  renderMcpServerForm: T,
  enableAccessGrants: I = !1,
  enablePublishUserSkills: A = !1,
  allowUserPublishCallout: P,
  originDistribution: M,
  originDistributionServerEnabled: N
}) {
  const O = D8S(n),
    U = C8S(u),
    j = tGt(Me => c?.(Me) ?? G8S(Me), [c]),
    $ = x8S(d, h, j),
    H = SLa(() => {
      const Me = KPp(t);
      return N === void 0 ? Me : {
        ...Me,
        originDistributionEnabled: N
      };
    }, [t, N]),
    [W, z] = nGt(H),
    K = iMp(W);
  K.current = W;
  const G = iMp(H),
    [Y, Q] = nGt(() => ({
      organizationGroupIds: H.organizationGroupIds,
      scimSelection: {
        mode: H.mode,
        selectedIds: H.selectedIds
      }
    })),
    X = SLa(() => ({
      enableAccessGrants: I
    }), [I]);
  rMp(() => {
    const Me = G.current;
    G.current = H;
    const Fe = K.current,
      we = JGr(Fe, Me, X),
      $e = _La(Fe, H, X),
      Le = _La(Fe, Me, X),
      qe = JPp(we),
      Ue = Le && (eqr(Fe, Me) || tqr(Fe, Me) || qe),
      Pe = Le && (tqr(Fe, Me) || qe);
    $e || z(H), Q(Oe => ({
      organizationGroupIds: Pe ? Oe.organizationGroupIds : H.organizationGroupIds,
      scimSelection: Ue ? Oe.scimSelection : {
        mode: H.mode,
        selectedIds: H.selectedIds
      }
    }));
  }, [H, X]);
  const ee = t.displayName || t.name,
    [te, ie] = nGt(ee);
  rMp(() => {
    O.isEditMode || ie(ee);
  }, [ee, O.isEditMode]);
  const re = te.trim(),
    se = re.length > 0 && re !== ee,
    oe = O.isEditMode && re.length === 0 ? "Marketplace name cannot be empty." : null,
    le = SLa(() => JGr(W, H, X), [W, H, X]),
    ce = le.directoryGroupIds !== void 0 || le.autoReindex !== void 0 || le.allowUserPublish !== void 0 || le.originDistributionEnabled !== void 0 || le.accessGrants !== void 0 || le.syncAccessGrants !== void 0,
    ae = O.hasPluginStatusChanges || ce || se,
    [de, ue] = nGt(!1),
    [pe, me] = nGt(null),
    [fe, be] = nGt(null),
    [ge, _e] = nGt(null),
    Ee = tGt(async Me => {
      ue(!0), me(null);
      try {
        await l(Me), Me.marketplace?.displayName !== void 0 && ie(Me.marketplace.displayName), O.hasPluginStatusChanges ? O.resetAfterSave() : O.setIsEditMode(!1);
      } catch (Fe) {
        me(j(Fe));
      } finally {
        ue(!1);
      }
    }, [l, O, j]),
    ye = tGt(async () => {
      if (!ae || oe !== null || de || fe !== null) return;
      const Me = {};
      se && (Me.marketplace = {
        displayName: re
      }), O.hasPluginStatusChanges && (Me.pluginPolicies = O.buildSavePayload()), ce && (Me.access = le);
      const Fe = Me.pluginPolicies?.removedPluginIds ?? [];
      if (g !== void 0 && Me.pluginPolicies !== void 0 && Fe.length > 0) {
        ue(!0), me(null);
        try {
          const we = [...Me.pluginPolicies.pluginPolicies, ...Me.pluginPolicies.addedGlobalPlugins.map(Le => ({
              pluginId: Le.id,
              installMode: "available"
            }))],
            $e = await g(we);
          if ($e.length > 0) {
            _e($e), be(Me);
            return;
          }
        } catch (we) {
          me(j(we));
          return;
        } finally {
          ue(!1);
        }
      }
      await Ee(Me);
    }, [ae, oe, se, re, ce, le, O, g, Ee, de, fe, j]),
    Te = tGt(async () => {
      if (fe === null) return;
      const Me = fe;
      _e(null), be(null), await Ee(Me);
    }, [fe, Ee]),
    Ce = tGt(() => {
      de || (_e(null), be(null));
    }, [de]),
    De = tGt((Me, Fe) => {
      const we = O.getPluginStatus(Me);
      if (O.setPluginStatus(Me, Fe), Fe === we || Fe !== "default" && Fe !== "required") return;
      const $e = n?.find(Le => Le.id === Me);
      $e !== void 0 && U.startConfigure($e);
    }, [O, n, U]),
    Re = tGt(() => {
      if (!O.isEditMode) {
        ie(ee), me(null), O.setIsEditMode(!0);
        return;
      }
      (O.stagedRemovals.size > 0 || se) && !window.confirm("Discard changes?") || (O.clearStagedRemovals(), ie(ee), O.setIsEditMode(!1));
    }, [O, ee, se]);
  return eGt("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1p5oq8j ui-8e5d8q ui-wxc41k ui-d3ty66 ui-ou54vl ui-euugli",
    children: [eGt("div", {
      className: "ui-78zum5 ui-1qughib ui-1cy8zhl ui-167g77z",
      children: [eGt("div", {
        className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-euugli ui-1iyjqo2",
        children: [W_e("div", {
          className: "ui-78zum5 ui-6s0dn4 ui-17d4w8g ui-euugli",
          children: O.isEditMode ? W_e(Fu, {
            size: "lg",
            disabled: de,
            className: "ui-h8yej3",
            children: W_e(Fu.Input, {
              "aria-label": "Marketplace name",
              value: te,
              onChange: Me => {
                ie(Me.target.value), me(null);
              },
              onKeyDown: Me => {
                Me.key === "Enter" ? (Me.preventDefault(), ye()) : Me.key === "Escape" && Re();
              },
              autoFocus: !0,
              style: aMp
            })
          }) : W_e("h2", {
            className: "ui-osj86m ui-o5v014 ui-13ebx5f ui-1wd3ewq ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1mzt3pk",
            children: ee
          })
        }), eGt("span", {
          className: "ui-11wthnw ui-20ajya ui-1ja60sm ui-19aaqeu",
          children: [O.pluginCount, " ", O.pluginCount === 1 ? "plugin" : "plugins"]
        })]
      }), eGt("div", {
        className: "ui-78zum5 ui-6s0dn4 ui-167g77z",
        children: [W_e(Fn, {
          variant: "ghost",
          size: "lg",
          onClick: Re,
          children: O.isEditMode ? "Cancel" : "Edit"
        }), W_e(j7S, {
          addPluginOpen: S,
          onAddPluginOpenChange: k,
          enableTeamMarketplaceMcps: w,
          isEditMode: O.isEditMode,
          availableGlobalPlugins: r,
          isLoadingGlobalPlugins: s,
          existingPluginIds: O.existingPluginIds,
          existingMcpServerNames: O.existingMcpServerNames,
          onParseGitHubUrl: b,
          onConfirmGlobal: O.addGlobal,
          onConfirmParsed: O.addParsed,
          onAddMcp: O.addMcp,
          renderMcpServerForm: T
        })]
      })]
    }), W_e(s8S, {
      plugins: n,
      isLoadingPlugins: i,
      isEditMode: O.isEditMode,
      stagedRemovals: O.stagedRemovals,
      stagedGlobalAdditions: O.stagedGlobalAdditions,
      stagedParsedAdditions: O.stagedParsedAdditions,
      stagedMcpAdditions: O.stagedMcpAdditions,
      hasStagedAdditions: O.hasStagedAdditions,
      getPluginStatus: O.getPluginStatus,
      onStatusChange: De,
      onToggleRemoval: O.toggleStagedRemoval,
      onRemoveStagedGlobal: O.removeStagedGlobal,
      onRemoveStagedParsed: O.removeStagedParsed,
      onRemoveStagedMcp: O.removeStagedMcp,
      configuringPluginId: U.configuringPlugin?.id ?? null,
      variableSchema: U.variableSchema,
      variableValues: U.variableValues,
      onVariableValuesChange: U.setVariableValues,
      configureError: U.configureError,
      isSavingVariables: U.isSavingVariables,
      onStartConfigure: U.startConfigure,
      onCancelConfigure: U.cancelConfigure,
      onSaveConfigure: () => void U.saveConfigure(),
      editingMcpConfigPluginId: $.editingPlugin?.id ?? null,
      mcpConfigStructuredValue: $.structuredValue,
      isMcpConfigStructured: $.isStructured,
      mcpConfigJson: $.configJson,
      onMcpConfigJsonChange: $.setConfigJson,
      isLoadingMcpConfig: $.isLoadingConfig,
      mcpConfigError: $.mcpConfigError,
      isSavingMcpConfig: $.isSavingMcpConfig,
      mcpConfigExistingNames: O.existingMcpServerNames,
      onStartEditMcpConfig: w && d !== void 0 && h !== void 0 ? $.startEditMcpConfig : void 0,
      onCancelEditMcpConfig: $.cancelEditMcpConfig,
      onSaveMcpConfigStructured: Me => void $.saveStructuredMcpConfig(Me),
      onSaveMcpConfigJson: () => void $.saveMcpConfigJson(),
      renderMcpServerForm: T
    }), W_e(eMp, {
      teamName: e,
      directoryGroups: o,
      organizationGroups: a,
      enableAccessGrants: I,
      value: W,
      savedOrganizationGroupIds: Y.organizationGroupIds,
      savedScimSelection: Y.scimSelection,
      onChange: z,
      onReindex: p,
      repositoryUrl: t.gitUrl,
      onDeleteMarketplace: async () => {
        await f(), y();
      },
      onPreviewMcpImpact: _,
      disabled: de,
      hasGitUrl: !!t.gitUrl,
      showAllowUserPublish: A && RNa(t),
      allowUserPublishCallout: P,
      supportsOriginDistribution: bLa(t.gitUrl),
      originDistribution: M
    }), pe && W_e("p", {
      ...yn(wCn),
      children: pe
    }), oe && W_e("p", {
      ...yn(wCn),
      children: oe
    }), eGt(xr.Footer, {
      rootStyle: oMp.footerFlush,
      children: [W_e(Fn, {
        variant: "ghost",
        size: "lg",
        onClick: y,
        children: "Cancel"
      }), W_e(Fn, {
        variant: "primary",
        tone: "monochrome",
        size: "lg",
        onClick: () => void ye(),
        disabled: !ae || de || oe !== null || fe !== null,
        children: de ? eGt("span", {
          ...yn(kyi),
          children: [W_e(fwt, {
            size: 12
          }), "Saving..."]
        }) : "Save"
      })]
    }), W_e(S8S, {
      open: ge !== null,
      isConfirming: de,
      onCancel: Ce,
      onConfirm: () => void Te(),
      title: "Confirm Plugin Removal",
      confirmLabel: "Remove and save"
    })]
  });
}
var oMp,
  aMp,
  lMp = L({
    "ManageTeamMarketplaceModalContent.js"() {
      "use strict";

      E(), Za(), WGr(), H7S(), d8S(), yLa(), k8S(), Ist(), byi(), T8S(), P8S(), W8S(), Uhe(), Sw(), HZ(), oMp = {
        footerFlush: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          $$css: !0
        }
      }, aMp = {
        fontSize: "18px",
        lineHeight: 1,
        fontWeight: "var(--cursor-font-weight-semibold, 590)"
      };
    }
  });
import { c as q8S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cMp(t, e, n, i) {
  const r = q8S(56),
    s = i?.onAfterDelete;
  let o;
  r[0] !== t || r[1] !== e.id || r[2] !== e.name || r[3] !== e.teamId ? (o = async j => {
    const [$, H] = await Promise.all([Promise.all(j.addedParsedBatches.map(z => t.registerMarketplaceAndPlugins({
        marketplaceName: e.name,
        teamId: e.teamId,
        repositoryUrl: z.parseResult.repositoryUrl,
        commitSha: z.parseResult.commitSha,
        entries: z.entries
      }))), Promise.all(j.addedMcpServers.map(z => t.createPlugin(D7S(z, e.id, e.teamId))))]),
      W = [...$.flatMap(X8S), ...H.map(Y8S)];
    await t.setPluginPolicies({
      marketplaceId: e.id,
      teamId: e.teamId,
      policies: [...j.pluginPolicies, ...j.addedGlobalPlugins.map(K8S), ...W.map(V8S)]
    });
  }, r[0] = t, r[1] = e.id, r[2] = e.name, r[3] = e.teamId, r[4] = o) : o = r[4];
  const a = o;
  let l;
  r[5] !== t || r[6] !== e.directoryGroupIds || r[7] !== e.id || r[8] !== e.teamId || r[9] !== a ? (l = async j => {
    const $ = j.marketplace?.displayName;
    j.pluginPolicies !== void 0 && (await a(j.pluginPolicies)), (j.access?.directoryGroupIds !== void 0 || j.access?.accessGrants !== void 0 || j.access?.syncAccessGrants === !0) && (await t.updateTeamMarketplaceConfig({
      marketplaceId: e.id,
      teamId: e.teamId,
      directoryGroupIds: j.access?.directoryGroupIds ?? (e.directoryGroupIds ?? []).map(z8S),
      accessGrants: j.access?.accessGrants,
      syncAccessGrants: j.access?.syncAccessGrants
    })), ($ !== void 0 || j.access?.autoReindex !== void 0 || j.access?.allowUserPublish !== void 0) && (await t.updateMarketplace({
      marketplaceId: e.id,
      teamId: e.teamId,
      displayName: $,
      autoReindex: j.access?.autoReindex,
      allowUserPublish: j.access?.allowUserPublish
    })), j.access?.originDistributionEnabled !== void 0 && t.setMarketplaceOriginDistribution !== void 0 && (await t.setMarketplaceOriginDistribution({
      marketplaceId: e.id,
      teamId: e.teamId,
      enabled: j.access.originDistributionEnabled
    }));
  }, r[5] = t, r[6] = e.directoryGroupIds, r[7] = e.id, r[8] = e.teamId, r[9] = a, r[10] = l) : l = r[10];
  const c = l;
  let u;
  r[11] !== t || r[12] !== e.id || r[13] !== e.teamId ? (u = async (j, $) => {
    await t.setPluginPolicyVariables({
      marketplaceId: e.id,
      teamId: e.teamId,
      pluginId: j.id,
      variables: $
    });
  }, r[11] = t, r[12] = e.id, r[13] = e.teamId, r[14] = u) : u = r[14];
  const d = u,
    h = t.getPluginMcpConfig,
    p = t.updatePluginMcpConfig,
    f = e.teamId;
  let g;
  r[15] !== h ? (g = h === void 0 ? void 0 : async j => (await h(j.id)).configJson, r[15] = h, r[16] = g) : g = r[16];
  const _ = g;
  let b;
  r[17] !== f || r[18] !== p ? (b = p === void 0 ? void 0 : async (j, $) => {
    await p({
      pluginId: j.id,
      teamId: f,
      mcpConfigJson: $
    });
  }, r[17] = f, r[18] = p, r[19] = b) : b = r[19];
  const y = b;
  let S;
  r[20] !== t || r[21] !== e.gitUrl || r[22] !== e.id || r[23] !== e.teamId ? (S = async () => {
    await t.reindex({
      marketplaceId: e.id,
      teamId: e.teamId,
      hasGitUrl: !!e.gitUrl
    });
  }, r[20] = t, r[21] = e.gitUrl, r[22] = e.id, r[23] = e.teamId, r[24] = S) : S = r[24];
  const k = S;
  let w;
  r[25] !== t || r[26] !== e.id || r[27] !== e.teamId || r[28] !== s ? (w = async () => {
    await t.removeMarketplace({
      marketplaceId: e.id,
      teamId: e.teamId
    }), s?.();
  }, r[25] = t, r[26] = e.id, r[27] = e.teamId, r[28] = s, r[29] = w) : w = r[29];
  const T = w;
  let I;
  r[30] !== t ? (I = t.parseGitHubRepoForPlugins.bind(t), r[30] = t, r[31] = I) : I = r[31];
  const A = I;
  let P;
  r[32] !== t || r[33] !== e.id || r[34] !== e.teamId ? (P = j => t.previewMcpImpact({
    kind: "setPolicies",
    marketplaceId: e.id,
    teamId: e.teamId,
    policies: j
  }), r[32] = t, r[33] = e.id, r[34] = e.teamId, r[35] = P) : P = r[35];
  const M = P;
  let N;
  r[36] !== t || r[37] !== e.id || r[38] !== e.teamId ? (N = () => t.previewMcpImpact({
    kind: "removeMarketplace",
    marketplaceId: e.id,
    teamId: e.teamId
  }), r[36] = t, r[37] = e.id, r[38] = e.teamId, r[39] = N) : N = r[39];
  const O = N;
  let U;
  return r[40] !== n.availableGlobalPlugins || r[41] !== n.directoryGroups || r[42] !== n.isLoadingGlobalPlugins || r[43] !== n.isLoadingPlugins || r[44] !== n.organizationGroups || r[45] !== n.plugins || r[46] !== T || r[47] !== _ || r[48] !== A || r[49] !== M || r[50] !== O || r[51] !== k || r[52] !== c || r[53] !== y || r[54] !== d ? (U = {
    plugins: n.plugins,
    isLoadingPlugins: n.isLoadingPlugins,
    availableGlobalPlugins: n.availableGlobalPlugins,
    isLoadingGlobalPlugins: n.isLoadingGlobalPlugins,
    directoryGroups: n.directoryGroups,
    organizationGroups: n.organizationGroups,
    onSave: c,
    onSavePluginVariables: d,
    onLoadPluginMcpConfig: _,
    onSavePluginMcpConfig: y,
    onReindex: k,
    onDeleteMarketplace: T,
    onParseGitHubUrl: A,
    onPreviewPolicyMcpImpact: M,
    onPreviewRemoveMarketplaceMcpImpact: O
  }, r[40] = n.availableGlobalPlugins, r[41] = n.directoryGroups, r[42] = n.isLoadingGlobalPlugins, r[43] = n.isLoadingPlugins, r[44] = n.organizationGroups, r[45] = n.plugins, r[46] = T, r[47] = _, r[48] = A, r[49] = M, r[50] = O, r[51] = k, r[52] = c, r[53] = y, r[54] = d, r[55] = U) : U = r[55], U;
}
function z8S(t) {
  return Number(t);
}
function V8S(t) {
  return {
    pluginId: t,
    installMode: "available"
  };
}
function K8S(t) {
  return {
    pluginId: t.id,
    installMode: "available"
  };
}
function Y8S(t) {
  return t.pluginId;
}
function X8S(t) {
  return t.pluginIds;
}
var uMp = L({
  "useManageTeamMarketplaceCallbacks.js"() {
    "use strict";

    E(), sLa();
  }
});
import { c as Q8S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as sqr, useEffect as dMp } from "./react-runtime/react/esm-index-production.js";
function hMp(t) {
  return t < 10 ? 1e3 : t < 15 ? 2e3 : 1e4;
}
function pMp(t) {
  const e = Math.max(0, t - 1);
  return Math.min(1e3 * 2 ** e, kLa);
}
function mMp(t, e, n) {
  const i = Q8S(27),
    [r, s] = sqr(!1),
    [o, a] = sqr(void 0),
    [l, c] = sqr(!1),
    [u, d] = sqr(!1);
  let h;
  i[0] !== o || i[1] !== e.distributionGitUrl ? (h = o ?? nqr(e.distributionGitUrl), i[0] = o, i[1] = e.distributionGitUrl, i[2] = h) : h = i[2];
  const p = h,
    f = t.getMarketplaceOriginDistributionStatus;
  let g;
  i[3] !== e.gitUrl ? (g = bLa(e.gitUrl), i[3] = e.gitUrl, i[4] = g) : g = i[4];
  const _ = g,
    b = p && !l,
    y = _ && n && b && f !== void 0 && !u,
    S = b && f !== void 0 && !u,
    k = b && (f === void 0 || u);
  let w;
  i[5] !== t || i[6] !== e.id || i[7] !== e.teamId ? (w = async $ => {
    if (t.setMarketplaceOriginDistribution !== void 0) {
      s(!0);
      try {
        const H = await t.setMarketplaceOriginDistribution({
          marketplaceId: e.id,
          teamId: e.teamId,
          enabled: $
        });
        a(H.enabled), d(!1), c(!H.enabled);
      } catch (H) {
        const W = H;
        throw console.error("Failed to update marketplace Origin distribution", W), s(!1), W;
      }
      s(!1);
    }
  }, i[5] = t, i[6] = e.id, i[7] = e.teamId, i[8] = w) : w = i[8];
  const T = w,
    I = e.id,
    A = e.teamId;
  let P, M;
  i[9] !== I || i[10] !== f || i[11] !== y || i[12] !== A ? (P = () => {
    if (!y || f === void 0) return;
    let $ = !1,
      H = 0,
      W = 0,
      z;
    const K = Date.now(),
      G = Q => {
        if ($) return;
        const X = Date.now() - K;
        if (X >= oqr) {
          d(!0);
          return;
        }
        const ee = oqr - X;
        z = setTimeout(Y, Math.min(Q, ee));
      },
      Y = () => {
        f({
          marketplaceId: I,
          teamId: A
        }).then(Q => {
          if (!$) {
            if (W = 0, a(Q.enabled), !Q.enabled || Q.initialSyncComplete) {
              c(!0);
              return;
            }
            c(!1), H = H + 1, G(hMp(H));
          }
        }).catch(() => {
          $ || (W = W + 1, G(pMp(W)));
        });
      };
    return Y(), () => {
      $ = !0, z !== void 0 && clearTimeout(z);
    };
  }, M = [y, f, I, A], i[9] = I, i[10] = f, i[11] = y, i[12] = A, i[13] = P, i[14] = M) : (P = i[13], M = i[14]), dMp(P, M);
  let N, O;
  if (i[15] !== o || i[16] !== e.distributionGitUrl ? (N = () => {
    if (o === void 0) return;
    nqr(e.distributionGitUrl) === o && a(void 0);
  }, O = [e.distributionGitUrl, o], i[15] = o, i[16] = e.distributionGitUrl, i[17] = N, i[18] = O) : (N = i[17], O = i[18]), dMp(N, O), !n || !_ || t.setMarketplaceOriginDistribution === void 0) return;
  let U;
  i[19] !== r || i[20] !== S || i[21] !== k ? (U = {
    busy: r,
    loading: S,
    syncWarning: k
  }, i[19] = r, i[20] = S, i[21] = k, i[22] = U) : U = i[22];
  let j;
  return i[23] !== T || i[24] !== p || i[25] !== U ? (j = {
    status: U,
    serverEnabled: p,
    applyOriginDistribution: T
  }, i[23] = T, i[24] = p, i[25] = U, i[26] = j) : j = i[26], j;
}
var kLa,
  oqr,
  fMp = L({
    "useOriginDistributionControl.js"() {
      "use strict";

      E(), yLa(), kLa = 3e4, oqr = 2 * 6e4;
    }
  });
import { jsx as aqr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gMp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as vMp } from "./react-runtime/react/esm-index-production.js";
function _Mp(t) {
  const e = gMp(32),
    {
      open: n,
      onOpenChange: i,
      marketplace: r,
      teamName: s,
      client: o,
      plugins: a,
      isLoadingPlugins: l,
      availableGlobalPlugins: c,
      isLoadingGlobalPlugins: u,
      directoryGroups: d,
      organizationGroups: h,
      onAfterDelete: p,
      enableTeamMarketplaceMcps: f,
      renderMcpServerForm: g,
      enableAccessGrants: _,
      enableOriginDistribution: b,
      enablePublishUserSkills: y,
      allowUserPublishCallout: S
    } = t,
    k = f === void 0 ? !1 : f,
    w = _ === void 0 ? !1 : _,
    T = b === void 0 ? !1 : b,
    I = y === void 0 ? !1 : y,
    [A, P] = vMp(!1),
    [M, N] = vMp(null);
  let O;
  e[0] !== A || e[1] !== i ? (O = K => {
    if (!K && A) {
      P(!1);
      return;
    }
    i(K);
  }, e[0] = A, e[1] = i, e[2] = O) : O = e[2];
  const U = O,
    j = r.displayName || r.name,
    $ = !A;
  let H;
  e[3] !== A || e[4] !== S || e[5] !== c || e[6] !== o || e[7] !== d || e[8] !== w || e[9] !== T || e[10] !== I || e[11] !== k || e[12] !== u || e[13] !== l || e[14] !== r || e[15] !== p || e[16] !== i || e[17] !== n || e[18] !== h || e[19] !== a || e[20] !== g || e[21] !== s ? (H = n && aqr(Z8S, {
    marketplace: r,
    teamName: s,
    client: o,
    plugins: a,
    isLoadingPlugins: l,
    availableGlobalPlugins: c,
    isLoadingGlobalPlugins: u,
    directoryGroups: d,
    organizationGroups: h,
    onClose: () => i(!1),
    onAfterDelete: p,
    addPluginOpen: A,
    onAddPluginOpenChange: P,
    enableTeamMarketplaceMcps: k,
    renderMcpServerForm: g,
    enableAccessGrants: w,
    enableOriginDistribution: T,
    enablePublishUserSkills: I,
    allowUserPublishCallout: S
  }, r.id), e[3] = A, e[4] = S, e[5] = c, e[6] = o, e[7] = d, e[8] = w, e[9] = T, e[10] = I, e[11] = k, e[12] = u, e[13] = l, e[14] = r, e[15] = p, e[16] = i, e[17] = n, e[18] = h, e[19] = a, e[20] = g, e[21] = s, e[22] = H) : H = e[22];
  let W;
  e[23] !== M || e[24] !== H ? (W = aqr(mF, {
    root: M,
    children: H
  }), e[23] = M, e[24] = H, e[25] = W) : W = e[25];
  let z;
  return e[26] !== U || e[27] !== n || e[28] !== j || e[29] !== $ || e[30] !== W ? (z = aqr(xr, {
    open: n,
    onOpenChange: U,
    "aria-label": j,
    ref: N,
    closeOnOutsidePress: $,
    className: "ui-1xwk8fm",
    children: W
  }), e[26] = U, e[27] = n, e[28] = j, e[29] = $, e[30] = W, e[31] = z) : z = e[31], z;
}
function Z8S(t) {
  const e = gMp(30),
    {
      marketplace: n,
      teamName: i,
      client: r,
      plugins: s,
      isLoadingPlugins: o,
      availableGlobalPlugins: a,
      isLoadingGlobalPlugins: l,
      directoryGroups: c,
      organizationGroups: u,
      onClose: d,
      onAfterDelete: h,
      addPluginOpen: p,
      onAddPluginOpenChange: f,
      enableTeamMarketplaceMcps: g,
      renderMcpServerForm: _,
      enableAccessGrants: b,
      enableOriginDistribution: y,
      enablePublishUserSkills: S,
      allowUserPublishCallout: k
    } = t,
    w = b === void 0 ? !1 : b,
    T = y === void 0 ? !1 : y,
    I = S === void 0 ? !1 : S;
  let A;
  e[0] !== a || e[1] !== c || e[2] !== l || e[3] !== o || e[4] !== u || e[5] !== s ? (A = {
    plugins: s,
    isLoadingPlugins: o,
    availableGlobalPlugins: a,
    isLoadingGlobalPlugins: l,
    directoryGroups: c,
    organizationGroups: u
  }, e[0] = a, e[1] = c, e[2] = l, e[3] = o, e[4] = u, e[5] = s, e[6] = A) : A = e[6];
  let P;
  e[7] !== h ? (P = {
    onAfterDelete: h
  }, e[7] = h, e[8] = P) : P = e[8];
  const M = cMp(r, n, A, P),
    N = mMp(r, n, T);
  let O;
  e[9] !== M || e[10] !== N ? (O = async z => {
    const K = z.access?.originDistributionEnabled;
    if (K === void 0) {
      await M.onSave(z);
      return;
    }
    const G = z.access;
    if (G === void 0) {
      await M.onSave(z);
      return;
    }
    const {
        originDistributionEnabled: Y,
        ...Q
      } = G,
      X = Q.directoryGroupIds === void 0 && Q.autoReindex === void 0 && Q.allowUserPublish === void 0 && Q.accessGrants === void 0 && Q.syncAccessGrants === void 0;
    await M.onSave({
      ...z,
      access: X ? void 0 : Q
    }), N !== void 0 && (await N.applyOriginDistribution(K));
  }, e[9] = M, e[10] = N, e[11] = O) : O = e[11];
  const U = O,
    j = N?.status,
    $ = N?.serverEnabled;
  let H;
  e[12] !== r ? (H = r.formatSaveError !== void 0 ? z => r.formatSaveError?.(z) : void 0, e[12] = r, e[13] = H) : H = e[13];
  let W;
  return e[14] !== p || e[15] !== k || e[16] !== M || e[17] !== w || e[18] !== I || e[19] !== g || e[20] !== n || e[21] !== f || e[22] !== d || e[23] !== U || e[24] !== _ || e[25] !== j || e[26] !== $ || e[27] !== H || e[28] !== i ? (W = aqr(sMp, {
    marketplace: n,
    teamName: i,
    addPluginOpen: p,
    onAddPluginOpenChange: f,
    enableTeamMarketplaceMcps: g,
    renderMcpServerForm: _,
    enableAccessGrants: w,
    enablePublishUserSkills: I,
    allowUserPublishCallout: k,
    originDistribution: j,
    originDistributionServerEnabled: $,
    onClose: d,
    ...M,
    onSave: U,
    formatSaveError: H
  }), e[14] = p, e[15] = k, e[16] = M, e[17] = w, e[18] = I, e[19] = g, e[20] = n, e[21] = f, e[22] = d, e[23] = U, e[24] = _, e[25] = j, e[26] = $, e[27] = H, e[28] = i, e[29] = W) : W = e[29], W;
}
var J8S = L({
  "ManageTeamMarketplaceModal.js"() {
    "use strict";

    E(), lMp(), uMp(), fMp(), gB(), HZ();
  }
});
import { jsx as bMp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eUS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function wLa(t) {
  const e = eUS(9);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 12 : i,
    o = r === void 0 ? "Verified" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = bMp("path", {
    d: "M4.95996 -2.95639e-05C5.11996 -2.95639e-05 5.23996 0.066637 5.31996 0.19997C5.63996 0.59997 6.02663 0.919971 6.47996 1.15997C6.95996 1.39997 7.45329 1.51997 7.95996 1.51997H9.47996C9.61329 1.51997 9.71996 1.5733 9.79996 1.67997C9.87996 1.75997 9.91996 1.86664 9.91996 1.99997L9.67996 6.67997C9.62663 7.39997 9.39996 8.06664 8.99996 8.67997C8.62663 9.2933 8.11996 9.7733 7.47996 10.12L5.19996 11.4C5.03996 11.48 4.87996 11.48 4.71996 11.4L2.43996 10.12C1.79996 9.7733 1.27996 9.2933 0.879961 8.67997C0.506628 8.06664 0.293294 7.39997 0.239961 6.67997L-3.90708e-05 1.99997C-3.90708e-05 1.86664 0.039961 1.75997 0.119961 1.67997C0.199961 1.5733 0.319961 1.51997 0.479961 1.51997H1.95996C2.46663 1.51997 2.94663 1.39997 3.39996 1.15997C3.87996 0.919971 4.27996 0.59997 4.59996 0.19997C4.67996 0.066637 4.79996 -2.95639e-05 4.95996 -2.95639e-05ZM4.95996 1.19997C4.55996 1.59997 4.09329 1.90664 3.55996 2.11997C3.05329 2.3333 2.51996 2.43997 1.95996 2.43997H0.959961L1.19996 6.59997C1.22663 7.18664 1.38663 7.71997 1.67996 8.19997C1.99996 8.67997 2.39996 9.0533 2.87996 9.31997L4.95996 10.44L7.03996 9.31997C7.51996 9.0533 7.90663 8.67997 8.19996 8.19997C8.51996 7.71997 8.69329 7.18664 8.71996 6.59997L8.95996 2.43997H7.95996C7.39996 2.43997 6.85329 2.3333 6.31996 2.11997C5.81329 1.90664 5.35996 1.59997 4.95996 1.19997ZM6.51996 4.27997C6.59996 4.1733 6.70663 4.11997 6.83996 4.11997C6.97329 4.11997 7.07996 4.1733 7.15996 4.27997C7.26663 4.35997 7.31996 4.46664 7.31996 4.59997C7.31996 4.7333 7.26663 4.83997 7.15996 4.91997L5.19996 6.91997C5.01329 7.07997 4.79996 7.15997 4.55996 7.15997C4.34663 7.15997 4.15996 7.07997 3.99996 6.91997L3.11996 6.03997C3.03996 5.95997 2.99996 5.8533 2.99996 5.71997C2.99996 5.58664 3.03996 5.47997 3.11996 5.39997C3.22663 5.2933 3.33329 5.23997 3.43996 5.23997C3.57329 5.23997 3.69329 5.2933 3.79996 5.39997L4.59996 6.19997L6.51996 4.27997Z",
    fill: "currentColor"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== s || e[7] !== o ? (l = bMp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 10 12",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var yMp = L({
  "VerifiedIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as kM, jsxs as r$, Fragment as tUS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SMp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as lqr, useState as cqr, useEffect as bwt } from "./react-runtime/react/esm-index-production.js";
function $T(t, ...e) {
  const n = yn(...e);
  return {
    className: pi(t, n.className),
    style: n.style
  };
}
function nUS() {
  return VY() ? "\u2318\u23CE" : "^\u23CE";
}