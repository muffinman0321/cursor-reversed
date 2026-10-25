(t => {
  function e(i) {
    const r = K0E(i).controllerId;
    return {
      extId: pzi.fromExtHostTestItem(i, r).toString(),
      label: i.label,
      uri: st.revive(i.uri),
      busy: i.busy,
      tags: i.tags.map(s => hUn.namespace(r, s.id)),
      range: zt.lift(jb.from(i.range)),
      description: i.description || null,
      sortText: i.sortText || null,
      error: i.error && tue.fromStrict(i.error) || null
    };
  }
  t.from = e;
  function n(i) {
    return {
      parent: void 0,
      error: void 0,
      id: pzi.fromString(i.extId).localId,
      label: i.label,
      uri: st.revive(i.uri),
      tags: (i.tags || []).map(r => {
        const {
          tagId: s
        } = hUn.denamespace(r);
        return new Pzs(s);
      }),
      children: {
        add: () => {},
        delete: () => {},
        forEach: () => {},
        *[Symbol.iterator]() {},
        get: () => {},
        replace: () => {},
        size: 0
      },
      range: jb.to(i.range || void 0),
      canResolveChildren: !1,
      busy: i.busy,
      description: i.description || void 0,
      sortText: i.sortText || void 0
    };
  }
  t.toPlain = n;
})(L7c || (L7c = {})), (t => {
  function e(i) {
    return {
      id: i.id
    };
  }
  t.from = e;
  function n(i) {
    return new Pzs(i.id);
  }
  t.to = n;
})(hUn || (hUn = {}));
var Jgb;
(t => {
  const e = (i, r) => {
    const s = i.value;
    if (!s) return;
    const o = {
      ...L7c.toPlain(s.item),
      parent: r,
      taskStates: s.tasks.map(a => ({
        state: a.state,
        duration: a.duration,
        messages: a.messages.filter(l => l.type === 0).map(D7c.to)
      })),
      children: []
    };
    if (i.children) for (const a of i.children.values()) {
      const l = e(a, o);
      l && o.children.push(l);
    }
    return o;
  };
  function n(i) {
    const r = new H0E();
    for (const a of i.items) r.insert(pzi.fromString(a.item.extId).path, a);
    const s = [r.nodes],
      o = [];
    for (; s.length;) for (const a of s.pop()) a.value ? o.push(a) : a.children && s.push(a.children.values());
    return {
      completedAt: i.completedAt,
      results: o.map(a => e(a)).filter(Ym)
    };
  }
  t.to = n;
})(Jgb || (Jgb = {}));
var evb;
(t => {
  function e(a) {
    return {
      covered: a.covered,
      total: a.total
    };
  }
  function n(a) {
    return "line" in a ? lUn.from(a) : jb.from(a);
  }
  function i(a) {
    if (a) return "endLineNumber" in a ? jb.to(a) : lUn.to(a);
  }
  function r(a) {
    if (a.type === 1) {
      const l = [];
      if (a.branches) for (const c of a.branches) l.push({
        executed: c.count,
        location: i(c.location),
        label: c.label
      });
      return new ISE(a.count, i(a.location), a.branches?.map(c => new xSE(c.count, i(c.location), c.label)));
    } else return new ASE(a.name, a.count, i(a.location));
  }
  t.to = r;
  function s(a) {
    if (typeof a.executed == "number" && a.executed < 0) throw new Error(`Invalid coverage count ${a.executed}`);
    return "branches" in a ? {
      count: a.executed,
      location: n(a.location),
      type: 1,
      branches: a.branches.length ? a.branches.map(l => ({
        count: l.executed,
        location: l.location && n(l.location),
        label: l.label
      })) : void 0
    } : {
      type: 0,
      name: a.name,
      count: a.executed,
      location: n(a.location)
    };
  }
  t.fromDetails = s;
  function o(a, l, c) {
    return Mzs(c.statementCoverage), Mzs(c.branchCoverage), Mzs(c.declarationCoverage), {
      id: l,
      uri: c.uri,
      statement: e(c.statementCoverage),
      branch: c.branchCoverage && e(c.branchCoverage),
      declaration: c.declarationCoverage && e(c.declarationCoverage),
      testIds: c instanceof ESE && c.includesTests.length ? c.includesTests.map(u => pzi.fromExtHostTestItem(u, a).toString()) : void 0
    };
  }
  t.fromFile = o;
})(evb || (evb = {}));
var tvb;
(t => {
  function e(n) {
    switch (n) {
      case A_n.Invoke:
        return eBc.Invoke;
      case A_n.Auto:
        return eBc.Automatic;
    }
  }
  t.to = e;
})(tvb || (tvb = {}));
var nvb;
(t => {
  function e(i) {
    const r = new RSE(rQe.to(i.kind), i.name, i.detail || "", st.revive(i.uri), jb.to(i.range), jb.to(i.selectionRange));
    return r._sessionId = i._sessionId, r._itemId = i._itemId, r;
  }
  t.to = e;
  function n(i, r, s) {
    if (r = r ?? i._sessionId, s = s ?? i._itemId, r === void 0 || s === void 0) throw new Error("invalid item");
    return {
      _sessionId: r,
      _itemId: s,
      kind: rQe.from(i.kind),
      name: i.name,
      detail: i.detail ?? "",
      uri: i.uri,
      range: jb.from(i.range),
      selectionRange: jb.from(i.selectionRange),
      tags: i.tags?.map(h3t.from)
    };
  }
  t.from = n;
})(nvb || (nvb = {}));
var ivb;
(t => {
  function e(n) {
    if (n) return {
      value: n.value,
      tooltip: n.tooltip
    };
  }
  t.from = e;
})(ivb || (ivb = {}));
var gzi;
(t => {
  function e(s, o, a) {
    const l = o.fileData;
    return l ? new bSE(new ySE(l.name, st.revive(l.uri), l.id, aZ(() => a(l.id)))) : s === Zk.uriList && o.uriListData ? new fBc(r(o.uriListData)) : new fBc(o.asString);
  }
  t.to = e;
  async function n(s, o, a = xi()) {
    const l = await o.asString();
    if (s === Zk.uriList) return {
      id: a,
      asString: l,
      fileData: void 0,
      uriListData: i(l)
    };
    const c = o.asFile();
    return {
      id: a,
      asString: l,
      fileData: c ? {
        name: c.name,
        uri: c.uri,
        id: c._itemId ?? c.id
      } : void 0
    };
  }
  t.from = n;
  function i(s) {
    return IHe.split(s).map(o => {
      if (o.startsWith("#")) return o;
      try {
        return st.parse(o);
      } catch {}
      return o;
    });
  }
  function r(s) {
    return IHe.create(s.map(o => typeof o == "string" ? o : st.revive(o)));
  }
})(gzi || (gzi = {}));
var pUn;
(t => {
  function e(r, s) {
    const o = r.items.map(([a, l]) => [a, gzi.to(a, l, s)]);
    return new gBc(o);
  }
  t.toDataTransfer = e;
  async function n(r) {
    return {
      items: await Promise.all(Array.from(r, async ([o, a]) => [o, await gzi.from(o, a)]))
    };
  }
  t.from = n;
  async function i(r) {
    return {
      items: await Promise.all(Array.from(r, async ([o, a]) => [o, await gzi.from(o, a, a.id)]))
    };
  }
  t.fromList = i;
})(pUn || (pUn = {}));
var rvb;
(t => {
  function e(n) {
    return n.newCellMetadata ? {
      editType: 3,
      index: n.range.start,
      metadata: n.newCellMetadata
    } : n.newNotebookMetadata ? {
      editType: 5,
      metadata: n.newNotebookMetadata
    } : {
      editType: 1,
      index: n.range.start,
      count: n.range.end - n.range.start,
      cells: n.newCells.map(dUn.from)
    };
  }
  t.from = e;
})(rvb || (rvb = {}));
var svb;
(t => {
  function e(n, i, r) {
    return "terminalCommand" in n ? {
      terminalCommand: n.terminalCommand,
      shouldExecute: n.shouldExecute
    } : "uri" in n ? {
      uri: n.uri
    } : i.toInternal(n, r);
  }
  t.from = e;
})(svb || (svb = {}));
var PVs;
(t => {
  function e(n) {
    return {
      ...n,
      documentation: tue.fromStrict(n.documentation)
    };
  }
  t.from = e;
})(PVs || (PVs = {}));
var ovb;
(t => {
  function e(n) {
    return Array.isArray(n) ? {
      items: n.map(i => PVs.from(i))
    } : {
      items: n.items.map(i => PVs.from(i)),
      resourceRequestConfig: n.resourceRequestConfig ? O7c.from(n.resourceRequestConfig) : void 0
    };
  }
  t.from = e;
})(ovb || (ovb = {}));
var O7c;
(t => {
  function e(n) {
    return {
      ...n,
      pathSeparator: La ? "\\" : "/",
      cwd: n.cwd ? st.revive(n.cwd) : void 0
    };
  }
  t.from = e;
})(O7c || (O7c = {}));
var avb;
(t => {
  function e(n) {
    return {
      kind: F7c.to(n.kind),
      acceptedLength: n.acceptedLength
    };
  }
  t.to = e;
})(avb || (avb = {}));
var F7c;
(t => {
  function e(n) {
    switch (n) {
      case gli.Word:
        return Wqi.Word;
      case gli.Line:
        return Wqi.Line;
      case gli.Suggest:
        return Wqi.Suggest;
      default:
        return Wqi.Unknown;
    }
  }
  t.to = e;
})(F7c || (F7c = {}));
var lvb;
(t => {
  function e(n, i) {
    return {
      id: i,
      label: n.label,
      description: n.description,
      canEdit: n.canEdit,
      collapsibleState: n.collapsibleState || 0,
      contextValue: n.contextValue
    };
  }
  t.from = e;
})(lvb || (lvb = {}));
var cvb;
(t => {
  function e(n) {
    return {
      name: n.id,
      description: n.modelDescription,
      inputSchema: n.inputSchema,
      tags: n.tags ?? []
    };
  }
  t.to = e;
})(cvb || (cvb = {}));
var uvb;
(t => {
  function e(i) {
    return new PSE(i.content.map(r => r.kind === "text" ? new Xmb(r.value) : new Qmb(r.value)));
  }
  t.to = e;
  function n(i, r) {
    return i.toolResultMessage && BYk(r, "chatParticipantPrivate"), {
      content: i.content.map(s => {
        if (s instanceof Xmb) return {
          kind: "text",
          value: s.value
        };
        if (s instanceof Qmb) return {
          kind: "promptTsx",
          value: s.value
        };
        throw new Error("Unknown LanguageModelToolResult part type");
      }),
      toolResultMessage: tue.fromStrict(i.toolResultMessage),
      toolResultDetails: i.toolResultDetails?.map(s => st.isUri(s) ? s : T7c.from(s))
    };
  }
  t.from = n;
})(uvb || (uvb = {}));
var dvb;
(t => {
  function e(n) {
    return n;
  }
  t.fromThemeIcon = e;
})(dvb || (dvb = {})), E(), ho(), za();
var B7c = class {
  constructor() {
    this.requestIdPool = 0, this.dataTransferFiles = new Map();
  }
  add(t) {
    const e = this.requestIdPool++;
    return this.dataTransferFiles.set(e, xm(Array.from(t, ([, n]) => n.asFile()))), {
      id: e,
      dispose: () => {
        this.dataTransferFiles.delete(e);
      }
    };
  }
  async resolveFileData(t, e) {
    const n = this.dataTransferFiles.get(t);
    if (!n) throw new Error("No data transfer found");
    const i = n.find(r => r.id === e);
    if (!i) throw new Error("No matching file found in data transfer");
    return Ar.wrap(await i.data());
  }
  dispose() {
    this.dataTransferFiles.clear();
  }
};
E(), fo(), E(), qt(), Ve(), Jw();
function hvb(t) {
  return typeof t == "string" ? !1 : Array.isArray(t) ? t.every(hvb) : !!t.exclusive;
}
var pvb = class {
    constructor(t, e, n, i, r) {
      this.uri = t, this.languageId = e, this.notebookUri = n, this.notebookType = i, this.recursive = r;
    }
    equals(t) {
      return this.notebookType === t.notebookType && this.languageId === t.languageId && this.uri.toString() === t.uri.toString() && this.notebookUri?.toString() === t.notebookUri?.toString() && this.recursive === t.recursive;
    }
  },
  HR = class pmy {
    constructor(e) {
      this._notebookInfoResolver = e, this._clock = 0, this._entries = [], this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
    }
    register(e, n) {
      let i = {
        selector: e,
        provider: n,
        _score: -1,
        _time: this._clock++
      };
      return this._entries.push(i), this._lastCandidate = void 0, this._onDidChange.fire(this._entries.length), On(() => {
        if (i) {
          const r = this._entries.indexOf(i);
          r >= 0 && (this._entries.splice(r, 1), this._lastCandidate = void 0, this._onDidChange.fire(this._entries.length), i = void 0);
        }
      });
    }
    has(e) {
      return this.all(e).length > 0;
    }
    all(e) {
      if (!e) return [];
      this._updateScores(e, !1);
      const n = [];
      for (const i of this._entries) i._score > 0 && n.push(i.provider);
      return n;
    }
    allNoModel() {
      return this._entries.map(e => e.provider);
    }
    ordered(e, n = !1) {
      const i = [];
      return this._orderedForEach(e, n, r => i.push(r.provider)), i;
    }
    orderedGroups(e) {
      const n = [];
      let i, r;
      return this._orderedForEach(e, !1, s => {
        i && r === s._score ? i.push(s.provider) : (r = s._score, i = [s.provider], n.push(i));
      }), n;
    }
    _orderedForEach(e, n, i) {
      this._updateScores(e, n);
      for (const r of this._entries) r._score > 0 && i(r);
    }
    _updateScores(e, n) {
      const i = this._notebookInfoResolver?.(e.uri),
        r = i ? new pvb(e.uri, e.getLanguageId(), i.uri, i.type, n) : new pvb(e.uri, e.getLanguageId(), void 0, void 0, n);
      if (!this._lastCandidate?.equals(r)) {
        this._lastCandidate = r;
        for (const s of this._entries) if (s._score = nzs(s.selector, r.uri, r.languageId, cHe(e), r.notebookUri, r.notebookType), hvb(s.selector) && s._score > 0) if (n) s._score = 0;else {
          for (const o of this._entries) o._score = 0;
          s._score = 1e3;
          break;
        }
        this._entries.sort(pmy._compareByScoreAndTime);
      }
    }
    static _compareByScoreAndTime(e, n) {
      return e._score < n._score ? 1 : e._score > n._score ? -1 : vzi(e.selector) && !vzi(n.selector) ? 1 : !vzi(e.selector) && vzi(n.selector) ? -1 : e._time < n._time ? 1 : e._time > n._time ? -1 : 0;
    }
  };
function vzi(t) {
  return typeof t == "string" ? !1 : Array.isArray(t) ? t.some(vzi) : !!t.isBuiltin;
}
Sn(), qc(), ho(), bi(), Ve(), ds(), Eo(), Ep(), Pm();
var _zi = new HR(),
  U7c = class s_u {
    constructor(e, n, i, r) {
      this.id = e, this.provider = n, this.roots = i, this.ref = r, this.root = i[0];
    }
    static async create(e, n, i) {
      const [r] = _zi.ordered(e);
      if (!r) return;
      const s = await r.prepareCallHierarchy(e, n, i);
      if (s) return new s_u(s.roots.reduce((o, a) => o + a._sessionId, ""), r, s.roots, new $br(s));
    }
    dispose() {
      this.ref.release();
    }
    fork(e) {
      const n = this;
      return new class extends s_u {
        constructor() {
          super(n.id, n.provider, [e], n.ref.acquire());
        }
      }();
    }
    async resolveIncomingCalls(e, n) {
      try {
        const i = await this.provider.provideIncomingCalls(e, n);
        if (TC(i)) return i;
      } catch (i) {
        aP(i);
      }
      return [];
    }
    async resolveOutgoingCalls(e, n) {
      try {
        const i = await this.provider.provideOutgoingCalls(e, n);
        if (TC(i)) return i;
      } catch (i) {
        aP(i);
      }
      return [];
    }
  },
  bzi = new Map();
us.registerCommand("_executePrepareCallHierarchy", async (t, ...e) => {
  const [n, i] = e;
  Gv(st.isUri(n)), Gv(rr.isIPosition(i));
  let s = t.get(ld).getModel(n),
    o;
  if (!s) {
    const l = await t.get(zh).createModelReference(n);
    s = l.object.textEditorModel, o = l;
  }
  try {
    const a = await U7c.create(s, i, Qs.None);
    return a ? (bzi.set(a.id, a), bzi.forEach((l, c, u) => {
      u.size > 10 && (l.dispose(), bzi.delete(c));
    }), [a.root]) : [];
  } finally {
    o?.dispose();
  }
});
function mvb(t) {
  return !0;
}
us.registerCommand("_executeProvideIncomingCalls", async (t, ...e) => {
  const [n] = e;
  Gv(mvb(n));
  const i = bzi.get(n._sessionId);
  return i ? i.resolveIncomingCalls(n, Qs.None) : [];
}), us.registerCommand("_executeProvideOutgoingCalls", async (t, ...e) => {
  const [n] = e;
  Gv(mvb(n));
  const i = bzi.get(n._sessionId);
  return i ? i.resolveOutgoingCalls(n, Qs.None) : [];
}), lAi(), E(), Js(), fo(), Sn(), qc(), ho(), bi(), Ve(), ds(), Eo(), Ep(), Pm();
var yzi = new HR(),
  j7c = class o_u {
    constructor(e, n, i, r) {
      this.id = e, this.provider = n, this.roots = i, this.ref = r, this.root = i[0];
    }
    static async create(e, n, i) {
      const [r] = yzi.ordered(e);
      if (!r) return;
      const s = await r.prepareTypeHierarchy(e, n, i);
      if (s) return new o_u(s.roots.reduce((o, a) => o + a._sessionId, ""), r, s.roots, new $br(s));
    }
    dispose() {
      this.ref.release();
    }
    fork(e) {
      const n = this;
      return new class extends o_u {
        constructor() {
          super(n.id, n.provider, [e], n.ref.acquire());
        }
      }();
    }
    async provideSupertypes(e, n) {
      try {
        const i = await this.provider.provideSupertypes(e, n);
        if (TC(i)) return i;
      } catch (i) {
        aP(i);
      }
      return [];
    }
    async provideSubtypes(e, n) {
      try {
        const i = await this.provider.provideSubtypes(e, n);
        if (TC(i)) return i;
      } catch (i) {
        aP(i);
      }
      return [];
    }
  },
  Szi = new Map();
us.registerCommand("_executePrepareTypeHierarchy", async (t, ...e) => {
  const [n, i] = e;
  Gv(st.isUri(n)), Gv(rr.isIPosition(i));
  let s = t.get(ld).getModel(n),
    o;
  if (!s) {
    const l = await t.get(zh).createModelReference(n);
    s = l.object.textEditorModel, o = l;
  }
  try {
    const a = await j7c.create(s, i, Qs.None);
    if (!a) return [];
    Szi.forEach((l, c, u) => {
      u.size > 10 && (l.dispose(), Szi.delete(c));
    });
    for (const l of a.roots) Szi.set(l._sessionId, a);
    return a.roots;
  } finally {
    o?.dispose();
  }
});
function fvb(t) {
  const e = t;
  return typeof t == "object" && typeof e.name == "string" && typeof e.kind == "number" && st.isUri(e.uri) && zt.isIRange(e.range) && zt.isIRange(e.selectionRange);
}
us.registerCommand("_executeProvideSupertypes", async (t, ...e) => {
  const [n] = e;
  Gv(fvb(n));
  const i = Szi.get(n._sessionId);
  return i ? i.provideSupertypes(n, Qs.None) : [];
}), us.registerCommand("_executeProvideSubtypes", async (t, ...e) => {
  const [n] = e;
  Gv(fvb(n));
  const i = Szi.get(n._sessionId);
  return i ? i.provideSubtypes(n, Qs.None) : [];
}), rp();