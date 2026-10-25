UJo = S.makeEnum("aiserver.v1.GrokBotChangelogStatus", [{
    no: 0,
    name: "GROK_BOT_CHANGELOG_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CHANGELOG_STATUS_DRAFT",
    localName: "DRAFT"
  }, {
    no: 2,
    name: "GROK_BOT_CHANGELOG_STATUS_PUBLISHED",
    localName: "PUBLISHED"
  }, {
    no: 3,
    name: "GROK_BOT_CHANGELOG_STATUS_PAUSED",
    localName: "PAUSED"
  }, {
    no: 4,
    name: "GROK_BOT_CHANGELOG_STATUS_ARCHIVED",
    localName: "ARCHIVED"
  }]),
  $Jo = S.makeEnum("aiserver.v1.GrokBotChangelogDeliveryWindow", [{
    no: 0,
    name: "GROK_BOT_CHANGELOG_DELIVERY_WINDOW_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CHANGELOG_DELIVERY_WINDOW_NEXT_WORKING_WINDOW",
    localName: "NEXT_WORKING_WINDOW"
  }, {
    no: 2,
    name: "GROK_BOT_CHANGELOG_DELIVERY_WINDOW_MORNING",
    localName: "MORNING"
  }]),
  NYb = S.makeEnum("aiserver.v1.GrokBotSessionBoxPodState", [{
    no: 0,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_ABSENT",
    localName: "ABSENT"
  }, {
    no: 2,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_REACHABLE",
    localName: "REACHABLE"
  }, {
    no: 3,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_HIBERNATED",
    localName: "HIBERNATED"
  }, {
    no: 4,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_STARTING",
    localName: "STARTING"
  }, {
    no: 5,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  OYb = S.makeEnum("aiserver.v1.GrokBotSessionBoxCredentialState", [{
    no: 0,
    name: "GROK_BOT_SESSION_BOX_CREDENTIAL_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_SESSION_BOX_CREDENTIAL_STATE_ABSENT",
    localName: "ABSENT"
  }, {
    no: 2,
    name: "GROK_BOT_SESSION_BOX_CREDENTIAL_STATE_PRESENT",
    localName: "PRESENT"
  }, {
    no: 3,
    name: "GROK_BOT_SESSION_BOX_CREDENTIAL_STATE_REVOKED",
    localName: "REVOKED"
  }]),
  HJo = S.makeEnum("aiserver.v1.GrokBotMarketplaceListingStatus", [{
    no: 0,
    name: "GROK_BOT_MARKETPLACE_LISTING_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_MARKETPLACE_LISTING_STATUS_PENDING_REVIEW",
    localName: "PENDING_REVIEW"
  }, {
    no: 2,
    name: "GROK_BOT_MARKETPLACE_LISTING_STATUS_LISTED",
    localName: "LISTED"
  }, {
    no: 3,
    name: "GROK_BOT_MARKETPLACE_LISTING_STATUS_DELISTED",
    localName: "DELISTED"
  }]),
  FYb = S.makeEnum("aiserver.v1.GrokBotMarketplaceImageKind", [{
    no: 0,
    name: "GROK_BOT_MARKETPLACE_IMAGE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_MARKETPLACE_IMAGE_KIND_BOT",
    localName: "BOT"
  }, {
    no: 2,
    name: "GROK_BOT_MARKETPLACE_IMAGE_KIND_CREATOR",
    localName: "CREATOR"
  }]),
  BYb = S.makeEnum("aiserver.v1.GrokBotAgentSessionKind", [{
    no: 0,
    name: "GROK_BOT_AGENT_SESSION_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_SESSION_KIND_MAIN",
    localName: "MAIN"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_SESSION_KIND_SLACK_DM",
    localName: "SLACK_DM"
  }, {
    no: 3,
    name: "GROK_BOT_AGENT_SESSION_KIND_SLACK_THREAD",
    localName: "SLACK_THREAD"
  }, {
    no: 4,
    name: "GROK_BOT_AGENT_SESSION_KIND_DM",
    localName: "DM"
  }, {
    no: 5,
    name: "GROK_BOT_AGENT_SESSION_KIND_GROUP",
    localName: "GROUP"
  }, {
    no: 6,
    name: "GROK_BOT_AGENT_SESSION_KIND_TEAMS_DM",
    localName: "TEAMS_DM"
  }, {
    no: 7,
    name: "GROK_BOT_AGENT_SESSION_KIND_TEAMS_THREAD",
    localName: "TEAMS_THREAD"
  }, {
    no: 8,
    name: "GROK_BOT_AGENT_SESSION_KIND_TEAMS_GROUP_CHAT",
    localName: "TEAMS_GROUP_CHAT"
  }]),
  UYb = S.makeEnum("aiserver.v1.GrokBotAttachmentReadOutcome", [{
    no: 0,
    name: "GROK_BOT_ATTACHMENT_READ_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ATTACHMENT_READ_OUTCOME_STORE",
    localName: "STORE"
  }, {
    no: 2,
    name: "GROK_BOT_ATTACHMENT_READ_OUTCOME_NOT_IN_STORE",
    localName: "NOT_IN_STORE"
  }, {
    no: 3,
    name: "GROK_BOT_ATTACHMENT_READ_OUTCOME_NO_STORAGE",
    localName: "NO_STORAGE"
  }]),
  $Yb = S.makeEnum("aiserver.v1.GrokBotAttachmentUploadMode", [{
    no: 0,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_USE_BOX",
    localName: "USE_BOX"
  }, {
    no: 2,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_SINGLE_PUT",
    localName: "SINGLE_PUT"
  }, {
    no: 3,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_MULTIPART",
    localName: "MULTIPART"
  }, {
    no: 4,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_REFUSED",
    localName: "REFUSED"
  }]),
  WJo = S.makeEnum("aiserver.v1.GrokBotAttachmentUploadRefusal", [{
    no: 0,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_TOO_LARGE",
    localName: "TOO_LARGE"
  }, {
    no: 2,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_AGENT_FULL",
    localName: "AGENT_FULL"
  }, {
    no: 3,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_EXPIRED",
    localName: "EXPIRED"
  }, {
    no: 4,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_INCOMPLETE",
    localName: "INCOMPLETE"
  }, {
    no: 5,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_SIZE_MISMATCH",
    localName: "SIZE_MISMATCH"
  }, {
    no: 6,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_NOT_AN_IMAGE",
    localName: "NOT_AN_IMAGE"
  }, {
    no: 7,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_TARGET_CHANGED",
    localName: "TARGET_CHANGED"
  }, {
    no: 8,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_UNSUPPORTED_TYPE",
    localName: "UNSUPPORTED_TYPE"
  }]),
  HYb = S.makeEnum("aiserver.v1.GrokBotTurnFailureCode", [{
    no: 0,
    name: "GROK_BOT_TURN_FAILURE_CODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TURN_FAILURE_CODE_INTERNAL",
    localName: "INTERNAL"
  }, {
    no: 2,
    name: "GROK_BOT_TURN_FAILURE_CODE_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 3,
    name: "GROK_BOT_TURN_FAILURE_CODE_USAGE_LIMIT",
    localName: "USAGE_LIMIT"
  }, {
    no: 4,
    name: "GROK_BOT_TURN_FAILURE_CODE_RATE_LIMIT",
    localName: "RATE_LIMIT"
  }, {
    no: 5,
    name: "GROK_BOT_TURN_FAILURE_CODE_TEAM_POLICY_UNAVAILABLE",
    localName: "TEAM_POLICY_UNAVAILABLE"
  }, {
    no: 6,
    name: "GROK_BOT_TURN_FAILURE_CODE_UNPAID_INVOICE",
    localName: "UNPAID_INVOICE"
  }]),
  WYb = S.makeEnum("aiserver.v1.GrokBotTurnFailureAccount", [{
    no: 0,
    name: "GROK_BOT_TURN_FAILURE_ACCOUNT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TURN_FAILURE_ACCOUNT_OWNER",
    localName: "OWNER"
  }, {
    no: 2,
    name: "GROK_BOT_TURN_FAILURE_ACCOUNT_ACTING_USER",
    localName: "ACTING_USER"
  }]),
  GYb = S.makeEnum("aiserver.v1.GrokBotRosterChangeKind", [{
    no: 0,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_AGENT_CREATED",
    localName: "AGENT_CREATED"
  }, {
    no: 2,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_AGENT_UPDATED",
    localName: "AGENT_UPDATED"
  }, {
    no: 3,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_AGENT_DELETED",
    localName: "AGENT_DELETED"
  }, {
    no: 4,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_AGENT_VISIBILITY_CHANGED",
    localName: "AGENT_VISIBILITY_CHANGED"
  }, {
    no: 5,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_ROOM_MEMBERS_CHANGED",
    localName: "ROOM_MEMBERS_CHANGED"
  }, {
    no: 6,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_SIDEBAR_VISIBILITY_CHANGED",
    localName: "SIDEBAR_VISIBILITY_CHANGED"
  }, {
    no: 7,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_USER_SETTINGS_CHANGED",
    localName: "USER_SETTINGS_CHANGED"
  }]),
  jYb = S.makeEnum("aiserver.v1.GrokBotUserSettingsField", [{
    no: 0,
    name: "GROK_BOT_USER_SETTINGS_FIELD_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_USER_SETTINGS_FIELD_MCP_SERVERS",
    localName: "MCP_SERVERS"
  }, {
    no: 2,
    name: "GROK_BOT_USER_SETTINGS_FIELD_TIME_ZONE",
    localName: "TIME_ZONE"
  }, {
    no: 3,
    name: "GROK_BOT_USER_SETTINGS_FIELD_AUTO_REVIEW",
    localName: "AUTO_REVIEW"
  }, {
    no: 4,
    name: "GROK_BOT_USER_SETTINGS_FIELD_PINNED_AGENTS",
    localName: "PINNED_AGENTS"
  }, {
    no: 5,
    name: "GROK_BOT_USER_SETTINGS_FIELD_SIDEBAR_SECTIONS",
    localName: "SIDEBAR_SECTIONS"
  }, {
    no: 6,
    name: "GROK_BOT_USER_SETTINGS_FIELD_HAS_SEEN_ONBOARDING",
    localName: "HAS_SEEN_ONBOARDING"
  }, {
    no: 7,
    name: "GROK_BOT_USER_SETTINGS_FIELD_MAIN_AGENT",
    localName: "MAIN_AGENT"
  }, {
    no: 8,
    name: "GROK_BOT_USER_SETTINGS_FIELD_X_TOOL_ACCESS",
    localName: "X_TOOL_ACCESS"
  }]),
  VYb = S.makeEnum("aiserver.v1.GrokBotClientPresenceTrigger", [{
    no: 0,
    name: "GROK_BOT_CLIENT_PRESENCE_TRIGGER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CLIENT_PRESENCE_TRIGGER_TYPING",
    localName: "TYPING"
  }]),
  qYb = S.makeEnum("aiserver.v1.GrokBotBoxIntent", [{
    no: 0,
    name: "GROK_BOT_BOX_INTENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_BOX_INTENT_APP_FOREGROUND",
    localName: "APP_FOREGROUND"
  }, {
    no: 2,
    name: "GROK_BOT_BOX_INTENT_APP_BACKGROUND",
    localName: "APP_BACKGROUND"
  }, {
    no: 3,
    name: "GROK_BOT_BOX_INTENT_CHAT_OPEN",
    localName: "CHAT_OPEN"
  }, {
    no: 4,
    name: "GROK_BOT_BOX_INTENT_COMPOSER_FOCUS",
    localName: "COMPOSER_FOCUS"
  }, {
    no: 5,
    name: "GROK_BOT_BOX_INTENT_TYPING",
    localName: "TYPING"
  }, {
    no: 6,
    name: "GROK_BOT_BOX_INTENT_UPLOAD_START",
    localName: "UPLOAD_START"
  }, {
    no: 7,
    name: "GROK_BOT_BOX_INTENT_FILE_OPEN",
    localName: "FILE_OPEN"
  }, {
    no: 8,
    name: "GROK_BOT_BOX_INTENT_COMPUTER_OPEN",
    localName: "COMPUTER_OPEN"
  }]),
  zYb = S.makeEnum("aiserver.v1.GrokBotBoxIntentAction", [{
    no: 0,
    name: "GROK_BOT_BOX_INTENT_ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_BOX_INTENT_ACTION_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "GROK_BOT_BOX_INTENT_ACTION_IN_FLIGHT",
    localName: "IN_FLIGHT"
  }, {
    no: 3,
    name: "GROK_BOT_BOX_INTENT_ACTION_PRETHAW",
    localName: "PRETHAW"
  }, {
    no: 4,
    name: "GROK_BOT_BOX_INTENT_ACTION_REFUSED",
    localName: "REFUSED"
  }]),
  KYb = S.makeEnum("aiserver.v1.GrokBotNotificationPlatform", [{
    no: 0,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_MACOS",
    localName: "MACOS"
  }, {
    no: 2,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_WINDOWS",
    localName: "WINDOWS"
  }, {
    no: 3,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_LINUX",
    localName: "LINUX"
  }, {
    no: 4,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_IOS",
    localName: "IOS"
  }, {
    no: 5,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_ANDROID",
    localName: "ANDROID"
  }]),
  YYb = S.makeEnum("aiserver.v1.GrokBotNotificationOsPermission", [{
    no: 0,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_GRANTED",
    localName: "GRANTED"
  }, {
    no: 2,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_DENIED",
    localName: "DENIED"
  }, {
    no: 3,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_UNDETERMINED",
    localName: "UNDETERMINED"
  }, {
    no: 4,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  a8p = S.makeEnum("aiserver.v1.GrokBotBoxDiskPressureLevel", [{
    no: 0,
    name: "GROK_BOT_BOX_DISK_PRESSURE_LEVEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_BOX_DISK_PRESSURE_LEVEL_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "GROK_BOT_BOX_DISK_PRESSURE_LEVEL_SOFT",
    localName: "SOFT"
  }, {
    no: 3,
    name: "GROK_BOT_BOX_DISK_PRESSURE_LEVEL_HARD",
    localName: "HARD"
  }]),
  XYb = S.makeEnum("aiserver.v1.GrokBotTaskState", [{
    no: 0,
    name: "GROK_BOT_TASK_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TASK_STATE_WORKING",
    localName: "WORKING"
  }, {
    no: 2,
    name: "GROK_BOT_TASK_STATE_NEEDS_INPUT",
    localName: "NEEDS_INPUT"
  }, {
    no: 3,
    name: "GROK_BOT_TASK_STATE_DONE",
    localName: "DONE"
  }]),
  ZYb = S.makeEnum("aiserver.v1.GrokBotTaskListTurnEnd", [{
    no: 0,
    name: "GROK_BOT_TASK_LIST_TURN_END_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TASK_LIST_TURN_END_FINISHED",
    localName: "FINISHED"
  }, {
    no: 2,
    name: "GROK_BOT_TASK_LIST_TURN_END_STOPPED",
    localName: "STOPPED"
  }, {
    no: 3,
    name: "GROK_BOT_TASK_LIST_TURN_END_SUPERSEDED",
    localName: "SUPERSEDED"
  }]),
  c8p = S.makeEnum("aiserver.v1.GrokBotXToolAccess", [{
    no: 0,
    name: "GROK_BOT_X_TOOL_ACCESS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_X_TOOL_ACCESS_OWN",
    localName: "OWN"
  }, {
    no: 2,
    name: "GROK_BOT_X_TOOL_ACCESS_SHARED",
    localName: "SHARED"
  }]),
  QYb = S.makeEnum("aiserver.v1.GrokBotEmailProvider", [{
    no: 0,
    name: "GROK_BOT_EMAIL_PROVIDER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_EMAIL_PROVIDER_GOOGLE",
    localName: "GOOGLE"
  }, {
    no: 2,
    name: "GROK_BOT_EMAIL_PROVIDER_MICROSOFT",
    localName: "MICROSOFT"
  }]),
  EJt = S.makeEnum("aiserver.v1.GrokBotToolPermission", [{
    no: 0,
    name: "GROK_BOT_TOOL_PERMISSION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TOOL_PERMISSION_ALWAYS_ALLOW",
    localName: "ALWAYS_ALLOW"
  }, {
    no: 2,
    name: "GROK_BOT_TOOL_PERMISSION_NEEDS_APPROVAL",
    localName: "NEEDS_APPROVAL"
  }, {
    no: 3,
    name: "GROK_BOT_TOOL_PERMISSION_BLOCKED",
    localName: "BLOCKED"
  }]),
  JYb = S.makeEnum("aiserver.v1.GrokBotAgentKind", [{
    no: 0,
    name: "GROK_BOT_AGENT_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_KIND_AGENT",
    localName: "AGENT"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_KIND_ROOM",
    localName: "ROOM"
  }]),
  eXb = S.makeEnum("aiserver.v1.GrokBotPullRequestChatBlockReason", [{
    no: 0,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_AUTHOR_IS_USER",
    localName: "AUTHOR_IS_USER"
  }, {
    no: 2,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_AUTHOR_IS_APP",
    localName: "AUTHOR_IS_APP"
  }, {
    no: 3,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_AUTHOR_SERVICE_ACCOUNT_NOT_GROK_BOT",
    localName: "AUTHOR_SERVICE_ACCOUNT_NOT_GROK_BOT"
  }, {
    no: 4,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_BOT_NOT_FOUND",
    localName: "BOT_NOT_FOUND"
  }, {
    no: 5,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_BOT_HARNESS_UNSUPPORTED",
    localName: "BOT_HARNESS_UNSUPPORTED"
  }, {
    no: 7,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_OWNER_GATE_OFF",
    localName: "OWNER_GATE_OFF"
  }, {
    no: 8,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_ROOM_UNAVAILABLE",
    localName: "ROOM_UNAVAILABLE"
  }, {
    no: 9,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_VIEWER_GATE_OFF",
    localName: "VIEWER_GATE_OFF"
  }, {
    no: 10,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_ROOM_CLOSED",
    localName: "ROOM_CLOSED"
  }]),
  l8p = S.makeEnum("aiserver.v1.GrokBotAgentHarnessKind", [{
    no: 0,
    name: "GROK_BOT_AGENT_HARNESS_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_HARNESS_KIND_BOX",
    localName: "BOX"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_HARNESS_KIND_TEMPORAL",
    localName: "TEMPORAL"
  }]),
  tXb = S.makeEnum("aiserver.v1.GrokBotAgentCreateIntent", [{
    no: 0,
    name: "GROK_BOT_AGENT_CREATE_INTENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_CREATE_INTENT_FRESH",
    localName: "FRESH"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_CREATE_INTENT_REGISTER_EXISTING_LOCAL",
    localName: "REGISTER_EXISTING_LOCAL"
  }]),
  nXb = S.makeEnum("aiserver.v1.GrokBotAgentCreateCaller", [{
    no: 0,
    name: "GROK_BOT_AGENT_CREATE_CALLER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_CREATE_CALLER_ROOM_MEMBERS",
    localName: "ROOM_MEMBERS"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_CREATE_CALLER_ENSURE_SERVER_BACKED",
    localName: "ENSURE_SERVER_BACKED"
  }, {
    no: 3,
    name: "GROK_BOT_AGENT_CREATE_CALLER_MINT",
    localName: "MINT"
  }, {
    no: 4,
    name: "GROK_BOT_AGENT_CREATE_CALLER_BACKFILL",
    localName: "BACKFILL"
  }, {
    no: 5,
    name: "GROK_BOT_AGENT_CREATE_CALLER_PRODUCT_CREATE",
    localName: "PRODUCT_CREATE"
  }]),
  u8p = S.makeEnum("aiserver.v1.GrokBotAgentVisibility", [{
    no: 0,
    name: "GROK_BOT_AGENT_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_VISIBILITY_OWNER",
    localName: "OWNER"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_VISIBILITY_TEAM",
    localName: "TEAM"
  }]),
  iXb = S.makeEnum("aiserver.v1.SetGrokBotAgentVisibilityOutcome", [{
    no: 0,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_UPDATED",
    localName: "UPDATED"
  }, {
    no: 2,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_UNSUPPORTED_HARNESS",
    localName: "UNSUPPORTED_HARNESS"
  }, {
    no: 3,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_NO_TEAM",
    localName: "NO_TEAM"
  }, {
    no: 4,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_BUSY",
    localName: "BUSY"
  }]),
  rXb = S.makeEnum("aiserver.v1.CloneGrokBotAgentToTeamOutcome", [{
    no: 0,
    name: "CLONE_GROK_BOT_AGENT_TO_TEAM_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CLONE_GROK_BOT_AGENT_TO_TEAM_OUTCOME_CLONED",
    localName: "CLONED"
  }, {
    no: 2,
    name: "CLONE_GROK_BOT_AGENT_TO_TEAM_OUTCOME_UNSUPPORTED",
    localName: "UNSUPPORTED"
  }, {
    no: 3,
    name: "CLONE_GROK_BOT_AGENT_TO_TEAM_OUTCOME_NO_TEAM",
    localName: "NO_TEAM"
  }]),
  sXb = S.makeEnum("aiserver.v1.PublishGrokBotAgentOutcome", [{
    no: 0,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_PUBLISHED",
    localName: "PUBLISHED"
  }, {
    no: 2,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_ALREADY_PUBLISHED",
    localName: "ALREADY_PUBLISHED"
  }, {
    no: 3,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_NOT_SHARED",
    localName: "NOT_SHARED"
  }, {
    no: 4,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_UNSUPPORTED_HARNESS",
    localName: "UNSUPPORTED_HARNESS"
  }]),
  oXb = S.makeEnum("aiserver.v1.UnpublishGrokBotAgentOutcome", [{
    no: 0,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_UNPUBLISHED",
    localName: "UNPUBLISHED"
  }, {
    no: 2,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_NOT_PUBLISHED",
    localName: "NOT_PUBLISHED"
  }, {
    no: 3,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_NOT_SHARED",
    localName: "NOT_SHARED"
  }, {
    no: 4,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_UNSUPPORTED_HARNESS",
    localName: "UNSUPPORTED_HARNESS"
  }]),
  aXb = S.makeEnum("aiserver.v1.GrokBotMeetingsVisibility", [{
    no: 0,
    name: "GROK_BOT_MEETINGS_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_MEETINGS_VISIBILITY_MANAGERS",
    localName: "MANAGERS"
  }, {
    no: 2,
    name: "GROK_BOT_MEETINGS_VISIBILITY_EVERYONE",
    localName: "EVERYONE"
  }]),
  cXb = S.makeEnum("aiserver.v1.GrokBotAgentAccessPrincipalType", [{
    no: 0,
    name: "GROK_BOT_AGENT_ACCESS_PRINCIPAL_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_ACCESS_PRINCIPAL_TYPE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_ACCESS_PRINCIPAL_TYPE_GROUP",
    localName: "GROUP"
  }]),
  lXb = S.makeEnum("aiserver.v1.GrokBotAgentLinkAccess", [{
    no: 0,
    name: "GROK_BOT_AGENT_LINK_ACCESS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_LINK_ACCESS_ALLOWED",
    localName: "ALLOWED"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_LINK_ACCESS_NO_ACCESS",
    localName: "NO_ACCESS"
  }, {
    no: 3,
    name: "GROK_BOT_AGENT_LINK_ACCESS_NOT_FOUND",
    localName: "NOT_FOUND"
  }]),
  uXb = S.makeEnum("aiserver.v1.GrokBotEmailAddressAvailability", [{
    no: 0,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_AVAILABLE",
    localName: "AVAILABLE"
  }, {
    no: 2,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_YOURS",
    localName: "YOURS"
  }, {
    no: 3,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_TAKEN",
    localName: "TAKEN"
  }, {
    no: 4,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_INVALID",
    localName: "INVALID"
  }, {
    no: 5,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_RESERVED",
    localName: "RESERVED"
  }, {
    no: 6,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_NOT_CONFIGURED",
    localName: "NOT_CONFIGURED"
  }]),
  dXb = S.makeEnum("aiserver.v1.GrokBotEmailSuppressionReason", [{
    no: 0,
    name: "GROK_BOT_EMAIL_SUPPRESSION_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_EMAIL_SUPPRESSION_REASON_PERMANENT_BOUNCE",
    localName: "PERMANENT_BOUNCE"
  }, {
    no: 2,
    name: "GROK_BOT_EMAIL_SUPPRESSION_REASON_COMPLAINT",
    localName: "COMPLAINT"
  }, {
    no: 3,
    name: "GROK_BOT_EMAIL_SUPPRESSION_REASON_UNSUBSCRIBE_REQUEST",
    localName: "UNSUBSCRIBE_REQUEST"
  }, {
    no: 4,
    name: "GROK_BOT_EMAIL_SUPPRESSION_REASON_MANUAL",
    localName: "MANUAL"
  }]),
  d8p = S.makeEnum("aiserver.v1.GrokBotEmailDirection", [{
    no: 0,
    name: "GROK_BOT_EMAIL_DIRECTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_EMAIL_DIRECTION_INBOUND",
    localName: "INBOUND"
  }, {
    no: 2,
    name: "GROK_BOT_EMAIL_DIRECTION_OUTBOUND",
    localName: "OUTBOUND"
  }]),
  hXb = S.makeEnum("aiserver.v1.GrokBotEmailSearchMode", [{
    no: 0,
    name: "GROK_BOT_EMAIL_SEARCH_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_EMAIL_SEARCH_MODE_HYBRID",
    localName: "HYBRID"
  }, {
    no: 2,
    name: "GROK_BOT_EMAIL_SEARCH_MODE_KEYWORD",
    localName: "KEYWORD"
  }, {
    no: 3,
    name: "GROK_BOT_EMAIL_SEARCH_MODE_SEMANTIC",
    localName: "SEMANTIC"
  }]),
  pXb = S.makeEnum("aiserver.v1.GrokBotEmailBodyStatus", [{
    no: 0,
    name: "GROK_BOT_EMAIL_BODY_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_EMAIL_BODY_STATUS_AVAILABLE",
    localName: "AVAILABLE"
  }, {
    no: 2,
    name: "GROK_BOT_EMAIL_BODY_STATUS_NOT_INDEXED",
    localName: "NOT_INDEXED"
  }, {
    no: 3,
    name: "GROK_BOT_EMAIL_BODY_STATUS_PURGED",
    localName: "PURGED"
  }, {
    no: 4,
    name: "GROK_BOT_EMAIL_BODY_STATUS_REJECTED",
    localName: "REJECTED"
  }]),
  mXb = S.makeEnum("aiserver.v1.GrokBotConnectorType", [{
    no: 0,
    name: "GROK_BOT_CONNECTOR_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CONNECTOR_TYPE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "GROK_BOT_CONNECTOR_TYPE_TEAM",
    localName: "TEAM"
  }]),
  pbr = S.makeEnum("aiserver.v1.GrokBotTemplateVisibility", [{
    no: 0,
    name: "GROK_BOT_TEMPLATE_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TEMPLATE_VISIBILITY_PUBLIC",
    localName: "PUBLIC"
  }, {
    no: 2,
    name: "GROK_BOT_TEMPLATE_VISIBILITY_TEAM",
    localName: "TEAM"
  }]),
  h8p = S.makeEnum("aiserver.v1.GrokBotTemplateCreatorAttribution", [{
    no: 0,
    name: "GROK_BOT_TEMPLATE_CREATOR_ATTRIBUTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TEMPLATE_CREATOR_ATTRIBUTION_SYSTEM",
    localName: "SYSTEM"
  }]),
  gXb = S.makeEnum("aiserver.v1.GrokBotTemplateOwnerType", [{
    no: 0,
    name: "GROK_BOT_TEMPLATE_OWNER_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TEMPLATE_OWNER_TYPE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "GROK_BOT_TEMPLATE_OWNER_TYPE_TEAM",
    localName: "TEAM"
  }]),
  fXb = S.makeEnum("aiserver.v1.GrokBotFirstPartyTemplate", [{
    no: 0,
    name: "GROK_BOT_FIRST_PARTY_TEMPLATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_FIRST_PARTY_TEMPLATE_SWE",
    localName: "SWE"
  }]),
  vXb = S.makeEnum("aiserver.v1.GrokBotTemplateImportEntry", [{
    no: 0,
    name: "GROK_BOT_TEMPLATE_IMPORT_ENTRY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TEMPLATE_IMPORT_ENTRY_CHAT_LINK",
    localName: "CHAT_LINK"
  }]),
  _Xb = S.makeEnum("aiserver.v1.GrokBotClientSurface", [{
    no: 0,
    name: "GROK_BOT_CLIENT_SURFACE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CLIENT_SURFACE_DESKTOP",
    localName: "DESKTOP"
  }, {
    no: 2,
    name: "GROK_BOT_CLIENT_SURFACE_MOBILE",
    localName: "MOBILE"
  }, {
    no: 3,
    name: "GROK_BOT_CLIENT_SURFACE_GLASS",
    localName: "GLASS"
  }]),
  bXb = S.makeEnum("aiserver.v1.GrokBotUserMessageInitiator", [{
    no: 0,
    name: "GROK_BOT_USER_MESSAGE_INITIATOR_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_USER_MESSAGE_INITIATOR_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "GROK_BOT_USER_MESSAGE_INITIATOR_TEMPLATE_IMPORT",
    localName: "TEMPLATE_IMPORT"
  }, {
    no: 3,
    name: "GROK_BOT_USER_MESSAGE_INITIATOR_TEMPLATE_SHARE",
    localName: "TEMPLATE_SHARE"
  }, {
    no: 4,
    name: "GROK_BOT_USER_MESSAGE_INITIATOR_CARD_ACTION",
    localName: "CARD_ACTION"
  }, {
    no: 5,
    name: "GROK_BOT_USER_MESSAGE_INITIATOR_PLUGIN_SETUP",
    localName: "PLUGIN_SETUP"
  }, {
    no: 6,
    name: "GROK_BOT_USER_MESSAGE_INITIATOR_TEACH_RECORDING",
    localName: "TEACH_RECORDING"
  }]),
  yXb = S.makeEnum("aiserver.v1.GrokBotSendSource", [{
    no: 0,
    name: "GROK_BOT_SEND_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_SEND_SOURCE_CHAT",
    localName: "CHAT"
  }, {
    no: 2,
    name: "GROK_BOT_SEND_SOURCE_PUSH",
    localName: "PUSH"
  }, {
    no: 3,
    name: "GROK_BOT_SEND_SOURCE_APP_INTENT",
    localName: "APP_INTENT"
  }, {
    no: 4,
    name: "GROK_BOT_SEND_SOURCE_ACTION_BUTTON_DICTATION",
    localName: "ACTION_BUTTON_DICTATION"
  }]),
  p8p = S.makeEnum("aiserver.v1.GrokBotUserMessageDelivery", [{
    no: 0,
    name: "GROK_BOT_USER_MESSAGE_DELIVERY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_USER_MESSAGE_DELIVERY_ACCEPTED_BOX",
    localName: "ACCEPTED_BOX"
  }, {
    no: 2,
    name: "GROK_BOT_USER_MESSAGE_DELIVERY_ACCEPTED_TEMPORAL",
    localName: "ACCEPTED_TEMPORAL"
  }, {
    no: 3,
    name: "GROK_BOT_USER_MESSAGE_DELIVERY_DUPLICATE",
    localName: "DUPLICATE"
  }, {
    no: 4,
    name: "GROK_BOT_USER_MESSAGE_DELIVERY_REFUSED",
    localName: "REFUSED"
  }]),
  SXb = S.makeEnum("aiserver.v1.GrokBotTemporalHarnessMode", [{
    no: 0,
    name: "GROK_BOT_TEMPORAL_HARNESS_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TEMPORAL_HARNESS_MODE_OFF",
    localName: "OFF"
  }, {
    no: 2,
    name: "GROK_BOT_TEMPORAL_HARNESS_MODE_SHADOW",
    localName: "SHADOW"
  }, {
    no: 3,
    name: "GROK_BOT_TEMPORAL_HARNESS_MODE_LIVE",
    localName: "LIVE"
  }, {
    no: 4,
    name: "GROK_BOT_TEMPORAL_HARNESS_MODE_BOX",
    localName: "BOX"
  }]),
  kXb = S.makeEnum("aiserver.v1.GrokBotImagePrecaptionOutcome", [{
    no: 0,
    name: "GROK_BOT_IMAGE_PRECAPTION_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_IMAGE_PRECAPTION_OUTCOME_CAPTIONED",
    localName: "CAPTIONED"
  }, {
    no: 2,
    name: "GROK_BOT_IMAGE_PRECAPTION_OUTCOME_ALREADY_CAPTIONED",
    localName: "ALREADY_CAPTIONED"
  }, {
    no: 3,
    name: "GROK_BOT_IMAGE_PRECAPTION_OUTCOME_NOT_NEEDED",
    localName: "NOT_NEEDED"
  }, {
    no: 4,
    name: "GROK_BOT_IMAGE_PRECAPTION_OUTCOME_SKIPPED",
    localName: "SKIPPED"
  }, {
    no: 5,
    name: "GROK_BOT_IMAGE_PRECAPTION_OUTCOME_FAILED",
    localName: "FAILED"
  }, {
    no: 6,
    name: "GROK_BOT_IMAGE_PRECAPTION_OUTCOME_SKIPPED_FOR_AGENT",
    localName: "SKIPPED_FOR_AGENT"
  }]),
  wXb = S.makeEnum("aiserver.v1.GrokBotCloudAgentWatchKind", [{
    no: 0,
    name: "GROK_BOT_CLOUD_AGENT_WATCH_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CLOUD_AGENT_WATCH_KIND_LAUNCH",
    localName: "LAUNCH"
  }, {
    no: 2,
    name: "GROK_BOT_CLOUD_AGENT_WATCH_KIND_REPLY",
    localName: "REPLY"
  }, {
    no: 3,
    name: "GROK_BOT_CLOUD_AGENT_WATCH_KIND_WATCH",
    localName: "WATCH"
  }]),
  CXb = S.makeEnum("aiserver.v1.GrokBotSendStatus", [{
    no: 0,
    name: "GROK_BOT_SEND_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_SEND_STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 2,
    name: "GROK_BOT_SEND_STATUS_ACCEPTED",
    localName: "ACCEPTED"
  }, {
    no: 3,
    name: "GROK_BOT_SEND_STATUS_REJECTED",
    localName: "REJECTED"
  }, {
    no: 4,
    name: "GROK_BOT_SEND_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 5,
    name: "GROK_BOT_SEND_STATUS_UNKNOWN_DURABILITY",
    localName: "UNKNOWN_DURABILITY"
  }]),
  TXb = S.makeEnum("aiserver.v1.GrokBotCredentialRequestResolution", [{
    no: 0,
    name: "GROK_BOT_CREDENTIAL_REQUEST_RESOLUTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CREDENTIAL_REQUEST_RESOLUTION_APPROVED",
    localName: "APPROVED"
  }, {
    no: 2,
    name: "GROK_BOT_CREDENTIAL_REQUEST_RESOLUTION_DENIED",
    localName: "DENIED"
  }]),
  m8p = S.makeEnum("aiserver.v1.GrokBotUserFormClientPlatform", [{
    no: 0,
    name: "GROK_BOT_USER_FORM_CLIENT_PLATFORM_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_USER_FORM_CLIENT_PLATFORM_DESKTOP",
    localName: "DESKTOP"
  }, {
    no: 2,
    name: "GROK_BOT_USER_FORM_CLIENT_PLATFORM_IOS",
    localName: "IOS"
  }, {
    no: 3,
    name: "GROK_BOT_USER_FORM_CLIENT_PLATFORM_ANDROID",
    localName: "ANDROID"
  }]),
  EXb = S.makeEnum("aiserver.v1.GrokBotUserFormDismissMode", [{
    no: 0,
    name: "GROK_BOT_USER_FORM_DISMISS_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_USER_FORM_DISMISS_MODE_DISMISSED",
    localName: "DISMISSED"
  }, {
    no: 2,
    name: "GROK_BOT_USER_FORM_DISMISS_MODE_ESCALATED",
    localName: "ESCALATED"
  }]),
  IXb = S.makeEnum("aiserver.v1.GrokBotFeedbackAction", [{
    no: 0,
    name: "GROK_BOT_FEEDBACK_ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_FEEDBACK_ACTION_UP",
    localName: "UP"
  }, {
    no: 2,
    name: "GROK_BOT_FEEDBACK_ACTION_DOWN",
    localName: "DOWN"
  }, {
    no: 3,
    name: "GROK_BOT_FEEDBACK_ACTION_SUBMIT",
    localName: "SUBMIT"
  }, {
    no: 4,
    name: "GROK_BOT_FEEDBACK_ACTION_REVERT",
    localName: "REVERT"
  }]),
  xXb = S.makeEnum("aiserver.v1.GrokBotAgentMessageDelivery", [{
    no: 0,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_DELIVERED_TEMPORAL",
    localName: "DELIVERED_TEMPORAL"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_DELIVERED_BOX",
    localName: "DELIVERED_BOX"
  }, {
    no: 3,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_DUPLICATE",
    localName: "DUPLICATE"
  }, {
    no: 4,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_TARGET_NOT_FOUND",
    localName: "TARGET_NOT_FOUND"
  }, {
    no: 5,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_FORBIDDEN",
    localName: "FORBIDDEN"
  }, {
    no: 6,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_BOX_UNREACHABLE",
    localName: "BOX_UNREACHABLE"
  }, {
    no: 7,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_TEMPORAL_UNAVAILABLE",
    localName: "TEMPORAL_UNAVAILABLE"
  }, {
    no: 8,
    name: "GROK_BOT_AGENT_MESSAGE_DELIVERY_INVALID_TARGET",
    localName: "INVALID_TARGET"
  }]),
  AXb = S.makeEnum("aiserver.v1.GrokBotAutoReviewApprovalResolution", [{
    no: 0,
    name: "GROK_BOT_AUTO_REVIEW_APPROVAL_RESOLUTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AUTO_REVIEW_APPROVAL_RESOLUTION_APPROVED",
    localName: "APPROVED"
  }, {
    no: 2,
    name: "GROK_BOT_AUTO_REVIEW_APPROVAL_RESOLUTION_DENIED",
    localName: "DENIED"
  }, {
    no: 3,
    name: "GROK_BOT_AUTO_REVIEW_APPROVAL_RESOLUTION_ALWAYS",
    localName: "ALWAYS"
  }]),
  RXb = S.makeEnum("aiserver.v1.GrokBotLocalToolPermissionCardResolution", [{
    no: 0,
    name: "GROK_BOT_LOCAL_TOOL_PERMISSION_CARD_RESOLUTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_LOCAL_TOOL_PERMISSION_CARD_RESOLUTION_ALLOW_ONCE",
    localName: "ALLOW_ONCE"
  }, {
    no: 2,
    name: "GROK_BOT_LOCAL_TOOL_PERMISSION_CARD_RESOLUTION_DENY",
    localName: "DENY"
  }, {
    no: 3,
    name: "GROK_BOT_LOCAL_TOOL_PERMISSION_CARD_RESOLUTION_ALWAYS",
    localName: "ALWAYS"
  }, {
    no: 4,
    name: "GROK_BOT_LOCAL_TOOL_PERMISSION_CARD_RESOLUTION_NEVER",
    localName: "NEVER"
  }]),
  MXb = S.makeEnum("aiserver.v1.GrokBotConnectorGrantResolution", [{
    no: 0,
    name: "GROK_BOT_CONNECTOR_GRANT_RESOLUTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CONNECTOR_GRANT_RESOLUTION_ALLOWED",
    localName: "ALLOWED"
  }, {
    no: 2,
    name: "GROK_BOT_CONNECTOR_GRANT_RESOLUTION_SKIPPED",
    localName: "SKIPPED"
  }, {
    no: 3,
    name: "GROK_BOT_CONNECTOR_GRANT_RESOLUTION_ALWAYS_THIS_BOT",
    localName: "ALWAYS_THIS_BOT"
  }, {
    no: 4,
    name: "GROK_BOT_CONNECTOR_GRANT_RESOLUTION_ALWAYS_ALL_TEAM_BOTS",
    localName: "ALWAYS_ALL_TEAM_BOTS"
  }]),
  DXb = S.makeEnum("aiserver.v1.GrokBotVirtualCardRaiseOutcome", [{
    no: 0,
    name: "GROK_BOT_VIRTUAL_CARD_RAISE_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_VIRTUAL_CARD_RAISE_OUTCOME_RAISED",
    localName: "RAISED"
  }, {
    no: 2,
    name: "GROK_BOT_VIRTUAL_CARD_RAISE_OUTCOME_ALREADY_PENDING",
    localName: "ALREADY_PENDING"
  }]),
  PXb = S.makeEnum("aiserver.v1.GrokBotVirtualCardResolution", [{
    no: 0,
    name: "GROK_BOT_VIRTUAL_CARD_RESOLUTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_VIRTUAL_CARD_RESOLUTION_APPROVED",
    localName: "APPROVED"
  }, {
    no: 2,
    name: "GROK_BOT_VIRTUAL_CARD_RESOLUTION_DENIED",
    localName: "DENIED"
  }]),
  LXb = S.makeEnum("aiserver.v1.GrokBotVirtualCardOutcome", [{
    no: 0,
    name: "GROK_BOT_VIRTUAL_CARD_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_VIRTUAL_CARD_OUTCOME_APPROVED",
    localName: "APPROVED"
  }, {
    no: 2,
    name: "GROK_BOT_VIRTUAL_CARD_OUTCOME_DENIED",
    localName: "DENIED"
  }, {
    no: 3,
    name: "GROK_BOT_VIRTUAL_CARD_OUTCOME_NEEDS_AUTH",
    localName: "NEEDS_AUTH"
  }, {
    no: 4,
    name: "GROK_BOT_VIRTUAL_CARD_OUTCOME_FAILED",
    localName: "FAILED"
  }, {
    no: 6,
    name: "GROK_BOT_VIRTUAL_CARD_OUTCOME_NEEDS_PASSKEY",
    localName: "NEEDS_PASSKEY"
  }]),
  NXb = S.makeEnum("aiserver.v1.GrokBotStripeLinkPaymentMethodKind", [{
    no: 0,
    name: "GROK_BOT_STRIPE_LINK_PAYMENT_METHOD_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_STRIPE_LINK_PAYMENT_METHOD_KIND_CARD",
    localName: "CARD"
  }, {
    no: 2,
    name: "GROK_BOT_STRIPE_LINK_PAYMENT_METHOD_KIND_BANK_ACCOUNT",
    localName: "BANK_ACCOUNT"
  }])