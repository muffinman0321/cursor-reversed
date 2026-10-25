function py_(e) {
  return e.isFeatureGateEnabled && e.privacyMode !== void 0 && e.privacyMode !== bl.UNSPECIFIED && e.privacyMode !== bl.NO_STORAGE;
}
function wTo(e) {
  const t = e.prompts;
  if (Array.isArray(t)) for (const n of t) {
    if (n === null || typeof n != "object") continue;
    const i = n;
    for (const r of Q0h) delete i[r];
  }
}
function N5n(e) {
  return {
    name: e.name,
    description: e.description,
    parameters: JSON.stringify(e.schema),
    ...(e.transcriptDisplay ? {
      _meta: {
        transcriptDisplay: e.transcriptDisplay
      }
    } : {})
  };
}
function my_(e) {
  return e.isAutomationToolsEnabled ? [r1h, s1h, o1h, a1h, c1h] : [];
}
function gy_(e) {
  return !1;
}
function fy_(e) {
  return e.isGlass === !0 && e.isAutomationToolsEnabled;
}
function p4(e) {
  return {
    content: [{
      type: "text",
      text: e
    }]
  };
}
function ker(e) {
  return p4(JSON.stringify(e, null, 2));
}
function Xbe(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function m4(e) {
  return {
    success: !1,
    error: e
  };
}
function O5n(e, t) {
  const n = new Set(t),
    i = Object.keys(e).filter(r => !n.has(r));
  return i.length > 0 ? `Unexpected arguments: ${i.join(", ")}` : void 0;
}
function wer(e, t, n) {
  const i = e[t];
  return i === void 0 ? n.required ? m4(`${n.label} must be non-empty`) : {
    success: !0,
    data: void 0
  } : typeof i != "string" || i.length === 0 ? m4(`${n.label} must be non-empty`) : {
    success: !0,
    data: i
  };
}
function F5n(e, t, n) {
  const i = e[t];
  return i === void 0 ? {
    success: !0,
    data: void 0
  } : typeof i != "string" ? m4(`${n.label} must be a string`) : {
    success: !0,
    data: i
  };
}
function R0h(e, t, n) {
  const i = e[t];
  return i === void 0 ? {
    success: !0,
    data: void 0
  } : typeof i != "number" || !Number.isInteger(i) ? m4(`${n.label} must be an integer`) : {
    success: !0,
    data: i
  };
}
function CTo(e, t, n) {
  const i = e[t];
  return i === void 0 ? {
    success: !0,
    data: void 0
  } : typeof i != "boolean" ? m4(`${n.label} must be a boolean`) : {
    success: !0,
    data: i
  };
}
function M0h(e) {
  const t = e.scope;
  return t === void 0 ? {
    success: !0,
    data: void 0
  } : typeof t != "string" && (typeof t != "number" || !Number.isInteger(t)) ? m4("scope must be a string or integer") : {
    success: !0,
    data: t
  };
}
function TTo(e) {
  const t = F5n(e, "description", {
    label: "description"
  });
  return !t.success || t.data === void 0 ? t : Y0h.test(t.data) ? m4("Automation description must not include stored automation metadata") : t;
}
function ETo(e, t) {
  const n = e.workflow;
  return n === void 0 ? t.required ? m4("workflow must be an object") : {
    success: !0,
    data: void 0
  } : Xbe(n) ? {
    success: !0,
    data: n
  } : m4("workflow must be an object");
}
function vy_(e) {
  const t = O5n(e, ["query", "teamId", "includeDisabled"]);
  if (t !== void 0) return m4(t);
  const n = F5n(e, "query", {
    label: "query"
  });
  if (!n.success) return n;
  const i = R0h(e, "teamId", {
    label: "teamId"
  });
  if (!i.success) return i;
  const r = CTo(e, "includeDisabled", {
    label: "includeDisabled"
  });
  return r.success ? {
    success: !0,
    data: {
      ...(n.data !== void 0 ? {
        query: n.data
      } : {}),
      ...(i.data !== void 0 ? {
        teamId: i.data
      } : {}),
      ...(r.data !== void 0 ? {
        includeDisabled: r.data
      } : {})
    }
  } : r;
}
function _y_(e) {
  const t = O5n(e, ["automationId"]);
  if (t !== void 0) return m4(t);
  const n = wer(e, "automationId", {
    required: !0,
    label: "automationId"
  });
  return !n.success || n.data === void 0 ? m4(n.success ? "automationId must be non-empty" : n.error) : {
    success: !0,
    data: {
      automationId: n.data
    }
  };
}
function by_(e) {
  const t = O5n(e, ["name", "description", "workflow", "scope", "templateId", "teamId"]);
  if (t !== void 0) return m4(t);
  const n = wer(e, "name", {
    required: !0,
    label: "Automation name"
  });
  if (!n.success || n.data === void 0) return m4(n.success ? "Automation name must be non-empty" : n.error);
  const i = TTo(e);
  if (!i.success) return i;
  const r = ETo(e, {
    required: !0
  });
  if (!r.success || r.data === void 0) return m4(r.success ? "workflow must be an object" : r.error);
  const s = M0h(e);
  if (!s.success) return s;
  const o = F5n(e, "templateId", {
    label: "templateId"
  });
  if (!o.success) return o;
  const a = R0h(e, "teamId", {
    label: "teamId"
  });
  return a.success ? {
    success: !0,
    data: {
      name: n.data,
      ...(i.data !== void 0 ? {
        description: i.data
      } : {}),
      workflow: r.data,
      ...(s.data !== void 0 ? {
        scope: s.data
      } : {}),
      ...(o.data !== void 0 ? {
        templateId: o.data
      } : {}),
      ...(a.data !== void 0 ? {
        teamId: a.data
      } : {})
    }
  } : a;
}
function yy_(e) {
  const t = O5n(e, ["workflow", "name", "description", "templateId"]);
  if (t !== void 0) return m4(t);
  const n = ETo(e, {
    required: !0
  });
  if (!n.success || n.data === void 0) return m4(n.success ? "workflow must be an object" : n.error);
  const i = F5n(e, "name", {
    label: "name"
  });
  if (!i.success) return i;
  const r = TTo(e);
  if (!r.success) return r;
  const s = F5n(e, "templateId", {
    label: "templateId"
  });
  return s.success ? {
    success: !0,
    data: {
      workflow: n.data,
      ...(i.data !== void 0 ? {
        name: i.data
      } : {}),
      ...(r.data !== void 0 ? {
        description: r.data
      } : {}),
      ...(s.data !== void 0 ? {
        templateId: s.data
      } : {})
    }
  } : s;
}
function Sy_(e) {
  const t = O5n(e, ["automationId", "name", "description", "workflow", "replaceWorkflow", "enabled", "scope"]);
  if (t !== void 0) return m4(t);
  const n = wer(e, "automationId", {
    required: !0,
    label: "automationId"
  });
  if (!n.success || n.data === void 0) return m4(n.success ? "automationId must be non-empty" : n.error);
  const i = wer(e, "name", {
    required: !1,
    label: "Automation name"
  });
  if (!i.success) return i;
  const r = TTo(e);
  if (!r.success) return r;
  const s = ETo(e, {
    required: !1
  });
  if (!s.success) return s;
  const o = CTo(e, "replaceWorkflow", {
    label: "replaceWorkflow"
  });
  if (!o.success) return o;
  if (s.data !== void 0 && o.data !== !0) return m4("replaceWorkflow must be true when workflow is provided because workflow updates replace the entire stored workflow");
  if (s.data === void 0 && o.data === !0) return m4("replaceWorkflow can only be true when workflow is provided");
  const a = CTo(e, "enabled", {
    label: "enabled"
  });
  if (!a.success) return a;
  const c = M0h(e);
  return c.success ? {
    success: !0,
    data: {
      automationId: n.data,
      ...(i.data !== void 0 ? {
        name: i.data
      } : {}),
      ...(r.data !== void 0 ? {
        description: r.data
      } : {}),
      ...(s.data !== void 0 ? {
        workflow: s.data
      } : {}),
      ...(o.data !== void 0 ? {
        replaceWorkflow: o.data
      } : {}),
      ...(a.data !== void 0 ? {
        enabled: a.data
      } : {}),
      ...(c.data !== void 0 ? {
        scope: c.data
      } : {})
    }
  } : c;
}
function B5n(e) {
  return e === void 0 || e === bl.UNSPECIFIED || e === bl.NO_STORAGE ? q0h : void 0;
}
function ky_(e) {
  wTo(e.workflow);
  const t = D5n.fromJson(e, {
    ignoreUnknownFields: !1
  });
  return t.creationSource = G7e.SKILL_MCP, t;
}
function wy_(e) {
  const {
    replaceWorkflow: t,
    ...n
  } = e;
  return n.workflow !== void 0 && wTo(n.workflow), qqt.fromJson(n, {
    ignoreUnknownFields: !1
  });
}
async function D0h(e) {
  const {
      operation: t,
      approvalDetails: n,
      approvalService: i
    } = e,
    r = t === "create" ? "Create" : "Update";
  return i.confirmAutomationRequest({
    operation: t,
    title: `${r} automation`,
    detail: n,
    primaryButton: `${r} Automation`,
    cancelButton: "Cancel",
    isRead: !1
  });
}
function Cy_(e) {
  const t = e !== null && typeof e == "object" && "toJson" in e && typeof e.toJson == "function" ? e.toJson() : e;
  return JSON.stringify(t, (i, r) => typeof r == "bigint" ? r.toString() : r) ?? String(t);
}
function P0h(e) {
  return e.split(/\r\n|\r|\n/, 1)[0];
}
function JTe(e) {
  if (e == null) return;
  const t = typeof e == "string" ? P0h(e) : e,
    n = Cy_(t);
  return n.length <= 96 ? n : `${n.slice(0, 93)}...`;
}
function ITo(e, t) {
  return `${e} ${e === 1 ? t : `${t}s`}`;
}
function zqt(e) {
  return e.length <= 3 ? e.join(", ") : `${e.slice(0, 3).join(", ")}, +${e.length - 3} more`;
}
function L0h(e, t, n) {
  const i = [...new Set(n)];
  return i.length === 0 ? ITo(e, t) : `${ITo(e, t)} (${zqt(i)})`;
}
function xTo(e) {
  if (!(typeof e == "string" && e.trim().length === 0)) return JTe(e);
}
function N0h(e) {
  const t = [...new Set(e.map(n => xTo(n)).filter(n => n !== void 0))];
  return t.length === 0 ? void 0 : zqt(t);
}
function iz(e, t) {
  return t.flatMap(n => {
    const i = e[n];
    return Array.isArray(i) ? i : [i];
  });
}
function VG(e, t, n) {
  if (t === void 0) return;
  const i = N0h(iz(t, n));
  return i === void 0 ? void 0 : `${e} ${i}`;
}
function Vte(e, t) {
  const n = e[t];
  return Xbe(n) ? n : void 0;
}
function Cer(e, t) {
  const n = e[t];
  return Array.isArray(n) ? n : void 0;
}
function Ter(e) {
  return e ? `https://cursor.com/automations/${encodeURIComponent(e)}` : void 0;
}
function Eer(e) {
  const t = typeof e == "bigint" ? Number(e) : e;
  if (!(!Number.isFinite(t) || t <= 0)) return new Date(t * 1e3).toISOString();
}
function ATo(e, t) {
  return e.map(n => n?.trim()).filter(n => n !== void 0 && n.length > 0).join(t);
}
function Ty_(e) {
  switch (e.trigger.case) {
    case "cron":
      return "cron";
    case "git":
      {
        const t = e.trigger.value.event.case;
        return t === void 0 ? "git" : `git ${t}`;
      }
    case "slackTrigger":
      return "slack message";
    case "slackMention":
      return "slack mention";
    case "slackReactionAdded":
    case "slackAnyReactionAdded":
      return "slack reaction";
    case "linear":
      {
        const t = e.trigger.value.event.case;
        return t === void 0 ? "linear" : `linear ${t}`;
      }
    case "slackChannelCreated":
      return "slack channel created";
    case "pagerduty":
      {
        const t = e.trigger.value.event.case;
        return t === void 0 ? "pagerduty" : `pagerduty ${t}`;
      }
    case "sentry":
      {
        const t = e.trigger.value.event.case;
        return t === void 0 ? "sentry" : `sentry ${t}`;
      }
    case "microsoftTeamsTrigger":
      return "microsoft teams message";
    case "microsoftTeamsChannelCreated":
      return "microsoft teams channel created";
    case "emailReceived":
      return "email received";
    case "webhook":
      return "webhook";
    case void 0:
      return "unknown trigger";
    default:
      return e.trigger;
  }
}
function O0h(e) {
  return Ty_(e);
}
function Ey_(e) {
  switch (e.action.case) {
    case "mcp":
      return "mcp";
    case "slack":
      return "slack";
    case "microsoftTeams":
      return "microsoft teams";
    case "gitPr":
      return "git PR";
    case "prComment":
      return "PR comment";
    case "manageCheckRun":
      return "manage check run";
    case "requestReviewers":
      return "request reviewers";
    case "readSlack":
      return "read Slack";
    case "approvePr":
      return "approve PR";
    case "resolveReviewThreads":
      return "resolve review threads";
    case "readMicrosoftTeams":
      return "read Microsoft Teams";
    case void 0:
      return "unknown action";
    default:
      return e.action;
  }
}
function F0h(e) {
  return Ey_(e);
}
function B0h(e) {
  const t = e.toJson();
  return Xbe(t) ? t : {};
}
function u1t(e, t) {
  if (Xbe(e)) return Vte(e, t) ?? e;
}
function d1t(e) {
  return e == null ? !1 : typeof e == "string" ? e.trim().length > 0 : Array.isArray(e) ? e.length > 0 : Xbe(e) ? Object.values(e).some(d1t) : e !== !1;
}
function Iy_(e, t) {
  return Object.keys(t).find(n => e[n] !== void 0);
}
function Ier(e, t, n) {
  return Array.isArray(e) ? e.flatMap(i => Ier(i, t, n)) : Xbe(e) ? Object.entries(e).flatMap(([i, r]) => {
    const s = n.length > 0 ? `${n}.${i}` : i;
    if (t.fields.has(i)) return [];
    const o = t.nested?.[i];
    return o !== void 0 ? Ier(r, o, s) : d1t(r) ? [s] : [];
  }) : d1t(e) ? [n] : [];
}
function U0h(e) {
  if (!Xbe(e.value)) return d1t(e.value) ? [e.path] : [];
  const t = Vte(e.value, e.wrapperKey),
    n = t === void 0 ? [] : Object.entries(e.value).filter(([a, c]) => a !== e.wrapperKey && d1t(c)).map(([a]) => `${e.path}.${a}`),
    i = t ?? e.value,
    r = Iy_(i, e.labelByKey);
  if (r === void 0) return [...n, ...Object.entries(i).filter(([a, c]) => d1t(c)).map(([a]) => `${e.path}.${a}`)];
  const s = Object.entries(i).filter(([a, c]) => a !== r && d1t(c)).map(([a]) => `${e.path}.${a}`),
    o = e.summarizedFieldsByKey[r] ?? {
      fields: new Set()
    };
  return [...n, ...s, ...Ier(i[r], o, `${e.path}.${r}`)];
}
function xy_(e) {
  const t = [...Ier(e.workflow, l1h, "workflow"), ...e.triggers.flatMap((i, r) => U0h({
      value: i,
      wrapperKey: "trigger",
      labelByKey: FTo,
      summarizedFieldsByKey: u1h,
      path: `trigger ${r + 1}`
    })), ...e.actions.flatMap((i, r) => U0h({
      value: i,
      wrapperKey: "action",
      labelByKey: BTo,
      summarizedFieldsByKey: d1h,
      path: `action ${r + 1}`
    }))],
    n = [...new Set(t)];
  return n.length === 0 ? void 0 : `additional config fields ${zqt(n)}`;
}
function $0h(e, t, n) {
  return e.map(i => {
    const r = u1t(i, t);
    return r === void 0 ? "unknown" : Object.keys(n).map(s => r[s] !== void 0 ? n[s] : void 0).find(s => s !== void 0) ?? "unknown";
  });
}
function Ay_(e) {
  const t = e.map(n => {
    const i = u1t(n, "action"),
      r = i === void 0 ? void 0 : Vte(i, "mcp"),
      s = r === void 0 ? void 0 : Vte(r, "server");
    if (s === void 0) return;
    if (s.id !== void 0 && s.id !== null) {
      const a = typeof s.id == "string" ? P0h(s.id) : String(s.id);
      return `MCP server id ${a.length <= 96 ? a : `${a.slice(0, 93)}...`}`;
    }
    const o = JTe(s.name);
    return o === void 0 ? "MCP server" : `MCP server ${o}`;
  }).filter(n => n !== void 0);
  return t.length === 0 ? void 0 : zqt([...new Set(t)]);
}
function Ry_(e) {
  const t = e.map((n, i) => {
    if (!Xbe(n)) return;
    const r = n.prompt;
    if (typeof r != "string" || r.trim().length === 0) return;
    const s = JTe(r),
      o = r.includes(`
`) ? ", multiline" : "";
    return s === void 0 ? void 0 : `${i + 1}: ${s} (${r.length} chars${o})`;
  }).filter(n => n !== void 0);
  return t.length === 0 ? void 0 : `prompt bodies ${zqt(t)}`;
}
function My_(e) {
  const t = e.flatMap(i => Xbe(i) ? iz(i, ["effortLevel"]) : []),
    n = N0h(t);
  return n === void 0 ? void 0 : `prompt effort ${n}`;
}
function Dy_(e) {
  const t = [],
    n = [],
    i = [],
    r = [];
  for (const s of e) {
    const o = u1t(s, "trigger"),
      a = o === void 0 ? void 0 : Vte(o, "git");
    if (a !== void 0) {
      for (const c of ["pullRequest", "push", "ciCompleted", "label", "issueLabeled"]) {
        const l = Vte(a, c);
        l !== void 0 && (t.push(...iz(l, ["repo", "repos"])), n.push(...iz(l, ["orgs"])), i.push(...iz(l, ["branch"])), r.push(...iz(l, ["labelName", "commentContains", "commenterAllowlist"])));
      }
      r.push(...iz(a, ["userAllowlist"]));
    }
  }
  return [VG("git trigger repos", {
    repos: t
  }, ["repos"]), VG("git trigger orgs", {
    orgs: n
  }, ["orgs"]), VG("git trigger branches", {
    branches: i
  }, ["branches"]), VG("git trigger filters", {
    filters: r
  }, ["filters"])].filter(s => s !== void 0);
}
function Py_(e) {
  const t = [],
    n = [],
    i = [],
    r = iz(e.workflow, ["slackNotifiedChannels"]),
    s = iz(e.workflow, ["slackCompletionReactionMode", "slackCompletionReactionCustomEmoji"]);
  for (const o of e.triggers) {
    const a = u1t(o, "trigger");
    for (const c of ["slackTrigger", "slackReactionAdded"]) {
      const l = a === void 0 ? void 0 : Vte(a, c);
      l !== void 0 && (t.push(...iz(l, ["channel", "channels"])), n.push(...iz(l, ["messageContains", "emojiName", "slackCompletionReactionMode", "slackCompletionReactionCustomEmoji"])));
    }
  }
  for (const o of e.actions) {
    const a = u1t(o, "action"),
      c = a === void 0 ? void 0 : Vte(a, "slack");
    c !== void 0 && (i.push(...iz(c, ["channel", "channels"])), c.generalized === !0 && i.push("generalized"), c.postAsThread === !0 && i.push("post as thread"));
  }
  return [VG("Slack trigger targets", {
    triggerChannels: t
  }, ["triggerChannels"]), VG("Slack trigger filters", {
    triggerFilters: n
  }, ["triggerFilters"]), VG("Slack action targets", {
    actionChannels: i
  }, ["actionChannels"]), VG("Slack notified channels", {
    notificationChannels: r
  }, ["notificationChannels"]), VG("Slack reactions", {
    reactions: s
  }, ["reactions"])].filter(o => o !== void 0);
}
function Ly_(e) {
  const t = [],
    n = [],
    i = [];
  for (const r of e.triggers) {
    const s = u1t(r, "trigger");
    for (const o of ["microsoftTeamsTrigger", "microsoftTeamsChannelCreated"]) {
      const a = s === void 0 ? void 0 : Vte(s, o);
      a !== void 0 && (t.push(...iz(a, ["teamId", "teamIds"])), n.push(...iz(a, ["channelIds"])), i.push(...iz(a, ["messageContains", "channelNameContains"])));
    }
  }
  for (const r of e.actions) {
    const s = u1t(r, "action"),
      o = s === void 0 ? void 0 : Vte(s, "microsoftTeams");
    o !== void 0 && (t.push(...iz(o, ["teamId"])), n.push(...iz(o, ["channelId", "channelIds"])), o.generalized === !0 && n.push("generalized"), o.respondInThread === !0 && n.push("respond in thread"), o.postAsThread === !0 && n.push("post as thread"));
  }
  return [VG("Teams targets", {
    teams: t
  }, ["teams"]), VG("Teams channels", {
    channels: n
  }, ["channels"]), VG("Teams filters", {
    filters: i
  }, ["filters"])].filter(r => r !== void 0);
}
function Ny_(e) {
  if (e === void 0) return [];
  const t = Vte(e, "privateWorker"),
    i = (Cer(t ?? {}, "labels") ?? []).map(r => {
      if (!Xbe(r)) return;
      const s = xTo(r.key),
        o = xTo(r.value);
      return s === void 0 || o === void 0 ? void 0 : `${s}=${o}`;
    }).filter(r => r !== void 0);
  return [VG("environment", e, ["environmentPublicId"]), e.skipInstall === !0 ? "skip install true" : void 0, i.length > 0 ? `private worker labels ${zqt(i)}` : void 0].filter(r => r !== void 0);
}
function H0h(e) {
  if (e === void 0) return "no workflow";
  const t = Cer(e, "triggers") ?? [],
    n = Cer(e, "actions") ?? [],
    i = Cer(e, "prompts") ?? [],
    r = Vte(e, "gitConfig"),
    s = Vte(e, "agentOptions"),
    o = [L0h(t.length, "trigger", $0h(t, "trigger", FTo)), L0h(n.length, "action", $0h(n, "action", BTo)), i.length > 0 ? ITo(i.length, "prompt") : void 0, Ry_(i), My_(i), VG("repo", r, ["repo"]), VG("repos", r, ["repos"]), VG("branch", r, ["branch"]), ...Dy_(t), VG("model", e, ["model"]), ...Ny_(s), e.memoryEnabled === !0 ? "memory enabled" : void 0, VG("managed config", e, ["managedConfig"]), Ay_(n), ...Py_({
      workflow: e,
      triggers: t,
      actions: n
    }), ...Ly_({
      triggers: t,
      actions: n
    }), xy_({
      workflow: e,
      triggers: t,
      actions: n
    })];
  return ATo(o, ", ");
}
function Oy_(e) {
  const t = B0h(e),
    n = Vte(t, "workflow"),
    i = [t.name !== void 0 ? `automation ${JTe(t.name)}` : "automation", `with ${H0h(n)}`, t.scope !== void 0 ? `scope ${JTe(t.scope)}` : "scope omitted (the team's default automation visibility applies; user-private for solo users)", t.teamId !== void 0 ? `team ${JTe(t.teamId)}` : void 0, t.templateId !== void 0 ? `template ${JTe(t.templateId)}` : void 0];
  return `Creates ${ATo(i, ", ")}.`;
}
function Fy_(e, t) {
  const n = B0h(t),
    i = JTe(n.automationId ?? e.automationId),
    r = [e.name !== void 0 ? `rename to ${JTe(n.name ?? e.name)}` : void 0, e.description !== void 0 ? "update description" : void 0, e.workflow !== void 0 ? `replace workflow with ${H0h(Vte(n, "workflow"))}` : void 0, e.enabled !== void 0 ? `set enabled to ${JTe(n.enabled ?? e.enabled)}` : void 0, e.scope !== void 0 ? `set scope to ${JTe(n.scope ?? e.scope)}` : void 0],
    s = ATo(r, ", ") || "update metadata";
  return `Updates automation ${i}: ${s}.`;
}
function By_(e) {
  if (e !== void 0) return e.length > 0 ? K0h : e;
}
function RTo(e) {
  return e === void 0 ? void 0 : z0h;
}
function Uy_(e) {
  return e === void 0 ? void 0 : X0h;
}
function $y_(e) {
  const t = e.workflow;
  if (!(t === void 0 || t.hidden === !0)) return {
    automationId: t.automationId,
    name: RTo(t.name),
    description: Uy_(t.description),
    enabled: t.enabled,
    ownerName: e.ownerName,
    scope: t.scope,
    createdAt: Eer(t.createdAt),
    updatedAt: Eer(t.updatedAt),
    url: Ter(t.automationId),
    triggerTypes: t.workflow?.triggers.map(O0h) ?? [],
    actionTypes: t.workflow?.actions.map(F0h) ?? []
  };
}
function Hy_(e) {
  if (e !== void 0) return {
    redaction: Z0h,
    triggerCount: e.triggers.length,
    actionCount: e.actions.length,
    promptCount: e.prompts.length,
    additionalConfigRedacted: !0
  };
}
function Wy_(e) {
  const t = e.workflow;
  if (!(t === void 0 || t.hidden === !0)) return {
    automationId: t.automationId,
    enabled: t.enabled,
    scope: t.scope,
    createdAt: Eer(t.createdAt),
    updatedAt: Eer(t.updatedAt),
    url: Ter(t.automationId),
    triggerTypes: t.workflow?.triggers.map(O0h) ?? [],
    actionTypes: t.workflow?.actions.map(F0h) ?? []
  };
}
function Gy_(e) {
  return Object.values(e).flatMap(t => Array.isArray(t) ? t : [t]).filter(t => typeof t == "string" || typeof t == "number" || typeof t == "boolean").map(t => String(t).toLowerCase()).join(" ");
}
function jy_(e, t) {
  const n = t?.trim().toLowerCase();
  if (!n) return 1;
  const i = Gy_(e),
    r = n.split(/\s+/).filter(o => o.length > 0);
  let s = 0;
  i.includes(n) && (s += 10);
  for (const o of r) i.includes(o) && (s += 2);
  return s;
}
function Vy_(e) {
  switch (e.result.case) {
    case "workflow":
      {
        const t = $y_(e.result.value),
          n = e.result.value.workflow;
        return t === void 0 || n === void 0 ? void 0 : {
          kind: "full",
          automation: t,
          workflow: Hy_(n.workflow)
        };
      }
    case "restrictedSummary":
      {
        const t = e.result.value;
        return {
          kind: "restricted",
          automation: {
            automationId: t.automationId,
            name: RTo(t.name),
            enabled: t.enabled,
            ownerName: t.ownerName,
            url: Ter(t.automationId)
          }
        };
      }
    case void 0:
      return;
    default:
      return e.result;
  }
}
function W0h(e, t = {}) {
  const n = e?.workflow;
  if (n !== void 0) return {
    automationId: n.automationId,
    name: t.visibleName !== void 0 ? t.visibleName : RTo(n.name),
    description: By_(n.description),
    enabled: n.enabled,
    scope: n.scope,
    url: Ter(n.automationId)
  };
}
function xer(e, t) {
  if (qy_(t)) throw t;
  return p4(`Failed to ${e} automation.`);
}
function qy_(e) {
  return e instanceof Error ? e.name === "Canceled" && e.message === "Canceled" || e.name === "CancellationError" : !1;
}
async function zy_(e, t) {
  const {
      aiService: n,
      privacyMode: i
    } = t,
    r = B5n(i);
  if (r !== void 0) return p4(r);
  const s = vy_(e);
  if (!s.success) return p4(`Error: ${s.error}`);
  try {
    const c = (await (await n.automationsClient()).listAutomations(new rer({
      ...(s.data.teamId !== void 0 ? {
        teamId: s.data.teamId
      } : {})
    }))).workflows.map(l => {
      const u = Wy_(l);
      if (u !== void 0) return {
        summary: u,
        matchScore: jy_(u, s.data.query)
      };
    }).filter(l => l !== void 0).filter(l => s.data.includeDisabled === !0 ? !0 : l.summary.enabled === !0).filter(l => s.data.query?.trim() ? l.matchScore > 0 : !0).sort((l, u) => u.matchScore - l.matchScore);
    return ker({
      automations: c.map(l => ({
        ...l.summary,
        matchScore: s.data.query?.trim() ? l.matchScore : void 0
      })),
      total: c.length
    });
  } catch (o) {
    return xer("list", o);
  }
}
async function Ky_(e, t) {
  const {
      aiService: n,
      privacyMode: i
    } = t,
    r = B5n(i);
  if (r !== void 0) return p4(r);
  const s = _y_(e);
  if (!s.success) return p4(`Error: ${s.error}`);
  try {
    const a = await (await n.automationsClient()).getAutomation(new P5n({
        automationId: s.data.automationId
      })),
      c = Vy_(a);
    return c === void 0 ? p4("Automation not found.") : ker(c);
  } catch (o) {
    return xer("fetch", o);
  }
}
async function Yy_(e, t) {
  const {
      aiService: n,
      approvalService: i,
      privacyMode: r
    } = t,
    s = B5n(r);
  if (s !== void 0) return p4(s);
  const o = by_(e);
  if (!o.success) return p4(`Error: ${o.error}`);
  let a;
  try {
    a = ky_(o.data);
  } catch (c) {
    const l = c instanceof Error ? c.message : String(c);
    return p4(`Error: Invalid automation payload: ${l}`);
  }
  try {
    if (!(await D0h({
      operation: "create",
      approvalDetails: Oy_(a),
      approvalService: i
    }))) return p4("Automation creation cancelled by user.");
    const u = await (await n.automationsClient()).createAutomation(a),
      h = W0h(u.workflow, {
        visibleName: o.data.name
      });
    return h === void 0 ? p4("Failed to create automation: backend returned no workflow") : ker({
      success: !0,
      automation: h
    });
  } catch (c) {
    return xer("create", c);
  }
}
async function Xy_(e, t) {
  const {
      aiService: n,
      approvalService: i,
      privacyMode: r
    } = t,
    s = B5n(r);
  if (s !== void 0) return p4(s);
  const o = Sy_(e);
  if (!o.success) return p4(`Error: ${o.error}`);
  let a;
  try {
    a = wy_(o.data);
  } catch (c) {
    const l = c instanceof Error ? c.message : String(c);
    return p4(`Error: Invalid automation payload: ${l}`);
  }
  try {
    if (!(await D0h({
      operation: "update",
      approvalDetails: Fy_(o.data, a),
      approvalService: i
    }))) return p4("Automation update cancelled by user.");
    const u = await (await n.automationsClient()).updateAutomation(a),
      h = W0h(u.workflow, {
        visibleName: o.data.name
      });
    return h === void 0 ? p4("Failed to update automation: backend returned no workflow") : ker({
      success: !0,
      automation: h
    });
  } catch (c) {
    return xer("update", c);
  }
}
function Zy_(e) {
  const t = globalThis.Buffer;
  if (t !== void 0) return t.from(e, "utf8").toString("base64url");
  const n = new TextEncoder().encode(e);
  let i = "";
  for (const r of n) i += String.fromCharCode(r);
  return globalThis.btoa(i).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function G0h(e) {
  const t = Xbe(e.workflow) ? e.workflow : e,
    {
      prompts: n,
      ...i
    } = t,
    r = Array.isArray(n) && n.some(o => Xbe(o) && typeof o.prompt == "string" && o.prompt.trim() !== ""),
    s = h1h.some(o => {
      const a = t[o];
      return typeof a == "string" && a.trim() !== "";
    });
  try {
    Ybe.fromJson(JSON.parse(JSON.stringify(!r && s ? i : t)), {
      ignoreUnknownFields: !0
    });
    return;
  } catch (o) {
    return o instanceof Error ? o.message : String(o);
  }
}
function Qy_(e) {
  const t = JSON.parse(JSON.stringify(e.workflow));
  wTo(t);
  const n = G0h(t);
  if (n !== void 0) throw new Error(n);
  const i = {
      ...(e.name !== void 0 ? {
        name: e.name
      } : {}),
      ...(e.description !== void 0 ? {
        description: e.description
      } : {}),
      ...(e.templateId !== void 0 ? {
        templateId: e.templateId
      } : {}),
      workflow: t
    },
    r = Zy_(JSON.stringify(i)),
    s = new URL(j0h);
  return s.searchParams.set("prefill", r), s.toString();
}
async function Jy_(e, t) {
  const {
      privacyMode: n
    } = t,
    i = B5n(n);
  if (i !== void 0) return p4(i);
  const r = yy_(e);
  if (!r.success) return p4(`Error: ${r.error}`);
  try {
    const s = Qy_(r.data);
    return p4(s);
  } catch (s) {
    const o = s instanceof Error ? s.message : String(s);
    return p4(`Error: Failed to build automation prefill URL: ${o}`);
  }
}