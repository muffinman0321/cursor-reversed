yi();
var LYb = {
  typeName: "aiserver.v1.SandBoxService",
  methods: {
    ensureSandBox: {
      name: "EnsureSandBox",
      I: nUp,
      O: dbr,
      kind: se.Unary
    },
    ensureSandBoxWindow: {
      name: "EnsureSandBoxWindow",
      I: iUp,
      O: dbr,
      kind: se.Unary
    },
    recreateSandBox: {
      name: "RecreateSandBox",
      I: rUp,
      O: fOe,
      kind: se.Unary
    },
    forceRecreateSandBox: {
      name: "ForceRecreateSandBox",
      I: sUp,
      O: fOe,
      kind: se.Unary
    },
    adminRecreateSandBox: {
      name: "AdminRecreateSandBox",
      I: oUp,
      O: fOe,
      kind: se.Unary
    },
    adminForceRecreateSandBox: {
      name: "AdminForceRecreateSandBox",
      I: aUp,
      O: fOe,
      kind: se.Unary
    },
    adminBreakGlassDeleteSandBoxPod: {
      name: "AdminBreakGlassDeleteSandBoxPod",
      I: cUp,
      O: lUp,
      kind: se.Unary
    },
    presignSandBoxStoreWrites: {
      name: "PresignSandBoxStoreWrites",
      I: jUp,
      O: VUp,
      kind: se.Unary
    },
    completeSandBoxStoreMultipartWrites: {
      name: "CompleteSandBoxStoreMultipartWrites",
      I: qUp,
      O: KUp,
      kind: se.Unary
    },
    commitSandBoxStoreManifest: {
      name: "CommitSandBoxStoreManifest",
      I: YUp,
      O: XUp,
      kind: se.Unary
    },
    abortSandBoxStoreMultipartWrites: {
      name: "AbortSandBoxStoreMultipartWrites",
      I: ZUp,
      O: QUp,
      kind: se.Unary
    },
    presignSandBoxStoreReads: {
      name: "PresignSandBoxStoreReads",
      I: JUp,
      O: e8p,
      kind: se.Unary
    },
    statSandBoxStoreObject: {
      name: "StatSandBoxStoreObject",
      I: t8p,
      O: n8p,
      kind: se.Unary
    },
    listSandBoxStoreObjects: {
      name: "ListSandBoxStoreObjects",
      I: i8p,
      O: r8p,
      kind: se.Unary
    },
    adminGetSandBoxStoreStatus: {
      name: "AdminGetSandBoxStoreStatus",
      I: uUp,
      O: NJo,
      kind: se.Unary
    },
    adminUpdateSandBoxHost: {
      name: "AdminUpdateSandBoxHost",
      I: dUp,
      O: hUp,
      kind: se.Unary
    },
    adminGetSandBoxHostStatus: {
      name: "AdminGetSandBoxHostStatus",
      I: pUp,
      O: OJo,
      kind: se.Unary
    },
    adminSnapshotSandBoxStore: {
      name: "AdminSnapshotSandBoxStore",
      I: mUp,
      O: gUp,
      kind: se.Unary
    },
    adminListSandBoxStoreManifestVersions: {
      name: "AdminListSandBoxStoreManifestVersions",
      I: fUp,
      O: vUp,
      kind: se.Unary
    },
    adminStatSandBoxStoreObject: {
      name: "AdminStatSandBoxStoreObject",
      I: _Up,
      O: bUp,
      kind: se.Unary
    },
    adminRestoreSandBoxStoreSnapshot: {
      name: "AdminRestoreSandBoxStoreSnapshot",
      I: yUp,
      O: SUp,
      kind: se.Unary
    },
    adminHibernateSandBox: {
      name: "AdminHibernateSandBox",
      I: kUp,
      O: wUp,
      kind: se.Unary
    },
    adminRefreshSandBoxEgress: {
      name: "AdminRefreshSandBoxEgress",
      I: CUp,
      O: TUp,
      kind: se.Unary
    },
    adminListSandAgents: {
      name: "AdminListSandAgents",
      I: EUp,
      O: IUp,
      kind: se.Unary
    },
    adminGetSandAgentTranscriptPage: {
      name: "AdminGetSandAgentTranscriptPage",
      I: xUp,
      O: AUp,
      kind: se.Unary
    },
    watchSandBoxMigration: {
      name: "WatchSandBoxMigration",
      I: RUp,
      O: sGn,
      kind: se.ServerStreaming
    },
    adminWatchSandBoxMigration: {
      name: "AdminWatchSandBoxMigration",
      I: MUp,
      O: sGn,
      kind: se.ServerStreaming
    },
    getSandBoxRunState: {
      name: "GetSandBoxRunState",
      I: DUp,
      O: PUp,
      kind: se.Unary
    },
    getSandBoxUpgradeSchedule: {
      name: "GetSandBoxUpgradeSchedule",
      I: LUp,
      O: NUp,
      kind: se.Unary
    },
    scheduleSandBoxUpgrade: {
      name: "ScheduleSandBoxUpgrade",
      I: OUp,
      O: FUp,
      kind: se.Unary
    },
    cancelSandBoxUpgrade: {
      name: "CancelSandBoxUpgrade",
      I: BUp,
      O: UUp,
      kind: se.Unary
    },
    rescheduleSandBoxUpgrade: {
      name: "RescheduleSandBoxUpgrade",
      I: $Up,
      O: HUp,
      kind: se.Unary
    },
    listSandBoxes: {
      name: "ListSandBoxes",
      I: WUp,
      O: GUp,
      kind: se.Unary
    },
    notifySandAgentTurnFinished: {
      name: "NotifySandAgentTurnFinished",
      I: N4p,
      O: O4p,
      kind: se.Unary
    },
    listSandSetupManifests: {
      name: "ListSandSetupManifests",
      I: F4p,
      O: B4p,
      kind: se.Unary
    },
    listTeamSandSetupManifests: {
      name: "ListTeamSandSetupManifests",
      I: U4p,
      O: $4p,
      kind: se.Unary
    },
    saveTeamSandSetupManifest: {
      name: "SaveTeamSandSetupManifest",
      I: H4p,
      O: W4p,
      kind: se.Unary
    },
    deleteTeamSandSetupManifest: {
      name: "DeleteTeamSandSetupManifest",
      I: G4p,
      O: j4p,
      kind: se.Unary
    },
    listTeamMemberSandBoxes: {
      name: "ListTeamMemberSandBoxes",
      I: V4p,
      O: q4p,
      kind: se.Unary
    },
    killTeamMemberSandBox: {
      name: "KillTeamMemberSandBox",
      I: z4p,
      O: K4p,
      kind: se.Unary
    },
    recreateTeamMemberSandBox: {
      name: "RecreateTeamMemberSandBox",
      I: Y4p,
      O: fOe,
      kind: se.Unary
    },
    getTeamMemberSandBoxMigrationStatus: {
      name: "GetTeamMemberSandBoxMigrationStatus",
      I: X4p,
      O: Z4p,
      kind: se.Unary
    },
    startBulkTeamMemberSandBoxOperation: {
      name: "StartBulkTeamMemberSandBoxOperation",
      I: Q4p,
      O: J4p,
      kind: se.Unary
    },
    getBulkTeamMemberSandBoxOperationStatus: {
      name: "GetBulkTeamMemberSandBoxOperationStatus",
      I: eUp,
      O: tUp,
      kind: se.Unary
    },
    mintSandVoiceCallSecret: {
      name: "MintSandVoiceCallSecret",
      I: s8p,
      O: o8p,
      kind: se.Unary
    },
    beginOnePasswordConnection: {
      name: "BeginOnePasswordConnection",
      I: I4p,
      O: x4p,
      kind: se.Unary
    },
    completeOnePasswordConnection: {
      name: "CompleteOnePasswordConnection",
      I: A4p,
      O: gOe,
      kind: se.Unary
    },
    getOnePasswordState: {
      name: "GetOnePasswordState",
      I: R4p,
      O: gOe,
      kind: se.Unary
    },
    syncOnePasswordConnections: {
      name: "SyncOnePasswordConnections",
      I: M4p,
      O: gOe,
      kind: se.Unary
    },
    deleteOnePasswordConnection: {
      name: "DeleteOnePasswordConnection",
      I: D4p,
      O: gOe,
      kind: se.Unary
    },
    startOnePasswordOAuth: {
      name: "StartOnePasswordOAuth",
      I: k4p,
      O: w4p,
      kind: se.Unary
    },
    storeOnePasswordIntegrationKey: {
      name: "StoreOnePasswordIntegrationKey",
      I: C4p,
      O: T4p,
      kind: se.Unary
    },
    completeOnePasswordOAuth: {
      name: "CompleteOnePasswordOAuth",
      I: E4p,
      O: gOe,
      kind: se.Unary
    },
    approveOnePasswordCredentialRequest: {
      name: "ApproveOnePasswordCredentialRequest",
      I: P4p,
      O: cbr,
      kind: se.Unary
    },
    denyOnePasswordCredentialRequest: {
      name: "DenyOnePasswordCredentialRequest",
      I: L4p,
      O: cbr,
      kind: se.Unary
    }
  }
};
I(), yi(), I(), yi(), Su(), T8e(), icd();