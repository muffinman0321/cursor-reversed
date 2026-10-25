Niy = S.makeMessageType("aiserver.v1.DismissGrokBotWidgetRequest", () => [{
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
  Oiy = S.makeMessageType("aiserver.v1.DismissGrokBotWidgetResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Fiy = S.makeMessageType("aiserver.v1.SubmitGrokBotUserFormRequest", () => [{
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
    T: S.getEnumType(m8p)
  }, {
    no: 6,
    name: "save_to_vault",
    kind: "scalar",
    T: 8
  }]),
  Biy = S.makeMessageType("aiserver.v1.SubmitGrokBotUserFormResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Uiy = S.makeMessageType("aiserver.v1.DismissGrokBotUserFormRequest", () => [{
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
    T: S.getEnumType(EXb)
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "platform",
    kind: "enum",
    T: S.getEnumType(m8p)
  }]),
  $iy = S.makeMessageType("aiserver.v1.DismissGrokBotUserFormResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Hiy = S.makeMessageType("aiserver.v1.GrokBotEmailDraft", () => [{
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
  Wiy = S.makeMessageType("aiserver.v1.GrokBotSlackDraft", () => [{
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
  Giy = S.makeMessageType("aiserver.v1.GrokBotMeetingChatDraft", () => [{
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
  jiy = S.makeMessageType("aiserver.v1.SendGrokBotDraftRequest", () => [{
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
    T: Hiy,
    oneof: "draft"
  }, {
    no: 5,
    name: "slack",
    kind: "message",
    T: Wiy,
    oneof: "draft"
  }, {
    no: 7,
    name: "meeting_chat",
    kind: "message",
    T: Giy,
    oneof: "draft"
  }, {
    no: 6,
    name: "shown_signature_html",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Viy = S.makeMessageType("aiserver.v1.SendGrokBotDraftResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  qiy = S.makeMessageType("aiserver.v1.DiscardGrokBotDraftRequest", () => [{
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
  ziy = S.makeMessageType("aiserver.v1.DiscardGrokBotDraftResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Kiy = S.makeMessageType("aiserver.v1.ReactToGrokBotMessageRequest", () => [{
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
  Yiy = S.makeMessageType("aiserver.v1.ReactToGrokBotMessageResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Xiy = S.makeMessageType("aiserver.v1.VoteGrokBotFeedbackRequest", () => [{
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
    T: S.getEnumType(IXb)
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
  Ziy = S.makeMessageType("aiserver.v1.VoteGrokBotFeedbackResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "message",
    T: Dne,
    opt: !0
  }]),
  Qiy = S.makeMessageType("aiserver.v1.SendGrokBotAgentMessageRequest", () => [{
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
  Jiy = S.makeMessageType("aiserver.v1.SendGrokBotAgentMessageResponse", () => [{
    no: 1,
    name: "delivery",
    kind: "enum",
    T: S.getEnumType(xXb)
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
  ery = S.makeMessageType("aiserver.v1.ResolveGrokBotAutoReviewApprovalRequest", () => [{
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
    T: S.getEnumType(AXb)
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
    T: nry,
    opt: !0
  }]),
  nry = S.makeMessageType("aiserver.v1.MeetingJoinAnswer", () => [{
    no: 1,
    name: "accepted_consent",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "remember",
    kind: "enum",
    T: S.getEnumType(iry)
  }, {
    no: 3,
    name: "internal_meeting",
    kind: "scalar",
    T: 8
  }]),
  iry = S.makeEnum("aiserver.v1.MeetingJoinAnswer.Remember", [{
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
  rry = S.makeMessageType("aiserver.v1.ResolveGrokBotAutoReviewApprovalResponse", () => [{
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
  sry = S.makeMessageType("aiserver.v1.ResolveGrokBotLocalToolPermissionRequest", () => [{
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
    T: S.getEnumType(RXb)
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ory = S.makeMessageType("aiserver.v1.ResolveGrokBotLocalToolPermissionResponse", () => [{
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
    T: Dne,
    opt: !0
  }]),
  ary = S.makeMessageType("aiserver.v1.ResolveGrokBotConnectorGrantRequest", () => [{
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
    T: S.getEnumType(MXb)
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
  cry = S.makeMessageType("aiserver.v1.ResolveGrokBotConnectorGrantResponse", () => [{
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
    T: Dne,
    opt: !0
  }]),
  lry = S.makeMessageType("aiserver.v1.ClearGrokBotConnectorAlwaysAllowRequest", []),
  ury = S.makeMessageType("aiserver.v1.ClearGrokBotConnectorAlwaysAllowResponse", () => [{
    no: 1,
    name: "cleared_count",
    kind: "scalar",
    T: 13
  }]),
  dry = S.makeMessageType("aiserver.v1.RaiseGrokBotVirtualCardRequest", () => [{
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
  hry = S.makeMessageType("aiserver.v1.RaiseGrokBotVirtualCardResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(DXb)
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
  pry = S.makeMessageType("aiserver.v1.ResolveGrokBotVirtualCardApprovalRequest", () => [{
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
    T: S.getEnumType(PXb)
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
    T: mry,
    opt: !0
  }]),
  mry = S.makeMessageType("aiserver.v1.SpendApprovalAttestation", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }]),
  gry = S.makeMessageType("aiserver.v1.ResolveGrokBotVirtualCardApprovalResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(LXb)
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
    T: Dne,
    opt: !0
  }, {
    no: 6,
    name: "enrolled_credential_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  fry = S.makeMessageType("aiserver.v1.ListGrokBotStripeLinkPaymentMethodsRequest", []),
  vry = S.makeMessageType("aiserver.v1.GrokBotStripeLinkPaymentMethod", () => [{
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
    T: S.getEnumType(NXb)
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
  _ry = S.makeMessageType("aiserver.v1.ListGrokBotStripeLinkPaymentMethodsResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(OXb)
  }, {
    no: 2,
    name: "payment_methods",
    kind: "message",
    T: vry,
    repeated: !0
  }, {
    no: 3,
    name: "unavailable_count",
    kind: "scalar",
    T: 13
  }]),
  bry = S.makeMessageType("aiserver.v1.StartPasskeyEnrollmentRequest", []),
  yry = S.makeMessageType("aiserver.v1.StartPasskeyEnrollmentResponse", []),
  Sry = S.makeMessageType("aiserver.v1.VerifyPasskeyEnrollmentCodeRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }]),
  kry = S.makeMessageType("aiserver.v1.VerifyPasskeyEnrollmentCodeResponse", () => [{
    no: 1,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9
  }]),
  wry = S.makeMessageType("aiserver.v1.BeginPasskeyRegistrationRequest", () => [{
    no: 1,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9
  }]),
  Cry = S.makeMessageType("aiserver.v1.BeginPasskeyRegistrationResponse", () => [{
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
  Try = S.makeMessageType("aiserver.v1.FinishPasskeyRegistrationRequest", () => [{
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
  Ery = S.makeMessageType("aiserver.v1.FinishPasskeyRegistrationResponse", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  Iry = S.makeMessageType("aiserver.v1.GetPasskeyCeremonyRequest", () => [{
    no: 1,
    name: "ceremony_token",
    kind: "scalar",
    T: 9
  }]),
  xry = S.makeMessageType("aiserver.v1.SpendSummary", () => [{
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
  Ary = S.makeMessageType("aiserver.v1.GetPasskeyCeremonyResponse", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(FXb)
  }, {
    no: 2,
    name: "options_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "spend",
    kind: "message",
    T: xry,
    opt: !0
  }]),
  Rry = S.makeMessageType("aiserver.v1.GetPasskeyCeremonyStatusRequest", () => [{
    no: 1,
    name: "ceremony_id",
    kind: "scalar",
    T: 9
  }]),
  Mry = S.makeMessageType("aiserver.v1.GetPasskeyCeremonyStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(BXb)
  }]),
  Dry = S.makeMessageType("aiserver.v1.ListPasskeysRequest", []),
  Pry = S.makeMessageType("aiserver.v1.Passkey", () => [{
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
  Lry = S.makeMessageType("aiserver.v1.ListPasskeysResponse", () => [{
    no: 1,
    name: "passkeys",
    kind: "message",
    T: Pry,
    repeated: !0
  }]),
  Nry = S.makeMessageType("aiserver.v1.RevokePasskeyRequest", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  Ory = S.makeMessageType("aiserver.v1.RevokePasskeyResponse", []),
  Fry = S.makeMessageType("aiserver.v1.BeginGrokBotSpendApprovalRequest", () => [{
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
    T: S.getEnumType(UXb)
  }, {
    no: 5,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Bry = S.makeMessageType("aiserver.v1.BeginGrokBotSpendApprovalResponse", () => [{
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
  Ury = S.makeMessageType("aiserver.v1.FinishGrokBotSpendApprovalAssertionRequest", () => [{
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
    T: $ry,
    opt: !0
  }]),
  $ry = S.makeMessageType("aiserver.v1.SpendApprovalRegistration", () => [{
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
  Hry = S.makeMessageType("aiserver.v1.FinishGrokBotSpendApprovalAssertionResponse", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  L8p = S.makeMessageType("aiserver.v1.GrokBotUserComputerRequestFrame", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "exec",
    kind: "message",
    T: jry,
    oneof: "frame"
  }, {
    no: 3,
    name: "upload",
    kind: "message",
    T: Vry,
    oneof: "frame"
  }, {
    no: 4,
    name: "download",
    kind: "message",
    T: qry,
    oneof: "frame"
  }, {
    no: 5,
    name: "retire_approval",
    kind: "message",
    T: zry,
    oneof: "frame"
  }, {
    no: 6,
    name: "cancel",
    kind: "message",
    T: Kry,
    oneof: "frame"
  }, {
    no: 7,
    name: "messages_op",
    kind: "message",
    T: Yry,
    oneof: "frame"
  }, {
    no: 9,
    name: "local_tool",
    kind: "message",
    T: Gry,
    oneof: "frame"
  }, {
    no: 12,
    name: "discover_ai_tool",
    kind: "message",
    T: Wry,
    oneof: "frame"
  }]),
  Wry = S.makeMessageType("aiserver.v1.GrokBotUserComputerDiscoverAiTool", () => [{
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
  Gry = S.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolCall", () => [{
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
  jry = S.makeMessageType("aiserver.v1.GrokBotUserComputerExec", () => [{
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
  Vry = S.makeMessageType("aiserver.v1.GrokBotUserComputerUpload", () => [{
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
  qry = S.makeMessageType("aiserver.v1.GrokBotUserComputerDownload", () => [{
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
  zry = S.makeMessageType("aiserver.v1.GrokBotUserComputerRetireApproval", () => [{
    no: 1,
    name: "approval_id",
    kind: "scalar",
    T: 9
  }]),
  Kry = S.makeMessageType("aiserver.v1.GrokBotUserComputerCancel", []),
  Yry = S.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesOp", () => [{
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
  N8p = S.makeMessageType("aiserver.v1.GrokBotUserComputerResponseFrame", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client",
    kind: "message",
    T: Xry,
    oneof: "frame"
  }, {
    no: 3,
    name: "control",
    kind: "message",
    T: Zry,
    oneof: "frame"
  }, {
    no: 4,
    name: "file",
    kind: "message",
    T: Qry,
    oneof: "frame"
  }, {
    no: 5,
    name: "file_error",
    kind: "message",
    T: Jry,
    oneof: "frame"
  }, {
    no: 6,
    name: "messages_result",
    kind: "message",
    T: esy,
    oneof: "frame"
  }, {
    no: 7,
    name: "messages_error",
    kind: "message",
    T: tsy,
    oneof: "frame"
  }, {
    no: 8,
    name: "messages_consent_result",
    kind: "message",
    T: osy,
    oneof: "frame"
  }, {
    no: 9,
    name: "messages_accepted",
    kind: "message",
    T: nsy,
    oneof: "frame"
  }, {
    no: 10,
    name: "local_tool_accepted",
    kind: "message",
    T: isy,
    oneof: "frame"
  }, {
    no: 11,
    name: "local_tool_result",
    kind: "message",
    T: ssy,
    oneof: "frame"
  }, {
    no: 12,
    name: "local_tool_permission_pending",
    kind: "message",
    T: rsy,
    oneof: "frame"
  }]),
  Xry = S.makeMessageType("aiserver.v1.GrokBotUserComputerClientMessage", () => [{
    no: 1,
    name: "message_json",
    kind: "scalar",
    T: 9
  }]),
  Zry = S.makeMessageType("aiserver.v1.GrokBotUserComputerControlMessage", () => [{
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
  Qry = S.makeMessageType("aiserver.v1.GrokBotUserComputerFile", () => [{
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
  Jry = S.makeMessageType("aiserver.v1.GrokBotUserComputerFileError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  esy = S.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesResult", () => [{
    no: 1,
    name: "result_json",
    kind: "scalar",
    T: 9
  }]),
  tsy = S.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  nsy = S.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesAccepted", []),
  isy = S.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolAccepted", []),
  rsy = S.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolPermissionPending", []),
  ssy = S.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolResult", () => [{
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
  osy = S.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesConsentResult", () => [{
    no: 1,
    name: "verdict",
    kind: "enum",
    T: S.getEnumType($Xb)
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  asy = S.makeMessageType("aiserver.v1.GrokBotUserComputerCapabilities", () => [{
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
    T: csy,
    repeated: !0
  }]),
  csy = S.makeMessageType("aiserver.v1.GrokBotUserComputerLocalTool", () => [{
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
  O8p = S.makeMessageType("aiserver.v1.GrokBotUserComputerHello", () => [{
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
    T: asy
  }, {
    no: 9,
    name: "kind",
    kind: "scalar",
    T: 9
  }]),
  lsy = S.makeMessageType("aiserver.v1.GrokBotUserComputerPresence", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hello",
    kind: "message",
    T: O8p
  }, {
    no: 3,
    name: "last_seen_at_ms",
    kind: "scalar",
    T: 3
  }]),
  usy = S.makeMessageType("aiserver.v1.IssueGrokBotUserComputerCredentialRequest", () => [{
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
  dsy = S.makeMessageType("aiserver.v1.IssueGrokBotUserComputerCredentialResponse", () => [{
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
  hsy = S.makeMessageType("aiserver.v1.WatchGrokBotUserComputerRequestsRequest", () => [{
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
    T: O8p
  }]),
  psy = S.makeMessageType("aiserver.v1.WatchGrokBotUserComputerRequestsEvent", () => [{
    no: 1,
    name: "connected",
    kind: "message",
    T: msy,
    oneof: "event"
  }, {
    no: 2,
    name: "notify",
    kind: "message",
    T: gsy,
    oneof: "event"
  }, {
    no: 3,
    name: "heartbeat",
    kind: "message",
    T: fsy,
    oneof: "event"
  }]),
  msy = S.makeMessageType("aiserver.v1.WatchGrokBotUserComputerConnected", () => [{
    no: 1,
    name: "pending_request_count",
    kind: "scalar",
    T: 13
  }]),
  gsy = S.makeMessageType("aiserver.v1.WatchGrokBotUserComputerNotify", []),
  fsy = S.makeMessageType("aiserver.v1.WatchGrokBotUserComputerHeartbeat", () => [{
    no: 1,
    name: "pending_request_count",
    kind: "scalar",
    T: 13
  }]),
  vsy = S.makeMessageType("aiserver.v1.PollGrokBotUserComputerRequestsRequest", () => [{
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
  _sy = S.makeMessageType("aiserver.v1.GrokBotUserComputerQueuedRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "frame",
    kind: "message",
    T: L8p
  }, {
    no: 3,
    name: "enqueued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  bsy = S.makeMessageType("aiserver.v1.PollGrokBotUserComputerRequestsResponse", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: _sy,
    repeated: !0
  }]),
  ysy = S.makeMessageType("aiserver.v1.SubmitGrokBotUserComputerResponsesRequest", () => [{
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
    T: N8p,
    repeated: !0
  }]),
  Ssy = S.makeMessageType("aiserver.v1.SubmitGrokBotUserComputerResponsesResponse", () => [{
    no: 1,
    name: "accepted_count",
    kind: "scalar",
    T: 13
  }]),
  ksy = S.makeMessageType("aiserver.v1.ListGrokBotUserComputersRequest", []),
  wsy = S.makeMessageType("aiserver.v1.ListGrokBotUserComputersResponse", () => [{
    no: 1,
    name: "computers",
    kind: "message",
    T: lsy,
    repeated: !0
  }]),
  Csy = S.makeMessageType("aiserver.v1.PullGrokBotMeetingsRequest", () => [{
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
  Tsy = S.makeMessageType("aiserver.v1.PullGrokBotMeetingsResponse", () => [{
    no: 1,
    name: "reply_json",
    kind: "scalar",
    T: 9
  }]),
  Esy = S.makeMessageType("aiserver.v1.ReportGrokBotMeetingsRequest", () => [{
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
  Isy = S.makeMessageType("aiserver.v1.ReportGrokBotMeetingsResponse", []),
  xsy = S.makeMessageType("aiserver.v1.ListGrokBotServerMeetingsRequest", () => [{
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
  QJo = S.makeMessageType("aiserver.v1.GrokBotServerMeeting", () => [{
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
    T: Asy,
    opt: !0
  }, {
    no: 10,
    name: "calendar_linked",
    kind: "scalar",
    T: 8
  }]),
  Asy = S.makeMessageType("aiserver.v1.GrokBotMeetingRepeat", () => [{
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
    T: Rsy,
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
  Rsy = S.makeMessageType("aiserver.v1.GrokBotMeetingWeekdayOfMonth", () => [{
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
  Msy = S.makeMessageType("aiserver.v1.ListGrokBotServerMeetingsResponse", () => [{
    no: 1,
    name: "meetings",
    kind: "message",
    T: QJo,
    repeated: !0
  }]),
  Dsy = S.makeMessageType("aiserver.v1.LeaveGrokBotServerMeetingRequest", () => [{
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
  Psy = S.makeMessageType("aiserver.v1.LeaveGrokBotServerMeetingResponse", []),
  Lsy = S.makeMessageType("aiserver.v1.GetGrokBotMeetingRecordRequest", () => [{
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
  Nsy = S.makeMessageType("aiserver.v1.GrokBotMeetingTranscriptLine", () => [{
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
  Osy = S.makeMessageType("aiserver.v1.GetGrokBotMeetingRecordResponse", () => [{
    no: 1,
    name: "meeting",
    kind: "message",
    T: QJo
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
    T: Nsy,
    repeated: !0
  }, {
    no: 11,
    name: "transcript_total",
    kind: "scalar",
    T: 5
  }]),
  Fsy = S.makeMessageType("aiserver.v1.OpenGrokBotUserComputerRequestRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "frame",
    kind: "message",
    T: L8p
  }, {
    no: 3,
    name: "idempotency_key",
    kind: "scalar",
    T: 9
  }]),
  Bsy = S.makeMessageType("aiserver.v1.CancelGrokBotUserComputerRequestRequest", () => [{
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
  Usy = S.makeMessageType("aiserver.v1.CancelGrokBotUserComputerRequestResponse", []),
  $sy = S.makeMessageType("aiserver.v1.EndGrokBotBoxHandoffRequest", () => [{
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
    T: S.getEnumType(HXb)
  }]),
  Hsy = S.makeMessageType("aiserver.v1.EndGrokBotBoxHandoffResponse", () => [{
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
  Wsy = S.makeMessageType("aiserver.v1.GrokBotRoomMemberTurnRoom", () => [{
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
  Gsy = S.makeMessageType("aiserver.v1.GrokBotRoomMemberTurnPeer", () => [{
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
  }])