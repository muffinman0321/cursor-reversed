function Z2r(t) {
  const e = [];
  if (t.dataTransfer && t.dataTransfer.types.length > 0) {
    const r = t.dataTransfer.getData(woe.EDITORS);
    if (r) try {
      e.push(..._bt(r));
    } catch {} else try {
      const a = t.dataTransfer.getData(dF.RESOURCES);
      e.push(...Ddh(a));
    } catch {}
    if (t.dataTransfer?.files) for (const a of Vea(t.dataTransfer.files)) e.push({
      resource: a,
      isExternal: !0,
      allowWorkspaceOpen: !0
    });
    const s = t.dataTransfer.getData(woe.FILES);
    if (s) try {
      const a = JSON.parse(s);
      for (const l of a) e.push({
        resource: st.file(l),
        isExternal: !0,
        allowWorkspaceOpen: !0
      });
    } catch {}
    const o = Ui.as(Lbn.DragAndDropContribution).getAll();
    for (const a of o) {
      const l = t.dataTransfer.getData(a.dataFormatKey);
      if (l) try {
        e.push(...a.getEditorInputs(l));
      } catch {}
    }
  }
  const n = [],
    i = new od();
  for (const r of e) r.resource ? i.has(r.resource) || (n.push(r), i.set(r.resource, !0)) : n.push(r);
  return n;
}
async function zea(t, e) {
  return Z2r(e);
}
function Ddh(t) {
  const e = [];
  if (t) {
    const n = JSON.parse(t);
    for (const i of n) if (i.indexOf(":") > 0) {
      const {
        selection: r,
        uri: s
      } = A8t(st.parse(i));
      e.push({
        resource: s,
        options: {
          selection: r
        }
      });
    }
  }
  return e;
}
function Nbn(t, ...e) {
  if (!t.dataTransfer) return !1;
  const n = t.dataTransfer.types,
    i = [];
  for (let r = 0; r < n.length; r++) i.push(n[r].toLowerCase());
  for (const r of e) if (i.indexOf(r.toLowerCase()) >= 0) return !0;
  return !1;
}
function Tv1(t, e, n) {
  t.dataTransfer?.setData(e, JSON.stringify(n));
}
function Ndh(t, e) {
  Tv1(e, woe.SYMBOLS, t);
}
function koe(t) {
  if (vw && typeof globalThis.vscode?.webUtils?.getPathForFile == "function") return globalThis.vscode.webUtils.getPathForFile(t);
}
function Vea(t, e = koe) {
  if (!t || t.length === 0) return [];
  const n = [];
  for (let i = 0; i < t.length; i++) {
    const r = t[i];
    if (!r) continue;
    const s = e(r);
    if (!(!s || !Aj(s))) try {
      n.push(st.file(s));
    } catch {}
  }
  return n;
}
var woe,
  Ldh,
  Lbn,
  J2r,
  TD,
  dO = L({
    "dnd.js"() {
      "use strict";

      E(), v0e(), hu(), uz(), Gl(), Ri(), Sn(), kc(), To(), woe = {
        EDITORS: "CodeEditors",
        FILES: "CodeFiles",
        SYMBOLS: "application/vnd.code.symbols",
        MARKERS: "application/vnd.code.diagnostics"
      }, Ldh = class {
        constructor() {
          this._contributions = new Map();
        }
        register(t) {
          if (this._contributions.has(t.dataFormatKey)) throw new Error(`A drag and drop contributiont with key '${t.dataFormatKey}' was already registered.`);
          this._contributions.set(t.dataFormatKey, t);
        }
        getAll() {
          return this._contributions.values();
        }
      }, Lbn = {
        DragAndDropContribution: "workbench.contributions.dragAndDrop"
      }, Ui.add(Lbn.DragAndDropContribution, new Ldh()), J2r = class zcy {
        constructor() {}
        static getInstance() {
          return zcy.INSTANCE;
        }
        hasData(e) {
          return e && e === this.proto;
        }
        clearData(e) {
          this.hasData(e) && (this.proto = void 0, this.data = void 0);
        }
        getData(e) {
          if (this.hasData(e)) return this.data;
        }
        setData(e, n) {
          n && (this.data = e, this.proto = n);
        }
      }, J2r.INSTANCE = new J2r(), TD = J2r;
    }
  });
function Odh(t) {
  const e = new Mbn();
  for (const n of t.items) {
    const i = n.type;
    if (n.kind === "string") {
      const r = new Promise(s => n.getAsString(s));
      e.append(i, zci(r));
    } else if (n.kind === "file") {
      const r = n.getAsFile();
      r && e.append(i, Ev1(r));
    }
  }
  return e;
}
function Ev1(t) {
  const e = koe(t),
    n = e ? st.parse(e) : void 0;
  return Cv1(t.name, n, async () => new Uint8Array(await t.arrayBuffer()));
}
function ePr(t, e = !1) {
  const n = Odh(t),
    i = n.get(dF.INTERNAL_URI_LIST);
  if (i) n.replace(Zk.uriList, i);else if (e || !n.has(Zk.uriList)) {
    const r = [];
    for (const s of t.items) {
      const o = s.getAsFile();
      if (o) {
        const a = koe(o);
        try {
          a ? r.push(st.file(a).toString()) : r.push(st.parse(o.name, !0).toString());
        } catch {}
      }
    }
    r.length && n.replace(Zk.uriList, zci(IHe.create(r)));
  }
  for (const r of Fdh) n.delete(r);
  return n;
}
var Fdh,
  Kea = L({
    "dnd.js"() {
      "use strict";

      E(), v0e(), Ynt(), tB(), Sn(), dO(), Fdh = Object.freeze([woe.EDITORS, woe.FILES, dF.RESOURCES, dF.INTERNAL_URI_LIST]);
    }
  }),
  R6e,
  Kci,
  bRe,
  uB,
  Wj = L({
    "bulkEditService.js"() {
      "use strict";

      E(), kt(), Sn(), Eo(), R6e = Qn("IWorkspaceEditService"), Kci = class {
        constructor(t) {
          this.metadata = t;
        }
        static convert(t) {
          return t.edits.map(e => {
            if (bRe.is(e)) return bRe.lift(e);
            if (uB.is(e)) return uB.lift(e);
            throw new Error("Unsupported edit");
          });
        }
      }, bRe = class lso extends Kci {
        constructor(e, n, i = void 0, r) {
          super(r), this.resource = e, this.textEdit = n, this.versionId = i;
        }
        static is(e) {
          return e instanceof lso ? !0 : Sg(e) && st.isUri(e.resource) && Sg(e.textEdit);
        }
        static lift(e) {
          return e instanceof lso ? e : new lso(e.resource, e.textEdit, e.versionId, e.metadata);
        }
      }, uB = class cso extends Kci {
        constructor(e, n, i = {}, r) {
          super(r), this.oldResource = e, this.newResource = n, this.options = i;
        }
        static is(e) {
          return e instanceof cso ? !0 : Sg(e) && (!!e.newResource || !!e.oldResource);
        }
        static lift(e) {
          return e instanceof cso ? e : new cso(e.oldResource, e.newResource, e.options, e.metadata);
        }
      };
    }
  });
async function Bdh(t) {
  const e = t.get(Zk.uriList);
  if (!e) return [];
  const n = await e.asString(),
    i = [];
  for (const r of IHe.parse(n)) try {
    i.push({
      uri: st.parse(r),
      originalText: r
    });
  } catch {}
  return i;
}
var tPr,
  Yea,
  Obn,
  Xea,
  Yci,
  Udh,
  J1t,
  nPr,
  Qea,
  Zea = L({
    "defaultProviders.js"() {
      "use strict";

      E(), ho(), Ynt(), zve(), Ve(), tB(), Yi(), Rr(), Sn(), Ey(), Bf(), Lt(), wr(), tPr = class {
        constructor(t) {
          this.copyMimeTypes = [], this.kind = t, this.providedDropEditKinds = [this.kind], this.providedPasteEditKinds = [this.kind];
        }
        async provideDocumentPasteEdits(t, e, n, i, r) {
          const s = await this.getEdit(n, r);
          if (s) return {
            edits: [{
              insertText: s.insertText,
              title: s.title,
              kind: s.kind,
              handledMimeType: s.handledMimeType,
              yieldTo: s.yieldTo
            }],
            dispose() {}
          };
        }
        async provideDocumentDropEdits(t, e, n, i) {
          const r = await this.getEdit(n, i);
          if (r) return {
            edits: [{
              insertText: r.insertText,
              title: r.title,
              kind: r.kind,
              handledMimeType: r.handledMimeType,
              yieldTo: r.yieldTo
            }],
            dispose() {}
          };
        }
      }, Yea = class Vcy extends tPr {
        constructor() {
          super(PC.Empty.append("text", "plain")), this.id = Vcy.id, this.dropMimeTypes = [Zk.text], this.pasteMimeTypes = [Zk.text];
        }
        async getEdit(e, n) {
          const i = e.get(Zk.text);
          if (!i || e.has(Zk.uriList)) return;
          const r = await i.asString();
          return {
            handledMimeType: Zk.text,
            title: D(1062, null),
            insertText: r,
            kind: this.kind
          };
        }
      }, Yea.id = "text", Obn = Yea, Xea = class extends tPr {
        constructor() {
          super(PC.Empty.append("uri", "path", "absolute")), this.dropMimeTypes = [Zk.uriList], this.pasteMimeTypes = [Zk.uriList];
        }
        async getEdit(t, e) {
          const n = await Bdh(t);
          if (!n.length || e.isCancellationRequested) return;
          let i = 0;
          const r = n.map(({
            uri: o,
            originalText: a
          }) => o.scheme === Mt.file ? o.fsPath : (i++, a)).join(" ");
          let s;
          return i > 0 ? s = n.length > 1 ? D(1063, null) : D(1064, null) : s = n.length > 1 ? D(1065, null) : D(1066, null), {
            handledMimeType: Zk.uriList,
            insertText: r,
            title: s,
            kind: this.kind
          };
        }
      }, Yci = class extends tPr {
        constructor(t) {
          super(PC.Empty.append("uri", "path", "relative")), this._workspaceContextService = t, this.dropMimeTypes = [Zk.uriList], this.pasteMimeTypes = [Zk.uriList];
        }
        async getEdit(t, e) {
          const n = await Bdh(t);
          if (!n.length || e.isCancellationRequested) return;
          const i = xm(n.map(({
            uri: r
          }) => {
            const s = this._workspaceContextService.getWorkspaceFolder(r);
            return s ? hD(s.uri, r) : void 0;
          }));
          if (i.length) return {
            handledMimeType: Zk.uriList,
            insertText: i.join(" "),
            title: n.length > 1 ? D(1067, null) : D(1068, null),
            kind: this.kind
          };
        }
      }, Yci = Ae([F(0, kr)], Yci), Udh = class {
        constructor() {
          this.kind = new PC("html"), this.providedPasteEditKinds = [this.kind], this.copyMimeTypes = [], this.pasteMimeTypes = ["text/html"], this._yieldTo = [{
            mimeType: Zk.text
          }];
        }
        async provideDocumentPasteEdits(t, e, n, i, r) {
          if (i.triggerKind !== vli.PasteAs && !i.only?.contains(this.kind)) return;
          const o = await n.get("text/html")?.asString();
          if (!(!o || r.isCancellationRequested)) return {
            dispose() {},
            edits: [{
              insertText: o,
              yieldTo: this._yieldTo,
              title: D(1069, null),
              kind: this.kind
            }]
          };
        }
      }, J1t = {
        scheme: "*",
        hasAccessToAllModels: !0
      }, nPr = class extends at {
        constructor(t, e) {
          super(), this._register(t.documentDropEditProvider.register(J1t, new Obn())), this._register(t.documentDropEditProvider.register(J1t, new Xea())), this._register(t.documentDropEditProvider.register(J1t, new Yci(e)));
        }
      }, nPr = Ae([F(0, Dd), F(1, kr)], nPr), Qea = class extends at {
        constructor(t, e) {
          super(), this._register(t.documentPasteEditProvider.register(J1t, new Obn())), this._register(t.documentPasteEditProvider.register(J1t, new Xea())), this._register(t.documentPasteEditProvider.register(J1t, new Yci(e))), this._register(t.documentPasteEditProvider.register(J1t, new Udh()));
        }
      }, Qea = Ae([F(0, Dd), F(1, kr)], Qea);
    }
  });
function jdh(t, e) {
  const n = [...t];
  for (; n.length > 0;) {
    const i = n.shift();
    if (!e(i)) break;
    n.unshift(...i.children);
  }
}
var Jea,
  $dh,
  R8t,
  nne,
  eta,
  Vve,
  Xci,
  Hdh,
  AHe,
  Qci,
  iPr,
  T0e,
  P6e = L({
    "snippetParser.js"() {
      "use strict";

      E(), T0(), Jea = class vZe {
        constructor() {
          this.value = "", this.pos = 0;
        }
        static isDigitCharacter(e) {
          return e >= li.Digit0 && e <= li.Digit9;
        }
        static isVariableCharacter(e) {
          return e === li.Underline || e >= li.a && e <= li.z || e >= li.A && e <= li.Z;
        }
        text(e) {
          this.value = e, this.pos = 0;
        }
        tokenText(e) {
          return this.value.substr(e.pos, e.len);
        }
        next() {
          if (this.pos >= this.value.length) return {
            type: 14,
            pos: this.pos,
            len: 0
          };
          const e = this.pos;
          let n = 0,
            i = this.value.charCodeAt(e),
            r;
          if (r = vZe._table[i], typeof r == "number") return this.pos += 1, {
            type: r,
            pos: e,
            len: 1
          };
          if (vZe.isDigitCharacter(i)) {
            r = 8;
            do n += 1, i = this.value.charCodeAt(e + n); while (vZe.isDigitCharacter(i));
            return this.pos += n, {
              type: r,
              pos: e,
              len: n
            };
          }
          if (vZe.isVariableCharacter(i)) {
            r = 9;
            do i = this.value.charCodeAt(e + ++n); while (vZe.isVariableCharacter(i) || vZe.isDigitCharacter(i));
            return this.pos += n, {
              type: r,
              pos: e,
              len: n
            };
          }
          r = 10;
          do n += 1, i = this.value.charCodeAt(e + n); while (!isNaN(i) && typeof vZe._table[i] > "u" && !vZe.isDigitCharacter(i) && !vZe.isVariableCharacter(i));
          return this.pos += n, {
            type: r,
            pos: e,
            len: n
          };
        }
      }, Jea._table = {
        [li.DollarSign]: 0,
        [li.Colon]: 1,
        [li.Comma]: 2,
        [li.OpenCurlyBrace]: 3,
        [li.CloseCurlyBrace]: 4,
        [li.Backslash]: 5,
        [li.Slash]: 6,
        [li.Pipe]: 7,
        [li.Plus]: 11,
        [li.Dash]: 12,
        [li.QuestionMark]: 13
      }, $dh = Jea, R8t = class {
        constructor() {
          this._children = [];
        }
        appendChild(t) {
          return t instanceof nne && this._children[this._children.length - 1] instanceof nne ? this._children[this._children.length - 1].value += t.value : (t.parent = this, this._children.push(t)), this;
        }
        replace(t, e) {
          const {
              parent: n
            } = t,
            i = n.children.indexOf(t),
            r = n.children.slice(0);
          r.splice(i, 1, ...e), n._children = r, (function s(o, a) {
            for (const l of o) l.parent = a, s(l.children, l);
          })(e, n);
        }
        get children() {
          return this._children;
        }
        get rightMostDescendant() {
          return this._children.length > 0 ? this._children[this._children.length - 1].rightMostDescendant : this;
        }
        get snippet() {
          let t = this;
          for (;;) {
            if (!t) return;
            if (t instanceof iPr) return t;
            t = t.parent;
          }
        }
        toString() {
          return this.children.reduce((t, e) => t + e.toString(), "");
        }
        len() {
          return 0;
        }
      }, nne = class evu extends R8t {
        constructor(e) {
          super(), this.value = e;
        }
        static escape(e) {
          return e.replace(/\$|}|\\/g, "\\$&");
        }
        toString() {
          return this.value;
        }
        toTextmateString() {
          return evu.escape(this.value);
        }
        len() {
          return this.value.length;
        }
        clone() {
          return new evu(this.value);
        }
      }, eta = class extends R8t {}, Vve = class Kcy extends eta {
        constructor(e) {
          super(), this.index = e;
        }
        static compareByIndex(e, n) {
          return e.index === n.index ? 0 : e.isFinalTabstop ? 1 : n.isFinalTabstop || e.index < n.index ? -1 : e.index > n.index ? 1 : 0;
        }
        get isFinalTabstop() {
          return this.index === 0;
        }
        get choice() {
          return this._children.length === 1 && this._children[0] instanceof Xci ? this._children[0] : void 0;
        }
        toTextmateString() {
          let e = "";
          return this.transform && (e = this.transform.toTextmateString()), this.children.length === 0 && !this.transform ? `$${this.index}` : this.children.length === 0 ? `\${${this.index}${e}}` : this.choice ? `\${${this.index}|${this.choice.toTextmateString()}|${e}}` : `\${${this.index}:${this.children.map(n => n.toTextmateString()).join("")}${e}}`;
        }
        clone() {
          const e = new Kcy(this.index);
          return this.transform && (e.transform = this.transform.clone()), e._children = this.children.map(n => n.clone()), e;
        }
      }, Xci = class Ycy extends R8t {
        constructor() {
          super(...arguments), this.options = [];
        }
        appendChild(e) {
          return e instanceof nne && (e.parent = this, this.options.push(e)), this;
        }
        toString() {
          return this.options[0].value;
        }
        toTextmateString() {
          return this.options.map(e => e.value.replace(/\||,|\\/g, "\\$&")).join(",");
        }
        len() {
          return this.options[0].len();
        }
        clone() {
          const e = new Ycy();
          return this.options.forEach(e.appendChild, e), e;
        }
      }, Hdh = class Xcy extends R8t {
        constructor() {
          super(...arguments), this.regexp = new RegExp("");
        }
        resolve(e) {
          const n = this;
          let i = !1,
            r = e.replace(this.regexp, function () {
              return i = !0, n._replace(Array.prototype.slice.call(arguments, 0, -2));
            });
          return !i && this._children.some(s => s instanceof AHe && !!s.elseValue) && (r = this._replace([])), r;
        }
        _replace(e) {
          let n = "";
          for (const i of this._children) if (i instanceof AHe) {
            let r = e[i.index] || "";
            r = i.resolve(r), n += r;
          } else n += i.toString();
          return n;
        }
        toString() {
          return "";
        }
        toTextmateString() {
          return `/${this.regexp.source}/${this.children.map(e => e.toTextmateString())}/${(this.regexp.ignoreCase ? "i" : "") + (this.regexp.global ? "g" : "")}`;
        }
        clone() {
          const e = new Xcy();
          return e.regexp = new RegExp(this.regexp.source, (this.regexp.ignoreCase ? "i" : "") + (this.regexp.global ? "g" : "")), e._children = this.children.map(n => n.clone()), e;
        }
      }, AHe = class Qcy extends R8t {
        constructor(e, n, i, r) {
          super(), this.index = e, this.shorthandName = n, this.ifValue = i, this.elseValue = r;
        }
        resolve(e) {
          return this.shorthandName === "upcase" ? e ? e.toLocaleUpperCase() : "" : this.shorthandName === "downcase" ? e ? e.toLocaleLowerCase() : "" : this.shorthandName === "capitalize" ? e ? e[0].toLocaleUpperCase() + e.substr(1) : "" : this.shorthandName === "pascalcase" ? e ? this._toPascalCase(e) : "" : this.shorthandName === "camelcase" ? e ? this._toCamelCase(e) : "" : e && typeof this.ifValue == "string" ? this.ifValue : !e && typeof this.elseValue == "string" ? this.elseValue : e || "";
        }
        _toPascalCase(e) {
          const n = e.match(/[a-z0-9]+/gi);
          return n ? n.map(i => i.charAt(0).toUpperCase() + i.substr(1)).join("") : e;
        }
        _toCamelCase(e) {
          const n = e.match(/[a-z0-9]+/gi);
          return n ? n.map((i, r) => r === 0 ? i.charAt(0).toLowerCase() + i.substr(1) : i.charAt(0).toUpperCase() + i.substr(1)).join("") : e;
        }
        toTextmateString() {
          let e = "${";
          return e += this.index, this.shorthandName ? e += `:/${this.shorthandName}` : this.ifValue && this.elseValue ? e += `:?${this.ifValue}:${this.elseValue}` : this.ifValue ? e += `:+${this.ifValue}` : this.elseValue && (e += `:-${this.elseValue}`), e += "}", e;
        }
        clone() {
          return new Qcy(this.index, this.shorthandName, this.ifValue, this.elseValue);
        }
      }, Qci = class Zcy extends eta {
        constructor(e) {
          super(), this.name = e;
        }
        resolve(e) {
          let n = e.resolve(this);
          return this.transform && (n = this.transform.resolve(n || "")), n !== void 0 ? (this._children = [new nne(n)], !0) : !1;
        }
        toTextmateString() {
          let e = "";
          return this.transform && (e = this.transform.toTextmateString()), this.children.length === 0 ? `\${${this.name}${e}}` : `\${${this.name}:${this.children.map(n => n.toTextmateString()).join("")}${e}}`;
        }
        clone() {
          const e = new Zcy(this.name);
          return this.transform && (e.transform = this.transform.clone()), e._children = this.children.map(n => n.clone()), e;
        }
      }, iPr = class Jcy extends R8t {
        get placeholderInfo() {
          if (!this._placeholders) {
            const e = [];
            let n;
            this.walk(function (i) {
              return i instanceof Vve && (e.push(i), n = !n || n.index < i.index ? i : n), !0;
            }), this._placeholders = {
              all: e,
              last: n
            };
          }
          return this._placeholders;
        }
        get placeholders() {
          const {
            all: e
          } = this.placeholderInfo;
          return e;
        }
        offset(e) {
          let n = 0,
            i = !1;
          return this.walk(r => r === e ? (i = !0, !1) : (n += r.len(), !0)), i ? n : -1;
        }
        fullLen(e) {
          let n = 0;
          return jdh([e], i => (n += i.len(), !0)), n;
        }
        enclosingPlaceholders(e) {
          const n = [];
          let {
            parent: i
          } = e;
          for (; i;) i instanceof Vve && n.push(i), i = i.parent;
          return n;
        }
        resolveVariables(e) {
          return this.walk(n => (n instanceof Qci && n.resolve(e) && (this._placeholders = void 0), !0)), this;
        }
        appendChild(e) {
          return this._placeholders = void 0, super.appendChild(e);
        }
        replace(e, n) {
          return this._placeholders = void 0, super.replace(e, n);
        }
        toTextmateString() {
          return this.children.reduce((e, n) => e + n.toTextmateString(), "");
        }
        clone() {
          const e = new Jcy();
          return this._children = this.children.map(n => n.clone()), e;
        }
        walk(e) {
          jdh(this.children, e);
        }
      }, T0e = class euy {
        constructor() {
          this._scanner = new $dh(), this._token = {
            type: 14,
            pos: 0,
            len: 0
          };
        }
        static escape(e) {
          return e.replace(/\$|}|\\/g, "\\$&");
        }
        static asInsertText(e) {
          return new euy().parse(e).toString();
        }
        static guessNeedsClipboard(e) {
          return /\${?CLIPBOARD/.test(e);
        }
        parse(e, n, i) {
          const r = new iPr();
          return this.parseFragment(e, r), this.ensureFinalTabstop(r, i ?? !1, n ?? !1), r;
        }
        parseFragment(e, n) {
          const i = n.children.length;
          for (this._scanner.text(e), this._token = this._scanner.next(); this._parse(n););
          const r = new Map(),
            s = [];
          n.walk(l => (l instanceof Vve && (l.isFinalTabstop ? r.set(0, void 0) : !r.has(l.index) && l.children.length > 0 ? r.set(l.index, l.children) : s.push(l)), !0));
          const o = (l, c) => {
              const u = r.get(l.index);
              if (!u) return;
              const d = new Vve(l.index);
              d.transform = l.transform;
              for (const h of u) {
                const p = h.clone();
                d.appendChild(p), p instanceof Vve && r.has(p.index) && !c.has(p.index) && (c.add(p.index), o(p, c), c.delete(p.index));
              }
              n.replace(l, [d]);
            },
            a = new Set();
          for (const l of s) o(l, a);
          return n.children.slice(i);
        }
        ensureFinalTabstop(e, n, i) {
          (n || i && e.placeholders.length > 0) && (e.placeholders.find(s => s.index === 0) || e.appendChild(new Vve(0)));
        }
        _accept(e, n) {
          if (e === void 0 || this._token.type === e) {
            const i = n ? this._scanner.tokenText(this._token) : !0;
            return this._token = this._scanner.next(), i;
          }
          return !1;
        }
        _backTo(e) {
          return this._scanner.pos = e.pos + e.len, this._token = e, !1;
        }
        _until(e) {
          const n = this._token;
          for (; this._token.type !== e;) {
            if (this._token.type === 14) return !1;
            if (this._token.type === 5) {
              const r = this._scanner.next();
              if (r.type !== 0 && r.type !== 4 && r.type !== 5) return !1;
            }
            this._token = this._scanner.next();
          }
          const i = this._scanner.value.substring(n.pos, this._token.pos).replace(/\\(\$|}|\\)/g, "$1");
          return this._token = this._scanner.next(), i;
        }
        _parse(e) {
          return this._parseEscaped(e) || this._parseTabstopOrVariableName(e) || this._parseComplexPlaceholder(e) || this._parseComplexVariable(e) || this._parseAnything(e);
        }
        _parseEscaped(e) {
          let n;
          return (n = this._accept(5, !0)) ? (n = this._accept(0, !0) || this._accept(4, !0) || this._accept(5, !0) || n, e.appendChild(new nne(n)), !0) : !1;
        }
        _parseTabstopOrVariableName(e) {
          let n;
          const i = this._token;
          return this._accept(0) && (n = this._accept(9, !0) || this._accept(8, !0)) ? (e.appendChild(/^\d+$/.test(n) ? new Vve(Number(n)) : new Qci(n)), !0) : this._backTo(i);
        }
        _parseComplexPlaceholder(e) {
          let n;
          const i = this._token;
          if (!(this._accept(0) && this._accept(3) && (n = this._accept(8, !0)))) return this._backTo(i);
          const s = new Vve(Number(n));
          if (this._accept(1)) for (;;) {
            if (this._accept(4)) return e.appendChild(s), !0;
            if (!this._parse(s)) return e.appendChild(new nne("${" + n + ":")), s.children.forEach(e.appendChild, e), !0;
          } else if (s.index > 0 && this._accept(7)) {
            const o = new Xci();
            for (;;) {
              if (this._parseChoiceElement(o)) {
                if (this._accept(2)) continue;
                if (this._accept(7) && (s.appendChild(o), this._accept(4))) return e.appendChild(s), !0;
              }
              return this._backTo(i), !1;
            }
          } else return this._accept(6) ? this._parseTransform(s) ? (e.appendChild(s), !0) : (this._backTo(i), !1) : this._accept(4) ? (e.appendChild(s), !0) : this._backTo(i);
        }
        _parseChoiceElement(e) {
          const n = this._token,
            i = [];
          for (; !(this._token.type === 2 || this._token.type === 7);) {
            let r;
            if ((r = this._accept(5, !0)) ? r = this._accept(2, !0) || this._accept(7, !0) || this._accept(5, !0) || r : r = this._accept(void 0, !0), !r) return this._backTo(n), !1;
            i.push(r);
          }
          return i.length === 0 ? (this._backTo(n), !1) : (e.appendChild(new nne(i.join(""))), !0);
        }
        _parseComplexVariable(e) {
          let n;
          const i = this._token;
          if (!(this._accept(0) && this._accept(3) && (n = this._accept(9, !0)))) return this._backTo(i);
          const s = new Qci(n);
          if (this._accept(1)) for (;;) {
            if (this._accept(4)) return e.appendChild(s), !0;
            if (!this._parse(s)) return e.appendChild(new nne("${" + n + ":")), s.children.forEach(e.appendChild, e), !0;
          } else return this._accept(6) ? this._parseTransform(s) ? (e.appendChild(s), !0) : (this._backTo(i), !1) : this._accept(4) ? (e.appendChild(s), !0) : this._backTo(i);
        }
        _parseTransform(e) {
          const n = new Hdh();
          let i = "",
            r = "";
          for (; !this._accept(6);) {
            let s;
            if (s = this._accept(5, !0)) {
              s = this._accept(6, !0) || s, i += s;
              continue;
            }
            if (this._token.type !== 14) {
              i += this._accept(void 0, !0);
              continue;
            }
            return !1;
          }
          for (; !this._accept(6);) {
            let s;
            if (s = this._accept(5, !0)) {
              s = this._accept(5, !0) || this._accept(6, !0) || s, n.appendChild(new nne(s));
              continue;
            }
            if (!(this._parseFormatString(n) || this._parseAnything(n))) return !1;
          }
          for (; !this._accept(4);) {
            if (this._token.type !== 14) {
              r += this._accept(void 0, !0);
              continue;
            }
            return !1;
          }
          try {
            n.regexp = new RegExp(i, r);
          } catch {
            return !1;
          }
          return e.transform = n, !0;
        }
        _parseFormatString(e) {
          const n = this._token;
          if (!this._accept(0)) return !1;
          let i = !1;
          this._accept(3) && (i = !0);
          const r = this._accept(8, !0);
          if (r) {
            if (i) {
              if (this._accept(4)) return e.appendChild(new AHe(Number(r))), !0;
              if (!this._accept(1)) return this._backTo(n), !1;
            } else return e.appendChild(new AHe(Number(r))), !0;
          } else return this._backTo(n), !1;
          if (this._accept(6)) {
            const s = this._accept(9, !0);
            return !s || !this._accept(4) ? (this._backTo(n), !1) : (e.appendChild(new AHe(Number(r), s)), !0);
          } else if (this._accept(11)) {
            const s = this._until(4);
            if (s) return e.appendChild(new AHe(Number(r), void 0, s, void 0)), !0;
          } else if (this._accept(12)) {
            const s = this._until(4);
            if (s) return e.appendChild(new AHe(Number(r), void 0, void 0, s)), !0;
          } else if (this._accept(13)) {
            const s = this._until(1);
            if (s) {
              const o = this._until(4);
              if (o) return e.appendChild(new AHe(Number(r), void 0, s, o)), !0;
            }
          } else {
            const s = this._until(4);
            if (s) return e.appendChild(new AHe(Number(r), void 0, void 0, s)), !0;
          }
          return this._backTo(n), !1;
        }
        _parseAnything(e) {
          return this._token.type !== 14 ? (e.appendChild(new nne(this._scanner.tokenText(this._token))), this._accept(void 0), !0) : !1;
        }
      };
    }
  });
function Wdh(t, e, n) {
  return (typeof n.insertText == "string" ? n.insertText === "" : n.insertText.snippet === "") ? {
    edits: n.additionalEdit?.edits ?? []
  } : {
    edits: [...e.map(i => new bRe(t, {
      range: i,
      text: typeof n.insertText == "string" ? T0e.escape(n.insertText) + "$0" : n.insertText.snippet,
      insertAsSnippet: !0
    })), ...(n.additionalEdit?.edits ?? [])]
  };
}
function Gdh(t) {
  function e(o, a) {
    return "mimeType" in o ? o.mimeType === a.handledMimeType : !!a.kind && o.kind.contains(a.kind);
  }
  const n = new Map();
  for (const o of t) for (const a of o.yieldTo ?? []) for (const l of t) if (l !== o && e(a, l)) {
    let c = n.get(o);
    c || (c = [], n.set(o, c)), c.push(l);
  }
  if (!n.size) return Array.from(t);
  const i = new Set(),
    r = [];
  function s(o) {
    if (!o.length) return [];
    const a = o[0];
    if (r.includes(a)) return console.warn("Yield to cycle detected", a), o;
    if (i.has(a)) return s(o.slice(1));
    let l = [];
    const c = n.get(a);
    return c && (r.push(a), l = s(c), r.pop()), i.add(a), [...l, a, ...s(o.slice(1))];
  }
  return s(Array.from(t));
}