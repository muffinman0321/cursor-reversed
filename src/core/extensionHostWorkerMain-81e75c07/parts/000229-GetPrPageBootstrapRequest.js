GetPrPageBootstrapRequest = proto3.makeMessageType("origin.v1.GetPrPageBootstrapRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ClientRepoIdentifier
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  GetPrPageBootstrapResponse = proto3.makeMessageType("origin.v1.GetPrPageBootstrapResponse", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: GetRepoWithMirrorInfoResponse
  }, {
    no: 2,
    name: "change_sync_snapshot",
    kind: "message",
    T: GetChangeSyncSnapshotResponse
  }, {
    no: 3,
    name: "changeset_mergeability",
    kind: "message",
    T: GetChangesetMergeabilityResponse
  }]),
  OriginPrPageService = {
    typeName: "origin.v1.OriginPrPageService",
    methods: {
      getPrPageBootstrap: {
        name: "GetPrPageBootstrap",
        I: GetPrPageBootstrapRequest,
        O: GetPrPageBootstrapResponse,
        kind: MethodKind.Unary
      }
    }
  },
  SERVICE_NAME_MAP_ORIGIN_V1 = {
    "origin.v1.OriginService": OriginService,
    "origin.v1.OriginPrPageService": OriginPrPageService
  }