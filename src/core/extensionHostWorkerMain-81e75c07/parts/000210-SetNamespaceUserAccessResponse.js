SetNamespaceUserAccessResponse = proto3.makeMessageType("origin.v1.SetNamespaceUserAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  SetNamespaceGroupAccessRequest = proto3.makeMessageType("origin.v1.SetNamespaceGroupAccessRequest", () => [{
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
  SetNamespaceGroupAccessResponse = proto3.makeMessageType("origin.v1.SetNamespaceGroupAccessResponse", () => [{
    no: 1,
    name: "namespace",
    kind: "message",
    T: OriginNamespace
  }, {
    no: 2,
    name: "self_admin_granted",
    kind: "scalar",
    T: 8
  }]),
  ListGroupGrantsInNamespaceRequest = proto3.makeMessageType("origin.v1.ListGroupGrantsInNamespaceRequest", () => [{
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
  GroupRepoGrant = proto3.makeMessageType("origin.v1.GroupRepoGrant", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 3,
    name: "repo_policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 4,
    name: "effective_policy",
    kind: "message",
    T: GrantPolicyRef
  }]),
  ListGroupGrantsInNamespaceResponse = proto3.makeMessageType("origin.v1.ListGroupGrantsInNamespaceResponse", () => [{
    no: 1,
    name: "principal",
    kind: "message",
    T: GrantPrincipal
  }, {
    no: 2,
    name: "namespace_policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 3,
    name: "repo_grants",
    kind: "message",
    T: GroupRepoGrant,
    repeated: !0
  }, {
    no: 4,
    name: "list_truncated",
    kind: "scalar",
    T: 8
  }]),
  ListNamespaceAssignablePoliciesRequest = proto3.makeMessageType("origin.v1.ListNamespaceAssignablePoliciesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  ListNamespaceAssignablePoliciesResponse = proto3.makeMessageType("origin.v1.ListNamespaceAssignablePoliciesResponse", () => [{
    no: 1,
    name: "policies",
    kind: "message",
    T: AuthPolicySummary,
    repeated: !0
  }]),
  RepoShareInvite = proto3.makeMessageType("origin.v1.RepoShareInvite", () => [{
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
    T: Timestamp
  }, {
    no: 5,
    name: "accepted_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "declined_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "revoked_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 8,
    name: "created_at",
    kind: "message",
    T: Timestamp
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
  CreateRepoShareInviteRequest = proto3.makeMessageType("origin.v1.CreateRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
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
  CreateRepoShareInviteResponse = proto3.makeMessageType("origin.v1.CreateRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: RepoShareInvite
  }]),
  CreateRepoShareBatchInvitesRequest = proto3.makeMessageType("origin.v1.CreateRepoShareBatchInvitesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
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
  RepoShareInviteAttemptError = proto3.makeMessageType("origin.v1.RepoShareInviteAttemptError", () => [{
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
  RepoShareInviteAttempt = proto3.makeMessageType("origin.v1.RepoShareInviteAttempt", () => [{
    no: 1,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "invite",
    kind: "message",
    T: RepoShareInvite,
    oneof: "outcome"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: RepoShareInviteAttemptError,
    oneof: "outcome"
  }]),
  CreateRepoShareBatchInvitesResponse = proto3.makeMessageType("origin.v1.CreateRepoShareBatchInvitesResponse", () => [{
    no: 1,
    name: "attempts",
    kind: "message",
    T: RepoShareInviteAttempt,
    repeated: !0
  }]),
  UpdateRepoShareInviteRequest = proto3.makeMessageType("origin.v1.UpdateRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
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
  UpdateRepoShareInviteResponse = proto3.makeMessageType("origin.v1.UpdateRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: RepoShareInvite
  }]),
  RevokeRepoShareInviteRequest = proto3.makeMessageType("origin.v1.RevokeRepoShareInviteRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  RevokeRepoShareInviteResponse = proto3.makeMessageType("origin.v1.RevokeRepoShareInviteResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: RepoShareInvite
  }]),
  ListRepoShareInvitesRequest = proto3.makeMessageType("origin.v1.ListRepoShareInvitesRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  ListRepoShareInvitesResponse = proto3.makeMessageType("origin.v1.ListRepoShareInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: RepoShareInvite,
    repeated: !0
  }]),
  RepoShareInviteDetails = proto3.makeMessageType("origin.v1.RepoShareInviteDetails", () => [{
    no: 1,
    name: "invitee_email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: ClientRepoIdentifier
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
    T: Timestamp
  }, {
    no: 6,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }]),
  GetShareInviteByTokenRequest = proto3.makeMessageType("origin.v1.GetShareInviteByTokenRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }]),
  GetShareInviteByTokenResponse = proto3.makeMessageType("origin.v1.GetShareInviteByTokenResponse", () => [{
    no: 1,
    name: "invite",
    kind: "message",
    T: RepoShareInviteDetails
  }]),
  DeclineShareInviteRequest = proto3.makeMessageType("origin.v1.DeclineShareInviteRequest", () => [{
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
  DeclineShareInviteResponse = proto3.makeMessageType("origin.v1.DeclineShareInviteResponse", []),
  AcceptShareInviteRequest = proto3.makeMessageType("origin.v1.AcceptShareInviteRequest", () => [{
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
  AcceptShareInviteResponse = proto3.makeMessageType("origin.v1.AcceptShareInviteResponse", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  MyShareInvite = proto3.makeMessageType("origin.v1.MyShareInvite", () => [{
    no: 1,
    name: "invite_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository",
    kind: "message",
    T: ClientRepoIdentifier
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
    T: Timestamp
  }, {
    no: 6,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }]),
  ListMyShareInvitesRequest = proto3.makeMessageType("origin.v1.ListMyShareInvitesRequest", []),
  ListMyShareInvitesResponse = proto3.makeMessageType("origin.v1.ListMyShareInvitesResponse", () => [{
    no: 1,
    name: "invites",
    kind: "message",
    T: MyShareInvite,
    repeated: !0
  }]),
  MyExternalRepository = proto3.makeMessageType("origin.v1.MyExternalRepository", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: GrantPolicyRef
  }, {
    no: 3,
    name: "added_at",
    kind: "message",
    T: Timestamp
  }]),
  ListMyExternalRepositoriesRequest = proto3.makeMessageType("origin.v1.ListMyExternalRepositoriesRequest", []),
  ListMyExternalRepositoriesResponse = proto3.makeMessageType("origin.v1.ListMyExternalRepositoriesResponse", () => [{
    no: 1,
    name: "repositories",
    kind: "message",
    T: MyExternalRepository,
    repeated: !0
  }]),
  RepoExternalCollaboratorRow = proto3.makeMessageType("origin.v1.RepoExternalCollaboratorRow", () => [{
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
    T: GrantPolicyRef
  }, {
    no: 5,
    name: "added_at",
    kind: "message",
    T: Timestamp
  }]),
  ListRepoExternalCollaboratorsRequest = proto3.makeMessageType("origin.v1.ListRepoExternalCollaboratorsRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  ListRepoExternalCollaboratorsResponse = proto3.makeMessageType("origin.v1.ListRepoExternalCollaboratorsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: RepoExternalCollaboratorRow,
    repeated: !0
  }]),
  SetRepoExternalCollaboratorAccessRequest = proto3.makeMessageType("origin.v1.SetRepoExternalCollaboratorAccessRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "policy",
    kind: "message",
    T: GrantPolicyRef,
    oneof: "policy_update"
  }, {
    no: 4,
    name: "remove",
    kind: "scalar",
    T: 8,
    oneof: "policy_update"
  }]),
  SetRepoExternalCollaboratorAccessResponse = proto3.makeMessageType("origin.v1.SetRepoExternalCollaboratorAccessResponse", []),
  LeaveMyExternalRepositoryRequest = proto3.makeMessageType("origin.v1.LeaveMyExternalRepositoryRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }]),
  LeaveMyExternalRepositoryResponse = proto3.makeMessageType("origin.v1.LeaveMyExternalRepositoryResponse", []),
  NamespaceSshCertificateAuthority = proto3.makeMessageType("origin.v1.NamespaceSshCertificateAuthority", () => [{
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
    T: Timestamp
  }]),
  GetNamespaceSshCertificateAuthoritiesRequest = proto3.makeMessageType("origin.v1.GetNamespaceSshCertificateAuthoritiesRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  GetNamespaceSshCertificateAuthoritiesResponse = proto3.makeMessageType("origin.v1.GetNamespaceSshCertificateAuthoritiesResponse", () => [{
    no: 1,
    name: "certificate_authorities",
    kind: "message",
    T: NamespaceSshCertificateAuthority,
    repeated: !0
  }, {
    no: 2,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]),
  AddNamespaceSshCertificateAuthorityRequest = proto3.makeMessageType("origin.v1.AddNamespaceSshCertificateAuthorityRequest", () => [{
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
  AddNamespaceSshCertificateAuthorityResponse = proto3.makeMessageType("origin.v1.AddNamespaceSshCertificateAuthorityResponse", () => [{
    no: 1,
    name: "certificate_authority",
    kind: "message",
    T: NamespaceSshCertificateAuthority
  }]),
  RemoveNamespaceSshCertificateAuthorityRequest = proto3.makeMessageType("origin.v1.RemoveNamespaceSshCertificateAuthorityRequest", () => [{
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
  RemoveNamespaceSshCertificateAuthorityResponse = proto3.makeMessageType("origin.v1.RemoveNamespaceSshCertificateAuthorityResponse", []),
  SetNamespaceSshRequireCertificatesRequest = proto3.makeMessageType("origin.v1.SetNamespaceSshRequireCertificatesRequest", () => [{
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
  SetNamespaceSshRequireCertificatesResponse = proto3.makeMessageType("origin.v1.SetNamespaceSshRequireCertificatesResponse", () => [{
    no: 1,
    name: "require_certificates",
    kind: "scalar",
    T: 8
  }]),
  NamespaceInboundIpAllowlistEntry = proto3.makeMessageType("origin.v1.NamespaceInboundIpAllowlistEntry", () => [{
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
    T: Timestamp
  }, {
    no: 5,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  GetNamespaceInboundIpAllowlistRequest = proto3.makeMessageType("origin.v1.GetNamespaceInboundIpAllowlistRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }]),
  GetNamespaceInboundIpAllowlistResponse = proto3.makeMessageType("origin.v1.GetNamespaceInboundIpAllowlistResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: NamespaceInboundIpAllowlistEntry,
    repeated: !0
  }]),
  AddNamespaceInboundIpAllowlistEntryRequest = proto3.makeMessageType("origin.v1.AddNamespaceInboundIpAllowlistEntryRequest", () => [{
    no: 1,
    name: "namespace_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entry",
    kind: "message",
    T: NamespaceInboundIpAllowlistEntry
  }]),
  AddNamespaceInboundIpAllowlistEntryResponse = proto3.makeMessageType("origin.v1.AddNamespaceInboundIpAllowlistEntryResponse", () => [{
    no: 1,
    name: "entry",
    kind: "message",
    T: NamespaceInboundIpAllowlistEntry
  }]),
  UpdateNamespaceInboundIpAllowlistEntryRequest = proto3.makeMessageType("origin.v1.UpdateNamespaceInboundIpAllowlistEntryRequest", () => [{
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
  UpdateNamespaceInboundIpAllowlistEntryResponse = proto3.makeMessageType("origin.v1.UpdateNamespaceInboundIpAllowlistEntryResponse", () => [{
    no: 1,
    name: "entry",
    kind: "message",
    T: NamespaceInboundIpAllowlistEntry
  }]),
  DeleteNamespaceInboundIpAllowlistEntryRequest = proto3.makeMessageType("origin.v1.DeleteNamespaceInboundIpAllowlistEntryRequest", () => [{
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
  DeleteNamespaceInboundIpAllowlistEntryResponse = proto3.makeMessageType("origin.v1.DeleteNamespaceInboundIpAllowlistEntryResponse", []),
  SetNamespaceInboundIpAllowlistEnabledRequest = proto3.makeMessageType("origin.v1.SetNamespaceInboundIpAllowlistEnabledRequest", () => [{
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
  SetNamespaceInboundIpAllowlistEnabledResponse = proto3.makeMessageType("origin.v1.SetNamespaceInboundIpAllowlistEnabledResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  SshPublicKey = proto3.makeMessageType("origin.v1.SshPublicKey", () => [{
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
    T: Timestamp
  }, {
    no: 6,
    name: "last_used_at",
    kind: "message",
    T: Timestamp
  }]),
  AddSshPublicKeyRequest = proto3.makeMessageType("origin.v1.AddSshPublicKeyRequest", () => [{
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
  AddSshPublicKeyResponse = proto3.makeMessageType("origin.v1.AddSshPublicKeyResponse", () => [{
    no: 1,
    name: "ssh_public_key",
    kind: "message",
    T: SshPublicKey
  }]),
  ListSshPublicKeysRequest = proto3.makeMessageType("origin.v1.ListSshPublicKeysRequest", []),
  ListSshPublicKeysResponse = proto3.makeMessageType("origin.v1.ListSshPublicKeysResponse", () => [{
    no: 1,
    name: "ssh_public_keys",
    kind: "message",
    T: SshPublicKey,
    repeated: !0
  }]),
  DeleteSshPublicKeyRequest = proto3.makeMessageType("origin.v1.DeleteSshPublicKeyRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  DeleteSshPublicKeyResponse = proto3.makeMessageType("origin.v1.DeleteSshPublicKeyResponse", []),
  GetCliFeatureFlagsRequest = proto3.makeMessageType("origin.v1.GetCliFeatureFlagsRequest", () => [{
    no: 1,
    name: "names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetCliFeatureFlagsResponse = proto3.makeMessageType("origin.v1.GetCliFeatureFlagsResponse", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 8
    }
  }]),
  EventType = proto3.makeEnum("origin.v1.EventType", [{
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
  OriginSlackNotification = proto3.makeMessageType("origin.v1.OriginSlackNotification", () => [{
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
    T: proto3.getEnumType(EventType),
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
    T: Timestamp
  }, {
    no: 7,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }]),
  UpsertOriginUserSlackNotificationRequest = proto3.makeMessageType("origin.v1.UpsertOriginUserSlackNotificationRequest", () => [{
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
    T: proto3.getEnumType(EventType),
    repeated: !0
  }, {
    no: 5,
    name: "notify_app_bots",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpsertOriginUserSlackNotificationResponse = proto3.makeMessageType("origin.v1.UpsertOriginUserSlackNotificationResponse", () => [{
    no: 1,
    name: "notification",
    kind: "message",
    T: OriginSlackNotification
  }]),
  DeleteOriginUserSlackNotificationRequest = proto3.makeMessageType("origin.v1.DeleteOriginUserSlackNotificationRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  DeleteOriginUserSlackNotificationResponse = proto3.makeMessageType("origin.v1.DeleteOriginUserSlackNotificationResponse", []),
  GetOriginUserSlackNotificationRequest = proto3.makeMessageType("origin.v1.GetOriginUserSlackNotificationRequest", () => [{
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
  GetOriginUserSlackNotificationResponse = proto3.makeMessageType("origin.v1.GetOriginUserSlackNotificationResponse", () => [{
    no: 1,
    name: "notification",
    kind: "message",
    T: OriginSlackNotification,
    opt: !0
  }]),
  CommitEmailGithubState = proto3.makeEnum("origin.v1.CommitEmailGithubState", [{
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
  CommitEmailVerificationState = proto3.makeEnum("origin.v1.CommitEmailVerificationState", [{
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
  OriginCommitEmailVerification = proto3.makeMessageType("origin.v1.OriginCommitEmailVerification", () => [{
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
    T: proto3.getEnumType(CommitEmailGithubState)
  }, {
    no: 5,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(CommitEmailVerificationState)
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
    T: Timestamp
  }]),
  GetOriginCommitEmailVerificationRequest = proto3.makeMessageType("origin.v1.GetOriginCommitEmailVerificationRequest", []),
  GetOriginCommitEmailVerificationResponse = proto3.makeMessageType("origin.v1.GetOriginCommitEmailVerificationResponse", () => [{
    no: 1,
    name: "verification",
    kind: "message",
    T: OriginCommitEmailVerification
  }]),
  StartOriginCommitEmailVerificationRequest = proto3.makeMessageType("origin.v1.StartOriginCommitEmailVerificationRequest", []),
  StartOriginCommitEmailVerificationResponse = proto3.makeMessageType("origin.v1.StartOriginCommitEmailVerificationResponse", () => [{
    no: 1,
    name: "verification",
    kind: "message",
    T: OriginCommitEmailVerification
  }]),
  SlackReviewReminderDayOfWeek = proto3.makeEnum("origin.v1.SlackReviewReminderDayOfWeek", [{
    no: 0,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_MONDAY",
    localName: "MONDAY"
  }, {
    no: 2,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_TUESDAY",
    localName: "TUESDAY"
  }, {
    no: 3,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_WEDNESDAY",
    localName: "WEDNESDAY"
  }, {
    no: 4,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_THURSDAY",
    localName: "THURSDAY"
  }, {
    no: 5,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_FRIDAY",
    localName: "FRIDAY"
  }, {
    no: 6,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_SATURDAY",
    localName: "SATURDAY"
  }, {
    no: 7,
    name: "SLACK_REVIEW_REMINDER_DAY_OF_WEEK_SUNDAY",
    localName: "SUNDAY"
  }]),
  OriginSlackReviewReminderFilters = proto3.makeMessageType("origin.v1.OriginSlackReviewReminderFilters", () => [{
    no: 1,
    name: "include_team_review_requests",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "ignore_drafts",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "require_review_request",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "remind_authors_after_reviews",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "ignore_approved_count",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "required_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  OriginSlackReviewReminder = proto3.makeMessageType("origin.v1.OriginSlackReviewReminder", () => [{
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
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "days_of_week",
    kind: "enum",
    T: proto3.getEnumType(SlackReviewReminderDayOfWeek),
    repeated: !0
  }, {
    no: 6,
    name: "times_of_day",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "time_zone",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "filters",
    kind: "message",
    T: OriginSlackReviewReminderFilters
  }, {
    no: 9,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "last_sent_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 11,
    name: "last_outcome",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 13,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }]),
  CreateOriginUserSlackReviewReminderRequest = proto3.makeMessageType("origin.v1.CreateOriginUserSlackReviewReminderRequest", () => [{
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
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "days_of_week",
    kind: "enum",
    T: proto3.getEnumType(SlackReviewReminderDayOfWeek),
    repeated: !0
  }, {
    no: 5,
    name: "times_of_day",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "time_zone",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "filters",
    kind: "message",
    T: OriginSlackReviewReminderFilters
  }, {
    no: 8,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CreateOriginUserSlackReviewReminderResponse = proto3.makeMessageType("origin.v1.CreateOriginUserSlackReviewReminderResponse", () => [{
    no: 1,
    name: "reminder",
    kind: "message",
    T: OriginSlackReviewReminder
  }]),
  UpdateOriginUserSlackReviewReminderRequest = proto3.makeMessageType("origin.v1.UpdateOriginUserSlackReviewReminderRequest", () => [{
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
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "repo_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "days_of_week",
    kind: "enum",
    T: proto3.getEnumType(SlackReviewReminderDayOfWeek),
    repeated: !0
  }, {
    no: 6,
    name: "times_of_day",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "time_zone",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "filters",
    kind: "message",
    T: OriginSlackReviewReminderFilters
  }, {
    no: 9,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpdateOriginUserSlackReviewReminderResponse = proto3.makeMessageType("origin.v1.UpdateOriginUserSlackReviewReminderResponse", () => [{
    no: 1,
    name: "reminder",
    kind: "message",
    T: OriginSlackReviewReminder
  }]),
  ListOriginUserSlackReviewRemindersRequest = proto3.makeMessageType("origin.v1.ListOriginUserSlackReviewRemindersRequest", () => [{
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
  }]),
  ListOriginUserSlackReviewRemindersResponse = proto3.makeMessageType("origin.v1.ListOriginUserSlackReviewRemindersResponse", () => [{
    no: 1,
    name: "reminders",
    kind: "message",
    T: OriginSlackReviewReminder,
    repeated: !0
  }]),
  GetOriginUserSlackReviewReminderRequest = proto3.makeMessageType("origin.v1.GetOriginUserSlackReviewReminderRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }]),
  GetOriginUserSlackReviewReminderResponse = proto3.makeMessageType("origin.v1.GetOriginUserSlackReviewReminderResponse", () => [{
    no: 1,
    name: "reminder",
    kind: "message",
    T: OriginSlackReviewReminder
  }]),
  DisableOriginUserSlackReviewReminderRequest = proto3.makeMessageType("origin.v1.DisableOriginUserSlackReviewReminderRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "origin_namespace_id",
    kind: "scalar",
    T: 9
  }]),
  DisableOriginUserSlackReviewReminderResponse = proto3.makeMessageType("origin.v1.DisableOriginUserSlackReviewReminderResponse", () => [{
    no: 1,
    name: "reminder",
    kind: "message",
    T: OriginSlackReviewReminder
  }]),
  OriginSlackChannelSubscriptionFeature = proto3.makeEnum("origin.v1.OriginSlackChannelSubscriptionFeature", [{
    no: 0,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_PULLS",
    localName: "PULLS"
  }, {
    no: 2,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_REVIEWS",
    localName: "REVIEWS"
  }, {
    no: 3,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_COMMENTS",
    localName: "COMMENTS"
  }, {
    no: 4,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_COMMITS",
    localName: "COMMITS"
  }, {
    no: 5,
    name: "ORIGIN_SLACK_CHANNEL_SUBSCRIPTION_FEATURE_BRANCHES",
    localName: "BRANCHES"
  }]),
  OriginSlackChannelExposureReason = proto3.makeEnum("origin.v1.OriginSlackChannelExposureReason", [{
    no: 0,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_REASON_SLACK_CONNECT",
    localName: "SLACK_CONNECT"
  }, {
    no: 2,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_REASON_ORG_SHARED",
    localName: "ORG_SHARED"
  }, {
    no: 3,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_REASON_GUESTS",
    localName: "GUESTS"
  }]),
  OriginSlackChannelExposureStatus = proto3.makeEnum("origin.v1.OriginSlackChannelExposureStatus", [{
    no: 0,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_STATUS_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_STATUS_EXPOSED",
    localName: "EXPOSED"
  }, {
    no: 3,
    name: "ORIGIN_SLACK_CHANNEL_EXPOSURE_STATUS_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  OriginSlackChannelSubscription = proto3.makeMessageType("origin.v1.OriginSlackChannelSubscription", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slack_channel_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "features",
    kind: "enum",
    T: proto3.getEnumType(OriginSlackChannelSubscriptionFeature),
    repeated: !0
  }, {
    no: 7,
    name: "commit_ref_pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "required_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 10,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }]),
  SubscribeOriginSlackChannelRequest = proto3.makeMessageType("origin.v1.SubscribeOriginSlackChannelRequest", () => [{
    no: 1,
    name: "slack_channel_id",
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
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "features",
    kind: "enum",
    T: proto3.getEnumType(OriginSlackChannelSubscriptionFeature),
    repeated: !0
  }, {
    no: 6,
    name: "commit_ref_pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "required_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  OriginSlackChannelExposure = proto3.makeMessageType("origin.v1.OriginSlackChannelExposure", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(OriginSlackChannelExposureStatus)
  }, {
    no: 2,
    name: "reasons",
    kind: "enum",
    T: proto3.getEnumType(OriginSlackChannelExposureReason),
    repeated: !0
  }, {
    no: 3,
    name: "repo_visibility",
    kind: "enum",
    T: proto3.getEnumType(RepoVisibility)
  }])