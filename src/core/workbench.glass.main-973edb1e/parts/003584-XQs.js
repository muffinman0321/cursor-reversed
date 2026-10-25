async function XQs(t, e, n, i, r, s) {
  if (!e.xterm) return;
  const o = t.get(Uee),
    a = t.get(mr),
    l = t.get(_n),
    c = t.get(Pl),
    u = t.get(yi),
    d = t.get(yd),
    h = `terminal.pinnedRecentCommands.${e.shellType}`;
  let p,
    f = [];
  const g = new Set(),
    _ = {
      iconClass: ni.asClassName(Iig),
      tooltip: D(10756, null)
    },
    b = {
      iconClass: ni.asClassName(xig),
      tooltip: D(10757, null),
      alwaysVisible: !1
    },
    y = [];
  if (i === "command") {
    let N = function (z) {
      return z.replace(/\r?\n/g, "\u23CE").replace(/\s\s\s+/g, "\u22EF");
    };
    var S = N;
    p = D(vr ? 10758 : 10759, null);
    const O = e.capabilities.get(2),
      U = O?.commands,
      j = O?.executingCommand;
    if (j && g.add(j), U && U.length > 0) for (let z = U.length - 1; z >= 0; z--) {
      const K = U[z],
        G = K.command.trim();
      if (G.length === 0 || g.has(G)) continue;
      let Y = ME0(K.cwd, e.userHome, e.os === Ju.Windows ? "\\" : "/");
      K.exitCode && (K.exitCode === -1 ? Y += " failed" : Y += ` exitCode: ${K.exitCode}`), Y = Y.trim();
      const Q = [b],
        X = f.length > 0 ? f[f.length - 1] : void 0;
      if (X?.type !== "separator" && X?.label === G) {
        X.id = K.timestamp.toString(), X.description = Y;
        continue;
      }
      f.push({
        label: N(G),
        rawLabel: G,
        description: Y,
        id: K.timestamp.toString(),
        command: K,
        buttons: K.hasOutput() ? Q : void 0
      }), g.add(G);
    }
    j && f.unshift({
      label: N(j),
      rawLabel: j,
      description: O.cwd
    }), f.length > 0 && f.unshift({
      type: "separator",
      buttons: [],
      label: jg.currentSessionCategory
    });
    const $ = l.invokeFunction(VQs),
      H = [];
    for (const [z, K] of $.entries) !g.has(z) && K.shellType === e.shellType && (H.unshift({
      label: N(z),
      rawLabel: z,
      buttons: [_]
    }), g.add(z));
    H.length > 0 && f.push({
      type: "separator",
      buttons: [],
      label: jg.previousSessionCategory
    }, ...H);
    const W = await l.invokeFunction(fkI, e.shellType);
    if (W !== void 0) {
      const z = [];
      for (const K of W.commands) g.has(K) || z.unshift({
        label: N(K),
        rawLabel: K
      });
      if (z.length > 0) {
        const K = {
          iconClass: ni.asClassName(Rig),
          tooltip: D(10760, null),
          alwaysVisible: !1,
          resource: W.sourceResource
        };
        y.push(K), f.push({
          type: "separator",
          buttons: [K],
          label: D(10761, null, e.shellType),
          description: W.sourceLabel
        }, ...z);
      }
    }
  } else {
    p = D(vr ? 10762 : 10763, null);
    const N = e.os === Ju.Windows ? h$e : Iu,
      O = new lZ(H => N.getComparisonKey(H)),
      U = e.capabilities.get(0)?.cwds || [];
    if (U && U.length > 0) {
      for (const H of U) {
        const W = st.file(H);
        O.has(W) || (O.add(W), f.push({
          label: await e.getUriLabelForShell(W),
          rawLabel: H
        }));
      }
      f = f.reverse(), f.unshift({
        type: "separator",
        label: jg.currentSessionCategory
      });
    }
    const j = l.invokeFunction(QQc),
      $ = [];
    for (const [H, W] of j.entries) if (W === null || W.remoteAuthority === e.remoteAuthority) {
      const z = W?.remoteAuthority ? await d.fileURI(H) : st.file(H);
      O.has(z) || (O.add(z), $.unshift({
        label: await e.getUriLabelForShell(z),
        rawLabel: H,
        buttons: [_]
      }));
    }
    $.length > 0 && f.push({
      type: "separator",
      label: jg.previousSessionCategory
    }, ...$);
  }
  if (f.length === 0) return;
  const k = new Pt(),
    w = k.add(new fhe({
      title: "Fuzzy search",
      icon: Aig,
      isChecked: r === "fuzzy",
      inputActiveOptionBorder: tl(l_n),
      inputActiveOptionForeground: tl(c_n),
      inputActiveOptionBackground: tl(U7t)
    }));
  k.add(w.onChange(() => {
    l.invokeFunction(XQs, e, n, i, w.checked ? "fuzzy" : "contiguous", I.value);
  }));
  const T = k.add(l.createInstance(a$n)),
    I = k.add(c.createQuickPick({
      useSeparators: !0
    })),
    A = f;
  I.items = [...A], I.sortByLabel = !1, I.placeholder = p, I.matchOnLabelMode = r || "contiguous", I.toggles = [w], k.add(I.onDidTriggerItemButton(async N => {
    if (N.button === _) i === "command" ? l.invokeFunction(VQs)?.remove(N.item.label) : l.invokeFunction(QQc)?.remove(N.item.rawLabel);else if (N.button === b) {
      const O = N.item.command,
        U = O?.getOutput();
      if (U && O?.command) {
        const j = await T.provideTextContent(st.from({
          scheme: a$n.scheme,
          path: `${O.command}... ${IY(O.timestamp, !0)}`,
          fragment: U,
          query: `terminal-output-${O.timestamp}-${e.instanceId}`
        }));
        j && (await a.openEditor({
          resource: j.uri
        }));
      }
    }
    await l.invokeFunction(XQs, e, n, i, r, s);
  })), k.add(I.onDidTriggerSeparatorButton(async N => {
    const O = y.find(U => N.button === U)?.resource;
    O && (await a.openEditor({
      resource: O
    }));
  })), k.add(I.onDidChangeValue(async N => {
    N || (await l.invokeFunction(XQs, e, n, i, r, N));
  }));
  let P = !1;
  function M() {
    P = !1, e.xterm?.markTracker.restoreScrollState(), e.xterm?.markTracker.clear();
  }
  return k.add(I.onDidChangeActive(async () => {
    const N = e.xterm;
    if (!N) return;
    const [O] = I.activeItems;
    if (!O) return;
    function U(j) {
      return Sg(j) && "rawLabel" in j;
    }
    if (U(O) && O.command && O.command.marker) {
      P || (N.markTracker.saveScrollState(), P = !0);
      const j = O.command.getPromptRowCount(),
        $ = O.command.getCommandRowCount();
      N.markTracker.revealRange({
        start: {
          x: 1,
          y: O.command.marker.line - (j - 1) + 1
        },
        end: {
          x: e.cols,
          y: O.command.marker.line + ($ - 1) + 1
        }
      });
    } else M();
  })), k.add(I.onDidAccept(async () => {
    const N = I.activeItems[0];
    let O;
    i === "cwd" ? O = `cd ${await e.preparePathForShell(N.rawLabel)}` : O = N.rawLabel, I.hide(), P = !1, e.xterm?.markTracker.clear(), e.scrollToBottom(), e.runCommand(O, !I.keyMods.alt), I.keyMods.alt && e.focus();
  })), k.add(I.onDidHide(() => M())), s && (I.value = s), new Promise(N => {
    n.set(!0), k.add(_Lb(u, h, I, !0)), k.add(I.onDidHide(() => {
      n.set(!1), o.showLastProvider("terminal"), N(), k.dispose();
    }));
  });
}
var a$n = class extends at {
  constructor(t, e) {
    super(), this._modelService = e, this._register(t.registerTextModelContentProvider(a$n.scheme, this));
  }
  async provideTextContent(t) {
    const e = this._modelService.getModel(t);
    return e && !e.isDisposed() ? e : this._modelService.createModel(t.fragment, null, t, !1);
  }
};
a$n.scheme = "TERMINAL_OUTPUT", a$n = Ae([F(0, zh), F(1, ld)], a$n);
var sNt = class extends at {
  constructor(t, e, n) {
    super(), this._ctx = t, this._instantiationService = n, this._terminalInRunCommandPicker = is.inTerminalRunCommandPicker.bindTo(e);
    const i = this._register(new ua());
    this._register(t.instance.capabilities.onDidAddCapability(r => {
      switch (i.deleteAndDispose(r.id), r.id) {
        case 0:
          {
            const s = new Pt();
            s.add(r.capability.onDidChangeCwd(o => {
              this._instantiationService.invokeFunction(QQc)?.add(o, {
                remoteAuthority: t.instance.remoteAuthority
              });
            })), i.set(r.id, s);
            break;
          }
        case 2:
          {
            const s = new Pt();
            s.add(r.capability.onCommandFinished(o => {
              o.command.trim().length > 0 && this._instantiationService.invokeFunction(VQs)?.add(o.command, {
                shellType: t.instance.shellType
              });
            })), i.set(r.id, s);
            break;
          }
      }
    })), this._register(t.instance.capabilities.onDidRemoveCapability(r => {
      i.deleteAndDispose(r.id);
    }));
  }
  static get(t) {
    return t.getContribution(sNt.ID);
  }
  async runRecent(t, e, n) {
    return this._instantiationService.invokeFunction(XQs, this._ctx.instance, this._terminalInRunCommandPicker, t, e, n);
  }
};
sNt.ID = "terminal.history", sNt = Ae([F(1, Dr), F(2, _n)], sNt), RX(sNt.ID, sNt);
async function kLb(t, e) {
  let n = t.service.activeInstance,
    i = !1;
  if (n || (n = await t.service.getActiveOrCreateInstance(), i = !0, await t.service.revealActiveTerminal()), i && e && !n.shellType) {
    const r = new Pt(),
      s = await new Promise(o => {
        r.add(n.onDidChangeShellType(() => o(!1))), r.add(n.onDisposed(() => o(!0)));
      });
    if (r.dispose(), s) return;
  }
  if (!(!n.xterm && (await n.focusWhenReady(), n.isDisposed || !n.xterm))) return n;
}
var eZc = ft.or(is.processSupported, is.terminalHasBeenCreated);
k_({
  id: "workbench.action.terminal.clearPreviousSessionHistory",
  title: xt(10752, "Clear Previous Session History"),
  precondition: eZc,
  run: async (t, e) => {
    VQs(e).clear(), gkI();
  }
}), k_({
  id: "workbench.action.terminal.goToRecentDirectory",
  title: xt(10753, "Go to Recent Directory..."),
  metadata: {
    description: xt(10754, "Goes to a recent folder")
  },
  precondition: eZc,
  keybinding: {
    primary: dt.CtrlCmd | Xe.KeyG,
    when: is.focus,
    weight: 200
  },
  menu: [{
    id: Nt.ViewTitle,
    group: "shellIntegration",
    order: 0,
    when: ft.equals("view", OA),
    isHiddenByDefault: !0
  }, ...[Nt.EditorTitle].map(t => ({
    id: t,
    group: "1_shellIntegration",
    order: 0,
    when: Ih.Scheme.isEqualTo(Mt.vscodeTerminal),
    isHiddenByDefault: !0
  }))],
  run: async t => {
    const e = await kLb(t, !1);
    if (!e) return;
    const n = sNt.get(e);
    n && (await n.runRecent("cwd"), e?.target === Jb.Editor ? await t.editorService.revealActiveEditor() : await t.groupService.showPanel(!1));
  }
}), k_({
  id: "workbench.action.terminal.runRecentCommand",
  title: xt(10755, "Run Recent Command..."),
  precondition: eZc,
  keybinding: [{
    primary: dt.CtrlCmd | Xe.KeyR,
    when: ft.and(y4, ft.or(is.focus, ft.and(q4, TJ.isEqualTo("terminal")))),
    weight: 200
  }, {
    primary: dt.CtrlCmd | dt.Alt | Xe.KeyR,
    mac: {
      primary: dt.WinCtrl | dt.Alt | Xe.KeyR
    },
    when: ft.and(is.focus, y4.negate()),
    weight: 200
  }],
  menu: [{
    id: Nt.ViewTitle,
    group: "shellIntegration",
    order: 1,
    when: ft.equals("view", OA),
    isHiddenByDefault: !0
  }, ...[Nt.EditorTitle].map(t => ({
    id: t,
    group: "1_shellIntegration",
    order: 1,
    when: Ih.Scheme.isEqualTo(Mt.vscodeTerminal),
    isHiddenByDefault: !0
  }))],
  run: async t => {
    const e = await kLb(t, !0);
    if (!e) return;
    const n = sNt.get(e);
    n && (await n.runRecent("command"), e?.target === Jb.Editor ? await t.editorService.revealActiveEditor() : await t.groupService.showPanel(!1));
  }
}), E(), Oa(), Lt(), Vi(), Un(), xze(), jG(), PX(), ex(), cye(), E(), qt(), Ve(), kt(), xv(), wR(), E(), qn(), Rk(), Ve(), Ri(), Sn(), Lt(), ur(), kt(), PO(), E(), E(), Ri(), Gl();
function oon(t, e, n, i) {
  const r = {
    start: {
      x: n.startColumn,
      y: n.startLineNumber + i
    },
    end: {
      x: n.endColumn - 1,
      y: n.endLineNumber + i
    }
  };
  let s = 0;
  const o = Math.ceil(n.startColumn / e);
  for (let c = 0; c < Math.min(o); c++) {
    const u = Math.min(e, n.startColumn - 1 - c * e);
    let d = 0;
    const h = t[c];
    if (!h) break;
    for (let p = 0; p < Math.min(e, u + d); p++) {
      const f = h.getCell(p);
      if (!f) break;
      f.getWidth() === 2 && d++;
      const _ = f.getChars();
      _.length > 1 && (d -= _.length - 1);
    }
    s += d;
  }
  let a = 0;
  const l = Math.ceil(n.endColumn / e);
  for (let c = Math.max(0, o - 1); c < l; c++) {
    const u = c === o - 1 ? (n.startColumn - 1 + s) % e : 0,
      d = Math.min(e, n.endColumn + s - c * e);
    let h = 0;
    const p = t[c];
    if (!p) break;
    for (let f = u; f < Math.min(e, d + h); f++) {
      const g = p.getCell(f);
      if (!g) break;
      const _ = g.getWidth(),
        b = g.getChars();
      _ === 2 && h++, f === e - 1 && b === "" && h++, b.length > 1 && (h -= b.length - 1);
    }
    a += h;
  }
  for (r.start.x += s, r.end.x += s + a; r.start.x > e;) r.start.x -= e, r.start.y++;
  for (; r.end.x > e;) r.end.x -= e, r.end.y++;
  return r;
}
function wLb(t, e) {
  return {
    start: {
      x: t.start.x - 1,
      y: t.start.y - e - 1
    },
    end: {
      x: t.end.x - 1,
      y: t.end.y - e - 1
    }
  };
}
function aon(t, e, n, i, r = !0) {
  const s = Math.max(2048, i * 2);
  n = Math.min(n, e + s);
  let o = "";
  for (let a = e; a <= n; a++) {
    const l = t.getLine(a);
    l && (o += l.translateToString(r, 0, i));
  }
  return o;
}
function IkI(t, e, n, i) {
  let r,
    s = -1,
    o = -1;
  const a = [];
  for (let l = e; l <= n; l++) {
    const c = t.getLine(l);
    if (c) for (let u = 0; u < i; u++) {
      const d = c.getCell(u);
      if (!d) break;
      const h = d.isBold() | d.isInverse() | d.isStrikethrough() | d.isUnderline(),
        p = d.isDim() | d.isItalic();
      if (s === -1 || o === -1) r = {
        x: u,
        y: l
      };else if (s !== h || o !== p) {
        const f = {
          x: u,
          y: l
        };
        a.push({
          start: r,
          end: f
        }), r = {
          x: u,
          y: l
        };
      }
      s = h, o = p;
    }
  }
  return a;
}
function CLb(t, e, n, i, r) {
  const s = t.get(2)?.getCwdForLine(e);
  if (r.trace("terminalLinkHelpers#updateLinkWithRelativeCwd cwd", s), !s) return;
  const o = [],
    a = i.sep;
  if (!n.includes(a)) o.push(i.resolve(s + a + n));else {
    let l = 0,
      c = 0;
    const u = s.split(a).reverse(),
      d = n.split(a);
    for (; c < u.length && (o.push(i.resolve(s + a + d.slice(l).join(a))), u[c] === d[c]);) {
      l++;
      c++;
    }
  }
  return o;
}
function tZc(t) {
  return t === Ju.Windows ? Xw : Cd;
}
var xkI = class {
  constructor(t, e, n) {
    this.id = t, this.xterm = e, this._provideLinks = n, this.maxLinkLength = 2e3;
  }
  async detect(t, e, n) {
    const i = aon(this.xterm.buffer.active, e, n, this.xterm.cols);
    if (i === "" || i.length > this.maxLinkLength) return [];
    const r = await this._provideLinks(i);
    return r ? r.map(o => {
      const a = oon(t, this.xterm.cols, {
        startColumn: o.startIndex + 1,
        startLineNumber: 1,
        endColumn: o.startIndex + o.length + 1,
        endLineNumber: 1
      }, e);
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
E(), qt(), Ve(), Lt(), kt(), E(), Ve(), qn(), Xn(), Ri(), qt(), ur();
var nZc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(), this._xterm = t, this.range = e, this.text = n, this.uri = i, this.parsedLink = r, this.actions = s, this._viewportY = o, this._activateCallback = a, this._tooltipCallback = l, this._isHighConfidenceLink = c, this.label = u, this._type = d, this._configurationService = h, this._tooltipScheduler = this._register(new ei()), this._hoverListeners = this._register(new ei()), this._onInvalidated = this._register(new Ze()), this.decorations = {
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
  activate(t, e) {
    this._activateCallback(t, e);
  }
  hover(t, e) {
    const n = Qr(t),
      i = n.document,
      r = this._hoverListeners.value = new Pt();
    r.add(si(i, "keydown", o => {
      !o.repeat && this._isModifierDown(o) && this._enableDecorations();
    })), r.add(si(i, "keyup", o => {
      !o.repeat && !this._isModifierDown(o) && this._disableDecorations();
    })), r.add(this._xterm.onRender(o => {
      const a = this.range.start.y - this._viewportY;
      a >= o.start && a <= o.end && this._onInvalidated.fire();
    })), this._isHighConfidenceLink && (this._tooltipScheduler.value = new Wu(() => {
      this._tooltipCallback(this, wLb(this.range, this._viewportY), this._isHighConfidenceLink ? () => this._enableDecorations() : void 0, this._isHighConfidenceLink ? () => this._disableDecorations() : void 0), this._tooltipScheduler.clear();
    }, this._configurationService.getValue("workbench.hover.delay")), this._tooltipScheduler.value.schedule());
    const s = {
      x: t.pageX,
      y: t.pageY
    };
    r.add(si(i, Mr.MOUSE_MOVE, o => {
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
  _isModifierDown(t) {
    return this._configurationService.getValue("editor.multiCursorModifier") === "ctrlCmd" ? !!t.altKey : vr ? t.metaKey : t.ctrlKey;
  }
};
nZc = Ae([F(12, fi)], nZc);
var iZc = class extends at {
  constructor(t, e) {
    super(), this._detector = t, this._instantiationService = e, this._activeLinksStore = this._register(new Pt()), this._onDidActivateLink = this._register(new Ze()), this.onDidActivateLink = this._onDidActivateLink.event, this._onDidShowHover = this._register(new Ze()), this.onDidShowHover = this._onDidShowHover.event, this._activeProvideLinkRequests = new Map();
  }
  async provideLinks(t, e) {
    let n = this._activeProvideLinkRequests.get(t);
    if (n) {
      const r = await n;
      e(r);
      return;
    }
    this._activeLinksStore.clear(), n = this._provideLinks(t), this._activeProvideLinkRequests.set(t, n);
    const i = await n;
    this._activeProvideLinkRequests.delete(t), e(i);
  }
  async _provideLinks(t) {
    const e = [];
    let n = t - 1,
      i = n;
    const r = [this._detector.xterm.buffer.active.getLine(n)],
      s = Math.max(this._detector.maxLinkLength, this._detector.xterm.cols),
      o = Math.ceil(s / this._detector.xterm.cols),
      a = Math.max(n - o, 0),
      l = Math.min(i + o, this._detector.xterm.buffer.active.length);
    for (; n >= a && this._detector.xterm.buffer.active.getLine(n)?.isWrapped;) r.unshift(this._detector.xterm.buffer.active.getLine(n - 1)), n--;
    for (; i < l && this._detector.xterm.buffer.active.getLine(i + 1)?.isWrapped;) r.push(this._detector.xterm.buffer.active.getLine(i + 1)), i++;
    const c = await this._detector.detect(r, n, i);
    for (const u of c) {
      const d = this._createTerminalLink(u, async h => this._onDidActivateLink.fire({
        link: u,
        event: h
      }));
      e.push(d), this._activeLinksStore.add(d);
    }
    return e;
  }
  _createTerminalLink(t, e) {
    return !t.disableTrimColon && t.text.length > 0 && t.text.charAt(t.text.length - 1) === ":" && (t.text = t.text.slice(0, -1), t.bufferRange.end.x--), this._instantiationService.createInstance(nZc, this._detector.xterm, t.bufferRange, t.text, t.uri, t.parsedLink, t.actions, this._detector.xterm.buffer.active.viewportY, e, (n, i, r, s) => this._onDidShowHover.fire({
      link: n,
      viewportRange: i,
      modifierDownCallback: r,
      modifierUpCallback: s
    }), t.type !== "Search", t.label || this._getLabel(t.type), t.type);
  }
  _getLabel(t) {
    switch (t) {
      case "Search":
        return D(10769, null);
      case "LocalFile":
        return D(10770, null);
      case "LocalFolderInWorkspace":
        return D(10771, null);
      case "LocalFolderOutsideWorkspace":
        return D(10772, null);
      case "Url":
      default:
        return D(10773, null);
    }
  }
};
iZc = Ae([F(1, _n)], iZc), E(), Yi(), Ri(), Sn(), ds(), fs(), kt(), kc(), Gu(), wr(), E(), Ri(), Sn(), zp(), wr(), E(), T0(), cP(), Ri();
var rZc = /:\d{2}:\d{2}[+-]\d{2}:\d{2}\.[a-zA-Z0-9_.+-]+/,
  AkI = new A1(() => ELb(!0)),
  TLb = new A1(() => ELb(!1));
function ELb(t) {
  let e = 0,
    n = 0,
    i = 0,
    r = 0;
  function s() {
    return `(?<row${e++}>\\d+)`;
  }
  function o() {
    return `(?<col${n++}>\\d+)`;
  }
  function a() {
    return `(?<rowEnd${i++}>\\d+)`;
  }
  function l() {
    return `(?<colEnd${r++}>\\d+)`;
  }
  const c = t ? "$" : "",
    d = [`(?::|#| |['"],|, )${s()}([:.]${o()}(?:-(?:${a()}\\.)?${l()})?)?` + c, `['"]?(?:,? |: ?| on )lines? ${s()}(?:-${a()})?(?:,? (?:col(?:umn)?|characters?) ${o()}(?:-${l()})?)?` + c, `:? ?[\\[\\(]${s()}(?:(?:, ?|:)${o()})?[\\]\\)]` + c].join("|").replace(/ /g, "[\xA0 ]");
  return new RegExp(`(${d})`, t ? void 0 : "g");
}
function RkI(t) {
  if (rZc.test(t)) return t;
  const e = sZc(t)?.suffix;
  return e ? t.substring(0, e.index) : t;
}
function PkI(t) {
  const e = t.startsWith("\\\\?\\") ? 4 : 0,
    n = t.indexOf("?", e);
  return n === -1 ? t : t.substring(0, n);
}
function MkI(t) {
  let e;
  const n = [];
  for (TLb.value.lastIndex = 0; (e = TLb.value.exec(t)) !== null;) {
    if ($kI(t, e.index)) continue;
    const i = ILb(e);
    if (i === null) break;
    n.push(i);
  }
  return n;
}
function sZc(t) {
  return rZc.test(t) ? null : ILb(AkI.value.exec(t));
}
function ILb(t) {
  const e = t?.groups;
  return !e || t.length < 1 ? null : {
    row: QQs(e.row0 || e.row1 || e.row2),
    col: QQs(e.col0 || e.col1 || e.col2),
    rowEnd: QQs(e.rowEnd0 || e.rowEnd1 || e.rowEnd2),
    colEnd: QQs(e.colEnd0 || e.colEnd1 || e.colEnd2),
    suffix: {
      index: t.index,
      text: t[0]
    }
  };
}
function QQs(t) {
  return t === void 0 ? t : parseInt(t);
}
var DkI = /(?<path>(?:file:\/\/\/)?[^\s\|<>\[\({][^\s\|<>]*)$/;
function xLb(t, e) {
  const n = LkI(t),
    i = HkI(t, e);
  return NkI(n, i), n;
}
function NkI(t, e) {
  t.length === 0 && t.push(...e);
  for (const n of e) ZQs(t, n, 0, t.length);
}
function ZQs(t, e, n, i) {
  if (t.length === 0) {
    t.push(e);
    return;
  }
  if (n > i) return;
  const r = Math.floor((n + i) / 2);
  if (r >= t.length || e.path.index < t[r].path.index && (r === 0 || e.path.index > t[r - 1].path.index)) {
    (r >= t.length || e.path.index + e.path.text.length < t[r].path.index && (r === 0 || e.path.index > t[r - 1].path.index + t[r - 1].path.text.length)) && t.splice(r, 0, e);
    return;
  }
  e.path.index > t[r].path.index ? ZQs(t, e, r + 1, i) : ZQs(t, e, n, r - 1);
}
function LkI(t) {
  const e = [],
    n = MkI(t);
  for (const i of n) {
    const s = t.substring(0, i.suffix.index).match(DkI);
    if (s && s.index !== void 0 && s.groups?.path) {
      let o = s.index,
        a = s.groups.path,
        l;
      const c = a.match(/^(?<prefix>['"]+)/);
      if (c?.groups?.prefix) {
        if (l = {
          index: o,
          text: c.groups.prefix
        }, a = a.substring(l.text.length), a.trim().length === 0) continue;
        if (c.groups.prefix.length > 1 && i.suffix.text[0].match(/['"]/) && c.groups.prefix[c.groups.prefix.length - 1] === i.suffix.text[0]) {
          const u = c.groups.prefix.length - 1;
          l.index += u, l.text = c.groups.prefix[c.groups.prefix.length - 1], o += u;
        }
      }
      e.push({
        path: {
          index: o + (l?.text.length || 0),
          text: a
        },
        prefix: l,
        suffix: i
      }), OkI(a, (u, d) => {
        e.push({
          path: {
            index: o + (l?.text.length || 0) + u + 1,
            text: a.substring(u + d)
          },
          prefix: l,
          suffix: i
        });
      });
    }
  }
  return e;
}
function OkI(t, e) {
  const n = t.length;
  for (let i = 0; i < n; i++) {
    const r = t.charCodeAt(i);
    if (!(r !== li.OpenSquareBracket && r !== li.OpenParen)) {
      if (i + 1 < n) {
        const s = t.charCodeAt(i + 1);
        if (s === li.CloseSquareBracket || s === li.CloseParen) continue;
      }
      e(i, 1);
    }
  }
}
var FkI = "(?:(?:(?:\\.\\.?|\\~|file://)|(?:[^\\0<>\\?\\s!`&*()\\[\\]'\":;\\\\][^\\0<>\\?\\s!`&*()'\":;\\\\]*))?(?:\\/(?:[^\\0<>\\?\\s!`&*()'\":;\\\\])+)+)",
  oZc = "(?:\\\\\\\\\\?\\\\|file:\\/\\/\\/)?[a-zA-Z]:",
  BkI = `(?:(?:(?:${oZc}|\\.\\.?|\\~)|(?:[^\\0<>\\?\\|\\/\\s!\`&*()\\[\\]'":;][^\\0<>\\?\\|\\/\\s!\`&*()'":;]*))?(?:(?:\\\\|\\/)(?:[^\\0<>\\?\\|\\/\\s!\`&*()'":;])+)+)`,
  UkI = "(?:(?:(?:\\.\\.?|\\~|file://))?[^\\s<>\\[\\]()'|]+T\\d{2}:\\d{2}:\\d{2}[+-]\\d{2}:\\d{2}\\.[a-zA-Z0-9_.+-]+)",
  jkI = `(?:(?:(?:${oZc}|\\.\\.?|\\~))?[^\\s<>\\[\\]()'|]+T\\d{2}:\\d{2}:\\d{2}[+-]\\d{2}:\\d{2}\\.[a-zA-Z0-9_.+-]+)`;
function $kI(t, e) {
  const n = new RegExp(rZc.source, "g");
  let i;
  for (; (i = n.exec(t)) !== null;) {
    const r = i.index,
      s = r + i[0].length;
    if (e >= r && e < s) return !0;
  }
  return !1;
}
function HkI(t, e) {
  const n = [],
    i = new RegExp(e === Ju.Windows ? BkI : FkI, "g");
  let r;
  for (; (r = i.exec(t)) !== null;) {
    let o = r[0],
      a = r.index;
    if (!o) break;
    ((t.startsWith("--- a/") || t.startsWith("+++ b/")) && a === 4 || t.startsWith("diff --git") && (o.startsWith("a/") || o.startsWith("b/"))) && (o = o.substring(2), a += 2), n.push({
      path: {
        index: a,
        text: o
      },
      prefix: void 0,
      suffix: void 0
    });
  }
  const s = new RegExp(e === Ju.Windows ? jkI : UkI, "g");
  for (; (r = s.exec(t)) !== null;) {
    const o = r[0],
      a = r.index;
    if (!o) break;
    ZQs(n, {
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
UC();
var WkI = [/^ *File (?<link>"(?<path>.+)"(, line (?<line>\d+))?)/, /^ +FILE +(?<link>(?<path>.+)(?::(?<line>\d+)(?::(?<col>\d+))?)?)/, /^(?<link>(?<path>.+)\((?<line>\d+)(?:, ?(?<col>\d+))?\)) ?:/, /^(?<link>(?<path>.+):(?<line>\d+)(?::(?<col>\d+))?) ?:/, /^(?:PS\s+)?(?<link>(?<path>[^>]+))>/, /^ *(?<link>(?<path>.+))/],
  lon = class {
    constructor(t, e, n, i, r, s, o) {
      this.xterm = t, this._capabilities = e, this._processManager = n, this._linkResolver = i, this._logService = r, this._uriIdentityService = s, this._workspaceContextService = o, this.maxLinkLength = 500;
    }
    async detect(t, e, n, i = !1) {
      const r = [],
        s = aon(this.xterm.buffer.active, e, n, this.xterm.cols, !i);
      if (s === "" || !i && s.length > 2e3) return [];
      let o = -1,
        a = 0;
      const l = this._processManager.os || Hf,
        c = xLb(s, l);
      this._logService.trace("terminalLocalLinkDetector#detect text", s), this._logService.trace("terminalLocalLinkDetector#detect parsedLinks", c);
      for (const u of c) {
        if (!i && u.path.text.length > 1024) continue;
        const d = oon(t, this.xterm.cols, {
            startColumn: (u.prefix?.index ?? u.path.index) + 1,
            startLineNumber: 1,
            endColumn: u.path.index + u.path.text.length + (u.suffix?.suffix.text.length ?? 0) + 1,
            endLineNumber: 1
          }, e),
          h = [],
          p = tZc(l),
          f = u.path.text.startsWith("file://");
        if (p.isAbsolute(u.path.text) || u.path.text.startsWith("~") || f) h.push(u.path.text);else {
          if (this._capabilities.has(2)) {
            const S = CLb(this._capabilities, d.start.y, u.path.text, p, this._logService);
            S && h.push(...S);
          }
          h.length === 0 && (h.push(u.path.text), u.path.text.match(/^(\.\.[\/\\])+/) && h.push(u.path.text.replace(/^(\.\.[\/\\])+/, "")));
        }
        const g = /[\[\]"'\.]$/,
          _ = new Map(),
          b = [];
        for (const S of h) {
          let k = S,
            w = k.replace(g, ""),
            T = 0;
          for (; w !== k;) u.suffix || T++, b.push(w), _.set(w, T), k = w, w = w.replace(g, "");
        }
        h.push(...b), this._logService.trace("terminalLocalLinkDetector#detect linkCandidates", h);
        const y = await this._validateAndGetLink(void 0, d, h, _);
        if (y && (y.parsedLink = u, y.text = s.substring(u.prefix?.index ?? u.path.index, u.suffix ? u.suffix.suffix.index + u.suffix.suffix.text.length : u.path.index + u.path.text.length), this._logService.trace("terminalLocalLinkDetector#detect verified link", y), r.push(y)), !i && ++a >= 10) break;
      }
      if (r.length === 0) for (const u of WkI) {
        const h = s.match(u)?.groups;
        if (!h) continue;
        const p = h?.link,
          f = h?.path,
          g = h?.line,
          _ = h?.col;
        if (!p || !f || !i && p.length > 1024) continue;
        o = s.indexOf(p);
        const b = oon(t, this.xterm.cols, {
            startColumn: o + 1,
            startLineNumber: 1,
            endColumn: o + p.length + 1,
            endLineNumber: 1
          }, e),
          y = g ? `:${g}${_ ? `:${_}` : ""}` : "",
          S = await this._validateAndGetLink(`${f}${y}`, b, [f]);
        S && r.push(S);
      }
      if (r.length === 0) {
        const u = IkI(this.xterm.buffer.active, e, n, this.xterm.cols);
        for (const d of u) {
          let h = "";
          for (let f = d.start.y; f <= d.end.y; f++) {
            const g = this.xterm.buffer.active.getLine(f);
            if (!g) break;
            const _ = f === d.start.y ? d.start.x : 0,
              b = f === d.end.y ? d.end.x : this.xterm.cols - 1;
            h += g.translateToString(!1, _, b);
          }
          d.start.x++, d.start.y++, d.end.y++;
          const p = await this._validateAndGetLink(h, d, [h]);
          if (p && r.push(p), !i && ++a >= 10) break;
        }
      }
      return r;
    }
    async _validateLinkCandidates(t) {
      for (const e of t) {
        let n;
        e.startsWith("file://") && (n = st.parse(e));
        const i = await this._linkResolver.resolveLink(this._processManager, e, n);
        if (i) return i;
      }
    }
    async _validateAndGetLink(t, e, n, i) {
      const r = await this._validateLinkCandidates(n);
      if (r) {
        const s = IXi(r.uri, r.isDirectory, this._uriIdentityService, this._workspaceContextService),
          o = i?.get(r.link);
        return o && (e.end.x -= o, e.end.x < 0 && (e.end.y--, e.end.x += this.xterm.cols)), {
          text: t ?? r.link,
          uri: r.uri,
          bufferRange: e,
          type: s
        };
      }
    }
  };
lon.id = "local", lon = Ae([F(4, K4), F(5, rh), F(6, kr)], lon);
function IXi(t, e, n, i) {
  if (e) {
    const r = i.getWorkspace().folders;
    for (let s = 0; s < r.length; s++) if (n.extUri.isEqualOrParent(t, r[s].uri)) return "LocalFolderInWorkspace";
    return "LocalFolderOutsideWorkspace";
  } else return "LocalFile";
}
zp(), $o(), ao(), bd(), w4e(), oN(), ur(), UC(), PO();
var aZc = class {
  constructor(t, e, n) {
    this._editorService = t, this._workbenchEnvironmentService = e, this._commandService = n;
  }
  async open(t) {
    if (!t.uri) throw new Error("Tried to open file link without a resolved URI");
    const e = t.parsedLink ? t.parsedLink.suffix : sZc(t.text);
    let n = t.selection;
    if (n || (n = e?.row === void 0 ? void 0 : {
      startLineNumber: e.row ?? 1,
      startColumn: e.col ?? 1,
      endLineNumber: e.rowEnd,
      endColumn: e.colEnd
    }), this._workbenchEnvironmentService.isGlass) {
      const i = n && {
        startLineNumber: n.startLineNumber,
        startColumn: n.startColumn,
        endLineNumber: n.endLineNumber ?? n.startLineNumber,
        endColumn: n.endColumn ?? n.startColumn
      };
      await this._commandService.executeCommand("glass.openFileInStableTab", {
        uri: t.uri.toJSON(),
        selection: i
      });
      return;
    }
    await this._editorService.openEditor({
      resource: t.uri,
      options: {
        pinned: !0,
        selection: n,
        revealIfOpened: !0
      }
    });
  }
};
aZc = Ae([F(0, mr), F(1, cs), F(2, sr)], aZc);
var lZc = class {
  constructor(t) {
    this._commandService = t;
  }
  async open(t) {
    if (!t.uri) throw new Error("Tried to open folder in workspace link without a resolved URI");
    await this._commandService.executeCommand("revealInExplorer", t.uri);
  }
};
lZc = Ae([F(0, sr)], lZc);
var cZc = class {
  constructor(t) {
    this._hostService = t;
  }
  async open(t) {
    if (!t.uri) throw new Error("Tried to open folder in workspace link without a resolved URI");
    this._hostService.openWindow([{
      folderUri: t.uri
    }], {
      forceNewWindow: !0
    });
  }
};
cZc = Ae([F(0, Ec)], cZc);
var uZc = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    this._capabilities = t, this._initialCwd = e, this._localFileOpener = n, this._localFolderInWorkspaceOpener = i, this._getOS = r, this._fileService = s, this._quickInputService = a, this._searchService = l, this._logService = c, this._workbenchEnvironmentService = u, this._workspaceContextService = d, this._fileQueryBuilder = o.createInstance(GCe);
  }
  async open(t) {
    const e = tZc(this._getOS()),
      n = e.sep;
    let i = t.text.replace(/^file:\/\/\/?/, "");
    if (i = e.normalize(i).replace(/^(\.+[\\/])+/, ""), t.contextLine && !/:\d{2}:\d{2}[+-]\d{2}:\d{2}\.[a-z]+/.test(t.text)) {
      const a = xLb(t.contextLine, this._getOS()).find(l => l.suffix && t.text.startsWith(l.path.text));
      a && a.suffix?.row !== void 0 && (i = a.path.text, i += `:${a.suffix.row}`, a.suffix?.col !== void 0 && (i += `:${a.suffix.col}`));
    }
    i = i.replace(/:[^\\/\d][^\d]*$/, ""), i = i.replace(/\.$/, ""), this._workspaceContextService.getWorkspace().folders.forEach(s => {
      if (i.substring(0, s.name.length + 1) === s.name + n) {
        i = i.substring(s.name.length + 1);
        return;
      }
    });
    let r = i;
    if (this._capabilities.has(2) && (r = CLb(this._capabilities, t.bufferRange.start.y, i, e, this._logService)?.[0] || i), !(await this._tryOpenExactLink(r, t)) && !(i !== r && (await this._tryOpenExactLink(i, t)))) return this._quickInputService.quickAccess.show(i);
  }
  async _getExactMatch(t) {
    const e = this._getOS(),
      n = tZc(e),
      i = n.isAbsolute(t);
    let r = i ? t : void 0;
    !i && this._initialCwd.length > 0 && (r = n.join(this._initialCwd, t));
    let s;
    if (r) {
      let o = r;
      e === Ju.Windows && (o = r.replace(/\\/g, "/"), o.match(/[a-z]:/i) && (o = `/${o}`));
      let a;
      this._workbenchEnvironmentService.remoteAuthority ? a = st.from({
        scheme: Mt.vscodeRemote,
        authority: this._workbenchEnvironmentService.remoteAuthority,
        path: o
      }) : a = st.file(o);
      try {
        const l = await this._fileService.stat(a);
        s = {
          uri: a,
          isDirectory: l.isDirectory
        };
      } catch {}
    }
    if (!s) {
      const o = await this._searchService.fileSearch(this._fileQueryBuilder.file(this._workspaceContextService.getWorkspace().folders, {
        filePattern: t,
        maxResults: 2
      }));
      if (o.results.length > 0) {
        if (o.results.length === 1) s = {
          uri: o.results[0].resource
        };else if (!i) {
          const l = (await this._searchService.fileSearch(this._fileQueryBuilder.file(this._workspaceContextService.getWorkspace().folders, {
            filePattern: `**/${t}`
          }))).results.filter(c => c.resource.toString().endsWith(t));
          l.length === 1 && (s = {
            uri: l[0].resource
          });
        }
      }
    }
    return s;
  }
  async _tryOpenExactLink(t, e) {
    const n = t.replace(/:\d+(:\d+)?$/, "");
    try {
      const i = await this._getExactMatch(n);
      if (i) {
        const {
            uri: r,
            isDirectory: s
          } = i,
          o = {
            text: i.uri.path + (t.match(/:\d+(:\d+)?$/)?.[0] || ""),
            uri: r,
            bufferRange: e.bufferRange,
            type: e.type
          };
        if (r) return await (s ? this._localFolderInWorkspaceOpener.open(o) : this._localFileOpener.open(o)), !0;
      }
    } catch {
      return !1;
    }
    return !1;
  }
};
uZc = Ae([F(5, Vr), F(6, _n), F(7, Pl), F(8, WCe), F(9, K4), F(10, cs), F(11, kr)], uZc);