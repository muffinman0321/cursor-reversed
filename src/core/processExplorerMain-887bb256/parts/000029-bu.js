function bu(e) {
  return e.length > 0 && e.charAt(e.length - 1) === "#" ? e.substring(0, e.length - 1) : e;
}
var f5 = class extends ee {
    constructor() {
      super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new L()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new L()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
    }
    registerSchema(e, t, i) {
      const s = bu(e);
      this.schemasById[s] = t, this._onDidChangeSchema.fire(e), i && i.add(re(() => {
        delete this.schemasById[s], this._onDidChangeSchema.fire(e);
      }));
    }
    registerSchemaAssociation(e, t) {
      const i = bu(e);
      return this.schemaAssociations[i] || (this.schemaAssociations[i] = []), this.schemaAssociations[i].includes(t) || (this.schemaAssociations[i].push(t), this._onDidChangeSchemaAssociations.fire()), re(() => {
        const s = this.schemaAssociations[i];
        if (s) {
          const n = s.indexOf(t);
          n !== -1 && (s.splice(n, 1), s.length === 0 && delete this.schemaAssociations[i], this._onDidChangeSchemaAssociations.fire());
        }
      });
    }
    notifySchemaChanged(e) {
      this._onDidChangeSchema.fire(e);
    }
    getSchemaContributions() {
      return {
        schemas: this.schemasById
      };
    }
    getSchemaContent(e) {
      const t = this.schemasById[e];
      return t ? h5(t) : void 0;
    }
    hasSchemaContent(e) {
      return !!this.schemasById[e];
    }
    getSchemaAssociations() {
      return this.schemaAssociations;
    }
  },
  p5 = new f5();
La.add(vu.JSONContribution, p5);
var g5 = {
    IconContribution: "base.contributions.icons"
  },
  yu;
(e => {
  function t(i, s) {
    let n = i.defaults;
    for (; we.isThemeIcon(n);) {
      const r = xi.getIcon(n.id);
      if (!r) return;
      n = r.defaults;
    }
    return n;
  }
  e.getDefinition = t;
})(yu || (yu = {}));
var wu;
(e => {
  function t(s) {
    return {
      weight: s.weight,
      style: s.style,
      src: s.src.map(n => ({
        format: n.format,
        location: n.location.toString()
      }))
    };
  }
  e.toJSONObject = t;
  function i(s) {
    const n = r => bs(r) ? r : void 0;
    if (s && Array.isArray(s.src) && s.src.every(r => bs(r.format) && bs(r.location))) return {
      weight: n(s.weight),
      style: n(s.style),
      src: s.src.map(r => ({
        format: r.format,
        location: me.parse(r.location)
      }))
    };
  }
  e.fromJSONObject = i;
})(wu || (wu = {}));
var m5 = /^([\w_-]+)$/,
  v5 = W(2541, null),
  b5 = class extends ee {
    constructor() {
      super(), this._onDidChange = this._register(new L()), this.onDidChange = this._onDidChange.event, this.iconSchema = {
        definitions: {
          icons: {
            type: "object",
            properties: {
              fontId: {
                type: "string",
                description: W(2542, null),
                pattern: m5.source,
                patternErrorMessage: v5
              },
              fontCharacter: {
                type: "string",
                description: W(2543, null)
              }
            },
            additionalProperties: !1,
            defaultSnippets: [{
              body: {
                fontCharacter: "\\\\e030"
              }
            }]
          }
        },
        type: "object",
        properties: {}
      }, this.iconReferenceSchema = {
        type: "string",
        pattern: `^${we.iconNameExpression}$`,
        enum: [],
        enumDescriptions: []
      }, this.iconsById = {}, this.iconFontsById = {};
    }
    registerIcon(e, t, i, s) {
      const n = this.iconsById[e];
      if (n) {
        if (i && !n.description) {
          n.description = i, this.iconSchema.properties[e].markdownDescription = `${i} $(${e})`;
          const a = this.iconReferenceSchema.enum.indexOf(e);
          a !== -1 && (this.iconReferenceSchema.enumDescriptions[a] = i), this._onDidChange.fire();
        }
        return n;
      }
      const r = {
        id: e,
        description: i,
        defaults: t,
        deprecationMessage: s
      };
      this.iconsById[e] = r;
      const o = {
        $ref: "#/definitions/icons"
      };
      return s && (o.deprecationMessage = s), i && (o.markdownDescription = `${i}: $(${e})`), this.iconSchema.properties[e] = o, this.iconReferenceSchema.enum.push(e), this.iconReferenceSchema.enumDescriptions.push(i || ""), this._onDidChange.fire(), {
        id: e
      };
    }
    deregisterIcon(e) {
      delete this.iconsById[e], delete this.iconSchema.properties[e];
      const t = this.iconReferenceSchema.enum.indexOf(e);
      t !== -1 && (this.iconReferenceSchema.enum.splice(t, 1), this.iconReferenceSchema.enumDescriptions.splice(t, 1)), this._onDidChange.fire();
    }
    getIcons() {
      return Object.keys(this.iconsById).map(e => this.iconsById[e]);
    }
    getIcon(e) {
      return this.iconsById[e];
    }
    getIconSchema() {
      return this.iconSchema;
    }
    getIconReferenceSchema() {
      return this.iconReferenceSchema;
    }
    registerIconFont(e, t) {
      const i = this.iconFontsById[e];
      return i || (this.iconFontsById[e] = t, this._onDidChange.fire(), t);
    }
    deregisterIconFont(e) {
      delete this.iconFontsById[e];
    }
    getIconFont(e) {
      return this.iconFontsById[e];
    }
    toString() {
      const e = (n, r) => n.id.localeCompare(r.id),
        t = n => {
          for (; we.isThemeIcon(n.defaults);) n = this.iconsById[n.defaults.id];
          return `codicon codicon-${n ? n.id : ""}`;
        },
        i = [];
      i.push("| preview     | identifier                        | default codicon ID                | description"), i.push("| ----------- | --------------------------------- | --------------------------------- | --------------------------------- |");
      const s = Object.keys(this.iconsById).map(n => this.iconsById[n]);
      for (const n of s.filter(r => !!r.description).sort(e)) i.push(`|<i class="${t(n)}"></i>|${n.id}|${we.isThemeIcon(n.defaults) ? n.defaults.id : n.id}|${n.description || ""}|`);
      i.push("| preview     | identifier                        "), i.push("| ----------- | --------------------------------- |");
      for (const n of s.filter(r => !we.isThemeIcon(r.defaults)).sort(e)) i.push(`|<i class="${t(n)}"></i>|${n.id}|`);
      return i.join(`
`);
    }
  },
  xi = new b5();
La.add(g5.IconContribution, xi);
function Ra(e, t, i, s) {
  return xi.registerIcon(e, t, i, s);
}
function _u() {
  return xi;
}
function y5() {
  const e = Ng();
  for (const t in e) {
    const i = "\\" + e[t].toString(16);
    xi.registerIcon(t, {
      fontCharacter: i
    });
  }
}
y5();
var Su = "vscode://schemas/icons",
  Cu = La.as(vu.JSONContribution);
Cu.registerSchema(Su, xi.getIconSchema());
var Du = new Fc(() => Cu.notifySchemaChanged(Su), 200);
xi.onDidChange(() => {
  Du.isScheduled() || Du.schedule();
});
var Tb = Ra("widget-close", be.close, W(2544, null)),
  Ab = Ra("goto-previous-location", be.arrowUp, W(2545, null)),
  xb = Ra("goto-next-location", be.arrowDown, W(2546, null)),
  Nb = we.modify(be.sync, "spin"),
  Ib = we.modify(be.loading, "spin");
function w5(e) {
  const t = new q(),
    i = t.add(new L()),
    s = _u();
  return t.add(s.onDidChange(() => i.fire())), e && t.add(e.onDidProductIconThemeChange(() => i.fire())), {
    dispose: () => t.dispose(),
    onDidChange: i.event,
    getCSS() {
      const n = e ? e.getProductIconTheme() : new _5(),
        r = {},
        o = new Ho(),
        a = new Ho();
      for (const c of s.getIcons()) {
        const h = n.getIcon(c);
        if (!h) continue;
        const d = h.font,
          u = We`--vscode-icon-${Gn(c.id)}-font-family`,
          f = We`--vscode-icon-${Gn(c.id)}-content`;
        d ? (r[d.id] = d.definition, a.push(We`${u}: ${qt(d.id)};`, We`${f}: ${qt(h.fontCharacter)};`), o.push(We`.codicon-${Gn(c.id)}:before { content: ${qt(h.fontCharacter)}; font-family: ${qt(d.id)}; }`)) : (a.push(We`${f}: ${qt(h.fontCharacter)}; ${u}: 'codicon';`), o.push(We`.codicon-${Gn(c.id)}:before { content: ${qt(h.fontCharacter)}; }`));
      }
      for (const c in r) {
        const h = r[c],
          d = h.weight ? We`font-weight: ${Gh(h.weight)};` : We``,
          u = h.style ? We`font-style: ${Gh(h.style)};` : We``,
          f = new Ho();
        for (const p of h.src) f.push(We`${hg(p.location)} format(${qt(p.format)})`);
        o.push(We`@font-face { src: ${f.join(", ")}; font-family: ${qt(c)};${d}${u} font-display: block; }`);
      }
      return o.push(We`:root { ${a.join(" ")} }`), o.join(`
`);
    }
  };
}
var _5 = class {
  getIcon(e) {
    const t = _u();
    let i = e.defaults;
    for (; we.isThemeIcon(i);) {
      const s = t.getIcon(i.id);
      if (!s) return;
      i = s.defaults;
    }
    return i;
  }
};
function S5(e = 0) {
  return Math.pow(1.2, e);
}
var C5 = 8,
  D5 = -8;
function Ma(e, t) {
  e = Math.min(Math.max(e, D5), C5);
  const i = [];
  t === 1 ? i.push(Fo()) : t === 2 ? i.push(...Array.from(Ro()).map(({
    window: s
  }) => s)) : i.push(t);
  for (const s of i) E5(s)?.webFrame?.setZoomLevel(e), G1(S5(e), s), W1(e, s);
}
function E5(e) {
  if (e === A) return {
    ipcRenderer: Ne,
    webFrame: $4
  };
  {
    const t = e;
    if (t?.vscode?.ipcRenderer && t?.vscode?.webFrame) return t.vscode;
  }
}
function k5(e) {
  Ma(Zl(typeof e == "number" ? Fo() : e) + 1, e);
}
function T5(e) {
  Ma(Zl(typeof e == "number" ? Fo() : e) - 1, e);
}
function Pa(e, t) {
  switch (t) {
    case "memory":
      return e.memoryDuringSamplePeakMb;
    case "cpu":
      return e.cpuDuringSamplePeakPct;
    case "network":
      return e.networkKb;
  }
}
function Oa(e, t) {
  switch (t) {
    case "memory":
      return e.totalPeakMemMb;
    case "cpu":
      return e.totalPeakCpuPct;
    case "network":
      return e.totalNetworkKb;
  }
}
function A5(e) {
  return e.memoryDuringSamplePeakMb > 0 || e.cpuDuringSamplePeakPct > 0;
}
var Ie = class {
  static get theme() {
    return this._theme;
  }
  static applyTheme(t) {
    this._theme = {
      ...this.DEFAULT_THEME,
      ...x5(t)
    };
  }
  static getFillColor(t) {
    return this.BASE_COLORS[t % this.BASE_COLORS.length] + this.FILL_OPACITY;
  }
  static getStrokeColor(t) {
    return this.BASE_COLORS[t % this.BASE_COLORS.length];
  }
  static getUnit(t) {
    switch (t) {
      case "memory":
        return "MB";
      case "cpu":
        return "%";
      case "network":
        return "KB";
    }
  }
  static appendOthersSeries(t, i, s) {
    if (t.length === 0 || i.length === 0) return t;
    const n = i.map(c => Oa(c, s)),
      o = i.map((c, h) => t.reduce((d, u) => d + u.values[h], 0)).map((c, h) => Math.max(0, n[h] - c)),
      a = o.reduce((c, h) => c + h, 0);
    return a > 0 ? [...t, {
      processName: "Others",
      totalContrib: a,
      values: o,
      color: this.BASE_COLORS[this.BASE_COLORS.length - 1]
    }] : t;
  }
};
Ie.BASE_COLORS = ["#4C72B0", "#55A868", "#C44E52", "#8172B2", "#CCB974", "#64B5CD", "#F28E2B", "#76B7B2", "#E15759", "#B07AA1", "#59A14F", "#EDC948", "#B6992D", "#F1CE63", "#499894", "#86BCB6", "#E15759", "#FF9DA7", "#9C755F", "#BAB0AC", "#999999"], Ie.MARGIN = {
  top: 18,
  right: 20,
  bottom: 46,
  left: 64
}, Ie.MIN_CSS_WIDTH = 640, Ie.CSS_HEIGHT = 420, Ie.CONTAINER_PADDING = 16, Ie.FILL_OPACITY = "40", Ie.LINE_WIDTH = 2, Ie.DEFAULT_THEME = {
  backgroundColor: "#1e1e1e",
  gridColor: "#2a2a2a",
  axisColor: "#666",
  textColor: "#bbb",
  textColorMuted: "#888",
  hoverLineColor: "#ddd",
  selectionLineColor: "#ffffff",
  tooltipBackground: "rgba(30, 30, 30, 0.95)",
  tooltipBorder: "rgba(76, 114, 176, 0.4)",
  tooltipForeground: "#ffffff",
  gapFillColor: "rgba(200,200,200,0.04)",
  gapBorderColor: "rgba(200,200,200,0.25)",
  gapTextColor: "rgba(230,230,230,0.75)",
  gapSubtextColor: "rgba(200,200,200,0.7)",
  emptyStateTextColor: "#ccc",
  legendHeaderBorder: "#3a3a3a",
  legendSecondaryForeground: "#ccc",
  legendTertiaryForeground: "#888",
  legendHoverBackground: "#2a2a2a",
  legendPidForeground: "#999",
  legendExtensionForeground: "#777",
  legendValueForeground: "#aaa",
  legendInactiveSwatchBorder: "rgba(150,150,150,0.5)",
  legendActiveSwatchBorder: "rgba(255,255,255,0.15)",
  legendUnmappedSwatchBackground: "#555",
  legendUnmappedSwatchBorder: "rgba(255,255,255,0.3)"
}, Ie._theme = {
  ...Ie.DEFAULT_THEME
}, Ie.GAP_MIN_WIDTH_FOR_TEXT = 90, Ie.GAP_DASH_PATTERN = [5, 6], Ie.GAP_SPACING_MULTIPLIER = 6, Ie.GAP_PIXEL_MULTIPLIER = 80, Ie.GAP_MIN_THRESHOLD_MS = 300 * 1e3, Ie.TIME_RANGES = [{
  label: "15m",
  ms: 900 * 1e3
}, {
  label: "1h",
  ms: 3600 * 1e3
}, {
  label: "6h",
  ms: 360 * 60 * 1e3
}, {
  label: "All",
  ms: null
}];
var U = Ie;
function x5(e) {
  const t = {};
  for (const i in e) {
    const s = i,
      n = e[s];
    n !== void 0 && (t[s] = n);
  }
  return t;
}
var Fa = class {
  static niceNumber(e) {
    const t = Math.floor(Math.log10(e)),
      i = e / Math.pow(10, t);
    let s;
    return i < 1.5 ? s = 1 : i < 3 ? s = 2 : i < 7 ? s = 5 : s = 10, s * Math.pow(10, t);
  }
  static chooseTimeStep(e, t) {
    const i = e / Math.max(1, t);
    for (const s of this.TIME_STEPS_MS) if (s >= i) return s;
    return this.TIME_STEPS_MS[this.TIME_STEPS_MS.length - 1];
  }
  static buildTimeTicks(e, t, i) {
    const s = t - e,
      n = Math.max(2, Math.floor(i / 90)),
      r = this.chooseTimeStep(s, n),
      o = Math.floor(e / r) * r,
      a = [];
    for (let c = o; c <= t + 1e-6; c += r) c >= e && a.push(c);
    return a.length === 0 && a.push(e, t), a;
  }
  static buildYTicks(e, t) {
    const i = e / t,
      s = Math.max(1, this.niceNumber(i)),
      n = [];
    for (let r = 0; r <= e + 1e-6; r += s) n.push(r);
    return n;
  }
};
Fa.TIME_STEPS_MS = [6e4, 5 * 6e4, 15 * 6e4, 30 * 6e4, 60 * 6e4, 180 * 6e4, 360 * 6e4, 720 * 6e4, 1440 * 6e4, 2880 * 6e4, 10080 * 6e4];
var qe = class {
    static setupCanvas(e, t) {
      const i = Math.max(1, Math.floor(A.devicePixelRatio || 1)),
        s = Math.max(U.MIN_CSS_WIDTH, t.clientWidth - U.CONTAINER_PADDING),
        n = U.CSS_HEIGHT;
      e.style.width = `${s}px`, e.style.height = `${n}px`, e.width = Math.floor(s * i), e.height = Math.floor(n * i);
      const r = s - U.MARGIN.left - U.MARGIN.right,
        o = n - U.MARGIN.top - U.MARGIN.bottom;
      return {
        cssWidth: s,
        cssHeight: n,
        canvasWidth: e.width,
        canvasHeight: e.height,
        margin: U.MARGIN,
        chartWidth: r,
        chartHeight: o,
        dpr: i
      };
    }
    static drawBackground(e, t) {
      e.fillStyle = U.theme.backgroundColor, e.fillRect(0, 0, t.cssWidth, t.cssHeight);
    }
    static drawGrid(e, t, i, s, n, r) {
      const {
        margin: o,
        cssWidth: a,
        cssHeight: c
      } = t;
      e.strokeStyle = U.theme.gridColor, e.lineWidth = 1;
      for (const h of i) {
        const d = n(h);
        e.beginPath(), e.moveTo(o.left, d), e.lineTo(a - o.right, d), e.stroke();
      }
      for (const h of s) {
        const d = r(h);
        e.beginPath(), e.moveTo(d, o.top), e.lineTo(d, c - o.bottom), e.stroke();
      }
    }
    static drawAxes(e, t) {
      const {
        margin: i,
        cssWidth: s,
        cssHeight: n
      } = t;
      e.strokeStyle = U.theme.axisColor, e.lineWidth = 1, e.beginPath(), e.moveTo(i.left, i.top), e.lineTo(i.left, n - i.bottom), e.stroke(), e.beginPath(), e.moveTo(i.left, n - i.bottom), e.lineTo(s - i.right, n - i.bottom), e.stroke();
    }
    static drawYLabels(e, t, i, s, n) {
      e.fillStyle = U.theme.textColor, e.font = "11px sans-serif", e.textAlign = "right";
      for (const r of i) {
        const o = s(r);
        e.fillText(`${Math.round(r)} ${n}`, t.margin.left - 8, o + 3);
      }
    }
    static drawXLabels(e, t, i, s, n) {
      const {
        margin: r,
        cssHeight: o
      } = t;
      e.textAlign = "center";
      const a = new Intl.DateTimeFormat(void 0, {
          hour: "2-digit",
          minute: "2-digit"
        }),
        c = new Intl.DateTimeFormat(void 0, {
          month: "short",
          day: "2-digit"
        });
      let h = -1 / 0;
      for (const d of i) {
        const u = s(d),
          f = a.format(new Date(d));
        u - h >= 64 && (e.fillStyle = U.theme.textColor, e.fillText(f, u, o - r.bottom + 16), n > 1440 * 60 * 1e3 && (e.fillStyle = U.theme.textColorMuted, e.fillText(c.format(new Date(d)), u, o - r.bottom + 30)), h = u);
      }
    }
    static drawGapOverlays(e, t, i, s) {
      if (i.length === 0) return;
      const {
        margin: n,
        cssHeight: r
      } = t;
      e.save(), e.textAlign = "center", e.textBaseline = "middle", e.font = "10px sans-serif";
      for (const o of i) {
        const a = s(o.startTime),
          c = s(o.endTime),
          h = Math.max(1, c - a);
        if (e.fillStyle = U.theme.gapFillColor, e.fillRect(a, n.top, h, t.chartHeight), e.strokeStyle = U.theme.gapBorderColor, e.setLineDash(U.GAP_DASH_PATTERN), e.beginPath(), e.moveTo(a, n.top), e.lineTo(a, r - n.bottom), e.moveTo(c, n.top), e.lineTo(c, r - n.bottom), e.stroke(), e.setLineDash([]), h >= U.GAP_MIN_WIDTH_FOR_TEXT) {
          const d = a + h / 2;
          e.fillStyle = U.theme.gapTextColor, e.fillText("No Data", d, n.top + t.chartHeight / 2 - 8), e.fillStyle = U.theme.gapSubtextColor, e.fillText(this.formatGapDuration(o.duration), d, n.top + t.chartHeight / 2 + 8);
        }
      }
      e.restore();
    }
    static drawStackedAreas(e, t, i, s, n, r, o, a) {
      for (let c = i.length - 1; c >= 0; c--) for (const h of r) {
        if (h.endIdx < h.startIdx) continue;
        e.beginPath();
        for (let u = h.startIdx; u <= h.endIdx; u++) {
          const f = o(s[u].sampleEnd),
            p = a(n[u][c]);
          u === h.startIdx ? e.moveTo(f, p) : e.lineTo(f, p);
        }
        for (let u = h.endIdx; u >= h.startIdx; u--) {
          const f = o(s[u].sampleEnd),
            p = a(c + 1 < i.length ? n[u][c + 1] : 0);
          e.lineTo(f, p);
        }
        e.closePath();
        const d = i[c].color || U.BASE_COLORS[c % U.BASE_COLORS.length];
        e.fillStyle = d + U.FILL_OPACITY, e.fill(), e.strokeStyle = d, e.lineWidth = U.LINE_WIDTH, e.stroke();
      }
    }
    static drawSelectionIndicator(e, t, i, s, n) {
      if (i < 0 || i >= s.length) return;
      const {
          margin: r,
          cssHeight: o
        } = t,
        a = n(s[i].sampleEnd);
      e.strokeStyle = U.theme.selectionLineColor, e.lineWidth = 2, e.beginPath(), e.moveTo(a, r.top), e.lineTo(a, o - r.bottom), e.stroke(), e.lineWidth = 1;
    }
    static drawHoverIndicator(e, t, i, s, n) {
      if (i < 0 || i >= s.length) return;
      const {
          margin: r,
          cssHeight: o
        } = t,
        a = n(s[i].sampleEnd);
      e.strokeStyle = U.theme.hoverLineColor, e.lineWidth = 1, e.setLineDash([3, 3]), e.beginPath(), e.moveTo(a, r.top), e.lineTo(a, o - r.bottom), e.stroke(), e.setLineDash([]);
    }
    static drawHoverTooltip(e, t, i, s, n, r, o, a, c) {
      if (i < 0 || i >= s.length) return;
      const h = s[i],
        d = Oa(h, a),
        f = new Date(h.sampleEnd).toLocaleTimeString(),
        p = `${d.toFixed(1)} ${c}`;
      e.font = "11px sans-serif";
      const m = e.measureText(f).width,
        _ = e.measureText(p).width,
        v = Math.max(m, _),
        y = 8,
        C = 14,
        D = v + y * 2,
        E = C * 2 + y * 2;
      let w = r + 12,
        S = o - E / 2;
      w + D > t.cssWidth - t.margin.right && (w = r - D - 12), S < t.margin.top && (S = t.margin.top), S + E > t.cssHeight - t.margin.bottom && (S = t.cssHeight - t.margin.bottom - E), e.fillStyle = U.theme.tooltipBackground, e.strokeStyle = U.theme.tooltipBorder, e.lineWidth = .5;
      const I = 4;
      e.beginPath(), e.moveTo(w + I, S), e.lineTo(w + D - I, S), e.arcTo(w + D, S, w + D, S + I, I), e.lineTo(w + D, S + E - I), e.arcTo(w + D, S + E, w + D - I, S + E, I), e.lineTo(w + I, S + E), e.arcTo(w, S + E, w, S + E - I, I), e.lineTo(w, S + I), e.arcTo(w, S, w + I, S, I), e.closePath(), e.fill(), e.stroke(), e.fillStyle = U.theme.tooltipForeground, e.textAlign = "left", e.textBaseline = "top", e.fillText(f, w + y, S + y), e.fillStyle = U.theme.tooltipForeground, e.font = "11px sans-serif", e.fillText(p, w + y, S + y + C);
    }
    static formatGapDuration(e) {
      const t = Math.max(0, Math.round(e / 1e3)),
        i = Math.floor(t / 3600),
        s = Math.floor(t % 3600 / 60),
        n = t % 60,
        r = [];
      return i > 0 && r.push(`${i}h`), (s > 0 || i > 0) && r.push(`${s}m`), i === 0 && s === 0 && r.push(`${n}s`), r.join(" ");
    }
    static computeCumulativeStacks(e, t) {
      const i = [];
      for (let s = 0; s < e.length; s++) {
        const n = new Array(t.length);
        let r = 0;
        for (let o = t.length - 1; o >= 0; o--) r += t[o].values[s], n[o] = r;
        i[s] = n;
      }
      return i;
    }
    static computeMaxY(e) {
      let t = 0;
      for (const i of e) {
        const s = Math.max(...i);
        s > t && (t = s);
      }
      return Math.max(1, t);
    }
  },
  N5 = class {
    static computeGapSegments(e, t, i) {
      const s = [],
        n = [];
      if (e.length === 0) return {
        segments: s,
        gaps: n
      };
      const r = this.computeGapThreshold(e, t, i);
      let o = 0;
      for (let a = 1; a < e.length; a++) {
        const c = e[a].sampleEnd - e[a - 1].sampleEnd;
        c >= r && (o <= a - 1 && s.push({
          startIdx: o,
          endIdx: a - 1
        }), n.push({
          startTime: e[a - 1].sampleEnd,
          endTime: e[a].sampleEnd,
          duration: c
        }), o = a);
      }
      return o <= e.length - 1 && s.push({
        startIdx: o,
        endIdx: e.length - 1
      }), {
        segments: s,
        gaps: n
      };
    }
    static computeGapThreshold(e, t, i) {
      const s = e.length > 1 ? t / Math.max(1, e.length - 1) : t,
        n = i > 0 ? t / i : t,
        r = s * U.GAP_SPACING_MULTIPLIER,
        o = n * U.GAP_PIXEL_MULTIPLIER;
      return Math.max(U.GAP_MIN_THRESHOLD_MS, r, o);
    }
  },
  Eu = class {
    static updateLegend(e, t, i, s, n, r, o, a) {
      if (s < 0 || s >= i.length) {
        this.clearChildren(e);
        return;
      }
      const c = i[s],
        h = Oa(c, o),
        d = c.rows.map(p => ({
          processName: p.processName,
          value: Pa(p, o),
          historyRow: p
        })).sort((p, m) => m.value - p.value);
      this.clearChildren(e);
      const u = this.renderHeader(c, h, d.length, r);
      e.appendChild(u);
      const f = this.renderItems(d, h, n, r, a);
      e.appendChild(f);
    }
    static renderHeader(e, t, i, s) {
      const n = this.createElement("div");
      n.style.marginBottom = "10px", n.style.paddingBottom = "8px", n.style.borderBottom = `1px solid ${U.theme.legendHeaderBorder}`;
      const r = this.createElement("strong");
      r.style.fontSize = "12px", r.textContent = new Date(e.sampleEnd).toLocaleString(), n.appendChild(r);
      const o = this.createElement("div");
      o.style.color = U.theme.legendSecondaryForeground, o.style.fontSize = "11px", o.style.marginTop = "4px", o.textContent = `Total Peak (all processes): ${t.toFixed(1)} ${s}`, n.appendChild(o);
      const a = this.createElement("div");
      return a.style.color = U.theme.legendTertiaryForeground, a.style.fontSize = "10px", a.textContent = `Processes in sample: ${i}`, n.appendChild(a), n;
    }
    static renderItems(e, t, i, s, n) {
      const r = this.createElement("div");
      r.style.fontSize = "11px", r.style.maxHeight = "360px", r.style.overflowY = "auto", r.style.paddingRight = "6px";
      const o = A.document.createDocumentFragment();
      for (const {
        processName: a,
        value: c,
        historyRow: h
      } of e) {
        const d = this.renderProcessRow(a, c, t, i, s, h, n);
        o.appendChild(d);
      }
      return r.appendChild(o), r;
    }
    static renderProcessRow(e, t, i, s, n, r, o) {
      const a = this.createElement("div");
      a.style.display = "flex", a.style.alignItems = "center", a.style.margin = "2px 0", a.style.padding = "2px 4px", a.style.borderRadius = "3px", a.style.transition = "background-color 0.15s ease";
      const c = A5(r),
        h = o?.isSelected(e) ?? !0;
      c ? h || (a.style.opacity = "0.4") : a.style.opacity = "0.5", a.addEventListener("mouseenter", () => {
        a.style.backgroundColor = U.theme.legendHoverBackground;
      }), a.addEventListener("mouseleave", () => {
        a.style.backgroundColor = "transparent";
      });
      const d = this.createElement("span");
      if (d.style.display = "inline-block", d.style.width = "12px", d.style.height = "12px", d.style.marginRight = "8px", d.style.borderRadius = "2px", d.style.flexShrink = "0", d.style.cursor = o ? "pointer" : "default", o && d.addEventListener("click", v => {
        v.preventDefault(), v.stopPropagation(), o.toggleProcess(e);
      }), !c) d.style.background = "transparent", d.style.border = `1px dashed ${U.theme.legendInactiveSwatchBorder}`;else {
        const v = s.get(e);
        v ? (d.style.background = v, d.style.border = `0.5px solid ${U.theme.legendActiveSwatchBorder}`) : (d.style.background = U.theme.legendUnmappedSwatchBackground, d.style.border = `1px dashed ${U.theme.legendUnmappedSwatchBorder}`);
      }
      a.appendChild(d);
      const u = this.createElement("span");
      u.style.width = "50px", u.style.flexShrink = "0", u.style.marginRight = "2px", u.style.marginLeft = "10px", u.style.color = U.theme.legendPidForeground, u.style.fontFamily = "monospace", u.style.fontSize = "10px", u.textContent = r.pid.toString(), a.appendChild(u);
      const f = this.createElement("span");
      if (f.style.flex = "1", f.style.marginRight = "12px", f.style.overflow = "hidden", f.style.textOverflow = "ellipsis", f.style.whiteSpace = "nowrap", f.textContent = e, r.argv.length > 0) {
        const v = this.createElement("span");
        v.style.color = "#888", v.style.marginLeft = "6px", v.textContent = r.argv.join(" "), f.appendChild(v);
      }
      if (f.addEventListener("dblclick", v => {
        v.preventDefault(), v.stopPropagation(), o?.selectOnly(e);
      }), r.isRemote) {
        const v = this.createElement("span");
        v.textContent = "\u{1F310}", v.style.fontSize = "10px", v.style.marginLeft = "4px", v.style.opacity = "0.7", v.title = r.remoteAuthority || "Remote process", f.appendChild(v);
      }
      a.appendChild(f);
      let p = null;
      if (r.extensionId && r.extensionId.length > 0) p = this.createElement("span"), p.style.flexShrink = "0", p.style.marginRight = "12px", p.style.color = U.theme.legendExtensionForeground, p.style.fontSize = "10px", p.style.fontStyle = "italic", p.style.overflow = "hidden", p.style.textOverflow = "ellipsis", p.style.whiteSpace = "nowrap", p.style.width = "180px", p.style.display = "inline-block", p.style.textAlign = "right", p.textContent = r.extensionId, p.title = r.extensionId, a.appendChild(p);else {
        const v = this.createElement("span");
        v.style.width = "180px", v.style.display = "inline-block", v.style.marginRight = "12px", a.appendChild(v);
      }
      const m = this.createElement("span");
      m.style.color = U.theme.legendValueForeground, m.style.fontWeight = "600", m.style.flexShrink = "0", m.style.whiteSpace = "nowrap", m.style.width = "110px", m.style.display = "inline-block";
      const _ = i > 0 ? t / i * 100 : 0;
      return m.textContent = `${t.toFixed(1)} ${n} (${_.toFixed(1)}%)`, a.appendChild(m), a;
    }
    static clearChildren(e) {
      for (; e.firstChild;) e.removeChild(e.firstChild);
    }
    static createElement(e) {
      return A.document.createElement(e);
    }
  };
function ku(e) {
  if (!e) return;
  const t = e.split("+");
  if (t.length < 2) return;
  const i = t[0];
  if (!i || i !== "background-composer") return;
  const s = t[1];
  if (s) return s;
}
var en = "Shared",
  Ni = class {
    static parse(e, t) {
      const i = e.split(`
`).filter(c => c.trim().length > 0),
        s = this.createParseContext(t);
      if (i.length === 0) return {
        samples: [],
        seriesMem: [],
        seriesCpu: [],
        seriesNet: [],
        groupBy: s.groupBy
      };
      const n = this.parseSamples(i, s);
      if (n.length === 0) return {
        samples: n,
        seriesMem: [],
        seriesCpu: [],
        seriesNet: [],
        groupBy: s.groupBy
      };
      const r = this.computeTopSeries(n, "memory", 20, s.groupBy),
        o = this.computeTopSeries(n, "cpu", 20, s.groupBy),
        a = this.computeTopSeries(n, "network", 20, s.groupBy);
      return {
        samples: n,
        seriesMem: r,
        seriesCpu: o,
        seriesNet: a,
        groupBy: s.groupBy
      };
    }
    static parseSamples(e, t) {
      const i = [];
      for (const s of e) try {
        const n = this.parseLine(s, t);
        n && i.push(n);
      } catch {}
      return i.sort((s, n) => s.sampleEnd - n.sampleEnd);
    }
    static parseLine(e, t) {
      const i = JSON.parse(e),
        s = Number(i.sampleEnd);
      if (!Number.isFinite(s)) return null;
      const n = i.origin === "remote",
        r = i.remoteOs,
        o = i.remoteAuthority,
        c = (Array.isArray(i.rows) ? i.rows : []).map(f => {
          const p = this.parseRow(f, t.networkDirection);
          return n && (p.isRemote = !0, p.remoteOs = r, p.remoteAuthority = o), t.groupBy === "workspace" && (p.workspaceGroup = n ? this.resolveWorkspaceGroupName(o, t.workspaceNameByBcId) : en), p;
        }),
        h = c.reduce((f, p) => f + p.memoryDuringSamplePeakMb, 0),
        d = c.reduce((f, p) => f + p.cpuDuringSamplePeakPct, 0),
        u = c.reduce((f, p) => f + p.networkKb, 0);
      return {
        sampleEnd: s,
        totalPeakMemMb: h,
        totalPeakCpuPct: d,
        totalNetworkKb: u,
        rows: c
      };
    }
    static createParseContext(e) {
      const t = e?.networkDirection ?? "total";
      if (!e?.groupByWorkspace) return {
        groupBy: "process",
        workspaceNameByBcId: new Map(),
        networkDirection: t
      };
      const i = new Map();
      for (const s of e.workspaceEntries ?? []) {
        const n = ku(s.remoteAuthority);
        n && (i.has(n) || i.set(n, s.displayName));
      }
      return {
        groupBy: "workspace",
        workspaceNameByBcId: i,
        networkDirection: t
      };
    }
    static resolveWorkspaceGroupName(e, t) {
      const i = ku(e);
      return i ? t.get(i) ?? en : en;
    }
    static parseRow(e, t) {
      const i = Number(e?.pid ?? 0),
        s = String(e?.processName ?? "unknown"),
        n = String(e?.extensionId ?? ""),
        r = Number(e?.memoryDuringSamplePeakMb ?? 0),
        o = Number(e?.cpuDuringSamplePeakPct ?? 0),
        a = Number(e?.networkRxBytes ?? 0),
        c = Number(e?.networkTxBytes ?? 0),
        h = (Number.isFinite(a) ? a : 0) / 1024,
        d = (Number.isFinite(c) ? c : 0) / 1024,
        u = t === "rx" ? h : t === "tx" ? d : h + d,
        f = Array.isArray(e?.argv) ? e.argv : [];
      return {
        pid: Number.isFinite(i) ? i : 0,
        processName: s,
        extensionId: n,
        memoryDuringSamplePeakMb: Number.isFinite(r) ? r : 0,
        cpuDuringSamplePeakPct: Number.isFinite(o) ? o : 0,
        networkKb: u,
        argv: f
      };
    }
    static computeTopSeries(e, t, i, s = "process") {
      const n = new Map();
      for (const o of e) for (const a of o.rows) {
        const c = Pa(a, t),
          h = s === "workspace" ? a.workspaceGroup ?? en : a.processName;
        n.set(h, (n.get(h) ?? 0) + c);
      }
      return Array.from(n.entries()).sort((o, a) => a[1] - o[1]).slice(0, i).map(([o, a]) => {
        const c = e.map(h => {
          const d = h.rows.filter(u => s === "workspace" ? (u.workspaceGroup ?? en) === o : u.processName === o);
          return d.length === 0 ? 0 : d.reduce((u, f) => u + Pa(f, t), 0);
        });
        return {
          processName: o,
          totalContrib: a,
          values: c
        };
      });
    }
    static filterToTimeRange(e, t, i) {
      if (i === null || e.length === 0) return {
        samples: e,
        series: t
      };
      const s = e[e.length - 1].sampleEnd - i,
        n = e.findIndex(a => a.sampleEnd >= s);
      if (n === -1) return {
        samples: [],
        series: []
      };
      if (n === 0) return {
        samples: e,
        series: t
      };
      const r = e.slice(n),
        o = t.map(a => ({
          processName: a.processName,
          totalContrib: a.totalContrib,
          values: a.values.slice(n)
        }));
      return {
        samples: r,
        series: o
      };
    }
  },
  I5 = class {
    constructor() {
      this.allProcessNames = new Set(), this.onChangeCallback = null, this.deselectedProcesses = new Set();
    }
    updateAllProcessNames(e) {
      this.allProcessNames.clear();
      for (const t of e) t.processName !== "Others" && this.allProcessNames.add(t.processName);
      for (const t of this.deselectedProcesses) this.allProcessNames.has(t) || this.deselectedProcesses.delete(t);
    }
    toggleProcess(e) {
      this.deselectedProcesses.has(e) ? this.deselectedProcesses.delete(e) : (this.deselectedProcesses.add(e), this.deselectedProcesses.size === this.allProcessNames.size && this.deselectedProcesses.clear()), this.notifyChange();
    }
    selectOnly(e) {
      this.deselectedProcesses.clear();
      for (const t of this.allProcessNames) t !== e && this.deselectedProcesses.add(t);
      this.notifyChange();
    }
    isSelected(e) {
      return !this.deselectedProcesses.has(e);
    }
    isActive() {
      return this.deselectedProcesses.size > 0;
    }
    clearAll() {
      this.deselectedProcesses.clear(), this.notifyChange();
    }
    filterSeries(e) {
      return this.isActive() ? e.filter(t => this.isSelected(t.processName)) : e;
    }
    filterSamples(e) {
      return this.isActive() ? e.map(t => ({
        ...t,
        rows: t.rows.filter(i => this.isSelected(i.processName))
      })) : e;
    }
    onChange(e) {
      this.onChangeCallback = e;
    }
    notifyChange() {
      this.onChangeCallback && this.onChangeCallback();
    }
  };
function L5(e) {
  switch (e) {
    case "memory":
      return "mem";
    case "cpu":
      return "cpu";
    case "network":
      return "net";
  }
}