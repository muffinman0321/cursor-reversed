vt.DEFAULT_CLIENT_TRACING_CONFIG = {
        errorRateLimit: 10,
        jsonStringifySampleRate: 0,
        loggerSampleRate: 1,
        minidumpSampleRate: 1,
        performanceUnitRateLimit: 100,
        profilesSampleRate: 0,
        globalSampleRate: 1
      }, vt.DEFAULT_REPLAY_CONFIG = {
        replaysSessionSampleRate: 0
      }, vt.DEBUGGING_DATA_DIR_NAME = "debugging-data", vt.PROCESS_MONITOR_DIR_NAME = "process-monitor", vt.RECENT_LOGS_WINDOW_MS = 1440 * 60 * 1e3, vt.RECENT_AGENT_TRANSCRIPTS_WINDOW_MS = 10080 * 60 * 1e3, vt.MAX_AGENT_TRANSCRIPTS_SIZE_BYTES = 512 * 1024 * 1024, vt.AUTOMATIC_CAPTURE_COOLDOWN_MS = 1440 * 60 * 1e3, vt.DEBUGGING_DATA_PRUNE_DELAY_MS = 30 * 1e3, vt.MAX_STARTUP_BUFFER_SIZE = 64, vt.MAX_TRANSPORT_BUFFER_SIZE = 128, vt.CRASH_METRIC_DEDUPE_TTL_MS = 120 * 1e3, vt.CRASH_METRIC_DEDUPE_MAX_ENTRIES = 256, vt = W([w(0, je), w(1, Oa), w(2, Z), w(3, Qe), w(4, dt), w(5, lt)], vt), hSe = class extends Error {
        constructor(e, t, n) {
          const r = Error.stackTraceLimit;
          Error.stackTraceLimit = 0, super(`RendererProcessGone: window ${n} renderer exited (reason ${e}, exit code ${t ?? "unknown"})`), Error.stackTraceLimit = r, this.name = "RendererProcessGone";
        }
      }