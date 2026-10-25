var CCe,
  Fzt,
  TF,
  qae = L({
    "base.ts"() {
      "use strict";

      E(), CCe = t => typeof t == "string", Fzt = t => t !== null && typeof t == "object" && !Array.isArray(t), TF = (t, e = []) => ({
        isValid: t,
        errors: e
      });
    }
  }),
  uG,
  uV = L({
    "baseHookResponse.ts"() {
      "use strict";

      E(), qae(), uG = t => {
        const e = [];
        return Fzt(t) ? TF(!0) : (e.push("Expected an object"), TF(!1, e));
      };
    }
  }),
  wJm,
  QAk = L({
    "afterAgentResponseResponse.ts"() {
      "use strict";

      E(), uV(), wJm = t => {
        const e = uG(t);
        return e.isValid, e;
      };
    }
  }),
  CJm,
  ZAk = L({
    "afterAgentThoughtResponse.ts"() {
      "use strict";

      E(), uV(), CJm = t => {
        const e = uG(t);
        return e.isValid, e;
      };
    }
  }),
  TJm,
  JAk = L({
    "afterEditFileResponse.ts"() {
      "use strict";

      E(), uV(), TJm = t => {
        const e = uG(t);
        return e.isValid, e;
      };
    }
  }),
  EJm,
  eRk = L({
    "afterMCPExecutionResponse.ts"() {
      "use strict";

      E(), uV(), EJm = t => {
        const e = uG(t);
        return e.isValid, e;
      };
    }
  }),
  IJm,
  tRk = L({
    "afterShellExecutionResponse.ts"() {
      "use strict";

      E(), uV(), IJm = t => {
        const e = uG(t);
        return e.isValid, e;
      };
    }
  }),
  xJm,
  nRk = L({
    "afterTabFileEditResponse.ts"() {
      "use strict";

      E(), uV(), xJm = t => uG(t);
    }
  }),
  nel,
  iRk = L({
    "beforeCommandExecutionHookResponse.ts"() {
      "use strict";

      E(), qae(), uV(), nel = t => {
        const e = [],
          n = uG(t);
        if (!n.isValid) return n;
        if (t.permission !== void 0) {
          const i = ["allow", "deny", "ask"];
          i.includes(t.permission) || e.push(`Invalid permission value. Expected one of: ${i.join(", ")}, or undefined`);
        }
        return t.user_message !== void 0 && typeof t.user_message != "string" && e.push("Invalid user_message value. Expected a string if provided"), t.agent_message !== void 0 && typeof t.agent_message != "string" && e.push("Invalid agent_message value. Expected a string if provided"), TF(e.length === 0, e);
      };
    }
  }),
  AJm,
  rRk = L({
    "beforePromptSubmitResponse.ts"() {
      "use strict";

      E(), qae(), uV(), AJm = t => {
        const e = uG(t);
        if (!e.isValid) return e;
        const n = [];
        return t.continue !== void 0 && typeof t.continue != "boolean" && n.push("continue must be a boolean if provided"), t.user_message !== void 0 && typeof t.user_message != "string" && n.push("user_message must be a string if provided"), t.additional_context !== void 0 && !CCe(t.additional_context) && n.push("additional_context must be a string if provided"), TF(n.length === 0, n);
      };
    }
  }),
  RJm,
  sRk = L({
    "beforeReadFileResponse.ts"() {
      "use strict";

      E(), qae(), uV(), RJm = t => {
        const e = [],
          n = uG(t);
        if (!n.isValid) return n;
        if (t.permission !== void 0) {
          const i = ["allow", "deny"];
          i.includes(t.permission) || e.push(`Invalid permission value. Expected one of: ${i.join(", ")}, or undefined`);
        }
        return t.user_message !== void 0 && typeof t.user_message != "string" && e.push("user_message must be a string if provided"), TF(e.length === 0, e);
      };
    }
  }),
  PJm,
  oRk = L({
    "beforeTabFileReadResponse.ts"() {
      "use strict";

      E(), qae(), uV(), PJm = t => {
        const e = [],
          n = uG(t);
        if (!n.isValid) return n;
        if (t.permission !== void 0) {
          const i = ["allow", "deny"];
          i.includes(t.permission) || e.push(`Invalid permission value. Expected one of: ${i.join(", ")}, or undefined`);
        }
        return t.user_message !== void 0 && typeof t.user_message != "string" && e.push("user_message must be a string if provided"), TF(e.length === 0, e);
      };
    }
  }),
  MJm,
  aRk = L({
    "postToolUseFailureResponse.ts"() {
      "use strict";

      E(), qae(), uV(), MJm = t => {
        const e = uG(t);
        if (!e.isValid) return e;
        const n = [];
        return tel(t.additional_context, "additional_context", n), TF(n.length === 0, n);
      };
    }
  }),
  DJm,
  lRk = L({
    "postToolUseResponse.ts"() {
      "use strict";

      E(), qae(), uV(), DJm = t => {
        const e = [],
          n = uG(t);
        return n.isValid ? (tel(t.additional_context, "additional_context", e), TF(e.length === 0, e)) : n;
      };
    }
  }),
  NJm,
  LJm,
  cRk = L({
    "preCompactResponse.ts"() {
      "use strict";

      E(), qae(), uV(), NJm = t => typeof t == "string", LJm = t => {
        const e = uG(t);
        if (!e.isValid) return e;
        if (t == null || Object.keys(t).length === 0) return TF(!0, []);
        const n = [];
        if (!Fzt(t)) return n.push("PreCompact response must be an object"), TF(!1, n);
        const i = t;
        return i.user_message !== void 0 && !NJm(i.user_message) && n.push("user_message must be a string"), TF(n.length === 0, n);
      };
    }
  }),
  OJm,
  uRk = L({
    "preToolUseResponse.ts"() {
      "use strict";

      E(), qae(), uV(), OJm = t => {
        const e = [],
          n = uG(t);
        if (!n.isValid) return n;
        if (t.permission !== void 0) {
          const i = ["allow", "deny", "ask"];
          i.includes(t.permission) || e.push(`Invalid permission value. Expected one of: ${i.join(", ")}, or undefined`);
        }
        return t.user_message !== void 0 && typeof t.user_message != "string" && e.push("Invalid user_message value. Expected a string if provided"), t.agent_message !== void 0 && typeof t.agent_message != "string" && e.push("Invalid agent_message value. Expected a string if provided"), t.updated_input !== void 0 && (typeof t.updated_input != "object" || t.updated_input === null || Array.isArray(t.updated_input)) && e.push("Invalid updated_input value. Expected a plain object if provided"), tel(t.additional_context, "additional_context", e), TF(e.length === 0, e);
      };
    }
  }),
  FJm,
  dRk = L({
    "sessionEndResponse.ts"() {
      "use strict";

      E(), qae(), uV(), FJm = t => {
        const e = uG(t);
        return e.isValid ? TF(!0, []) : e;
      };
    }
  }),
  BJm,
  hRk = L({
    "sessionStartResponse.ts"() {
      "use strict";

      E(), qae(), uV(), BJm = t => {
        const e = uG(t);
        if (!e.isValid) return e;
        const n = [];
        if (t.env !== void 0) if (!Fzt(t.env)) n.push("env must be an object if provided");else for (const [i, r] of Object.entries(t.env)) CCe(i) || n.push(`env key "${i}" must be a string`), CCe(r) || n.push(`env value for "${i}" must be a string`);
        return t.additional_context !== void 0 && !CCe(t.additional_context) && n.push("additional_context must be a string if provided"), t.continue !== void 0 && typeof t.continue != "boolean" && n.push("continue must be a boolean if provided"), t.user_message !== void 0 && !CCe(t.user_message) && n.push("user_message must be a string if provided"), TF(n.length === 0, n);
      };
    }
  }),
  UJm,
  pRk = L({
    "stopResponse.ts"() {
      "use strict";

      E(), qae(), uV(), UJm = t => {
        const e = uG(t);
        if (!e.isValid) return e;
        const n = [];
        return t.followup_message !== void 0 && typeof t.followup_message != "string" && n.push("followup_message must be a string if provided"), TF(n.length === 0, n);
      };
    }
  }),
  jJm,
  mRk = L({
    "subagentStartResponse.ts"() {
      "use strict";

      E(), qae(), uV(), jJm = t => {
        const e = uG(t);
        if (!e.isValid) return e;
        const n = [],
          i = t;
        if (i.permission !== void 0) {
          const r = ["allow", "deny", "ask"];
          r.includes(i.permission) || n.push(`Invalid permission value. Expected one of: ${r.join(", ")}, or undefined`);
        }
        return i.user_message !== void 0 && !CCe(i.user_message) && n.push("user_message must be a string if provided"), TF(n.length === 0, n);
      };
    }
  }),
  $Jm,
  fRk = L({
    "subagentStopResponse.ts"() {
      "use strict";

      E(), qae(), uV(), $Jm = t => {
        const e = uG(t);
        if (!e.isValid) return e;
        const n = [];
        return t !== void 0 && typeof t == "object" && t !== null && t.followup_message !== void 0 && typeof t.followup_message != "string" && n.push("followup_message must be a string if provided"), TF(n.length === 0, n);
      };
    }
  }),
  HJm,
  gRk = L({
    "workspaceOpenResponse.ts"() {
      "use strict";

      E(), qae(), uV(), HJm = t => {
        const e = uG(t);
        if (!e.isValid) return e;
        const n = [];
        return t.pluginPaths !== void 0 && (Array.isArray(t.pluginPaths) ? t.pluginPaths.forEach((i, r) => {
          if (!CCe(i)) {
            n.push(`pluginPaths[${r}] must be a string`);
            return;
          }
          i.trim().length === 0 && n.push(`pluginPaths[${r}] must be a non-empty string`);
        }) : n.push("pluginPaths must be an array of strings if provided")), TF(n.length === 0, n);
      };
    }
  });
function KFe(t) {
  return t.type === "prompt";
}
function vRk(t) {
  return VJm.includes(t);
}
function _Rk(t, e) {
  if (t === "deny" || e === "deny") return "deny";
  if (t === "ask" || e === "ask") return "ask";
  if (t === "allow" || e === "allow") return "allow";
}
function WJm(t, e) {
  const n = [];
  return t?.trim() && n.push(t.trim()), e?.trim() && n.push(e.trim()), n.length > 0 ? n.join(`

---

`) : void 0;
}
function bRk(t, e) {
  if (!(!t && !e)) return {
    ...(t || {}),
    ...(e || {})
  };
}
function yRk(t, e) {
  if (e.length === 0) return;
  if (e.length === 1) return e[0];
  const n = sel.includes(t),
    i = t === qd.sessionStart,
    r = t === qd.workspaceOpen,
    s = _is.has(t),
    o = {};
  for (const a of e) {
    const l = a;
    for (const [c, u] of Object.entries(l)) if (u !== void 0) {
      if (r && c === "pluginPaths" && Array.isArray(u)) {
        const d = o[c] ?? [],
          h = new Set(d),
          p = [...d];
        for (const f of u) typeof f == "string" && !h.has(f) && (h.add(f), p.push(f));
        o[c] = p;
        continue;
      }
      if (c === "permission" && n) {
        o[c] = _Rk(o[c], u);
        continue;
      }
      if (c === "user_message" || c === "agent_message") {
        o[c] = WJm(o[c], u);
        continue;
      }
      if (s && c === "additional_context" && typeof u == "string") {
        o[c] = WJm(o[c], u);
        continue;
      }
      if (c === "continue" && typeof u == "boolean") {
        o[c] === void 0 ? o[c] = u : o[c] = o[c] && u;
        continue;
      }
      if (i && c === "env" && typeof u == "object" && u !== null) {
        o[c] = bRk(o[c], u);
        continue;
      }
      o[c] = u;
    }
  }
  return o;
}
function iel(t) {
  return sel.includes(t);
}
function SRk({
  step: t,
  command: e,
  failClosed: n,
  kind: i
}) {
  const r = iel(t);
  if (!n && !r) return {
    shouldNotifyUser: !1
  };
  const s = i === "invalid_json" ? `Hook "${e}" returned invalid JSON.` : `Hook "${e}" returned invalid response.`,
    o = n ? `Tool blocked because this hook is configured to fail closed (block when it fails). ${s}` : i === "invalid_json" ? `Hook "${e}" returned invalid JSON. The command was blocked for safety.` : `Hook "${e}" returned an invalid response for this hook step. The command was blocked for safety.`;
  return {
    blockResponse: CTt(t, o),
    cause: n ? "script_fail_closed" : "permission_hook_invalid_output",
    reason: o,
    shouldNotifyUser: r && !n
  };
}
function kRk(t, e, n) {
  const i = t.trim(),
    r = e.trim();
  return i || (r ? `Hook blocked with message: ${r}` : `Hook "${n}" blocked this action (exit code 2) but provided no reason.`);
}
function CTt(t, e) {
  if (iel(t)) return {
    permission: "deny",
    user_message: e
  };
  if (t === qd.beforeSubmitPrompt) return {
    continue: !1,
    user_message: e
  };
  if (t === qd.sessionStart) return {
    continue: !1,
    user_message: e
  };
  if (t === qd.stop) return {};
}
function wRk(t) {
  if (iel(t)) return {
    permission: "allow"
  };
  if (t === qd.beforeSubmitPrompt) return {
    continue: !0
  };
  if (t === qd.sessionStart) return {
    continue: !0
  };
  if (t === qd.stop) return {};
}
function GJm(t) {
  try {
    return {
      value: JSON.parse(t)
    };
  } catch {
    return;
  }
}
function CRk(t) {
  const e = t.trim();
  if (e.length === 0) return;
  const n = GJm(e);
  if (n !== void 0) return n.value;
  if (e.endsWith("}")) for (let i = e.length - 1; i >= 0; i--) {
    if (e[i] !== "{") continue;
    const r = GJm(e.slice(i));
    if (r !== void 0) return r.value;
  }
}
var _is,
  bis,
  rel,
  zTi,
  qJm,
  zJm,
  sel,
  VJm,
  oel = L({
    "types.ts"() {
      "use strict";

      E(), gis(), YJm(), QAk(), ZAk(), JAk(), eRk(), tRk(), nRk(), iRk(), rRk(), sRk(), oRk(), aRk(), lRk(), cRk(), uRk(), dRk(), hRk(), pRk(), mRk(), fRk(), gRk(), gis(), _is = new Set([qd.sessionStart, qd.beforeSubmitPrompt, qd.preToolUse, qd.postToolUse, qd.postToolUseFailure]), bis = 60, rel = 5, zTi = 2, qJm = {
        [qd.beforeShellExecution]: nel,
        [qd.beforeMCPExecution]: nel,
        [qd.afterShellExecution]: IJm,
        [qd.afterMCPExecution]: EJm,
        [qd.beforeReadFile]: RJm,
        [qd.afterFileEdit]: TJm,
        [qd.beforeTabFileRead]: PJm,
        [qd.afterTabFileEdit]: xJm,
        [qd.beforeSubmitPrompt]: AJm,
        [qd.stop]: UJm,
        [qd.afterAgentResponse]: wJm,
        [qd.afterAgentThought]: CJm,
        [qd.sessionStart]: BJm,
        [qd.sessionEnd]: FJm,
        [qd.preCompact]: LJm,
        [qd.subagentStart]: jJm,
        [qd.subagentStop]: $Jm,
        [qd.preToolUse]: OJm,
        [qd.postToolUse]: DJm,
        [qd.postToolUseFailure]: MJm,
        [qd.workspaceOpen]: HJm
      }, zJm = (t, e, n) => {
        const i = ARk(t, e, n),
          r = qJm[t],
          s = r(i);
        return s.isValid ? {
          success: !0,
          data: i
        } : {
          success: !1,
          errors: s.errors
        };
      }, sel = [qd.beforeShellExecution, qd.beforeMCPExecution, qd.beforeReadFile, qd.beforeTabFileRead, qd.subagentStart, qd.preToolUse], VJm = [qd.workspaceOpen];
    }
  });
function ael(t) {
  return t?.enableClaudeNestedHookSpecificOutputCompatibility ?? !1;
}
function Bzt(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function lel(t) {
  if (!Bzt(t)) return;
  const e = t.hookSpecificOutput;
  return Bzt(e) ? e : void 0;
}
function cel(t, e) {
  if (!t) return !1;
  const n = t.hookEventName;
  return n === void 0 || n === "" ? !0 : n === e;
}
function TRk(t, e) {
  if (!Bzt(t)) return t;
  const n = t;
  if (n.permission !== void 0 || n.user_message !== void 0 || n.agent_message !== void 0 || n.updated_input !== void 0 || !ael(e)) return n;
  const i = lel(t);
  if (!cel(i, "PreToolUse")) return n;
  const r = {
    ...n
  };
  let s = !1;
  return i.permissionDecision !== void 0 && (r.permission = i.permissionDecision, s = !0), typeof i.permissionDecisionReason == "string" && (r.user_message = i.permissionDecisionReason, s = !0), Bzt(i.updatedInput) && (r.updated_input = i.updatedInput, s = !0), s ? r : n;
}
function ERk(t) {
  return typeof t.additionalContext == "string" ? t.additionalContext : void 0;
}
function IRk(t, e, n) {
  if (!ael(n)) return;
  const i = bJm[t];
  if (i === void 0) return;
  const r = lel(e);
  if (cel(r, i)) return typeof r.additionalContext == "string" ? r.additionalContext : void 0;
}
function xRk(t, e, n, i) {
  if (!_is.has(t) || !Bzt(n) || n.additional_context !== void 0) return n;
  const r = Bzt(e) ? ERk(e) ?? IRk(t, e, i) : void 0;
  return r === void 0 ? n : {
    ...n,
    additional_context: r
  };
}
function KJm(t, e, n) {
  if (!Bzt(t)) return t;
  const i = t;
  if (i.followup_message !== void 0) return i;
  if (i.decision === "block" && typeof i.reason == "string" && i.reason.trim().length > 0) return {
    ...i,
    followup_message: i.reason.trim()
  };
  if (!ael(e)) return i;
  const r = lel(t),
    s = cel(r, n) ? r : void 0,
    o = s !== void 0 ? {
      ...i,
      ...s
    } : i;
  return o.decision === "block" && typeof o.reason == "string" && o.reason.trim().length > 0 ? {
    ...o,
    followup_message: o.reason.trim()
  } : i;
}
function ARk(t, e, n) {
  let i;
  return t === qd.preToolUse ? i = TRk(e, n) : t === qd.stop ? i = KJm(e, n, "Stop") : t === qd.subagentStop ? i = KJm(e, n, "SubagentStop") : i = e, xRk(t, e, i, n);
}
var YJm = L({
  "normalize.ts"() {
    "use strict";

    E(), eel(), gis(), oel();
  }
});
function RRk(t) {
  return t.replace(XJm, (e, n) => `<${n}system_reminder_>`);
}
var XJm,
  PRk = L({
    "sanitize-system-reminder.ts"() {
      "use strict";

      E(), XJm = /<(\/?)system_reminder>/gi;
    }
  }),
  MRk = L({
    "transport.ts"() {
      "use strict";

      E();
    }
  }),
  QJm,
  ZJm,
  JJm,
  eef,
  tef,
  uel,
  DRk = L({
    "hooksConfig.ts"() {
      "use strict";

      E(), oel(), qae(), QJm = (t, e) => {
        if (t.matcher !== void 0) {
          if (!CCe(t.matcher)) e.push("Hook script matcher must be a string if provided");else if (t.matcher !== "" && t.matcher !== "*") try {
            new RegExp(t.matcher);
          } catch (n) {
            e.push(`Hook script matcher "${t.matcher}" is not a valid regex: ${n?.message ?? String(n)}`);
          }
        }
        if (t.timeout !== void 0 && (typeof t.timeout != "number" ? e.push("Hook script timeout must be a number (seconds)") : t.timeout <= 0 ? e.push("Hook script timeout must be a positive number") : t.timeout > 3600 && console.warn(`[hooks] Hook timeout of ${t.timeout}s is very long (>1 hour)`)), t.loop_limit !== void 0) {
          const n = t.loop_limit;
          n !== null && (typeof n != "number" ? e.push("Hook script loop_limit must be a positive integer or null") : Number.isInteger(n) ? n <= 0 && e.push("Hook script loop_limit must be a positive integer (use null for no limit)") : e.push("Hook script loop_limit must be an integer"));
        }
        t.failClosed !== void 0 && typeof t.failClosed != "boolean" && e.push("Hook script failClosed must be a boolean");
      }, ZJm = (t, e) => {
        CCe(t.command) || e.push("Hook script command must be a string");
      }, JJm = (t, e) => {
        CCe(t.prompt) ? t.prompt.trim() === "" && e.push("Prompt hook 'prompt' property cannot be empty") : e.push("Prompt hook must have a 'prompt' property (string)"), t.model !== void 0 && (CCe(t.model) ? t.model.trim() === "" && e.push("Prompt hook 'model' cannot be an empty string") : e.push("Prompt hook 'model' must be a string if provided"));
      }, eef = t => {
        const e = [];
        if (!Fzt(t)) return e.push(`Hook script must be an object with either a 'command' property (command hook) or 'type: "prompt"' with a 'prompt' property (prompt hook)`), TF(!1, e);
        const n = t.type;
        return n === "prompt" ? JJm(t, e) : n === "command" || n === void 0 ? ZJm(t, e) : e.push(`Invalid hook type: "${n}". Must be "command", "prompt", or omitted (defaults to "command")`), QJm(t, e), TF(e.length === 0, e);
      }, tef = (t, e) => {
        const n = [];
        if (!Array.isArray(t)) return n.push(`${e} must be an array of hook scripts`), TF(!1, n);
        for (let i = 0; i < t.length; i++) {
          const r = eef(t[i]);
          r.isValid || n.push(`${e}[${i}]: ${r.errors.join(", ")}`);
        }
        return TF(n.length === 0, n);
      }, uel = t => {
        const e = [];
        if (!Fzt(t)) return e.push("Hooks config must be an object"), TF(!1, e);
        if (typeof t.version != "number" ? e.push("Config version must be a number") : (!Number.isInteger(t.version) || t.version < 1) && e.push("Config version must be a positive integer"), !Fzt(t.hooks)) return e.push("Config hooks must be an object"), TF(!1, e);
        t.stop_hook_loop_limit !== void 0 && console.warn("[hooks] DEPRECATION WARNING: 'stop_hook_loop_limit' is deprecated. Use 'loop_limit' on individual hook scripts instead. The configured value is being ignored.");
        const n = Object.values(qd),
          i = t.hooks;
        for (const [r, s] of Object.entries(i)) {
          if (!n.includes(r)) {
            e.push(`Unknown hook type: ${r}. Valid types are: ${n.join(", ")}`);
            continue;
          }
          if (s !== void 0) {
            const o = tef(s, r);
            o.isValid || e.push(...o.errors);
          }
        }
        return TF(e.length === 0, e);
      };
    }
  }),
  TTt = L({
    "index.ts"() {
      E(), VAk(), eel(), XAk(), YJm(), PRk(), MRk(), oel(), DRk();
    }
  }),
  nef,
  NRk = L({
    "hook-executor.ts"() {
      "use strict";

      E(), TTt(), Zse(), d4d(), IA(), xA(), Wx(), QI(), AA(), nef = qT(pT.hookExecutor, t => new IE(t, xE("executeHookArgs"), AE("executeHookResult")), (t, e) => {
        e.register(new EE(t, PE("executeHookArgs"), RE("executeHookResult")));
      });
    }
  }),
  LRk,
  ORk,
  FRk,
  BRk,
  URk = L({
    "hook-metadata.ts"() {
      "use strict";

      E(), Ef(), LRk = oV(Symbol("execHookConversationId"), void 0), ORk = oV(Symbol("execHookGenerationId"), void 0), FRk = oV(Symbol("execHookModel"), void 0), BRk = oV(Symbol("execHookWorkspaceRoots"), void 0);
    }
  }),
  yis,
  jRk = L({
    "ls.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), yis = qT(pT.lsExecutor, t => new IE(t, xE("lsArgs"), AE("lsResult")), (t, e) => {
        e.register(new EE(t, PE("lsArgs"), RE("lsResult")));
      });
    }
  }),
  ief,
  ref,
  sef,
  oef,
  aef,
  lef,
  cef,
  uef = L({
    "mcp.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), ief = "cursor-ide-browser", ref = "cursor-dev-control", sef = new Set([ref, ief]), oef = qT(pT.mcpExecutor, t => new IE(t, xE("mcpArgs"), AE("mcpResult")), (t, e) => {
        e.register(new EE(t, PE("mcpArgs"), RE("mcpResult")));
      }), aef = qT(pT.listMcpResourcesExecutor, t => new IE(t, xE("listMcpResourcesExecArgs"), AE("listMcpResourcesExecResult")), (t, e) => {
        e.register(new EE(t, PE("listMcpResourcesExecArgs"), RE("listMcpResourcesExecResult")));
      }), lef = qT(pT.readMcpResourceExecutor, t => new IE(t, xE("readMcpResourceExecArgs"), AE("readMcpResourceExecResult")), (t, e) => {
        e.register(new EE(t, PE("readMcpResourceExecArgs"), RE("readMcpResourceExecResult")));
      }), cef = qT(pT.mcpStateExecutor, t => new IE(t, xE("mcpStateExecArgs"), AE("mcpStateExecResult")), (t, e) => {
        e.register(new EE(t, PE("mcpStateExecArgs"), RE("mcpStateExecResult")));
      });
    }
  }),
  def,
  $Rk = L({
    "mcp-allowlist-precheck.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), SGo(), def = qT(pT.mcpAllowlistPrecheckExecutor, t => new IE(t, xE("mcpAllowlistPrecheckArgs"), AE("mcpAllowlistPrecheckResult")), (t, e) => {
        e.register(new EE(t, PE("mcpAllowlistPrecheckArgs"), RE("mcpAllowlistPrecheckResult")));
      });
    }
  }),
  HRk = L({
    "mcp-disk-catalog.ts"() {
      "use strict";

      E();
    }
  }),
  WRk,
  Sis,
  GRk,
  hef = L({
    "read.ts"() {
      "use strict";

      E(), moi(), IA(), xA(), Wx(), QI(), AA(), WRk = new TextEncoder(), Sis = qT(pT.readExecutor, t => new IE(t, xE("readArgs"), AE("readResult")), (t, e) => {
        e.register(new EE(t, PE("readArgs"), RE("readResult")));
      }), GRk = qT(pT.redactedReadExecutor, t => new IE(t, xE("redactedReadArgs"), AE("redactedReadResult")), (t, e) => {
        e.register(new EE(t, PE("redactedReadArgs"), RE("redactedReadResult")));
      });
    }
  }),
  qRk,
  zRk,
  VRk,
  KRk,
  YRk,
  XRk = L({
    "symbolic-path-args.ts"() {
      "use strict";

      E(), _a(), SCe(), zke(), moi(), zo(), hr(), hef(), qRk = 16 * 1024 * 1024, zRk = ype("mcp.symbolic_args.expansion", {
        description: "Outcome of late-binding $file:/abs/path MCP argument expansion at the executor boundary",
        labelNames: ["route", "outcome"]
      }), VRk = O4("mcp.symbolic_args.bytes", {
        description: "Total bytes substituted into one MCP tool call by $file:/abs/path arguments",
        labelNames: ["route"]
      }), KRk = ype("mcp.symbolic_args.describe", {
        description: "Per-file $file:/abs/path describe reads: `vm_digest` when the read executor hashed the file where it lives, `outdated_executor` when it returned the text instead (it predates $file: expansion, so the call is refused)",
        labelNames: ["source"]
      }), YRk = O4("mcp.symbolic_args.paths", {
        description: "Number of distinct $file:/abs/path arguments expanded in one MCP tool call",
        labelNames: ["route"]
      });
    }
  }),
  QRk,
  ZRk = L({
    "mini-swe-agent-bash.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), QRk = qT(pT.miniSweAgentBashExecutor, t => new IE(t, xE("miniSweAgentBashArgs"), AE("miniSweAgentBashResult")), (t, e) => {
        e.register(new EE(t, PE("miniSweAgentBashArgs"), RE("miniSweAgentBashResult")));
      });
    }
  }),
  JRk,
  e2k = L({
    "pi-bash.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), JRk = qT(pT.piBashExecutor, t => new IE(t, xE("piBashArgs"), AE("piBashResult")), (t, e) => {
        e.register(new EE(t, PE("piBashArgs"), RE("piBashResult")));
      });
    }
  }),
  t2k,
  n2k = L({
    "pi-edit.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), t2k = qT(pT.piEditExecutor, t => new IE(t, xE("piEditArgs"), AE("piEditResult")), (t, e) => {
        e.register(new EE(t, PE("piEditArgs"), RE("piEditResult")));
      });
    }
  }),
  i2k,
  r2k = L({
    "pi-find.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), i2k = qT(pT.piFindExecutor, t => new IE(t, xE("piFindArgs"), AE("piFindResult")), (t, e) => {
        e.register(new EE(t, PE("piFindArgs"), RE("piFindResult")));
      });
    }
  }),
  s2k,
  o2k = L({
    "pi-grep.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), s2k = qT(pT.piGrepExecutor, t => new IE(t, xE("piGrepArgs"), AE("piGrepResult")), (t, e) => {
        e.register(new EE(t, PE("piGrepArgs"), RE("piGrepResult")));
      });
    }
  }),
  a2k,
  l2k = L({
    "pi-ls.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), a2k = qT(pT.piLsExecutor, t => new IE(t, xE("piLsArgs"), AE("piLsResult")), (t, e) => {
        e.register(new EE(t, PE("piLsArgs"), RE("piLsResult")));
      });
    }
  }),
  c2k,
  u2k = L({
    "pi-read.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), c2k = qT(pT.piReadExecutor, t => new IE(t, xE("piReadArgs"), AE("piReadResult")), (t, e) => {
        e.register(new EE(t, PE("piReadArgs"), RE("piReadResult")));
      });
    }
  }),
  d2k,
  h2k = L({
    "pi-write.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), d2k = qT(pT.piWriteExecutor, t => new IE(t, xE("piWriteArgs"), AE("piWriteResult")), (t, e) => {
        e.register(new EE(t, PE("piWriteArgs"), RE("piWriteResult")));
      });
    }
  }),
  gxn,
  pef = L({
    "shell.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), gxn = qT(pT.shellExecutor, t => new IE(t, xE("shellArgs"), AE("shellResult")), (t, e) => {
        e.register(new EE(t, PE("shellArgs"), RE("shellResult")));
      });
    }
  }),
  Uzt,
  mef = L({
    "shell-stream.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), Uzt = qT(pT.shellStreamExecutor, t => new rJm(t, xE("shellStreamArgs"), AE("shellStream")), (t, e) => {
        e.register(new tJm(t, PE("shellStreamArgs"), RE("shellStream")));
      });
    }
  }),
  vxn,
  fef = L({
    "write.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), vxn = qT(pT.writeExecutor, t => new IE(t, xE("writeArgs"), AE("writeResult")), (t, e) => {
        e.register(new EE(t, PE("writeArgs"), RE("writeResult")));
      });
    }
  }),
  p2k = L({
    "readonly-resource-accessor.ts"() {
      "use strict";

      E(), Wbt(), Agn(), zke(), Mte(), dGo(), cJm(), fJm(), uef(), QI(), pef(), mef(), fef();
    }
  }),
  m2k,
  f2k = L({
    "record-screen.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), m2k = qT(pT.recordScreenExecutor, t => new IE(t, xE("recordScreenArgs"), AE("recordScreenResult")), (t, e) => {
        e.register(new EE(t, PE("recordScreenArgs"), RE("recordScreenResult")));
      });
    }
  }),
  gPe,
  g2k = L({
    "request-context.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), gPe = qT(pT.requestContextExecutor, t => new IE(t, xE("requestContextArgs"), AE("requestContextResult")), (t, e) => {
        e.register(new EE(t, PE("requestContextArgs"), RE("requestContextResult")));
      });
    }
  });
function v2k(t) {
  const e = t.clone();
  return e.rules = [], e.nonFileRules = [], e.cloudRule = void 0, e.agentSkills = [], e.skillOptions = void 0, e.customSubagents = [], e.tools = [], e.mcpInstructions = [], e.mcpFileSystemOptions = void 0, e.mcpMetaToolOptions = void 0, {
    dynamicContext: e,
    rules: new $Od({
      rules: t.rules.map(n => n.clone()),
      nonFileRules: t.nonFileRules.map(n => n.clone()),
      cloudRule: t.cloudRule
    }),
    skills: new HOd({
      agentSkills: t.agentSkills.map(n => n.clone()),
      skillOptions: t.skillOptions?.clone()
    }),
    subagents: new WOd({
      customSubagents: t.customSubagents.map(n => n.clone())
    }),
    mcps: new GOd({
      tools: t.tools.map(n => n.clone()),
      mcpInstructions: t.mcpInstructions.map(n => n.clone()),
      mcpFileSystemOptions: t.mcpFileSystemOptions?.clone(),
      mcpMetaToolOptions: t.mcpMetaToolOptions?.clone()
    })
  };
}
var _2k = L({
    "request-context-parts.ts"() {
      "use strict";

      E(), Ote();
    }
  }),
  gef,
  b2k = L({
    "shell-allowlist-precheck.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), sFd(), gef = qT(pT.shellAllowlistPrecheckExecutor, t => new IE(t, xE("shellAllowlistPrecheckArgs"), AE("shellAllowlistPrecheckResult")), (t, e) => {
        e.register(new EE(t, PE("shellAllowlistPrecheckArgs"), RE("shellAllowlistPrecheckResult")));
      });
    }
  }),
  del,
  y2k = L({
    "shell-control.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), del = qT(pT.forceBackgroundShellExecutor, t => new IE(t, xE("forceBackgroundShellArgs"), AE("forceBackgroundShellResult")), (t, e) => {
        e.register(new EE(t, PE("forceBackgroundShellArgs"), RE("forceBackgroundShellResult")));
      });
    }
  }),
  S2k = L({
    "shell-hook-approval.ts"() {
      "use strict";

      E(), Mte();
    }
  }),
  k2k,
  w2k = L({
    "smart-mode-classifier.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), SEr(), k2k = qT(pT.smartModeClassifierExecutor, t => new IE(t, xE("smartModeClassifierArgs"), AE("smartModeClassifierResult")), (t, e) => {
        e.register(new EE(t, PE("smartModeClassifierArgs"), RE("smartModeClassifierResult")));
      });
    }
  }),
  C2k = L({
    "context-injection.ts"() {
      "use strict";

      E();
    }
  }),
  vef,
  jzt,
  T2k = L({
    "controlled.ts"() {
      "use strict";

      E(), Ef(), Su(), zo(), vef = sie("ControlledConversationActionManager"), jzt = class {
        constructor() {
          this.abortCallbacks = [], this.abortController = new AbortController(), this.acceptsActions = !0, this.disposed = !1, this.abortStarted = !1, this.abortCalled = !1, this.runActive = !1, this.unprocessedUserMessages = [], this.clientStream = wCi();
        }
        get signal() {
          return this.abortController.signal;
        }
        get abortRequested() {
          return this.abortCalled;
        }
        addAbortCallback(t) {
          this.abortCallbacks.push(t);
        }
        abort(t, e) {
          if (this.abortCalled = !0, this.abortController.signal.aborted || this.abortStarted) return;
          const i = e?.interruptedPendingToolCallResolutions;
          if (this.abortStarted = !0, !this.runActive) {
            this.abortController.abort(t);
            for (const o of this.abortCallbacks) o();
            this.abortCallbacks.length = 0;
            return;
          }
          const r = this.abortController,
            s = [...this.abortCallbacks];
          this.abortCallbacks.length = 0, this.submitConversationAction(new FI({
            action: {
              case: "cancelAction",
              value: new $$o({
                reason: t,
                interruptedPendingToolCallResolutions: i
              })
            }
          })).catch(() => {}).finally(() => {
            r.abort(t);
            for (const o of s) o();
            if (this.abortController === r) {
              const o = [...this.abortCallbacks];
              this.abortCallbacks.length = 0;
              for (const a of o) a();
            }
          });
        }
        async submitConversationAction(t) {
          if (!this.acceptsActions) throw new mCe("ControlledConversationActionManager is not accepting actions");
          if (t.action.case === "userMessageAction") {
            const e = t.action.value.userMessage;
            e && this.unprocessedUserMessages.push(e);
          }
          await this.clientStream.write(t);
        }
        queueFollowUpUserMessage(t) {
          if (this.disposed || this.abortStarted) throw new mCe("ControlledConversationActionManager run was aborted or disposed");
          this.unprocessedUserMessages.push(t);
        }
        async enqueueReplayableConversationAction(t) {
          if (t.action.case !== "asyncAskQuestionCompletionAction") throw new TypeError("Only asyncAskQuestionCompletionAction can use enqueue acknowledgement");
          if (!this.acceptsActions) throw new mCe("ControlledConversationActionManager is not accepting actions");
          this.clientStream.write(t).catch(() => {});
        }
        markMessageAsProcessed(t) {
          this.unprocessedUserMessages = this.unprocessedUserMessages.filter(e => e.messageId !== t.messageId);
        }
        requeueMessage(t) {
          this.unprocessedUserMessages.some(e => e.messageId === t.messageId) || this.unprocessedUserMessages.unshift(t);
        }
        getUnprocessedUserMessages() {
          return [...this.unprocessedUserMessages];
        }
        hasUnprocessedMessages() {
          return this.unprocessedUserMessages.length > 0;
        }
        close() {
          this.acceptsActions = !1, this.clientStream.close();
        }
        reopen() {
          this.disposed || this.acceptsActions || this.resetStream();
        }
        resetStream() {
          if (this.disposed) throw new mCe("ControlledConversationActionManager disposed");
          this.acceptsActions = !1, this.clientStream.close(), this.clientStream = wCi(), this.acceptsActions = !0, this.abortController = new AbortController(), this.abortStarted = !1;
          for (const t of this.unprocessedUserMessages) this.clientStream.write(new FI({
            action: {
              case: "userMessageAction",
              value: new h6e({
                userMessage: t
              })
            }
          })).catch(() => {});
        }
        async run(t, e) {
          const n = this.clientStream;
          this.runActive = !0;
          try {
            for await (const i of n) try {
              await e.write(i);
            } catch (r) {
              vef.error(t, "Error writing conversation action", r);
            }
          } catch (i) {
            if (!(i instanceof mCe)) throw i;
          } finally {
            this.clientStream === n && (this.runActive = !1);
          }
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.abortCallbacks.length = 0, this.acceptsActions = !1, this.clientStream.throw(new mCe("ControlledConversationActionManager disposed")));
        }
      };
    }
  }),
  E2k,
  I2k,
  x2k = L({
    "remote.ts"() {
      "use strict";

      E(), Ef(), E2k = sie("RemoteConversationActionManager"), I2k = 300 * 1e3;
    }
  });
function A2k(t) {
  switch (t) {
    case "queued":
      return "confirm_steering";
    case "delivered":
      return "complete_delivered";
    case "queued_for_next_turn":
    case "cancelled":
    case "rejected":
      return "revert_to_followup";
  }
}
function R2k(t) {
  return t.serverConfirmed ? "complete" : "revert_to_followup";
}
function YFe(t) {
  return t.delivery === void 0;
}
function kis(t) {
  return t.find(YFe);
}