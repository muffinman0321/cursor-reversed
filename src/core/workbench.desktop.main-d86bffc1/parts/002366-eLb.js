eLb = S.makeMessageType("aiserver.v1.SuspendTeamServiceAccountRequest", () => [{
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
  tLb = S.makeMessageType("aiserver.v1.SuspendTeamServiceAccountResponse", []),
  nLb = S.makeMessageType("aiserver.v1.ResumeTeamServiceAccountRequest", () => [{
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
  iLb = S.makeMessageType("aiserver.v1.ResumeTeamServiceAccountResponse", [])