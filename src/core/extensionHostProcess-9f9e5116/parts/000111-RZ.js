RZ = t.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.Option", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_Option"
  }),
  IIn = t.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.SpeedOption", () => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_SpeedOption"
  })