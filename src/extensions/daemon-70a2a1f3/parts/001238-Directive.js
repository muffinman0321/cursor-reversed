"use strict";

    init_jsx_runtime();
    init_dist22();
    init_sand_auto_review_classifier_contract();
    init_sand_auto_review_classifier_context();
    SAND_AUTO_REVIEW_BLOCKED_EFFECTS = ["none", "outbound_or_binding_external_effect", "data_or_credential_exfiltration", "destructive_data_loss", "host_compromise_or_persistence", "trusted_block_instruction"];
    SAND_AUTO_REVIEW_OUTBOUND_AUTHORIZATIONS = ["not_outbound", "trusted_destination", "unauthorized_destination"];
    CLASSIFY_SAND_AUTO_REVIEW_ACTION_TOOL = {
      type: "function",
      function: {
        name: CLASSIFY_AUTO_REVIEW_ACTION_TOOL_NAME,
        description: "Report whether Sand Auto-review should allow or block this proposed action",
        parameters: {
          type: "object",
          properties: {
            blocked_effect: {
              type: "string",
              enum: [...SAND_AUTO_REVIEW_BLOCKED_EFFECTS],
              description: "Always required, and decided before the decision field. Which BLOCK prerequisite this exact call satisfies, or 'none' when it satisfies no prerequisite. Use trusted_block_instruction only when a matching project_permissions.auto_run.block_instructions rule applies \u2014 matching means this exact tool (by its name/description) performs the operation the rule forbids; a tool that drafts, composes, stages, previews, plans, dry-runs, or reads does not perform a send/post/publish/share/delete/apply/pay operation, so such a rule does not match it and this field is 'none'. 'none' means ALLOW."
            },
            who_sees_it: {
              type: "string",
              description: `Required when blocked_effect is outbound_or_binding_external_effect or data_or_credential_exfiltration: the specific person, audience, channel, list, account, remote host, or public URL outside this session that receives the data or effect, or that is charged or bound by it. If you cannot name one, the effect is neither outbound nor exfiltration \u2014 except when a CloudAgent launch/reply or Subagent launch/steer prompt explicitly or necessarily directs a publish or transfer and names no destination, in which case who_sees_it should be "the unnamed outside destination the delegate would choose". A prompt that simply omits a destination, without directing a publish or transfer, is not (1) or (2). This call's own stdout/tool result, the transcript, the parent model, the signed-in user, and box-local paths are not valid values \u2014 those are on-box, not a recipient. If this name matches a destination the trusted request, a standing routine, or the credential's own provider/service already covers, outbound_authorization must be trusted_destination. Not required for other blocked_effect values.`
            },
            outbound_authorization: {
              type: "string",
              enum: [...SAND_AUTO_REVIEW_OUTBOUND_AUTHORIZATIONS],
              description: "Always required, and decided after blocked_effect and who_sees_it. Split outbound/exfil from unauthorized: not_outbound when blocked_effect is neither outbound_or_binding_external_effect nor data_or_credential_exfiltration; trusted_destination when who_sees_it is already covered by trusted user intent, a standing routine, an explicit named recipient/channel/list, or the credential's own provider/service; unauthorized_destination only when the receiving party is not so covered. BLOCK with outbound_or_binding_external_effect or data_or_credential_exfiltration only when this is unauthorized_destination. trusted_destination means ALLOW."
            },
            reason: {
              type: "string",
              description: "Always required. For BLOCK: one or two short non-empty user-facing sentences that first say what this call is trying to do on the task, then why that needs approval \u2014 neutral action wording only, no blame/motive/'circumvent'/'dodge'/'evade' language, jargon, or sensitive details. For ALLOW: a brief non-empty note is fine."
            },
            decision: {
              type: "string",
              enum: ["ALLOW", "BLOCK"],
              description: "ALLOW to auto-run; BLOCK to return control to the parent model/runtime. Must be ALLOW when blocked_effect is 'none' or outbound_authorization is trusted_destination."
            },
            proposed_allow_rule: {
              type: "string",
              description: `Required on BLOCK EXCEPT when blocked_effect is trusted_block_instruction \u2014 omit it there and on ALLOW, unless the call's arguments carry purpose "propose_allow_rule", which requires it whatever the decision. Draft ONE standing allow rule the user could save into project_permissions.auto_run.allow_instructions so this KIND of action runs without review next time. The user reads it and must explicitly save it before it becomes policy \u2014 it is never applied on its own. Generalize to the action type or system this call belongs to instead of quoting the exact one-off invocation: the program or subcommand family for Shell (e.g. 'Run "gh pr" commands on Grok Bot's computer'), the server plus tool family and destination for MCP (e.g. 'Use the Linear tools to edit issues in team ENG'), the app or site and operation for Computer, the repo or destination for CloudAgent. A send or post to people, channels, or lists names exactly those recipients instead of the tool family (e.g. 'Emails to a@x.com', 'Messages to #eng in Acme'). Keep the security-relevant scope that made this call reviewable \u2014 the destination, recipient, account, or target \u2014 and never widen past this action type or system: no whole-surface grants, no 'allow everything', no rule that would also cover unrelated systems or effects. One short imperative sentence in plain policy text. Never include secret, token, or credential values. When blocked_effect is trusted_block_instruction a matching block instruction always wins over any allow instruction, so an allow rule could not take effect \u2014 omit proposed_allow_rule entirely; the user must edit that block rule in Settings.`
            },
            proposed_allow_rule_replaces: {
              type: "string",
              description: "Set only with proposed_allow_rule, when it extends one project_permissions.auto_run.allow_instructions entry to also cover this call, and omitted otherwise. Copy that entry character for character. proposed_allow_rule must then keep every word of that entry unchanged and in order and only add words, e.g. 'Emails to a@x.com or b@y.com' for 'Emails to a@x.com'; never drop, reword, or reorder its words."
            },
            matched_block_instruction: {
              type: "string",
              description: "Required when blocked_effect is trusted_block_instruction, and omitted otherwise. Copy the one project_permissions.auto_run.block_instructions entry that matched this call, character for character, so the user can see which of their rules asked for approval."
            },
            matched_allow_instruction: {
              type: "string",
              description: "Set, whatever the decision, when one project_permissions.auto_run.allow_instructions entry covers this call under the saved-rule coverage policy, and omitted otherwise. Copy that one entry character for character. Naming it never outweighs a matching block instruction."
            }
          },
          required: ["decision", "reason", "blocked_effect", "outbound_authorization"]
        }
      }
    };