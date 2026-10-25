function atn({
  triggers: r,
  linearTeams: e,
  allRepos: a,
  currentUserGithubUsername: s,
  githubUserSuggestions: l,
  isLoadingGithubUsers: u,
  slackConversations: p,
  webhookAgentId: m,
  getWebhookEndpoint: b,
  writeClipboardText: g,
  createWebhookApiKey: _,
  isCreatingApiKey: k,
  isTeamAdmin: x,
  canGenerateWebhookAuthHeader: C,
  webhookAuthRestrictionTitle: E,
  webhookAuthRestrictionMessage: A,
  includeTeamOwnedRepos: $,
  teamScopeOnly: I,
  onEnsureWebhookAgent: R,
  onAddTrigger: M,
  onRemoveTrigger: P,
  onUpdateTrigger: j,
  triggerErrorIds: L = [],
  sectionError: z,
  environmentTriggerRepoMismatchWarning: B = null,
  issuesEnabled: F = !1,
  gitlabExtendedTriggersEnabled: q = !1,
  bitbucketExtendedTriggersEnabled: H = !1,
  readOnly: Z = !1,
  deps: V
}) {
  const K = n_i(!1),
    X = L0(),
    {
      hasSlackAuth: J,
      hasMicrosoftTeamsAuth: te,
      githubConnected: ne,
      linearConnected: ie,
      pagerdutyConnected: W,
      sentryConnected: oe
    } = X.integrationAuth,
    le = Ew("cloud_agent_origin_repos"),
    Q = X.useRepositoryOptions({
      includeTeamOwnedRepos: $,
      isTeamAdmin: x,
      teamScopeOnly: I
    }),
    ce = X.useAdditionalRepositoryOptions({
      enabled: le
    }),
    de = Ew("automations_forge_agnostic_mirrors"),
    pe = ij(),
    ye = eme(() => new Map(p.map(Ie => [Ie.id, Ie])), [p]),
    ue = eme(() => {
      const Ie = Q.data,
        De = Ie?.scmProviderConnections;
      return {
        github: De?.github ?? Ie?.githubConnectedOnly ?? (Ie !== void 0 ? ne : !1),
        gitlab: De?.gitlab ?? Ie?.gitlabConnectedOnly ?? !1,
        azureDevops: De?.azureDevops ?? !1,
        bitbucket: De?.bitbucket ?? !1,
        origin: le && (ce.data?.length ?? 0) > 0
      };
    }, [Q.data, ne, le, ce.data]),
    ge = eme(() => {
      if (!de) return;
      const Ie = Q.data !== void 0 || !Q.isLoading,
        De = !le || ce.data !== void 0 || !ce.isLoading;
      if (!Ie || !De) return;
      const Ze = Q.data;
      return Ze !== void 0 && (Ze.scmProviderConnections?.github ?? Ze.githubConnectedOnly ?? Ze.installations.some(at => at.repos.length > 0)) ? "github" : ue.origin ? "origin" : ue.github ? "github" : void 0;
    }, [de, Q.data, Q.isLoading, le, ce.data, ce.isLoading, ue.origin, ue.github]),
    we = DYt(r, {
      hasSlackAuth: J ?? !1,
      hasMicrosoftTeamsAuth: te ?? !1,
      githubConnected: ne ?? !1,
      linearConnected: ie,
      pagerdutyConnected: W,
      sentryConnected: oe
    }),
    Ce = i(Ie => {
      const De = ng(Ie.trigger);
      return De === "git_pr" || De === "git_push" || De === "git_ci_completed" || De === "git_label" || De === "git_issue_comment" || De === "git_pr_review_comment" || De === "git_pr_review" || De === "git_review_thread" || De === "git_workflow_run";
    }, "isGitTrigger"),
    Se = r.filter(Ie => !Ce(Ie)).some(Ie => ng(Ie.trigger) === "webhook"),
    je = r.filter(Ie => ng(Ie.trigger) === "cron").length > 1,
    {
      triggerWarning: He,
      privateTriggerWarning: Ue
    } = eme(() => n0e({
      triggers: r,
      conversationsById: ye,
      resolvedById: pe
    }), [r, ye, pe]),
    et = eme(() => {
      const Ie = [];
      return z !== void 0 && Ie.push({
        variant: "warning",
        message: z
      }), je && Ie.push({
        variant: "warning",
        message: "Only the first cron trigger will be used"
      }), Ue !== null && Ie.push({
        variant: "warning",
        message: Ue
      }), He !== null && Ie.push({
        variant: "warning",
        message: He
      }), B !== null && Ie.push({
        variant: "warning",
        message: B
      }), we && Ie.push({
        variant: "warning",
        message: "One or more triggers require additional authentication to be used"
      }), Ie.length === 0 && Se && m === void 0 && Ie.push({
        variant: "hint",
        message: "Save and enable to configure the webhook URL"
      }), Ie;
    }, [z, je, Ue, He, B, we, Se, m]);
  t_i(() => {
    K.current && Se && m === void 0 && (K.current = !1, R?.());
  }, [Se, m, R]);
  const ut = i(async () => {
      if (!Se) {
        M("webhook"), m === void 0 && (K.current = !0);
        return;
      }
      m === void 0 && (await R?.());
    }, "handleWebhookClick"),
    nt = i(Ie => {
      const De = L.includes(Ie.id);
      return ng(Ie.trigger) === "webhook" ? R4(I8, {
        hasError: De,
        icon: R4(Mn, {
          name: "plug",
          color: "secondary"
        }),
        label: "Webhook triggered",
        trailing: R4(m0e, {
          icon: "trash",
          size: "md",
          iconSize: "base",
          onClick: () => P(Ie.id),
          "aria-label": "Remove webhook trigger"
        }),
        children: m !== void 0 && R4(ten, {
          agentId: m,
          endpoint: b(m),
          writeClipboardText: g,
          createWebhookApiKey: _,
          isCreatingApiKey: k,
          isTeamAdmin: x,
          canGenerateAuthHeader: C,
          authHeaderRestrictionTitle: E,
          authHeaderRestrictionMessage: A,
          teamScopeOnly: I
        })
      }, Ie.id) : R4(itn, {
        state: Ie,
        linearTeams: e,
        allRepos: a,
        currentUserGithubUsername: s,
        githubUserSuggestions: l,
        isLoadingGithubUsers: u,
        slackConversations: p,
        canRemove: !0,
        onRemove: () => P(Ie.id),
        onUpdate: Ze => j(Ie.id, Ze),
        hasError: De,
        issuesEnabled: F,
        deps: V,
        includeTeamOwnedRepos: $,
        isTeamAdmin: x,
        teamScopeOnly: I
      }, Ie.id);
    }, "renderTrigger"),
    Ve = i((Ie, De, Ze) => xAt("div", {
      className: Ne({
        rootClass: "ui-automations-trigger-thread-anchor",
        stylexStyles: nji.base,
        className: "automations-trigger-thread-anchor"
      }).className,
      children: [De < Ze - 1 && R4("div", {
        className: Ne({
          rootClass: "ui-automations-trigger-threadline",
          stylexStyles: iji.base,
          className: "automations-trigger-threadline"
        }).className,
        "aria-hidden": !0
      }), nt(Ie)]
    }, Ie.id), "renderThreadedTrigger");
  return xAt("div", {
    className: Ne({
      rootClass: "ui-automations-section-body",
      stylexStyles: tNr(),
      className: "automations-section-body"
    }).className,
    children: [R4("div", {
      className: Ne({
        rootClass: "ui-automations-section-card",
        stylexStyles: eji.base,
        className: "automations-section-card"
      }).className,
      children: xAt("div", {
        className: Ne({
          rootClass: "ui-automations-trigger-card-body",
          stylexStyles: [tji.base, r.length > 0 && rji.base],
          className: r.length > 0 ? "automations-trigger-card-body automations-trigger-card-body--has-triggers" : "automations-trigger-card-body"
        }).className,
        children: [r.length > 0 && r.map((Ie, De) => Ve(Ie, De, r.length)), !Z && R4("div", {
          ...{
            0: {
              className: "ui-r74rxu ui-1o9550c ui-18d9i69 ui-691f4u ui-1xl8qqm"
            },
            1: {
              className: "ui-r74rxu ui-1o9550c ui-18d9i69 ui-691f4u ui-1xl8qqm ui-1n2onr6 ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-fwd2i3 ui-mha93p ui-y80zi5 ui-rbyuox ui-kk1bqk"
            }
          }[(r.length > 0) << 0],
          children: R4(QYr, {
            onAddTrigger: M,
            onWebhookClick: ut,
            hasWebhookTrigger: Se,
            scmProviderConnections: ue,
            gitlabExtendedTriggersEnabled: q,
            bitbucketExtendedTriggersEnabled: H,
            forgeAgnosticMirrorsEnabled: de,
            mergedGitTriggerProvider: ge
          })
        })]
      })
    }), R4("div", {
      className: Ne({
        rootClass: "ui-automations-caption-slot",
        stylexStyles: h1e(),
        className: "automations-caption-slot"
      }).className,
      children: et.length > 0 && R4("div", {
        className: Ne({
          rootClass: "ui-automations-caption-stack",
          stylexStyles: uXt(),
          className: "automations-caption-stack"
        }).className,
        children: et.map(Ie => R4(uv, {
          variant: Ie.variant,
          message: Ie.message
        }, `${Ie.variant}-${Ie.message}`))
      })
    })]
  });
}
i(atn, "MultiTriggerForm");
var otn = "\0";
function stn(r) {
  return `${r.tenantId}${otn}${r.teamId}${otn}${r.channelId}`;
}
i(stn, "microsoftTeamsChannelKey");
function nze(r) {
  return `${r.tenantId}${otn}${r.teamId}`;
}
i(nze, "microsoftTeamsTeamKey");
function pJr(r, e) {
  return e ? nze(r) : stn(r);
}
i(pJr, "microsoftTeamsOptionKey");
function ctn(r) {
  return `${r.teamDisplayName} / ${r.displayName}`;
}
i(ctn, "formatMicrosoftTeamsChannelLabel");
function mJr(r, e) {
  return e ? r.teamDisplayName : ctn(r);
}
i(mJr, "getMicrosoftTeamsOptionLabel");
function fJr(r) {
  const e = new Set(),
    a = [];
  for (const s of r) {
    const l = nze(s);
    e.has(l) || (e.add(l), a.push(s));
  }
  return a;
}
i(fJr, "dedupeMicrosoftTeams");
function hJr(r, e) {
  const a = e.trim().toLowerCase();
  return a === "" ? r.slice() : r.filter(s => `${s.teamDisplayName} ${s.displayName}`.toLowerCase().includes(a));
}
i(hJr, "filterMicrosoftTeamsOptions");
var aji = 3;
function g0e(r) {
  const e = (r.owner ?? "").trim().toLowerCase(),
    a = (r.name ?? "").trim().toLowerCase();
  return `${e}/${a}`;
}
i(g0e, "recentRepoIdentityKey");
function ltn(r) {
  return {
    repoNodeId: r.repoNodeId,
    owner: r.owner,
    name: r.name,
    htmlUrl: r.htmlUrl,
    installationId: r.installationId,
    lastUsedAt: Date.now()
  };
}
i(ltn, "toRecentRepoEntry");
function utn(r, e) {
  const a = g0e(e),
    s = r.filter(l => g0e(l) !== a);
  return [e, ...s].slice(0, aji);
}
i(utn, "mergeRecents");
function gJr(r) {
  if (r === null || typeof r != "object") return !1;
  const e = r;
  return typeof e.repoNodeId == "string" && typeof e.owner == "string" && typeof e.name == "string" && typeof e.htmlUrl == "string" && typeof e.installationId == "string" && typeof e.lastUsedAt == "number";
}
i(gJr, "isStoredRecentRepoEntry");
function bJr(r, e) {
  const a = i(() => {
      try {
        const l = r.getItem(e);
        if (l === null || l === "") return [];
        const u = JSON.parse(l);
        return Array.isArray(u) ? u.filter(gJr) : [];
      } catch {
        return [];
      }
    }, "read"),
    s = i(l => {
      try {
        r.setItem(e, JSON.stringify(l));
      } catch {}
    }, "write");
  return {
    list: i(() => a(), "list"),
    recordRepo: i(l => {
      s(utn(a(), ltn(l)));
    }, "recordRepo"),
    remove: i(l => {
      s(a().filter(u => g0e(u) !== l));
    }, "remove")
  };
}
i(bJr, "createStorageRecentReposAdapter"), B4(), Aa(), zo();
var oji = {
    root: {
      kVAEAm: "ui-1n2onr6",
      $$css: !0
    }
  },
  sji = {
    root: {
      k1xSpc: "ui-1lliihq",
      kXHlph: "ui-101abm8",
      kORKVm: "ui-ryxfnj",
      kg5iWk: "ui-lyipyv",
      k8aIck: "ui-jlip5",
      $$css: !0
    }
  },
  cji = {
    root: {
      kKwaWg: "ui-c079w9 ui-phioz4",
      kgSjnq: "ui-akli9p",
      kHypHr: "ui-1ta4xzc ui-15mlgz9",
      kBahZS: "ui-1t23j8t ui-nqxwjk",
      kUisrP: "ui-g7jpbn ui-1xgngqn",
      kKVMdj: "ui-1dtn8og ui-1aquc0h",
      k44tkh: "ui-1q3qbx4",
      kyAemX: "ui-1esw782",
      ko0y90: "ui-a4qsjk",
      $$css: !0
    }
  },
  lji = {
    root: {
      kKwaWg: "ui-c079w9 ui-qrh07t ui-phioz4",
      kKVMdj: "ui-1dtn8og ui-xid7pc ui-1aquc0h",
      $$css: !0
    }
  },
  uji = {
    inherit: {
      "--ui-text-shimmer-base": "ui-1ptom83",
      "--ui-text-shimmer-highlight": "ui-rxqqkw",
      $$css: !0
    },
    primary: {
      kMwMTN: "ui-1wd3ewq",
      "--ui-text-shimmer-base": "ui-cf8467",
      "--ui-text-shimmer-highlight": "ui-17vhta",
      $$css: !0
    },
    secondary: {
      kMwMTN: "ui-19aaqeu",
      "--ui-text-shimmer-base": "ui-1dl6blw",
      "--ui-text-shimmer-highlight": "ui-17vhta",
      $$css: !0
    },
    tertiary: {
      kMwMTN: "ui-4b2ntj",
      "--ui-text-shimmer-base": "ui-3zfljf",
      "--ui-text-shimmer-highlight": "ui-1ph1pus",
      $$css: !0
    }
  };
function yJr(r) {
  const e = v_i(14),
    {
      children: a,
      color: s,
      truncation: l
    } = r,
    p = (l === void 0 ? "none" : l) === "ellipsis";
  let m;
  e[0] !== s || e[1] !== p ? (m = _n(oji.root, cji.root, lji.root, uji[s], p ? sji.root : null), e[0] = s, e[1] = p, e[2] = m) : m = e[2];
  const b = m;
  let g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    0: {
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-a55v55 ui-u96u03 ui-1s85apg ui-9z5f4a ui-kio4u3 ui-101abm8 ui-ryxfnj ui-js5rrx ui-1heor9g ui-ggjnk3 ui-g7jpbn ui-1j33zt9 ui-rae60k ui-c8icb0 ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-b0dqd5 ui-hq5o37 ui-1wlytlt ui-x3kj9s ui-kk1bqk ui-1s928wv ui-1j6awrg ui-1m1drc7 ui-1xrz1ek ui-17cx49 ui-1egbspo ui-2p1ol6 ui-1gj4gpv ui-1da8gxw ui-2q1x1w ui-1i83b49 ui-1ff24d5 ui-mlyeqh ui-16u0jxe ui-13ee8us"
    },
    1: {
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-a55v55 ui-u96u03 ui-1s85apg ui-9z5f4a ui-kio4u3 ui-101abm8 ui-ryxfnj ui-js5rrx ui-1heor9g ui-g7jpbn ui-1j33zt9 ui-rae60k ui-c8icb0 ui-1cpjm7i ui-1hmns74 ui-b0dqd5 ui-hq5o37 ui-1wlytlt ui-x3kj9s ui-kk1bqk ui-1s928wv ui-1j6awrg ui-1xrz1ek ui-17cx49 ui-1egbspo ui-2p1ol6 ui-1gj4gpv ui-1da8gxw ui-2q1x1w ui-1i83b49 ui-1ff24d5 ui-mlyeqh ui-16u0jxe ui-13ee8us ui-15bjb6t ui-lyipyv ui-jlip5 ui-y0hyqw ui-1n3af7d"
    }
  }, e[3] = g) : g = e[3];
  const _ = g[!!p << 0],
    k = p ? "ellipsis" : void 0;
  let x;
  e[4] !== a || e[5] !== _.className || e[6] !== _.style ? (x = k_i("span", {
    inert: !0,
    "aria-hidden": !0,
    className: _.className,
    "data-text-shimmer-clone": "",
    style: _.style,
    children: a
  }), e[4] = a, e[5] = _.className, e[6] = _.style, e[7] = x) : x = e[7];
  let C;
  return e[8] !== a || e[9] !== b.className || e[10] !== b.style || e[11] !== k || e[12] !== x ? (C = x_i("span", {
    className: b.className,
    "data-truncation": k,
    style: b.style,
    children: [a, x]
  }), e[8] = a, e[9] = b.className, e[10] = b.style, e[11] = k, e[12] = x, e[13] = C) : C = e[13], C;
}
i(yJr, "TextShimmerContent"), Li(), td();
function dtn(r) {
  const e = C_i(5),
    {
      label: a,
      children: s,
      side: l,
      delayDuration: u
    } = r,
    p = l === void 0 ? "top" : l,
    m = u === void 0 ? 1e3 : u;
  let b;
  return e[0] !== s || e[1] !== m || e[2] !== a || e[3] !== p ? (b = S_i(hm, {
    content: a,
    placement: p,
    openDelay: m,
    children: s
  }), e[0] = s, e[1] = m, e[2] = a, e[3] = p, e[4] = b) : b = e[4], b;
}
i(dtn, "HotkeyTooltip");
function ptn(r, e) {
  const a = E_i(4),
    s = T_i(r);
  let l, u;
  a[0] !== r || a[1] !== e ? (l = i(() => {
    s.current !== r && (s.current = r, e?.(r));
  }, "t0"), u = [r, e], a[0] = r, a[1] = e, a[2] = l, a[3] = u) : (l = a[2], u = a[3]), A_i(l, u);
}
i(ptn, "useOpenChangeReport");
var dji = {
    base: {
      kGuDYH: "ui-4z9k3i",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    }
  },
  pji = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kUk6DE: "ui-845mor",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-11twubx",
      $$css: !0
    }
  },
  mji = {
    base: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-h8yej3",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-1qughib",
      $$css: !0
    }
  },
  fji = {
    base: {
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      kGuDYH: "ui-4z9k3i",
      kMwMTN: "ui-zcx26q",
      $$css: !0
    }
  },
  hji = {
    base: {
      kLKAdn: "ui-1t8xvyj",
      kpe85a: "ui-10cfkro",
      kGO01o: "ui-usxwy5",
      kE3dHu: "ui-193t4r6",
      k9WMMc: "ui-2b8uid",
      kGuDYH: "ui-fifm61",
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    }
  },
  gji = {
    base: {
      kMwMTN: "ui-1wd3ewq",
      k63SB2: "ui-1yl5bsf",
      $$css: !0
    }
  },
  bji = {
    base: {
      kkrTdU: "ui-t0e3qv",
      kSiTet: "ui-197sbye",
      kGuDYH: "ui-fifm61",
      $$css: !0
    }
  },
  yji = {
    base: {
      klAzDq: "ui-pcua3q",
      $$css: !0
    }
  },
  wJr = {
    base: {
      kmuXW: "ui-2lah0s",
      $$css: !0
    }
  },
  wji = {
    base: {
      k1xSpc: "ui-1lliihq",
      kzqmXN: "ui-h8yej3",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      $$css: !0
    }
  },
  _ji = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  vji = {
    base: {
      kE3dHu: "ui-43mhey",
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    }
  },
  kji = {
    base: {
      kskxy: "ui-1xiyphd",
      kORKVm: "ui-1odjw0f",
      kXHlph: "ui-6ikm8r",
      k5wCbM: "ui-1rohswg",
      k6w4Gs: "ui-sal60d",
      koaWW: "ui-1pq812k",
      kFalU9: "ui-x69xxh",
      kacamN: "ui-1e4zzel",
      $$css: !0
    }
  },
  mtn = {
    base: {
      kZKoxP: "ui-5yr21d",
      kB7OPa: "ui-9f619",
      $$css: !0
    }
  },
  xji = {
    base: {
      kGuDYH: "ui-1j6dyjg",
      $$css: !0
    }
  },
  Cji = {
    base: {
      kLKAdn: "ui-f6zju3",
      $$css: !0
    }
  },
  Sji = {
    base: {
      kUk6DE: "ui-845mor",
      kWkggS: "ui-jbqb8w",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kI3sdo: "ui-1a2a7pz",
      kGuDYH: "ui-4z9k3i",
      kMwMTN: "ui-1wd3ewq",
      $$css: !0
    }
  },
  Eji = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      kLKAdn: "ui-uve7l6",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-1rgtt3y",
      kE3dHu: "ui-yab65l",
      $$css: !0
    }
  },
  Aji = {
    base: {
      keoZOQ: "ui-r9ek0c",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-1wd3ewq",
      $$css: !0
    }
  },
  _Jr = {
    base: {
      k1xSpc: "ui-jp7ctv",
      $$css: !0
    }
  },
  vJr = {
    base: {
      kWkggS: "ui-1nu577n",
      $$css: !0
    }
  };
function Db(r, e) {
  return Ne({
    rootClass: `ui-${r}`,
    stylexStyles: e,
    className: r
  }).className;
}
i(Db, "branchAttrs");
var kJr = 28,
  Tji = 240;
function xJr(r) {
  const e = w_i(59),
    {
      index: a,
      style: s,
      items: l,
      highlightedIndex: u,
      selectedBranch: p,
      showBranchIcon: m,
      onSelect: b,
      onHover: g
    } = r,
    _ = l[a];
  if (_ === void 0) {
    let H;
    return e[0] !== s ? (H = Hm("div", {
      style: s
    }), e[0] = s, e[1] = H) : H = e[1], H;
  }
  const k = a === u && !_.isLoading,
    x = p === _.name;
  if (_.isLoading) {
    const H = _.name;
    let Z;
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (Z = Ne({
      rootClass: "ui-automations-branch-picker-virtual-item",
      stylexStyles: [mtn.base, bji.base],
      className: Wr("automations-branch-picker-virtual-item", "automations-branch-picker-item--disabled")
    }), e[2] = Z) : Z = e[2];
    let V;
    e[3] !== _.name || e[4] !== Z.className ? (V = Hm(i0e, {
      label: H,
      disabled: !0,
      className: Z.className
    }), e[3] = _.name, e[4] = Z.className, e[5] = V) : V = e[5];
    let K;
    return e[6] !== s || e[7] !== V ? (K = Hm("div", {
      style: s,
      "data-branch-item": !0,
      children: V
    }), e[6] = s, e[7] = V, e[8] = K) : K = e[8], K;
  }
  if (_.isLoadMore || _.isFreeText) {
    const H = _.isFreeText ? `Add branch ${_.name}` : _.name;
    let Z;
    e[9] !== _ || e[10] !== b ? (Z = i(() => b(_), "t2"), e[9] = _, e[10] = b, e[11] = Z) : Z = e[11];
    let V;
    e[12] !== a || e[13] !== g ? (V = i(() => g(a), "t3"), e[12] = a, e[13] = g, e[14] = V) : V = e[14];
    const K = k && vJr.base;
    let X;
    e[15] !== k || e[16] !== K ? (X = Ne({
      rootClass: "ui-automations-branch-picker-virtual-item",
      stylexStyles: [mtn.base, K],
      className: Wr("automations-branch-picker-virtual-item", k && "automations-picker-row-item--highlighted")
    }), e[15] = k, e[16] = K, e[17] = X) : X = e[17];
    let J;
    e[18] !== H || e[19] !== Z || e[20] !== V || e[21] !== X.className ? (J = Hm(i0e, {
      label: H,
      onClick: Z,
      onMouseEnter: V,
      className: X.className
    }), e[18] = H, e[19] = Z, e[20] = V, e[21] = X.className, e[22] = J) : J = e[22];
    let te;
    return e[23] !== s || e[24] !== J ? (te = Hm("div", {
      style: s,
      "data-branch-item": !0,
      children: J
    }), e[23] = s, e[24] = J, e[25] = te) : te = e[25], te;
  }
  let C;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (C = Db("automations-branch-picker-item__row", _ji.base), e[26] = C) : C = e[26];
  let E;
  e[27] !== m ? (E = m && Hm(Mn, {
    name: "git-branch",
    size: "base",
    color: "tertiary",
    className: Db("automations-branch-picker-item__icon", wJr.base)
  }), e[27] = m, e[28] = E) : E = e[28];
  let A;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (A = Db("automations-branch-picker-item__name", wji.base), e[29] = A) : A = e[29];
  let $;
  e[30] !== _.isDefault ? ($ = _.isDefault ? Hm("span", {
    className: Db("automations-branch-picker-item__suffix", vji.base),
    children: "\xB7 default"
  }) : null, e[30] = _.isDefault, e[31] = $) : $ = e[31];
  let I;
  e[32] !== _.name || e[33] !== $ ? (I = SS("span", {
    className: A,
    children: [_.name, $]
  }), e[32] = _.name, e[33] = $, e[34] = I) : I = e[34];
  let R;
  e[35] !== E || e[36] !== I ? (R = SS("span", {
    className: C,
    children: [E, I]
  }), e[35] = E, e[36] = I, e[37] = R) : R = e[37];
  let M;
  e[38] !== x ? (M = x ? Hm(Mn, {
    name: "check",
    size: "base",
    className: Db("automations-branch-picker-item__check", yji.base)
  }) : void 0, e[38] = x, e[39] = M) : M = e[39];
  const P = _.name;
  let j;
  e[40] !== _ || e[41] !== b ? (j = i(() => b(_), "t9"), e[40] = _, e[41] = b, e[42] = j) : j = e[42];
  let L;
  e[43] !== a || e[44] !== g ? (L = i(() => g(a), "t10"), e[43] = a, e[44] = g, e[45] = L) : L = e[45];
  const z = k && vJr.base;
  let B;
  e[46] !== k || e[47] !== z ? (B = Ne({
    rootClass: "ui-automations-branch-picker-virtual-item",
    stylexStyles: [mtn.base, z],
    className: Wr("automations-branch-picker-virtual-item", k && "automations-picker-row-item--highlighted")
  }), e[46] = k, e[47] = z, e[48] = B) : B = e[48];
  let F;
  e[49] !== _.name || e[50] !== L || e[51] !== B.className || e[52] !== R || e[53] !== M || e[54] !== j ? (F = Hm(i0e, {
    label: R,
    rightSlot: M,
    tooltipContent: P,
    onClick: j,
    onMouseEnter: L,
    className: B.className
  }), e[49] = _.name, e[50] = L, e[51] = B.className, e[52] = R, e[53] = M, e[54] = j, e[55] = F) : F = e[55];
  let q;
  return e[56] !== s || e[57] !== F ? (q = Hm("div", {
    style: s,
    "data-branch-item": !0,
    children: F
  }), e[56] = s, e[57] = F, e[58] = q) : q = e[58], q;
}
i(xJr, "BranchRowSlot");
var CJr = __i(i(function ({
  selectedRepo: e,
  selectedBranch: a,
  onBranchSelect: s,
  onAutoSelectDefault: l,
  cachedBranchName: u,
  onInvalidateCachedBranch: p,
  className: m = "",
  hasCachedData: b = !1,
  onOpenChange: g,
  open: _,
  keyboardShortcutHint: k,
  alignMenuRight: x = !1,
  menuPlacement: C = "bottom",
  prefetchedDefaultBranch: E,
  onlyUserBranches: A = !1,
  allowEmptyRepoBootstrap: $ = !1,
  onEmptyRepoChange: I,
  showBranchIcon: R = !1,
  menuWidth: M = AOe,
  allowFreeTextBranch: P = !1,
  renderTrigger: j
}) {
  const L = L0(),
    z = L.capabilities.isMobileDevice,
    B = L.capabilities.MobileDropdownDrawer,
    F = z && B !== void 0,
    [q, H] = nme(!1),
    [Z, V] = nme(!1),
    [K, X] = nme(-1),
    [J, te] = nme(""),
    [ne, ie] = nme(""),
    W = mY(null),
    oe = mY(null),
    le = mY(null),
    Q = mY(null),
    ce = mY(null),
    de = mY(a),
    pe = pY(() => {
      p !== void 0 ? p() : cKr();
    }, [p]),
    ye = e !== void 0 && ien(e);
  Ly(() => {
    de.current = a;
  }, [a]);
  const ue = e?.htmlUrl ?? "",
    ge = RT(() => ye && e !== void 0 ? {
      owner: e.owner,
      name: e.name
    } : void 0, [ye, e]),
    we = L.useRepositoryBranches({
      repoUrl: ue,
      search: ne,
      onlyUserBranches: A,
      originRepoIdentifier: ge
    }),
    Ce = RT(() => (we.data?.branches ?? []).slice(), [we.data?.branches]),
    Ae = L.useRepositoryDefaultBranch?.({
      repoUrl: ue,
      enabled: ye && ue !== "",
      originRepoIdentifier: ge
    }),
    Se = Ae?.data?.defaultBranch !== void 0 && Ae.data.defaultBranch !== "" ? Ae.data.defaultBranch : void 0,
    je = we.data?.isEmptyRepo === !0,
    He = we.data?.bootstrapBranch,
    Ue = je && !$ ? void 0 : Se,
    et = Ue ?? we.data?.defaultBranch ?? Ce.find(gn => gn.isDefault)?.name ?? Ce[0]?.name,
    ut = we.data?.hasNextPage === !0,
    nt = we.data?.isFetchingNextPage === !0,
    Ve = we.data?.fetchNextPage,
    Ie = we.isLoading,
    De = we.isFetching ?? !1;
  Ly(() => {
    ne || I?.(je);
  }, [je, ne, I]);
  const Ze = J.trim(),
    Ge = ne.trim(),
    Me = Ze !== "" && (Ze !== "" && Ze !== Ge || De && Ge !== ""),
    We = RT(() => Ce.find(gn => gn.name === u), [Ce, u]),
    re = !ye && u !== void 0 && u !== "" && We === void 0 && (q || Z),
    Je = L.useVerifyRepositoryBranch({
      repoUrl: re ? ue : "",
      branch: re ? u ?? "" : ""
    }),
    rt = re ? Je.data : void 0;
  Ly(() => {
    rt === !1 && pe();
  }, [rt, pe]);
  const lt = RT(() => We || (u !== void 0 && u !== "" && rt === !0 ? {
      name: u,
      isDefault: !1
    } : null), [We, u, rt]),
    Fe = RT(() => a !== void 0 && a !== "" ? Ce.some(gn => gn.name === a) : !0, [Ce, a]),
    ze = !ye && a !== void 0 && a !== "" && !Fe && !Ie && Ce.length > 0 && (ut || A) && ne === "",
    Re = L.useVerifyRepositoryBranch({
      repoUrl: ze ? ue : "",
      branch: ze ? a ?? "" : ""
    }),
    vt = ze ? Re.data : void 0,
    Rt = pY(gn => {
      if (l) {
        l(gn);
        return;
      }
      s(gn);
    }, [l, s]);
  Ly(() => {
    ne || Ce.length === 0 || Ie || (a === void 0 || a === "") && et !== void 0 && Rt(et);
  }, [Ce, a, et, ne, Ie, Rt]), Ly(() => {
    !$ || !je || !He || Ie || (a === void 0 || a === "") && Rt(He);
  }, [$, je, He, a, Ie, Rt]), Ly(() => {
    if (ze && vt === !1) {
      if (de.current !== a) return;
      u && pe(), et && Rt(et);
    }
  }, [vt, ze, a, u, et, Rt, pe]), Ly(() => {
    ne || Ie || Ce.length === 0 || a !== void 0 && a !== "" && !Fe && !ut && !A && (u && pe(), et && Rt(et));
  }, [Ce, a, Fe, ut, A, Ie, ne, u, et, Rt, pe]), Ly(() => {
    _ !== void 0 && H(_);
  }, [_]);
  const ht = pY(() => {
    Q.current?.blur(), H(!1), te(""), ie("");
  }, []);
  Ly(() => {
    if (!q) return;
    const gn = oe.current?.ownerDocument ?? document,
      Ke = i($r => {
        const Dr = $r.target;
        Dr instanceof Node && (W.current?.contains(Dr) || oe.current?.contains(Dr) || le.current?.contains(Dr) || ht());
      }, "handleDocumentMouseDown");
    return gn.addEventListener("mousedown", Ke, !0), () => {
      gn.removeEventListener("mousedown", Ke, !0);
    };
  }, [q, ht]), Ly(() => {
    const gn = setTimeout(() => {
      ie(J);
    }, 150);
    return () => {
      clearTimeout(gn);
    };
  }, [J]), Ly(() => {
    if (q) {
      const gn = setTimeout(() => {
        Q.current?.focus();
      }, 200);
      return () => clearTimeout(gn);
    }
  }, [q]);
  const wt = RT(() => {
      if (J.trim() || !u) return Ce;
      const gn = Ce.find(Hi => Hi.name === u) ?? lt ?? void 0;
      if (!gn || gn.isDefault) return Ce;
      const Ke = Ce.filter(Hi => Hi.name !== gn.name),
        $r = Ke.findIndex(Hi => Hi.isDefault);
      if ($r === -1) return Ce;
      const Dr = Math.min($r + 1, Ke.length);
      return [...Ke.slice(0, Dr), gn, ...Ke.slice(Dr)];
    }, [Ce, u, lt, J]),
    dn = RT(() => J.trim() ? kir(wt, J, gn => gn.name) : wt, [wt, J]);
  Ly(() => {
    if (q) {
      const gn = a !== void 0 && a !== "" ? dn.findIndex(Ke => Ke.name === a) : -1;
      X(gn >= 0 ? gn : 0);
    }
  }, [q, a, dn]), Ly(() => {
    J && X(dn.length > 0 ? 0 : -1);
  }, [J, dn.length]), ptn(q || Z, g);
  const Vt = pY(() => {
      ut && !Ie && !nt && Ve && Ve();
    }, [ut, Ie, nt, Ve]),
    bn = pY(gn => {
      if (!gn.isLoading) {
        if (gn.isLoadMore) {
          Vt();
          return;
        }
        s(gn.name), ht(), V(!1), X(-1);
      }
    }, [s, Vt, ht]),
    St = RT(() => {
      const gn = [...dn];
      return nt && ut ? gn.push({
        name: "Loading more branches...",
        isDefault: !1,
        isLoading: !0
      }) : ut && !J && gn.push({
        name: "Load more branches\u2026",
        isDefault: !1,
        isLoadMore: !0
      }), Me && dn.length > 0 && gn.push({
        name: "Loading...",
        isDefault: !1,
        isLoading: !0
      }), P && Ge !== "" && Ze === Ge && !Me && !dn.some(Ke => Ke.name.toLowerCase() === Ge.toLowerCase()) && gn.push({
        name: Ge,
        isDefault: !1,
        isFreeText: !0
      }), gn;
    }, [dn, nt, ut, Me, J, P, Ge, Ze]),
    qt = RT(() => St.filter(gn => !gn.isLoading).map(gn => ({
      id: gn.name,
      data: gn.name,
      displayName: gn.name
    })), [St]),
    fn = i(gn => {
      const Ke = St.find(Dr => Dr.name === gn.data);
      if (!Ke || Ke.isLoading) return null;
      const $r = a === Ke.name;
      return SS("div", {
        className: Db("automations-branch-picker-trigger__label-row", mji.base),
        children: [SS("div", {
          className: Db("automations-branch-picker-trigger__label", pji.base),
          children: [Hm("span", {
            className: Db("automations-branch-picker-trigger__name", fji.base),
            children: Ke.name
          }), Ke.isDefault && Hm("span", {
            className: Db("automations-branch-picker-trigger__counter", dji.base),
            children: "(Default Branch)"
          })]
        }), $r && Hm(Mn, {
          name: "check",
          size: 16,
          className: Db("automations-branch-picker-trigger__cached-icon", Aji.base)
        })]
      });
    }, "renderMobileItem"),
    Rn = e === void 0,
    Hn = $ && je && He !== void 0 && He !== "",
    Gt = a !== void 0 && a !== "" || E !== void 0 || Ue !== void 0 || Ce.length > 0 || Hn,
    vn = Rn || !Gt;
  Ly(() => {
    K < 0 || K >= St.length || ce.current?.scrollToRow({
      index: K,
      align: "smart",
      behavior: "instant"
    });
  }, [K, St.length]), Ly(() => {
    !q || ne === "" || ce.current?.scrollToRow({
      index: 0,
      align: "start",
      behavior: "instant"
    });
  }, [q, ne]), Ly(() => {
    if (!q) return;
    const gn = i($r => {
        switch ($r.key) {
          case "ArrowDown":
            $r.preventDefault(), X(Dr => Math.min(Dr + 1, St.length - 1));
            break;
          case "ArrowUp":
            $r.preventDefault(), X(Dr => Math.max(Dr - 1, 0));
            break;
          case "Enter":
            $r.preventDefault(), K >= 0 && K < St.length && bn(St[K]);
            break;
          case "Escape":
            $r.preventDefault(), ht();
            break;
        }
      }, "handleKeyDown"),
      Ke = oe.current?.ownerDocument ?? document;
    return Ke.addEventListener("keydown", gn), () => Ke.removeEventListener("keydown", gn);
  }, [q, K, St, bn, ht]);
  const On = pY(() => {
      vn || (q ? ht() : H(!0));
    }, [vn, q, ht]),
    Bn = a !== void 0 && a !== "" ? a : Hn ? He : E || Ue || (Ie ? "Loading\u2026" : "Select"),
    pr = SS($a, {
      type: "button",
      ref: oe,
      variant: "text",
      size: "sm",
      pressed: q,
      "aria-expanded": q,
      disabled: vn,
      onClick: On,
      className: m,
      "data-vr": "picker-branch",
      children: [Bn, Hm(Mn, {
        name: "chevron-down",
        size: 11,
        color: "tertiary"
      })]
    }),
    on = j !== void 0 ? j({
      isOpen: q,
      isLoading: Ie,
      isDisabled: vn,
      onClick: On,
      ref: oe
    }) : pr,
    zn = a !== void 0 && a !== "" ? a : k;
  return F && B !== void 0 ? SS(xYn, {
    children: [Hm(ren, {
      label: Bn,
      isOpen: Z,
      onClick: () => V(!0),
      className: m,
      largeFonts: !0,
      disabled: vn
    }), Hm(B, {
      isOpen: Z,
      onOpenChange: V,
      items: qt,
      onItemSelect: gn => {
        const Ke = St.find($r => $r.name === gn.data);
        Ke && bn(Ke);
      },
      searchPlaceholder: "Search branches...",
      noItemsText: Ie ? "Loading\u2026" : Hn ? `Empty repository, will be initialized with default branch: ${He}` : "No branches available",
      noSearchResultsText: "No branches found",
      renderItem: fn,
      onSearchChange: te,
      isSearching: Me,
      searchingText: "Loading\u2026"
    })]
  }) : SS("div", {
    className: j !== void 0 ? Ne({
      rootClass: "ui-automations",
      stylexStyles: _Jr.base
    }).className : Ne({
      rootClass: "ui-automations-branch-picker__wrapper",
      stylexStyles: _Jr.base,
      className: Wr("automations-branch-picker__wrapper", m)
    }).className,
    ref: W,
    children: [j !== void 0 ? on : zn && !vn ? Hm(dtn, {
      label: zn,
      side: "top",
      children: pr
    }) : pr, SS(nen, {
      open: q,
      onClose: ht,
      align: x ? "right" : "left",
      offsetX: C === "right-start" ? 8 : x ? -6 : void 0,
      offsetY: C === "right-start" ? 0 : 4,
      placement: C,
      width: M,
      className: Db("automations-branch-picker-menu", xji.base),
      triggerRef: oe,
      contentRef: le,
      disableKeyboardNavigation: !0,
      children: [SS("div", {
        className: Db("automations-branch-picker-search-row", Eji.base),
        children: [Hm(Mn, {
          name: "search",
          size: "base",
          color: "tertiary",
          className: Db("automations-branch-picker-item__icon", wJr.base)
        }), Hm("input", {
          ref: Q,
          type: "text",
          value: J,
          onChange: gn => te(gn.target.value),
          placeholder: "Search branches...",
          className: Db("automations-branch-picker-search-input", Sji.base),
          onClick: gn => gn.stopPropagation(),
          onKeyDown: gn => {
            gn.key !== "Escape" && gn.key !== "Enter" && gn.key !== "ArrowDown" && gn.key !== "ArrowUp" && gn.stopPropagation();
          }
        })]
      }), Hm("div", {
        className: Db("automations-branch-picker-results", Cji.base),
        children: St.length === 0 ? Hm("div", {
          className: Db("automations-branch-picker-empty", hji.base),
          children: Me || Ie ? Hm(yJr, {
            color: "tertiary",
            children: "Loading\u2026"
          }) : J.trim() ? "No branches found" : Hn ? SS(xYn, {
            children: ["Empty repository, will be initialized with default branch:", " ", Hm("span", {
              className: Db("automations-branch-picker-empty__match", gji.base),
              children: He
            })]
          }) : "No branches available"
        }) : Hm(Hen, {
          listRef: ce,
          className: Db("automations-branch-picker-list", kji.base),
          rowComponent: xJr,
          rowProps: {
            items: St,
            highlightedIndex: K,
            selectedBranch: a,
            showBranchIcon: R,
            onSelect: bn,
            onHover: X
          },
          rowCount: St.length,
          rowHeight: kJr,
          overscanCount: 10,
          style: {
            height: Math.min(St.length * kJr, Tji),
            width: "100%"
          }
        })
      })]
    })]
  });
}, "SharedBranchPicker"));
CJr.displayName = "SharedBranchPicker", CTt(), Aa(), Li(), td();
function SJr(r) {
  const e = r.trim();
  if (e === "") return;
  if (!e.includes("://") && !e.startsWith("git@") && e.split("/").length === 2 && !(e.split("/")[0] ?? "").includes(".")) return new URL(`https://github.com/${e}`);
  const a = e.startsWith("git@") ? `https://${e.slice(4).replace(":", "/")}` : e.includes("://") ? e : `https://${e}`;
  try {
    return new URL(a);
  } catch {
    return;
  }
}
i(SJr, "parseRepositoryUrl");
function ftn(r) {
  const e = SJr(r);
  if (e === void 0) return;
  const a = e.hostname.toLowerCase();
  if (a === "origin.cursor.com" || a.endsWith(".origin.cursor.com")) return "origin";
  if (a === "github.com" || a.endsWith(".github.com")) return "github";
  if (a === "gitlab.com" || a.includes("gitlab")) return "gitlab";
  if (a === "dev.azure.com" || a.endsWith(".dev.azure.com") || a.endsWith(".visualstudio.com")) return "azure-devops";
  if (a === "bitbucket.org" || a.includes("bitbucket")) return "bitbucket";
}