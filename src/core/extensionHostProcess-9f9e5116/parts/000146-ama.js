ama = t.makeMessageType("aiserver.v1.SuspendTeamServiceAccountRequest", () => [{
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
  tma = t.makeMessageType("aiserver.v1.SuspendTeamServiceAccountResponse", []),
  rma = t.makeMessageType("aiserver.v1.ResumeTeamServiceAccountRequest", () => [{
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
  sma = t.makeMessageType("aiserver.v1.ResumeTeamServiceAccountResponse", [])