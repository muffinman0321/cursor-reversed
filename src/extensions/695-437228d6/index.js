"use strict";

exports.id = 695, exports.ids = [695], exports.modules = {
  93695(e, n, t) {
    t.r(n), t.d(n, {
      createPrivateInferenceLoopClient: () => l
    });
    var i = t(33002),
      r = t(37949),
      o = t(40723),
      a = t(36732),
      c = t(94698),
      s = t(17479);
    const d = (0, r.h)("agent-host:private-inference");
    async function l(e) {
      const n = e.piOptions.decision;
      if ("fail-closed" === n.kind || "enrollment-pending" === n.kind) return f(e, n.configErrorDetail);
      try {
        const t = await (0, a._x)({
          configFile: n.configFile,
          env: e.piOptions.env,
          onCatalogParsed: e.piOptions.onCatalogParsed
        });
        return d.info((0, i.q6)(), "Private inference construction active"), (0, o.x)({
          sessionProvider: (0, a.uK)(t),
          catalog: t,
          ...v(e),
          ...(void 0 === e.backendClients.privateInferenceBackend || void 0 === e.host.privateInferenceUsage ? {} : {
            usageAdmission: (0, c.$)(e.backendClients.privateInferenceBackend, e.host.privateInferenceUsage)
          })
        });
      } catch (n) {
        return f(e, (0, s.g)(n));
      }
    }
    function f(e, n) {
      return d.info((0, i.q6)(), `Private inference unusable. Turns will fail: ${n}`), (0, o.x)({
        sessionProvider: void 0,
        catalog: void 0,
        configErrorDetail: n,
        ...v(e)
      });
    }
    function v(e) {
      return {
        getPrivacyModeEnum: () => e.backendClients.runtimeCapabilities?.getPrivacyModeEnum?.(),
        attachAttemptContext: e.attachAttemptContext
      };
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-agent-host/dist/695.js.map
