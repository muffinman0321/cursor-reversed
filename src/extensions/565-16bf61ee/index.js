"use strict";

exports.id = 565, exports.ids = [565], exports.modules = {
  11565(t, e, s) {
    s.d(e, {
      default: () => f
    });
    var r = s(63652);
    async function f(t) {
      const e = Buffer.isBuffer(t.bytes) ? t.bytes : Buffer.from(t.bytes),
        s = new r.Cm({
          data: e
        });
      try {
        const t = await s.getText();
        return {
          text: "string" == typeof t.text ? t.text : ""
        };
      } finally {
        await s.destroy();
      }
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/565.js.map
