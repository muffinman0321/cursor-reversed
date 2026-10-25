(e => {
  function n(r) {
    return {
      label: r.label,
      documentation: fn.fromStrict(r.documentation),
      parameters: Array.isArray(r.parameters) ? r.parameters.map(aR.from) : [],
      activeParameter: r.activeParameter
    };
  }
  e.from = n;
  function a(r) {
    return {
      label: r.label,
      documentation: Oi(r.documentation) ? fn.to(r.documentation) : r.documentation,
      parameters: Array.isArray(r.parameters) ? r.parameters.map(aR.to) : [],
      activeParameter: r.activeParameter
    };
  }
  e.to = a;
})(tR || (tR = {}));
var B_;
(e => {
  function n(r) {
    return {
      activeSignature: r.activeSignature,
      activeParameter: r.activeParameter,
      signatures: Array.isArray(r.signatures) ? r.signatures.map(tR.from) : []
    };
  }
  e.from = n;
  function a(r) {
    return {
      activeSignature: r.activeSignature,
      activeParameter: r.activeParameter,
      signatures: Array.isArray(r.signatures) ? r.signatures.map(tR.to) : []
    };
  }
  e.to = a;
})(B_ || (B_ = {}));
var tP;
(e => {
  function n(a, r) {
    const s = new uE(hn.to(r.position), typeof r.label == "string" ? r.label : r.label.map(rP.to.bind(void 0, a)), r.kind && rR.to(r.kind));
    return s.textEdits = r.textEdits && r.textEdits.map(ja.to), s.tooltip = Oi(r.tooltip) ? fn.to(r.tooltip) : r.tooltip, s.paddingLeft = r.paddingLeft, s.paddingRight = r.paddingRight, s;
  }
  e.to = n;
})(tP || (tP = {}));
var rP;
(e => {
  function n(a, r) {
    const s = new dE(r.label);
    return s.tooltip = Oi(r.tooltip) ? fn.to(r.tooltip) : r.tooltip, XM.is(r.command) && (s.command = a.fromInternal(r.command)), r.location && (s.location = Nt.to(r.location)), s;
  }
  e.to = n;
})(rP || (rP = {}));
var rR;
(e => {
  function n(r) {
    return r;
  }
  e.from = n;
  function a(r) {
    return r;
  }
  e.to = a;
})(rR || (rR = {}));
var Tm;
(e => {
  function n(r) {
    return {
      range: se.from(r.range),
      url: r.target,
      tooltip: r.tooltip
    };
  }
  e.from = n;
  function a(r) {
    let s;
    if (r.url) try {
      s = typeof r.url == "string" ? A.parse(r.url, !0) : A.revive(r.url);
    } catch {}
    const o = new kE(se.to(r.range), s);
    return o.tooltip = r.tooltip, o;
  }
  e.to = a;
})(Tm || (Tm = {}));
var sR;
(e => {
  function n(r) {
    const s = new hE(r.label);
    return r.textEdit && (s.textEdit = ja.to(r.textEdit)), r.additionalTextEdits && (s.additionalTextEdits = r.additionalTextEdits.map(o => ja.to(o))), s;
  }
  e.to = n;
  function a(r) {
    return {
      label: r.label,
      textEdit: r.textEdit ? ja.from(r.textEdit) : void 0,
      additionalTextEdits: r.additionalTextEdits ? r.additionalTextEdits.map(s => ja.from(s)) : void 0
    };
  }
  e.from = a;
})(sR || (sR = {}));
var Od;
(e => {
  function n(r) {
    return new _d(r[0], r[1], r[2], r[3]);
  }
  e.to = n;
  function a(r) {
    return [r.red, r.green, r.blue, r.alpha];
  }
  e.from = a;
})(Od || (Od = {}));
var sP;
(e => {
  function n(r) {
    return {
      range: se.from(r.range)
    };
  }
  e.from = n;
  function a(r) {
    return new g_(se.to(r.range));
  }
  e.to = a;
})(sP || (sP = {}));
var oR;
(e => {
  function n(a) {
    switch (a) {
      case 2:
        return h_.AfterDelay;
      case 1:
        return h_.Manual;
      case 3:
      case 4:
        return h_.FocusOut;
    }
  }
  e.to = n;
})(oR || (oR = {}));
var Pd;
(e => {
  function n(r) {
    switch (r) {
      case Bs.Off:
        return 0;
      case Bs.Relative:
        return 2;
      case Bs.Interval:
        return 3;
      case Bs.On:
      default:
        return 1;
    }
  }
  e.from = n;
  function a(r) {
    switch (r) {
      case 0:
        return Bs.Off;
      case 2:
        return Bs.Relative;
      case 3:
        return Bs.Interval;
      case 1:
      default:
        return Bs.On;
    }
  }
  e.to = a;
})(Pd || (Pd = {}));
var bd;
(e => {
  function n(r) {
    if (r === Gs.CRLF) return 1;
    if (r === Gs.LF) return 0;
  }
  e.from = n;
  function a(r) {
    if (r === 1) return Gs.CRLF;
    if (r === 0) return Gs.LF;
  }
  e.to = a;
})(bd || (bd = {}));
var oP;
(e => {
  function n(a) {
    if (typeof a == "object") return a.viewId;
    switch (a) {
      case gd.SourceControl:
        return 3;
      case gd.Window:
        return 10;
      case gd.Notification:
        return 15;
    }
    throw new Error("Unknown 'ProgressLocation'");
  }
  e.from = n;
})(oP || (oP = {}));
var iR;
(e => {
  function n(r) {
    const s = {
      start: r.start + 1,
      end: r.end + 1
    };
    return r.kind && (s.kind = lR.from(r.kind)), s;
  }
  e.from = n;
  function a(r) {
    const s = {
      start: r.start - 1,
      end: r.end - 1
    };
    return r.kind && (s.kind = lR.to(r.kind)), s;
  }
  e.to = a;
})(iR || (iR = {}));
var lR;
(e => {
  function n(r) {
    if (r) switch (r) {
      case wi.Comment:
        return td.Comment;
      case wi.Imports:
        return td.Imports;
      case wi.Region:
        return td.Region;
    }
  }
  e.from = n;
  function a(r) {
    if (r) switch (r.value) {
      case td.Comment.value:
        return wi.Comment;
      case td.Imports.value:
        return wi.Imports;
      case td.Region.value:
        return wi.Region;
    }
  }
  e.to = a;
})(lR || (lR = {}));
var F_;
(e => {
  function n(a) {
    if (a) return {
      pinned: typeof a.preview == "boolean" ? !a.preview : void 0,
      inactive: a.background,
      preserveFocus: a.preserveFocus,
      selection: typeof a.selection == "object" ? se.from(a.selection) : void 0,
      override: typeof a.override == "boolean" ? XIe.id : void 0
    };
  }
  e.from = n;
})(F_ || (F_ = {}));
var Jt;
(e => {
  function n(o) {
    return o instanceof vd ? o.toJSON() : typeof o == "string" ? o : a(o) || r(o) ? new vd(o.baseUri ?? o.base, o.pattern).toJSON() : o;
  }
  e.from = n;
  function a(o) {
    const i = o;
    return i ? A.isUri(i.baseUri) && typeof i.pattern == "string" : !1;
  }
  function r(o) {
    const i = o;
    return i ? typeof i.base == "string" && typeof i.pattern == "string" : !1;
  }
  function s(o) {
    return typeof o == "string" ? o : new vd(A.revive(o.baseUri), o.pattern);
  }
  e.to = s;
})(Jt || (Jt = {}));
var iP;
(e => {
  function n(a) {
    if (a) {
      if (Array.isArray(a)) return a.map(n);
      if (typeof a == "string") return a;
      {
        const r = a;
        return {
          language: r.language,
          scheme: r.scheme,
          pattern: Jt.from(r.pattern) ?? void 0,
          exclusive: r.exclusive,
          notebookType: r.notebookType
        };
      }
    } else return;
  }
  e.from = n;
})(iP || (iP = {}));
var Hs;
(e => {
  function n(r) {
    return {
      start: r.start,
      end: r.end
    };
  }
  e.from = n;
  function a(r) {
    return new Uo(r.start, r.end);
  }
  e.to = a;
})(Hs || (Hs = {}));
var Dd;
(e => {
  function n(r) {
    return {
      timing: typeof r.runStartTime == "number" && typeof r.runEndTime == "number" ? {
        startTime: r.runStartTime,
        endTime: r.runEndTime
      } : void 0,
      executionOrder: r.executionOrder,
      success: r.lastRunSuccess
    };
  }
  e.to = n;
  function a(r) {
    return {
      lastRunSuccess: r.success,
      runStartTime: r.timing?.startTime,
      runEndTime: r.timing?.endTime,
      executionOrder: r.executionOrder
    };
  }
  e.from = a;
})(Dd || (Dd = {}));
var lP;
(e => {
  function n(a) {
    if (a === Ff.Unconfirmed) return P_.Pending;
    if (a === Ff.Pending) return;
    if (a === Ff.Executing) return P_.Executing;
    throw new Error(`Unknown state: ${a}`);
  }
  e.to = n;
})(lP || (lP = {}));
var q_;
(e => {
  function n(r) {
    switch (r) {
      case Cd.Markup:
        return l_.Markup;
      case Cd.Code:
      default:
        return l_.Code;
    }
  }
  e.from = n;
  function a(r) {
    switch (r) {
      case l_.Markup:
        return Cd.Markup;
      case l_.Code:
      default:
        return Cd.Code;
    }
  }
  e.to = a;
})(q_ || (q_ = {}));
var Li;
(e => {
  function n(r) {
    const s = {
      metadata: r.metadata ?? Object.create(null),
      cells: []
    };
    for (const o of r.cells) GE.validate(o), s.cells.push(Ud.from(o));
    return s;
  }
  e.from = n;
  function a(r) {
    const s = new s6(r.cells.map(Ud.to));
    return EB(r.metadata) || (s.metadata = r.metadata), s;
  }
  e.to = a;
})(Li || (Li = {}));
var Ud;
(e => {
  function n(r) {
    return {
      cellKind: q_.from(r.kind),
      language: r.languageId,
      mime: r.mime,
      source: r.value,
      metadata: r.metadata,
      internalMetadata: Dd.from(r.executionSummary ?? {}),
      outputs: r.outputs ? r.outputs.map(Gi.from) : []
    };
  }
  e.from = n;
  function a(r) {
    return new GE(q_.to(r.cellKind), r.source, r.language, r.mime, r.outputs ? r.outputs.map(Gi.to) : void 0, r.metadata, r.internalMetadata ? Dd.to(r.internalMetadata) : void 0);
  }
  e.to = a;
})(Ud || (Ud = {}));
var wd;
(e => {
  function n(r) {
    return {
      mime: r.mime,
      valueBytes: $.wrap(r.data)
    };
  }
  e.from = n;
  function a(r) {
    return new o6(r.valueBytes.buffer, r.mime);
  }
  e.to = a;
})(wd || (wd = {}));
var Gi;
(e => {
  function n(r) {
    return {
      outputId: r.id,
      items: r.items.map(wd.from),
      metadata: r.metadata
    };
  }
  e.from = n;
  function a(r) {
    const s = r.items.map(wd.to);
    return new xE(s, r.outputId, r.metadata);
  }
  e.to = a;
})(Gi || (Gi = {}));
var mR;
(e => {
  function n(s) {
    return r(s) ? {
      include: Jt.from(s.include) ?? void 0,
      exclude: Jt.from(s.exclude) ?? void 0
    } : Jt.from(s) ?? void 0;
  }
  e.from = n;
  function a(s) {
    return r(s) ? {
      include: Jt.to(s.include),
      exclude: Jt.to(s.exclude)
    } : Jt.to(s);
  }
  e.to = a;
  function r(s) {
    const o = s;
    return o ? !pa(o.include) && !pa(o.exclude) : !1;
  }
})(mR || (mR = {}));
var mP;
(e => {
  function n(a, r, s) {
    const o = typeof a.command == "string" ? {
      title: "",
      command: a.command
    } : a.command;
    return {
      alignment: a.alignment === UO.Left ? oO.Left : oO.Right,
      command: r.toInternal(o, s),
      text: a.text,
      tooltip: a.tooltip,
      accessibilityInformation: a.accessibilityInformation,
      priority: a.priority
    };
  }
  e.from = n;
})(mP || (mP = {}));
var cP;
(e => {
  function n(a, r, s) {
    const o = typeof a.command == "string" ? {
      title: "",
      command: a.command
    } : a.command;
    return {
      command: r.toInternal(o, s),
      label: a.label,
      description: a.description,
      detail: a.detail,
      documentation: a.documentation
    };
  }
  e.from = n;
})(cP || (cP = {}));
var dP;
(e => {
  function n(a) {
    return {
      transientOutputs: a?.transientOutputs ?? !1,
      transientCellMetadata: a?.transientCellMetadata ?? {},
      transientDocumentMetadata: a?.transientDocumentMetadata ?? {},
      cellContentMetadata: a?.cellContentMetadata ?? {}
    };
  }
  e.from = n;
})(dP || (dP = {}));
var cR;
(e => {
  function n(r) {
    return {
      uri: r.uri,
      provides: r.provides
    };
  }
  e.from = n;
  function a(r) {
    return new l6(A.revive(r.uri), r.provides);
  }
  e.to = a;
})(cR || (cR = {}));
var Ld;
(e => {
  function n(r) {
    return {
      message: fn.fromStrict(r.message) || "",
      type: 0,
      expected: r.expectedOutput,
      actual: r.actualOutput,
      contextValue: r.contextValue,
      location: r.location && {
        range: se.from(r.location.range),
        uri: r.location.uri
      },
      stackTrace: r.stackTrace?.map(s => ({
        label: s.label,
        position: s.position && hn.from(s.position),
        uri: s.uri && A.revive(s.uri).toJSON()
      }))
    };
  }
  e.from = n;
  function a(r) {
    const s = new U_(typeof r.message == "string" ? r.message : fn.to(r.message));
    return s.actualOutput = r.actual, s.expectedOutput = r.expected, s.contextValue = r.contextValue, s.location = r.location ? Nt.to(r.location) : void 0, s;
  }
  e.to = a;
})(Ld || (Ld = {}));
var rs;
(e => {
  e.namespace = $f, e.denamespace = Eq;
})(rs || (rs = {}));
var uP;
(e => {
  function n(a) {
    return {
      controllerId: a.controllerId,
      profileId: a.profileId,
      group: Gd.from(a.kind)
    };
  }
  e.from = n;
})(uP || (uP = {}));
var Gd;
(e => {
  const n = {
    [D_.Coverage]: 8,
    [D_.Debug]: 4,
    [D_.Run]: 2
  };
  function a(r) {
    return n.hasOwnProperty(r) ? n[r] : 2;
  }
  e.from = a;
})(Gd || (Gd = {}));
var xi;
(e => {
  function n(r) {
    const s = Zf(r).controllerId;
    return {
      extId: mn.fromExtHostTestItem(r, s).toString(),
      label: r.label,
      uri: A.revive(r.uri),
      busy: r.busy,
      tags: r.tags.map(o => rs.namespace(s, o.id)),
      range: Mn.lift(se.from(r.range)),
      description: r.description || null,
      sortText: r.sortText || null,
      error: r.error && fn.fromStrict(r.error) || null
    };
  }
  e.from = n;
  function a(r) {
    return {
      parent: void 0,
      error: void 0,
      id: mn.fromString(r.extId).localId,
      label: r.label,
      uri: A.revive(r.uri),
      tags: (r.tags || []).map(s => {
        const {
          tagId: o
        } = rs.denamespace(s);
        return new w_(o);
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
      range: se.to(r.range || void 0),
      canResolveChildren: !1,
      busy: r.busy,
      description: r.description || void 0,
      sortText: r.sortText || void 0
    };
  }
  e.toPlain = a;
})(xi || (xi = {})), (e => {
  function n(r) {
    return {
      id: r.id
    };
  }
  e.from = n;
  function a(r) {
    return new w_(r.id);
  }
  e.to = a;
})(rs || (rs = {}));
var pP;
(e => {
  const n = (r, s) => {
    const o = r.value;
    if (!o) return;
    const i = {
      ...xi.toPlain(o.item),
      parent: s,
      taskStates: o.tasks.map(l => ({
        state: l.state,
        duration: l.duration,
        messages: l.messages.filter(m => m.type === 0).map(Ld.to)
      })),
      children: []
    };
    if (r.children) for (const l of r.children.values()) {
      const m = n(l, i);
      m && i.children.push(m);
    }
    return i;
  };
  function a(r) {
    const s = new DIe();
    for (const l of r.items) s.insert(mn.fromString(l.item.extId).path, l);
    const o = [s.nodes],
      i = [];
    for (; o.length;) for (const l of o.pop()) l.value ? i.push(l) : l.children && o.push(l.children.values());
    return {
      completedAt: r.completedAt,
      results: i.map(l => n(l)).filter(Ol)
    };
  }
  e.to = a;
})(pP || (pP = {}));
var H_;
(e => {
  function n(l) {
    return {
      covered: l.covered,
      total: l.total
    };
  }
  function a(l) {
    return "line" in l ? hn.from(l) : se.from(l);
  }
  function r(l) {
    if (l) return "endLineNumber" in l ? se.to(l) : hn.to(l);
  }
  function s(l) {
    if (l.type === 1) {
      const m = [];
      if (l.branches) for (const d of l.branches) m.push({
        executed: d.count,
        location: r(d.location),
        label: d.label
      });
      return new d6(l.count, r(l.location), l.branches?.map(d => new u6(d.count, r(d.location), d.label)));
    } else return new p6(l.name, l.count, r(l.location));
  }
  e.to = s;
  function o(l) {
    if (typeof l.executed == "number" && l.executed < 0) throw new Error(`Invalid coverage count ${l.executed}`);
    return "branches" in l ? {
      count: l.executed,
      location: a(l.location),
      type: 1,
      branches: l.branches.length ? l.branches.map(m => ({
        count: m.executed,
        location: m.location && a(m.location),
        label: m.label
      })) : void 0
    } : {
      type: 0,
      name: l.name,
      count: l.executed,
      location: a(l.location)
    };
  }
  e.fromDetails = o;
  function i(l, m, d) {
    return VE(d.statementCoverage), VE(d.branchCoverage), VE(d.declarationCoverage), {
      id: m,
      uri: d.uri,
      statement: n(d.statementCoverage),
      branch: d.branchCoverage && n(d.branchCoverage),
      declaration: d.declarationCoverage && n(d.declarationCoverage),
      testIds: d instanceof WE && d.includesTests.length ? d.includesTests.map(u => mn.fromExtHostTestItem(u, l).toString()) : void 0
    };
  }
  e.fromFile = i;
})(H_ || (H_ = {}));
var _P;
(e => {
  function n(a) {
    switch (a) {
      case zM.Invoke:
        return mE.Invoke;
      case zM.Auto:
        return mE.Automatic;
    }
  }
  e.to = n;
})(_P || (_P = {}));
var gm;
(e => {
  function n(r) {
    const s = new xO(Nr.to(r.kind), r.name, r.detail || "", A.revive(r.uri), se.to(r.range), se.to(r.selectionRange));
    return s._sessionId = r._sessionId, s._itemId = r._itemId, s;
  }
  e.to = n;
  function a(r, s, o) {
    if (s = s ?? r._sessionId, o = o ?? r._itemId, s === void 0 || o === void 0) throw new Error("invalid item");
    return {
      _sessionId: s,
      _itemId: o,
      kind: Nr.from(r.kind),
      name: r.name,
      detail: r.detail ?? "",
      uri: r.uri,
      range: se.from(r.range),
      selectionRange: se.from(r.selectionRange),
      tags: r.tags?.map(wo.from)
    };
  }
  e.from = a;
})(gm || (gm = {}));
var dR;
(e => {
  function n(a) {
    if (a) return {
      value: a.value,
      tooltip: a.tooltip
    };
  }
  e.from = n;
})(dR || (dR = {}));
var km;
(e => {
  function n(o, i, l) {
    const m = i.fileData;
    return m ? new gNe(new kNe(m.name, A.revive(m.uri), m.id, ph(() => l(m.id)))) : o === bs.uriList && i.uriListData ? new RE(s(i.uriListData)) : new RE(i.asString);
  }
  e.to = n;
  async function a(o, i, l = qn()) {
    const m = await i.asString();
    if (o === bs.uriList) return {
      id: l,
      asString: m,
      fileData: void 0,
      uriListData: r(m)
    };
    const d = i.asFile();
    return {
      id: l,
      asString: m,
      fileData: d ? {
        name: d.name,
        uri: d.uri,
        id: d._itemId ?? d.id
      } : void 0
    };
  }
  e.from = a;
  function r(o) {
    return AM.split(o).map(i => {
      if (i.startsWith("#")) return i;
      try {
        return A.parse(i);
      } catch {}
      return i;
    });
  }
  function s(o) {
    return AM.create(o.map(i => typeof i == "string" ? i : A.revive(i)));
  }
})(km || (km = {}));
var xd;
(e => {
  function n(s, o) {
    const i = s.items.map(([l, m]) => [l, km.to(l, m, o)]);
    return new kd(i);
  }
  e.toDataTransfer = n;
  async function a(s) {
    return {
      items: await Promise.all(Array.from(s, async ([i, l]) => [i, await km.from(i, l)]))
    };
  }
  e.from = a;
  async function r(s) {
    return {
      items: await Promise.all(Array.from(s, async ([i, l]) => [i, await km.from(i, l, l.id)]))
    };
  }
  e.fromList = r;
})(xd || (xd = {}));
var W6;
(e => {
  function n(a) {
    return a.newCellMetadata ? {
      editType: 3,
      index: a.range.start,
      metadata: a.newCellMetadata
    } : a.newNotebookMetadata ? {
      editType: 5,
      metadata: a.newNotebookMetadata
    } : {
      editType: 1,
      index: a.range.start,
      count: a.range.end - a.range.start,
      cells: a.newCells.map(Ud.from)
    };
  }
  e.from = n;
})(W6 || (W6 = {}));
var uR;
(e => {
  function n(a, r, s) {
    return "terminalCommand" in a ? {
      terminalCommand: a.terminalCommand,
      shouldExecute: a.shouldExecute
    } : "uri" in a ? {
      uri: a.uri
    } : r.toInternal(a, s);
  }
  e.from = n;
})(uR || (uR = {}));
var pR;
(e => {
  function n(a) {
    return {
      ...a,
      documentation: fn.fromStrict(a.documentation)
    };
  }
  e.from = n;
})(pR || (pR = {}));
var TP;
(e => {
  function n(a) {
    return Array.isArray(a) ? {
      items: a.map(r => pR.from(r))
    } : {
      items: a.items.map(r => pR.from(r)),
      resourceRequestConfig: a.resourceRequestConfig ? gP.from(a.resourceRequestConfig) : void 0
    };
  }
  e.from = n;
})(TP || (TP = {}));
var gP;
(e => {
  function n(a) {
    return {
      ...a,
      pathSeparator: _n ? "\\" : "/",
      cwd: a.cwd ? A.revive(a.cwd) : void 0
    };
  }
  e.from = n;
})(gP || (gP = {}));
var kP;
(e => {
  function n(a) {
    return {
      kind: vP.to(a.kind),
      acceptedLength: a.acceptedLength
    };
  }
  e.to = n;
})(kP || (kP = {}));
var vP;
(e => {
  function n(a) {
    switch (a) {
      case Af.Word:
        return ud.Word;
      case Af.Line:
        return ud.Line;
      case Af.Suggest:
        return ud.Suggest;
      default:
        return ud.Unknown;
    }
  }
  e.to = n;
})(vP || (vP = {}));
var hP;
(e => {
  function n(a, r) {
    return {
      id: r,
      label: a.label,
      description: a.description,
      canEdit: a.canEdit,
      collapsibleState: a.collapsibleState || 0,
      contextValue: a.contextValue
    };
  }
  e.from = n;
})(hP || (hP = {}));
var K6;
(e => {
  function n(a) {
    return {
      name: a.id,
      description: a.modelDescription,
      inputSchema: a.inputSchema,
      tags: a.tags ?? []
    };
  }
  e.to = n;
})(K6 || (K6 = {}));
var $6;
(e => {
  function n(r) {
    return new WO(r.content.map(s => s.kind === "text" ? new Fs(s.value) : new VO(s.value)));
  }
  e.to = n;
  function a(r, s) {
    return r.toolResultMessage && Q(s, "chatParticipantPrivate"), {
      content: r.content.map(o => {
        if (o instanceof Fs) return {
          kind: "text",
          value: o.value
        };
        if (o instanceof VO) return {
          kind: "promptTsx",
          value: o.value
        };
        throw new Error("Unknown LanguageModelToolResult part type");
      }),
      toolResultMessage: fn.fromStrict(r.toolResultMessage),
      toolResultDetails: r.toolResultDetails?.map(o => A.isUri(o) ? o : KO.from(o))
    };
  }
  e.from = a;
})($6 || ($6 = {}));
var fP;
(e => {
  function n(a) {
    return a;
  }
  e.fromThemeIcon = n;
})(fP || (fP = {}));
var Bi = _e("IExtHostEditorTabs"),
  z6 = class {
    constructor(e, n, a) {
      this._activeTabIdGetter = a, this._parentGroup = n, this.acceptDtoUpdate(e);
    }
    get apiObject() {
      if (!this._apiObject) {
        const e = this,
          n = {
            get isActive() {
              return e._dto.id === e._activeTabIdGetter();
            },
            get label() {
              return e._dto.label;
            },
            get input() {
              return e._input;
            },
            get isDirty() {
              return e._dto.isDirty;
            },
            get isPinned() {
              return e._dto.isPinned;
            },
            get isPreview() {
              return e._dto.isPreview;
            },
            get group() {
              return e._parentGroup.apiObject;
            }
          };
        this._apiObject = Object.freeze(n);
      }
      return this._apiObject;
    }
    get tabId() {
      return this._dto.id;
    }
    acceptDtoUpdate(e) {
      this._dto = e, this._input = this._initInput();
    }
    _initInput() {
      switch (this._dto.input.kind) {
        case 1:
          return new BO(A.revive(this._dto.input.uri));
        case 2:
          return new KE(A.revive(this._dto.input.original), A.revive(this._dto.input.modified));
        case 3:
          return new k6(A.revive(this._dto.input.base), A.revive(this._dto.input.input1), A.revive(this._dto.input.input2), A.revive(this._dto.input.result));
        case 6:
          return new FO(A.revive(this._dto.input.uri), this._dto.input.viewType);
        case 7:
          return new v6(this._dto.input.viewType);
        case 4:
          return new qO(A.revive(this._dto.input.uri), this._dto.input.notebookType);
        case 5:
          return new HO(A.revive(this._dto.input.original), A.revive(this._dto.input.modified), this._dto.input.notebookType);
        case 8:
          return new h6();
        case 9:
          return new f6(A.revive(this._dto.input.uri), A.revive(this._dto.input.inputBoxUri));
        case 10:
          return new E6(this._dto.input.diffEditors.map(e => new KE(A.revive(e.original), A.revive(e.modified))));
        default:
          return;
      }
    }
  },
  TMe = class {
    constructor(e, n) {
      this._tabs = [], this._activeTabId = "", this._dto = e, this._activeGroupIdGetter = n;
      for (const a of e.tabs) a.isActive && (this._activeTabId = a.id), this._tabs.push(new z6(a, this, () => this.activeTabId()));
    }
    get apiObject() {
      if (!this._apiObject) {
        const e = this,
          n = {
            get isActive() {
              return e._dto.groupId === e._activeGroupIdGetter();
            },
            get viewColumn() {
              return Ma.to(e._dto.viewColumn);
            },
            get activeTab() {
              return e._tabs.find(a => a.tabId === e._activeTabId)?.apiObject;
            },
            get tabs() {
              return Object.freeze(e._tabs.map(a => a.apiObject));
            }
          };
        this._apiObject = Object.freeze(n);
      }
      return this._apiObject;
    }
    get groupId() {
      return this._dto.groupId;
    }
    get tabs() {
      return this._tabs;
    }
    acceptGroupDtoUpdate(e) {
      this._dto = e;
    }
    acceptTabOperation(e) {
      if (e.kind === 0) {
        const a = new z6(e.tabDto, this, () => this.activeTabId());
        return this._tabs.splice(e.index, 0, a), e.tabDto.isActive && (this._activeTabId = a.tabId), a;
      } else if (e.kind === 1) {
        const a = this._tabs.splice(e.index, 1)[0];
        if (!a) throw new Error(`Tab close updated received for index ${e.index} which does not exist`);
        return a.tabId === this._activeTabId && (this._activeTabId = ""), a;
      } else if (e.kind === 3) {
        if (e.oldIndex === void 0) throw new Error("Invalid old index on move IPC");
        const a = this._tabs.splice(e.oldIndex, 1)[0];
        if (!a) throw new Error(`Tab move updated received for index ${e.oldIndex} which does not exist`);
        return this._tabs.splice(e.index, 0, a), a;
      }
      const n = this._tabs.find(a => a.tabId === e.tabDto.id);
      if (!n) throw new Error("INVALID tab");
      return e.tabDto.isActive ? this._activeTabId = e.tabDto.id : this._activeTabId === e.tabDto.id && !e.tabDto.isActive && (this._activeTabId = ""), n.acceptDtoUpdate(e.tabDto), n;
    }
    activeTabId() {
      return this._activeTabId;
    }
  },
  _R = class {
    constructor(e) {
      this._onDidChangeTabs = new w(), this._onDidChangeTabGroups = new w(), this._extHostTabGroups = [], this._proxy = e.getProxy(Te.MainThreadEditorTabs);
    }
    get tabGroups() {
      if (!this._apiObject) {
        const e = this,
          n = {
            onDidChangeTabGroups: e._onDidChangeTabGroups.event,
            onDidChangeTabs: e._onDidChangeTabs.event,
            get all() {
              return Object.freeze(e._extHostTabGroups.map(a => a.apiObject));
            },
            get activeTabGroup() {
              const a = e._activeGroupId;
              return Oc(e._extHostTabGroups.find(s => s.groupId === a)?.apiObject);
            },
            close: async (a, r) => {
              const s = Array.isArray(a) ? a : [a];
              return s.length ? gMe(s[0]) ? this._closeGroups(s, r) : this._closeTabs(s, r) : !0;
            }
          };
        this._apiObject = Object.freeze(n);
      }
      return this._apiObject;
    }
    $acceptEditorTabModel(e) {
      const n = new Set(this._extHostTabGroups.map(m => m.groupId)),
        a = new Set(e.map(m => m.groupId)),
        r = $ke(n, a),
        s = this._extHostTabGroups.filter(m => r.removed.includes(m.groupId)).map(m => m.apiObject),
        o = [],
        i = [];
      this._extHostTabGroups = e.map(m => {
        const d = new TMe(m, () => this._activeGroupId);
        return r.added.includes(d.groupId) ? o.push(d.apiObject) : i.push(d.apiObject), d;
      });
      const l = Oc(e.find(m => m.isActive === !0)?.groupId);
      l !== void 0 && this._activeGroupId !== l && (this._activeGroupId = l), this._onDidChangeTabGroups.fire(Object.freeze({
        opened: o,
        closed: s,
        changed: i
      }));
    }
    $acceptTabGroupUpdate(e) {
      const n = this._extHostTabGroups.find(a => a.groupId === e.groupId);
      if (!n) throw new Error("Update Group IPC call received before group creation.");
      n.acceptGroupDtoUpdate(e), e.isActive && (this._activeGroupId = e.groupId), this._onDidChangeTabGroups.fire(Object.freeze({
        changed: [n.apiObject],
        opened: [],
        closed: []
      }));
    }
    $acceptTabOperation(e) {
      const n = this._extHostTabGroups.find(r => r.groupId === e.groupId);
      if (!n) throw new Error("Update Tabs IPC call received before group creation.");
      const a = n.acceptTabOperation(e);
      switch (e.kind) {
        case 0:
          this._onDidChangeTabs.fire(Object.freeze({
            opened: [a.apiObject],
            closed: [],
            changed: []
          }));
          return;
        case 1:
          this._onDidChangeTabs.fire(Object.freeze({
            opened: [],
            closed: [a.apiObject],
            changed: []
          }));
          return;
        case 3:
        case 2:
          this._onDidChangeTabs.fire(Object.freeze({
            opened: [],
            closed: [],
            changed: [a.apiObject]
          }));
          return;
      }
    }
    _findExtHostTabFromApi(e) {
      for (const n of this._extHostTabGroups) for (const a of n.tabs) if (a.apiObject === e) return a;
    }
    _findExtHostTabGroupFromApi(e) {
      return this._extHostTabGroups.find(n => n.apiObject === e);
    }
    async _closeTabs(e, n) {
      const a = [];
      for (const r of e) {
        const s = this._findExtHostTabFromApi(r);
        if (!s) throw new Error("Tab close: Invalid tab not found!");
        a.push(s.tabId);
      }
      return this._proxy.$closeTab(a, n);
    }
    async _closeGroups(e, n) {
      const a = [];
      for (const r of e) {
        const s = this._findExtHostTabGroupFromApi(r);
        if (!s) throw new Error("Group close: Invalid group not found!");
        a.push(s.groupId);
      }
      return this._proxy.$closeGroup(a, n);
    }
  };
_R = J([L(0, ze)], _R);
var EP = class extends _R {
  constructor(e) {
    super(e), this.$acceptEditorTabModel([{
      groupId: -1,
      isActive: !0,
      viewColumn: 0,
      tabs: []
    }]);
  }
};
EP = J([L(0, ze)], EP);
function gMe(e) {
  return e.tabs !== void 0;
}
T(), T();
var Y6 = class {
  constructor() {
    this.pendingRequests = new Map(), this.queue = [], this._onError = new w(), this._onExit = new w(), this.sequence = 1;
  }
  get onError() {
    return this._onError.event;
  }
  get onExit() {
    return this._onExit.event;
  }
  onMessage(e) {
    this.messageCallback && this._onError.fire(new Error("attempt to set more than one 'Message' callback")), this.messageCallback = e;
  }
  onEvent(e) {
    this.eventCallback && this._onError.fire(new Error("attempt to set more than one 'Event' callback")), this.eventCallback = e;
  }
  onRequest(e) {
    this.requestCallback && this._onError.fire(new Error("attempt to set more than one 'Request' callback")), this.requestCallback = e;
  }
  sendResponse(e) {
    e.seq > 0 ? this._onError.fire(new Error(`attempt to send more than one response for command ${e.command}`)) : this.internalSend("response", e);
  }
  sendRequest(e, n, a, r) {
    const s = {
      command: e
    };
    if (n && Object.keys(n).length > 0 && (s.arguments = n), this.internalSend("request", s), typeof r == "number") {
      const o = setTimeout(() => {
        clearTimeout(o);
        const i = this.pendingRequests.get(s.seq);
        if (i) {
          this.pendingRequests.delete(s.seq);
          const l = {
            type: "response",
            seq: 0,
            request_seq: s.seq,
            success: !1,
            command: e,
            message: h(5975, null, r, e)
          };
          i(l);
        }
      }, r);
    }
    return a && this.pendingRequests.set(s.seq, a), s.seq;
  }
  acceptMessage(e) {
    this.messageCallback ? this.messageCallback(e) : (this.queue.push(e), this.queue.length === 1 && this.processQueue());
  }
  needsTaskBoundaryBetween(e, n) {
    return e.type !== "event" || n.type !== "event";
  }
  async processQueue() {
    let e;
    for (; this.queue.length;) {
      if ((!e || this.needsTaskBoundaryBetween(this.queue[0], e)) && (await qa(0)), e = this.queue.shift(), !e) return;
      switch (e.type) {
        case "event":
          this.eventCallback?.(e);
          break;
        case "request":
          this.requestCallback?.(e);
          break;
        case "response":
          {
            const n = e,
              a = this.pendingRequests.get(n.request_seq);
            a && (this.pendingRequests.delete(n.request_seq), a(n));
            break;
          }
      }
    }
  }
  internalSend(e, n) {
    n.type = e, n.seq = this.sequence++, this.sendMessage(n);
  }
  async cancelPendingRequests() {
    if (this.pendingRequests.size === 0) return Promise.resolve();
    const e = new Map();
    this.pendingRequests.forEach((n, a) => e.set(a, n)), await qa(500), e.forEach((n, a) => {
      n({
        type: "response",
        seq: 0,
        request_seq: a,
        success: !1,
        command: "canceled",
        message: "canceled"
      }), this.pendingRequests.delete(a);
    });
  }
  getPendingRequestIds() {
    return Array.from(this.pendingRequests.keys());
  }
  dispose() {
    this.queue = [];
  }
};
T();
function kMe(e) {
  return e.type && (e.label || e.program || e.runtime);
}
var vMe = /^[a-zA-Z][a-zA-Z0-9\+\-\.]+:/;
function hMe(e) {
  return !!(e && e.match(vMe));
}
function j6(e) {
  if (typeof e.path == "string" && !(typeof e.sourceReference == "number" && e.sourceReference > 0)) {
    if (hMe(e.path)) return A.parse(e.path);
    if (Sr(e.path)) return A.file(e.path);
  }
  return e.path;
}
function X6(e) {
  if (typeof e.path == "object") {
    const n = A.revive(e.path);
    if (n) return n.scheme === ue.file ? n.fsPath : n.toString();
  }
  return e.path;
}
function fMe(e, n) {
  const a = n ? j6 : X6,
    r = Rn(e);
  return J6(r, (s, o) => {
    s && o && (o.path = a(o));
  }), r;
}
function EMe(e, n) {
  const a = n ? j6 : X6,
    r = Rn(e);
  return J6(r, (s, o) => {
    !s && o && (o.path = a(o));
  }), r;
}
function J6(e, n) {
  switch (e.type) {
    case "event":
      {
        const a = e;
        switch (a.event) {
          case "output":
            n(!1, a.body.source);
            break;
          case "loadedSource":
            n(!1, a.body.source);
            break;
          case "breakpoint":
            n(!1, a.body.breakpoint.source);
            break;
          default:
            break;
        }
        break;
      }
    case "request":
      {
        const a = e;
        switch (a.command) {
          case "setBreakpoints":
            n(!0, a.arguments.source);
            break;
          case "breakpointLocations":
            n(!0, a.arguments.source);
            break;
          case "source":
            n(!0, a.arguments.source);
            break;
          case "gotoTargets":
            n(!0, a.arguments.source);
            break;
          case "launchVSCode":
            a.arguments.args.forEach(r => n(!1, r));
            break;
          default:
            break;
        }
        break;
      }
    case "response":
      {
        const a = e;
        if (a.success && a.body) switch (a.command) {
          case "stackTrace":
            a.body.stackFrames.forEach(r => n(!1, r.source));
            break;
          case "loadedSources":
            a.body.sources.forEach(r => n(!1, r));
            break;
          case "scopes":
            a.body.scopes.forEach(r => n(!1, r.source));
            break;
          case "setFunctionBreakpoints":
            a.body.breakpoints.forEach(r => n(!1, r.source));
            break;
          case "setBreakpoints":
            a.body.breakpoints.forEach(r => n(!1, r.source));
            break;
          case "disassemble":
            a.body?.instructions.forEach(s => n(!1, s.location));
            break;
          case "locations":
            n(!1, a.body?.source);
            break;
          default:
            break;
        }
        break;
      }
  }
}
T(), T();
function RMe(e) {
  const n = e;
  return !!n && typeof n == "object" && n.$compactCompletionList === 1 && Array.isArray(n.ranges) && Array.isArray(n.suggestions);
}