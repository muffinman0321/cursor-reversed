"use strict";

exports.id = 524, exports.ids = [524], exports.modules = {
  29524(e, r, s) {
    s.d(r, {
      registerWebpCodecWithStartupDiagnostics: () => c
    });
    var t = s(37949),
      o = s(10598);
    const a = (0, t.h)("cursor-agent-host");
    function c(e) {
      const r = (0, o.Zu2)();
      r.registered ? a.info(e, "webp_codec.startup", {
        registered: !0
      }) : a.error(e, "webp_codec.startup.unavailable", {
        registered: !1,
        reason: r.reason,
        platform: process.platform,
        arch: process.arch
      });
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-agent-host/dist/524.js.map
