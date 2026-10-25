function LEk(e, t, n, i) {
  let r,
    s = -1,
    o = -1;
  const a = [];
  for (let c = t; c <= n; c++) {
    const l = e.getLine(c);
    if (l) for (let u = 0; u < i; u++) {
      const h = l.getCell(u);
      if (!h) break;
      const p = h.isBold() | h.isInverse() | h.isStrikethrough() | h.isUnderline(),
        g = h.isDim() | h.isItalic();
      if (s === -1 || o === -1) r = {
        x: u,
        y: c
      };else if (s !== p || o !== g) {
        const f = {
          x: u,
          y: c
        };
        a.push({
          start: r,
          end: f
        }), r = {
          x: u,
          y: c
        };
      }
      s = p, o = g;
    }
  }
  return a;
}
function n3m(e, t, n, i, r) {
  const s = e.get(2)?.getCwdForLine(t);
  if (r.trace("terminalLinkHelpers#updateLinkWithRelativeCwd cwd", s), !s) return;
  const o = [],
    a = i.sep;
  if (!n.includes(a)) o.push(i.resolve(s + a + n));else {
    let c = 0,
      l = 0;
    const u = s.split(a).reverse(),
      h = n.split(a);
    for (; l < u.length && (o.push(i.resolve(s + a + h.slice(c).join(a))), u[l] === h[l]);) {
      c++;
      l++;
    }
  }
  return o;
}
function RMa(e) {
  return e === Wl.Windows ? rw : su;
}
var NEk = class {
  constructor(e, t, n) {
    this.id = e, this.xterm = t, this._provideLinks = n, this.maxLinkLength = 2e3;
  }
  async detect(e, t, n) {
    const i = GMt(this.xterm.buffer.active, t, n, this.xterm.cols);
    if (i === "" || i.length > this.maxLinkLength) return [];
    const r = await this._provideLinks(i);
    return r ? r.map(o => {
      const a = WMt(e, this.xterm.cols, {
        startColumn: o.startIndex + 1,
        startLineNumber: 1,
        endColumn: o.startIndex + o.length + 1,
        endLineNumber: 1
      }, t);
      return {
        text: i.substring(o.startIndex, o.startIndex + o.length) || "",
        label: o.label,
        bufferRange: a,
        type: {
          id: this.id
        },
        activate: o.activate
      };
    }) : [];
  }
};
I(), Ct(), we(), ut(), nt(), I(), we(), Jt(), gn(), qn(), Ct(), Sn();
var MMa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this._xterm = e, this.range = t, this.text = n, this.uri = i, this.parsedLink = r, this.actions = s, this._viewportY = o, this._activateCallback = a, this._tooltipCallback = c, this._isHighConfidenceLink = l, this.label = u, this._type = h, this._configurationService = p, this._tooltipScheduler = this._register(new on()), this._hoverListeners = this._register(new on()), this._onInvalidated = this._register(new be()), this.decorations = {
      pointerCursor: !1,
      underline: this._isHighConfidenceLink
    };
  }
  get onInvalidated() {
    return this._onInvalidated.event;
  }
  get type() {
    return this._type;
  }
  activate(e, t) {
    this._activateCallback(e, t);
  }
  hover(e, t) {
    const n = Ii(e),
      i = n.document,
      r = this._hoverListeners.value = new We();
    r.add(Yt(i, "keydown", o => {
      !o.repeat && this._isModifierDown(o) && this._enableDecorations();
    })), r.add(Yt(i, "keyup", o => {
      !o.repeat && !this._isModifierDown(o) && this._disableDecorations();
    })), r.add(this._xterm.onRender(o => {
      const a = this.range.start.y - this._viewportY;
      a >= o.start && a <= o.end && this._onInvalidated.fire();
    })), this._isHighConfidenceLink && (this._tooltipScheduler.value = new sc(() => {
      this._tooltipCallback(this, t3m(this.range, this._viewportY), this._isHighConfidenceLink ? () => this._enableDecorations() : void 0, this._isHighConfidenceLink ? () => this._disableDecorations() : void 0), this._tooltipScheduler.clear();
    }, this._configurationService.getValue("workbench.hover.delay")), this._tooltipScheduler.value.schedule());
    const s = {
      x: e.pageX,
      y: e.pageY
    };
    r.add(Yt(i, On.MOUSE_MOVE, o => {
      this._isModifierDown(o) ? this._enableDecorations() : this._disableDecorations(), (Math.abs(o.pageX - s.x) > n.devicePixelRatio * 2 || Math.abs(o.pageY - s.y) > n.devicePixelRatio * 2) && (s.x = o.pageX, s.y = o.pageY, this._tooltipScheduler.value?.schedule());
    }));
  }
  leave() {
    this._hoverListeners.clear(), this._tooltipScheduler.clear();
  }
  _enableDecorations() {
    this.decorations.pointerCursor || (this.decorations.pointerCursor = !0), this.decorations.underline || (this.decorations.underline = !0);
  }
  _disableDecorations() {
    this.decorations.pointerCursor && (this.decorations.pointerCursor = !1), this.decorations.underline !== this._isHighConfidenceLink && (this.decorations.underline = this._isHighConfidenceLink);
  }
  _isModifierDown(e) {
    return this._configurationService.getValue("editor.multiCursorModifier") === "ctrlCmd" ? !!e.altKey : Di ? e.metaKey : e.ctrlKey;
  }
};
MMa = re([C(12, qt)], MMa);
var DMa = class extends Ee {
  constructor(e, t) {
    super(), this._detector = e, this._instantiationService = t, this._activeLinksStore = this._register(new We()), this._onDidActivateLink = this._register(new be()), this.onDidActivateLink = this._onDidActivateLink.event, this._onDidShowHover = this._register(new be()), this.onDidShowHover = this._onDidShowHover.event, this._activeProvideLinkRequests = new Map();
  }
  async provideLinks(e, t) {
    let n = this._activeProvideLinkRequests.get(e);
    if (n) {
      const r = await n;
      t(r);
      return;
    }
    this._activeLinksStore.clear(), n = this._provideLinks(e), this._activeProvideLinkRequests.set(e, n);
    const i = await n;
    this._activeProvideLinkRequests.delete(e), t(i);
  }
  async _provideLinks(e) {
    const t = [];
    let n = e - 1,
      i = n;
    const r = [this._detector.xterm.buffer.active.getLine(n)],
      s = Math.max(this._detector.maxLinkLength, this._detector.xterm.cols),
      o = Math.ceil(s / this._detector.xterm.cols),
      a = Math.max(n - o, 0),
      c = Math.min(i + o, this._detector.xterm.buffer.active.length);
    for (; n >= a && this._detector.xterm.buffer.active.getLine(n)?.isWrapped;) r.unshift(this._detector.xterm.buffer.active.getLine(n - 1)), n--;
    for (; i < c && this._detector.xterm.buffer.active.getLine(i + 1)?.isWrapped;) r.push(this._detector.xterm.buffer.active.getLine(i + 1)), i++;
    const l = await this._detector.detect(r, n, i);
    for (const u of l) {
      const h = this._createTerminalLink(u, async p => this._onDidActivateLink.fire({
        link: u,
        event: p
      }));
      t.push(h), this._activeLinksStore.add(h);
    }
    return t;
  }
  _createTerminalLink(e, t) {
    return !e.disableTrimColon && e.text.length > 0 && e.text.charAt(e.text.length - 1) === ":" && (e.text = e.text.slice(0, -1), e.bufferRange.end.x--), this._instantiationService.createInstance(MMa, this._detector.xterm, e.bufferRange, e.text, e.uri, e.parsedLink, e.actions, this._detector.xterm.buffer.active.viewportY, t, (n, i, r, s) => this._onDidShowHover.fire({
      link: n,
      viewportRange: i,
      modifierDownCallback: r,
      modifierUpCallback: s
    }), e.type !== "Search", e.label || this._getLabel(e.type), e.type);
  }
  _getLabel(e) {
    switch (e) {
      case "Search":
        return k(10769, null);
      case "LocalFile":
        return k(10770, null);
      case "LocalFolderInWorkspace":
        return k(10771, null);
      case "LocalFolderOutsideWorkspace":
        return k(10772, null);
      case "Url":
      default:
        return k(10773, null);
    }
  }
};
DMa = re([C(1, wt)], DMa), I(), hi(), qn(), Qt(), wi(), Wi(), nt(), lo(), tc(), di(), I(), qn(), Qt(), ul(), di(), I(), jy(), zC(), qn();
var PMa = /:\d{2}:\d{2}[+-]\d{2}:\d{2}\.[a-zA-Z0-9_.+-]+/,
  OEk = new zf(() => r3m(!0)),
  i3m = new zf(() => r3m(!1));
function r3m(e) {
  let t = 0,
    n = 0,
    i = 0,
    r = 0;
  function s() {
    return `(?<row${t++}>\\d+)`;
  }
  function o() {
    return `(?<col${n++}>\\d+)`;
  }
  function a() {
    return `(?<rowEnd${i++}>\\d+)`;
  }
  function c() {
    return `(?<colEnd${r++}>\\d+)`;
  }
  const l = e ? "$" : "",
    h = [`(?::|#| |['"],|, )${s()}([:.]${o()}(?:-(?:${a()}\\.)?${c()})?)?` + l, `['"]?(?:,? |: ?| on )lines? ${s()}(?:-${a()})?(?:,? (?:col(?:umn)?|characters?) ${o()}(?:-${c()})?)?` + l, `:? ?[\\[\\(]${s()}(?:(?:, ?|:)${o()})?[\\]\\)]` + l].join("|").replace(/ /g, "[\xA0 ]");
  return new RegExp(`(${h})`, e ? void 0 : "g");
}
function FEk(e) {
  if (PMa.test(e)) return e;
  const t = LMa(e)?.suffix;
  return t ? e.substring(0, t.index) : e;
}
function BEk(e) {
  const t = e.startsWith("\\\\?\\") ? 4 : 0,
    n = e.indexOf("?", t);
  return n === -1 ? e : e.substring(0, n);
}
function UEk(e) {
  let t;
  const n = [];
  for (i3m.value.lastIndex = 0; (t = i3m.value.exec(e)) !== null;) {
    if (KEk(e, t.index)) continue;
    const i = s3m(t);
    if (i === null) break;
    n.push(i);
  }
  return n;
}
function LMa(e) {
  return PMa.test(e) ? null : s3m(OEk.value.exec(e));
}
function s3m(e) {
  const t = e?.groups;
  return !t || e.length < 1 ? null : {
    row: aAr(t.row0 || t.row1 || t.row2),
    col: aAr(t.col0 || t.col1 || t.col2),
    rowEnd: aAr(t.rowEnd0 || t.rowEnd1 || t.rowEnd2),
    colEnd: aAr(t.colEnd0 || t.colEnd1 || t.colEnd2),
    suffix: {
      index: e.index,
      text: e[0]
    }
  };
}
function aAr(e) {
  return e === void 0 ? e : parseInt(e);
}
var $Ek = /(?<path>(?:file:\/\/\/)?[^\s\|<>\[\({][^\s\|<>]*)$/;
function o3m(e, t) {
  const n = WEk(e),
    i = YEk(e, t);
  return HEk(n, i), n;
}
function HEk(e, t) {
  e.length === 0 && e.push(...t);
  for (const n of t) cAr(e, n, 0, e.length);
}
function cAr(e, t, n, i) {
  if (e.length === 0) {
    e.push(t);
    return;
  }
  if (n > i) return;
  const r = Math.floor((n + i) / 2);
  if (r >= e.length || t.path.index < e[r].path.index && (r === 0 || t.path.index > e[r - 1].path.index)) {
    (r >= e.length || t.path.index + t.path.text.length < e[r].path.index && (r === 0 || t.path.index > e[r - 1].path.index + e[r - 1].path.text.length)) && e.splice(r, 0, t);
    return;
  }
  t.path.index > e[r].path.index ? cAr(e, t, r + 1, i) : cAr(e, t, n, r - 1);
}
function WEk(e) {
  const t = [],
    n = UEk(e);
  for (const i of n) {
    const s = e.substring(0, i.suffix.index).match($Ek);
    if (s && s.index !== void 0 && s.groups?.path) {
      let o = s.index,
        a = s.groups.path,
        c;
      const l = a.match(/^(?<prefix>['"]+)/);
      if (l?.groups?.prefix) {
        if (c = {
          index: o,
          text: l.groups.prefix
        }, a = a.substring(c.text.length), a.trim().length === 0) continue;
        if (l.groups.prefix.length > 1 && i.suffix.text[0].match(/['"]/) && l.groups.prefix[l.groups.prefix.length - 1] === i.suffix.text[0]) {
          const u = l.groups.prefix.length - 1;
          c.index += u, c.text = l.groups.prefix[l.groups.prefix.length - 1], o += u;
        }
      }
      t.push({
        path: {
          index: o + (c?.text.length || 0),
          text: a
        },
        prefix: c,
        suffix: i
      }), GEk(a, (u, h) => {
        t.push({
          path: {
            index: o + (c?.text.length || 0) + u + 1,
            text: a.substring(u + h)
          },
          prefix: c,
          suffix: i
        });
      });
    }
  }
  return t;
}
function GEk(e, t) {
  const n = e.length;
  for (let i = 0; i < n; i++) {
    const r = e.charCodeAt(i);
    if (!(r !== Cn.OpenSquareBracket && r !== Cn.OpenParen)) {
      if (i + 1 < n) {
        const s = e.charCodeAt(i + 1);
        if (s === Cn.CloseSquareBracket || s === Cn.CloseParen) continue;
      }
      t(i, 1);
    }
  }
}
var jEk = "(?:(?:(?:\\.\\.?|\\~|file://)|(?:[^\\0<>\\?\\s!`&*()\\[\\]'\":;\\\\][^\\0<>\\?\\s!`&*()'\":;\\\\]*))?(?:\\/(?:[^\\0<>\\?\\s!`&*()'\":;\\\\])+)+)",
  NMa = "(?:\\\\\\\\\\?\\\\|file:\\/\\/\\/)?[a-zA-Z]:",
  VEk = `(?:(?:(?:${NMa}|\\.\\.?|\\~)|(?:[^\\0<>\\?\\|\\/\\s!\`&*()\\[\\]'":;][^\\0<>\\?\\|\\/\\s!\`&*()'":;]*))?(?:(?:\\\\|\\/)(?:[^\\0<>\\?\\|\\/\\s!\`&*()'":;])+)+)`,
  qEk = "(?:(?:(?:\\.\\.?|\\~|file://))?[^\\s<>\\[\\]()'|]+T\\d{2}:\\d{2}:\\d{2}[+-]\\d{2}:\\d{2}\\.[a-zA-Z0-9_.+-]+)",
  zEk = `(?:(?:(?:${NMa}|\\.\\.?|\\~))?[^\\s<>\\[\\]()'|]+T\\d{2}:\\d{2}:\\d{2}[+-]\\d{2}:\\d{2}\\.[a-zA-Z0-9_.+-]+)`;
function KEk(e, t) {
  const n = new RegExp(PMa.source, "g");
  let i;
  for (; (i = n.exec(e)) !== null;) {
    const r = i.index,
      s = r + i[0].length;
    if (t >= r && t < s) return !0;
  }
  return !1;
}
function YEk(e, t) {
  const n = [],
    i = new RegExp(t === Wl.Windows ? VEk : jEk, "g");
  let r;
  for (; (r = i.exec(e)) !== null;) {
    let o = r[0],
      a = r.index;
    if (!o) break;
    ((e.startsWith("--- a/") || e.startsWith("+++ b/")) && a === 4 || e.startsWith("diff --git") && (o.startsWith("a/") || o.startsWith("b/"))) && (o = o.substring(2), a += 2), n.push({
      path: {
        index: a,
        text: o
      },
      prefix: void 0,
      suffix: void 0
    });
  }
  const s = new RegExp(t === Wl.Windows ? zEk : qEk, "g");
  for (; (r = s.exec(e)) !== null;) {
    const o = r[0],
      a = r.index;
    if (!o) break;
    cAr(n, {
      path: {
        index: a,
        text: o
      },
      prefix: void 0,
      suffix: void 0
    }, 0, n.length);
  }
  return n;
}
Tw();
var XEk = [/^ *File (?<link>"(?<path>.+)"(, line (?<line>\d+))?)/, /^ +FILE +(?<link>(?<path>.+)(?::(?<line>\d+)(?::(?<col>\d+))?)?)/, /^(?<link>(?<path>.+)\((?<line>\d+)(?:, ?(?<col>\d+))?\)) ?:/, /^(?<link>(?<path>.+):(?<line>\d+)(?::(?<col>\d+))?) ?:/, /^(?:PS\s+)?(?<link>(?<path>[^>]+))>/, /^ *(?<link>(?<path>.+))/],
  jMt = class {
    constructor(e, t, n, i, r, s, o) {
      this.xterm = e, this._capabilities = t, this._processManager = n, this._linkResolver = i, this._logService = r, this._uriIdentityService = s, this._workspaceContextService = o, this.maxLinkLength = 500;
    }
    async detect(e, t, n, i = !1) {
      const r = [],
        s = GMt(this.xterm.buffer.active, t, n, this.xterm.cols, !i);
      if (s === "" || !i && s.length > 2e3) return [];
      let o = -1,
        a = 0;
      const c = this._processManager.os || dp,
        l = o3m(s, c);
      this._logService.trace("terminalLocalLinkDetector#detect text", s), this._logService.trace("terminalLocalLinkDetector#detect parsedLinks", l);
      for (const u of l) {
        if (!i && u.path.text.length > 1024) continue;
        const h = WMt(e, this.xterm.cols, {
            startColumn: (u.prefix?.index ?? u.path.index) + 1,
            startLineNumber: 1,
            endColumn: u.path.index + u.path.text.length + (u.suffix?.suffix.text.length ?? 0) + 1,
            endLineNumber: 1
          }, t),
          p = [],
          g = RMa(c),
          f = u.path.text.startsWith("file://");
        if (g.isAbsolute(u.path.text) || u.path.text.startsWith("~") || f) p.push(u.path.text);else {
          if (this._capabilities.has(2)) {
            const E = n3m(this._capabilities, h.start.y, u.path.text, g, this._logService);
            E && p.push(...E);
          }
          p.length === 0 && (p.push(u.path.text), u.path.text.match(/^(\.\.[\/\\])+/) && p.push(u.path.text.replace(/^(\.\.[\/\\])+/, "")));
        }
        const v = /[\[\]"'\.]$/,
          b = new Map(),
          y = [];
        for (const E of p) {
          let x = E,
            A = x.replace(v, ""),
            M = 0;
          for (; A !== x;) u.suffix || M++, y.push(A), b.set(A, M), x = A, A = A.replace(v, "");
        }
        p.push(...y), this._logService.trace("terminalLocalLinkDetector#detect linkCandidates", p);
        const w = await this._validateAndGetLink(void 0, h, p, b);
        if (w && (w.parsedLink = u, w.text = s.substring(u.prefix?.index ?? u.path.index, u.suffix ? u.suffix.suffix.index + u.suffix.suffix.text.length : u.path.index + u.path.text.length), this._logService.trace("terminalLocalLinkDetector#detect verified link", w), r.push(w)), !i && ++a >= 10) break;
      }
      if (r.length === 0) for (const u of XEk) {
        const p = s.match(u)?.groups;
        if (!p) continue;
        const g = p?.link,
          f = p?.path,
          v = p?.line,
          b = p?.col;
        if (!g || !f || !i && g.length > 1024) continue;
        o = s.indexOf(g);
        const y = WMt(e, this.xterm.cols, {
            startColumn: o + 1,
            startLineNumber: 1,
            endColumn: o + g.length + 1,
            endLineNumber: 1
          }, t),
          w = v ? `:${v}${b ? `:${b}` : ""}` : "",
          E = await this._validateAndGetLink(`${f}${w}`, y, [f]);
        E && r.push(E);
      }
      if (r.length === 0) {
        const u = LEk(this.xterm.buffer.active, t, n, this.xterm.cols);
        for (const h of u) {
          let p = "";
          for (let f = h.start.y; f <= h.end.y; f++) {
            const v = this.xterm.buffer.active.getLine(f);
            if (!v) break;
            const b = f === h.start.y ? h.start.x : 0,
              y = f === h.end.y ? h.end.x : this.xterm.cols - 1;
            p += v.translateToString(!1, b, y);
          }
          h.start.x++, h.start.y++, h.end.y++;
          const g = await this._validateAndGetLink(p, h, [p]);
          if (g && r.push(g), !i && ++a >= 10) break;
        }
      }
      return r;
    }
    async _validateLinkCandidates(e) {
      for (const t of e) {
        let n;
        t.startsWith("file://") && (n = Ae.parse(t));
        const i = await this._linkResolver.resolveLink(this._processManager, t, n);
        if (i) return i;
      }
    }
    async _validateAndGetLink(e, t, n, i) {
      const r = await this._validateLinkCandidates(n);
      if (r) {
        const s = NQn(r.uri, r.isDirectory, this._uriIdentityService, this._workspaceContextService),
          o = i?.get(r.link);
        return o && (t.end.x -= o, t.end.x < 0 && (t.end.y--, t.end.x += this.xterm.cols)), {
          text: e ?? r.link,
          uri: r.uri,
          bufferRange: t,
          type: s
        };
      }
    }
  };
jMt.id = "local", jMt = re([C(4, FN), C(5, xa), C(6, ei)], jMt);
function NQn(e, t, n, i) {
  if (t) {
    const r = i.getWorkspace().folders;
    for (let s = 0; s < r.length; s++) if (n.extUri.isEqualOrParent(e, r[s].uri)) return "LocalFolderInWorkspace";
    return "LocalFolderOutsideWorkspace";
  } else return "LocalFile";
}
ul(), $i(), jr(), Ul(), Xte(), pT(), Sn(), Tw(), B2();
var OMa = class {
  constructor(e, t, n) {
    this._editorService = e, this._workbenchEnvironmentService = t, this._commandService = n;
  }
  async open(e) {
    if (!e.uri) throw new Error("Tried to open file link without a resolved URI");
    const t = e.parsedLink ? e.parsedLink.suffix : LMa(e.text);
    let n = e.selection;
    if (n || (n = t?.row === void 0 ? void 0 : {
      startLineNumber: t.row ?? 1,
      startColumn: t.col ?? 1,
      endLineNumber: t.rowEnd,
      endColumn: t.colEnd
    }), this._workbenchEnvironmentService.isGlass) {
      const i = n && {
        startLineNumber: n.startLineNumber,
        startColumn: n.startColumn,
        endLineNumber: n.endLineNumber ?? n.startLineNumber,
        endColumn: n.endColumn ?? n.startColumn
      };
      await this._commandService.executeCommand("glass.openFileInStableTab", {
        uri: e.uri.toJSON(),
        selection: i
      });
      return;
    }
    await this._editorService.openEditor({
      resource: e.uri,
      options: {
        pinned: !0,
        selection: n,
        revealIfOpened: !0
      }
    });
  }
};
OMa = re([C(0, hn), C(1, nr), C(2, Wn)], OMa);
var FMa = class {
  constructor(e) {
    this._commandService = e;
  }
  async open(e) {
    if (!e.uri) throw new Error("Tried to open folder in workspace link without a resolved URI");
    await this._commandService.executeCommand("revealInExplorer", e.uri);
  }
};
FMa = re([C(0, Wn)], FMa);
var BMa = class {
  constructor(e) {
    this._hostService = e;
  }
  async open(e) {
    if (!e.uri) throw new Error("Tried to open folder in workspace link without a resolved URI");
    this._hostService.openWindow([{
      folderUri: e.uri
    }], {
      forceNewWindow: !0
    });
  }
};
BMa = re([C(0, ec)], BMa);
var UMa = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    this._capabilities = e, this._initialCwd = t, this._localFileOpener = n, this._localFolderInWorkspaceOpener = i, this._getOS = r, this._fileService = s, this._quickInputService = a, this._searchService = c, this._logService = l, this._workbenchEnvironmentService = u, this._workspaceContextService = h, this._fileQueryBuilder = o.createInstance(rz);
  }
  async open(e) {
    const t = RMa(this._getOS()),
      n = t.sep;
    let i = e.text.replace(/^file:\/\/\/?/, "");
    if (i = t.normalize(i).replace(/^(\.+[\\/])+/, ""), e.contextLine && !/:\d{2}:\d{2}[+-]\d{2}:\d{2}\.[a-z]+/.test(e.text)) {
      const a = o3m(e.contextLine, this._getOS()).find(c => c.suffix && e.text.startsWith(c.path.text));
      a && a.suffix?.row !== void 0 && (i = a.path.text, i += `:${a.suffix.row}`, a.suffix?.col !== void 0 && (i += `:${a.suffix.col}`));
    }
    i = i.replace(/:[^\\/\d][^\d]*$/, ""), i = i.replace(/\.$/, ""), this._workspaceContextService.getWorkspace().folders.forEach(s => {
      if (i.substring(0, s.name.length + 1) === s.name + n) {
        i = i.substring(s.name.length + 1);
        return;
      }
    });
    let r = i;
    if (this._capabilities.has(2) && (r = n3m(this._capabilities, e.bufferRange.start.y, i, t, this._logService)?.[0] || i), !(await this._tryOpenExactLink(r, e)) && !(i !== r && (await this._tryOpenExactLink(i, e)))) return this._quickInputService.quickAccess.show(i);
  }
  async _getExactMatch(e) {
    const t = this._getOS(),
      n = RMa(t),
      i = n.isAbsolute(e);
    let r = i ? e : void 0;
    !i && this._initialCwd.length > 0 && (r = n.join(this._initialCwd, e));
    let s;
    if (r) {
      let o = r;
      t === Wl.Windows && (o = r.replace(/\\/g, "/"), o.match(/[a-z]:/i) && (o = `/${o}`));
      let a;
      this._workbenchEnvironmentService.remoteAuthority ? a = Ae.from({
        scheme: ft.vscodeRemote,
        authority: this._workbenchEnvironmentService.remoteAuthority,
        path: o
      }) : a = Ae.file(o);
      try {
        const c = await this._fileService.stat(a);
        s = {
          uri: a,
          isDirectory: c.isDirectory
        };
      } catch {}
    }
    if (!s) {
      const o = await this._searchService.fileSearch(this._fileQueryBuilder.file(this._workspaceContextService.getWorkspace().folders, {
        filePattern: e,
        maxResults: 2
      }));
      if (o.results.length > 0) {
        if (o.results.length === 1) s = {
          uri: o.results[0].resource
        };else if (!i) {
          const c = (await this._searchService.fileSearch(this._fileQueryBuilder.file(this._workspaceContextService.getWorkspace().folders, {
            filePattern: `**/${e}`
          }))).results.filter(l => l.resource.toString().endsWith(e));
          c.length === 1 && (s = {
            uri: c[0].resource
          });
        }
      }
    }
    return s;
  }
  async _tryOpenExactLink(e, t) {
    const n = e.replace(/:\d+(:\d+)?$/, "");
    try {
      const i = await this._getExactMatch(n);
      if (i) {
        const {
            uri: r,
            isDirectory: s
          } = i,
          o = {
            text: i.uri.path + (e.match(/:\d+(:\d+)?$/)?.[0] || ""),
            uri: r,
            bufferRange: t.bufferRange,
            type: t.type
          };
        if (r) return await (s ? this._localFolderInWorkspaceOpener.open(o) : this._localFileOpener.open(o)), !0;
      }
    } catch {
      return !1;
    }
    return !1;
  }
};
UMa = re([C(5, Mi), C(6, wt), C(7, Vs), C(8, AZ), C(9, FN), C(10, nr), C(11, ei)], UMa);
var $Ma = class {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    this._isRemote = e, this._localFileOpener = t, this._localFolderInWorkspaceOpener = n, this._localFolderOutsideWorkspaceOpener = i, this._openerService = r, this._configurationService = s, this._fileService = o, this._uriIdentityService = a, this._workspaceContextService = c, this._logService = l;
  }
  async open(e, t) {
    if (!e.uri) throw new Error("Tried to open a url without a resolved URI");
    if (e.uri.scheme === ft.file) return this._openFileSchemeLink(e);
    const n = !this._isRemote && !t?.forceExternal && aqt(e.uri);
    await this._openerService.open(e.text, {
      allowTunneling: this._isRemote && this._configurationService.getValue("remote.forwardOnOpen"),
      allowContributedOpeners: !0,
      openExternal: !n,
      fromUserGesture: !0,
      suppressLocalhostAutoOpenToast: !0,
      githubLinkTelemetrySource: "terminal_link"
    });
  }
  async _openFileSchemeLink(e) {
    if (e.uri) {
      try {
        const n = (await this._fileService.stat(e.uri)).isDirectory;
        switch (NQn(e.uri, n, this._uriIdentityService, this._workspaceContextService)) {
          case "LocalFile":
            await this._localFileOpener.open(e);
            return;
          case "LocalFolderInWorkspace":
            await this._localFolderInWorkspaceOpener.open(e);
            return;
          case "LocalFolderOutsideWorkspace":
            await this._localFolderOutsideWorkspaceOpener.open(e);
            return;
          default:
            break;
        }
      } catch {
        this._logService.warn("Open file via native file explorer");
      }
      await this._openerService.open(e.text, {
        allowTunneling: this._isRemote && this._configurationService.getValue("remote.forwardOnOpen"),
        allowContributedOpeners: !0,
        openExternal: !0,
        githubLinkTelemetrySource: "terminal_link"
      });
    }
  }
};
$Ma = re([C(4, zs), C(5, qt), C(6, Mi), C(7, xa), C(8, ei), C(9, FN)], $Ma), I(), hi(), Qt(), ul(), di(), Tw(), Ir();
var ksn = class {
  constructor(e, t, n, i, r, s) {
    this.xterm = e, this._processManager = t, this._linkResolver = n, this._logService = i, this._uriIdentityService = r, this._workspaceContextService = s, this.maxLinkLength = 2048;
  }
  async detect(e, t, n) {
    const i = [],
      r = new ZEk(this.xterm, t, n),
      s = tCm.computeLinks(r);
    let o = 0;
    this._logService.trace("terminalUriLinkDetector#detect computedLinks", s);
    for (const a of s) {
      const c = WMt(e, this.xterm.cols, a.range, t),
        l = a.url ? ns(a.url) ? Ae.parse(this._excludeLineAndColSuffix(a.url)) : a.url : void 0;
      if (!l) continue;
      const u = a.url?.toString() || "";
      if (u.length > this.maxLinkLength) continue;
      if (l.scheme !== ft.file) {
        i.push({
          text: u,
          uri: l,
          bufferRange: c,
          type: "Url"
        });
        continue;
      }
      if (l.authority.length !== 2 && l.authority.endsWith(":")) continue;
      const h = [l];
      l.authority.length > 0 && h.push(Ae.from({
        ...l,
        authority: void 0
      })), this._logService.trace("terminalUriLinkDetector#detect uriCandidates", h);
      for (const p of h) {
        const g = await this._linkResolver.resolveLink(this._processManager, u, p);
        if (g) {
          const f = NQn(p, g.isDirectory, this._uriIdentityService, this._workspaceContextService),
            v = {
              text: ns(a.url) ? a.url : g.link,
              uri: p,
              bufferRange: c,
              type: f
            };
          this._logService.trace("terminalUriLinkDetector#detect verified link", v), i.push(v), o++;
          break;
        }
      }
      if (++o >= 10) break;
    }
    return i;
  }
  _excludeLineAndColSuffix(e) {
    return e.replace(/:\d+(:\d+)?$/, "");
  }
};
ksn.id = "uri", ksn = re([C(3, FN), C(4, xa), C(5, ei)], ksn);
var ZEk = class {
  constructor(e, t, n) {
    this._xterm = e, this._lineStart = t, this._lineEnd = n;
  }
  getLineCount() {
    return 1;
  }
  getLineContent() {
    return GMt(this._xterm.buffer.active, this._lineStart, this._lineEnd, this._xterm.cols);
  }
};
I(), we(), Ls(), Qt(), Sn(), hi(), Xa(), fT();
var wsn = class extends Ee {
  constructor(e, t, n) {
    super(), this.xterm = e, this._configurationService = t, this._productService = n, this.maxLinkLength = 100, this._refreshSeparatorCodes(), this._register(this._configurationService.onDidChangeConfiguration(i => {
      i.affectsConfiguration("terminal.integrated.wordSeparators") && this._refreshSeparatorCodes();
    }));
  }
  detect(e, t, n) {
    const i = [],
      r = GMt(this.xterm.buffer.active, t, n, this.xterm.cols);
    if (r === "" || r.length > 2e3) return [];
    const s = this._parseWords(r);
    for (const o of s) {
      if (o.text === "") continue;
      o.text.length > 0 && o.text.charAt(o.text.length - 1) === ":" && (o.text = o.text.slice(0, -1), o.endIndex--);
      const a = WMt(e, this.xterm.cols, {
        startColumn: o.startIndex + 1,
        startLineNumber: 1,
        endColumn: o.endIndex + 1,
        endLineNumber: 1
      }, t);
      if (FP(o.text, this._productService.urlProtocol)) {
        const c = Ae.parse(o.text);
        c && i.push({
          text: o.text,
          uri: c,
          bufferRange: a,
          type: "Url"
        });
        continue;
      }
      i.push({
        text: o.text,
        bufferRange: a,
        type: "Search",
        contextLine: r
      });
    }
    return i;
  }
  _parseWords(e) {
    const t = [],
      n = e.split(this._separatorRegex);
    let i = 0;
    for (let r = 0; r < n.length; r++) t.push({
      text: n[r],
      startIndex: i,
      endIndex: i + n[r].length
    }), i += n[r].length + 1;
    return t;
  }
  _refreshSeparatorCodes() {
    const e = this._configurationService.getValue(N$e).wordSeparators;
    let t = "";
    for (let n = 57520; n <= 57535; n++) t += String.fromCharCode(n);
    this._separatorRegex = new RegExp(`[${KC(e)}${t}]`, "g");
  }
};
wsn.id = "word", wsn = re([C(1, qt), C(2, Ko)], wsn), rg(), I(), we(), QO(), Jt(), yu(), Sn();
var lAr = ze,
  HMa = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._targetOptions = e, this._text = t, this._actions = n, this._linkHandler = i, this._hoverService = r, this._configurationService = s, this.id = "hover";
    }
    attach(e) {
      if (!this._configurationService.getValue("terminal.integrated.showLinkHover")) return;
      const n = new QEk(e, this._targetOptions),
        i = this._hoverService.showInstantHover({
          target: n,
          content: this._text,
          actions: this._actions,
          linkHandler: this._linkHandler,
          additionalClasses: ["xterm-hover"]
        });
      i && this._register(i);
    }
  };
HMa = re([C(4, _a), C(5, qt)], HMa);
var QEk = class extends mR {
  constructor(e, t) {
    super(), this._options = t, this._targetElements = [], this._domNode = lAr("div.terminal-hover-targets.xterm-hover");
    const n = this._options.viewportRange.end.y - this._options.viewportRange.start.y + 1,
      i = (this._options.viewportRange.end.y > this._options.viewportRange.start.y ? this._options.terminalDimensions.width - this._options.viewportRange.start.x : this._options.viewportRange.end.x - this._options.viewportRange.start.x + 1) * this._options.cellDimensions.width,
      r = lAr("div.terminal-hover-target.hoverHighlight");
    if (r.style.left = `${this._options.viewportRange.start.x * this._options.cellDimensions.width}px`, r.style.bottom = `${(this._options.terminalDimensions.height - this._options.viewportRange.start.y - 1) * this._options.cellDimensions.height}px`, r.style.width = `${i}px`, r.style.height = `${this._options.cellDimensions.height}px`, this._targetElements.push(this._domNode.appendChild(r)), n > 2) {
      const s = lAr("div.terminal-hover-target.hoverHighlight");
      s.style.left = "0px", s.style.bottom = `${(this._options.terminalDimensions.height - this._options.viewportRange.start.y - 1 - (n - 2)) * this._options.cellDimensions.height}px`, s.style.width = `${this._options.terminalDimensions.width * this._options.cellDimensions.width}px`, s.style.height = `${(n - 2) * this._options.cellDimensions.height}px`, this._targetElements.push(this._domNode.appendChild(s));
    }
    if (n > 1) {
      const s = lAr("div.terminal-hover-target.hoverHighlight");
      s.style.left = "0px", s.style.bottom = `${(this._options.terminalDimensions.height - this._options.viewportRange.end.y - 1) * this._options.cellDimensions.height}px`, s.style.width = `${(this._options.viewportRange.end.x + 1) * this._options.cellDimensions.width}px`, s.style.height = `${this._options.cellDimensions.height}px`, this._targetElements.push(this._domNode.appendChild(s));
    }
    if (this._options.modifierDownCallback && this._options.modifierUpCallback) {
      let s = !1;
      this._register(Yt(e.ownerDocument, "keydown", o => {
        o.ctrlKey && !s && (s = !0, this._options.modifierDownCallback());
      })), this._register(Yt(e.ownerDocument, "keyup", o => {
        o.ctrlKey || (s = !1, this._options.modifierUpCallback());
      }));
    }
    e.appendChild(this._domNode), this._register(en(() => this._domNode?.remove()));
  }
  get targetElements() {
    return this._targetElements;
  }
};
fT(), gn(), Tw(), I(), ul(), di(), Tw();
var JEk = [/^ *(?<link>(?<line>\d+):(?<col>\d+)?)/],
  eIk = [/^(?<link>@@ .+ \+(?<toFileLine>\d+),(?<toFileCount>\d+) @@)/],
  OQn = class {
    constructor(e, t, n, i, r, s) {
      this.xterm = e, this._processManager = t, this._linkResolver = n, this._logService = i, this._uriIdentityService = r, this._workspaceContextService = s, this.maxLinkLength = 500;
    }
    async detect(e, t, n) {
      const i = [],
        r = GMt(this.xterm.buffer.active, t, n, this.xterm.cols);
      if (r === "" || r.length > 2e3) return [];
      this._logService.trace("terminalMultiLineLinkDetector#detect text", r);
      for (const s of JEk) {
        const a = r.match(s)?.groups;
        if (!a) continue;
        const c = a?.link,
          l = a?.line,
          u = a?.col;
        if (!c || l === void 0 || c.length > 1024) continue;
        this._logService.trace("terminalMultiLineLinkDetector#detect candidate", c);
        let h;
        for (let g = t - 1; g >= 0; g--) {
          if (this.xterm.buffer.active.getLine(g).isWrapped) continue;
          const f = GMt(this.xterm.buffer.active, g, g, this.xterm.cols);
          if (!f.match(/^\s*\d/)) {
            h = f;
            break;
          }
        }
        if (!h) continue;
        const p = await this._linkResolver.resolveLink(this._processManager, h);
        if (p) {
          const g = NQn(p.uri, p.isDirectory, this._uriIdentityService, this._workspaceContextService),
            f = WMt(e, this.xterm.cols, {
              startColumn: 1,
              startLineNumber: 1,
              endColumn: 1 + r.length,
              endLineNumber: 1
            }, t),
            v = {
              text: c,
              uri: p.uri,
              selection: {
                startLineNumber: parseInt(l),
                startColumn: u ? parseInt(u) : 1
              },
              disableTrimColon: !0,
              bufferRange: f,
              type: g
            };
          this._logService.trace("terminalMultiLineLinkDetector#detect verified link", v), i.push(v);
          break;
        }
      }
      if (i.length === 0) for (const s of eIk) {
        const a = r.match(s)?.groups;
        if (!a) continue;
        const c = a?.link,
          l = a?.toFileLine,
          u = a?.toFileCount;
        if (!c || l === void 0 || c.length > 1024) continue;
        this._logService.trace("terminalMultiLineLinkDetector#detect candidate", c);
        let h;
        for (let g = t - 1; g >= 0; g--) {
          if (this.xterm.buffer.active.getLine(g).isWrapped) continue;
          const v = GMt(this.xterm.buffer.active, g, g, this.xterm.cols).match(/\+\+\+ b\/(?<path>.+)/);
          if (v) {
            h = v.groups?.path;
            break;
          }
        }
        if (!h) continue;
        const p = await this._linkResolver.resolveLink(this._processManager, h);
        if (p) {
          const g = NQn(p.uri, p.isDirectory, this._uriIdentityService, this._workspaceContextService),
            f = WMt(e, this.xterm.cols, {
              startColumn: 1,
              startLineNumber: 1,
              endColumn: 1 + c.length,
              endLineNumber: 1
            }, t),
            v = {
              text: c,
              uri: p.uri,
              selection: {
                startLineNumber: parseInt(l),
                startColumn: 1,
                endLineNumber: parseInt(l) + parseInt(u)
              },
              bufferRange: f,
              type: g
            };
          this._logService.trace("terminalMultiLineLinkDetector#detect verified link", v), i.push(v);
          break;
        }
      }
      return i;
    }
  };