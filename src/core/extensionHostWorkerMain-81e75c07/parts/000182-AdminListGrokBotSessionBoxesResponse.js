AdminListGrokBotSessionBoxesResponse = proto3.makeMessageType("aiserver.v1.AdminListGrokBotSessionBoxesResponse", () => [{
    no: 1,
    name: "boxes",
    kind: "message",
    T: GrokBotSessionBox,
    repeated: !0
  }, {
    no: 3,
    name: "next_page_cursor",
    kind: "scalar",
    T: 9
  }]),
  AdminGetGrokBotSessionBoxRequest = proto3.makeMessageType("aiserver.v1.AdminGetGrokBotSessionBoxRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  AdminGetGrokBotSessionBoxResponse = proto3.makeMessageType("aiserver.v1.AdminGetGrokBotSessionBoxResponse", () => [{
    no: 1,
    name: "box",
    kind: "message",
    T: GrokBotSessionBox
  }, {
    no: 2,
    name: "host",
    kind: "message",
    T: AdminSandBoxHostStatusResponse,
    opt: !0
  }, {
    no: 3,
    name: "store",
    kind: "message",
    T: AdminSandBoxStoreStatusResponse,
    opt: !0
  }]),
  AdminReapGrokBotSessionBoxNowRequest = proto3.makeMessageType("aiserver.v1.AdminReapGrokBotSessionBoxNowRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }]),
  AdminReapGrokBotSessionBoxNowResponse = proto3.makeMessageType("aiserver.v1.AdminReapGrokBotSessionBoxNowResponse", () => [{
    no: 1,
    name: "result",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "pod_count",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "deleted_pod_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "revoked_credential_count",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "deleted_object_count",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "stamp_cleared",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "box_key",
    kind: "scalar",
    T: 9
  }]),
  AdminHibernateGrokBotSessionBoxRequest = proto3.makeMessageType("aiserver.v1.AdminHibernateGrokBotSessionBoxRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "force",
    kind: "scalar",
    T: 8
  }]),
  AdminHibernateGrokBotSessionBoxResponse = proto3.makeMessageType("aiserver.v1.AdminHibernateGrokBotSessionBoxResponse", () => [{
    no: 1,
    name: "started",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "box_key",
    kind: "scalar",
    T: 9
  }]),
  AdminForceDeleteGrokBotSessionBoxRequest = proto3.makeMessageType("aiserver.v1.AdminForceDeleteGrokBotSessionBoxRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  AdminForceDeleteGrokBotSessionBoxResponse = proto3.makeMessageType("aiserver.v1.AdminForceDeleteGrokBotSessionBoxResponse", () => [{
    no: 1,
    name: "deleted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tenant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "deleted_pod_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "revoked_credential_count",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "stamp_cleared",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "box_key",
    kind: "scalar",
    T: 9
  }]),
  GrokBotMarketplaceDefaultAvatar = proto3.makeMessageType("aiserver.v1.GrokBotMarketplaceDefaultAvatar", () => [{
    no: 1,
    name: "shape",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "color",
    kind: "scalar",
    T: 9
  }]),
  PublicGrokBotMarketplaceCreator = proto3.makeMessageType("aiserver.v1.PublicGrokBotMarketplaceCreator", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "profile_photo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "handles",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  PublicGrokBotMarketplaceListing = proto3.makeMessageType("aiserver.v1.PublicGrokBotMarketplaceListing", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "image_url",
    kind: "scalar",
    T: 9,
    oneof: "avatar"
  }, {
    no: 5,
    name: "default_avatar",
    kind: "message",
    T: GrokBotMarketplaceDefaultAvatar,
    oneof: "avatar"
  }, {
    no: 6,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "creator",
    kind: "message",
    T: PublicGrokBotMarketplaceCreator
  }, {
    no: 11,
    name: "categories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ListPublicGrokBotMarketplaceListingsRequest = proto3.makeMessageType("aiserver.v1.ListPublicGrokBotMarketplaceListingsRequest", () => [{
    no: 1,
    name: "category",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  ListPublicGrokBotMarketplaceListingsResponse = proto3.makeMessageType("aiserver.v1.ListPublicGrokBotMarketplaceListingsResponse", () => [{
    no: 1,
    name: "featured_listings",
    kind: "message",
    T: PublicGrokBotMarketplaceListing,
    repeated: !0
  }, {
    no: 2,
    name: "listings",
    kind: "message",
    T: PublicGrokBotMarketplaceListing,
    repeated: !0
  }, {
    no: 3,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "all_categories_order",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetPublicGrokBotMarketplaceListingRequest = proto3.makeMessageType("aiserver.v1.GetPublicGrokBotMarketplaceListingRequest", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }]),
  GetPublicGrokBotMarketplaceListingResponse = proto3.makeMessageType("aiserver.v1.GetPublicGrokBotMarketplaceListingResponse", () => [{
    no: 1,
    name: "listing",
    kind: "message",
    T: PublicGrokBotMarketplaceListing
  }, {
    no: 2,
    name: "template_get_url",
    kind: "scalar",
    T: 9
  }]),
  GrokBotMarketplaceListing = proto3.makeMessageType("aiserver.v1.GrokBotMarketplaceListing", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "template_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "pinned_template_version_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "blob_object_key",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "image_url",
    kind: "scalar",
    T: 9,
    oneof: "avatar"
  }, {
    no: 8,
    name: "default_avatar",
    kind: "message",
    T: GrokBotMarketplaceDefaultAvatar,
    oneof: "avatar"
  }, {
    no: 9,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GrokBotMarketplaceListingStatus)
  }, {
    no: 10,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 15,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 16,
    name: "creator_id",
    kind: "scalar",
    T: 3
  }, {
    no: 17,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 18,
    name: "categories",
    kind: "message",
    T: GrokBotMarketplaceCategory,
    repeated: !0
  }]),
  CreateGrokBotMarketplaceListingInternalRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotMarketplaceListingInternalRequest", () => [{
    no: 1,
    name: "template_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "creator_id",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "category_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  ListGrokBotMarketplaceListingsInternalRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotMarketplaceListingsInternalRequest", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GrokBotMarketplaceListingStatus),
    opt: !0
  }, {
    no: 2,
    name: "category",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "template_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotMarketplaceListingsInternalResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotMarketplaceListingsInternalResponse", () => [{
    no: 1,
    name: "listings",
    kind: "message",
    T: GrokBotMarketplaceListing,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotMarketplaceListingInternalRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotMarketplaceListingInternalRequest", () => [{
    no: 1,
    name: "listing_id",
    kind: "scalar",
    T: 3
  }]),
  UpdateGrokBotMarketplaceListingInternalRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotMarketplaceListingInternalRequest", () => [{
    no: 1,
    name: "listing_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "category",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "name",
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
    no: 6,
    name: "image_url",
    kind: "scalar",
    T: 9,
    oneof: "avatar"
  }, {
    no: 7,
    name: "default_avatar",
    kind: "message",
    T: GrokBotMarketplaceDefaultAvatar,
    oneof: "avatar"
  }, {
    no: 11,
    name: "creator_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 12,
    name: "category_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }, {
    no: 13,
    name: "replace_categories",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GrokBotMarketplaceCreator = proto3.makeMessageType("aiserver.v1.GrokBotMarketplaceCreator", () => [{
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
    name: "profile_photo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "handles",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 5,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }]),
  CreateGrokBotMarketplaceCreatorInternalRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotMarketplaceCreatorInternalRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "profile_photo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "handles",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  ListGrokBotMarketplaceCreatorsInternalRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotMarketplaceCreatorsInternalRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotMarketplaceCreatorsInternalResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotMarketplaceCreatorsInternalResponse", () => [{
    no: 1,
    name: "creators",
    kind: "message",
    T: GrokBotMarketplaceCreator,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotMarketplaceCreatorInternalRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotMarketplaceCreatorInternalRequest", () => [{
    no: 1,
    name: "creator_id",
    kind: "scalar",
    T: 3
  }]),
  UpdateGrokBotMarketplaceCreatorInternalRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotMarketplaceCreatorInternalRequest", () => [{
    no: 1,
    name: "creator_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "profile_photo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "handles",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 5,
    name: "replace_handles",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GrokBotMarketplaceCategory = proto3.makeMessageType("aiserver.v1.GrokBotMarketplaceCategory", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  CreateGrokBotMarketplaceCategoryInternalRequest = proto3.makeMessageType("aiserver.v1.CreateGrokBotMarketplaceCategoryInternalRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotMarketplaceCategoriesInternalRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotMarketplaceCategoriesInternalRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotMarketplaceCategoriesInternalResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotMarketplaceCategoriesInternalResponse", () => [{
    no: 1,
    name: "categories",
    kind: "message",
    T: GrokBotMarketplaceCategory,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotMarketplaceCategoryInternalRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotMarketplaceCategoryInternalRequest", () => [{
    no: 1,
    name: "category_id",
    kind: "scalar",
    T: 3
  }]),
  UpdateGrokBotMarketplaceCategoryInternalRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotMarketplaceCategoryInternalRequest", () => [{
    no: 1,
    name: "category_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetGrokBotMarketplaceListingTemplateInternalRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotMarketplaceListingTemplateInternalRequest", () => [{
    no: 1,
    name: "listing_id",
    kind: "scalar",
    T: 3
  }]),
  GetGrokBotMarketplaceListingTemplateInternalResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotMarketplaceListingTemplateInternalResponse", () => [{
    no: 1,
    name: "recipe_json",
    kind: "scalar",
    T: 9
  }]),
  GetGrokBotMarketplaceListingSourceTemplateInternalRequest = proto3.makeMessageType("aiserver.v1.GetGrokBotMarketplaceListingSourceTemplateInternalRequest", () => [{
    no: 1,
    name: "listing_id",
    kind: "scalar",
    T: 3
  }]),
  GetGrokBotMarketplaceListingSourceTemplateInternalResponse = proto3.makeMessageType("aiserver.v1.GetGrokBotMarketplaceListingSourceTemplateInternalResponse", () => [{
    no: 1,
    name: "recipe_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "template_version_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "version",
    kind: "scalar",
    T: 13
  }]),
  DeleteGrokBotMarketplaceListingInternalRequest = proto3.makeMessageType("aiserver.v1.DeleteGrokBotMarketplaceListingInternalRequest", () => [{
    no: 1,
    name: "listing_id",
    kind: "scalar",
    T: 3
  }]),
  DeleteGrokBotMarketplaceListingInternalResponse = proto3.makeMessageType("aiserver.v1.DeleteGrokBotMarketplaceListingInternalResponse", []),
  UpdateGrokBotMarketplaceListingTemplateInternalRequest = proto3.makeMessageType("aiserver.v1.UpdateGrokBotMarketplaceListingTemplateInternalRequest", () => [{
    no: 1,
    name: "listing_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "recipe_json",
    kind: "scalar",
    T: 9
  }]),
  SetGrokBotMarketplaceListingStatusInternalRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotMarketplaceListingStatusInternalRequest", () => [{
    no: 1,
    name: "listing_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GrokBotMarketplaceListingStatus)
  }]),
  PresignGrokBotMarketplaceImageUploadInternalRequest = proto3.makeMessageType("aiserver.v1.PresignGrokBotMarketplaceImageUploadInternalRequest", () => [{
    no: 1,
    name: "listing_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "image_kind",
    kind: "enum",
    T: proto3.getEnumType(GrokBotMarketplaceImageKind)
  }, {
    no: 3,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "byte_size",
    kind: "scalar",
    T: 3
  }]),
  PresignGrokBotMarketplaceImageUploadInternalResponse = proto3.makeMessageType("aiserver.v1.PresignGrokBotMarketplaceImageUploadInternalResponse", () => [{
    no: 1,
    name: "put_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "public_url",
    kind: "scalar",
    T: 9
  }]),
  PresignGrokBotMarketplaceCreatorProfileUploadInternalRequest = proto3.makeMessageType("aiserver.v1.PresignGrokBotMarketplaceCreatorProfileUploadInternalRequest", () => [{
    no: 1,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "byte_size",
    kind: "scalar",
    T: 3
  }]),
  PreviewGrokBotMarketplaceSourceInternalRequest = proto3.makeMessageType("aiserver.v1.PreviewGrokBotMarketplaceSourceInternalRequest", () => [{
    no: 1,
    name: "source_ref",
    kind: "scalar",
    T: 9
  }]),
  PreviewGrokBotMarketplaceSourceInternalResponse = proto3.makeMessageType("aiserver.v1.PreviewGrokBotMarketplaceSourceInternalResponse", () => [{
    no: 1,
    name: "template_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "share_id",
    kind: "scalar",
    T: 9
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
    name: "avatar_shape",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "avatar_color",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "published",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "active_version",
    kind: "scalar",
    T: 13
  }, {
    no: 9,
    name: "eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "ineligibility_reason",
    kind: "scalar",
    T: 9
  }]),
  GrokBotTranscriptEntry = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptEntry", () => [{
    no: 1,
    name: "seq",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "entry_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 12,
    opt: !0
  }, {
    no: 4,
    name: "blob_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "updated_seq",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "body_omitted",
    kind: "scalar",
    T: 8
  }]),
  GrokBotTranscriptEntryDelete = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptEntryDelete", () => [{
    no: 1,
    name: "seq",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "updated_seq",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotTranscriptCursor = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptCursor", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "generation",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "after_updated_seq",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  WatchGrokBotTranscriptsRequest = proto3.makeMessageType("aiserver.v1.WatchGrokBotTranscriptsRequest", () => [{
    no: 1,
    name: "cursors",
    kind: "message",
    T: GrokBotTranscriptCursor,
    repeated: !0
  }, {
    no: 2,
    name: "include_unlisted_agents",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "inline_body_max_bytes",
    kind: "scalar",
    T: 13
  }]),
  GrokBotTranscriptWatchConnected = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchConnected", () => [{
    no: 1,
    name: "stream_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "server_time_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "absolute_lifetime_ms",
    kind: "scalar",
    T: 3
  }]),
  GrokBotTranscriptWatchRows = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchRows", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "generation",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "entries",
    kind: "message",
    T: GrokBotTranscriptEntry,
    repeated: !0
  }, {
    no: 4,
    name: "deletes",
    kind: "message",
    T: GrokBotTranscriptEntryDelete,
    repeated: !0
  }, {
    no: 5,
    name: "replay",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotTranscriptWatchCleared = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchCleared", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_generation",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotTranscriptWatchCursorTooOld = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchCursorTooOld", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "generation",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotTranscriptWatchHeartbeat = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchHeartbeat", () => [{
    no: 1,
    name: "server_time_ms",
    kind: "scalar",
    T: 3
  }]),
  GrokBotAgentLiveActivity = proto3.makeMessageType("aiserver.v1.GrokBotAgentLiveActivity", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "detail",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "target",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "call_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotAgentAwaitingState = proto3.makeMessageType("aiserver.v1.GrokBotAgentAwaitingState", () => [{
    no: 1,
    name: "tab_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "since_ms",
    kind: "scalar",
    T: 3
  }]),
  GrokBotAgentLiveState = proto3.makeMessageType("aiserver.v1.GrokBotAgentLiveState", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_running",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "is_composing_message",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_retrying",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "activity",
    kind: "message",
    T: GrokBotAgentLiveActivity,
    opt: !0
  }, {
    no: 6,
    name: "awaiting",
    kind: "message",
    T: GrokBotAgentAwaitingState,
    opt: !0
  }, {
    no: 7,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "stale_after_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "box_handoff_request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "box_handoff_instruction",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "active_group_member_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "has_running_subagents",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "surface_task_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotAgentClientState = proto3.makeMessageType("aiserver.v1.GrokBotAgentClientState", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "last_viewed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "unread_count",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "last_activity_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "last_entry_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "last_entry_kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "last_message_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "last_message_preview",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "notifications_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "notify_on_updates_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "hidden_from_sidebar",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "last_entry_preview",
    kind: "message",
    T: GrokBotAgentEntryPreview,
    opt: !0
  }, {
    no: 14,
    name: "last_message_task_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GrokBotAgentEntryPreview = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview", () => [{
    no: 1,
    name: "text",
    kind: "message",
    T: GrokBotAgentEntryPreview_Text,
    oneof: "preview"
  }, {
    no: 2,
    name: "sent_agent_message",
    kind: "message",
    T: GrokBotAgentEntryPreview_AgentMessage,
    oneof: "preview"
  }, {
    no: 3,
    name: "received_agent_message",
    kind: "message",
    T: GrokBotAgentEntryPreview_AgentMessage,
    oneof: "preview"
  }, {
    no: 4,
    name: "attachments",
    kind: "message",
    T: GrokBotAgentEntryPreview_Attachments,
    oneof: "preview"
  }, {
    no: 5,
    name: "link",
    kind: "message",
    T: GrokBotAgentEntryPreview_Link,
    oneof: "preview"
  }, {
    no: 6,
    name: "widget_prompt",
    kind: "message",
    T: GrokBotAgentEntryPreview_WidgetPrompt,
    oneof: "preview"
  }, {
    no: 7,
    name: "widget_answered",
    kind: "message",
    T: GrokBotAgentEntryPreview_WidgetAnswered,
    oneof: "preview"
  }, {
    no: 8,
    name: "widget_options",
    kind: "message",
    T: GrokBotAgentEntryPreview_WidgetOptions,
    oneof: "preview"
  }]),
  GrokBotAgentEntryPreview_Text = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.Text", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "copy_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "GrokBotAgentEntryPreview_Text"
  }),
  GrokBotAgentEntryPreview_AgentMessage = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.AgentMessage", () => [{
    no: 1,
    name: "peer_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "GrokBotAgentEntryPreview_AgentMessage"
  }),
  GrokBotAgentEntryPreview_AttachmentKindCount = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.AttachmentKindCount", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 13
  }], {
    localName: "GrokBotAgentEntryPreview_AttachmentKindCount"
  }),
  GrokBotAgentEntryPreview_Attachments = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.Attachments", () => [{
    no: 1,
    name: "count",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "kinds",
    kind: "message",
    T: GrokBotAgentEntryPreview_AttachmentKindCount,
    repeated: !0
  }], {
    localName: "GrokBotAgentEntryPreview_Attachments"
  }),
  GrokBotAgentEntryPreview_Link = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.Link", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }], {
    localName: "GrokBotAgentEntryPreview_Link"
  }),
  GrokBotAgentEntryPreview_WidgetPrompt = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.WidgetPrompt", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }], {
    localName: "GrokBotAgentEntryPreview_WidgetPrompt"
  }),
  GrokBotAgentEntryPreview_WidgetAnswered = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.WidgetAnswered", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "answer",
    kind: "scalar",
    T: 9
  }], {
    localName: "GrokBotAgentEntryPreview_WidgetAnswered"
  }),
  GrokBotAgentEntryPreview_WidgetOptions = proto3.makeMessageType("aiserver.v1.GrokBotAgentEntryPreview.WidgetOptions", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "options",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "GrokBotAgentEntryPreview_WidgetOptions"
  }),
  GrokBotAgentSession = proto3.makeMessageType("aiserver.v1.GrokBotAgentSession", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAgentSessionKind)
  }, {
    no: 4,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "last_activity_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  ListGrokBotAgentSessionsRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentSessionsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  ListGrokBotAgentSessionsResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: GrokBotAgentSession,
    repeated: !0
  }]),
  GrokBotTranscriptWatchAgentState = proto3.makeMessageType("aiserver.v1.GrokBotTranscriptWatchAgentState", () => [{
    no: 1,
    name: "live",
    kind: "message",
    T: GrokBotAgentLiveState,
    repeated: !0
  }, {
    no: 2,
    name: "snapshot",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "client",
    kind: "message",
    T: GrokBotAgentClientState,
    repeated: !0
  }]),
  SetGrokBotAgentClientStateRequest = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentClientStateRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mark_read",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "mark_unread",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "notifications_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "notify_on_updates_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "hidden_from_sidebar",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SetGrokBotAgentClientStateResponse = proto3.makeMessageType("aiserver.v1.SetGrokBotAgentClientStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "message",
    T: GrokBotAgentClientState
  }]),
  ListGrokBotAgentStatusesRequest = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentStatusesRequest", () => [{
    no: 1,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotAgentStatus = proto3.makeMessageType("aiserver.v1.GrokBotAgentStatus", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "live",
    kind: "message",
    T: GrokBotAgentLiveState,
    opt: !0
  }, {
    no: 3,
    name: "client",
    kind: "message",
    T: GrokBotAgentClientState,
    opt: !0
  }, {
    no: 4,
    name: "is_running",
    kind: "scalar",
    T: 8
  }]),
  ListGrokBotAgentStatusesResponse = proto3.makeMessageType("aiserver.v1.ListGrokBotAgentStatusesResponse", () => [{
    no: 1,
    name: "statuses",
    kind: "message",
    T: GrokBotAgentStatus,
    repeated: !0
  }]),
  ReadGrokBotAgentAttachmentChunkRequest = proto3.makeMessageType("aiserver.v1.ReadGrokBotAgentAttachmentChunkRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "offset",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "length",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReadGrokBotAgentAttachmentChunkResponse = proto3.makeMessageType("aiserver.v1.ReadGrokBotAgentAttachmentChunkResponse", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "total_size",
    kind: "scalar",
    T: 3
  }]),
  ResolveGrokBotAttachmentReadsRequest = proto3.makeMessageType("aiserver.v1.ResolveGrokBotAttachmentReadsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GrokBotAttachmentRead = proto3.makeMessageType("aiserver.v1.GrokBotAttachmentRead", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(GrokBotAttachmentReadOutcome)
  }, {
    no: 3,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "content_type",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  ResolveGrokBotAttachmentReadsResponse = proto3.makeMessageType("aiserver.v1.ResolveGrokBotAttachmentReadsResponse", () => [{
    no: 1,
    name: "reads",
    kind: "message",
    T: GrokBotAttachmentRead,
    repeated: !0
  }]),
  ReadGrokBotGroupChatDocumentRequest = proto3.makeMessageType("aiserver.v1.ReadGrokBotGroupChatDocumentRequest", () => [{
    no: 1,
    name: "group_chat_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "document_id",
    kind: "scalar",
    T: 9
  }]),
  GrokBotGroupChatDocumentAssetUrl = proto3.makeMessageType("aiserver.v1.GrokBotGroupChatDocumentAssetUrl", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  ReadGrokBotGroupChatDocumentResponse = proto3.makeMessageType("aiserver.v1.ReadGrokBotGroupChatDocumentResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "assets",
    kind: "message",
    T: GrokBotGroupChatDocumentAssetUrl,
    repeated: !0
  }]),
  ReadGrokBotGroupChatCanvasRequest = proto3.makeMessageType("aiserver.v1.ReadGrokBotGroupChatCanvasRequest", () => [{
    no: 1,
    name: "group_chat_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }]),
  ReadGrokBotGroupChatCanvasResponse = proto3.makeMessageType("aiserver.v1.ReadGrokBotGroupChatCanvasResponse", () => [{
    no: 1,
    name: "render_bundle_gzip",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "data_json",
    kind: "scalar",
    T: 12,
    opt: !0
  }]),
  ReadGrokBotMcpAppDocumentRequest = proto3.makeMessageType("aiserver.v1.ReadGrokBotMcpAppDocumentRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }])