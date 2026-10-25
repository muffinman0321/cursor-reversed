async function (e) {
        try {
          return await e.work();
        } catch (t) {
          try {
            await e.onRollback?.();
          } catch {}
          throw Ro("overlay", e.takeOverlay, e.onDisposeError), Ro("lease", e.takeLease, e.onDisposeError), t;
        }
      }