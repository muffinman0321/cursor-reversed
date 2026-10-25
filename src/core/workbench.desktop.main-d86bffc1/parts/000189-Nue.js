function Nue(e) {
  if (rb && typeof globalThis.vscode?.webUtils?.getPathForFile == "function") return globalThis.vscode.webUtils.getPathForFile(e);
}
function Tnl(e, t = Nue) {
  if (!e || e.length === 0) return [];
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    if (!r) continue;
    const s = t(r);
    if (!(!s || !nN(s))) try {
      n.push(Ae.file(s));
    } catch {}
  }
  return n;
}
var T$,
  Enl,
  X5t,
  I1i,
  SA,
  pN = W({
    "dnd.js"() {
      "use strict";

      I(), BY(), lc(), f2(), ga(), qn(), Qt(), lo(), pr(), T$ = {
        EDITORS: "CodeEditors",
        FILES: "CodeFiles",
        SYMBOLS: "application/vnd.code.symbols",
        MARKERS: "application/vnd.code.diagnostics"
      }, Enl = class {
        constructor() {
          this._contributions = new Map();
        }
        register(e) {
          if (this._contributions.has(e.dataFormatKey)) throw new Error(`A drag and drop contributiont with key '${e.dataFormatKey}' was already registered.`);
          this._contributions.set(e.dataFormatKey, e);
        }
        getAll() {
          return this._contributions.values();
        }
      }, X5t = {
        DragAndDropContribution: "workbench.contributions.dragAndDrop"
      }, yn.add(X5t.DragAndDropContribution, new Enl()), I1i = class MYm {
        constructor() {}
        static getInstance() {
          return MYm.INSTANCE;
        }
        hasData(t) {
          return t && t === this.proto;
        }
        clearData(t) {
          this.hasData(t) && (this.proto = void 0, this.data = void 0);
        }
        getData(t) {
          if (this.hasData(t)) return this.data;
        }
        setData(t, n) {
          n && (this.data = t, this.proto = n);
        }
      }, I1i.INSTANCE = new I1i(), SA = I1i;
    }
  }),
  x1i,
  yhs,
  Inl,
  gKg = W({
    "keybindingCancellation.js"() {
      "use strict";

      I(), Hr(), Cc(), dn(), Lr(), l2(), nt(), Mn(), ut(), x1i = vn("IEditorCancelService"), yhs = new Mt("cancellableOperation", !1, k(1075, null)), un(x1i, class {
        constructor() {
          this._tokens = new WeakMap();
        }
        add(e, t) {
          let n = this._tokens.get(e);
          n || (n = e.invokeWithinContext(r => {
            const s = yhs.bindTo(r.get(Tn)),
              o = new hA();
            return {
              key: s,
              tokens: o
            };
          }), this._tokens.set(e, n));
          let i;
          return n.key.set(!0), i = n.tokens.push(t), () => {
            i && (i(), n.key.set(!n.tokens.isEmpty()), i = void 0);
          };
        }
        cancel(e) {
          const t = this._tokens.get(e);
          if (!t) return;
          const n = t.tokens.pop();
          n && (n.cancel(), t.key.set(!t.tokens.isEmpty()));
        }
      }, 1), Inl = class extends So {
        constructor(e, t) {
          super(t), this.editor = e, this._unregister = e.invokeWithinContext(n => n.get(x1i).add(e, this));
        }
        dispose() {
          this._unregister(), super.dispose();
        }
      }, Hc(new class extends h2 {
        constructor() {
          super({
            id: "editor.cancelOperation",
            kbOpts: {
              weight: 100,
              primary: ve.Escape
            },
            precondition: yhs
          });
        }
        runEditorCommand(e, t) {
          e.get(x1i).cancel(t);
        }
      }());
    }
  }),
  ikn,
  zMe,
  rkn,
  wve = W({
    "editorState.js"() {
      "use strict";

      I(), Ls(), rr(), Lr(), we(), gKg(), ikn = class hUa {
        constructor(t, n) {
          if (this.flags = n, (this.flags & 1) !== 0) {
            const i = t.getModel();
            this.modelVersionId = i ? GO("{0}#{1}", i.uri.toString(), i.getVersionId()) : null;
          } else this.modelVersionId = null;
          (this.flags & 4) !== 0 ? this.position = t.getPosition() : this.position = null, (this.flags & 2) !== 0 ? this.selection = t.getSelection() : this.selection = null, (this.flags & 8) !== 0 ? (this.scrollLeft = t.getScrollLeft(), this.scrollTop = t.getScrollTop()) : (this.scrollLeft = -1, this.scrollTop = -1);
        }
        _equals(t) {
          if (!(t instanceof hUa)) return !1;
          const n = t;
          return !(this.modelVersionId !== n.modelVersionId || this.scrollLeft !== n.scrollLeft || this.scrollTop !== n.scrollTop || !this.position && n.position || this.position && !n.position || this.position && n.position && !this.position.equals(n.position) || !this.selection && n.selection || this.selection && !n.selection || this.selection && n.selection && !this.selection.equalsRange(n.selection));
        }
        validate(t) {
          return this._equals(new hUa(t, this.flags));
        }
      }, zMe = class extends Inl {
        constructor(e, t, n, i) {
          super(e, i), this._listener = new We(), t & 4 && this._listener.add(e.onDidChangeCursorPosition(r => {
            (!n || !_t.containsPosition(n, r.position)) && this.cancel();
          })), t & 2 && this._listener.add(e.onDidChangeCursorSelection(r => {
            (!n || !_t.containsRange(n, r.selection)) && this.cancel();
          })), t & 8 && this._listener.add(e.onDidScrollChange(r => this.cancel())), t & 1 && (this._listener.add(e.onDidChangeModel(r => this.cancel())), this._listener.add(e.onDidChangeModelContent(r => this.cancel())));
        }
        dispose() {
          this._listener.dispose(), super.dispose();
        }
      }, rkn = class extends So {
        constructor(e, t) {
          super(t), this._listener = e.onDidChangeContent(() => this.cancel());
        }
        dispose() {
          this._listener.dispose(), super.dispose();
        }
      };
    }
  }),
  fKg = W({
    "messageController.css"() {}
  }),
  vKg = W({
    "renderedMarkdown.css"() {}
  });
async function Z5t(e, t, n, i) {
  try {
    return await e.open(t, {
      fromUserGesture: !0,
      allowContributedOpeners: !0,
      allowCommands: _Kg(n),
      skipValidation: i
    });
  } catch (r) {
    return Vr(r), !1;
  }
}
function _Kg(e) {
  return e === !0 ? !0 : e && Array.isArray(e.enabledCommands) ? e.enabledCommands : !1;
}
var b2,
  P5 = W({
    "markdownRenderer.js"() {
      "use strict";

      I(), S$(), r0e(), ii(), we(), lo(), El(), jT(), ZYe(), NY(), vKg(), b2 = class {
        constructor(e, t, n) {
          this._options = e, this._languageService = t, this._openerService = n;
        }
        render(e, t, n) {
          if (!e) return {
            element: document.createElement("span"),
            dispose: () => {}
          };
          const i = new We(),
            r = i.add(a0e(e, {
              ...this._getRenderOptions(e, i),
              ...t
            }, n));
          return r.element.classList.add("rendered-markdown"), {
            element: r.element,
            dispose: () => i.dispose()
          };
        }
        _getRenderOptions(e, t) {
          return {
            codeBlockRenderer: async (n, i) => {
              let r;
              n ? r = this._languageService.getLanguageIdByLanguageName(n) : this._options.editor && (r = this._options.editor.getModel()?.getLanguageId()), r || (r = ky);
              const s = await SCi(this._languageService, i, r),
                o = document.createElement("span");
              if (o.innerHTML = b2._ttpTokenizer?.createHTML(s) ?? s, this._options.editor) {
                const a = this._options.editor.getOption(52);
                v2(o, a);
              } else this._options.codeBlockFontFamily && (o.style.fontFamily = this._options.codeBlockFontFamily);
              return this._options.codeBlockFontSize !== void 0 && (o.style.fontSize = this._options.codeBlockFontSize), o;
            },
            actionHandler: {
              callback: n => this.openMarkdownLink(n, e),
              disposables: t
            }
          };
        }
        async openMarkdownLink(e, t) {
          await Z5t(this._openerService, e, t.isTrusted);
        }
      }, b2._ttpTokenizer = i0e("tokenizeToString", {
        createHTML(e) {
          return e;
        }
      }), b2 = re([C(1, gc), C(2, zs)], b2);
    }
  }),
  y2,
  xnl,
  Shs,
  IXe = W({
    "messageController.js"() {
      "use strict";

      I(), S$(), gS(), Ct(), kg(), Hr(), we(), fKg(), Cc(), rr(), P5(), ut(), dn(), lo(), Jt(), y2 = class {
        constructor(e, t, n) {
          this._openerService = n, this._messageWidget = new on(), this._messageListeners = new We(), this._mouseOverMessage = !1, this._editor = e, this._visible = y2.MESSAGE_VISIBLE.bindTo(t);
        }
        static get(e) {
          return e.getContribution(y2.ID);
        }
        dispose() {
          this._message?.dispose(), this._messageListeners.dispose(), this._messageWidget.dispose(), this._visible.reset();
        }
        isVisible() {
          return this._visible.get();
        }
        showMessage(e, t) {
          Gy(JT(e) ? e.value : e), this._visible.set(!0), this._messageWidget.clear(), this._messageListeners.clear(), this._message = JT(e) ? a0e(e, {
            actionHandler: {
              callback: i => {
                this.closeMessage(), Z5t(this._openerService, i, JT(e) ? e.isTrusted : void 0);
              },
              disposables: this._messageListeners
            }
          }) : void 0, this._messageWidget.value = new Shs(this._editor, t, typeof e == "string" ? e : this._message.element), this._messageListeners.add(It.debounce(this._editor.onDidBlurEditorText, (i, r) => r, 0)(() => {
            this._mouseOverMessage || this._messageWidget.value && lw(mS(), this._messageWidget.value.getDomNode()) || this.closeMessage();
          })), this._messageListeners.add(this._editor.onDidChangeCursorPosition(() => this.closeMessage())), this._messageListeners.add(this._editor.onDidDispose(() => this.closeMessage())), this._messageListeners.add(this._editor.onDidChangeModel(() => this.closeMessage())), this._messageListeners.add(Yt(this._messageWidget.value.getDomNode(), On.MOUSE_ENTER, () => this._mouseOverMessage = !0, !0)), this._messageListeners.add(Yt(this._messageWidget.value.getDomNode(), On.MOUSE_LEAVE, () => this._mouseOverMessage = !1, !0));
          let n;
          this._messageListeners.add(this._editor.onMouseMove(i => {
            i.target.position && (n ? n.containsPosition(i.target.position) || this.closeMessage() : n = new _t(t.lineNumber - 3, 1, i.target.position.lineNumber + 3, 1));
          }));
        }
        closeMessage() {
          this._visible.reset(), this._messageListeners.clear();
          const e = this._messageWidget.clearAndLeak();
          e && this._messageListeners.add(Shs.fadeOut(e));
        }
      }, y2.ID = "editor.contrib.messageController", y2.MESSAGE_VISIBLE = new Mt("messageVisible", !1, k(1429, null)), y2 = re([C(1, Tn), C(2, zs)], y2), xnl = h2.bindToContribution(y2.get), Hc(new xnl({
        id: "leaveEditorMessage",
        precondition: y2.MESSAGE_VISIBLE,
        handler: e => e.closeMessage(),
        kbOpts: {
          weight: 130,
          primary: ve.Escape
        }
      })), Shs = class {
        constructor(e, {
          lineNumber: t,
          column: n
        }, i) {
          this.allowEditorOverflow = !0, this.suppressMouseDown = !1, this._editor = e, this._editor.revealLinesInCenterIfOutsideViewport(t, t, 0), this._position = {
            lineNumber: t,
            column: n
          }, this._domNode = document.createElement("div"), this._domNode.classList.add("monaco-editor-overlaymessage"), this._domNode.style.marginLeft = "-6px";
          const r = document.createElement("div");
          r.classList.add("anchor", "top"), this._domNode.appendChild(r);
          const s = document.createElement("div");
          typeof i == "string" ? (s.classList.add("message"), s.textContent = i) : (i.classList.add("message"), s.appendChild(i)), this._domNode.appendChild(s);
          const o = document.createElement("div");
          o.classList.add("anchor", "below"), this._domNode.appendChild(o), this._editor.addContentWidget(this), this._domNode.classList.add("fadeIn");
        }
        static fadeOut(e) {
          const t = new We();
          t.add(en(() => e.dispose())), t.add(Yt(e.getDomNode(), "animationend", () => t.dispose()));
          const n = setTimeout(() => t.dispose(), 110);
          return t.add(en(() => clearTimeout(n))), e.getDomNode().classList.add("fadeOut"), t;
        }
        dispose() {
          this._editor.removeContentWidget(this);
        }
        getId() {
          return "messageoverlay";
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return {
            position: this._position,
            preference: [1, 2],
            positionAffinity: 1
          };
        }
        afterRender(e) {
          this._domNode.classList.toggle("below", e === 2);
        }
      }, vp(y2.ID, y2, 4);
    }
  }),
  bKg = W({
    "keybindingLabel.css"() {}
  }),
  skn,
  khs,
  Cve,
  g0e = W({
    "keybindingLabel.js"() {
      "use strict";

      I(), Jt(), BU(), Ff(), tvt(), we(), bu(), bKg(), ut(), skn = ze, khs = {
        keybindingLabelBackground: void 0,
        keybindingLabelForeground: void 0,
        keybindingLabelBorder: void 0,
        keybindingLabelBottomBorder: void 0,
        keybindingLabelShadow: void 0
      }, Cve = class DYm extends Ee {
        constructor(t, n, i) {
          super(), this.os = n, this.keyElements = new Set(), this.options = i || Object.create(null);
          const r = this.options.keybindingLabelForeground;
          this.domNode = Ze(t, skn(".monaco-keybinding")), r && (this.domNode.style.color = r), this.hover = this._register(tF().setupManagedHover(dh("mouse"), this.domNode, "")), this.didEverRender = !1, t.appendChild(this.domNode);
        }
        get element() {
          return this.domNode;
        }
        set(t, n) {
          this.didEverRender && this.keybinding === t && DYm.areSame(this.matches, n) || (this.keybinding = t, this.matches = n, this.render());
        }
        render() {
          if (this.clear(), this.keybinding) {
            const t = this.keybinding.getChords();
            t[0] && this.renderChord(this.domNode, t[0], this.matches ? this.matches.firstPart : null);
            for (let i = 1; i < t.length; i++) Ze(this.domNode, skn("span.monaco-keybinding-key-chord-separator", void 0, " ")), this.renderChord(this.domNode, t[i], this.matches ? this.matches.chordPart : null);
            const n = this.options.disableTitle ?? !1 ? void 0 : this.keybinding.getAriaLabel() || void 0;
            this.hover.update(n), this.domNode.setAttribute("aria-label", n || "");
          } else this.options && this.options.renderUnboundKeybindings && this.renderUnbound(this.domNode);
          this.didEverRender = !0;
        }
        clear() {
          Hd(this.domNode), this.keyElements.clear();
        }
        renderChord(t, n, i) {
          const r = evt.modifierLabels[this.os];
          n.ctrlKey && this.renderKey(t, r.ctrlKey, !!i?.ctrlKey, r.separator), n.shiftKey && this.renderKey(t, r.shiftKey, !!i?.shiftKey, r.separator), n.altKey && this.renderKey(t, r.altKey, !!i?.altKey, r.separator), n.metaKey && this.renderKey(t, r.metaKey, !!i?.metaKey, r.separator);
          const s = n.keyLabel;
          s && this.renderKey(t, s, !!i?.keyCode, "");
        }
        renderKey(t, n, i, r) {
          Ze(t, this.createKeyElement(n, i ? ".highlight" : "")), r && Ze(t, skn("span.monaco-keybinding-key-separator", void 0, r));
        }
        renderUnbound(t) {
          Ze(t, this.createKeyElement(k(25, null)));
        }
        createKeyElement(t, n = "") {
          const i = skn("span.monaco-keybinding-key" + n, void 0, t);
          return this.keyElements.add(i), this.options.keybindingLabelBackground && (i.style.backgroundColor = this.options.keybindingLabelBackground), this.options.keybindingLabelBorder && (i.style.borderColor = this.options.keybindingLabelBorder), this.options.keybindingLabelBottomBorder && (i.style.borderBottomColor = this.options.keybindingLabelBottomBorder), this.options.keybindingLabelShadow && (i.style.boxShadow = `inset 0 -1px 0 ${this.options.keybindingLabelShadow}`), i;
        }
        static areSame(t, n) {
          return t === n || !t && !n ? !0 : !!t && !!n && Wd(t.firstPart, n.firstPart) && Wd(t.chordPart, n.chordPart);
        }
      };
    }
  }),
  kC,
  DI = W({
    "layoutService.js"() {
      "use strict";

      I(), nt(), kC = vn("layoutService");
    }
  }),
  ac,
  xXe,
  tT,
  W_ = W({
    "markers.js"() {
      "use strict";

      I(), Zp(), ut(), nt(), ac = (e => (e[e.Hint = 1] = "Hint", e[e.Info = 2] = "Info", e[e.AI = 3] = "AI", e[e.Warning = 4] = "Warning", e[e.Error = 8] = "Error", e))(ac || {}), (e => {
        function t(c, l) {
          return l - c;
        }
        e.compare = t;
        const n = Object.create(null);
        n[8] = k(2112, null), n[4] = k(2113, null), n[2] = k(2114, null), n[3] = "AI Hint";
        function i(c) {
          return n[c] || "";
        }
        e.toString = i;
        const r = Object.create(null);
        r[8] = k(2115, null), r[4] = k(2116, null), r[2] = k(2117, null);
        function s(c) {
          return r[c] || "";
        }
        e.toStringPlural = s;
        function o(c) {
          switch (c) {
            case Ws.Error:
              return 8;
            case Ws.Warning:
              return 4;
            case Ws.Info:
              return 2;
            case Ws.Ignore:
              return 1;
            case Ws.AI:
              return 3;
            case Ws.Success:
              return 2;
          }
        }
        e.fromSeverity = o;
        function a(c) {
          switch (c) {
            case 8:
              return Ws.Error;
            case 4:
              return Ws.Warning;
            case 2:
              return Ws.Info;
            case 1:
              return Ws.Ignore;
            case 3:
              return Ws.AI;
          }
        }
        e.toSeverity = a;
      })(ac || (ac = {})), (e => {
        function n(r) {
          return i(r, !0);
        }
        e.makeKey = n;
        function i(r, s) {
          const o = [""];
          return r.source ? o.push(r.source.replace("\xA6", "\\\xA6")) : o.push(""), r.code ? typeof r.code == "string" ? o.push(r.code.replace("\xA6", "\\\xA6")) : o.push(r.code.value.replace("\xA6", "\\\xA6")) : o.push(""), r.severity !== void 0 && r.severity !== null ? o.push(ac.toString(r.severity)) : o.push(""), r.message && s ? o.push(r.message.replace("\xA6", "\\\xA6")) : o.push(""), r.startLineNumber !== void 0 && r.startLineNumber !== null ? o.push(r.startLineNumber.toString()) : o.push(""), r.startColumn !== void 0 && r.startColumn !== null ? o.push(r.startColumn.toString()) : o.push(""), r.endLineNumber !== void 0 && r.endLineNumber !== null ? o.push(r.endLineNumber.toString()) : o.push(""), r.endColumn !== void 0 && r.endColumn !== null ? o.push(r.endColumn.toString()) : o.push(""), o.push(""), o.join("\xA6");
        }
        e.makeKeyOptionalMessage = i;
      })(xXe || (xXe = {})), tT = vn("markerService");
    }
  }),
  Cee,
  A1i,
  Anl,
  Rnl,
  R1i,
  Tve = W({
    "languageFeatureDebounce.js"() {
      "use strict";

      I(), t_(), lc(), mA(), tf(), Mn(), nt(), Xn(), hi(), Cee = vn("ILanguageFeatureDebounceService"), (e => {
        const t = new WeakMap();
        let n = 0;
        function i(r) {
          let s = t.get(r);
          return s === void 0 && (s = ++n, t.set(r, s)), s;
        }
        e.of = i;
      })(A1i || (A1i = {})), Anl = class {
        constructor(e) {
          this._default = e;
        }
        get(e) {
          return this._default;
        }
        update(e, t) {
          return this._default;
        }
        default() {
          return this._default;
        }
      }, Rnl = class {
        constructor(e, t, n, i, r, s) {
          this._logService = e, this._name = t, this._registry = n, this._default = i, this._min = r, this._max = s, this._cache = new ug(50, .7);
        }
        _key(e) {
          return e.id + this._registry.all(e).reduce((t, n) => sSi(A1i.of(n), t), 0);
        }
        get(e) {
          const t = this._key(e),
            n = this._cache.get(t);
          return n ? H_(n.value, this._min, this._max) : this.default();
        }
        update(e, t) {
          const n = this._key(e);
          let i = this._cache.get(n);
          i || (i = new o8c(6), this._cache.set(n, i));
          const r = H_(i.update(t), this._min, this._max);
          return FP(e.uri, "output") || this._logService.trace(`[DEBOUNCE: ${this._name}] for ${e.uri.toString()} is ${r}ms`), r;
        }
        _overall() {
          const e = new Wns();
          for (const [, t] of this._cache) e.update(t.value);
          return e.value;
        }
        default() {
          const e = this._overall() | 0 || this._default;
          return H_(e, this._min, this._max);
        }
      }, R1i = class {
        constructor(e, t) {
          this._logService = e, this._data = new Map(), this._isDev = t.isExtensionDevelopment || !t.isBuilt;
        }
        for(e, t, n) {
          const i = n?.min ?? 50,
            r = n?.max ?? i ** 2,
            s = n?.key ?? void 0,
            o = `${A1i.of(e)},${i}${s ? "," + s : ""}`;
          let a = this._data.get(o);
          return a || (this._isDev ? (this._logService.debug(`[DEBOUNCE: ${t}] is disabled in developed mode`), a = new Anl(i * 1.5)) : a = new Rnl(this._logService, t, e, this._overallAverage() | 0 || i * 1.5, i, r), this._data.set(o, a)), a;
        }
        _overallAverage() {
          const e = new Wns();
          for (const t of this._data.values()) e.update(t.default());
          return e.value;
        }
      }, R1i = re([C(0, Gn), C(1, rv)], R1i), un(Cee, R1i, 1);
    }
  }),
  M1i,
  Q5t,
  AXe,
  RXe,
  Eve = W({
    "hoverTypes.js"() {
      "use strict";

      I(), M1i = class {
        constructor(e, t, n, i) {
          this.priority = e, this.range = t, this.initialMousePosX = n, this.initialMousePosY = i, this.type = 1;
        }
        equals(e) {
          return e.type === 1 && this.range.equalsRange(e.range);
        }
        canAdoptVisibleHover(e, t) {
          return e.type === 1 && t.lineNumber === this.range.startLineNumber;
        }
      }, Q5t = class {
        constructor(e, t, n, i, r, s) {
          this.priority = e, this.owner = t, this.range = n, this.initialMousePosX = i, this.initialMousePosY = r, this.supportsMarkerHover = s, this.type = 2;
        }
        equals(e) {
          return e.type === 2 && this.owner === e.owner;
        }
        canAdoptVisibleHover(e, t) {
          return e.type === 2 && this.owner === e.owner;
        }
      }, AXe = class {
        constructor(e, t) {
          this.renderedHoverParts = e, this.disposables = t;
        }
        dispose() {
          for (const e of this.renderedHoverParts) e.dispose();
          this.disposables?.dispose();
        }
      }, RXe = new class {
        constructor() {
          this._participants = [];
        }
        register(t) {
          this._participants.push(t);
        }
        getAll() {
          return this._participants;
        }
      }();
    }
  }),
  J5t,
  D1i,
  whs = W({
    "defaultDocumentColorProvider.js"() {
      "use strict";

      I(), Tm(), we(), Ih(), TD(), J5t = class {
        constructor(e) {
          this._editorWorkerService = e;
        }
        async provideDocumentColors(e, t) {
          return this._editorWorkerService.computeDefaultDocumentColors(e.uri);
        }
        provideColorPresentations(e, t, n) {
          const i = t.range,
            r = t.color,
            s = r.alpha,
            o = new Ri(new Gs(Math.round(255 * r.red), Math.round(255 * r.green), Math.round(255 * r.blue), s)),
            a = s ? Ri.Format.CSS.formatRGB(o) : Ri.Format.CSS.formatRGBA(o),
            c = s ? Ri.Format.CSS.formatHSL(o) : Ri.Format.CSS.formatHSLA(o),
            l = s ? Ri.Format.CSS.formatHex(o) : Ri.Format.CSS.formatHexA(o),
            u = [];
          return u.push({
            label: a,
            textEdit: {
              range: i,
              text: a
            }
          }), u.push({
            label: c,
            textEdit: {
              range: i,
              text: c
            }
          }), u.push({
            label: l,
            textEdit: {
              range: i,
              text: l
            }
          }), u;
        }
      }, J5t = re([C(0, ZC)], J5t), D1i = class extends Ee {
        constructor(e, t) {
          super(), this._register(e.colorProvider.register("*", new J5t(t)));
        }
      }, D1i = re([C(0, sl), C(1, ZC)], D1i);
    }
  });
async function Mnl(e, t, n, i = "auto") {
  return Chs(new Lnl(), e, t, n, i);
}
function Dnl(e, t, n, i) {
  return Promise.resolve(n.provideColorPresentations(e, t, i));
}
async function Chs(e, t, n, i, r) {
  let s = !1,
    o;
  const a = [],
    c = t.ordered(n);
  for (let l = c.length - 1; l >= 0; l--) {
    const u = c[l];
    if (r !== "always" && u instanceof J5t) o = u;else try {
      (await e.compute(u, n, i, a)) && (s = !0);
    } catch (h) {
      s1(h);
    }
  }
  return s ? a : o && r !== "never" ? (await e.compute(o, n, i, a), a) : [];
}
function Pnl(e, t) {
  const {
      colorProvider: n
    } = e.get(sl),
    i = e.get(yc).getModel(t);
  if (!i) throw C_();
  const r = e.get(qt).getValue("editor.defaultColorDecorators", {
    resource: t
  });
  return {
    model: i,
    colorProviderRegistry: n,
    defaultColorDecoratorsEnablement: r
  };
}