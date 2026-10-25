function Yy(r) {
  const e = r.lastIndexOf("/");
  return e >= 0 ? r.slice(e + 1) : r;
}
i(Yy, "formatRepoDisplayName");
function VC() {
  try {
    const p = new Intl.DateTimeFormat("en-US", {
      timeZoneName: "short"
    }).formatToParts(new Date()).find(m => m.type === "timeZoneName");
    if (p !== void 0) return p.value;
  } catch {}
  const r = new Date().getTimezoneOffset(),
    e = r <= 0 ? "+" : "-",
    a = Math.abs(r),
    s = Math.floor(a / 60),
    l = a % 60;
  return `UTC${e}${s}${l > 0 ? `:${l.toString().padStart(2, "0")}` : ""}`;
}
i(VC, "getLocalTimezoneAbbreviation");
var aTi = {
    approvePr: "Approve PR",
    gitPr: "Open PR",
    manageCheckRun: "Manage Check",
    mcp: "MCP",
    microsoftTeams: "Send Teams",
    prComment: "PR Comment",
    readMicrosoftTeams: "Read Teams",
    readSlack: "Read Slack",
    requestReviewers: "Request Reviewers",
    resolveReviewThreads: "Resolve Threads",
    slack: "Send Slack",
    webhook: "Webhook"
  },
  oTi = {
    cron: "Scheduled",
    github: "GitHub",
    slack: "Slack",
    microsoftTeams: "Microsoft Teams",
    linear: "Linear",
    pagerduty: "PagerDuty",
    sentry: "Sentry",
    datadog: "Datadog",
    notion: "Notion",
    figma: "Figma",
    mcp: "MCP",
    webhook: "Webhook"
  },
  sTi = new Set(["slack", "microsoftTeams"]),
  cTi = new Set(["readSlack", "readMicrosoftTeams"]),
  lTi = [["datadog", "datadog"], ["sentry", "sentry"], ["pagerduty", "pagerduty"], ["linear", "linear"], ["slack", "slack"], ["microsoft", "microsoftTeams"], ["teams", "microsoftTeams"], ["github", "github"], ["notion", "notion"], ["figma", "figma"]];
function Jy(r) {
  return {
    kind: r,
    label: oTi[r]
  };
}
i(Jy, "logo");
function qOr(r) {
  return Jy(r);
}
i(qOr, "getTemplateToolLogo");
function $Kt(r) {
  const e = r?.trim();
  if (e === void 0 || e === "") return Jy("mcp");
  const a = e.toLowerCase();
  for (const [s, l] of lTi) if (a.includes(s)) return Jy(l);
  return {
    kind: "mcp",
    label: e
  };
}
i($Kt, "resolveNamedMcpLogo");
function UOr(r) {
  switch (r.kind) {
    case "cron":
      return Jy("cron");
    case "gitPullRequest":
    case "gitPush":
    case "gitCiCompleted":
    case "gitLabel":
    case "gitIssueComment":
    case "gitPullRequestReviewComment":
    case "gitPullRequestReview":
    case "gitReviewThread":
    case "gitWorkflowRun":
      return Jy("github");
    case "slackMessage":
    case "slackReactionAdded":
    case "slackChannelCreated":
      return Jy("slack");
    case "microsoftTeamsMessage":
    case "microsoftTeamsChannelCreated":
      return Jy("microsoftTeams");
    case "linear":
      return Jy("linear");
    case "pagerduty":
      return Jy("pagerduty");
    case "sentry":
      return Jy("sentry");
    case "webhook":
      return Jy("webhook");
    case "unknown":
      return null;
    default:
      return r;
  }
}
i(UOr, "getTriggerLogo");
function GOr(r) {
  switch (r.kind) {
    case "gitPr":
    case "prComment":
    case "requestReviewers":
      return Jy("github");
    case "slack":
    case "readSlack":
      return Jy("slack");
    case "microsoftTeams":
    case "readMicrosoftTeams":
      return Jy("microsoftTeams");
    case "mcp":
      return $Kt(r.server?.name);
    case "unknown":
      return r.wireCase === "manageCheckRun" || r.wireCase === "approvePr" || r.wireCase === "resolveReviewThreads" ? Jy("github") : null;
    default:
      return r;
  }
}
i(GOr, "getActionLogo");
function WOr(r, e) {
  if (r.kind === "mcp") {
    const s = r.server?.name?.trim();
    return s !== void 0 && s !== "" ? s : "MCP";
  }
  const a = r.kind === "unknown" ? r.wireCase : r.kind;
  return a !== void 0 ? aTi[a] ?? e.label : e.label;
}
i(WOr, "getTemplateActionShortLabel");
function IKt(r) {
  return r.kind === "mcp" ? `${r.kind}:${r.label.toLowerCase()}` : r.kind;
}
i(IKt, "logoKey");
function NKt(r) {
  return sTi.has(r.kind);
}
i(NKt, "isSendAction");
function RKt(r) {
  return cTi.has(r.kind);
}
i(RKt, "isReadHelperAction");
function HOr(r) {
  const e = MKt(r),
    a = e === null ? null : IKt(e),
    s = [];
  for (const m of r.workflow?.actions ?? []) {
    const b = GOr(m);
    b !== null && s.push({
      action: m,
      logo: b
    });
  }
  if (s.length === 0) return null;
  const l = i(m => m.action.kind === "mcp" && a !== null && IKt(m.logo) === a, "isDuplicateTriggerMcp"),
    u = s.filter(m => !NKt(m.action) && !RKt(m.action)),
    p = u.find(m => !l(m)) ?? s.find(m => NKt(m.action)) ?? u[0] ?? s.find(m => RKt(m.action)) ?? s[0];
  return {
    logo: p.logo,
    label: WOr(p.action, p.logo)
  };
}
i(HOr, "getPrimaryTemplateAction");
function MKt(r) {
  const e = r.workflow?.triggers[0];
  return e === void 0 ? null : UOr(e);
}
i(MKt, "getTemplateTriggerLogo");
function VOr(r) {
  switch (r.activityFilter) {
    case "merged":
      return "pr-merged";
    case "commented":
      return "pr-commented";
    case "opened":
      return "pr-opened";
    case "draftOpened":
      return "draft-opened";
    case "pushed":
      return "pr-pushed";
    case "labeled":
    case "unlabeled":
    case void 0:
      break;
    default:
      return r.activityFilter;
  }
  return !r.ignoreDraftPrs && r.onlyOnce ? "draft-opened" : r.ignoreDraftPrs && r.onlyOnce ? "pr-opened" : "pr-pushed";
}
i(VOr, "getDraftGitPrSubtype");
function ZOr(r) {
  switch (r.kind) {
    case "cron":
      {
        const e = Pq(r.expression),
          {
            hour: a,
            dayOfWeek: s,
            minute: l
          } = JDe(r.expression),
          u = `${a.toString().padStart(2, "0")}:${l.toString().padStart(2, "0")}`;
        switch (e) {
          case "every-hour":
            return "Every hour";
          case "every-day":
            return `Every day at ${u} ${VC()}`;
          case "every-week":
            return `Every ${ej[s]} at ${u} ${VC()}`;
          case "custom":
            return "Custom schedule";
          default:
            return e;
        }
      }
    case "gitPullRequest":
      return fKt[VOr(r)];
    case "gitLabel":
      return "Label";
    case "gitPush":
      return "Push";
    case "gitCiCompleted":
      return "Checks completed";
    case "gitIssueComment":
      return "Issue comment";
    case "gitPullRequestReviewComment":
      return "PR review comment";
    case "gitPullRequestReview":
      {
        const e = [];
        return r.onApproved && e.push("approved"), r.onChangesRequested && e.push("changes requested"), r.onCommented && e.push("commented"), e.length === 1 ? `PR review ${e[0]}` : "PR review submission";
      }
    case "gitReviewThread":
      return r.onResolved && !r.onUnresolved ? "Review thread resolved" : !r.onResolved && r.onUnresolved ? "Review thread unresolved" : "Review thread";
    case "gitWorkflowRun":
      return "Workflow run completed";
    case "slackMessage":
      return "New message in channel";
    case "slackReactionAdded":
      return "Reaction added to message";
    case "microsoftTeamsMessage":
      return "New message in Teams channel";
    case "microsoftTeamsChannelCreated":
      return "Channel created";
    case "slackChannelCreated":
      return "Channel created";
    case "linear":
      {
        const e = r.event;
        switch (e.kind) {
          case "issueCreated":
            return l1e.issue_created;
          case "statusChanged":
            return l1e.status_changed;
          case "endOfCycle":
            return l1e.end_of_cycle;
          case "unrecognized":
            return "Linear event";
          default:
            return e;
        }
      }
    case "webhook":
      return "Webhook";
    case "pagerduty":
      {
        const e = r.event;
        switch (e) {
          case "incidentTriggered":
            return Mq.incident_triggered;
          case "incidentAcknowledged":
            return Mq.incident_acknowledged;
          case "incidentResolved":
            return Mq.incident_resolved;
          case "incidentEscalated":
            return Mq.incident_escalated;
          case "incidentAny":
            return Mq.incident_any;
          case "unrecognized":
            return "PagerDuty incident";
          default:
            return e;
        }
      }
    case "sentry":
      {
        const e = r.event;
        switch (e) {
          case "issueCreated":
            return QP.issue_created;
          case "issueResolved":
            return QP.issue_resolved;
          case "issueAssigned":
            return QP.issue_assigned;
          case "issueArchived":
            return QP.issue_archived;
          case "issueUnresolved":
            return QP.issue_unresolved;
          case "issueAny":
            return QP.issue_any;
          case "unrecognized":
            return "Sentry issue";
          default:
            return e;
        }
      }
    case "unknown":
      return "Invalid trigger";
    default:
      return r;
  }
}
i(ZOr, "getDraftTriggerLabel");
function KOr(r) {
  return r.kind === "cron" ? "Scheduled" : ZOr(r);
}
i(KOr, "getTemplateCardTriggerLabel"), nIe();
var XOr = ["lightning", "sparkle", "star", "bug", "moon", "cloud", "heart", "shield"];
function PKt(r) {
  return XOr[XDe(r)];
}
i(PKt, "getTemplateFallbackIcon");
function rFe(r) {
  return kTt[r] !== xme[r];
}
i(rFe, "hasDistinctFilledGlyph");
var YOr = {
  "add test coverage": "check-circle",
  "assign pr reviewers": "git-pull-request",
  "clean up feature flags": "flag",
  "find critical bugs": "bug",
  "find vulnerabilities": "shield",
  "fix bugs reported in slack": "chat-bubble",
  "fix ci failures": "gear",
  "generate docs": "book-open",
  "investigate pagerduty incidents": "exclamation-circle",
  "investigate sentry issues": "issues",
  "investigate top datadog errors": "chart-pie",
  "monitor engineering invariants": "eye",
  "monitor environment build health": "shield-check",
  "prepare anyone onboarding session": "compass",
  "remediate dependency vulnerabilities": "cube-nodes",
  "scan codebase for vulnerabilities": "magnifying-glass",
  "summarize changes daily": "mail",
  "triage linear issues": "list-todo"
};
function JOr(r) {
  if (r === void 0) return;
  const e = r.toLowerCase().trim();
  if (e === "") return;
  const a = YOr[e];
  if (a !== void 0) return rFe(a) ? a : void 0;
}
i(JOr, "getTemplateNameOverride");
function jKt(r) {
  const e = JOr(r.name);
  if (e !== void 0) return e;
  const a = r.icon;
  return a !== void 0 && eIe(a) && rFe(a) ? a : PKt(r.id);
}
i(jKt, "resolveTemplateFilledIcon");
var uTi = {
  base: {
    kVAEAm: "ui-1n2onr6",
    k1xSpc: "ui-1lliihq",
    kzqmXN: "ui-h8yej3",
    kkrTdU: "ui-1ypdohk",
    kysU6D: "ui-jyslct",
    kEafiO: "ui-972fbf",
    kWqL5O: "ui-gfja2r",
    kt9PQ7: "ui-1qhh985",
    kZ1KPB: "ui-yj58a3",
    kaIpWk: "ui-1pkpdue",
    kWkggS: "ui-f1vpex",
    kGVxlE: "ui-cxb6k5 ui-jzt0fm",
    kLKAdn: "ui-t9g0qb",
    kpe85a: "ui-10cfkro",
    kGO01o: "ui-20eq2h",
    kE3dHu: "ui-193t4r6",
    kMwMTN: "ui-1heor9g",
    kVVagm: "ui-ln7xf2",
    k9WMMc: "ui-dpxx8g",
    kmkexE: "ui-4s90tq",
    $$css: !0
  }
};
function QOr() {
  return uTi.base;
}
i(QOr, "automationsTemplateCardStyleForProps");
var dTi = {
  base: {
    kfzvcC: "ui-47corl",
    kVAEAm: "ui-1n2onr6",
    kY2c9j: "ui-htitgo",
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kzqmXN: "ui-h8yej3",
    k7Eaqz: "ui-euugli",
    kGNEyG: "ui-1qjc9v5",
    kMwMTN: "ui-1heor9g",
    $$css: !0
  }
};
function ezr() {
  return dTi.base;
}
i(ezr, "automationsTemplateCardBodyStyleForProps");
var pTi = {
  base: {
    k1xSpc: "ui-78zum5",
    k7Eaqz: "ui-euugli",
    kzqmXN: "ui-h8yej3",
    kUk6DE: "ui-98rzlu",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-195vfkc",
    $$css: !0
  }
};
function tzr() {
  return pTi.base;
}
i(tzr, "automationsTemplateCardContentStyleForProps");
var mTi = {
  base: {
    k1xSpc: "ui-78zum5",
    k7Eaqz: "ui-euugli",
    kGNEyG: "ui-1cy8zhl",
    kOIVth: "ui-ehausa",
    k1K539: "ui-at24cr",
    $$css: !0
  }
};
function nzr() {
  return mTi.base;
}
i(nzr, "automationsTemplateCardTitleRowStyleForProps");
var fTi = {
  base: {
    k7Eaqz: "ui-euugli",
    k1xSpc: "ui-104kibb",
    kgKLqz: "ui-1ua5tub",
    kJFfOR: "ui-1h7i4cw",
    kdZRtv: "ui-1l13ptj",
    kVQacm: "ui-b3r6kr",
    kg5iWk: "ui-lyipyv",
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-11wthnw",
    kLWn49: "ui-1ja60sm",
    $$css: !0
  }
};
function rzr() {
  return fTi.base;
}
i(rzr, "automationsTemplateCardDescriptionStyleForProps");
var hTi = {
  base: {
    k7Eaqz: "ui-euugli",
    kUk6DE: "ui-98rzlu",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kMwMTN: "ui-1wd3ewq",
    kGuDYH: "ui-11wthnw",
    k63SB2: "ui-20ajya",
    kLWn49: "ui-1ja60sm",
    kg5iWk: "ui-lyipyv",
    khDVqt: "ui-uxw1ft",
    $$css: !0
  }
};
function izr() {
  return hTi.base;
}
i(izr, "automationsTemplateCardNameStyleForProps");
var azr = {
  base: {
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-6jxa94",
    kZKoxP: "ui-1v9usgg",
    kmuXW: "ui-2lah0s",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-l56j7k",
    kMwMTN: "ui-xvqh51",
    $$css: !0
  }
};
function LKt() {
  return azr.base;
}
i(LKt, "automationsTemplateCardToolLogoStyleForProps");
function DKt() {
  return azr.base;
}
i(DKt, "automationsTemplateCardToolLogoBrandStyleForProps");
var gTi = {
  base: {
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-h8yej3",
    k7Eaqz: "ui-euugli",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-ehausa",
    keoZOQ: "ui-1om1abp",
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-1wm8ruf",
    kLWn49: "ui-spwq11",
    $$css: !0
  }
};
function ozr() {
  return gTi.base;
}
i(ozr, "automationsTemplateCardMetaStyleForProps");
var bTi = {
  base: {
    k1xSpc: "ui-78zum5",
    k7Eaqz: "ui-euugli",
    kmuXW: "ui-s83m0k",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-pkkfsy",
    $$css: !0
  }
};
function szr() {
  return bTi.base;
}
i(szr, "automationsTemplateCardTriggerStyleForProps");
var yTi = {
  base: {
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    khDVqt: "ui-uxw1ft",
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function czr() {
  return yTi.base;
}
i(czr, "automationsTemplateCardTriggerLabelStyleForProps");
var wTi = {
  base: {
    k1xSpc: "ui-78zum5",
    k7Eaqz: "ui-euugli",
    kmuXW: "ui-s83m0k",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-pkkfsy",
    $$css: !0
  }
};
function lzr() {
  return wTi.base;
}
i(lzr, "automationsTemplateCardActionStyleForProps");
var _Ti = {
  base: {
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    khDVqt: "ui-uxw1ft",
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function uzr() {
  return _Ti.base;
}
i(uzr, "automationsTemplateCardActionLabelStyleForProps");
var vTi = {
  base: {
    k1xSpc: "ui-78zum5",
    kmuXW: "ui-2lah0s",
    kGNEyG: "ui-6s0dn4",
    kMwMTN: "ui-1qh17o",
    $$css: !0
  }
};
function dzr() {
  return vTi.base;
}
i(dzr, "automationsTemplateCardMetaFlowArrowStyleForProps");
var o6 = 14,
  kTi = {
    root: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-1eu7oa3",
      kAzted: "ui-16ry4p3",
      kmuXW: "ui-2lah0s",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-1nhvcw1",
      k1K539: "ui-14q74kp",
      $$css: !0
    }
  },
  s6 = "automations-template-card__tool-logo-icon automations-template-card__tool-logo-icon--brand";
function m1e(r) {
  const e = SEt(15),
    {
      logo: a,
      themeTypeMapping: s
    } = r;
  switch (a.kind) {
    case "cron":
      {
        let l;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(Mn, {
          name: "clock",
          size: o6,
          color: "quaternary",
          className: s6
        }), e[0] = l) : l = e[0], l;
      }
    case "github":
      {
        let l;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(rIe, {
          variant: "brand",
          size: o6,
          className: s6
        }), e[1] = l) : l = e[1], l;
      }
    case "slack":
      {
        let l;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(nP, {
          variant: "brand",
          size: o6,
          className: s6
        }), e[2] = l) : l = e[2], l;
      }
    case "microsoftTeams":
      {
        let l;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(bB, {
          variant: "brand",
          size: o6,
          className: s6
        }), e[3] = l) : l = e[3], l;
      }
    case "linear":
      {
        let l;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(Cme, {
          variant: "brand",
          size: o6,
          className: s6
        }), e[4] = l) : l = e[4], l;
      }
    case "pagerduty":
      {
        let l;
        return e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(Sme, {
          variant: "brand",
          size: o6,
          className: s6
        }), e[5] = l) : l = e[5], l;
      }
    case "sentry":
      {
        let l;
        return e[6] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(Eme, {
          variant: "brand",
          size: o6,
          className: s6
        }), e[6] = l) : l = e[6], l;
      }
    case "datadog":
      {
        if (s === void 0) {
          let u;
          return e[7] !== a.label ? (u = ep(m1e, {
            logo: {
              kind: "mcp",
              label: a.label
            }
          }), e[7] = a.label, e[8] = u) : u = e[8], u;
        }
        let l;
        return e[9] !== s ? (l = ep(wQn, {
          variant: "brand",
          size: o6,
          className: s6,
          themeTypeMapping: s
        }), e[9] = s, e[10] = l) : l = e[10], l;
      }
    case "notion":
      {
        let l;
        return e[11] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(xQn, {
          size: o6,
          className: s6
        }), e[11] = l) : l = e[11], l;
      }
    case "figma":
      {
        let l;
        return e[12] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(kQn, {
          size: o6,
          className: s6
        }), e[12] = l) : l = e[12], l;
      }
    case "mcp":
      {
        let l;
        return e[13] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(Mn, {
          name: "logo-mcp",
          size: o6,
          color: "purple",
          className: s6
        }), e[13] = l) : l = e[13], l;
      }
    case "webhook":
      {
        let l;
        return e[14] === Symbol.for("react.memo_cache_sentinel") ? (l = ep(Mn, {
          name: "plug",
          size: o6,
          color: "secondary",
          className: s6
        }), e[14] = l) : l = e[14], l;
      }
    default:
      return a.kind;
  }
}
i(m1e, "TemplateToolLogoIcon");
function pzr(r) {
  const e = SEt(24),
    {
      template: a,
      themeTypeMapping: s
    } = r;
  let l;
  e[0] !== a ? (l = MKt(a), e[0] = a, e[1] = l) : l = e[1];
  const u = l;
  let p;
  e[2] !== a ? (p = HOr(a), e[2] = a, e[3] = p) : p = e[3];
  const m = p,
    b = a.workflow?.triggers[0];
  let g;
  e[4] !== b ? (g = b !== void 0 ? KOr(b) : void 0, e[4] = b, e[5] = g) : g = e[5];
  const _ = g,
    k = u !== null || _ !== void 0 && _.length > 0,
    x = m !== null;
  if (!k && !x) return null;
  let C;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (C = Ne({
    rootClass: "ui-automations-template-card__meta",
    stylexStyles: ozr(),
    className: "automations-template-card__meta"
  }), e[6] = C) : C = e[6];
  let E;
  e[7] !== k || e[8] !== s || e[9] !== _ || e[10] !== u ? (E = k && WX("div", {
    className: Ne({
      rootClass: "ui-automations-template-card__trigger",
      stylexStyles: szr(),
      className: "automations-template-card__trigger"
    }).className,
    children: [u !== null && ep("span", {
      className: Ne({
        rootClass: "ui-automations-template-card__tool-logo",
        stylexStyles: [LKt(), DKt()],
        className: "automations-template-card__tool-logo automations-template-card__tool-logo--brand"
      }).className,
      "data-role": "trigger",
      "data-tool": u.kind,
      children: ep(m1e, {
        logo: u,
        themeTypeMapping: s
      })
    }), _ !== void 0 && _.length > 0 && ep("span", {
      className: Ne({
        rootClass: "ui-automations-template-card__trigger-label",
        stylexStyles: czr(),
        className: "automations-template-card__trigger-label"
      }).className,
      children: _
    })]
  }), e[7] = k, e[8] = s, e[9] = _, e[10] = u, e[11] = E) : E = e[11];
  let A;
  e[12] !== x || e[13] !== k ? (A = k && x && ep("span", {
    className: Ne({
      rootClass: "ui-automations-template-card__meta-flow-arrow",
      stylexStyles: dzr(),
      className: "automations-template-card__meta-flow-arrow"
    }).className,
    "aria-hidden": "true",
    children: ep(Mn, {
      name: "arrow-right",
      size: 12
    })
  }), e[12] = x, e[13] = k, e[14] = A) : A = e[14];
  let $;
  e[15] !== x || e[16] !== m || e[17] !== s ? ($ = x && m !== null && WX("div", {
    className: Ne({
      rootClass: "ui-automations-template-card__action",
      stylexStyles: lzr(),
      className: "automations-template-card__action"
    }).className,
    children: [ep("span", {
      className: Ne({
        rootClass: "ui-automations-template-card__tool-logo",
        stylexStyles: [LKt(), DKt()],
        className: "automations-template-card__tool-logo automations-template-card__tool-logo--brand"
      }).className,
      "data-role": "action",
      "data-tool": m.logo.kind,
      children: ep(m1e, {
        logo: m.logo,
        themeTypeMapping: s
      })
    }), ep("span", {
      className: Ne({
        rootClass: "ui-automations-template-card__action-label",
        stylexStyles: uzr(),
        className: "automations-template-card__action-label"
      }).className,
      children: m.label
    })]
  }), e[15] = x, e[16] = m, e[17] = s, e[18] = $) : $ = e[18];
  let I;
  return e[19] !== C.className || e[20] !== E || e[21] !== A || e[22] !== $ ? (I = WX("div", {
    className: C.className,
    children: [E, A, $]
  }), e[19] = C.className, e[20] = E, e[21] = A, e[22] = $, e[23] = I) : I = e[23], I;
}
i(pzr, "TemplateTriggerMeta");
function FKt(r) {
  const e = SEt(40),
    {
      template: a,
      section: s,
      activeGalleryFilter: l,
      themeTypeMapping: u,
      onSelect: p
    } = r;
  let m;
  e[0] !== a ? (m = jKt(a), e[0] = a, e[1] = m) : m = e[1];
  const b = m;
  let g;
  if (e[2] !== l || e[3] !== a) {
    const te = mKt(a, l).icon;
    g = Ne({
      rootClass: "ui-automations-template-card__icon",
      stylexStyles: kTi.root,
      style: {
        color: te
      }
    }), e[2] = l, e[3] = a, e[4] = g;
  } else g = e[4];
  const _ = g;
  let k;
  e[5] !== p || e[6] !== s || e[7] !== a ? (k = i(() => p(a, s), "t3"), e[5] = p, e[6] = s, e[7] = a, e[8] = k) : k = e[8];
  const x = k,
    C = `Start with ${a.name}`;
  let E;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (E = Ne({
    rootClass: "ui-automations-template-card",
    stylexStyles: QOr(),
    className: "automations-template-card"
  }), e[9] = E) : E = e[9];
  const A = E.className;
  let $, I;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? ($ = ep("span", {
    "aria-hidden": "true",
    className: "ui-10l6tqk ui-e6tamo ui-a6qrhg ui-zkaem6 ui-3nfvp2 ui-170hpbr ui-6s0dn4 ui-l56j7k ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1i4c3av ui-16b7oty ui-o7x2bt ui-1wd3ewq ui-11wthnw ui-1ja60sm",
    children: "Use"
  }), I = Ne({
    rootClass: "ui-automations-template-card__body",
    stylexStyles: ezr(),
    className: "automations-template-card__body"
  }), e[10] = $, e[11] = I) : ($ = e[10], I = e[11]);
  const R = I.className;
  let M;
  e[12] !== b ? (M = ep(Mn, {
    name: b,
    size: "xl",
    variant: "filled"
  }), e[12] = b, e[13] = M) : M = e[13];
  let P;
  e[14] !== _.className || e[15] !== _.style || e[16] !== M ? (P = ep("span", {
    className: _.className,
    "data-role": "template-icon",
    style: _.style,
    children: M
  }), e[14] = _.className, e[15] = _.style, e[16] = M, e[17] = P) : P = e[17];
  let j;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (j = Ne({
    rootClass: "ui-automations-template-card__content",
    stylexStyles: tzr(),
    className: "automations-template-card__content"
  }), e[18] = j) : j = e[18];
  const L = j.className;
  let z;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (z = Ne({
    rootClass: "ui-automations-template-card__title-row",
    stylexStyles: nzr(),
    className: "automations-template-card__title-row"
  }), e[19] = z) : z = e[19];
  const B = z.className;
  let F;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (F = Ne({
    rootClass: "ui-automations-template-card__name",
    stylexStyles: izr(),
    className: "automations-template-card__name"
  }), e[20] = F) : F = e[20];
  let q;
  e[21] !== a.name ? (q = ep("div", {
    className: B,
    children: ep("span", {
      className: F.className,
      children: a.name
    })
  }), e[21] = a.name, e[22] = q) : q = e[22];
  let H;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (H = Ne({
    rootClass: "ui-automations-template-card__description",
    stylexStyles: rzr(),
    className: "automations-template-card__description"
  }), e[23] = H) : H = e[23];
  let Z;
  e[24] !== a.description ? (Z = ep("span", {
    className: H.className,
    children: a.description
  }), e[24] = a.description, e[25] = Z) : Z = e[25];
  let V;
  e[26] !== a || e[27] !== u ? (V = ep(pzr, {
    template: a,
    themeTypeMapping: u
  }), e[26] = a, e[27] = u, e[28] = V) : V = e[28];
  let K;
  e[29] !== q || e[30] !== Z || e[31] !== V ? (K = WX("div", {
    className: L,
    children: [q, Z, V]
  }), e[29] = q, e[30] = Z, e[31] = V, e[32] = K) : K = e[32];
  let X;
  e[33] !== P || e[34] !== K ? (X = WX("div", {
    className: R,
    children: [P, K]
  }), e[33] = P, e[34] = K, e[35] = X) : X = e[35];
  let J;
  return e[36] !== x || e[37] !== X || e[38] !== C ? (J = WX("button", {
    type: "button",
    "aria-label": C,
    className: A,
    onClick: x,
    children: [$, X]
  }), e[36] = x, e[37] = X, e[38] = C, e[39] = J) : J = e[39], J;
}
i(FKt, "TemplateCard");
var xTi = ["model", "isFilter", "is_filter", "runMode", "run_mode"];
function mzr(r) {
  if (r === null || typeof r != "object") return;
  const e = r;
  for (const a of xTi) delete e[a];
}
i(mzr, "stripFromPromptEntry");
function fzr(r) {
  const e = r.prompts;
  if (Array.isArray(e)) for (const a of e) mzr(a);
}
i(fzr, "stripChainPromptFieldsFromWorkflowJson");
function hzr(r) {
  return r.some(e => e.startsWith("D") || e.startsWith("U") || e.startsWith("G"));
}
i(hzr, "hasSlackDmRemapCandidate");
function OKt(r) {
  for (const e of r.actions) if (e.kind === "slack" && !e.generalized && hzr(e.channels)) return !0;
  return !1;
}
i(OKt, "needsSlackConversationsForDuplicateRemap");
function gzr(r) {
  return r?.find(e => e.conversationType === "dm")?.id;
}
i(gzr, "getSelfDmConversationId");
function bzr(r) {
  return new Map((r ?? []).map(e => [e.id, e]));
}
i(bzr, "buildSlackConversationsById");
function yzr(r, e) {
  const a = e.get(r);
  return a !== void 0 ? a.conversationType === "dm" || a.conversationType === "groupDm" : r.startsWith("D") || r.startsWith("U");
}
i(yzr, "isSlackDmDestination");
function wzr(r, e, a) {
  if (e === void 0) return;
  const s = r.map(p => yzr(p, a) ? e : p),
    l = [...new Set(s)];
  return l.length !== r.length || l.some((p, m) => p !== r[m]) ? l : void 0;
}
i(wzr, "remapSlackDmChannels");
function _zr(r, e, a) {
  if (r.kind !== "slack" || r.generalized) return r;
  const s = wzr(r.channels, e, a);
  return s === void 0 ? r : {
    ...r,
    channels: s
  };
}
i(_zr, "sanitizeSlackAction");
function zKt({
  workflowData: r,
  name: e,
  scope: a,
  slackConversations: s
}) {
  const l = structuredClone(r),
    u = gzr(s),
    p = bzr(s);
  return {
    ...l,
    actions: l.actions.map(m => _zr(m, u, p)),
    name: e,
    scope: a
  };
}
i(zKt, "buildDuplicateWorkflowData");
var CTi = {
  base: {
    kMwMTN: "ui-1e4uaio",
    $$css: !0
  }
};
function vzr() {
  return CTi.base;
}
i(vzr, "automationsActionIconEmptyStyleForProps");
var STi = {
  base: {
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-h8yej3",
    k7Eaqz: "ui-euugli",
    kGNEyG: "ui-6s0dn4",
    kVQacm: "ui-b3r6kr",
    $$css: !0
  }
};
function kzr() {
  return STi.base;
}
i(kzr, "automationsActionIconRowStyleForProps");
var ETi = {
  base: {
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-h8yej3",
    kXwgrk: "ui-dt5ytf",
    $$css: !0
  }
};
function BKt() {
  return ETi.base;
}
i(BKt, "automationsListStyleForProps");
var ATi = {
  base: {
    keoZOQ: "ui-1om1abp",
    kLKAdn: "ui-13ly8rp",
    kpe85a: "ui-16b7oty",
    kGO01o: "ui-1xlntvz",
    kE3dHu: "ui-o7x2bt",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    $$css: !0
  }
};
function xzr() {
  return ATi.base;
}
i(xzr, "automationsListPaginationStyleForProps");
var TTi = {
  base: {
    kzqmXN: "ui-h8yej3",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kLKAdn: "ui-f6zju3",
    kpe85a: "ui-17v7654",
    kGO01o: "ui-1rgtt3y",
    kE3dHu: "ui-1lfpczk",
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1aeic0j",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-141kqco",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-17fyfba",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-1arpupx",
    kaIpWk: "ui-1pkpdue",
    kWkggS: "ui-f1vpex",
    $$css: !0
  }
};
function iFe() {
  return TTi.base;
}
i(iFe, "automationsListTableStyleForProps");
var $Ti = {
  base: {
    k1xSpc: "ui-3nfvp2",
    kjj79g: "ui-13a6bvl",
    $$css: !0
  }
};
function qKt() {
  return $Ti.base;
}
i(qKt, "automationsListTableActionsStyleForProps");
var ITi = {
  base: {
    k1xSpc: "ui-78zum5",
    k7Eaqz: "ui-euugli",
    kGNEyG: "ui-6s0dn4",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kLKAdn: "ui-1t8xvyj",
    kpe85a: "ui-14ndyrl",
    kGO01o: "ui-usxwy5",
    kE3dHu: "ui-1e7ydrk",
    kMwMTN: "ui-19aaqeu",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    kmkexE: "ui-po99wt",
    $$css: !0
  }
};
function UKt() {
  return ITi.base;
}
i(UKt, "automationsListTableCellStyleForProps");
var NTi = {
  base: {
    kUk6DE: "ui-dq0rj2",
    kzqmXN: "ui-100vrsf",
    $$css: !0
  }
};
function eee() {
  return NTi.base;
}
i(eee, "automationsListTableCellActionsStyleForProps");
var GKt = {
    base: {
      kzQI83: "ui-gyuaek",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-1r8uery",
      k7Eaqz: "ui-ktpd3l",
      $$css: !0
    }
  },
  RTi = {
    base: {
      kzQI83: "ui-gmij7l",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-1r8uery",
      k7Eaqz: "ui-ktpd3l",
      $$css: !0
    }
  };
function tee() {
  return RTi.base;
}
i(tee, "automationsListTableCellAuthorStyleForProps");
function aFe() {
  return GKt.base;
}
i(aFe, "automationsListTableCellNameStyleForProps");
function oFe() {
  return GKt.base;
}
i(oFe, "automationsListTableCellNameWithStatusStyleForProps");
var MTi = {
  base: {
    kMwMTN: "ui-1wd3ewq",
    $$css: !0
  }
};
function sFe() {
  return MTi.base;
}
i(sFe, "automationsListTableCellPrimaryStyleForProps");
var PTi = {
  base: {
    kjj79g: "ui-13a6bvl",
    k9WMMc: "ui-1hr2gdg",
    $$css: !0
  }
};
function cFe() {
  return PTi.base;
}
i(cFe, "automationsListTableCellRightStyleForProps");
var jTi = {
    base: {
      kzQI83: "ui-1iyjqo2",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-1r8uery",
      k7Eaqz: "ui-euugli",
      $$css: !0
    }
  },
  LTi = {
    base: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-h8yej3",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    }
  };
function nee() {
  return jTi.base;
}
i(nee, "automationsListTableCellStatusStyleForProps");
function WKt() {
  return LTi.base;
}
i(WKt, "automationsListTableStatusStyleForProps");
var DTi = {
  base: {
    k1xSpc: "ui-jp7ctv",
    $$css: !0
  }
};
function Czr() {
  return DTi.base;
}
i(Czr, "automationsListTableRightCellsStyleForProps");
var FTi = {
  base: {
    kzQI83: "ui-gmij7l",
    kmuXW: "ui-s83m0k",
    kCS8Yb: "ui-1r8uery",
    k7Eaqz: "ui-euugli",
    $$css: !0
  }
};
function ree() {
  return FTi.base;
}
i(ree, "automationsListTableCellToolsStyleForProps");
function lFe() {
  return GKt.base;
}
i(lFe, "automationsListTableCellModelStyleForProps");
var OTi = {
  base: {
    k7Eaqz: "ui-euugli",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    $$css: !0
  }
};
function HKt() {
  return OTi.base;
}
i(HKt, "automationsListTableStatusLabelStyleForProps");
var zTi = {
  base: {
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1aeic0j",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-141kqco",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-17fyfba",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-1arpupx",
    kaIpWk: "ui-1pkpdue",
    kWkggS: "ui-f1vpex",
    kLKAdn: "ui-tgesqp",
    kpe85a: "ui-10cfkro",
    kGO01o: "ui-1dbk7ps",
    kE3dHu: "ui-193t4r6",
    k9WMMc: "ui-2b8uid",
    $$css: !0
  }
};
function VKt() {
  return zTi.base;
}
i(VKt, "automationsListTableEmptyStyleForProps");
var BTi = {
  base: {
    keoZOQ: "ui-1x419k1",
    kybGjl: "ui-1hl2dhg",
    $$css: !0
  }
};
function uFe() {
  return BTi.base;
}
i(uFe, "automationsListTableEmptyButtonStyleForProps");
var qTi = {
  base: {
    ks0D6T: "ui-1983rqf",
    keoZOQ: "ui-1om1abp",
    km5ZXQ: "ui-ack27t",
    k1K539: "ui-at24cr",
    koQZXg: "ui-8x9d4c",
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    $$css: !0
  }
};
function ZKt() {
  return qTi.base;
}
i(ZKt, "automationsListTableEmptyDescriptionStyleForProps");
var UTi = {
  base: {
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    $$css: !0
  }
};
function KKt() {
  return UTi.base;
}
i(KKt, "automationsListTableEmptyTitleStyleForProps");
var GTi = {
  base: {
    k1xSpc: "ui-78zum5",
    k7Eaqz: "ui-euugli",
    kGNEyG: "ui-6s0dn4",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kLKAdn: "ui-1t8xvyj",
    kpe85a: "ui-14ndyrl",
    kGO01o: "ui-usxwy5",
    kE3dHu: "ui-1e7ydrk",
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-fifm61",
    k63SB2: "ui-20ajya",
    kLWn49: "ui-1d3mw78",
    k9WMMc: "ui-dpxx8g",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    $$css: !0
  }
};
function c6() {
  return GTi.base;
}
i(c6, "automationsListTableHeaderStyleForProps");
var WTi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-1q0g3np",
    kGNEyG: "ui-1qjc9v5",
    kOIVth: "ui-1oot3zn",
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-yab65l",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-16stqrj",
    $$css: !0
  }
};
function XKt() {
  return WTi.base;
}
i(XKt, "automationsListTableHeaderRowStyleForProps");
var HTi = {
  base: {
    k7Eaqz: "ui-euugli",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    $$css: !0
  }
};
function YKt() {
  return HTi.base;
}
i(YKt, "automationsListTableNameTextStyleForProps");
var VTi = {
  base: {
    kVAEAm: "ui-1n2onr6",
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-1q0g3np",
    kGNEyG: "ui-1qjc9v5",
    kOIVth: "ui-1oot3zn",
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-yab65l",
    k4Z53h: "ui-gfevyv",
    kGzVvX: "ui-qjnua1",
    kSujZ4: "ui-137pwu2",
    kTWjDE: "ui-h9vb52",
    k99l0T: "ui-1sa73qq",
    kmI7uy: "ui-51e1m",
    $$css: !0
  }
};
function f1e() {
  return VTi.base;
}
i(f1e, "automationsListTableRowStyleForProps");
var ZTi = {
  base: {
    kkrTdU: "ui-1ypdohk",
    $$css: !0
  }
};
function JKt() {
  return ZTi.base;
}
i(JKt, "automationsListTableRowLinkedStyleForProps");
var KTi = {
  base: {
    kVAEAm: "ui-10l6tqk",
    k87sOh: "ui-13vifvy",
    kCIrl2: "ui-1qo02jc",
    kbCHJM: "ui-134kyd4",
    kZKoxP: "ui-jyxbwm",
    kWkggS: "ui-iw1gut",
    kfzvcC: "ui-47corl",
    k1xSpc: "ui-rkmga",
    $$css: !0
  }
};
function dFe() {
  return KTi.base;
}
i(dFe, "automationsListTableRowDividerStyleForProps");
var XTi = {
  base: {
    k1xSpc: "ui-jp7ctv",
    kMwMTN: "ui-1heor9g",
    kybGjl: "ui-1hl2dhg",
    kDPRdz: "ui-144v4sp",
    k67Jb4: "ui-1lku1pv",
    kfbEmr: "ui-17kgsl5",
    kxHR8W: "ui-1dmdw0h",
    $$css: !0
  }
};
function pFe() {
  return XTi.base;
}
i(pFe, "automationsListTableRowLinkStyleForProps");
var YTi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-1fc57z9",
    $$css: !0
  }
};
function mFe() {
  return YTi.base;
}