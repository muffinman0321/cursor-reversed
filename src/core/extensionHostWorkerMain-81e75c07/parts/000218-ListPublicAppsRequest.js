ListPublicAppsRequest = proto3.makeMessageType("origin.v1.ListPublicAppsRequest", () => [{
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
  ListPublicAppsResponse = proto3.makeMessageType("origin.v1.ListPublicAppsResponse", () => [{
    no: 1,
    name: "apps",
    kind: "message",
    T: AppDisplayMetadata,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  Installation = proto3.makeMessageType("origin.v1.Installation", () => [{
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
    T: proto3.getEnumType(RepoSelectionMode)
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
    T: ActorWithDisplay
  }, {
    no: 12,
    name: "updated_by",
    kind: "message",
    T: ActorWithDisplay,
    opt: !0
  }, {
    no: 13,
    name: "suspended_by",
    kind: "message",
    T: ActorWithDisplay,
    opt: !0
  }]),
  InstallationReference = proto3.makeMessageType("origin.v1.InstallationReference", () => [{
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
    T: AppDisplayMetadata
  }]),
  CreateInstallationRequest = proto3.makeMessageType("origin.v1.CreateInstallationRequest", () => [{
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
  CreateInstallationResponse = proto3.makeMessageType("origin.v1.CreateInstallationResponse", () => [{
    no: 1,
    name: "installation",
    kind: "message",
    T: Installation
  }, {
    no: 2,
    name: "installation_receipt",
    kind: "scalar",
    T: 9
  }]),
  GetInstallationRequest = proto3.makeMessageType("origin.v1.GetInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  GetInstallationResponse = proto3.makeMessageType("origin.v1.GetInstallationResponse", () => [{
    no: 1,
    name: "installation",
    kind: "message",
    T: Installation
  }]),
  ListNamespaceInstallationsRequest = proto3.makeMessageType("origin.v1.ListNamespaceInstallationsRequest", () => [{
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
  ListNamespaceInstallationsResponse = proto3.makeMessageType("origin.v1.ListNamespaceInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: Installation,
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
    T: InstallationReference,
    repeated: !0
  }]),
  UpdateAppRequest2 = proto3.makeMessageType("origin.v1.UpdateAppRequest", () => [{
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
    T: AppEventsReplace,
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
    T: AppInstallationRedirectUrisReplace,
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
    T: AppDefaultScopesReplace,
    opt: !0
  }, {
    no: 12,
    name: "workload_identity_policies",
    kind: "message",
    T: AppWorkloadIdentityPoliciesReplace,
    opt: !0
  }]),
  AppEventsReplace = proto3.makeMessageType("origin.v1.AppEventsReplace", () => [{
    no: 1,
    name: "events",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AppInstallationRedirectUrisReplace = proto3.makeMessageType("origin.v1.AppInstallationRedirectUrisReplace", () => [{
    no: 1,
    name: "installation_redirect_uris",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AppDefaultScopesReplace = proto3.makeMessageType("origin.v1.AppDefaultScopesReplace", () => [{
    no: 1,
    name: "scopes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AppWorkloadIdentityClaimMatcher = proto3.makeMessageType("origin.v1.AppWorkloadIdentityClaimMatcher", () => [{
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
  AppWorkloadIdentityPolicy = proto3.makeMessageType("origin.v1.AppWorkloadIdentityPolicy", () => [{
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
    T: AppWorkloadIdentityClaimMatcher,
    repeated: !0
  }, {
    no: 6,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AppWorkloadIdentityPoliciesReplace = proto3.makeMessageType("origin.v1.AppWorkloadIdentityPoliciesReplace", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: AppWorkloadIdentityPolicy,
    repeated: !0
  }]),
  SetAppWebhookDeliveryEnabledRequest = proto3.makeMessageType("origin.v1.SetAppWebhookDeliveryEnabledRequest", () => [{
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
  SetAppWebhookDeliveryEnabledResponse = proto3.makeMessageType("origin.v1.SetAppWebhookDeliveryEnabledResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: App2
  }, {
    no: 2,
    name: "transitioned",
    kind: "scalar",
    T: 8
  }]),
  SendAppWebhookTestDeliveryRequest = proto3.makeMessageType("origin.v1.SendAppWebhookTestDeliveryRequest", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }]),
  SendAppWebhookTestDeliveryResponse = proto3.makeMessageType("origin.v1.SendAppWebhookTestDeliveryResponse", () => [{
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
  SubmitAppForMarketplaceReviewRequest = proto3.makeMessageType("origin.v1.SubmitAppForMarketplaceReviewRequest", () => [{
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
  SubmitAppForMarketplaceReviewResponse = proto3.makeMessageType("origin.v1.SubmitAppForMarketplaceReviewResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: App2
  }]),
  CheckMarketplaceListingSlugRequest = proto3.makeMessageType("origin.v1.CheckMarketplaceListingSlugRequest", () => [{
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
  CheckMarketplaceListingSlugResponse = proto3.makeMessageType("origin.v1.CheckMarketplaceListingSlugResponse", () => [{
    no: 1,
    name: "availability",
    kind: "enum",
    T: proto3.getEnumType(MarketplaceListingSlugAvailability)
  }, {
    no: 2,
    name: "existing_slug",
    kind: "scalar",
    T: 9
  }]),
  UpdateAppResponse2 = proto3.makeMessageType("origin.v1.UpdateAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: App2
  }]),
  SetAppVisibilityRequest = proto3.makeMessageType("origin.v1.SetAppVisibilityRequest", () => [{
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
  SetAppVisibilityResponse = proto3.makeMessageType("origin.v1.SetAppVisibilityResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: App2
  }]),
  SetAppIconRequest = proto3.makeMessageType("origin.v1.SetAppIconRequest", () => [{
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
  SetAppIconResponse = proto3.makeMessageType("origin.v1.SetAppIconResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: App2
  }]),
  DeleteAppRequest = proto3.makeMessageType("origin.v1.DeleteAppRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  DeleteAppResponse = proto3.makeMessageType("origin.v1.DeleteAppResponse", []),
  DeleteInstallationRequest = proto3.makeMessageType("origin.v1.DeleteInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  DeleteInstallationResponse = proto3.makeMessageType("origin.v1.DeleteInstallationResponse", []),
  PreviewAppInstallationOptions = proto3.makeMessageType("origin.v1.PreviewAppInstallationOptions", () => [{
    no: 1,
    name: "include_granted_scopes",
    kind: "scalar",
    T: 8
  }]),
  PreviewAppInstallationRequest = proto3.makeMessageType("origin.v1.PreviewAppInstallationRequest", () => [{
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
    T: PreviewAppInstallationOptions
  }]),
  PreviewAppInstallationScope = proto3.makeMessageType("origin.v1.PreviewAppInstallationScope", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }]),
  PreviewAppInstallationResponse = proto3.makeMessageType("origin.v1.PreviewAppInstallationResponse", () => [{
    no: 12,
    name: "app",
    kind: "message",
    T: AppDisplayMetadata
  }, {
    no: 5,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "requested_scopes",
    kind: "message",
    T: PreviewAppInstallationScope,
    repeated: !0
  }, {
    no: 7,
    name: "granted_scopes",
    kind: "message",
    T: PreviewAppInstallationScope,
    repeated: !0
  }, {
    no: 8,
    name: "existing_installation",
    kind: "message",
    T: ExistingInstallation
  }, {
    no: 10,
    name: "app_website_url",
    kind: "scalar",
    T: 9
  }]),
  ExistingInstallation = proto3.makeMessageType("origin.v1.ExistingInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_selection_mode",
    kind: "enum",
    T: proto3.getEnumType(RepoSelectionMode)
  }, {
    no: 3,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AppMetadata = proto3.makeMessageType("origin.v1.AppMetadata", () => [{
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
    T: AppMarketplaceListing
  }]),
  GetAppMetadataRequest = proto3.makeMessageType("origin.v1.GetAppMetadataRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  GetAppMetadataResponse = proto3.makeMessageType("origin.v1.GetAppMetadataResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: AppMetadata
  }, {
    no: 2,
    name: "stats",
    kind: "message",
    T: AppStats
  }]),
  SuspendInstallationRequest = proto3.makeMessageType("origin.v1.SuspendInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  SuspendInstallationResponse = proto3.makeMessageType("origin.v1.SuspendInstallationResponse", []),
  UnsuspendInstallationRequest = proto3.makeMessageType("origin.v1.UnsuspendInstallationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  UnsuspendInstallationResponse = proto3.makeMessageType("origin.v1.UnsuspendInstallationResponse", []),
  ListRepoInstallationsRequest = proto3.makeMessageType("origin.v1.ListRepoInstallationsRequest", () => [{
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
  ListRepoInstallationsResponse = proto3.makeMessageType("origin.v1.ListRepoInstallationsResponse", () => [{
    no: 1,
    name: "installations",
    kind: "message",
    T: InstallationReference,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  RequestAppInstallRequest = proto3.makeMessageType("origin.v1.RequestAppInstallRequest", () => [{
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
  RequestAppInstallResponse = proto3.makeMessageType("origin.v1.RequestAppInstallResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(AppInstallRequestOutcome)
  }, {
    no: 2,
    name: "cool_down_expires_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetMyAppInstallRequestRequest = proto3.makeMessageType("origin.v1.GetMyAppInstallRequestRequest", () => [{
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
  GetMyAppInstallRequestResponse = proto3.makeMessageType("origin.v1.GetMyAppInstallRequestResponse", () => [{
    no: 1,
    name: "has_pending_request",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "pending_repo_selection_mode",
    kind: "enum",
    T: proto3.getEnumType(RepoSelectionMode)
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
  CancelMyAppInstallRequestRequest = proto3.makeMessageType("origin.v1.CancelMyAppInstallRequestRequest", () => [{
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
  CancelMyAppInstallRequestResponse = proto3.makeMessageType("origin.v1.CancelMyAppInstallRequestResponse", () => [{
    no: 1,
    name: "canceled",
    kind: "scalar",
    T: 8
  }]),
  AppInstallRequest = proto3.makeMessageType("origin.v1.AppInstallRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "requester",
    kind: "message",
    T: ActorWithDisplay
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  AppInstallRequestGroup = proto3.makeMessageType("origin.v1.AppInstallRequestGroup", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: AppDisplayMetadata
  }, {
    no: 2,
    name: "requests",
    kind: "message",
    T: AppInstallRequest,
    repeated: !0
  }, {
    no: 3,
    name: "requested_repo_selection_mode",
    kind: "enum",
    T: proto3.getEnumType(RepoSelectionMode)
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
    T: AppInstallRequestedRepo,
    repeated: !0
  }]),
  AppInstallRequestedRepo = proto3.makeMessageType("origin.v1.AppInstallRequestedRepo", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  ListAppInstallRequestsRequest = proto3.makeMessageType("origin.v1.ListAppInstallRequestsRequest", () => [{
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
  ListAppInstallRequestsResponse = proto3.makeMessageType("origin.v1.ListAppInstallRequestsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: AppInstallRequestGroup,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  DenyAppInstallRequestsRequest = proto3.makeMessageType("origin.v1.DenyAppInstallRequestsRequest", () => [{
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
  DenyAppInstallRequestsResponse = proto3.makeMessageType("origin.v1.DenyAppInstallRequestsResponse", () => [{
    no: 1,
    name: "denied_count",
    kind: "scalar",
    T: 13
  }]),
  PreviewAppUserConfirmationRequest = proto3.makeMessageType("origin.v1.PreviewAppUserConfirmationRequest", () => [{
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
  AppUserConfirmationDisclosure = proto3.makeMessageType("origin.v1.AppUserConfirmationDisclosure", () => [{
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
  PreviewAppUserConfirmationResponse = proto3.makeMessageType("origin.v1.PreviewAppUserConfirmationResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: AppDisplayMetadata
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
    T: AppUserConfirmationDisclosure
  }]),
  ListAppUserConfirmationInstallationsRequest = proto3.makeMessageType("origin.v1.ListAppUserConfirmationInstallationsRequest", () => [{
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
  AppUserConfirmationInstallation = proto3.makeMessageType("origin.v1.AppUserConfirmationInstallation", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "namespace",
    kind: "message",
    T: OriginNamespace
  }]),
  ListAppUserConfirmationInstallationsResponse = proto3.makeMessageType("origin.v1.ListAppUserConfirmationInstallationsResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: AppDisplayMetadata
  }, {
    no: 2,
    name: "installations",
    kind: "message",
    T: AppUserConfirmationInstallation,
    repeated: !0
  }]),
  ConfirmAppUserConfirmationRequest = proto3.makeMessageType("origin.v1.ConfirmAppUserConfirmationRequest", () => [{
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
  ConfirmAppUserConfirmationResponse = proto3.makeMessageType("origin.v1.ConfirmAppUserConfirmationResponse", () => [{
    no: 1,
    name: "confirmation_receipt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }]),
  AtlasFreshness = proto3.makeEnum("origin.v1.AtlasFreshness", [{
    no: 0,
    name: "ATLAS_FRESHNESS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ATLAS_FRESHNESS_EAGER",
    localName: "EAGER"
  }, {
    no: 2,
    name: "ATLAS_FRESHNESS_BALANCED",
    localName: "BALANCED"
  }, {
    no: 3,
    name: "ATLAS_FRESHNESS_RELAXED",
    localName: "RELAXED"
  }, {
    no: 4,
    name: "ATLAS_FRESHNESS_MANUAL",
    localName: "MANUAL"
  }]),
  GetAtlasNodeRequest = proto3.makeMessageType("origin.v1.GetAtlasNodeRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  AtlasNodeLayerContent = proto3.makeMessageType("origin.v1.AtlasNodeLayerContent", () => [{
    no: 1,
    name: "layer",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content_markdown",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "digest_json",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "last_gen_at",
    kind: "scalar",
    T: 9
  }]),
  GetAtlasNodeResponse = proto3.makeMessageType("origin.v1.GetAtlasNodeResponse", () => [{
    no: 1,
    name: "last_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "layers",
    kind: "message",
    T: AtlasNodeLayerContent,
    repeated: !0
  }]),
  AtlasLayerStatus = proto3.makeMessageType("origin.v1.AtlasLayerStatus", () => [{
    no: 1,
    name: "layer",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "generated_nodes",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "pending_nodes",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "last_gen_at",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "failed_nodes",
    kind: "scalar",
    T: 5
  }]),
  GetAtlasRepoStatusRequest = proto3.makeMessageType("origin.v1.GetAtlasRepoStatusRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  GetAtlasRepoStatusResponse = proto3.makeMessageType("origin.v1.GetAtlasRepoStatusResponse", () => [{
    no: 1,
    name: "configured",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "node_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "layers",
    kind: "message",
    T: AtlasLayerStatus,
    repeated: !0
  }, {
    no: 6,
    name: "refreshing",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "freshness",
    kind: "enum",
    T: proto3.getEnumType(AtlasFreshness)
  }]),
  SetAtlasRepoConfigRequest = proto3.makeMessageType("origin.v1.SetAtlasRepoConfigRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "enabled_layers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "freshness",
    kind: "enum",
    T: proto3.getEnumType(AtlasFreshness)
  }]),
  SetAtlasRepoConfigResponse = proto3.makeMessageType("origin.v1.SetAtlasRepoConfigResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: GetAtlasRepoStatusResponse
  }]),
  RefreshAtlasRepoRequest = proto3.makeMessageType("origin.v1.RefreshAtlasRepoRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  RefreshAtlasRepoResponse = proto3.makeMessageType("origin.v1.RefreshAtlasRepoResponse", () => [{
    no: 1,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }]),
  ListAtlasNodePathsRequest = proto3.makeMessageType("origin.v1.ListAtlasNodePathsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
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
  AtlasNodePathEntry = proto3.makeMessageType("origin.v1.AtlasNodePathEntry", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagram_kinds",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ListAtlasNodePathsResponse = proto3.makeMessageType("origin.v1.ListAtlasNodePathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entries",
    kind: "message",
    T: AtlasNodePathEntry,
    repeated: !0
  }]),
  RulesetEnforcement = proto3.makeEnum("origin.v1.RulesetEnforcement", [{
    no: 0,
    name: "RULESET_ENFORCEMENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RULESET_ENFORCEMENT_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "RULESET_ENFORCEMENT_EVALUATE",
    localName: "EVALUATE"
  }, {
    no: 3,
    name: "RULESET_ENFORCEMENT_DISABLED",
    localName: "DISABLED"
  }]),
  RulesetKind = proto3.makeEnum("origin.v1.RulesetKind", [{
    no: 0,
    name: "RULESET_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RULESET_KIND_MERGE_BRANCH",
    localName: "MERGE_BRANCH"
  }, {
    no: 2,
    name: "RULESET_KIND_PUSH_BRANCH",
    localName: "PUSH_BRANCH"
  }, {
    no: 3,
    name: "RULESET_KIND_PUSH_TAG",
    localName: "PUSH_TAG"
  }, {
    no: 4,
    name: "RULESET_KIND_PUSH_REPOSITORY",
    localName: "PUSH_REPOSITORY"
  }]),
  RulesetBypassMode = proto3.makeEnum("origin.v1.RulesetBypassMode", [{
    no: 0,
    name: "RULESET_BYPASS_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RULESET_BYPASS_MODE_ALWAYS",
    localName: "ALWAYS"
  }, {
    no: 2,
    name: "RULESET_BYPASS_MODE_PULL_REQUEST_ONLY",
    localName: "PULL_REQUEST_ONLY"
  }]),
  RulesetBypassActorKind = proto3.makeEnum("origin.v1.RulesetBypassActorKind", [{
    no: 0,
    name: "RULESET_BYPASS_ACTOR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RULESET_BYPASS_ACTOR_KIND_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "RULESET_BYPASS_ACTOR_KIND_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "RULESET_BYPASS_ACTOR_KIND_APP",
    localName: "APP"
  }, {
    no: 6,
    name: "RULESET_BYPASS_ACTOR_KIND_ORIGIN_ROLE",
    localName: "ORIGIN_ROLE"
  }]),
  RulesetRule = proto3.makeMessageType("origin.v1.RulesetRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rule_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "parameters",
    kind: "message",
    T: Struct
  }]),
  RulesetBypassActor = proto3.makeMessageType("origin.v1.RulesetBypassActor", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bypass_mode",
    kind: "enum",
    T: proto3.getEnumType(RulesetBypassMode)
  }, {
    no: 3,
    name: "actor_kind",
    kind: "enum",
    T: proto3.getEnumType(RulesetBypassActorKind)
  }, {
    no: 4,
    name: "actor_payload",
    kind: "message",
    T: Struct
  }]),
  Ruleset = proto3.makeMessageType("origin.v1.Ruleset", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "enforcement",
    kind: "enum",
    T: proto3.getEnumType(RulesetEnforcement)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(RulesetKind)
  }, {
    no: 7,
    name: "included_ref_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "excluded_ref_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "rules",
    kind: "message",
    T: RulesetRule,
    repeated: !0
  }, {
    no: 10,
    name: "bypass_actors",
    kind: "message",
    T: RulesetBypassActor,
    repeated: !0
  }]),
  RulesetRuleInput = proto3.makeMessageType("origin.v1.RulesetRuleInput", () => [{
    no: 1,
    name: "rule_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: Struct
  }]),
  RulesetBypassActorInput = proto3.makeMessageType("origin.v1.RulesetBypassActorInput", () => [{
    no: 1,
    name: "bypass_mode",
    kind: "enum",
    T: proto3.getEnumType(RulesetBypassMode)
  }, {
    no: 2,
    name: "actor_kind",
    kind: "enum",
    T: proto3.getEnumType(RulesetBypassActorKind)
  }, {
    no: 3,
    name: "actor_payload",
    kind: "message",
    T: Struct
  }]),
  ListRulesetsRequest = proto3.makeMessageType("origin.v1.ListRulesetsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  ListRulesetsResponse = proto3.makeMessageType("origin.v1.ListRulesetsResponse", () => [{
    no: 1,
    name: "rulesets",
    kind: "message",
    T: Ruleset,
    repeated: !0
  }]),
  GetRulesetRequest = proto3.makeMessageType("origin.v1.GetRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  GetRulesetResponse = proto3.makeMessageType("origin.v1.GetRulesetResponse", () => [{
    no: 1,
    name: "ruleset",
    kind: "message",
    T: Ruleset
  }]),
  UpsertRulesetRequest = proto3.makeMessageType("origin.v1.UpsertRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "enforcement",
    kind: "enum",
    T: proto3.getEnumType(RulesetEnforcement)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(RulesetKind)
  }, {
    no: 7,
    name: "included_ref_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "excluded_ref_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "rules",
    kind: "message",
    T: RulesetRuleInput,
    repeated: !0
  }, {
    no: 10,
    name: "bypass_actors",
    kind: "message",
    T: RulesetBypassActorInput,
    repeated: !0
  }]),
  UpsertRulesetResponse = proto3.makeMessageType("origin.v1.UpsertRulesetResponse", () => [{
    no: 1,
    name: "ruleset",
    kind: "message",
    T: Ruleset
  }]),
  DeleteRulesetRequest = proto3.makeMessageType("origin.v1.DeleteRulesetRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteRulesetResponse = proto3.makeMessageType("origin.v1.DeleteRulesetResponse", () => [{
    no: 1,
    name: "ruleset_id",
    kind: "scalar",
    T: 9
  }]),
  Label = proto3.makeMessageType("origin.v1.Label", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "color",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }]),
  CreateLabelRequest = proto3.makeMessageType("origin.v1.CreateLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "color",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateLabelResponse = proto3.makeMessageType("origin.v1.CreateLabelResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: Label
  }]),
  UpdateLabelRequest = proto3.makeMessageType("origin.v1.UpdateLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "color",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateLabelResponse = proto3.makeMessageType("origin.v1.UpdateLabelResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: Label
  }]),
  DeleteLabelRequest = proto3.makeMessageType("origin.v1.DeleteLabelRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteLabelResponse = proto3.makeMessageType("origin.v1.DeleteLabelResponse", []),
  ListLabelsRequest = proto3.makeMessageType("origin.v1.ListLabelsRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "search_query",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListLabelsResponse = proto3.makeMessageType("origin.v1.ListLabelsResponse", () => [{
    no: 1,
    name: "labels",
    kind: "message",
    T: Label,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetLabelByNameRequest = proto3.makeMessageType("origin.v1.GetLabelByNameRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  GetLabelByNameResponse = proto3.makeMessageType("origin.v1.GetLabelByNameResponse", () => [{
    no: 1,
    name: "label",
    kind: "message",
    T: Label,
    opt: !0
  }]),
  AddLabelToChangeRequest = proto3.makeMessageType("origin.v1.AddLabelToChangeRequest", () => [{
    no: 1,
    name: "change",
    kind: "message",
    T: ChangeIdentifier
  }, {
    no: 2,
    name: "label_id",
    kind: "scalar",
    T: 9
  }]),
  AddLabelToChangeResponse = proto3.makeMessageType("origin.v1.AddLabelToChangeResponse", [])