class nue {
      constructor() {
        this.enabled = !1, this.cfg = aue, this.samples = [], this.lastReportAt = 0, this.reinitCount = 0, this.noWorkspaceRecovered = !1, this.crepectlRecovered = !1, this.constructRecovered = !1;
      }
      async init() {
        try {
          this.enabled = await aa.cursor.checkFeatureGate("grep_fallback_monitor");
        } catch {
          this.enabled = !1;
        }
        if (this.enabled) {
          try {
            const e = await aa.cursor.getDynamicConfigValue("grep_fallback_monitor_config");
            e && (this.cfg = {
              windowMs: e.window_ms ?? aue.windowMs,
              minSamples: e.min_samples ?? aue.minSamples,
              fallbackRatioThreshold: e.fallback_ratio_threshold ?? aue.fallbackRatioThreshold,
              cooldownMs: e.cooldown_ms ?? aue.cooldownMs,
              reportToSentry: e.report_to_sentry ?? aue.reportToSentry
            });
          } catch {
            this.cfg = aue;
          }
          qn.info(`[grep-fallback-monitor] enabled (window=${this.cfg.windowMs}ms minSamples=${this.cfg.minSamples} ratio>=${this.cfg.fallbackRatioThreshold} cooldown=${this.cfg.cooldownMs} report=${this.cfg.reportToSentry})`);
        }
      }
      recordReinit() {
        this.enabled && this.reinitCount++;
      }
      setIndexStatusProvider(e) {
        this.indexStatusProvider = e;
      }
      recordInit(e, a, n, t) {
        this.lastInitOutcome = e, this.lastInitErrorName = a, this.lastInitErrorMessage = n, this.lastInitDetail = t, "no_crepectl" === e && t && (this.noCrepectlInitDetail = t), "construct_threw" === e && (this.constructThrewErrorMessage = n);
      }
      constructIoErrorKind() {
        const e = this.constructThrewErrorMessage ?? this.lastInitErrorMessage ?? "";
        return /io_kind=Some\((\w+)\)/.exec(e)?.[1] ?? "";
      }
      recordNoWorkspaceRecovered() {
        this.noWorkspaceRecovered = !0;
      }
      recordCrepectlRecovered() {
        this.crepectlRecovered = !0;
      }
      recordConstructRecovered() {
        this.constructRecovered = !0;
      }
      record(e, a) {
        if (this.enabled) try {
          const n = Date.now();
          let t;
          "threw" === e && a ? this.lastErrorMessage = a : "unsupported" === e && (t = this.normalizeUnsupportedReason(a)), this.samples.push({
            timestamp: n,
            outcome: e,
            unsupportedReason: t
          }), this.trim(n);
          const s = this.samples.length;
          if (s < this.cfg.minSamples) return;
          const o = this.countByOutcome(),
            r = s - o.served,
            i = s > 0 ? r / s : 0;
          if (i < this.cfg.fallbackRatioThreshold) return;
          if (!this.cfg.reportToSentry) return;
          if (n - this.lastReportAt < this.cfg.cooldownMs) return;
          this.lastReportAt = n, this.report(n, s, o, r, i);
        } catch {}
      }
      trim(e) {
        const a = e - this.cfg.windowMs;
        let n = 0;
        for (; n < this.samples.length && this.samples[n].timestamp < a;) n++;
        n > 0 && this.samples.splice(0, n), this.samples.length > 2e3 && this.samples.splice(0, this.samples.length - 2e3);
      }
      countByOutcome() {
        const e = {
          served: 0,
          uninit: 0,
          unsupported: 0,
          threw: 0
        };
        for (const a of this.samples) e[a.outcome]++;
        return e;
      }
      normalizeUnsupportedReason(e) {
        switch (e) {
          case "no_index":
          case "unsupported_shape":
          case "index_no_snapshot":
          case "index_busy":
          case "index_unavailable":
          case "exec_failure":
          case "timeout":
          case "no_overlap":
            return e;
          default:
            return "unknown";
        }
      }
      countUnsupportedReasons() {
        const e = {
          no_index: 0,
          unsupported_shape: 0,
          index_no_snapshot: 0,
          index_busy: 0,
          index_unavailable: 0,
          exec_failure: 0,
          timeout: 0,
          no_overlap: 0,
          unknown: 0
        };
        for (const a of this.samples) "unsupported" === a.outcome && e[a.unsupportedReason ?? "unknown"]++;
        return e;
      }
      async report(e, a, n, t, s) {
        const o = ["uninit", "unsupported", "threw"].map(e => [e, n[e]]).sort((e, a) => a[1] - e[1])[0],
          r = o && o[1] > 0 ? o[0] : "unknown",
          i = this.countUnsupportedReasons(),
          m = Object.entries(i).sort((e, a) => a[1] - e[1])[0],
          d = m && m[1] > 0 ? m[0] : "unknown",
          l = e - (this.samples[0]?.timestamp ?? e),
          p = (100 * s).toFixed(0),
          c = this.lastInitOutcome ?? "unknown",
          u = this.lastInitErrorName ?? "",
          T = this.lastInitErrorMessage ?? "",
          _ = this.constructIoErrorKind(),
          g = this.lastInitDetail?.hasWorkspaceFile ?? !1,
          k = this.lastInitDetail?.remoteName ?? "",
          h = this.lastInitDetail?.reason ?? "",
          f = this.noWorkspaceRecovered,
          v = this.noCrepectlInitDetail?.checkedPath ?? "",
          E = this.noCrepectlInitDetail?.appRoot ?? "",
          y = this.noCrepectlInitDetail?.platform ?? "",
          S = this.noCrepectlInitDetail?.arch ?? "",
          R = this.noCrepectlInitDetail?.existsThrew ?? !1,
          N = this.crepectlRecovered,
          C = this.constructRecovered,
          I = this.reinitCount,
          b = this.lastErrorMessage ?? "";
        let w;
        this.samples.length = 0, this.reinitCount = 0, this.lastErrorMessage = void 0, this.noWorkspaceRecovered = !1, this.crepectlRecovered = !1, this.constructRecovered = !1;
        try {
          w = await this.indexStatusProvider?.();
        } catch {
          w = void 0;
        }
        const A = w?.ready ?? -1,
          O = w?.none ?? -1,
          M = w?.pendingMax ?? -1,
          P = w?.noneReason ?? "",
          D = w?.noSnapshotReason ?? "",
          U = w?.noneSizeMax ?? 0,
          F = (L = U) <= 0 ? "" : L < 1e4 ? "lt_10k" : L < 5e4 ? "10k_50k" : L < 25e4 ? "50k_250k" : "250k_plus";
        var L;
        try {
          aa.cursor.captureException(new Error(`Crepe grep fallback storm: ${t}/${a} queries fell back to ripgrep (${p}%) within ${this.cfg.windowMs}ms (top reason: ${r})`), {
            client_error_type: "grep_fallback_storm",
            force_upload: "forced",
            top_reason: r,
            unsupported_reason: d,
            init_outcome: c,
            init_error_name: u,
            init_error_kind: _,
            index_none_reason: P,
            index_no_snapshot_reason: D,
            index_none_size_bucket: F,
            "event.process": "extension-host"
          }, {
            level: "warning",
            fingerprint: ["grep-fallback-storm", "cursor-retrieval", r],
            extra: {
              total: a,
              served: n.served,
              uninit: n.uninit,
              unsupported: n.unsupported,
              threw: n.threw,
              ...Object.fromEntries(Object.entries(i).map(([e, a]) => [`unsupported_${e}`, a])),
              topUnsupportedReason: d,
              fallback: t,
              fallbackRatio: s.toFixed(3),
              windowMs: this.cfg.windowMs,
              windowSpanMs: l,
              minSamples: this.cfg.minSamples,
              reinitCount: I,
              lastErrorMessage: b,
              initOutcome: c,
              initErrorName: u,
              initErrorMessage: T,
              initHasWorkspaceFile: g,
              initRemoteName: k,
              initReason: h,
              initNoWorkspaceRecovered: f,
              initCheckedPath: v,
              initAppRoot: E,
              initPlatform: y,
              initArch: S,
              initExistsThrew: R,
              initCrepectlRecovered: N,
              initErrorKind: _,
              initConstructRecovered: C,
              indexReady: A,
              indexNone: O,
              indexPendingMax: M,
              indexNoneReason: P,
              indexNoSnapshotReason: D,
              indexNoneSize: U
            },
            jsonAttachments: [{
              filename: "grep-fallback-stats.json",
              json: JSON.stringify({
                schemaVersion: 1,
                description: "Crepe grep query outcomes in the rolling window before the fallback-ratio threshold was crossed. No raw query text. unsupportedReasons breaks the unsupported count down by native sub-reason (no_index / unsupported_shape / index_unavailable / exec_failure / timeout / no_overlap / unknown) from GrepClient.takeLastUnsupportedReason. initErrorMessage is the verbatim GrepClient init error (may include a crepectl path) and is only emitted for internal users behind the grep_fallback_monitor gate. For a no_workspace init, initHasWorkspaceFile/initRemoteName/initReason and initNoWorkspaceRecovered disambiguate a genuinely empty window from the early-read race (folders appeared on a delayed re-check). For a no_crepectl init, initCheckedPath/initAppRoot/initPlatform/initArch/initExistsThrew and initCrepectlRecovered disambiguate a packaging miss from the transient post-update miss (the binary appeared on a delayed re-check); initCheckedPath may include an install path and is internal-gated only. For a construct_threw init, initErrorKind is the std::io::ErrorKind crepe surfaced for a .git/index IO failure, and initConstructRecovered indicates a delayed retry rebuilt the GrepClient (the IO error was transient, e.g. a concurrent-git-op lock, not a permanent corruption). unsupportedReasons now splits the former index_unavailable into index_no_snapshot (crepe NoIndex — no ready snapshot, can be persistent) vs index_busy (transient lock); older binaries still emit index_unavailable. indexReady/indexNone/indexPendingMax are live GrepClient.getWorkspaceStatuses() counts at storm time (-1 = unknown): indexNone>0 recurring across days = a snapshot that never builds, indexPendingMax>0 = still warming. indexNoneReason is the dominant crepe no-index reason across those indexNone workspaces — pending (still bootstrapping/never ran), too_large (index exceeded the size cap, bootstrap gave up), build_failed (nothing usable built), or error (git/cache/IO). indexNoSnapshotReason is why the snapshot has not built across the no-snapshot workspaces (the most common bootstrap reason): in_progress (still building) vs a terminal failure (too_large / no_index_found / git_open / too_many_untracked / retries_exhausted / failed) — this distinguishes a never-completing build from a still-warming one.",
                windowMs: this.cfg.windowMs,
                fallbackRatioThreshold: this.cfg.fallbackRatioThreshold,
                total: a,
                counts: n,
                unsupportedReasons: i,
                fallback: t,
                fallbackRatio: s,
                reinitCount: I,
                lastErrorMessage: b,
                initOutcome: c,
                initErrorName: u,
                initErrorMessage: T,
                initHasWorkspaceFile: g,
                initRemoteName: k,
                initReason: h,
                initNoWorkspaceRecovered: f,
                initCheckedPath: v,
                initAppRoot: E,
                initPlatform: y,
                initArch: S,
                initExistsThrew: R,
                initCrepectlRecovered: N,
                initErrorKind: _,
                initConstructRecovered: C,
                indexReady: A,
                indexNone: O,
                indexPendingMax: M,
                indexNoneReason: P,
                indexNoSnapshotReason: D,
                indexNoneSize: U
              }, null, 2)
            }]
          }), qn.info(`[grep-fallback-monitor] reported fallback storm: ${t}/${a} (${p}%, top=${r})`);
        } catch (e) {
          qn.error("[grep-fallback-monitor] report failed", e);
        }
      }
    }
    const tue = Object.freeze({
      surface: "ide"
    });
    function sue(e) {
      return {
        ...tue,
        ...(e ?? {})
      };
    }
    function oue(e) {
      aa.cursor.metricsIncrement({
        stat: "crepe.client.crepectl_invocation",
        value: 1,
        tags: sue({
          outcome: e
        })
      });
    }
    const rue = {
        disableConsoleFallback: !0
      },
      iue = "[push_req_context]",
      mue = 262144;
    function due(e) {
      if (e.length <= mue) return e;
      const a = e.lastIndexOf("\n", mue);
      return `${e.slice(0, a > 0 ? a : mue)}\n... (git status was truncated due to size limit)`;
    }
    function lue(e) {
      const a = /\n/g;
      let n,
        t = 0,
        s = -1;
      for (; n = a.exec(e);) t++, s = n.index;
      return {
        numLines: t,
        lastLineLength: s >= 0 ? e.length - s - 1 : e.length
      };
    }
    const pue = " characters skipped ⟫";
    class cue {
      constructor(e, a) {
        this.progress = e, this.previewOptions = a;
      }
      handleMessage(e) {
        if ("match" === e.type) {
          const a = e.data.path,
            n = aa.Uri.file(a),
            t = this.createTextSearchMatch(e.data, n);
          this.progress.report(t);
        } else if ("context" === e.type) {
          const a = e.data.path,
            n = aa.Uri.file(a),
            t = this.createTextSearchContexts(e.data, n);
          for (const e of t) this.progress.report(e);
        }
      }
      createTextSearchMatch(e, a) {
        const n = e.lineNumber - 1,
          t = e.lines,
          s = Buffer.from(t);
        let o = 0,
          r = 0,
          i = n;
        0 === e.submatches.length && e.submatches.push(t.length ? {
          start: 0,
          end: 1,
          match: t[0]
        } : {
          start: 0,
          end: 0,
          match: ""
        });
        return function (e, a, n, t) {
          let s = [],
            o = "";
          if (void 0 !== t && 1 === t.matchLines && function (e) {
            const a = e[0].start.line;
            for (const n of e) if (n.start.line !== a || n.end.line !== a) return !1;
            return !0;
          }(n)) {
            a = function (e, a = 1) {
              if (0 === a) return "";
              let n = -1;
              do {
                n = e.indexOf("\n", n + 1), a--;
              } while (a > 0 && n >= 0);
              return -1 === n ? e : ("\r" === e[n - 1] && n--, e.substr(0, n));
            }(a, t.matchLines);
            let e = 0,
              r = 0;
            const i = Math.floor(t.charsPerLine / 5);
            for (const m of n) {
              const n = Math.max(m.start.character - i, 0),
                d = m.start.character + t.charsPerLine;
              if (n > r + i + 56) {
                const t = "⟪ " + (n - r) + pue;
                o += t + a.slice(n, d), e += n - (r + t.length);
              } else o += a.slice(r, d);
              r = d, s.push({
                sourceRange: m,
                previewRange: new aa.Range(0, m.start.character - e, 0, m.end.character - e)
              });
            }
          } else {
            const e = n[0].start.line;
            s = n.map(a => ({
              previewRange: new aa.Range(a.start.line - e, a.start.character, a.end.line - e, a.end.character),
              sourceRange: a
            })), o = a;
          }
          return new aa.TextSearchMatch2(e, s, o);
        }(a, t, e.submatches.map((e, a) => {
          const n = e.match,
            t = lue(s.slice(o, e.start).toString()),
            m = t.numLines > 0 ? t.lastLineLength : t.lastLineLength + r,
            d = lue(n),
            l = t.numLines + i,
            p = d.numLines + l,
            c = d.numLines > 0 ? d.lastLineLength : d.lastLineLength + m;
          return o = e.end, r = c, i = p, new aa.Range(l, m, p, c);
        }).filter(e => !!e), this.previewOptions);
      }
      createTextSearchContexts(e, a) {
        const n = e.lines,
          t = e.lineNumber;
        return n.replace(/\r?\n$/, "").split("\n").map((e, n) => new aa.TextSearchContext2(a, e, t + n));
      }
    }