YPn = t.makeMessageType("aiserver.v1.GetSentryProjectsResponse", () => [{
    no: 1,
    name: "projects",
    kind: "message",
    T: zPn,
    repeated: !0
  }, {
    no: 2,
    name: "organization_slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  jPn = t.makeMessageType("aiserver.v1.DisconnectSentryRequest", []),
  XPn = t.makeMessageType("aiserver.v1.DisconnectSentryResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  JPn = {
    typeName: "aiserver.v1.AutomationsService",
    methods: {
      createAutomation: {
        name: "CreateAutomation",
        I: HZ,
        O: VZ,
        kind: c.Unary
      },
      listAutomations: {
        name: "ListAutomations",
        I: fOn,
        O: WZ,
        kind: c.Unary
      },
      getAutomation: {
        name: "GetAutomation",
        I: KZ,
        O: $Z,
        kind: c.Unary
      },
      updateAutomation: {
        name: "UpdateAutomation",
        I: zZ,
        O: YZ,
        kind: c.Unary
      },
      createSandAutomation: {
        name: "CreateSandAutomation",
        I: HZ,
        O: VZ,
        kind: c.Unary
      },
      listSandAutomations: {
        name: "ListSandAutomations",
        I: hOn,
        O: WZ,
        kind: c.Unary
      },
      getSandAutomation: {
        name: "GetSandAutomation",
        I: KZ,
        O: $Z,
        kind: c.Unary
      },
      updateSandAutomation: {
        name: "UpdateSandAutomation",
        I: zZ,
        O: YZ,
        kind: c.Unary
      },
      deleteSandAutomation: {
        name: "DeleteSandAutomation",
        I: jZ,
        O: XZ,
        kind: c.Unary
      },
      reassignAutomationOwner: {
        name: "ReassignAutomationOwner",
        I: ROn,
        O: SOn,
        kind: c.Unary
      },
      updateAutomationAuthoringMode: {
        name: "UpdateAutomationAuthoringMode",
        I: yOn,
        O: COn,
        kind: c.Unary
      },
      validateAutomationSpec: {
        name: "ValidateAutomationSpec",
        I: TOn,
        O: gOn,
        kind: c.Unary
      },
      applyAutomationSpec: {
        name: "ApplyAutomationSpec",
        I: kOn,
        O: vOn,
        kind: c.Unary
      },
      deleteAutomation: {
        name: "DeleteAutomation",
        I: jZ,
        O: XZ,
        kind: c.Unary
      },
      testAutomation: {
        name: "TestAutomation",
        I: IOn,
        O: AOn,
        kind: c.Unary
      },
      testAutomationFilter: {
        name: "TestAutomationFilter",
        I: xOn,
        O: BOn,
        kind: c.Unary
      },
      listAutomationRuns: {
        name: "ListAutomationRuns",
        I: MOn,
        O: OOn,
        kind: c.Unary
      },
      getAutomationRun: {
        name: "GetAutomationRun",
        I: POn,
        O: bOn,
        kind: c.Unary
      },
      listAllRuns: {
        name: "ListAllRuns",
        I: DOn,
        O: UOn,
        kind: c.Unary
      },
      listAgentSdkAutomationRuns: {
        name: "ListAgentSdkAutomationRuns",
        I: LOn,
        O: GOn,
        kind: c.Unary
      },
      getRunSummary: {
        name: "GetRunSummary",
        I: ePn,
        O: nPn,
        kind: c.Unary
      },
      getSecuritybotResolutionStats: {
        name: "GetSecuritybotResolutionStats",
        I: rPn,
        O: sPn,
        kind: c.Unary
      },
      getApprovalAgentAnalytics: {
        name: "GetApprovalAgentAnalytics",
        I: oPn,
        O: iPn,
        kind: c.Unary
      },
      getManagedAutomationTeamSettings: {
        name: "GetManagedAutomationTeamSettings",
        I: lPn,
        O: mPn,
        kind: c.Unary
      },
      updateManagedAutomationTeamSettings: {
        name: "UpdateManagedAutomationTeamSettings",
        I: cPn,
        O: dPn,
        kind: c.Unary
      },
      getChangeMonitorTeamSettings: {
        name: "GetChangeMonitorTeamSettings",
        I: uPn,
        O: pPn,
        kind: c.Unary
      },
      cancelAutomationRun: {
        name: "CancelAutomationRun",
        I: _Pn,
        O: TPn,
        kind: c.Unary
      },
      cancelAllAutomationRuns: {
        name: "CancelAllAutomationRuns",
        I: gPn,
        O: kPn,
        kind: c.Unary
      },
      retryAutomationRun: {
        name: "RetryAutomationRun",
        I: vPn,
        O: hPn,
        kind: c.Unary
      },
      listAutomationMemories: {
        name: "ListAutomationMemories",
        I: FOn,
        O: qOn,
        kind: c.Unary
      },
      getAutomationMemory: {
        name: "GetAutomationMemory",
        I: HOn,
        O: VOn,
        kind: c.Unary
      },
      updateAutomationMemory: {
        name: "UpdateAutomationMemory",
        I: WOn,
        O: KOn,
        kind: c.Unary
      },
      deleteAutomationMemory: {
        name: "DeleteAutomationMemory",
        I: $On,
        O: zOn,
        kind: c.Unary
      },
      listHostedFlaggedVulnerabilities: {
        name: "ListHostedFlaggedVulnerabilities",
        I: YOn,
        O: XOn,
        kind: c.Unary
      },
      updateHostedFlaggedVulnerability: {
        name: "UpdateHostedFlaggedVulnerability",
        I: JOn,
        O: QOn,
        kind: c.Unary
      },
      listWorkflowTemplates: {
        name: "ListWorkflowTemplates",
        I: CPn,
        O: IPn,
        kind: c.Unary
      },
      getWorkflowTemplate: {
        name: "GetWorkflowTemplate",
        I: APn,
        O: NPn,
        kind: c.Unary
      },
      createWorkflowFromTemplate: {
        name: "CreateWorkflowFromTemplate",
        I: MPn,
        O: OPn,
        kind: c.Unary
      },
      validateAutomationTools: {
        name: "ValidateAutomationTools",
        I: PPn,
        O: bPn,
        kind: c.Unary
      },
      builderCompletion: {
        name: "BuilderCompletion",
        I: LPn,
        O: GPn,
        kind: c.Unary
      },
      disableAutomationForTeamShutdown: {
        name: "DisableAutomationForTeamShutdown",
        I: xPn,
        O: BPn,
        kind: c.Unary
      },
      getSentryAuthUrl: {
        name: "GetSentryAuthUrl",
        I: FPn,
        O: qPn,
        kind: c.Unary
      },
      connectSentryCallback: {
        name: "ConnectSentryCallback",
        I: HPn,
        O: VPn,
        kind: c.Unary
      },
      getSentryStatus: {
        name: "GetSentryStatus",
        I: WPn,
        O: KPn,
        kind: c.Unary
      },
      getSentryProjects: {
        name: "GetSentryProjects",
        I: $Pn,
        O: YPn,
        kind: c.Unary
      },
      disconnectSentry: {
        name: "DisconnectSentry",
        I: jPn,
        O: XPn,
        kind: c.Unary
      }
    }
  }