var bRi = new Set(["gitPullRequest", "gitPush", "gitCiCompleted", "gitLabel", "gitIssueComment", "gitPullRequestReviewComment", "gitPullRequestReview", "gitReviewThread", "gitWorkflowRun"]);
function _Wr(r, e) {
  if (!bRi.has(r.kind)) return;
  const a = "repos" in r ? r.repos : [];
  for (const s of a) {
    const l = e?.get(s) ?? wWr(s);
    if (l !== void 0) return l;
  }
}
i(_Wr, "deriveScmProviderHintFromTrigger");
function OYt(r) {
  try {
    const e = new URL(r);
    return e.protocol !== "http:" && e.protocol !== "https:" ? void 0 : (e.hash = "", e.search = "", e.pathname = e.pathname.replace(/\/+$/, ""), e.toString().replace(/\/+$/, "").toLowerCase());
  } catch {
    return;
  }
}
i(OYt, "normalizeHttpRepoUrl");
function D1e(r) {
  return Sfe(r) ?? OYt(r);
}
i(D1e, "repoUrlMatchKey");
function zYt(r, e) {
  const a = D1e(r);
  if (a !== void 0) for (const p of e) {
    const m = p.repos.find(b => D1e(b.htmlUrl) === a);
    if (m !== void 0) return m;
  }
  const s = r.lastIndexOf("/");
  if (s <= 0 || s === r.length - 1) return;
  const l = r.slice(0, s),
    u = r.slice(s + 1);
  if (!(!l || !u)) for (const p of e) {
    const m = p.repos.find(b => b.owner === l && b.name === u);
    if (m !== void 0) return m;
  }
}
i(zYt, "findRepoFromInstallations");
function GFe(r) {
  if (r === void 0 || r.trim() === "") return;
  const e = OYt(r);
  if (e !== void 0) try {
    const u = new URL(e),
      p = u.pathname.replace(/^\/+|\/+$/g, "").split("/"),
      m = p.pop() ?? "",
      b = p.join("/") || u.hostname;
    if (m !== "") return {
      owner: b,
      name: m,
      htmlUrl: e,
      repoNodeId: "",
      installationId: "0",
      archived: !1
    };
  } catch {}
  const a = r.lastIndexOf("/");
  if (a <= 0 || a === r.length - 1) return;
  const s = r.slice(0, a),
    l = r.slice(a + 1);
  if (!(!s || !l)) return {
    owner: s,
    name: l,
    htmlUrl: "",
    repoNodeId: "",
    installationId: "0",
    archived: !1
  };
}
i(GFe, "buildFallbackRepoFromString");
function BYt(r) {
  const e = r.gitContext?.repos[0];
  if (r.gitContext !== void 0 && e !== void 0) return {
    repo: e,
    branch: r.gitContext.branch
  };
}
i(BYt, "getGitConfigFromWorkflow");
function vWr(r) {
  if (r === void 0 || r.trim() === "") return;
  const e = hTt(r);
  if (e !== void 0) return e;
  const a = GFe(r);
  return a !== void 0 && a.owner !== void 0 && a.owner !== "" && a.name !== void 0 && a.name !== "" ? `${a.owner}/${a.name}` : void 0;
}
i(vWr, "repoLabelFromGitConfigString");
function kWr(r, e) {
  const a = D1e(e),
    s = D1e(r.htmlUrl);
  if (a !== void 0 && s !== void 0) return s === a;
  const l = GFe(e);
  return l !== void 0 && r.owner === l.owner && r.name === l.name;
}
i(kWr, "repoMatchesConfigString");
function xWr(r, e) {
  const a = _Wr(r, e);
  return {
    id: crypto.randomUUID(),
    trigger: r,
    source: "loaded",
    ...(a !== void 0 ? {
      scmProviderHint: a
    } : {}),
    ...(r.kind === "unknown" && r.wireCase === "git" ? {
      unknownWireCase: "git"
    } : {})
  };
}
i(xWr, "buildTriggerDraftFormState");
function CWr(r) {
  const e = r0i(17),
    {
      editingAgent: a,
      installations: s,
      currentWorkflowGitRepo: l,
      repoUrlToScmProvider: u,
      formActions: p,
      onCloseRun: m,
      setOptimisticEnabled: b,
      hasPendingPrefill: g,
      reloadNonce: _
    } = r,
    k = g === void 0 ? !1 : g,
    x = _ === void 0 ? 0 : _,
    C = XTe(null),
    E = XTe(x),
    A = XTe(null),
    $ = XTe(!1);
  let I, R;
  e[0] !== l || e[1] !== a || e[2] !== p || e[3] !== k || e[4] !== s || e[5] !== x || e[6] !== u ? (I = i(() => {
    const j = a?.automationId ?? null,
      L = a?.access === "full" ? a.workflow : void 0;
    if (C.current === j && j !== null && E.current === x) {
      if (L) {
        const z = BYt(L);
        if (z !== void 0 && l !== void 0 && kWr(l, z.repo)) {
          const B = zYt(z.repo, s);
          B !== void 0 && B !== l && p.loadFormData({
            workflowGitRepo: B
          });
        }
      }
      return;
    }
    if (C.current = j, E.current = x, a !== null && a.access === "full" && L !== void 0) {
      p.resetForm();
      const z = L.prompts.length > 0 ? L.prompts.map(EWr) : [{
          text: "",
          effortLevel: void 0
        }],
        B = L.triggers.map(X => xWr(X, u)),
        F = L.actions.map(SWr),
        q = BYt(L),
        H = q !== void 0 ? zYt(q.repo, s) : void 0,
        Z = GFe(q?.repo),
        V = nWr(PFe(L.agentOptions?.privateWorkerLabels !== void 0 ? {
          labels: [...L.agentOptions.privateWorkerLabels]
        } : void 0), {
          workflowRepoLabel: vWr(q?.repo),
          hasEnvironment: L.agentOptions?.environmentPublicId !== void 0 && L.agentOptions.environmentPublicId.trim() !== ""
        }),
        K = MY(V);
      p.loadFormData({
        name: a.name || "",
        description: a.description || "",
        prompts: z,
        selectedModel: L.model ?? "",
        selectedModelSelection: L.modelSelection,
        triggers: B,
        workflowActions: F,
        workflowGitRepo: K ? void 0 : H ?? Z,
        workflowGitBranch: K ? "" : q?.branch ?? "",
        selectedWorkflowEnvironmentId: K ? void 0 : L.agentOptions?.environmentPublicId !== void 0 && L.agentOptions.environmentPublicId.trim() !== "" ? L.agentOptions.environmentPublicId : void 0,
        automationScope: a.scope,
        agentOptionsSkipInstall: L.agentOptions?.skipInstall === !0,
        privateWorker: V,
        memoryEnabled: L.memoryEnabled === !0,
        disabledDefaultTools: [...(L.disabledDefaultTools ?? [])]
      });
    } else !$.current && !k && p.resetForm(), $.current = !0;
  }, "t3"), R = [a, s, l, u, p, k, x], e[0] = l, e[1] = a, e[2] = p, e[3] = k, e[4] = s, e[5] = x, e[6] = u, e[7] = I, e[8] = R) : (I = e[7], R = e[8]), XKn(I, R);
  let M;
  e[9] !== a?.automationId || e[10] !== m || e[11] !== b ? (M = i(() => {
    const j = a?.automationId ?? null,
      L = A.current;
    L !== null && L !== j && m(), A.current = j, b(null);
  }, "t5"), e[9] = a?.automationId, e[10] = m, e[11] = b, e[12] = M) : M = e[12];
  let P;
  e[13] !== a || e[14] !== m || e[15] !== b ? (P = [a, m, b], e[13] = a, e[14] = m, e[15] = b, e[16] = P) : P = e[16], XKn(M, P);
}
i(CWr, "useLoadEditingAgent");
function SWr(r) {
  return {
    id: crypto.randomUUID(),
    action: r
  };
}
i(SWr, "_temp2");
function EWr(r) {
  return {
    text: r.text,
    effortLevel: r.effortLevel === "hard" ? "hard" : void 0,
    ...(r.model !== void 0 && r.model !== "" ? {
      model: r.model,
      ...(r.modelSelection !== void 0 ? {
        modelSelection: r.modelSelection
      } : {})
    } : {}),
    ...(r.isFilter === !0 ? {
      isFilter: !0
    } : {}),
    ...(r.runMode !== void 0 ? {
      runMode: r.runMode
    } : {})
  };
}
i(EWr, "_temp");
function AWr(r) {
  const e = i0i(9);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    status: "idle",
    result: null,
    prompt: null
  }, e[0] = a) : a = e[0];
  const s = a,
    [l, u] = a0i(s),
    p = YTe(s),
    m = YTe(null),
    b = YTe(0);
  let g;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (g = new Map(), e[1] = g) : g = e[1];
  const _ = YTe(g);
  let k;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (k = i(R => {
    p.current = R, u(R);
  }, "t2"), e[2] = k) : k = e[2];
  const x = k;
  let C;
  e[3] !== r ? (C = i(async (R, M) => {
    const P = R.trim();
    if (P === "") return null;
    const j = p.current;
    if (j.prompt === P && j.status === "success" && j.result !== null) return {
      status: "success",
      prompt: P,
      result: j.result
    };
    if (j.prompt === P && j.status === "error") return {
      status: "error",
      prompt: P
    };
    if (P === m.current) return null;
    const L = _.current.get(P);
    if (L !== void 0) return L;
    const z = b.current = b.current + 1,
      B = crypto.randomUUID();
    x({
      ...p.current,
      status: "loading",
      prompt: P
    });
    const F = r({
      prompt: P,
      requestId: B,
      triggerTypes: M
    }).then(q => {
      const H = {
        suggestions: q.suggestions,
        requestId: q.requestId ?? B
      };
      return m.current = P, b.current === z && x({
        status: "success",
        result: H,
        prompt: P
      }), {
        status: "success",
        prompt: P,
        result: H
      };
    }).catch(() => (b.current === z && x({
      status: "error",
      result: null,
      prompt: P
    }), {
      status: "error",
      prompt: P
    })).finally(() => {
      _.current.delete(P);
    });
    return _.current.set(P, F), F;
  }, "t3"), e[3] = r, e[4] = C) : C = e[4];
  const E = C;
  let A;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (A = i(R => {
    m.current = R.trim();
  }, "t4"), e[5] = A) : A = e[5];
  const $ = A;
  let I;
  return e[6] !== l || e[7] !== E ? (I = {
    state: l,
    validate: E,
    seedPrompt: $
  }, e[6] = l, e[7] = E, e[8] = I) : I = e[8], I;
}
i(AWr, "useValidateAutomationToolsStateMachine"), Li(), Aa();
var uee = {
    widthNarrow: {
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-1ncir08",
      $$css: !0
    },
    widthMedium: {
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-1racy4e",
      $$css: !0
    },
    widthWide: {
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-1ncir08",
      $$css: !0
    },
    widthLarge: {
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-14lruf5",
      $$css: !0
    },
    widthExtraLarge: {
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-1lr1uin",
      $$css: !0
    },
    disabledTooltip: {
      kfzvcC: "ui-1sw4l06",
      $$css: !0
    }
  },
  yRi = {
    narrow: uee.widthNarrow,
    medium: uee.widthMedium,
    wide: uee.widthWide,
    large: uee.widthLarge,
    extraLarge: uee.widthExtraLarge
  },
  Rs = p0i(i(function (e, a) {
    const s = d0i(39);
    let l, u, p, m, b, g, _, k, x, C, E, A;
    s[0] !== e ? ({
      label: b,
      isOpen: m,
      disabled: l,
      tooltip: C,
      focusableWhenDisabled: u,
      truncateLabel: E,
      placeholder: _,
      hideChevron: p,
      loading: g,
      tone: x,
      width: A,
      ...k
    } = e, s[0] = e, s[1] = l, s[2] = u, s[3] = p, s[4] = m, s[5] = b, s[6] = g, s[7] = _, s[8] = k, s[9] = x, s[10] = C, s[11] = E, s[12] = A) : (l = s[1], u = s[2], p = s[3], m = s[4], b = s[5], g = s[6], _ = s[7], k = s[8], x = s[9], C = s[10], E = s[11], A = s[12]);
    const $ = l === !0 && !!C;
    let I;
    s[13] === Symbol.for("react.memo_cache_sentinel") ? (I = {
      0: {},
      1: {
        className: "ui-1lliihq ui-euugli ui-193iq5w ui-s83m0k ui-6ikm8r ui-10wlt62 ui-lyipyv ui-jlip5 ui-kyw5k8"
      }
    }, s[13] = I) : I = s[13];
    const R = I[!!E << 0],
      M = E || void 0;
    let P;
    s[14] !== b || s[15] !== R || s[16] !== M ? (P = PEt("span", {
      ...R,
      "data-truncate-label": M,
      children: b
    }), s[14] = b, s[15] = R, s[16] = M, s[17] = P) : P = s[17];
    const j = P,
      L = x ?? (_ ? "secondary" : void 0),
      z = m ?? k["aria-expanded"],
      B = A !== void 0 ? yRi[A] : void 0,
      F = $ && uee.disabledTooltip;
    let q;
    s[18] !== B || s[19] !== F ? (q = [B, F], s[18] = B, s[19] = F, s[20] = q) : q = s[20];
    const H = $ ? !0 : u;
    let Z;
    s[21] !== p || s[22] !== g ? (Z = !p && PEt(Mn, {
      name: g ? "sync" : "chevron-down",
      size: "sm",
      modifier: g ? "spin" : void 0,
      "aria-label": g ? "Loading" : void 0
    }), s[21] = p, s[22] = g, s[23] = Z) : Z = s[23];
    let V;
    s[24] !== j || s[25] !== l || s[26] !== m || s[27] !== k || s[28] !== a || s[29] !== H || s[30] !== Z || s[31] !== L || s[32] !== z || s[33] !== q || s[34] !== A ? (V = m0i($a, {
      ...k,
      ref: a,
      type: "button",
      variant: "secondary",
      tone: L,
      size: "md",
      pressed: m,
      "aria-expanded": z,
      "data-component": "automations-inline-trigger-button",
      rootStyle: q,
      "data-width": A,
      disabled: l,
      focusableWhenDisabled: H,
      children: [j, Z]
    }), s[24] = j, s[25] = l, s[26] = m, s[27] = k, s[28] = a, s[29] = H, s[30] = Z, s[31] = L, s[32] = z, s[33] = q, s[34] = A, s[35] = V) : V = s[35];
    const K = V;
    if (!C) return K;
    let X;
    return s[36] !== K || s[37] !== C ? (X = PEt(hm, {
      content: C,
      placement: "top",
      openDelay: 200,
      children: K
    }), s[36] = K, s[37] = C, s[38] = X) : X = s[38], X;
  }, "InlineTriggerButton"));
function TWr(r) {
  const e = u0i(9),
    {
      label: a,
      ariaLabel: s,
      children: l
    } = r;
  let u;
  e[0] !== s || e[1] !== a ? (u = jEt(ln.Trigger, {
    children: jEt(Rs, {
      "aria-label": s,
      label: a
    })
  }), e[0] = s, e[1] = a, e[2] = u) : u = e[2];
  const p = s ?? a;
  let m;
  e[3] !== l || e[4] !== p ? (m = jEt(ln.Content, {
    "aria-label": p,
    maxHeight: 200,
    children: l
  }), e[3] = l, e[4] = p, e[5] = m) : m = e[5];
  let b;
  return e[6] !== u || e[7] !== m ? (b = f0i(ln, {
    children: [u, m]
  }), e[6] = u, e[7] = m, e[8] = b) : b = e[8], b;
}
i(TWr, "InlineSelectRoot");
var rg = Object.assign(TWr, {
  Item: ln.Item,
  RadioGroup: ln.RadioGroup,
  RadioItem: ln.RadioItem
});
function oc(r) {
  const e = h0i(2),
    {
      children: a
    } = r;
  let s;
  return e[0] !== a ? (s = g0i("span", {
    className: "ui-3nfvp2 ui-1m1144u ui-6s0dn4 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-jlip5 ui-kyw5k8",
    children: a
  }), e[0] = a, e[1] = s) : s = e[1], s;
}
i(oc, "InlineTriggerText");
var wRi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kB7OPa: "ui-9f619",
      kZKoxP: "ui-mix8c7",
      ks0D6T: "ui-1cx6wtl",
      kGNEyG: "ui-6s0dn4",
      kaIpWk: "ui-1e1y6u3",
      kWkggS: "ui-i07v4r",
      kLKAdn: "ui-4p5aij",
      kpe85a: "ui-pf9j6y",
      kGO01o: "ui-1j85h84",
      kE3dHu: "ui-j9uezu",
      kMwMTN: "ui-1wd3ewq",
      kGuDYH: "ui-fifm61",
      kLWn49: "ui-1d3mw78",
      kmkexE: "ui-1ryepb2",
      $$css: !0
    }
  },
  _Ri = {
    base: {
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-pf9j6y",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-j9uezu",
      kg5iWk: "ui-lyipyv",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      $$css: !0
    }
  },
  vRi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kmuXW: "ui-2lah0s",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kaIpWk: "ui-1e1y6u3",
      kWkggS: "ui-jbqb8w",
      kLKAdn: "ui-1nn3v0j",
      kpe85a: "ui-pf9j6y",
      kGO01o: "ui-1120s5i",
      kE3dHu: "ui-j9uezu",
      kMwMTN: "ui-1mh7f6w",
      kGuDYH: "ui-1k6wstc",
      kLWn49: "ui-o5v014",
      kkrTdU: "ui-1ypdohk",
      $$css: !0
    }
  },
  kRi = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kwnvtZ: "ui-1a02dak",
      kGNEyG: "ui-1cy8zhl",
      kOIVth: "ui-1ed6fcf",
      keoZOQ: "ui-1om1abp",
      km5ZXQ: "ui-1f1oiij",
      k1K539: "ui-1qaq26d",
      koQZXg: "ui-7cu23a",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-2kampu",
      kWqL5O: "ui-s1s249",
      kSWEuD: "ui-32b0ac",
      k26BEO: "ui-hnkhp4",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-1jfuf7k",
      kZ1KPB: "ui-e0pwq",
      k4WBpm: "ui-19ypqd9",
      kaZRDh: "ui-1l09f48",
      kaIpWk: "ui-1043rbw",
      kWkggS: "ui-1ciwos8",
      kLKAdn: "ui-yqdw3p",
      kpe85a: "ui-w7nc43",
      kGO01o: "ui-g8j3zb",
      kE3dHu: "ui-yms1uu",
      kkrTdU: "ui-1ed109x",
      kmkexE: "ui-pd0tk5",
      $$css: !0
    }
  },
  xRi = {
    base: {
      kUk6DE: "ui-hl0er0",
      kB7OPa: "ui-9f619",
      k7Eaqz: "ui-z6sds4",
      kZKoxP: "ui-mix8c7",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kWkggS: "ui-jbqb8w",
      kLKAdn: "ui-4p5aij",
      kpe85a: "ui-g31tg3",
      kGO01o: "ui-1j85h84",
      kE3dHu: "ui-43mhey",
      kMwMTN: "ui-1wd3ewq",
      kGuDYH: "ui-fifm61",
      kLWn49: "ui-1d3mw78",
      kI3sdo: "ui-1a2a7pz",
      $$css: !0
    }
  },
  CRi = 150,
  $Wr = s0i(!1);
function dee(r) {
  const e = o0i(68),
    {
      allowlist: a,
      currentUserGithubUsername: s,
      githubUserSuggestions: l,
      isLoadingGithubUsers: u,
      onUpdate: p,
      onEngageGithubUserSuggestions: m,
      prefixLabel: b,
      allLabel: g
    } = r;
  let _;
  e[0] !== l ? (_ = l === void 0 ? [] : l, e[0] = l, e[1] = _) : _ = e[1];
  const k = _,
    x = u === void 0 ? !1 : u,
    C = c0i($Wr),
    [E, A] = MEt(!1),
    [$, I] = MEt(""),
    R = l0i(null),
    M = a.length === 0,
    P = s !== void 0 && a.length === 1 && a[0] === s,
    [j, L] = MEt(!M && !P),
    z = j || !M && !P,
    B = M && !j ? g : P && !j ? "Me" : a.length === 0 ? "Specific People" : a.length === 1 ? "1 person" : `${a.length} people`;
  let F;
  e[2] !== p ? (F = i(() => {
    L(!1), A(!1), I(""), p([]);
  }, "t4"), e[2] = p, e[3] = F) : F = e[3];
  const q = F;
  let H;
  e[4] !== m ? (H = i(Ie => {
    Ie ? m?.() : I(""), A(Ie);
  }, "t5"), e[4] = m, e[5] = H) : H = e[5];
  const Z = H;
  let V;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (V = i(Ie => {
    Ie && R.current?.focus({
      preventScroll: !0
    });
  }, "t6"), e[6] = V) : V = e[6];
  const K = V;
  let X;
  e[7] !== m ? (X = i(() => {
    m?.(), L(!0), setTimeout(() => A(!0), 50);
  }, "t7"), e[7] = m, e[8] = X) : X = e[8];
  const J = X;
  let te;
  e[9] !== a || e[10] !== p ? (te = i(Ie => {
    const De = Ie.trim();
    De && !a.includes(De) && p([...a, De]), I("");
  }, "t8"), e[9] = a, e[10] = p, e[11] = te) : te = e[11];
  const ne = te;
  let ie;
  e[12] !== a || e[13] !== p ? (ie = i(Ie => {
    p(a.filter(De => De !== Ie));
  }, "t9"), e[12] = a, e[13] = p, e[14] = ie) : ie = e[14];
  const W = ie;
  let oe;
  e[15] !== ne || e[16] !== a || e[17] !== p || e[18] !== $ ? (oe = i(Ie => {
    Ie.key === "Enter" || Ie.key === "Tab" || Ie.key === " " ? $.trim() && (Ie.preventDefault(), ne($)) : Ie.key === "Backspace" && $ === "" && a.length > 0 && (Ie.preventDefault(), p(a.slice(0, -1)));
  }, "t10"), e[15] = ne, e[16] = a, e[17] = p, e[18] = $, e[19] = oe) : oe = e[19];
  const le = oe;
  let Q;
  e[20] !== a || e[21] !== p ? (Q = i(Ie => {
    let De = Ie.target.value;
    if (De.includes(",")) {
      const Ze = De.split(","),
        Ge = Ze.pop() ?? "",
        at = Ze.map(NWr).filter(Me => Me.length > 0 && !a.includes(Me));
      at.length > 0 && p([...a, ...at]), De = Ge;
    }
    I(De);
  }, "t11"), e[20] = a, e[21] = p, e[22] = Q) : Q = e[22];
  const ce = Q;
  let de;
  if (e[23] !== a || e[24] !== k || e[25] !== $) {
    const Ie = $.toLowerCase();
    de = k.filter(De => De.toLowerCase().includes(Ie) && !a.includes(De)).slice(0, CRi), e[23] = a, e[24] = k, e[25] = $, e[26] = de;
  } else de = e[26];
  const pe = de;
  let ye;
  e[27] !== x || e[28] !== $ ? (ye = $.trim().length > 0 && !x, e[27] = x, e[28] = $, e[29] = ye) : ye = e[29];
  const ue = ye;
  let ge;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (ge = Ne({
    rootClass: "ui-automations-allowlist-tokenized-input",
    stylexStyles: kRi.base,
    className: "automations-allowlist-tokenized-input"
  }), e[30] = ge) : ge = e[30];
  const we = ge.className;
  let Ce;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (Ce = i(() => R.current?.focus(), "t16"), e[31] = Ce) : Ce = e[31];
  let Ae;
  if (e[32] !== a || e[33] !== W) {
    let Ie;
    e[35] !== W ? (Ie = i(De => ZX("span", {
      className: Ne({
        rootClass: "ui-automations-allowlist-token",
        stylexStyles: wRi.base,
        className: "automations-allowlist-token"
      }).className,
      children: [U_("span", {
        className: Ne({
          rootClass: "ui-automations-allowlist-token__label",
          stylexStyles: _Ri.base,
          className: "automations-allowlist-token__label"
        }).className,
        children: De
      }), U_("button", {
        type: "button",
        className: Ne({
          rootClass: "ui-automations-allowlist-token__remove",
          stylexStyles: vRi.base,
          className: "automations-allowlist-token__remove"
        }).className,
        onClick: Ze => {
          Ze.stopPropagation(), W(De);
        },
        "aria-label": `Remove ${De}`,
        children: "\xD7"
      })]
    }, De), "t18"), e[35] = W, e[36] = Ie) : Ie = e[36], Ae = a.map(Ie), e[32] = a, e[33] = W, e[34] = Ae;
  } else Ae = e[34];
  const Se = a.length === 0 ? "GitHub username..." : "";
  let je;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (je = Ne({
    rootClass: "ui-automations-allowlist-tokenized-input__field",
    stylexStyles: xRi.base,
    className: "automations-allowlist-tokenized-input__field"
  }), e[37] = je) : je = e[37];
  let He;
  e[38] !== ce || e[39] !== le || e[40] !== $ || e[41] !== Se ? (He = U_("input", {
    ref: R,
    type: "text",
    value: $,
    onChange: ce,
    onKeyDown: le,
    placeholder: Se,
    className: je.className,
    "aria-label": "Add GitHub username"
  }), e[38] = ce, e[39] = le, e[40] = $, e[41] = Se, e[42] = He) : He = e[42];
  let Ue;
  e[43] !== Ae || e[44] !== He ? (Ue = ZX("div", {
    className: we,
    onClick: Ce,
    onKeyDown: IWr,
    children: [Ae, He]
  }), e[43] = Ae, e[44] = He, e[45] = Ue) : Ue = e[45];
  const et = Ue;
  let ut;
  e[46] !== b ? (ut = U_(oc, {
    children: b
  }), e[46] = b, e[47] = ut) : ut = e[47];
  let nt;
  e[48] !== ne || e[49] !== g || e[50] !== E || e[51] !== s || e[52] !== B || e[53] !== pe || e[54] !== Z || e[55] !== q || e[56] !== J || e[57] !== z || e[58] !== x || e[59] !== p || e[60] !== $ || e[61] !== ue || e[62] !== C || e[63] !== et ? (nt = z ? ZX(ln, {
    open: E,
    onOpenChange: Z,
    onOpenChangeComplete: K,
    closeOnSelect: !1,
    children: [U_(ln.Trigger, {
      children: U_(Rs, {
        "aria-label": B,
        label: B
      })
    }), ZX(ln.Content, {
      "aria-label": "GitHub users",
      header: et,
      children: [U_(ln.Section, {
        title: "Users",
        trailing: U_($a, {
          frame: "content",
          size: "sm",
          tone: "secondary",
          variant: "text",
          onClick: q,
          children: "Reset"
        }),
        children: ue && pe.map(Ie => U_(ln.Item, {
          onSelect: De => {
            De.preventDefault(), ne(Ie), R.current?.focus({
              preventScroll: !0
            });
          },
          children: Ie
        }, Ie))
      }), ue && pe.length === 0 && U_(ln.EmptyState, {
        children: C ? "Couldn't load user suggestions. Type a GitHub username and press Enter to add it." : "No users found"
      }), x && $.trim().length > 0 && U_(ln.LoadingState, {
        children: "Loading users..."
      })]
    })]
  }) : ZX(rg, {
    label: B,
    children: [U_(rg.Item, {
      onSelect: () => {
        L(!1), p([]);
      },
      children: g
    }), s !== void 0 && U_(rg.Item, {
      onSelect: () => {
        L(!1), p([s]);
      },
      children: "Me"
    }), U_(rg.Item, {
      onSelect: J,
      children: "Specific People"
    })]
  }), e[48] = ne, e[49] = g, e[50] = E, e[51] = s, e[52] = B, e[53] = pe, e[54] = Z, e[55] = q, e[56] = J, e[57] = z, e[58] = x, e[59] = p, e[60] = $, e[61] = ue, e[62] = C, e[63] = et, e[64] = nt) : nt = e[64];
  let Ve;
  return e[65] !== ut || e[66] !== nt ? (Ve = ZX(b0i, {
    children: [ut, nt]
  }), e[65] = ut, e[66] = nt, e[67] = Ve) : Ve = e[67], Ve;
}
i(dee, "InlineAllowlistSelect");
function IWr(r) {
  r.key !== "Escape" && r.stopPropagation();
}
i(IWr, "_temp2");
function NWr(r) {
  return r.trim();
}
i(NWr, "_temp");
function RWr(r, e) {
  if (e !== void 0) {
    const a = e.trim();
    if (a !== "") return a;
  }
  return r.find(a => a.isDefault)?.name ?? r[0]?.name;
}
i(RWr, "resolveDefaultBranch");
function MWr(r, e) {
  const a = e.cached;
  if (a === void 0 || a === "") return [...r];
  const s = r.find(b => b.name === a);
  if (s === void 0) return [...r];
  if (s.isDefault || s.name === e.default) return [...r];
  const l = r.filter(b => b.name !== s.name),
    u = e.default !== void 0 ? l.findIndex(b => b.name === e.default) : -1,
    p = u !== -1 ? u : l.findIndex(b => b.isDefault);
  if (p === -1) return [...r];
  const m = Math.min(p + 1, l.length);
  return [...l.slice(0, m), s, ...l.slice(m)];
}
i(MWr, "reorderWithCachedAndDefault"), Li();
var SRi = {
    match: {
      k63SB2: "ui-13ebx5f",
      $$css: !0
    }
  },
  ERi = Ne({
    rootClass: "ui-automations-picker-highlight-match",
    stylexStyles: SRi.match,
    className: "automations-picker-highlight-match"
  });
function u6(r, e) {
  if (!e || e.length < 1) return r;
  const a = e.toLowerCase(),
    s = r.toLowerCase(),
    l = [];
  let u = 0;
  for (; u < s.length;) {
    const b = s.indexOf(a, u);
    if (b === -1) break;
    l.push({
      start: b,
      end: b + a.length
    }), u = b + a.length;
  }
  if (l.length === 0) return r;
  const p = [];
  let m = 0;
  for (let b = 0; b < l.length; b++) {
    const g = l[b];
    g.start > m && p.push(r.slice(m, g.start)), p.push(YKn("span", {
      className: ERi.className,
      children: r.slice(g.start, g.end)
    }, b)), m = g.end;
  }
  return m < r.length && p.push(r.slice(m)), YKn("span", {
    children: p
  });
}
i(u6, "highlightMatches");
function qYt(r, e) {
  return {
    kind: "cron",
    expression: e
  };
}
i(qYt, "updateCronExpression");
function G$({
  repos: r,
  orgs: e,
  ignoreDraft: a,
  onlyOnce: s,
  prAction: l,
  userAllowlist: u,
  commenterAllowlist: p = [],
  commentContains: m = "",
  commentContainsIsRegex: b = !1
}) {
  return {
    kind: "gitPullRequest",
    repos: r,
    userAllowlist: u,
    orgs: e,
    ignoreDraftPrs: a,
    onlyOnce: s,
    ...(l !== null ? {
      activityFilter: l
    } : {}),
    labelName: "",
    commenterAllowlist: p,
    commentContains: m,
    commentContainsIsRegex: b
  };
}
i(G$, "makePrTrigger");
function UYt(r, e, a) {
  return {
    kind: "gitPush",
    repos: r !== "" ? [r] : [],
    userAllowlist: a,
    branch: e
  };
}
i(UYt, "makePushTrigger");
function GYt(r, e) {
  return UYt(a6(e), r.branch, r.userAllowlist);
}
i(GYt, "updateGitPushRepo");
function WYt(r, e) {
  return UYt(r.repo, e, r.userAllowlist);
}
i(WYt, "updateGitPushBranch");
function HYt(r, e) {
  const a = a6(e);
  return r.repos.includes(a) ? G$({
    repos: r.repos,
    orgs: [],
    ignoreDraft: r.ignoreDraft,
    onlyOnce: r.onlyOnce,
    prAction: r.prAction,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  }) : G$({
    repos: [...r.repos, a],
    orgs: [],
    ignoreDraft: r.ignoreDraft,
    onlyOnce: r.onlyOnce,
    prAction: r.prAction,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  });
}
i(HYt, "addGitPrRepo");
function VYt(r, e) {
  return G$({
    repos: r.repos.filter(a => a !== e),
    orgs: [],
    ignoreDraft: r.ignoreDraft,
    onlyOnce: r.onlyOnce,
    prAction: r.prAction,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  });
}
i(VYt, "removeGitPrRepo");
function ZYt(r, e) {
  const a = e.trim(),
    s = a.toLowerCase();
  return a === "" || r.orgs.some(l => l.toLowerCase() === s) ? G$({
    repos: [],
    orgs: r.orgs,
    ignoreDraft: r.ignoreDraft,
    onlyOnce: r.onlyOnce,
    prAction: r.prAction,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  }) : G$({
    repos: [],
    orgs: [...r.orgs, a],
    ignoreDraft: r.ignoreDraft,
    onlyOnce: r.onlyOnce,
    prAction: r.prAction,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  });
}
i(ZYt, "addGitPrOrg");
function KYt(r, e) {
  const a = e.trim().toLowerCase();
  return G$({
    repos: [],
    orgs: r.orgs.filter(s => s.toLowerCase() !== a),
    ignoreDraft: r.ignoreDraft,
    onlyOnce: r.onlyOnce,
    prAction: r.prAction,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  });
}
i(KYt, "removeGitPrOrg");
function XYt(r, e, a) {
  const s = e.trim().toLowerCase(),
    l = r.orgs.filter(p => p.toLowerCase() !== s),
    u = new Set(l.map(p => p.toLowerCase()));
  for (const p of a) {
    const m = p.trim(),
      b = m.toLowerCase();
    m === "" || u.has(b) || (u.add(b), l.push(m));
  }
  return G$({
    repos: [],
    orgs: l,
    ignoreDraft: r.ignoreDraft,
    onlyOnce: r.onlyOnce,
    prAction: r.prAction,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  });
}
i(XYt, "replaceGitPrOrg");
function YYt(r, e) {
  return G$({
    repos: e === "repos" ? r.repos : [],
    orgs: e === "orgs" ? r.orgs : [],
    ignoreDraft: r.ignoreDraft,
    onlyOnce: r.onlyOnce,
    prAction: r.prAction,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  });
}
i(YYt, "updateGitPrTargetMode");
function JYt(r, e) {
  switch (r.kind) {
    case "gitPullRequest":
    case "gitPush":
    case "gitCiCompleted":
    case "gitLabel":
    case "gitIssueComment":
    case "gitPullRequestReviewComment":
    case "gitPullRequestReview":
    case "gitReviewThread":
    case "gitWorkflowRun":
      return {
        ...r,
        userAllowlist: e
      };
    default:
      return r;
  }
}
i(JYt, "updateGitUserAllowlist");
function QYt(r, e) {
  return r.kind !== "gitPullRequest" ? r : {
    ...r,
    commenterAllowlist: e
  };
}
i(QYt, "updateGitCommenterAllowlist");
function eJt(r, e) {
  return r.kind !== "gitPullRequest" ? r : {
    ...r,
    commentContains: e
  };
}
i(eJt, "updateGitCommentContains");
function tJt(r, e) {
  return r.kind !== "gitPullRequest" ? r : {
    ...r,
    commentContainsIsRegex: e
  };
}
i(tJt, "updateGitCommentContainsIsRegex");
function F1e(r) {
  return {
    kind: "gitLabel",
    repos: r.repos,
    userAllowlist: r.userAllowlist,
    labelName: r.labelName,
    onAdded: r.onAdded,
    onRemoved: r.onRemoved,
    pullRequests: r.pullRequests,
    issues: r.issues
  };
}
i(F1e, "makeLabelTrigger");
function nJt(r, e) {
  const a = a6(e);
  return r.repos.includes(a) ? F1e(r) : F1e({
    ...r,
    repos: [...r.repos, a]
  });
}
i(nJt, "addGitLabelRepo");
function rJt(r, e) {
  return F1e({
    ...r,
    repos: r.repos.filter(a => a !== e)
  });
}
i(rJt, "removeGitLabelRepo");
function lj(r, e) {
  return F1e({
    ...r,
    ...e
  });
}
i(lj, "updateGitLabelField");
function O1e(r) {
  return {
    kind: "gitIssueComment",
    repos: r.repos,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  };
}
i(O1e, "makeIssueCommentTrigger");
function PWr(r, e) {
  const a = a6(e);
  return r.repos.includes(a) ? O1e(r) : O1e({
    ...r,
    repos: [...r.repos, a]
  });
}
i(PWr, "addGitIssueCommentRepo");
function jWr(r, e) {
  return O1e({
    ...r,
    repos: r.repos.filter(a => a !== e)
  });
}
i(jWr, "removeGitIssueCommentRepo");
function WFe(r, e) {
  return O1e({
    ...r,
    ...e
  });
}
i(WFe, "updateGitIssueCommentField");
function z1e(r) {
  return {
    kind: "gitPullRequestReviewComment",
    repos: r.repos,
    userAllowlist: r.userAllowlist,
    commenterAllowlist: r.commenterAllowlist,
    commentContains: r.commentContains,
    commentContainsIsRegex: r.commentContainsIsRegex
  };
}
i(z1e, "makePullRequestReviewCommentTrigger");
function LWr(r, e) {
  const a = a6(e);
  return r.repos.includes(a) ? z1e(r) : z1e({
    ...r,
    repos: [...r.repos, a]
  });
}
i(LWr, "addGitPullRequestReviewCommentRepo");
function DWr(r, e) {
  return z1e({
    ...r,
    repos: r.repos.filter(a => a !== e)
  });
}
i(DWr, "removeGitPullRequestReviewCommentRepo");
function HFe(r, e) {
  return z1e({
    ...r,
    ...e
  });
}
i(HFe, "updateGitPullRequestReviewCommentField");
function B1e(r) {
  return {
    kind: "gitPullRequestReview",
    repos: r.repos,
    userAllowlist: r.userAllowlist,
    onApproved: r.onApproved,
    onChangesRequested: r.onChangesRequested,
    onCommented: r.onCommented
  };
}
i(B1e, "makePullRequestReviewTrigger");
function FWr(r, e) {
  const a = a6(e);
  return r.repos.includes(a) ? B1e(r) : B1e({
    ...r,
    repos: [...r.repos, a]
  });
}
i(FWr, "addGitPullRequestReviewRepo");
function OWr(r, e) {
  return B1e({
    ...r,
    repos: r.repos.filter(a => a !== e)
  });
}
i(OWr, "removeGitPullRequestReviewRepo");
function VFe(r, e) {
  return B1e({
    ...r,
    ...e
  });
}
i(VFe, "updateGitPullRequestReviewField");
function q1e(r) {
  return {
    kind: "gitReviewThread",
    repos: r.repos,
    userAllowlist: r.userAllowlist,
    onResolved: r.onResolved,
    onUnresolved: r.onUnresolved
  };
}
i(q1e, "makeReviewThreadTrigger");
function zWr(r, e) {
  const a = a6(e);
  return r.repos.includes(a) ? q1e(r) : q1e({
    ...r,
    repos: [...r.repos, a]
  });
}
i(zWr, "addGitReviewThreadRepo");
function BWr(r, e) {
  return q1e({
    ...r,
    repos: r.repos.filter(a => a !== e)
  });
}
i(BWr, "removeGitReviewThreadRepo");
function iJt(r, e) {
  return q1e({
    ...r,
    ...e
  });
}
i(iJt, "updateGitReviewThreadField");
function U1e(r) {
  return {
    kind: "gitWorkflowRun",
    repos: r.repos,
    userAllowlist: r.userAllowlist,
    workflowNames: r.workflowNames,
    branch: r.branch,
    ...(r.conclusion !== void 0 ? {
      conclusion: r.conclusion
    } : {})
  };
}
i(U1e, "makeWorkflowRunTrigger");
function qWr(r, e) {
  const a = a6(e);
  return r.repos.includes(a) ? U1e(r) : U1e({
    ...r,
    repos: [...r.repos, a]
  });
}
i(qWr, "addGitWorkflowRunRepo");
function UWr(r, e) {
  return U1e({
    ...r,
    repos: r.repos.filter(a => a !== e)
  });
}
i(UWr, "removeGitWorkflowRunRepo");
function ZFe(r, e) {
  return U1e({
    ...r,
    ...e
  });
}
i(ZFe, "updateGitWorkflowRunField");
function KFe(r, e, a, s = [], l = "") {
  return {
    kind: "gitCiCompleted",
    repos: r,
    userAllowlist: s,
    branch: l,
    ...(e !== void 0 ? {
      condition: e
    } : {}),
    ignoreBaseFailures: a
  };
}
i(KFe, "makeCICompletedTrigger");
function aJt(r, e, a) {
  const s = a6(a);
  return e.repos.includes(s) ? KFe(e.repos, e.condition, e.ignoreBaseFailures, e.userAllowlist, e.branch) : KFe([...e.repos, s], e.condition, e.ignoreBaseFailures, e.userAllowlist, e.branch);
}
i(aJt, "addGitCICompletedRepo");
function oJt(r, e, a) {
  return KFe(e.repos.filter(s => s !== a), e.condition, e.ignoreBaseFailures, e.userAllowlist, e.branch);
}
i(oJt, "removeGitCICompletedRepo");
function G1e(r, e) {
  return r.kind !== "gitCiCompleted" ? r : {
    ...r,
    condition: e
  };
}
i(G1e, "updateGitCICompletedCondition");
function XFe(r, e) {
  return r.kind !== "gitCiCompleted" ? r : {
    ...r,
    ignoreBaseFailures: e
  };
}
i(XFe, "updateGitCICompletedIgnoreBaseFailures");
function W1e(r, e) {
  return r.kind !== "gitCiCompleted" ? r : {
    ...r,
    branch: e
  };
}
i(W1e, "updateGitCICompletedBranch");
function x8(r, e, a = {}) {
  const {
      messageContainsIsRegex: s = !1,
      blockUnauthenticatedSlackUsers: l = !1,
      topLevelOnly: u = e === "",
      slackCompletionModeUi: p = "on",
      slackCompletionCustomEmoji: m = ""
    } = a,
    b = m.trim();
  return {
    kind: "slackMessage",
    channels: r,
    messageContains: e,
    messageContainsIsRegex: s,
    blockUnauthenticatedSlackUsers: l,
    topLevelOnly: u,
    completionReactionMode: p,
    ...(p === "custom" && b !== "" ? {
      completionReactionCustomEmoji: `:${b}:`
    } : {})
  };
}
i(x8, "makeSlackTrigger");