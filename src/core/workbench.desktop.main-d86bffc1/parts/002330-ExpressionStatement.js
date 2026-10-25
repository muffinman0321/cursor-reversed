hMp._table = {
  [Cn.DollarSign]: 0,
  [Cn.Colon]: 1,
  [Cn.Comma]: 2,
  [Cn.OpenCurlyBrace]: 3,
  [Cn.CloseCurlyBrace]: 4,
  [Cn.Backslash]: 5,
  [Cn.Slash]: 6,
  [Cn.Pipe]: 7,
  [Cn.Plus]: 11,
  [Cn.Dash]: 12,
  [Cn.QuestionMark]: 13
};
var E1b = hMp,
  yQt = class {
    constructor() {
      this._children = [];
    }
    appendChild(e) {
      return e instanceof hQ && this._children[this._children.length - 1] instanceof hQ ? this._children[this._children.length - 1].value += e.value : (e.parent = this, this._children.push(e)), this;
    }
    replace(e, t) {
      const {
          parent: n
        } = e,
        i = n.children.indexOf(e),
        r = n.children.slice(0);
      r.splice(i, 1, ...t), n._children = r, (function s(o, a) {
        for (const c of o) c.parent = a, s(c.children, c);
      })(t, n);
    }
    get children() {
      return this._children;
    }
    get rightMostDescendant() {
      return this._children.length > 0 ? this._children[this._children.length - 1].rightMostDescendant : this;
    }
    get snippet() {
      let e = this;
      for (;;) {
        if (!e) return;
        if (e instanceof aqo) return e;
        e = e.parent;
      }
    }
    toString() {
      return this.children.reduce((e, t) => e + t.toString(), "");
    }
    len() {
      return 0;
    }
  },
  hQ = class WUa extends yQt {
    constructor(t) {
      super(), this.value = t;
    }
    static escape(t) {
      return t.replace(/\$|}|\\/g, "\\$&");
    }
    toString() {
      return this.value;
    }
    toTextmateString() {
      return WUa.escape(this.value);
    }
    len() {
      return this.value.length;
    }
    clone() {
      return new WUa(this.value);
    }
  },
  pMp = class extends yQt {},
  Wpe = class PZm extends pMp {
    constructor(t) {
      super(), this.index = t;
    }
    static compareByIndex(t, n) {
      return t.index === n.index ? 0 : t.isFinalTabstop ? 1 : n.isFinalTabstop || t.index < n.index ? -1 : t.index > n.index ? 1 : 0;
    }
    get isFinalTabstop() {
      return this.index === 0;
    }
    get choice() {
      return this._children.length === 1 && this._children[0] instanceof ygr ? this._children[0] : void 0;
    }
    toTextmateString() {
      let t = "";
      return this.transform && (t = this.transform.toTextmateString()), this.children.length === 0 && !this.transform ? `$${this.index}` : this.children.length === 0 ? `\${${this.index}${t}}` : this.choice ? `\${${this.index}|${this.choice.toTextmateString()}|${t}}` : `\${${this.index}:${this.children.map(n => n.toTextmateString()).join("")}${t}}`;
    }
    clone() {
      const t = new PZm(this.index);
      return this.transform && (t.transform = this.transform.clone()), t._children = this.children.map(n => n.clone()), t;
    }
  },
  ygr = class LZm extends yQt {
    constructor() {
      super(...arguments), this.options = [];
    }
    appendChild(t) {
      return t instanceof hQ && (t.parent = this, this.options.push(t)), this;
    }
    toString() {
      return this.options[0].value;
    }
    toTextmateString() {
      return this.options.map(t => t.value.replace(/\||,|\\/g, "\\$&")).join(",");
    }
    len() {
      return this.options[0].len();
    }
    clone() {
      const t = new LZm();
      return this.options.forEach(t.appendChild, t), t;
    }
  },
  I1b = class NZm extends yQt {
    constructor() {
      super(...arguments), this.regexp = new RegExp("");
    }
    resolve(t) {
      const n = this;
      let i = !1,
        r = t.replace(this.regexp, function () {
          return i = !0, n._replace(Array.prototype.slice.call(arguments, 0, -2));
        });
      return !i && this._children.some(s => s instanceof WHe && !!s.elseValue) && (r = this._replace([])), r;
    }
    _replace(t) {
      let n = "";
      for (const i of this._children) if (i instanceof WHe) {
        let r = t[i.index] || "";
        r = i.resolve(r), n += r;
      } else n += i.toString();
      return n;
    }
    toString() {
      return "";
    }
    toTextmateString() {
      return `/${this.regexp.source}/${this.children.map(t => t.toTextmateString())}/${(this.regexp.ignoreCase ? "i" : "") + (this.regexp.global ? "g" : "")}`;
    }
    clone() {
      const t = new NZm();
      return t.regexp = new RegExp(this.regexp.source, (this.regexp.ignoreCase ? "i" : "") + (this.regexp.global ? "g" : "")), t._children = this.children.map(n => n.clone()), t;
    }
  },
  WHe = class OZm extends yQt {
    constructor(t, n, i, r) {
      super(), this.index = t, this.shorthandName = n, this.ifValue = i, this.elseValue = r;
    }
    resolve(t) {
      return this.shorthandName === "upcase" ? t ? t.toLocaleUpperCase() : "" : this.shorthandName === "downcase" ? t ? t.toLocaleLowerCase() : "" : this.shorthandName === "capitalize" ? t ? t[0].toLocaleUpperCase() + t.substr(1) : "" : this.shorthandName === "pascalcase" ? t ? this._toPascalCase(t) : "" : this.shorthandName === "camelcase" ? t ? this._toCamelCase(t) : "" : t && typeof this.ifValue == "string" ? this.ifValue : !t && typeof this.elseValue == "string" ? this.elseValue : t || "";
    }
    _toPascalCase(t) {
      const n = t.match(/[a-z0-9]+/gi);
      return n ? n.map(i => i.charAt(0).toUpperCase() + i.substr(1)).join("") : t;
    }
    _toCamelCase(t) {
      const n = t.match(/[a-z0-9]+/gi);
      return n ? n.map((i, r) => r === 0 ? i.charAt(0).toLowerCase() + i.substr(1) : i.charAt(0).toUpperCase() + i.substr(1)).join("") : t;
    }
    toTextmateString() {
      let t = "${";
      return t += this.index, this.shorthandName ? t += `:/${this.shorthandName}` : this.ifValue && this.elseValue ? t += `:?${this.ifValue}:${this.elseValue}` : this.ifValue ? t += `:+${this.ifValue}` : this.elseValue && (t += `:-${this.elseValue}`), t += "}", t;
    }
    clone() {
      return new OZm(this.index, this.shorthandName, this.ifValue, this.elseValue);
    }
  },
  Sgr = class FZm extends pMp {
    constructor(t) {
      super(), this.name = t;
    }
    resolve(t) {
      let n = t.resolve(this);
      return this.transform && (n = this.transform.resolve(n || "")), n !== void 0 ? (this._children = [new hQ(n)], !0) : !1;
    }
    toTextmateString() {
      let t = "";
      return this.transform && (t = this.transform.toTextmateString()), this.children.length === 0 ? `\${${this.name}${t}}` : `\${${this.name}:${this.children.map(n => n.toTextmateString()).join("")}${t}}`;
    }
    clone() {
      const t = new FZm(this.name);
      return this.transform && (t.transform = this.transform.clone()), t._children = this.children.map(n => n.clone()), t;
    }
  };
function mMp(e, t) {
  const n = [...e];
  for (; n.length > 0;) {
    const i = n.shift();
    if (!t(i)) break;
    n.unshift(...i.children);
  }
}
var aqo = class BZm extends yQt {
    get placeholderInfo() {
      if (!this._placeholders) {
        const t = [];
        let n;
        this.walk(function (i) {
          return i instanceof Wpe && (t.push(i), n = !n || n.index < i.index ? i : n), !0;
        }), this._placeholders = {
          all: t,
          last: n
        };
      }
      return this._placeholders;
    }
    get placeholders() {
      const {
        all: t
      } = this.placeholderInfo;
      return t;
    }
    offset(t) {
      let n = 0,
        i = !1;
      return this.walk(r => r === t ? (i = !0, !1) : (n += r.len(), !0)), i ? n : -1;
    }
    fullLen(t) {
      let n = 0;
      return mMp([t], i => (n += i.len(), !0)), n;
    }
    enclosingPlaceholders(t) {
      const n = [];
      let {
        parent: i
      } = t;
      for (; i;) i instanceof Wpe && n.push(i), i = i.parent;
      return n;
    }
    resolveVariables(t) {
      return this.walk(n => (n instanceof Sgr && n.resolve(t) && (this._placeholders = void 0), !0)), this;
    }
    appendChild(t) {
      return this._placeholders = void 0, super.appendChild(t);
    }
    replace(t, n) {
      return this._placeholders = void 0, super.replace(t, n);
    }
    toTextmateString() {
      return this.children.reduce((t, n) => t + n.toTextmateString(), "");
    }
    clone() {
      const t = new BZm();
      return this._children = this.children.map(n => n.clone()), t;
    }
    walk(t) {
      mMp(this.children, t);
    }
  },
  Lae = class UZm {
    constructor() {
      this._scanner = new E1b(), this._token = {
        type: 14,
        pos: 0,
        len: 0
      };
    }
    static escape(t) {
      return t.replace(/\$|}|\\/g, "\\$&");
    }
    static asInsertText(t) {
      return new UZm().parse(t).toString();
    }
    static guessNeedsClipboard(t) {
      return /\${?CLIPBOARD/.test(t);
    }
    parse(t, n, i) {
      const r = new aqo();
      return this.parseFragment(t, r), this.ensureFinalTabstop(r, i ?? !1, n ?? !1), r;
    }
    parseFragment(t, n) {
      const i = n.children.length;
      for (this._scanner.text(t), this._token = this._scanner.next(); this._parse(n););
      const r = new Map(),
        s = [];
      n.walk(c => (c instanceof Wpe && (c.isFinalTabstop ? r.set(0, void 0) : !r.has(c.index) && c.children.length > 0 ? r.set(c.index, c.children) : s.push(c)), !0));
      const o = (c, l) => {
          const u = r.get(c.index);
          if (!u) return;
          const h = new Wpe(c.index);
          h.transform = c.transform;
          for (const p of u) {
            const g = p.clone();
            h.appendChild(g), g instanceof Wpe && r.has(g.index) && !l.has(g.index) && (l.add(g.index), o(g, l), l.delete(g.index));
          }
          n.replace(c, [h]);
        },
        a = new Set();
      for (const c of s) o(c, a);
      return n.children.slice(i);
    }
    ensureFinalTabstop(t, n, i) {
      (n || i && t.placeholders.length > 0) && (t.placeholders.find(s => s.index === 0) || t.appendChild(new Wpe(0)));
    }
    _accept(t, n) {
      if (t === void 0 || this._token.type === t) {
        const i = n ? this._scanner.tokenText(this._token) : !0;
        return this._token = this._scanner.next(), i;
      }
      return !1;
    }
    _backTo(t) {
      return this._scanner.pos = t.pos + t.len, this._token = t, !1;
    }
    _until(t) {
      const n = this._token;
      for (; this._token.type !== t;) {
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
    _parse(t) {
      return this._parseEscaped(t) || this._parseTabstopOrVariableName(t) || this._parseComplexPlaceholder(t) || this._parseComplexVariable(t) || this._parseAnything(t);
    }
    _parseEscaped(t) {
      let n;
      return (n = this._accept(5, !0)) ? (n = this._accept(0, !0) || this._accept(4, !0) || this._accept(5, !0) || n, t.appendChild(new hQ(n)), !0) : !1;
    }
    _parseTabstopOrVariableName(t) {
      let n;
      const i = this._token;
      return this._accept(0) && (n = this._accept(9, !0) || this._accept(8, !0)) ? (t.appendChild(/^\d+$/.test(n) ? new Wpe(Number(n)) : new Sgr(n)), !0) : this._backTo(i);
    }
    _parseComplexPlaceholder(t) {
      let n;
      const i = this._token;
      if (!(this._accept(0) && this._accept(3) && (n = this._accept(8, !0)))) return this._backTo(i);
      const s = new Wpe(Number(n));
      if (this._accept(1)) for (;;) {
        if (this._accept(4)) return t.appendChild(s), !0;
        if (!this._parse(s)) return t.appendChild(new hQ("${" + n + ":")), s.children.forEach(t.appendChild, t), !0;
      } else if (s.index > 0 && this._accept(7)) {
        const o = new ygr();
        for (;;) {
          if (this._parseChoiceElement(o)) {
            if (this._accept(2)) continue;
            if (this._accept(7) && (s.appendChild(o), this._accept(4))) return t.appendChild(s), !0;
          }
          return this._backTo(i), !1;
        }
      } else return this._accept(6) ? this._parseTransform(s) ? (t.appendChild(s), !0) : (this._backTo(i), !1) : this._accept(4) ? (t.appendChild(s), !0) : this._backTo(i);
    }
    _parseChoiceElement(t) {
      const n = this._token,
        i = [];
      for (; !(this._token.type === 2 || this._token.type === 7);) {
        let r;
        if ((r = this._accept(5, !0)) ? r = this._accept(2, !0) || this._accept(7, !0) || this._accept(5, !0) || r : r = this._accept(void 0, !0), !r) return this._backTo(n), !1;
        i.push(r);
      }
      return i.length === 0 ? (this._backTo(n), !1) : (t.appendChild(new hQ(i.join(""))), !0);
    }
    _parseComplexVariable(t) {
      let n;
      const i = this._token;
      if (!(this._accept(0) && this._accept(3) && (n = this._accept(9, !0)))) return this._backTo(i);
      const s = new Sgr(n);
      if (this._accept(1)) for (;;) {
        if (this._accept(4)) return t.appendChild(s), !0;
        if (!this._parse(s)) return t.appendChild(new hQ("${" + n + ":")), s.children.forEach(t.appendChild, t), !0;
      } else return this._accept(6) ? this._parseTransform(s) ? (t.appendChild(s), !0) : (this._backTo(i), !1) : this._accept(4) ? (t.appendChild(s), !0) : this._backTo(i);
    }
    _parseTransform(t) {
      const n = new I1b();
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
          s = this._accept(5, !0) || this._accept(6, !0) || s, n.appendChild(new hQ(s));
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
      return t.transform = n, !0;
    }
    _parseFormatString(t) {
      const n = this._token;
      if (!this._accept(0)) return !1;
      let i = !1;
      this._accept(3) && (i = !0);
      const r = this._accept(8, !0);
      if (r) {
        if (i) {
          if (this._accept(4)) return t.appendChild(new WHe(Number(r))), !0;
          if (!this._accept(1)) return this._backTo(n), !1;
        } else return t.appendChild(new WHe(Number(r))), !0;
      } else return this._backTo(n), !1;
      if (this._accept(6)) {
        const s = this._accept(9, !0);
        return !s || !this._accept(4) ? (this._backTo(n), !1) : (t.appendChild(new WHe(Number(r), s)), !0);
      } else if (this._accept(11)) {
        const s = this._until(4);
        if (s) return t.appendChild(new WHe(Number(r), void 0, s, void 0)), !0;
      } else if (this._accept(12)) {
        const s = this._until(4);
        if (s) return t.appendChild(new WHe(Number(r), void 0, void 0, s)), !0;
      } else if (this._accept(13)) {
        const s = this._until(1);
        if (s) {
          const o = this._until(4);
          if (o) return t.appendChild(new WHe(Number(r), void 0, s, o)), !0;
        }
      } else {
        const s = this._until(4);
        if (s) return t.appendChild(new WHe(Number(r), void 0, void 0, s)), !0;
      }
      return this._backTo(n), !1;
    }
    _parseAnything(t) {
      return this._token.type !== 14 ? (t.appendChild(new hQ(this._scanner.tokenText(this._token))), this._accept(void 0), !0) : !1;
    }
  };
function gMp(e, t, n) {
  return (typeof n.insertText == "string" ? n.insertText === "" : n.insertText.snippet === "") ? {
    edits: n.additionalEdit?.edits ?? []
  } : {
    edits: [...t.map(i => new zM(e, {
      range: i,
      text: typeof n.insertText == "string" ? Lae.escape(n.insertText) + "$0" : n.insertText.snippet,
      insertAsSnippet: !0
    })), ...(n.additionalEdit?.edits ?? [])]
  };
}
function fMp(e) {
  function t(o, a) {
    return "mimeType" in o ? o.mimeType === a.handledMimeType : !!a.kind && o.kind.contains(a.kind);
  }
  const n = new Map();
  for (const o of e) for (const a of o.yieldTo ?? []) for (const c of e) if (c !== o && t(a, c)) {
    let l = n.get(o);
    l || (l = [], n.set(o, l)), l.push(c);
  }
  if (!n.size) return Array.from(e);
  const i = new Set(),
    r = [];
  function s(o) {
    if (!o.length) return [];
    const a = o[0];
    if (r.includes(a)) return console.warn("Yield to cycle detected", a), o;
    if (i.has(a)) return s(o.slice(1));
    let c = [];
    const l = n.get(a);
    return l && (r.push(a), c = s(l), r.pop()), i.add(a), [...c, a, ...s(o.slice(1))];
  }
  return s(Array.from(e));
}
I(), we();
var x1b = class $Zm extends Ee {
  constructor(t, n) {
    super(), this.edits = t, this._disposables = this._register(new on()), this._disposables.value = n;
  }
  take() {
    return new $Zm(this.edits, this._disposables.clearAndLeak());
  }
};
wve(), I(), Jt(), gn(), Si(), we(), Ls(), Ar(), rr(), Av(), nt();
var A1b = Zd.register({
    description: "inline-progress-widget",
    stickiness: 1,
    showIfCollapsed: !0,
    after: {
      content: qKe,
      inlineClassName: "inline-editor-progress-decoration",
      inlineClassNameAffectsLetterSpacing: !0
    }
  }),
  vMp = class HZm extends Ee {
    constructor(t, n, i, r, s) {
      super(), this.typeId = t, this.editor = n, this.range = i, this.delegate = s, this.allowEditorOverflow = !1, this.suppressMouseDown = !0, this.create(r), this.editor.addContentWidget(this), this.editor.layoutContentWidget(this);
    }
    create(t) {
      this.domNode = ze(".inline-progress-widget"), this.domNode.role = "button", this.domNode.title = t;
      const n = ze("span.icon");
      this.domNode.append(n), n.classList.add(...Ft.asClassNameArray(Oe.loading), "codicon-modifier-spin");
      const i = () => {
        const r = this.editor.getOption(68);
        this.domNode.style.height = `${r}px`, this.domNode.style.width = `${Math.ceil(.8 * r)}px`;
      };
      i(), this._register(this.editor.onDidChangeConfiguration(r => {
        (r.hasChanged(54) || r.hasChanged(68)) && i();
      })), this._register(Yt(this.domNode, On.CLICK, r => {
        this.delegate.cancel();
      }));
    }
    getId() {
      return HZm.baseId + "." + this.typeId;
    }
    getDomNode() {
      return this.domNode;
    }
    getPosition() {
      return {
        position: {
          lineNumber: this.range.startLineNumber,
          column: this.range.startColumn
        },
        preference: [0]
      };
    }
    dispose() {
      super.dispose(), this.editor.removeContentWidget(this);
    }
  };
vMp.baseId = "editor.widget.inlineProgressWidget";
var R1b = vMp,
  kgr = class extends Ee {
    constructor(e, t, n) {
      super(), this.id = e, this._editor = t, this._instantiationService = n, this._showDelay = 500, this._showPromise = this._register(new on()), this._currentWidget = this._register(new on()), this._operationIdPool = 0, this._currentDecorations = t.createDecorationsCollection();
    }
    dispose() {
      super.dispose(), this._currentDecorations.clear();
    }
    async showWhile(e, t, n, i, r) {
      const s = this._operationIdPool++;
      this._currentOperation = s, this.clear(), this._showPromise.value = nl(() => {
        const o = _t.fromPositions(e);
        this._currentDecorations.set([{
          range: o,
          options: A1b
        }]).length > 0 && (this._currentWidget.value = this._instantiationService.createInstance(R1b, this.id, this._editor, o, t, i));
      }, r ?? this._showDelay);
      try {
        return await n;
      } finally {
        this._currentOperation === s && (this.clear(), this._currentOperation = void 0);
      }
    }
    clear() {
      this._showPromise.clear(), this._currentDecorations.clear(), this._currentWidget.clear();
    }
  };
kgr = re([C(2, wt)], kgr), IXe(), I(), Jt(), I(), Jt(), t3t(), jg(), S$(), xI(), Ff(), NE(), zo(), Si(), Tm(), Ct(), kg(), we(), Ar(), ut(), BU();
var LfC = {
    buttonBackground: "#0E639C",
    buttonHoverBackground: "#006BB3",
    buttonSeparator: Ri.white.toString(),
    buttonForeground: Ri.white.toString(),
    buttonBorder: void 0,
    buttonSecondaryBackground: void 0,
    buttonSecondaryForeground: void 0,
    buttonSecondaryHoverBackground: void 0
  },
  Kx = class extends Ee {
    constructor(e, t) {
      super(), this._label = "", this._onDidClick = this._register(new be()), this._onDidEscape = this._register(new be()), this.options = t, this._element = document.createElement("a"), this._element.classList.add("monaco-button"), this._element.tabIndex = 0, this._element.setAttribute("role", "button"), this._element.classList.toggle("secondary", !!t.secondary);
      const n = t.secondary ? t.buttonSecondaryBackground : t.buttonBackground,
        i = t.secondary ? t.buttonSecondaryForeground : t.buttonForeground;
      this._element.style.color = i || "", this._element.style.backgroundColor = n || "", t.supportShortLabel && (this._labelShortElement = document.createElement("div"), this._labelShortElement.classList.add("monaco-button-label-short"), this._element.appendChild(this._labelShortElement), this._labelElement = document.createElement("div"), this._labelElement.classList.add("monaco-button-label"), this._element.appendChild(this._labelElement), this._element.classList.add("monaco-text-button-with-short-label")), typeof t.title == "string" && this.setTitle(t.title), typeof t.ariaLabel == "string" && this._element.setAttribute("aria-label", t.ariaLabel), e.appendChild(this._element), this._register(ZT.addTarget(this._element)), [On.CLICK, sv.Tap].forEach(r => {
        this._register(Yt(this._element, r, s => {
          if (!this.enabled) {
            Xc.stop(s);
            return;
          }
          this._onDidClick.fire(s);
        }));
      }), this._register(Yt(this._element, On.KEY_DOWN, r => {
        const s = new Cu(r);
        let o = !1;
        this.enabled && (s.equals(3) || s.equals(10)) ? (this._onDidClick.fire(r), o = !0) : s.equals(9) && (this._onDidEscape.fire(r), this._element.blur(), o = !0), o && Xc.stop(s, !0);
      })), this._register(Yt(this._element, On.MOUSE_OVER, r => {
        this._element.classList.contains("disabled") || this.updateBackground(!0);
      })), this._register(Yt(this._element, On.MOUSE_OUT, r => {
        this.updateBackground(!1);
      })), this.focusTracker = this._register(uw(this._element)), this._register(this.focusTracker.onDidFocus(() => {
        this.enabled && this.updateBackground(!0);
      })), this._register(this.focusTracker.onDidBlur(() => {
        this.enabled && this.updateBackground(!1);
      }));
    }
    get onDidClick() {
      return this._onDidClick.event;
    }
    get onDidEscape() {
      return this._onDidEscape.event;
    }
    dispose() {
      super.dispose(), this._element.remove();
    }
    getContentElements(e) {
      const t = [];
      for (let n of bS(e)) if (typeof n == "string") {
        if (n = n.trim(), n === "") continue;
        const i = document.createElement("span");
        i.textContent = n, t.push(i);
      } else t.push(n);
      return t;
    }
    updateBackground(e) {
      let t;
      this.options.secondary ? t = e ? this.options.buttonSecondaryHoverBackground : this.options.buttonSecondaryBackground : t = e ? this.options.buttonHoverBackground : this.options.buttonBackground, t && (this._element.style.backgroundColor = t);
    }
    get element() {
      return this._element;
    }
    set label(e) {
      if (this._label === e || JT(this._label) && JT(e) && mJc(this._label, e)) return;
      this._element.classList.add("monaco-text-button");
      const t = this.options.supportShortLabel ? this._labelElement : this._element;
      if (JT(e)) {
        const i = a0e(e, {
          inline: !0
        });
        i.dispose();
        const r = i.element.querySelector("p")?.innerHTML;
        if (r) {
          const s = aue.sanitize(r, {
            ADD_TAGS: ["b", "i", "u", "code", "span"],
            ALLOWED_ATTR: ["class"],
            RETURN_TRUSTED_TYPE: !0
          });
          t.innerHTML = s;
        } else Cp(t);
      } else this.options.supportIcons ? Cp(t, ...this.getContentElements(e)) : t.textContent = e;
      let n = "";
      typeof this.options.title == "string" ? n = this.options.title : this.options.title && (n = L0i(e)), this.setTitle(n), this._setAriaLabel(), this._label = e;
    }
    get label() {
      return this._label;
    }
    set labelShort(e) {
      !this.options.supportShortLabel || !this._labelShortElement || (this.options.supportIcons ? Cp(this._labelShortElement, ...this.getContentElements(e)) : this._labelShortElement.textContent = e);
    }
    _setAriaLabel() {
      typeof this.options.ariaLabel == "string" ? this._element.setAttribute("aria-label", this.options.ariaLabel) : typeof this.options.title == "string" && this._element.setAttribute("aria-label", this.options.title);
    }
    set icon(e) {
      this._setAriaLabel();
      const t = Array.from(this._element.classList).filter(n => n.startsWith("codicon-"));
      this._element.classList.remove(...t), this._element.classList.add(...Ft.asClassNameArray(e));
    }
    set enabled(e) {
      e ? (this._element.classList.remove("disabled"), this._element.setAttribute("aria-disabled", String(!1)), this._element.tabIndex = 0) : (this._element.classList.add("disabled"), this._element.setAttribute("aria-disabled", String(!0)));
    }
    get enabled() {
      return !this._element.classList.contains("disabled");
    }
    set checked(e) {
      e ? (this._element.classList.add("checked"), this._element.setAttribute("aria-checked", "true")) : (this._element.classList.remove("checked"), this._element.setAttribute("aria-checked", "false"));
    }
    get checked() {
      return this._element.classList.contains("checked");
    }
    setTitle(e) {
      !this._hover && e !== "" ? this._hover = this._register(tF().setupManagedHover(this.options.hoverDelegate ?? dh("element"), this._element, e)) : this._hover && this._hover.update(e);
    }
    focus() {
      this._element.focus();
    }
    hasFocus() {
      return yD(this._element);
    }
  },
  tHn = class extends Ee {
    constructor(e, t) {
      super(), this._onDidClick = this._register(new be()), this.onDidClick = this._onDidClick.event, this.element = document.createElement("div"), this.element.classList.add("monaco-button-dropdown"), e.appendChild(this.element), t.hoverDelegate || (t = {
        ...t,
        hoverDelegate: this._register(PV())
      }), this.primaryButton = this._register(new Kx(this.element, t)), this._register(this.primaryButton.onDidClick(r => this._onDidClick.fire(r))), this.action = this._register(new dr("primaryAction", L0i(this.primaryButton.label), void 0, !0, async () => this._onDidClick.fire(void 0))), this.separatorContainer = document.createElement("div"), this.separatorContainer.classList.add("monaco-button-dropdown-separator"), this.separator = document.createElement("div"), this.separatorContainer.appendChild(this.separator), this.element.appendChild(this.separatorContainer);
      const n = t.buttonBorder;
      n && (this.separatorContainer.style.borderTop = "1px solid " + n, this.separatorContainer.style.borderBottom = "1px solid " + n);
      const i = t.secondary ? t.buttonSecondaryBackground : t.buttonBackground;
      this.separatorContainer.style.backgroundColor = i ?? "", this.separator.style.backgroundColor = t.buttonSeparator ?? "", this.dropdownButton = this._register(new Kx(this.element, {
        ...t,
        title: k(1, null),
        supportIcons: !0
      })), this.dropdownButton.element.setAttribute("aria-haspopup", "true"), this.dropdownButton.element.setAttribute("aria-expanded", "false"), this.dropdownButton.element.classList.add("monaco-dropdown-button"), this.dropdownButton.icon = Oe.dropDownButton, this._register(this.dropdownButton.onDidClick(r => {
        const s = Array.isArray(t.actions) ? t.actions : t.actions.getActions();
        t.contextMenuProvider.showContextMenu({
          getAnchor: () => this.dropdownButton.element,
          getActions: () => t.addPrimaryActionToDropdown === !1 ? [...s] : [this.action, ...s],
          actionRunner: t.actionRunner,
          onHide: () => this.dropdownButton.element.setAttribute("aria-expanded", "false"),
          layer: t.dropdownLayer
        }), this.dropdownButton.element.setAttribute("aria-expanded", "true");
      }));
    }
    dispose() {
      super.dispose(), this.element.remove();
    }
    set label(e) {
      this.primaryButton.label = e, this.action.label = e;
    }
    set icon(e) {
      this.primaryButton.icon = e;
    }
    set enabled(e) {
      this.primaryButton.enabled = e, this.dropdownButton.enabled = e, this.element.classList.toggle("disabled", !e);
    }
    get enabled() {
      return this.primaryButton.enabled;
    }
    set checked(e) {
      this.primaryButton.checked = e;
    }
    get checked() {
      return this.primaryButton.checked;
    }
    focus() {
      this.primaryButton.focus();
    }
    hasFocus() {
      return this.primaryButton.hasFocus() || this.dropdownButton.hasFocus();
    }
  },
  _Mp = class {
    constructor(e, t) {
      this.options = t, this._element = document.createElement("div"), this._element.classList.add("monaco-description-button"), this._button = new Kx(this._element, t), this._descriptionElement = document.createElement("div"), this._descriptionElement.classList.add("monaco-button-description"), this._element.appendChild(this._descriptionElement), e.appendChild(this._element);
    }
    get onDidClick() {
      return this._button.onDidClick;
    }
    get element() {
      return this._element;
    }
    set label(e) {
      this._button.label = e;
    }
    set icon(e) {
      this._button.icon = e;
    }
    get enabled() {
      return this._button.enabled;
    }
    set enabled(e) {
      this._button.enabled = e;
    }
    set checked(e) {
      this._button.checked = e;
    }
    get checked() {
      return this._button.checked;
    }
    focus() {
      this._button.focus();
    }
    hasFocus() {
      return this._button.hasFocus();
    }
    dispose() {
      this._button.dispose();
    }
    set description(e) {
      this.options.supportIcons ? Cp(this._descriptionElement, ...bS(e)) : this._descriptionElement.textContent = e;
    }
  },
  EIt = class {
    constructor(e) {
      this.container = e, this._buttons = [], this._buttonStore = new We();
    }
    dispose() {
      this._buttonStore.dispose();
    }
    get buttons() {
      return this._buttons;
    }
    clear() {
      this._buttonStore.clear(), this._buttons.length = 0;
    }
    addButton(e) {
      const t = this._buttonStore.add(new Kx(this.container, e));
      return this.pushButton(t), t;
    }
    addButtonWithDescription(e) {
      const t = this._buttonStore.add(new _Mp(this.container, e));
      return this.pushButton(t), t;
    }
    addButtonWithDropdown(e) {
      const t = this._buttonStore.add(new tHn(this.container, e));
      return this.pushButton(t), t;
    }
    pushButton(e) {
      this._buttons.push(e);
      const t = this._buttons.length - 1;
      this._buttonStore.add(Yt(e.element, On.KEY_DOWN, n => {
        const i = new Cu(n);
        let r = !0,
          s;
        i.equals(15) ? s = t > 0 ? t - 1 : this._buttons.length - 1 : i.equals(17) ? s = t === this._buttons.length - 1 ? 0 : t + 1 : r = !1, r && typeof s == "number" && (this._buttons[s].focus(), Xc.stop(n, !0));
      }));
    }
  };
gn(), Si(), GS(), ii(), Ct(), we(), Ar(), ut(), I(), Jt(), tg(), Hr(), we(), ut(), I(), Jt(), g0e(), NV(), Lr(), Si(), we(), qn(), Ar(), ut(), ka(), ao(), rf(), oc(), DI();
var bMp = "acceptSelectedCodeAction",
  yMp = "previewSelectedCodeAction",
  M1b = class {
    get templateId() {
      return "header";
    }
    renderTemplate(e) {
      e.classList.add("group-header");
      const t = document.createElement("span");
      return e.append(t), {
        container: e,
        text: t
      };
    }
    renderElement(e, t, n) {
      n.text.textContent = e.group?.title ?? "";
    }
    disposeTemplate(e) {}
  },
  cqo = class {
    constructor(e, t) {
      this._supportsPreview = e, this._keybindingService = t;
    }
    get templateId() {
      return "action";
    }
    renderTemplate(e) {
      e.classList.add(this.templateId);
      const t = document.createElement("div");
      t.className = "icon", e.append(t);
      const n = document.createElement("span");
      n.className = "title", e.append(n);
      const i = new Cve(e, dp);
      return {
        container: e,
        icon: t,
        text: n,
        keybinding: i
      };
    }
    renderElement(e, t, n) {
      if (e.group?.icon ? (n.icon.className = Ft.asClassName(e.group.icon), e.group.icon.color && (n.icon.style.color = Ps(e.group.icon.color.id))) : (n.icon.className = Ft.asClassName(Oe.lightBulb), n.icon.style.color = "var(--vscode-editorLightBulb-foreground)"), !e.item || !e.label) return;
      FSi(!e.hideIcon, n.icon), n.text.textContent = kMp(e.label), n.keybinding.set(e.keybinding), FSi(!!e.keybinding, n.keybinding.element);
      const i = this._keybindingService.lookupKeybinding(bMp)?.getLabel(),
        r = this._keybindingService.lookupKeybinding(yMp)?.getLabel();
      n.container.classList.toggle("option-disabled", e.disabled), e.disabled ? n.container.title = e.label : i && r ? this._supportsPreview && e.canPreview ? n.container.title = k(1786, null, i, r) : n.container.title = k(1787, null, i) : n.container.title = "";
    }
    disposeTemplate(e) {
      e.keybinding.dispose();
    }
  };
cqo = re([C(1, Yr)], cqo);
var D1b = class extends UIEvent {
    constructor() {
      super("acceptSelectedAction");
    }
  },
  SMp = class extends UIEvent {
    constructor() {
      super("previewSelectedAction");
    }
  };
function P1b(e) {
  if (e.kind === "action") return e.label;
}