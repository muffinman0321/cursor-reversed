T();
var Ctt = t.makeMessageType("origin.v1.GetChangeStackPageDataRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: Me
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
  Itt = t.makeMessageType("origin.v1.GetChangeStackPageDataResponse", () => [{
    no: 1,
    name: "mirror_status",
    kind: "enum",
    T: t.getEnumType(zC)
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: Att,
    repeated: !0
  }, {
    no: 3,
    name: "reviewer_candidates",
    kind: "message",
    T: xme
  }]),
  Att = t.makeMessageType("origin.v1.ChangeStackPageItem", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: vr
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: ul,
    repeated: !0
  }, {
    no: 3,
    name: "assignments",
    kind: "message",
    T: tc,
    repeated: !0
  }, {
    no: 4,
    name: "reviews",
    kind: "message",
    T: Yo,
    repeated: !0
  }, {
    no: 5,
    name: "mergeability",
    kind: "message",
    T: dG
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
T();
var Ntt = t.makeMessageType("origin.v1.GetReviewRequirementsRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: Me
  }]),
  Mtt = t.makeMessageType("origin.v1.GetReviewRequirementsResponse", () => [{
    no: 1,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mergeability",
    kind: "message",
    T: ace
  }, {
    no: 3,
    name: "gates",
    kind: "message",
    T: Dtt
  }, {
    no: 4,
    name: "code_review_gates",
    kind: "message",
    T: wtt,
    repeated: !0
  }, {
    no: 5,
    name: "approvals",
    kind: "message",
    T: xtt,
    repeated: !0
  }, {
    no: 6,
    name: "split_plan",
    kind: "message",
    T: Ott,
    opt: !0
  }]),
  Ott = t.makeMessageType("origin.v1.ReviewRequirementsSplitPlan", () => [{
    no: 1,
    name: "parts",
    kind: "message",
    T: Ptt,
    repeated: !0
  }, {
    no: 2,
    name: "notes",
    kind: "message",
    T: btt,
    repeated: !0
  }, {
    no: 3,
    name: "disabled_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Ptt = t.makeMessageType("origin.v1.ReviewRequirementsSplitPart", () => [{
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
  btt = t.makeMessageType("origin.v1.ReviewRequirementsSplitNote", () => [{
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
  Dtt = t.makeMessageType("origin.v1.ReviewRequirementsGates", () => [{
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
    T: Utt,
    repeated: !0
  }, {
    no: 5,
    name: "gates_required",
    kind: "scalar",
    T: 8
  }]),
  Utt = t.makeMessageType("origin.v1.ReviewRequirementsGate", () => [{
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
  wtt = t.makeMessageType("origin.v1.ReviewRequirementsCodeReviewGate", () => [{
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
    T: Gtt,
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
    T: Ltt,
    opt: !0
  }]),
  Ltt = t.makeMessageType("origin.v1.ReviewRequirementsOwnershipExemption", () => [{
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
  Gtt = t.makeMessageType("origin.v1.ReviewRequirementsCodeReviewGateReport", () => [{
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
  xtt = t.makeMessageType("origin.v1.ReviewRequirementsApproval", () => [{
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
T();
var Btt = t.makeEnum("origin.v1.AppMarketplaceStatus", [{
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
  aI = t.makeEnum("origin.v1.RepoSelectionMode", [{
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
  Ftt = t.makeEnum("origin.v1.MarketplaceListingSlugAvailability", [{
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
  qtt = t.makeEnum("origin.v1.AppInstallRequestOutcome", [{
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
  rc = t.makeMessageType("origin.v1.App", () => [{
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
    T: ga
  }, {
    no: 18,
    name: "updated_by",
    kind: "message",
    T: ga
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
    T: gG
  }, {
    no: 22,
    name: "marketplace_listing_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 23,
    name: "marketplace_status",
    kind: "enum",
    T: t.getEnumType(Btt)
  }]),
  lce = t.makeMessageType("origin.v1.AppStats", () => [{
    no: 1,
    name: "installation_count",
    kind: "scalar",
    T: 13
  }]),
  mce = t.makeMessageType("origin.v1.AppSigningKey", () => [{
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
  Htt = t.makeMessageType("origin.v1.CreateAppRequest", () => [{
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
    T: vG,
    repeated: !0
  }, {
    no: 15,
    name: "is_public",
    kind: "scalar",
    T: 8
  }]),
  Vtt = t.makeMessageType("origin.v1.CreateAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: rc
  }]),
  Wtt = t.makeMessageType("origin.v1.GetAppRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  Ktt = t.makeMessageType("origin.v1.GetAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: rc
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: lce
  }, {
    no: 3,
    name: "signing_keys",
    kind: "message",
    T: mce,
    repeated: !0
  }, {
    no: 4,
    name: "workload_identity_policies",
    kind: "message",
    T: vG,
    repeated: !0
  }, {
    no: 5,
    name: "workload_identity_enabled",
    kind: "scalar",
    T: 8
  }]),
  $tt = t.makeMessageType("origin.v1.AddAppSigningKeyRequest", () => [{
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
  ztt = t.makeMessageType("origin.v1.AddAppSigningKeyResponse", () => [{
    no: 1,
    name: "key",
    kind: "message",
    T: mce
  }]),
  Ytt = t.makeMessageType("origin.v1.RevokeAppSigningKeyRequest", () => [{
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
  jtt = t.makeMessageType("origin.v1.RevokeAppSigningKeyResponse", []),
  Xtt = t.makeMessageType("origin.v1.ListNamespaceAppsRequest", () => [{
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
  Jtt = t.makeMessageType("origin.v1.ListNamespaceAppsResponse", () => [{
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "app_metadata",
    kind: "message",
    T: sc,
    repeated: !0
  }, {
    no: 4,
    name: "app_visibility",
    kind: "message",
    T: Qtt,
    repeated: !0
  }]),
  Qtt = t.makeMessageType("origin.v1.NamespaceAppVisibility", () => [{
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
  gG = t.makeMessageType("origin.v1.AppMarketplaceListing", () => [{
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
  sc = t.makeMessageType("origin.v1.AppDisplayMetadata", () => [{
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
    T: gG
  }, {
    no: 8,
    name: "owner_namespace",
    kind: "scalar",
    T: 9
  }]),
  Ztt = t.makeMessageType("origin.v1.ListPublicAppsRequest", () => [{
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
  ert = t.makeMessageType("origin.v1.ListPublicAppsResponse", () => [{
    no: 1,
    name: "apps",
    kind: "message",
    T: sc,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  kG = t.makeMessageType("origin.v1.Installation", () => [{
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
    T: t.getEnumType(aI)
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
    T: ga
  }, {
    no: 12,
    name: "updated_by",
    kind: "message",
    T: ga,
    opt: !0
  }, {
    no: 13,
    name: "suspended_by",
    kind: "message",
    T: ga,
    opt: !0
  }]),
  cce = t.makeMessageType("origin.v1.InstallationReference", () => [{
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
    T: sc
  }]),
  nrt = t.makeMessageType("origin.v1.CreateInstallationRequest", () => [{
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
  art = t.makeMessageType("origin.v1.CreateInstallationResponse", () => [{
    no: 1,
    name: "installation",
    kind: "message",
    T: kG
  }, {
    no: 2,
    name: "installation_receipt",
    kind: "scalar",
    T: 9
  }]),
  trt = t.makeMessageType("origin.v1.GetInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  rrt = t.makeMessageType("origin.v1.GetInstallationResponse", () => [{
    no: 1,
    name: "installation",
    kind: "message",
    T: kG
  }]),
  srt = t.makeMessageType("origin.v1.ListNamespaceInstallationsRequest", () => [{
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
  ort = t.makeMessageType("origin.v1.ListNamespaceInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: kG,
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
    T: cce,
    repeated: !0
  }]),
  irt = t.makeMessageType("origin.v1.UpdateAppRequest", () => [{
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
    T: lrt,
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
    T: mrt,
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
    T: crt,
    opt: !0
  }, {
    no: 12,
    name: "workload_identity_policies",
    kind: "message",
    T: urt,
    opt: !0
  }]),
  lrt = t.makeMessageType("origin.v1.AppEventsReplace", () => [{
    no: 1,
    name: "events",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  mrt = t.makeMessageType("origin.v1.AppInstallationRedirectUrisReplace", () => [{
    no: 1,
    name: "installation_redirect_uris",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  crt = t.makeMessageType("origin.v1.AppDefaultScopesReplace", () => [{
    no: 1,
    name: "scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  drt = t.makeMessageType("origin.v1.AppWorkloadIdentityClaimMatcher", () => [{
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
  vG = t.makeMessageType("origin.v1.AppWorkloadIdentityPolicy", () => [{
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
    T: drt,
    repeated: !0
  }, {
    no: 6,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  urt = t.makeMessageType("origin.v1.AppWorkloadIdentityPoliciesReplace", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: vG,
    repeated: !0
  }]),
  prt = t.makeMessageType("origin.v1.SetAppWebhookDeliveryEnabledRequest", () => [{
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
  _rt = t.makeMessageType("origin.v1.SetAppWebhookDeliveryEnabledResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: rc
  }, {
    no: 2,
    name: "transitioned",
    kind: "scalar",
    T: 8
  }]),
  Trt = t.makeMessageType("origin.v1.SendAppWebhookTestDeliveryRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }]),
  grt = t.makeMessageType("origin.v1.SendAppWebhookTestDeliveryResponse", () => [{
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
  krt = t.makeMessageType("origin.v1.SubmitAppForMarketplaceReviewRequest", () => [{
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
  vrt = t.makeMessageType("origin.v1.SubmitAppForMarketplaceReviewResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: rc
  }]),
  hrt = t.makeMessageType("origin.v1.CheckMarketplaceListingSlugRequest", () => [{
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
  frt = t.makeMessageType("origin.v1.CheckMarketplaceListingSlugResponse", () => [{
    no: 1,
    name: "availability",
    kind: "enum",
    T: t.getEnumType(Ftt)
  }, {
    no: 2,
    name: "existing_slug",
    kind: "scalar",
    T: 9
  }]),
  Ert = t.makeMessageType("origin.v1.UpdateAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: rc
  }]),
  Rrt = t.makeMessageType("origin.v1.SetAppVisibilityRequest", () => [{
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
  Srt = t.makeMessageType("origin.v1.SetAppVisibilityResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: rc
  }]),
  yrt = t.makeMessageType("origin.v1.SetAppIconRequest", () => [{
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
  Crt = t.makeMessageType("origin.v1.SetAppIconResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: rc
  }]),
  Irt = t.makeMessageType("origin.v1.DeleteAppRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  Art = t.makeMessageType("origin.v1.DeleteAppResponse", []),
  Nrt = t.makeMessageType("origin.v1.DeleteInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  Mrt = t.makeMessageType("origin.v1.DeleteInstallationResponse", []),
  Ort = t.makeMessageType("origin.v1.PreviewAppInstallationOptions", () => [{
    no: 1,
    name: "include_granted_scopes",
    kind: "scalar",
    T: 8
  }]),
  Prt = t.makeMessageType("origin.v1.PreviewAppInstallationRequest", () => [{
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
    T: Ort
  }]),
  dce = t.makeMessageType("origin.v1.PreviewAppInstallationScope", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }]),
  brt = t.makeMessageType("origin.v1.PreviewAppInstallationResponse", () => [{
    no: 12,
    name: "app",
    kind: "message",
    T: sc
  }, {
    no: 5,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "requested_scopes",
    kind: "message",
    T: dce,
    repeated: !0
  }, {
    no: 7,
    name: "granted_scopes",
    kind: "message",
    T: dce,
    repeated: !0
  }, {
    no: 8,
    name: "existing_installation",
    kind: "message",
    T: Drt
  }, {
    no: 10,
    name: "app_website_url",
    kind: "scalar",
    T: 9
  }]),
  Drt = t.makeMessageType("origin.v1.ExistingInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_selection_mode",
    kind: "enum",
    T: t.getEnumType(aI)
  }, {
    no: 3,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Urt = t.makeMessageType("origin.v1.AppMetadata", () => [{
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
    T: gG
  }]),
  wrt = t.makeMessageType("origin.v1.GetAppMetadataRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  Lrt = t.makeMessageType("origin.v1.GetAppMetadataResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: Urt
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: lce
  }]),
  Grt = t.makeMessageType("origin.v1.SuspendInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  xrt = t.makeMessageType("origin.v1.SuspendInstallationResponse", []),
  Brt = t.makeMessageType("origin.v1.UnsuspendInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  Frt = t.makeMessageType("origin.v1.UnsuspendInstallationResponse", []),
  qrt = t.makeMessageType("origin.v1.ListRepoInstallationsRequest", () => [{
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
  Hrt = t.makeMessageType("origin.v1.ListRepoInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: cce,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  Vrt = t.makeMessageType("origin.v1.RequestAppInstallRequest", () => [{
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
  Wrt = t.makeMessageType("origin.v1.RequestAppInstallResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(qtt)
  }, {
    no: 2,
    name: "cool_down_expires_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Krt = t.makeMessageType("origin.v1.GetMyAppInstallRequestRequest", () => [{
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
  $rt = t.makeMessageType("origin.v1.GetMyAppInstallRequestResponse", () => [{
    no: 1,
    name: "has_pending_request",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "pending_repo_selection_mode",
    kind: "enum",
    T: t.getEnumType(aI)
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
  zrt = t.makeMessageType("origin.v1.CancelMyAppInstallRequestRequest", () => [{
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
  Yrt = t.makeMessageType("origin.v1.CancelMyAppInstallRequestResponse", () => [{
    no: 1,
    name: "canceled",
    kind: "scalar",
    T: 8
  }]),
  jrt = t.makeMessageType("origin.v1.AppInstallRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "requester",
    kind: "message",
    T: ga
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  Xrt = t.makeMessageType("origin.v1.AppInstallRequestGroup", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: sc
  }, {
    no: 2,
    name: "requests",
    kind: "message",
    T: jrt,
    repeated: !0
  }, {
    no: 3,
    name: "requested_repo_selection_mode",
    kind: "enum",
    T: t.getEnumType(aI)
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
    T: Jrt,
    repeated: !0
  }]),
  Jrt = t.makeMessageType("origin.v1.AppInstallRequestedRepo", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: ne
  }]),
  Qrt = t.makeMessageType("origin.v1.ListAppInstallRequestsRequest", () => [{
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
  Zrt = t.makeMessageType("origin.v1.ListAppInstallRequestsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: Xrt,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  est = t.makeMessageType("origin.v1.DenyAppInstallRequestsRequest", () => [{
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
  nst = t.makeMessageType("origin.v1.DenyAppInstallRequestsResponse", () => [{
    no: 1,
    name: "denied_count",
    kind: "scalar",
    T: 13
  }]),
  ast = t.makeMessageType("origin.v1.PreviewAppUserConfirmationRequest", () => [{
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
  tst = t.makeMessageType("origin.v1.AppUserConfirmationDisclosure", () => [{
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
  rst = t.makeMessageType("origin.v1.PreviewAppUserConfirmationResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: sc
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
    T: tst
  }]),
  sst = t.makeMessageType("origin.v1.ListAppUserConfirmationInstallationsRequest", () => [{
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
  ost = t.makeMessageType("origin.v1.AppUserConfirmationInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "namespace",
    kind: "message",
    T: Br
  }]),
  ist = t.makeMessageType("origin.v1.ListAppUserConfirmationInstallationsResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: sc
  }, {
    no: 2,
    name: "installations",
    kind: "message",
    T: ost,
    repeated: !0
  }]),
  lst = t.makeMessageType("origin.v1.ConfirmAppUserConfirmationRequest", () => [{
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
  mst = t.makeMessageType("origin.v1.ConfirmAppUserConfirmationResponse", () => [{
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
T();