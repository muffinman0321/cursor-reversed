var cKo = class {
  static computeUnicodeHighlights(e, t, n) {
    const i = n ? n.startLineNumber : 1,
      r = n ? n.endLineNumber : e.getLineCount(),
      s = new LLp(t),
      o = s.getCandidateCodePoints();
    let a;
    o === "allNonBasicAscii" ? a = new RegExp("[^\\t\\n\\r\\x20-\\x7E]", "g") : a = new RegExp(`${nMb(Array.from(o))}`, "g");
    const c = new vft(null, a),
      l = [];
    let u = !1,
      h,
      p = 0,
      g = 0,
      f = 0;
    e: for (let v = i, b = r; v <= b; v++) {
      const y = e.getLineContent(v),
        w = y.length;
      c.reset(0);
      do if (h = c.next(y), h) {
        let E = h.index,
          x = h.index + h[0].length;
        if (E > 0) {
          const L = y.charCodeAt(E - 1);
          jO(L) && E--;
        }
        if (x + 1 < w) {
          const L = y.charCodeAt(x - 1);
          jO(L) && x++;
        }
        const A = y.substring(E, x);
        let M = L3t(E + 1, N3t, y, 0);
        M && M.endColumn <= E + 1 && (M = null);
        const D = s.shouldHighlightNonBasicASCII(A, M ? M.word : null);
        if (D !== 0) {
          if (D === 3 ? p++ : D === 2 ? g++ : D === 1 ? f++ : eN(D), l.length >= 1e3) {
            u = !0;
            break e;
          }
          l.push(new _t(v, E + 1, v, x + 1));
        }
      } while (h);
    }
    return {
      ranges: l,
      hasMore: u,
      ambiguousCharacterCount: p,
      invisibleCharacterCount: g,
      nonBasicAsciiCharacterCount: f
    };
  }
  static computeUnicodeHighlightReason(e, t) {
    const n = new LLp(t);
    switch (n.shouldHighlightNonBasicASCII(e, null)) {
      case 0:
        return null;
      case 2:
        return {
          kind: 1
        };
      case 3:
        {
          const r = e.codePointAt(0),
            s = n.ambiguousCharacters.getPrimaryConfusable(r),
            o = wyi.getLocales().filter(a => !wyi.getInstance(new Set([...t.allowedLocales, a])).isAmbiguous(r));
          return {
            kind: 0,
            confusableWith: String.fromCodePoint(s),
            notAmbiguousInLocales: o
          };
        }
      case 1:
        return {
          kind: 2
        };
    }
  }
};
function nMb(e, t) {
  return `[${KC(e.map(i => String.fromCodePoint(i)).join(""))}]`;
}
var LLp = class {
  constructor(e) {
    this.options = e, this.allowedCodePoints = new Set(e.allowedCodePoints), this.ambiguousCharacters = wyi.getInstance(new Set(e.allowedLocales));
  }
  getCandidateCodePoints() {
    if (this.options.nonBasicASCII) return "allNonBasicAscii";
    const e = new Set();
    if (this.options.invisibleCharacters) for (const t of LFt.codePoints) NLp(String.fromCodePoint(t)) || e.add(t);
    if (this.options.ambiguousCharacters) for (const t of this.ambiguousCharacters.getConfusableCodePoints()) e.add(t);
    for (const t of this.allowedCodePoints) e.delete(t);
    return e;
  }
  shouldHighlightNonBasicASCII(e, t) {
    const n = e.codePointAt(0);
    if (this.allowedCodePoints.has(n)) return 0;
    if (this.options.nonBasicASCII) return 1;
    let i = !1,
      r = !1;
    if (t) for (const s of t) {
      const o = s.codePointAt(0),
        a = tgt(s);
      i = i || a, !a && !this.ambiguousCharacters.isAmbiguous(o) && !LFt.isInvisibleCharacter(o) && (r = !0);
    }
    return !i && r ? 0 : this.options.invisibleCharacters && !NLp(e) && LFt.isInvisibleCharacter(n) ? 2 : this.options.ambiguousCharacters && this.ambiguousCharacters.isAmbiguous(n) ? 3 : 0;
  }
};
function NLp(e) {
  return e === " " || e === `
` || e === "	";
}
TD(), El(), TYc(), Eve(), ckn(), I(), Jt(), tg(), zo(), we(), P5(), nt(), I(), Jt(), f$(), jg(), xI(), Ct(), Hr(), we(), lo(), Ff(), yu();
var Bae = class extends Ee {
  constructor(e, t, n = {}, i, r) {
    super(), this._link = t, this._hoverService = i, this._enabled = !0, this.el = Ze(e, ze("a.monaco-link", {
      tabIndex: t.tabIndex ?? 0,
      href: t.href
    }, t.label)), this.hoverDelegate = n.hoverDelegate ?? dh("mouse"), this.setTooltip(t.title), this.el.setAttribute("role", "button");
    const s = this._register(new _p(this.el, "click")),
      o = this._register(new _p(this.el, "keypress")),
      a = It.chain(o.event, u => u.map(h => new Cu(h)).filter(h => h.keyCode === ve.Enter)),
      c = this._register(new _p(this.el, sv.Tap)).event;
    this._register(ZT.addTarget(this.el));
    const l = It.any(s.event, a, c);
    this._register(l(u => {
      this.enabled && (Xc.stop(u, !0), n?.opener ? n.opener(this._link.href) : r.open(this._link.href, {
        allowCommands: !0
      }));
    })), this.enabled = !0;
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(e) {
    e ? (this.el.setAttribute("aria-disabled", "false"), this.el.tabIndex = 0, this.el.style.pointerEvents = "auto", this.el.style.opacity = "1", this.el.style.cursor = "pointer", this._enabled = !1) : (this.el.setAttribute("aria-disabled", "true"), this.el.tabIndex = -1, this.el.style.pointerEvents = "none", this.el.style.opacity = "0.4", this.el.style.cursor = "default", this._enabled = !0), this._enabled = e;
  }
  set link(e) {
    typeof e.label == "string" ? this.el.textContent = e.label : (Hd(this.el), this.el.appendChild(e.label)), this.el.href = e.href, typeof e.tabIndex < "u" && (this.el.tabIndex = e.tabIndex), this.setTooltip(e.title), this._link = e;
  }
  setTooltip(e) {
    this.hoverDelegate.showNativeHover ? this.el.title = e ?? "" : !this.hover && e ? this.hover = this._register(this._hoverService.setupManagedHover(this.hoverDelegate, this.el, e)) : this.hover && this.hover.update(e);
  }
};
Bae = re([C(3, _a), C(4, zs)], Bae), hh(), Ar();
var iMb = 26,
  lKo = class extends Ee {
    constructor(e, t) {
      super(), this._editor = e, this.instantiationService = t, this.banner = this._register(this.instantiationService.createInstance(uKo));
    }
    hide() {
      this._editor.setBanner(null, 0), this.banner.clear();
    }
    show(e) {
      this.banner.show({
        ...e,
        onClose: () => {
          this.hide(), e.onClose?.();
        }
      }), this._editor.setBanner(this.banner.element, iMb);
    }
  };
lKo = re([C(1, wt)], lKo);
var uKo = class extends Ee {
  constructor(e) {
    super(), this.instantiationService = e, this.markdownRenderer = this.instantiationService.createInstance(b2, {}), this.element = ze("div.editor-banner"), this.element.tabIndex = 0;
  }
  getAriaLabel(e) {
    if (e.ariaLabel) return e.ariaLabel;
    if (typeof e.message == "string") return e.message;
  }
  getBannerMessage(e) {
    if (typeof e == "string") {
      const t = ze("span");
      return t.innerText = e, t;
    }
    return this.markdownRenderer.render(e).element;
  }
  clear() {
    Hd(this.element);
  }
  show(e) {
    Hd(this.element);
    const t = this.getAriaLabel(e);
    t && this.element.setAttribute("aria-label", t);
    const n = Ze(this.element, ze("div.icon-container"));
    n.setAttribute("aria-hidden", "true"), e.icon && n.appendChild(ze(`div${Ft.asCSSSelector(e.icon)}`));
    const i = Ze(this.element, ze("div.message-container"));
    if (i.setAttribute("aria-hidden", "true"), i.appendChild(this.getBannerMessage(e.message)), this.messageActionsContainer = Ze(this.element, ze("div.message-actions-container")), e.actions) for (const s of e.actions) this._register(this.instantiationService.createInstance(Bae, this.messageActionsContainer, {
      ...s,
      tabIndex: -1
    }, {}));
    const r = Ze(this.element, ze("div.action-container"));
    this.actionBar = this._register(new pm(r)), this.actionBar.push(this._register(new dr("banner.close", "Close Banner", Ft.asClassName(f6e), !0, () => {
      typeof e.onClose == "function" && e.onClose();
    })), {
      icon: !0,
      label: !1
    }), this.actionBar.setFocusable(!1);
  }
};
uKo = re([C(0, wt)], uKo), ut(), Sn(), nt(), lo(), tc(), hh(), OC(), ni();
var rMb = Fi("extensions-warning-message", Oe.warning, k(1667, null)),
  OQt = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._editor = e, this._editorWorkerService = t, this._workspaceTrustService = n, this._highlighter = null, this._bannerClosed = !1, this._updateState = r => {
        if (r && r.hasMore) {
          if (this._bannerClosed) return;
          const s = Math.max(r.ambiguousCharacterCount, r.nonBasicAsciiCharacterCount, r.invisibleCharacterCount);
          let o;
          if (r.nonBasicAsciiCharacterCount >= s) o = {
            message: k(1668, null),
            command: new vKo()
          };else if (r.ambiguousCharacterCount >= s) o = {
            message: k(1669, null),
            command: new PHn()
          };else if (r.invisibleCharacterCount >= s) o = {
            message: k(1670, null),
            command: new fKo()
          };else throw new Error("Unreachable");
          this._bannerController.show({
            id: "unicodeHighlightBanner",
            message: o.message,
            icon: rMb,
            actions: [{
              label: o.command.shortLabel,
              href: `command:${o.command.desc.id}`
            }],
            onClose: () => {
              this._bannerClosed = !0;
            }
          });
        } else this._bannerController.hide();
      }, this._bannerController = this._register(i.createInstance(lKo, e)), this._register(this._editor.onDidChangeModel(() => {
        this._bannerClosed = !1, this._updateHighlighter();
      })), this._options = e.getOption(130), this._register(n.onDidChangeTrust(r => {
        this._updateHighlighter();
      })), this._register(e.onDidChangeConfiguration(r => {
        r.hasChanged(130) && (this._options = e.getOption(130), this._updateHighlighter());
      })), this._updateHighlighter();
    }
    dispose() {
      this._highlighter && (this._highlighter.dispose(), this._highlighter = null), super.dispose();
    }
    _updateHighlighter() {
      if (this._updateState(null), this._highlighter && (this._highlighter.dispose(), this._highlighter = null), !this._editor.hasModel()) return;
      const e = sMb(this._workspaceTrustService.isWorkspaceTrusted(), this._options);
      if ([e.nonBasicASCII, e.ambiguousCharacters, e.invisibleCharacters].every(n => n === !1)) return;
      const t = {
        nonBasicASCII: e.nonBasicASCII,
        ambiguousCharacters: e.ambiguousCharacters,
        invisibleCharacters: e.invisibleCharacters,
        includeComments: e.includeComments,
        includeStrings: e.includeStrings,
        allowedCodePoints: Object.keys(e.allowedCharacters).map(n => n.codePointAt(0)),
        allowedLocales: Object.keys(e.allowedLocales).map(n => n === "_os" ? new Intl.NumberFormat().resolvedOptions().locale : n === "_vscode" ? nw : n)
      };
      this._editorWorkerService.canComputeUnicodeHighlights(this._editor.getModel().uri) ? this._highlighter = new dKo(this._editor, t, this._updateState, this._editorWorkerService) : this._highlighter = new oMb(this._editor, t, this._updateState);
    }
    getDecorationInfo(e) {
      return this._highlighter ? this._highlighter.getDecorationInfo(e) : null;
    }
  };
OQt.ID = "editor.contrib.unicodeHighlighter", OQt = re([C(1, ZC), C(2, oE), C(3, wt)], OQt);
function sMb(e, t) {
  return {
    nonBasicASCII: t.nonBasicASCII === _ee ? !e : t.nonBasicASCII,
    ambiguousCharacters: t.ambiguousCharacters,
    invisibleCharacters: t.invisibleCharacters,
    includeComments: t.includeComments === _ee ? !e : t.includeComments,
    includeStrings: t.includeStrings === _ee ? !e : t.includeStrings,
    allowedCharacters: t.allowedCharacters,
    allowedLocales: t.allowedLocales
  };
}
var dKo = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._editor = e, this._options = t, this._updateState = n, this._editorWorkerService = i, this._model = this._editor.getModel(), this._decorations = this._editor.createDecorationsCollection(), this._updateSoon = this._register(new sc(() => this._update(), 250)), this._register(this._editor.onDidChangeModelContent(() => {
      this._updateSoon.schedule();
    })), this._updateSoon.schedule();
  }
  dispose() {
    this._decorations.clear(), super.dispose();
  }
  _update() {
    if (this._model.isDisposed()) return;
    if (!this._model.mightContainNonBasicASCII()) {
      this._decorations.clear();
      return;
    }
    const e = this._model.getVersionId();
    this._editorWorkerService.computedUnicodeHighlights(this._model.uri, this._options).then(t => {
      if (this._model.isDisposed() || this._model.getVersionId() !== e) return;
      this._updateState(t);
      const n = [];
      if (!t.hasMore) for (const i of t.ranges) n.push({
        range: i,
        options: BLp.instance.getDecorationFromOptions(this._options)
      });
      this._decorations.set(n);
    });
  }
  getDecorationInfo(e) {
    if (!this._decorations.has(e)) return null;
    const t = this._editor.getModel();
    if (!Ocs(t, e)) return null;
    const n = t.getValueInRange(e.range);
    return {
      reason: FLp(n, this._options),
      inComment: Fcs(t, e),
      inString: Bcs(t, e)
    };
  }
};
dKo = re([C(3, ZC)], dKo);
var oMb = class extends Ee {
    constructor(e, t, n) {
      super(), this._editor = e, this._options = t, this._updateState = n, this._model = this._editor.getModel(), this._decorations = this._editor.createDecorationsCollection(), this._updateSoon = this._register(new sc(() => this._update(), 250)), this._register(this._editor.onDidLayoutChange(() => {
        this._updateSoon.schedule();
      })), this._register(this._editor.onDidScrollChange(() => {
        this._updateSoon.schedule();
      })), this._register(this._editor.onDidChangeHiddenAreas(() => {
        this._updateSoon.schedule();
      })), this._register(this._editor.onDidChangeModelContent(() => {
        this._updateSoon.schedule();
      })), this._updateSoon.schedule();
    }
    dispose() {
      this._decorations.clear(), super.dispose();
    }
    _update() {
      if (this._model.isDisposed()) return;
      if (!this._model.mightContainNonBasicASCII()) {
        this._decorations.clear();
        return;
      }
      const e = this._editor.getVisibleRanges(),
        t = [],
        n = {
          ranges: [],
          ambiguousCharacterCount: 0,
          invisibleCharacterCount: 0,
          nonBasicAsciiCharacterCount: 0,
          hasMore: !1
        };
      for (const i of e) {
        const r = cKo.computeUnicodeHighlights(this._model, this._options, i);
        for (const s of r.ranges) n.ranges.push(s);
        n.ambiguousCharacterCount += n.ambiguousCharacterCount, n.invisibleCharacterCount += n.invisibleCharacterCount, n.nonBasicAsciiCharacterCount += n.nonBasicAsciiCharacterCount, n.hasMore = n.hasMore || r.hasMore;
      }
      if (!n.hasMore) for (const i of n.ranges) t.push({
        range: i,
        options: BLp.instance.getDecorationFromOptions(this._options)
      });
      this._updateState(n), this._decorations.set(t);
    }
    getDecorationInfo(e) {
      if (!this._decorations.has(e)) return null;
      const t = this._editor.getModel(),
        n = t.getValueInRange(e.range);
      return Ocs(t, e) ? {
        reason: FLp(n, this._options),
        inComment: Fcs(t, e),
        inString: Bcs(t, e)
      } : null;
    }
  },
  OLp = k(1671, null),
  hKo = class {
    constructor(e, t, n) {
      this._editor = e, this._languageService = t, this._openerService = n, this.hoverOrdinal = 5;
    }
    computeSync(e, t) {
      if (!this._editor.hasModel() || e.type !== 1) return [];
      const n = this._editor.getModel(),
        i = this._editor.getContribution(OQt.ID);
      if (!i) return [];
      const r = [],
        s = new Set();
      let o = 300;
      for (const a of t) {
        const c = i.getDecorationInfo(a);
        if (!c) continue;
        const u = n.getValueInRange(a.range).codePointAt(0),
          h = mKo(u);
        let p;
        switch (c.reason.kind) {
          case 0:
            {
              tgt(c.reason.confusableWith) ? p = k(1672, null, h, mKo(c.reason.confusableWith.codePointAt(0))) : p = k(1673, null, h, mKo(c.reason.confusableWith.codePointAt(0)));
              break;
            }
          case 1:
            p = k(1674, null, h);
            break;
          case 2:
            p = k(1675, null, h);
            break;
        }
        if (s.has(p)) continue;
        s.add(p);
        const g = {
            codePoint: u,
            reason: c.reason,
            inComment: c.inComment,
            inString: c.inString
          },
          f = k(1676, null),
          v = `command:${VLp.ID}?${encodeURIComponent(JSON.stringify(g))}`,
          b = new Lc("", !0).appendMarkdown(p).appendText(" ").appendLink(v, f, OLp);
        r.push(new Fue(this, a.range, [b], !1, o++));
      }
      return r;
    }
    renderHoverParts(e, t) {
      return IKg(e, t, this._editor, this._languageService, this._openerService);
    }
    getAccessibleContent(e) {
      return e.contents.map(t => t.value).join(`
`);
    }
  };
hKo = re([C(1, gc), C(2, zs)], hKo);
function pKo(e) {
  return `U+${e.toString(16).padStart(4, "0")}`;
}
function mKo(e) {
  let t = `\`${pKo(e)}\``;
  return LFt.isInvisibleCharacter(e) || (t += ` "${`${aMb(e)}`}"`), t;
}
function aMb(e) {
  return e === Cn.BackTick ? "`` ` ``" : "`" + String.fromCodePoint(e) + "`";
}
function FLp(e, t) {
  return cKo.computeUnicodeHighlightReason(e, t);
}
var gKo = class {
  constructor() {
    this.map = new Map();
  }
  getDecorationFromOptions(t) {
    return this.getDecoration(!t.includeComments, !t.includeStrings);
  }
  getDecoration(t, n) {
    const i = `${t}${n}`;
    let r = this.map.get(i);
    return r || (r = Zd.createDynamic({
      description: "unicode-highlight",
      stickiness: 1,
      className: "unicode-highlight",
      showIfCollapsed: !0,
      overviewRuler: null,
      minimap: null,
      hideInCommentTokens: t,
      hideInStringTokens: n
    }), this.map.set(i, r)), r;
  }
};
gKo.instance = new gKo();
var BLp = gKo,
  ULp = class extends Ka {
    constructor() {
      super({
        id: PHn.ID,
        label: De(1685, "Disable highlighting of characters in comments"),
        precondition: void 0
      }), this.shortLabel = k(1677, null);
    }
    async run(e, t, n) {
      const i = e?.get(qt);
      i && this.runAction(i);
    }
    async runAction(e) {
      await e.updateValue(AV.includeComments, !1, 2);
    }
  };
ULp.ID = "editor.action.unicodeHighlight.disableHighlightingInComments";
var $Lp = class extends Ka {
  constructor() {
    super({
      id: PHn.ID,
      label: De(1686, "Disable highlighting of characters in strings"),
      precondition: void 0
    }), this.shortLabel = k(1678, null);
  }
  async run(e, t, n) {
    const i = e?.get(qt);
    i && this.runAction(i);
  }
  async runAction(e) {
    await e.updateValue(AV.includeStrings, !1, 2);
  }
};
$Lp.ID = "editor.action.unicodeHighlight.disableHighlightingInStrings";
var HLp = class wQm extends vt {
  constructor() {
    super({
      id: wQm.ID,
      title: De(1687, "Disable highlighting of ambiguous characters"),
      precondition: void 0,
      f1: !1
    }), this.shortLabel = k(1679, null);
  }
  async run(t, n, i) {
    const r = t?.get(qt);
    r && this.runAction(r);
  }
  async runAction(t) {
    await t.updateValue(AV.ambiguousCharacters, !1, 2);
  }
};
HLp.ID = "editor.action.unicodeHighlight.disableHighlightingOfAmbiguousCharacters";
var PHn = HLp,
  WLp = class CQm extends vt {
    constructor() {
      super({
        id: CQm.ID,
        title: De(1688, "Disable highlighting of invisible characters"),
        precondition: void 0,
        f1: !1
      }), this.shortLabel = k(1680, null);
    }
    async run(t, n, i) {
      const r = t?.get(qt);
      r && this.runAction(r);
    }
    async runAction(t) {
      await t.updateValue(AV.invisibleCharacters, !1, 2);
    }
  };
WLp.ID = "editor.action.unicodeHighlight.disableHighlightingOfInvisibleCharacters";
var fKo = WLp,
  GLp = class TQm extends vt {
    constructor() {
      super({
        id: TQm.ID,
        title: De(1689, "Disable highlighting of non basic ASCII characters"),
        precondition: void 0,
        f1: !1
      }), this.shortLabel = k(1681, null);
    }
    async run(t, n, i) {
      const r = t?.get(qt);
      r && this.runAction(r);
    }
    async runAction(t) {
      await t.updateValue(AV.nonBasicASCII, !1, 2);
    }
  };
GLp.ID = "editor.action.unicodeHighlight.disableHighlightingOfNonBasicAsciiCharacters";
var vKo = GLp,
  jLp = class EQm extends vt {
    constructor() {
      super({
        id: EQm.ID,
        title: De(1690, "Show Exclude Options"),
        precondition: void 0,
        f1: !1
      });
    }
    async run(t, n) {
      const {
          codePoint: i,
          reason: r,
          inString: s,
          inComment: o
        } = n,
        a = String.fromCodePoint(i),
        c = t.get(Vs),
        l = t.get(qt);
      function u(f) {
        return LFt.isInvisibleCharacter(f) ? k(1682, null, pKo(f)) : k(1683, null, `${pKo(f)} "${a}"`);
      }
      const h = [];
      if (r.kind === 0) for (const f of r.notAmbiguousInLocales) h.push({
        label: k(1684, null, f),
        run: async () => {
          lMb(l, [f]);
        }
      });
      if (h.push({
        label: u(i),
        run: () => cMb(l, [i])
      }), o) {
        const f = new ULp();
        h.push({
          label: f.label,
          run: async () => f.runAction(l)
        });
      } else if (s) {
        const f = new $Lp();
        h.push({
          label: f.label,
          run: async () => f.runAction(l)
        });
      }
      function p(f) {
        return typeof f.desc.title == "string" ? f.desc.title : f.desc.title.value;
      }
      if (r.kind === 0) {
        const f = new PHn();
        h.push({
          label: p(f),
          run: async () => f.runAction(l)
        });
      } else if (r.kind === 1) {
        const f = new fKo();
        h.push({
          label: p(f),
          run: async () => f.runAction(l)
        });
      } else if (r.kind === 2) {
        const f = new vKo();
        h.push({
          label: p(f),
          run: async () => f.runAction(l)
        });
      } else uMb(r);
      const g = await c.pick(h, {
        title: OLp
      });
      g && (await g.run());
    }
  };
jLp.ID = "editor.action.unicodeHighlight.showExcludeOptions";
var VLp = jLp;
async function cMb(e, t) {
  const n = e.getValue(AV.allowedCharacters);
  let i;
  typeof n == "object" && n ? i = n : i = {};
  for (const r of t) i[String.fromCodePoint(r)] = !0;
  await e.updateValue(AV.allowedCharacters, i, 2);
}
async function lMb(e, t) {
  const n = e.inspect(AV.allowedLocales).user?.value;
  let i;
  typeof n == "object" && n ? i = Object.assign({}, n) : i = {};
  for (const r of t) i[r] = !0;
  await e.updateValue(AV.allowedLocales, i, 2);
}
function uMb(e) {
  throw new Error(`Unexpected value: ${e}`);
}
Ye(PHn), Ye(fKo), Ye(vKo), Ye(VLp), vp(OQt.ID, OQt, 1), RXe.register(hKo), I(), we(), Ui(), Cc(), kd(), ut(), jc();
var qLp = "ignoreUnusualLineTerminators";
function dMb(e, t, n) {
  e.setModelProperty(t.uri, qLp, n);
}
function hMb(e, t) {
  return e.getModelProperty(t.uri, qLp);
}
var FQt = class extends Ee {
  constructor(e, t, n) {
    super(), this._editor = e, this._dialogService = t, this._codeEditorService = n, this._isPresentingDialog = !1, this._config = this._editor.getOption(131), this._register(this._editor.onDidChangeConfiguration(i => {
      i.hasChanged(131) && (this._config = this._editor.getOption(131), this._checkForUnusualLineTerminators());
    })), this._register(this._editor.onDidChangeModel(() => {
      this._checkForUnusualLineTerminators();
    })), this._register(this._editor.onDidChangeModelContent(i => {
      i.isUndoing || this._checkForUnusualLineTerminators();
    })), this._checkForUnusualLineTerminators();
  }
  async _checkForUnusualLineTerminators() {
    if (this._config === "off" || !this._editor.hasModel()) return;
    const e = this._editor.getModel();
    if (!e.mightContainUnusualLineTerminators() || hMb(this._codeEditorService, e) === !0 || this._editor.getOption(96)) return;
    if (this._config === "auto") {
      e.removeUnusualLineTerminators(this._editor.getSelections());
      return;
    }
    if (this._isPresentingDialog) return;
    let n;
    try {
      this._isPresentingDialog = !0, n = await this._dialogService.confirm({
        title: k(1691, null),
        message: k(1692, null),
        detail: k(1693, null, _o(e.uri)),
        primaryButton: k(1694, null),
        cancelButton: k(1695, null)
      });
    } finally {
      this._isPresentingDialog = !1;
    }
    if (!n.confirmed) {
      dMb(this._codeEditorService, e, !0);
      return;
    }
    e.removeUnusualLineTerminators(this._editor.getSelections());
  }
};
FQt.ID = "editor.contrib.unusualLineTerminatorsDetector", FQt = re([C(1, Mc), C(2, ic)], FQt), vp(FQt.ID, FQt, 1), I(), ut(), gS(), gn(), Lr(), ii(), Hr(), we(), lc(), hi(), Ui(), Sn(), dn(), Xn(), Dv(), Cc(), kd(), rr(), wd(), I(), ZD(), ga();
function LHn(e, t, n, i, r, s) {
  if (Array.isArray(e)) {
    let o = 0;
    for (const a of e) {
      const c = LHn(a, t, n, i, r, s);
      if (c === 10) return c;
      c > o && (o = c);
    }
    return o;
  } else {
    if (typeof e == "string") return i ? e === "*" ? 5 : e === n ? 10 : 0 : 0;
    if (e) {
      const {
        language: o,
        pattern: a,
        scheme: c,
        hasAccessToAllModels: l,
        notebookType: u
      } = e;
      if (!i && !l) return 0;
      u && r && (t = r);
      let h = 0;
      if (c) if (c === t.scheme) h = 10;else if (c === "*") h = 5;else return 0;
      if (o) if (o === n) h = 10;else if (o === "*") h = Math.max(h, 5);else return 0;
      if (u) if (u === s) h = 10;else if (u === "*" && s !== void 0) h = Math.max(h, 5);else return 0;
      if (a) {
        let p;
        if (typeof a == "string" ? p = a : p = {
          ...a,
          base: yM(a.base)
        }, p === t.fsPath || EF(p, t.fsPath)) h = 10;else return 0;
      }
      return h;
    } else return 0;
  }
}
Ab(), Ih(), jl(), I(), gMe(), Ih(), Vp(), we(), lc();
var zLp = class {
    constructor() {
      this.selector = {
        language: "*"
      };
    }
    provideDocumentHighlights(e, t, n) {
      const i = [],
        r = e.getWordAtPosition({
          lineNumber: t.lineNumber,
          column: t.column
        });
      return r ? e.isDisposed() ? void 0 : e.findMatches(r.word, !0, !1, !0, vYe, !1).map(o => ({
        range: o.range,
        kind: DBt.Text
      })) : Promise.resolve(i);
    }
    provideMultiDocumentHighlights(e, t, n, i) {
      const r = new $c(),
        s = e.getWordAtPosition({
          lineNumber: t.lineNumber,
          column: t.column
        });
      if (!s) return Promise.resolve(r);
      for (const o of [e, ...n]) {
        if (o.isDisposed()) continue;
        const c = o.findMatches(s.word, !0, !1, !0, vYe, !1).map(l => ({
          range: l.range,
          kind: DBt.Text
        }));
        c && r.set(o.uri, c);
      }
      return r;
    }
  },
  _Ko = class extends Ee {
    constructor(e) {
      super(), this._register(e.documentHighlightProvider.register("*", new zLp())), this._register(e.multiDocumentHighlightProvider.register("*", new zLp()));
    }
  };
_Ko = re([C(0, sl)], _Ko);
var bKo = new Mt("hasWordHighlights", !1);
function KLp(e, t, n, i) {
  const r = e.ordered(t);
  return Pyi(r.map(s => () => Promise.resolve(s.provideDocumentHighlights(t, n, i)).then(void 0, s1)), s => s != null).then(s => {
    if (s) {
      const o = new $c();
      return o.set(t.uri, s), o;
    }
    return new $c();
  });
}
function pMb(e, t, n, i, r) {
  const s = e.ordered(t);
  return Pyi(s.map(o => () => {
    const a = r.filter(c => xMe(c)).filter(c => LHn(o.selector, c.uri, c.getLanguageId(), !0, void 0, void 0) > 0);
    return Promise.resolve(o.provideMultiDocumentHighlights(t, n, a, i)).then(void 0, s1);
  }), o => o != null);
}
var YLp = class {
    constructor(e, t, n) {
      this._model = e, this._selection = t, this._wordSeparators = n, this._wordRange = this._getCurrentWordRange(e, t), this._result = null;
    }
    get result() {
      return this._result || (this._result = Vb(e => this._compute(this._model, this._selection, this._wordSeparators, e))), this._result;
    }
    _getCurrentWordRange(e, t) {
      const n = e.getWordAtPosition(t.getPosition());
      return n ? new _t(t.startLineNumber, n.startColumn, t.startLineNumber, n.endColumn) : null;
    }
    isValid(e, t, n) {
      const i = t.startLineNumber,
        r = t.startColumn,
        s = t.endColumn,
        o = this._getCurrentWordRange(e, t);
      let a = !!(this._wordRange && this._wordRange.equalsRange(o));
      for (let c = 0, l = n.length; !a && c < l; c++) {
        const u = n.getRange(c);
        u && u.startLineNumber === i && u.startColumn <= r && u.endColumn >= s && (a = !0);
      }
      return a;
    }
    cancel() {
      this.result.cancel();
    }
  },
  mMb = class extends YLp {
    constructor(e, t, n, i) {
      super(e, t, n), this._providers = i;
    }
    _compute(e, t, n, i) {
      return KLp(this._providers, e, t.getPosition(), i).then(r => r || new $c());
    }
  },
  gMb = class extends YLp {
    constructor(e, t, n, i, r) {
      super(e, t, n), this._providers = i, this._otherModels = r;
    }
    _compute(e, t, n, i) {
      return pMb(this._providers, e, t.getPosition(), i, this._otherModels).then(r => r || new $c());
    }
  };
function fMb(e, t, n, i) {
  return new mMb(t, n, i, e);
}
function vMb(e, t, n, i, r) {
  return new gMb(t, n, i, e, r);
}
yY("_executeDocumentHighlights", async (e, t, n) => {
  const i = e.get(sl);
  return (await KLp(i.documentHighlightProvider, t, n, ur.None))?.get(t.uri);
});