function Z6m(e) {
  const t = ron(52),
    {
      apiName: n,
      description: i,
      dismissedWarning: r,
      models: s,
      settingsWorkspace: o,
      savedKey: a,
      storageKey: c,
      storeKey: l
    } = e,
    u = Ou(o, oP),
    h = qi(Co);
  let p;
  t[0] !== c ? (p = ee => ee[c] ?? !1, t[0] = c, t[1] = p) : p = t[1];
  const g = PL(h, p),
    f = Lpe(() => r) ?? r.get(),
    [v, b] = vRr(!1),
    y = K6m(g);
  let w, E;
  t[2] !== u || t[3] !== g || t[4] !== s ? (w = () => {
    if (y.current !== g) {
      y.current = g;
      for (const ee of s) g ? u.enableModel(ee) : u.removeModel(ee);
    }
  }, E = [u, g, s], t[2] = u, t[3] = g, t[4] = s, t[5] = w, t[6] = E) : (w = t[5], E = t[6]), z6m(w, E);
  let x;
  t[7] !== r || t[8] !== h || t[9] !== c ? (x = ee => {
    h.setApplicationUserPersistentStorage(c, ee), ee && r.set(!1, void 0);
  }, t[7] = r, t[8] = h, t[9] = c, t[10] = x) : x = t[10];
  const A = x;
  let M;
  t[11] !== A ? (M = () => {
    A(!0), b(!1);
  }, t[11] = A, t[12] = M) : M = t[12];
  const D = M;
  let L;
  t[13] !== r ? (L = () => r.set(!0, void 0), t[13] = r, t[14] = L) : L = t[14];
  let O;
  t[15] !== A ? (O = () => A(!1), t[15] = A, t[16] = O) : O = t[16];
  let F;
  t[17] !== n || t[18] !== f || t[19] !== g || t[20] !== L || t[21] !== O ? (F = Hv(B9k, {
    apiName: n,
    dismissed: f,
    onDismiss: L,
    onTurnOff: O,
    useProviderKey: g
  }), t[17] = n, t[18] = f, t[19] = g, t[20] = L, t[21] = O, t[22] = F) : F = t[22];
  let H;
  t[23] !== i || t[24] !== F ? (H = XQ(oon, {
    children: [F, i]
  }), t[23] = i, t[24] = F, t[25] = H) : H = t[25];
  const B = `${n} API Key`,
    G = `${n} API Key`,
    j = `${n} API key`;
  let q;
  t[26] !== l || t[27] !== A ? (q = ee => {
    l(ee), ee.length === 0 && A(!1);
  }, t[26] = l, t[27] = A, t[28] = q) : q = t[28];
  const z = a ?? "";
  let Y;
  t[29] !== j || t[30] !== q || t[31] !== z ? (Y = Hv(to.Entry, {
    label: "API Key",
    layout: "row",
    children: Hv(Zme, {
      ariaLabel: j,
      onCommit: q,
      persistedValue: z,
      placeholder: "Enter API key",
      type: "password"
    })
  }), t[29] = j, t[30] = q, t[31] = z, t[32] = Y) : Y = t[32];
  let Z;
  t[33] !== n || t[34] !== g || t[35] !== a?.length || t[36] !== A ? (Z = a?.length ? Hv(to.Entry, {
    description: "Secret saved",
    label: `Use ${n} API Key`,
    children: Hv(eM, {
      checked: g,
      onCheckedChange: ee => ee ? b(!0) : A(!1)
    })
  }) : null, t[33] = n, t[34] = g, t[35] = a?.length, t[36] = A, t[37] = Z) : Z = t[37];
  let X;
  t[38] !== G || t[39] !== Y || t[40] !== Z ? (X = XQ(to.Root, {
    accessibleLabel: G,
    children: [Y, Z]
  }), t[38] = G, t[39] = Y, t[40] = Z, t[41] = X) : X = t[41];
  let K;
  t[42] === Symbol.for("react.memo_cache_sentinel") ? (K = () => b(!1), t[42] = K) : K = t[42];
  let Q;
  t[43] !== n || t[44] !== D || t[45] !== v ? (Q = Hv(_Rr, {
    apiName: n,
    isOpen: v,
    onClose: K,
    onConfirm: D
  }), t[43] = n, t[44] = D, t[45] = v, t[46] = Q) : Q = t[46];
  let te;
  return t[47] !== B || t[48] !== X || t[49] !== Q || t[50] !== H ? (te = XQ(Vv, {
    description: H,
    title: B,
    children: [X, Q]
  }), t[47] = B, t[48] = X, t[49] = Q, t[50] = H, t[51] = te) : te = t[51], te;
}
function q9k(e) {
  const t = ron(10),
    {
      settingsWorkspace: n
    } = e,
    i = Ou(n, oP),
    r = qi(Xs),
    s = Ou(n, zs),
    o = U9k(r);
  let a;
  t[0] !== s ? (a = XQ(oon, {
    children: ["You can put in", " ", Hv(uNa, {
      onClick: () => {
        s.open("https://console.anthropic.com/settings/keys");
      },
      children: "your Anthropic key"
    }), " ", 'to use Claude at cost. When enabled, this key will be used for all models beginning with "claude-".']
  }), t[0] = s, t[1] = a) : a = t[1];
  let c;
  t[2] !== r ? (c = u => r.storeClaudeKey(u), t[2] = r, t[3] = c) : c = t[3];
  let l;
  return t[4] !== i.settingsDismissedClaudeKeyWarning || t[5] !== o || t[6] !== n || t[7] !== a || t[8] !== c ? (l = Hv(Z6m, {
    apiName: "Anthropic",
    description: a,
    dismissedWarning: i.settingsDismissedClaudeKeyWarning,
    models: Ifo,
    settingsWorkspace: n,
    savedKey: o,
    storageKey: "useClaudeKey",
    storeKey: c
  }), t[4] = i.settingsDismissedClaudeKeyWarning, t[5] = o, t[6] = n, t[7] = a, t[8] = c, t[9] = l) : l = t[9], l;
}
function z9k(e) {
  const t = ron(10),
    {
      settingsWorkspace: n
    } = e,
    i = Ou(n, oP),
    r = qi(Xs),
    s = Ou(n, zs),
    o = $9k(r);
  let a;
  t[0] !== s ? (a = XQ(oon, {
    children: ["You can put in", " ", Hv(uNa, {
      onClick: () => {
        s.open("https://aistudio.google.com/app/apikey");
      },
      children: "your Google AI Studio key"
    }), " ", "to use Google models at-cost."]
  }), t[0] = s, t[1] = a) : a = t[1];
  let c;
  t[2] !== r ? (c = u => r.storeGoogleKey(u), t[2] = r, t[3] = c) : c = t[3];
  let l;
  return t[4] !== i.settingsDismissedGoogleKeyWarning || t[5] !== o || t[6] !== n || t[7] !== a || t[8] !== c ? (l = Hv(Z6m, {
    apiName: "Google",
    description: a,
    dismissedWarning: i.settingsDismissedGoogleKeyWarning,
    models: xfo,
    settingsWorkspace: n,
    savedKey: o,
    storageKey: "useGoogleKey",
    storeKey: c
  }), t[4] = i.settingsDismissedGoogleKeyWarning, t[5] = o, t[6] = n, t[7] = a, t[8] = c, t[9] = l) : l = t[9], l;
}
function K9k({
  settingsWorkspace: e
}) {
  const t = qi(Co),
    i = PL(t, a => a.azureState === void 0 ? void 0 : {
      ...a.azureState
    }) ?? H9k,
    [r, s] = vRr(!1),
    o = q6m(a => {
      t.setApplicationUserPersistentStorage("azureState", {
        ...i,
        ...a
      });
    }, [t, i]);
  return XQ(Vv, {
    description: "Configure Azure OpenAI to use OpenAI models through your Azure account.",
    title: "Azure OpenAI",
    children: [XQ(to.Root, {
      accessibleLabel: "Azure OpenAI",
      children: [Hv(to.Entry, {
        label: "Use Azure OpenAI",
        children: Hv(eM, {
          checked: i.useAzure,
          onCheckedChange: a => a ? s(!0) : o({
            useAzure: !1
          })
        })
      }), Hv(to.Entry, {
        disabled: i.useAzure,
        label: "Base URL",
        layout: "row",
        children: Hv(Zme, {
          ariaLabel: "Azure OpenAI base URL",
          onCommit: a => o({
            baseUrl: a
          }),
          persistedValue: i.baseUrl ?? "",
          placeholder: "e.g. my-resource.openai.azure.com"
        })
      }), Hv(to.Entry, {
        disabled: i.useAzure,
        label: "Deployment Name",
        layout: "row",
        children: Hv(Zme, {
          ariaLabel: "Azure OpenAI deployment name",
          onCommit: a => o({
            deployment: a
          }),
          persistedValue: i.deployment ?? "",
          placeholder: "e.g. gpt-35-turbo"
        })
      }), Hv(to.Entry, {
        disabled: i.useAzure,
        label: "API Key",
        layout: "row",
        children: Hv(Zme, {
          ariaLabel: "Azure OpenAI API key",
          onCommit: a => o({
            apiKey: a
          }),
          persistedValue: i.apiKey ?? "",
          placeholder: "Enter API key",
          type: "password"
        })
      })]
    }), Hv(_Rr, {
      apiName: "Azure OpenAI",
      isOpen: r,
      onClose: () => s(!1),
      onConfirm: () => {
        o({
          useAzure: !0
        }), s(!1);
      }
    })]
  });
}
function Y9k({
  settingsWorkspace: e
}) {
  const t = Ou(e, oP),
    n = qi(Co),
    i = PL(n, u => u.bedrockState === void 0 ? void 0 : {
      ...u.bedrockState
    }),
    r = PL(n, u => u.hasBedrockIamRole === !0),
    s = i ?? W9k,
    [o, a] = vRr(!1),
    c = K6m({
      region: s.region ?? "",
      useBedrock: s.useBedrock === !0
    }),
    l = q6m(u => {
      n.setApplicationUserPersistentStorage("bedrockState", {
        ...s,
        ...u
      });
    }, [n, s]);
  return z6m(() => {
    const u = {
        region: s.region ?? "",
        useBedrock: s.useBedrock === !0
      },
      h = c.current;
    if (!(h.region === u.region && h.useBedrock === u.useBedrock) && (c.current = u, !(!h.useBedrock && !u.useBedrock))) for (const p of Afo) {
      const g = aNa(p, h.region),
        f = aNa(p, u.region);
      if (!u.useBedrock) {
        t.removeModel(p), t.removeUserAddedModel(g);
        continue;
      }
      if (h.useBedrock && g !== f) {
        const v = t.isModelDisabled(g);
        t.removeUserAddedModel(g), t.addUserAddedModel(f), v ? t.disableModel(f) : t.enableModel(f);
        continue;
      }
      t.addUserAddedModel(f), t.enableModel(f);
    }
  }, [t, s.region, s.useBedrock]), r ? Hv(Vv, {
    description: "Your team has configured AWS Bedrock access. You can use your teams Bedrock instance without any additional configuration.",
    title: "AWS Bedrock",
    children: XQ(to.Root, {
      accessibleLabel: "AWS Bedrock team configuration",
      children: [Hv(to.Entry, {
        label: "Use Team AWS Bedrock",
        children: Hv(eM, {
          checked: s.useBedrock ?? !1,
          onCheckedChange: u => l({
            useBedrock: u
          })
        })
      }), Hv(to.Entry, {
        description: "AWS region used by your team's Bedrock configuration.",
        label: "Region",
        layout: "row",
        children: Hv(Zme, {
          ariaLabel: "AWS Bedrock region",
          onCommit: u => l({
            region: u
          }),
          persistedValue: s.region ?? "",
          placeholder: "e.g. us-east-1"
        })
      })]
    })
  }) : XQ(Vv, {
    description: XQ(oon, {
      children: ["Configure AWS Bedrock to use Anthropic Claude models through your AWS account.", Hv("br", {}), "Cursor Enterprise teams can configure IAM roles to access Bedrock without any Access Keys."]
    }),
    title: "AWS Bedrock",
    children: [XQ(to.Root, {
      accessibleLabel: "AWS Bedrock",
      children: [Hv(to.Entry, {
        label: "Use AWS Bedrock",
        children: Hv(eM, {
          checked: s.useBedrock ?? !1,
          onCheckedChange: u => u ? a(!0) : l({
            useBedrock: !1
          })
        })
      }), Hv(to.Entry, {
        disabled: s.useBedrock,
        label: "Access Key ID",
        layout: "row",
        children: Hv(Zme, {
          ariaLabel: "AWS Bedrock access key ID",
          onCommit: u => l({
            accessKey: u
          }),
          persistedValue: s.accessKey ?? "",
          placeholder: "AWS Access Key ID",
          type: "password"
        })
      }), Hv(to.Entry, {
        disabled: s.useBedrock,
        label: "Secret Access Key",
        layout: "row",
        children: Hv(Zme, {
          ariaLabel: "AWS Bedrock secret access key",
          onCommit: u => l({
            secretKey: u
          }),
          persistedValue: s.secretKey ?? "",
          placeholder: "AWS Secret Access Key",
          type: "password"
        })
      }), Hv(to.Entry, {
        disabled: s.useBedrock,
        label: "Region",
        layout: "row",
        children: Hv(Zme, {
          ariaLabel: "AWS Bedrock region",
          onCommit: u => l({
            region: u
          }),
          persistedValue: s.region ?? "",
          placeholder: "e.g. us-east-1"
        })
      }), Hv(to.Entry, {
        disabled: s.useBedrock,
        label: "Test Model",
        layout: "row",
        children: Hv(Zme, {
          ariaLabel: "AWS Bedrock test model",
          onCommit: u => l({
            testModel: u
          }),
          persistedValue: s.testModel ?? X6m,
          placeholder: "e.g. anthropic.claude-3-sonnet-20240229-v1:0"
        })
      })]
    }), Hv(_Rr, {
      apiName: "AWS Bedrock",
      isOpen: o,
      onClose: () => a(!1),
      onConfirm: () => {
        l({
          useBedrock: !0
        }), a(!1);
      }
    })]
  });
}
function X9k(e) {
  const t = ron(10),
    n = qi(Xs),
    i = qi(m1),
    r = qi(Co),
    s = PL(r, Z9k),
    o = Y6m(n);
  if (!Dc.localMode) return null;
  const a = s ?? "Not configured";
  let c;
  t[0] !== a ? (c = Hv(to.Entry, {
    description: "OpenAI-compatible API base URL for the local agent.",
    label: "Base URL",
    layout: "row",
    children: Hv("span", {
      className: "glass-fifm61",
      children: a
    })
  }), t[0] = a, t[1] = c) : c = t[1];
  const l = o?.trim() ? "Configured" : "Not configured";
  let u;
  t[2] !== l ? (u = Hv(to.Entry, {
    description: "API key used for requests to your gateway.",
    label: "API Key",
    layout: "row",
    children: Hv("span", {
      className: "glass-fifm61",
      children: l
    })
  }), t[2] = l, t[3] = u) : u = t[3];
  let h;
  t[4] !== i ? (h = Hv(to.Entry, {
    label: "Configuration",
    children: Hv(Sr, {
      onClick: () => i.showLocalAgentConfigurationModal(),
      size: "sm",
      variant: "secondary",
      children: "Configure gateway"
    })
  }), t[4] = i, t[5] = h) : h = t[5];
  let p;
  return t[6] !== c || t[7] !== u || t[8] !== h ? (p = Hv(Vv, {
    description: M2o,
    title: "Gateway",
    children: XQ(to.Root, {
      accessibleLabel: "Gateway",
      children: [c, u, h]
    })
  }), t[6] = c, t[7] = u, t[8] = h, t[9] = p) : p = t[9], p;
}
function Z9k(e) {
  return e.openAIBaseUrl?.trim();
}
function Q9k(e) {
  const t = ron(13),
    {
      settingsWorkspace: n
    } = e;
  let i;
  t[0] !== n ? (i = Dc.localMode ? null : Hv(G9k, {
    settingsWorkspace: n
  }), t[0] = n, t[1] = i) : i = t[1];
  let r, s, o, a;
  t[2] !== n ? (r = Hv(q9k, {
    settingsWorkspace: n
  }), s = Hv(z9k, {
    settingsWorkspace: n
  }), o = Hv(K9k, {
    settingsWorkspace: n
  }), a = Hv(Y9k, {
    settingsWorkspace: n
  }), t[2] = n, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (r = t[3], s = t[4], o = t[5], a = t[6]);
  let c;
  return t[7] !== i || t[8] !== r || t[9] !== s || t[10] !== o || t[11] !== a ? (c = XQ(oon, {
    children: [i, r, s, o, a]
  }), t[7] = i, t[8] = r, t[9] = s, t[10] = o, t[11] = a, t[12] = c) : c = t[12], c;
}
Ec(), Xn(), tr();
import { jsx as aon, jsxs as dNa, Fragment as J9k } from "./react-runtime/react/esm-jsx-runtime-production.js";
var e6k = {
  disclosureIcon: {
    k1xSpc: "glass-1lliihq",
    keoZOQ: "glass-dj266r",
    km5ZXQ: "glass-l010v5",
    k1K539: "glass-at24cr",
    koQZXg: "glass-1iog12x",
    kMwMTN: "glass-19aaqeu",
    $$css: !0
  }
};
async function Q6m(e, t) {
  try {
    const n = await e.adminSettingsService.getLatest();
    if (t?.()) return;
    (n.byokDisabled ?? !1) && u9k({
      aiSettingsService: e.aiSettingsService,
      loggerService: e.loggerService,
      reactiveStorageService: e.reactiveStorageService
    });
  } catch (n) {
    t?.() || e.logService.warn("[models-settings] Failed to refresh admin settings", n);
  }
}
function t6k(e) {
  const t = z5k(72),
    {
      settingsWorkspace: n
    } = e,
    i = qi(kw),
    r = Ou(n, ju),
    s = Ou(n, oP),
    o = Ou(n, Yo),
    a = Ou(n, c1),
    c = Ou(n, Gn),
    l = Ou(n, Jy),
    u = Ou(n, pi),
    h = qi(m0),
    p = qi(Co);
  let g;
  t[0] !== s ? (g = de => (s.addAvailableModelsListener(de), () => s.removeAvailableModelsListener(de)), t[0] = s, t[1] = g) : g = t[1];
  const f = g;
  let v;
  t[2] !== s ? (v = () => s.getAvailableModelsReactive(), t[2] = s, t[3] = v) : v = t[3];
  const b = Hen(f, v);
  let y;
  t[4] !== b ? (y = new Set(b), t[4] = b, t[5] = y) : y = t[5];
  const w = y;
  let E;
  t[6] !== s ? (E = () => s.getAllPotentialModelsReactiveWithStatus().filter($6m), t[6] = s, t[7] = E) : E = t[7];
  const x = Hen(f, E),
    A = PL(p, o6k);
  let M;
  t[8] !== i ? (M = de => {
    const pe = i.onDidChange(de);
    return () => pe.dispose();
  }, t[8] = i, t[9] = M) : M = t[9];
  const D = M;
  let L, O;
  t[10] !== i ? (L = () => i.getCached(), O = () => i.getCached(), t[10] = i, t[11] = L, t[12] = O) : (L = t[11], O = t[12]);
  const F = X5k(D, L, O),
    H = F.byokDisabled ?? !1;
  let B, G;
  t[13] !== i || t[14] !== s || t[15] !== c || t[16] !== a || t[17] !== p ? (G = () => {
    let de = !1;
    return Q6m({
      adminSettingsService: i,
      aiSettingsService: s,
      loggerService: a,
      logService: c,
      reactiveStorageService: p
    }, () => de), () => {
      de = !0;
    };
  }, B = [i, s, a, c, p], t[13] = i, t[14] = s, t[15] = c, t[16] = a, t[17] = p, t[18] = B, t[19] = G) : (B = t[18], G = t[19]), K5k(G, B);
  let j;
  if (t[20] !== F || t[21] !== x || t[22] !== l || t[23] !== A) {
    const de = l.getAvailableDefaultModels(),
      pe = new Map(de.map(s6k)),
      fe = new Set(de.filter(r6k).map(i6k));
    let me;
    t[25] !== A ? (me = new Set(A), t[25] = A, t[26] = me) : me = t[26];
    const Ce = me,
      ye = l.getMaxMode("composer"),
      ke = Re => {
        const Ne = pe.get(Re.name);
        if (Ne !== void 0) {
          const qe = r9k(Ne);
          if (qe !== void 0) return qe;
        }
        const Ke = Ne?.clientDisplayName ?? Re.clientDisplayName ?? Re.name;
        return l.doesModelSupportThinking(Re.name) && Ke.endsWith("-thinking") ? Ke.slice(0, -9) : Ke;
      };
    j = x.map(Re => {
      const Ne = pe.get(Re.name),
        Ke = Ne !== void 0 ? UCt(Ne, qe => Lfo(F, qe)) : Lfo(F, Re.clientDisplayName ?? Re.name);
      return {
        model: Re,
        isBlockedByAdmin: Ke,
        isMaxOnly: Ne === void 0 ? !1 : !QZf(Ne, !1),
        canRemove: !fe.has(Re.name) || Ce.has(Re.name),
        displayModelName: ke(Re),
        tooltipMarkdown: bK_(Re, ye)
      };
    }), t[20] = F, t[21] = x, t[22] = l, t[23] = A, t[24] = j;
  } else j = t[24];
  const q = j,
    [z, Y] = Y5k(!1);
  let Z;
  t[27] !== n ? (Z = aon(I9k, {
    settingsWorkspace: n
  }), t[27] = n, t[28] = Z) : Z = t[28];
  let X;
  t[29] !== r || t[30] !== s ? (X = de => {
    s.addUserAddedModel(de), s.enableModel(de), r.refreshDefaultModels();
  }, t[29] = r, t[30] = s, t[31] = X) : X = t[31];
  let K;
  t[32] !== s || t[33] !== u ? (K = de => {
    const pe = de.model.name,
      fe = de.model.serverModelName ?? de.model.clientDisplayName ?? pe,
      me = de.model.clientDisplayName !== fe && de.model.clientDisplayName !== void 0 ? ` as "${de.model.clientDisplayName}"` : "";
    u.info(`The model "${fe}" is already available${me}.`), s.enableModel(pe);
  }, t[32] = s, t[33] = u, t[34] = K) : K = t[34];
  let Q;
  t[35] !== i || t[36] !== r || t[37] !== s || t[38] !== c || t[39] !== a || t[40] !== p ? (Q = async () => {
    await r.refreshDefaultModels(), await Q6m({
      adminSettingsService: i,
      aiSettingsService: s,
      loggerService: a,
      logService: c,
      reactiveStorageService: p
    });
  }, t[35] = i, t[36] = r, t[37] = s, t[38] = c, t[39] = a, t[40] = p, t[41] = Q) : Q = t[41];
  let te;
  t[42] !== c ? (te = de => {
    c.warn("[models-settings] Failed to refresh models", de);
  }, t[42] = c, t[43] = te) : te = t[43];
  let ee;
  t[44] !== r || t[45] !== s || t[46] !== h ? (ee = async de => (await h.openDialog({
    primaryButton: {
      id: "remove-model",
      label: "Remove"
    },
    cancelButton: {
      id: "cancel-remove-model",
      label: "Cancel"
    },
    title: "Remove model",
    message: `Are you sure you want to remove the model "${de.model.clientDisplayName ?? de.model.name}"? You can add it back later.`
  })) !== "remove-model" ? !1 : (s.removeUserAddedModel(de.model.name), r.refreshDefaultModels(), !0), t[44] = r, t[45] = s, t[46] = h, t[47] = ee) : ee = t[47];
  let ne;
  t[48] !== s || t[49] !== o || t[50] !== u ? (ne = (de, pe) => {
    if (de.isBlockedByAdmin) {
      u.info("This model is blocked by your administrator and cannot be enabled.");
      return;
    }
    pe ? s.enableModel(de.model.name) : s.disableModel(de.model.name), o.trackEvent("ide_settings.model_toggle_changed", {
      modelId: de.model.name,
      enabled: pe
    });
  }, t[48] = s, t[49] = o, t[50] = u, t[51] = ne) : ne = t[51];
  let oe;
  t[52] !== w || t[53] !== q || t[54] !== X || t[55] !== K || t[56] !== Q || t[57] !== te || t[58] !== ee || t[59] !== ne ? (oe = aon(h9k, {
    enabledModelIds: w,
    onAddCustomModel: X,
    onDuplicateModel: K,
    onRefresh: Q,
    onRefreshError: te,
    onRemove: ee,
    onToggle: ne,
    rows: q
  }), t[52] = w, t[53] = q, t[54] = X, t[55] = K, t[56] = Q, t[57] = te, t[58] = ee, t[59] = ne, t[60] = oe) : oe = t[60];
  let ce;
  t[61] !== n ? (ce = aon(X9k, {
    settingsWorkspace: n
  }), t[61] = n, t[62] = ce) : ce = t[62];
  let le;
  t[63] !== H || t[64] !== n || t[65] !== z ? (le = H ? null : dNa(J9k, {
    children: [dNa("button", {
      className: "glass-78zum5 glass-6s0dn4 glass-h8yej3 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-19aaqeu glass-1ypdohk glass-jb2p0i glass-fifm61 glass-ggjnk3",
      "aria-expanded": z,
      onClick: () => Y(n6k),
      type: "button",
      children: [aon(ki, {
        "aria-hidden": !0,
        color: "secondary",
        name: z ? "chevron-down" : "chevron-right",
        rootStyle: e6k.disclosureIcon,
        size: "sm"
      }), aon("span", {
        className: "glass-1lliihq glass-19aaqeu glass-1l97dnv",
        children: "API Keys"
      })]
    }), z ? aon(Q9k, {
      settingsWorkspace: n
    }) : null]
  }), t[63] = H, t[64] = n, t[65] = z, t[66] = le) : le = t[66];
  let ue;
  return t[67] !== Z || t[68] !== oe || t[69] !== ce || t[70] !== le ? (ue = dNa(Cce, {
    description: "Choose which models appear in the model picker",
    title: "Models",
    children: [Z, oe, ce, le]
  }), t[67] = Z, t[68] = oe, t[69] = ce, t[70] = le, t[71] = ue) : ue = t[71], ue;
}
function n6k(e) {
  return !e;
}
function i6k(e) {
  return e.name;
}
function r6k(e) {
  return !e.isLongContextOnly;
}
function s6k(e) {
  return [e.name, e];
}
function o6k(e) {
  return [...(e.aiSettings.userAddedModels ?? [])];
}
I(), Sc(), mi(), mg(), qp();
import { c as hNa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as a6k, useState as bRr } from "./react-runtime/react/esm-index-production.js";
ZYt(), wo(), vR(), j$e(), I(), mi();
import { c as J6m } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as c6k, useRef as l6k } from "./react-runtime/react/esm-index-production.js";
I();
var e4m = Date.parse("2025-11-20T08:00:00Z");
function t4m(e, t) {
  return e instanceof Error && e.message.length > 0 ? e.message : t;
}
function con(e) {
  const t = e / 100,
    n = Math.abs(e % 100) > .001;
  return new Intl.NumberFormat(void 0, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: n ? 2 : 0,
    maximumFractionDigits: 2
  }).format(t);
}
var u6k = 1e5;
function d6k(e) {
  return Math.abs(e) < u6k ? con(e) : new Intl.NumberFormat(void 0, {
    style: "currency",
    currency: "USD",
    notation: "compact",
    minimumFractionDigits: 0,
    maximumFractionDigits: 1
  }).format(e / 100);
}
function lon(e, t) {
  const n = new Date(e),
    i = n.getUTCDate();
  n.setUTCDate(1), n.setUTCMonth(n.getUTCMonth() + t);
  const r = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth() + 1, 0)).getUTCDate();
  return n.setUTCDate(Math.min(i, r)), n.getTime();
}
function n4m(e) {
  const {
      dailySpend: t,
      periodStartMs: n,
      periodEndMs: i,
      maxPointCount: r
    } = e,
    s = new Map();
  for (const p of t) {
    const g = new Date(Number(p.day ?? 0)).toISOString().split("T")[0];
    s.set(g, (s.get(g) ?? 0) + (p.spendCents ?? 0));
  }
  const o = [],
    a = new Date(n),
    c = new Date(i);
  for (; a < c;) o.push(a.toISOString().split("T")[0]), a.setUTCDate(a.getUTCDate() + 1);
  const l = new Date(e.nowMs ?? Date.now()).toISOString().split("T")[0],
    u = r !== void 0 ? o.slice(0, r) : o.filter(p => p <= l);
  let h = 0;
  return u.map(p => {
    h += s.get(p) ?? 0;
    const g = new Date(p);
    return {
      dayKey: p,
      label: g.toLocaleDateString(void 0, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }),
      totalValue: h,
      isToday: r === void 0 && p === l
    };
  });
}
function i4m(e) {
  const {
    points: t,
    xForIndex: n,
    yForValue: i
  } = e;
  return t.map((r, s) => `${s === 0 ? "M" : "L"} ${n(s)} ${i(r.totalValue)}`).join(" ");
}
function h6k(e) {
  if (e <= 0) return 1;
  const t = e / 4,
    n = 10 ** Math.floor(Math.log10(t)),
    i = t / n;
  return i <= 1 ? n : i <= 2 ? 2 * n : i <= 5 ? 5 * n : 10 * n;
}
var p6k = .5;
function m6k(e) {
  const t = Math.max(e.seriesMaxValue, 0),
    n = r4m(t),
    i = e.spendingLimitCents;
  return i === void 0 || i <= 0 ? {
    ...n,
    showsSpendLimit: !1
  } : i <= n.maxValue ? {
    ...n,
    showsSpendLimit: !0
  } : t >= i * p6k ? {
    ...r4m(i),
    showsSpendLimit: !0
  } : {
    ...n,
    showsSpendLimit: !1
  };
}
function r4m(e) {
  const t = h6k(e);
  return {
    tickStep: t,
    maxValue: Math.max(t, Math.ceil(e / t) * t)
  };
}
ea(), sE(), I();
import { c as g6k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as s4m, useState as FJn } from "./react-runtime/react/esm-index-production.js";
import { jsx as XI, jsxs as T7, Fragment as f6k } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yRr = "var(--cursor-text-accent)",
  SRr = "var(--cursor-text-tertiary)",
  kRr = "var(--cursor-orange)",
  pNa = 760,
  uDt = 280,
  pK = {
    top: 18,
    right: 28,
    bottom: 44
  },
  v6k = 56,
  o4m = 8;