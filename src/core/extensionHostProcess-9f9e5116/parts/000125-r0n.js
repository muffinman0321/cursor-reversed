r0n = t.makeMessageType("aiserver.v1.SetOrganizationIdentityProviderAllowDomainJoinRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identity_provider_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "allow_domain_join",
    kind: "scalar",
    T: 8
  }]),
  s0n = t.makeMessageType("aiserver.v1.AddOrganizationIdentityProviderDomainJoinRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identity_provider_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "domain",
    kind: "scalar",
    T: 9
  }]),
  o0n = t.makeMessageType("aiserver.v1.RemoveOrganizationIdentityProviderDomainJoinRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identity_provider_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "domain",
    kind: "scalar",
    T: 9
  }]),
  qy = t.makeMessageType("aiserver.v1.UpdateOrganizationIdentityProviderResponse", () => [{
    no: 1,
    name: "provider",
    kind: "message",
    T: kne
  }]),
  i0n = t.makeMessageType("aiserver.v1.MergeOrganizationIdentityProviderRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_identity_provider_public_id",
    kind: "scalar",
    T: 9
  }]),
  l0n = t.makeMessageType("aiserver.v1.MergeOrganizationIdentityProviderResponse", () => [{
    no: 1,
    name: "request_public_id",
    kind: "scalar",
    T: 9
  }]),
  m0n = t.makeMessageType("aiserver.v1.PreflightMergeOrganizationIdentityProviderRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_identity_provider_public_id",
    kind: "scalar",
    T: 9
  }]),
  c0n = t.makeMessageType("aiserver.v1.OrganizationMergeIdpBlocker", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  d0n = t.makeMessageType("aiserver.v1.PreflightMergeOrganizationIdentityProviderResponse", () => [{
    no: 1,
    name: "can_merge",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "blockers",
    kind: "message",
    T: c0n,
    repeated: !0
  }]),
  vne = t.makeMessageType("aiserver.v1.OrganizationMergeIdpRequestInfo", () => [{
    no: 1,
    name: "request_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "current_phase",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "source_identity_provider_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "target_identity_provider_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "total_users",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "processed_users",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "moved_membership_count",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "skipped_membership_count",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "failed_membership_count",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "last_error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "started_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 14,
    name: "completed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 15,
    name: "source_deletion_eligible_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  u0n = t.makeMessageType("aiserver.v1.GetOrganizationMergeIdpRequestRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_public_id",
    kind: "scalar",
    T: 9
  }]),
  p0n = t.makeMessageType("aiserver.v1.GetOrganizationMergeIdpRequestResponse", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: vne
  }]),
  _0n = t.makeMessageType("aiserver.v1.ListOrganizationMergeIdpRequestsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  T0n = t.makeMessageType("aiserver.v1.ListOrganizationMergeIdpRequestsResponse", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: vne,
    repeated: !0
  }]),
  g0n = t.makeMessageType("aiserver.v1.MoveOrganizationMemberToTeamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "destination_team_id",
    kind: "scalar",
    T: 5
  }]),
  k0n = t.makeMessageType("aiserver.v1.MoveOrganizationMemberToTeamResponse", () => [{
    no: 1,
    name: "moved",
    kind: "scalar",
    T: 8
  }]),
  v0n = t.makeMessageType("aiserver.v1.SetOrganizationMemberTeamsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "team_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  h0n = t.makeMessageType("aiserver.v1.SetOrganizationMemberTeamsResponse", () => [{
    no: 1,
    name: "changed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "added_team_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 3,
    name: "removed_team_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  f0n = t.makeMessageType("aiserver.v1.RemoveOrganizationMemberRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  E0n = t.makeMessageType("aiserver.v1.RemoveOrganizationMemberResponse", () => [{
    no: 1,
    name: "removed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "removed_team_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  hne = t.makeMessageType("aiserver.v1.OrganizationMemberTeamMove", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "destination_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "destination_team_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  R0n = t.makeMessageType("aiserver.v1.BulkMoveOrganizationMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "moves",
    kind: "message",
    T: hne,
    repeated: !0
  }]),
  S0n = t.makeMessageType("aiserver.v1.BulkOrganizationMemberMoveResult", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  y0n = t.makeMessageType("aiserver.v1.BulkMoveOrganizationMembersResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: S0n,
    repeated: !0
  }]),
  C0n = t.makeMessageType("aiserver.v1.StartBulkMoveOrganizationMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "moves",
    kind: "message",
    T: hne,
    repeated: !0
  }]),
  I0n = t.makeMessageType("aiserver.v1.StartBulkMoveOrganizationMembersResponse", () => [{
    no: 1,
    name: "job_handle",
    kind: "scalar",
    T: 9
  }]),
  A0n = t.makeMessageType("aiserver.v1.GetBackgroundJobRequest", () => [{
    no: 1,
    name: "job_handle",
    kind: "scalar",
    T: 9
  }]),
  N0n = t.makeMessageType("aiserver.v1.BackgroundJobStatus", () => [{
    no: 1,
    name: "phase",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "percent_done",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 6,
    name: "result_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  M0n = t.makeMessageType("aiserver.v1.GetBackgroundJobResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: N0n,
    opt: !0
  }]),
  O0n = t.makeMessageType("aiserver.v1.SetOrganizationMemberRoleRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: t.getEnumType(pg)
  }]),
  P0n = t.makeMessageType("aiserver.v1.SetOrganizationMemberRoleResponse", () => [{
    no: 1,
    name: "updated",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "role",
    kind: "enum",
    T: t.getEnumType(pg)
  }]),
  b0n = t.makeMessageType("aiserver.v1.UpdateOrganizationRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  D0n = t.makeMessageType("aiserver.v1.UpdateOrganizationResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  U0n = t.makeMessageType("aiserver.v1.UpdateOrganizationTeamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "slug",
    kind: "scalar",
    T: 9
  }]),
  w0n = t.makeMessageType("aiserver.v1.UpdateOrganizationTeamResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }]),
  L0n = t.makeMessageType("aiserver.v1.CreateOrganizationTeamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "owner_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "scim_mapping",
    kind: "message",
    T: K0n,
    opt: !0
  }, {
    no: 6,
    name: "identity_provider_mode",
    kind: "enum",
    T: t.getEnumType(KDn)
  }, {
    no: 7,
    name: "settings_copy",
    kind: "message",
    T: $w,
    opt: !0
  }]),
  $w = t.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopy", () => [{
    no: 1,
    name: "source_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "categories",
    kind: "enum",
    T: t.getEnumType(Uw),
    repeated: !0
  }]),
  zw = t.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyCategoryResult", () => [{
    no: 1,
    name: "category",
    kind: "enum",
    T: t.getEnumType(Uw)
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(WDn)
  }, {
    no: 3,
    name: "item_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  G0n = t.makeMessageType("aiserver.v1.PreviewOrganizationTeamSettingsCopyRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "settings_copy",
    kind: "message",
    T: $w
  }, {
    no: 3,
    name: "target_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  x0n = t.makeMessageType("aiserver.v1.PreviewOrganizationTeamSettingsCopyResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: zw,
    repeated: !0
  }, {
    no: 2,
    name: "reconnect_types",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "existing_team",
    kind: "message",
    T: B0n
  }]),
  B0n = t.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyExistingTeamPreview", () => [{
    no: 1,
    name: "changed_areas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "setup_scripts_removed_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "team_rules",
    kind: "message",
    T: fne
  }, {
    no: 4,
    name: "refused_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  fne = t.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyGrokBotTeamRules", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "skipped_existing_name_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "not_copied_reason",
    kind: "scalar",
    T: 9
  }]),
  F0n = t.makeMessageType("aiserver.v1.CopyOrganizationTeamSettingsToTeamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "settings_copy",
    kind: "message",
    T: $w
  }]),
  q0n = t.makeMessageType("aiserver.v1.CopyOrganizationTeamSettingsToTeamResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: zw,
    repeated: !0
  }, {
    no: 2,
    name: "team_rules",
    kind: "message",
    T: fne
  }]),
  H0n = t.makeMessageType("aiserver.v1.ListOrganizationTeamSettingsCopySourcesRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "category",
    kind: "enum",
    T: t.getEnumType(Uw),
    opt: !0
  }]),
  V0n = t.makeMessageType("aiserver.v1.ListOrganizationTeamSettingsCopySourcesResponse", () => [{
    no: 1,
    name: "source_teams",
    kind: "message",
    T: W0n,
    repeated: !0
  }]),
  W0n = t.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopySourceTeam", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_name",
    kind: "scalar",
    T: 9
  }]),
  K0n = t.makeMessageType("aiserver.v1.CreateOrganizationTeamScimMapping", () => [{
    no: 1,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "scim_group_external_id",
    kind: "scalar",
    T: 9
  }]),
  $0n = t.makeMessageType("aiserver.v1.CreateOrganizationTeamResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "settings_copy_results",
    kind: "message",
    T: zw,
    repeated: !0
  }]),
  Ene = t.makeMessageType("aiserver.v1.EnterpriseGrokMigration", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType($Dn)
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason_code",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "consented_at",
    kind: "message",
    T: D
  }, {
    no: 6,
    name: "completed_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 7,
    name: "issues",
    kind: "message",
    T: Rne,
    repeated: !0
  }]),
  Rne = t.makeMessageType("aiserver.v1.EnterpriseGrokMigrationIssue", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "members",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "team_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Sne = t.makeMessageType("aiserver.v1.EnterpriseGrokMigrationEligibility", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(zDn)
  }, {
    no: 2,
    name: "issues",
    kind: "message",
    T: Rne,
    repeated: !0
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "started_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 5,
    name: "completed_at",
    kind: "message",
    T: D,
    opt: !0
  }]),
  z0n = t.makeMessageType("aiserver.v1.CheckEnterpriseGrokMigrationEligibilityRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  Y0n = t.makeMessageType("aiserver.v1.CheckEnterpriseGrokMigrationEligibilityResponse", () => [{
    no: 1,
    name: "eligibility",
    kind: "message",
    T: Sne
  }]),
  j0n = t.makeMessageType("aiserver.v1.StartEnterpriseGrokMigrationRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "acknowledgments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "terms_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "marketing_opted_out",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }]),
  X0n = t.makeMessageType("aiserver.v1.StartEnterpriseGrokMigrationResponse", () => [{
    no: 1,
    name: "migration",
    kind: "message",
    T: Ene
  }]),
  J0n = t.makeMessageType("aiserver.v1.GetEnterpriseGrokMigrationStatusRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  Q0n = t.makeMessageType("aiserver.v1.GetEnterpriseGrokMigrationStatusResponse", () => [{
    no: 1,
    name: "migration",
    kind: "message",
    T: Ene,
    opt: !0
  }, {
    no: 2,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "eligibility",
    kind: "message",
    T: Sne,
    opt: !0
  }]),
  Z0n = t.makeMessageType("aiserver.v1.GetOrganizationTeamAdminCandidatesRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  eGn = t.makeMessageType("aiserver.v1.OrganizationTeamAdminCandidate", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "first_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "last_name",
    kind: "scalar",
    T: 9
  }]),
  nGn = t.makeMessageType("aiserver.v1.GetOrganizationTeamAdminCandidatesResponse", () => [{
    no: 1,
    name: "candidates",
    kind: "message",
    T: eGn,
    repeated: !0
  }]),
  Hy = t.makeMessageType("aiserver.v1.OrganizationGroup", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "ant_cyber_approved",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "ant_cyber_verification_status",
    kind: "enum",
    T: t.getEnumType(Nee),
    opt: !0
  }, {
    no: 11,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(_g)
  }, {
    no: 12,
    name: "anthropic_efs_status",
    kind: "enum",
    T: t.getEnumType(tl)
  }, {
    no: 13,
    name: "is_idp_synced",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  aGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "search_term",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  tGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: Hy,
    repeated: !0
  }, {
    no: 2,
    name: "total_groups",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_pages",
    kind: "scalar",
    T: 5
  }]),
  rGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  sGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Hy
  }]),
  yne = t.makeMessageType("aiserver.v1.OrganizationGroupMember", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "last_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "joined_at",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "is_admin",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "monthly_usage_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  oGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "search_term",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "sort_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "sort_direction",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  iGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: yne,
    repeated: !0
  }, {
    no: 2,
    name: "total_members",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_pages",
    kind: "scalar",
    T: 5
  }]),
  lGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupMemberRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "clear_monthly_spending_limit_dollars",
    kind: "scalar",
    T: 8
  }]),
  mGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupMemberResponse", () => [{
    no: 1,
    name: "member",
    kind: "message",
    T: yne
  }]),
  cGn = t.makeMessageType("aiserver.v1.CreateOrganizationGroupRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scim_mapping",
    kind: "message",
    T: Cne,
    opt: !0
  }]),
  Cne = t.makeMessageType("aiserver.v1.CreateOrganizationGroupScimMapping", () => [{
    no: 1,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "scim_group_external_id",
    kind: "scalar",
    T: 9
  }]),
  dGn = t.makeMessageType("aiserver.v1.CreateOrganizationGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Hy
  }]),
  uGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "clear_monthly_spending_limit_dollars",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(_g)
  }]),
  pGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Hy
  }]),
  _Gn = t.makeMessageType("aiserver.v1.DeleteOrganizationGroupRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  TGn = t.makeMessageType("aiserver.v1.DeleteOrganizationGroupResponse", []),
  gGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupAutorunSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  kGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupAutorunSettingsResponse", () => [{
    no: 1,
    name: "auto_run_controls",
    kind: "message",
    T: il
  }, {
    no: 2,
    name: "auto_review_run_mode_reset",
    kind: "message",
    T: Zw
  }]),
  vGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutorunSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "auto_run_controls",
    kind: "message",
    T: il
  }]),
  hGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutorunSettingsResponse", []),
  fGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupMcpSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  EGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupMcpSettingsResponse", () => [{
    no: 1,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: ll
  }]),
  RGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupMcpSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: ll
  }]),
  SGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupMcpSettingsResponse", []),
  yGn = t.makeMessageType("aiserver.v1.ExportOrganizationGroupMcpAllowlistRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  CGn = t.makeMessageType("aiserver.v1.ExportOrganizationGroupMcpAllowlistResponse", () => [{
    no: 1,
    name: "file_json",
    kind: "scalar",
    T: 9
  }]),
  IGn = t.makeMessageType("aiserver.v1.ExportTeamMcpAllowlistRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  AGn = t.makeMessageType("aiserver.v1.ExportTeamMcpAllowlistResponse", () => [{
    no: 1,
    name: "file_json",
    kind: "scalar",
    T: 9
  }]),
  NGn = t.makeMessageType("aiserver.v1.McpAllowlistImportIssue", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  MGn = t.makeMessageType("aiserver.v1.McpAllowlistImportRow", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "list",
    kind: "enum",
    T: t.getEnumType(Mee)
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: t.getEnumType(YDn)
  }, {
    no: 4,
    name: "incoming",
    kind: "message",
    T: fg
  }, {
    no: 5,
    name: "existing",
    kind: "message",
    T: fg,
    opt: !0
  }, {
    no: 6,
    name: "existing_list",
    kind: "enum",
    T: t.getEnumType(Mee)
  }]),
  OGn = t.makeMessageType("aiserver.v1.McpAllowlistImportPlan", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: MGn,
    repeated: !0
  }, {
    no: 2,
    name: "base_fingerprint",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_inherits_team_policy",
    kind: "scalar",
    T: 8
  }]),
  Yw = t.makeMessageType("aiserver.v1.McpAllowlistImportResult", () => [{
    no: 1,
    name: "issues",
    kind: "message",
    T: NGn,
    repeated: !0
  }, {
    no: 2,
    name: "plan",
    kind: "message",
    T: OGn
  }, {
    no: 3,
    name: "applied",
    kind: "scalar",
    T: 8
  }]),
  PGn = t.makeMessageType("aiserver.v1.ImportOrganizationGroupMcpAllowlistRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_json",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "base_fingerprint",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "use_file_row_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "acknowledge_replaces_team_policy",
    kind: "scalar",
    T: 8
  }]),
  bGn = t.makeMessageType("aiserver.v1.ImportOrganizationGroupMcpAllowlistResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: Yw
  }]),
  DGn = t.makeMessageType("aiserver.v1.ImportTeamMcpAllowlistRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "file_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "base_fingerprint",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "use_file_row_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UGn = t.makeMessageType("aiserver.v1.ImportTeamMcpAllowlistResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: Yw
  }]),
  wGn = t.makeMessageType("aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  LGn = t.makeMessageType("aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewResponse", () => [{
    no: 1,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupModelAllowlistRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  xGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupModelAllowlistResponse", () => [{
    no: 1,
    name: "model_allowlist",
    kind: "message",
    T: Pu,
    opt: !0
  }]),
  BGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupModelAllowlistRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "model_allowlist",
    kind: "message",
    T: Pu,
    opt: !0
  }]),
  FGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupModelAllowlistResponse", []),
  qGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupAutoReviewSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  HGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupAutoReviewSettingsResponse", () => [{
    no: 1,
    name: "auto_review",
    kind: "message",
    T: Mu
  }]),
  VGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "auto_review",
    kind: "message",
    T: Mu
  }]),
  WGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsResponse", []),
  KGn = t.makeMessageType("aiserver.v1.GetOrganizationGroupSmartAutoSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  $Gn = t.makeMessageType("aiserver.v1.GetOrganizationGroupSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: zo
  }, {
    no: 2,
    name: "can_enable",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "new_chat_nudge_all_to_smart_auto",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "member_team_conflicts",
    kind: "message",
    T: ota,
    repeated: !0
  }, {
    no: 5,
    name: "models_auto_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "new_chat_nudge_all_to_smart_auto_optimize_for",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  zGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "settings",
    kind: "message",
    T: zo
  }, {
    no: 4,
    name: "new_chat_nudge_all_to_smart_auto",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "models_auto_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "new_chat_nudge_all_to_smart_auto_optimize_for",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  YGn = t.makeMessageType("aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsResponse", []),
  jGn = t.makeMessageType("aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  XGn = t.makeMessageType("aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse", () => [{
    no: 1,
    name: "enrollment_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_profile_id",
    kind: "scalar",
    T: 9
  }]),
  JGn = t.makeMessageType("aiserver.v1.RequestOrganizationGroupAnthropicEfsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  QGn = t.makeMessageType("aiserver.v1.RequestOrganizationGroupAnthropicEfsResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: t.getEnumType(tl)
  }]),
  ZGn = t.makeMessageType("aiserver.v1.RequestOrganizationAnthropicEfsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  exn = t.makeMessageType("aiserver.v1.RequestOrganizationAnthropicEfsResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: t.getEnumType(tl)
  }]),
  nxn = t.makeMessageType("aiserver.v1.GetOrganizationAnthropicEfsStatusRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  axn = t.makeMessageType("aiserver.v1.GetOrganizationAnthropicEfsStatusResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: t.getEnumType(tl)
  }, {
    no: 2,
    name: "can_request_anthropic_efs",
    kind: "scalar",
    T: 8
  }]),
  txn = t.makeMessageType("aiserver.v1.ReviewAnthropicEfsRequestInternalRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 3,
    oneof: "target"
  }, {
    no: 3,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    oneof: "target"
  }, {
    no: 2,
    name: "decision",
    kind: "enum",
    T: t.getEnumType(jDn)
  }]),
  rxn = t.makeMessageType("aiserver.v1.ReviewAnthropicEfsRequestInternalResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: t.getEnumType(tl)
  }]),
  sxn = t.makeMessageType("aiserver.v1.AddOrganizationGroupMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  oxn = t.makeMessageType("aiserver.v1.AddOrganizationGroupMembersResponse", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }]),
  ixn = t.makeMessageType("aiserver.v1.RemoveOrganizationGroupMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }])