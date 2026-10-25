E(), hr(), yye(), qle();
var O8E = x.makeMessageType("origin.v1.GetChangeStackPageDataRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }, {
    no: 2,
    name: "preview_restack_conflict",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "evaluate_change_numbers",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  F8E = x.makeMessageType("origin.v1.GetChangeStackPageDataResponse", () => [{
    no: 1,
    name: "mirror_status",
    kind: "enum",
    T: x.getEnumType($V)
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: B8E,
    repeated: !0
  }, {
    no: 3,
    name: "reviewer_candidates",
    kind: "message",
    T: G3l
  }]),
  B8E = x.makeMessageType("origin.v1.ChangeStackPageItem", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: bye
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: $ct,
    repeated: !0
  }, {
    no: 3,
    name: "assignments",
    kind: "message",
    T: nAt,
    repeated: !0
  }, {
    no: 4,
    name: "reviews",
    kind: "message",
    T: ZVe,
    repeated: !0
  }, {
    no: 5,
    name: "mergeability",
    kind: "message",
    T: gUc
  }, {
    no: 6,
    name: "total_thread_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "unresolved_thread_count",
    kind: "scalar",
    T: 5
  }]);
E(), hr(), yye();
var U8E = x.makeMessageType("origin.v1.GetReviewRequirementsRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: _v
  }]),
  j8E = x.makeMessageType("origin.v1.GetReviewRequirementsResponse", () => [{
    no: 1,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mergeability",
    kind: "message",
    T: d1b
  }, {
    no: 3,
    name: "gates",
    kind: "message",
    T: G8E
  }, {
    no: 4,
    name: "code_review_gates",
    kind: "message",
    T: z8E,
    repeated: !0
  }, {
    no: 5,
    name: "approvals",
    kind: "message",
    T: Y8E,
    repeated: !0
  }, {
    no: 6,
    name: "split_plan",
    kind: "message",
    T: $8E,
    opt: !0
  }]),
  $8E = x.makeMessageType("origin.v1.ReviewRequirementsSplitPlan", () => [{
    no: 1,
    name: "parts",
    kind: "message",
    T: H8E,
    repeated: !0
  }, {
    no: 2,
    name: "notes",
    kind: "message",
    T: W8E,
    repeated: !0
  }, {
    no: 3,
    name: "disabled_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  H8E = x.makeMessageType("origin.v1.ReviewRequirementsSplitPart", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "blocker_kinds",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "approvers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "free_files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  W8E = x.makeMessageType("origin.v1.ReviewRequirementsSplitNote", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parts",
    kind: "scalar",
    T: 13,
    repeated: !0
  }, {
    no: 3,
    name: "members",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "from_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "to_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  G8E = x.makeMessageType("origin.v1.ReviewRequirementsGates", () => [{
    no: 1,
    name: "enrollment",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "head_gates_file_errors",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "required_gates",
    kind: "message",
    T: q8E,
    repeated: !0
  }, {
    no: 5,
    name: "gates_required",
    kind: "scalar",
    T: 8
  }]),
  q8E = x.makeMessageType("origin.v1.ReviewRequirementsGate", () => [{
    no: 1,
    name: "gate",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "check_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "report_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "report_client",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "rubric_blob_oids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  z8E = x.makeMessageType("origin.v1.ReviewRequirementsCodeReviewGate", () => [{
    no: 1,
    name: "check_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "blocking",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "report",
    kind: "message",
    T: K8E,
    opt: !0
  }, {
    no: 6,
    name: "owners_unknown_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "ownership_exemption",
    kind: "message",
    T: V8E,
    opt: !0
  }]),
  V8E = x.makeMessageType("origin.v1.ReviewRequirementsOwnershipExemption", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  K8E = x.makeMessageType("origin.v1.ReviewRequirementsCodeReviewGateReport", () => [{
    no: 1,
    name: "outcome",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "satisfied_policies",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 3,
    name: "total_policies",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 4,
    name: "unblock_reviewers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Y8E = x.makeMessageType("origin.v1.ReviewRequirementsApproval", () => [{
    no: 1,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owners",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "any_human",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "more_paths",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "check_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "scope",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "required_count",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 9,
    name: "approved_count",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 10,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]);
E(), hr(), sNi(), j$(), qle();
var X8E = x.makeEnum("origin.v1.AppMarketplaceStatus", [{
    no: 0,
    name: "APP_MARKETPLACE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "APP_MARKETPLACE_STATUS_UNLISTED",
    localName: "UNLISTED"
  }, {
    no: 2,
    name: "APP_MARKETPLACE_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 3,
    name: "APP_MARKETPLACE_STATUS_LISTED",
    localName: "LISTED"
  }]),
  xKs = x.makeEnum("origin.v1.RepoSelectionMode", [{
    no: 0,
    name: "REPO_SELECTION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REPO_SELECTION_MODE_ALL",
    localName: "ALL"
  }, {
    no: 2,
    name: "REPO_SELECTION_MODE_SELECTED",
    localName: "SELECTED"
  }]),
  Q8E = x.makeEnum("origin.v1.MarketplaceListingSlugAvailability", [{
    no: 0,
    name: "MARKETPLACE_LISTING_SLUG_AVAILABILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MARKETPLACE_LISTING_SLUG_AVAILABILITY_AVAILABLE",
    localName: "AVAILABLE"
  }, {
    no: 2,
    name: "MARKETPLACE_LISTING_SLUG_AVAILABILITY_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 3,
    name: "MARKETPLACE_LISTING_SLUG_AVAILABILITY_INVALID_FORMAT",
    localName: "INVALID_FORMAT"
  }]),
  Z8E = x.makeEnum("origin.v1.AppInstallRequestOutcome", [{
    no: 0,
    name: "APP_INSTALL_REQUEST_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "APP_INSTALL_REQUEST_OUTCOME_CREATED",
    localName: "CREATED"
  }, {
    no: 2,
    name: "APP_INSTALL_REQUEST_OUTCOME_ALREADY_PENDING",
    localName: "ALREADY_PENDING"
  }, {
    no: 3,
    name: "APP_INSTALL_REQUEST_OUTCOME_DENIED_COOLDOWN",
    localName: "DENIED_COOLDOWN"
  }, {
    no: 4,
    name: "APP_INSTALL_REQUEST_OUTCOME_ALREADY_INSTALLED",
    localName: "ALREADY_INSTALLED"
  }]),
  ssn = x.makeMessageType("origin.v1.App", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "webhook_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "is_public",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "events",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "installation_redirect_uris",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 13,
    name: "icon_url",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "website_url",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "default_scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 17,
    name: "created_by",
    kind: "message",
    T: d7
  }, {
    no: 18,
    name: "updated_by",
    kind: "message",
    T: d7
  }, {
    no: 19,
    name: "webhook_disabled_at",
    kind: "scalar",
    T: 9
  }, {
    no: 20,
    name: "webhook_delivery_state",
    kind: "scalar",
    T: 9
  }, {
    no: 21,
    name: "marketplace_listing",
    kind: "message",
    T: SUc
  }, {
    no: 22,
    name: "marketplace_listing_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 23,
    name: "marketplace_status",
    kind: "enum",
    T: x.getEnumType(X8E)
  }]),
  v1b = x.makeMessageType("origin.v1.AppStats", () => [{
    no: 1,
    name: "installation_count",
    kind: "scalar",
    T: 13
  }]),
  _1b = x.makeMessageType("origin.v1.AppSigningKey", () => [{
    no: 1,
    name: "kid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  J8E = x.makeMessageType("origin.v1.CreateAppRequest", () => [{
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "webhook_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "public_key",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "events",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "installation_redirect_uris",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 11,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "website_url",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "default_scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 14,
    name: "workload_identity_policies",
    kind: "message",
    T: wUc,
    repeated: !0
  }, {
    no: 15,
    name: "is_public",
    kind: "scalar",
    T: 8
  }]),
  eUE = x.makeMessageType("origin.v1.CreateAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: ssn
  }]),
  tUE = x.makeMessageType("origin.v1.GetAppRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  nUE = x.makeMessageType("origin.v1.GetAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: ssn
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: v1b
  }, {
    no: 3,
    name: "signing_keys",
    kind: "message",
    T: _1b,
    repeated: !0
  }, {
    no: 4,
    name: "workload_identity_policies",
    kind: "message",
    T: wUc,
    repeated: !0
  }, {
    no: 5,
    name: "workload_identity_enabled",
    kind: "scalar",
    T: 8
  }]),
  iUE = x.makeMessageType("origin.v1.AddAppSigningKeyRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "public_key",
    kind: "scalar",
    T: 9
  }]),
  rUE = x.makeMessageType("origin.v1.AddAppSigningKeyResponse", () => [{
    no: 1,
    name: "key",
    kind: "message",
    T: _1b
  }]),
  sUE = x.makeMessageType("origin.v1.RevokeAppSigningKeyRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kid",
    kind: "scalar",
    T: 9
  }]),
  oUE = x.makeMessageType("origin.v1.RevokeAppSigningKeyResponse", []),
  aUE = x.makeMessageType("origin.v1.ListNamespaceAppsRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  lUE = x.makeMessageType("origin.v1.ListNamespaceAppsResponse", () => [{
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "app_metadata",
    kind: "message",
    T: osn,
    repeated: !0
  }, {
    no: 4,
    name: "app_visibility",
    kind: "message",
    T: cUE,
    repeated: !0
  }]),
  cUE = x.makeMessageType("origin.v1.NamespaceAppVisibility", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_public",
    kind: "scalar",
    T: 8
  }]),
  SUc = x.makeMessageType("origin.v1.AppMarketplaceListing", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "listed_at",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tags",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "publisher_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "verified",
    kind: "scalar",
    T: 8
  }]),
  osn = x.makeMessageType("origin.v1.AppDisplayMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "icon_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "marketplace_listing",
    kind: "message",
    T: SUc
  }, {
    no: 8,
    name: "owner_namespace",
    kind: "scalar",
    T: 9
  }]),
  uUE = x.makeMessageType("origin.v1.ListPublicAppsRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tag",
    kind: "scalar",
    T: 9
  }]),
  dUE = x.makeMessageType("origin.v1.ListPublicAppsResponse", () => [{
    no: 1,
    name: "apps",
    kind: "message",
    T: osn,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  kUc = x.makeMessageType("origin.v1.Installation", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "repo_selection_mode",
    kind: "enum",
    T: x.getEnumType(xKs)
  }, {
    no: 7,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "accepted_scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "suspended_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "reviewed_default_scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 11,
    name: "installed_by",
    kind: "message",
    T: d7
  }, {
    no: 12,
    name: "updated_by",
    kind: "message",
    T: d7,
    opt: !0
  }, {
    no: 13,
    name: "suspended_by",
    kind: "message",
    T: d7,
    opt: !0
  }]),
  b1b = x.makeMessageType("origin.v1.InstallationReference", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "app_metadata",
    kind: "message",
    T: osn
  }]),
  hUE = x.makeMessageType("origin.v1.CreateInstallationRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "requested_scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "state",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "reviewed_default_scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  pUE = x.makeMessageType("origin.v1.CreateInstallationResponse", () => [{
    no: 1,
    name: "installation",
    kind: "message",
    T: kUc
  }, {
    no: 2,
    name: "installation_receipt",
    kind: "scalar",
    T: 9
  }]),
  mUE = x.makeMessageType("origin.v1.GetInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  fUE = x.makeMessageType("origin.v1.GetInstallationResponse", () => [{
    no: 1,
    name: "installation",
    kind: "message",
    T: kUc
  }]),
  gUE = x.makeMessageType("origin.v1.ListNamespaceInstallationsRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  vUE = x.makeMessageType("origin.v1.ListNamespaceInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: kUc,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "installation_references",
    kind: "message",
    T: b1b,
    repeated: !0
  }]),
  _UE = x.makeMessageType("origin.v1.UpdateAppRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "webhook_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "events",
    kind: "message",
    T: bUE,
    opt: !0
  }, {
    no: 6,
    name: "is_public",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "installation_redirect_uris",
    kind: "message",
    T: yUE,
    opt: !0
  }, {
    no: 9,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "website_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "default_scopes",
    kind: "message",
    T: SUE,
    opt: !0
  }, {
    no: 12,
    name: "workload_identity_policies",
    kind: "message",
    T: wUE,
    opt: !0
  }]),
  bUE = x.makeMessageType("origin.v1.AppEventsReplace", () => [{
    no: 1,
    name: "events",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  yUE = x.makeMessageType("origin.v1.AppInstallationRedirectUrisReplace", () => [{
    no: 1,
    name: "installation_redirect_uris",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SUE = x.makeMessageType("origin.v1.AppDefaultScopesReplace", () => [{
    no: 1,
    name: "scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  kUE = x.makeMessageType("origin.v1.AppWorkloadIdentityClaimMatcher", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "exact",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "regex",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wUc = x.makeMessageType("origin.v1.AppWorkloadIdentityPolicy", () => [{
    no: 1,
    name: "issuer_family",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "issuer",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "subject_exact",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "subject_regex",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "claims",
    kind: "message",
    T: kUE,
    repeated: !0
  }, {
    no: 6,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  wUE = x.makeMessageType("origin.v1.AppWorkloadIdentityPoliciesReplace", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: wUc,
    repeated: !0
  }]),
  CUE = x.makeMessageType("origin.v1.SetAppWebhookDeliveryEnabledRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  TUE = x.makeMessageType("origin.v1.SetAppWebhookDeliveryEnabledResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: ssn
  }, {
    no: 2,
    name: "transitioned",
    kind: "scalar",
    T: 8
  }]),
  EUE = x.makeMessageType("origin.v1.SendAppWebhookTestDeliveryRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }]),
  IUE = x.makeMessageType("origin.v1.SendAppWebhookTestDeliveryResponse", () => [{
    no: 1,
    name: "delivered",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "response_status_code",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "delivery_id",
    kind: "scalar",
    T: 9
  }]),
  xUE = x.makeMessageType("origin.v1.SubmitAppForMarketplaceReviewRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "demo_video_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "suggested_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "suggested_tags",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "make_public",
    kind: "scalar",
    T: 8
  }]),
  AUE = x.makeMessageType("origin.v1.SubmitAppForMarketplaceReviewResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: ssn
  }]),
  RUE = x.makeMessageType("origin.v1.CheckMarketplaceListingSlugRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }]),
  PUE = x.makeMessageType("origin.v1.CheckMarketplaceListingSlugResponse", () => [{
    no: 1,
    name: "availability",
    kind: "enum",
    T: x.getEnumType(Q8E)
  }, {
    no: 2,
    name: "existing_slug",
    kind: "scalar",
    T: 9
  }]),
  MUE = x.makeMessageType("origin.v1.UpdateAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: ssn
  }]),
  DUE = x.makeMessageType("origin.v1.SetAppVisibilityRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_public",
    kind: "scalar",
    T: 8
  }]),
  NUE = x.makeMessageType("origin.v1.SetAppVisibilityResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: ssn
  }]),
  LUE = x.makeMessageType("origin.v1.SetAppIconRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "icon",
    kind: "scalar",
    T: 12
  }]),
  OUE = x.makeMessageType("origin.v1.SetAppIconResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: ssn
  }]),
  FUE = x.makeMessageType("origin.v1.DeleteAppRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  BUE = x.makeMessageType("origin.v1.DeleteAppResponse", []),
  UUE = x.makeMessageType("origin.v1.DeleteInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  jUE = x.makeMessageType("origin.v1.DeleteInstallationResponse", []),
  $UE = x.makeMessageType("origin.v1.PreviewAppInstallationOptions", () => [{
    no: 1,
    name: "include_granted_scopes",
    kind: "scalar",
    T: 8
  }]),
  HUE = x.makeMessageType("origin.v1.PreviewAppInstallationRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "requested_scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "redirect_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "options",
    kind: "message",
    T: $UE
  }]),
  y1b = x.makeMessageType("origin.v1.PreviewAppInstallationScope", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }]),
  WUE = x.makeMessageType("origin.v1.PreviewAppInstallationResponse", () => [{
    no: 12,
    name: "app",
    kind: "message",
    T: osn
  }, {
    no: 5,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "requested_scopes",
    kind: "message",
    T: y1b,
    repeated: !0
  }, {
    no: 7,
    name: "granted_scopes",
    kind: "message",
    T: y1b,
    repeated: !0
  }, {
    no: 8,
    name: "existing_installation",
    kind: "message",
    T: GUE
  }, {
    no: 10,
    name: "app_website_url",
    kind: "scalar",
    T: 9
  }]),
  GUE = x.makeMessageType("origin.v1.ExistingInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_selection_mode",
    kind: "enum",
    T: x.getEnumType(xKs)
  }, {
    no: 3,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  qUE = x.makeMessageType("origin.v1.AppMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "icon_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "website_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "default_scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "install_redirect_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "is_public",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "marketplace_listing",
    kind: "message",
    T: SUc
  }]),
  zUE = x.makeMessageType("origin.v1.GetAppMetadataRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  VUE = x.makeMessageType("origin.v1.GetAppMetadataResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: qUE
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: v1b
  }]),
  KUE = x.makeMessageType("origin.v1.SuspendInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  YUE = x.makeMessageType("origin.v1.SuspendInstallationResponse", []),
  XUE = x.makeMessageType("origin.v1.UnsuspendInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  QUE = x.makeMessageType("origin.v1.UnsuspendInstallationResponse", []),
  ZUE = x.makeMessageType("origin.v1.ListRepoInstallationsRequest", () => [{
    no: 1,
    name: "repo_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  JUE = x.makeMessageType("origin.v1.ListRepoInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: b1b,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  ejE = x.makeMessageType("origin.v1.RequestAppInstallRequest", () => [{
    no: 1,
    name: "namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  tjE = x.makeMessageType("origin.v1.RequestAppInstallResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: x.getEnumType(Z8E)
  }, {
    no: 2,
    name: "cool_down_expires_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  njE = x.makeMessageType("origin.v1.GetMyAppInstallRequestRequest", () => [{
    no: 1,
    name: "namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "app_id",
    kind: "scalar",
    T: 9
  }]),
  ijE = x.makeMessageType("origin.v1.GetMyAppInstallRequestResponse", () => [{
    no: 1,
    name: "has_pending_request",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "pending_repo_selection_mode",
    kind: "enum",
    T: x.getEnumType(xKs)
  }, {
    no: 3,
    name: "pending_repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "has_current_installation",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "has_requestable_repositories",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  rjE = x.makeMessageType("origin.v1.CancelMyAppInstallRequestRequest", () => [{
    no: 1,
    name: "namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "app_id",
    kind: "scalar",
    T: 9
  }]),
  sjE = x.makeMessageType("origin.v1.CancelMyAppInstallRequestResponse", () => [{
    no: 1,
    name: "canceled",
    kind: "scalar",
    T: 8
  }]),
  ojE = x.makeMessageType("origin.v1.AppInstallRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "requester",
    kind: "message",
    T: d7
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  ajE = x.makeMessageType("origin.v1.AppInstallRequestGroup", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: osn
  }, {
    no: 2,
    name: "requests",
    kind: "message",
    T: ojE,
    repeated: !0
  }, {
    no: 3,
    name: "requested_repo_selection_mode",
    kind: "enum",
    T: x.getEnumType(xKs)
  }, {
    no: 4,
    name: "requested_repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "requested_repos",
    kind: "message",
    T: ljE,
    repeated: !0
  }]),
  ljE = x.makeMessageType("origin.v1.AppInstallRequestedRepo", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: Ic
  }]),
  cjE = x.makeMessageType("origin.v1.ListAppInstallRequestsRequest", () => [{
    no: 1,
    name: "namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  ujE = x.makeMessageType("origin.v1.ListAppInstallRequestsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: ajE,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  djE = x.makeMessageType("origin.v1.DenyAppInstallRequestsRequest", () => [{
    no: 1,
    name: "namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "app_id",
    kind: "scalar",
    T: 9
  }]),
  hjE = x.makeMessageType("origin.v1.DenyAppInstallRequestsResponse", () => [{
    no: 1,
    name: "denied_count",
    kind: "scalar",
    T: 13
  }]),
  pjE = x.makeMessageType("origin.v1.PreviewAppUserConfirmationRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "state",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  mjE = x.makeMessageType("origin.v1.AppUserConfirmationDisclosure", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "namespace_id",
    kind: "scalar",
    T: 9
  }]),
  fjE = x.makeMessageType("origin.v1.PreviewAppUserConfirmationResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: osn
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "disclosure",
    kind: "message",
    T: mjE
  }]),
  gjE = x.makeMessageType("origin.v1.ListAppUserConfirmationInstallationsRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "state",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  vjE = x.makeMessageType("origin.v1.AppUserConfirmationInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "namespace",
    kind: "message",
    T: BTe
  }]),
  _jE = x.makeMessageType("origin.v1.ListAppUserConfirmationInstallationsResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: osn
  }, {
    no: 2,
    name: "installations",
    kind: "message",
    T: vjE,
    repeated: !0
  }]),
  bjE = x.makeMessageType("origin.v1.ConfirmAppUserConfirmationRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "state",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  yjE = x.makeMessageType("origin.v1.ConfirmAppUserConfirmationResponse", () => [{
    no: 1,
    name: "confirmation_receipt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }]);
E(), hr(), j$();