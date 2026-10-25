function cYd(t) {
  return new s7t({
    ...t,
    currentInAppAd: void 0
  });
}
function Xzo(t) {
  const e = t.get(aIr, -1);
  if (e) return Qzo?.raw !== e && (Qzo = {
    raw: e,
    parsed: cYd(s7t.fromJsonString(e, {
      ignoreUnknownFields: !0
    }))
  }), Qzo.parsed;
}
var aIr,
  Qzo,
  Zzo = L({
    "aiServerConfigStorage.js"() {
      "use strict";

      E(), Qke(), aIr = "cursorai/serverConfig";
    }
  }),
  uYd = {};
fa(uYd, {
  ExperimentService: () => J9,
  IExperimentService: () => Pr
});