var F$a = t.makeEnum("origin.v1.AuthPolicyAppliesTo", [{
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
  q$a = t.makeEnum("origin.v1.GroupScope", [{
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
  Tme = t.makeEnum("origin.v1.TeamGroupKind", [{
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
  H$a = t.makeMessageType("origin.v1.AuthPolicyStatement", () => [{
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
  V$a = t.makeMessageType("origin.v1.HasOriginPermissionRequest", () => [{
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
    T: ne,
    oneof: "resource"
  }, {
    no: 4,
    name: "app_id",
    kind: "scalar",
    T: 9,
    oneof: "resource"
  }]),
  W$a = t.makeMessageType("origin.v1.HasOriginPermissionResponse", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8
  }]),
  gme = t.makeMessageType("origin.v1.AuthPolicySummary", () => [{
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
    T: t.getEnumType(F$a)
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
    T: H$a,
    repeated: !0
  }, {
    no: 8,
    name: "user_facing_scope_count",
    kind: "scalar",
    T: 5
  }]),
  K$a = t.makeMessageType("origin.v1.ListRepoAssignablePoliciesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }]),
  $$a = t.makeMessageType("origin.v1.ListRepoAssignablePoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: gme,
    repeated: !0
  }]),
  Lt = t.makeMessageType("origin.v1.GrantPolicyRef", () => [{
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
  jC = t.makeMessageType("origin.v1.TeamGroupAccess", () => [{
    no: 1,
    name: "namespace_policy",
    kind: "message",
    T: Lt
  }, {
    no: 2,
    name: "repo_policy",
    kind: "message",
    T: Lt
  }, {
    no: 3,
    name: "effective_policy",
    kind: "message",
    T: Lt
  }]),
  z$a = t.makeMessageType("origin.v1.GetRepoTeamAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }]),
  Y$a = t.makeMessageType("origin.v1.GetRepoTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Br
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: jC
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: jC
  }]),
  V0 = t.makeMessageType("origin.v1.GrantPrincipal", () => [{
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
    T: t.getEnumType(q$a)
  }, {
    no: 8,
    name: "is_idp_synced",
    kind: "scalar",
    T: 8
  }]),
  j$a = t.makeMessageType("origin.v1.RepoGrantRow", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: V0
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: Lt
  }, {
    no: 3,
    name: "repo_policy",
    kind: "message",
    T: Lt
  }, {
    no: 4,
    name: "effective_policy",
    kind: "message",
    T: Lt
  }, {
    no: 5,
    name: "is_namespace_owned",
    kind: "scalar",
    T: 8
  }]),
  X$a = t.makeMessageType("origin.v1.ListRepoGrantsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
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
  J$a = t.makeMessageType("origin.v1.ListRepoGrantsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: j$a,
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
  Q$a = t.makeMessageType("origin.v1.SetRepoTeamAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "group",
    kind: "enum",
    T: t.getEnumType(Tme)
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
  Z$a = t.makeMessageType("origin.v1.SetRepoTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Br
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: jC
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: jC
  }]),
  eza = t.makeMessageType("origin.v1.SetRepoUserAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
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
  nza = t.makeMessageType("origin.v1.SetRepoUserAccessResponse", []),
  aza = t.makeMessageType("origin.v1.SetRepoGroupAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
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
  tza = t.makeMessageType("origin.v1.SetRepoGroupAccessResponse", []),
  XC = t.makeMessageType("origin.v1.NamespaceTeamGroupAccess", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: Lt
  }]),
  rza = t.makeMessageType("origin.v1.GetNamespaceTeamAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  sza = t.makeMessageType("origin.v1.GetNamespaceTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Br
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: XC
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: XC
  }]),
  oza = t.makeMessageType("origin.v1.SetNamespaceTeamAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group",
    kind: "enum",
    T: t.getEnumType(Tme)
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
  iza = t.makeMessageType("origin.v1.SetNamespaceTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Br
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: XC
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: XC
  }, {
    no: 4,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  lza = t.makeMessageType("origin.v1.NamespaceGrantRow", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: V0
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: Lt
  }]),
  mza = t.makeMessageType("origin.v1.ListNamespaceGrantsRequest", () => [{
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
  cza = t.makeMessageType("origin.v1.ListNamespaceGrantsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: lza,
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
  dza = t.makeMessageType("origin.v1.SetNamespaceUserAccessRequest", () => [{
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
  uza = t.makeMessageType("origin.v1.SetNamespaceUserAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Br
  }, {
    no: 2,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  pza = t.makeMessageType("origin.v1.SetNamespaceGroupAccessRequest", () => [{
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
  _za = t.makeMessageType("origin.v1.SetNamespaceGroupAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Br
  }, {
    no: 2,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  Tza = t.makeMessageType("origin.v1.ListGroupGrantsInNamespaceRequest", () => [{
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
  gza = t.makeMessageType("origin.v1.GroupRepoGrant", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: Lt
  }, {
    no: 3,
    name: "repo_policy",
    kind: "message",
    T: Lt
  }, {
    no: 4,
    name: "effective_policy",
    kind: "message",
    T: Lt
  }]),
  kza = t.makeMessageType("origin.v1.ListGroupGrantsInNamespaceResponse", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: V0
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: Lt
  }, {
    no: 3,
    name: "repo_grants",
    kind: "message",
    T: gza,
    repeated: !0
  }, {
    no: 4,
    name: "list_truncated",
    kind: "scalar",
    T: 8
  }]),
  vza = t.makeMessageType("origin.v1.ListNamespaceAssignablePoliciesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  hza = t.makeMessageType("origin.v1.ListNamespaceAssignablePoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: gme,
    repeated: !0
  }]),
  Gg = t.makeMessageType("origin.v1.RepoShareInvite", () => [{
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
    T: D
  }, {
    no: 5,
    name: "accepted_at",
    kind: "message",
    T: D
  }, {
    no: 6,
    name: "declined_at",
    kind: "message",
    T: D
  }, {
    no: 7,
    name: "revoked_at",
    kind: "message",
    T: D
  }, {
    no: 8,
    name: "created_at",
    kind: "message",
    T: D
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
  fza = t.makeMessageType("origin.v1.CreateRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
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
  Eza = t.makeMessageType("origin.v1.CreateRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: Gg
  }]),
  Rza = t.makeMessageType("origin.v1.CreateRepoShareBatchInvitesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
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
  Sza = t.makeMessageType("origin.v1.RepoShareInviteAttemptError", () => [{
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
  yza = t.makeMessageType("origin.v1.RepoShareInviteAttempt", () => [{
    no: 1,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "invite",
    kind: "message",
    T: Gg,
    oneof: "outcome"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: Sza,
    oneof: "outcome"
  }]),
  Cza = t.makeMessageType("origin.v1.CreateRepoShareBatchInvitesResponse", () => [{
    no: 1,
    name: "attempts",
    kind: "message",
    T: yza,
    repeated: !0
  }]),
  Iza = t.makeMessageType("origin.v1.UpdateRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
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
  Aza = t.makeMessageType("origin.v1.UpdateRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: Gg
  }]),
  Nza = t.makeMessageType("origin.v1.RevokeRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  Mza = t.makeMessageType("origin.v1.RevokeRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: Gg
  }]),
  Oza = t.makeMessageType("origin.v1.ListRepoShareInvitesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }]),
  Pza = t.makeMessageType("origin.v1.ListRepoShareInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: Gg,
    repeated: !0
  }]),
  bza = t.makeMessageType("origin.v1.RepoShareInviteDetails", () => [{
    no: 1,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: ne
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
    T: D
  }, {
    no: 6,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  Dza = t.makeMessageType("origin.v1.GetShareInviteByTokenRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }]),
  Uza = t.makeMessageType("origin.v1.GetShareInviteByTokenResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: bza
  }]),
  wza = t.makeMessageType("origin.v1.DeclineShareInviteRequest", () => [{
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
  Lza = t.makeMessageType("origin.v1.DeclineShareInviteResponse", []),
  Gza = t.makeMessageType("origin.v1.AcceptShareInviteRequest", () => [{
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
  xza = t.makeMessageType("origin.v1.AcceptShareInviteResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: ne
  }]),
  Bza = t.makeMessageType("origin.v1.MyShareInvite", () => [{
    no: 1,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: ne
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
    T: D
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: D
  }]),
  Fza = t.makeMessageType("origin.v1.ListMyShareInvitesRequest", []),
  qza = t.makeMessageType("origin.v1.ListMyShareInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: Bza,
    repeated: !0
  }]),
  Hza = t.makeMessageType("origin.v1.MyExternalRepository", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: Lt
  }, {
    no: 3,
    name: "added_at",
    kind: "message",
    T: D
  }]),
  Vza = t.makeMessageType("origin.v1.ListMyExternalRepositoriesRequest", []),
  Wza = t.makeMessageType("origin.v1.ListMyExternalRepositoriesResponse", () => [{
    no: 1,
    name: "repositories",
    kind: "message",
    T: Hza,
    repeated: !0
  }]),
  Kza = t.makeMessageType("origin.v1.RepoExternalCollaboratorRow", () => [{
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
    T: Lt
  }, {
    no: 5,
    name: "added_at",
    kind: "message",
    T: D
  }]),
  $za = t.makeMessageType("origin.v1.ListRepoExternalCollaboratorsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }]),
  zza = t.makeMessageType("origin.v1.ListRepoExternalCollaboratorsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: Kza,
    repeated: !0
  }]),
  Yza = t.makeMessageType("origin.v1.SetRepoExternalCollaboratorAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy",
    kind: "message",
    T: Lt,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "remove",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  jza = t.makeMessageType("origin.v1.SetRepoExternalCollaboratorAccessResponse", []),
  Xza = t.makeMessageType("origin.v1.LeaveMyExternalRepositoryRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }]),
  Jza = t.makeMessageType("origin.v1.LeaveMyExternalRepositoryResponse", []);
T();
var kme = t.makeMessageType("origin.v1.NamespaceSshCertificateAuthority", () => [{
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
    T: D
  }]),
  Qza = t.makeMessageType("origin.v1.GetNamespaceSshCertificateAuthoritiesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  Zza = t.makeMessageType("origin.v1.GetNamespaceSshCertificateAuthoritiesResponse", () => [{
    no: 1,
    name: "certificate_authorities",
    kind: "message",
    T: kme,
    repeated: !0
  }, {
    no: 2,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]),
  eYa = t.makeMessageType("origin.v1.AddNamespaceSshCertificateAuthorityRequest", () => [{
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
  nYa = t.makeMessageType("origin.v1.AddNamespaceSshCertificateAuthorityResponse", () => [{
    no: 1,
    name: "certificate_authority",
    kind: "message",
    T: kme
  }]),
  aYa = t.makeMessageType("origin.v1.RemoveNamespaceSshCertificateAuthorityRequest", () => [{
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
  tYa = t.makeMessageType("origin.v1.RemoveNamespaceSshCertificateAuthorityResponse", []),
  rYa = t.makeMessageType("origin.v1.SetNamespaceSshRequireCertificatesRequest", () => [{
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
  sYa = t.makeMessageType("origin.v1.SetNamespaceSshRequireCertificatesResponse", () => [{
    no: 1,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]);
T();
var JC = t.makeMessageType("origin.v1.NamespaceInboundIpAllowlistEntry", () => [{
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
    T: D
  }, {
    no: 5,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  oYa = t.makeMessageType("origin.v1.GetNamespaceInboundIpAllowlistRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  iYa = t.makeMessageType("origin.v1.GetNamespaceInboundIpAllowlistResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: JC,
    repeated: !0
  }]),
  lYa = t.makeMessageType("origin.v1.AddNamespaceInboundIpAllowlistEntryRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry",
    kind: "message",
    T: JC
  }]),
  mYa = t.makeMessageType("origin.v1.AddNamespaceInboundIpAllowlistEntryResponse", () => [{
    no: 1,
    name: "entry",
    kind: "message",
    T: JC
  }]),
  cYa = t.makeMessageType("origin.v1.UpdateNamespaceInboundIpAllowlistEntryRequest", () => [{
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
  dYa = t.makeMessageType("origin.v1.UpdateNamespaceInboundIpAllowlistEntryResponse", () => [{
    no: 1,
    name: "entry",
    kind: "message",
    T: JC
  }]),
  uYa = t.makeMessageType("origin.v1.DeleteNamespaceInboundIpAllowlistEntryRequest", () => [{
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
  pYa = t.makeMessageType("origin.v1.DeleteNamespaceInboundIpAllowlistEntryResponse", []),
  _Ya = t.makeMessageType("origin.v1.SetNamespaceInboundIpAllowlistEnabledRequest", () => [{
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
  TYa = t.makeMessageType("origin.v1.SetNamespaceInboundIpAllowlistEnabledResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]);
T();
var vme = t.makeMessageType("origin.v1.SshPublicKey", () => [{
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
    T: D
  }, {
    no: 6,
    name: "last_used_at",
    kind: "message",
    T: D
  }]),
  gYa = t.makeMessageType("origin.v1.AddSshPublicKeyRequest", () => [{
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
  kYa = t.makeMessageType("origin.v1.AddSshPublicKeyResponse", () => [{
    no: 1,
    name: "ssh_public_key",
    kind: "message",
    T: vme
  }]),
  vYa = t.makeMessageType("origin.v1.ListSshPublicKeysRequest", []),
  hYa = t.makeMessageType("origin.v1.ListSshPublicKeysResponse", () => [{
    no: 1,
    name: "ssh_public_keys",
    kind: "message",
    T: vme,
    repeated: !0
  }]),
  fYa = t.makeMessageType("origin.v1.DeleteSshPublicKeyRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  EYa = t.makeMessageType("origin.v1.DeleteSshPublicKeyResponse", []);
T();
var RYa = t.makeMessageType("origin.v1.GetCliFeatureFlagsRequest", () => [{
    no: 1,
    name: "names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SYa = t.makeMessageType("origin.v1.GetCliFeatureFlagsResponse", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 8
    }
  }]);
T();
var hme = t.makeEnum("origin.v1.EventType", [{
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
  fme = t.makeMessageType("origin.v1.OriginSlackNotification", () => [{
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
    T: t.getEnumType(hme),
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
    T: D
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: D
  }]),
  yYa = t.makeMessageType("origin.v1.UpsertOriginUserSlackNotificationRequest", () => [{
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
    T: t.getEnumType(hme),
    repeated: !0
  }, {
    no: 5,
    name: "notify_app_bots",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CYa = t.makeMessageType("origin.v1.UpsertOriginUserSlackNotificationResponse", () => [{
    no: 1,
    name: "notification",
    kind: "message",
    T: fme
  }]),
  IYa = t.makeMessageType("origin.v1.DeleteOriginUserSlackNotificationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  AYa = t.makeMessageType("origin.v1.DeleteOriginUserSlackNotificationResponse", []),
  NYa = t.makeMessageType("origin.v1.GetOriginUserSlackNotificationRequest", () => [{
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
  MYa = t.makeMessageType("origin.v1.GetOriginUserSlackNotificationResponse", () => [{
    no: 1,
    name: "notification",
    kind: "message",
    T: fme,
    opt: !0
  }]);
T();
var OYa = t.makeEnum("origin.v1.CommitEmailGithubState", [{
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
  PYa = t.makeEnum("origin.v1.CommitEmailVerificationState", [{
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
  Eme = t.makeMessageType("origin.v1.OriginCommitEmailVerification", () => [{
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
    T: t.getEnumType(OYa)
  }, {
    no: 5,
    name: "state",
    kind: "enum",
    T: t.getEnumType(PYa)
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
    T: D
  }]),
  bYa = t.makeMessageType("origin.v1.GetOriginCommitEmailVerificationRequest", []),
  DYa = t.makeMessageType("origin.v1.GetOriginCommitEmailVerificationResponse", () => [{
    no: 1,
    name: "verification",
    kind: "message",
    T: Eme
  }]),
  UYa = t.makeMessageType("origin.v1.StartOriginCommitEmailVerificationRequest", []),
  wYa = t.makeMessageType("origin.v1.StartOriginCommitEmailVerificationResponse", () => [{
    no: 1,
    name: "verification",
    kind: "message",
    T: Eme
  }]);
T();