async function Vi0(t, e, n, i, r, s, o) {
  const a = st.parse(e),
    l = a.authority.split("."),
    c = l.slice(l.length - 2).join("."),
    u = "*." + c,
    d = [];
  if (d.push({
    type: "item",
    label: D(11448, null, e),
    id: "trust",
    toTrust: e,
    picked: !0
  }), l.length === 4 && l.every(f => Number.isInteger(+f) || Number.isInteger(+f.split(":")[0]))) {
    if (a.authority.includes(":")) {
      const f = a.authority.split(":")[0];
      d.push({
        type: "item",
        label: D(11449, null, f),
        toTrust: f + ":*",
        id: "trust"
      });
    }
  } else d.push({
    type: "item",
    label: D(11450, null, c),
    toTrust: u,
    id: "trust"
  });
  d.push({
    type: "item",
    label: D(11451, null),
    toTrust: "*",
    id: "trust"
  }), d.push({
    type: "item",
    label: D(11452, null),
    id: "manage"
  });
  const p = await i.pick(d, {
    activeItem: d[0]
  });
  if (p && p.id) switch (p.id) {
    case "manage":
      return await s.openEditor({
        resource: Wvl.with({
          fragment: n.toString()
        }),
        languageId: "jsonc",
        options: {
          pinned: !0
        }
      }), t;
    case "trust":
      {
        const f = p.toTrust;
        if (t.indexOf(f) === -1) return sMf(r, f), [...t, f];
      }
  }
  return [];
}
async function Ki0(t) {
  const {
    defaultTrustedDomains: e,
    trustedDomains: n
  } = Fds(t);
  return {
    defaultTrustedDomains: e,
    trustedDomains: n
  };
}
function sMf(t, e) {
  let n = [];
  try {
    const i = t.get(zze, -1);
    if (i) {
      const r = JSON.parse(i);
      Array.isArray(r) && (n = r);
    }
  } catch (i) {
    console.warn("[trustedDomains] Failed to parse trusted domains from storage:", i);
  }
  n.includes(e) || (t.remove(Bds, -1), t.store(zze, JSON.stringify([...n, e]), -1, 0));
}
function Fds(t) {
  const e = t.get(yi),
    n = t.get(_c),
    i = t.get(wX),
    r = [...(n.linkProtectionTrustedDomains ?? []), ...(i.options?.additionalTrustedDomains ?? [])];
  let s = [];
  try {
    const o = e.get(zze, -1);
    o && (s = JSON.parse(o));
  } catch {}
  return {
    defaultTrustedDomains: r,
    trustedDomains: s
  };
}
var Wvl,
  zze,
  Bds,
  Uds,
  ARi = L({
    "trustedDomains.js"() {
      "use strict";

      E(), Sn(), Lt(), au(), er(), $o(), _le(), Wvl = st.parse("trustedDomains:/Trusted Domains"), zze = "http.linkProtectionTrustedDomains", Bds = "http.linkProtectionTrustedDomainsContent", Uds = {
        id: "workbench.action.manageTrustedDomain",
        description: {
          description: xt(11453, "Manage Trusted Domains"),
          args: []
        },
        handler: async t => {
          t.get(mr).openEditor({
            resource: Wvl,
            languageId: "jsonc",
            options: {
              pinned: !0
            }
          });
        }
      };
    }
  }),
  oMf,
  Yi0 = L({
    "utils.js"() {
      "use strict";

      E(), ARi(), oMf = (t, e) => {
        try {
          const n = t.get(zze, -1);
          let i = [];
          n && (i = JSON.parse(n));
          const r = i.indexOf(e) !== -1;
          return r || (i.push(e), t.store(zze, JSON.stringify(i), -1, 0)), () => {
            if (!r) try {
              const s = t.get(zze, -1);
              if (s) {
                const a = JSON.parse(s).filter(l => l !== e);
                t.store(zze, JSON.stringify(a), -1, 0);
              }
            } catch (s) {
              console.warn("Failed to remove URL from trusted domains:", s);
            }
          };
        } catch (n) {
          return console.warn("Failed to temporarily trust URL:", n), () => {};
        }
      };
    }
  });
async function Gvl(t, e) {
  const n = t.credsService.getWebsiteUrl();
  if (e) {
    const r = `${n}/slack-connect?url=${encodeURIComponent(e)}`,
      s = oMf(t.storageService, r);
    try {
      return await t.openerService.open(r, {
        openExternal: !0
      });
    } finally {
      s();
    }
  }
  const i = `${n}/dashboard?tab=integrations`;
  return await t.openerService.open(i, {
    openExternal: !0
  });
}
var qvl = L({
    "slackConnect.js"() {
      "use strict";

      E(), Yi0();
    }
  }),
  nTe,
  glt = L({
    "agentWindowCommandBridge.js"() {
      "use strict";

      E(), kt(), nTe = gl("glassCommandBridgeService");
    }
  });
function JKt(t) {
  return {
    ...t,
    view: {
      kind: "manage",
      tab: t.tab,
      scope: "default"
    }
  };
}
function eYt(t) {
  const e = zvl.get(t);
  if (e !== void 0) return e;
  throw new Error(`Missing Customize manage command descriptor for ${t}`);
}
function Xi0(t) {
  return (t !== void 0 ? zvl.get(t) : void 0) ?? eYt("plugins");
}
var RRi,
  y2n,
  zvl,
  Vze = L({
    "customizeManageCommandDescriptors.js"() {
      "use strict";

      E(), RRi = "workbench.action.openCustomizeEditor", y2n = [JKt({
        commandId: "workbench.action.customize.openPlugins",
        label: "Open Plugins",
        tab: "plugins",
        keywords: ["customize", "marketplace", "plugins", "extensions"]
      }), JKt({
        commandId: "workbench.action.customize.openMCPs",
        label: "Open MCPs",
        tab: "mcps",
        keywords: ["customize", "mcp", "mcps", "model context protocol", "servers", "tools"]
      }), JKt({
        commandId: "workbench.action.customize.openSkills",
        label: "Open Skills",
        tab: "skills",
        keywords: ["customize", "skills"]
      }), JKt({
        commandId: "workbench.action.customize.openSubagents",
        label: "Open Subagents",
        tab: "agents",
        keywords: ["customize", "subagents", "agents"]
      }), JKt({
        commandId: "workbench.action.customize.openRules",
        label: "Open Rules",
        tab: "rules",
        keywords: ["customize", "rules"]
      }), JKt({
        commandId: "workbench.action.customize.openCommands",
        label: "Open Commands",
        tab: "commands",
        keywords: ["customize", "commands", "slash commands"]
      }), JKt({
        commandId: "workbench.action.customize.openHooks",
        label: "Open Hooks",
        tab: "hooks",
        keywords: ["customize", "hooks"]
      })], zvl = new Map(y2n.map(t => [t.tab, t]));
    }
  });
function Qi0(t) {
  return aMf.get(t);
}
var aMf,
  Zi0 = L({
    "customizeMigration.js"() {
      "use strict";

      E(), aMf = new Map([["plugins", "plugins"], ["rules", "rules"], ["mcp", "mcps"], ["hooks", "hooks"]]);
    }
  }),
  PRi,
  Vvl = L({
    "mcpFilterTabSelection.js"() {
      "use strict";

      E(), PRi = "cloud";
    }
  });
function Ji0() {
  return "chat";
}
var Kvl,
  Yvl,
  Xvl,
  lMf,
  cMf,
  uMf,
  Qvl,
  Zvl,
  Jvl,
  dMf,
  e_l,
  hMf,
  t_l,
  jds,
  n_l,
  $ds,
  i_l,
  r_l,
  Hds,
  Wds,
  Gds,
  pMf,
  s_l,
  tYt,
  UO = L({
    "settingsScrollIds.js"() {
      "use strict";

      E(), Kvl = "cursor-settings-auto-run-mode", Yvl = "cursor-settings-auto-continue-interrupted-agents", Xvl = "cursor-settings-browser-automation", lMf = "cursor-settings-command-allowlist", cMf = "cursor-settings-command-denylist", uMf = "cursor-settings-mcp-allowlist", Qvl = "cursor-settings-file-read-access", Zvl = "cursor-settings-read-allowlist", Jvl = "cursor-settings-browser-protection", dMf = "cursor-settings-file-deletion-protection", e_l = "cursor-settings-external-file-protection", hMf = "cursor-settings-mcp-tools-protection", t_l = "cursor-settings-mcp-auth-blocking", jds = "cursor-settings-skills-sync", n_l = "cursor-settings-terminal-preview-box", $ds = "cursor-settings-include-third-party-configs", i_l = "cursor-settings-import-claude-code-conversations", r_l = "cursor-settings-lsp", Hds = "cursor-settings-agent-review", Wds = "cursor-settings-source-control", Gds = "cursor-settings-cursor-tab", pMf = "cursor-settings-commands-section", s_l = "cursor-settings-explore-subagent-model", tYt = "cursor-settings-new-messages";
    }
  });
function er0(t) {
  switch (t?.kind) {
    case void 0:
    case "default":
      return gMf;
    case "user":
      return "user";
    case "workspace":
      return `workspace:${t.workspaceId}`;
    case "cloud":
      return "team";
  }
}
function qds(t, e) {
  if (t === "mcp") return {
    kind: "manage",
    tab: "mcps",
    scope: er0(e?.mcpTarget)
  };
  if (t === "rules") {
    if (e?.idToScrollTo === pMf) return eYt("commands").view;
    if (e?.idToScrollTo === jds) return eYt("skills").view;
  }
  const n = Qi0(t);
  if (n !== void 0) return eYt(n).view;
}
function zds(t, e) {
  t.emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "marketplace",
      customizeNavigation: {
        view: e,
        recordNavigation: !1
      }
    }
  });
}
function O4e(t, e) {
  if (t.get(cs).isGlass === !0) {
    zds(t.get(nTe), e);
    return;
  }
  t.get(sr).executeCommand(RRi, {
    source: "open_customize_action",
    initialView: e
  });
}
function tr0(t, e) {
  O4e({
    get: n => bV(t, n)
  }, e);
}
function mMf(t, e, n) {
  const i = qds(e, n);
  return i === void 0 ? !1 : (O4e(t, i), !0);
}
function nr0(t) {
  if (t?.initialMcpFilterTabId === PRi) return {
    kind: "cloud"
  };
  if (t?.initialMcpWorkspaceId !== void 0) return {
    kind: "workspace",
    workspaceId: t.initialMcpWorkspaceId
  };
}
function fMf(t, e) {
  if (t === "plugins" && e?.selectedPluginId !== void 0) return {
    kind: "detail",
    pluginId: e.selectedPluginId
  };
  const n = t ?? (e?.initialMcpFilterTabId !== void 0 || e?.initialMcpWorkspaceId !== void 0 ? "mcp" : void 0);
  if (n !== void 0) return qds(n, {
    mcpTarget: nr0(e),
    idToScrollTo: e?.idToScrollTo
  });
}
function ir0(t, e, n) {
  const i = fMf(e, n);
  return i === void 0 ? !1 : (O4e(t, i), !0);
}
var gMf,
  zbe = L({
    "customizeCommandRouting.js"() {
      "use strict";

      E(), ds(), glt(), ao(), zd(), Vze(), Zi0(), Vvl(), UO(), gMf = "default";
    }
  });
function rr0(t) {
  return t === void 0 || t === 0 ? 1 : t;
}
function vMf({
  displayName: t,
  modelId: e
}) {
  const n = t?.trim();
  return n && n.length > 0 ? n : e;
}
function Vds(t) {
  const e = t.cloudAgentEffortModes !== void 0 && t.cloudAgentEffortModes.length > 0 ? t.cloudAgentEffortModes : [t.cloudAgentEffortMode],
    n = [];
  return e.forEach(i => {
    const r = rr0(i);
    n.includes(r) || n.push(r);
  }), n.length > 0 ? n : [1];
}
function _Mf(t) {
  const e = Vds(t);
  return e.includes(1) ? 1 : e[0] ?? 1;
}
function sr0(t, e) {
  const n = {},
    i = e?.excludeRoutedModels === !0 ? t.filter(b => b.visibleInRoutedModelView !== !0 && !yMf.has(b.name)) : t;
  i.forEach(b => {
    const y = b.cloudMigrateToModel?.trim();
    y && n[b.name] === void 0 && (n[b.name] = y);
  });
  const r = i.filter(b => !b.cloudMigrateToModel?.trim()),
    s = b => {
      const y = new Set();
      return b.filter(S => y.has(S.name) ? !1 : (y.add(S.name), !0)).map(S => ({
        id: S.name,
        displayName: vMf({
          displayName: S.clientDisplayName,
          modelId: S.name
        }),
        cloudAgentEffortMode: _Mf(S),
        cloudAgentEffortModes: Vds(S),
        requiresDataRetention: S.requiresDataRetention,
        reasonForZdrConsentBlock: S.reasonForZdrConsentBlock
      }));
    },
    o = b => {
      const y = new Set();
      return b.flatMap(S => {
        const k = vMf({
            displayName: S.clientDisplayName,
            modelId: S.name
          }),
          w = Vds(S);
        return w.flatMap(T => {
          const I = `${S.name}:${T}`;
          return y.has(I) ? [] : (y.add(I), [{
            id: S.name,
            displayName: k,
            cloudAgentEffortMode: T,
            cloudAgentEffortModes: w,
            requiresDataRetention: S.requiresDataRetention,
            reasonForZdrConsentBlock: S.reasonForZdrConsentBlock
          }]);
        });
      });
    },
    a = s(r),
    l = s(i),
    c = o(r),
    u = c.filter(b => b.cloudAgentEffortMode === 1),
    d = c.filter(b => b.cloudAgentEffortMode === 2),
    h = new Map(),
    p = new Map();
  for (const b of r) {
    const y = h.get(b.name),
      S = _Mf(b),
      k = p.get(b.name);
    (y === void 0 || k === 2 && S === 1) && (h.set(b.name, b), p.set(b.name, S));
  }
  const f = [...h.values()];
  f.forEach((b, y) => {
    b.namedModelSectionIndex === void 0 && (b.namedModelSectionIndex = y);
  });
  const g = new Map();
  for (const b of r) {
    if (!Vds(b).includes(2)) continue;
    const y = h.get(b.name);
    y && g.set(b.name, y);
  }
  const _ = [...g.values()];
  return {
    parameterizedModels: f,
    longRunningParameterizedModels: _,
    allAvailableModels: a,
    allAvailableAndMigratedModels: l,
    standardModels: u,
    grindModels: d,
    modelMigrations: n
  };
}
function bMf(t) {
  return t.map(e => ({
    id: e.id,
    displayName: e.displayName
  }));
}
var yMf,
  or0 = L({
    "process-available-models.ts"() {
      "use strict";

      E(), yMf = new Set(["default", "premium", "auto-low", "auto-medium", "auto-high"]);
    }
  }),
  o_l,
  ar0 = L({
    "types.ts"() {
      "use strict";

      E(), o_l = {
        UNSPECIFIED: 0,
        POST_PICKER_WARNING: 1
      };
    }
  });
function lr0(t) {
  if (t.parameterType?.booleanParameter) return "boolean";
  if (t.parameterType?.enumParameter) return "enum";
}
function SMf(t) {
  let e;
  if (t.parameterType?.enumParameter) e = t.parameterType.enumParameter.values;else if (t.parameterType?.booleanParameter) e = t.parameterType.booleanParameter.values ?? CMf;else return [];
  return e.some(n => n.blockedByAdminAllowlist === !0) ? e.filter(n => n.blockedByAdminAllowlist !== !0) : e;
}
function cr0(t, e) {
  return t.parameterValues.length === e.length && t.parameterValues.every(n => e.find(i => i.id === n.id)?.value === n.value);
}
function ur0(t, e) {
  return SMf(t).some(n => n.value === e);
}
function kMf(t) {
  return SMf(t)[0]?.value;
}
function wMf(t, e) {
  return t.parameterValues.filter(n => e.some(i => i.id === n.id && i.value === n.value)).length;
}
var CMf,
  a_l = L({
    "param-matching.ts"() {
      "use strict";

      E(), CMf = [{
        value: "false"
      }, {
        value: "true"
      }];
    }
  }),
  F4e,
  Kze,
  l_l,
  S2n,
  Kds,
  TMf,
  EMf,
  c_l,
  IMf,
  xMf,
  dr0 = L({
    "serving-tier.ts"() {
      "use strict";

      E(), F4e = "speed", Kze = "fast", l_l = "default", S2n = "fast", Kds = t => t === F4e || t === Kze, TMf = t => t.id === F4e ? t.value === S2n : t.id === Kze && (t.value === "true" || t.value === S2n), EMf = t => t.id === F4e ? t.value === l_l || t.value === S2n : t.id === Kze && (t.value === "true" || t.value === "false" || t.value === S2n), c_l = t => {
        const e = new Set();
        for (const i of t.variants) for (const r of i.parameterValues) e.add(r.id);
        if (e.has(Kze)) return Kze;
        if (e.has(F4e)) return F4e;
        const n = new Set(t.parameterDefinitions.map(i => i.id));
        if (n.has(Kze)) return Kze;
        if (n.has(F4e)) return F4e;
      }, IMf = t => {
        const e = new Set();
        for (const n of t.variants) for (const i of n.parameterValues) Kds(i.id) && e.add(i.id);
        return e;
      }, xMf = (t, e) => {
        const n = c_l(t),
          i = e.find(a => a.id === Kze),
          r = e.find(a => a.id === F4e),
          s = i ?? r;
        if (n === void 0 || s === void 0) return e.map(a => ({
          id: a.id,
          value: a.value
        }));
        const o = TMf(s);
        return [...e.filter(a => !Kds(a.id)).map(a => ({
          id: a.id,
          value: a.value
        })), n === F4e ? {
          id: F4e,
          value: o ? S2n : l_l
        } : {
          id: Kze,
          value: o ? "true" : "false"
        }];
      };
    }
  });
function hr0(t, e) {
  const {
    variants: n
  } = t;
  if (n.length === 0) return;
  const i = e?.maxMode === !0,
    r = a => i ? a.isMaxMode === !0 : a.isMaxMode !== !0,
    s = a => i ? a.isDefaultMaxConfig === !0 : a.isDefaultNonMaxConfig === !0;
  return n.find(s) ?? n.find(r) ?? n[0];
}
var Yds = L({
  "get-default-variant.ts"() {
    "use strict";

    E();
  }
});
function pr0(t, e, n, i) {
  const r = t.find(A => A.name === e);
  if (!r) return;
  const s = xMf(r, n),
    o = c_l(r),
    a = IMf(r),
    l = hr0(r, {
      maxMode: i?.maxMode
    }),
    c = new Map((l?.parameterValues ?? []).map(A => [A.id, A.value])),
    u = new Map(r.parameterDefinitions.map(A => [A.id, A])),
    d = [],
    h = new Set(),
    p = [],
    f = [],
    g = [];
  for (const A of s) {
    const P = u.get(A.id);
    if (!P) {
      if (o !== void 0 && A.id === o) {
        d.push({
          id: A.id,
          value: A.value
        }), h.add(A.id);
        continue;
      }
      if (i?.forbidExtraParams) return;
      p.push(A.id);
      continue;
    }
    if (ur0(P, A.value) || EMf(A) && lr0(P) === void 0) {
      d.push({
        id: A.id,
        value: A.value
      }), h.add(A.id);
      continue;
    }
    if (i?.disableParameterHealing) return;
    const M = c.get(A.id) ?? kMf(P);
    M !== void 0 && (d.push({
      id: A.id,
      value: M
    }), f.push(A.id), h.add(A.id));
  }
  const _ = r.variants.filter(A => d.every(P => A.parameterValues.some(M => M.id === P.id && M.value === P.value))),
    b = l?.parameterValues ?? [],
    y = _.length > 0 ? _.reduce((A, P) => {
      const M = wMf(P, b),
        N = wMf(A, b);
      return M > N || M === N && P === l ? P : A;
    }) : l,
    S = new Map((y?.parameterValues ?? []).map(A => [A.id, A.value]));
  for (const A of r.parameterDefinitions) {
    if (h.has(A.id) || Kds(A.id) && !a.has(A.id)) continue;
    if (i?.forbidMissingParams) return;
    const P = S.get(A.id) ?? kMf(A);
    P !== void 0 && (d.push({
      id: A.id,
      value: P
    }), g.push(A.id));
  }
  const k = r.variants.find(A => cr0(A, d));
  if (k) return {
    model: r,
    variant: k,
    explanation: AMf({
      extraParams: p,
      healedParams: f,
      missingParams: g,
      variantChangedParams: []
    })
  };
  if (!l) return;
  const w = [],
    T = new Map(d.map(A => [A.id, A.value])),
    I = new Set([...f, ...g]);
  for (const A of l.parameterValues) {
    if (I.has(A.id)) continue;
    const P = T.get(A.id);
    P !== void 0 && P !== A.value && w.push(A.id);
  }
  return {
    model: r,
    variant: l,
    explanation: AMf({
      extraParams: p,
      healedParams: f,
      missingParams: g,
      variantChangedParams: w
    })
  };
}
function AMf({
  extraParams: t,
  healedParams: e,
  missingParams: n,
  variantChangedParams: i
}) {
  if (!(t.length === 0 && e.length === 0 && n.length === 0 && i.length === 0)) return {
    ...(t.length > 0 ? {
      extraParams: t
    } : void 0),
    ...(e.length > 0 ? {
      healedParams: e
    } : void 0),
    ...(n.length > 0 ? {
      missingParams: n
    } : void 0),
    ...(i.length > 0 ? {
      variantChangedParams: i
    } : void 0)
  };
}
var Xds = L({
  "find-model-variant.ts"() {
    "use strict";

    E(), a_l(), dr0(), Yds();
  }
});
function mr0(t, e) {
  return t.supportsNonMaxMode === !1 || e?.isMaxMode === !0;
}
var u_l = L({
  "mode.ts"() {
    "use strict";

    E();
  }
});
function fr0(t, e) {
  return t === RMf && (e ?? []).some(n => n.id === PMf && n.value === MMf);
}
function gr0(t) {
  return t !== !0;
}
function vr0(t) {
  return _r0({
    modelId: t.modelId,
    parameters: t.parameters,
    defaultMaxMode: gr0(t.hasTokenBasedPricing),
    parameterizedModels: t.parameterizedModels
  });
}
function _r0(t) {
  if (fr0(t.modelId, t.parameters)) return !1;
  if (t.defaultMaxMode) return !0;
  if (t.modelId === void 0) return !1;
  const e = t.parameterizedModels.find(i => i.name === t.modelId);
  if (e === void 0) return !1;
  const n = pr0(t.parameterizedModels, t.modelId, t.parameters ?? [], {
    maxMode: !1
  });
  return mr0(e, n?.variant);
}
var RMf,
  PMf,
  MMf,
  br0 = L({
    "cloud-max-mode.ts"() {
      "use strict";

      E(), Xds(), u_l(), RMf = "auto-smart", PMf = "optimize_for", MMf = "cost";
    }
  }),
  yr0 = L({
    "hook-model-name.ts"() {
      "use strict";

      E(), Xds();
    }
  }),
  Sr0 = L({
    "model-id-params-string.ts"() {
      "use strict";

      E();
    }
  }),
  kr0 = L({
    "model-name-selection.ts"() {
      "use strict";

      E(), Yds();
    }
  }),
  wr0 = L({
    "params.ts"() {
      "use strict";

      E(), Xds(), a_l();
    }
  }),
  Cr0 = L({
    "solve.ts"() {
      "use strict";

      E(), Yds(), a_l(), u_l();
    }
  }),
  Qds = L({
    "index.ts"() {
      E(), or0(), ar0(), Xds(), Yds(), br0(), yr0(), u_l(), Sr0(), kr0(), wr0(), Cr0();
    }
  });
function d_l(t, e) {
  return t.some(n => n.name === e) ? e : t[0]?.name;
}
function Tr0(t, e = DMf) {
  return {
    routedModelViewConfig: {
      hideRoutedModelView: !0,
      hideSearchBar: !1
    },
    namedModelsViewConfig: {
      namedViewToRoutedModelViewNoButton: {}
    },
    hideAddModels: !0,
    ...(t ? {
      modelSelectionRestrictionMessage: e
    } : {})
  };
}
function Er0(t) {
  if (t === void 0) return;
  let e = {
    ...t
  };
  e.hideSearchBar = t.hideSearchBar ?? null, e.hideAddModels = t.hideAddModels ?? null, e.modelSelectionRestrictionMessage = t.modelSelectionRestrictionMessage ?? null;
  const n = t.routedModelViewConfig;
  if (n !== void 0) {
    const r = n.routedModelViewToNamedViewToggle !== void 0,
      s = n.routedModelViewToNamedViewButton !== void 0;
    if (r || s) {
      const o = {
        ...n
      };
      r ? o.routedModelViewToNamedViewButton = null : s && (o.routedModelViewToNamedViewToggle = null), e = {
        ...e,
        routedModelViewConfig: o
      };
    }
  }
  const i = e.namedModelsViewConfig;
  if (i !== void 0) {
    const r = i.namedViewToRoutedModelViewToggle !== void 0,
      s = i.namedViewToRoutedModelViewButton !== void 0,
      o = i.namedViewToRoutedModelViewNoButton !== void 0;
    if (r || s || o) {
      const a = {
        ...i
      };
      r ? (a.namedViewToRoutedModelViewButton = null, a.namedViewToRoutedModelViewNoButton = null) : s ? (a.namedViewToRoutedModelViewToggle = null, a.namedViewToRoutedModelViewNoButton = null) : o && (a.namedViewToRoutedModelViewToggle = null, a.namedViewToRoutedModelViewButton = null), e = {
        ...e,
        namedModelsViewConfig: a
      };
    }
  }
  return e;
}
function Ir0(t) {
  let e = t;
  const n = t.hideSearchBar === null,
    i = t.hideAddModels === null,
    r = t.modelSelectionRestrictionMessage === null;
  (n || i || r) && (e = {
    ...e
  }, n && delete e.hideSearchBar, i && delete e.hideAddModels, r && delete e.modelSelectionRestrictionMessage);
  const s = t.routedModelViewConfig;
  if (s !== void 0) {
    const a = s.routedModelViewToNamedViewButton === null,
      l = s.routedModelViewToNamedViewToggle === null;
    if (a || l) {
      const c = {
        ...s
      };
      a && delete c.routedModelViewToNamedViewButton, l && delete c.routedModelViewToNamedViewToggle, e = {
        ...e,
        routedModelViewConfig: c
      };
    }
  }
  const o = e.namedModelsViewConfig;
  if (o !== void 0) {
    const a = o.namedViewToRoutedModelViewButton === null,
      l = o.namedViewToRoutedModelViewToggle === null,
      c = o.namedViewToRoutedModelViewNoButton === null;
    if (a || l || c) {
      const u = {
        ...o
      };
      a && delete u.namedViewToRoutedModelViewButton, l && delete u.namedViewToRoutedModelViewToggle, c && delete u.namedViewToRoutedModelViewNoButton, e = {
        ...e,
        namedModelsViewConfig: u
      };
    }
  }
  return e;
}
var MRi,
  DMf,
  NMf,
  LMf,
  OMf,
  k2n = L({
    "modelPickerDisplayConfiguration.js"() {
      "use strict";

      E(), MRi = {
        routedModelViewConfig: {
          routedModelViewToNamedViewToggle: {
            titleMarkdown: "Auto",
            subtitle: "Balanced quality and speed, recommended for most tasks",
            setToLastNamedModel: !0
          },
          hideSearchBar: !1
        },
        namedModelsViewConfig: {
          namedViewToRoutedModelViewToggle: {
            markdown: "Auto"
          }
        }
      }, DMf = "Your private inference configuration lists no models yet.", NMf = "Loading private inference models", LMf = "Waiting for your private inference gateway", OMf = "Could not load private inference models. Reload the window to try again.";
    }
  });
function FMf(t) {
  return t.some(e => e.name !== "default");
}
function xr0(t, e, n) {
  if (!n) return t;
  e[g4];
  const i = ws(() => [...e]);
  if (i.length === 0) return t;
  const r = new Set(ixn(t, i));
  return t.filter(s => r.has(s.name));
}
function Ar0(t, e, n) {
  if (!t) return "";
  const i = t.selectedModels;
  if (!i || i.length === 0) return t.modelName ?? "";
  const r = t.maxMode ?? !1;
  return i.map(o => {
    const a = Wup(e, o, {
      maxMode: r
    });
    return a.kind === "legacy" ? a.value : (n?.(o), "unknown");
  }).join(",");
}
function h_l(t) {
  if (Array.isArray(t)) return t.map(h_l);
  if (t !== null && typeof t == "object") {
    const e = {};
    for (const n of Object.keys(t)) e[n] = h_l(t[n]);
    return e;
  }
  return t;
}
function BMf(t) {
  const e = h_l(t);
  return e.variants = e.variants ?? [], e.parameterDefinitions = e.parameterDefinitions ?? [], e;
}
function vlt(t) {
  if (!t) return !0;
  const e = t.selectedModels;
  return t.modelName === "default" && t.maxMode !== !0 && (e == null || e.length === 0 || e.length === 1 && e[0]?.modelId === "default");
}
function Rr0(t) {
  return new Proxy(t, {
    get(e, n, i) {
      return n === "getPrivateInferenceCatalog" ? () => jMf : n === "getAvailableDefaultModels" ? () => [] : Reflect.get(e, n, i);
    }
  });
}
function _lt(t, e) {
  if (t.length !== e.length) return !1;
  const n = new Map(t.map(i => [i.id, i.value]));
  for (const i of e) if (n.get(i.id) !== i.value) return !1;
  return !0;
}