async function Bv() {
      oi.gW.info("Deactivating agent host extension");
      const e = cv;
      cv = void 0, e?.dispose();
      const t = av;
      av = void 0;
      try {
        t?.close();
      } catch (e) {
        oi.gW.error("Error while closing move_exec connect-only client during deactivation", e);
      }
      ev?.dispose(), ev = void 0;
      const r = Qw;
      Qw = void 0;
      try {
        r?.dispose();
      } catch (e) {
        oi.gW.error("Error while stopping the validate-only agent harness during deactivation", e);
      }
      const n = Yw;
      Yw = void 0;
      try {
        await n?.dispose(), rv.clear();
      } catch (e) {
        (0, oi.EW)("Error while disposing agent host during deactivation", e);
      } finally {
        Zw?.(), Zw = void 0;
        const e = Xw;
        Xw = void 0;
        try {
          e?.dispose();
        } catch (e) {
          oi.gW.error("Error while disposing host session storage during deactivation", e);
        }
        const t = Ww;
        Ww = void 0;
        try {
          t?.dispose();
        } catch (e) {
          oi.gW.error("Error while disposing MCP overlay during deactivation", e);
        }
        const r = sv;
        if (sv = void 0, void 0 !== r) try {
          await r();
        } catch (e) {
          oi.gW.error("Error while disposing move_exec agent-store harness during deactivation", e);
        }
        const n = Hw;
        Hw = void 0;
        try {
          await n?.dispose();
        } catch (e) {
          oi.gW.error("Error while disposing agent-host-exec during deactivation", e);
        }
        const s = ov;
        ov = void 0;
        try {
          s?.();
        } catch (e) {
          oi.gW.error("Error while disposing canvas overlay during deactivation", e);
        }
        const o = iv;
        iv = void 0;
        try {
          o?.();
        } catch (e) {
          oi.gW.error("Error while disposing observability overlay during deactivation", e);
        }
        const i = zw;
        zw = void 0;
        try {
          await i?.deactivate();
        } catch (e) {
          oi.gW.error("Error while deactivating cursor-agent-exec runtime during deactivation", e);
        }
        const a = Vw;
        Vw = void 0;
        try {
          a?.dispose();
        } catch (e) {
          oi.gW.error("Error while disposing hosted MCP routing adapter during deactivation", e);
        }
        const c = Kw;
        Kw = void 0;
        try {
          c?.dispose();
        } catch (e) {
          oi.gW.error("Error while disposing MCP lease during deactivation", e);
        }
        cy?.dispose(), cy = void 0;
      }
    }