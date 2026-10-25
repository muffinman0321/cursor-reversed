lre = ws.makeMessageType("aiserver.v1.ListKeyringsRequest", () => [{
        no: 1,
        name: "mode",
        kind: "enum",
        T: ws.getEnumType(F9)
      }]),
      pre = ws.makeMessageType("aiserver.v1.ListKeyringsResponse", () => [{
        no: 1,
        name: "keyrings",
        kind: "message",
        T: dre,
        repeated: !0
      }]),
      cre = ws.makeMessageType("aiserver.v1.GetKeyringRequest", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }]),
      ure = ws.makeMessageType("aiserver.v1.GetKeyringResponse", () => [{
        no: 1,
        name: "keyring",
        kind: "message",
        T: dre,
        opt: !0
      }]),
      Tre = ws.makeMessageType("aiserver.v1.CreateKeyringRequest", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]),
      _re = ws.makeMessageType("aiserver.v1.CreateKeyringResponse", () => [{
        no: 1,
        name: "keyring",
        kind: "message",
        T: dre
      }]),
      gre = ws.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsRequest", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "secret_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "initial_grants",
        kind: "message",
        T: Pre,
        repeated: !0
      }]),
      kre = ws.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsResponse", () => [{
        no: 1,
        name: "keyring",
        kind: "message",
        T: dre
      }, {
        no: 2,
        name: "copied_secret_count",
        kind: "scalar",
        T: 5
      }]),
      hre = ws.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "secret_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      fre = ws.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringResponse", () => [{
        no: 1,
        name: "copied_secret_count",
        kind: "scalar",
        T: 5
      }]),
      vre = ws.makeMessageType("aiserver.v1.RenameKeyringRequest", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]),
      Ere = ws.makeMessageType("aiserver.v1.RenameKeyringResponse", () => [{
        no: 1,
        name: "keyring",
        kind: "message",
        T: dre
      }]),
      yre = ws.makeMessageType("aiserver.v1.DeleteKeyringRequest", () => [{
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
      }]),
      Sre = ws.makeMessageType("aiserver.v1.DeleteKeyringResponse", []),
      Rre = ws.makeMessageType("aiserver.v1.KeyringSecret", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "level",
        kind: "enum",
        T: ws.getEnumType(K0)
      }, {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }]),
      Nre = ws.makeMessageType("aiserver.v1.ListKeyringSecretsRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }]),
      Cre = ws.makeMessageType("aiserver.v1.ListKeyringSecretsResponse", () => [{
        no: 1,
        name: "secrets",
        kind: "message",
        T: Rre,
        repeated: !0
      }]),
      Ire = ws.makeMessageType("aiserver.v1.CreateKeyringSecretRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "value",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "level",
        kind: "enum",
        T: ws.getEnumType(K0)
      }]),
      bre = ws.makeMessageType("aiserver.v1.CreateKeyringSecretResponse", []),
      wre = ws.makeMessageType("aiserver.v1.UpdateKeyringSecretRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "level",
        kind: "enum",
        T: ws.getEnumType(K0),
        opt: !0
      }]),
      Are = ws.makeMessageType("aiserver.v1.UpdateKeyringSecretResponse", []),
      Ore = ws.makeMessageType("aiserver.v1.RevokeKeyringSecretRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]),
      Mre = ws.makeMessageType("aiserver.v1.RevokeKeyringSecretResponse", []),
      Pre = ws.makeMessageType("aiserver.v1.KeyringGrant", () => [{
        no: 1,
        name: "principal_type",
        kind: "enum",
        T: ws.getEnumType(L9)
      }, {
        no: 2,
        name: "principal_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "access_level",
        kind: "enum",
        T: ws.getEnumType(x9)
      }]),
      Dre = ws.makeMessageType("aiserver.v1.ListKeyringGrantsRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }]),
      Ure = ws.makeMessageType("aiserver.v1.ListKeyringGrantsResponse", () => [{
        no: 1,
        name: "grants",
        kind: "message",
        T: Pre,
        repeated: !0
      }]),
      Fre = ws.makeMessageType("aiserver.v1.GrantKeyringPermissionsRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "principal_type",
        kind: "enum",
        T: ws.getEnumType(L9)
      }, {
        no: 3,
        name: "principal_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "access_level",
        kind: "enum",
        T: ws.getEnumType(x9)
      }]),
      Lre = ws.makeMessageType("aiserver.v1.GrantKeyringPermissionsResponse", []),
      xre = ws.makeMessageType("aiserver.v1.UpdateKeyringPermissionsRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "principal_type",
        kind: "enum",
        T: ws.getEnumType(L9)
      }, {
        no: 3,
        name: "principal_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "access_level",
        kind: "enum",
        T: ws.getEnumType(x9)
      }]),
      Gre = ws.makeMessageType("aiserver.v1.UpdateKeyringPermissionsResponse", []),
      Bre = ws.makeMessageType("aiserver.v1.RevokeKeyringPermissionsRequest", () => [{
        no: 1,
        name: "keyring_public_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "principal_type",
        kind: "enum",
        T: ws.getEnumType(L9)
      }, {
        no: 3,
        name: "principal_id",
        kind: "scalar",
        T: 9
      }]),
      qre = ws.makeMessageType("aiserver.v1.RevokeKeyringPermissionsResponse", []),
      Vre = ws.makeMessageType("aiserver.v1.CloudAgentVoiceCall", () => [{
        no: 1,
        name: "call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "anchor_line_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "anchor_server_line_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "started_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "connected_at_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 6,
        name: "ended_at_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 7,
        name: "turns",
        kind: "message",
        T: Wre,
        repeated: !0
      }, {
        no: 8,
        name: "user_turn_count",
        kind: "scalar",
        T: 13
      }, {
        no: 9,
        name: "assistant_turn_count",
        kind: "scalar",
        T: 13
      }, {
        no: 10,
        name: "last_heard_at_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }]),
      Wre = ws.makeMessageType("aiserver.v1.CloudAgentVoiceCall.Turn", () => [{
        no: 1,
        name: "speaker",
        kind: "enum",
        T: ws.getEnumType(Hre)
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "item_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "CloudAgentVoiceCall_Turn"
      }),
      Hre = ws.makeEnum("aiserver.v1.CloudAgentVoiceCall.Turn.Speaker", [{
        no: 0,
        name: "SPEAKER_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SPEAKER_USER",
        localName: "USER"
      }, {
        no: 2,
        name: "SPEAKER_ASSISTANT",
        localName: "ASSISTANT"
      }]),
      $re = ws.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallRequest", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "call",
        kind: "message",
        T: Vre
      }]),
      Kre = ws.makeMessageType("aiserver.v1.SaveCloudAgentVoiceCallResponse", () => [{
        no: 1,
        name: "call",
        kind: "message",
        T: Vre
      }])