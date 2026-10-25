takeOverlay: () => {
          const e = Ww;
          return Ww = void 0, e;
        },
        takeLease: () => {
          const e = Kw;
          return Kw = void 0, e;
        },
        onDisposeError: (e, t) => {
          oi.gW.error(`Error while disposing MCP ${e} during activation rollback`, t);
        },
        onRollback: async () => {
          const e = zw;
          zw = void 0;
          try {
            await e?.deactivate();
          } catch (e) {
            oi.gW.error("Error while deactivating cursor-agent-exec runtime during activation rollback", e);
          }
          const t = Vw;
          Vw = void 0;
          try {
            t?.dispose();
          } catch (e) {
            oi.gW.error("Error while disposing hosted MCP routing adapter during activation rollback", e);
          }
          const r = Xw;
          Xw = void 0;
          try {
            r?.dispose();
          } catch (e) {
            oi.gW.error("Error while disposing host session storage during activation rollback", e);
          }
          const n = lv;
          lv = void 0, n?.();
          const s = cv;
          cv = void 0, s?.dispose();
          const o = av;
          av = void 0;
          try {
            o?.close();
          } catch (e) {
            oi.gW.error("Error while closing move_exec connect-only client during activation rollback", e);
          }
        }