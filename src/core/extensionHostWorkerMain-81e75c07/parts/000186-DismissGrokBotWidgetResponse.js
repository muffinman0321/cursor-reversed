DismissGrokBotWidgetResponse = proto3.makeMessageType("aiserver.v1.DismissGrokBotWidgetResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  SubmitGrokBotUserFormRequest = proto3.makeMessageType("aiserver.v1.SubmitGrokBotUserFormRequest", () => [{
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
    T: proto3.getEnumType(GrokBotUserFormClientPlatform)
  }, {
    no: 6,
    name: "save_to_vault",
    kind: "scalar",
    T: 8
  }]),
  SubmitGrokBotUserFormResponse = proto3.makeMessageType("aiserver.v1.SubmitGrokBotUserFormResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  DismissGrokBotUserFormRequest = proto3.makeMessageType("aiserver.v1.DismissGrokBotUserFormRequest", () => [{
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
    T: proto3.getEnumType(GrokBotUserFormDismissMode)
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "platform",
    kind: "enum",
    T: proto3.getEnumType(GrokBotUserFormClientPlatform)
  }]),
  DismissGrokBotUserFormResponse = proto3.makeMessageType("aiserver.v1.DismissGrokBotUserFormResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  GrokBotEmailDraft = proto3.makeMessageType("aiserver.v1.GrokBotEmailDraft", () => [{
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
  GrokBotSlackDraft = proto3.makeMessageType("aiserver.v1.GrokBotSlackDraft", () => [{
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
  GrokBotMeetingChatDraft = proto3.makeMessageType("aiserver.v1.GrokBotMeetingChatDraft", () => [{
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
  SendGrokBotDraftRequest = proto3.makeMessageType("aiserver.v1.SendGrokBotDraftRequest", () => [{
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
    T: GrokBotEmailDraft,
    oneof: "draft"
  }, {
    no: 5,
    name: "slack",
    kind: "message",
    T: GrokBotSlackDraft,
    oneof: "draft"
  }, {
    no: 7,
    name: "meeting_chat",
    kind: "message",
    T: GrokBotMeetingChatDraft,
    oneof: "draft"
  }, {
    no: 6,
    name: "shown_signature_html",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SendGrokBotDraftResponse = proto3.makeMessageType("aiserver.v1.SendGrokBotDraftResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  DiscardGrokBotDraftRequest = proto3.makeMessageType("aiserver.v1.DiscardGrokBotDraftRequest", () => [{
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
  DiscardGrokBotDraftResponse = proto3.makeMessageType("aiserver.v1.DiscardGrokBotDraftResponse", () => [{
    no: 1,
    name: "accepted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  ReactToGrokBotMessageRequest = proto3.makeMessageType("aiserver.v1.ReactToGrokBotMessageRequest", () => [{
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
  ReactToGrokBotMessageResponse = proto3.makeMessageType("aiserver.v1.ReactToGrokBotMessageResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  VoteGrokBotFeedbackRequest = proto3.makeMessageType("aiserver.v1.VoteGrokBotFeedbackRequest", () => [{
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
    T: proto3.getEnumType(GrokBotFeedbackAction)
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
  VoteGrokBotFeedbackResponse = proto3.makeMessageType("aiserver.v1.VoteGrokBotFeedbackResponse", () => [{
    no: 1,
    name: "refusal",
    kind: "message",
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  SendGrokBotAgentMessageRequest = proto3.makeMessageType("aiserver.v1.SendGrokBotAgentMessageRequest", () => [{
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
  SendGrokBotAgentMessageResponse = proto3.makeMessageType("aiserver.v1.SendGrokBotAgentMessageResponse", () => [{
    no: 1,
    name: "delivery",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAgentMessageDelivery)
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
  ResolveGrokBotAutoReviewApprovalRequest = proto3.makeMessageType("aiserver.v1.ResolveGrokBotAutoReviewApprovalRequest", () => [{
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
    T: proto3.getEnumType(GrokBotAutoReviewApprovalResolution)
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
    T: MeetingJoinAnswer,
    opt: !0
  }]),
  MeetingJoinAnswer = proto3.makeMessageType("aiserver.v1.MeetingJoinAnswer", () => [{
    no: 1,
    name: "accepted_consent",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "remember",
    kind: "enum",
    T: proto3.getEnumType(MeetingJoinAnswer_Remember)
  }, {
    no: 3,
    name: "internal_meeting",
    kind: "scalar",
    T: 8
  }]),
  MeetingJoinAnswer_Remember = proto3.makeEnum("aiserver.v1.MeetingJoinAnswer.Remember", [{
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
  ResolveGrokBotAutoReviewApprovalResponse = proto3.makeMessageType("aiserver.v1.ResolveGrokBotAutoReviewApprovalResponse", () => [{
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
  ResolveGrokBotLocalToolPermissionRequest = proto3.makeMessageType("aiserver.v1.ResolveGrokBotLocalToolPermissionRequest", () => [{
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
    T: proto3.getEnumType(GrokBotLocalToolPermissionCardResolution)
  }, {
    no: 5,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ResolveGrokBotLocalToolPermissionResponse = proto3.makeMessageType("aiserver.v1.ResolveGrokBotLocalToolPermissionResponse", () => [{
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
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  ResolveGrokBotConnectorGrantRequest = proto3.makeMessageType("aiserver.v1.ResolveGrokBotConnectorGrantRequest", () => [{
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
    T: proto3.getEnumType(GrokBotConnectorGrantResolution)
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
  ResolveGrokBotConnectorGrantResponse = proto3.makeMessageType("aiserver.v1.ResolveGrokBotConnectorGrantResponse", () => [{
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
    T: GrokBotHarnessRefusal,
    opt: !0
  }]),
  ClearGrokBotConnectorAlwaysAllowRequest = proto3.makeMessageType("aiserver.v1.ClearGrokBotConnectorAlwaysAllowRequest", []),
  ClearGrokBotConnectorAlwaysAllowResponse = proto3.makeMessageType("aiserver.v1.ClearGrokBotConnectorAlwaysAllowResponse", () => [{
    no: 1,
    name: "cleared_count",
    kind: "scalar",
    T: 13
  }]),
  RaiseGrokBotVirtualCardRequest = proto3.makeMessageType("aiserver.v1.RaiseGrokBotVirtualCardRequest", () => [{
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
  RaiseGrokBotVirtualCardResponse = proto3.makeMessageType("aiserver.v1.RaiseGrokBotVirtualCardResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(GrokBotVirtualCardRaiseOutcome)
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
  ResolveGrokBotVirtualCardApprovalRequest = proto3.makeMessageType("aiserver.v1.ResolveGrokBotVirtualCardApprovalRequest", () => [{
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
    T: proto3.getEnumType(GrokBotVirtualCardResolution)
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
    T: SpendApprovalAttestation,
    opt: !0
  }]),
  SpendApprovalAttestation = proto3.makeMessageType("aiserver.v1.SpendApprovalAttestation", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }]),
  ResolveGrokBotVirtualCardApprovalResponse = proto3.makeMessageType("aiserver.v1.ResolveGrokBotVirtualCardApprovalResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(GrokBotVirtualCardOutcome)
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
    T: GrokBotHarnessRefusal,
    opt: !0
  }, {
    no: 6,
    name: "enrolled_credential_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ListGrokBotStripeLinkPaymentMethodsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotStripeLinkPaymentMethodsRequest", []),
  GrokBotStripeLinkPaymentMethod = proto3.makeMessageType("aiserver.v1.GrokBotStripeLinkPaymentMethod", () => [{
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
    T: proto3.getEnumType(GrokBotStripeLinkPaymentMethodKind)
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
  ListGrokBotStripeLinkPaymentMethodsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotStripeLinkPaymentMethodsResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(GrokBotStripeLinkPaymentMethodsOutcome)
  }, {
    no: 2,
    name: "payment_methods",
    kind: "message",
    T: GrokBotStripeLinkPaymentMethod,
    repeated: !0
  }, {
    no: 3,
    name: "unavailable_count",
    kind: "scalar",
    T: 13
  }]),
  StartPasskeyEnrollmentRequest = proto3.makeMessageType("aiserver.v1.StartPasskeyEnrollmentRequest", []),
  StartPasskeyEnrollmentResponse = proto3.makeMessageType("aiserver.v1.StartPasskeyEnrollmentResponse", []),
  VerifyPasskeyEnrollmentCodeRequest = proto3.makeMessageType("aiserver.v1.VerifyPasskeyEnrollmentCodeRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }]),
  VerifyPasskeyEnrollmentCodeResponse = proto3.makeMessageType("aiserver.v1.VerifyPasskeyEnrollmentCodeResponse", () => [{
    no: 1,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9
  }]),
  BeginPasskeyRegistrationRequest = proto3.makeMessageType("aiserver.v1.BeginPasskeyRegistrationRequest", () => [{
    no: 1,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9
  }]),
  BeginPasskeyRegistrationResponse = proto3.makeMessageType("aiserver.v1.BeginPasskeyRegistrationResponse", () => [{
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
  FinishPasskeyRegistrationRequest = proto3.makeMessageType("aiserver.v1.FinishPasskeyRegistrationRequest", () => [{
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
  FinishPasskeyRegistrationResponse = proto3.makeMessageType("aiserver.v1.FinishPasskeyRegistrationResponse", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  GetPasskeyCeremonyRequest = proto3.makeMessageType("aiserver.v1.GetPasskeyCeremonyRequest", () => [{
    no: 1,
    name: "ceremony_token",
    kind: "scalar",
    T: 9
  }]),
  SpendSummary = proto3.makeMessageType("aiserver.v1.SpendSummary", () => [{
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
  GetPasskeyCeremonyResponse = proto3.makeMessageType("aiserver.v1.GetPasskeyCeremonyResponse", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(PasskeyCeremonyKind)
  }, {
    no: 2,
    name: "options_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "spend",
    kind: "message",
    T: SpendSummary,
    opt: !0
  }]),
  GetPasskeyCeremonyStatusRequest = proto3.makeMessageType("aiserver.v1.GetPasskeyCeremonyStatusRequest", () => [{
    no: 1,
    name: "ceremony_id",
    kind: "scalar",
    T: 9
  }]),
  GetPasskeyCeremonyStatusResponse = proto3.makeMessageType("aiserver.v1.GetPasskeyCeremonyStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(PasskeyCeremonyStatus)
  }]),
  ListPasskeysRequest = proto3.makeMessageType("aiserver.v1.ListPasskeysRequest", []),
  Passkey = proto3.makeMessageType("aiserver.v1.Passkey", () => [{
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
  ListPasskeysResponse = proto3.makeMessageType("aiserver.v1.ListPasskeysResponse", () => [{
    no: 1,
    name: "passkeys",
    kind: "message",
    T: Passkey,
    repeated: !0
  }]),
  RevokePasskeyRequest = proto3.makeMessageType("aiserver.v1.RevokePasskeyRequest", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  RevokePasskeyResponse = proto3.makeMessageType("aiserver.v1.RevokePasskeyResponse", []),
  BeginGrokBotSpendApprovalRequest = proto3.makeMessageType("aiserver.v1.BeginGrokBotSpendApprovalRequest", () => [{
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
    T: proto3.getEnumType(SpendApprovalCeremonyMode)
  }, {
    no: 5,
    name: "enrollment_ticket",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BeginGrokBotSpendApprovalResponse = proto3.makeMessageType("aiserver.v1.BeginGrokBotSpendApprovalResponse", () => [{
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
  FinishGrokBotSpendApprovalAssertionRequest = proto3.makeMessageType("aiserver.v1.FinishGrokBotSpendApprovalAssertionRequest", () => [{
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
    T: SpendApprovalRegistration,
    opt: !0
  }]),
  SpendApprovalRegistration = proto3.makeMessageType("aiserver.v1.SpendApprovalRegistration", () => [{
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
  FinishGrokBotSpendApprovalAssertionResponse = proto3.makeMessageType("aiserver.v1.FinishGrokBotSpendApprovalAssertionResponse", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotUserComputerRequestFrame = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerRequestFrame", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "exec",
    kind: "message",
    T: GrokBotUserComputerExec,
    oneof: "frame"
  }, {
    no: 3,
    name: "upload",
    kind: "message",
    T: GrokBotUserComputerUpload,
    oneof: "frame"
  }, {
    no: 4,
    name: "download",
    kind: "message",
    T: GrokBotUserComputerDownload,
    oneof: "frame"
  }, {
    no: 5,
    name: "retire_approval",
    kind: "message",
    T: GrokBotUserComputerRetireApproval,
    oneof: "frame"
  }, {
    no: 6,
    name: "cancel",
    kind: "message",
    T: GrokBotUserComputerCancel,
    oneof: "frame"
  }, {
    no: 7,
    name: "messages_op",
    kind: "message",
    T: GrokBotUserComputerMessagesOp,
    oneof: "frame"
  }, {
    no: 9,
    name: "local_tool",
    kind: "message",
    T: GrokBotUserComputerLocalToolCall,
    oneof: "frame"
  }, {
    no: 12,
    name: "discover_ai_tool",
    kind: "message",
    T: GrokBotUserComputerDiscoverAiTool,
    oneof: "frame"
  }]),
  GrokBotUserComputerDiscoverAiTool = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerDiscoverAiTool", () => [{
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
  GrokBotUserComputerLocalToolCall = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolCall", () => [{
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
  GrokBotUserComputerExec = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerExec", () => [{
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
  GrokBotUserComputerUpload = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerUpload", () => [{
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
  GrokBotUserComputerDownload = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerDownload", () => [{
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
  GrokBotUserComputerRetireApproval = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerRetireApproval", () => [{
    no: 1,
    name: "approval_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotUserComputerCancel = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerCancel", []),
  GrokBotUserComputerMessagesOp = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesOp", () => [{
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
  GrokBotUserComputerResponseFrame = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerResponseFrame", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client",
    kind: "message",
    T: GrokBotUserComputerClientMessage,
    oneof: "frame"
  }, {
    no: 3,
    name: "control",
    kind: "message",
    T: GrokBotUserComputerControlMessage,
    oneof: "frame"
  }, {
    no: 4,
    name: "file",
    kind: "message",
    T: GrokBotUserComputerFile,
    oneof: "frame"
  }, {
    no: 5,
    name: "file_error",
    kind: "message",
    T: GrokBotUserComputerFileError,
    oneof: "frame"
  }, {
    no: 6,
    name: "messages_result",
    kind: "message",
    T: GrokBotUserComputerMessagesResult,
    oneof: "frame"
  }, {
    no: 7,
    name: "messages_error",
    kind: "message",
    T: GrokBotUserComputerMessagesError,
    oneof: "frame"
  }, {
    no: 8,
    name: "messages_consent_result",
    kind: "message",
    T: GrokBotUserComputerMessagesConsentResult,
    oneof: "frame"
  }, {
    no: 9,
    name: "messages_accepted",
    kind: "message",
    T: GrokBotUserComputerMessagesAccepted,
    oneof: "frame"
  }, {
    no: 10,
    name: "local_tool_accepted",
    kind: "message",
    T: GrokBotUserComputerLocalToolAccepted,
    oneof: "frame"
  }, {
    no: 11,
    name: "local_tool_result",
    kind: "message",
    T: GrokBotUserComputerLocalToolResult,
    oneof: "frame"
  }, {
    no: 12,
    name: "local_tool_permission_pending",
    kind: "message",
    T: GrokBotUserComputerLocalToolPermissionPending,
    oneof: "frame"
  }]),
  GrokBotUserComputerClientMessage = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerClientMessage", () => [{
    no: 1,
    name: "message_json",
    kind: "scalar",
    T: 9
  }]),
  GrokBotUserComputerControlMessage = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerControlMessage", () => [{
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
  GrokBotUserComputerFile = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerFile", () => [{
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
  GrokBotUserComputerFileError = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerFileError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GrokBotUserComputerMessagesResult = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesResult", () => [{
    no: 1,
    name: "result_json",
    kind: "scalar",
    T: 9
  }]),
  GrokBotUserComputerMessagesError = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GrokBotUserComputerMessagesAccepted = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesAccepted", []),
  GrokBotUserComputerLocalToolAccepted = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolAccepted", []),
  GrokBotUserComputerLocalToolPermissionPending = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolPermissionPending", []),
  GrokBotUserComputerLocalToolResult = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerLocalToolResult", () => [{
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
  GrokBotUserComputerMessagesConsentResult = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerMessagesConsentResult", () => [{
    no: 1,
    name: "verdict",
    kind: "enum",
    T: proto3.getEnumType(GrokBotUserComputerMessagesConsentVerdict)
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotUserComputerCapabilities = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerCapabilities", () => [{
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
    T: GrokBotUserComputerLocalTool,
    repeated: !0
  }]),
  GrokBotUserComputerLocalTool = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerLocalTool", () => [{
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
  GrokBotUserComputerHello = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerHello", () => [{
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
    T: GrokBotUserComputerCapabilities
  }, {
    no: 9,
    name: "kind",
    kind: "scalar",
    T: 9
  }]),
  GrokBotUserComputerPresence = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerPresence", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hello",
    kind: "message",
    T: GrokBotUserComputerHello
  }, {
    no: 3,
    name: "last_seen_at_ms",
    kind: "scalar",
    T: 3
  }]),
  IssueGrokBotUserComputerCredentialRequest = proto3.makeMessageType("aiserver.v1.IssueGrokBotUserComputerCredentialRequest", () => [{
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
  IssueGrokBotUserComputerCredentialResponse = proto3.makeMessageType("aiserver.v1.IssueGrokBotUserComputerCredentialResponse", () => [{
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
  WatchGrokBotUserComputerRequestsRequest = proto3.makeMessageType("aiserver.v1.WatchGrokBotUserComputerRequestsRequest", () => [{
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
    T: GrokBotUserComputerHello
  }]),
  WatchGrokBotUserComputerRequestsEvent = proto3.makeMessageType("aiserver.v1.WatchGrokBotUserComputerRequestsEvent", () => [{
    no: 1,
    name: "connected",
    kind: "message",
    T: WatchGrokBotUserComputerConnected,
    oneof: "event"
  }, {
    no: 2,
    name: "notify",
    kind: "message",
    T: WatchGrokBotUserComputerNotify,
    oneof: "event"
  }, {
    no: 3,
    name: "heartbeat",
    kind: "message",
    T: WatchGrokBotUserComputerHeartbeat,
    oneof: "event"
  }]),
  WatchGrokBotUserComputerConnected = proto3.makeMessageType("aiserver.v1.WatchGrokBotUserComputerConnected", () => [{
    no: 1,
    name: "pending_request_count",
    kind: "scalar",
    T: 13
  }]),
  WatchGrokBotUserComputerNotify = proto3.makeMessageType("aiserver.v1.WatchGrokBotUserComputerNotify", []),
  WatchGrokBotUserComputerHeartbeat = proto3.makeMessageType("aiserver.v1.WatchGrokBotUserComputerHeartbeat", () => [{
    no: 1,
    name: "pending_request_count",
    kind: "scalar",
    T: 13
  }]),
  PollGrokBotUserComputerRequestsRequest = proto3.makeMessageType("aiserver.v1.PollGrokBotUserComputerRequestsRequest", () => [{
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
  GrokBotUserComputerQueuedRequest = proto3.makeMessageType("aiserver.v1.GrokBotUserComputerQueuedRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "frame",
    kind: "message",
    T: GrokBotUserComputerRequestFrame
  }, {
    no: 3,
    name: "enqueued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  PollGrokBotUserComputerRequestsResponse = proto3.makeMessageType("aiserver.v1.PollGrokBotUserComputerRequestsResponse", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: GrokBotUserComputerQueuedRequest,
    repeated: !0
  }]),
  SubmitGrokBotUserComputerResponsesRequest = proto3.makeMessageType("aiserver.v1.SubmitGrokBotUserComputerResponsesRequest", () => [{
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
    T: GrokBotUserComputerResponseFrame,
    repeated: !0
  }]),
  SubmitGrokBotUserComputerResponsesResponse = proto3.makeMessageType("aiserver.v1.SubmitGrokBotUserComputerResponsesResponse", () => [{
    no: 1,
    name: "accepted_count",
    kind: "scalar",
    T: 13
  }]),
  ListGrokBotUserComputersRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotUserComputersRequest", []),
  ListGrokBotUserComputersResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotUserComputersResponse", () => [{
    no: 1,
    name: "computers",
    kind: "message",
    T: GrokBotUserComputerPresence,
    repeated: !0
  }]),
  PullGrokBotMeetingsRequest = proto3.makeMessageType("aiserver.v1.PullGrokBotMeetingsRequest", () => [{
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
  PullGrokBotMeetingsResponse = proto3.makeMessageType("aiserver.v1.PullGrokBotMeetingsResponse", () => [{
    no: 1,
    name: "reply_json",
    kind: "scalar",
    T: 9
  }]),
  ReportGrokBotMeetingsRequest = proto3.makeMessageType("aiserver.v1.ReportGrokBotMeetingsRequest", () => [{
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
  ReportGrokBotMeetingsResponse = proto3.makeMessageType("aiserver.v1.ReportGrokBotMeetingsResponse", []),
  ListGrokBotServerMeetingsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotServerMeetingsRequest", () => [{
    no: 1,
    name: "since_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }])