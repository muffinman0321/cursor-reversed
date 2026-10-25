var init_aggregatingMetricsProvider = __esm({
  "../cursor-network/dist/aggregatingMetricsProvider.js"() {
    "use strict";

    init_telemetry_connect();
    init_telemetry_pb();
    init_esm3();
    init_esm4();
    import_crypto2 = require("crypto");
    TEAM_ID_HEADER = "x-cursor-team-id";
    SHARED_METRICS_BEARER_TOKEN = ["g", "g", "H", "r"].slice().reverse().join("") + "iuZiWjUfGNs8z4HHTLHuMD8CccAumgjzjpLmDsDX6c3Eaj7nvzCJMNoVAv3P";
    MAX_CARDINALITY = 5e3;
    FLUSH_INTERVAL_MS = 3e4;
    FINAL_FLUSH_TIMEOUT_MS = 2e3;
    MAX_DISTRIBUTION_SAMPLES_PER_KEY = 100;
    MAX_DISTRIBUTION_METRICS_PER_REQUEST = 1e4;
    MAX_NAMED_METRICS_PER_REQUEST = 1e3;
    DISTRIBUTION_FLUSH_ENTRIES_PER_TICK = 100;
    AggregatingMetricsProvider = class _AggregatingMetricsProvider {
      constructor(host) {
        this.metricsUrl = "https://api3.cursor.sh";
        this.metricsClient = void 0;
        this.incrementBuffer = new Map();
        this.gaugeBuffer = new Map();
        this.distributionBuffer = new Map();
        this.cardinalityOverflowLogged = false;
        this.distributionFlushInFlight = false;
        this.inFlightSends = new Set();
        this._logError = e => this._host.debugLog.error(e);
        this._host = host;
        this.flushTimer = setInterval(() => this.flush(), FLUSH_INTERVAL_MS);
      }
      static withClient(host, client) {
        const provider = new _AggregatingMetricsProvider(host);
        provider.metricsClient = client;
        return provider;
      }
      dispose() {
        clearInterval(this.flushTimer);
        this.flush(false);
      }
      async disposeAndWait() {
        this.dispose();
        let expired = false;
        let deadline;
        const timedOut = new Promise(resolve31 => {
          deadline = setTimeout(() => {
            expired = true;
            resolve31();
          }, FINAL_FLUSH_TIMEOUT_MS).unref();
        });
        try {
          await Promise.race([this.drain(() => expired), timedOut]);
        } finally {
          clearTimeout(deadline);
        }
      }
      async drain(expired) {
        while (this.inFlightSends.size > 0) {
          await Promise.race(this.inFlightSends);
          if (expired()) {
            return;
          }
          this.flush(false);
        }
      }
      increment(name17, value, tags) {
        const key = metricKey(name17, tags);
        const existing = this.incrementBuffer.get(key);
        if (existing) {
          existing.value += value;
        } else {
          if (this.incrementBuffer.size >= MAX_CARDINALITY) {
            this.logCardinalityOverflow("increment");
            return;
          }
          this.incrementBuffer.set(key, {
            name: name17,
            tags,
            value
          });
        }
      }
      gauge(name17, value, tags) {
        const key = metricKey(name17, tags);
        const existing = this.gaugeBuffer.get(key);
        if (existing) {
          existing.value = value;
        } else {
          if (this.gaugeBuffer.size >= MAX_CARDINALITY) {
            this.logCardinalityOverflow("gauge");
            return;
          }
          this.gaugeBuffer.set(key, {
            name: name17,
            tags,
            value
          });
        }
      }
      distribution(name17, value, tags) {
        const key = metricKey(name17, tags);
        const existing = this.distributionBuffer.get(key);
        if (existing) {
          reservoirSample(existing, value);
        } else {
          if (this.distributionBuffer.size >= MAX_CARDINALITY) {
            this.logCardinalityOverflow("distribution");
            return;
          }
          this.distributionBuffer.set(key, {
            name: name17,
            tags,
            samples: [value],
            observed: 1
          });
        }
      }
      distributionSamples(name17, values, tags) {
        if (values.length === 0) {
          return;
        }
        const key = metricKey(name17, tags);
        let entry = this.distributionBuffer.get(key);
        if (!entry) {
          if (this.distributionBuffer.size >= MAX_CARDINALITY) {
            this.logCardinalityOverflow("distribution");
            return;
          }
          entry = {
            name: name17,
            tags,
            samples: [],
            observed: 0
          };
          this.distributionBuffer.set(key, entry);
        }
        for (let i = 0; i < values.length; i++) {
          reservoirSample(entry, values[i]);
        }
      }
      async flushAndWait() {
        const client = this.getOrCreateClient();
        if (!client) {
          return;
        }
        const sent = [...this.flushNamedMetrics(this.incrementBuffer, request3 => client.reportIncrement(request3)), ...this.flushNamedMetrics(this.gaugeBuffer, request3 => client.reportGauge(request3))];
        while (this.distributionFlushInFlight) {
          await new Promise(resolve31 => setTimeout(resolve31, 0));
        }
        sent.push(...(await this.expandDistributions(client, true)));
        await Promise.all(sent);
      }
      flush(yieldBetweenSlices = true) {
        this.flushIncrements();
        this.flushGauges();
        this.flushDistributions(yieldBetweenSlices);
        this.cardinalityOverflowLogged = false;
      }
      flushIncrements() {
        if (this.incrementBuffer.size === 0) {
          return;
        }
        const client = this.getOrCreateClient();
        if (!client) {
          return;
        }
        this.flushNamedMetrics(this.incrementBuffer, request3 => client.reportIncrement(request3));
      }
      flushGauges() {
        if (this.gaugeBuffer.size === 0) {
          return;
        }
        const client = this.getOrCreateClient();
        if (!client) {
          return;
        }
        this.flushNamedMetrics(this.gaugeBuffer, request3 => client.reportGauge(request3));
      }
      flushNamedMetrics(buffer, report) {
        const sent = [];
        let metricsList = [];
        for (const entry of buffer.values()) {
          metricsList.push(new ReportMetricsRequest_NamedMetric({
            name: entry.name,
            value: entry.value,
            tags: entry.tags
          }));
          if (metricsList.length >= MAX_NAMED_METRICS_PER_REQUEST) {
            sent.push(this.track(report(new ReportMetricsRequest({
              metricsList
            }))));
            metricsList = [];
          }
        }
        buffer.clear();
        if (metricsList.length > 0) {
          sent.push(this.track(report(new ReportMetricsRequest({
            metricsList
          }))));
        }
        return sent;
      }
      track(send) {
        const settled = send.then(() => void 0, this._logError);
        this.inFlightSends.add(settled);
        void settled.finally(() => this.inFlightSends.delete(settled));
        return settled;
      }
      flushDistributions(yieldBetweenSlices) {
        if (this.distributionFlushInFlight || this.distributionBuffer.size === 0) {
          return;
        }
        const client = this.getOrCreateClient();
        if (!client) {
          return;
        }
        void this.expandDistributions(client, yieldBetweenSlices);
      }
      expandDistributions(client, yieldBetweenSlices) {
        const entries = Array.from(this.distributionBuffer.values());
        this.distributionBuffer.clear();
        this.distributionFlushInFlight = true;
        const expansion = this.sendDistributionEntries(client, entries, yieldBetweenSlices).finally(() => {
          this.distributionFlushInFlight = false;
        });
        this.track(expansion);
        return expansion.catch(() => []);
      }
      async sendDistributionEntries(client, entries, yieldBetweenSlices) {
        const sent = [];
        let metricsList = [];
        for (let i = 0; i < entries.length; i++) {
          if (yieldBetweenSlices && i > 0 && i % DISTRIBUTION_FLUSH_ENTRIES_PER_TICK === 0) {
            await new Promise(resolve31 => setTimeout(resolve31, 0));
          }
          const entry = entries[i];
          for (const sample of entry.samples) {
            metricsList.push(new ReportMetricsRequest_NamedMetric({
              name: entry.name,
              value: sample,
              tags: entry.tags
            }));
          }
          if (metricsList.length >= MAX_DISTRIBUTION_METRICS_PER_REQUEST) {
            sent.push(this.track(client.reportDistribution(new ReportMetricsRequest({
              metricsList
            }))));
            metricsList = [];
          }
        }
        if (metricsList.length > 0) {
          sent.push(this.track(client.reportDistribution(new ReportMetricsRequest({
            metricsList
          }))));
        }
        return sent;
      }
      logCardinalityOverflow(bufferType) {
        if (!this.cardinalityOverflowLogged) {
          this.cardinalityOverflowLogged = true;
          this._host.debugLog.error(`AggregatingMetricsProvider: ${bufferType} buffer exceeded cardinality limit of ${MAX_CARDINALITY}. Dropping new metric keys.`);
        }
      }
      getOrCreateClient() {
        if (this.metricsClient !== void 0) {
          return this.metricsClient;
        }
        const transport = createConnectTransport({
          httpVersion: "2",
          baseUrl: this.metricsUrl,
          interceptors: [createMetricsBearerTokenInterceptor(this._host), createMetricsAddHeadersInterceptor(this._host)],
          useBinaryFormat: true,
          jsonOptions: {
            ignoreUnknownFields: true
          },
          sendCompression: compressionGzip,
          acceptCompression: [compressionGzip]
        });
        this.metricsClient = createPromiseClient(MetricsService, transport);
        return this.metricsClient;
      }
    };
  }
});
var init_attachedMediaUpload = __esm({
  "../cursor-network/dist/attachedMediaUpload.js"() {
    "use strict";
  }
});
var init_connectDebug = __esm({
  "../cursor-network/dist/connectDebug.js"() {
    "use strict";
  }
});
var init_host = __esm({
  "../cursor-network/dist/host.js"() {
    "use strict";
  }
});
var init_metricsTags = __esm({
  "../cursor-network/dist/metricsTags.js"() {
    "use strict";
  }
});
function isPrivateInferenceLockedDown(state) {
  return state !== "disabled";
}
var PRIVATE_INFERENCE_DISABLED;
var init_privateInferenceEnablement = __esm({
  "../cursor-network/dist/privateInference/privateInferenceEnablement.js"() {
    "use strict";

    PRIVATE_INFERENCE_DISABLED = {
      state: "disabled",
      onDidChange: () => ({
        dispose: () => {}
      })
    };
  }
});
function groupByService(rpcs) {
  const byService = new Map();
  for (const rpc of rpcs) {
    const methods2 = byService.get(rpc.service);
    if (methods2 === void 0) {
      byService.set(rpc.service, [rpc.method]);
    } else {
      methods2.push(rpc.method);
    }
  }
  return [...byService].map(([typeName, methods2]) => ({
    typeName,
    methods: methods2
  }));
}
function isPrivateInferenceAllowlistedRpc(serviceTypeName, methodName) {
  return PRIVATE_INFERENCE_RPC_ALLOWLIST.get(serviceTypeName)?.has(methodName) === true;
}
var DASHBOARD, UNIFIED_DASHBOARD, ANALYTICS, PRIVATE_INFERENCE, TEAM_ID, PRIVATE_INFERENCE_ALLOWLISTED_RPCS, PRIVATE_INFERENCE_ALLOWLISTED_SERVICES, PRIVATE_INFERENCE_RPC_ALLOWLIST;