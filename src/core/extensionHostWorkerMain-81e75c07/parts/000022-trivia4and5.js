function trivia4and5(e, a, n, t) {
  const s = sep === posix.sep,
    r = s ? e : e.replace(ALL_FORWARD_SLASHES, sep),
    o = sep + r,
    i = posix.sep + e;
  let l;
  return n ? l = function (m, d) {
    return typeof m == "string" && (t.equals(m, r) || t.endsWith(m, o) || !s && (t.equals(m, e) || t.endsWith(m, i))) ? a : null;
  } : l = function (m, d) {
    return typeof m == "string" && (t.equals(m, r) || !s && t.equals(m, e)) ? a : null;
  }, l.allPaths = [(n ? "*/" : "./") + e], l;
}
function toRegExp(e, a) {
  try {
    const n = new RegExp(`^${parseRegExp(e)}$`, a.ignoreCase ? "i" : void 0);
    return function (t) {
      return n.lastIndex = 0, typeof t == "string" && n.test(t) ? e : null;
    };
  } catch {
    return NULL;
  }
}
function match(e, a, n) {
  return !e || typeof a != "string" ? !1 : typeof n == "function" ? parse4(e)(a, void 0, n) : parse4(e, n)(a);
}
function parse4(e, a = {}) {
  if (!e) return FALSE;
  if (typeof e == "string" || isRelativePattern(e)) {
    const n = parsePattern(e, a);
    if (n === NULL) return FALSE;
    const t = function (s, r) {
      return !!n(s, r);
    };
    return n.allBasenames && (t.allBasenames = n.allBasenames), n.allPaths && (t.allPaths = n.allPaths), t;
  }
  return parsedExpression(e, a);
}
function isRelativePattern(e) {
  const a = e;
  return a ? typeof a.base == "string" && typeof a.pattern == "string" : !1;
}
function parsedExpression(e, a) {
  const n = aggregateBasenameMatches(Object.getOwnPropertyNames(e).map(i => parseExpressionPattern(i, e[i], a)).filter(i => i !== NULL)),
    t = n.length;
  if (!t) return NULL;
  if (!n.some(i => !!i.requiresSiblings)) {
    if (t === 1) return n[0];
    const i = function (d, c) {
        for (let u = 0, _ = n.length; u < _; u++) {
          const T = n[u](d, c);
          if (typeof T == "string") return T;
        }
        return null;
      },
      l = n.find(d => !!d.allBasenames);
    l && (i.allBasenames = l.allBasenames);
    const m = n.reduce((d, c) => c.allPaths ? d.concat(c.allPaths) : d, []);
    return m.length && (i.allPaths = m), i;
  }
  const s = function (i, l, m) {
      let d, c;
      for (let u = 0, _ = n.length; u < _; u++) {
        const T = n[u];
        T.requiresSiblings && m && (l || (l = basename(i)), d || (d = l.substr(0, l.length - extname(i).length)));
        const v = T(i, l, d, m);
        if (typeof v == "string") return v;
        isThenable(v) && (c || (c = []), c.push(v));
      }
      return c ? (async () => {
        for (const u of c) {
          const _ = await u;
          if (typeof _ == "string") return _;
        }
        return null;
      })() : null;
    },
    r = n.find(i => !!i.allBasenames);
  r && (s.allBasenames = r.allBasenames);
  const o = n.reduce((i, l) => l.allPaths ? i.concat(l.allPaths) : i, []);
  return o.length && (s.allPaths = o), s;
}
function parseExpressionPattern(e, a, n) {
  if (a === !1) return NULL;
  const t = parsePattern(e, n);
  if (t === NULL) return NULL;
  if (typeof a == "boolean") return t;
  if (a) {
    const s = a.when;
    if (typeof s == "string") {
      const r = (o, i, l, m) => {
        if (!m || !t(o, i)) return null;
        const d = s.replace("$(basename)", () => l),
          c = m(d);
        return isThenable(c) ? c.then(u => u ? e : null) : c ? e : null;
      };
      return r.requiresSiblings = !0, r;
    }
  }
  return t;
}
function aggregateBasenameMatches(e, a) {
  const n = e.filter(i => !!i.basenames);
  if (n.length < 2) return e;
  const t = n.reduce((i, l) => {
    const m = l.basenames;
    return m ? i.concat(m) : i;
  }, []);
  let s;
  if (a) {
    s = [];
    for (let i = 0, l = t.length; i < l; i++) s.push(a);
  } else s = n.reduce((i, l) => {
    const m = l.patterns;
    return m ? i.concat(m) : i;
  }, []);
  const r = function (i, l) {
    if (typeof i != "string") return null;
    if (!l) {
      let d;
      for (d = i.length; d > 0; d--) {
        const c = i.charCodeAt(d - 1);
        if (c === 47 || c === 92) break;
      }
      l = i.substr(d);
    }
    const m = t.indexOf(l);
    return m !== -1 ? s[m] : null;
  };
  r.basenames = t, r.patterns = s, r.allBasenames = t;
  const o = e.filter(i => !i.basenames);
  return o.push(r), o;
}
var INotebookDocumentService = createDecorator("notebookDocumentService"),
  _lengths = ["W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f"],
  _padRegexp = new RegExp(`^[${_lengths.join("")}]+`),
  _radix = 7;
function parse5(e) {
  if (e.scheme !== Schemas.vscodeNotebookCell) return;
  const a = e.fragment.indexOf("s");
  if (a < 0) return;
  const n = parseInt(e.fragment.substring(0, a).replace(_padRegexp, ""), _radix),
    t = decodeBase64(e.fragment.substring(a + 1)).toString();
  if (!isNaN(n)) return {
    handle: n,
    notebook: e.with({
      scheme: t,
      fragment: null
    })
  };
}
function generate(e, a) {
  const n = a.toString(_radix),
    s = `${n.length < _lengths.length ? _lengths[n.length - 1] : "z"}${n}s${encodeBase64(VSBuffer.fromString(e.scheme), !0, !0)}`;
  return e.with({
    scheme: Schemas.vscodeNotebookCell,
    fragment: s
  });
}
function parseMetadataUri(e) {
  if (e.scheme !== Schemas.vscodeNotebookMetadata) return;
  const a = decodeBase64(e.fragment).toString();
  return e.with({
    scheme: a,
    fragment: null
  });
}
function generateMetadataUri(e) {
  const a = `${encodeBase64(VSBuffer.fromString(e.scheme), !0, !0)}`;
  return e.with({
    scheme: Schemas.vscodeNotebookMetadata,
    fragment: a
  });
}
function extractCellOutputDetails(e) {
  if (e.scheme !== Schemas.vscodeNotebookCellOutput) return;
  const a = new URLSearchParams(e.query),
    n = a.get("openIn");
  if (!n) return;
  const t = a.get("outputId") ?? void 0,
    s = parse5(e.with({
      scheme: Schemas.vscodeNotebookCell,
      query: null
    })),
    r = a.get("outputIndex") ? parseInt(a.get("outputIndex") || "", 10) : void 0;
  return {
    notebook: s ? s.notebook : e.with({
      scheme: a.get("notebookScheme") || Schemas.file,
      fragment: null,
      query: null
    }),
    openIn: n,
    outputId: t,
    outputIndex: r,
    cellHandle: s?.handle,
    cellFragment: e.fragment
  };
}
var NotebookDocumentWorkbenchService = class {
  constructor() {
    this._documents = new ResourceMap();
  }
  getNotebook(e) {
    if (e.scheme === Schemas.vscodeNotebookCell) {
      const a = parse5(e);
      if (a) {
        const n = this._documents.get(a.notebook);
        if (n) return n;
      }
    }
    if (e.scheme === Schemas.vscodeNotebookCellOutput) {
      const a = extractCellOutputDetails(e);
      if (a) {
        const n = this._documents.get(a.notebook);
        if (n) return n;
      }
    }
    return this._documents.get(e);
  }
  addNotebookDocument(e) {
    this._documents.set(e.uri, e);
  }
  removeNotebookDocument(e) {
    this._documents.delete(e.uri);
  }
};
registerSingleton(INotebookDocumentService, NotebookDocumentWorkbenchService, 1);
var CellKind = (e => (e[e.Markup = 1] = "Markup", e[e.Code = 2] = "Code", e))(CellKind || {}),
  NOTEBOOK_DISPLAY_ORDER = ["application/json", "application/javascript", "text/html", "image/svg+xml", Mimes.latex, Mimes.markdown, "image/png", "image/jpeg", Mimes.text],
  ACCESSIBLE_NOTEBOOK_DISPLAY_ORDER = [Mimes.latex, Mimes.markdown, "application/json", "text/html", "image/svg+xml", "image/png", "image/jpeg", Mimes.text],
  NotebookCellExecutionState = (e => (e[e.Unconfirmed = 1] = "Unconfirmed", e[e.Pending = 2] = "Pending", e[e.Executing = 3] = "Executing", e))(NotebookCellExecutionState || {}),
  NotebookCellsChangeType = (e => (e[e.ModelChange = 1] = "ModelChange", e[e.Move = 2] = "Move", e[e.ChangeCellLanguage = 5] = "ChangeCellLanguage", e[e.Initialize = 6] = "Initialize", e[e.ChangeCellMetadata = 7] = "ChangeCellMetadata", e[e.Output = 8] = "Output", e[e.OutputItem = 9] = "OutputItem", e[e.ChangeCellContent = 10] = "ChangeCellContent", e[e.ChangeDocumentMetadata = 11] = "ChangeDocumentMetadata", e[e.ChangeCellInternalMetadata = 12] = "ChangeCellInternalMetadata", e[e.ChangeCellMime = 13] = "ChangeCellMime", e[e.Unknown = 100] = "Unknown", e))(NotebookCellsChangeType || {}),
  CellEditType = (e => (e[e.Replace = 1] = "Replace", e[e.Output = 2] = "Output", e[e.Metadata = 3] = "Metadata", e[e.CellLanguage = 4] = "CellLanguage", e[e.DocumentMetadata = 5] = "DocumentMetadata", e[e.Move = 6] = "Move", e[e.OutputItems = 7] = "OutputItems", e[e.PartialMetadata = 8] = "PartialMetadata", e[e.PartialInternalMetadata = 9] = "PartialInternalMetadata", e))(CellEditType || {}),
  NotebookMetadataUri;
(e => {
  e.scheme = Schemas.vscodeNotebookMetadata;
  function a(t) {
    return generateMetadataUri(t);
  }
  e.generate = a;
  function n(t) {
    return parseMetadataUri(t);
  }
  e.parse = n;
})(NotebookMetadataUri || (NotebookMetadataUri = {}));
var CellUri;
(e => {
  e.scheme = Schemas.vscodeNotebookCell;
  function a(l, m) {
    return generate(l, m);
  }
  e.generate = a;
  function n(l) {
    return parse5(l);
  }
  e.parse = n;
  function t(l, m) {
    return l.with({
      scheme: Schemas.vscodeNotebookCellOutput,
      query: new URLSearchParams({
        openIn: "editor",
        outputId: m ?? "",
        notebookScheme: l.scheme !== Schemas.file ? l.scheme : ""
      }).toString()
    });
  }
  e.generateCellOutputUriWithId = t;
  function s(l, m, d) {
    return l.with({
      scheme: Schemas.vscodeNotebookCellOutput,
      fragment: m.fragment,
      query: new URLSearchParams({
        openIn: "notebook",
        outputIndex: String(d)
      }).toString()
    });
  }
  e.generateCellOutputUriWithIndex = s;
  function r(l) {
    return extractCellOutputDetails(l);
  }
  e.parseCellOutputUri = r;
  function o(l, m, d) {
    return e.generate(l, m).with({
      scheme: d
    });
  }
  e.generateCellPropertyUri = o;
  function i(l, m) {
    if (l.scheme === m) return e.parse(l.with({
      scheme: e.scheme
    }));
  }
  e.parseCellPropertyUri = i;
})(CellUri || (CellUri = {}));
var NOTEBOOK_EDITOR_CURSOR_BOUNDARY = new RawContextKey("notebookEditorCursorAtBoundary", "none"),
  NOTEBOOK_EDITOR_CURSOR_LINE_BOUNDARY = new RawContextKey("notebookEditorCursorAtLineBoundary", "none"),
  CellStatusbarAlignment = (e => (e[e.Left = 1] = "Left", e[e.Right = 2] = "Right", e))(CellStatusbarAlignment || {}),
  _NotebookWorkingCopyTypeIdentifier = class bn {
    static create(a, n) {
      return `${bn._prefix}${a}/${n ?? a}`;
    }
    static parse(a) {
      if (a.startsWith(bn._prefix)) {
        const n = a.substring(bn._prefix.length).split("/");
        if (n.length === 2) return {
          notebookType: n[0],
          viewType: n[1]
        };
      }
    }
  };
_NotebookWorkingCopyTypeIdentifier._prefix = "notebook/";
function isTextStreamMime(e) {
  return ["application/vnd.code.notebook.stdout", "application/vnd.code.notebook.stderr"].includes(e);
}
var textDecoder2 = new TextDecoder();
function compressOutputItemStreams(e) {
  const a = [];
  let n = !1;
  for (const o of e) (a.length === 0 || n) && (a.push(o), n = !0);
  let t = compressStreamBuffer(a);
  const s = VSBuffer.concat(a.map(o => VSBuffer.wrap(o))),
    r = formatStreamText(s);
  return t = t || r.byteLength !== s.byteLength, {
    data: r,
    didCompression: t
  };
}
var MOVE_CURSOR_1_LINE_COMMAND = "\x1B[A",
  MOVE_CURSOR_1_LINE_COMMAND_BYTES = MOVE_CURSOR_1_LINE_COMMAND.split("").map(e => e.charCodeAt(0)),
  LINE_FEED = 10;
function compressStreamBuffer(e) {
  let a = !1;
  return e.forEach((n, t) => {
    if (t === 0 || n.length < MOVE_CURSOR_1_LINE_COMMAND.length) return;
    const s = e[t - 1],
      r = n.subarray(0, MOVE_CURSOR_1_LINE_COMMAND.length);
    if (r[0] === MOVE_CURSOR_1_LINE_COMMAND_BYTES[0] && r[1] === MOVE_CURSOR_1_LINE_COMMAND_BYTES[1] && r[2] === MOVE_CURSOR_1_LINE_COMMAND_BYTES[2]) {
      const o = s.lastIndexOf(LINE_FEED);
      if (o === -1) return;
      a = !0, e[t - 1] = s.subarray(0, o), e[t] = n.subarray(MOVE_CURSOR_1_LINE_COMMAND.length);
    }
  }), a;
}
function fixBackspace(e) {
  let a = e;
  do e = a, a = e.replace(/[^\n]\x08/gm, ""); while (a.length < e.length);
  return e;
}
function fixCarriageReturn(e) {
  for (e = e.replace(/\r+\n/gm, `
`); e.search(/\r[^$]/g) > -1;) {
    const a = e.match(/^(.*)\r+/m)[1];
    let n = e.match(/\r+(.*)$/m)[1];
    n = n + a.slice(n.length, a.length), e = e.replace(/\r+.*$/m, "\r").replace(/^.*\r/m, n);
  }
  return e;
}
var BACKSPACE_CHARACTER = 8,
  CARRIAGE_RETURN_CHARACTER = 13;
function formatStreamText(e) {
  return !e.buffer.includes(BACKSPACE_CHARACTER) && !e.buffer.includes(CARRIAGE_RETURN_CHARACTER) ? e : VSBuffer.fromString(fixCarriageReturn(fixBackspace(textDecoder2.decode(e.buffer))));
}
var TestId = class Se {
    constructor(a, n = a.length) {
      if (this.path = a, this.viewEnd = n, a.length === 0 || n < 1) throw new Error("cannot create test with empty path");
    }
    static fromExtHostTestItem(a, n, t = a.parent) {
      if (a._isRoot) return new Se([n]);
      const s = [a.id];
      for (let r = t; r && r.id !== n; r = r.parent) s.push(r.id);
      return s.push(n), new Se(s.reverse());
    }
    static isRoot(a) {
      return !a.includes("\0");
    }
    static root(a) {
      const n = a.indexOf("\0");
      return n === -1 ? a : a.slice(0, n);
    }
    static fromString(a) {
      return new Se(a.split("\0"));
    }
    static join(a, n) {
      return new Se([...a.path, n]);
    }
    static split(a) {
      return a.split("\0");
    }
    static joinToString(a, n) {
      return a.toString() + "\0" + n;
    }
    static parentId(a) {
      const n = a.lastIndexOf("\0");
      return n === -1 ? void 0 : a.slice(0, n);
    }
    static localId(a) {
      const n = a.lastIndexOf("\0");
      return n === -1 ? a : a.slice(n + 1);
    }
    static isChild(a, n) {
      return n[a.length] === "\0" && n.startsWith(a);
    }
    static compare(a, n) {
      return a === n ? 0 : Se.isChild(a, n) ? 2 : Se.isChild(n, a) ? 3 : 1;
    }
    static getLengthOfCommonPrefix(a, n) {
      if (a === 0) return 0;
      let t = 0;
      for (; t < a - 1;) {
        for (let s = 1; s < a; s++) {
          const r = n(s - 1),
            o = n(s);
          if (r.path[t] !== o.path[t]) return t;
        }
        t++;
      }
      return t;
    }
    get rootId() {
      return new Se(this.path, 1);
    }
    get parentId() {
      return this.viewEnd > 1 ? new Se(this.path, this.viewEnd - 1) : void 0;
    }
    get localId() {
      return this.path[this.viewEnd - 1];
    }
    get controllerId() {
      return this.path[0];
    }
    get isRoot() {
      return this.viewEnd === 1;
    }
    *idsFromRoot() {
      for (let a = 1; a <= this.viewEnd; a++) yield new Se(this.path, a);
    }
    *idsToRoot() {
      for (let a = this.viewEnd; a > 0; a--) yield new Se(this.path, a);
    }
    compare(a) {
      if (typeof a == "string") return Se.compare(this.toString(), a);
      for (let n = 0; n < a.viewEnd && n < this.viewEnd; n++) if (a.path[n] !== this.path[n]) return 1;
      return a.viewEnd > this.viewEnd ? 2 : a.viewEnd < this.viewEnd ? 3 : 0;
    }
    toJSON() {
      return this.toString();
    }
    toString() {
      if (!this.stringifed) {
        this.stringifed = this.path[0];
        for (let a = 1; a < this.viewEnd; a++) this.stringifed += "\0", this.stringifed += this.path[a];
      }
      return this.stringifed;
    }
  },
  testProfileBitset = {
    2: localize(11263, null),
    4: localize(11264, null),
    8: localize(11265, null)
  },
  isStartControllerTests = e => "runId" in e,
  IRichLocation;
(e => {
  e.serialize = a => ({
    range: a.range.toJSON(),
    uri: a.uri.toJSON()
  }), e.deserialize = (a, n) => ({
    range: Range.lift(n.range),
    uri: a.asCanonicalUri(URI.revive(n.uri))
  });
})(IRichLocation || (IRichLocation = {}));
var ITestMessageStackFrame;
(e => {
  e.serialize = a => ({
    label: a.label,
    uri: a.uri?.toJSON(),
    position: a.position?.toJSON()
  }), e.deserialize = (a, n) => ({
    label: n.label,
    uri: n.uri ? a.asCanonicalUri(URI.revive(n.uri)) : void 0,
    position: n.position ? Position.lift(n.position) : void 0
  });
})(ITestMessageStackFrame || (ITestMessageStackFrame = {}));
var ITestErrorMessage;
(e => {
  e.serialize = a => ({
    message: a.message,
    type: 0,
    expected: a.expected,
    actual: a.actual,
    contextValue: a.contextValue,
    location: a.location && IRichLocation.serialize(a.location),
    stackTrace: a.stackTrace?.map(ITestMessageStackFrame.serialize)
  }), e.deserialize = (a, n) => ({
    message: n.message,
    type: 0,
    expected: n.expected,
    actual: n.actual,
    contextValue: n.contextValue,
    location: n.location && IRichLocation.deserialize(a, n.location),
    stackTrace: n.stackTrace && n.stackTrace.map(t => ITestMessageStackFrame.deserialize(a, t))
  });
})(ITestErrorMessage || (ITestErrorMessage = {}));
var ITestOutputMessage;
(e => {
  e.serialize = a => ({
    message: a.message,
    type: 1,
    offset: a.offset,
    length: a.length,
    location: a.location && IRichLocation.serialize(a.location)
  }), e.deserialize = (a, n) => ({
    message: n.message,
    type: 1,
    offset: n.offset,
    length: n.length,
    location: n.location && IRichLocation.deserialize(a, n.location)
  });
})(ITestOutputMessage || (ITestOutputMessage = {}));
var ITestMessage;
(e => {
  e.serialize = a => a.type === 0 ? ITestErrorMessage.serialize(a) : ITestOutputMessage.serialize(a), e.deserialize = (a, n) => n.type === 0 ? ITestErrorMessage.deserialize(a, n) : ITestOutputMessage.deserialize(a, n), e.isDiffable = a => a.type === 0 && a.actual !== void 0 && a.expected !== void 0;
})(ITestMessage || (ITestMessage = {}));
var ITestTaskState;
(e => {
  e.serializeWithoutMessages = a => ({
    state: a.state,
    duration: a.duration,
    messages: []
  }), e.serialize = a => ({
    state: a.state,
    duration: a.duration,
    messages: a.messages.map(ITestMessage.serialize)
  }), e.deserialize = (a, n) => ({
    state: n.state,
    duration: n.duration,
    messages: n.messages.map(t => ITestMessage.deserialize(a, t))
  });
})(ITestTaskState || (ITestTaskState = {}));
var testTagDelimiter = "\0",
  namespaceTestTag = (e, a) => e + testTagDelimiter + a,
  denamespaceTestTag = e => {
    const a = e.indexOf(testTagDelimiter);
    return {
      ctrlId: e.slice(0, a),
      tagId: e.slice(a + 1)
    };
  },
  ITestItem;
(e => {
  e.serialize = a => ({
    extId: a.extId,
    label: a.label,
    tags: a.tags,
    busy: a.busy,
    children: void 0,
    uri: a.uri?.toJSON(),
    range: a.range?.toJSON() || null,
    description: a.description,
    error: a.error,
    sortText: a.sortText
  }), e.deserialize = (a, n) => ({
    extId: n.extId,
    label: n.label,
    tags: n.tags,
    busy: n.busy,
    children: void 0,
    uri: n.uri ? a.asCanonicalUri(URI.revive(n.uri)) : void 0,
    range: n.range ? Range.lift(n.range) : null,
    description: n.description,
    error: n.error,
    sortText: n.sortText
  });
})(ITestItem || (ITestItem = {}));
var InternalTestItem;
(e => {
  e.serialize = a => ({
    expand: a.expand,
    item: ITestItem.serialize(a.item)
  }), e.deserialize = (a, n) => ({
    controllerId: TestId.root(n.item.extId),
    expand: n.expand,
    item: ITestItem.deserialize(a, n.item)
  });
})(InternalTestItem || (InternalTestItem = {}));
var ITestItemUpdate;
(e => {
  e.serialize = a => {
    let n;
    return a.item && (n = {}, a.item.label !== void 0 && (n.label = a.item.label), a.item.tags !== void 0 && (n.tags = a.item.tags), a.item.busy !== void 0 && (n.busy = a.item.busy), a.item.uri !== void 0 && (n.uri = a.item.uri?.toJSON()), a.item.range !== void 0 && (n.range = a.item.range?.toJSON()), a.item.description !== void 0 && (n.description = a.item.description), a.item.error !== void 0 && (n.error = a.item.error), a.item.sortText !== void 0 && (n.sortText = a.item.sortText)), {
      extId: a.extId,
      expand: a.expand,
      item: n
    };
  }, e.deserialize = a => {
    let n;
    return a.item && (n = {}, a.item.label !== void 0 && (n.label = a.item.label), a.item.tags !== void 0 && (n.tags = a.item.tags), a.item.busy !== void 0 && (n.busy = a.item.busy), a.item.range !== void 0 && (n.range = a.item.range ? Range.lift(a.item.range) : null), a.item.description !== void 0 && (n.description = a.item.description), a.item.error !== void 0 && (n.error = a.item.error), a.item.sortText !== void 0 && (n.sortText = a.item.sortText)), {
      extId: a.extId,
      expand: a.expand,
      item: n
    };
  };
})(ITestItemUpdate || (ITestItemUpdate = {}));
var applyTestItemUpdate = (e, a) => {
    a.expand !== void 0 && (e.expand = a.expand), a.item !== void 0 && (e.item = e.item ? Object.assign(e.item, a.item) : a.item);
  },
  TestResultItem;
(e => {
  e.serializeWithoutMessages = a => ({
    ...InternalTestItem.serialize(a),
    ownComputedState: a.ownComputedState,
    computedState: a.computedState,
    tasks: a.tasks.map(ITestTaskState.serializeWithoutMessages)
  }), e.serialize = a => ({
    ...InternalTestItem.serialize(a),
    ownComputedState: a.ownComputedState,
    computedState: a.computedState,
    tasks: a.tasks.map(ITestTaskState.serialize)
  }), e.deserialize = (a, n) => ({
    ...InternalTestItem.deserialize(a, n),
    ownComputedState: n.ownComputedState,
    computedState: n.computedState,
    tasks: n.tasks.map(t => ITestTaskState.deserialize(a, t)),
    retired: !0
  });
})(TestResultItem || (TestResultItem = {}));
var ICoverageCount;
(e => {
  e.empty = () => ({
    covered: 0,
    total: 0
  }), e.sum = (a, n) => {
    a.covered += n.covered, a.total += n.total;
  };
})(ICoverageCount || (ICoverageCount = {}));
var IFileCoverage;
(e => {
  e.serialize = a => ({
    id: a.id,
    statement: a.statement,
    branch: a.branch,
    declaration: a.declaration,
    testIds: a.testIds,
    uri: a.uri.toJSON()
  }), e.deserialize = (a, n) => ({
    id: n.id,
    statement: n.statement,
    branch: n.branch,
    declaration: n.declaration,
    testIds: n.testIds,
    uri: a.asCanonicalUri(URI.revive(n.uri))
  }), e.empty = (a, n) => ({
    id: a,
    uri: n,
    statement: ICoverageCount.empty()
  });
})(IFileCoverage || (IFileCoverage = {}));
function serializeThingWithLocation(e) {
  return {
    ...e,
    location: e.location?.toJSON()
  };
}
function deserializeThingWithLocation(e) {
  return e.location = e.location ? Position.isIPosition(e.location) ? Position.lift(e.location) : Range.lift(e.location) : void 0, e;
}
var CoverageDetails;
(e => {
  e.serialize = a => a.type === 0 ? IDeclarationCoverage.serialize(a) : IStatementCoverage.serialize(a), e.deserialize = a => a.type === 0 ? IDeclarationCoverage.deserialize(a) : IStatementCoverage.deserialize(a);
})(CoverageDetails || (CoverageDetails = {}));
var IBranchCoverage;
(e => {
  e.serialize = serializeThingWithLocation, e.deserialize = deserializeThingWithLocation;
})(IBranchCoverage || (IBranchCoverage = {}));
var IDeclarationCoverage;
(e => {
  e.serialize = serializeThingWithLocation, e.deserialize = deserializeThingWithLocation;
})(IDeclarationCoverage || (IDeclarationCoverage = {}));
var IStatementCoverage;
(e => {
  e.serialize = a => ({
    ...serializeThingWithLocation(a),
    branches: a.branches?.map(IBranchCoverage.serialize)
  }), e.deserialize = a => ({
    ...deserializeThingWithLocation(a),
    branches: a.branches?.map(IBranchCoverage.deserialize)
  });
})(IStatementCoverage || (IStatementCoverage = {}));
var TestsDiffOp;
(e => {
  e.deserialize = (a, n) => n.op === 0 ? {
    op: n.op,
    item: InternalTestItem.deserialize(a, n.item)
  } : n.op === 1 ? {
    op: n.op,
    item: ITestItemUpdate.deserialize(n.item)
  } : n.op === 2 ? {
    op: n.op,
    uri: a.asCanonicalUri(URI.revive(n.uri)),
    docv: n.docv
  } : n, e.serialize = a => a.op === 0 ? {
    op: a.op,
    item: InternalTestItem.serialize(a.item)
  } : a.op === 1 ? {
    op: a.op,
    item: ITestItemUpdate.serialize(a.item)
  } : a;
})(TestsDiffOp || (TestsDiffOp = {}));
var AbstractIncrementalTestCollection = class {
    constructor(e) {
      this.uriIdentity = e, this._tags = new Map(), this.items = new Map(), this.roots = new Set(), this.busyControllerCount = 0, this.pendingRootCount = 0, this.tags = this._tags;
    }
    apply(e) {
      const a = this.createChangeCollector();
      for (const n of e) switch (n.op) {
        case 0:
          this.add(InternalTestItem.deserialize(this.uriIdentity, n.item), a);
          break;
        case 1:
          this.update(ITestItemUpdate.deserialize(n.item), a);
          break;
        case 3:
          this.remove(n.itemId, a);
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
      a.complete?.();
    }
    add(e, a) {
      const n = TestId.parentId(e.item.extId)?.toString();
      let t;
      if (!n) t = this.createItem(e), this.roots.add(t), this.items.set(e.item.extId, t);else if (this.items.has(n)) {
        const s = this.items.get(n);
        s.children.add(e.item.extId), t = this.createItem(e, s), this.items.set(e.item.extId, t);
      } else {
        console.error(`Test with unknown parent ID: ${JSON.stringify(e)}`);
        return;
      }
      return a.add?.(t), e.expand === 2 && this.busyControllerCount++, t;
    }
    update(e, a) {
      const n = this.items.get(e.extId);
      if (n) return e.expand !== void 0 && (n.expand === 2 && this.busyControllerCount--, e.expand === 2 && this.busyControllerCount++), applyTestItemUpdate(n, e), a.update?.(n), n;
    }
    remove(e, a) {
      const n = this.items.get(e);
      if (!n) return;
      const t = TestId.parentId(n.item.extId)?.toString();
      t ? this.items.get(t).children.delete(n.item.extId) : this.roots.delete(n);
      const s = [[e]];
      for (; s.length;) for (const r of s.pop()) {
        const o = this.items.get(r);
        o && (s.push(o.children), this.items.delete(r), a.remove?.(o, o !== n), o.expand === 2 && this.busyControllerCount--);
      }
    }
    retireTest(e) {}
    updatePendingRoots(e) {
      this.pendingRootCount += e;
    }
    createChangeCollector() {
      return {};
    }
  },
  IEditorGroupsService = createDecorator("editorGroupsService"),
  IEditorService = createDecorator("editorService"),
  ACTIVE_GROUP = -1,
  SIDE_GROUP = -2,
  EXTENSION_IDENTIFIER_PATTERN = "^([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$",
  EXTENSION_IDENTIFIER_REGEX = new RegExp(EXTENSION_IDENTIFIER_PATTERN),
  IExtensionGalleryService = createDecorator("extensionGalleryService"),
  IExtensionManagementService = createDecorator("extensionManagementService"),
  IGlobalExtensionEnablementService = createDecorator("IGlobalExtensionEnablementService"),
  IExtensionTipsService = createDecorator("IExtensionTipsService"),
  IAllowedExtensionsService = createDecorator("IAllowedExtensionsService"),
  ExtensionsLocalizedLabel = localize2(1942, "Extensions"),
  PreferencesLocalizedLabel = localize2(1943, "Preferences"),
  ITelemetryService = createDecorator("telemetryService"),
  ICustomEndpointTelemetryService = createDecorator("customEndpointTelemetryService"),
  IMainProcessPerformanceTelemetryService = createDecorator("mainProcessPerformanceTelemetryService"),
  TelemetryTrustedValue = class {
    constructor(e) {
      this.value = e, this.isTrustedTelemetryValue = !0;
    }
  },
  NullTelemetryServiceShape = class {
    constructor() {
      this.telemetryLevel = 0, this.sessionId = "someValue.sessionId", this.machineId = "someValue.machineId", this.macMachineId = "someValue.macMachineId", this.sqmId = "someValue.sqmId", this.devDeviceId = "someValue.devDeviceId", this.firstSessionDate = "someValue.firstSessionDate", this.sendErrorTelemetry = !1;
    }
    registerAuthId() {}
    publicLogError() {}
    publicLogError2() {}
    publicLogCapture() {}
    setExperimentProperty() {}
  },
  NullTelemetryService = new NullTelemetryServiceShape(),
  telemetryLogId = "telemetry",
  TelemetryLogGroup = {
    id: telemetryLogId,
    name: localize(2254, null)
  },
  telemetryAllowedAuthorities = new Set(["ssh-remote", "dev-container", "attached-container", "wsl", "tunnel", "codespaces", "amlext"]);
function cleanRemoteAuthority(e) {
  if (!e) return "none";
  const a = getRemoteName(e);
  return telemetryAllowedAuthorities.has(a) ? a : "other";
}
function anonymizeFilePaths(e, a) {
  if (!e || !e.includes("/") && !e.includes("\\")) return e;
  let n = e;
  const t = [];
  for (const i of a) for (;;) {
    const l = i.exec(e);
    if (!l) break;
    t.push([l.index, i.lastIndex]);
  }
  const s = /^[\\\/]?(node_modules|node_modules\.asar)[\\\/]/,
    r = /(file:\/\/)?([a-zA-Z]:(\\\\|\\|\/)|(\\\\|\\|\/))?([\w-\._]+(\\\\|\\|\/))+[\w-\._]*/g;
  let o = 0;
  for (n = "";;) {
    const i = r.exec(e);
    if (!i) break;
    const l = t.some(([m, d]) => i.index < d && m < r.lastIndex);
    !s.test(i[0]) && !l && (n += e.substring(o, i.index) + "<REDACTED: user-file-path>", o = r.lastIndex);
  }
  return o < e.length && (n += e.substr(o)), n;
}
function removePropertiesWithPossibleUserInfo(e) {
  if (!e) return e;
  const a = [{
    label: "Google API Key",
    regex: /AIza[A-Za-z0-9_\\\-]{35}/
  }, {
    label: "Slack Token",
    regex: /xox[pbar]\-[A-Za-z0-9]/
  }, {
    label: "GitHub Token",
    regex: /(gh[psuro]_[a-zA-Z0-9]{36}|github_pat_[a-zA-Z0-9]{22}_[a-zA-Z0-9]{59})/
  }, {
    label: "Generic Secret",
    regex: /(key|token|sig|secret|signature|password|passwd|pwd|android:value)[^a-zA-Z0-9]/i
  }, {
    label: "CLI Credentials",
    regex: /((login|psexec|(certutil|psexec)\.exe).{1,50}(\s-u(ser(name)?)?\s+.{3,100})?\s-(admin|user|vm|root)?p(ass(word)?)?\s+["']?[^$\-\/\s]|(^|[\s\r\n\\])net(\.exe)?.{1,5}(user\s+|share\s+\/user:| user -? secrets ? set) \s + [^ $\s \/])/
  }, {
    label: "Microsoft Entra ID",
    regex: /eyJ(?:0eXAiOiJKV1Qi|hbGci|[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.)/
  }, {
    label: "Email",
    regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  }];
  for (const n of a) if (n.regex.test(e)) return `<REDACTED: ${n.label}>`;
  return e;
}
function cleanData(e, a) {
  return cloneAndChange(e, n => {
    if (n instanceof TelemetryTrustedValue || Object.hasOwnProperty.call(n, "isTrustedTelemetryValue")) return n.value;
    if (typeof n == "string") {
      let t = n.replaceAll("%20", " ");
      t = anonymizeFilePaths(t, a);
      for (const s of a) t = t.replace(s, "");
      return t = removePropertiesWithPossibleUserInfo(t), t;
    }
  });
}
var BetterMergeId = new ExtensionIdentifier("pprice.better-merge"),
  ImplicitActivationEventsImpl = class {
    constructor() {
      this._generators = new Map(), this._cache = new WeakMap();
    }
    register(e, a) {
      this._generators.set(e, a);
    }
    readActivationEvents(e) {
      return this._cache.has(e) || this._cache.set(e, this._readActivationEvents(e)), this._cache.get(e);
    }
    createActivationEventsMap(e) {
      const a = Object.create(null);
      for (const n of e) {
        const t = this.readActivationEvents(n);
        t.length > 0 && (a[ExtensionIdentifier.toKey(n.identifier)] = t);
      }
      return a;
    }
    _readActivationEvents(e) {
      if (typeof e.main > "u" && typeof e.browser > "u") return [];
      const a = Array.isArray(e.activationEvents) ? e.activationEvents.slice(0) : [];
      for (let n = 0; n < a.length; n++) a[n] === "onUri" && (a[n] = `onUri:${ExtensionIdentifier.toKey(e.identifier)}`);
      if (!e.contributes) return a;
      for (const n in e.contributes) {
        const t = this._generators.get(n);
        if (!t) continue;
        const s = e.contributes[n],
          r = Array.isArray(s) ? s : [s];
        try {
          t(r, a);
        } catch (o) {
          onUnexpectedError(o);
        }
      }
      return a;
    }
  },
  ImplicitActivationEvents = new ImplicitActivationEventsImpl(),
  nullExtensionDescription = Object.freeze({
    identifier: new ExtensionIdentifier("nullExtensionDescription"),
    name: "Null Extension Description",
    version: "0.0.0",
    publisher: "vscode",
    engines: {
      vscode: ""
    },
    extensionLocation: URI.parse("void:location"),
    isBuiltin: !1,
    targetPlatform: "undefined",
    isUserBuiltin: !1,
    isUnderDevelopment: !1,
    preRelease: !1
  }),
  IExtensionService = createDecorator("extensionService"),
  MissingExtensionDependency = class {
    constructor(e) {
      this.dependency = e;
    }
  };
function isProposedApiEnabled(e, a) {
  return (a === "control" || a === "cursor" || a === "cursorAgentHost" || a === "cursorNoDeps" || a === "cursorPseudoterminal") && !e.isBuiltin || !e.enabledApiProposals ? !1 : e.enabledApiProposals.includes(a);
}
function checkProposedApiEnabled(e, a) {
  if (!isProposedApiEnabled(e, a)) throw new Error(`Extension '${e.identifier.value}' CANNOT use API proposal: ${a}.
Its package.json#enabledApiProposals-property declares: ${e.enabledApiProposals?.join(", ") ?? "[]"} but NOT ${a}.
 The missing proposal MUST be added and you must start in extension development mode or use the following command line switch: --enable-proposed-api ${e.identifier.value}. Note that the cursor, cursorAgentHost, cursorNoDeps, control, and cursorPseudoterminal proposals are only available for built-in extensions`);
}