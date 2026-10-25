var m7m = 1e6,
  nqk = 20 * m7m,
  xei = class {
    constructor(e) {
      this._sentryThresholdBytes = 1 / 0;
      const t = e.getDynamicConfigParamProperty("giant_vsbuffer_decode_config", "sentry_threshold_bytes");
      t.event(r => {
        this._sentryThresholdBytes = r ?? nqk, L4c(this._sentryThresholdBytes);
      });
      const n = t.nonReactive();
      n !== void 0 && (this._sentryThresholdBytes = n), L4c(this._sentryThresholdBytes);
      let i = !1;
      mUg(r => {
        if (!i) {
          i = !0;
          try {
            const s = pUg(),
              {
                error: o,
                callerFunction: a,
                callerFile: c
              } = Lon("Giant VSBuffer decode detected", 3);
            Jm(o, {
              captureContext: {
                fingerprint: ["giant-vsbuffer-decode", a],
                tags: {
                  client_error_type: "giant_vsbuffer_decode",
                  force_upload: "forced",
                  ...(s?.source ? {
                    decode_source: s.source
                  } : void 0),
                  ...(s?.rpcMethod ? {
                    rpc_method: s.rpcMethod
                  } : void 0),
                  ...(s?.rpcPhase ? {
                    rpc_phase: s.rpcPhase
                  } : void 0),
                  ...(s?.extensionId ? {
                    extension_id: s.extensionId
                  } : void 0),
                  ...(s?.requestType ? {
                    http_request_type: s.requestType
                  } : void 0)
                },
                extra: {
                  byteLength: r,
                  byteLengthMB: (r / m7m).toFixed(2),
                  callerFunction: a,
                  callerFile: c,
                  decodeSource: s?.source,
                  rpcMethod: s?.rpcMethod,
                  rpcPhase: s?.rpcPhase,
                  extensionId: s?.extensionId,
                  requestType: s?.requestType,
                  url: s?.url
                }
              }
            });
          } finally {
            i = !1;
          }
        }
      });
    }
  };
xei.ID = "workbench.contrib.giantVSBufferDecode", xei = re([C(0, zr)], xei), ls(xei.ID, xei, ds.BlockStartup), I(), ro(), we(), Fo(), Lk(), ms(), Ks();
var g7m = 1e6,
  f7m = 32 * 1024 * 1024,
  v7m = 32 * 1024 * 1024,
  _7m = 5 * 6e4,
  b7m = 6e4,
  Aei = class extends Ee {
    constructor(e) {
      super(), this._allocations = new Map(), this._blobUrls = new Map(), this._lastGaugeCallersByKind = new Map(), this._registry = typeof FinalizationRegistry == "function" ? new FinalizationRegistry(t => this._allocations.delete(t)) : void 0, this._nextAllocationId = 1, this._allocationThresholdBytes = f7m, this._blobUrlThresholdBytes = v7m, this._retentionAgeMs = _7m, this._sweepIntervalMs = b7m, this._handlerActive = !1, this._urlPatchInstalled = !1, this._bindConfig(e), this._installAllocationHook(), this._installBlobUrlHook(), this._register(en(() => {
        this._sweepTimer && (rn.clearInterval(this._sweepTimer), this._sweepTimer = void 0);
      }));
    }
    _bindConfig(e) {
      const t = e.getDynamicConfigParamProperty("giant_buffer_retention_config", "allocation_threshold_bytes"),
        n = e.getDynamicConfigParamProperty("giant_buffer_retention_config", "blob_url_threshold_bytes"),
        i = e.getDynamicConfigParamProperty("giant_buffer_retention_config", "retention_age_ms"),
        r = e.getDynamicConfigParamProperty("giant_buffer_retention_config", "sweep_interval_ms"),
        s = l => {
          this._allocationThresholdBytes = this._positiveNumberOrDefault(l, f7m), N4c(this._allocationThresholdBytes);
        },
        o = l => {
          this._blobUrlThresholdBytes = this._positiveNumberOrDefault(l, v7m);
        },
        a = l => {
          this._retentionAgeMs = this._positiveNumberOrDefault(l, _7m);
        },
        c = l => {
          this._sweepIntervalMs = this._positiveNumberOrDefault(l, b7m), this._installSweepTimer(this._sweepIntervalMs);
        };
      t.event(s), n.event(o), i.event(a), r.event(c), s(t.nonReactive()), o(n.nonReactive()), a(i.nonReactive()), c(r.nonReactive());
    }
    _installAllocationHook() {
      O4c(e => {
        this._trackBufferAllocation(e);
      }), this._register(en(() => {
        O4c(void 0), N4c(1 / 0);
      }));
    }
    _installBlobUrlHook() {
      if (this._urlPatchInstalled || typeof URL.createObjectURL != "function" || typeof URL.revokeObjectURL != "function") return;
      this._urlPatchInstalled = !0;
      const e = URL.createObjectURL.bind(URL),
        t = URL.revokeObjectURL.bind(URL),
        n = r => {
          const s = e(r);
          return this._trackBlobUrl(s, r), s;
        },
        i = r => {
          this._blobUrls.delete(r), t(r);
        };
      URL.createObjectURL = n, URL.revokeObjectURL = i, this._register(en(() => {
        URL.createObjectURL = e, URL.revokeObjectURL = t, this._blobUrls.clear();
      }));
    }
    _trackBufferAllocation(e) {
      if (!(this._handlerActive || !this._registry || typeof WeakRef != "function" || e.byteLength < this._allocationThresholdBytes)) {
        this._handlerActive = !0;
        try {
          const {
              error: t,
              callerFunction: n,
              callerFile: i
            } = Lon("Giant VSBuffer allocation still live", 4),
            r = this._nextAllocationId++;
          this._allocations.set(r, {
            ref: new WeakRef(e.buffer),
            bytes: e.byteLength,
            source: e.source,
            callerFunction: n,
            callerFile: i,
            stack: t.stack,
            createdAt: Date.now(),
            reportedAt: void 0
          }), this._registry.register(e.buffer, r);
        } finally {
          this._handlerActive = !1;
        }
      }
    }
    _trackBlobUrl(e, t) {
      if (!(this._handlerActive || typeof Blob > "u" || !(t instanceof Blob) || t.size < this._blobUrlThresholdBytes)) {
        this._handlerActive = !0;
        try {
          const {
            error: n,
            callerFunction: i,
            callerFile: r
          } = Lon("Giant blob URL still live", 3);
          this._blobUrls.set(e, {
            url: e,
            bytes: t.size,
            callerFunction: i,
            callerFile: r,
            stack: n.stack,
            createdAt: Date.now(),
            reportedAt: void 0
          });
        } finally {
          this._handlerActive = !1;
        }
      }
    }
    _installSweepTimer(e) {
      this._sweepTimer && (rn.clearInterval(this._sweepTimer), this._sweepTimer = void 0), this._sweepTimer = rn.setInterval(() => this._sweep(), e), this._sweep();
    }
    _sweep() {
      const e = Date.now(),
        t = new Map(),
        n = new Map();
      for (const [i, r] of this._allocations) {
        if (!r.ref.deref()) {
          this._allocations.delete(i);
          continue;
        }
        r.bytes < this._allocationThresholdBytes || (t.set(r.callerFunction, (t.get(r.callerFunction) ?? 0) + r.bytes), !r.reportedAt && e - r.createdAt >= this._retentionAgeMs && (r.reportedAt = e, this._reportUnreleasedBuffer(r, e)));
      }
      for (const i of this._blobUrls.values()) i.bytes < this._blobUrlThresholdBytes || (n.set(i.callerFunction, (n.get(i.callerFunction) ?? 0) + i.bytes), !i.reportedAt && e - i.createdAt >= this._retentionAgeMs && (i.reportedAt = e, this._reportUnreleasedBlobUrl(i, e)));
      this._emitLiveBytesGauge("vsbuffer", t), this._emitLiveBytesGauge("blob_url", n);
    }
    _reportUnreleasedBuffer(e, t) {
      const n = new Error("Giant VSBuffer allocation still live");
      e.stack && (n.stack = e.stack);
      const i = t - e.createdAt;
      Jm(n, {
        captureContext: {
          fingerprint: ["giant-buffer-unreleased", e.callerFunction],
          tags: {
            client_error_type: "giant_buffer_unreleased",
            force_upload: "forced",
            buffer_source: e.source
          },
          extra: {
            bytes: e.bytes,
            megabytes: (e.bytes / g7m).toFixed(2),
            ageMs: i,
            callerFunction: e.callerFunction,
            callerFile: e.callerFile
          }
        }
      });
    }
    _reportUnreleasedBlobUrl(e, t) {
      const n = new Error("Giant blob URL still live");
      e.stack && (n.stack = e.stack);
      const i = t - e.createdAt;
      Jm(n, {
        captureContext: {
          fingerprint: ["giant-blob-url-unreleased", e.callerFunction],
          tags: {
            client_error_type: "giant_blob_url_unreleased",
            force_upload: "forced"
          },
          extra: {
            bytes: e.bytes,
            megabytes: (e.bytes / g7m).toFixed(2),
            ageMs: i,
            callerFunction: e.callerFunction,
            callerFile: e.callerFile
          }
        }
      });
    }
    _emitLiveBytesGauge(e, t) {
      const n = this._lastGaugeCallersByKind.get(e) ?? new Set(),
        i = new Set(t.keys());
      for (const [r, s] of t) this._emitGauge(e, r, s);
      for (const r of n) i.has(r) || this._emitGauge(e, r, 0);
      this._lastGaugeCallersByKind.set(e, i);
    }
    _emitGauge(e, t, n) {
      hbi.gauge("liveBigBufferBytes", n, {
        unit: "byte",
        attributes: {
          kind: e,
          callerFunction: t
        }
      });
    }
    _positiveNumberOrDefault(e, t) {
      return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : t;
    }
  };
Aei.ID = "workbench.contrib.giantBufferRetention", Aei = re([C(0, zr)], Aei), ls(Aei.ID, Aei, ds.BlockStartup), I(), we(), NR(), Lk(), ms(), Ks();
var Rei = class extends Ee {
  constructor(e) {
    super();
    const t = e.getFeatureGateProperty("slow_ipc_deserialize_sentry"),
      n = i => {
        Ddh(i), Byo(i ? r => {
          const s = `${r.channelName ?? "unknown"}.${r.command ?? "unknown"}`;
          Jm(new Error(`Slow IPC deserialize: ${r.durationMs.toFixed(1)}ms`), {
            captureContext: {
              fingerprint: ["slow-ipc-deserialize", s],
              tags: {
                client_error_type: "slow_ipc_deserialize",
                force_upload: "forced",
                ipc_channel: r.channelName ?? "unknown",
                ipc_command: r.command ?? "unknown",
                ipc_message_type: r.messageType
              },
              extra: {
                durationMs: r.durationMs.toFixed(2),
                byteLength: r.byteLength,
                byteLengthMB: (r.byteLength / 1e6).toFixed(2),
                requestId: r.requestId,
                channelName: r.channelName,
                command: r.command,
                messageType: r.messageType
              }
            }
          });
        } : void 0);
      };
    n(t.nonReactive()), this._register(t.event(n)), this._register({
      dispose: () => {
        Ddh(!1), Byo(void 0);
      }
    });
  }
};
Rei.ID = "workbench.contrib.slowIpcDeserialize", Rei = re([C(0, zr)], Rei), ls(Rei.ID, Rei, ds.BlockRestore), I(), we(), ms(), Ks();
var Mei = class extends Ee {
  constructor(e) {
    super();
    const t = e.getFeatureGateProperty("exthost_rpc_channel_history"),
      n = i => {
        cbm(i);
      };
    n(t.nonReactive()), this._register(t.event(n)), this._register({
      dispose: () => {
        cbm(!1);
      }
    });
  }
};
Mei.ID = "workbench.contrib.rpcChannelHistory", Mei = re([C(0, zr)], Mei), ls(Mei.ID, Mei, ds.BlockRestore), I(), we(), ms(), Ks(), I(), gn(), we(), k8(), I(), I();
var UOa = [{
    pattern: "**",
    team: "unknown"
  }, {
    pattern: "*BulkEdits.*",
    team: "desktop"
  }, {
    pattern: "*Clipboard.*",
    team: "desktop"
  }, {
    pattern: "*Commands.*",
    team: "desktop"
  }, {
    pattern: "*Comments.*",
    team: "desktop"
  }, {
    pattern: "*Configuration.*",
    team: "desktop"
  }, {
    pattern: "*DebugService.*",
    team: "desktop"
  }, {
    pattern: "*Decorations.*",
    team: "desktop"
  }, {
    pattern: "*Diagnostics.*",
    team: "desktop"
  }, {
    pattern: "*Diaglogs.*",
    team: "desktop"
  }, {
    pattern: "*DocumentContentProviders.*",
    team: "desktop"
  }, {
    pattern: "*DocumentSaveParticipant.*",
    team: "desktop"
  }, {
    pattern: "*Documents.*",
    team: "desktop"
  }, {
    pattern: "*DocumentsAndEditors.*",
    team: "desktop"
  }, {
    pattern: "*DownloadService.*",
    team: "desktop"
  }, {
    pattern: "*EditorInsets.*",
    team: "desktop"
  }, {
    pattern: "*EditorTabs.*",
    team: "desktop"
  }, {
    pattern: "*Editors.*",
    team: "desktop"
  }, {
    pattern: "*FileSystem.*",
    team: "desktop"
  }, {
    pattern: "*FileSystemEventService.*",
    team: "desktop"
  }, {
    pattern: "*Interactive.*",
    team: "desktop"
  }, {
    pattern: "*LabelService.*",
    team: "desktop"
  }, {
    pattern: "*LanguageFeatures.*",
    team: "desktop"
  }, {
    pattern: "*Languages.*",
    team: "desktop"
  }, {
    pattern: "*Localization*.*",
    team: "desktop"
  }, {
    pattern: "*MessageService.*",
    team: "desktop"
  }, {
    pattern: "*Notebook*.*",
    team: "desktop"
  }, {
    pattern: "*OutputService.*",
    team: "desktop"
  }, {
    pattern: "*Progress.*",
    team: "desktop"
  }, {
    pattern: "*QuickOpen.*",
    team: "desktop"
  }, {
    pattern: "*Search.*",
    team: "desktop"
  }, {
    pattern: "*Speech*.*",
    team: "desktop"
  }, {
    pattern: "*StatusBar.*",
    team: "desktop"
  }, {
    pattern: "*Storage.*",
    team: "desktop"
  }, {
    pattern: "*Task.*",
    team: "desktop"
  }, {
    pattern: "*Terminal*.*",
    team: "desktop"
  }, {
    pattern: "*Testing.*",
    team: "desktop"
  }, {
    pattern: "*Theming.*",
    team: "desktop"
  }, {
    pattern: "*Timeline.*",
    team: "desktop"
  }, {
    pattern: "*TreeViews.*",
    team: "desktop"
  }, {
    pattern: "*TunnelService.*",
    team: "desktop"
  }, {
    pattern: "*Window.*",
    team: "desktop"
  }, {
    pattern: "*Workspace.*",
    team: "desktop"
  }, {
    pattern: "MainThreadCursor.$getUseLegacyTerminalTool",
    team: "desktop"
  }, {
    pattern: "MainThreadCursor.$getSearchExcludes",
    team: "desktop"
  }, {
    pattern: "ExtHostCursor.$changeUseLegacyTerminalTool",
    team: "desktop"
  }, {
    pattern: "*Console.*",
    team: "client-infra"
  }, {
    pattern: "*Errors.*",
    team: "client-infra"
  }, {
    pattern: "*ExtensionService.*",
    team: "client-infra"
  }, {
    pattern: "*Logger.*",
    team: "client-infra"
  }, {
    pattern: "*LogLevelServiceShape.*",
    team: "client-infra"
  }, {
    pattern: "*Telemetry.*",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$getTraceSampleRate",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$recordLiveRequestTraceSpans",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$sendEnvelope",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$sendScopeUpdate",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$registerExtHostEventLogger",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$unregisterExtHostEventLogger",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$registerMetricsProvider",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$unregisterMetricsProvider",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$registerStructuredLogProvider",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$unregisterStructuredLogProvider",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$logStructured*",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$onProcessSpawned",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$metrics*",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$aggMetricsBatch",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$captureException",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$publicLogCapture",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$checkFeatureGate",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$getDynamicConfigValue",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursor.$getCursorExtensionsIsolationEnabled",
    team: "client-infra"
  }, {
    pattern: "MainThreadCursorAgentHost.$*",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursor.$changeTraceSampleRate",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursor.$setLiveRequestTraceRecording",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursor.$notifyExperimentChanges",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursor.$recordExtHostEvent",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursor.$forceFlushExtHostEventLogger",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursor.$getMetricsProviderBatch",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursor.$getStructuredLogProvider*",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursor.$processConfigUpdate",
    team: "client-infra"
  }, {
    pattern: "ExtHostCursorAgentHost.$*",
    team: "client-infra"
  }, {
    pattern: "*Authentication.*",
    team: "security"
  }, {
    pattern: "*SecretState.*",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$getCursorCreds",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$getPrivacyMode*",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$getEligibleForSnippetLearning",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$getIsAnysphereUser",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$getCursorAuthToken",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$getAuthId",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$shouldBlockUriFromReading",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$admin*BlocklistPath",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$getMachineId",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$getMacMachineId",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$updateUploadProgress",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$signalAuthReady",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$triggerRefreshCursorAuthToken",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$waitForTeamPrivacyModeFetched",
    team: "security"
  }, {
    pattern: "ExtHostCursor.$changeCursorCreds",
    team: "security"
  }, {
    pattern: "ExtHostCursor.$changePrivacyMode*",
    team: "security"
  }, {
    pattern: "ExtHostCursor.$changeSnippetLearningEligibility",
    team: "security"
  }, {
    pattern: "ExtHostCursor.$changeCursorAuthToken",
    team: "security"
  }, {
    pattern: "ExtHostCursor.$changeConfigVersion",
    team: "security"
  }, {
    pattern: "MainThreadCursor.$membershipType",
    team: "enterprise-eng"
  }, {
    pattern: "MainThreadCursor.$getCommitAttributionEnabled",
    team: "enterprise-eng"
  }, {
    pattern: "*AiCodeTracking.*",
    team: "enterprise-eng"
  }, {
    pattern: "MainThreadCursor.$getTeamAdminSettings",
    team: "enterprise-eng"
  }, {
    pattern: "MainThreadCursor.$getTeamRepos",
    team: "enterprise-eng"
  }, {
    pattern: "ExtHostCursor.$changeMembershipType",
    team: "enterprise-eng"
  }, {
    pattern: "ExtHostCursor.$invalidateTeamSettingsCache",
    team: "enterprise-eng"
  }, {
    pattern: "MainThreadMcpShape.*",
    team: "extensibility"
  }, {
    pattern: "ExtHostMcp.*",
    team: "extensibility"
  }, {
    pattern: "*Webview*.*",
    team: "extensibility"
  }, {
    pattern: "*CustomEditors.*",
    team: "extensibility"
  }, {
    pattern: "*UriOpeners.*",
    team: "extensibility"
  }, {
    pattern: "*Urls.*",
    team: "extensibility"
  }, {
    pattern: "*ProfileContentHandlers.*",
    team: "extensibility"
  }, {
    pattern: "*ManagedSockets.*",
    team: "extensibility"
  }, {
    pattern: "*Share.*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$getEffectiveUserPlugins",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$resolveProjectPlugins",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$getEnabledMcp*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$getMcp*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$callMcp*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$readMcp*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$receiveMcp*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$registerMcp*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$unregisterMcp*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$cursorMcp*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$logMcpAllowlist",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$registerMCPServer",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$unregisterMCPServer",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$mcpProvider*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$getAllMcpProviderDefinitions",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$notifyPlugins*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$updatePluginsSnapshot",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$addExtensionPlugin",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$removeExtensionPlugin",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$getManagedSkills",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$shareCanvasArtifact",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$updateCursorRules*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$updateAgentSkills*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$notifyCanvasServerProvider*",
    team: "extensibility"
  }, {
    pattern: "MainThreadCursor.$notifySubagentsProviderRegistered",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$changeThirdPartyExtensibilityEnabled",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$onDidChangeMcp*",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$requestMcp*",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$mcp*",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$registerMcpProvider",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$onDidUnregisterMcpProvider",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$getPlugin*",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$getLoadedPluginsSummary",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$getInstalledGitHubPlugins",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$addGitHubPlugin",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$removeGitHubPlugin",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$removeLocalPlugin",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$saveLocalPluginVariables",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$discoverMarketplacePlugins",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$parseGitHubRepoForPluginsLocally",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$installProjectPlugin",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$removeProjectPlugin",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$requestPluginsRefresh",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$addExtensionPlugin",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$removeExtensionPlugin",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$reloadCursorRules",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$getAllSubagents",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$reloadSubagents",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$reloadAndGetAllSubagents",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$registerCanvas",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$getCanvasUrl",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$destroyCanvas",
    team: "extensibility"
  }, {
    pattern: "ExtHostCursor.$shareCanvas",
    team: "extensibility"
  }, {
    pattern: "*CursorExplorerProviderService.*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursorExplorerProviderService.$findRepositories",
    team: "origin"
  }, {
    pattern: "*LanguageModels.*",
    team: "agent-quality"
  }, {
    pattern: "*ChatAgents*.*",
    team: "agent-quality"
  }, {
    pattern: "*ChatProvider.*",
    team: "agent-quality"
  }, {
    pattern: "*ChatSkills.*",
    team: "agent-quality"
  }, {
    pattern: "*CodeMapper.*",
    team: "agent-quality"
  }, {
    pattern: "*Embeddings.*",
    team: "agent-quality"
  }, {
    pattern: "*AiRelatedInformation.*",
    team: "agent-quality"
  }, {
    pattern: "*AiEmbeddingVector.*",
    team: "agent-quality"
  }, {
    pattern: "*ChatStatus.*",
    team: "agent-quality"
  }, {
    pattern: "*ShellExec.*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$registerAgentExecProvider",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$unregisterAgentExecProvider",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$pushAgentExecProviderStreamChunk",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$endAgentExecProviderStream*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$localAgent*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$runLocalInference",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$onAgentExecFileChange",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$requestAgentExec*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$getAgentExecPermissions",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$spawnAgentExec",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$receiveSandboxNetworkFileEntries",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$registerCodeAnalyticsListener",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$unregisterCodeAnalyticsListener",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$callShadowServer",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$registerShadow*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$unregisterShadow*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$registerAiConnectTransportProvider",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$callSharedConnect*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$pushSharedConnect*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$endSharedConnect*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$cancelSharedConnect*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$pushAiConnect*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$endAiConnect*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$executeHookForStep",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$getConfiguredHooks",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$notifyBackgroundShellProvider*",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$upsertBackgroundShellWork",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$clearBackgroundShellWork",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$enqueueBackgroundTaskCompletion",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$enqueueBackgroundWakeup",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$acceptedSuggestion",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$generatedSuggestion",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$getShadow*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$callAiConnectTransport*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$pushAiConnectTransport*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$pushSharedConnectTransport*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$endAiConnectTransport*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$endSharedConnectTransport*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$cancelAiConnectTransport*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$cancelSharedConnectTransport*",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$notifyAgentExecPermissionsChanged",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$onDidChangeHooks",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$startAgentExecProviderStream",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$cancelAgentExecProviderStream",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$initializeAgentExecSession",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$disposeAgentExecSession",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$spawnAgentExec",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$startLocalAgentRun",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$runLocalInference",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$listBackgroundShellWork",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$killBackgroundShell",
    team: "agent-quality"
  }, {
    pattern: "ExtHostCursor.$showBackgroundShell",
    team: "agent-quality"
  }, {
    pattern: "MainThreadCursor.$registerConnectionTokenProvider",
    team: "async-infra"
  }, {
    pattern: "MainThreadCursor.$unregisterConnectionTokenProvider",
    team: "async-infra"
  }, {
    pattern: "MainThreadCursor.$connectionTokenProvider*",
    team: "async-infra"
  }, {
    pattern: "MainThreadCursor.$setAgentPrivateWorkerId",
    team: "async-infra"
  }, {
    pattern: "MainThreadCursor.$getCursorAgentWorkerWorkspaceRoots",
    team: "async-infra"
  }, {
    pattern: "MainThreadCursor.$registerPrivateWorkerRestartProvider",
    team: "async-infra"
  }, {
    pattern: "MainThreadCursor.$unregisterPrivateWorkerRestartProvider",
    team: "async-infra"
  }, {
    pattern: "MainThreadCursor.$receiveEnvStaticData",
    team: "async-infra"
  }, {
    pattern: "ExtHostCursor.$getOrCreateConnectionToken",
    team: "async-infra"
  }, {
    pattern: "ExtHostCursor.$getOrCreateCursorServerUrl",
    team: "async-infra"
  }, {
    pattern: "ExtHostCursor.$peekCursorServerUrl",
    team: "async-infra"
  }, {
    pattern: "ExtHostCursor.$restartOfflineWorkers",
    team: "async-infra"
  }, {
    pattern: "ExtHostCursor.$startWorkerForFolder",
    team: "async-infra"
  }, {
    pattern: "ExtHostCursor.$listRecordedWorkers",
    team: "async-infra"
  }, {
    pattern: "*SCM.*",
    team: "origin"
  }, {
    pattern: "*QuickDiff.*",
    team: "origin"
  }, {
    pattern: "*CheckoutProvider.*",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$getRepoInfo",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$getPathEncryptionKey",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$shouldIgnoreUri",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$shouldIgnoreUris",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$receiveGitWorkspaceCaches",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$registerIndexProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$unregisterIndexProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$registerDiffingProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$unregisterDiffingProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$registerGrepProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$unregisterGrepProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$queryRegisteredGrepProviderContent",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$getRegisteredGrepProviderTrackedState",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$warmupRegisteredGrepProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$updateTrackedStateSnapshot",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$resetTrackedStateSnapshot",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$onDidChangeIndexingStatus",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$unregisterOnDidChangeIndexingStatus",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$registerEditHistoryProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$unregisterEditHistoryProvider",
    team: "origin"
  }, {
    pattern: "MainThreadCursor.$triggerCursorIgnoredFilesChange",
    team: "origin"
  }, {
    pattern: "ExtHostCursor.$changeIndexingGrepEnabled",
    team: "origin"
  }, {
    pattern: "ExtHostCursor.$triggerCursorIndex",
    team: "origin"
  }, {
    pattern: "ExtHostCursor.$triggerCursorIgnoredFilesChange",
    team: "origin"
  }, {
    pattern: "ExtHostCursor.$getIndexProvider*",
    team: "origin"
  }, {
    pattern: "ExtHostCursor.$getEditHistoryProvider*",
    team: "origin"
  }, {
    pattern: "ExtHostCursor.$getDiffingProvider*",
    team: "origin"
  }, {
    pattern: "ExtHostCursor.$getGrepProvider*",
    team: "origin"
  }, {
    pattern: "ExtHostCursor.$getEverythingProvider*",
    team: "origin"
  }],
  y7m = null,
  S7m = new Map();
function iqk(e) {
  let t = "";
  const n = e.length;
  for (let i = 0; i < n; i++) {
    const r = e.charCodeAt(i);
    if (r === 42) {
      e.charCodeAt(i + 1) === 42 ? (t += ".*", i++) : t += "[^.]*";
      continue;
    }
    r === 46 || r === 92 || r === 36 || r === 94 || r === 43 || r === 63 || r === 40 || r === 41 || r === 123 || r === 125 || r === 124 || r === 91 || r === 93 ? t += "\\" + e[i] : t += e[i];
  }
  return new RegExp("^" + t + "$");
}
function rqk() {
  const e = new Array(UOa.length);
  for (let t = 0; t < UOa.length; t++) {
    const n = UOa[t];
    e[t] = {
      regex: iqk(n.pattern),
      team: n.team
    };
  }
  return e;
}
function sqk() {
  let e = y7m;
  return e === null && (e = rqk(), y7m = e), e;
}
function oqk(e) {
  const t = e.indexOf("[");
  return t < 0 ? e : e.slice(0, t);
}
function aqk(e) {
  const t = oqk(e),
    n = S7m.get(t);
  if (n !== void 0) return n;
  const i = sqk();
  let r = "unknown";
  for (let s = i.length - 1; s >= 0; s--) if (i[s].regex.test(t)) {
    r = i[s].team;
    break;
  }
  return S7m.set(t, r), r;
}
var Dei = "renderer.exthost.rpc",
  cqk = `${Dei}.requests_per_minute`,
  lqk = 6e4,
  k7m = 4096,
  $Oa = new Set(),
  HOa = !1;
function w7m(e) {
  if (HOa = e, !e) for (const t of $Oa) t.clear();
}
function uqk(e) {
  return e.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function dqk(e) {
  return `${e.method}\0${e.kind}\0${e.role}\0${e.direction}\0${e.team}\0${e.is_notify}`;
}
function hqk(e) {
  return e === void 0 ? "none" : dL(e);
}