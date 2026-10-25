89350(e, t, i) {
    i.d(t, {
      w: () => o
    });
    var r = i(11762);
    function n(e, t, i) {
      e.appendLine?.(`${t}: ${String(i)}`);
    }
    async function o(e) {
      const t = async () => {
        if (void 0 !== e.extensionPath && 0 !== e.extensionPath.length) try {
          await e.ensureCanvasSdkMirror({
            extensionPath: e.extensionPath
          });
        } catch (t) {
          if ((0, r.t6)(t)) return;
          n(e, "Canvas SDK mirror failed", t);
        }
      };
      try {
        if (!e.getAuthToken()) return void (await t());
        const i = await e.getManagedSkills();
        await e.syncBuiltinSkills(e.ctx, {
          managedSkills: i.skills ?? []
        }), await t();
      } catch (i) {
        n(e, "Failed to sync builtin skills", i), await t();
      }
    }
  },
  11762(e, t, i) {
    i.d(t, {
      I_: () => u,
      t6: () => l
    });
    var r = i(51455),
      n = i(10598),
      o = i(76760);
    const a = "canvas",
      s = ["EEXIST", "ENOTEMPTY", "ENOENT"];
    function l(e) {
      const t = e?.code;
      if ("string" == typeof t && s.includes(t)) return !0;
      const i = e instanceof Error ? e.message : "string" == typeof e ? e : "";
      return s.some(e => i.includes(e));
    }
    const c = new Map();
    async function u(e) {
      const t = e.skillsDir ?? (0, n.T2h)(),
        i = function (e = (0, n.T2h)()) {
          return (0, o.join)(e, a, "sdk");
        }(t),
        s = c.get(i);
      if (void 0 !== s) return s;
      const l = async function (e, t, i) {
        const n = function (e) {
            return (0, o.join)(e, "dist", "agent-sdk", "cursor", "canvas");
          }(e),
          s = (0, o.join)(t, a);
        try {
          await (0, r.access)(n);
        } catch (e) {
          if ("ENOENT" === e.code) return !1;
          throw e;
        }
        try {
          await (0, r.access)(s);
        } catch (e) {
          if ("ENOENT" === e.code) return !1;
          throw e;
        }
        return await (0, r.mkdir)(s, {
          recursive: !0
        }), await (0, r.rm)(i, {
          recursive: !0,
          force: !0
        }), await (0, r.cp)(n, i, {
          force: !0,
          recursive: !0
        }), !0;
      }(e.extensionPath, t, i);
      c.set(i, l);
      try {
        return await l;
      } finally {
        c.delete(i);
      }
    }
  }