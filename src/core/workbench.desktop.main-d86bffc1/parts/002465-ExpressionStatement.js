I(), yi(), D2e();
var e1y = S.makeMessageType("origin.v1.GetChangeStackPageDataRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: gg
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
  t1y = S.makeMessageType("origin.v1.GetChangeStackPageDataResponse", () => [{
    no: 1,
    name: "mirror_status",
    kind: "enum",
    T: S.getEnumType(Hye)
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: n1y,
    repeated: !0
  }, {
    no: 3,
    name: "reviewer_candidates",
    kind: "message",
    T: m$p
  }]),
  n1y = S.makeMessageType("origin.v1.ChangeStackPageItem", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: Jpe
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: Aot,
    repeated: !0
  }, {
    no: 3,
    name: "assignments",
    kind: "message",
    T: Ixt,
    repeated: !0
  }, {
    no: 4,
    name: "reviews",
    kind: "message",
    T: mWe,
    repeated: !0
  }, {
    no: 5,
    name: "mergeability",
    kind: "message",
    T: Bea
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
I(), yi();
var i1y = S.makeMessageType("origin.v1.GetReviewRequirementsRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: gg
  }]),
  r1y = S.makeMessageType("origin.v1.GetReviewRequirementsResponse", () => [{
    no: 1,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mergeability",
    kind: "message",
    T: L$p
  }, {
    no: 3,
    name: "gates",
    kind: "message",
    T: c1y
  }, {
    no: 4,
    name: "code_review_gates",
    kind: "message",
    T: u1y,
    repeated: !0
  }, {
    no: 5,
    name: "approvals",
    kind: "message",
    T: p1y,
    repeated: !0
  }, {
    no: 6,
    name: "split_plan",
    kind: "message",
    T: s1y,
    opt: !0
  }]),
  s1y = S.makeMessageType("origin.v1.ReviewRequirementsSplitPlan", () => [{
    no: 1,
    name: "parts",
    kind: "message",
    T: o1y,
    repeated: !0
  }, {
    no: 2,
    name: "notes",
    kind: "message",
    T: a1y,
    repeated: !0
  }, {
    no: 3,
    name: "disabled_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  o1y = S.makeMessageType("origin.v1.ReviewRequirementsSplitPart", () => [{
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
  a1y = S.makeMessageType("origin.v1.ReviewRequirementsSplitNote", () => [{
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
  c1y = S.makeMessageType("origin.v1.ReviewRequirementsGates", () => [{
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
    T: l1y,
    repeated: !0
  }, {
    no: 5,
    name: "gates_required",
    kind: "scalar",
    T: 8
  }]),
  l1y = S.makeMessageType("origin.v1.ReviewRequirementsGate", () => [{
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
  u1y = S.makeMessageType("origin.v1.ReviewRequirementsCodeReviewGate", () => [{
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
    T: h1y,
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
    T: d1y,
    opt: !0
  }]),
  d1y = S.makeMessageType("origin.v1.ReviewRequirementsOwnershipExemption", () => [{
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
  h1y = S.makeMessageType("origin.v1.ReviewRequirementsCodeReviewGateReport", () => [{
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
  p1y = S.makeMessageType("origin.v1.ReviewRequirementsApproval", () => [{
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
I(), yi(), EH(), D2e();
var m1y = S.makeEnum("origin.v1.AppMarketplaceStatus", [{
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
  Lbr = S.makeEnum("origin.v1.RepoSelectionMode", [{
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
  g1y = S.makeEnum("origin.v1.MarketplaceListingSlugAvailability", [{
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
  f1y = S.makeEnum("origin.v1.AppInstallRequestOutcome", [{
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
  xxt = S.makeMessageType("origin.v1.App", () => [{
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
    T: RB
  }, {
    no: 18,
    name: "updated_by",
    kind: "message",
    T: RB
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
    T: Gea
  }, {
    no: 22,
    name: "marketplace_listing_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 23,
    name: "marketplace_status",
    kind: "enum",
    T: S.getEnumType(m1y)
  }]),
  $$p = S.makeMessageType("origin.v1.AppStats", () => [{
    no: 1,
    name: "installation_count",
    kind: "scalar",
    T: 13
  }]),
  H$p = S.makeMessageType("origin.v1.AppSigningKey", () => [{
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
  v1y = S.makeMessageType("origin.v1.CreateAppRequest", () => [{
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
    T: Vea,
    repeated: !0
  }, {
    no: 15,
    name: "is_public",
    kind: "scalar",
    T: 8
  }]),
  _1y = S.makeMessageType("origin.v1.CreateAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: xxt
  }]),
  b1y = S.makeMessageType("origin.v1.GetAppRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  y1y = S.makeMessageType("origin.v1.GetAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: xxt
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: $$p
  }, {
    no: 3,
    name: "signing_keys",
    kind: "message",
    T: H$p,
    repeated: !0
  }, {
    no: 4,
    name: "workload_identity_policies",
    kind: "message",
    T: Vea,
    repeated: !0
  }, {
    no: 5,
    name: "workload_identity_enabled",
    kind: "scalar",
    T: 8
  }]),
  S1y = S.makeMessageType("origin.v1.AddAppSigningKeyRequest", () => [{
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
  k1y = S.makeMessageType("origin.v1.AddAppSigningKeyResponse", () => [{
    no: 1,
    name: "key",
    kind: "message",
    T: H$p
  }]),
  w1y = S.makeMessageType("origin.v1.RevokeAppSigningKeyRequest", () => [{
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
  C1y = S.makeMessageType("origin.v1.RevokeAppSigningKeyResponse", []),
  T1y = S.makeMessageType("origin.v1.ListNamespaceAppsRequest", () => [{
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
  E1y = S.makeMessageType("origin.v1.ListNamespaceAppsResponse", () => [{
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "app_metadata",
    kind: "message",
    T: Axt,
    repeated: !0
  }, {
    no: 4,
    name: "app_visibility",
    kind: "message",
    T: I1y,
    repeated: !0
  }]),
  I1y = S.makeMessageType("origin.v1.NamespaceAppVisibility", () => [{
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
  Gea = S.makeMessageType("origin.v1.AppMarketplaceListing", () => [{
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
  Axt = S.makeMessageType("origin.v1.AppDisplayMetadata", () => [{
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
    T: Gea
  }, {
    no: 8,
    name: "owner_namespace",
    kind: "scalar",
    T: 9
  }]),
  x1y = S.makeMessageType("origin.v1.ListPublicAppsRequest", () => [{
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
  A1y = S.makeMessageType("origin.v1.ListPublicAppsResponse", () => [{
    no: 1,
    name: "apps",
    kind: "message",
    T: Axt,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  jea = S.makeMessageType("origin.v1.Installation", () => [{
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
    T: S.getEnumType(Lbr)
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
    T: RB
  }, {
    no: 12,
    name: "updated_by",
    kind: "message",
    T: RB,
    opt: !0
  }, {
    no: 13,
    name: "suspended_by",
    kind: "message",
    T: RB,
    opt: !0
  }]),
  W$p = S.makeMessageType("origin.v1.InstallationReference", () => [{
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
    T: Axt
  }]),
  R1y = S.makeMessageType("origin.v1.CreateInstallationRequest", () => [{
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
  M1y = S.makeMessageType("origin.v1.CreateInstallationResponse", () => [{
    no: 1,
    name: "installation",
    kind: "message",
    T: jea
  }, {
    no: 2,
    name: "installation_receipt",
    kind: "scalar",
    T: 9
  }]),
  D1y = S.makeMessageType("origin.v1.GetInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  P1y = S.makeMessageType("origin.v1.GetInstallationResponse", () => [{
    no: 1,
    name: "installation",
    kind: "message",
    T: jea
  }]),
  L1y = S.makeMessageType("origin.v1.ListNamespaceInstallationsRequest", () => [{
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
  N1y = S.makeMessageType("origin.v1.ListNamespaceInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: jea,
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
    T: W$p,
    repeated: !0
  }]),
  O1y = S.makeMessageType("origin.v1.UpdateAppRequest", () => [{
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
    T: F1y,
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
    T: B1y,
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
    T: U1y,
    opt: !0
  }, {
    no: 12,
    name: "workload_identity_policies",
    kind: "message",
    T: H1y,
    opt: !0
  }]),
  F1y = S.makeMessageType("origin.v1.AppEventsReplace", () => [{
    no: 1,
    name: "events",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  B1y = S.makeMessageType("origin.v1.AppInstallationRedirectUrisReplace", () => [{
    no: 1,
    name: "installation_redirect_uris",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  U1y = S.makeMessageType("origin.v1.AppDefaultScopesReplace", () => [{
    no: 1,
    name: "scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  $1y = S.makeMessageType("origin.v1.AppWorkloadIdentityClaimMatcher", () => [{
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
  Vea = S.makeMessageType("origin.v1.AppWorkloadIdentityPolicy", () => [{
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
    T: $1y,
    repeated: !0
  }, {
    no: 6,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  H1y = S.makeMessageType("origin.v1.AppWorkloadIdentityPoliciesReplace", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: Vea,
    repeated: !0
  }]),
  W1y = S.makeMessageType("origin.v1.SetAppWebhookDeliveryEnabledRequest", () => [{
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
  G1y = S.makeMessageType("origin.v1.SetAppWebhookDeliveryEnabledResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: xxt
  }, {
    no: 2,
    name: "transitioned",
    kind: "scalar",
    T: 8
  }]),
  j1y = S.makeMessageType("origin.v1.SendAppWebhookTestDeliveryRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }]),
  V1y = S.makeMessageType("origin.v1.SendAppWebhookTestDeliveryResponse", () => [{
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
  q1y = S.makeMessageType("origin.v1.SubmitAppForMarketplaceReviewRequest", () => [{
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
  z1y = S.makeMessageType("origin.v1.SubmitAppForMarketplaceReviewResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: xxt
  }]),
  K1y = S.makeMessageType("origin.v1.CheckMarketplaceListingSlugRequest", () => [{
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
  Y1y = S.makeMessageType("origin.v1.CheckMarketplaceListingSlugResponse", () => [{
    no: 1,
    name: "availability",
    kind: "enum",
    T: S.getEnumType(g1y)
  }, {
    no: 2,
    name: "existing_slug",
    kind: "scalar",
    T: 9
  }]),
  X1y = S.makeMessageType("origin.v1.UpdateAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: xxt
  }]),
  Z1y = S.makeMessageType("origin.v1.SetAppVisibilityRequest", () => [{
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
  Q1y = S.makeMessageType("origin.v1.SetAppVisibilityResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: xxt
  }]),
  J1y = S.makeMessageType("origin.v1.SetAppIconRequest", () => [{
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
  eTy = S.makeMessageType("origin.v1.SetAppIconResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: xxt
  }]),
  tTy = S.makeMessageType("origin.v1.DeleteAppRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  nTy = S.makeMessageType("origin.v1.DeleteAppResponse", []),
  iTy = S.makeMessageType("origin.v1.DeleteInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  rTy = S.makeMessageType("origin.v1.DeleteInstallationResponse", []),
  sTy = S.makeMessageType("origin.v1.PreviewAppInstallationOptions", () => [{
    no: 1,
    name: "include_granted_scopes",
    kind: "scalar",
    T: 8
  }]),
  oTy = S.makeMessageType("origin.v1.PreviewAppInstallationRequest", () => [{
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
    T: sTy
  }]),
  G$p = S.makeMessageType("origin.v1.PreviewAppInstallationScope", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }]),
  aTy = S.makeMessageType("origin.v1.PreviewAppInstallationResponse", () => [{
    no: 12,
    name: "app",
    kind: "message",
    T: Axt
  }, {
    no: 5,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "requested_scopes",
    kind: "message",
    T: G$p,
    repeated: !0
  }, {
    no: 7,
    name: "granted_scopes",
    kind: "message",
    T: G$p,
    repeated: !0
  }, {
    no: 8,
    name: "existing_installation",
    kind: "message",
    T: cTy
  }, {
    no: 10,
    name: "app_website_url",
    kind: "scalar",
    T: 9
  }]),
  cTy = S.makeMessageType("origin.v1.ExistingInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_selection_mode",
    kind: "enum",
    T: S.getEnumType(Lbr)
  }, {
    no: 3,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  lTy = S.makeMessageType("origin.v1.AppMetadata", () => [{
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
    T: Gea
  }]),
  uTy = S.makeMessageType("origin.v1.GetAppMetadataRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  dTy = S.makeMessageType("origin.v1.GetAppMetadataResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: lTy
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: $$p
  }]),
  hTy = S.makeMessageType("origin.v1.SuspendInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  pTy = S.makeMessageType("origin.v1.SuspendInstallationResponse", []),
  mTy = S.makeMessageType("origin.v1.UnsuspendInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  gTy = S.makeMessageType("origin.v1.UnsuspendInstallationResponse", []),
  fTy = S.makeMessageType("origin.v1.ListRepoInstallationsRequest", () => [{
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
  vTy = S.makeMessageType("origin.v1.ListRepoInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: W$p,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  _Ty = S.makeMessageType("origin.v1.RequestAppInstallRequest", () => [{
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
  bTy = S.makeMessageType("origin.v1.RequestAppInstallResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: S.getEnumType(f1y)
  }, {
    no: 2,
    name: "cool_down_expires_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  yTy = S.makeMessageType("origin.v1.GetMyAppInstallRequestRequest", () => [{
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
  STy = S.makeMessageType("origin.v1.GetMyAppInstallRequestResponse", () => [{
    no: 1,
    name: "has_pending_request",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "pending_repo_selection_mode",
    kind: "enum",
    T: S.getEnumType(Lbr)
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
  kTy = S.makeMessageType("origin.v1.CancelMyAppInstallRequestRequest", () => [{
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
  wTy = S.makeMessageType("origin.v1.CancelMyAppInstallRequestResponse", () => [{
    no: 1,
    name: "canceled",
    kind: "scalar",
    T: 8
  }]),
  CTy = S.makeMessageType("origin.v1.AppInstallRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "requester",
    kind: "message",
    T: RB
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  TTy = S.makeMessageType("origin.v1.AppInstallRequestGroup", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: Axt
  }, {
    no: 2,
    name: "requests",
    kind: "message",
    T: CTy,
    repeated: !0
  }, {
    no: 3,
    name: "requested_repo_selection_mode",
    kind: "enum",
    T: S.getEnumType(Lbr)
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
    T: ETy,
    repeated: !0
  }]),
  ETy = S.makeMessageType("origin.v1.AppInstallRequestedRepo", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: Tc
  }]),
  ITy = S.makeMessageType("origin.v1.ListAppInstallRequestsRequest", () => [{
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
  xTy = S.makeMessageType("origin.v1.ListAppInstallRequestsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: TTy,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  ATy = S.makeMessageType("origin.v1.DenyAppInstallRequestsRequest", () => [{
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
  RTy = S.makeMessageType("origin.v1.DenyAppInstallRequestsResponse", () => [{
    no: 1,
    name: "denied_count",
    kind: "scalar",
    T: 13
  }]),
  MTy = S.makeMessageType("origin.v1.PreviewAppUserConfirmationRequest", () => [{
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
  DTy = S.makeMessageType("origin.v1.AppUserConfirmationDisclosure", () => [{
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
  PTy = S.makeMessageType("origin.v1.PreviewAppUserConfirmationResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: Axt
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
    T: DTy
  }]),
  LTy = S.makeMessageType("origin.v1.ListAppUserConfirmationInstallationsRequest", () => [{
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
  NTy = S.makeMessageType("origin.v1.AppUserConfirmationInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "namespace",
    kind: "message",
    T: Ppe
  }]),
  OTy = S.makeMessageType("origin.v1.ListAppUserConfirmationInstallationsResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: Axt
  }, {
    no: 2,
    name: "installations",
    kind: "message",
    T: NTy,
    repeated: !0
  }]),
  FTy = S.makeMessageType("origin.v1.ConfirmAppUserConfirmationRequest", () => [{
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
  BTy = S.makeMessageType("origin.v1.ConfirmAppUserConfirmationResponse", () => [{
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
I(), yi(), EH();