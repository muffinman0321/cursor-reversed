(e => {
  e.iconNameSegment = "[A-Za-z0-9]+", e.iconNameExpression = "[A-Za-z0-9-]+", e.iconModifierExpression = "~[A-Za-z]+", e.iconNameCharacter = "[A-Za-z0-9~-]";
  const t = new RegExp(`^(${e.iconNameExpression})(${e.iconModifierExpression})?$`);
  function r(p) {
    if (!p) return r(Ae.error);
    const y = t.exec(p.id);
    if (!y) return r(Ae.error);
    const [, O, M] = y,
      U = ["codicon", "codicon-" + O];
    return M && U.push("codicon-modifier-" + M.substring(1)), U;
  }
  e.asClassNameArray = r;
  function n(p) {
    if (!p) return n(Ae.error);
    const y = t.exec(p.id);
    if (!y) return n(Ae.error);
    const [, O, M] = y;
    let U = `codicon codicon-${O}`;
    return M && (U += ` codicon-modifier-${M.substring(1)}`), U;
  }
  e.asClassName = n;
  function s(p) {
    if (!p) return s(Ae.error);
    const y = t.exec(p.id);
    if (!y) return s(Ae.error);
    const [, O, M] = y;
    let U = `.codicon.codicon-${O}`;
    return M && (U += `.codicon-modifier-${M.substring(1)}`), U;
  }
  e.asCSSSelector = s;
  function o(p) {
    return p && typeof p == "object" && typeof p.id == "string" && (typeof p.color > "u" || w1.isThemeColor(p.color));
  }
  e.isThemeIcon = o;
  const a = new RegExp(`^\\$\\((${e.iconNameExpression}(?:${e.iconModifierExpression})?)\\)$`);
  function l(p) {
    const y = a.exec(p);
    if (!y) return;
    const [, O] = y;
    return {
      id: O
    };
  }
  e.fromString = l;
  function c(p) {
    return {
      id: p
    };
  }
  e.fromId = c;
  function d(p, y) {
    let O = p.id;
    const M = O.lastIndexOf("~");
    return M !== -1 && (O = O.substring(0, M)), y && (O = `${O}~${y}`), {
      id: O
    };
  }
  e.modify = d;
  function f(p) {
    const y = p.id.lastIndexOf("~");
    if (y !== -1) return p.id.substring(y + 1);
  }
  e.getModifier = f;
  function h(p, y) {
    return p.id === y.id && p.color?.id === y.color?.id;
  }
  e.isEqual = h;
})(Oe || (Oe = {}));
function hl(e) {
  let t = !1;
  const r = new Map(),
    n = new Map();
  if (fl(e, f => {
    if (e === f) return !0;
    const h = JSON.stringify(f);
    if (h.length < 30) return !0;
    const p = r.get(h);
    if (!p) {
      const y = {
        schemas: [f]
      };
      return r.set(h, y), n.set(f, y), !0;
    }
    return p.schemas.push(f), n.set(f, p), t = !0, !1;
  }), r.clear(), !t) return JSON.stringify(e);
  let o = "$defs";
  for (; e.hasOwnProperty(o);) o += "_";
  const a = [];
  function l(f) {
    return JSON.stringify(f, (h, p) => {
      if (p !== f) {
        const y = n.get(p);
        if (y && y.schemas.length > 1) return y.id || (y.id = `_${a.length}`, a.push(y.schemas[0])), {
          $ref: `#/${o}/${y.id}`
        };
      }
      return p;
    });
  }
  const c = l(e),
    d = [];
  for (let f = 0; f < a.length; f++) d.push(`"_${f}":${l(a[f])}`);
  return d.length ? `${c.substring(0, c.length - 1)},"${o}":{${d.join(",")}}}` : c;
}
function At(e) {
  return typeof e == "object" && e !== null;
}
function fl(e, t) {
  if (!e || typeof e != "object") return;
  const r = (...c) => {
      for (const d of c) At(d) && a.push(d);
    },
    n = (...c) => {
      for (const d of c) if (At(d)) for (const f in d) {
        const h = d[f];
        At(h) && a.push(h);
      }
    },
    s = (...c) => {
      for (const d of c) if (Array.isArray(d)) for (const f of d) At(f) && a.push(f);
    },
    o = c => {
      if (Array.isArray(c)) for (const d of c) At(d) && a.push(d);else At(c) && a.push(c);
    },
    a = [e];
  let l = a.pop();
  for (; l;) t(l) && (r(l.additionalItems, l.additionalProperties, l.not, l.contains, l.propertyNames, l.if, l.then, l.else, l.unevaluatedItems, l.unevaluatedProperties), n(l.definitions, l.$defs, l.properties, l.patternProperties, l.dependencies, l.dependentSchemas), s(l.anyOf, l.allOf, l.oneOf, l.prefixItems), o(l.items)), l = a.pop();
}
var pl = class {
    constructor() {
      this.data = new Map();
    }
    add(e, t) {
      Lr(Rt(e)), Lr(Bs(t)), Lr(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, t);
    }
    knows(e) {
      return this.data.has(e);
    }
    as(e) {
      return this.data.get(e) || null;
    }
    dispose() {
      this.data.forEach(e => {
        Hs(e.dispose) && e.dispose();
      }), this.data.clear();
    }
  },
  C1 = new pl(),
  ts = {
    JSONContribution: "base.contributions.json"
  };
function rs(e) {
  return e.length > 0 && e.charAt(e.length - 1) === "#" ? e.substring(0, e.length - 1) : e;
}
var ml = class extends Le {
    constructor() {
      super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new j()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new j()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
    }
    registerSchema(e, t, r) {
      const n = rs(e);
      this.schemasById[n] = t, this._onDidChangeSchema.fire(e), r && r.add(pe(() => {
        delete this.schemasById[n], this._onDidChangeSchema.fire(e);
      }));
    }
    registerSchemaAssociation(e, t) {
      const r = rs(e);
      return this.schemaAssociations[r] || (this.schemaAssociations[r] = []), this.schemaAssociations[r].includes(t) || (this.schemaAssociations[r].push(t), this._onDidChangeSchemaAssociations.fire()), pe(() => {
        const n = this.schemaAssociations[r];
        if (n) {
          const s = n.indexOf(t);
          s !== -1 && (n.splice(s, 1), n.length === 0 && delete this.schemaAssociations[r], this._onDidChangeSchemaAssociations.fire());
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
      return t ? hl(t) : void 0;
    }
    hasSchemaContent(e) {
      return !!this.schemasById[e];
    }
    getSchemaAssociations() {
      return this.schemaAssociations;
    }
  },
  gl = new ml();
C1.add(ts.JSONContribution, gl);
var vl = {
    IconContribution: "base.contributions.icons"
  },
  is;
(e => {
  function t(r, n) {
    let s = r.defaults;
    for (; Oe.isThemeIcon(s);) {
      const o = rt.getIcon(s.id);
      if (!o) return;
      s = o.defaults;
    }
    return s;
  }
  e.getDefinition = t;
})(is || (is = {}));
var ns;
(e => {
  function t(n) {
    return {
      weight: n.weight,
      style: n.style,
      src: n.src.map(s => ({
        format: s.format,
        location: s.location.toString()
      }))
    };
  }
  e.toJSONObject = t;
  function r(n) {
    const s = o => Rt(o) ? o : void 0;
    if (n && Array.isArray(n.src) && n.src.every(o => Rt(o.format) && Rt(o.location))) return {
      weight: s(n.weight),
      style: s(n.style),
      src: n.src.map(o => ({
        format: o.format,
        location: me.parse(o.location)
      }))
    };
  }
  e.fromJSONObject = r;
})(ns || (ns = {}));
var yl = /^([\w_-]+)$/,
  _l = pt(2541, null),
  bl = class extends Le {
    constructor() {
      super(), this._onDidChange = this._register(new j()), this.onDidChange = this._onDidChange.event, this.iconSchema = {
        definitions: {
          icons: {
            type: "object",
            properties: {
              fontId: {
                type: "string",
                description: pt(2542, null),
                pattern: yl.source,
                patternErrorMessage: _l
              },
              fontCharacter: {
                type: "string",
                description: pt(2543, null)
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
        pattern: `^${Oe.iconNameExpression}$`,
        enum: [],
        enumDescriptions: []
      }, this.iconsById = {}, this.iconFontsById = {};
    }
    registerIcon(e, t, r, n) {
      const s = this.iconsById[e];
      if (s) {
        if (r && !s.description) {
          s.description = r, this.iconSchema.properties[e].markdownDescription = `${r} $(${e})`;
          const l = this.iconReferenceSchema.enum.indexOf(e);
          l !== -1 && (this.iconReferenceSchema.enumDescriptions[l] = r), this._onDidChange.fire();
        }
        return s;
      }
      const o = {
        id: e,
        description: r,
        defaults: t,
        deprecationMessage: n
      };
      this.iconsById[e] = o;
      const a = {
        $ref: "#/definitions/icons"
      };
      return n && (a.deprecationMessage = n), r && (a.markdownDescription = `${r}: $(${e})`), this.iconSchema.properties[e] = a, this.iconReferenceSchema.enum.push(e), this.iconReferenceSchema.enumDescriptions.push(r || ""), this._onDidChange.fire(), {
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
      const r = this.iconFontsById[e];
      return r || (this.iconFontsById[e] = t, this._onDidChange.fire(), t);
    }
    deregisterIconFont(e) {
      delete this.iconFontsById[e];
    }
    getIconFont(e) {
      return this.iconFontsById[e];
    }
    toString() {
      const e = (s, o) => s.id.localeCompare(o.id),
        t = s => {
          for (; Oe.isThemeIcon(s.defaults);) s = this.iconsById[s.defaults.id];
          return `codicon codicon-${s ? s.id : ""}`;
        },
        r = [];
      r.push("| preview     | identifier                        | default codicon ID                | description"), r.push("| ----------- | --------------------------------- | --------------------------------- | --------------------------------- |");
      const n = Object.keys(this.iconsById).map(s => this.iconsById[s]);
      for (const s of n.filter(o => !!o.description).sort(e)) r.push(`|<i class="${t(s)}"></i>|${s.id}|${Oe.isThemeIcon(s.defaults) ? s.defaults.id : s.id}|${s.description || ""}|`);
      r.push("| preview     | identifier                        "), r.push("| ----------- | --------------------------------- |");
      for (const s of n.filter(o => !Oe.isThemeIcon(o.defaults)).sort(e)) r.push(`|<i class="${t(s)}"></i>|${s.id}|`);
      return r.join(`
`);
    }
  },
  rt = new bl();
C1.add(vl.IconContribution, rt);
function A1(e, t, r, n) {
  return rt.registerIcon(e, t, r, n);
}
function ss() {
  return rt;
}
function wl() {
  const e = cl();
  for (const t in e) {
    const r = "\\" + e[t].toString(16);
    rt.registerIcon(t, {
      fontCharacter: r
    });
  }
}
wl();
var os = "vscode://schemas/icons",
  as = C1.as(ts.JSONContribution);
as.registerSchema(os, rt.getIconSchema());
var ls = new Qi(() => as.notifySchemaChanged(os), 200);
rt.onDidChange(() => {
  ls.isScheduled() || ls.schedule();
});
var J2 = A1("widget-close", Ae.close, pt(2544, null)),
  ec = A1("goto-previous-location", Ae.arrowUp, pt(2545, null)),
  tc = A1("goto-next-location", Ae.arrowDown, pt(2546, null)),
  rc = Oe.modify(Ae.sync, "spin"),
  ic = Oe.modify(Ae.loading, "spin");
function Cl(e) {
  const t = new ce(),
    r = t.add(new j()),
    n = ss();
  return t.add(n.onDidChange(() => r.fire())), e && t.add(e.onDidProductIconThemeChange(() => r.fire())), {
    dispose: () => t.dispose(),
    onDidChange: r.event,
    getCSS() {
      const s = e ? e.getProductIconTheme() : new Al(),
        o = {},
        a = new _1(),
        l = new _1();
      for (const c of n.getIcons()) {
        const d = s.getIcon(c);
        if (!d) continue;
        const f = d.font,
          h = ne`--vscode-icon-${yr(c.id)}-font-family`,
          p = ne`--vscode-icon-${yr(c.id)}-content`;
        f ? (o[f.id] = f.definition, l.push(ne`${h}: ${He(f.id)};`, ne`${p}: ${He(d.fontCharacter)};`), a.push(ne`.codicon-${yr(c.id)}:before { content: ${He(d.fontCharacter)}; font-family: ${He(f.id)}; }`)) : (l.push(ne`${p}: ${He(d.fontCharacter)}; ${h}: 'codicon';`), a.push(ne`.codicon-${yr(c.id)}:before { content: ${He(d.fontCharacter)}; }`));
      }
      for (const c in o) {
        const d = o[c],
          f = d.weight ? ne`font-weight: ${es(d.weight)};` : ne``,
          h = d.style ? ne`font-style: ${es(d.style)};` : ne``,
          p = new _1();
        for (const y of d.src) p.push(ne`${ll(y.location)} format(${He(y.format)})`);
        a.push(ne`@font-face { src: ${p.join(", ")}; font-family: ${He(c)};${f}${h} font-display: block; }`);
      }
      return a.push(ne`:root { ${l.join(" ")} }`), a.join(`
`);
    }
  };
}
var Al = class {
  getIcon(e) {
    const t = ss();
    let r = e.defaults;
    for (; Oe.isThemeIcon(r);) {
      const n = t.getIcon(r.id);
      if (!n) return;
      r = n.defaults;
    }
    return r;
  }
};
function El(e = 0) {
  return Math.pow(1.2, e);
}
var Sl = 8,
  Tl = -8;
function E1(e, t) {
  e = Math.min(Math.max(e, Tl), Sl);
  const r = [];
  t === 1 ? r.push(y1()) : t === 2 ? r.push(...Array.from(v1()).map(({
    window: n
  }) => n)) : r.push(t);
  for (const n of r) Ol(n)?.webFrame?.setZoomLevel(e), ho(El(e), n), uo(e, n);
}
function Ol(e) {
  if (e === D) return {
    ipcRenderer: Kt,
    webFrame: al
  };
  {
    const t = e;
    if (t?.vscode?.ipcRenderer && t?.vscode?.webFrame) return t.vscode;
  }
}
function kl(e) {
  E1(Ci(typeof e == "number" ? y1() : e) + 1, e);
}
function Il(e) {
  E1(Ci(typeof e == "number" ? y1() : e) - 1, e);
}
var Dl = class {
  constructor(e, t) {
    this.data = t, this.expandedExtensions = new Set(), this.isRendering = !1, this.eventListenersAttached = !1, this.persistedExtensions = new Map(), this.persistedHosts = new Map(), this.handleClick = r => {
      const n = r.target.closest(".process-toggle");
      if (!n) return;
      if (this.isRendering) {
        console.warn("Click blocked - rendering in progress");
        return;
      }
      const s = n.getAttribute("data-extension");
      if (!s) return;
      const o = D.document.getElementById("extension-list");
      if (!o) return;
      const a = o.querySelector(`#processes-${s}`);
      a && (this.expandedExtensions.has(s) ? (this.expandedExtensions.delete(s), a.style.display = "none", n.textContent = "\u25B6") : (this.expandedExtensions.add(s), a.style.display = "block", n.textContent = "\u25BC"));
    }, this.applyStyles(t.styles), this.setEventHandlers(t), Kt.on("vscode:listAllExtensionsResponse", async (r, n) => {
      if (this.isRendering) {
        console.warn("Skipping render - already in progress");
        return;
      }
      this.isRendering = !0;
      try {
        this.remoteServerDebugPort = n.remoteServerDebugPort;
        const s = this.renderExtensionTable(n.hosts),
          o = new Promise((a, l) => setTimeout(() => l(new Error("Render timeout after 5 seconds")), 5e3));
        await Promise.race([s, o]);
      } catch (s) {
        console.error("Render failed:", s);
      } finally {
        this.isRendering = !1;
      }
    }), this.startPolling();
  }
  async renderExtensionTable(e) {
    const t = D.document.getElementById("extension-list");
    if (t) {
      await new Promise(r => D.requestAnimationFrame(r));
      try {
        const r = this.mergeWithPersistedState(e),
          n = D.document.body.scrollTop,
          s = D.document.documentElement.scrollTop,
          o = t.scrollTop,
          a = t.querySelector(".extension-table"),
          l = a ? a.scrollTop : 0,
          c = await this.buildTableHTML(r);
        t.innerHTML = c, await new Promise(f => D.requestAnimationFrame(f));
        const d = t.querySelector(".extension-table");
        d && l > 0 ? d.scrollTop = l : o > 0 ? t.scrollTop = o : n > 0 ? D.document.body.scrollTop = n : s > 0 && (D.document.documentElement.scrollTop = s), this.attachEventListeners(t);
      } catch (r) {
        console.error("Error during render:", r);
      }
    }
  }
  mergeWithPersistedState(e) {
    for (const r of this.persistedExtensions.values()) r.isActive = !1;
    for (const r of this.persistedHosts.values()) r.isActive = !1;
    for (const r of e) {
      const n = this.persistedHosts.get(r.id);
      n ? (n.isRemote = r.isRemote, n.hostSysMem = r.hostSysMem, n.isActive = !0) : this.persistedHosts.set(r.id, {
        id: r.id,
        isRemote: r.isRemote,
        hostSysMem: r.hostSysMem,
        isActive: !0
      });
      for (const s of r.extensions) {
        const o = this.persistedExtensions.get(s.staticInfo.id);
        o ? (o.metrics = s.metrics || {
          pctExtHost: 0,
          maxBlockingTime: 0,
          pctCPU: 0,
          memKB: 0
        }, o.processes = s.processes || [], o.isActive = !0, o.hostId = r.id) : this.persistedExtensions.set(s.staticInfo.id, {
          staticInfo: {
            id: s.staticInfo.id,
            name: s.staticInfo.name,
            isBuiltin: s.staticInfo.isBuiltin,
            isUnderDevelopment: s.staticInfo.isUnderDevelopment,
            extensionLocation: s.staticInfo.extensionLocation,
            publisher: s.staticInfo.publisher,
            version: s.staticInfo.version,
            description: s.staticInfo.description,
            main: s.staticInfo.main,
            browser: s.staticInfo.browser
          },
          metrics: s.metrics || {
            pctExtHost: 0,
            maxBlockingTime: 0,
            pctCPU: 0,
            memKB: 0
          },
          processes: s.processes || [],
          hostId: r.id,
          isActive: !0
        });
      }
    }
    for (const r of this.persistedExtensions.values()) r.isActive || (r.metrics = {
      pctExtHost: 0,
      maxBlockingTime: 0,
      pctCPU: 0,
      memKB: 0
    }, r.processes = []);
    const t = [];
    for (const r of this.persistedHosts.values()) {
      const n = [];
      for (const s of this.persistedExtensions.values()) if (s.hostId === r.id) {
        const o = {
          staticInfo: s.staticInfo,
          metrics: s.metrics
        };
        s.processes && s.processes.length > 0 && (o.processes = s.processes), n.push(o);
      }
      n.sort((s, o) => s.staticInfo.isBuiltin !== o.staticInfo.isBuiltin ? s.staticInfo.isBuiltin ? 1 : -1 : s.staticInfo.id.localeCompare(o.staticInfo.id)), t.push({
        id: r.id,
        isRemote: r.isRemote,
        hostSysMem: r.hostSysMem,
        extensions: n
      });
    }
    return t.sort((r, n) => r.id.localeCompare(n.id)), t;
  }
  async buildTableHTML(e) {
    const t = this.buildRemoteServerInfo(),
      r = this.buildTableHeader(),
      n = [];
    for (let s = 0; s < e.length; s++) n.push(this.buildExtensionHostSection(e[s])), s % 5 === 0 && s > 0 && (await new Promise(o => setTimeout(o, 0)));
    return `
			${t}
			<div class="extension-table">
				${r}
				${n.join("")}
			</div>
		`;
  }
  buildRemoteServerInfo() {
    return this.remoteServerDebugPort ? `
			<div class="remote-server-info">
				Connected to remote Cursor server: <code class="server-address">${`localhost:${this.remoteServerDebugPort}`}</code>
			</div>
		` : "";
  }
  buildTableHeader() {
    return `
			<div class="table-header">
				<div class="col-name"></div>
				<div class="col-ext-host">% Ext Host</div>
				<div class="col-blocking">Max Blocking</div>
				<div class="col-cpu">
					<div class="col-cpu-sub">% CPU (self)</div>
					<div class="col-cpu-sub">% CPU (total)</div>
				</div>
				<div class="col-memory">
					<div class="col-memory-sub">Memory (self)</div>
					<div class="col-memory-sub">Memory (total)</div>
				</div>
			</div>
		`;
  }
  buildExtensionHostSection(e) {
    const t = e.extensions.filter(s => !s.staticInfo.isBuiltin),
      r = e.extensions.filter(s => s.staticInfo.isBuiltin),
      n = e.isRemote ? "remote-host" : "local-host";
    return `
			<div class="extension-host-section" data-host-id="${e.id}">
				<div class="host-header ${n}">
					<div class="col-name">Extension Host <span class="host-id">${e.id}</span></div>
					<div class="col-ext-host"></div>
					<div class="col-blocking"></div>
					<div class="col-cpu host-single-value"></div>
					<div class="col-memory host-single-value">${e.hostSysMem ? this.formatMemory(e.hostSysMem) : ""}</div>
				</div>
				${this.buildExtensionGroup(t, "User Extensions", t.length > 0)}
				${this.buildExtensionGroup(r, "Built-in Extensions", r.length > 0)}
			</div>
		`;
  }
  buildExtensionGroup(e, t, r) {
    return !r || e.length === 0 ? "" : `
			<div class="extension-group">
				<div class="group-header">
					<div class="col-name">${t}</div>
					<div class="col-ext-host"></div>
					<div class="col-blocking"></div>
					<div class="col-cpu"></div>
					<div class="col-memory"></div>
				</div>
				${e.map(n => this.buildExtensionRow(n)).join("")}
			</div>
		`;
  }
  buildExtensionRow(e) {
    const t = e.processes || [],
      r = t.length > 0,
      n = e.staticInfo.id.replace(/[^a-zA-Z0-9]/g, "-"),
      s = this.expandedExtensions.has(n),
      o = t.reduce((q, he) => q + (he.pctCPU ?? 0), 0),
      a = t.reduce((q, he) => q + (he.memRssKB ?? 0), 0),
      l = e.metrics?.pctCPU ?? 0,
      c = e.metrics?.memKB ?? 0,
      d = l + o,
      f = c + a,
      h = (e.metrics?.pctExtHost ?? 0) === 0 && (e.metrics?.maxBlockingTime ?? 0) === 0 && l === 0 && c === 0 && t.length === 0;
    let p = "";
    t.length === 1 ? p = " (1 process)" : t.length > 1 && (p = ` (${t.length} processes)`);
    const y = e.metrics?.pctExtHost ?? 0,
      O = y >= 50 && e.staticInfo.id !== "<ext-host-runtime>",
      M = O ? "col-ext-host high-usage" : "col-ext-host",
      U = O ? '<span class="codicon codicon-warning usage-warning-icon"></span>' : "",
      se = e.staticInfo.id === "<ext-host-runtime>",
      ue = Math.floor((e.metrics?.maxBlockingTime ?? 0) / 1e3),
      V = !se && ue >= 150,
      W = V ? "col-blocking high-usage" : "col-blocking",
      k = se ? "" : `${V ? '<span class="codicon codicon-warning usage-warning-icon"></span>' : ""}${this.formatTime(e.metrics?.maxBlockingTime ?? 0)}`,
      N = this.escapeHtml(e.staticInfo.id);
    return `
			<div class="extension-row ${h ? "inactive" : ""}" data-extension-id="${n}">
				<div class="extension-main">
					<div class="col-name">
						${r ? `<span class="process-toggle" data-extension="${n}">${s ? "\u25BC" : "\u25B6"}</span>` : '<span class="no-toggle"></span>'}
						${N}<span class="process-count">${p}</span>
					</div>
					<div class="${M}">${U}${y}%</div>
					<div class="${W}">${k}</div>
					<div class="col-cpu">
						<div class="col-cpu-value self">${l.toFixed(1)}%</div>
						<div class="col-cpu-value total">${d.toFixed(1)}%</div>
					</div>
					<div class="col-memory">
						<div class="col-memory-value self">${this.formatMemory(c)}</div>
						<div class="col-memory-value total">${this.formatMemory(f)}</div>
					</div>
				</div>
				${r ? this.buildProcessSection(t, n) : ""}
			</div>
		`;
  }
  buildProcessSection(e, t) {
    const r = this.expandedExtensions.has(t);
    return `
			<div class="process-section" id="processes-${t}" style="display: ${r ? "block" : "none"};">
				${e.map(n => this.buildProcessRow(n)).join("")}
			</div>
		`;
  }
  buildProcessRow(e) {
    const t = e.command || "Unknown Process",
      r = e.pctCPU?.toFixed(1) ?? "0.0",
      n = this.formatMemory(e.memRssKB ?? 0);
    return `
			<div class="process-row">
				<div class="col-name">
					<span class="process-indent">\u2514\u2500</span> ${t}
				</div>
				<div class="col-ext-host"></div>
				<div class="col-blocking"></div>
				<div class="col-cpu process-single-value">${r}%</div>
				<div class="col-memory process-single-value">${n}</div>
			</div>
		`;
  }
  attachEventListeners(e) {
    this.eventListenersAttached || (e.addEventListener("click", this.handleClick.bind(this)), this.eventListenersAttached = !0);
  }
  setEventHandlers(e) {
    D.document.onkeydown = t => {
      const r = e.platform === "darwin" ? t.metaKey : t.ctrlKey;
      r && t.keyCode === 87 && (t.stopPropagation(), t.preventDefault(), this.cleanUp(), Kt.send("vscode:closeExtensionMonitor")), r && t.keyCode === 187 && kl(D), r && t.keyCode === 189 && Il(D);
    }, D.addEventListener("beforeunload", () => {
      this.cleanUp();
    });
  }
  cleanUp() {
    this.stopPolling(), this.removeEventListeners(), this.clearPersistedState();
  }
  clearPersistedState() {
    this.persistedExtensions.clear(), this.persistedHosts.clear();
  }
  removeEventListeners() {
    if (this.eventListenersAttached) {
      const e = D.document.getElementById("extension-list");
      e && e.removeEventListener("click", this.handleClick), this.eventListenersAttached = !1;
    }
  }
  applyStyles(e) {
    const t = D.document.documentElement;
    t.style.setProperty("--extension-monitor-color", e.color || "#cccccc"), t.style.setProperty("--extension-monitor-hover-bg", e.listHoverBackground || "rgba(255,255,255,0.05)"), e.color && (D.document.body.style.color = e.color);
  }
  startPolling() {
    Kt.send("vscode:listAllExtensions"), this.pollingInterval = D.setInterval(() => {
      Kt.send("vscode:listAllExtensions");
    }, 1600);
  }
  stopPolling() {
    this.pollingInterval && (D.clearInterval(this.pollingInterval), this.pollingInterval = void 0);
  }
  escapeHtml(e) {
    const t = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return e.replace(/[&<>"']/g, function (r) {
      return t[r];
    });
  }
  formatMemory(e) {
    return e === 0 ? "0 KB" : e < 1e3 ? `${e.toFixed(1)} KB` : e < 1e6 ? `${(e / 1024).toFixed(1)} MB` : `${(e / (1024 * 1024)).toFixed(1)} GB`;
  }
  formatTime(e) {
    const t = Math.floor(e / 1e3);
    return t === 0 ? "0 ms" : t < 1e3 ? `${t} ms` : `${(t / 1e3).toFixed(2)} s`;
  }
};
function Rl() {
  const e = nl();
  e.id = "codiconStyles";
  const t = Cl(void 0);
  function r() {
    e.textContent = t.getCSS();
  }
  const n = new Qi(r, 0);
  t.onDidChange(() => n.schedule()), n.schedule();
}
function Ll(e) {
  const t = e.data.platform === "win32" ? "windows" : e.data.platform === "linux" ? "linux" : "mac";
  D.document.body.classList.add(t), Rl(), E1(e.data.zoomLevel, D), new Dl(e.windowId, e.data);
}
export { Ll as startup };