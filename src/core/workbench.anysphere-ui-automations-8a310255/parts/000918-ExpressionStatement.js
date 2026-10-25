i(Jci, "PlatformTestModalShell"), Li(), Aa(), Li();
var uzi = {
    base: {
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1jkygx",
      kGO01o: "ui-usxwy5",
      kE3dHu: "ui-1o7kk3e",
      $$css: !0
    }
  },
  Qci = {
    base: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-w4jnvo",
      kZKoxP: "ui-1qx5ct2",
      kmuXW: "ui-2lah0s",
      kGNEyG: "ui-1cy8zhl",
      kjj79g: "ui-l56j7k",
      kLKAdn: "ui-1nn3v0j",
      kMwMTN: "ui-jz5xfr",
      $$css: !0
    },
    neutral: {
      kMwMTN: "ui-1mh7f6w",
      $$css: !0
    }
  },
  eli = {
    base: {
      k1xSpc: "ui-1lliihq",
      kMwMTN: "ui-3i6niz",
      kGuDYH: "ui-fifm61",
      kLWn49: "ui-1d3mw78",
      $$css: !0
    },
    neutral: {
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  dzi = {
    base: {
      k1xSpc: "ui-1lliihq",
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-fifm61",
      kLWn49: "ui-1d3mw78",
      kHjlTd: "ui-j0a0fe",
      $$css: !0
    }
  },
  pzi = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kGNEyG: "ui-1cy8zhl",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  mzi = {
    base: {
      k7Eaqz: "ui-euugli",
      kLKAdn: "ui-1nn3v0j",
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-137clkk",
      $$css: !0
    }
  },
  tli = {
    base: {
      k1xSpc: "ui-1lliihq",
      kMwMTN: "ui-jz5xfr",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    },
    neutral: {
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    }
  },
  nli = {
    base: {
      keoZOQ: "ui-1om1abp",
      k1xSpc: "ui-1rg5ohu",
      kMwMTN: "ui-jz5xfr",
      kGuDYH: "ui-fifm61",
      k63SB2: "ui-1yl5bsf",
      kLWn49: "ui-1d3mw78",
      kybGjl: "ui-1bvjpef",
      kcSHmL: "ui-rys4gj",
      kmkexE: "ui-vcpnt5",
      kDPRdz: "ui-15ytwcw",
      $$css: !0
    },
    neutral: {
      kMwMTN: "ui-19aaqeu",
      kDPRdz: "ui-7gh5u8",
      $$css: !0
    }
  };
function rli(r) {
  const e = vJn(4),
    {
      href: a,
      className: s,
      children: l
    } = r;
  let u;
  return e[0] !== l || e[1] !== s || e[2] !== a ? (u = mB("a", {
    href: a,
    className: s,
    children: l
  }), e[0] = l, e[1] = s, e[2] = a, e[3] = u) : u = e[3], u;
}
i(rli, "DefaultLink");
function $Be(r) {
  const e = vJn(43),
    {
      runVm: a,
      failureDisplay: s,
      ctaHref: l,
      LinkComponent: u
    } = r,
    p = u === void 0 ? rli : u;
  if (a.status !== "failed") return null;
  const m = s?.title ?? "Automation failed",
    b = s?.message ?? (a.errorMessage || "The automation run failed");
  let g;
  e[0] !== s?.rawErrorMessage ? (g = s?.rawErrorMessage?.trim(), e[0] = s?.rawErrorMessage, e[1] = g) : g = e[1];
  const _ = g,
    k = s?.isUncategorizedFailure === !0 && _ !== void 0 && _ !== "" && _ !== b,
    C = a.failureDetails?.code === "cancelledSupersededByNewerEvent" ? "neutral" : "danger",
    E = C === "neutral" ? "clock" : "exclamation-circle",
    A = C === "neutral";
  let $;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? ($ = Ne({
    rootClass: "ui-automations-run-failure",
    stylexStyles: uzi.base,
    className: "automations-run-failure"
  }), e[2] = $) : $ = e[2];
  const I = $.className;
  let R;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (R = Ne({
    rootClass: "ui-automations-run-failure__row",
    stylexStyles: pzi.base,
    className: "automations-run-failure__row"
  }), e[3] = R) : R = e[3];
  const M = R.className,
    P = A && Qci.neutral;
  let j;
  e[4] !== P ? (j = Ne({
    rootClass: "ui-automations-run-failure__icon-cell",
    stylexStyles: [Qci.base, P],
    className: "automations-run-failure__icon-cell"
  }), e[4] = P, e[5] = j) : j = e[5];
  let L;
  e[6] !== E ? (L = mB(Mn, {
    name: E,
    size: 14,
    "aria-hidden": !0
  }), e[6] = E, e[7] = L) : L = e[7];
  let z;
  e[8] !== j.className || e[9] !== L ? (z = mB("div", {
    className: j.className,
    children: L
  }), e[8] = j.className, e[9] = L, e[10] = z) : z = e[10];
  let B;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (B = Ne({
    rootClass: "ui-automations-run-failure__text",
    stylexStyles: mzi.base,
    className: "automations-run-failure__text"
  }), e[11] = B) : B = e[11];
  const F = B.className,
    q = A && tli.neutral;
  let H;
  e[12] !== q ? (H = Ne({
    rootClass: "ui-automations-run-failure__title",
    stylexStyles: [tli.base, q],
    className: "automations-run-failure__title"
  }), e[12] = q, e[13] = H) : H = e[13];
  let Z;
  e[14] !== H.className || e[15] !== m ? (Z = mB("span", {
    className: H.className,
    children: m
  }), e[14] = H.className, e[15] = m, e[16] = Z) : Z = e[16];
  const V = A && eli.neutral;
  let K;
  e[17] !== V ? (K = Ne({
    rootClass: "ui-automations-run-failure__message",
    stylexStyles: [eli.base, V],
    className: "automations-run-failure__message"
  }), e[17] = V, e[18] = K) : K = e[18];
  let X;
  e[19] !== b || e[20] !== K.className ? (X = mB("span", {
    className: K.className,
    children: b
  }), e[19] = b, e[20] = K.className, e[21] = X) : X = e[21];
  let J;
  e[22] !== _ || e[23] !== k ? (J = k && YAt("span", {
    className: Ne({
      rootClass: "ui-automations-run-failure__detail",
      stylexStyles: dzi.base,
      className: "automations-run-failure__detail"
    }).className,
    children: ["Error message: ", _]
  }), e[22] = _, e[23] = k, e[24] = J) : J = e[24];
  let te;
  e[25] !== p || e[26] !== l || e[27] !== s || e[28] !== A ? (te = l !== null && s?.ctaLabel !== void 0 && mB(p, {
    href: l,
    className: Ne({
      rootClass: "ui-automations-run-failure__cta",
      stylexStyles: [nli.base, A && nli.neutral],
      className: "automations-run-failure__cta"
    }).className,
    children: s.ctaLabel
  }), e[25] = p, e[26] = l, e[27] = s, e[28] = A, e[29] = te) : te = e[29];
  let ne;
  e[30] !== B.className || e[31] !== Z || e[32] !== X || e[33] !== J || e[34] !== te ? (ne = YAt("div", {
    className: F,
    children: [Z, X, J, te]
  }), e[30] = B.className, e[31] = Z, e[32] = X, e[33] = J, e[34] = te, e[35] = ne) : ne = e[35];
  let ie;
  e[36] !== z || e[37] !== ne || e[38] !== R.className ? (ie = YAt("div", {
    className: M,
    children: [z, ne]
  }), e[36] = z, e[37] = ne, e[38] = R.className, e[39] = ie) : ie = e[39];
  let W;
  return e[40] !== ie || e[41] !== $.className ? (W = mB("div", {
    className: I,
    children: ie
  }), e[40] = ie, e[41] = $.className, e[42] = W) : W = e[42], W;
}
i($Be, "RunFailureBanner"), Li(), wTt(), jY(), yB(), Aa();
function Can(r) {
  const e = a3i(15),
    {
      actionType: a,
      className: s,
      isOrigin: l
    } = r,
    u = l === void 0 ? !1 : l;
  let p;
  e[0] !== s ? (p = s ?? h0e(), e[0] = s, e[1] = p) : p = e[1];
  const m = p,
    b = a in A1 ? A1[a] : void 0;
  if (b === void 0) {
    let g;
    return e[2] !== m ? (g = fB(Mn, {
      name: "server",
      size: "base",
      className: m,
      "aria-hidden": !0
    }), e[2] = m, e[3] = g) : g = e[3], g;
  }
  switch (b.group) {
    case "slack":
      {
        let g;
        return e[4] !== m ? (g = fB(nP, {
          className: m
        }), e[4] = m, e[5] = g) : g = e[5], g;
      }
    case "microsoftTeams":
      {
        let g;
        return e[6] !== m ? (g = fB(bB, {
          className: m
        }), e[6] = m, e[7] = g) : g = e[7], g;
      }
    case "sourceControl":
      {
        if (u) {
          let _;
          return e[8] !== m ? (_ = fB(Q$e, {
            className: m
          }), e[8] = m, e[9] = _) : _ = e[9], _;
        }
        let g;
        return e[10] !== m ? (g = fB(Mn, {
          name: "git-pull-request",
          size: "base",
          className: m,
          "aria-hidden": !0
        }), e[10] = m, e[11] = g) : g = e[11], g;
      }
    case "custom":
      {
        let g;
        return e[12] === Symbol.for("react.memo_cache_sentinel") ? (g = fB(Mn, {
          name: "logo-mcp",
          size: QOe,
          className: f0e(),
          "aria-hidden": !0
        }), e[12] = g) : g = e[12], g;
      }
    default:
      {
        let g;
        return e[13] !== m ? (g = fB(Mn, {
          name: "server",
          size: "base",
          className: m,
          "aria-hidden": !0
        }), e[13] = m, e[14] = g) : g = e[14], g;
      }
  }
}
i(Can, "ActionTypeIcon"), B4();
function nye(r) {
  return /^[CDGUW][A-Z0-9]{8,}$/.test(r);
}
i(nye, "looksLikeSlackId");
function ili(r) {
  if (r === void 0) return 0;
  const e = Number.parseInt(r, 10);
  return Number.isFinite(e) && e > 0 ? e : 0;
}
i(ili, "parsePositiveInteger");
function San(r) {
  return r === "" ? void 0 : r;
}
i(San, "normalizeTriggerPrNumber");
function Ean(r) {
  return r.triggers[0];
}
i(Ean, "firstTrigger");
function Aan(r) {
  return r?.metadata.test_run === "true";
}
i(Aan, "isTestRunTrigger");
function IBe(r) {
  return r.status === "failed" && r.failureDetails?.code === "cancelledSupersededByNewerEvent";
}
i(IBe, "isSupersededAutomationRunForVm");
function Tan(r) {
  return IBe(r) ? "cancelled" : r.status;
}
i(Tan, "getRunDisplayStatusForVm");
function $an(r) {
  switch (r) {
    case "running":
      return "Running";
    case "failed":
      return "Failed";
    case "succeeded":
      return "Succeeded";
    case "skipped":
      return "Skipped";
    default:
      return r;
  }
}
i($an, "getRunStatusLabelForVm");
function Ian(r) {
  return Tan(r) === "cancelled" ? "Cancelled" : $an(r.status);
}
i(Ian, "getRunStatusDisplayLabelForVm");
function rye(r) {
  if (r.status !== "failed") return null;
  if (r.failureDetails !== void 0) {
    const e = r.failureDetails.title !== "" ? r.failureDetails.title : "Automation failed",
      a = r.failureDetails.message !== "" ? r.failureDetails.message : r.errorMessage !== "" ? r.errorMessage : "The automation run failed";
    return {
      title: e,
      message: a,
      rawErrorMessage: r.errorMessage,
      isUncategorizedFailure: r.failureDetails.code === "invalidRequest",
      ctaLabel: r.failureDetails.ctaLabel,
      ctaPath: r.failureDetails.ctaPath
    };
  }
  return r.errorMessage === "" ? null : {
    title: "Automation failed",
    message: r.errorMessage,
    rawErrorMessage: r.errorMessage,
    isUncategorizedFailure: !1
  };
}
i(rye, "getRunFailureDisplayForVm");
function NBe(r) {
  return r === void 0 || r === "" || r === "automation-settings" ? null : r.startsWith("http://") || r.startsWith("https://") || r.startsWith("/") ? r : `/${r}`;
}
i(NBe, "getFailureCtaHrefForVm");
function Nan(r) {
  return r.status !== "skipped" || r.skipReason === void 0 ? null : r.skipReason.kind === "mirrorEchoNotPrimaryForge" ? "Duplicate event from a mirrored repository. This automation runs once, from the repository's primary forge." : r.skipReason.rawReason;
}
i(Nan, "getSkipReasonDisplayForVm");
function ali(r) {
  switch (r) {
    case "git":
      return "Git";
    case "slack":
    case "slackChannelCreated":
    case "slackReactionAdded":
      return "Slack";
    case "microsoftTeams":
    case "microsoftTeamsChannelCreated":
      return "Microsoft Teams";
    case "linear":
      return "Linear";
    case "cron":
      return "Scheduled";
    case "webhook":
      return "Webhook";
    case "pagerduty":
      return "PagerDuty";
    case "sentry":
      return "Sentry";
    case "unknown":
      return "Unknown trigger";
    default:
      return r;
  }
}
i(ali, "getRunTriggerTypeLabelForVm");
function oli(r) {
  switch (r) {
    case "success":
      return "Success";
    case "error":
      return "Failed";
    case "pending":
      return "Pending";
    case "skipped":
      return "Skipped";
    default:
      return r;
  }
}
i(oli, "getRunActionStatusLabelForVm");
var fzi = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  RBe = /^\d+$/;
function Ran(r) {
  const e = r.trim().split(/\s+/);
  if (e.length !== 5) return r;
  const [a, s, l, u, p] = e;
  if (a === "0" && s === "*" && l === "*" && u === "*" && p === "*") return "Every hour";
  if (a === "0" && RBe.test(s) && l === "*" && u === "*" && p === "*") {
    const b = Number.parseInt(s, 10),
      g = new Date();
    g.setUTCHours(b, 0, 0, 0);
    const _ = g.getHours(),
      k = _ >= 12 ? "PM" : "AM";
    return `Every day at ${_ % 12 || 12}${k} ${VC()}`;
  }
  if (a === "0" && RBe.test(s) && l === "*" && u === "*" && p === "1-5") {
    const b = Number.parseInt(s, 10),
      g = new Date();
    g.setUTCHours(b, 0, 0, 0);
    const _ = g.getHours(),
      k = _ >= 12 ? "PM" : "AM";
    return `Weekdays at ${_ % 12 || 12}${k} ${VC()}`;
  }
  if (a === "0" && RBe.test(s) && l === "*" && u === "*" && RBe.test(p)) {
    const b = Number.parseInt(s, 10),
      g = Number.parseInt(p, 10);
    if (g >= 0 && g <= 6) {
      const _ = new Date();
      _.setUTCDate(_.getUTCDate() + (g - _.getUTCDay())), _.setUTCHours(b, 0, 0, 0);
      const k = _.getHours(),
        x = k >= 12 ? "PM" : "AM";
      return `Every ${fzi[_.getDay()]} at ${k % 12 || 12}${x} ${VC()}`;
    }
  }
  const m = s.match(/^\*\/(\d+)$/);
  if (a === "0" && m !== null && l === "*" && u === "*" && p === "*") {
    const b = Number.parseInt(m[1], 10);
    return b === 1 ? "Every hour" : `Every ${b} hours`;
  }
  return r;
}
i(Ran, "formatCronHuman");
function Man(r) {
  switch (r) {
    case "approved":
      return "approved";
    case "changes_requested":
      return "requested changes on";
    case "commented":
      return "reviewed";
    default:
      return "reviewed";
  }
}
i(Man, "getGitPrReviewVerb");
function Pan(r, e) {
  switch (r) {
    case "opened":
    case "ready_for_review":
      return "PR Opened";
    case "closed":
      return e === "true" ? "PR Merged" : "PR Closed";
    case "synchronize":
      return "PR Pushed";
    case "":
      return "PR";
    default:
      return "PR";
  }
}
i(Pan, "getGitPrActionVerb");
function jan(r) {
  return r.head_message?.startsWith("Merge pull request #") === !0;
}
i(jan, "isPushFromMerge");
function Lan(r) {
  return r.match(/^Merge pull request #(\d+)/)?.[1] ?? null;
}
i(Lan, "parseMergePrNumber");
function sli(r) {
  const e = San(r.metadata.pr_number),
    a = r.metadata.pr_title,
    s = r.metadata.branch,
    l = r.metadata.event_name,
    u = r.metadata.action ?? "",
    p = r.metadata.ci_failed_checks;
  if (l === "check_suite") {
    const m = r.metadata.ci_conclusion,
      b = p !== void 0 && p !== "",
      _ = m === "failure" || m === void 0 && b ? `${b ? p : "CI"} failed` : "Checks completed";
    return e !== void 0 ? `${_} on PR #${e}` : s !== void 0 ? `${_} on ${s}` : _;
  }
  if (l === "pull_request" && e !== void 0) {
    const m = Pan(u, r.metadata.merged);
    return a !== void 0 ? `${m} #${e}: ${a}` : `${m} #${e}`;
  }
  if (Ban(l) && e !== void 0) {
    const m = r.metadata.comment_author,
      b = m !== void 0 ? `${m} commented` : "Comment";
    return a !== void 0 ? `${b} on PR #${e}: ${a}` : `${b} on PR #${e}`;
  }
  if (l === "issue_comment" && e === void 0) {
    const m = r.metadata.issue_number,
      b = r.metadata.issue_title;
    if (m !== void 0) {
      const g = r.metadata.comment_author,
        _ = g !== void 0 ? `${g} commented` : "Comment";
      return b !== void 0 ? `${_} on issue #${m}: ${b}` : `${_} on issue #${m}`;
    }
  }
  if (l === "pull_request_review" && e !== void 0) {
    const m = Man(r.metadata.review_state),
      b = r.metadata.comment_author,
      g = b !== void 0 ? `${b} ${m}` : m;
    return a !== void 0 ? `${g} PR #${e}: ${a}` : `${g} PR #${e}`;
  }
  if (l === "pull_request_review_thread" && e !== void 0) {
    const m = r.metadata.review_thread_resolved === "true",
      b = m ? "resolved a review thread on" : "unresolved a review thread on",
      g = r.metadata.author,
      _ = g !== void 0 ? `${g} ${b}` : `Review thread ${m ? "resolved" : "unresolved"} on`;
    return a !== void 0 ? `${_} PR #${e}: ${a}` : `${_} PR #${e}`;
  }
  if (l === "push" && s !== void 0) {
    if (jan(r.metadata)) {
      const b = Lan(r.metadata.head_message ?? "");
      return b !== null ? `PR #${b} merged to ${s}` : `PR merged to ${s}`;
    }
    const m = r.metadata.commit_count;
    return m !== void 0 && m !== "0" && m !== "1" ? `${m} commits pushed to ${s}` : `Push to ${s}`;
  }
  return e !== void 0 ? a !== void 0 ? `PR #${e}: ${a}` : `PR #${e}` : "Git event";
}
i(sli, "triggerDescriptionForGit");
function tte(r, e) {
  const a = Ean(r);
  if (a === void 0) return null;
  if (Aan(a)) return "Test run";
  switch (a.triggerType) {
    case "git":
      return sli(a);
    case "slack":
      {
        const s = a.metadata.channel,
          l = a.metadata.channel_name,
          u = l ?? s;
        if (u !== void 0 && (u.startsWith("U") || u.startsWith("D"))) {
          const p = e?.get(u);
          return p !== void 0 ? `Slack DM \xB7 ${p}` : "Slack DM";
        }
        if (l !== void 0 && !nye(l)) return `Message in #${l}`;
        if (s !== void 0) {
          const p = e?.get(s);
          return p !== void 0 ? `Message in #${p}` : "Slack \xB7 private channel";
        }
        return "Slack message";
      }
    case "slackChannelCreated":
      {
        const s = a.metadata.channel_name;
        return s !== void 0 ? `Channel created: #${s}` : "Channel created";
      }
    case "slackReactionAdded":
      {
        const s = a.metadata.emoji_name,
          l = a.metadata.channel,
          u = l !== void 0 ? e?.get(l) : void 0,
          p = u !== void 0 ? ` in #${u}` : l !== void 0 ? " in private channel" : "";
        return s !== void 0 ? `:${s}: reaction${p}` : `Slack reaction${p}`;
      }
    case "microsoftTeams":
      {
        const s = a.metadata.channel_id;
        return s !== void 0 ? `Teams message in ${s}` : "Microsoft Teams message";
      }
    case "microsoftTeamsChannelCreated":
      {
        const s = a.metadata.channel_name ?? a.metadata.channel_id;
        return s !== void 0 ? `Teams channel created: ${s}` : "Microsoft Teams channel created";
      }
    case "linear":
      {
        const s = a.metadata.issue_identifier,
          l = a.metadata.issue_title;
        if (a.metadata.trigger_type === "endOfCycle") {
          const u = a.metadata.cycle_name;
          return u !== void 0 ? `Cycle: ${u}` : "End of cycle";
        }
        return s !== void 0 ? l !== void 0 ? `${s}: ${l}` : `Linear ${s}` : "Linear event";
      }
    case "cron":
      {
        const s = a.metadata.cron_expression;
        return s !== void 0 ? `Scheduled \xB7 ${Ran(s)}` : "Scheduled run";
      }
    case "pagerduty":
      {
        const s = a.metadata.incident_title,
          l = a.metadata.service_name,
          u = a.metadata.event_type,
          p = u !== void 0 ? u.replace("incident.", "").replace(/_/g, " ") : "event";
        if (s !== void 0) {
          const m = l !== void 0 ? ` \xB7 ${l}` : "";
          return `Incident ${p}: ${s}${m}`;
        }
        return l !== void 0 ? `PagerDuty ${p} \xB7 ${l}` : `PagerDuty incident ${p}`;
      }
    case "sentry":
      {
        const s = a.metadata.title,
          l = a.metadata.short_id,
          u = a.metadata.action;
        return s !== void 0 ? l !== void 0 ? `Sentry ${l}: ${s}` : `Sentry: ${s}` : u !== void 0 ? `Sentry issue (${u})` : "Sentry issue";
      }
    case "webhook":
      return "Webhook event";
    case "unknown":
      return null;
    default:
      return a;
  }
}
i(tte, "getTriggerDescriptionForVm");
function cli(r) {
  const e = San(r.metadata.pr_number),
    a = r.metadata.pr_title,
    s = r.metadata.event_name,
    l = r.metadata.branch,
    u = r.metadata.action ?? "",
    p = r.metadata.head_sha,
    m = r.metadata.ci_failed_checks;
  if (s === "check_suite") {
    const b = r.metadata.ci_conclusion,
      g = m !== void 0 && m !== "",
      _ = b === "failure" || b === void 0 && g,
      k = _ ? "CI failed" : "Checks completed",
      x = _ ? g ? `Failed checks: ${m}` : "CI failed" : b === "success" ? "CI passed" : null;
    if (e !== void 0) return {
      label: `${k} on PR #${e}`,
      detail: x
    };
    if (l !== void 0) {
      const C = p !== void 0 ? ` (${p.slice(0, 7)})` : "";
      return {
        label: `${k} on ${l}${C}`,
        detail: x
      };
    }
    return {
      label: k,
      detail: x
    };
  }
  if (s === "pull_request" && e !== void 0) return {
    label: `${Pan(u, r.metadata.merged)} #${e}`,
    detail: a ?? "Pull request event"
  };
  if (Ban(s) && e !== void 0) {
    const b = r.metadata.comment_author;
    return {
      label: b !== void 0 ? `${b} commented on PR #${e}` : `Comment on PR #${e}`,
      detail: a ?? "PR comment"
    };
  }
  if (s === "issue_comment" && e === void 0) {
    const b = r.metadata.issue_number;
    if (b !== void 0) {
      const g = r.metadata.comment_author;
      return {
        label: g !== void 0 ? `${g} commented on issue #${b}` : `Comment on issue #${b}`,
        detail: r.metadata.issue_title ?? "Issue comment"
      };
    }
  }
  if (s === "pull_request_review" && e !== void 0) {
    const b = Man(r.metadata.review_state),
      g = r.metadata.comment_author;
    return {
      label: g !== void 0 ? `${g} ${b} PR #${e}` : `${b} PR #${e}`,
      detail: a ?? "Pull request review"
    };
  }
  if (s === "pull_request_review_thread" && e !== void 0) {
    const b = r.metadata.review_thread_resolved === "true",
      g = b ? "resolved a review thread" : "unresolved a review thread",
      _ = r.metadata.author;
    return {
      label: _ !== void 0 ? `${_} ${g} on PR #${e}` : `${b ? "Review thread resolved" : "Review thread unresolved"} on PR #${e}`,
      detail: a ?? "Review thread updated"
    };
  }
  if (s === "push" && l !== void 0) {
    if (jan(r.metadata)) {
      const b = Lan(r.metadata.head_message ?? "");
      return {
        label: b !== null ? `PR #${b} merged to ${l}` : `PR merged to ${l}`,
        detail: r.metadata.head_message ?? "Merge commit"
      };
    }
    return {
      label: `Push to ${l}`,
      detail: p !== void 0 ? `Commit ${p.slice(0, 7)}` : `Branch ${l}`
    };
  }
  return e !== void 0 ? {
    label: `PR #${e}`,
    detail: a ?? "Pull request event"
  } : {
    label: "Git event",
    detail: l ?? "Repository event"
  };
}
i(cli, "gitTriggerDetailForVm");
function lli(r, e) {
  const a = Ean(r);
  if (a === void 0) return {
    label: "Unknown trigger",
    detail: null
  };
  if (Aan(a)) return {
    label: "Test run",
    detail: null
  };
  switch (a.triggerType) {
    case "git":
      return cli(a);
    case "slack":
      {
        const s = a.metadata.channel,
          l = a.metadata.channel_name,
          u = l ?? s;
        let p = "Message in Slack";
        if (u !== void 0 && (u.startsWith("U") || u.startsWith("D"))) {
          const m = e?.get(u);
          p = m !== void 0 ? `Slack DM from ${m}` : "Slack DM";
        } else if (l !== void 0) p = `Message in #${l}`;else if (s !== void 0) {
          const m = e?.get(s);
          p = m !== void 0 ? `Message in #${m}` : "Message in private channel";
        }
        return {
          label: p,
          detail: "Slack message received"
        };
      }
    case "slackChannelCreated":
      {
        const s = a.metadata.channel_name;
        return {
          label: s !== void 0 ? `Channel created: #${s}` : "Channel created",
          detail: "Slack channel created"
        };
      }
    case "slackReactionAdded":
      {
        const s = a.metadata.channel,
          l = s !== void 0 ? e?.get(s) : void 0,
          u = l !== void 0 ? `#${l}` : s !== void 0 ? "private channel" : "Slack";
        return {
          label: a.metadata.emoji_name !== void 0 ? `:${a.metadata.emoji_name}: reaction in ${u}` : `Reaction in ${u}`,
          detail: "Slack reaction added"
        };
      }
    case "microsoftTeams":
      {
        const s = a.metadata.channel_id;
        return {
          label: s !== void 0 ? `Teams message in ${s}` : "Microsoft Teams message",
          detail: "Microsoft Teams message received"
        };
      }
    case "microsoftTeamsChannelCreated":
      {
        const s = a.metadata.channel_name ?? a.metadata.channel_id;
        return {
          label: s !== void 0 ? `Teams channel created: ${s}` : "Microsoft Teams channel created",
          detail: "Microsoft Teams channel created"
        };
      }
    case "linear":
      return a.metadata.trigger_type === "endOfCycle" ? {
        label: a.metadata.cycle_name !== void 0 ? `Cycle: ${a.metadata.cycle_name}` : "End of cycle",
        detail: a.metadata.team_name ?? "Cycle completed"
      } : {
        label: a.metadata.issue_identifier !== void 0 ? `Linear ${a.metadata.issue_identifier}` : "Linear event",
        detail: a.metadata.issue_title ?? "Linear issue event"
      };
    case "cron":
      {
        const s = a.metadata.cron_expression;
        return s !== void 0 ? {
          label: "Scheduled",
          detail: Ran(s)
        } : {
          label: "Scheduled run",
          detail: "Cron trigger"
        };
      }
    case "pagerduty":
      {
        const s = a.metadata.event_type,
          l = s !== void 0 ? s.replace("incident.", "").replace(/_/g, " ") : "event";
        return {
          label: a.metadata.incident_title !== void 0 ? `Incident ${l}: ${a.metadata.incident_title}` : `PagerDuty incident ${l}`,
          detail: a.metadata.service_name ?? "PagerDuty event"
        };
      }
    case "sentry":
      {
        const s = a.metadata.title,
          l = a.metadata.short_id;
        return {
          label: s !== void 0 ? l !== void 0 ? `${l}: ${s}` : s : "Sentry issue",
          detail: a.metadata.project_slug !== void 0 && a.metadata.project_slug !== "" ? a.metadata.project_slug : "Sentry issue event"
        };
      }
    case "webhook":
      return {
        label: "Webhook",
        detail: "Webhook event"
      };
    case "unknown":
      return {
        label: "Unknown trigger",
        detail: "Trigger event"
      };
    default:
      return a;
  }
}
i(lli, "getTriggerDetailTextForVm");
function uli(r) {
  const e = {
    success: 0,
    error: 0,
    pending: 0,
    skipped: 0
  };
  for (const a of r.actions) e[a.status]++;
  return e;
}
i(uli, "getActionsSummaryForVm");
function MBe(r, e) {
  switch (r.actionType) {
    case "gitPr":
      {
        const a = r.metadata.pr_number,
          s = r.metadata.pr_title;
        return a !== void 0 ? s !== void 0 ? `PR #${a} ${s}` : `PR #${a}` : "Pull Request";
      }
    case "slack":
      {
        const a = r.metadata.channel,
          s = r.metadata.channel_name,
          l = r.metadata.is_thread === "true" ? " thread" : "",
          u = s ?? a;
        if (u !== void 0 && (u.startsWith("U") || u.startsWith("D"))) {
          const b = e?.get(u);
          return b !== void 0 ? `Slack DM \xB7 ${b}${l}` : `Slack DM${l}`;
        }
        const m = (a !== void 0 ? e?.get(a) : void 0) ?? s;
        return m !== void 0 && !nye(m) ? `Slack #${m}${l}` : a !== void 0 ? `Slack \xB7 private channel${l}` : "Slack";
      }
    case "readSlack":
      {
        const a = r.metadata.channel_name,
          s = r.metadata.message_count,
          l = a !== void 0 && !nye(a) ? a : void 0,
          u = l !== void 0 ? `#${l}` : void 0,
          p = s !== void 0 ? ` (${s} ${s === "1" ? "message" : "messages"})` : "";
        return r.metadata.is_thread === "true" ? u !== void 0 ? `Read thread in ${u}${p}` : `Read Slack thread${p}` : u !== void 0 ? `Read ${u}${p}` : `Read Slack${p}`;
      }
    case "microsoftTeams":
      {
        const a = r.metadata.channel_id;
        return a !== void 0 ? `Teams ${a}${r.metadata.is_thread === "true" ? " thread" : ""}` : "Microsoft Teams";
      }
    case "readMicrosoftTeams":
      {
        const a = r.metadata.channel_id;
        return a !== void 0 ? `Read Teams ${a}` : "Read Microsoft Teams";
      }
    case "prComment":
      {
        const a = r.metadata.pr_number,
          s = r.metadata.approve_action,
          l = r.metadata.pr_comment_operation,
          u = ili(r.metadata.resolved_thread_count);
        return l === "cleanup_only" ? u > 0 ? a !== void 0 ? `Resolved previous PR threads #${a}` : "Resolved previous PR threads" : a !== void 0 ? `No PR threads were resolved on PR #${a}` : "No PR threads were resolved" : s === "dismiss" ? a !== void 0 ? `Dismiss PR approval #${a}` : "Dismiss PR approval" : s === "approve" ? a !== void 0 ? `Approve PR #${a}` : "Approve PR" : a !== void 0 ? `Comment on PR #${a}` : "PR Comment";
      }
    case "requestReviewers":
      {
        const a = r.metadata.reviewers,
          s = r.metadata.reviewer_count;
        return a !== void 0 ? `Request reviewers: ${a}` : s !== void 0 ? `Request ${s} ${s === "1" ? "reviewer" : "reviewers"}` : "Request reviewers";
      }
    case "mcp":
      {
        const a = r.metadata.tool_name,
          s = r.metadata.server_name ?? r.metadata.name;
        return a !== void 0 && s !== void 0 ? `${s}: ${a}` : a ?? s ?? "MCP";
      }
    default:
      return r.actionType;
  }
}
i(MBe, "getActionContextLabelForVm");
function Dan(r) {
  switch (r.actionType) {
    case "gitPr":
      return "Failed to open Pull Request";
    case "slack":
      return "Failed to send Slack message";
    case "readSlack":
      return "Failed to read Slack channel";
    case "microsoftTeams":
      return "Failed to send Microsoft Teams message";
    case "readMicrosoftTeams":
      return "Failed to read Microsoft Teams channel";
    case "prComment":
      {
        const e = r.metadata.pr_number;
        return r.metadata.approve_action === "dismiss" ? e !== void 0 ? `Failed to dismiss PR approval on #${e}` : "Failed to dismiss PR approval" : r.metadata.approve_action === "approve" ? e !== void 0 ? `Failed to approve PR #${e}` : "Failed to approve PR" : e !== void 0 ? `Failed to comment on PR #${e}` : "Failed to comment on PR";
      }
    case "requestReviewers":
      return "Failed to request reviewers";
    case "mcp":
      {
        const e = r.metadata.tool_name,
          a = r.metadata.server_name ?? r.metadata.name;
        return e !== void 0 ? `Failed: ${e}` : a !== void 0 ? `Failed to run ${a}` : "Failed to run MCP action";
      }
    default:
      return `Failed to run ${r.actionType}`;
  }
}
i(Dan, "getActionErrorDescriptionForVm");
function PBe(r) {
  return [...r].sort((e, a) => e.timestampSeconds === 0 && a.timestampSeconds === 0 ? 0 : e.timestampSeconds === 0 ? 1 : a.timestampSeconds === 0 ? -1 : e.timestampSeconds - a.timestampSeconds);
}
i(PBe, "sortActionsByTimestampForVm");
function Fan(r) {
  const e = IB(r);
  if (e !== void 0) return {
    host: e.hostname,
    owner: e.owner,
    repo: e.name
  };
  if (r.startsWith("git@")) return null;
  let a;
  try {
    a = new URL(r);
  } catch {
    return null;
  }
  if (a.hostname !== "localhost" && a.hostname !== "127.0.0.1") return null;
  const s = a.pathname.split("/").filter(p => p.length > 0);
  if (s.length !== 3 || s[0]?.toLowerCase() !== "git") return null;
  const l = s[1],
    u = s[2]?.replace(/\.git$/i, "");
  return l === void 0 || l === "" || u === void 0 || u === "" ? null : {
    host: a.host,
    owner: l,
    repo: u
  };
}
i(Fan, "parseOriginCloneUrl");
function jBe(r) {
  return r !== void 0 && r.trim() !== "" && Fan(r.trim()) !== null;
}
i(jBe, "isOriginRepoUrlForVm");
function Oan(r) {
  for (const e of r.triggers) if (jBe(e.metadata.repo_url)) return !0;
  for (const e of r.actions) if (jBe(e.metadata.repo_url)) return !0;
  return !1;
}
i(Oan, "isOriginRunForVm");
function zan(r) {
  const e = r.prUrl?.trim();
  if (e) return e;
  const a = r.repoUrl?.trim(),
    s = r.prNumber?.trim();
  if (!a || !s) return null;
  const l = Fan(a);
  if (l !== null) return `https://${l.host}/${l.owner}/${l.repo}/github/${s}`;
  let u = a;
  u.startsWith("git@") ? u = `https://${u.slice(4).replace(":", "/")}` : u.startsWith("ssh://git@") && (u = `https://${u.slice(10)}`);
  let p;
  try {
    p = new URL(u);
  } catch {
    return null;
  }
  const m = p.pathname.replace(/\.git$/, "").replace(/\/+$/, "");
  return p.hostname.includes("gitlab.") ? `${p.origin}${m}/-/merge_requests/${s}` : p.hostname.includes("bitbucket.") ? `${p.origin}${m}/pull-requests/${s}` : `${p.origin}${m}/pull/${s}`;
}
i(zan, "buildPullRequestUrl");
function LBe(r) {
  const e = new URL("https://slack.com/app_redirect");
  return e.searchParams.set("channel", r.channel), r.teamId !== void 0 && r.teamId !== "" && e.searchParams.set("team", r.teamId), r.threadTs !== void 0 && r.threadTs !== "" && e.searchParams.set("thread_ts", r.threadTs), e.toString();
}
i(LBe, "buildSlackRedirectUrl");
function Ban(r) {
  return r === "issue_comment" || r === "note";
}
i(Ban, "isPullRequestCommentEvent");
function qan(r) {
  switch (r.actionType) {
    case "prComment":
    case "gitPr":
      return zan({
        repoUrl: r.metadata.repo_url,
        prNumber: r.metadata.pr_number,
        prUrl: r.metadata.pr_url
      });
    case "slack":
    case "readSlack":
      {
        const e = r.metadata.channel;
        return e === void 0 ? null : LBe({
          channel: e,
          teamId: r.metadata.slack_team_id,
          threadTs: r.metadata.thread_ts
        });
      }
    default:
      return null;
  }
}
i(qan, "getActionUrlForVm");
function Uan(r) {
  switch (r.triggerType) {
    case "git":
      return zan({
        repoUrl: r.metadata.repo_url,
        prNumber: r.metadata.pr_number,
        prUrl: r.metadata.pr_url
      });
    case "slack":
      {
        const e = r.metadata.channel;
        return e === void 0 ? null : LBe({
          channel: e,
          teamId: r.metadata.team_id,
          threadTs: r.metadata.thread_ts
        });
      }
    case "slackChannelCreated":
      {
        const e = r.metadata.channel_id;
        return e === void 0 ? null : LBe({
          channel: e,
          teamId: r.metadata.team_id
        });
      }
    case "linear":
    case "pagerduty":
    case "sentry":
      {
        const e = r.triggerType === "pagerduty" ? r.metadata.incident_url : r.metadata.issue_url;
        return e !== void 0 && e !== "" ? e : null;
      }
    case "slackReactionAdded":
    case "microsoftTeams":
    case "microsoftTeamsChannelCreated":
    case "cron":
    case "webhook":
    case "unknown":
      return null;
    default:
      return r;
  }
}
i(Uan, "getTriggerUrlForVm");
function Gan(r, e) {
  const a = [e.pr_number === void 0 ? void 0 : `#${e.pr_number}`, e.channel_name === void 0 || nye(e.channel_name) ? void 0 : `#${e.channel_name}`, e.issue_identifier, e.incident_title, e.title];
  for (const s of a) {
    if (s === void 0) continue;
    const l = r.indexOf(s);
    if (l !== -1) return {
      index: l,
      text: s
    };
  }
  return null;
}
i(Gan, "findLinkableTextForVm");
var dli = {
  shouldShowRetry: !1,
  canSelectRetry: !1,
  tooltip: void 0
};
function DBe(r) {
  if (r.status !== "failed") return dli;
  if (r.retry.kind === "eligible") return {
    shouldShowRetry: !0,
    canSelectRetry: !0,
    tooltip: void 0
  };
  if (r.retry.reason === "launchContextMissing") return dli;
  const e = r.retry.legacyReason?.trim();
  return {
    shouldShowRetry: !0,
    canSelectRetry: !1,
    tooltip: r.retry.reason === "permissionDenied" ? "You don't have permission to retry this automation run." : e !== void 0 && e !== "" ? e : "This run can't be retried."
  };
}
i(DBe, "getAutomationRunRetryStateForVm");
var hzi = new Set(["failedToStartAgent", "unauthenticatedRepoAccess", "resourceExhausted", "unavailable", "ciSignalFailure", "cloudAgentPlanRestricted", "concurrentLimitExceeded", "branchNotFound", "forkPrUnsupported", "modelBlocked", "invalidRequest", "payloadTooLarge"]);
function pli(r) {
  return r.status !== "failed" ? !1 : r.failureDetails !== void 0 && hzi.has(r.failureDetails.code) ? !0 : r.createdAtSeconds === r.updatedAtSeconds;
}
i(pli, "isFailedRunWithoutComposerForVm");