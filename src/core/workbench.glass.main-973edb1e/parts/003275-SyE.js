SyE = x.makeMessageType("aiserver.v1.SuspendTeamServiceAccountRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "service_account_id",
    kind: "scalar",
    T: 9
  }]),
  kyE = x.makeMessageType("aiserver.v1.SuspendTeamServiceAccountResponse", []),
  wyE = x.makeMessageType("aiserver.v1.ResumeTeamServiceAccountRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "service_account_id",
    kind: "scalar",
    T: 9
  }]),
  CyE = x.makeMessageType("aiserver.v1.ResumeTeamServiceAccountResponse", [])