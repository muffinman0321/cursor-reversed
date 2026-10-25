(e => {
  function t(i) {
    switch (i) {
      case iWe.Off:
        return 0;
      case iWe.Relative:
        return 2;
      case iWe.Interval:
        return 3;
      case iWe.On:
      default:
        return 1;
    }
  }
  e.from = t;
  function n(i) {
    switch (i) {
      case 0:
        return iWe.Off;
      case 2:
        return iWe.Relative;
      case 3:
        return iWe.Interval;
      case 1:
      default:
        return iWe.On;
    }
  }
  e.to = n;
})(yBp || (yBp = {}));
var s_r;
(e => {
  function t(i) {
    if (i === QHn.CRLF) return 1;
    if (i === QHn.LF) return 0;
  }
  e.from = t;
  function n(i) {
    if (i === 1) return QHn.CRLF;
    if (i === 0) return QHn.LF;
  }
  e.to = n;
})(s_r || (s_r = {}));
var SBp;
(e => {
  function t(n) {
    if (typeof n == "object") return n.viewId;
    switch (n) {
      case mvr.SourceControl:
        return 3;
      case mvr.Window:
        return 10;
      case mvr.Notification:
        return 15;
    }
    throw new Error("Unknown 'ProgressLocation'");
  }
  e.from = t;
})(SBp || (SBp = {}));
var kBp;
(e => {
  function t(i) {
    const r = {
      start: i.start + 1,
      end: i.end + 1
    };
    return i.kind && (r.kind = o_r.from(i.kind)), r;
  }
  e.from = t;
  function n(i) {
    const r = {
      start: i.start - 1,
      end: i.end - 1
    };
    return i.kind && (r.kind = o_r.to(i.kind)), r;
  }
  e.to = n;
})(kBp || (kBp = {}));
var o_r;
(e => {
  function t(i) {
    if (i) switch (i) {
      case JIt.Comment:
        return DY.Comment;
      case JIt.Imports:
        return DY.Imports;
      case JIt.Region:
        return DY.Region;
    }
  }
  e.from = t;
  function n(i) {
    if (i) switch (i.value) {
      case DY.Comment.value:
        return JIt.Comment;
      case DY.Imports.value:
        return JIt.Imports;
      case DY.Region.value:
        return JIt.Region;
    }
  }
  e.to = n;
})(o_r || (o_r = {}));
var wBp;
(e => {
  function t(n) {
    if (n) return {
      pinned: typeof n.preview == "boolean" ? !n.preview : void 0,
      inactive: n.background,
      preserveFocus: n.preserveFocus,
      selection: typeof n.selection == "object" ? Yf.from(n.selection) : void 0,
      override: typeof n.override == "boolean" ? yS.id : void 0
    };
  }
  e.from = t;
})(wBp || (wBp = {}));
var lOe;
(e => {
  function t(s) {
    return s instanceof iWn ? s.toJSON() : typeof s == "string" ? s : n(s) || i(s) ? new iWn(s.baseUri ?? s.base, s.pattern).toJSON() : s;
  }
  e.from = t;
  function n(s) {
    const o = s;
    return o ? Ae.isUri(o.baseUri) && typeof o.pattern == "string" : !1;
  }
  function i(s) {
    const o = s;
    return o ? typeof o.base == "string" && typeof o.pattern == "string" : !1;
  }
  function r(s) {
    return typeof s == "string" ? s : new iWn(Ae.revive(s.baseUri), s.pattern);
  }
  e.to = r;
})(lOe || (lOe = {}));
var CBp;
(e => {
  function t(n) {
    if (n) {
      if (Array.isArray(n)) return n.map(t);
      if (typeof n == "string") return n;
      {
        const i = n;
        return {
          language: i.language,
          scheme: i.scheme,
          pattern: lOe.from(i.pattern) ?? void 0,
          exclusive: i.exclusive,
          notebookType: i.notebookType
        };
      }
    } else return;
  }
  e.from = t;
})(CBp || (CBp = {}));
var TBp;
(e => {
  function t(i) {
    return {
      start: i.start,
      end: i.end
    };
  }
  e.from = t;
  function n(i) {
    return new sWn(i.start, i.end);
  }
  e.to = n;
})(TBp || (TBp = {}));
var a_r;
(e => {
  function t(i) {
    return {
      timing: typeof i.runStartTime == "number" && typeof i.runEndTime == "number" ? {
        startTime: i.runStartTime,
        endTime: i.runEndTime
      } : void 0,
      executionOrder: i.executionOrder,
      success: i.lastRunSuccess
    };
  }
  e.to = t;
  function n(i) {
    return {
      lastRunSuccess: i.success,
      runStartTime: i.timing?.startTime,
      runEndTime: i.timing?.endTime,
      executionOrder: i.executionOrder
    };
  }
  e.from = n;
})(a_r || (a_r = {}));
var EBp;
(e => {
  function t(n) {
    if (n === R1.Unconfirmed) return BXo.Pending;
    if (n === R1.Pending) return;
    if (n === R1.Executing) return BXo.Executing;
    throw new Error(`Unknown state: ${n}`);
  }
  e.to = t;
})(EBp || (EBp = {}));
var c_r;
(e => {
  function t(i) {
    switch (i) {
      case oWn.Markup:
        return eu.Markup;
      case oWn.Code:
      default:
        return eu.Code;
    }
  }
  e.from = t;
  function n(i) {
    switch (i) {
      case eu.Markup:
        return oWn.Markup;
      case eu.Code:
      default:
        return oWn.Code;
    }
  }
  e.to = n;
})(c_r || (c_r = {}));
var IBp;
(e => {
  function t(i) {
    const r = {
      metadata: i.metadata ?? Object.create(null),
      cells: []
    };
    for (const s of i.cells) NFp.validate(s), r.cells.push(hJt.from(s));
    return r;
  }
  e.from = t;
  function n(i) {
    const r = new JBb(i.cells.map(hJt.to));
    return Ofe(i.metadata) || (r.metadata = i.metadata), r;
  }
  e.to = n;
})(IBp || (IBp = {}));
var hJt;
(e => {
  function t(i) {
    return {
      cellKind: c_r.from(i.kind),
      language: i.languageId,
      mime: i.mime,
      source: i.value,
      metadata: i.metadata,
      internalMetadata: a_r.from(i.executionSummary ?? {}),
      outputs: i.outputs ? i.outputs.map(u_r.from) : []
    };
  }
  e.from = t;
  function n(i) {
    return new NFp(c_r.to(i.cellKind), i.source, i.language, i.mime, i.outputs ? i.outputs.map(u_r.to) : void 0, i.metadata, i.internalMetadata ? a_r.to(i.internalMetadata) : void 0);
  }
  e.to = n;
})(hJt || (hJt = {}));
var l_r;
(e => {
  function t(i) {
    return {
      mime: i.mime,
      valueBytes: Ai.wrap(i.data)
    };
  }
  e.from = t;
  function n(i) {
    return new e5b(i.valueBytes.buffer, i.mime);
  }
  e.to = n;
})(l_r || (l_r = {}));
var u_r;
(e => {
  function t(i) {
    return {
      outputId: i.id,
      items: i.items.map(l_r.from),
      metadata: i.metadata
    };
  }
  e.from = t;
  function n(i) {
    const r = i.items.map(l_r.to);
    return new t5b(r, i.outputId, i.metadata);
  }
  e.to = n;
})(u_r || (u_r = {}));
var xBp;
(e => {
  function t(r) {
    return i(r) ? {
      include: lOe.from(r.include) ?? void 0,
      exclude: lOe.from(r.exclude) ?? void 0
    } : lOe.from(r) ?? void 0;
  }
  e.from = t;
  function n(r) {
    return i(r) ? {
      include: lOe.to(r.include),
      exclude: lOe.to(r.exclude)
    } : lOe.to(r);
  }
  e.to = n;
  function i(r) {
    const s = r;
    return s ? !wf(s.include) && !wf(s.exclude) : !1;
  }
})(xBp || (xBp = {}));
var ABp;
(e => {
  function t(n, i, r) {
    const s = typeof n.command == "string" ? {
      title: "",
      command: n.command
    } : n.command;
    return {
      alignment: n.alignment === OFp.Left ? wZi.Left : wZi.Right,
      command: i.toInternal(s, r),
      text: n.text,
      tooltip: n.tooltip,
      accessibilityInformation: n.accessibilityInformation,
      priority: n.priority
    };
  }
  e.from = t;
})(ABp || (ABp = {}));
var RBp;
(e => {
  function t(n, i, r) {
    const s = typeof n.command == "string" ? {
      title: "",
      command: n.command
    } : n.command;
    return {
      command: i.toInternal(s, r),
      label: n.label,
      description: n.description,
      detail: n.detail,
      documentation: n.documentation
    };
  }
  e.from = t;
})(RBp || (RBp = {}));
var MBp;
(e => {
  function t(n) {
    return {
      transientOutputs: n?.transientOutputs ?? !1,
      transientCellMetadata: n?.transientCellMetadata ?? {},
      transientDocumentMetadata: n?.transientDocumentMetadata ?? {},
      cellContentMetadata: n?.cellContentMetadata ?? {}
    };
  }
  e.from = t;
})(MBp || (MBp = {}));
var DBp;
(e => {
  function t(i) {
    return {
      uri: i.uri,
      provides: i.provides
    };
  }
  e.from = t;
  function n(i) {
    return new n5b(Ae.revive(i.uri), i.provides);
  }
  e.to = n;
})(DBp || (DBp = {}));
var uQo;
(e => {
  function t(i) {
    return {
      message: fQ.fromStrict(i.message) || "",
      type: 0,
      expected: i.expectedOutput,
      actual: i.actualOutput,
      contextValue: i.contextValue,
      location: i.location && {
        range: Yf.from(i.location.range),
        uri: i.location.uri
      },
      stackTrace: i.stackTrace?.map(r => ({
        label: r.label,
        position: r.position && lJt.from(r.position),
        uri: r.uri && Ae.revive(r.uri).toJSON()
      }))
    };
  }
  e.from = t;
  function n(i) {
    const r = new fvr(typeof i.message == "string" ? i.message : fQ.to(i.message));
    return r.actualOutput = i.actual, r.expectedOutput = i.expected, r.contextValue = i.contextValue, r.location = i.location ? dJt.to(i.location) : void 0, r;
  }
  e.to = n;
})(uQo || (uQo = {}));
var pJt;
(e => {
  e.namespace = YZo, e.denamespace = z3p;
})(pJt || (pJt = {}));
var PBp;
(e => {
  function t(n) {
    return {
      controllerId: n.controllerId,
      profileId: n.profileId,
      group: dQo.from(n.kind)
    };
  }
  e.from = t;
})(PBp || (PBp = {}));
var dQo;
(e => {
  const t = {
    [gvr.Coverage]: 8,
    [gvr.Debug]: 4,
    [gvr.Run]: 2
  };
  function n(i) {
    return t.hasOwnProperty(i) ? t[i] : 2;
  }
  e.from = n;
})(dQo || (dQo = {}));
var hQo;
(e => {
  function t(i) {
    const r = Z9b(i).controllerId;
    return {
      extId: RS.fromExtHostTestItem(i, r).toString(),
      label: i.label,
      uri: Ae.revive(i.uri),
      busy: i.busy,
      tags: i.tags.map(s => pJt.namespace(r, s.id)),
      range: _t.lift(Yf.from(i.range)),
      description: i.description || null,
      sortText: i.sortText || null,
      error: i.error && fQ.fromStrict(i.error) || null
    };
  }
  e.from = t;
  function n(i) {
    return {
      parent: void 0,
      error: void 0,
      id: RS.fromString(i.extId).localId,
      label: i.label,
      uri: Ae.revive(i.uri),
      tags: (i.tags || []).map(r => {
        const {
          tagId: s
        } = pJt.denamespace(r);
        return new vvr(s);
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
      range: Yf.to(i.range || void 0),
      canResolveChildren: !1,
      busy: i.busy,
      description: i.description || void 0,
      sortText: i.sortText || void 0
    };
  }
  e.toPlain = n;
})(hQo || (hQo = {})), (e => {
  function t(i) {
    return {
      id: i.id
    };
  }
  e.from = t;
  function n(i) {
    return new vvr(i.id);
  }
  e.to = n;
})(pJt || (pJt = {}));
var LBp;
(e => {
  const t = (i, r) => {
    const s = i.value;
    if (!s) return;
    const o = {
      ...hQo.toPlain(s.item),
      parent: r,
      taskStates: s.tasks.map(a => ({
        state: a.state,
        duration: a.duration,
        messages: a.messages.filter(c => c.type === 0).map(uQo.to)
      })),
      children: []
    };
    if (i.children) for (const a of i.children.values()) {
      const c = t(a, o);
      c && o.children.push(c);
    }
    return o;
  };
  function n(i) {
    const r = new aJt();
    for (const a of i.items) r.insert(RS.fromString(a.item.extId).path, a);
    const s = [r.nodes],
      o = [];
    for (; s.length;) for (const a of s.pop()) a.value ? o.push(a) : a.children && s.push(a.children.values());
    return {
      completedAt: i.completedAt,
      results: o.map(a => t(a)).filter(Pl)
    };
  }
  e.to = n;
})(LBp || (LBp = {}));
var NBp;
(e => {
  function t(a) {
    return {
      covered: a.covered,
      total: a.total
    };
  }
  function n(a) {
    return "line" in a ? lJt.from(a) : Yf.from(a);
  }
  function i(a) {
    if (a) return "endLineNumber" in a ? Yf.to(a) : lJt.to(a);
  }
  function r(a) {
    if (a.type === 1) {
      const c = [];
      if (a.branches) for (const l of a.branches) c.push({
        executed: l.count,
        location: i(l.location),
        label: l.label
      });
      return new r5b(a.count, i(a.location), a.branches?.map(l => new s5b(l.count, i(l.location), l.label)));
    } else return new o5b(a.name, a.count, i(a.location));
  }
  e.to = r;
  function s(a) {
    if (typeof a.executed == "number" && a.executed < 0) throw new Error(`Invalid coverage count ${a.executed}`);
    return "branches" in a ? {
      count: a.executed,
      location: n(a.location),
      type: 1,
      branches: a.branches.length ? a.branches.map(c => ({
        count: c.executed,
        location: c.location && n(c.location),
        label: c.label
      })) : void 0
    } : {
      type: 0,
      name: a.name,
      count: a.executed,
      location: n(a.location)
    };
  }
  e.fromDetails = s;
  function o(a, c, l) {
    return _vr(l.statementCoverage), _vr(l.branchCoverage), _vr(l.declarationCoverage), {
      id: c,
      uri: l.uri,
      statement: t(l.statementCoverage),
      branch: l.branchCoverage && t(l.branchCoverage),
      declaration: l.declarationCoverage && t(l.declarationCoverage),
      testIds: l instanceof i5b && l.includesTests.length ? l.includesTests.map(u => RS.fromExtHostTestItem(u, a).toString()) : void 0
    };
  }
  e.fromFile = o;
})(NBp || (NBp = {}));
var OBp;
(e => {
  function t(n) {
    switch (n) {
      case MBt.Invoke:
        return gXo.Invoke;
      case MBt.Auto:
        return gXo.Automatic;
    }
  }
  e.to = t;
})(OBp || (OBp = {}));
var FBp;
(e => {
  function t(i) {
    const r = new a5b(cOe.to(i.kind), i.name, i.detail || "", Ae.revive(i.uri), Yf.to(i.range), Yf.to(i.selectionRange));
    return r._sessionId = i._sessionId, r._itemId = i._itemId, r;
  }
  e.to = t;
  function n(i, r, s) {
    if (r = r ?? i._sessionId, s = s ?? i._itemId, r === void 0 || s === void 0) throw new Error("invalid item");
    return {
      _sessionId: r,
      _itemId: s,
      kind: cOe.from(i.kind),
      name: i.name,
      detail: i.detail ?? "",
      uri: i.uri,
      range: Yf.from(i.range),
      selectionRange: Yf.from(i.selectionRange),
      tags: i.tags?.map(fot.from)
    };
  }
  e.from = n;
})(FBp || (FBp = {}));
var BBp;
(e => {
  function t(n) {
    if (n) return {
      value: n.value,
      tooltip: n.tooltip
    };
  }
  e.from = t;
})(BBp || (BBp = {}));
var RWn;
(e => {
  function t(s, o, a) {
    const c = o.fileData;
    return c ? new XBb(new ZBb(c.name, Ae.revive(c.uri), c.id, f6(() => a(c.id)))) : s === ab.uriList && o.uriListData ? new RXo(r(o.uriListData)) : new RXo(o.asString);
  }
  e.to = t;
  async function n(s, o, a = zn()) {
    const c = await o.asString();
    if (s === ab.uriList) return {
      id: a,
      asString: c,
      fileData: void 0,
      uriListData: i(c)
    };
    const l = o.asFile();
    return {
      id: a,
      asString: c,
      fileData: l ? {
        name: l.name,
        uri: l.uri,
        id: l._itemId ?? l.id
      } : void 0
    };
  }
  e.from = n;
  function i(s) {
    return HHe.split(s).map(o => {
      if (o.startsWith("#")) return o;
      try {
        return Ae.parse(o);
      } catch {}
      return o;
    });
  }
  function r(s) {
    return HHe.create(s.map(o => typeof o == "string" ? o : Ae.revive(o)));
  }
})(RWn || (RWn = {}));
var mJt;
(e => {
  function t(r, s) {
    const o = r.items.map(([a, c]) => [a, RWn.to(a, c, s)]);
    return new MXo(o);
  }
  e.toDataTransfer = t;
  async function n(r) {
    return {
      items: await Promise.all(Array.from(r, async ([o, a]) => [o, await RWn.from(o, a)]))
    };
  }
  e.from = n;
  async function i(r) {
    return {
      items: await Promise.all(Array.from(r, async ([o, a]) => [o, await RWn.from(o, a, a.id)]))
    };
  }
  e.fromList = i;
})(mJt || (mJt = {}));
var UBp;
(e => {
  function t(n) {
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
      cells: n.newCells.map(hJt.from)
    };
  }
  e.from = t;
})(UBp || (UBp = {}));
var $Bp;
(e => {
  function t(n, i, r) {
    return "terminalCommand" in n ? {
      terminalCommand: n.terminalCommand,
      shouldExecute: n.shouldExecute
    } : "uri" in n ? {
      uri: n.uri
    } : i.toInternal(n, r);
  }
  e.from = t;
})($Bp || ($Bp = {}));
var d_r;
(e => {
  function t(n) {
    return {
      ...n,
      documentation: fQ.fromStrict(n.documentation)
    };
  }
  e.from = t;
})(d_r || (d_r = {}));
var HBp;
(e => {
  function t(n) {
    return Array.isArray(n) ? {
      items: n.map(i => d_r.from(i))
    } : {
      items: n.items.map(i => d_r.from(i)),
      resourceRequestConfig: n.resourceRequestConfig ? pQo.from(n.resourceRequestConfig) : void 0
    };
  }
  e.from = t;
})(HBp || (HBp = {}));
var pQo;
(e => {
  function t(n) {
    return {
      ...n,
      pathSeparator: Ho ? "\\" : "/",
      cwd: n.cwd ? Ae.revive(n.cwd) : void 0
    };
  }
  e.from = t;
})(pQo || (pQo = {}));
var WBp;
(e => {
  function t(n) {
    return {
      kind: mQo.to(n.kind),
      acceptedLength: n.acceptedLength
    };
  }
  e.to = t;
})(WBp || (WBp = {}));
var mQo;
(e => {
  function t(n) {
    switch (n) {
      case wyn.Word:
        return tWn.Word;
      case wyn.Line:
        return tWn.Line;
      case wyn.Suggest:
        return tWn.Suggest;
      default:
        return tWn.Unknown;
    }
  }
  e.to = t;
})(mQo || (mQo = {}));
var GBp;
(e => {
  function t(n, i) {
    return {
      id: i,
      label: n.label,
      description: n.description,
      canEdit: n.canEdit,
      collapsibleState: n.collapsibleState || 0,
      contextValue: n.contextValue
    };
  }
  e.from = t;
})(GBp || (GBp = {}));
var jBp;
(e => {
  function t(n) {
    return {
      name: n.id,
      description: n.modelDescription,
      inputSchema: n.inputSchema,
      tags: n.tags ?? []
    };
  }
  e.to = t;
})(jBp || (jBp = {}));
var VBp;
(e => {
  function t(i) {
    return new c5b(i.content.map(r => r.kind === "text" ? new UFp(r.value) : new $Fp(r.value)));
  }
  e.to = t;
  function n(i, r) {
    return i.toolResultMessage && v1_(r, "chatParticipantPrivate"), {
      content: i.content.map(s => {
        if (s instanceof UFp) return {
          kind: "text",
          value: s.value
        };
        if (s instanceof $Fp) return {
          kind: "promptTsx",
          value: s.value
        };
        throw new Error("Unknown LanguageModelToolResult part type");
      }),
      toolResultMessage: fQ.fromStrict(i.toolResultMessage),
      toolResultDetails: i.toolResultDetails?.map(s => Ae.isUri(s) ? s : nQo.from(s))
    };
  }
  e.from = n;
})(VBp || (VBp = {}));
var qBp;
(e => {
  function t(n) {
    return n;
  }
  e.fromThemeIcon = t;
})(qBp || (qBp = {})), I(), br(), Fo();
var gQo = class {
  constructor() {
    this.requestIdPool = 0, this.dataTransferFiles = new Map();
  }
  add(e) {
    const t = this.requestIdPool++;
    return this.dataTransferFiles.set(t, id(Array.from(e, ([, n]) => n.asFile()))), {
      id: t,
      dispose: () => {
        this.dataTransferFiles.delete(t);
      }
    };
  }
  async resolveFileData(e, t) {
    const n = this.dataTransferFiles.get(e);
    if (!n) throw new Error("No data transfer found");
    const i = n.find(r => r.id === t);
    if (!i) throw new Error("No matching file found in data transfer");
    return Ai.wrap(await i.data());
  }
  dispose() {
    this.dataTransferFiles.clear();
  }
};
I(), Lr(), I(), Ct(), we(), Ab();
function zBp(e) {
  return typeof e == "string" ? !1 : Array.isArray(e) ? e.every(zBp) : !!e.exclusive;
}
var KBp = class {
    constructor(e, t, n, i, r) {
      this.uri = e, this.languageId = t, this.notebookUri = n, this.notebookType = i, this.recursive = r;
    }
    equals(e) {
      return this.notebookType === e.notebookType && this.languageId === e.languageId && this.uri.toString() === e.uri.toString() && this.notebookUri?.toString() === e.notebookUri?.toString() && this.recursive === e.recursive;
    }
  },
  mE = class WQm {
    constructor(t) {
      this._notebookInfoResolver = t, this._clock = 0, this._entries = [], this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
    }
    register(t, n) {
      let i = {
        selector: t,
        provider: n,
        _score: -1,
        _time: this._clock++
      };
      return this._entries.push(i), this._lastCandidate = void 0, this._onDidChange.fire(this._entries.length), en(() => {
        if (i) {
          const r = this._entries.indexOf(i);
          r >= 0 && (this._entries.splice(r, 1), this._lastCandidate = void 0, this._onDidChange.fire(this._entries.length), i = void 0);
        }
      });
    }
    has(t) {
      return this.all(t).length > 0;
    }
    all(t) {
      if (!t) return [];
      this._updateScores(t, !1);
      const n = [];
      for (const i of this._entries) i._score > 0 && n.push(i.provider);
      return n;
    }
    allNoModel() {
      return this._entries.map(t => t.provider);
    }
    ordered(t, n = !1) {
      const i = [];
      return this._orderedForEach(t, n, r => i.push(r.provider)), i;
    }
    orderedGroups(t) {
      const n = [];
      let i, r;
      return this._orderedForEach(t, !1, s => {
        i && r === s._score ? i.push(s.provider) : (r = s._score, i = [s.provider], n.push(i));
      }), n;
    }
    _orderedForEach(t, n, i) {
      this._updateScores(t, n);
      for (const r of this._entries) r._score > 0 && i(r);
    }
    _updateScores(t, n) {
      const i = this._notebookInfoResolver?.(t.uri),
        r = i ? new KBp(t.uri, t.getLanguageId(), i.uri, i.type, n) : new KBp(t.uri, t.getLanguageId(), void 0, void 0, n);
      if (!this._lastCandidate?.equals(r)) {
        this._lastCandidate = r;
        for (const s of this._entries) if (s._score = LHn(s.selector, r.uri, r.languageId, xMe(t), r.notebookUri, r.notebookType), zBp(s.selector) && s._score > 0) if (n) s._score = 0;else {
          for (const o of this._entries) o._score = 0;
          s._score = 1e3;
          break;
        }
        this._entries.sort(WQm._compareByScoreAndTime);
      }
    }
    static _compareByScoreAndTime(t, n) {
      return t._score < n._score ? 1 : t._score > n._score ? -1 : MWn(t.selector) && !MWn(n.selector) ? 1 : !MWn(t.selector) && MWn(n.selector) ? -1 : t._time < n._time ? 1 : t._time > n._time ? -1 : 0;
    }
  };
function MWn(e) {
  return typeof e == "string" ? !1 : Array.isArray(e) ? e.some(MWn) : !!e.isBuiltin;
}
Qt(), ya(), br(), ii(), we(), wi(), Ir(), Gl(), jl();
var DWn = new mE(),
  fQo = class s8a {
    constructor(t, n, i, r) {
      this.id = t, this.provider = n, this.roots = i, this.ref = r, this.root = i[0];
    }
    static async create(t, n, i) {
      const [r] = DWn.ordered(t);
      if (!r) return;
      const s = await r.prepareCallHierarchy(t, n, i);
      if (s) return new s8a(s.roots.reduce((o, a) => o + a._sessionId, ""), r, s.roots, new tyi(s));
    }
    dispose() {
      this.ref.release();
    }
    fork(t) {
      const n = this;
      return new class extends s8a {
        constructor() {
          super(n.id, n.provider, [t], n.ref.acquire());
        }
      }();
    }
    async resolveIncomingCalls(t, n) {
      try {
        const i = await this.provider.provideIncomingCalls(t, n);
        if (iy(i)) return i;
      } catch (i) {
        s1(i);
      }
      return [];
    }
    async resolveOutgoingCalls(t, n) {
      try {
        const i = await this.provider.provideOutgoingCalls(t, n);
        if (iy(i)) return i;
      } catch (i) {
        s1(i);
      }
      return [];
    }
  },
  PWn = new Map();
xi.registerCommand("_executePrepareCallHierarchy", async (e, ...t) => {
  const [n, i] = t;
  Pm(Ae.isUri(n)), Pm(Yn.isIPosition(i));
  let s = e.get(yc).getModel(n),
    o;
  if (!s) {
    const c = await e.get(wc).createModelReference(n);
    s = c.object.textEditorModel, o = c;
  }
  try {
    const a = await fQo.create(s, i, ur.None);
    return a ? (PWn.set(a.id, a), PWn.forEach((c, l, u) => {
      u.size > 10 && (c.dispose(), PWn.delete(l));
    }), [a.root]) : [];
  } finally {
    o?.dispose();
  }
});
function YBp(e) {
  return !0;
}
xi.registerCommand("_executeProvideIncomingCalls", async (e, ...t) => {
  const [n] = t;
  Pm(YBp(n));
  const i = PWn.get(n._sessionId);
  return i ? i.resolveIncomingCalls(n, ur.None) : [];
}), xi.registerCommand("_executeProvideOutgoingCalls", async (e, ...t) => {
  const [n] = t;
  Pm(YBp(n));
  const i = PWn.get(n._sessionId);
  return i ? i.resolveOutgoingCalls(n, ur.None) : [];
}), Cit(), I(), rr(), Lr(), Qt(), ya(), br(), ii(), we(), wi(), Ir(), Gl(), jl();
var LWn = new mE(),
  vQo = class o8a {
    constructor(t, n, i, r) {
      this.id = t, this.provider = n, this.roots = i, this.ref = r, this.root = i[0];
    }
    static async create(t, n, i) {
      const [r] = LWn.ordered(t);
      if (!r) return;
      const s = await r.prepareTypeHierarchy(t, n, i);
      if (s) return new o8a(s.roots.reduce((o, a) => o + a._sessionId, ""), r, s.roots, new tyi(s));
    }
    dispose() {
      this.ref.release();
    }
    fork(t) {
      const n = this;
      return new class extends o8a {
        constructor() {
          super(n.id, n.provider, [t], n.ref.acquire());
        }
      }();
    }
    async provideSupertypes(t, n) {
      try {
        const i = await this.provider.provideSupertypes(t, n);
        if (iy(i)) return i;
      } catch (i) {
        s1(i);
      }
      return [];
    }
    async provideSubtypes(t, n) {
      try {
        const i = await this.provider.provideSubtypes(t, n);
        if (iy(i)) return i;
      } catch (i) {
        s1(i);
      }
      return [];
    }
  },
  NWn = new Map();
xi.registerCommand("_executePrepareTypeHierarchy", async (e, ...t) => {
  const [n, i] = t;
  Pm(Ae.isUri(n)), Pm(Yn.isIPosition(i));
  let s = e.get(yc).getModel(n),
    o;
  if (!s) {
    const c = await e.get(wc).createModelReference(n);
    s = c.object.textEditorModel, o = c;
  }
  try {
    const a = await vQo.create(s, i, ur.None);
    if (!a) return [];
    NWn.forEach((c, l, u) => {
      u.size > 10 && (c.dispose(), NWn.delete(l));
    });
    for (const c of a.roots) NWn.set(c._sessionId, a);
    return a.roots;
  } finally {
    o?.dispose();
  }
});
function XBp(e) {
  const t = e;
  return typeof e == "object" && typeof t.name == "string" && typeof t.kind == "number" && Ae.isUri(t.uri) && _t.isIRange(t.range) && _t.isIRange(t.selectionRange);
}
xi.registerCommand("_executeProvideSupertypes", async (e, ...t) => {
  const [n] = t;
  Pm(XBp(n));
  const i = NWn.get(n._sessionId);
  return i ? i.provideSupertypes(n, ur.None) : [];
}), xi.registerCommand("_executeProvideSubtypes", async (e, ...t) => {
  const [n] = t;
  Pm(XBp(n));
  const i = NWn.get(n._sessionId);
  return i ? i.provideSubtypes(n, ur.None) : [];
}), Tp();