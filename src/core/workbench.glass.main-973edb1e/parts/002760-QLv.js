function QLv(t) {
  const e = W6n(52),
    {
      apiName: n,
      description: i,
      dismissedWarning: r,
      models: s,
      settingsWorkspace: o,
      savedKey: a,
      storageKey: l,
      storeKey: c
    } = t,
    u = ji(o, LE),
    d = Qe(ia);
  let h;
  e[0] !== l ? (h = X => X[l] ?? !1, e[0] = l, e[1] = h) : h = e[1];
  const p = t6(d, h),
    f = $M(() => r) ?? r.get(),
    [g, _] = BDs(!1),
    b = XLv(p);
  let y, S;
  e[2] !== u || e[3] !== p || e[4] !== s ? (y = () => {
    if (b.current !== p) {
      b.current = p;
      for (const X of s) p ? u.enableModel(X) : u.removeModel(X);
    }
  }, S = [u, p, s], e[2] = u, e[3] = p, e[4] = s, e[5] = y, e[6] = S) : (y = e[5], S = e[6]), YLv(y, S);
  let k;
  e[7] !== r || e[8] !== d || e[9] !== l ? (k = X => {
    d.setApplicationUserPersistentStorage(l, X), X && r.set(!1, void 0);
  }, e[7] = r, e[8] = d, e[9] = l, e[10] = k) : k = e[10];
  const w = k;
  let T;
  e[11] !== w ? (T = () => {
    w(!0), _(!1);
  }, e[11] = w, e[12] = T) : T = e[12];
  const I = T;
  let A;
  e[13] !== r ? (A = () => r.set(!0, void 0), e[13] = r, e[14] = A) : A = e[14];
  let P;
  e[15] !== w ? (P = () => w(!1), e[15] = w, e[16] = P) : P = e[16];
  let M;
  e[17] !== n || e[18] !== f || e[19] !== p || e[20] !== A || e[21] !== P ? (M = Ay(vjw, {
    apiName: n,
    dismissed: f,
    onDismiss: A,
    onTurnOff: P,
    useProviderKey: p
  }), e[17] = n, e[18] = f, e[19] = p, e[20] = A, e[21] = P, e[22] = M) : M = e[22];
  let N;
  e[23] !== i || e[24] !== M ? (N = Sce(G6n, {
    children: [M, i]
  }), e[23] = i, e[24] = M, e[25] = N) : N = e[25];
  const O = `${n} API Key`,
    U = `${n} API Key`,
    j = `${n} API key`;
  let $;
  e[26] !== c || e[27] !== w ? ($ = X => {
    c(X), X.length === 0 && w(!1);
  }, e[26] = c, e[27] = w, e[28] = $) : $ = e[28];
  const H = a ?? "";
  let W;
  e[29] !== j || e[30] !== $ || e[31] !== H ? (W = Ay(Ys.Entry, {
    label: "API Key",
    layout: "row",
    children: Ay(Yye, {
      ariaLabel: j,
      onCommit: $,
      persistedValue: H,
      placeholder: "Enter API key",
      type: "password"
    })
  }), e[29] = j, e[30] = $, e[31] = H, e[32] = W) : W = e[32];
  let z;
  e[33] !== n || e[34] !== p || e[35] !== a?.length || e[36] !== w ? (z = a?.length ? Ay(Ys.Entry, {
    description: "Secret saved",
    label: `Use ${n} API Key`,
    children: Ay(GA, {
      checked: p,
      onCheckedChange: X => X ? _(!0) : w(!1)
    })
  }) : null, e[33] = n, e[34] = p, e[35] = a?.length, e[36] = w, e[37] = z) : z = e[37];
  let K;
  e[38] !== U || e[39] !== W || e[40] !== z ? (K = Sce(Ys.Root, {
    accessibleLabel: U,
    children: [W, z]
  }), e[38] = U, e[39] = W, e[40] = z, e[41] = K) : K = e[41];
  let G;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (G = () => _(!1), e[42] = G) : G = e[42];
  let Y;
  e[43] !== n || e[44] !== I || e[45] !== g ? (Y = Ay(FDs, {
    apiName: n,
    isOpen: g,
    onClose: G,
    onConfirm: I
  }), e[43] = n, e[44] = I, e[45] = g, e[46] = Y) : Y = e[46];
  let Q;
  return e[47] !== O || e[48] !== K || e[49] !== Y || e[50] !== N ? (Q = Sce(Cg, {
    description: N,
    title: O,
    children: [K, Y]
  }), e[47] = O, e[48] = K, e[49] = Y, e[50] = N, e[51] = Q) : Q = e[51], Q;
}
function Cjw(t) {
  const e = W6n(10),
    {
      settingsWorkspace: n
    } = t,
    i = ji(n, LE),
    r = Qe(ts),
    s = ji(n, oc),
    o = _jw(r);
  let a;
  e[0] !== s ? (a = Sce(G6n, {
    children: ["You can put in", " ", Ay(Drc, {
      onClick: () => {
        s.open("https://console.anthropic.com/settings/keys");
      },
      children: "your Anthropic key"
    }), " ", 'to use Claude at cost. When enabled, this key will be used for all models beginning with "claude-".']
  }), e[0] = s, e[1] = a) : a = e[1];
  let l;
  e[2] !== r ? (l = u => r.storeClaudeKey(u), e[2] = r, e[3] = l) : l = e[3];
  let c;
  return e[4] !== i.settingsDismissedClaudeKeyWarning || e[5] !== o || e[6] !== n || e[7] !== a || e[8] !== l ? (c = Ay(QLv, {
    apiName: "Anthropic",
    description: a,
    dismissedWarning: i.settingsDismissedClaudeKeyWarning,
    models: AJa,
    settingsWorkspace: n,
    savedKey: o,
    storageKey: "useClaudeKey",
    storeKey: l
  }), e[4] = i.settingsDismissedClaudeKeyWarning, e[5] = o, e[6] = n, e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
function Tjw(t) {
  const e = W6n(10),
    {
      settingsWorkspace: n
    } = t,
    i = ji(n, LE),
    r = Qe(ts),
    s = ji(n, oc),
    o = bjw(r);
  let a;
  e[0] !== s ? (a = Sce(G6n, {
    children: ["You can put in", " ", Ay(Drc, {
      onClick: () => {
        s.open("https://aistudio.google.com/app/apikey");
      },
      children: "your Google AI Studio key"
    }), " ", "to use Google models at-cost."]
  }), e[0] = s, e[1] = a) : a = e[1];
  let l;
  e[2] !== r ? (l = u => r.storeGoogleKey(u), e[2] = r, e[3] = l) : l = e[3];
  let c;
  return e[4] !== i.settingsDismissedGoogleKeyWarning || e[5] !== o || e[6] !== n || e[7] !== a || e[8] !== l ? (c = Ay(QLv, {
    apiName: "Google",
    description: a,
    dismissedWarning: i.settingsDismissedGoogleKeyWarning,
    models: RJa,
    settingsWorkspace: n,
    savedKey: o,
    storageKey: "useGoogleKey",
    storeKey: l
  }), e[4] = i.settingsDismissedGoogleKeyWarning, e[5] = o, e[6] = n, e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
function Ejw({
  settingsWorkspace: t
}) {
  const e = Qe(ia),
    i = t6(e, a => a.azureState === void 0 ? void 0 : {
      ...a.azureState
    }) ?? ZLv,
    [r, s] = BDs(!1),
    o = KLv(a => {
      e.setApplicationUserPersistentStorage("azureState", {
        ...i,
        ...a
      });
    }, [e, i]);
  return Sce(Cg, {
    description: "Configure Azure OpenAI to use OpenAI models through your Azure account.",
    title: "Azure OpenAI",
    children: [Sce(Ys.Root, {
      accessibleLabel: "Azure OpenAI",
      children: [Ay(Ys.Entry, {
        label: "Use Azure OpenAI",
        children: Ay(GA, {
          checked: i.useAzure,
          onCheckedChange: a => a ? s(!0) : o({
            useAzure: !1
          })
        })
      }), Ay(Ys.Entry, {
        disabled: i.useAzure,
        label: "Base URL",
        layout: "row",
        children: Ay(Yye, {
          ariaLabel: "Azure OpenAI base URL",
          onCommit: a => o({
            baseUrl: a
          }),
          persistedValue: i.baseUrl ?? "",
          placeholder: "e.g. my-resource.openai.azure.com"
        })
      }), Ay(Ys.Entry, {
        disabled: i.useAzure,
        label: "Deployment Name",
        layout: "row",
        children: Ay(Yye, {
          ariaLabel: "Azure OpenAI deployment name",
          onCommit: a => o({
            deployment: a
          }),
          persistedValue: i.deployment ?? "",
          placeholder: "e.g. gpt-35-turbo"
        })
      }), Ay(Ys.Entry, {
        disabled: i.useAzure,
        label: "API Key",
        layout: "row",
        children: Ay(Yye, {
          ariaLabel: "Azure OpenAI API key",
          onCommit: a => o({
            apiKey: a
          }),
          persistedValue: i.apiKey ?? "",
          placeholder: "Enter API key",
          type: "password"
        })
      })]
    }), Ay(FDs, {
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
function Ijw({
  settingsWorkspace: t
}) {
  const e = ji(t, LE),
    n = Qe(ia),
    i = t6(n, u => u.bedrockState === void 0 ? void 0 : {
      ...u.bedrockState
    }),
    r = t6(n, u => u.hasBedrockIamRole === !0),
    s = i ?? JLv,
    [o, a] = BDs(!1),
    l = XLv({
      region: s.region ?? "",
      useBedrock: s.useBedrock === !0
    }),
    c = KLv(u => {
      n.setApplicationUserPersistentStorage("bedrockState", {
        ...s,
        ...u
      });
    }, [n, s]);
  return YLv(() => {
    const u = {
        region: s.region ?? "",
        useBedrock: s.useBedrock === !0
      },
      d = l.current;
    if (!(d.region === u.region && d.useBedrock === u.useBedrock) && (l.current = u, !(!d.useBedrock && !u.useBedrock))) for (const h of PJa) {
      const p = Trc(h, d.region),
        f = Trc(h, u.region);
      if (!u.useBedrock) {
        e.removeModel(h), e.removeUserAddedModel(p);
        continue;
      }
      if (d.useBedrock && p !== f) {
        const g = e.isModelDisabled(p);
        e.removeUserAddedModel(p), e.addUserAddedModel(f), g ? e.disableModel(f) : e.enableModel(f);
        continue;
      }
      e.addUserAddedModel(f), e.enableModel(f);
    }
  }, [e, s.region, s.useBedrock]), r ? Ay(Cg, {
    description: "Your team has configured AWS Bedrock access. You can use your teams Bedrock instance without any additional configuration.",
    title: "AWS Bedrock",
    children: Sce(Ys.Root, {
      accessibleLabel: "AWS Bedrock team configuration",
      children: [Ay(Ys.Entry, {
        label: "Use Team AWS Bedrock",
        children: Ay(GA, {
          checked: s.useBedrock ?? !1,
          onCheckedChange: u => c({
            useBedrock: u
          })
        })
      }), Ay(Ys.Entry, {
        description: "AWS region used by your team's Bedrock configuration.",
        label: "Region",
        layout: "row",
        children: Ay(Yye, {
          ariaLabel: "AWS Bedrock region",
          onCommit: u => c({
            region: u
          }),
          persistedValue: s.region ?? "",
          placeholder: "e.g. us-east-1"
        })
      })]
    })
  }) : Sce(Cg, {
    description: Sce(G6n, {
      children: ["Configure AWS Bedrock to use Anthropic Claude models through your AWS account.", Ay("br", {}), "Cursor Enterprise teams can configure IAM roles to access Bedrock without any Access Keys."]
    }),
    title: "AWS Bedrock",
    children: [Sce(Ys.Root, {
      accessibleLabel: "AWS Bedrock",
      children: [Ay(Ys.Entry, {
        label: "Use AWS Bedrock",
        children: Ay(GA, {
          checked: s.useBedrock ?? !1,
          onCheckedChange: u => u ? a(!0) : c({
            useBedrock: !1
          })
        })
      }), Ay(Ys.Entry, {
        disabled: s.useBedrock,
        label: "Access Key ID",
        layout: "row",
        children: Ay(Yye, {
          ariaLabel: "AWS Bedrock access key ID",
          onCommit: u => c({
            accessKey: u
          }),
          persistedValue: s.accessKey ?? "",
          placeholder: "AWS Access Key ID",
          type: "password"
        })
      }), Ay(Ys.Entry, {
        disabled: s.useBedrock,
        label: "Secret Access Key",
        layout: "row",
        children: Ay(Yye, {
          ariaLabel: "AWS Bedrock secret access key",
          onCommit: u => c({
            secretKey: u
          }),
          persistedValue: s.secretKey ?? "",
          placeholder: "AWS Secret Access Key",
          type: "password"
        })
      }), Ay(Ys.Entry, {
        disabled: s.useBedrock,
        label: "Region",
        layout: "row",
        children: Ay(Yye, {
          ariaLabel: "AWS Bedrock region",
          onCommit: u => c({
            region: u
          }),
          persistedValue: s.region ?? "",
          placeholder: "e.g. us-east-1"
        })
      }), Ay(Ys.Entry, {
        disabled: s.useBedrock,
        label: "Test Model",
        layout: "row",
        children: Ay(Yye, {
          ariaLabel: "AWS Bedrock test model",
          onCommit: u => c({
            testModel: u
          }),
          persistedValue: s.testModel ?? Nrc,
          placeholder: "e.g. anthropic.claude-3-sonnet-20240229-v1:0"
        })
      })]
    }), Ay(FDs, {
      apiName: "AWS Bedrock",
      isOpen: o,
      onClose: () => a(!1),
      onConfirm: () => {
        c({
          useBedrock: !0
        }), a(!1);
      }
    })]
  });
}
function xjw(t) {
  const e = W6n(10),
    n = Qe(ts),
    i = Qe(Y_),
    r = Qe(ia),
    s = t6(r, Ajw),
    o = zLv(n);
  if (!Rl.localMode) return null;
  const a = s ?? "Not configured";
  let l;
  e[0] !== a ? (l = Ay(Ys.Entry, {
    description: "OpenAI-compatible API base URL for the local agent.",
    label: "Base URL",
    layout: "row",
    children: Ay("span", {
      className: "glass-fifm61",
      children: a
    })
  }), e[0] = a, e[1] = l) : l = e[1];
  const c = o?.trim() ? "Configured" : "Not configured";
  let u;
  e[2] !== c ? (u = Ay(Ys.Entry, {
    description: "API key used for requests to your gateway.",
    label: "API Key",
    layout: "row",
    children: Ay("span", {
      className: "glass-fifm61",
      children: c
    })
  }), e[2] = c, e[3] = u) : u = e[3];
  let d;
  e[4] !== i ? (d = Ay(Ys.Entry, {
    label: "Configuration",
    children: Ay(Fn, {
      onClick: () => i.showLocalAgentConfigurationModal(),
      size: "sm",
      variant: "secondary",
      children: "Configure gateway"
    })
  }), e[4] = i, e[5] = d) : d = e[5];
  let h;
  return e[6] !== l || e[7] !== u || e[8] !== d ? (h = Ay(Cg, {
    description: Jps,
    title: "Gateway",
    children: Sce(Ys.Root, {
      accessibleLabel: "Gateway",
      children: [l, u, d]
    })
  }), e[6] = l, e[7] = u, e[8] = d, e[9] = h) : h = e[9], h;
}
function Ajw(t) {
  return t.openAIBaseUrl?.trim();
}
function Rjw(t) {
  const e = W6n(13),
    {
      settingsWorkspace: n
    } = t;
  let i;
  e[0] !== n ? (i = Rl.localMode ? null : Ay(Sjw, {
    settingsWorkspace: n
  }), e[0] = n, e[1] = i) : i = e[1];
  let r, s, o, a;
  e[2] !== n ? (r = Ay(Cjw, {
    settingsWorkspace: n
  }), s = Ay(Tjw, {
    settingsWorkspace: n
  }), o = Ay(Ejw, {
    settingsWorkspace: n
  }), a = Ay(Ijw, {
    settingsWorkspace: n
  }), e[2] = n, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (r = e[3], s = e[4], o = e[5], a = e[6]);
  let l;
  return e[7] !== i || e[8] !== r || e[9] !== s || e[10] !== o || e[11] !== a ? (l = Sce(G6n, {
    children: [i, r, s, o, a]
  }), e[7] = i, e[8] = r, e[9] = s, e[10] = o, e[11] = a, e[12] = l) : l = e[12], l;
}
var Nrc,
  ZLv,
  JLv,
  Pjw = L({
    "models-provider-sections.react.js"() {
      "use strict";

      E(), Rt(), ym(), h7(), Ja(), P2i(), NA(), Rs(), Yy(), NDs(), yjw(), kDs(), ZKe(), jDe(), Nc(), kc(), Nrc = "us.anthropic.claude-sonnet-4-20250514-v1:0", ZLv = {
        apiKey: "",
        baseUrl: "",
        deployment: "",
        useAzure: !1
      }, JLv = {
        accessKey: "",
        region: "",
        secretKey: "",
        testModel: Nrc,
        useBedrock: !1
      };
    }
  });
import { c as Mjw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Djw, useState as Njw, useSyncExternalStore as Ljw } from "./react-runtime/react/esm-index-production.js";
import { jsx as q6n, jsxs as Lrc, Fragment as Ojw } from "./react-runtime/react/esm-jsx-runtime-production.js";
async function eOv(t, e) {
  try {
    const n = await t.adminSettingsService.getLatest();
    if (e?.()) return;
    (n.byokDisabled ?? !1) && KUw({
      aiSettingsService: t.aiSettingsService,
      loggerService: t.loggerService,
      reactiveStorageService: t.reactiveStorageService
    });
  } catch (n) {
    e?.() || t.logService.warn("[models-settings] Failed to refresh admin settings", n);
  }
}
function tOv(t) {
  const e = Mjw(72),
    {
      settingsWorkspace: n
    } = t,
    i = Qe(fb),
    r = ji(n, Ql),
    s = ji(n, LE),
    o = ji(n, Zr),
    a = ji(n, gA),
    l = ji(n, Ni),
    c = ji(n, Om),
    u = ji(n, $r),
    d = Qe(r0),
    h = Qe(ia);
  let p;
  e[0] !== s ? (p = oe => (s.addAvailableModelsListener(oe), () => s.removeAvailableModelsListener(oe)), e[0] = s, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] !== s ? (g = () => s.getAvailableModelsReactive(), e[2] = s, e[3] = g) : g = e[3];
  const _ = VO(f, g);
  let b;
  e[4] !== _ ? (b = new Set(_), e[4] = _, e[5] = b) : b = e[5];
  const y = b;
  let S;
  e[6] !== s ? (S = () => s.getAllPotentialModelsReactiveWithStatus().filter(PLv), e[6] = s, e[7] = S) : S = e[7];
  const k = VO(f, S),
    w = t6(h, $jw);
  let T;
  e[8] !== i ? (T = oe => {
    const le = i.onDidChange(oe);
    return () => le.dispose();
  }, e[8] = i, e[9] = T) : T = e[9];
  const I = T;
  let A, P;
  e[10] !== i ? (A = () => i.getCached(), P = () => i.getCached(), e[10] = i, e[11] = A, e[12] = P) : (A = e[11], P = e[12]);
  const M = Ljw(I, A, P),
    N = M.byokDisabled ?? !1;
  let O, U;
  e[13] !== i || e[14] !== s || e[15] !== l || e[16] !== a || e[17] !== h ? (U = () => {
    let oe = !1;
    return eOv({
      adminSettingsService: i,
      aiSettingsService: s,
      loggerService: a,
      logService: l,
      reactiveStorageService: h
    }, () => oe), () => {
      oe = !0;
    };
  }, O = [i, s, a, l, h], e[13] = i, e[14] = s, e[15] = l, e[16] = a, e[17] = h, e[18] = O, e[19] = U) : (O = e[18], U = e[19]), Djw(U, O);
  let j;
  if (e[20] !== M || e[21] !== k || e[22] !== c || e[23] !== w) {
    const oe = c.getAvailableDefaultModels(),
      le = new Map(oe.map(jjw)),
      ce = new Set(oe.filter(Ujw).map(Bjw));
    let ae;
    e[25] !== w ? (ae = new Set(w), e[25] = w, e[26] = ae) : ae = e[26];
    const de = ae,
      ue = c.getMaxMode("composer"),
      pe = me => {
        const fe = le.get(me.name);
        if (fe !== void 0) {
          const ge = HUw(fe);
          if (ge !== void 0) return ge;
        }
        const be = fe?.clientDisplayName ?? me.clientDisplayName ?? me.name;
        return c.doesModelSupportThinking(me.name) && be.endsWith("-thinking") ? be.slice(0, -9) : be;
      };
    j = k.map(me => {
      const fe = le.get(me.name),
        be = fe !== void 0 ? wzt(fe, ge => OJa(M, ge)) : OJa(M, me.clientDisplayName ?? me.name);
      return {
        model: me,
        isBlockedByAdmin: be,
        isMaxOnly: fe === void 0 ? !1 : !Hup(fe, !1),
        canRemove: !ce.has(me.name) || de.has(me.name),
        displayModelName: pe(me),
        tooltipMarkdown: UNg(me, ue)
      };
    }), e[20] = M, e[21] = k, e[22] = c, e[23] = w, e[24] = j;
  } else j = e[24];
  const $ = j,
    [H, W] = Njw(!1);
  let z;
  e[27] !== n ? (z = q6n(ojw, {
    settingsWorkspace: n
  }), e[27] = n, e[28] = z) : z = e[28];
  let K;
  e[29] !== r || e[30] !== s ? (K = oe => {
    s.addUserAddedModel(oe), s.enableModel(oe), r.refreshDefaultModels();
  }, e[29] = r, e[30] = s, e[31] = K) : K = e[31];
  let G;
  e[32] !== s || e[33] !== u ? (G = oe => {
    const le = oe.model.name,
      ce = oe.model.serverModelName ?? oe.model.clientDisplayName ?? le,
      ae = oe.model.clientDisplayName !== ce && oe.model.clientDisplayName !== void 0 ? ` as "${oe.model.clientDisplayName}"` : "";
    u.info(`The model "${ce}" is already available${ae}.`), s.enableModel(le);
  }, e[32] = s, e[33] = u, e[34] = G) : G = e[34];
  let Y;
  e[35] !== i || e[36] !== r || e[37] !== s || e[38] !== l || e[39] !== a || e[40] !== h ? (Y = async () => {
    await r.refreshDefaultModels(), await eOv({
      adminSettingsService: i,
      aiSettingsService: s,
      loggerService: a,
      logService: l,
      reactiveStorageService: h
    });
  }, e[35] = i, e[36] = r, e[37] = s, e[38] = l, e[39] = a, e[40] = h, e[41] = Y) : Y = e[41];
  let Q;
  e[42] !== l ? (Q = oe => {
    l.warn("[models-settings] Failed to refresh models", oe);
  }, e[42] = l, e[43] = Q) : Q = e[43];
  let X;
  e[44] !== r || e[45] !== s || e[46] !== d ? (X = async oe => (await d.openDialog({
    primaryButton: {
      id: "remove-model",
      label: "Remove"
    },
    cancelButton: {
      id: "cancel-remove-model",
      label: "Cancel"
    },
    title: "Remove model",
    message: `Are you sure you want to remove the model "${oe.model.clientDisplayName ?? oe.model.name}"? You can add it back later.`
  })) !== "remove-model" ? !1 : (s.removeUserAddedModel(oe.model.name), r.refreshDefaultModels(), !0), e[44] = r, e[45] = s, e[46] = d, e[47] = X) : X = e[47];
  let ee;
  e[48] !== s || e[49] !== o || e[50] !== u ? (ee = (oe, le) => {
    if (oe.isBlockedByAdmin) {
      u.info("This model is blocked by your administrator and cannot be enabled.");
      return;
    }
    le ? s.enableModel(oe.model.name) : s.disableModel(oe.model.name), o.trackEvent("ide_settings.model_toggle_changed", {
      modelId: oe.model.name,
      enabled: le
    });
  }, e[48] = s, e[49] = o, e[50] = u, e[51] = ee) : ee = e[51];
  let te;
  e[52] !== y || e[53] !== $ || e[54] !== K || e[55] !== G || e[56] !== Y || e[57] !== Q || e[58] !== X || e[59] !== ee ? (te = q6n(XUw, {
    enabledModelIds: y,
    onAddCustomModel: K,
    onDuplicateModel: G,
    onRefresh: Y,
    onRefreshError: Q,
    onRemove: X,
    onToggle: ee,
    rows: $
  }), e[52] = y, e[53] = $, e[54] = K, e[55] = G, e[56] = Y, e[57] = Q, e[58] = X, e[59] = ee, e[60] = te) : te = e[60];
  let ie;
  e[61] !== n ? (ie = q6n(xjw, {
    settingsWorkspace: n
  }), e[61] = n, e[62] = ie) : ie = e[62];
  let re;
  e[63] !== N || e[64] !== n || e[65] !== H ? (re = N ? null : Lrc(Ojw, {
    children: [Lrc("button", {
      className: "glass-78zum5 glass-6s0dn4 glass-h8yej3 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-19aaqeu glass-1ypdohk glass-jb2p0i glass-fifm61 glass-ggjnk3",
      "aria-expanded": H,
      onClick: () => W(Fjw),
      type: "button",
      children: [q6n($t, {
        "aria-hidden": !0,
        color: "secondary",
        name: H ? "chevron-down" : "chevron-right",
        rootStyle: nOv.disclosureIcon,
        size: "sm"
      }), q6n("span", {
        className: "glass-1lliihq glass-19aaqeu glass-1l97dnv",
        children: "API Keys"
      })]
    }), H ? q6n(Rjw, {
      settingsWorkspace: n
    }) : null]
  }), e[63] = N, e[64] = n, e[65] = H, e[66] = re) : re = e[66];
  let se;
  return e[67] !== z || e[68] !== te || e[69] !== ie || e[70] !== re ? (se = Lrc(rK, {
    description: "Choose which models appear in the model picker",
    title: "Models",
    children: [z, te, ie, re]
  }), e[67] = z, e[68] = te, e[69] = ie, e[70] = re, e[71] = se) : se = e[71], se;
}
function Fjw(t) {
  return !t;
}
function Bjw(t) {
  return t.name;
}
function Ujw(t) {
  return !t.isLongContextOnly;
}
function jjw(t) {
  return [t.name, t];
}
function $jw(t) {
  return [...(t.aiSettings.userAddedModels ?? [])];
}
var nOv,
  iOv = L({
    "models-config.react.js"() {
      "use strict";

      E(), Rt(), Ja(), Kle(), OE(), Ss(), jc(), rxn(), Jy(), NA(), MLv(), qf(), ijw(), NDs(), gjw(), Pjw(), qye(), jDe(), Nc(), YG(), Xi(), Gs(), nOv = {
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
    }
  });
function rOv(t, e) {
  return t instanceof Error && t.message.length > 0 ? t.message : e;
}
function z6n(t) {
  const e = t / 100,
    n = Math.abs(t % 100) > .001;
  return new Intl.NumberFormat(void 0, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: n ? 2 : 0,
    maximumFractionDigits: 2
  }).format(e);
}
function Hjw(t) {
  return Math.abs(t) < lOv ? z6n(t) : new Intl.NumberFormat(void 0, {
    style: "currency",
    currency: "USD",
    notation: "compact",
    minimumFractionDigits: 0,
    maximumFractionDigits: 1
  }).format(t / 100);
}
function V6n(t, e) {
  const n = new Date(t),
    i = n.getUTCDate();
  n.setUTCDate(1), n.setUTCMonth(n.getUTCMonth() + e);
  const r = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth() + 1, 0)).getUTCDate();
  return n.setUTCDate(Math.min(i, r)), n.getTime();
}
function sOv(t) {
  const {
      dailySpend: e,
      periodStartMs: n,
      periodEndMs: i,
      maxPointCount: r
    } = t,
    s = new Map();
  for (const h of e) {
    const p = new Date(Number(h.day ?? 0)).toISOString().split("T")[0];
    s.set(p, (s.get(p) ?? 0) + (h.spendCents ?? 0));
  }
  const o = [],
    a = new Date(n),
    l = new Date(i);
  for (; a < l;) o.push(a.toISOString().split("T")[0]), a.setUTCDate(a.getUTCDate() + 1);
  const c = new Date(t.nowMs ?? Date.now()).toISOString().split("T")[0],
    u = r !== void 0 ? o.slice(0, r) : o.filter(h => h <= c);
  let d = 0;
  return u.map(h => {
    d += s.get(h) ?? 0;
    const p = new Date(h);
    return {
      dayKey: h,
      label: p.toLocaleDateString(void 0, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }),
      totalValue: d,
      isToday: r === void 0 && h === c
    };
  });
}
function oOv(t) {
  const {
    points: e,
    xForIndex: n,
    yForValue: i
  } = t;
  return e.map((r, s) => `${s === 0 ? "M" : "L"} ${n(s)} ${i(r.totalValue)}`).join(" ");
}
function Wjw(t) {
  if (t <= 0) return 1;
  const e = t / 4,
    n = 10 ** Math.floor(Math.log10(e)),
    i = e / n;
  return i <= 1 ? n : i <= 2 ? 2 * n : i <= 5 ? 5 * n : 10 * n;
}
function Gjw(t) {
  const e = Math.max(t.seriesMaxValue, 0),
    n = aOv(e),
    i = t.spendingLimitCents;
  return i === void 0 || i <= 0 ? {
    ...n,
    showsSpendLimit: !1
  } : i <= n.maxValue ? {
    ...n,
    showsSpendLimit: !0
  } : e >= i * cOv ? {
    ...aOv(i),
    showsSpendLimit: !0
  } : {
    ...n,
    showsSpendLimit: !1
  };
}
function aOv(t) {
  const e = Wjw(t);
  return {
    tickStep: e,
    maxValue: Math.max(e, Math.ceil(t / e) * e)
  };
}
var Orc,
  lOv,
  cOv,
  Frc = L({
    "enterprisePlanUsageChart.js"() {
      "use strict";

      E(), Orc = Date.parse("2025-11-20T08:00:00Z"), lOv = 1e5, cOv = .5;
    }
  });
import { c as qjw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as uOv, useState as U9i } from "./react-runtime/react/esm-index-production.js";
import { jsx as OP, jsxs as oK, Fragment as zjw } from "./react-runtime/react/esm-jsx-runtime-production.js";