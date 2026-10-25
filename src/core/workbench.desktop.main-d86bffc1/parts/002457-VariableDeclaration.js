var _vy = S.makeEnum("origin.v1.AuthPolicyAppliesTo", [{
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
  bvy = S.makeEnum("origin.v1.GroupScope", [{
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
  Q7p = S.makeEnum("origin.v1.TeamGroupKind", [{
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
  yvy = S.makeMessageType("origin.v1.AuthPolicyStatement", () => [{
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
  Svy = S.makeMessageType("origin.v1.HasOriginPermissionRequest", () => [{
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
    T: Tc,
    oneof: "resource"
  }, {
    no: 4,
    name: "app_id",
    kind: "scalar",
    T: 9,
    oneof: "resource"
  }]),
  kvy = S.makeMessageType("origin.v1.HasOriginPermissionResponse", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8
  }]),
  J7p = S.makeMessageType("origin.v1.AuthPolicySummary", () => [{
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
    T: S.getEnumType(_vy)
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
    T: yvy,
    repeated: !0
  }, {
    no: 8,
    name: "user_facing_scope_count",
    kind: "scalar",
    T: 5
  }]),
  wvy = S.makeMessageType("origin.v1.ListRepoAssignablePoliciesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }]),
  Cvy = S.makeMessageType("origin.v1.ListRepoAssignablePoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: J7p,
    repeated: !0
  }]),
  Pne = S.makeMessageType("origin.v1.GrantPolicyRef", () => [{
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
  xbr = S.makeMessageType("origin.v1.TeamGroupAccess", () => [{
    no: 1,
    name: "namespace_policy",
    kind: "message",
    T: Pne
  }, {
    no: 2,
    name: "repo_policy",
    kind: "message",
    T: Pne
  }, {
    no: 3,
    name: "effective_policy",
    kind: "message",
    T: Pne
  }]),
  Tvy = S.makeMessageType("origin.v1.GetRepoTeamAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }]),
  Evy = S.makeMessageType("origin.v1.GetRepoTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Ppe
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: xbr
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: xbr
  }]),
  yea = S.makeMessageType("origin.v1.GrantPrincipal", () => [{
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
    T: S.getEnumType(bvy)
  }, {
    no: 8,
    name: "is_idp_synced",
    kind: "scalar",
    T: 8
  }]),
  Ivy = S.makeMessageType("origin.v1.RepoGrantRow", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: yea
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: Pne
  }, {
    no: 3,
    name: "repo_policy",
    kind: "message",
    T: Pne
  }, {
    no: 4,
    name: "effective_policy",
    kind: "message",
    T: Pne
  }, {
    no: 5,
    name: "is_namespace_owned",
    kind: "scalar",
    T: 8
  }]),
  xvy = S.makeMessageType("origin.v1.ListRepoGrantsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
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
  Avy = S.makeMessageType("origin.v1.ListRepoGrantsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: Ivy,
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
  Rvy = S.makeMessageType("origin.v1.SetRepoTeamAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "group",
    kind: "enum",
    T: S.getEnumType(Q7p)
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
  Mvy = S.makeMessageType("origin.v1.SetRepoTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Ppe
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: xbr
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: xbr
  }]),
  Dvy = S.makeMessageType("origin.v1.SetRepoUserAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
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
  Pvy = S.makeMessageType("origin.v1.SetRepoUserAccessResponse", []),
  Lvy = S.makeMessageType("origin.v1.SetRepoGroupAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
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
  Nvy = S.makeMessageType("origin.v1.SetRepoGroupAccessResponse", []),
  Abr = S.makeMessageType("origin.v1.NamespaceTeamGroupAccess", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: Pne
  }]),
  Ovy = S.makeMessageType("origin.v1.GetNamespaceTeamAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  Fvy = S.makeMessageType("origin.v1.GetNamespaceTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Ppe
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: Abr
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: Abr
  }]),
  Bvy = S.makeMessageType("origin.v1.SetNamespaceTeamAccessRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group",
    kind: "enum",
    T: S.getEnumType(Q7p)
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
  Uvy = S.makeMessageType("origin.v1.SetNamespaceTeamAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Ppe
  }, {
    no: 2,
    name: "team_admins",
    kind: "message",
    T: Abr
  }, {
    no: 3,
    name: "team_members",
    kind: "message",
    T: Abr
  }, {
    no: 4,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  $vy = S.makeMessageType("origin.v1.NamespaceGrantRow", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: yea
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: Pne
  }]),
  Hvy = S.makeMessageType("origin.v1.ListNamespaceGrantsRequest", () => [{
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
  Wvy = S.makeMessageType("origin.v1.ListNamespaceGrantsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: $vy,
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
  Gvy = S.makeMessageType("origin.v1.SetNamespaceUserAccessRequest", () => [{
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
  jvy = S.makeMessageType("origin.v1.SetNamespaceUserAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Ppe
  }, {
    no: 2,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  Vvy = S.makeMessageType("origin.v1.SetNamespaceGroupAccessRequest", () => [{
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
  qvy = S.makeMessageType("origin.v1.SetNamespaceGroupAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: Ppe
  }, {
    no: 2,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  zvy = S.makeMessageType("origin.v1.ListGroupGrantsInNamespaceRequest", () => [{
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
  Kvy = S.makeMessageType("origin.v1.GroupRepoGrant", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: Pne
  }, {
    no: 3,
    name: "repo_policy",
    kind: "message",
    T: Pne
  }, {
    no: 4,
    name: "effective_policy",
    kind: "message",
    T: Pne
  }]),
  Yvy = S.makeMessageType("origin.v1.ListGroupGrantsInNamespaceResponse", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: yea
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: Pne
  }, {
    no: 3,
    name: "repo_grants",
    kind: "message",
    T: Kvy,
    repeated: !0
  }, {
    no: 4,
    name: "list_truncated",
    kind: "scalar",
    T: 8
  }]),
  Xvy = S.makeMessageType("origin.v1.ListNamespaceAssignablePoliciesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  Zvy = S.makeMessageType("origin.v1.ListNamespaceAssignablePoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: J7p,
    repeated: !0
  }]),
  pGn = S.makeMessageType("origin.v1.RepoShareInvite", () => [{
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
    T: Mr
  }, {
    no: 5,
    name: "accepted_at",
    kind: "message",
    T: Mr
  }, {
    no: 6,
    name: "declined_at",
    kind: "message",
    T: Mr
  }, {
    no: 7,
    name: "revoked_at",
    kind: "message",
    T: Mr
  }, {
    no: 8,
    name: "created_at",
    kind: "message",
    T: Mr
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
  Qvy = S.makeMessageType("origin.v1.CreateRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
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
  Jvy = S.makeMessageType("origin.v1.CreateRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: pGn
  }]),
  e_y = S.makeMessageType("origin.v1.CreateRepoShareBatchInvitesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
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
  t_y = S.makeMessageType("origin.v1.RepoShareInviteAttemptError", () => [{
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
  n_y = S.makeMessageType("origin.v1.RepoShareInviteAttempt", () => [{
    no: 1,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "invite",
    kind: "message",
    T: pGn,
    oneof: "outcome"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: t_y,
    oneof: "outcome"
  }]),
  i_y = S.makeMessageType("origin.v1.CreateRepoShareBatchInvitesResponse", () => [{
    no: 1,
    name: "attempts",
    kind: "message",
    T: n_y,
    repeated: !0
  }]),
  r_y = S.makeMessageType("origin.v1.UpdateRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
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
  s_y = S.makeMessageType("origin.v1.UpdateRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: pGn
  }]),
  o_y = S.makeMessageType("origin.v1.RevokeRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  a_y = S.makeMessageType("origin.v1.RevokeRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: pGn
  }]),
  c_y = S.makeMessageType("origin.v1.ListRepoShareInvitesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }]),
  l_y = S.makeMessageType("origin.v1.ListRepoShareInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: pGn,
    repeated: !0
  }]),
  u_y = S.makeMessageType("origin.v1.RepoShareInviteDetails", () => [{
    no: 1,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: Tc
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
    T: Mr
  }, {
    no: 6,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  d_y = S.makeMessageType("origin.v1.GetShareInviteByTokenRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }]),
  h_y = S.makeMessageType("origin.v1.GetShareInviteByTokenResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: u_y
  }]),
  p_y = S.makeMessageType("origin.v1.DeclineShareInviteRequest", () => [{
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
  m_y = S.makeMessageType("origin.v1.DeclineShareInviteResponse", []),
  g_y = S.makeMessageType("origin.v1.AcceptShareInviteRequest", () => [{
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
  f_y = S.makeMessageType("origin.v1.AcceptShareInviteResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Tc
  }]),
  v_y = S.makeMessageType("origin.v1.MyShareInvite", () => [{
    no: 1,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: Tc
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
    T: Mr
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Mr
  }]),
  __y = S.makeMessageType("origin.v1.ListMyShareInvitesRequest", []),
  b_y = S.makeMessageType("origin.v1.ListMyShareInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: v_y,
    repeated: !0
  }]),
  y_y = S.makeMessageType("origin.v1.MyExternalRepository", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: Pne
  }, {
    no: 3,
    name: "added_at",
    kind: "message",
    T: Mr
  }]),
  S_y = S.makeMessageType("origin.v1.ListMyExternalRepositoriesRequest", []),
  k_y = S.makeMessageType("origin.v1.ListMyExternalRepositoriesResponse", () => [{
    no: 1,
    name: "repositories",
    kind: "message",
    T: y_y,
    repeated: !0
  }]),
  w_y = S.makeMessageType("origin.v1.RepoExternalCollaboratorRow", () => [{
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
    T: Pne
  }, {
    no: 5,
    name: "added_at",
    kind: "message",
    T: Mr
  }]),
  C_y = S.makeMessageType("origin.v1.ListRepoExternalCollaboratorsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }]),
  T_y = S.makeMessageType("origin.v1.ListRepoExternalCollaboratorsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: w_y,
    repeated: !0
  }]),
  E_y = S.makeMessageType("origin.v1.SetRepoExternalCollaboratorAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy",
    kind: "message",
    T: Pne,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "remove",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  I_y = S.makeMessageType("origin.v1.SetRepoExternalCollaboratorAccessResponse", []),
  x_y = S.makeMessageType("origin.v1.LeaveMyExternalRepositoryRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }]),
  A_y = S.makeMessageType("origin.v1.LeaveMyExternalRepositoryResponse", []);
I(), yi();
var e$p = S.makeMessageType("origin.v1.NamespaceSshCertificateAuthority", () => [{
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
    T: Mr
  }]),
  R_y = S.makeMessageType("origin.v1.GetNamespaceSshCertificateAuthoritiesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  M_y = S.makeMessageType("origin.v1.GetNamespaceSshCertificateAuthoritiesResponse", () => [{
    no: 1,
    name: "certificate_authorities",
    kind: "message",
    T: e$p,
    repeated: !0
  }, {
    no: 2,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]),
  D_y = S.makeMessageType("origin.v1.AddNamespaceSshCertificateAuthorityRequest", () => [{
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
  P_y = S.makeMessageType("origin.v1.AddNamespaceSshCertificateAuthorityResponse", () => [{
    no: 1,
    name: "certificate_authority",
    kind: "message",
    T: e$p
  }]),
  L_y = S.makeMessageType("origin.v1.RemoveNamespaceSshCertificateAuthorityRequest", () => [{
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
  N_y = S.makeMessageType("origin.v1.RemoveNamespaceSshCertificateAuthorityResponse", []),
  O_y = S.makeMessageType("origin.v1.SetNamespaceSshRequireCertificatesRequest", () => [{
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
  F_y = S.makeMessageType("origin.v1.SetNamespaceSshRequireCertificatesResponse", () => [{
    no: 1,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]);
I(), yi();
var Rbr = S.makeMessageType("origin.v1.NamespaceInboundIpAllowlistEntry", () => [{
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
    T: Mr
  }, {
    no: 5,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  B_y = S.makeMessageType("origin.v1.GetNamespaceInboundIpAllowlistRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  U_y = S.makeMessageType("origin.v1.GetNamespaceInboundIpAllowlistResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: Rbr,
    repeated: !0
  }]),
  $_y = S.makeMessageType("origin.v1.AddNamespaceInboundIpAllowlistEntryRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry",
    kind: "message",
    T: Rbr
  }]),
  H_y = S.makeMessageType("origin.v1.AddNamespaceInboundIpAllowlistEntryResponse", () => [{
    no: 1,
    name: "entry",
    kind: "message",
    T: Rbr
  }]),
  W_y = S.makeMessageType("origin.v1.UpdateNamespaceInboundIpAllowlistEntryRequest", () => [{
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
  G_y = S.makeMessageType("origin.v1.UpdateNamespaceInboundIpAllowlistEntryResponse", () => [{
    no: 1,
    name: "entry",
    kind: "message",
    T: Rbr
  }]),
  j_y = S.makeMessageType("origin.v1.DeleteNamespaceInboundIpAllowlistEntryRequest", () => [{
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
  V_y = S.makeMessageType("origin.v1.DeleteNamespaceInboundIpAllowlistEntryResponse", []),
  q_y = S.makeMessageType("origin.v1.SetNamespaceInboundIpAllowlistEnabledRequest", () => [{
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
  z_y = S.makeMessageType("origin.v1.SetNamespaceInboundIpAllowlistEnabledResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]);
I(), yi();
var t$p = S.makeMessageType("origin.v1.SshPublicKey", () => [{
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
    T: Mr
  }, {
    no: 6,
    name: "last_used_at",
    kind: "message",
    T: Mr
  }]),
  K_y = S.makeMessageType("origin.v1.AddSshPublicKeyRequest", () => [{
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
  Y_y = S.makeMessageType("origin.v1.AddSshPublicKeyResponse", () => [{
    no: 1,
    name: "ssh_public_key",
    kind: "message",
    T: t$p
  }]),
  X_y = S.makeMessageType("origin.v1.ListSshPublicKeysRequest", []),
  Z_y = S.makeMessageType("origin.v1.ListSshPublicKeysResponse", () => [{
    no: 1,
    name: "ssh_public_keys",
    kind: "message",
    T: t$p,
    repeated: !0
  }]),
  Q_y = S.makeMessageType("origin.v1.DeleteSshPublicKeyRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  J_y = S.makeMessageType("origin.v1.DeleteSshPublicKeyResponse", []);
I(), yi();
var eby = S.makeMessageType("origin.v1.GetCliFeatureFlagsRequest", () => [{
    no: 1,
    name: "names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  tby = S.makeMessageType("origin.v1.GetCliFeatureFlagsResponse", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 8
    }
  }]);
I(), yi();
var n$p = S.makeEnum("origin.v1.EventType", [{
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
  i$p = S.makeMessageType("origin.v1.OriginSlackNotification", () => [{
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
    T: S.getEnumType(n$p),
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
    T: Mr
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: Mr
  }]),
  nby = S.makeMessageType("origin.v1.UpsertOriginUserSlackNotificationRequest", () => [{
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
    T: S.getEnumType(n$p),
    repeated: !0
  }, {
    no: 5,
    name: "notify_app_bots",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  iby = S.makeMessageType("origin.v1.UpsertOriginUserSlackNotificationResponse", () => [{
    no: 1,
    name: "notification",
    kind: "message",
    T: i$p
  }]),
  rby = S.makeMessageType("origin.v1.DeleteOriginUserSlackNotificationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  sby = S.makeMessageType("origin.v1.DeleteOriginUserSlackNotificationResponse", []),
  oby = S.makeMessageType("origin.v1.GetOriginUserSlackNotificationRequest", () => [{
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
  aby = S.makeMessageType("origin.v1.GetOriginUserSlackNotificationResponse", () => [{
    no: 1,
    name: "notification",
    kind: "message",
    T: i$p,
    opt: !0
  }]);
I(), yi();
var cby = S.makeEnum("origin.v1.CommitEmailGithubState", [{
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
  lby = S.makeEnum("origin.v1.CommitEmailVerificationState", [{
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
  r$p = S.makeMessageType("origin.v1.OriginCommitEmailVerification", () => [{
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
    T: S.getEnumType(cby)
  }, {
    no: 5,
    name: "state",
    kind: "enum",
    T: S.getEnumType(lby)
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
    T: Mr
  }]),
  uby = S.makeMessageType("origin.v1.GetOriginCommitEmailVerificationRequest", []),
  dby = S.makeMessageType("origin.v1.GetOriginCommitEmailVerificationResponse", () => [{
    no: 1,
    name: "verification",
    kind: "message",
    T: r$p
  }]),
  hby = S.makeMessageType("origin.v1.StartOriginCommitEmailVerificationRequest", []),
  pby = S.makeMessageType("origin.v1.StartOriginCommitEmailVerificationResponse", () => [{
    no: 1,
    name: "verification",
    kind: "message",
    T: r$p
  }]);
I(), yi();