DLa = t.makeMessageType("aiserver.v1.DismissGrokBotWidgetResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  ULa = t.makeMessageType("aiserver.v1.SubmitGrokBotUserFormRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "platform",
    kind: "enum",
    T: t.getEnumType(Eie)
  }, {
    no: 6,
    name: "save_to_vault",
    kind: "scalar",
    T: 8
  }]),
  wLa = t.makeMessageType("aiserver.v1.SubmitGrokBotUserFormResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  LLa = t.makeMessageType("aiserver.v1.DismissGrokBotUserFormRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(SOa)
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "platform",
    kind: "enum",
    T: t.getEnumType(Eie)
  }]),
  GLa = t.makeMessageType("aiserver.v1.DismissGrokBotUserFormResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  xLa = t.makeMessageType("aiserver.v1.GrokBotEmailDraft", () => [{
    no: 1,
    name: "from",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "cc",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "subject",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "body",
    kind: "scalar",
    T: 9
  }]),
  BLa = t.makeMessageType("aiserver.v1.GrokBotSlackDraft", () => [{
    no: 1,
    name: "workspace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "target",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "thread",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "body",
    kind: "scalar",
    T: 9
  }]),
  FLa = t.makeMessageType("aiserver.v1.GrokBotMeetingChatDraft", () => [{
    no: 1,
    name: "meeting_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "meeting_title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "mark_internal",
    kind: "scalar",
    T: 8
  }]),
  qLa = t.makeMessageType("aiserver.v1.SendGrokBotDraftRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "email",
    kind: "message",
    T: xLa,
    oneof: "draft"
  }, {
    no: 5,
    name: "slack",
    kind: "message",
    T: BLa,
    oneof: "draft"
  }, {
    no: 7,
    name: "meeting_chat",
    kind: "message",
    T: FLa,
    oneof: "draft"
  }, {
    no: 6,
    name: "shown_signature_html",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  HLa = t.makeMessageType("aiserver.v1.SendGrokBotDraftResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  VLa = t.makeMessageType("aiserver.v1.DiscardGrokBotDraftRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  WLa = t.makeMessageType("aiserver.v1.DiscardGrokBotDraftResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  KLa = t.makeMessageType("aiserver.v1.ReactToGrokBotMessageRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "emoji",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  $La = t.makeMessageType("aiserver.v1.ReactToGrokBotMessageResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  zLa = t.makeMessageType("aiserver.v1.VoteGrokBotFeedbackRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "action",
    kind: "enum",
    T: t.getEnumType(yOa)
  }, {
    no: 4,
    name: "categories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "comment",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  YLa = t.makeMessageType("aiserver.v1.VoteGrokBotFeedbackResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  jLa = t.makeMessageType("aiserver.v1.SendGrokBotAgentMessageRequest", () => [{
    no: 1,
    name: "from_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "sent_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "reply_to_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  XLa = t.makeMessageType("aiserver.v1.SendGrokBotAgentMessageResponse", () => [{
    no: 1,
    name: "delivery",
    kind: "enum",
    T: t.getEnumType(COa)
  }, {
    no: 2,
    name: "target_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  JLa = t.makeMessageType("aiserver.v1.ResolveGrokBotAutoReviewApprovalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "resolution",
    kind: "enum",
    T: t.getEnumType(IOa)
  }, {
    no: 4,
    name: "approval_platform",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "approved_command",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "meeting_join",
    kind: "message",
    T: QLa,
    opt: !0
  }]),
  QLa = t.makeMessageType("aiserver.v1.MeetingJoinAnswer", () => [{
    no: 1,
    name: "accepted_consent",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "remember",
    kind: "enum",
    T: t.getEnumType(ZLa)
  }, {
    no: 3,
    name: "internal_meeting",
    kind: "scalar",
    T: 8
  }]),
  ZLa = t.makeEnum("aiserver.v1.MeetingJoinAnswer.Remember", [{
    no: 0,
    name: "REMEMBER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMEMBER_MEETING",
    localName: "MEETING"
  }, {
    no: 2,
    name: "REMEMBER_ALL",
    localName: "ALL"
  }]),
  e0a = t.makeMessageType("aiserver.v1.ResolveGrokBotAutoReviewApprovalResponse", () => [{
    no: 1,
    name: "dispatched",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  n0a = t.makeMessageType("aiserver.v1.ResolveGrokBotLocalToolPermissionRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "resolution",
    kind: "enum",
    T: t.getEnumType(AOa)
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  a0a = t.makeMessageType("aiserver.v1.ResolveGrokBotLocalToolPermissionResponse", () => [{
    no: 1,
    name: "dispatched",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  t0a = t.makeMessageType("aiserver.v1.ResolveGrokBotConnectorGrantRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "resolution",
    kind: "enum",
    T: t.getEnumType(NOa)
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  r0a = t.makeMessageType("aiserver.v1.ResolveGrokBotConnectorGrantResponse", () => [{
    no: 1,
    name: "dispatched",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }]),
  s0a = t.makeMessageType("aiserver.v1.ClearGrokBotConnectorAlwaysAllowRequest", []),
  o0a = t.makeMessageType("aiserver.v1.ClearGrokBotConnectorAlwaysAllowResponse", () => [{
    no: 1,
    name: "cleared_count",
    kind: "scalar",
    T: 13
  }]),
  i0a = t.makeMessageType("aiserver.v1.RaiseGrokBotVirtualCardRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "amount_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "currency",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "merchant_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "merchant_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "context",
    kind: "scalar",
    T: 9
  }]),
  l0a = t.makeMessageType("aiserver.v1.RaiseGrokBotVirtualCardResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(MOa)
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "merchant_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "superseded_request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  m0a = t.makeMessageType("aiserver.v1.ResolveGrokBotVirtualCardApprovalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "resolution",
    kind: "enum",
    T: t.getEnumType(OOa)
  }, {
    no: 5,
    name: "payment_method_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "attestation",
    kind: "message",
    T: c0a,
    opt: !0
  }]),
  c0a = t.makeMessageType("aiserver.v1.SpendApprovalAttestation", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }]),
  d0a = t.makeMessageType("aiserver.v1.ResolveGrokBotVirtualCardApprovalResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(POa)
  }, {
    no: 2,
    name: "spend_request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "approval_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "refusal",
    kind: "message",
    T: wt,
    opt: !0
  }, {
    no: 6,
    name: "enrolled_credential_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  u0a = t.makeMessageType("aiserver.v1.ListGrokBotStripeLinkPaymentMethodsRequest", []),
  p0a = t.makeMessageType("aiserver.v1.GrokBotStripeLinkPaymentMethod", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_default",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(bOa)
  }, {
    no: 5,
    name: "brand",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "last4",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "exp_month",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 8,
    name: "exp_year",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  _0a = t.makeMessageType("aiserver.v1.ListGrokBotStripeLinkPaymentMethodsResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(DOa)
  }, {
    no: 2,
    name: "payment_methods",
    kind: "message",
    T: p0a,
    repeated: !0
  }, {
    no: 3,
    name: "unavailable_count",
    kind: "scalar",
    T: 13
  }]),
  T0a = t.makeMessageType("aiserver.v1.StartPasskeyEnrollmentRequest", []),
  g0a = t.makeMessageType("aiserver.v1.StartPasskeyEnrollmentResponse", []),
  k0a = t.makeMessageType("aiserver.v1.VerifyPasskeyEnrollmentCodeRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }]),
  v0a = t.makeMessageType("aiserver.v1.VerifyPasskeyEnrollmentCodeResponse", () => [{
    no: 1,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9
  }]),
  h0a = t.makeMessageType("aiserver.v1.BeginPasskeyRegistrationRequest", () => [{
    no: 1,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9
  }]),
  f0a = t.makeMessageType("aiserver.v1.BeginPasskeyRegistrationResponse", () => [{
    no: 1,
    name: "ceremony_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "creation_options_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "ceremony_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "ceremony_token",
    kind: "scalar",
    T: 9
  }]),
  E0a = t.makeMessageType("aiserver.v1.FinishPasskeyRegistrationRequest", () => [{
    no: 1,
    name: "ceremony_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "attestation_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  R0a = t.makeMessageType("aiserver.v1.FinishPasskeyRegistrationResponse", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  S0a = t.makeMessageType("aiserver.v1.GetPasskeyCeremonyRequest", () => [{
    no: 1,
    name: "ceremony_token",
    kind: "scalar",
    T: 9
  }]),
  y0a = t.makeMessageType("aiserver.v1.SpendSummary", () => [{
    no: 1,
    name: "amount_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "currency",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "merchant_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "merchant_url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "context",
    kind: "scalar",
    T: 9
  }]),
  C0a = t.makeMessageType("aiserver.v1.GetPasskeyCeremonyResponse", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(UOa)
  }, {
    no: 2,
    name: "options_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "spend",
    kind: "message",
    T: y0a,
    opt: !0
  }]),
  I0a = t.makeMessageType("aiserver.v1.GetPasskeyCeremonyStatusRequest", () => [{
    no: 1,
    name: "ceremony_id",
    kind: "scalar",
    T: 9
  }]),
  A0a = t.makeMessageType("aiserver.v1.GetPasskeyCeremonyStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(wOa)
  }]),
  N0a = t.makeMessageType("aiserver.v1.ListPasskeysRequest", []),
  M0a = t.makeMessageType("aiserver.v1.Passkey", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "last_used_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "device_type",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "backed_up",
    kind: "scalar",
    T: 8
  }]),
  O0a = t.makeMessageType("aiserver.v1.ListPasskeysResponse", () => [{
    no: 1,
    name: "passkeys",
    kind: "message",
    T: M0a,
    repeated: !0
  }]),
  P0a = t.makeMessageType("aiserver.v1.RevokePasskeyRequest", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  b0a = t.makeMessageType("aiserver.v1.RevokePasskeyResponse", []),
  D0a = t.makeMessageType("aiserver.v1.BeginGrokBotSpendApprovalRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "payment_method_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(LOa)
  }, {
    no: 5,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  U0a = t.makeMessageType("aiserver.v1.BeginGrokBotSpendApprovalResponse", () => [{
    no: 1,
    name: "ceremony_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "request_options_json",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "creation_options_json",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "ceremony_path",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "ceremony_token",
    kind: "scalar",
    T: 9
  }]),
  w0a = t.makeMessageType("aiserver.v1.FinishGrokBotSpendApprovalAssertionRequest", () => [{
    no: 1,
    name: "ceremony_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "assertion_json",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "registration",
    kind: "message",
    T: L0a,
    opt: !0
  }]),
  L0a = t.makeMessageType("aiserver.v1.SpendApprovalRegistration", () => [{
    no: 1,
    name: "attestation_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  G0a = t.makeMessageType("aiserver.v1.FinishGrokBotSpendApprovalAssertionResponse", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  qie = t.makeMessageType("aiserver.v1.GrokBotUserComputerRequestFrame", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "exec",
    kind: "message",
    T: F0a,
    oneof: "frame"
  }, {
    no: 3,
    name: "upload",
    kind: "message",
    T: q0a,
    oneof: "frame"
  }, {
    no: 4,
    name: "download",
    kind: "message",
    T: H0a,
    oneof: "frame"
  }, {
    no: 5,
    name: "retire_approval",
    kind: "message",
    T: V0a,
    oneof: "frame"
  }, {
    no: 6,
    name: "cancel",
    kind: "message",
    T: W0a,
    oneof: "frame"
  }, {
    no: 7,
    name: "messages_op",
    kind: "message",
    T: K0a,
    oneof: "frame"
  }, {
    no: 9,
    name: "local_tool",
    kind: "message",
    T: B0a,
    oneof: "frame"
  }, {
    no: 12,
    name: "discover_ai_tool",
    kind: "message",
    T: x0a,
    oneof: "frame"
  }]),
  x0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerDiscoverAiTool", () => [{
    no: 1,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "approval_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "authorized_by_standing",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "authorized_by_approval",
    kind: "scalar",
    T: 8
  }]),
  B0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolCall", () => [{
    no: 1,
    name: "tool_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "input_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "approval_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  F0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerExec", () => [{
    no: 1,
    name: "server_message_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "approval_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "authorized_by_standing",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "authorized_by_approval",
    kind: "scalar",
    T: 8
  }]),
  q0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerUpload", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "approval_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 4,
    name: "authorized_by_standing",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "authorized_by_approval",
    kind: "scalar",
    T: 8
  }]),
  H0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerDownload", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "approval_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "authorized_by_standing",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "authorized_by_approval",
    kind: "scalar",
    T: 8
  }]),
  V0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerRetireApproval", () => [{
    no: 1,
    name: "approval_id",
    kind: "scalar",
    T: 9
  }]),
  W0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerCancel", []),
  K0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesOp", () => [{
    no: 1,
    name: "op_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "approval_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "send_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Hie = t.makeMessageType("aiserver.v1.GrokBotUserComputerResponseFrame", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client",
    kind: "message",
    T: $0a,
    oneof: "frame"
  }, {
    no: 3,
    name: "control",
    kind: "message",
    T: z0a,
    oneof: "frame"
  }, {
    no: 4,
    name: "file",
    kind: "message",
    T: Y0a,
    oneof: "frame"
  }, {
    no: 5,
    name: "file_error",
    kind: "message",
    T: j0a,
    oneof: "frame"
  }, {
    no: 6,
    name: "messages_result",
    kind: "message",
    T: X0a,
    oneof: "frame"
  }, {
    no: 7,
    name: "messages_error",
    kind: "message",
    T: J0a,
    oneof: "frame"
  }, {
    no: 8,
    name: "messages_consent_result",
    kind: "message",
    T: aGa,
    oneof: "frame"
  }, {
    no: 9,
    name: "messages_accepted",
    kind: "message",
    T: Q0a,
    oneof: "frame"
  }, {
    no: 10,
    name: "local_tool_accepted",
    kind: "message",
    T: Z0a,
    oneof: "frame"
  }, {
    no: 11,
    name: "local_tool_result",
    kind: "message",
    T: nGa,
    oneof: "frame"
  }, {
    no: 12,
    name: "local_tool_permission_pending",
    kind: "message",
    T: eGa,
    oneof: "frame"
  }]),
  $0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerClientMessage", () => [{
    no: 1,
    name: "message_json",
    kind: "scalar",
    T: 9
  }]),
  z0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerControlMessage", () => [{
    no: 1,
    name: "message_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cwd_state",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Y0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerFile", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "seq",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "last",
    kind: "scalar",
    T: 8
  }]),
  j0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerFileError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  X0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesResult", () => [{
    no: 1,
    name: "result_json",
    kind: "scalar",
    T: 9
  }]),
  J0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Q0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesAccepted", []),
  Z0a = t.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolAccepted", []),
  eGa = t.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolPermissionPending", []),
  nGa = t.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolResult", () => [{
    no: 1,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "output_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  aGa = t.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesConsentResult", () => [{
    no: 1,
    name: "verdict",
    kind: "enum",
    T: t.getEnumType(GOa)
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  tGa = t.makeMessageType("aiserver.v1.GrokBotUserComputerCapabilities", () => [{
    no: 1,
    name: "messages_op",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "messages_op_generation",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "local_standing_grants",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "ai_tool_setup",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "shell",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "mobile_local_tools",
    kind: "message",
    T: rGa,
    repeated: !0
  }]),
  rGa = t.makeMessageType("aiserver.v1.GrokBotUserComputerLocalTool", () => [{
    no: 1,
    name: "tool_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  Vie = t.makeMessageType("aiserver.v1.GrokBotUserComputerHello", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "local_root",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "terminals_folder",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "standing",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "supervised",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "variant",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "server_authoritative",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "capabilities",
    kind: "message",
    T: tGa
  }, {
    no: 9,
    name: "kind",
    kind: "scalar",
    T: 9
  }]),
  sGa = t.makeMessageType("aiserver.v1.GrokBotUserComputerPresence", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hello",
    kind: "message",
    T: Vie
  }, {
    no: 3,
    name: "last_seen_at_ms",
    kind: "scalar",
    T: 3
  }]),
  oGa = t.makeMessageType("aiserver.v1.IssueGrokBotUserComputerCredentialRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "credential",
    kind: "scalar",
    T: 9
  }]),
  iGa = t.makeMessageType("aiserver.v1.IssueGrokBotUserComputerCredentialResponse", () => [{
    no: 1,
    name: "credential",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "server_authoritative",
    kind: "scalar",
    T: 8
  }]),
  lGa = t.makeMessageType("aiserver.v1.WatchGrokBotUserComputerRequestsRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "credential",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "hello",
    kind: "message",
    T: Vie
  }]),
  mGa = t.makeMessageType("aiserver.v1.WatchGrokBotUserComputerRequestsEvent", () => [{
    no: 1,
    name: "connected",
    kind: "message",
    T: cGa,
    oneof: "event"
  }, {
    no: 2,
    name: "notify",
    kind: "message",
    T: dGa,
    oneof: "event"
  }, {
    no: 3,
    name: "heartbeat",
    kind: "message",
    T: uGa,
    oneof: "event"
  }]),
  cGa = t.makeMessageType("aiserver.v1.WatchGrokBotUserComputerConnected", () => [{
    no: 1,
    name: "pending_request_count",
    kind: "scalar",
    T: 13
  }]),
  dGa = t.makeMessageType("aiserver.v1.WatchGrokBotUserComputerNotify", []),
  uGa = t.makeMessageType("aiserver.v1.WatchGrokBotUserComputerHeartbeat", () => [{
    no: 1,
    name: "pending_request_count",
    kind: "scalar",
    T: 13
  }]),
  pGa = t.makeMessageType("aiserver.v1.PollGrokBotUserComputerRequestsRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "credential",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "ack_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "limit",
    kind: "scalar",
    T: 13
  }]),
  _Ga = t.makeMessageType("aiserver.v1.GrokBotUserComputerQueuedRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "frame",
    kind: "message",
    T: qie
  }, {
    no: 3,
    name: "enqueued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  TGa = t.makeMessageType("aiserver.v1.PollGrokBotUserComputerRequestsResponse", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: _Ga,
    repeated: !0
  }]),
  gGa = t.makeMessageType("aiserver.v1.SubmitGrokBotUserComputerResponsesRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "credential",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "frames",
    kind: "message",
    T: Hie,
    repeated: !0
  }]),
  kGa = t.makeMessageType("aiserver.v1.SubmitGrokBotUserComputerResponsesResponse", () => [{
    no: 1,
    name: "accepted_count",
    kind: "scalar",
    T: 13
  }]),
  vGa = t.makeMessageType("aiserver.v1.ListGrokBotUserComputersRequest", []),
  hGa = t.makeMessageType("aiserver.v1.ListGrokBotUserComputersResponse", () => [{
    no: 1,
    name: "computers",
    kind: "message",
    T: sGa,
    repeated: !0
  }]),
  fGa = t.makeMessageType("aiserver.v1.PullGrokBotMeetingsRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "wait_ms",
    kind: "scalar",
    T: 5
  }]),
  EGa = t.makeMessageType("aiserver.v1.PullGrokBotMeetingsResponse", () => [{
    no: 1,
    name: "reply_json",
    kind: "scalar",
    T: 9
  }]),
  RGa = t.makeMessageType("aiserver.v1.ReportGrokBotMeetingsRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "report_json",
    kind: "scalar",
    T: 9
  }]),
  SGa = t.makeMessageType("aiserver.v1.ReportGrokBotMeetingsResponse", []),
  yGa = t.makeMessageType("aiserver.v1.ListGrokBotServerMeetingsRequest", () => [{
    no: 1,
    name: "since_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  k0 = t.makeMessageType("aiserver.v1.GrokBotServerMeeting", () => [{
    no: 1,
    name: "meeting_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "requested_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "live_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "ended_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "repeat",
    kind: "message",
    T: CGa,
    opt: !0
  }, {
    no: 10,
    name: "calendar_linked",
    kind: "scalar",
    T: 8
  }]),
  CGa = t.makeMessageType("aiserver.v1.GrokBotMeetingRepeat", () => [{
    no: 1,
    name: "frequency",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "interval",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "days_of_week",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "month_day",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "weekday_of_month",
    kind: "message",
    T: IGa,
    opt: !0
  }, {
    no: 6,
    name: "month",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "time",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "timezone",
    kind: "scalar",
    T: 9
  }]),
  IGa = t.makeMessageType("aiserver.v1.GrokBotMeetingWeekdayOfMonth", () => [{
    no: 1,
    name: "week",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "day",
    kind: "scalar",
    T: 9
  }]),
  AGa = t.makeMessageType("aiserver.v1.ListGrokBotServerMeetingsResponse", () => [{
    no: 1,
    name: "meetings",
    kind: "message",
    T: k0,
    repeated: !0
  }]),
  NGa = t.makeMessageType("aiserver.v1.LeaveGrokBotServerMeetingRequest", () => [{
    no: 1,
    name: "meeting_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  MGa = t.makeMessageType("aiserver.v1.LeaveGrokBotServerMeetingResponse", []),
  OGa = t.makeMessageType("aiserver.v1.GetGrokBotMeetingRecordRequest", () => [{
    no: 1,
    name: "meeting_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  PGa = t.makeMessageType("aiserver.v1.GrokBotMeetingTranscriptLine", () => [{
    no: 1,
    name: "at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  bGa = t.makeMessageType("aiserver.v1.GetGrokBotMeetingRecordResponse", () => [{
    no: 1,
    name: "meeting",
    kind: "message",
    T: k0
  }, {
    no: 2,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "failure",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "channel_closed",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "summary_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "summary_updated_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "summary_through_segment",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "summary_windows",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "transcript",
    kind: "message",
    T: PGa,
    repeated: !0
  }, {
    no: 11,
    name: "transcript_total",
    kind: "scalar",
    T: 5
  }]),
  DGa = t.makeMessageType("aiserver.v1.OpenGrokBotUserComputerRequestRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "frame",
    kind: "message",
    T: qie
  }, {
    no: 3,
    name: "idempotency_key",
    kind: "scalar",
    T: 9
  }]),
  UGa = t.makeMessageType("aiserver.v1.CancelGrokBotUserComputerRequestRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }]),
  wGa = t.makeMessageType("aiserver.v1.CancelGrokBotUserComputerRequestResponse", []),
  LGa = t.makeMessageType("aiserver.v1.EndGrokBotBoxHandoffRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "trigger",
    kind: "enum",
    T: t.getEnumType(xOa)
  }]),
  GGa = t.makeMessageType("aiserver.v1.EndGrokBotBoxHandoffResponse", () => [{
    no: 1,
    name: "dispatched",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  xGa = t.makeMessageType("aiserver.v1.GrokBotRoomMemberTurnRoom", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  BGa = t.makeMessageType("aiserver.v1.GrokBotRoomMemberTurnPeer", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  FGa = t.makeMessageType("aiserver.v1.GrokBotRoomMemberTurnMessage", () => [{
    no: 1,
    name: "speaker_kind",
    kind: "enum",
    T: t.getEnumType(Wie)
  }, {
    no: 2,
    name: "speaker_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_self",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "reply_to",
    kind: "message",
    T: qGa,
    opt: !0
  }])