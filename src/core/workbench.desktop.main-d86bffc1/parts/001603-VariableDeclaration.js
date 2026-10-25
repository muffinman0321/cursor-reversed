var Bhe,
  l0t,
  RN,
  vZ = W({
    "base.ts"() {
      "use strict";

      I(), Bhe = e => typeof e == "string", l0t = e => e !== null && typeof e == "object" && !Array.isArray(e), RN = (e, t = []) => ({
        isValid: e,
        errors: t
      });
    }
  }),
  o4,
  C8 = W({
    "baseHookResponse.ts"() {
      "use strict";

      I(), vZ(), o4 = e => {
        const t = [];
        return l0t(e) ? RN(!0) : (t.push("Expected an object"), RN(!1, t));
      };
    }
  }),
  yoh,
  le_ = W({
    "afterAgentResponseResponse.ts"() {
      "use strict";

      I(), C8(), yoh = e => {
        const t = o4(e);
        return t.isValid, t;
      };
    }
  }),
  Soh,
  ue_ = W({
    "afterAgentThoughtResponse.ts"() {
      "use strict";

      I(), C8(), Soh = e => {
        const t = o4(e);
        return t.isValid, t;
      };
    }
  }),
  koh,
  de_ = W({
    "afterEditFileResponse.ts"() {
      "use strict";

      I(), C8(), koh = e => {
        const t = o4(e);
        return t.isValid, t;
      };
    }
  }),
  woh,
  he_ = W({
    "afterMCPExecutionResponse.ts"() {
      "use strict";

      I(), C8(), woh = e => {
        const t = o4(e);
        return t.isValid, t;
      };
    }
  }),
  Coh,
  pe_ = W({
    "afterShellExecutionResponse.ts"() {
      "use strict";

      I(), C8(), Coh = e => {
        const t = o4(e);
        return t.isValid, t;
      };
    }
  }),
  Toh,
  me_ = W({
    "afterTabFileEditResponse.ts"() {
      "use strict";

      I(), C8(), Toh = e => o4(e);
    }
  }),
  k_o,
  ge_ = W({
    "beforeCommandExecutionHookResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), k_o = e => {
        const t = [],
          n = o4(e);
        if (!n.isValid) return n;
        if (e.permission !== void 0) {
          const i = ["allow", "deny", "ask"];
          i.includes(e.permission) || t.push(`Invalid permission value. Expected one of: ${i.join(", ")}, or undefined`);
        }
        return e.user_message !== void 0 && typeof e.user_message != "string" && t.push("Invalid user_message value. Expected a string if provided"), e.agent_message !== void 0 && typeof e.agent_message != "string" && t.push("Invalid agent_message value. Expected a string if provided"), RN(t.length === 0, t);
      };
    }
  }),
  Eoh,
  fe_ = W({
    "beforePromptSubmitResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Eoh = e => {
        const t = o4(e);
        if (!t.isValid) return t;
        const n = [];
        return e.continue !== void 0 && typeof e.continue != "boolean" && n.push("continue must be a boolean if provided"), e.user_message !== void 0 && typeof e.user_message != "string" && n.push("user_message must be a string if provided"), e.additional_context !== void 0 && !Bhe(e.additional_context) && n.push("additional_context must be a string if provided"), RN(n.length === 0, n);
      };
    }
  }),
  Ioh,
  ve_ = W({
    "beforeReadFileResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Ioh = e => {
        const t = [],
          n = o4(e);
        if (!n.isValid) return n;
        if (e.permission !== void 0) {
          const i = ["allow", "deny"];
          i.includes(e.permission) || t.push(`Invalid permission value. Expected one of: ${i.join(", ")}, or undefined`);
        }
        return e.user_message !== void 0 && typeof e.user_message != "string" && t.push("user_message must be a string if provided"), RN(t.length === 0, t);
      };
    }
  }),
  xoh,
  _e_ = W({
    "beforeTabFileReadResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), xoh = e => {
        const t = [],
          n = o4(e);
        if (!n.isValid) return n;
        if (e.permission !== void 0) {
          const i = ["allow", "deny"];
          i.includes(e.permission) || t.push(`Invalid permission value. Expected one of: ${i.join(", ")}, or undefined`);
        }
        return e.user_message !== void 0 && typeof e.user_message != "string" && t.push("user_message must be a string if provided"), RN(t.length === 0, t);
      };
    }
  }),
  Aoh,
  be_ = W({
    "postToolUseFailureResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Aoh = e => {
        const t = o4(e);
        if (!t.isValid) return t;
        const n = [];
        return S_o(e.additional_context, "additional_context", n), RN(n.length === 0, n);
      };
    }
  }),
  Roh,
  ye_ = W({
    "postToolUseResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Roh = e => {
        const t = [],
          n = o4(e);
        return n.isValid ? (S_o(e.additional_context, "additional_context", t), RN(t.length === 0, t)) : n;
      };
    }
  }),
  Moh,
  Doh,
  Se_ = W({
    "preCompactResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Moh = e => typeof e == "string", Doh = e => {
        const t = o4(e);
        if (!t.isValid) return t;
        if (e == null || Object.keys(e).length === 0) return RN(!0, []);
        const n = [];
        if (!l0t(e)) return n.push("PreCompact response must be an object"), RN(!1, n);
        const i = e;
        return i.user_message !== void 0 && !Moh(i.user_message) && n.push("user_message must be a string"), RN(n.length === 0, n);
      };
    }
  }),
  Poh,
  ke_ = W({
    "preToolUseResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Poh = e => {
        const t = [],
          n = o4(e);
        if (!n.isValid) return n;
        if (e.permission !== void 0) {
          const i = ["allow", "deny", "ask"];
          i.includes(e.permission) || t.push(`Invalid permission value. Expected one of: ${i.join(", ")}, or undefined`);
        }
        return e.user_message !== void 0 && typeof e.user_message != "string" && t.push("Invalid user_message value. Expected a string if provided"), e.agent_message !== void 0 && typeof e.agent_message != "string" && t.push("Invalid agent_message value. Expected a string if provided"), e.updated_input !== void 0 && (typeof e.updated_input != "object" || e.updated_input === null || Array.isArray(e.updated_input)) && t.push("Invalid updated_input value. Expected a plain object if provided"), S_o(e.additional_context, "additional_context", t), RN(t.length === 0, t);
      };
    }
  }),
  Loh,
  we_ = W({
    "sessionEndResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Loh = e => {
        const t = o4(e);
        return t.isValid ? RN(!0, []) : t;
      };
    }
  }),
  Noh,
  Ce_ = W({
    "sessionStartResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Noh = e => {
        const t = o4(e);
        if (!t.isValid) return t;
        const n = [];
        if (e.env !== void 0) if (!l0t(e.env)) n.push("env must be an object if provided");else for (const [i, r] of Object.entries(e.env)) Bhe(i) || n.push(`env key "${i}" must be a string`), Bhe(r) || n.push(`env value for "${i}" must be a string`);
        return e.additional_context !== void 0 && !Bhe(e.additional_context) && n.push("additional_context must be a string if provided"), e.continue !== void 0 && typeof e.continue != "boolean" && n.push("continue must be a boolean if provided"), e.user_message !== void 0 && !Bhe(e.user_message) && n.push("user_message must be a string if provided"), RN(n.length === 0, n);
      };
    }
  }),
  Ooh,
  Te_ = W({
    "stopResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Ooh = e => {
        const t = o4(e);
        if (!t.isValid) return t;
        const n = [];
        return e.followup_message !== void 0 && typeof e.followup_message != "string" && n.push("followup_message must be a string if provided"), RN(n.length === 0, n);
      };
    }
  }),
  Foh,
  Ee_ = W({
    "subagentStartResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Foh = e => {
        const t = o4(e);
        if (!t.isValid) return t;
        const n = [],
          i = e;
        if (i.permission !== void 0) {
          const r = ["allow", "deny", "ask"];
          r.includes(i.permission) || n.push(`Invalid permission value. Expected one of: ${r.join(", ")}, or undefined`);
        }
        return i.user_message !== void 0 && !Bhe(i.user_message) && n.push("user_message must be a string if provided"), RN(n.length === 0, n);
      };
    }
  }),
  Boh,
  Ie_ = W({
    "subagentStopResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Boh = e => {
        const t = o4(e);
        if (!t.isValid) return t;
        const n = [];
        return e !== void 0 && typeof e == "object" && e !== null && e.followup_message !== void 0 && typeof e.followup_message != "string" && n.push("followup_message must be a string if provided"), RN(n.length === 0, n);
      };
    }
  }),
  Uoh,
  xe_ = W({
    "workspaceOpenResponse.ts"() {
      "use strict";

      I(), vZ(), C8(), Uoh = e => {
        const t = o4(e);
        if (!t.isValid) return t;
        const n = [];
        return e.pluginPaths !== void 0 && (Array.isArray(e.pluginPaths) ? e.pluginPaths.forEach((i, r) => {
          if (!Bhe(i)) {
            n.push(`pluginPaths[${r}] must be a string`);
            return;
          }
          i.trim().length === 0 && n.push(`pluginPaths[${r}] must be a non-empty string`);
        }) : n.push("pluginPaths must be an array of strings if provided")), RN(n.length === 0, n);
      };
    }
  });
function NTe(e) {
  return e.type === "prompt";
}
function Ae_(e) {
  return joh.includes(e);
}
function Re_(e, t) {
  if (e === "deny" || t === "deny") return "deny";
  if (e === "ask" || t === "ask") return "ask";
  if (e === "allow" || t === "allow") return "allow";
}
function $oh(e, t) {
  const n = [];
  return e?.trim() && n.push(e.trim()), t?.trim() && n.push(t.trim()), n.length > 0 ? n.join(`

---

`) : void 0;
}
function Me_(e, t) {
  if (!(!e && !t)) return {
    ...(e || {}),
    ...(t || {})
  };
}
function De_(e, t) {
  if (t.length === 0) return;
  if (t.length === 1) return t[0];
  const n = T_o.includes(e),
    i = e === Au.sessionStart,
    r = e === Au.workspaceOpen,
    s = uXi.has(e),
    o = {};
  for (const a of t) {
    const c = a;
    for (const [l, u] of Object.entries(c)) if (u !== void 0) {
      if (r && l === "pluginPaths" && Array.isArray(u)) {
        const h = o[l] ?? [],
          p = new Set(h),
          g = [...h];
        for (const f of u) typeof f == "string" && !p.has(f) && (p.add(f), g.push(f));
        o[l] = g;
        continue;
      }
      if (l === "permission" && n) {
        o[l] = Re_(o[l], u);
        continue;
      }
      if (l === "user_message" || l === "agent_message") {
        o[l] = $oh(o[l], u);
        continue;
      }
      if (s && l === "additional_context" && typeof u == "string") {
        o[l] = $oh(o[l], u);
        continue;
      }
      if (l === "continue" && typeof u == "boolean") {
        o[l] === void 0 ? o[l] = u : o[l] = o[l] && u;
        continue;
      }
      if (i && l === "env" && typeof u == "object" && u !== null) {
        o[l] = Me_(o[l], u);
        continue;
      }
      o[l] = u;
    }
  }
  return o;
}
function w_o(e) {
  return T_o.includes(e);
}
function Pe_({
  step: e,
  command: t,
  failClosed: n,
  kind: i
}) {
  const r = w_o(e);
  if (!n && !r) return {
    shouldNotifyUser: !1
  };
  const s = i === "invalid_json" ? `Hook "${t}" returned invalid JSON.` : `Hook "${t}" returned invalid response.`,
    o = n ? `Tool blocked because this hook is configured to fail closed (block when it fails). ${s}` : i === "invalid_json" ? `Hook "${t}" returned invalid JSON. The command was blocked for safety.` : `Hook "${t}" returned an invalid response for this hook step. The command was blocked for safety.`;
  return {
    blockResponse: vnt(e, o),
    cause: n ? "script_fail_closed" : "permission_hook_invalid_output",
    reason: o,
    shouldNotifyUser: r && !n
  };
}
function Le_(e, t, n) {
  const i = e.trim(),
    r = t.trim();
  return i || (r ? `Hook blocked with message: ${r}` : `Hook "${n}" blocked this action (exit code 2) but provided no reason.`);
}
function vnt(e, t) {
  if (w_o(e)) return {
    permission: "deny",
    user_message: t
  };
  if (e === Au.beforeSubmitPrompt) return {
    continue: !1,
    user_message: t
  };
  if (e === Au.sessionStart) return {
    continue: !1,
    user_message: t
  };
  if (e === Au.stop) return {};
}
function Ne_(e) {
  if (w_o(e)) return {
    permission: "allow"
  };
  if (e === Au.beforeSubmitPrompt) return {
    continue: !0
  };
  if (e === Au.sessionStart) return {
    continue: !0
  };
  if (e === Au.stop) return {};
}
function Hoh(e) {
  try {
    return {
      value: JSON.parse(e)
    };
  } catch {
    return;
  }
}
function Oe_(e) {
  const t = e.trim();
  if (t.length === 0) return;
  const n = Hoh(t);
  if (n !== void 0) return n.value;
  if (t.endsWith("}")) for (let i = t.length - 1; i >= 0; i--) {
    if (t[i] !== "{") continue;
    const r = Hoh(t.slice(i));
    if (r !== void 0) return r.value;
  }
}
var uXi,
  dXi,
  C_o,
  I3n,
  Woh,
  Goh,
  T_o,
  joh,
  E_o = W({
    "types.ts"() {
      "use strict";

      I(), cXi(), qoh(), le_(), ue_(), de_(), he_(), pe_(), me_(), ge_(), fe_(), ve_(), _e_(), be_(), ye_(), Se_(), ke_(), we_(), Ce_(), Te_(), Ee_(), Ie_(), xe_(), cXi(), uXi = new Set([Au.sessionStart, Au.beforeSubmitPrompt, Au.preToolUse, Au.postToolUse, Au.postToolUseFailure]), dXi = 60, C_o = 5, I3n = 2, Woh = {
        [Au.beforeShellExecution]: k_o,
        [Au.beforeMCPExecution]: k_o,
        [Au.afterShellExecution]: Coh,
        [Au.afterMCPExecution]: woh,
        [Au.beforeReadFile]: Ioh,
        [Au.afterFileEdit]: koh,
        [Au.beforeTabFileRead]: xoh,
        [Au.afterTabFileEdit]: Toh,
        [Au.beforeSubmitPrompt]: Eoh,
        [Au.stop]: Ooh,
        [Au.afterAgentResponse]: yoh,
        [Au.afterAgentThought]: Soh,
        [Au.sessionStart]: Noh,
        [Au.sessionEnd]: Loh,
        [Au.preCompact]: Doh,
        [Au.subagentStart]: Foh,
        [Au.subagentStop]: Boh,
        [Au.preToolUse]: Poh,
        [Au.postToolUse]: Roh,
        [Au.postToolUseFailure]: Aoh,
        [Au.workspaceOpen]: Uoh
      }, Goh = (e, t, n) => {
        const i = He_(e, t, n),
          r = Woh[e],
          s = r(i);
        return s.isValid ? {
          success: !0,
          data: i
        } : {
          success: !1,
          errors: s.errors
        };
      }, T_o = [Au.beforeShellExecution, Au.beforeMCPExecution, Au.beforeReadFile, Au.beforeTabFileRead, Au.subagentStart, Au.preToolUse], joh = [Au.workspaceOpen];
    }
  });
function I_o(e) {
  return e?.enableClaudeNestedHookSpecificOutputCompatibility ?? !1;
}
function u0t(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function x_o(e) {
  if (!u0t(e)) return;
  const t = e.hookSpecificOutput;
  return u0t(t) ? t : void 0;
}
function A_o(e, t) {
  if (!e) return !1;
  const n = e.hookEventName;
  return n === void 0 || n === "" ? !0 : n === t;
}
function Fe_(e, t) {
  if (!u0t(e)) return e;
  const n = e;
  if (n.permission !== void 0 || n.user_message !== void 0 || n.agent_message !== void 0 || n.updated_input !== void 0 || !I_o(t)) return n;
  const i = x_o(e);
  if (!A_o(i, "PreToolUse")) return n;
  const r = {
    ...n
  };
  let s = !1;
  return i.permissionDecision !== void 0 && (r.permission = i.permissionDecision, s = !0), typeof i.permissionDecisionReason == "string" && (r.user_message = i.permissionDecisionReason, s = !0), u0t(i.updatedInput) && (r.updated_input = i.updatedInput, s = !0), s ? r : n;
}
function Be_(e) {
  return typeof e.additionalContext == "string" ? e.additionalContext : void 0;
}
function Ue_(e, t, n) {
  if (!I_o(n)) return;
  const i = foh[e];
  if (i === void 0) return;
  const r = x_o(t);
  if (A_o(r, i)) return typeof r.additionalContext == "string" ? r.additionalContext : void 0;
}
function $e_(e, t, n, i) {
  if (!uXi.has(e) || !u0t(n) || n.additional_context !== void 0) return n;
  const r = u0t(t) ? Be_(t) ?? Ue_(e, t, i) : void 0;
  return r === void 0 ? n : {
    ...n,
    additional_context: r
  };
}
function Voh(e, t, n) {
  if (!u0t(e)) return e;
  const i = e;
  if (i.followup_message !== void 0) return i;
  if (i.decision === "block" && typeof i.reason == "string" && i.reason.trim().length > 0) return {
    ...i,
    followup_message: i.reason.trim()
  };
  if (!I_o(t)) return i;
  const r = x_o(e),
    s = A_o(r, n) ? r : void 0,
    o = s !== void 0 ? {
      ...i,
      ...s
    } : i;
  return o.decision === "block" && typeof o.reason == "string" && o.reason.trim().length > 0 ? {
    ...o,
    followup_message: o.reason.trim()
  } : i;
}
function He_(e, t, n) {
  let i;
  return e === Au.preToolUse ? i = Fe_(t, n) : e === Au.stop ? i = Voh(t, n, "Stop") : e === Au.subagentStop ? i = Voh(t, n, "SubagentStop") : i = t, $e_(e, t, i, n);
}
var qoh = W({
  "normalize.ts"() {
    "use strict";

    I(), y_o(), cXi(), E_o();
  }
});
function We_(e) {
  return e.replace(zoh, (t, n) => `<${n}system_reminder_>`);
}
var zoh,
  Ge_ = W({
    "sanitize-system-reminder.ts"() {
      "use strict";

      I(), zoh = /<(\/?)system_reminder>/gi;
    }
  }),
  je_ = W({
    "transport.ts"() {
      "use strict";

      I();
    }
  }),
  Koh,
  Yoh,
  Xoh,
  Zoh,
  Qoh,
  R_o,
  Ve_ = W({
    "hooksConfig.ts"() {
      "use strict";

      I(), E_o(), vZ(), Koh = (e, t) => {
        if (e.matcher !== void 0) {
          if (!Bhe(e.matcher)) t.push("Hook script matcher must be a string if provided");else if (e.matcher !== "" && e.matcher !== "*") try {
            new RegExp(e.matcher);
          } catch (n) {
            t.push(`Hook script matcher "${e.matcher}" is not a valid regex: ${n?.message ?? String(n)}`);
          }
        }
        if (e.timeout !== void 0 && (typeof e.timeout != "number" ? t.push("Hook script timeout must be a number (seconds)") : e.timeout <= 0 ? t.push("Hook script timeout must be a positive number") : e.timeout > 3600 && console.warn(`[hooks] Hook timeout of ${e.timeout}s is very long (>1 hour)`)), e.loop_limit !== void 0) {
          const n = e.loop_limit;
          n !== null && (typeof n != "number" ? t.push("Hook script loop_limit must be a positive integer or null") : Number.isInteger(n) ? n <= 0 && t.push("Hook script loop_limit must be a positive integer (use null for no limit)") : t.push("Hook script loop_limit must be an integer"));
        }
        e.failClosed !== void 0 && typeof e.failClosed != "boolean" && t.push("Hook script failClosed must be a boolean");
      }, Yoh = (e, t) => {
        Bhe(e.command) || t.push("Hook script command must be a string");
      }, Xoh = (e, t) => {
        Bhe(e.prompt) ? e.prompt.trim() === "" && t.push("Prompt hook 'prompt' property cannot be empty") : t.push("Prompt hook must have a 'prompt' property (string)"), e.model !== void 0 && (Bhe(e.model) ? e.model.trim() === "" && t.push("Prompt hook 'model' cannot be an empty string") : t.push("Prompt hook 'model' must be a string if provided"));
      }, Zoh = e => {
        const t = [];
        if (!l0t(e)) return t.push(`Hook script must be an object with either a 'command' property (command hook) or 'type: "prompt"' with a 'prompt' property (prompt hook)`), RN(!1, t);
        const n = e.type;
        return n === "prompt" ? Xoh(e, t) : n === "command" || n === void 0 ? Yoh(e, t) : t.push(`Invalid hook type: "${n}". Must be "command", "prompt", or omitted (defaults to "command")`), Koh(e, t), RN(t.length === 0, t);
      }, Qoh = (e, t) => {
        const n = [];
        if (!Array.isArray(e)) return n.push(`${t} must be an array of hook scripts`), RN(!1, n);
        for (let i = 0; i < e.length; i++) {
          const r = Zoh(e[i]);
          r.isValid || n.push(`${t}[${i}]: ${r.errors.join(", ")}`);
        }
        return RN(n.length === 0, n);
      }, R_o = e => {
        const t = [];
        if (!l0t(e)) return t.push("Hooks config must be an object"), RN(!1, t);
        if (typeof e.version != "number" ? t.push("Config version must be a number") : (!Number.isInteger(e.version) || e.version < 1) && t.push("Config version must be a positive integer"), !l0t(e.hooks)) return t.push("Config hooks must be an object"), RN(!1, t);
        e.stop_hook_loop_limit !== void 0 && console.warn("[hooks] DEPRECATION WARNING: 'stop_hook_loop_limit' is deprecated. Use 'loop_limit' on individual hook scripts instead. The configured value is being ignored.");
        const n = Object.values(Au),
          i = e.hooks;
        for (const [r, s] of Object.entries(i)) {
          if (!n.includes(r)) {
            t.push(`Unknown hook type: ${r}. Valid types are: ${n.join(", ")}`);
            continue;
          }
          if (s !== void 0) {
            const o = Qoh(s, r);
            o.isValid || t.push(...o.errors);
          }
        }
        return RN(t.length === 0, t);
      };
    }
  }),
  _nt = W({
    "index.ts"() {
      I(), se_(), y_o(), ce_(), qoh(), Ge_(), je_(), E_o(), Ve_();
    }
  }),
  Joh,
  qe_ = W({
    "hook-executor.ts"() {
      "use strict";

      I(), _nt(), uZ(), Kzu(), uT(), dT(), x1(), U0(), hT(), Joh = qw(ww.hookExecutor, e => new xC(e, AC("executeHookArgs"), RC("executeHookResult")), (e, t) => {
        t.register(new IC(e, DC("executeHookArgs"), MC("executeHookResult")));
      });
    }
  }),
  ze_,
  Ke_,
  Ye_,
  Xe_,
  Ze_ = W({
    "hook-metadata.ts"() {
      "use strict";

      I(), Np(), ze_ = b8(Symbol("execHookConversationId"), void 0), Ke_ = b8(Symbol("execHookGenerationId"), void 0), Ye_ = b8(Symbol("execHookModel"), void 0), Xe_ = b8(Symbol("execHookWorkspaceRoots"), void 0);
    }
  }),
  hXi,
  Qe_ = W({
    "ls.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), hXi = qw(ww.lsExecutor, e => new xC(e, AC("lsArgs"), RC("lsResult")), (e, t) => {
        t.register(new IC(e, DC("lsArgs"), MC("lsResult")));
      });
    }
  }),
  eah,
  tah,
  nah,
  iah,
  rah,
  sah,
  oah,
  aah = W({
    "mcp.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), eah = "cursor-ide-browser", tah = "cursor-dev-control", nah = new Set([tah, eah]), iah = qw(ww.mcpExecutor, e => new xC(e, AC("mcpArgs"), RC("mcpResult")), (e, t) => {
        t.register(new IC(e, DC("mcpArgs"), MC("mcpResult")));
      }), rah = qw(ww.listMcpResourcesExecutor, e => new xC(e, AC("listMcpResourcesExecArgs"), RC("listMcpResourcesExecResult")), (e, t) => {
        t.register(new IC(e, DC("listMcpResourcesExecArgs"), MC("listMcpResourcesExecResult")));
      }), sah = qw(ww.readMcpResourceExecutor, e => new xC(e, AC("readMcpResourceExecArgs"), RC("readMcpResourceExecResult")), (e, t) => {
        t.register(new IC(e, DC("readMcpResourceExecArgs"), MC("readMcpResourceExecResult")));
      }), oah = qw(ww.mcpStateExecutor, e => new xC(e, AC("mcpStateExecArgs"), RC("mcpStateExecResult")), (e, t) => {
        t.register(new IC(e, DC("mcpStateExecArgs"), MC("mcpStateExecResult")));
      });
    }
  }),
  cah,
  Je_ = W({
    "mcp-allowlist-precheck.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), lio(), cah = qw(ww.mcpAllowlistPrecheckExecutor, e => new xC(e, AC("mcpAllowlistPrecheckArgs"), RC("mcpAllowlistPrecheckResult")), (e, t) => {
        t.register(new IC(e, DC("mcpAllowlistPrecheckArgs"), MC("mcpAllowlistPrecheckResult")));
      });
    }
  }),
  et_ = W({
    "mcp-disk-catalog.ts"() {
      "use strict";

      I();
    }
  }),
  tt_,
  pXi,
  nt_,
  lah = W({
    "read.ts"() {
      "use strict";

      I(), S2n(), uT(), dT(), x1(), U0(), hT(), tt_ = new TextEncoder(), pXi = qw(ww.readExecutor, e => new xC(e, AC("readArgs"), RC("readResult")), (e, t) => {
        t.register(new IC(e, DC("readArgs"), MC("readResult")));
      }), nt_ = qw(ww.redactedReadExecutor, e => new xC(e, AC("redactedReadArgs"), RC("redactedReadResult")), (e, t) => {
        t.register(new IC(e, DC("redactedReadArgs"), MC("redactedReadResult")));
      });
    }
  }),
  it_,
  rt_,
  st_,
  ot_,
  at_,
  ct_ = W({
    "symbolic-path-args.ts"() {
      "use strict";

      I(), Sc(), Mhe(), tTe(), S2n(), Il(), yi(), lah(), it_ = 16 * 1024 * 1024, rt_ = Ete("mcp.symbolic_args.expansion", {
        description: "Outcome of late-binding $file:/abs/path MCP argument expansion at the executor boundary",
        labelNames: ["route", "outcome"]
      }), st_ = O2("mcp.symbolic_args.bytes", {
        description: "Total bytes substituted into one MCP tool call by $file:/abs/path arguments",
        labelNames: ["route"]
      }), ot_ = Ete("mcp.symbolic_args.describe", {
        description: "Per-file $file:/abs/path describe reads: `vm_digest` when the read executor hashed the file where it lives, `outdated_executor` when it returned the text instead (it predates $file: expansion, so the call is refused)",
        labelNames: ["source"]
      }), at_ = O2("mcp.symbolic_args.paths", {
        description: "Number of distinct $file:/abs/path arguments expanded in one MCP tool call",
        labelNames: ["route"]
      });
    }
  }),
  lt_,
  ut_ = W({
    "mini-swe-agent-bash.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), lt_ = qw(ww.miniSweAgentBashExecutor, e => new xC(e, AC("miniSweAgentBashArgs"), RC("miniSweAgentBashResult")), (e, t) => {
        t.register(new IC(e, DC("miniSweAgentBashArgs"), MC("miniSweAgentBashResult")));
      });
    }
  }),
  dt_,
  ht_ = W({
    "pi-bash.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), dt_ = qw(ww.piBashExecutor, e => new xC(e, AC("piBashArgs"), RC("piBashResult")), (e, t) => {
        t.register(new IC(e, DC("piBashArgs"), MC("piBashResult")));
      });
    }
  }),
  pt_,
  mt_ = W({
    "pi-edit.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), pt_ = qw(ww.piEditExecutor, e => new xC(e, AC("piEditArgs"), RC("piEditResult")), (e, t) => {
        t.register(new IC(e, DC("piEditArgs"), MC("piEditResult")));
      });
    }
  }),
  gt_,
  ft_ = W({
    "pi-find.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), gt_ = qw(ww.piFindExecutor, e => new xC(e, AC("piFindArgs"), RC("piFindResult")), (e, t) => {
        t.register(new IC(e, DC("piFindArgs"), MC("piFindResult")));
      });
    }
  }),
  vt_,
  _t_ = W({
    "pi-grep.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), vt_ = qw(ww.piGrepExecutor, e => new xC(e, AC("piGrepArgs"), RC("piGrepResult")), (e, t) => {
        t.register(new IC(e, DC("piGrepArgs"), MC("piGrepResult")));
      });
    }
  }),
  bt_,
  yt_ = W({
    "pi-ls.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), bt_ = qw(ww.piLsExecutor, e => new xC(e, AC("piLsArgs"), RC("piLsResult")), (e, t) => {
        t.register(new IC(e, DC("piLsArgs"), MC("piLsResult")));
      });
    }
  }),
  St_,
  kt_ = W({
    "pi-read.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), St_ = qw(ww.piReadExecutor, e => new xC(e, AC("piReadArgs"), RC("piReadResult")), (e, t) => {
        t.register(new IC(e, DC("piReadArgs"), MC("piReadResult")));
      });
    }
  }),
  wt_,
  Ct_ = W({
    "pi-write.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), wt_ = qw(ww.piWriteExecutor, e => new xC(e, AC("piWriteArgs"), RC("piWriteResult")), (e, t) => {
        t.register(new IC(e, DC("piWriteArgs"), MC("piWriteResult")));
      });
    }
  }),
  TVt,
  uah = W({
    "shell.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), TVt = qw(ww.shellExecutor, e => new xC(e, AC("shellArgs"), RC("shellResult")), (e, t) => {
        t.register(new IC(e, DC("shellArgs"), MC("shellResult")));
      });
    }
  }),
  d0t,
  dah = W({
    "shell-stream.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), d0t = qw(ww.shellStreamExecutor, e => new eoh(e, AC("shellStreamArgs"), RC("shellStream")), (e, t) => {
        t.register(new Zsh(e, DC("shellStreamArgs"), MC("shellStream")));
      });
    }
  }),
  EVt,
  hah = W({
    "write.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), EVt = qw(ww.writeExecutor, e => new xC(e, AC("writeArgs"), RC("writeResult")), (e, t) => {
        t.register(new IC(e, DC("writeArgs"), MC("writeResult")));
      });
    }
  }),
  Tt_ = W({
    "readonly-resource-accessor.ts"() {
      "use strict";

      I(), het(), uGt(), tTe(), lte(), Jno(), soh(), hoh(), aah(), U0(), uah(), dah(), hah();
    }
  }),
  Et_,
  It_ = W({
    "record-screen.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), Et_ = qw(ww.recordScreenExecutor, e => new xC(e, AC("recordScreenArgs"), RC("recordScreenResult")), (e, t) => {
        t.register(new IC(e, DC("recordScreenArgs"), MC("recordScreenResult")));
      });
    }
  }),
  Ibe,
  xt_ = W({
    "request-context.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), Ibe = qw(ww.requestContextExecutor, e => new xC(e, AC("requestContextArgs"), RC("requestContextResult")), (e, t) => {
        t.register(new IC(e, DC("requestContextArgs"), MC("requestContextResult")));
      });
    }
  });
function At_(e) {
  const t = e.clone();
  return t.rules = [], t.nonFileRules = [], t.cloudRule = void 0, t.agentSkills = [], t.skillOptions = void 0, t.customSubagents = [], t.tools = [], t.mcpInstructions = [], t.mcpFileSystemOptions = void 0, t.mcpMetaToolOptions = void 0, {
    dynamicContext: t,
    rules: new bGu({
      rules: e.rules.map(n => n.clone()),
      nonFileRules: e.nonFileRules.map(n => n.clone()),
      cloudRule: e.cloudRule
    }),
    skills: new yGu({
      agentSkills: e.agentSkills.map(n => n.clone()),
      skillOptions: e.skillOptions?.clone()
    }),
    subagents: new SGu({
      customSubagents: e.customSubagents.map(n => n.clone())
    }),
    mcps: new kGu({
      tools: e.tools.map(n => n.clone()),
      mcpInstructions: e.mcpInstructions.map(n => n.clone()),
      mcpFileSystemOptions: e.mcpFileSystemOptions?.clone(),
      mcpMetaToolOptions: e.mcpMetaToolOptions?.clone()
    })
  };
}
var Rt_ = W({
    "request-context-parts.ts"() {
      "use strict";

      I(), Mq();
    }
  }),
  pah,
  Mt_ = W({
    "shell-allowlist-precheck.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), Wqu(), pah = qw(ww.shellAllowlistPrecheckExecutor, e => new xC(e, AC("shellAllowlistPrecheckArgs"), RC("shellAllowlistPrecheckResult")), (e, t) => {
        t.register(new IC(e, DC("shellAllowlistPrecheckArgs"), MC("shellAllowlistPrecheckResult")));
      });
    }
  }),
  M_o,
  Dt_ = W({
    "shell-control.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), M_o = qw(ww.forceBackgroundShellExecutor, e => new xC(e, AC("forceBackgroundShellArgs"), RC("forceBackgroundShellResult")), (e, t) => {
        t.register(new IC(e, DC("forceBackgroundShellArgs"), MC("forceBackgroundShellResult")));
      });
    }
  }),
  Pt_ = W({
    "shell-hook-approval.ts"() {
      "use strict";

      I(), lte();
    }
  }),
  Lt_,
  Nt_ = W({
    "smart-mode-classifier.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), Cji(), Lt_ = qw(ww.smartModeClassifierExecutor, e => new xC(e, AC("smartModeClassifierArgs"), RC("smartModeClassifierResult")), (e, t) => {
        t.register(new IC(e, DC("smartModeClassifierArgs"), MC("smartModeClassifierResult")));
      });
    }
  }),
  Ot_ = W({
    "context-injection.ts"() {
      "use strict";

      I();
    }
  }),
  mah,
  h0t,
  Ft_ = W({
    "controlled.ts"() {
      "use strict";

      I(), Np(), Md(), Il(), mah = $q("ControlledConversationActionManager"), h0t = class {
        constructor() {
          this.abortCallbacks = [], this.abortController = new AbortController(), this.acceptsActions = !0, this.disposed = !1, this.abortStarted = !1, this.abortCalled = !1, this.runActive = !1, this.unprocessedUserMessages = [], this.clientStream = QOn();
        }
        get signal() {
          return this.abortController.signal;
        }
        get abortRequested() {
          return this.abortCalled;
        }
        addAbortCallback(e) {
          this.abortCallbacks.push(e);
        }
        abort(e, t) {
          if (this.abortCalled = !0, this.abortController.signal.aborted || this.abortStarted) return;
          const i = t?.interruptedPendingToolCallResolutions;
          if (this.abortStarted = !0, !this.runActive) {
            this.abortController.abort(e);
            for (const o of this.abortCallbacks) o();
            this.abortCallbacks.length = 0;
            return;
          }
          const r = this.abortController,
            s = [...this.abortCallbacks];
          this.abortCallbacks.length = 0, this.submitConversationAction(new T1({
            action: {
              case: "cancelAction",
              value: new veo({
                reason: e,
                interruptedPendingToolCallResolutions: i
              })
            }
          })).catch(() => {}).finally(() => {
            r.abort(e);
            for (const o of s) o();
            if (this.abortController === r) {
              const o = [...this.abortCallbacks];
              this.abortCallbacks.length = 0;
              for (const a of o) a();
            }
          });
        }
        async submitConversationAction(e) {
          if (!this.acceptsActions) throw new Ehe("ControlledConversationActionManager is not accepting actions");
          if (e.action.case === "userMessageAction") {
            const t = e.action.value.userMessage;
            t && this.unprocessedUserMessages.push(t);
          }
          await this.clientStream.write(e);
        }
        queueFollowUpUserMessage(e) {
          if (this.disposed || this.abortStarted) throw new Ehe("ControlledConversationActionManager run was aborted or disposed");
          this.unprocessedUserMessages.push(e);
        }
        async enqueueReplayableConversationAction(e) {
          if (e.action.case !== "asyncAskQuestionCompletionAction") throw new TypeError("Only asyncAskQuestionCompletionAction can use enqueue acknowledgement");
          if (!this.acceptsActions) throw new Ehe("ControlledConversationActionManager is not accepting actions");
          this.clientStream.write(e).catch(() => {});
        }
        markMessageAsProcessed(e) {
          this.unprocessedUserMessages = this.unprocessedUserMessages.filter(t => t.messageId !== e.messageId);
        }
        requeueMessage(e) {
          this.unprocessedUserMessages.some(t => t.messageId === e.messageId) || this.unprocessedUserMessages.unshift(e);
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
          if (this.disposed) throw new Ehe("ControlledConversationActionManager disposed");
          this.acceptsActions = !1, this.clientStream.close(), this.clientStream = QOn(), this.acceptsActions = !0, this.abortController = new AbortController(), this.abortStarted = !1;
          for (const e of this.unprocessedUserMessages) this.clientStream.write(new T1({
            action: {
              case: "userMessageAction",
              value: new CLe({
                userMessage: e
              })
            }
          })).catch(() => {});
        }
        async run(e, t) {
          const n = this.clientStream;
          this.runActive = !0;
          try {
            for await (const i of n) try {
              await t.write(i);
            } catch (r) {
              mah.error(e, "Error writing conversation action", r);
            }
          } catch (i) {
            if (!(i instanceof Ehe)) throw i;
          } finally {
            this.clientStream === n && (this.runActive = !1);
          }
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.abortCallbacks.length = 0, this.acceptsActions = !1, this.clientStream.throw(new Ehe("ControlledConversationActionManager disposed")));
        }
      };
    }
  }),
  Bt_,
  Ut_,
  $t_ = W({
    "remote.ts"() {
      "use strict";

      I(), Np(), Bt_ = $q("RemoteConversationActionManager"), Ut_ = 300 * 1e3;
    }
  });
function Ht_(e) {
  switch (e) {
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
function Wt_(e) {
  return e.serverConfirmed ? "complete" : "revert_to_followup";
}
function p0t(e) {
  return e.delivery === void 0;
}
function mXi(e) {
  return e.find(p0t);
}