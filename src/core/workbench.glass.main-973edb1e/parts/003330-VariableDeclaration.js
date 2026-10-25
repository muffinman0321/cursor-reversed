var mFE = x.makeEnum("origin.v1.AuthPolicyAppliesTo", [{
    no: 0,
    name: "AUTH_POLICY_APPLIES_TO_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTH_POLICY_APPLIES_TO_REPOSITORY",
    localName: "REPOSITORY"
  }, {
    no: 2,
    name: "AUTH_POLICY_APPLIES_TO_NAMESPACE",
    localName: "NAMESPACE"
  }, {
    no: 4,
    name: "AUTH_POLICY_APPLIES_TO_APP",
    localName: "APP"
  }]),
  fFE = x.makeEnum("origin.v1.GroupScope", [{
    no: 0,
    name: "GROUP_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROUP_SCOPE_ORG",
    localName: "ORG"
  }, {
    no: 2,
    name: "GROUP_SCOPE_TEAM",
    localName: "TEAM"
  }]),
  qyb = x.makeEnum("origin.v1.TeamGroupKind", [{
    no: 0,
    name: "TEAM_GROUP_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TEAM_GROUP_KIND_ADMINS",
    localName: "ADMINS"
  }, {
    no: 2,
    name: "TEAM_GROUP_KIND_MEMBERS",
    localName: "MEMBERS"
  }]),
  gFE = x.makeMessageType("origin.v1.AuthPolicyStatement", () => [{
    no: 1,
    name: "resource_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action",
    kind: "scalar",
    T: 9
  }]),
  vFE = x.makeMessageType("origin.v1.HasOriginPermissionRequest", () => [{
    no: 1,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "namespace_slug",
    kind: "scalar",
    T: 9,
    oneof: "resource"
  }, {
    no: 3,
    name: "repository",
    kind: "message",
    T: Ic,
    oneof: "resource"
  }, {
    no: 4,
    name: "app_id",
    kind: "scalar",
    T: 9,
    oneof: "resource"
  }]),
  _FE = x.makeMessageType("origin.v1.HasOriginPermissionResponse", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8
  }]),
  zyb = x.makeMessageType("origin.v1.AuthPolicySummary", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "applies_to",
    kind: "enum",
    T: x.getEnumType(mFE)
  }, {
    no: 5,
    name: "is_origin_managed",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "is_custom",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "statements",
    kind: "message",
    T: gFE,
    repeated: !0
  }, {
    no: 8,
    name: "user_facing_scope_count",
    kind: "scalar",
    T: 5
  }]),
  bFE = x.makeMessageType("origin.v1.ListRepoAssignablePoliciesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }]),
  yFE = x.makeMessageType("origin.v1.ListRepoAssignablePoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: zyb,
    repeated: !0
  }]),
  vfe = x.makeMessageType("origin.v1.GrantPolicyRef", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }]),
  wKs = x.makeMessageType("origin.v1.TeamGroupAccess", () => [{
    no: 1,
    name: "namespace_policy",
    kind: "message",
    T: vfe
  }, {
    no: 2,
    name: "repo_policy",
    kind: "message",
    T: vfe
  }, {
    no: 3,
    name: "effective_policy",
    kind: "message",
    T: vfe
  }]),
  SFE = x.makeMessageType("origin.v1.GetRepoTeamAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }]),
  kFE = x.makeMessageType("origin.v1.GetRepoTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: BTe
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: wKs
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: wKs
  }]),
  sUc = x.makeMessageType("origin.v1.GrantPrincipal", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "group_admin_count",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "group_member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "group_scope",
    kind: "enum",
    T: x.getEnumType(fFE)
  }, {
    no: 8,
    name: "is_idp_synced",
    kind: "scalar",
    T: 8
  }]),
  wFE = x.makeMessageType("origin.v1.RepoGrantRow", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: sUc
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: vfe
  }, {
    no: 3,
    name: "repo_policy",
    kind: "message",
    T: vfe
  }, {
    no: 4,
    name: "effective_policy",
    kind: "message",
    T: vfe
  }, {
    no: 5,
    name: "is_namespace_owned",
    kind: "scalar",
    T: 8
  }]),
  CFE = x.makeMessageType("origin.v1.ListRepoGrantsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "search",
    kind: "scalar",
    T: 9
  }]),
  TFE = x.makeMessageType("origin.v1.ListRepoGrantsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: wFE,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "list_truncated",
    kind: "scalar",
    T: 8
  }]),
  EFE = x.makeMessageType("origin.v1.SetRepoTeamAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "group",
    kind: "enum",
    T: x.getEnumType(qyb)
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_override",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  IFE = x.makeMessageType("origin.v1.SetRepoTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: BTe
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: wKs
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: wKs
  }]),
  xFE = x.makeMessageType("origin.v1.SetRepoUserAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  AFE = x.makeMessageType("origin.v1.SetRepoUserAccessResponse", []),
  RFE = x.makeMessageType("origin.v1.SetRepoGroupAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  PFE = x.makeMessageType("origin.v1.SetRepoGroupAccessResponse", []),
  CKs = x.makeMessageType("origin.v1.NamespaceTeamGroupAccess", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: vfe
  }]),
  MFE = x.makeMessageType("origin.v1.GetNamespaceTeamAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  DFE = x.makeMessageType("origin.v1.GetNamespaceTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: BTe
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: CKs
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: CKs
  }]),
  NFE = x.makeMessageType("origin.v1.SetNamespaceTeamAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group",
    kind: "enum",
    T: x.getEnumType(qyb)
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }, {
    no: 5,
    name: "retain_self_admin",
    kind: "scalar",
    T: 8
  }]),
  LFE = x.makeMessageType("origin.v1.SetNamespaceTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: BTe
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: CKs
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: CKs
  }, {
    no: 4,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  OFE = x.makeMessageType("origin.v1.NamespaceGrantRow", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: sUc
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: vfe
  }]),
  FFE = x.makeMessageType("origin.v1.ListNamespaceGrantsRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "search",
    kind: "scalar",
    T: 9
  }]),
  BFE = x.makeMessageType("origin.v1.ListNamespaceGrantsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: OFE,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "list_truncated",
    kind: "scalar",
    T: 8
  }]),
  UFE = x.makeMessageType("origin.v1.SetNamespaceUserAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }, {
    no: 5,
    name: "retain_self_admin",
    kind: "scalar",
    T: 8
  }]),
  jFE = x.makeMessageType("origin.v1.SetNamespaceUserAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: BTe
  }, {
    no: 2,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  $FE = x.makeMessageType("origin.v1.SetNamespaceGroupAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "clear_access",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }, {
    no: 5,
    name: "retain_self_admin",
    kind: "scalar",
    T: 8
  }]),
  HFE = x.makeMessageType("origin.v1.SetNamespaceGroupAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: BTe
  }, {
    no: 2,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  WFE = x.makeMessageType("origin.v1.ListGroupGrantsInNamespaceRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 9
  }]),
  GFE = x.makeMessageType("origin.v1.GroupRepoGrant", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: vfe
  }, {
    no: 3,
    name: "repo_policy",
    kind: "message",
    T: vfe
  }, {
    no: 4,
    name: "effective_policy",
    kind: "message",
    T: vfe
  }]),
  qFE = x.makeMessageType("origin.v1.ListGroupGrantsInNamespaceResponse", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: sUc
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: vfe
  }, {
    no: 3,
    name: "repo_grants",
    kind: "message",
    T: GFE,
    repeated: !0
  }, {
    no: 4,
    name: "list_truncated",
    kind: "scalar",
    T: 8
  }]),
  zFE = x.makeMessageType("origin.v1.ListNamespaceAssignablePoliciesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  VFE = x.makeMessageType("origin.v1.ListNamespaceAssignablePoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: zyb,
    repeated: !0
  }]),
  Fzi = x.makeMessageType("origin.v1.RepoShareInvite", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "expires_at",
    kind: "message",
    T: Fs
  }, {
    no: 5,
    name: "accepted_at",
    kind: "message",
    T: Fs
  }, {
    no: 6,
    name: "declined_at",
    kind: "message",
    T: Fs
  }, {
    no: 7,
    name: "revoked_at",
    kind: "message",
    T: Fs
  }, {
    no: 8,
    name: "created_at",
    kind: "message",
    T: Fs
  }, {
    no: 9,
    name: "invited_by_principal_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "invited_by_principal_id",
    kind: "scalar",
    T: 9
  }]),
  KFE = x.makeMessageType("origin.v1.CreateRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9
  }]),
  YFE = x.makeMessageType("origin.v1.CreateRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: Fzi
  }]),
  XFE = x.makeMessageType("origin.v1.CreateRepoShareBatchInvitesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "invitee_emails",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9
  }]),
  QFE = x.makeMessageType("origin.v1.RepoShareInviteAttemptError", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code",
    kind: "scalar",
    T: 5
  }]),
  ZFE = x.makeMessageType("origin.v1.RepoShareInviteAttempt", () => [{
    no: 1,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "invite",
    kind: "message",
    T: Fzi,
    oneof: "outcome"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: QFE,
    oneof: "outcome"
  }]),
  JFE = x.makeMessageType("origin.v1.CreateRepoShareBatchInvitesResponse", () => [{
    no: 1,
    name: "attempts",
    kind: "message",
    T: ZFE,
    repeated: !0
  }]),
  e4E = x.makeMessageType("origin.v1.UpdateRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "rotate_token",
    kind: "scalar",
    T: 8
  }]),
  t4E = x.makeMessageType("origin.v1.UpdateRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: Fzi
  }]),
  n4E = x.makeMessageType("origin.v1.RevokeRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  i4E = x.makeMessageType("origin.v1.RevokeRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: Fzi
  }]),
  r4E = x.makeMessageType("origin.v1.ListRepoShareInvitesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }]),
  s4E = x.makeMessageType("origin.v1.ListRepoShareInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: Fzi,
    repeated: !0
  }]),
  o4E = x.makeMessageType("origin.v1.RepoShareInviteDetails", () => [{
    no: 1,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: Ic
  }, {
    no: 3,
    name: "inviter_display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "policy_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "expires_at",
    kind: "message",
    T: Fs
  }, {
    no: 6,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  a4E = x.makeMessageType("origin.v1.GetShareInviteByTokenRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }]),
  l4E = x.makeMessageType("origin.v1.GetShareInviteByTokenResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: o4E
  }]),
  c4E = x.makeMessageType("origin.v1.DeclineShareInviteRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9,
    oneof: "locator"
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9,
    oneof: "locator"
  }]),
  u4E = x.makeMessageType("origin.v1.DeclineShareInviteResponse", []),
  d4E = x.makeMessageType("origin.v1.AcceptShareInviteRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9,
    oneof: "locator"
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9,
    oneof: "locator"
  }]),
  h4E = x.makeMessageType("origin.v1.AcceptShareInviteResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Ic
  }]),
  p4E = x.makeMessageType("origin.v1.MyShareInvite", () => [{
    no: 1,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: Ic
  }, {
    no: 3,
    name: "inviter_display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "policy_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "expires_at",
    kind: "message",
    T: Fs
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Fs
  }]),
  m4E = x.makeMessageType("origin.v1.ListMyShareInvitesRequest", []),
  f4E = x.makeMessageType("origin.v1.ListMyShareInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: p4E,
    repeated: !0
  }]),
  g4E = x.makeMessageType("origin.v1.MyExternalRepository", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: vfe
  }, {
    no: 3,
    name: "added_at",
    kind: "message",
    T: Fs
  }]),
  v4E = x.makeMessageType("origin.v1.ListMyExternalRepositoriesRequest", []),
  _4E = x.makeMessageType("origin.v1.ListMyExternalRepositoriesResponse", () => [{
    no: 1,
    name: "repositories",
    kind: "message",
    T: g4E,
    repeated: !0
  }]),
  b4E = x.makeMessageType("origin.v1.RepoExternalCollaboratorRow", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "policy",
    kind: "message",
    T: vfe
  }, {
    no: 5,
    name: "added_at",
    kind: "message",
    T: Fs
  }]),
  y4E = x.makeMessageType("origin.v1.ListRepoExternalCollaboratorsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }]),
  S4E = x.makeMessageType("origin.v1.ListRepoExternalCollaboratorsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: b4E,
    repeated: !0
  }]),
  k4E = x.makeMessageType("origin.v1.SetRepoExternalCollaboratorAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy",
    kind: "message",
    T: vfe,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "remove",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  w4E = x.makeMessageType("origin.v1.SetRepoExternalCollaboratorAccessResponse", []),
  C4E = x.makeMessageType("origin.v1.LeaveMyExternalRepositoryRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }]),
  T4E = x.makeMessageType("origin.v1.LeaveMyExternalRepositoryResponse", []);
E(), hr();
var Vyb = x.makeMessageType("origin.v1.NamespaceSshCertificateAuthority", () => [{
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
    name: "algo",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "fingerprint",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "public_key",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Fs
  }]),
  E4E = x.makeMessageType("origin.v1.GetNamespaceSshCertificateAuthoritiesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  I4E = x.makeMessageType("origin.v1.GetNamespaceSshCertificateAuthoritiesResponse", () => [{
    no: 1,
    name: "certificate_authorities",
    kind: "message",
    T: Vyb,
    repeated: !0
  }, {
    no: 2,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]),
  x4E = x.makeMessageType("origin.v1.AddNamespaceSshCertificateAuthorityRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "public_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  A4E = x.makeMessageType("origin.v1.AddNamespaceSshCertificateAuthorityResponse", () => [{
    no: 1,
    name: "certificate_authority",
    kind: "message",
    T: Vyb
  }]),
  R4E = x.makeMessageType("origin.v1.RemoveNamespaceSshCertificateAuthorityRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  P4E = x.makeMessageType("origin.v1.RemoveNamespaceSshCertificateAuthorityResponse", []),
  M4E = x.makeMessageType("origin.v1.SetNamespaceSshRequireCertificatesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]),
  D4E = x.makeMessageType("origin.v1.SetNamespaceSshRequireCertificatesResponse", () => [{
    no: 1,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]);
E(), hr();
var TKs = x.makeMessageType("origin.v1.NamespaceInboundIpAllowlistEntry", () => [{
    no: 1,
    name: "cidr",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "created_at",
    kind: "message",
    T: Fs
  }, {
    no: 5,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  N4E = x.makeMessageType("origin.v1.GetNamespaceInboundIpAllowlistRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  L4E = x.makeMessageType("origin.v1.GetNamespaceInboundIpAllowlistResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: TKs,
    repeated: !0
  }]),
  O4E = x.makeMessageType("origin.v1.AddNamespaceInboundIpAllowlistEntryRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry",
    kind: "message",
    T: TKs
  }]),
  F4E = x.makeMessageType("origin.v1.AddNamespaceInboundIpAllowlistEntryResponse", () => [{
    no: 1,
    name: "entry",
    kind: "message",
    T: TKs
  }]),
  B4E = x.makeMessageType("origin.v1.UpdateNamespaceInboundIpAllowlistEntryRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cidr",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "next_cidr",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }]),
  U4E = x.makeMessageType("origin.v1.UpdateNamespaceInboundIpAllowlistEntryResponse", () => [{
    no: 1,
    name: "entry",
    kind: "message",
    T: TKs
  }]),
  j4E = x.makeMessageType("origin.v1.DeleteNamespaceInboundIpAllowlistEntryRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cidr",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }]),
  $4E = x.makeMessageType("origin.v1.DeleteNamespaceInboundIpAllowlistEntryResponse", []),
  H4E = x.makeMessageType("origin.v1.SetNamespaceInboundIpAllowlistEnabledRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  W4E = x.makeMessageType("origin.v1.SetNamespaceInboundIpAllowlistEnabledResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]);
E(), hr();
var Kyb = x.makeMessageType("origin.v1.SshPublicKey", () => [{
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
    name: "algo",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "fingerprint",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at",
    kind: "message",
    T: Fs
  }, {
    no: 6,
    name: "last_used_at",
    kind: "message",
    T: Fs
  }]),
  G4E = x.makeMessageType("origin.v1.AddSshPublicKeyRequest", () => [{
    no: 1,
    name: "public_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  q4E = x.makeMessageType("origin.v1.AddSshPublicKeyResponse", () => [{
    no: 1,
    name: "ssh_public_key",
    kind: "message",
    T: Kyb
  }]),
  z4E = x.makeMessageType("origin.v1.ListSshPublicKeysRequest", []),
  V4E = x.makeMessageType("origin.v1.ListSshPublicKeysResponse", () => [{
    no: 1,
    name: "ssh_public_keys",
    kind: "message",
    T: Kyb,
    repeated: !0
  }]),
  K4E = x.makeMessageType("origin.v1.DeleteSshPublicKeyRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  Y4E = x.makeMessageType("origin.v1.DeleteSshPublicKeyResponse", []);
E(), hr();
var X4E = x.makeMessageType("origin.v1.GetCliFeatureFlagsRequest", () => [{
    no: 1,
    name: "names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Q4E = x.makeMessageType("origin.v1.GetCliFeatureFlagsResponse", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 8
    }
  }]);
E(), hr();
var Yyb = x.makeEnum("origin.v1.EventType", [{
    no: 0,
    name: "EVENT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "EVENT_TYPE_REVIEW_REQUESTED",
    localName: "REVIEW_REQUESTED"
  }, {
    no: 2,
    name: "EVENT_TYPE_PULL_OPENED",
    localName: "PULL_OPENED"
  }, {
    no: 3,
    name: "EVENT_TYPE_PULL_READY",
    localName: "PULL_READY"
  }, {
    no: 4,
    name: "EVENT_TYPE_PULL_MERGED",
    localName: "PULL_MERGED"
  }, {
    no: 5,
    name: "EVENT_TYPE_REVIEW_SUBMITTED",
    localName: "REVIEW_SUBMITTED"
  }, {
    no: 6,
    name: "EVENT_TYPE_COMMENT_CREATED",
    localName: "COMMENT_CREATED"
  }, {
    no: 7,
    name: "EVENT_TYPE_MENTION",
    localName: "MENTION"
  }]),
  Xyb = x.makeMessageType("origin.v1.OriginSlackNotification", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slack_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "ignore_drafts",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "events",
    kind: "enum",
    T: x.getEnumType(Yyb),
    repeated: !0
  }, {
    no: 8,
    name: "notify_app_bots",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Fs
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: Fs
  }]),
  Z4E = x.makeMessageType("origin.v1.UpsertOriginUserSlackNotificationRequest", () => [{
    no: 1,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "ignore_drafts",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "events",
    kind: "enum",
    T: x.getEnumType(Yyb),
    repeated: !0
  }, {
    no: 5,
    name: "notify_app_bots",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  J4E = x.makeMessageType("origin.v1.UpsertOriginUserSlackNotificationResponse", () => [{
    no: 1,
    name: "notification",
    kind: "message",
    T: Xyb
  }]),
  e9E = x.makeMessageType("origin.v1.DeleteOriginUserSlackNotificationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  t9E = x.makeMessageType("origin.v1.DeleteOriginUserSlackNotificationResponse", []),
  n9E = x.makeMessageType("origin.v1.GetOriginUserSlackNotificationRequest", () => [{
    no: 1,
    name: "slack_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }]),
  i9E = x.makeMessageType("origin.v1.GetOriginUserSlackNotificationResponse", () => [{
    no: 1,
    name: "notification",
    kind: "message",
    T: Xyb,
    opt: !0
  }]);
E(), hr();
var r9E = x.makeEnum("origin.v1.CommitEmailGithubState", [{
    no: 0,
    name: "COMMIT_EMAIL_GITHUB_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMMIT_EMAIL_GITHUB_STATE_UNKNOWN",
    localName: "UNKNOWN"
  }, {
    no: 2,
    name: "COMMIT_EMAIL_GITHUB_STATE_NOT_ADDED",
    localName: "NOT_ADDED"
  }, {
    no: 3,
    name: "COMMIT_EMAIL_GITHUB_STATE_UNVERIFIED",
    localName: "UNVERIFIED"
  }, {
    no: 4,
    name: "COMMIT_EMAIL_GITHUB_STATE_VERIFIED",
    localName: "VERIFIED"
  }, {
    no: 5,
    name: "COMMIT_EMAIL_GITHUB_STATE_NOT_CONNECTED",
    localName: "NOT_CONNECTED"
  }]),
  s9E = x.makeEnum("origin.v1.CommitEmailVerificationState", [{
    no: 0,
    name: "COMMIT_EMAIL_VERIFICATION_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMMIT_EMAIL_VERIFICATION_STATE_NOT_STARTED",
    localName: "NOT_STARTED"
  }, {
    no: 2,
    name: "COMMIT_EMAIL_VERIFICATION_STATE_WAITING_FOR_EMAIL",
    localName: "WAITING_FOR_EMAIL"
  }, {
    no: 3,
    name: "COMMIT_EMAIL_VERIFICATION_STATE_READY_TO_VERIFY",
    localName: "READY_TO_VERIFY"
  }, {
    no: 4,
    name: "COMMIT_EMAIL_VERIFICATION_STATE_VERIFIED",
    localName: "VERIFIED"
  }, {
    no: 5,
    name: "COMMIT_EMAIL_VERIFICATION_STATE_IDENTITY_MISMATCH",
    localName: "IDENTITY_MISMATCH"
  }, {
    no: 6,
    name: "COMMIT_EMAIL_VERIFICATION_STATE_EMAIL_NOT_RECEIVED",
    localName: "EMAIL_NOT_RECEIVED"
  }, {
    no: 7,
    name: "COMMIT_EMAIL_VERIFICATION_STATE_EXPIRED",
    localName: "EXPIRED"
  }]),
  Qyb = x.makeMessageType("origin.v1.OriginCommitEmailVerification", () => [{
    no: 1,
    name: "noreply_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "connected_github_login",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "github_state",
    kind: "enum",
    T: x.getEnumType(r9E)
  }, {
    no: 5,
    name: "state",
    kind: "enum",
    T: x.getEnumType(s9E)
  }, {
    no: 6,
    name: "verification_url",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "mismatched_github_login",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "github_settings_emails_url",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "updated_at",
    kind: "message",
    T: Fs
  }]),
  o9E = x.makeMessageType("origin.v1.GetOriginCommitEmailVerificationRequest", []),
  a9E = x.makeMessageType("origin.v1.GetOriginCommitEmailVerificationResponse", () => [{
    no: 1,
    name: "verification",
    kind: "message",
    T: Qyb
  }]),
  l9E = x.makeMessageType("origin.v1.StartOriginCommitEmailVerificationRequest", []),
  c9E = x.makeMessageType("origin.v1.StartOriginCommitEmailVerificationResponse", () => [{
    no: 1,
    name: "verification",
    kind: "message",
    T: Qyb
  }]);
E(), hr();