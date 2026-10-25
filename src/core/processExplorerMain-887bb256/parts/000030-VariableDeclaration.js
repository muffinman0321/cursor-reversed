var Tu = class {
    constructor(e) {
      this.fullHistoryData = e, this.originFilter = "local", this.metricState = new Map();
    }
    stateFor(e) {
      let t = this.metricState.get(e);
      if (!t) {
        const i = new I5();
        i.onChange(() => this.render(e)), t = {
          selectedTimeRangeMs: null,
          canvasMouseMove: null,
          canvasMouseLeave: null,
          canvasClick: null,
          resizeHandler: null,
          analysisManager: i,
          hoveredSampleIndex: -1,
          selectedSampleIndex: -1,
          isMouseOverChart: !1
        }, this.metricState.set(e, t);
      }
      return t;
    }
    seriesFor(e, t) {
      switch (t) {
        case "memory":
          return e.seriesMem;
        case "cpu":
          return e.seriesCpu;
        case "network":
          return e.seriesNet;
      }
    }
    setOriginFilter(e) {
      this.originFilter = e;
    }
    hasRemoteData() {
      return this.fullHistoryData.samples.some(e => e.rows.some(t => t.isRemote === !0));
    }
    render(e) {
      const t = this.stateFor(e),
        i = L5(e),
        s = U.getUnit(e),
        n = t.analysisManager,
        r = this.filterDataByOrigin(this.fullHistoryData),
        o = A.document.getElementById(`history-${i}-chart`),
        a = A.document.getElementById(`history-${i}-legend`),
        c = A.document.getElementById(`history-${i}`);
      if (!o || !a || !c) return;
      const h = t.selectedTimeRangeMs;
      let {
        samples: d,
        series: u,
        colorMap: f
      } = this.prepareData(r, e, h, n);
      if (d.length === 0 || u.length === 0) {
        this.renderEmptyState(o, c), Eu.updateLegend(a, [], [], 0, f, s, e, n);
        return;
      }
      const p = qe.setupCanvas(o, c),
        m = o.getContext("2d");
      if (!m) return;
      m.setTransform(p.dpr, 0, 0, p.dpr, 0, 0);
      const {
          minTime: _,
          maxTime: v,
          timeRange: y,
          timeToX: C,
          maxY: D,
          valueToY: E
        } = this.computeScales(d, u, p),
        w = qe.computeCumulativeStacks(d, u),
        {
          segments: S,
          gaps: I
        } = N5.computeGapSegments(d, y, p.chartWidth);
      let P = t.hoveredSampleIndex,
        j = t.selectedSampleIndex;
      (P < 0 || P >= d.length) && (P = d.length - 1, t.hoveredSampleIndex = P), (j < 0 || j >= d.length) && (j = d.length - 1, t.selectedSampleIndex = j);
      const ue = ($, He, ei, M, k) => {
          qe.drawBackground(m, p), qe.drawGapOverlays(m, p, I, C);
          const R = Fa.buildYTicks(D, 5),
            N = Fa.buildTimeTicks(_, v, p.chartWidth);
          qe.drawGrid(m, p, R, N, E, C), qe.drawStackedAreas(m, p, u, d, w, S, C, E), qe.drawAxes(m, p), qe.drawYLabels(m, p, R, E, s), qe.drawXLabels(m, p, N, C, y), qe.drawSelectionIndicator(m, p, He, d, C), ei && (qe.drawHoverIndicator(m, p, $, d, C), M !== void 0 && k !== void 0 && $ >= 0 && $ < d.length && qe.drawHoverTooltip(m, p, $, d, C, M, k, e, s)), Eu.updateLegend(a, u, d, He, f, s, e, n);
        },
        G = t.isMouseOverChart;
      ue(P, j, G), this.setupMouseInteraction(o, d, C, P, j, ue, e), this.setupTimeRangeControls(i, e), this.setupResizeHandler(e);
    }
    prepareData(e, t, i, s) {
      const n = this.seriesFor(e, t);
      let r = e.samples;
      const o = new Map();
      for (let h = 0; h < n.length; h++) {
        const d = n[h].processName;
        if (d !== "Others") {
          const u = U.BASE_COLORS[h % U.BASE_COLORS.length];
          o.set(d, u);
        }
      }
      const a = Ni.filterToTimeRange(r, n, i);
      r = a.samples;
      let c = a.series;
      return s.updateAllProcessNames(c), c = c.map(h => {
        const d = o.get(h.processName);
        return {
          ...h,
          color: d || U.BASE_COLORS[U.BASE_COLORS.length - 1]
        };
      }), s.isActive() && (c = s.filterSeries(c)), s.isActive() || (c = U.appendOthersSeries(c, r, t)), {
        samples: r,
        series: c,
        colorMap: o
      };
    }
    computeScales(e, t, i) {
      const s = e[0].sampleEnd,
        n = e[e.length - 1].sampleEnd,
        r = Math.max(1, n - s),
        o = d => i.margin.left + (d - s) / r * i.chartWidth,
        a = qe.computeCumulativeStacks(e, t),
        c = qe.computeMaxY(a);
      return {
        minTime: s,
        maxTime: n,
        timeRange: r,
        timeToX: o,
        maxY: c,
        valueToY: d => i.margin.top + i.chartHeight - d / c * i.chartHeight
      };
    }
    setupMouseInteraction(e, t, i, s, n, r, o) {
      const a = this.stateFor(o),
        c = a.canvasMouseMove,
        h = a.canvasMouseLeave,
        d = a.canvasClick;
      c && e.removeEventListener("mousemove", c), h && e.removeEventListener("mouseleave", h), d && e.removeEventListener("click", d);
      const u = _ => {
          let v = 0,
            y = Number.POSITIVE_INFINITY;
          for (let C = 0; C < t.length; C++) {
            const D = Math.abs(i(t[C].sampleEnd) - _);
            D < y && (y = D, v = C);
          }
          return v;
        },
        f = _ => {
          const v = e.getBoundingClientRect(),
            y = _.clientX - v.left,
            C = _.clientY - v.top,
            D = u(y);
          D !== s && (s = D, a.hoveredSampleIndex = D), a.isMouseOverChart = !0, A.requestAnimationFrame(() => r(s, n, !0, y, C));
        },
        p = () => {
          a.isMouseOverChart = !1, A.requestAnimationFrame(() => r(s, n, !1));
        },
        m = _ => {
          const v = e.getBoundingClientRect(),
            y = _.clientX - v.left,
            C = _.clientY - v.top,
            D = u(y);
          n = D, a.selectedSampleIndex = D, A.requestAnimationFrame(() => r(s, n, !0, y, C));
        };
      e.addEventListener("mousemove", f), e.addEventListener("mouseleave", p), e.addEventListener("click", m), e.style.cursor = "pointer", a.canvasMouseMove = f, a.canvasMouseLeave = p, a.canvasClick = m;
    }
    setupTimeRangeControls(e, t) {
      const i = this.stateFor(t),
        s = A.document.getElementById(`time-range-controls-${e}`);
      if (!s) return;
      const n = () => i.selectedTimeRangeMs,
        r = o => {
          i.selectedTimeRangeMs = o;
        };
      if (s.children.length === 0) for (const o of U.TIME_RANGES) {
        const a = A.document.createElement("button");
        a.textContent = o.label, a.setAttribute("data-range", String(o.ms)), this.styleRangeButton(a, n() === o.ms), a.addEventListener("click", () => {
          r(o.ms), this.render(t);
        }), s.appendChild(a);
      } else Array.from(s.querySelectorAll("button")).forEach((a, c) => {
        const h = n() === U.TIME_RANGES[c].ms;
        this.styleRangeButton(a, h);
      });
    }
    setupResizeHandler(e) {
      for (const i of this.metricState.values()) i.resizeHandler && (A.removeEventListener("resize", i.resizeHandler), i.resizeHandler = null);
      const t = () => {
        this.render(e);
      };
      A.addEventListener("resize", t, {
        passive: !0
      }), this.stateFor(e).resizeHandler = t;
    }
    styleRangeButton(e, t) {
      e.classList.add("process-history-range-button"), e.classList.toggle("active", t);
    }
    renderEmptyState(e, t) {
      const i = qe.setupCanvas(e, t),
        s = e.getContext("2d");
      s && (s.setTransform(i.dpr, 0, 0, i.dpr, 0, 0), s.fillStyle = U.theme.backgroundColor, s.fillRect(0, 0, i.cssWidth, i.cssHeight), s.fillStyle = U.theme.emptyStateTextColor, s.font = "13px sans-serif", s.fillText("No data available", i.margin.left + 8, i.margin.top + 18));
    }
    updateData(e) {
      this.fullHistoryData = e;
    }
    filterDataByOrigin(e) {
      const t = e.samples.map(i => ({
        ...i,
        rows: i.rows.filter(s => {
          const n = s.isRemote === !0;
          return this.originFilter === "remote" ? n : !n;
        })
      })).filter(i => i.rows.length > 0);
      return {
        samples: t,
        seriesMem: Ni.computeTopSeries(t, "memory", 20, e.groupBy),
        seriesCpu: Ni.computeTopSeries(t, "cpu", 20, e.groupBy),
        seriesNet: Ni.computeTopSeries(t, "network", 20, e.groupBy),
        groupBy: e.groupBy
      };
    }
  },
  Au = /\s--inspect(?:-brk|port)?=(?<port>\d+)?/,
  R5 = /\s--inspect-port=(?<port>\d+)/,
  M5 = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return Jt(e) ? "process" : mr(e) ? "machine" : pr(e) ? "error" : Ba(e) ? "header" : "";
    }
  };
function P5(e) {
  return e === void 0 ? "" : e >= 100 ? e.toFixed(0) : e.toFixed(1);
}
var O5 = class {
    constructor(e) {
      this.flattenGroupRoots = e;
    }
    hasChildren(e) {
      if (pr(e)) return !1;
      if (mr(e) && this.flattenGroupRoots && Jt(e.rootProcess)) {
        const t = e.rootProcess;
        if (t.isGroupRoot) return !!t.children?.length;
      }
      return Jt(e) ? !!e.children?.length : !0;
    }
    getChildren(e) {
      if (Jt(e)) return e.children ? e.children : [];
      if (pr(e)) return [];
      if (Ba(e)) return e.processRoots.length > 1 ? e.processRoots : [e.processRoots[0].rootProcess];
      if (mr(e)) {
        if (this.flattenGroupRoots && Jt(e.rootProcess)) {
          const t = e.rootProcess;
          if (t.isGroupRoot) return t.children ?? [];
        }
        return [e.rootProcess];
      }
      return [e.processes];
    }
  },
  F5 = class {
    constructor() {
      this.templateId = "header";
    }
    renderTemplate(e) {
      const t = Z(e, ie(".row")),
        i = Z(t, ie(".nameLabel")),
        s = Z(t, ie(".cpu")),
        n = Z(t, ie(".memory")),
        r = Z(t, ie(".network")),
        o = Z(t, ie(".remoteIcon"));
      o.style.display = "flex", o.style.alignItems = "center", o.style.justifyContent = "center", o.style.width = "16px", o.style.paddingRight = "4px";
      const a = Z(t, ie(".pid"));
      return {
        name: i,
        CPU: s,
        memory: n,
        network: r,
        PID: a,
        remoteIcon: o
      };
    }
    renderElement(e, t, i, s) {
      i.name.textContent = W(164, null), i.CPU.textContent = W(165, null), i.PID.textContent = W(166, null), i.memory.textContent = W(167, null), i.network.textContent = W(168, null);
    }
    disposeTemplate(e) {}
  },
  B5 = class {
    constructor() {
      this.templateId = "machine";
    }
    renderTemplate(e) {
      const t = Object.create(null),
        i = Z(e, ie(".row"));
      return t.name = Z(i, ie(".nameLabel")), t;
    }
    renderElement(e, t, i, s) {
      i.name.textContent = e.element.name;
    }
    disposeTemplate(e) {}
  },
  H5 = class {
    constructor() {
      this.templateId = "error";
    }
    renderTemplate(e) {
      const t = Object.create(null),
        i = Z(e, ie(".row"));
      return t.name = Z(i, ie(".nameLabel")), t;
    }
    renderElement(e, t, i, s) {
      i.name.textContent = e.element.errorMessage;
    }
    disposeTemplate(e) {}
  },
  U5 = class {
    constructor(e, t, i, s) {
      this.platform = e, this.totalMem = t, this.mapPidToName = i, this.liveNetworkByPid = s, this.templateId = "process";
    }
    renderTemplate(e) {
      const t = Z(e, ie(".row")),
        i = Z(t, ie(".nameLabel")),
        s = Z(t, ie(".cpu")),
        n = Z(t, ie(".memory")),
        r = Z(t, ie(".network")),
        o = Z(t, ie(".remoteIcon"));
      o.style.display = "flex", o.style.alignItems = "center", o.style.justifyContent = "center", o.style.width = "16px", o.style.paddingRight = "4px";
      const a = Z(t, ie(".pid"));
      return {
        name: i,
        CPU: s,
        PID: a,
        memory: n,
        network: r,
        remoteIcon: o
      };
    }
    renderElement(e, t, i, s) {
      const {
          element: n
        } = e,
        r = n.pid.toFixed(0);
      let o = n.name;
      this.mapPidToName.has(n.pid) && (o = this.mapPidToName.get(n.pid)), i.name.textContent = o, i.name.title = n.cmd, i.CPU.textContent = n.load.toFixed(0), i.PID.textContent = r, i.PID.parentElement.id = `pid-${r}`;
      let a = "";
      const c = n.remoteMem;
      n.isRemote || n.mem === 0 ? (typeof c == "number" && c > 0 ? a = `${(c / Ta.MB).toFixed(0)}` : a = "?", i.memory.style.fontStyle = "italic") : (a = ((this.platform === "win32" ? n.mem : this.totalMem * (n.mem / 100)) / Ta.MB).toFixed(0), i.memory.style.fontStyle = "normal"), i.memory.textContent = a, i.network.textContent = P5(this.liveNetworkByPid.get(n.pid)), n.isRemote ? (i.remoteIcon.className = "remoteIcon codicon codicon-globe", i.remoteIcon.title = "Remote Process") : (i.remoteIcon.className = "remoteIcon", i.remoteIcon.title = "");
    }
    disposeTemplate(e) {}
  };
function mr(e) {
  return !!e.name && !!e.rootProcess;
}
function Ba(e) {
  return !!e.processRoots;
}
function Jt(e) {
  return !!e.pid;
}
var Ha = class ln {
  constructor(t, i) {
    this.data = i, this.mapPidToName = new Map(), this.liveNetworkByPid = new Map(), this.processNodeIdByItem = new WeakMap(), this.nextProcessNodeId = 0, this.historyChartRenderer = null, this.historyContent = null, this.networkDirection = "total", this.mainProcessService = new l5(t), this.nativeHostService = new Ia(t, this.mainProcessService), this.isWorkspaceGroupsMode = i.mode === "workspaceGroups", this.applyStyles(i.styles), this.setEventHandlers(i);
    const s = A.document.getElementById("tab-live"),
      n = A.document.getElementById("tab-history-mem"),
      r = A.document.getElementById("tab-history-cpu"),
      o = A.document.getElementById("tab-history-net");
    s?.addEventListener("click", () => this.showLive()), n?.addEventListener("click", () => {
      this.showHistoryTab("memory");
    }), r?.addEventListener("click", () => {
      this.showHistoryTab("cpu");
    }), o?.addEventListener("click", () => {
      this.showHistoryTab("network");
    }), this.initializeHistorySnapshotControls(), this.setActiveTab(s, [n, r, o]), Ne.on("vscode:pidToNameResponse", (a, c) => {
      this.mapPidToName.clear();
      for (const [h, d] of c) this.mapPidToName.set(h, d);
    }), this.isWorkspaceGroupsMode ? Ne.on("vscode:listProcessesForWorkspacesResponse", async (a, c) => {
      try {
        const h = await this.toWorkspaceGroupMachineProcessInformation(c.groups);
        await this.updateProcessTree(h);
      } catch {
        const d = c.groups.map(u => ({
          id: u.workspaceId,
          name: u.displayName,
          rootProcess: u.rootProcess
        }));
        await this.updateProcessTree(d);
      } finally {
        this.requestProcessList(0);
      }
    }) : Ne.on("vscode:listProcessesResponse", async (a, c) => {
      c.forEach((h, d) => {
        Jt(h.rootProcess) && (h.rootProcess.name = d === 0 ? `${this.data.applicationName} main` : "remote agent");
      }), await this.updateProcessTree(c), this.requestProcessList(0);
    }), this.lastRequestTime = Date.now(), this.requestCurrentProcessList();
  }
  async updateProcessTree(t) {
    if (!this.tree) {
      await this.createProcessTree(t);
      return;
    }
    this.tree.setInput({
      processes: {
        processRoots: t
      }
    }), this.tree.layout(A.innerHeight, A.innerWidth);
  }
  requestCurrentProcessList() {
    if (Ne.send("vscode:pidToNameRequest"), this.refreshLiveNetwork(), this.isWorkspaceGroupsMode) {
      Ne.send("vscode:listProcessesForWorkspaces", this.data.workspaceContext);
      return;
    }
    Ne.send("vscode:listProcesses");
  }
  async refreshLiveNetwork() {
    try {
      const i = await this.mainProcessService.getChannel("cursorProclist").call("getLiveNetworkBytesPerSec");
      this.liveNetworkByPid.clear();
      for (const [s, n] of i) this.liveNetworkByPid.set(s, n);
    } catch {}
  }
  getProcessNodeId(t) {
    if (!this.isWorkspaceGroupsMode) return t.pid.toString();
    let i = this.processNodeIdByItem.get(t);
    return i || (i = `${t.pid}:${this.nextProcessNodeId++}`, this.processNodeIdByItem.set(t, i)), i;
  }
  async getTotalMemBytes() {
    if (this.totalMemBytes !== void 0) return this.totalMemBytes;
    const {
      totalmem: t
    } = await this.nativeHostService.getOSStatistics();
    return this.totalMemBytes = t, t;
  }
  async toWorkspaceGroupMachineProcessInformation(t) {
    const i = await this.getTotalMemBytes();
    return t.map(s => {
      const n = this.summarizeGroup(s.rootProcess, i),
        r = n.processCount === 1 ? "process" : "processes",
        o = `${s.displayName}  |  CPU ${n.cpu.toFixed(0)}  |  Mem ${n.memoryMb.toFixed(0)} MB  |  ${n.processCount} ${r}`;
      return {
        id: s.workspaceId,
        name: o,
        rootProcess: s.rootProcess
      };
    });
  }
  summarizeGroup(t, i) {
    let s = 0,
      n = 0,
      r = 0;
    const o = new Set();
    for (const a of t.children ?? []) {
      const c = this.summarizeProcessTree(a, i, o);
      s += c.cpu, n += c.memoryBytes, r += c.processCount;
    }
    return {
      cpu: s,
      memoryMb: n / Ta.MB,
      processCount: r
    };
  }
  summarizeProcessTree(t, i, s) {
    if (s.has(t)) return {
      cpu: 0,
      memoryBytes: 0,
      processCount: 0
    };
    s.add(t);
    const n = t;
    let r = n.load,
      o = this.getProcessMemoryBytes(n, i),
      a = n.isGroupRoot ? 0 : 1;
    for (const c of n.children ?? []) {
      const h = this.summarizeProcessTree(c, i, s);
      r += h.cpu, o += h.memoryBytes, a += h.processCount;
    }
    return {
      cpu: r,
      memoryBytes: o,
      processCount: a
    };
  }
  getProcessMemoryBytes(t, i) {
    return t.isRemote || t.mem === 0 ? t.remoteMem ?? 0 : this.data.platform === "win32" ? t.mem : i * (t.mem / 100);
  }
  getHistoryParseOptions() {
    const t = {
      networkDirection: this.networkDirection
    };
    return this.isWorkspaceGroupsMode && (t.groupByWorkspace = !0, t.workspaceEntries = this.data.workspaceContext?.workspaceEntries), t;
  }
  historyTabButtons() {
    return ["tab-live", "tab-history-mem", "tab-history-cpu", "tab-history-net"].map(i => A.document.getElementById(i)).filter(i => i !== null);
  }
  showLive() {
    const t = A.document.getElementById("process-list");
    if (!t) return;
    t.style.display = "";
    for (const s of Object.values(ln.HISTORY_SUFFIX_BY_METRIC)) {
      const n = A.document.getElementById(`history-${s}`);
      n && (n.style.display = "none");
    }
    const i = A.document.getElementById("tab-live");
    this.setActiveTab(i, this.historyTabButtons().filter(s => s.id !== "tab-live"));
  }
  async showHistoryTab(t) {
    const i = A.document.getElementById("process-list"),
      s = ln.HISTORY_SUFFIX_BY_METRIC[t],
      n = A.document.getElementById(`history-${s}`),
      r = A.document.getElementById(`history-${s}-legend`);
    if (!n || !i) return;
    i.style.display = "none";
    for (const a of Object.values(ln.HISTORY_SUFFIX_BY_METRIC)) {
      const c = A.document.getElementById(`history-${a}`);
      c && (c.style.display = a === s ? "" : "none");
    }
    const o = A.document.getElementById(ln.HISTORY_TAB_ID_BY_METRIC[t]);
    this.setActiveTab(o, this.historyTabButtons().filter(a => a.id !== o?.id));
    try {
      if (!this.historyChartRenderer) {
        const c = await this.mainProcessService.getChannel("cursorProclist").call("readProcessMonitorData");
        if (!c || c.length === 0) {
          r && (r.textContent = `No history data available yet.
Waiting for samples to be collected...`);
          return;
        }
        const h = Ni.parse(c, this.getHistoryParseOptions());
        if (!h) {
          r && (r.textContent = "Failed to parse history data.");
          return;
        }
        this.historyChartRenderer = new Tu(h), this.historyContent = c, this.addOriginFilterDropdown(h);
      }
      this.historyChartRenderer.render(t);
    } catch (a) {
      r && (r.textContent = `Failed to load history: ${String(a)}`);
    }
  }
  initializeHistorySnapshotControls() {
    const t = (i, s) => {
      const n = `analysis-bar-${i}`,
        r = A.document.getElementById(n);
      if (!r) return;
      r.style.display = "flex";
      const o = A.document.createElement("div");
      o.className = "process-history-right-controls";
      const a = A.document.createElement("input");
      a.type = "file", a.accept = ".log,.jsonl,text/plain,*/*", a.style.display = "none", o.appendChild(a);
      const c = A.document.createElement("button");
      c.className = "process-history-control-button codicon codicon-save", c.title = "Download snapshot", c.setAttribute("aria-label", "Download snapshot"), c.addEventListener("click", () => {
        this.downloadHistorySnapshot();
      }), o.appendChild(c);
      const h = A.document.createElement("button");
      h.className = "process-history-control-button codicon codicon-cloud-upload", h.title = "Upload snapshot", h.setAttribute("aria-label", "Upload snapshot"), h.addEventListener("click", () => {
        a.click();
      }), o.appendChild(h), r.appendChild(o), a.addEventListener("change", () => {
        const d = a.files,
          u = d && d.length > 0 ? d[0] : void 0;
        u && (this.uploadHistorySnapshotFromFile(u, s), a.value = "");
      }), i === "net" && this.addNetworkDirectionDropdown(r);
    };
    t("mem", "memory"), t("cpu", "cpu"), t("net", "network");
  }
  addNetworkDirectionDropdown(t) {
    if (t.querySelector(".process-history-network-direction")) return;
    const i = A.document.createElement("div");
    i.className = "process-history-left-controls";
    const s = A.document.createElement("select");
    s.className = "process-history-select process-history-network-direction";
    const n = [{
      value: "total",
      label: "Total (sent + received)"
    }, {
      value: "tx",
      label: "Sent"
    }, {
      value: "rx",
      label: "Received"
    }];
    for (const r of n) {
      const o = A.document.createElement("option");
      o.value = r.value, o.textContent = r.label, r.value === this.networkDirection && (o.selected = !0), s.appendChild(o);
    }
    s.addEventListener("change", () => {
      this.networkDirection = s.value, this.reparseNetworkHistory();
    }), i.appendChild(s), t.insertBefore(i, t.firstChild);
  }
  reparseNetworkHistory() {
    if (!this.historyChartRenderer || !this.historyContent) return;
    const t = Ni.parse(this.historyContent, this.getHistoryParseOptions());
    t && (this.historyChartRenderer.updateData(t), this.historyChartRenderer.render("network"));
  }
  addOriginFilterDropdown(t) {
    t.samples.some(s => s.rows.some(n => n.isRemote === !0)) && ["analysis-bar-mem", "analysis-bar-cpu", "analysis-bar-net"].forEach(s => {
      const n = A.document.getElementById(s);
      if (!n || n.querySelector(".process-history-origin-filter")) return;
      const r = A.document.createElement("div");
      r.className = "process-history-left-controls";
      const o = A.document.createElement("select");
      o.className = "process-history-select process-history-origin-filter";
      const a = A.document.createElement("option");
      a.value = "local", a.textContent = "Local", o.appendChild(a);
      const c = A.document.createElement("option");
      c.value = "remote", c.textContent = "Remote", o.appendChild(c), o.addEventListener("change", () => {
        if (this.historyChartRenderer) {
          const h = s.includes("mem") ? "memory" : s.includes("net") ? "network" : "cpu";
          this.historyChartRenderer.setOriginFilter(o.value), this.historyChartRenderer.render(h);
        }
      }), r.appendChild(o), n.insertBefore(r, n.firstChild);
    });
  }
  async downloadHistorySnapshot() {
    try {
      let t = this.historyContent;
      if (!t || t.length === 0) {
        if (t = await this.mainProcessService.getChannel("cursorProclist").call("readProcessMonitorData"), !t || t.length === 0) return;
        this.historyContent = t;
      }
      const i = new Blob([t], {
          type: "text/plain;charset=utf-8"
        }),
        s = A.URL.createObjectURL(i),
        n = A.document.createElement("a"),
        r = new Date().toISOString().replace(/[:.]/g, "-");
      n.href = s, n.download = `cursor-process-history-${r}.jsonl`, A.document.body.appendChild(n), n.click(), A.document.body.removeChild(n), A.URL.revokeObjectURL(s);
    } catch {}
  }
  uploadHistorySnapshotFromFile(t, i) {
    const s = new FileReader();
    s.onload = () => {
      const n = s.result,
        r = typeof n == "string" ? n : "";
      if (!r) return;
      const o = Ni.parse(r, this.getHistoryParseOptions());
      if (!o) {
        const a = i === "memory" ? "history-mem-legend" : "history-cpu-legend",
          c = A.document.getElementById(a);
        c && (c.textContent = "Failed to parse uploaded history snapshot.");
        return;
      }
      this.historyChartRenderer ? this.historyChartRenderer.updateData(o) : this.historyChartRenderer = new Tu(o), this.historyContent = r, this.addOriginFilterDropdown(o), this.historyChartRenderer.render(i);
    }, s.readAsText(t);
  }
  setActiveTab(t, i) {
    t && t.classList.add("active");
    const s = Array.isArray(i) ? i : [i];
    for (const n of s) n && n.classList.remove("active");
  }
  setEventHandlers(t) {
    A.document.onkeydown = i => {
      const s = t.platform === "darwin" ? i.metaKey : i.ctrlKey;
      s && i.keyCode === 87 && (i.stopPropagation(), i.preventDefault(), Ne.send("vscode:closeProcessExplorer")), s && i.keyCode === 187 && k5(A), s && i.keyCode === 189 && T5(A);
    };
  }
  async createProcessTree(t) {
    const i = A.document.getElementById("process-list");
    if (!i) return;
    const {
        totalmem: s
      } = await this.nativeHostService.getOSStatistics(),
      n = [new U5(this.data.platform, s, this.mapPidToName, this.liveNetworkByPid), new F5(), new B5(), new H5()];
    this.tree = new B4("processExplorer", i, new M5(), n, new O5(this.isWorkspaceGroupsMode), {
      identityProvider: {
        getId: r => Jt(r) ? this.getProcessNodeId(r) : pr(r) ? r.hostName : Ba(r) ? "processes" : mr(r) ? r.id ?? r.name : "header"
      }
    }), this.tree.setInput({
      processes: {
        processRoots: t
      }
    }), this.tree.layout(A.innerHeight, A.innerWidth), this.tree.onKeyDown(r => {
      const o = new Oe(r);
      if (o.keyCode === nc.KeyE && o.altKey) {
        const a = this.getSelectedPids();
        Promise.all(a.map(c => this.nativeHostService.killProcess(c, "SIGTERM"))).then(() => this.tree?.refresh());
      }
    }), this.tree.onContextMenu(r => {
      Jt(r.element) && this.showContextMenu(r.element, !0);
    }), i.style.height = `${A.innerHeight}px`, A.addEventListener("resize", () => {
      i.style.height = `${A.innerHeight}px`, this.tree?.layout(A.innerHeight, A.innerWidth);
    });
  }
  isDebuggable(t) {
    const i = Au.exec(t);
    return i && i.groups.port !== "0" || t.indexOf("node ") >= 0 || t.indexOf("node.exe") >= 0;
  }
  isBgWindow(t) {
    const i = this.mapPidToName.get(t.pid);
    return i ? i.startsWith("bg-window (") : !1;
  }
  isRemoteAgent(t) {
    return t.name === "remote agent";
  }
  openDevToolsForBgWindow(t) {
    Ne.send("vscode:workbenchCommand", {
      id: "workbench.action.openDevToolsForBgWindow",
      from: "processExplorer",
      args: [{
        pid: t.pid
      }]
    });
  }
  attachTo(t) {
    const i = {
      type: "node",
      request: "attach",
      name: `process ${t.pid}`
    };
    let s = Au.exec(t.cmd);
    s ? i.port = Number(s.groups.port) : i.processId = String(t.pid), s = R5.exec(t.cmd), s && (i.port = Number(s.groups.port)), Ne.send("vscode:workbenchCommand", {
      id: "debug.startFromConfig",
      from: "processExplorer",
      args: [i]
    });
  }
  applyStyles(t) {
    const i = Ns(),
      s = [];
    t.listFocusBackground && (s.push(`.monaco-list:focus .monaco-list-row.focused { background-color: ${t.listFocusBackground}; }`), s.push(`.monaco-list:focus .monaco-list-row.focused:hover { background-color: ${t.listFocusBackground}; }`)), t.listFocusForeground && s.push(`.monaco-list:focus .monaco-list-row.focused { color: ${t.listFocusForeground}; }`), t.listActiveSelectionBackground && (s.push(`.monaco-list:focus .monaco-list-row.selected { background-color: ${t.listActiveSelectionBackground}; }`), s.push(`.monaco-list:focus .monaco-list-row.selected:hover { background-color: ${t.listActiveSelectionBackground}; }`)), t.listActiveSelectionForeground && s.push(`.monaco-list:focus .monaco-list-row.selected { color: ${t.listActiveSelectionForeground}; }`), t.listHoverBackground && s.push(`.monaco-list-row:hover:not(.selected):not(.focused) { background-color: ${t.listHoverBackground}; }`), t.listHoverForeground && s.push(`.monaco-list-row:hover:not(.selected):not(.focused) { color: ${t.listHoverForeground}; }`), t.listFocusOutline && s.push(`.monaco-list:focus .monaco-list-row.focused { outline: 1px solid ${t.listFocusOutline}; outline-offset: -1px; }`), t.listHoverOutline && s.push(`.monaco-list-row:hover { outline: 1px dashed ${t.listHoverOutline}; outline-offset: -1px; }`), t.scrollbarShadowColor && s.push(`
				.monaco-scrollable-element > .shadow.top {
					box-shadow: ${t.scrollbarShadowColor} 0 6px 6px -6px inset;
				}

				.monaco-scrollable-element > .shadow.left {
					box-shadow: ${t.scrollbarShadowColor} 6px 0 6px -6px inset;
				}

				.monaco-scrollable-element > .shadow.top.left {
					box-shadow: ${t.scrollbarShadowColor} 6px 6px 6px -6px inset;
				}
			`), t.scrollbarSliderBackgroundColor && s.push(`
				.monaco-scrollable-element > .scrollbar > .slider {
					background: ${t.scrollbarSliderBackgroundColor};
				}
			`), t.scrollbarSliderHoverBackgroundColor && s.push(`
				.monaco-scrollable-element > .scrollbar > .slider:hover {
					background: ${t.scrollbarSliderHoverBackgroundColor};
				}
			`), t.scrollbarSliderActiveBackgroundColor && s.push(`
				.monaco-scrollable-element > .scrollbar > .slider.active {
					background: ${t.scrollbarSliderActiveBackgroundColor};
				}
			`), i.textContent = s.join(`
`);
    const n = t.backgroundColor ?? "#1e1e1e",
      r = t.color ?? "#cccccc",
      o = t.listHoverBackground ?? "#2a2a2a",
      a = t.listHoverForeground ?? r,
      c = t.listActiveSelectionBackground ?? "#4C72B0",
      h = t.listActiveSelectionForeground ?? r,
      d = t.listFocusOutline ?? t.listHoverOutline ?? t.scrollbarShadowColor ?? "#3a3a3a",
      u = t.listFocusBackground ?? n,
      f = t.listFocusForeground ?? r,
      p = t.listFocusOutline ?? d,
      m = t.listHoverBackground ?? o,
      _ = t.listHoverForeground ?? r,
      v = (y, C) => {
        A.document.body.style.setProperty(y, C);
      };
    A.document.body.style.backgroundColor = n, A.document.body.style.color = r, v("--process-explorer-background", n), v("--process-explorer-foreground", r), v("--process-explorer-tab-background", n), v("--process-explorer-tab-foreground", r), v("--process-explorer-border", d), v("--process-explorer-hover-background", o), v("--process-explorer-hover-foreground", a), v("--process-explorer-active-background", c), v("--process-explorer-active-foreground", h), v("--process-explorer-active-border", c), v("--process-explorer-control-background", u), v("--process-explorer-control-foreground", f), v("--process-explorer-control-border", p), v("--process-explorer-control-hover-background", m), v("--process-explorer-range-button-background", u), v("--process-explorer-range-button-foreground", f), v("--process-explorer-range-button-border", p), v("--process-explorer-range-button-hover-background", m), v("--process-explorer-range-button-active-background", c), v("--process-explorer-range-button-active-foreground", h), v("--process-explorer-range-button-active-border", c), U.applyTheme({
      backgroundColor: n,
      gridColor: o,
      axisColor: d,
      textColor: r,
      textColorMuted: _,
      hoverLineColor: d,
      selectionLineColor: c,
      tooltipBackground: n,
      tooltipBorder: c,
      tooltipForeground: r,
      gapFillColor: o,
      gapBorderColor: d,
      gapTextColor: r,
      gapSubtextColor: _,
      emptyStateTextColor: _,
      legendHeaderBorder: d,
      legendSecondaryForeground: r,
      legendTertiaryForeground: _,
      legendHoverBackground: o,
      legendPidForeground: _,
      legendExtensionForeground: _,
      legendValueForeground: r,
      legendInactiveSwatchBorder: d,
      legendActiveSwatchBorder: d,
      legendUnmappedSwatchBackground: _,
      legendUnmappedSwatchBorder: d
    });
  }
  showContextMenu(t, i) {
    const s = [],
      n = Number(t.pid);
    i && (s.push({
      accelerator: "Alt+E",
      label: W(169, null),
      click: () => {
        this.nativeHostService.killProcess(n, "SIGTERM");
      }
    }), s.push({
      label: W(170, null),
      click: () => {
        this.nativeHostService.killProcess(n, "SIGKILL");
      }
    }), s.push({
      type: "separator"
    })), s.push({
      label: W(171, null),
      click: () => {
        const r = this.getSelectedPids();
        r?.includes(n) || (r.length = 0, r.push(n));
        const o = r?.map(a => A.document.getElementById(`pid-${a}`)).filter(a => !!a);
        if (o) {
          const a = o.map(c => c.innerText).filter(c => !!c);
          this.nativeHostService.writeClipboardText(a.join(`
`));
        }
      }
    }), s.push({
      label: W(172, null),
      click: () => {
        const r = A.document.getElementById("process-list");
        r && this.nativeHostService.writeClipboardText(r.innerText);
      }
    }), t && i && this.isBgWindow(t) && (s.push({
      type: "separator"
    }), s.push({
      label: W(173, null),
      click: () => {
        this.openDevToolsForBgWindow(t);
      }
    })), t && i && !this.isBgWindow(t) && !this.isRemoteAgent(t) && this.isDebuggable(t.cmd) && (s.some(r => r.label === W(174, null)) || (s.push({
      type: "separator"
    }), s.push({
      label: W(175, null),
      click: () => {
        this.attachTo(t);
      }
    }))), W4(s);
  }
  requestProcessList(t) {
    setTimeout(() => {
      const i = Date.now(),
        s = t + i - this.lastRequestTime;
      this.lastRequestTime = i, s > 1e3 ? this.requestCurrentProcessList() : this.requestProcessList(s);
    }, 200);
  }
  getSelectedPids() {
    return this.tree?.getSelection()?.map(t => {
      if (!(!t || !("pid" in t))) return t.pid;
    }).filter(t => !!t);
  }
};
Ha.HISTORY_SUFFIX_BY_METRIC = {
  memory: "mem",
  cpu: "cpu",
  network: "net"
}, Ha.HISTORY_TAB_ID_BY_METRIC = {
  memory: "tab-history-mem",
  cpu: "tab-history-cpu",
  network: "tab-history-net"
};
var $5 = Ha;
function z5() {
  const e = Ns();
  e.id = "codiconStyles";
  const t = w5(void 0);
  function i() {
    e.textContent = t.getCSS();
  }
  const s = new Fc(i, 0);
  t.onDidChange(() => s.schedule()), s.schedule();
}
function W5(e) {
  const t = e.data.platform === "win32" ? "windows" : e.data.platform === "linux" ? "linux" : "mac";
  A.document.body.classList.add(t), z5(), Ma(e.data.zoomLevel, A), new $5(e.windowId, e.data);
}
export { W5 as startup };