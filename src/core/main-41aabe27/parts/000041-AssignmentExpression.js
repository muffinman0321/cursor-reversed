Ir.IN_MEMORY_PATH = ":memory:", Ir.BUSY_OPEN_TIMEOUT = 2e3, Ir.STUCK_CLOSE_WAL_CHECKPOINT_TIMEOUT = 5e3, Ir.MAX_HOST_PARAMETERS = 256, Ir.MAX_LAST_CURSOR_KV_KEYS = 20, Ir.AUTO_VACUUM_NONE = 0, Ir.AUTO_VACUUM_FULL = 1, Ir.AUTO_VACUUM_INCREMENTAL = 2, Ir.AUTO_VACUUM_MIGRATION_DISK_HEADROOM_BYTES = 512 * 1024 * 1024, Ir.CLOSE_VACUUM_MAX_BYTES = 256 * 1024 * 1024, Ir.SLOW_CLOSE_VACUUM_THRESHOLD = 2e3, Ir.CLOSE_VACUUM_BUDGET_MS = 3500, Ir.CLOSE_INCREMENTAL_VACUUM_CHUNK_BYTES = 16 * 1024 * 1024, Ir.CLOSE_INCREMENTAL_VACUUM_CHUNK_MAX_PAGES = 4096, Wp = Ir, KC = class H5e {
        constructor(t) {
          t && typeof t.logTrace == "function" && process.env[H5e.VSCODE_TRACE_STORAGE] && (this.logTrace = t.logTrace), t && typeof t.logError == "function" && (this.logError = t.logError), t && typeof t.logSentryException == "function" && (this.logSentryException = t.logSentryException);
        }
        get isTracing() {
          return !!this.logTrace;
        }
        get hasSentryException() {
          return !!this.logSentryException;
        }
        trace(t) {
          this.logTrace?.(t);
        }
        error(t) {
          this.logError?.(t);
        }
        sentryException(t, n) {
          this.logSentryException?.(t, n);
        }
      }, KC.VSCODE_TRACE_STORAGE = "VSCODE_TRACE_STORAGE", IW = KC