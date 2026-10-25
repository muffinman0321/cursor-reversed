(e => {
  e.serialize = t => ({
    range: t.range.toJSON(),
    uri: t.uri.toJSON()
  }), e.deserialize = (t, n) => ({
    range: _t.lift(n.range),
    uri: t.asCanonicalUri(Ae.revive(n.uri))
  });
})(cJt || (cJt = {}));
var jvr;
(e => {
  e.serialize = t => ({
    label: t.label,
    uri: t.uri?.toJSON(),
    position: t.position?.toJSON()
  }), e.deserialize = (t, n) => ({
    label: n.label,
    uri: n.uri ? t.asCanonicalUri(Ae.revive(n.uri)) : void 0,
    position: n.position ? Yn.lift(n.position) : void 0
  });
})(jvr || (jvr = {}));
var Vvr;
(e => {
  e.serialize = t => ({
    message: t.message,
    type: 0,
    expected: t.expected,
    actual: t.actual,
    contextValue: t.contextValue,
    location: t.location && cJt.serialize(t.location),
    stackTrace: t.stackTrace?.map(jvr.serialize)
  }), e.deserialize = (t, n) => ({
    message: n.message,
    type: 0,
    expected: n.expected,
    actual: n.actual,
    contextValue: n.contextValue,
    location: n.location && cJt.deserialize(t, n.location),
    stackTrace: n.stackTrace && n.stackTrace.map(i => jvr.deserialize(t, i))
  });
})(Vvr || (Vvr = {}));
var KZo = (e, t) => `${t ? "s" : "e"}${e}`,
  qvr;
(e => {
  e.serialize = t => ({
    message: t.message,
    type: 1,
    offset: t.offset,
    length: t.length,
    location: t.location && cJt.serialize(t.location)
  }), e.deserialize = (t, n) => ({
    message: n.message,
    type: 1,
    offset: n.offset,
    length: n.length,
    location: n.location && cJt.deserialize(t, n.location)
  });
})(qvr || (qvr = {}));
var aOe;
(e => {
  e.serialize = t => t.type === 0 ? Vvr.serialize(t) : qvr.serialize(t), e.deserialize = (t, n) => n.type === 0 ? Vvr.deserialize(t, n) : qvr.deserialize(t, n), e.isDiffable = t => t.type === 0 && t.actual !== void 0 && t.expected !== void 0;
})(aOe || (aOe = {}));
var TWn;
(e => {
  e.serializeWithoutMessages = t => ({
    state: t.state,
    duration: t.duration,
    messages: []
  }), e.serialize = t => ({
    state: t.state,
    duration: t.duration,
    messages: t.messages.map(aOe.serialize)
  }), e.deserialize = (t, n) => ({
    state: n.state,
    duration: n.duration,
    messages: n.messages.map(i => aOe.deserialize(t, i))
  });
})(TWn || (TWn = {}));
var q3p = "\0",
  YZo = (e, t) => e + q3p + t,
  z3p = e => {
    const t = e.indexOf(q3p);
    return {
      ctrlId: e.slice(0, t),
      tagId: e.slice(t + 1)
    };
  },
  EWn;
(e => {
  e.serialize = t => ({
    extId: t.extId,
    label: t.label,
    tags: t.tags,
    busy: t.busy,
    children: void 0,
    uri: t.uri?.toJSON(),
    range: t.range?.toJSON() || null,
    description: t.description,
    error: t.error,
    sortText: t.sortText
  }), e.deserialize = (t, n) => ({
    extId: n.extId,
    label: n.label,
    tags: n.tags,
    busy: n.busy,
    children: void 0,
    uri: n.uri ? t.asCanonicalUri(Ae.revive(n.uri)) : void 0,
    range: n.range ? _t.lift(n.range) : null,
    description: n.description,
    error: n.error,
    sortText: n.sortText
  });
})(EWn || (EWn = {}));
var cSe;
(e => {
  e.serialize = t => ({
    expand: t.expand,
    item: EWn.serialize(t.item)
  }), e.deserialize = (t, n) => ({
    controllerId: RS.root(n.item.extId),
    expand: n.expand,
    item: EWn.deserialize(t, n.item)
  });
})(cSe || (cSe = {}));
var IWn;
(e => {
  e.serialize = t => {
    let n;
    return t.item && (n = {}, t.item.label !== void 0 && (n.label = t.item.label), t.item.tags !== void 0 && (n.tags = t.item.tags), t.item.busy !== void 0 && (n.busy = t.item.busy), t.item.uri !== void 0 && (n.uri = t.item.uri?.toJSON()), t.item.range !== void 0 && (n.range = t.item.range?.toJSON()), t.item.description !== void 0 && (n.description = t.item.description), t.item.error !== void 0 && (n.error = t.item.error), t.item.sortText !== void 0 && (n.sortText = t.item.sortText)), {
      extId: t.extId,
      expand: t.expand,
      item: n
    };
  }, e.deserialize = t => {
    let n;
    return t.item && (n = {}, t.item.label !== void 0 && (n.label = t.item.label), t.item.tags !== void 0 && (n.tags = t.item.tags), t.item.busy !== void 0 && (n.busy = t.item.busy), t.item.range !== void 0 && (n.range = t.item.range ? _t.lift(t.item.range) : null), t.item.description !== void 0 && (n.description = t.item.description), t.item.error !== void 0 && (n.error = t.item.error), t.item.sortText !== void 0 && (n.sortText = t.item.sortText)), {
      extId: t.extId,
      expand: t.expand,
      item: n
    };
  };
})(IWn || (IWn = {}));
var XZo = (e, t) => {
    t.expand !== void 0 && (e.expand = t.expand), t.item !== void 0 && (e.item = e.item ? Object.assign(e.item, t.item) : t.item);
  },
  xWn;
(e => {
  e.serializeWithoutMessages = t => ({
    ...cSe.serialize(t),
    ownComputedState: t.ownComputedState,
    computedState: t.computedState,
    tasks: t.tasks.map(TWn.serializeWithoutMessages)
  }), e.serialize = t => ({
    ...cSe.serialize(t),
    ownComputedState: t.ownComputedState,
    computedState: t.computedState,
    tasks: t.tasks.map(TWn.serialize)
  }), e.deserialize = (t, n) => ({
    ...cSe.deserialize(t, n),
    ownComputedState: n.ownComputedState,
    computedState: n.computedState,
    tasks: n.tasks.map(i => TWn.deserialize(t, i)),
    retired: !0
  });
})(xWn || (xWn = {}));
var ZZo;
(e => {
  e.empty = () => ({
    covered: 0,
    total: 0
  }), e.sum = (t, n) => {
    t.covered += n.covered, t.total += n.total;
  };
})(ZZo || (ZZo = {}));
var QZo;
(e => {
  e.serialize = t => ({
    id: t.id,
    statement: t.statement,
    branch: t.branch,
    declaration: t.declaration,
    testIds: t.testIds,
    uri: t.uri.toJSON()
  }), e.deserialize = (t, n) => ({
    id: n.id,
    statement: n.statement,
    branch: n.branch,
    declaration: n.declaration,
    testIds: n.testIds,
    uri: t.asCanonicalUri(Ae.revive(n.uri))
  }), e.empty = (t, n) => ({
    id: t,
    uri: n,
    statement: ZZo.empty()
  });
})(QZo || (QZo = {}));
function JZo(e) {
  return {
    ...e,
    location: e.location?.toJSON()
  };
}
function eQo(e) {
  return e.location = e.location ? Yn.isIPosition(e.location) ? Yn.lift(e.location) : _t.lift(e.location) : void 0, e;
}
var tQo;
(e => {
  e.serialize = t => t.type === 0 ? Kvr.serialize(t) : Yvr.serialize(t), e.deserialize = t => t.type === 0 ? Kvr.deserialize(t) : Yvr.deserialize(t);
})(tQo || (tQo = {}));
var zvr;
(e => {
  e.serialize = JZo, e.deserialize = eQo;
})(zvr || (zvr = {}));
var Kvr;
(e => {
  e.serialize = JZo, e.deserialize = eQo;
})(Kvr || (Kvr = {}));
var Yvr;
(e => {
  e.serialize = t => ({
    ...JZo(t),
    branches: t.branches?.map(zvr.serialize)
  }), e.deserialize = t => ({
    ...eQo(t),
    branches: t.branches?.map(zvr.deserialize)
  });
})(Yvr || (Yvr = {}));
var Xvr;
(e => {
  e.deserialize = (t, n) => n.op === 0 ? {
    op: n.op,
    item: cSe.deserialize(t, n.item)
  } : n.op === 1 ? {
    op: n.op,
    item: IWn.deserialize(n.item)
  } : n.op === 2 ? {
    op: n.op,
    uri: t.asCanonicalUri(Ae.revive(n.uri)),
    docv: n.docv
  } : n, e.serialize = t => t.op === 0 ? {
    op: t.op,
    item: cSe.serialize(t.item)
  } : t.op === 1 ? {
    op: t.op,
    item: IWn.serialize(t.item)
  } : t;
})(Xvr || (Xvr = {}));
var z9b = class {
  constructor(e) {
    this.uriIdentity = e, this._tags = new Map(), this.items = new Map(), this.roots = new Set(), this.busyControllerCount = 0, this.pendingRootCount = 0, this.tags = this._tags;
  }
  apply(e) {
    const t = this.createChangeCollector();
    for (const n of e) switch (n.op) {
      case 0:
        this.add(cSe.deserialize(this.uriIdentity, n.item), t);
        break;
      case 1:
        this.update(IWn.deserialize(n.item), t);
        break;
      case 3:
        this.remove(n.itemId, t);
        break;
      case 5:
        this.retireTest(n.itemId);
        break;
      case 4:
        this.updatePendingRoots(n.amount);
        break;
      case 6:
        this._tags.set(n.tag.id, n.tag);
        break;
      case 7:
        this._tags.delete(n.id);
        break;
    }
    t.complete?.();
  }
  add(e, t) {
    const n = RS.parentId(e.item.extId)?.toString();
    let i;
    if (!n) i = this.createItem(e), this.roots.add(i), this.items.set(e.item.extId, i);else if (this.items.has(n)) {
      const r = this.items.get(n);
      r.children.add(e.item.extId), i = this.createItem(e, r), this.items.set(e.item.extId, i);
    } else {
      console.error(`Test with unknown parent ID: ${JSON.stringify(e)}`);
      return;
    }
    return t.add?.(i), e.expand === 2 && this.busyControllerCount++, i;
  }
  update(e, t) {
    const n = this.items.get(e.extId);
    if (n) return e.expand !== void 0 && (n.expand === 2 && this.busyControllerCount--, e.expand === 2 && this.busyControllerCount++), XZo(n, e), t.update?.(n), n;
  }
  remove(e, t) {
    const n = this.items.get(e);
    if (!n) return;
    const i = RS.parentId(n.item.extId)?.toString();
    i ? this.items.get(i).children.delete(n.item.extId) : this.roots.delete(n);
    const r = [[e]];
    for (; r.length;) for (const s of r.pop()) {
      const o = this.items.get(s);
      o && (r.push(o.children), this.items.delete(s), t.remove?.(o, o !== n), o.expand === 2 && this.busyControllerCount--);
    }
  }
  retireTest(e) {}
  updatePendingRoots(e) {
    this.pendingRootCount += e;
  }
  createChangeCollector() {
    return {};
  }
};
$i(), mc(), I(), I(), gn(), Ct(), we(), qC();
var AWn = (e, t) => e === t,
  K9b = {
    range: (e, t) => e === t ? !0 : !e || !t ? !1 : e.equalsRange(t),
    busy: AWn,
    label: AWn,
    description: AWn,
    error: AWn,
    sortText: AWn,
    tags: (e, t) => !(e.length !== t.length || e.some(n => !t.includes(n)))
  },
  l_C = Object.entries(K9b),
  Y9b = class extends Error {
    constructor(e) {
      super(`TestItem with ID "${e}" is invalid. Make sure to create it from the createTestItem method.`);
    }
  },
  X9b = new WeakMap(),
  Z9b = e => {
    const t = X9b.get(e);
    if (!t) throw new Y9b(e?.id || "<unknown>");
    return t;
  },
  K3p;
(e => {
  function t(i) {
    const {
        selectionStartLineNumber: r,
        selectionStartColumn: s,
        positionLineNumber: o,
        positionColumn: a
      } = i,
      c = new wT(r - 1, s - 1),
      l = new wT(o - 1, a - 1);
    return new ovr(c, l);
  }
  e.to = t;
  function n(i) {
    const {
      anchor: r,
      active: s
    } = i;
    return {
      selectionStartLineNumber: r.line + 1,
      selectionStartColumn: r.character + 1,
      positionLineNumber: s.line + 1,
      positionColumn: s.character + 1
    };
  }
  e.from = n;
})(K3p || (K3p = {}));
var Yf;
(e => {
  function t(i) {
    if (!i) return;
    const {
      start: r,
      end: s
    } = i;
    return {
      startLineNumber: r.line + 1,
      startColumn: r.character + 1,
      endLineNumber: s.line + 1,
      endColumn: s.character + 1
    };
  }
  e.from = t;
  function n(i) {
    if (!i) return;
    const {
      startLineNumber: r,
      startColumn: s,
      endLineNumber: o,
      endColumn: a
    } = i;
    return new YM(r - 1, s - 1, o - 1, a - 1);
  }
  e.to = n;
})(Yf || (Yf = {}));
var nQo;
(e => {
  function t(i) {
    return {
      uri: i.uri,
      range: Yf.from(i.range)
    };
  }
  e.from = t;
  function n(i) {
    return new pot(Ae.revive(i.uri), Yf.to(i.range));
  }
  e.to = n;
})(nQo || (nQo = {}));
var Y3p;
(e => {
  function t(n) {
    switch (n) {
      case H3t.Comment:
        return aWn.Comment;
      case H3t.Other:
        return aWn.Other;
      case H3t.RegEx:
        return aWn.RegEx;
      case H3t.String:
        return aWn.String;
    }
  }
  e.to = t;
})(Y3p || (Y3p = {}));
var lJt;
(e => {
  function t(i) {
    return new wT(i.lineNumber - 1, i.column - 1);
  }
  e.to = t;
  function n(i) {
    return {
      lineNumber: i.line + 1,
      column: i.character + 1
    };
  }
  e.from = n;
})(lJt || (lJt = {}));
var X3p;
(e => {
  function t(r, s, o) {
    return id(fV(r).map(a => n(a, s, o)));
  }
  e.from = t;
  function n(r, s, o) {
    if (typeof r == "string") return {
      $serialized: !0,
      language: r,
      isBuiltin: o?.isBuiltin
    };
    if (r) return {
      $serialized: !0,
      language: r.language,
      scheme: i(r.scheme, s),
      pattern: lOe.from(r.pattern) ?? void 0,
      exclusive: r.exclusive,
      notebookType: r.notebookType,
      isBuiltin: o?.isBuiltin
    };
  }
  function i(r, s) {
    return s && typeof r == "string" ? s.transformOutgoingScheme(r) : r;
  }
})(X3p || (X3p = {}));
var Zvr;
(e => {
  function t(i) {
    switch (i) {
      case JHn.Unnecessary:
        return 1;
      case JHn.Deprecated:
        return 2;
    }
  }
  e.from = t;
  function n(i) {
    switch (i) {
      case 1:
        return JHn.Unnecessary;
      case 2:
        return JHn.Deprecated;
      default:
        return;
    }
  }
  e.to = n;
})(Zvr || (Zvr = {}));
var Z3p;
(e => {
  function t(i) {
    let r;
    return i.code && (ns(i.code) || R0(i.code) ? r = String(i.code) : r = {
      value: String(i.code.value),
      target: i.code.target
    }), {
      ...Yf.from(i.range),
      message: i.message,
      source: i.source,
      code: r,
      severity: Jvr.from(i.severity),
      relatedInformation: i.relatedInformation && i.relatedInformation.map(Qvr.from),
      tags: Array.isArray(i.tags) ? id(i.tags.map(Zvr.from)) : void 0
    };
  }
  e.from = t;
  function n(i) {
    const r = new lXo(Yf.to(i), i.message, Jvr.to(i.severity));
    return r.source = i.source, r.code = ns(i.code) ? i.code : i.code?.value, r.relatedInformation = i.relatedInformation && i.relatedInformation.map(Qvr.to), r.tags = i.tags && id(i.tags.map(Zvr.to)), r;
  }
  e.to = n;
})(Z3p || (Z3p = {}));
var Qvr;
(e => {
  function t(i) {
    return {
      ...Yf.from(i.location.range),
      message: i.message,
      resource: i.location.uri
    };
  }
  e.from = t;
  function n(i) {
    return new cvr(new pot(i.resource, Yf.to(i)), i.message);
  }
  e.to = n;
})(Qvr || (Qvr = {}));
var Jvr;
(e => {
  function t(i) {
    switch (i) {
      case SIe.Error:
        return ac.Error;
      case SIe.Warning:
        return ac.Warning;
      case SIe.Information:
        return ac.Info;
      case SIe.Hint:
        return ac.Hint;
    }
    return ac.Error;
  }
  e.from = t;
  function n(i) {
    switch (i) {
      case ac.Info:
        return SIe.Information;
      case ac.Warning:
        return SIe.Warning;
      case ac.Error:
        return SIe.Error;
      case ac.Hint:
        return SIe.Hint;
      default:
        return SIe.Error;
    }
  }
  e.to = n;
})(Jvr || (Jvr = {}));
var Q3p;
(e => {
  function t(i) {
    return typeof i == "number" && i >= SXo.One ? i - 1 : i === SXo.Beside ? cb : f1;
  }
  e.from = t;
  function n(i) {
    if (typeof i == "number" && i >= 0) return i + 1;
    throw new Error("invalid 'EditorGroupColumn'");
  }
  e.to = n;
})(Q3p || (Q3p = {}));
var fQ;
(e => {
  function t(a) {
    return a.map(e.from);
  }
  e.fromMany = t;
  function n(a) {
    return a && typeof a == "object" && typeof a.language == "string" && typeof a.value == "string";
  }
  function i(a) {
    let c;
    if (n(a)) {
      const {
        language: h,
        value: p
      } = a;
      c = {
        value: "```" + h + `
` + p + "\n```\n"
      };
    } else YQt.isMarkdownString(a) ? c = {
      value: a.value,
      isTrusted: a.isTrusted,
      supportThemeIcons: a.supportThemeIcons,
      supportHtml: a.supportHtml,
      baseUri: a.baseUri
    } : typeof a == "string" ? c = {
      value: a
    } : c = {
      value: ""
    };
    const l = Object.create(null);
    c.uris = l;
    const u = ({
      href: h
    }) => {
      try {
        let p = Ae.parse(h, !0);
        p = p.with({
          query: r(p.query, l)
        }), l[h] = p;
      } catch {}
      return "";
    };
    return AI.walkTokens(AI.lexer(c.value), h => {
      h.type === "link" ? u({
        href: h.href
      }) : h.type === "image" && typeof h.href == "string" && u(gJc(h.href));
    }), c;
  }
  e.from = i;
  function r(a, c) {
    if (!a) return a;
    let l;
    try {
      l = CY(a);
    } catch {}
    if (!l) return a;
    let u = !1;
    return l = mwi(l, h => {
      if (Ae.isUri(h)) {
        const p = `__uri_${Math.random().toString(16).slice(2, 8)}`;
        return c[p] = h, u = !0, p;
      } else return;
    }), u ? JSON.stringify(l) : a;
  }
  function s(a) {
    const c = new YQt(a.value, a.supportThemeIcons);
    return c.isTrusted = a.isTrusted, c.supportHtml = a.supportHtml, c.baseUri = a.baseUri ? Ae.from(a.baseUri) : void 0, c;
  }
  e.to = s;
  function o(a) {
    if (a) return typeof a == "string" ? a : e.from(a);
  }
  e.fromStrict = o;
})(fQ || (fQ = {}));
function iQo(e) {
  return typeof e > "u" ? e : typeof e == "string" ? Ae.file(e) : e;
}
var uJt;
(e => {
  function t(n) {
    return typeof n > "u" ? n : {
      contentText: n.contentText,
      contentIconPath: n.contentIconPath ? iQo(n.contentIconPath) : void 0,
      border: n.border,
      borderColor: n.borderColor,
      fontStyle: n.fontStyle,
      fontWeight: n.fontWeight,
      textDecoration: n.textDecoration,
      color: n.color,
      backgroundColor: n.backgroundColor,
      margin: n.margin,
      width: n.width,
      height: n.height
    };
  }
  e.from = t;
})(uJt || (uJt = {}));
var e_r;
(e => {
  function t(n) {
    return typeof n > "u" ? n : {
      backgroundColor: n.backgroundColor,
      outline: n.outline,
      outlineColor: n.outlineColor,
      outlineStyle: n.outlineStyle,
      outlineWidth: n.outlineWidth,
      border: n.border,
      borderColor: n.borderColor,
      borderRadius: n.borderRadius,
      borderSpacing: n.borderSpacing,
      borderStyle: n.borderStyle,
      borderWidth: n.borderWidth,
      fontStyle: n.fontStyle,
      fontWeight: n.fontWeight,
      textDecoration: n.textDecoration,
      cursor: n.cursor,
      color: n.color,
      opacity: n.opacity,
      letterSpacing: n.letterSpacing,
      gutterIconPath: n.gutterIconPath ? iQo(n.gutterIconPath) : void 0,
      gutterIconSize: n.gutterIconSize,
      overviewRulerColor: n.overviewRulerColor,
      before: n.before ? uJt.from(n.before) : void 0,
      after: n.after ? uJt.from(n.after) : void 0
    };
  }
  e.from = t;
})(e_r || (e_r = {}));
var rQo;
(e => {
  function t(n) {
    if (typeof n > "u") return n;
    switch (n) {
      case nWn.OpenOpen:
        return 0;
      case nWn.ClosedClosed:
        return 1;
      case nWn.OpenClosed:
        return 2;
      case nWn.ClosedOpen:
        return 3;
    }
  }
  e.from = t;
})(rQo || (rQo = {}));
var J3p;
(e => {
  function t(n) {
    return {
      isWholeLine: n.isWholeLine,
      rangeBehavior: n.rangeBehavior ? rQo.from(n.rangeBehavior) : void 0,
      overviewRulerLane: n.overviewRulerLane,
      light: n.light ? e_r.from(n.light) : void 0,
      dark: n.dark ? e_r.from(n.dark) : void 0,
      backgroundColor: n.backgroundColor,
      outline: n.outline,
      outlineColor: n.outlineColor,
      outlineStyle: n.outlineStyle,
      outlineWidth: n.outlineWidth,
      border: n.border,
      borderColor: n.borderColor,
      borderRadius: n.borderRadius,
      borderSpacing: n.borderSpacing,
      borderStyle: n.borderStyle,
      borderWidth: n.borderWidth,
      fontStyle: n.fontStyle,
      fontWeight: n.fontWeight,
      textDecoration: n.textDecoration,
      cursor: n.cursor,
      color: n.color,
      opacity: n.opacity,
      letterSpacing: n.letterSpacing,
      gutterIconPath: n.gutterIconPath ? iQo(n.gutterIconPath) : void 0,
      gutterIconSize: n.gutterIconSize,
      overviewRulerColor: n.overviewRulerColor,
      before: n.before ? uJt.from(n.before) : void 0,
      after: n.after ? uJt.from(n.after) : void 0
    };
  }
  e.from = t;
})(J3p || (J3p = {}));
var aWe;
(e => {
  function t(i) {
    return {
      text: i.newText,
      eol: i.newEol && s_r.from(i.newEol),
      range: Yf.from(i.range)
    };
  }
  e.from = t;
  function n(i) {
    const r = new yIe(Yf.to(i.range), i.text);
    return r.newEol = typeof i.eol > "u" ? void 0 : s_r.to(i.eol), r;
  }
  e.to = n;
})(aWe || (aWe = {}));
var eBp;
(e => {
  function t(i, r) {
    const s = {
      edits: []
    };
    if (i instanceof avr) {
      const o = new UO();
      for (const a of i._allEntries()) a._type === ZIt.File && Ae.isUri(a.to) && a.from === void 0 && o.add(a.to);
      for (const a of i._allEntries()) if (a._type === ZIt.File) {
        let c;
        a.options?.contents && (ArrayBuffer.isView(a.options.contents) ? c = {
          type: "base64",
          value: vx(Ai.wrap(a.options.contents))
        } : c = {
          type: "dataTransferItem",
          id: a.options.contents._itemId
        }), s.edits.push({
          oldResource: a.from,
          newResource: a.to,
          options: {
            ...a.options,
            contents: c
          },
          metadata: a.metadata
        });
      } else a._type === ZIt.Text ? s.edits.push({
        resource: a.uri,
        textEdit: aWe.from(a.edit),
        versionId: o.has(a.uri) ? void 0 : r?.getTextDocumentVersion(a.uri),
        metadata: a.metadata
      }) : a._type === ZIt.Snippet ? s.edits.push({
        resource: a.uri,
        textEdit: {
          range: Yf.from(a.range),
          text: a.edit.value,
          insertAsSnippet: !0,
          keepWhitespace: a.keepWhitespace
        },
        versionId: o.has(a.uri) ? void 0 : r?.getTextDocumentVersion(a.uri),
        metadata: a.metadata
      }) : a._type === ZIt.Cell ? s.edits.push({
        metadata: a.metadata,
        resource: a.uri,
        cellEdit: a.edit,
        notebookVersionId: r?.getNotebookDocumentVersion(a.uri)
      }) : a._type === ZIt.CellReplace && s.edits.push({
        metadata: a.metadata,
        resource: a.uri,
        notebookVersionId: r?.getNotebookDocumentVersion(a.uri),
        cellEdit: {
          editType: SZi.Replace,
          index: a.index,
          count: a.count,
          cells: a.cells.map(hJt.from)
        }
      });
    }
    return s;
  }
  e.from = t;
  function n(i) {
    const r = new avr(),
      s = new $c();
    for (const o of i.edits) if (o.textEdit) {
      const a = o,
        c = Ae.revive(a.resource),
        l = Yf.to(a.textEdit.range),
        u = a.textEdit.text,
        h = a.textEdit.insertAsSnippet;
      let p;
      h ? p = uFp.replace(l, new rOe(u)) : p = yIe.replace(l, u);
      const g = s.get(c);
      g ? g.push(p) : s.set(c, [p]);
    } else r.renameFile(Ae.revive(o.oldResource), Ae.revive(o.newResource), o.options);
    for (const [o, a] of s) r.set(o, a);
    return r;
  }
  e.to = n;
})(eBp || (eBp = {}));
var cOe;
(e => {
  const t = Object.create(null);
  t[XM.File] = wM.File, t[XM.Module] = wM.Module, t[XM.Namespace] = wM.Namespace, t[XM.Package] = wM.Package, t[XM.Class] = wM.Class, t[XM.Method] = wM.Method, t[XM.Property] = wM.Property, t[XM.Field] = wM.Field, t[XM.Constructor] = wM.Constructor, t[XM.Enum] = wM.Enum, t[XM.Interface] = wM.Interface, t[XM.Function] = wM.Function, t[XM.Variable] = wM.Variable, t[XM.Constant] = wM.Constant, t[XM.String] = wM.String, t[XM.Number] = wM.Number, t[XM.Boolean] = wM.Boolean, t[XM.Array] = wM.Array, t[XM.Object] = wM.Object, t[XM.Key] = wM.Key, t[XM.Null] = wM.Null, t[XM.EnumMember] = wM.EnumMember, t[XM.Struct] = wM.Struct, t[XM.Event] = wM.Event, t[XM.Operator] = wM.Operator, t[XM.TypeParameter] = wM.TypeParameter;
  function n(r) {
    return typeof t[r] == "number" ? t[r] : wM.Property;
  }
  e.from = n;
  function i(r) {
    for (const s in t) if (t[s] === r) return Number(s);
    return XM.Property;
  }
  e.to = i;
})(cOe || (cOe = {}));
var fot;
(e => {
  function t(i) {
    switch (i) {
      case mXo.Deprecated:
        return Vwi.Deprecated;
    }
  }
  e.from = t;
  function n(i) {
    switch (i) {
      case Vwi.Deprecated:
        return mXo.Deprecated;
    }
  }
  e.to = n;
})(fot || (fot = {}));
var tBp;
(e => {
  function t(i) {
    return {
      name: i.name,
      kind: cOe.from(i.kind),
      tags: i.tags && i.tags.map(fot.from),
      containerName: i.containerName,
      location: dJt.from(i.location)
    };
  }
  e.from = t;
  function n(i) {
    const r = new lvr(i.name, cOe.to(i.kind), i.containerName, dJt.to(i.location));
    return r.tags = i.tags && i.tags.map(fot.to), r;
  }
  e.to = n;
})(tBp || (tBp = {}));
var nBp;
(e => {
  function t(i) {
    const r = {
      name: i.name || "!!MISSING: name!!",
      detail: i.detail,
      range: Yf.from(i.range),
      selectionRange: Yf.from(i.selectionRange),
      kind: cOe.from(i.kind),
      tags: i.tags?.map(fot.from) ?? []
    };
    return i.children && (r.children = i.children.map(t)), r;
  }
  e.from = t;
  function n(i) {
    const r = new eWn(i.name, i.detail, cOe.to(i.kind), Yf.to(i.range), Yf.to(i.selectionRange));
    return iy(i.tags) && (r.tags = i.tags.map(fot.to)), i.children && (r.children = i.children.map(n)), r;
  }
  e.to = n;
})(nBp || (nBp = {}));
var t_r;
(e => {
  function t(i) {
    const r = new VBb(cOe.to(i.kind), i.name, i.detail || "", Ae.revive(i.uri), Yf.to(i.range), Yf.to(i.selectionRange));
    return r._sessionId = i._sessionId, r._itemId = i._itemId, r;
  }
  e.to = t;
  function n(i, r, s) {
    if (r = r ?? i._sessionId, s = s ?? i._itemId, r === void 0 || s === void 0) throw new Error("invalid item");
    return {
      _sessionId: r,
      _itemId: s,
      name: i.name,
      detail: i.detail,
      kind: cOe.from(i.kind),
      uri: i.uri,
      range: Yf.from(i.range),
      selectionRange: Yf.from(i.selectionRange),
      tags: i.tags?.map(fot.from)
    };
  }
  e.from = n;
})(t_r || (t_r = {}));
var iBp;
(e => {
  function t(n) {
    return new qBb(t_r.to(n.from), n.fromRanges.map(i => Yf.to(i)));
  }
  e.to = t;
})(iBp || (iBp = {}));
var rBp;
(e => {
  function t(n) {
    return new zBb(t_r.to(n.to), n.fromRanges.map(i => Yf.to(i)));
  }
  e.to = t;
})(rBp || (rBp = {}));
var dJt;
(e => {
  function t(i) {
    return {
      range: i.range && Yf.from(i.range),
      uri: i.uri
    };
  }
  e.from = t;
  function n(i) {
    return new pot(Ae.revive(i.uri), Yf.to(i.range));
  }
  e.to = n;
})(dJt || (dJt = {}));
var sBp;
(e => {
  function t(i) {
    const r = i,
      s = i;
    return {
      originSelectionRange: r.originSelectionRange ? Yf.from(r.originSelectionRange) : void 0,
      uri: r.targetUri ? r.targetUri : s.uri,
      range: Yf.from(r.targetRange ? r.targetRange : s.range),
      targetSelectionRange: r.targetSelectionRange ? Yf.from(r.targetSelectionRange) : void 0
    };
  }
  e.from = t;
  function n(i) {
    return {
      targetUri: Ae.revive(i.uri),
      targetRange: Yf.to(i.range),
      targetSelectionRange: i.targetSelectionRange ? Yf.to(i.targetSelectionRange) : void 0,
      originSelectionRange: i.originSelectionRange ? Yf.to(i.originSelectionRange) : void 0
    };
  }
  e.to = n;
})(sBp || (sBp = {}));
var oBp;
(e => {
  function t(i) {
    return {
      range: Yf.from(i.range),
      contents: fQ.fromMany(i.contents),
      canIncreaseVerbosity: i.canIncreaseVerbosity,
      canDecreaseVerbosity: i.canDecreaseVerbosity
    };
  }
  e.from = t;
  function n(i) {
    const r = i.contents.map(fQ.to),
      s = Yf.to(i.range),
      o = i.canIncreaseVerbosity,
      a = i.canDecreaseVerbosity;
    return new dXo(r, s, o, a);
  }
  e.to = n;
})(oBp || (oBp = {}));
var aBp;
(e => {
  function t(i) {
    return {
      range: Yf.from(i.range),
      expression: i.expression
    };
  }
  e.from = t;
  function n(i) {
    return new DXo(Yf.to(i.range), i.expression);
  }
  e.to = n;
})(aBp || (aBp = {}));
var cBp;
(e => {
  function t(i) {
    if (i instanceof PXo) return {
      type: "text",
      range: Yf.from(i.range),
      text: i.text
    };
    if (i instanceof LXo) return {
      type: "variable",
      range: Yf.from(i.range),
      variableName: i.variableName,
      caseSensitiveLookup: i.caseSensitiveLookup
    };
    if (i instanceof NXo) return {
      type: "expression",
      range: Yf.from(i.range),
      expression: i.expression
    };
    throw new Error("Unknown 'InlineValue' type");
  }
  e.from = t;
  function n(i) {
    switch (i.type) {
      case "text":
        return {
          range: Yf.to(i.range),
          text: i.text
        };
      case "variable":
        return {
          range: Yf.to(i.range),
          variableName: i.variableName,
          caseSensitiveLookup: i.caseSensitiveLookup
        };
      case "expression":
        return {
          range: Yf.to(i.range),
          expression: i.expression
        };
    }
  }
  e.to = n;
})(cBp || (cBp = {}));
var lBp;
(e => {
  function t(i) {
    return {
      frameId: i.frameId,
      stoppedLocation: Yf.from(i.stoppedLocation)
    };
  }
  e.from = t;
  function n(i) {
    return new OXo(i.frameId, Yf.to(i.stoppedLocation));
  }
  e.to = n;
})(lBp || (lBp = {}));
var n_r;
(e => {
  function t(i) {
    return {
      range: Yf.from(i.range),
      kind: i.kind
    };
  }
  e.from = t;
  function n(i) {
    return new hXo(Yf.to(i.range), i.kind);
  }
  e.to = n;
})(n_r || (n_r = {}));
var uBp;
(e => {
  function t(i) {
    return {
      uri: i.uri,
      highlights: i.highlights.map(n_r.from)
    };
  }
  e.from = t;
  function n(i) {
    return new pXo(Ae.revive(i.uri), i.highlights.map(n_r.to));
  }
  e.to = n;
})(uBp || (uBp = {}));
var sQo;
(e => {
  function t(n) {
    switch (n) {
      case jYe.TriggerCharacter:
        return uvr.TriggerCharacter;
      case jYe.TriggerForIncompleteCompletions:
        return uvr.TriggerForIncompleteCompletions;
      case jYe.Invoke:
      default:
        return uvr.Invoke;
    }
  }
  e.to = t;
})(sQo || (sQo = {}));
var dBp;
(e => {
  function t(n) {
    return {
      triggerKind: sQo.to(n.triggerKind),
      triggerCharacter: n.triggerCharacter
    };
  }
  e.to = t;
})(dBp || (dBp = {}));
var oQo;
(e => {
  function t(i) {
    switch (i) {
      case bXo.Deprecated:
        return Syn.Deprecated;
    }
  }
  e.from = t;
  function n(i) {
    switch (i) {
      case Syn.Deprecated:
        return bXo.Deprecated;
    }
  }
  e.to = n;
})(oQo || (oQo = {}));
var aQo;
(e => {
  const t = new Map([[Yv.Method, nf.Method], [Yv.Function, nf.Function], [Yv.Constructor, nf.Constructor], [Yv.Field, nf.Field], [Yv.Variable, nf.Variable], [Yv.Class, nf.Class], [Yv.Interface, nf.Interface], [Yv.Struct, nf.Struct], [Yv.Module, nf.Module], [Yv.Property, nf.Property], [Yv.Unit, nf.Unit], [Yv.Value, nf.Value], [Yv.Constant, nf.Constant], [Yv.Enum, nf.Enum], [Yv.EnumMember, nf.EnumMember], [Yv.Keyword, nf.Keyword], [Yv.Snippet, nf.Snippet], [Yv.Text, nf.Text], [Yv.Color, nf.Color], [Yv.File, nf.File], [Yv.Reference, nf.Reference], [Yv.Folder, nf.Folder], [Yv.Event, nf.Event], [Yv.Operator, nf.Operator], [Yv.TypeParameter, nf.TypeParameter], [Yv.Issue, nf.Issue], [Yv.User, nf.User]]);
  function n(s) {
    return t.get(s) ?? nf.Property;
  }
  e.from = n;
  const i = new Map([[nf.Method, Yv.Method], [nf.Function, Yv.Function], [nf.Constructor, Yv.Constructor], [nf.Field, Yv.Field], [nf.Variable, Yv.Variable], [nf.Class, Yv.Class], [nf.Interface, Yv.Interface], [nf.Struct, Yv.Struct], [nf.Module, Yv.Module], [nf.Property, Yv.Property], [nf.Unit, Yv.Unit], [nf.Value, Yv.Value], [nf.Constant, Yv.Constant], [nf.Enum, Yv.Enum], [nf.EnumMember, Yv.EnumMember], [nf.Keyword, Yv.Keyword], [nf.Snippet, Yv.Snippet], [nf.Text, Yv.Text], [nf.Color, Yv.Color], [nf.File, Yv.File], [nf.Reference, Yv.Reference], [nf.Folder, Yv.Folder], [nf.Event, Yv.Event], [nf.Operator, Yv.Operator], [nf.TypeParameter, Yv.TypeParameter], [nf.User, Yv.User], [nf.Issue, Yv.Issue]]);
  function r(s) {
    return i.get(s) ?? Yv.Property;
  }
  e.to = r;
})(aQo || (aQo = {}));
var hBp;
(e => {
  function t(n, i) {
    const r = new yXo(n.label);
    return r.insertText = n.insertText, r.kind = aQo.to(n.kind), r.tags = n.tags?.map(oQo.to), r.detail = n.detail, r.documentation = JT(n.documentation) ? fQ.to(n.documentation) : n.documentation, r.sortText = n.sortText, r.filterText = n.filterText, r.preselect = n.preselect, r.commitCharacters = n.commitCharacters, _t.isIRange(n.range) ? r.range = Yf.to(n.range) : typeof n.range == "object" && (r.range = {
      inserting: Yf.to(n.range.insert),
      replacing: Yf.to(n.range.replace)
    }), r.keepWhitespace = typeof n.insertTextRules > "u" ? !1 : !!(n.insertTextRules & kyn.KeepWhitespace), typeof n.insertTextRules < "u" && n.insertTextRules & kyn.InsertAsSnippet ? r.insertText = new rOe(n.insertText) : (r.insertText = n.insertText, r.textEdit = r.range instanceof YM ? new yIe(r.range, r.insertText) : void 0), n.additionalTextEdits && n.additionalTextEdits.length > 0 && (r.additionalTextEdits = n.additionalTextEdits.map(s => aWe.to(s))), r.command = i && n.command ? i.fromInternal(n.command) : void 0, r;
  }
  e.to = t;
})(hBp || (hBp = {}));
var i_r;
(e => {
  function t(i) {
    if (typeof i.label != "string" && !Array.isArray(i.label)) throw new TypeError("Invalid label");
    return {
      label: i.label,
      documentation: fQ.fromStrict(i.documentation)
    };
  }
  e.from = t;
  function n(i) {
    return {
      label: i.label,
      documentation: JT(i.documentation) ? fQ.to(i.documentation) : i.documentation
    };
  }
  e.to = n;
})(i_r || (i_r = {}));
var r_r;
(e => {
  function t(i) {
    return {
      label: i.label,
      documentation: fQ.fromStrict(i.documentation),
      parameters: Array.isArray(i.parameters) ? i.parameters.map(i_r.from) : [],
      activeParameter: i.activeParameter
    };
  }
  e.from = t;
  function n(i) {
    return {
      label: i.label,
      documentation: JT(i.documentation) ? fQ.to(i.documentation) : i.documentation,
      parameters: Array.isArray(i.parameters) ? i.parameters.map(i_r.to) : [],
      activeParameter: i.activeParameter
    };
  }
  e.to = n;
})(r_r || (r_r = {}));
var pBp;
(e => {
  function t(i) {
    return {
      activeSignature: i.activeSignature,
      activeParameter: i.activeParameter,
      signatures: Array.isArray(i.signatures) ? i.signatures.map(r_r.from) : []
    };
  }
  e.from = t;
  function n(i) {
    return {
      activeSignature: i.activeSignature,
      activeParameter: i.activeParameter,
      signatures: Array.isArray(i.signatures) ? i.signatures.map(r_r.to) : []
    };
  }
  e.to = n;
})(pBp || (pBp = {}));
var mBp;
(e => {
  function t(n, i) {
    const r = new _Xo(lJt.to(i.position), typeof i.label == "string" ? i.label : i.label.map(cQo.to.bind(void 0, n)), i.kind && lQo.to(i.kind));
    return r.textEdits = i.textEdits && i.textEdits.map(aWe.to), r.tooltip = JT(i.tooltip) ? fQ.to(i.tooltip) : i.tooltip, r.paddingLeft = i.paddingLeft, r.paddingRight = i.paddingRight, r;
  }
  e.to = t;
})(mBp || (mBp = {}));
var cQo;
(e => {
  function t(n, i) {
    const r = new vXo(i.label);
    return r.tooltip = JT(i.tooltip) ? fQ.to(i.tooltip) : i.tooltip, qwi.is(i.command) && (r.command = n.fromInternal(i.command)), i.location && (r.location = dJt.to(i.location)), r;
  }
  e.to = t;
})(cQo || (cQo = {}));
var lQo;
(e => {
  function t(i) {
    return i;
  }
  e.from = t;
  function n(i) {
    return i;
  }
  e.to = n;
})(lQo || (lQo = {}));
var gBp;
(e => {
  function t(i) {
    return {
      range: Yf.from(i.range),
      url: i.target,
      tooltip: i.tooltip
    };
  }
  e.from = t;
  function n(i) {
    let r;
    if (i.url) try {
      r = typeof i.url == "string" ? Ae.parse(i.url, !0) : Ae.revive(i.url);
    } catch {}
    const s = new CXo(Yf.to(i.range), r);
    return s.tooltip = i.tooltip, s;
  }
  e.to = n;
})(gBp || (gBp = {}));
var fBp;
(e => {
  function t(i) {
    const r = new TXo(i.label);
    return i.textEdit && (r.textEdit = aWe.to(i.textEdit)), i.additionalTextEdits && (r.additionalTextEdits = i.additionalTextEdits.map(s => aWe.to(s))), r;
  }
  e.to = t;
  function n(i) {
    return {
      label: i.label,
      textEdit: i.textEdit ? aWe.from(i.textEdit) : void 0,
      additionalTextEdits: i.additionalTextEdits ? i.additionalTextEdits.map(r => aWe.from(r)) : void 0
    };
  }
  e.from = n;
})(fBp || (fBp = {}));
var vBp;
(e => {
  function t(i) {
    return new hvr(i[0], i[1], i[2], i[3]);
  }
  e.to = t;
  function n(i) {
    return [i.red, i.green, i.blue, i.alpha];
  }
  e.from = n;
})(vBp || (vBp = {}));
var _Bp;
(e => {
  function t(i) {
    return {
      range: Yf.from(i.range)
    };
  }
  e.from = t;
  function n(i) {
    return new fXo(Yf.to(i.range));
  }
  e.to = n;
})(_Bp || (_Bp = {}));
var bBp;
(e => {
  function t(n) {
    switch (n) {
      case 2:
        return dvr.AfterDelay;
      case 1:
        return dvr.Manual;
      case 3:
      case 4:
        return dvr.FocusOut;
    }
  }
  e.to = t;
})(bBp || (bBp = {}));
var yBp;