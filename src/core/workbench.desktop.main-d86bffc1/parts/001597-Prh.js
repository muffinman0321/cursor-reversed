function Prh(e) {
  return new o0t({
    ...e,
    currentInAppAd: void 0
  });
}
function Qvo(e) {
  const t = e.get(XYi, -1);
  if (t) return Jvo?.raw !== t && (Jvo = {
    raw: t,
    parsed: Prh(o0t.fromJsonString(t, {
      ignoreUnknownFields: !0
    }))
  }), Jvo.parsed;
}