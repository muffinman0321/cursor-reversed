function XWk(t) {
  return t.isFeatureGateEnabled && t.privacyMode !== void 0 && t.privacyMode !== uu.UNSPECIFIED && t.privacyMode !== uu.NO_STORAGE;
}
function zcl(t) {
  const e = t.prompts;
  if (Array.isArray(e)) for (const n of e) {
    if (n === null || typeof n != "object") continue;
    const i = n;
    for (const r of Zbf) delete i[r];
  }
}
function hxi(t) {
  return {
    name: t.name,
    description: t.description,
    parameters: JSON.stringify(t.schema),
    ...(t.transcriptDisplay ? {
      _meta: {
        transcriptDisplay: t.transcriptDisplay
      }
    } : {})
  };
}
function QWk(t) {
  return t.isAutomationToolsEnabled ? [ryf, syf, oyf, ayf, lyf] : [];
}
function ZWk(t) {
  return !1;
}
function JWk(t) {
  return t.isGlass === !0 && t.isAutomationToolsEnabled;
}
function yG(t) {
  return {
    content: [{
      type: "text",
      text: t
    }]
  };
}
function Xas(t) {
  return yG(JSON.stringify(t, null, 2));
}
function jPe(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function SG(t) {
  return {
    success: !1,
    error: t
  };
}
function pxi(t, e) {
  const n = new Set(e),
    i = Object.keys(t).filter(r => !n.has(r));
  return i.length > 0 ? `Unexpected arguments: ${i.join(", ")}` : void 0;
}
function Qas(t, e, n) {
  const i = t[e];
  return i === void 0 ? n.required ? SG(`${n.label} must be non-empty`) : {
    success: !0,
    data: void 0
  } : typeof i != "string" || i.length === 0 ? SG(`${n.label} must be non-empty`) : {
    success: !0,
    data: i
  };
}
function mxi(t, e, n) {
  const i = t[e];
  return i === void 0 ? {
    success: !0,
    data: void 0
  } : typeof i != "string" ? SG(`${n.label} must be a string`) : {
    success: !0,
    data: i
  };
}
function Rbf(t, e, n) {
  const i = t[e];
  return i === void 0 ? {
    success: !0,
    data: void 0
  } : typeof i != "number" || !Number.isInteger(i) ? SG(`${n.label} must be an integer`) : {
    success: !0,
    data: i
  };
}
function Vcl(t, e, n) {
  const i = t[e];
  return i === void 0 ? {
    success: !0,
    data: void 0
  } : typeof i != "boolean" ? SG(`${n.label} must be a boolean`) : {
    success: !0,
    data: i
  };
}
function Pbf(t) {
  const e = t.scope;
  return e === void 0 ? {
    success: !0,
    data: void 0
  } : typeof e != "string" && (typeof e != "number" || !Number.isInteger(e)) ? SG("scope must be a string or integer") : {
    success: !0,
    data: e
  };
}
function Kcl(t) {
  const e = mxi(t, "description", {
    label: "description"
  });
  return !e.success || e.data === void 0 ? e : Ybf.test(e.data) ? SG("Automation description must not include stored automation metadata") : e;
}
function Ycl(t, e) {
  const n = t.workflow;
  return n === void 0 ? e.required ? SG("workflow must be an object") : {
    success: !0,
    data: void 0
  } : jPe(n) ? {
    success: !0,
    data: n
  } : SG("workflow must be an object");
}
function eGk(t) {
  const e = pxi(t, ["query", "teamId", "includeDisabled"]);
  if (e !== void 0) return SG(e);
  const n = mxi(t, "query", {
    label: "query"
  });
  if (!n.success) return n;
  const i = Rbf(t, "teamId", {
    label: "teamId"
  });
  if (!i.success) return i;
  const r = Vcl(t, "includeDisabled", {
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
function tGk(t) {
  const e = pxi(t, ["automationId"]);
  if (e !== void 0) return SG(e);
  const n = Qas(t, "automationId", {
    required: !0,
    label: "automationId"
  });
  return !n.success || n.data === void 0 ? SG(n.success ? "automationId must be non-empty" : n.error) : {
    success: !0,
    data: {
      automationId: n.data
    }
  };
}
function nGk(t) {
  const e = pxi(t, ["name", "description", "workflow", "scope", "templateId", "teamId"]);
  if (e !== void 0) return SG(e);
  const n = Qas(t, "name", {
    required: !0,
    label: "Automation name"
  });
  if (!n.success || n.data === void 0) return SG(n.success ? "Automation name must be non-empty" : n.error);
  const i = Kcl(t);
  if (!i.success) return i;
  const r = Ycl(t, {
    required: !0
  });
  if (!r.success || r.data === void 0) return SG(r.success ? "workflow must be an object" : r.error);
  const s = Pbf(t);
  if (!s.success) return s;
  const o = mxi(t, "templateId", {
    label: "templateId"
  });
  if (!o.success) return o;
  const a = Rbf(t, "teamId", {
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
function iGk(t) {
  const e = pxi(t, ["workflow", "name", "description", "templateId"]);
  if (e !== void 0) return SG(e);
  const n = Ycl(t, {
    required: !0
  });
  if (!n.success || n.data === void 0) return SG(n.success ? "workflow must be an object" : n.error);
  const i = mxi(t, "name", {
    label: "name"
  });
  if (!i.success) return i;
  const r = Kcl(t);
  if (!r.success) return r;
  const s = mxi(t, "templateId", {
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
function rGk(t) {
  const e = pxi(t, ["automationId", "name", "description", "workflow", "replaceWorkflow", "enabled", "scope"]);
  if (e !== void 0) return SG(e);
  const n = Qas(t, "automationId", {
    required: !0,
    label: "automationId"
  });
  if (!n.success || n.data === void 0) return SG(n.success ? "automationId must be non-empty" : n.error);
  const i = Qas(t, "name", {
    required: !1,
    label: "Automation name"
  });
  if (!i.success) return i;
  const r = Kcl(t);
  if (!r.success) return r;
  const s = Ycl(t, {
    required: !1
  });
  if (!s.success) return s;
  const o = Vcl(t, "replaceWorkflow", {
    label: "replaceWorkflow"
  });
  if (!o.success) return o;
  if (s.data !== void 0 && o.data !== !0) return SG("replaceWorkflow must be true when workflow is provided because workflow updates replace the entire stored workflow");
  if (s.data === void 0 && o.data === !0) return SG("replaceWorkflow can only be true when workflow is provided");
  const a = Vcl(t, "enabled", {
    label: "enabled"
  });
  if (!a.success) return a;
  const l = Pbf(t);
  return l.success ? {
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
      ...(l.data !== void 0 ? {
        scope: l.data
      } : {})
    }
  } : l;
}
function fxi(t) {
  return t === void 0 || t === uu.UNSPECIFIED || t === uu.NO_STORAGE ? zbf : void 0;
}
function sGk(t) {
  zcl(t.workflow);
  const e = uxi.fromJson(t, {
    ignoreUnknownFields: !1
  });
  return e.creationSource = Hat.SKILL_MCP, e;
}
function oGk(t) {
  const {
    replaceWorkflow: e,
    ...n
  } = t;
  return n.workflow !== void 0 && zcl(n.workflow), VAn.fromJson(n, {
    ignoreUnknownFields: !1
  });
}
async function Mbf(t) {
  const {
      operation: e,
      approvalDetails: n,
      approvalService: i
    } = t,
    r = e === "create" ? "Create" : "Update";
  return i.confirmAutomationRequest({
    operation: e,
    title: `${r} automation`,
    detail: n,
    primaryButton: `${r} Automation`,
    cancelButton: "Cancel",
    isRead: !1
  });
}
function aGk(t) {
  const e = t !== null && typeof t == "object" && "toJson" in t && typeof t.toJson == "function" ? t.toJson() : t;
  return JSON.stringify(e, (i, r) => typeof r == "bigint" ? r.toString() : r) ?? String(e);
}
function Dbf(t) {
  return t.split(/\r\n|\r|\n/, 1)[0];
}
function S4e(t) {
  if (t == null) return;
  const e = typeof t == "string" ? Dbf(t) : t,
    n = aGk(e);
  return n.length <= 96 ? n : `${n.slice(0, 93)}...`;
}
function Xcl(t, e) {
  return `${t} ${t === 1 ? e : `${e}s`}`;
}
function KAn(t) {
  return t.length <= 3 ? t.join(", ") : `${t.slice(0, 3).join(", ")}, +${t.length - 3} more`;
}
function Nbf(t, e, n) {
  const i = [...new Set(n)];
  return i.length === 0 ? Xcl(t, e) : `${Xcl(t, e)} (${KAn(i)})`;
}
function Qcl(t) {
  if (!(typeof t == "string" && t.trim().length === 0)) return S4e(t);
}
function Lbf(t) {
  const e = [...new Set(t.map(n => Qcl(n)).filter(n => n !== void 0))];
  return e.length === 0 ? void 0 : KAn(e);
}
function vie(t, e) {
  return e.flatMap(n => {
    const i = t[n];
    return Array.isArray(i) ? i : [i];
  });
}
function kJ(t, e, n) {
  if (e === void 0) return;
  const i = Lbf(vie(e, n));
  return i === void 0 ? void 0 : `${t} ${i}`;
}
function Upe(t, e) {
  const n = t[e];
  return jPe(n) ? n : void 0;
}
function Zas(t, e) {
  const n = t[e];
  return Array.isArray(n) ? n : void 0;
}
function Jas(t) {
  return t ? `https://cursor.com/automations/${encodeURIComponent(t)}` : void 0;
}
function els(t) {
  const e = typeof t == "bigint" ? Number(t) : t;
  if (!(!Number.isFinite(e) || e <= 0)) return new Date(e * 1e3).toISOString();
}
function Zcl(t, e) {
  return t.map(n => n?.trim()).filter(n => n !== void 0 && n.length > 0).join(e);
}
function lGk(t) {
  switch (t.trigger.case) {
    case "cron":
      return "cron";
    case "git":
      {
        const e = t.trigger.value.event.case;
        return e === void 0 ? "git" : `git ${e}`;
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
        const e = t.trigger.value.event.case;
        return e === void 0 ? "linear" : `linear ${e}`;
      }
    case "slackChannelCreated":
      return "slack channel created";
    case "pagerduty":
      {
        const e = t.trigger.value.event.case;
        return e === void 0 ? "pagerduty" : `pagerduty ${e}`;
      }
    case "sentry":
      {
        const e = t.trigger.value.event.case;
        return e === void 0 ? "sentry" : `sentry ${e}`;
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
      return t.trigger;
  }
}
function Obf(t) {
  return lGk(t);
}
function cGk(t) {
  switch (t.action.case) {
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
      return t.action;
  }
}
function Fbf(t) {
  return cGk(t);
}
function Bbf(t) {
  const e = t.toJson();
  return jPe(e) ? e : {};
}
function zVt(t, e) {
  if (jPe(t)) return Upe(t, e) ?? t;
}
function VVt(t) {
  return t == null ? !1 : typeof t == "string" ? t.trim().length > 0 : Array.isArray(t) ? t.length > 0 : jPe(t) ? Object.values(t).some(VVt) : t !== !1;
}
function uGk(t, e) {
  return Object.keys(e).find(n => t[n] !== void 0);
}
function tls(t, e, n) {
  return Array.isArray(t) ? t.flatMap(i => tls(i, e, n)) : jPe(t) ? Object.entries(t).flatMap(([i, r]) => {
    const s = n.length > 0 ? `${n}.${i}` : i;
    if (e.fields.has(i)) return [];
    const o = e.nested?.[i];
    return o !== void 0 ? tls(r, o, s) : VVt(r) ? [s] : [];
  }) : VVt(t) ? [n] : [];
}
function Ubf(t) {
  if (!jPe(t.value)) return VVt(t.value) ? [t.path] : [];
  const e = Upe(t.value, t.wrapperKey),
    n = e === void 0 ? [] : Object.entries(t.value).filter(([a, l]) => a !== t.wrapperKey && VVt(l)).map(([a]) => `${t.path}.${a}`),
    i = e ?? t.value,
    r = uGk(i, t.labelByKey);
  if (r === void 0) return [...n, ...Object.entries(i).filter(([a, l]) => VVt(l)).map(([a]) => `${t.path}.${a}`)];
  const s = Object.entries(i).filter(([a, l]) => a !== r && VVt(l)).map(([a]) => `${t.path}.${a}`),
    o = t.summarizedFieldsByKey[r] ?? {
      fields: new Set()
    };
  return [...n, ...s, ...tls(i[r], o, `${t.path}.${r}`)];
}
function dGk(t) {
  const e = [...tls(t.workflow, cyf, "workflow"), ...t.triggers.flatMap((i, r) => Ubf({
      value: i,
      wrapperKey: "trigger",
      labelByKey: oul,
      summarizedFieldsByKey: uyf,
      path: `trigger ${r + 1}`
    })), ...t.actions.flatMap((i, r) => Ubf({
      value: i,
      wrapperKey: "action",
      labelByKey: aul,
      summarizedFieldsByKey: dyf,
      path: `action ${r + 1}`
    }))],
    n = [...new Set(e)];
  return n.length === 0 ? void 0 : `additional config fields ${KAn(n)}`;
}
function jbf(t, e, n) {
  return t.map(i => {
    const r = zVt(i, e);
    return r === void 0 ? "unknown" : Object.keys(n).map(s => r[s] !== void 0 ? n[s] : void 0).find(s => s !== void 0) ?? "unknown";
  });
}
function hGk(t) {
  const e = t.map(n => {
    const i = zVt(n, "action"),
      r = i === void 0 ? void 0 : Upe(i, "mcp"),
      s = r === void 0 ? void 0 : Upe(r, "server");
    if (s === void 0) return;
    if (s.id !== void 0 && s.id !== null) {
      const a = typeof s.id == "string" ? Dbf(s.id) : String(s.id);
      return `MCP server id ${a.length <= 96 ? a : `${a.slice(0, 93)}...`}`;
    }
    const o = S4e(s.name);
    return o === void 0 ? "MCP server" : `MCP server ${o}`;
  }).filter(n => n !== void 0);
  return e.length === 0 ? void 0 : KAn([...new Set(e)]);
}
function pGk(t) {
  const e = t.map((n, i) => {
    if (!jPe(n)) return;
    const r = n.prompt;
    if (typeof r != "string" || r.trim().length === 0) return;
    const s = S4e(r),
      o = r.includes(`
`) ? ", multiline" : "";
    return s === void 0 ? void 0 : `${i + 1}: ${s} (${r.length} chars${o})`;
  }).filter(n => n !== void 0);
  return e.length === 0 ? void 0 : `prompt bodies ${KAn(e)}`;
}
function mGk(t) {
  const e = t.flatMap(i => jPe(i) ? vie(i, ["effortLevel"]) : []),
    n = Lbf(e);
  return n === void 0 ? void 0 : `prompt effort ${n}`;
}
function fGk(t) {
  const e = [],
    n = [],
    i = [],
    r = [];
  for (const s of t) {
    const o = zVt(s, "trigger"),
      a = o === void 0 ? void 0 : Upe(o, "git");
    if (a !== void 0) {
      for (const l of ["pullRequest", "push", "ciCompleted", "label", "issueLabeled"]) {
        const c = Upe(a, l);
        c !== void 0 && (e.push(...vie(c, ["repo", "repos"])), n.push(...vie(c, ["orgs"])), i.push(...vie(c, ["branch"])), r.push(...vie(c, ["labelName", "commentContains", "commenterAllowlist"])));
      }
      r.push(...vie(a, ["userAllowlist"]));
    }
  }
  return [kJ("git trigger repos", {
    repos: e
  }, ["repos"]), kJ("git trigger orgs", {
    orgs: n
  }, ["orgs"]), kJ("git trigger branches", {
    branches: i
  }, ["branches"]), kJ("git trigger filters", {
    filters: r
  }, ["filters"])].filter(s => s !== void 0);
}
function gGk(t) {
  const e = [],
    n = [],
    i = [],
    r = vie(t.workflow, ["slackNotifiedChannels"]),
    s = vie(t.workflow, ["slackCompletionReactionMode", "slackCompletionReactionCustomEmoji"]);
  for (const o of t.triggers) {
    const a = zVt(o, "trigger");
    for (const l of ["slackTrigger", "slackReactionAdded"]) {
      const c = a === void 0 ? void 0 : Upe(a, l);
      c !== void 0 && (e.push(...vie(c, ["channel", "channels"])), n.push(...vie(c, ["messageContains", "emojiName", "slackCompletionReactionMode", "slackCompletionReactionCustomEmoji"])));
    }
  }
  for (const o of t.actions) {
    const a = zVt(o, "action"),
      l = a === void 0 ? void 0 : Upe(a, "slack");
    l !== void 0 && (i.push(...vie(l, ["channel", "channels"])), l.generalized === !0 && i.push("generalized"), l.postAsThread === !0 && i.push("post as thread"));
  }
  return [kJ("Slack trigger targets", {
    triggerChannels: e
  }, ["triggerChannels"]), kJ("Slack trigger filters", {
    triggerFilters: n
  }, ["triggerFilters"]), kJ("Slack action targets", {
    actionChannels: i
  }, ["actionChannels"]), kJ("Slack notified channels", {
    notificationChannels: r
  }, ["notificationChannels"]), kJ("Slack reactions", {
    reactions: s
  }, ["reactions"])].filter(o => o !== void 0);
}
function vGk(t) {
  const e = [],
    n = [],
    i = [];
  for (const r of t.triggers) {
    const s = zVt(r, "trigger");
    for (const o of ["microsoftTeamsTrigger", "microsoftTeamsChannelCreated"]) {
      const a = s === void 0 ? void 0 : Upe(s, o);
      a !== void 0 && (e.push(...vie(a, ["teamId", "teamIds"])), n.push(...vie(a, ["channelIds"])), i.push(...vie(a, ["messageContains", "channelNameContains"])));
    }
  }
  for (const r of t.actions) {
    const s = zVt(r, "action"),
      o = s === void 0 ? void 0 : Upe(s, "microsoftTeams");
    o !== void 0 && (e.push(...vie(o, ["teamId"])), n.push(...vie(o, ["channelId", "channelIds"])), o.generalized === !0 && n.push("generalized"), o.respondInThread === !0 && n.push("respond in thread"), o.postAsThread === !0 && n.push("post as thread"));
  }
  return [kJ("Teams targets", {
    teams: e
  }, ["teams"]), kJ("Teams channels", {
    channels: n
  }, ["channels"]), kJ("Teams filters", {
    filters: i
  }, ["filters"])].filter(r => r !== void 0);
}
function _Gk(t) {
  if (t === void 0) return [];
  const e = Upe(t, "privateWorker"),
    i = (Zas(e ?? {}, "labels") ?? []).map(r => {
      if (!jPe(r)) return;
      const s = Qcl(r.key),
        o = Qcl(r.value);
      return s === void 0 || o === void 0 ? void 0 : `${s}=${o}`;
    }).filter(r => r !== void 0);
  return [kJ("environment", t, ["environmentPublicId"]), t.skipInstall === !0 ? "skip install true" : void 0, i.length > 0 ? `private worker labels ${KAn(i)}` : void 0].filter(r => r !== void 0);
}
function $bf(t) {
  if (t === void 0) return "no workflow";
  const e = Zas(t, "triggers") ?? [],
    n = Zas(t, "actions") ?? [],
    i = Zas(t, "prompts") ?? [],
    r = Upe(t, "gitConfig"),
    s = Upe(t, "agentOptions"),
    o = [Nbf(e.length, "trigger", jbf(e, "trigger", oul)), Nbf(n.length, "action", jbf(n, "action", aul)), i.length > 0 ? Xcl(i.length, "prompt") : void 0, pGk(i), mGk(i), kJ("repo", r, ["repo"]), kJ("repos", r, ["repos"]), kJ("branch", r, ["branch"]), ...fGk(e), kJ("model", t, ["model"]), ..._Gk(s), t.memoryEnabled === !0 ? "memory enabled" : void 0, kJ("managed config", t, ["managedConfig"]), hGk(n), ...gGk({
      workflow: t,
      triggers: e,
      actions: n
    }), ...vGk({
      triggers: e,
      actions: n
    }), dGk({
      workflow: t,
      triggers: e,
      actions: n
    })];
  return Zcl(o, ", ");
}
function bGk(t) {
  const e = Bbf(t),
    n = Upe(e, "workflow"),
    i = [e.name !== void 0 ? `automation ${S4e(e.name)}` : "automation", `with ${$bf(n)}`, e.scope !== void 0 ? `scope ${S4e(e.scope)}` : "scope omitted (the team's default automation visibility applies; user-private for solo users)", e.teamId !== void 0 ? `team ${S4e(e.teamId)}` : void 0, e.templateId !== void 0 ? `template ${S4e(e.templateId)}` : void 0];
  return `Creates ${Zcl(i, ", ")}.`;
}
function yGk(t, e) {
  const n = Bbf(e),
    i = S4e(n.automationId ?? t.automationId),
    r = [t.name !== void 0 ? `rename to ${S4e(n.name ?? t.name)}` : void 0, t.description !== void 0 ? "update description" : void 0, t.workflow !== void 0 ? `replace workflow with ${$bf(Upe(n, "workflow"))}` : void 0, t.enabled !== void 0 ? `set enabled to ${S4e(n.enabled ?? t.enabled)}` : void 0, t.scope !== void 0 ? `set scope to ${S4e(n.scope ?? t.scope)}` : void 0],
    s = Zcl(r, ", ") || "update metadata";
  return `Updates automation ${i}: ${s}.`;
}
function SGk(t) {
  if (t !== void 0) return t.length > 0 ? Kbf : t;
}
function Jcl(t) {
  return t === void 0 ? void 0 : Vbf;
}
function kGk(t) {
  return t === void 0 ? void 0 : Xbf;
}
function wGk(t) {
  const e = t.workflow;
  if (!(e === void 0 || e.hidden === !0)) return {
    automationId: e.automationId,
    name: Jcl(e.name),
    description: kGk(e.description),
    enabled: e.enabled,
    ownerName: t.ownerName,
    scope: e.scope,
    createdAt: els(e.createdAt),
    updatedAt: els(e.updatedAt),
    url: Jas(e.automationId),
    triggerTypes: e.workflow?.triggers.map(Obf) ?? [],
    actionTypes: e.workflow?.actions.map(Fbf) ?? []
  };
}
function CGk(t) {
  if (t !== void 0) return {
    redaction: Qbf,
    triggerCount: t.triggers.length,
    actionCount: t.actions.length,
    promptCount: t.prompts.length,
    additionalConfigRedacted: !0
  };
}
function TGk(t) {
  const e = t.workflow;
  if (!(e === void 0 || e.hidden === !0)) return {
    automationId: e.automationId,
    enabled: e.enabled,
    scope: e.scope,
    createdAt: els(e.createdAt),
    updatedAt: els(e.updatedAt),
    url: Jas(e.automationId),
    triggerTypes: e.workflow?.triggers.map(Obf) ?? [],
    actionTypes: e.workflow?.actions.map(Fbf) ?? []
  };
}
function EGk(t) {
  return Object.values(t).flatMap(e => Array.isArray(e) ? e : [e]).filter(e => typeof e == "string" || typeof e == "number" || typeof e == "boolean").map(e => String(e).toLowerCase()).join(" ");
}
function IGk(t, e) {
  const n = e?.trim().toLowerCase();
  if (!n) return 1;
  const i = EGk(t),
    r = n.split(/\s+/).filter(o => o.length > 0);
  let s = 0;
  i.includes(n) && (s += 10);
  for (const o of r) i.includes(o) && (s += 2);
  return s;
}
function xGk(t) {
  switch (t.result.case) {
    case "workflow":
      {
        const e = wGk(t.result.value),
          n = t.result.value.workflow;
        return e === void 0 || n === void 0 ? void 0 : {
          kind: "full",
          automation: e,
          workflow: CGk(n.workflow)
        };
      }
    case "restrictedSummary":
      {
        const e = t.result.value;
        return {
          kind: "restricted",
          automation: {
            automationId: e.automationId,
            name: Jcl(e.name),
            enabled: e.enabled,
            ownerName: e.ownerName,
            url: Jas(e.automationId)
          }
        };
      }
    case void 0:
      return;
    default:
      return t.result;
  }
}
function Hbf(t, e = {}) {
  const n = t?.workflow;
  if (n !== void 0) return {
    automationId: n.automationId,
    name: e.visibleName !== void 0 ? e.visibleName : Jcl(n.name),
    description: SGk(n.description),
    enabled: n.enabled,
    scope: n.scope,
    url: Jas(n.automationId)
  };
}
function nls(t, e) {
  if (AGk(e)) throw e;
  return yG(`Failed to ${t} automation.`);
}
function AGk(t) {
  return t instanceof Error ? t.name === "Canceled" && t.message === "Canceled" || t.name === "CancellationError" : !1;
}
async function RGk(t, e) {
  const {
      aiService: n,
      privacyMode: i
    } = e,
    r = fxi(i);
  if (r !== void 0) return yG(r);
  const s = eGk(t);
  if (!s.success) return yG(`Error: ${s.error}`);
  try {
    const l = (await (await n.automationsClient()).listAutomations(new Mas({
      ...(s.data.teamId !== void 0 ? {
        teamId: s.data.teamId
      } : {})
    }))).workflows.map(c => {
      const u = TGk(c);
      if (u !== void 0) return {
        summary: u,
        matchScore: IGk(u, s.data.query)
      };
    }).filter(c => c !== void 0).filter(c => s.data.includeDisabled === !0 ? !0 : c.summary.enabled === !0).filter(c => s.data.query?.trim() ? c.matchScore > 0 : !0).sort((c, u) => u.matchScore - c.matchScore);
    return Xas({
      automations: l.map(c => ({
        ...c.summary,
        matchScore: s.data.query?.trim() ? c.matchScore : void 0
      })),
      total: l.length
    });
  } catch (o) {
    return nls("list", o);
  }
}
async function PGk(t, e) {
  const {
      aiService: n,
      privacyMode: i
    } = e,
    r = fxi(i);
  if (r !== void 0) return yG(r);
  const s = tGk(t);
  if (!s.success) return yG(`Error: ${s.error}`);
  try {
    const a = await (await n.automationsClient()).getAutomation(new zAn({
        automationId: s.data.automationId
      })),
      l = xGk(a);
    return l === void 0 ? yG("Automation not found.") : Xas(l);
  } catch (o) {
    return nls("fetch", o);
  }
}
async function MGk(t, e) {
  const {
      aiService: n,
      approvalService: i,
      privacyMode: r
    } = e,
    s = fxi(r);
  if (s !== void 0) return yG(s);
  const o = nGk(t);
  if (!o.success) return yG(`Error: ${o.error}`);
  let a;
  try {
    a = sGk(o.data);
  } catch (l) {
    const c = l instanceof Error ? l.message : String(l);
    return yG(`Error: Invalid automation payload: ${c}`);
  }
  try {
    if (!(await Mbf({
      operation: "create",
      approvalDetails: bGk(a),
      approvalService: i
    }))) return yG("Automation creation cancelled by user.");
    const u = await (await n.automationsClient()).createAutomation(a),
      d = Hbf(u.workflow, {
        visibleName: o.data.name
      });
    return d === void 0 ? yG("Failed to create automation: backend returned no workflow") : Xas({
      success: !0,
      automation: d
    });
  } catch (l) {
    return nls("create", l);
  }
}
async function DGk(t, e) {
  const {
      aiService: n,
      approvalService: i,
      privacyMode: r
    } = e,
    s = fxi(r);
  if (s !== void 0) return yG(s);
  const o = rGk(t);
  if (!o.success) return yG(`Error: ${o.error}`);
  let a;
  try {
    a = oGk(o.data);
  } catch (l) {
    const c = l instanceof Error ? l.message : String(l);
    return yG(`Error: Invalid automation payload: ${c}`);
  }
  try {
    if (!(await Mbf({
      operation: "update",
      approvalDetails: yGk(o.data, a),
      approvalService: i
    }))) return yG("Automation update cancelled by user.");
    const u = await (await n.automationsClient()).updateAutomation(a),
      d = Hbf(u.workflow, {
        visibleName: o.data.name
      });
    return d === void 0 ? yG("Failed to update automation: backend returned no workflow") : Xas({
      success: !0,
      automation: d
    });
  } catch (l) {
    return nls("update", l);
  }
}
function NGk(t) {
  const e = globalThis.Buffer;
  if (e !== void 0) return e.from(t, "utf8").toString("base64url");
  const n = new TextEncoder().encode(t);
  let i = "";
  for (const r of n) i += String.fromCharCode(r);
  return globalThis.btoa(i).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function Wbf(t) {
  const e = jPe(t.workflow) ? t.workflow : t,
    {
      prompts: n,
      ...i
    } = e,
    r = Array.isArray(n) && n.some(o => jPe(o) && typeof o.prompt == "string" && o.prompt.trim() !== ""),
    s = hyf.some(o => {
      const a = e[o];
      return typeof a == "string" && a.trim() !== "";
    });
  try {
    UPe.fromJson(JSON.parse(JSON.stringify(!r && s ? i : e)), {
      ignoreUnknownFields: !0
    });
    return;
  } catch (o) {
    return o instanceof Error ? o.message : String(o);
  }
}
function LGk(t) {
  const e = JSON.parse(JSON.stringify(t.workflow));
  zcl(e);
  const n = Wbf(e);
  if (n !== void 0) throw new Error(n);
  const i = {
      ...(t.name !== void 0 ? {
        name: t.name
      } : {}),
      ...(t.description !== void 0 ? {
        description: t.description
      } : {}),
      ...(t.templateId !== void 0 ? {
        templateId: t.templateId
      } : {}),
      workflow: e
    },
    r = NGk(JSON.stringify(i)),
    s = new URL(Gbf);
  return s.searchParams.set("prefill", r), s.toString();
}
async function OGk(t, e) {
  const {
      privacyMode: n
    } = e,
    i = fxi(n);
  if (i !== void 0) return yG(i);
  const r = iGk(t);
  if (!r.success) return yG(`Error: ${r.error}`);
  try {
    const s = LGk(r.data);
    return yG(s);
  } catch (s) {
    const o = s instanceof Error ? s.message : String(s);
    return yG(`Error: Failed to build automation prefill URL: ${o}`);
  }
}