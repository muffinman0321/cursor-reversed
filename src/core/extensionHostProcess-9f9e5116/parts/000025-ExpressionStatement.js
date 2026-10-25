(e => {
  e.scheme = ue.vscodeNotebookCell;
  function n(m, d) {
    return EAe(m, d);
  }
  e.generate = n;
  function a(m) {
    return sO(m);
  }
  e.parse = a;
  function r(m, d) {
    return m.with({
      scheme: ue.vscodeNotebookCellOutput,
      query: new URLSearchParams({
        openIn: "editor",
        outputId: d ?? "",
        notebookScheme: m.scheme !== ue.file ? m.scheme : ""
      }).toString()
    });
  }
  e.generateCellOutputUriWithId = r;
  function s(m, d, u) {
    return m.with({
      scheme: ue.vscodeNotebookCellOutput,
      fragment: d.fragment,
      query: new URLSearchParams({
        openIn: "notebook",
        outputIndex: String(u)
      }).toString()
    });
  }
  e.generateCellOutputUriWithIndex = s;
  function o(m) {
    return Tq(m);
  }
  e.parseCellOutputUri = o;
  function i(m, d, u) {
    return e.generate(m, d).with({
      scheme: u
    });
  }
  e.generateCellPropertyUri = i;
  function l(m, d) {
    if (m.scheme === d) return e.parse(m.with({
      scheme: e.scheme
    }));
  }
  e.parseCellPropertyUri = l;
})(vq || (vq = {}));
var tkt = new ve("notebookEditorCursorAtBoundary", "none"),
  rkt = new ve("notebookEditorCursorAtLineBoundary", "none"),
  oO = (e => (e[e.Left = 1] = "Left", e[e.Right = 2] = "Right", e))(oO || {}),
  CAe = class KI {
    static create(n, a) {
      return `${KI._prefix}${n}/${a ?? n}`;
    }
    static parse(n) {
      if (n.startsWith(KI._prefix)) {
        const a = n.substring(KI._prefix.length).split("/");
        if (a.length === 2) return {
          notebookType: a[0],
          viewType: a[1]
        };
      }
    }
  };
CAe._prefix = "notebook/";
function hq(e) {
  return ["application/vnd.code.notebook.stdout", "application/vnd.code.notebook.stderr"].includes(e);
}
var IAe = new TextDecoder();
function AAe(e) {
  const n = [];
  let a = !1;
  for (const i of e) (n.length === 0 || a) && (n.push(i), a = !0);
  let r = MAe(n);
  const s = $.concat(n.map(i => $.wrap(i))),
    o = UAe(s);
  return r = r || o.byteLength !== s.byteLength, {
    data: o,
    didCompression: r
  };
}
var qf = "\x1B[A",
  iO = qf.split("").map(e => e.charCodeAt(0)),
  NAe = 10;
function MAe(e) {
  let n = !1;
  return e.forEach((a, r) => {
    if (r === 0 || a.length < qf.length) return;
    const s = e[r - 1],
      o = a.subarray(0, qf.length);
    if (o[0] === iO[0] && o[1] === iO[1] && o[2] === iO[2]) {
      const i = s.lastIndexOf(NAe);
      if (i === -1) return;
      n = !0, e[r - 1] = s.subarray(0, i), e[r] = a.subarray(qf.length);
    }
  }), n;
}
function OAe(e) {
  let n = e;
  do e = n, n = e.replace(/[^\n]\x08/gm, ""); while (n.length < e.length);
  return e;
}
function PAe(e) {
  for (e = e.replace(/\r+\n/gm, `
`); e.search(/\r[^$]/g) > -1;) {
    const n = e.match(/^(.*)\r+/m)[1];
    let a = e.match(/\r+(.*)$/m)[1];
    a = a + n.slice(a.length, n.length), e = e.replace(/\r+.*$/m, "\r").replace(/^.*\r/m, a);
  }
  return e;
}
var bAe = 8,
  DAe = 13;
function UAe(e) {
  return !e.buffer.includes(bAe) && !e.buffer.includes(DAe) ? e : $.fromString(PAe(OAe(IAe.decode(e.buffer))));
}
T();
var mn = class Vr {
  constructor(n, a = n.length) {
    if (this.path = n, this.viewEnd = a, n.length === 0 || a < 1) throw new Error("cannot create test with empty path");
  }
  static fromExtHostTestItem(n, a, r = n.parent) {
    if (n._isRoot) return new Vr([a]);
    const s = [n.id];
    for (let o = r; o && o.id !== a; o = o.parent) s.push(o.id);
    return s.push(a), new Vr(s.reverse());
  }
  static isRoot(n) {
    return !n.includes("\0");
  }
  static root(n) {
    const a = n.indexOf("\0");
    return a === -1 ? n : n.slice(0, a);
  }
  static fromString(n) {
    return new Vr(n.split("\0"));
  }
  static join(n, a) {
    return new Vr([...n.path, a]);
  }
  static split(n) {
    return n.split("\0");
  }
  static joinToString(n, a) {
    return n.toString() + "\0" + a;
  }
  static parentId(n) {
    const a = n.lastIndexOf("\0");
    return a === -1 ? void 0 : n.slice(0, a);
  }
  static localId(n) {
    const a = n.lastIndexOf("\0");
    return a === -1 ? n : n.slice(a + 1);
  }
  static isChild(n, a) {
    return a[n.length] === "\0" && a.startsWith(n);
  }
  static compare(n, a) {
    return n === a ? 0 : Vr.isChild(n, a) ? 2 : Vr.isChild(a, n) ? 3 : 1;
  }
  static getLengthOfCommonPrefix(n, a) {
    if (n === 0) return 0;
    let r = 0;
    for (; r < n - 1;) {
      for (let s = 1; s < n; s++) {
        const o = a(s - 1),
          i = a(s);
        if (o.path[r] !== i.path[r]) return r;
      }
      r++;
    }
    return r;
  }
  get rootId() {
    return new Vr(this.path, 1);
  }
  get parentId() {
    return this.viewEnd > 1 ? new Vr(this.path, this.viewEnd - 1) : void 0;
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
    for (let n = 1; n <= this.viewEnd; n++) yield new Vr(this.path, n);
  }
  *idsToRoot() {
    for (let n = this.viewEnd; n > 0; n--) yield new Vr(this.path, n);
  }
  compare(n) {
    if (typeof n == "string") return Vr.compare(this.toString(), n);
    for (let a = 0; a < n.viewEnd && a < this.viewEnd; a++) if (n.path[a] !== this.path[a]) return 1;
    return n.viewEnd > this.viewEnd ? 2 : n.viewEnd < this.viewEnd ? 3 : 0;
  }
  toJSON() {
    return this.toString();
  }
  toString() {
    if (!this.stringifed) {
      this.stringifed = this.path[0];
      for (let n = 1; n < this.viewEnd; n++) this.stringifed += "\0", this.stringifed += this.path[n];
    }
    return this.stringifed;
  }
};
T();
var skt = {
    2: h(11263, null),
    4: h(11264, null),
    8: h(11265, null)
  },
  wAe = e => "runId" in e,
  sd;
(e => {
  e.serialize = n => ({
    range: n.range.toJSON(),
    uri: n.uri.toJSON()
  }), e.deserialize = (n, a) => ({
    range: Mn.lift(a.range),
    uri: n.asCanonicalUri(A.revive(a.uri))
  });
})(sd || (sd = {}));
var Hf;
(e => {
  e.serialize = n => ({
    label: n.label,
    uri: n.uri?.toJSON(),
    position: n.position?.toJSON()
  }), e.deserialize = (n, a) => ({
    label: a.label,
    uri: a.uri ? n.asCanonicalUri(A.revive(a.uri)) : void 0,
    position: a.position ? mr.lift(a.position) : void 0
  });
})(Hf || (Hf = {}));
var Vf;
(e => {
  e.serialize = n => ({
    message: n.message,
    type: 0,
    expected: n.expected,
    actual: n.actual,
    contextValue: n.contextValue,
    location: n.location && sd.serialize(n.location),
    stackTrace: n.stackTrace?.map(Hf.serialize)
  }), e.deserialize = (n, a) => ({
    message: a.message,
    type: 0,
    expected: a.expected,
    actual: a.actual,
    contextValue: a.contextValue,
    location: a.location && sd.deserialize(n, a.location),
    stackTrace: a.stackTrace && a.stackTrace.map(r => Hf.deserialize(n, r))
  });
})(Vf || (Vf = {}));
var Wf;
(e => {
  e.serialize = n => ({
    message: n.message,
    type: 1,
    offset: n.offset,
    length: n.length,
    location: n.location && sd.serialize(n.location)
  }), e.deserialize = (n, a) => ({
    message: a.message,
    type: 1,
    offset: a.offset,
    length: a.length,
    location: a.location && sd.deserialize(n, a.location)
  });
})(Wf || (Wf = {}));
var Kf;
(e => {
  e.serialize = n => n.type === 0 ? Vf.serialize(n) : Wf.serialize(n), e.deserialize = (n, a) => a.type === 0 ? Vf.deserialize(n, a) : Wf.deserialize(n, a), e.isDiffable = n => n.type === 0 && n.actual !== void 0 && n.expected !== void 0;
})(Kf || (Kf = {}));
var m_;
(e => {
  e.serializeWithoutMessages = n => ({
    state: n.state,
    duration: n.duration,
    messages: []
  }), e.serialize = n => ({
    state: n.state,
    duration: n.duration,
    messages: n.messages.map(Kf.serialize)
  }), e.deserialize = (n, a) => ({
    state: a.state,
    duration: a.duration,
    messages: a.messages.map(r => Kf.deserialize(n, r))
  });
})(m_ || (m_ = {}));
var fq = "\0",
  $f = (e, n) => e + fq + n,
  Eq = e => {
    const n = e.indexOf(fq);
    return {
      ctrlId: e.slice(0, n),
      tagId: e.slice(n + 1)
    };
  },
  zf;
(e => {
  e.serialize = n => ({
    extId: n.extId,
    label: n.label,
    tags: n.tags,
    busy: n.busy,
    children: void 0,
    uri: n.uri?.toJSON(),
    range: n.range?.toJSON() || null,
    description: n.description,
    error: n.error,
    sortText: n.sortText
  }), e.deserialize = (n, a) => ({
    extId: a.extId,
    label: a.label,
    tags: a.tags,
    busy: a.busy,
    children: void 0,
    uri: a.uri ? n.asCanonicalUri(A.revive(a.uri)) : void 0,
    range: a.range ? Mn.lift(a.range) : null,
    description: a.description,
    error: a.error,
    sortText: a.sortText
  });
})(zf || (zf = {}));
var bi;
(e => {
  e.serialize = n => ({
    expand: n.expand,
    item: zf.serialize(n.item)
  }), e.deserialize = (n, a) => ({
    controllerId: mn.root(a.item.extId),
    expand: a.expand,
    item: zf.deserialize(n, a.item)
  });
})(bi || (bi = {}));
var c_;
(e => {
  e.serialize = n => {
    let a;
    return n.item && (a = {}, n.item.label !== void 0 && (a.label = n.item.label), n.item.tags !== void 0 && (a.tags = n.item.tags), n.item.busy !== void 0 && (a.busy = n.item.busy), n.item.uri !== void 0 && (a.uri = n.item.uri?.toJSON()), n.item.range !== void 0 && (a.range = n.item.range?.toJSON()), n.item.description !== void 0 && (a.description = n.item.description), n.item.error !== void 0 && (a.error = n.item.error), n.item.sortText !== void 0 && (a.sortText = n.item.sortText)), {
      extId: n.extId,
      expand: n.expand,
      item: a
    };
  }, e.deserialize = n => {
    let a;
    return n.item && (a = {}, n.item.label !== void 0 && (a.label = n.item.label), n.item.tags !== void 0 && (a.tags = n.item.tags), n.item.busy !== void 0 && (a.busy = n.item.busy), n.item.range !== void 0 && (a.range = n.item.range ? Mn.lift(n.item.range) : null), n.item.description !== void 0 && (a.description = n.item.description), n.item.error !== void 0 && (a.error = n.item.error), n.item.sortText !== void 0 && (a.sortText = n.item.sortText)), {
      extId: n.extId,
      expand: n.expand,
      item: a
    };
  };
})(c_ || (c_ = {}));
var lO = (e, n) => {
    n.expand !== void 0 && (e.expand = n.expand), n.item !== void 0 && (e.item = e.item ? Object.assign(e.item, n.item) : n.item);
  },
  Rq;
(e => {
  e.serializeWithoutMessages = n => ({
    ...bi.serialize(n),
    ownComputedState: n.ownComputedState,
    computedState: n.computedState,
    tasks: n.tasks.map(m_.serializeWithoutMessages)
  }), e.serialize = n => ({
    ...bi.serialize(n),
    ownComputedState: n.ownComputedState,
    computedState: n.computedState,
    tasks: n.tasks.map(m_.serialize)
  }), e.deserialize = (n, a) => ({
    ...bi.deserialize(n, a),
    ownComputedState: a.ownComputedState,
    computedState: a.computedState,
    tasks: a.tasks.map(r => m_.deserialize(n, r)),
    retired: !0
  });
})(Rq || (Rq = {}));
var mO;
(e => {
  e.empty = () => ({
    covered: 0,
    total: 0
  }), e.sum = (n, a) => {
    n.covered += a.covered, n.total += a.total;
  };
})(mO || (mO = {}));
var Sq;
(e => {
  e.serialize = n => ({
    id: n.id,
    statement: n.statement,
    branch: n.branch,
    declaration: n.declaration,
    testIds: n.testIds,
    uri: n.uri.toJSON()
  }), e.deserialize = (n, a) => ({
    id: a.id,
    statement: a.statement,
    branch: a.branch,
    declaration: a.declaration,
    testIds: a.testIds,
    uri: n.asCanonicalUri(A.revive(a.uri))
  }), e.empty = (n, a) => ({
    id: n,
    uri: a,
    statement: mO.empty()
  });
})(Sq || (Sq = {}));
function cO(e) {
  return {
    ...e,
    location: e.location?.toJSON()
  };
}
function dO(e) {
  return e.location = e.location ? mr.isIPosition(e.location) ? mr.lift(e.location) : Mn.lift(e.location) : void 0, e;
}
var yq;
(e => {
  e.serialize = n => n.type === 0 ? jf.serialize(n) : Xf.serialize(n), e.deserialize = n => n.type === 0 ? jf.deserialize(n) : Xf.deserialize(n);
})(yq || (yq = {}));
var Yf;
(e => {
  e.serialize = cO, e.deserialize = dO;
})(Yf || (Yf = {}));
var jf;
(e => {
  e.serialize = cO, e.deserialize = dO;
})(jf || (jf = {}));
var Xf;
(e => {
  e.serialize = n => ({
    ...cO(n),
    branches: n.branches?.map(Yf.serialize)
  }), e.deserialize = n => ({
    ...dO(n),
    branches: n.branches?.map(Yf.deserialize)
  });
})(Xf || (Xf = {}));
var Jf;
(e => {
  e.deserialize = (n, a) => a.op === 0 ? {
    op: a.op,
    item: bi.deserialize(n, a.item)
  } : a.op === 1 ? {
    op: a.op,
    item: c_.deserialize(a.item)
  } : a.op === 2 ? {
    op: a.op,
    uri: n.asCanonicalUri(A.revive(a.uri)),
    docv: a.docv
  } : a, e.serialize = n => n.op === 0 ? {
    op: n.op,
    item: bi.serialize(n.item)
  } : n.op === 1 ? {
    op: n.op,
    item: c_.serialize(n.item)
  } : n;
})(Jf || (Jf = {}));
var LAe = class {
  constructor(e) {
    this.uriIdentity = e, this._tags = new Map(), this.items = new Map(), this.roots = new Set(), this.busyControllerCount = 0, this.pendingRootCount = 0, this.tags = this._tags;
  }
  apply(e) {
    const n = this.createChangeCollector();
    for (const a of e) switch (a.op) {
      case 0:
        this.add(bi.deserialize(this.uriIdentity, a.item), n);
        break;
      case 1:
        this.update(c_.deserialize(a.item), n);
        break;
      case 3:
        this.remove(a.itemId, n);
        break;
      case 5:
        this.retireTest(a.itemId);
        break;
      case 4:
        this.updatePendingRoots(a.amount);
        break;
      case 6:
        this._tags.set(a.tag.id, a.tag);
        break;
      case 7:
        this._tags.delete(a.id);
        break;
    }
    n.complete?.();
  }
  add(e, n) {
    const a = mn.parentId(e.item.extId)?.toString();
    let r;
    if (!a) r = this.createItem(e), this.roots.add(r), this.items.set(e.item.extId, r);else if (this.items.has(a)) {
      const s = this.items.get(a);
      s.children.add(e.item.extId), r = this.createItem(e, s), this.items.set(e.item.extId, r);
    } else {
      console.error(`Test with unknown parent ID: ${JSON.stringify(e)}`);
      return;
    }
    return n.add?.(r), e.expand === 2 && this.busyControllerCount++, r;
  }
  update(e, n) {
    const a = this.items.get(e.extId);
    if (a) return e.expand !== void 0 && (a.expand === 2 && this.busyControllerCount--, e.expand === 2 && this.busyControllerCount++), lO(a, e), n.update?.(a), a;
  }
  remove(e, n) {
    const a = this.items.get(e);
    if (!a) return;
    const r = mn.parentId(a.item.extId)?.toString();
    r ? this.items.get(r).children.delete(a.item.extId) : this.roots.delete(a);
    const s = [[e]];
    for (; s.length;) for (const o of s.pop()) {
      const i = this.items.get(o);
      i && (s.push(i.children), this.items.delete(o), n.remove?.(i, i !== a), i.expand === 2 && this.busyControllerCount--);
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
T(), T();
var GAe = _e("editorGroupsService"),
  okt = _e("editorService"),
  xAe = -1,
  BAe = -2;
T(), T(), T();
var uO = "^([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$",
  ikt = new RegExp(uO),
  lkt = _e("extensionGalleryService"),
  mkt = _e("extensionManagementService"),
  ckt = _e("IGlobalExtensionEnablementService"),
  dkt = _e("IExtensionTipsService"),
  ukt = _e("IAllowedExtensionsService"),
  pkt = EA(1942, "Extensions"),
  _kt = EA(1943, "Preferences");
T(), T(), T();
var Tkt = _e("telemetryService"),
  gkt = _e("customEndpointTelemetryService"),
  kkt = _e("mainProcessPerformanceTelemetryService"),
  Cq = class {
    constructor(e) {
      this.value = e, this.isTrustedTelemetryValue = !0;
    }
  },
  FAe = class {
    constructor() {
      this.telemetryLevel = 0, this.sessionId = "someValue.sessionId", this.machineId = "someValue.machineId", this.macMachineId = "someValue.macMachineId", this.sqmId = "someValue.sqmId", this.devDeviceId = "someValue.devDeviceId", this.firstSessionDate = "someValue.firstSessionDate", this.sendErrorTelemetry = !1;
    }
    registerAuthId() {}
    publicLogError() {}
    publicLogError2() {}
    publicLogCapture() {}
    setExperimentProperty() {}
  },
  vkt = new FAe(),
  qAe = "telemetry",
  HAe = {
    id: qAe,
    name: h(2254, null)
  },
  VAe = new Set(["ssh-remote", "dev-container", "attached-container", "wsl", "tunnel", "codespaces", "amlext"]);
function WAe(e) {
  if (!e) return "none";
  const n = lM(e);
  return VAe.has(n) ? n : "other";
}
function KAe(e, n) {
  if (!e || !e.includes("/") && !e.includes("\\")) return e;
  let a = e;
  const r = [];
  for (const l of n) for (;;) {
    const m = l.exec(e);
    if (!m) break;
    r.push([m.index, l.lastIndex]);
  }
  const s = /^[\\\/]?(node_modules|node_modules\.asar)[\\\/]/,
    o = /(file:\/\/)?([a-zA-Z]:(\\\\|\\|\/)|(\\\\|\\|\/))?([\w-\._]+(\\\\|\\|\/))+[\w-\._]*/g;
  let i = 0;
  for (a = "";;) {
    const l = o.exec(e);
    if (!l) break;
    const m = r.some(([d, u]) => l.index < u && d < o.lastIndex);
    !s.test(l[0]) && !m && (a += e.substring(i, l.index) + "<REDACTED: user-file-path>", i = o.lastIndex);
  }
  return i < e.length && (a += e.substr(i)), a;
}
function $Ae(e) {
  if (!e) return e;
  const n = [{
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
  for (const a of n) if (a.regex.test(e)) return `<REDACTED: ${a.label}>`;
  return e;
}
function Iq(e, n) {
  return Hh(e, a => {
    if (a instanceof Cq || Object.hasOwnProperty.call(a, "isTrustedTelemetryValue")) return a.value;
    if (typeof a == "string") {
      let r = a.replaceAll("%20", " ");
      r = KAe(r, n);
      for (const s of n) r = r.replace(s, "");
      return r = $Ae(r), r;
    }
  });
}
var hkt = new Dn("pprice.better-merge");
T();
var zAe = class {
    constructor() {
      this._generators = new Map(), this._cache = new WeakMap();
    }
    register(e, n) {
      this._generators.set(e, n);
    }
    readActivationEvents(e) {
      return this._cache.has(e) || this._cache.set(e, this._readActivationEvents(e)), this._cache.get(e);
    }
    createActivationEventsMap(e) {
      const n = Object.create(null);
      for (const a of e) {
        const r = this.readActivationEvents(a);
        r.length > 0 && (n[Dn.toKey(a.identifier)] = r);
      }
      return n;
    }
    _readActivationEvents(e) {
      if (typeof e.main > "u" && typeof e.browser > "u") return [];
      const n = Array.isArray(e.activationEvents) ? e.activationEvents.slice(0) : [];
      for (let a = 0; a < n.length; a++) n[a] === "onUri" && (n[a] = `onUri:${Dn.toKey(e.identifier)}`);
      if (!e.contributes) return n;
      for (const a in e.contributes) {
        const r = this._generators.get(a);
        if (!r) continue;
        const s = e.contributes[a],
          o = Array.isArray(s) ? s : [s];
        try {
          r(o, n);
        } catch (i) {
          On(i);
        }
      }
      return n;
    }
  },
  YAe = new zAe(),
  jAe = Object.freeze({
    identifier: new Dn("nullExtensionDescription"),
    name: "Null Extension Description",
    version: "0.0.0",
    publisher: "vscode",
    engines: {
      vscode: ""
    },
    extensionLocation: A.parse("void:location"),
    isBuiltin: !1,
    targetPlatform: "undefined",
    isUserBuiltin: !1,
    isUnderDevelopment: !1,
    preRelease: !1
  }),
  XAe = _e("extensionService"),
  Aq = class {
    constructor(e) {
      this.dependency = e;
    }
  };
function rt(e, n) {
  return (n === "control" || n === "cursor" || n === "cursorAgentHost" || n === "cursorNoDeps" || n === "cursorPseudoterminal") && !e.isBuiltin || !e.enabledApiProposals ? !1 : e.enabledApiProposals.includes(n);
}
function Q(e, n) {
  if (!rt(e, n)) throw new Error(`Extension '${e.identifier.value}' CANNOT use API proposal: ${n}.
Its package.json#enabledApiProposals-property declares: ${e.enabledApiProposals?.join(", ") ?? "[]"} but NOT ${n}.
 The missing proposal MUST be added and you must start in extension development mode or use the following command line switch: --enable-proposed-api ${e.identifier.value}. Note that the cursor, cursorAgentHost, cursorNoDeps, control, and cursorPseudoterminal proposals are only available for built-in extensions`);
}
T(), T();
var d_ = (e, n) => e === n,
  JAe = {
    range: (e, n) => e === n ? !0 : !e || !n ? !1 : e.equalsRange(n),
    busy: d_,
    label: d_,
    description: d_,
    error: d_,
    sortText: d_,
    tags: (e, n) => !(e.length !== n.length || e.some(a => !n.includes(a)))
  },
  QAe = Object.entries(JAe),
  ZAe = (e, n) => {
    let a;
    for (const [r, s] of QAe) s(e[r], n[r]) || (a ? a[r] = n[r] : a = {
      [r]: n[r]
    });
    return a;
  },
  eNe = class extends pe {
    constructor(e) {
      super(), this.options = e, this.debounceSendDiff = this._register(new yo(() => this.flushDiff(), 200)), this.diffOpEmitter = this._register(new w()), this.tree = new Map(), this.tags = new Map(), this.diff = [], this.onDidGenerateDiff = this.diffOpEmitter.event, this.root.canResolveChildren = !0, this.upsertItem(this.root, void 0);
    }
    get root() {
      return this.options.root;
    }
    set resolveHandler(e) {
      this._resolveHandler = e;
      for (const n of this.tree.values()) this.updateExpandability(n);
    }
    get resolveHandler() {
      return this._resolveHandler;
    }
    collectDiff() {
      const e = this.diff;
      return this.diff = [], e;
    }
    pushDiff(e) {
      switch (e.op) {
        case 2:
          {
            for (const n of this.diff) if (n.op === 2 && n.uri === e.uri) {
              n.docv = e.docv;
              return;
            }
            break;
          }
        case 1:
          {
            const n = this.diff[this.diff.length - 1];
            if (n) {
              if (n.op === 1 && n.item.extId === e.item.extId) {
                lO(n.item, e.item);
                return;
              }
              if (n.op === 0 && n.item.item.extId === e.item.extId) {
                lO(n.item, e.item);
                return;
              }
            }
            break;
          }
      }
      this.diff.push(e), this.debounceSendDiff.isScheduled() || this.debounceSendDiff.schedule();
    }
    expand(e, n) {
      const a = this.tree.get(e);
      if (a) {
        if ((a.expandLevels === void 0 || n > a.expandLevels) && (a.expandLevels = n), a.expand === 1) {
          const r = this.resolveChildren(a);
          return r.isOpen() ? this.expandChildren(a, n - 1) : r.wait().then(() => this.expandChildren(a, n - 1));
        } else if (a.expand === 3) return a.resolveBarrier?.isOpen() === !1 ? a.resolveBarrier.wait().then(() => this.expandChildren(a, n - 1)) : this.expandChildren(a, n - 1);
      }
    }
    dispose() {
      for (const e of this.tree.values()) this.options.getApiFor(e.actual).listener = void 0;
      this.tree.clear(), this.diff = [], super.dispose();
    }
    onTestItemEvent(e, n) {
      switch (n.op) {
        case 3:
          this.removeItem(mn.joinToString(e.fullId, n.id));
          break;
        case 0:
          this.upsertItem(n.item, e);
          break;
        case 5:
          for (const a of n.ops) this.onTestItemEvent(e, a);
          break;
        case 1:
          this.diffTagRefs(n.new, n.old, e.fullId.toString());
          break;
        case 2:
          this.updateExpandability(e);
          break;
        case 4:
          this.pushDiff({
            op: 1,
            item: {
              extId: e.fullId.toString(),
              item: n.update
            }
          });
          break;
        case 6:
          this.documentSynced(e.actual.uri);
          break;
        default:
          GA(n);
      }
    }
    documentSynced(e) {
      e && this.pushDiff({
        op: 2,
        uri: e,
        docv: this.options.getDocumentVersion(e)
      });
    }
    upsertItem(e, n) {
      const a = mn.fromExtHostTestItem(e, this.root.id, n?.actual),
        r = this.options.getApiFor(e);
      r.parent && r.parent !== n?.actual && this.options.getChildren(r.parent).delete(e.id);
      let s = this.tree.get(a.toString());
      if (!s) {
        s = {
          fullId: a,
          actual: e,
          expandLevels: n?.expandLevels ? n.expandLevels - 1 : void 0,
          expand: 0
        }, e.tags.forEach(this.incrementTagRefs, this), this.tree.set(s.fullId.toString(), s), this.setItemParent(e, n), this.pushDiff({
          op: 0,
          item: {
            controllerId: this.options.controllerId,
            expand: s.expand,
            item: this.options.toITestItem(e)
          }
        }), this.connectItemAndChildren(e, s, n);
        return;
      }
      if (s.actual === e) {
        this.connectItem(e, s, n);
        return;
      }
      if (s.actual.uri?.toString() !== e.uri?.toString()) return this.removeItem(a.toString()), this.upsertItem(e, n);
      const o = this.options.getChildren(s.actual),
        i = s.actual,
        l = ZAe(this.options.toITestItem(i), this.options.toITestItem(e));
      this.options.getApiFor(i).listener = void 0, s.actual = e, s.resolveBarrier = void 0, s.expand = 0, l && (l.hasOwnProperty("tags") && (this.diffTagRefs(e.tags, i.tags, a.toString()), delete l.tags), this.onTestItemEvent(s, {
        op: 4,
        update: l
      })), this.connectItemAndChildren(e, s, n);
      for (const [d, u] of o) this.options.getChildren(e).get(u.id) || this.removeItem(mn.joinToString(a, u.id));
      const m = s.expandLevels;
      m !== void 0 && queueMicrotask(() => {
        s.expand === 1 && (s.expandLevels = void 0, this.expand(a.toString(), m));
      }), this.documentSynced(s.actual.uri);
    }
    diffTagRefs(e, n, a) {
      const r = new Set(n.map(s => s.id));
      for (const s of e) r.delete(s.id) || this.incrementTagRefs(s);
      this.pushDiff({
        op: 1,
        item: {
          extId: a,
          item: {
            tags: e.map(s => $f(this.options.controllerId, s.id))
          }
        }
      }), r.forEach(this.decrementTagRefs, this);
    }
    incrementTagRefs(e) {
      const n = this.tags.get(e.id);
      n ? n.refCount++ : (this.tags.set(e.id, {
        refCount: 1
      }), this.pushDiff({
        op: 6,
        tag: {
          id: $f(this.options.controllerId, e.id)
        }
      }));
    }
    decrementTagRefs(e) {
      const n = this.tags.get(e);
      n && ! --n.refCount && (this.tags.delete(e), this.pushDiff({
        op: 7,
        id: $f(this.options.controllerId, e)
      }));
    }
    setItemParent(e, n) {
      this.options.getApiFor(e).parent = n && n.actual !== this.root ? n.actual : void 0;
    }
    connectItem(e, n, a) {
      this.setItemParent(e, a);
      const r = this.options.getApiFor(e);
      r.parent = a?.actual, r.listener = s => this.onTestItemEvent(n, s), this.updateExpandability(n);
    }
    connectItemAndChildren(e, n, a) {
      this.connectItem(e, n, a);
      for (const [r, s] of this.options.getChildren(e)) this.upsertItem(s, n);
    }
    updateExpandability(e) {
      let n;
      this._resolveHandler ? e.resolveBarrier ? n = e.resolveBarrier.isOpen() ? 3 : 2 : n = e.actual.canResolveChildren ? 1 : 0 : n = 0, n !== e.expand && (e.expand = n, this.pushDiff({
        op: 1,
        item: {
          extId: e.fullId.toString(),
          expand: n
        }
      }), n === 1 && e.expandLevels !== void 0 && this.resolveChildren(e));
    }
    expandChildren(e, n) {
      if (n < 0) return;
      const a = [];
      for (const [r, s] of this.options.getChildren(e.actual)) {
        const o = this.expand(mn.joinToString(e.fullId, s.id), n);
        Eo(o) && a.push(o);
      }
      if (a.length) return Promise.all(a).then(() => {});
    }
    resolveChildren(e) {
      if (e.resolveBarrier) return e.resolveBarrier;
      if (!this._resolveHandler) {
        const s = new Cr();
        return s.open(), s;
      }
      e.expand = 2, this.pushExpandStateUpdate(e);
      const n = e.resolveBarrier = new Cr(),
        a = s => {
          console.error(`Unhandled error in resolveHandler of test controller "${this.options.controllerId}"`, s);
        };
      let r;
      try {
        r = this._resolveHandler(e.actual === this.root ? void 0 : e.actual);
      } catch (s) {
        a(s);
      }
      return Eo(r) ? r.catch(a).then(() => {
        n.open(), this.updateExpandability(e);
      }) : (n.open(), this.updateExpandability(e)), e.resolveBarrier;
    }
    pushExpandStateUpdate(e) {
      this.pushDiff({
        op: 1,
        item: {
          extId: e.fullId.toString(),
          expand: e.expand
        }
      });
    }
    removeItem(e) {
      const n = this.tree.get(e);
      if (!n) throw new Error("attempting to remove non-existent child");
      this.pushDiff({
        op: 3,
        itemId: e
      });
      const a = [n];
      for (; a.length;) {
        const r = a.pop();
        if (r) {
          this.options.getApiFor(r.actual).listener = void 0;
          for (const s of r.actual.tags) this.decrementTagRefs(s.id);
          this.tree.delete(r.fullId.toString());
          for (const [s, o] of this.options.getChildren(r.actual)) a.push(this.tree.get(mn.joinToString(r.fullId, o.id)));
        }
      }
    }
    flushDiff() {
      const e = this.collectDiff();
      e.length && this.diffOpEmitter.fire(e);
    }
  },
  nNe = class extends Error {
    constructor(e) {
      super(`Attempted to insert a duplicate test item ID ${e}`);
    }
  },
  Qf = class extends Error {
    constructor(e) {
      super(`TestItem with ID "${e}" is invalid. Make sure to create it from the createTestItem method.`);
    }
  },
  aNe = class extends Error {
    constructor(e, n, a) {
      super(`TestItem with ID "${e}" is from controller "${n}" and cannot be added as a child of an item from controller "${a}".`);
    }
  },
  tNe = (e, n, a) => {
    let r = new Map();
    return {
      get size() {
        return r.size;
      },
      forEach(s, o) {
        for (const i of r.values()) s.call(o, i, this);
      },
      [Symbol.iterator]() {
        return r.entries();
      },
      replace(s) {
        const o = new Map(),
          i = new Set(r.keys()),
          l = {
            op: 5,
            ops: []
          };
        for (const m of s) {
          if (!(m instanceof a)) throw new Qf(m.id);
          const d = n(m).controllerId;
          if (d !== e.controllerId) throw new aNe(m.id, d, e.controllerId);
          if (o.has(m.id)) throw new nNe(m.id);
          o.set(m.id, m), i.delete(m.id), l.ops.push({
            op: 0,
            item: m
          });
        }
        for (const m of i.keys()) l.ops.push({
          op: 3,
          id: m
        });
        e.listener?.(l), r = o;
      },
      add(s) {
        if (!(s instanceof a)) throw new Qf(s.id);
        r.set(s.id, s), e.listener?.({
          op: 0,
          item: s
        });
      },
      delete(s) {
        r.delete(s) && e.listener?.({
          op: 3,
          id: s
        });
      },
      get(s) {
        return r.get(s);
      },
      toJSON() {
        return Array.from(r.values());
      }
    };
  },
  Nq = new WeakMap(),
  rNe = (e, n) => {
    const a = {
      controllerId: n
    };
    return Nq.set(e, a), a;
  },
  Zf = e => {
    const n = Nq.get(e);
    if (!n) throw new Qf(e?.id || "<unknown>");
    return n;
  };
T(), T();
var sNe = _e("remoteAuthorityResolverService"),
  pO = class {
    constructor(e) {
      this.id = e, this.type = 1;
    }
    toString() {
      return `Managed(${this.id})`;
    }
  },
  oNe = class {
    constructor(e, n) {
      this.host = e, this.port = n, this.type = 0;
    }
    toString() {
      return `WebSocket(${this.host}:${this.port})`;
    }
  },
  ts = (e => (e.Unknown = "Unknown", e.NotAvailable = "NotAvailable", e.TemporarilyNotAvailable = "TemporarilyNotAvailable", e.NoResolverFound = "NoResolverFound", e.InvalidAuthority = "InvalidAuthority", e))(ts || {}),
  ws = class vc extends zr {
    static isNotAvailable(n) {
      return n instanceof vc && n._code === "NotAvailable";
    }
    static isTemporarilyNotAvailable(n) {
      return n instanceof vc && n._code === "TemporarilyNotAvailable";
    }
    static isNoResolverFound(n) {
      return n instanceof vc && n._code === "NoResolverFound";
    }
    static isInvalidAuthority(n) {
      return n instanceof vc && n._code === "InvalidAuthority";
    }
    static isHandled(n) {
      return n instanceof vc && n.isHandled;
    }
    constructor(n, a = "Unknown", r) {
      super(n), this._message = n, this._code = a, this._detail = r, this.isHandled = a === "NotAvailable" && r === !0, Object.setPrototypeOf(this, vc.prototype);
    }
  };
function Mq(e) {
  const n = e.indexOf("+");
  return n === -1 ? e : e.substring(0, n);
}
var Oq = e => {
    throw TypeError(e);
  },
  _O = (e, n, a) => n.has(e) || Oq("Cannot " + a),
  Na = (e, n, a) => (_O(e, n, "read from private field"), a ? a.call(e) : n.get(e)),
  eE = (e, n, a) => n.has(e) ? Oq("Cannot add the same private member more than once") : n instanceof WeakSet ? n.add(e) : n.set(e, a),
  TO = (e, n, a, r) => (_O(e, n, "write to private field"), r ? r.call(e, a) : n.set(e, a), a),
  nE = (e, n, a) => (_O(e, n, "access private method"), a),
  od,
  pt,
  Di,
  id,
  u_;
function Pe(e) {
  return Object.assign(e, {
    apply: function (...a) {
      if (a.length === 0) return Reflect.construct(e, []);
      {
        const r = a.length === 1 ? [] : a[1];
        return Reflect.construct(e, r, a[0].constructor);
      }
    },
    call: function (...a) {
      if (a.length === 0) return Reflect.construct(e, []);
      {
        const [r, ...s] = a;
        return Reflect.construct(e, s, r.constructor);
      }
    }
  });
}
var Pq = (e => (e[e.Top = 0] = "Top", e[e.Bottom = 1] = "Bottom", e))(Pq || {}),
  Xe = class {
    constructor(e) {
      eE(this, od), TO(this, od, e);
    }
    static from(...e) {
      let n = e;
      return new Xe(function () {
        if (n) {
          for (const a of n) a && typeof a.dispose == "function" && a.dispose();
          n = void 0;
        }
      });
    }
    dispose() {
      typeof Na(this, od) == "function" && (Na(this, od).call(this), TO(this, od, void 0));
    }
  };
od = new WeakMap(), Xe = J([Pe], Xe);