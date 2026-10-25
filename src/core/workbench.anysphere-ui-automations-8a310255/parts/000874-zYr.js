function zYr(r) {
  return r.subActions !== void 0 && r.subActions.length > 0 ? N4(PYr, {
    action: {
      ...r,
      subActions: r.subActions
    }
  }, r.id) : N4(Bi.Item, {
    closeOnSelect: !1,
    disabled: r.disabled,
    ignoreSearch: !0,
    leading: r.icon,
    trailing: r.rightSlot,
    onSelect: () => {
      r.onClick?.();
    },
    selected: r.selected,
    children: r.label
  }, r.id);
}
i(zYr, "_temp3");
var BYr = "ad3ea84c-ede1-42fe-889a-16a8c94ccfdf";
function p0e(r, e) {
  const a = Ywi(6),
    [s, l] = e_i(r),
    u = Qwi(null);
  let p, m;
  a[0] !== e || a[1] !== r ? (p = i(() => (u.current !== null && clearTimeout(u.current), u.current = setTimeout(() => {
    l(r), u.current = null;
  }, e), () => {
    u.current !== null && (clearTimeout(u.current), u.current = null);
  }), "t0"), m = [r, e], a[0] = e, a[1] = r, a[2] = p, a[3] = m) : (p = a[2], m = a[3]), Jwi(p, m);
  let b;
  return a[4] !== s ? (b = [s], a[4] = s, a[5] = b) : b = a[5], b;
}
i(p0e, "useDebounceValue"), Aa(), Li(), Aa(), Li(), td();
var FPi = {
    base: {
      kVAEAm: "ui-1n2onr6",
      kY2c9j: "ui-1n327nk",
      k1xSpc: "ui-rvj5dj",
      kumcoG: "ui-1f6jiog",
      kGNEyG: "ui-7a106z",
      k1C7PZ: "ui-vptqrk",
      kaIpWk: "ui-1m7fhj7",
      kLKAdn: "ui-1ixg5z7",
      kpe85a: "ui-1y24n9h",
      kGO01o: "ui-hklatx",
      kE3dHu: "ui-zulhe0",
      $$css: !0
    }
  },
  OPi = {
    base: {
      kMEvc4: "ui-kxcvaj",
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-w4jnvo",
      kZKoxP: "ui-xk0z11",
      kmuXW: "ui-2lah0s",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kaIpWk: "ui-1043rbw",
      $$css: !0
    }
  },
  zPi = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kAzted: "ui-jwf9q1",
      kwnvtZ: "ui-1a02dak",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      kGuDYH: "ui-11wthnw",
      kLWn49: "ui-1ja60sm",
      $$css: !0
    }
  },
  BPi = {
    base: {
      kWkggS: "ui-qjnua1",
      $$css: !0
    }
  },
  qPi = {
    reveal: {
      kSiTet: "ui-g01cxk ui-25t5g8 ui-qcbql0 ui-2ckq7f ui-16g94mi",
      kmuXW: "ui-2lah0s",
      kfzvcC: "ui-1sw4l06",
      $$css: !0
    }
  },
  qYr = {
    base: {
      kMEvc4: "ui-kxcvaj",
      kMwMTN: "ui-1wd3ewq",
      kGuDYH: "ui-11wthnw",
      kLWn49: "ui-1ja60sm",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      $$css: !0
    }
  },
  UPi = {
    base: {
      k1xSpc: "ui-78zum5",
      kAzted: "ui-jwf9q1",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  GPi = {
    base: {
      kKVMdj: "ui-1ng7gr4",
      k44tkh: "ui-1q3qbx4",
      kyAemX: "ui-1debuo4",
      $$css: !0
    }
  },
  WPi = {
    base: {
      kMEvc4: "ui-kxcvaj",
      kMU2Ol: "ui-1i2u0d0",
      kGi1nM: "ui-ajh4z5",
      keD6RJ: "ui-zk5f4d",
      kIJCeq: "ui-kae8ry",
      kSMf97: "ui-19p4tfb",
      k1xSpc: "ui-jp7ctv",
      $$css: !0
    }
  };
function Yen(r) {
  const e = yAt(16);
  let a, s, l, u, p;
  e[0] !== r ? ({
    children: s,
    icon: l,
    ref: u,
    type: p,
    ...a
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = p === void 0 ? "button" : p;
  let b;
  e[6] !== l ? (b = TT("span", {
    className: "ui-kxcvaj ui-78zum5 ui-w4jnvo ui-xk0z11 ui-2lah0s ui-6s0dn4 ui-l56j7k ui-1043rbw",
    "data-slot": "icon",
    children: l
  }), e[6] = l, e[7] = b) : b = e[7];
  let g;
  e[8] !== s ? (g = TT("span", {
    className: "ui-78zum5 ui-euugli ui-jwf9q1 ui-1a02dak ui-6s0dn4 ui-pkkfsy ui-11wthnw ui-1ja60sm",
    "data-slot": "main",
    children: s
  }), e[8] = s, e[9] = g) : g = e[9];
  let _;
  return e[10] !== a || e[11] !== u || e[12] !== b || e[13] !== g || e[14] !== m ? (_ = wAt("button", {
    ...a,
    className: "ui-1n2onr6 ui-1n327nk ui-rvj5dj ui-1f6jiog ui-7a106z ui-vptqrk ui-1m7fhj7 ui-1ixg5z7 ui-1y24n9h ui-hklatx ui-zulhe0 ui-jyslct ui-h8yej3 ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-19aaqeu ui-7gh5u8 ui-jb2p0i ui-1qlqyl8 ui-1t35e8 ui-1pd3egz ui-15bjb6t ui-16tdsg8 ui-1ypdohk ui-tgyt42 ui-s2xxs2 ui-g3p6pi ui-6ekqhr ui-1k57tk5 ui-mfzh8g ui-1t137rt ui-9v5kkp ui-1uczgqu ui-1725o6r ui-1wfwxd8 ui-1w5wr0g",
    ref: u,
    type: m,
    "data-component": "automations-trigger-row-button",
    children: [b, g]
  }), e[10] = a, e[11] = u, e[12] = b, e[13] = g, e[14] = m, e[15] = _) : _ = e[15], _;
}
i(Yen, "TriggerRowButton");
function m0e(r) {
  const e = yAt(3),
    a = r.disabled === !0;
  let s;
  return e[0] !== r || e[1] !== a ? (s = TT($b, {
    ...r,
    "data-component": "automations-trigger-row-action",
    focusableWhenDisabled: a,
    rootStyle: qPi.reveal
  }), e[0] = r, e[1] = a, e[2] = s) : s = e[2], s;
}
i(m0e, "TriggerRowAction");
function I8(r) {
  const e = yAt(27),
    {
      icon: a,
      label: s,
      labelTooltip: l,
      labelSuffix: u,
      children: p,
      trailing: m,
      rootStyle: b,
      dimmed: g,
      hasError: _
    } = r,
    k = g === void 0 ? !1 : g,
    x = _ === void 0 ? !1 : _,
    C = k ? "true" : void 0;
  let E;
  e[0] !== k || e[1] !== x || e[2] !== b ? (E = Wr(Ne({
    rootClass: "ui-automations-trigger-row",
    stylexStyles: [FPi.base, !k && BPi.base, x && GPi.base, b],
    className: Wr("automations-trigger-row group", k ? "" : "automations-trigger-row--interactive", x && "automations-trigger-row--warn-flash")
  }).className, "ui--default-marker"), e[0] = k, e[1] = x, e[2] = b, e[3] = E) : E = e[3];
  let A;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (A = Ne({
    rootClass: "ui-automations-trigger-row__icon",
    stylexStyles: OPi.base,
    className: "automations-trigger-row__icon"
  }), e[4] = A) : A = e[4];
  let $;
  e[5] !== C || e[6] !== a ? ($ = TT("div", {
    className: A.className,
    "data-dimmed": C,
    children: a
  }), e[5] = C, e[6] = a, e[7] = $) : $ = e[7];
  let I;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (I = Ne({
    rootClass: "ui-automations-trigger-row__main",
    stylexStyles: zPi.base,
    className: "automations-trigger-row__main"
  }), e[8] = I) : I = e[8];
  let R;
  e[9] !== C || e[10] !== s || e[11] !== l ? (R = s !== "" && (l ? TT(hm, {
    content: l,
    placement: "top",
    openDelay: 200,
    children: TT("span", {
      className: Ne({
        rootClass: "ui-automations-trigger-row__label",
        stylexStyles: qYr.base,
        className: "automations-trigger-row__label"
      }).className,
      "data-dimmed": C,
      children: s
    })
  }) : TT("span", {
    className: Ne({
      rootClass: "ui-automations-trigger-row__label",
      stylexStyles: qYr.base,
      className: "automations-trigger-row__label"
    }).className,
    "data-dimmed": C,
    children: s
  })), e[9] = C, e[10] = s, e[11] = l, e[12] = R) : R = e[12];
  let M;
  e[13] !== p || e[14] !== C ? (M = p != null && TT("div", {
    className: Ne({
      rootClass: "ui-automations-trigger-row__children",
      stylexStyles: WPi.base,
      className: "automations-trigger-row__children"
    }).className,
    "data-dimmed": C,
    children: p
  }), e[13] = p, e[14] = C, e[15] = M) : M = e[15];
  let P;
  e[16] !== u || e[17] !== R || e[18] !== M ? (P = wAt("div", {
    className: I.className,
    children: [R, u, M]
  }), e[16] = u, e[17] = R, e[18] = M, e[19] = P) : P = e[19];
  let j;
  e[20] !== m ? (j = m != null && TT("div", {
    className: Ne({
      rootClass: "ui-automations-trigger-row__trailing",
      stylexStyles: UPi.base,
      className: "automations-trigger-row__trailing"
    }).className,
    children: m
  }), e[20] = m, e[21] = j) : j = e[21];
  let L;
  return e[22] !== j || e[23] !== E || e[24] !== $ || e[25] !== P ? (L = wAt("div", {
    className: E,
    "data-automations-trigger-row": "",
    children: [$, P, j]
  }), e[22] = j, e[23] = E, e[24] = $, e[25] = P, e[26] = L) : L = e[26], L;
}
i(I8, "TriggerRow"), oQn(), wTt(), xTt(), CTt(), aIe(), jY(), oIe(), sIe(), yB(), Aa(), Li(), oQn(), wTt(), xTt(), CTt(), Aa(), Li();
var QOe = 14,
  UYr = {
    tool: {
      kzqmXN: "ui-6jxa94",
      kZKoxP: "ui-1v9usgg",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-1mh7f6w",
      $$css: !0
    },
    mcp: {
      kzqmXN: "ui-6jxa94",
      kZKoxP: "ui-1v9usgg",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-1mh7f6w",
      $$css: !0
    }
  };
function $ee() {
  return UYr.tool;
}
i($ee, "automationsToolIconStyleForProps");
function GYr() {
  return UYr.mcp;
}
i(GYr, "automationsMcpIconStyleForProps");
function f0e() {
  return Ne({
    rootClass: "ui-automations-mcp-icon",
    stylexStyles: GYr(),
    className: "automations-mcp-icon"
  }).className;
}
i(f0e, "mcpToolIconClassName");
function h0e() {
  return Ne({
    rootClass: "ui-automations-tool-icon",
    stylexStyles: $ee(),
    className: "automations-tool-icon"
  }).className;
}
i(h0e, "defaultToolIconClassName");
function Jen() {
  const r = wYn(1);
  let e;
  return r[0] === Symbol.for("react.memo_cache_sentinel") ? (e = nB(Mn, {
    name: "git-branch",
    size: "base",
    color: "secondary"
  }), r[0] = e) : e = r[0], e;
}
i(Jen, "MergedGitTriggerIcon");
function WYr(r) {
  const e = wYn(7),
    {
      provider: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = h0e(), e[0] = s) : s = e[0];
  const l = s;
  switch (a) {
    case "github":
      {
        let u;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = nB(rIe, {
          size: 16,
          title: Fq.github,
          className: l
        }), e[1] = u) : u = e[1], u;
      }
    case "gitlab":
      {
        let u;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = nB(iIe, {
          size: 16,
          role: "img",
          "aria-label": Fq.gitlab,
          "aria-hidden": !1,
          className: l
        }), e[2] = u) : u = e[2], u;
      }
    case "azure-devops":
      {
        let u;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = nB(Mn, {
          name: "logo-azure-devops",
          size: "base",
          color: "secondary"
        }), e[3] = u) : u = e[3], u;
      }
    case "bitbucket":
      {
        let u;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = nB(yTt, {
          size: 16,
          title: Fq.bitbucket,
          className: l
        }), e[4] = u) : u = e[4], u;
      }
    case "origin":
      {
        let u;
        return e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = nB(Q$e, {
          size: 16,
          title: Fq.origin,
          className: l
        }), e[5] = u) : u = e[5], u;
      }
    case void 0:
      {
        let u;
        return e[6] === Symbol.for("react.memo_cache_sentinel") ? (u = nB(Mn, {
          name: "git-pull-request",
          size: "sm",
          color: "secondary"
        }), e[6] = u) : u = e[6], u;
      }
    default:
      return a;
  }
}
i(WYr, "ScmProviderIcon");
function HYr(r) {
  switch (r.kind) {
    case "category":
      return r.category.label;
    case "solo":
    case "match":
      return r.label;
    default:
      return r;
  }
}
i(HYr, "triggerRootRowLabel");
var X$ = Ne({
    rootClass: "ui-automations-tool-icon",
    stylexStyles: $ee(),
    className: "automations-tool-icon"
  }).className,
  Xq = [{
    label: "Draft opened",
    type: "git-draft-opened"
  }, {
    label: "Pull request...",
    items: [{
      label: "Opened",
      type: "git-pr-opened"
    }, {
      label: "Pushed",
      type: "git-pr-pushed"
    }, {
      label: "Merged",
      type: "git-pr-merged"
    }]
  }, {
    label: "Comment added",
    type: "git-pr-commented"
  }, {
    label: "New push to branch",
    type: "git-push"
  }],
  HPi = [{
    label: "Label change",
    type: "git-label"
  }, {
    label: "Checks completed",
    type: "git-ci-completed"
  }],
  VPi = [{
    label: "Label change",
    type: "git-label"
  }, {
    label: "PR approved",
    type: "git-pr-review-approved"
  }],
  ZPi = [{
    label: "PR approved",
    type: "git-pr-review-approved"
  }],
  KPi = [{
    label: "Issue comment",
    type: "git-issue-comment"
  }, {
    label: "PR review comment",
    type: "git-pr-review-comment"
  }, {
    label: "PR review submitted...",
    items: [{
      label: "Approved",
      type: "git-pr-review-approved"
    }, {
      label: "Changes requested",
      type: "git-pr-review-changes-requested"
    }, {
      label: "Commented",
      type: "git-pr-review-commented"
    }, {
      label: "Any review",
      type: "git-pr-review-any"
    }]
  }, {
    label: "Review thread...",
    items: [{
      label: "Resolved",
      type: "git-review-thread-resolved"
    }, {
      label: "Unresolved",
      type: "git-review-thread-unresolved"
    }, {
      label: "Any thread event",
      type: "git-review-thread-any"
    }]
  }, {
    label: "Workflow run completed...",
    items: [{
      label: "Success",
      type: "git-workflow-run-success"
    }, {
      label: "Failure",
      type: "git-workflow-run-failure"
    }, {
      label: "Cancelled",
      type: "git-workflow-run-cancelled"
    }, {
      label: "Any conclusion",
      type: "git-workflow-run-any"
    }]
  }];
function VYr(r) {
  const e = [{
      label: "New message in channel",
      type: "slack-message"
    }, {
      label: "Reaction added to message",
      type: "slack-reaction-added"
    }, {
      label: "Channel created",
      type: "slack-channel-created"
    }],
    a = [],
    s = r.forgeAgnosticMirrorsEnabled,
    l = Hk(Jen, {}),
    u = ["GitHub", "Origin"];
  (s ? r.mergedGitTriggerProvider === "github" : r.scmProviderConnections.github) && a.push({
    id: "github",
    label: s ? "Git trigger" : "GitHub",
    icon: s ? l : Hk(rIe, {
      size: 16,
      className: X$,
      "aria-hidden": !0
    }),
    ...(s ? {
      searchAliases: u
    } : {}),
    sections: [{
      items: Xq
    }, {
      title: "GitHub Only",
      items: [...HPi, ...KPi]
    }]
  }), r.scmProviderConnections.gitlab && a.push({
    id: "gitlab",
    label: "GitLab",
    icon: Hk(iIe, {
      size: 16,
      className: X$,
      "aria-hidden": !0
    }),
    ...(r.gitlabExtendedTriggersEnabled ? {
      sections: [{
        items: Xq
      }, {
        title: "GitLab Only",
        items: VPi
      }]
    } : {
      items: Xq
    })
  }), r.scmProviderConnections.azureDevops && a.push({
    id: "azure-devops",
    label: "Azure DevOps",
    icon: Hk(Mn, {
      name: "logo-azure-devops",
      size: "base",
      color: "secondary"
    }),
    items: Xq
  }), r.scmProviderConnections.bitbucket && a.push({
    id: "bitbucket",
    label: "Bitbucket",
    icon: Hk(yTt, {
      size: 16,
      className: X$,
      "aria-hidden": !0
    }),
    ...(r.bitbucketExtendedTriggersEnabled ? {
      sections: [{
        items: Xq
      }, {
        title: "Bitbucket Only",
        items: ZPi
      }]
    } : {
      items: Xq
    })
  }), (s ? r.mergedGitTriggerProvider === "origin" : r.scmProviderConnections.origin) && a.push({
    id: "origin",
    label: s ? "Git trigger" : "Origin",
    icon: s ? l : Hk(Q$e, {
      size: 16,
      className: X$,
      "aria-hidden": !0
    }),
    ...(s ? {
      searchAliases: u
    } : {}),
    items: Xq
  });
  const b = [{
    id: "scheduled",
    label: "Scheduled",
    icon: Hk(Mn, {
      name: "clock",
      size: "base",
      color: "secondary"
    }),
    items: [{
      label: "Hourly",
      type: "every-hour"
    }, {
      label: "Daily",
      type: "every-day"
    }, {
      label: "Weekly",
      type: "every-week"
    }, {
      label: "Custom (cron)",
      type: "custom"
    }]
  }, ...a, {
    id: "slack",
    label: "Slack",
    icon: Hk(nP, {
      className: X$,
      "aria-hidden": !0
    }),
    items: e
  }];
  return b.push({
    id: "microsoft-teams",
    label: "Microsoft Teams",
    icon: Hk(bB, {
      className: X$,
      "aria-hidden": !0
    }),
    items: [{
      label: "New message in channel",
      type: "microsoft-teams-message"
    }, {
      label: "Channel created",
      type: "microsoft-teams-channel-created"
    }]
  }), b.push({
    id: "sentry",
    label: "Sentry",
    icon: Hk(Eme, {
      className: X$,
      "aria-hidden": !0
    }),
    items: [{
      label: "Issue...",
      items: [{
        label: "Created",
        type: "sentry-issue-created"
      }, {
        label: "Resolved",
        type: "sentry-issue-resolved"
      }, {
        label: "Assigned",
        type: "sentry-issue-assigned"
      }, {
        label: "Archived",
        type: "sentry-issue-archived"
      }, {
        label: "Unresolved",
        type: "sentry-issue-unresolved"
      }]
    }, {
      label: "Any issue event",
      type: "sentry-issue-any"
    }]
  }, {
    id: "linear",
    label: "Linear",
    icon: Hk(Cme, {
      className: X$,
      "aria-hidden": !0
    }),
    items: [{
      label: "Issue...",
      items: [{
        label: "Created",
        type: "linear-issue-created"
      }, {
        label: "Status changed",
        type: "linear-status-changed"
      }]
    }, {
      label: "End of cycle",
      type: "linear-end-of-cycle"
    }]
  }, {
    id: "webhook",
    label: "Webhook Triggered",
    icon: Hk(Mn, {
      name: "plug",
      size: "base",
      color: "secondary"
    }),
    items: [{
      label: "Webhook Triggered",
      type: "webhook",
      disabled: r.hasWebhookTrigger,
      onSelect: r.onWebhookClick
    }]
  }, {
    id: "pagerduty",
    label: "PagerDuty",
    icon: Hk(Sme, {
      className: X$,
      "aria-hidden": !0
    }),
    items: [{
      label: "Incident...",
      items: [{
        label: "Triggered",
        type: "pagerduty-incident-triggered"
      }, {
        label: "Acknowledged",
        type: "pagerduty-incident-acknowledged"
      }, {
        label: "Resolved",
        type: "pagerduty-incident-resolved"
      }]
    }, {
      label: "Any incident event",
      type: "pagerduty-incident-any"
    }]
  }), b;
}
i(VYr, "buildCategories");
function ZYr(r) {
  return r.sections ? r.sections.flatMap(e => e.items) : r.items ?? [];
}
i(ZYr, "getAllItems");
function eze(r) {
  return mYt(r) ? r : void 0;
}
i(eze, "scmProviderForCategory");
function KYr(r) {
  const e = ZYr(r),
    a = e[0];
  return e.length === 1 && a != null && a.items == null ? a : null;
}
i(KYr, "soloLeaf");
function Qen(r, e, a) {
  return {
    kind: "match",
    id: `${r.label}-${a ?? ""}-${e.type ?? e.label}`,
    label: e.label,
    breadcrumb: a ? `${r.label} > ${a}` : r.label,
    icon: r.icon,
    item: e,
    scmProvider: eze(r.id)
  };
}
i(Qen, "matchRow");
function XYr(r, e) {
  const a = e.toLowerCase(),
    s = [];
  for (const l of r) {
    const u = l.label.toLowerCase().includes(a) || (l.searchAliases?.some(m => m.toLowerCase().includes(a)) ?? !1),
      p = l.sections ?? [{
        items: l.items ?? []
      }];
    for (const m of p) {
      const b = m.title?.toLowerCase().includes(a) ?? !1;
      for (const g of m.items) if (g.items) {
        const _ = g.label.replace(/\.{3}$/, "");
        for (const k of g.items) (u || b || g.label.toLowerCase().includes(a) || k.label.toLowerCase().includes(a)) && s.push(Qen(l, k, m.title ? `${m.title} > ${_}` : _));
      } else (u || b || g.label.toLowerCase().includes(a)) && s.push(Qen(l, g, m.title));
    }
  }
  return s;
}
i(XYr, "collectFlatMatches");
function etn(r, e) {
  return e.length > 0 ? XYr(r, e) : r.map(a => {
    const s = KYr(a);
    return s ? {
      kind: "solo",
      id: a.id,
      label: a.label,
      icon: a.icon,
      item: s,
      scmProvider: eze(a.id)
    } : {
      kind: "category",
      category: a
    };
  });
}
i(etn, "toTriggerRootCatalog");
var XPi = {
  github: !1,
  gitlab: !1,
  azureDevops: !1,
  bitbucket: !1,
  origin: !1
};
function tze(r, e, a) {
  (r.onSelect ?? (() => e(r.type, {
    scmProvider: a
  })))();
}
i(tze, "selectTriggerItem");
function ttn(r, e, a) {
  return W_(ln.Item, {
    disabled: r.disabled,
    onSelect: () => {
      tze(r, e, a);
    },
    children: r.label
  }, r.type ?? r.label);
}
i(ttn, "renderLeafItem");
function ntn(r, e, a) {
  return r.map(s => s.items ? dY(ln.SubMenu, {
    children: [W_(ln.SubMenuTrigger, {
      children: s.label
    }), W_(ln.SubMenuContent, {
      "aria-label": s.label,
      children: s.items.map(l => ttn(l, e, a))
    })]
  }, s.label) : ttn(s, e, a));
}
i(ntn, "renderItems");
function YYr(r, e) {
  const a = eze(r.id);
  if (r.sections) {
    const s = [];
    for (const l of r.sections) {
      const u = ntn(l.items, e, a);
      if (l.title == null) {
        s.push(u);
        continue;
      }
      s.push(W_(ln.Section, {
        title: l.title,
        children: u
      }, l.title));
    }
    return s;
  }
  return ntn(r.items ?? [], e, a);
}
i(YYr, "renderCategoryContent");
function JYr(r, e, a) {
  switch (r.kind) {
    case "category":
      return dY(mn.SubMenu, {
        children: [W_(mn.SubMenuTrigger, {
          leading: r.category.icon,
          value: r,
          children: r.category.label
        }), W_(mn.SubMenuContent, {
          "aria-label": r.category.label,
          children: YYr(r.category, e)
        })]
      }, r.category.id);
    case "solo":
      return W_(mn.Item, {
        disabled: r.item.disabled,
        leading: r.icon,
        value: r,
        onSelect: () => {
          tze(r.item, e, r.scmProvider);
        },
        children: r.label
      }, r.id);
    case "match":
      return W_(mn.Item, {
        "aria-label": `${r.breadcrumb} > ${r.label}`,
        disabled: r.item.disabled,
        leading: r.icon,
        value: r,
        onSelect: () => {
          tze(r.item, e, r.scmProvider);
        },
        children: dY("span", {
          className: "ui-t0psk2 ui-euugli",
          children: [dY("span", {
            className: "ui-4b2ntj",
            children: [u6(r.breadcrumb, a), " > "]
          }), u6(r.label, a)]
        })
      }, r.id);
    default:
      return r;
  }
}
i(JYr, "renderRootRow");
function QYr(r) {
  const e = r_i(27),
    {
      onAddTrigger: a,
      onWebhookClick: s,
      hasWebhookTrigger: l,
      scmProviderConnections: u,
      gitlabExtendedTriggersEnabled: p,
      bitbucketExtendedTriggersEnabled: m,
      forgeAgnosticMirrorsEnabled: b,
      mergedGitTriggerProvider: g
    } = r,
    _ = u === void 0 ? XPi : u,
    k = p === void 0 ? !1 : p,
    x = m === void 0 ? !1 : m,
    C = b === void 0 ? !1 : b,
    [E, A] = i_i("");
  let $;
  e[0] !== x || e[1] !== C || e[2] !== k || e[3] !== l || e[4] !== g || e[5] !== s || e[6] !== _ ? ($ = VYr({
    hasWebhookTrigger: l,
    onWebhookClick: s,
    scmProviderConnections: _,
    gitlabExtendedTriggersEnabled: k,
    bitbucketExtendedTriggersEnabled: x,
    forgeAgnosticMirrorsEnabled: C,
    mergedGitTriggerProvider: g
  }), e[0] = x, e[1] = C, e[2] = k, e[3] = l, e[4] = g, e[5] = s, e[6] = _, e[7] = $) : $ = e[7];
  const I = $;
  let R;
  e[8] !== I ? (R = etn(I, ""), e[8] = I, e[9] = R) : R = e[9];
  const M = R;
  let P;
  e[10] !== I || e[11] !== E ? (P = etn(I, E), e[10] = I, e[11] = E, e[12] = P) : P = e[12];
  const j = P;
  let L;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (L = i(V => {
    V || A("");
  }, "t8"), e[13] = L) : L = e[13];
  let z;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (z = W_(mn.Trigger, {
    children: W_(Yen, {
      "aria-label": "Add Trigger",
      "data-vr": "add-trigger",
      icon: W_(Mn, {
        name: "add",
        size: "base"
      }),
      children: "Add Trigger"
    })
  }), e[14] = z) : z = e[14];
  let B;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (B = W_(mn.Input, {
    placeholder: "Search Triggers..."
  }), e[15] = B) : B = e[15];
  let F;
  e[16] !== a || e[17] !== E ? (F = W_(mn.List, {
    children: V => JYr(V, a, E)
  }), e[16] = a, e[17] = E, e[18] = F) : F = e[18];
  let q;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (q = W_(mn.EmptyState, {
    children: "No triggers found"
  }), e[19] = q) : q = e[19];
  let H;
  e[20] !== F ? (H = dY(mn.Content, {
    "aria-label": "Triggers",
    maxHeight: 420,
    placement: "bottom-start",
    width: 280,
    children: [B, F, q]
  }), e[20] = F, e[21] = H) : H = e[21];
  let Z;
  return e[22] !== M || e[23] !== j || e[24] !== E || e[25] !== H ? (Z = dY(mn.Root, {
    filteredItems: j,
    inputValue: E,
    items: M,
    itemToStringLabel: HYr,
    mode: "action",
    onInputValueChange: A,
    onOpenChange: L,
    children: [z, H]
  }), e[22] = M, e[23] = j, e[24] = E, e[25] = H, e[26] = Z) : Z = e[26], Z;
}
i(QYr, "AddTriggerMenu"), Aa(), Li();
var YPi = {
  base: {
    k1xSpc: "ui-3nfvp2",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-11twubx",
    $$css: !0
  }
};
function eJr() {
  return YPi.base;
}
i(eJr, "connectIntegrationButtonContentStyleForProps");
var JPi = 3e4;
function rtn(r) {
  const e = _Yn(15),
    {
      kind: a,
      onConnect: s,
      onError: l,
      disabled: u,
      label: p,
      busyLabel: m
    } = r,
    b = p === void 0 ? "Connect" : p,
    g = m === void 0 ? "Connecting..." : m,
    [_, k] = s_i(!1),
    x = vYn(null),
    C = vYn(0);
  let E, A;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (E = i(() => () => {
    x.current !== null && clearTimeout(x.current);
  }, "t3"), A = [], e[0] = E, e[1] = A) : (E = e[0], A = e[1]), o_i(E, A);
  let $;
  e[2] !== a || e[3] !== s || e[4] !== l ? ($ = i(() => {
    const q = C.current + 1;
    C.current = q, k(!0), x.current = setTimeout(() => {
      C.current === q && (k(!1), x.current = null, C.current = q + 1);
    }, JPi), Promise.resolve().then(() => s(a)).catch(H => {
      C.current === q && l?.(H);
    }).finally(() => {
      C.current === q && (x.current !== null && (clearTimeout(x.current), x.current = null), k(!1));
    });
  }, "t5"), e[2] = a, e[3] = s, e[4] = l, e[5] = $) : $ = e[5];
  const I = $;
  let R;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (R = Ne({
    rootClass: "ui-automations-row-button",
    stylexStyles: qC(),
    className: "automations-row-button"
  }), e[6] = R) : R = e[6];
  const M = R.className,
    P = u === !0 || _;
  let j;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (j = Ne({
    rootClass: "ui-connect-integration-button-content",
    stylexStyles: eJr(),
    className: "connect-integration-button-content"
  }), e[7] = j) : j = e[7];
  const L = _ ? g : b;
  let z;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (z = _At(Mn, {
    name: "arrow-right-up",
    size: "base"
  }), e[8] = z) : z = e[8];
  let B;
  e[9] !== L ? (B = c_i("span", {
    className: j.className,
    children: [L, z]
  }), e[9] = L, e[10] = B) : B = e[10];
  let F;
  return e[11] !== I || e[12] !== B || e[13] !== P ? (F = _At($a, {
    variant: "primary",
    tone: "monochrome",
    size: "md",
    className: M,
    onClick: I,
    disabled: P,
    children: B
  }), e[11] = I, e[12] = B, e[13] = P, e[14] = F) : F = e[14], F;
}
i(rtn, "ConnectIntegrationButtonBase");
function Iee(r) {
  const e = _Yn(9),
    {
      kind: a,
      disabled: s,
      label: l,
      busyLabel: u
    } = r,
    p = L0();
  let m;
  e[0] !== p.toast ? (m = i(() => {
    p.toast.error("Failed to connect integration");
  }, "t1"), e[0] = p.toast, e[1] = m) : m = e[1];
  let b;
  return e[2] !== u || e[3] !== s || e[4] !== a || e[5] !== l || e[6] !== p.integrationAuth.onConnect || e[7] !== m ? (b = _At(rtn, {
    kind: a,
    onConnect: p.integrationAuth.onConnect,
    onError: m,
    disabled: s,
    label: l,
    busyLabel: u
  }), e[2] = u, e[3] = s, e[4] = a, e[5] = l, e[6] = p.integrationAuth.onConnect, e[7] = m, e[8] = b) : b = e[8], b;
}
i(Iee, "ConnectIntegrationButton"), aIe(), jY(), oIe(), sIe(), yB(), Aa();
function N8(r) {
  const e = l_i(16),
    {
      triggerType: a,
      className: s
    } = r;
  let l;
  e[0] !== s ? (l = s ?? h0e(), e[0] = s, e[1] = l) : l = e[1];
  const u = l;
  switch (a) {
    case "git":
      {
        let p;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (p = $T(Mn, {
          name: "git-merge",
          size: "base",
          color: "secondary"
        }), e[2] = p) : p = e[2], p;
      }
    case "slack":
    case "slackChannelCreated":
    case "slackReactionAdded":
      {
        let p;
        return e[3] !== u ? (p = $T(nP, {
          className: u
        }), e[3] = u, e[4] = p) : p = e[4], p;
      }
    case "microsoftTeams":
    case "microsoftTeamsChannelCreated":
    case "microsoft_teams":
      {
        let p;
        return e[5] !== u ? (p = $T(bB, {
          className: u
        }), e[5] = u, e[6] = p) : p = e[6], p;
      }
    case "linear":
      {
        let p;
        return e[7] !== u ? (p = $T(Cme, {
          className: u
        }), e[7] = u, e[8] = p) : p = e[8], p;
      }
    case "pagerduty":
      {
        let p;
        return e[9] !== u ? (p = $T(Sme, {
          className: u
        }), e[9] = u, e[10] = p) : p = e[10], p;
      }
    case "sentry":
      {
        let p;
        return e[11] !== u ? (p = $T(Eme, {
          className: u
        }), e[11] = u, e[12] = p) : p = e[12], p;
      }
    case "cron":
      {
        let p;
        return e[13] === Symbol.for("react.memo_cache_sentinel") ? (p = $T(Mn, {
          name: "clock",
          size: "base",
          color: "secondary"
        }), e[13] = p) : p = e[13], p;
      }
    case "webhook":
      {
        let p;
        return e[14] === Symbol.for("react.memo_cache_sentinel") ? (p = $T(Mn, {
          name: "plug",
          size: "base",
          color: "secondary"
        }), e[14] = p) : p = e[14], p;
      }
    default:
      {
        let p;
        return e[15] === Symbol.for("react.memo_cache_sentinel") ? (p = $T(Mn, {
          name: "clock",
          size: "base",
          color: "secondary"
        }), e[15] = p) : p = e[15], p;
      }
  }
}
i(N8, "TriggerIcon");
function tJr(r) {
  const e = u_i(64),
    {
      data: a,
      currentUserGithubUsername: s,
      githubUserSuggestions: l,
      isLoadingGithubUsers: u,
      onEngageGithubUserSuggestions: p,
      onUpdate: m,
      includeTeamOwnedRepos: b,
      isTeamAdmin: g,
      teamScopeOnly: _,
      hasError: k,
      RepositoryDropdown: x
    } = r;
  let C;
  e[0] !== l ? (C = l === void 0 ? [] : l, e[0] = l, e[1] = C) : C = e[1];
  const E = C,
    A = u === void 0 ? !1 : u,
    $ = k === void 0 ? !1 : k;
  let I;
  e[2] !== a.repos[0] || e[3] !== a.repos.length ? (I = a.repos.length === 0 ? "Select Repos" : a.repos.length === 1 ? Yy(a.repos[0]) : `${a.repos.length} repos`, e[2] = a.repos[0], e[3] = a.repos.length, e[4] = I) : I = e[4];
  const R = I;
  let M;
  e[5] !== a.repos ? (M = a.repos.length === 0 ? "" : a.repos.length === 1 ? a.repos[0] : a.repos.join(", "), e[5] = a.repos, e[6] = M) : M = e[6];
  const P = M,
    j = a.commentContains !== "",
    L = j ? a.commentContainsIsRegex ? `Matching /${a.commentContains}/` : `Matching "${a.commentContains}"` : "Any Comment",
    z = j ? "wide" : "narrow";
  let B;
  e[7] !== L || e[8] !== z ? (B = IT(ln.Trigger, {
    children: IT(Rs, {
      label: L,
      truncateLabel: !0,
      width: z
    })
  }), e[7] = L, e[8] = z, e[9] = B) : B = e[9];
  let F;
  e[10] !== a || e[11] !== m ? (F = i(pe => m(WFe(a, {
    commentContains: pe
  })), "t9"), e[10] = a, e[11] = m, e[12] = F) : F = e[12];
  const q = a.commentContainsIsRegex ? "Regex..." : "Keyword...";
  let H;
  e[13] !== a.commentContains || e[14] !== q || e[15] !== F ? (H = IT(ln.Input, {
    value: a.commentContains,
    onChange: F,
    placeholder: q,
    "aria-label": "Comment filter"
  }), e[13] = a.commentContains, e[14] = q, e[15] = F, e[16] = H) : H = e[16];
  let Z;
  e[17] !== a || e[18] !== m ? (Z = i(pe => m(WFe(a, {
    commentContainsIsRegex: pe
  })), "t12"), e[17] = a, e[18] = m, e[19] = Z) : Z = e[19];
  let V;
  e[20] !== a.commentContainsIsRegex || e[21] !== Z ? (V = IT(ln.SwitchItem, {
    checked: a.commentContainsIsRegex,
    onChange: Z,
    children: "Use Regex"
  }), e[20] = a.commentContainsIsRegex, e[21] = Z, e[22] = V) : V = e[22];
  let K;
  e[23] !== H || e[24] !== V ? (K = IT(ln.Content, {
    "aria-label": "Issue comment filter",
    header: H,
    children: V
  }), e[23] = H, e[24] = V, e[25] = K) : K = e[25];
  let X;
  e[26] !== K || e[27] !== B ? (X = kYn(ln, {
    children: [B, K]
  }), e[26] = K, e[27] = B, e[28] = X) : X = e[28];
  let J;
  e[29] !== a || e[30] !== m ? (J = i(pe => m(WFe(a, {
    commenterAllowlist: pe
  })), "t16"), e[29] = a, e[30] = m, e[31] = J) : J = e[31];
  let te;
  e[32] !== s || e[33] !== a.commenterAllowlist || e[34] !== E || e[35] !== A || e[36] !== p || e[37] !== J ? (te = IT(dee, {
    allowlist: a.commenterAllowlist,
    currentUserGithubUsername: s,
    githubUserSuggestions: E,
    isLoadingGithubUsers: A,
    onEngageGithubUserSuggestions: p,
    onUpdate: J,
    prefixLabel: "by",
    allLabel: "Anyone"
  }), e[32] = s, e[33] = a.commenterAllowlist, e[34] = E, e[35] = A, e[36] = p, e[37] = J, e[38] = te) : te = e[38];
  let ne;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (ne = IT(oc, {
    children: "on issue in"
  }), e[39] = ne) : ne = e[39];
  let ie, W;
  e[40] !== a || e[41] !== m ? (ie = i(pe => m(PWr(a, pe)), "t19"), W = i(pe => m(jWr(a, y8(a.repos, pe))), "t20"), e[40] = a, e[41] = m, e[42] = ie, e[43] = W) : (ie = e[42], W = e[43]);
  const oe = a.repos.length === 0 ? "Select Repos" : a.repos.length === 1 ? a.repos[0] : `${a.repos.length} repos`,
    le = $ && a.repos.length === 0 ? "warning" : a.repos.length === 0 ? "secondary" : void 0;
  let Q;
  e[44] !== a.repos.length || e[45] !== $ || e[46] !== R || e[47] !== P ? (Q = i(pe => {
    const {
      ref: ye,
      onClick: ue,
      isOpen: ge
    } = pe;
    return IT(Rs, {
      ref: ye,
      onClick: ue,
      isOpen: ge,
      label: R,
      placeholder: a.repos.length === 0,
      tone: $ && a.repos.length === 0 ? "warning" : void 0,
      tooltip: P
    });
  }, "t23"), e[44] = a.repos.length, e[45] = $, e[46] = R, e[47] = P, e[48] = Q) : Q = e[48];
  let ce;
  e[49] !== x || e[50] !== a.repos || e[51] !== b || e[52] !== g || e[53] !== ie || e[54] !== W || e[55] !== oe || e[56] !== le || e[57] !== Q || e[58] !== _ ? (ce = IT(x, {
    multiSelect: !0,
    selectedRepos: a.repos,
    onRepoSelect: ie,
    onRepoDeselect: W,
    placeholderText: oe,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: b,
    isTeamAdmin: g,
    teamScopeOnly: _,
    mobileTriggerTone: le,
    renderTrigger: Q
  }), e[49] = x, e[50] = a.repos, e[51] = b, e[52] = g, e[53] = ie, e[54] = W, e[55] = oe, e[56] = le, e[57] = Q, e[58] = _, e[59] = ce) : ce = e[59];
  let de;
  return e[60] !== X || e[61] !== te || e[62] !== ce ? (de = kYn(d_i, {
    children: [X, te, ne, ce]
  }), e[60] = X, e[61] = te, e[62] = ce, e[63] = de) : de = e[63], de;
}
i(tJr, "InlineGitIssueCommentConfig");
function nJr(r) {
  const e = [];
  return r.onApproved && e.push("Approved"), r.onChangesRequested && e.push("Changes Requested"), r.onCommented && e.push("Commented"), e.length === 0 ? "Select state" : e.length === 1 ? e[0] : e.length === 3 ? "Any review" : e.join(" or ");
}
i(nJr, "buildStateSummary");